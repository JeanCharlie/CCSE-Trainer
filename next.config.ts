import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Desactivar Turbopack si causa problemas (puedes activarlo cuando esté más estable)
  // Para desarrollo estable, mejor usar el bundler tradicional
  
  // Configuración de optimización
  reactStrictMode: true,
  
  // Mejorar el manejo de chunks
  webpack: (config, { dev, isServer }) => {
    if (dev) {
      // En desarrollo, desactivar la caché de webpack que causa problemas
      config.cache = false;
    }
    return config;
  },
  
  // Configuración de puertos
  env: {
    PORT: process.env.PORT || '3001',
  },
  
  // Configuración del servidor
  serverRuntimeConfig: {
    port: process.env.PORT || 3001,
  },
  
  // Configuración pública
  publicRuntimeConfig: {
    port: process.env.PORT || 3001,
  },
};

export default nextConfig; 