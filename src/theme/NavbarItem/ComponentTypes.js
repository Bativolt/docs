import Region from './RegionNavbarItem';
import StudioNavbarItem from './StudioNavbarItem';
import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import CalculatorsNavbarItem from './CalculatorsNavbarItem';

export default {
  ...ComponentTypes,
  'custom-region': Region,
  'custom-studio': StudioNavbarItem,
  'custom-calculators': CalculatorsNavbarItem,
};
