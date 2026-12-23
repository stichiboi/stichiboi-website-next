/** @type {import('next').NextConfig} */

const withPWA = require("@ducanh2912/next-pwa").default({
  dest: "public",
  register: true,
  workboxOptions: {
    skipWaiting: true,
    exclude: [
      // plugin defaults
      /\/_next\/static\/.*(?<!\.p)\.woff2/,
      /\.map$/,
      /^manifest.*\.js$/,
      // Next doesn't serve this file, and one 404 makes the service worker install fail
      /dynamic-css-manifest\.json$/,
    ],
  },
  disable: process.env.NODE_ENV === "development",
});

const nextConfig = {
  reactStrictMode: true,
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"]
    });

    return config;
  }
}

module.exports = withPWA(nextConfig)
