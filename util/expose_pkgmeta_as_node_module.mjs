// -*- coding: utf-8, tab-width: 2 -*-

import origPkgMeta from '../package.json' with { type: 'json' };

const modulePath = (function determine() {
  const self = import.meta.filename;
  const idx = self.lastIndexOf('/util/');
  const path = (idx > 1) && self.slice(0, idx + 1);
  if (!path) { throw new Error('Cannot determine path!'); }
  return path;
}());

const EX = { '/': modulePath, ...origPkgMeta };

export default EX;
