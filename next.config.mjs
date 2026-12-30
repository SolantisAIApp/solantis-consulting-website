// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  // temporary, because the new service pages reuse these addresses
  redirects: () =>
    Promise.resolve([
      {
        source: '/services/:path+',
        destination: '/services',
        permanent: false,
      },
      {
        source: '/projects/:path+',
        destination: '/projects',
        permanent: false,
      },
    ]),
};

export default nextConfig;
