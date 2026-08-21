import { defineConfig, passthroughImageService } from 'astro/config';

export default defineConfig({
  site: 'https://theoschrive.com',
  image: {
    service: passthroughImageService()
  }
});