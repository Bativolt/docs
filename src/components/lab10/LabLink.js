import React from 'react';
import Link from '@docusaurus/Link';
import { useText } from '../atlas';
import { tools } from './catalog';
import s from './lab.module.css';
export default function LabLink({ id }) {
  const { prefix, t } = useText();
  const [path, name] = tools[id];
  return (
    <aside className={s.out}>
      <Link to={prefix + '/' + path}>
        Bativolt Lab · {t(...name.split('|'))} →
      </Link>
    </aside>
  );
}
