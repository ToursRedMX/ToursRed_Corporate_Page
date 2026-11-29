const withMDX = require('@next/mdx')({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  async redirects() {
    // El formulario anterior de agencias se reemplazó por el registro de la plataforma.
    // Se conserva la redirección para enlaces antiguos (redes, correos, buscadores).
    return [
      {
        source: '/:lang(es|en)/join-agency',
        destination: 'https://www.toursred.com.mx/agency-signup',
        permanent: true,
      },
    ];
  },
};

module.exports = withMDX(nextConfig);
