/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  reactStrictMode: true,
  
  // Configuration Turbopack corrigée
  experimental: {
    // Supprimé l'option 'turbo' invalide
  },
  
  // Configuration du répertoire racine pour éviter les warnings
  turbopack: {
    root: process.cwd(),
  },
  
  // Configuration webpack
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, './'),
    };
    return config;
  },
  
  // Images
  images: {
    domains: [],
  },
  
  // Environnement
  env: {
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  },
};

module.exports = nextConfig;
