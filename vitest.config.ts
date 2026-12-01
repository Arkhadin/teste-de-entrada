import { defineConfig } from "vitest/config";

// `npm test`: the tests that need nothing but Node.
export default defineConfig({
  test: { include: ["src/**/*.test.ts"], exclude: ["src/**/*.db.test.ts"] },
});
