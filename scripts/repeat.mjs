// Roda `npm run test:db` N vezes seguidas e para na primeira falha.
// Uso: node scripts/repeat.mjs 20
import { spawnSync } from "node:child_process";

const times = Number(process.argv[2] ?? 20);
for (let run = 1; run <= times; run++) {
  const result = spawnSync("npm run test:db --silent", { stdio: "inherit", shell: true });
  if (result.status !== 0) {
    console.error(`\nFalhou na rodada ${run} de ${times}.`);
    process.exit(1);
  }
}
console.log(`\nPassou ${times} vezes seguidas.`);
