import type { Core } from '@strapi/strapi';

/**
 * En tu computador las fotos se guardan en public/uploads.
 * En internet (Render) el disco se borra al reiniciar, así que si están
 * las variables de Cloudinary las fotos se guardan allá.
 */
const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => {
  if (!env('CLOUDINARY_NAME')) return {};

  return {
    upload: {
      config: {
        provider: 'cloudinary',
        providerOptions: {
          cloud_name: env('CLOUDINARY_NAME'),
          api_key: env('CLOUDINARY_KEY'),
          api_secret: env('CLOUDINARY_SECRET'),
        },
        actionOptions: {
          upload: { folder: 'velora' },
          uploadStream: { folder: 'velora' },
          delete: {},
        },
      },
    },
  };
};

export default config;
