// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// React es la unica integracion con renderer activo: es la capa visual del scaffold.
// Angular y Vue se muestran como codigo de referencia (no se renderizan).
export default defineConfig({
  integrations: [react()],
});
