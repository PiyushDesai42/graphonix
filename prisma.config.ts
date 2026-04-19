import path from "node:path";
import fs from "node:fs";
import dotenv from "dotenv";
import { defineConfig, env } from "prisma/config";

for (const name of [".env.local", ".env"]) {
  const p = path.resolve(process.cwd(), name);
  if (fs.existsSync(p)) dotenv.config({ path: p, override: false });
}

export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  datasource: {
    url: env("DATABASE_URL"),
  },
  migrations: {
    seed: "tsx prisma/seed.ts",
  },
});
