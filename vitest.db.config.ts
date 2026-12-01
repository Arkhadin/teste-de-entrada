import { defineConfig } from "vitest/config";

// `npm run test:db`: the tests that need the Postgres from docker-compose.yml.
export default defineConfig({
  test: { include: ["src/**/*.db.test.ts"] },
});
