// free signals: https://194-242-56-10.sslip.io/m/gh
import {defineConfig} from 'drizzle-kit';

export default defineConfig({
  schema: './src/database/schema.ts',
  out: './migrations',
  dialect: 'sqlite',
});
