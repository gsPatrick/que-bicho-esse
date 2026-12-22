// Roda antes de cada build: dá um número à versão, para o app instalado saber que há uma nova.
import { writeFileSync } from "node:fs";

const version = String(Date.now());
writeFileSync("public/versao.txt", version);
writeFileSync(".env.production.local", `NEXT_PUBLIC_VERSION=${version}\n`);
