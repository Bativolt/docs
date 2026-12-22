import messages from '../data/ui-de.json';

export function german(value) {
  return typeof value === 'string' ? (messages[value] ?? value) : value;
}

export function localeRow(item, locale) {
  return item[locale] ?? (Array.isArray(item.en) ? item.en.map(german) : item.en);
}
