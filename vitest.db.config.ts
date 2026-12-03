import { defineConfig } from "vitest/config";

// `npm run test:db`: os testes que precisam do Postgres do docker-compose.yml.
export default defineConfig({
  test: { include: ["src/**/*.db.test.ts"] },
});
