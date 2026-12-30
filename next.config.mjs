// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  // the rules for AI agents live in .claude/rules/, not in a generated AGENTS.md
  agentRules: false,
  experimental: { agentUpgrade: false },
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
