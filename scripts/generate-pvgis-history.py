#!/usr/bin/env python3
"""Recreate the public annual PVGIS data from the three versioned JRC CSV files."""
import argparse
import calendar
import csv
import datetime as dt
from decimal import Decimal, ROUND_HALF_UP
import json
import pathlib
import re
import urllib.parse
import urllib.request

START, END = 2005, 2023
ROOT = "https://re.jrc.ec.europa.eu/api/v5_3/seriescalc"
SCENARIOS = {"south": 0, "east": -90, "west": 90}
PARAMS = dict(lat="50.798", lon="4.358", startyear=START, endyear=END,
              raddatabase="PVGIS-SARAH3", pvcalculation=1, peakpower=1,
              pvtechchoice="crystSi", mountingplace="free", loss=14,
              trackingtype=0, angle=35, usehorizon=1, outputformat="csv")
Q = Decimal("0.01")

def url(azimuth):
    return ROOT + "?" + urllib.parse.urlencode({**PARAMS, "aspect": azimuth})

def aggregate(path, azimuth):
    rows = list(csv.reader(path.read_text(encoding="utf-8-sig").splitlines()))
    header = next(i for i, r in enumerate(rows) if r and r[:2] == ["time", "P"])
    facts = "\n".join(" ".join(row) for row in rows[:header])
    checks = [r"Latitude .*:.*50\.798(?:\s|$)", r"Longitude .*:.*4\.358(?:\s|$)",
              r"Radiation database:\s*PVGIS-SARAH3", r"Slope:\s*35 deg",
              rf"Azimuth:\s*{azimuth} deg", r"\(c-Si\).*:\s*1\.0(?:\s|$)",
              r"System losses \(%\):\s*14\.0(?:\s|$)"]
    if not all(re.search(x, facts) for x in checks):
        raise ValueError(f"{path}: unexpected PVGIS metadata")
    values = {y: Decimal(0) for y in range(START, END + 1)}
    counts = dict.fromkeys(values, 0)
    previous = None
    for row in rows[header + 1:]:
        if not row:
            continue
        if not re.fullmatch(r"\d{8}:\d{4}", row[0]):
            continue  # JRC CSV carries descriptions after the data.
        stamp = dt.datetime.strptime(row[0], "%Y%m%d:%H%M")
        if (previous is None and stamp != dt.datetime(START, 1, 1, 0, 10)
                or previous is not None and stamp - previous != dt.timedelta(hours=1)):
            raise ValueError(f"{path}: discontinuity at {stamp}")
        power = Decimal(row[1])
        if stamp.year not in values or not power.is_finite() or power < 0:
            raise ValueError(f"{path}: invalid P or date at {stamp}")
        values[stamp.year] += power
        counts[stamp.year] += 1
        previous = stamp
    if previous != dt.datetime(END, 12, 31, 23, 10):
        raise ValueError(f"{path}: incomplete final year")
    for y, count in counts.items():
        if count != 24 * (365 + calendar.isleap(y)):
            raise ValueError(f"{path}: incomplete year {y}, count {count}")
    return {y: round_energy(power / 1000) for y, power in values.items()}

def round_energy(value):
    return float(value.quantize(Q, rounding=ROUND_HALF_UP))

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("csv_dir", type=pathlib.Path, help="CSV files named 0.csv, -90.csv and 90.csv")
    ap.add_argument("output", type=pathlib.Path)
    ap.add_argument("--download", action="store_true", help="Fetch the three public JRC series into csv_dir")
    args = ap.parse_args()
    data = {}
    for key, az in SCENARIOS.items():
        url_here = url(az)
        path = args.csv_dir / f"{az}.csv"
        if args.download:
            args.csv_dir.mkdir(parents=True, exist_ok=True)
            with urllib.request.urlopen(url_here, timeout=150) as response:
                path.write_bytes(response.read())
        data[key] = aggregate(path, az)
    obj = {"dataset": "PVGIS-SARAH3", "modelVersion": "5.3", "units": "kWh/kWp",
           "latitude": 50.798, "longitude": 4.358, "tilt": 35,
           "lossPercent": 14, "referenceKwp": 1, "hours": "UTC",
           "sources": {k: url(v) for k, v in SCENARIOS.items()},
           "rows": [[y, *(data[k][y] for k in SCENARIOS)] for y in range(START, END + 1)]}
    args.output.write_text(json.dumps(obj, indent=2) + "\n", encoding="utf-8")

if __name__ == "__main__":
    main()
