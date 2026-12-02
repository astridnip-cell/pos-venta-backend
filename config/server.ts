import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Server => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  // En internet: la dirección pública del backend (ej. https://velora-backend.onrender.com)
  url: env('PUBLIC_URL', ''),
  // Render pone un proxy https delante de Strapi
  proxy: env.bool('IS_PROXIED', false),
  app: {
    keys: env.array('APP_KEYS'),
  },
});

export default config;
