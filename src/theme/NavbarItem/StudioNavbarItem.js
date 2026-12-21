import React from 'react';
import Link from '@docusaurus/Link';
import { useText } from '../../components/atlas';

export default function StudioNavbarItem({ mobile = false, onClick }) {
  const { prefix, t } = useText();
  const Tag = mobile ? 'li' : 'div';
  return (
    <Tag className={mobile ? 'menu__list-item' : 'navbar__item'}>
      <Link to={prefix + '/studio'} onClick={onClick} className="bv-studio">
        studio.bativolt{' '}
        <span>
          <b aria-hidden="true">✦</b> {t('Bientôt', 'Binnenkort', 'Soon')}
        </span>
      </Link>
    </Tag>
  );
}
