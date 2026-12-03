import { defineConfig } from "vitest/config";

// `npm test`: os testes das tarefas 1 e 2. Os do catálogo têm um comando próprio.
export default defineConfig({
  test: { include: ["src/**/*.test.ts"], exclude: ["src/**/*.db.test.ts", "src/catalog.test.ts"] },
});
