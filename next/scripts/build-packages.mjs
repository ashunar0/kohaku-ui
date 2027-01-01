#!/usr/bin/env node
// packages/react と packages/hono を、npm に公開する形にする。
//   pnpm build:packages          dist/ と css/ を作る
//   pnpm build:packages --pack   続けて packages/.tarballs/ に .tgz を作る
// CSS は packages/css にあるものを、両方のパッケージに入れる
import { execFileSync } from "node:child_process";
import { cp, mkdir, rm } from "node:fs/promises";

process.chdir(new URL("..", import.meta.url).pathname);
const run = (command, ...args) => execFileSync(command, args, { stdio: "inherit" });

for (const name of ["react", "hono"]) {
  for (const dir of ["dist", "css"]) await rm(`packages/${name}/${dir}`, { recursive: true, force: true });
  run("node_modules/.bin/tsc", "-p", `packages/${name}`);
  await cp("packages/css", `packages/${name}/css`, { recursive: true });
  // アイコンの形に Lucide を使っているので、そのライセンスの表記も入れる
  for (const file of ["LICENSE", "THIRD_PARTY_LICENSES"]) await cp(`packages/${file}`, `packages/${name}/${file}`);
}

if (process.argv.includes("--pack")) {
  const target = new URL("../packages/.tarballs", import.meta.url).pathname;
  await rm(target, { recursive: true, force: true });
  await mkdir(target);
  for (const name of ["react", "hono"])
    run("pnpm", "--dir", `packages/${name}`, "pack", "--pack-destination", target);
}
