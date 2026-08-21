import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://theoschrive.com',
  image: {
    service: {
      provider: 'passthrough'
    }
  }
});