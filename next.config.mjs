/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    // Si usas Turbopack, ten en cuenta que la config de webpack solo aplica a Webpack
    // turbopack: {}, 
  },

  webpack(config, { isServer }) {
    // 1. SOLUCIÓN AL ERROR 'fs': Configuración de Fallbacks
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        child_process: false,
      };
    }

    // 2. CONFIGURACIÓN DE SVGR (Tu lógica existente)
    const fileLoaderRule = config.module.rules.find((rule) =>
      rule.test?.test?.('.svg')
    );

    if (fileLoaderRule) {
      fileLoaderRule.exclude = /\.svg$/i;
    }

    config.module.rules.push({
      test: /\.svg$/i,
      issuer: { and: [/\.(ts|tsx|js|jsx|md|mdx)$/] },
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            svgo: true,
            svgoConfig: {
              plugins: [{ name: 'convertShapeToPath', params: { convertArcs: true } }],
            },
          },
        },
      ],
    });

    return config;
  },
};

export default nextConfig;