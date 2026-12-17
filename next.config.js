// Photos and fonts never change under the same name, so browsers keep them for a year.
// When an image changes, give it a new file name.
const keep = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
module.exports = {
  images: { unoptimized: true },
  poweredByHeader: false,
  headers: async () => [{ source: '/img/:file*', headers: keep }, { source: '/fonts/:file*', headers: keep }],
};
