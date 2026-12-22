import React from 'react';
import Link from '@docusaurus/Link';
import { useText } from '../../components/atlas';

export default function StudioNavbarItem({ mobile = false, onClick }) {
  const { prefix, t } = useText();
  const Tag = mobile ? 'li' : 'div';
  return (
    <Tag className={mobile ? 'menu__list-item' : 'navbar__item'}>
      <Link
        to={prefix + '/studio'}
        onClick={onClick}
        className={mobile ? 'menu__link bv-studio' : 'navbar__link bv-studio'}
      >
        studio.bativolt{' '}
        <span className="bv-nav-tag">{t('Bientôt', 'Binnenkort', 'Soon')}</span>
      </Link>
    </Tag>
  );
}
