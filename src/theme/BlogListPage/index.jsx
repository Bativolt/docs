import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import BlogListPage from '@theme-original/BlogListPage';

export default function BativoltBlogListPage(props) {
  const {metadata} = props;
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const number = Number(metadata.page);
  if (!Number.isInteger(number) || number < 2) {
    return <BlogListPage {...props} />;
  }
  const suffix = `${currentLocale === 'nl' ? 'Pagina' : currentLocale === 'de' ? 'Seite' : 'Page'} ${number}`;
  return <BlogListPage {...props} metadata={{...metadata, blogTitle: `${metadata.blogTitle} · ${suffix}`}} />;
}
