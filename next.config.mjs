const year = 'public, max-age=31536000, immutable';
const c = {
  images: { unoptimized: true },
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/img/:path*', headers: [{ key: 'Cache-Control', value: year }] },
      { source: '/menus/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
    ];
  },
};
export default c;
