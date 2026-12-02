import { defineConfig } from "vitest/config";

// `npm run test:catalog`: os testes da busca do catálogo (tarefa 4).
export default defineConfig({
  test: { include: ["src/catalog.test.ts"] },
});
