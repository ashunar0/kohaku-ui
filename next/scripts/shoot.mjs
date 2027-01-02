// examples の 3 つのアプリ（current・react・hono）を、light・dark で撮影し、横に並べて見る index.html を作る。
//   node scripts/shoot.mjs --out <保存先>                 3 つとも撮影する
//   node scripts/shoot.mjs --out <保存先> current react   指定したアプリだけを撮影する
//   node scripts/shoot.mjs --out <保存先> --before <前の保存先>/react
//                                                         前に撮影した画像を、変更前として今の kohaku と Kerf の間に並べる
// アプリはビルドしてから撮影する。撮影していないアプリは、前に撮影した画像をそのまま並べる。
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const examples = fileURLToPath(new URL("../examples/", import.meta.url));
// playwright は examples/current に入れている
const { chromium } = createRequire(join(examples, "current/package.json"))("playwright");

// title は各アプリの index.html の <title>。違うアプリを撮影していないかを、これで確認する
const APPS = {
  current: { label: "今の kohaku", title: "kohaku compare: current" },
  react: { label: "Kerf（React）", title: "kohaku compare: react" },
  hono: { label: "Kerf（Hono）", title: "kohaku compare: hono" },
};
const THEMES = ["light", "dark"];
// 今の kohaku にない種類の見本。Kerf だけで撮影する
const KERF_ONLY = ["table-plain", "tabs-subtle"];
// カレンダーの「今日」の印が、撮影した日によって変わらないようにする
const NOW = Date.parse("2026-11-10T09:00:00+09:00");

const args = process.argv.slice(2);
/** --out のように、次の引数に値を書くもの。読んだ分は args から取り除く */
const takePath = (option) => {
  const index = args.indexOf(option);
  const [, path] = index >= 0 ? args.splice(index, 2) : [];
  return path && resolve(path);
};
const out = takePath("--out");
const before = takePath("--before");
const names = args;
const unknown = names.filter((name) => !Object.hasOwn(APPS, name));
if (!out || unknown.length > 0) {
  console.error(`使い方: node scripts/shoot.mjs --out <保存先> [--before <変更前の画像のフォルダ>] [${Object.keys(APPS).join(" ")}]`);
  process.exit(1);
}
const targets = names.length > 0 ? names : Object.keys(APPS);

/** Spinner の弧の伸び縮みは SVG の中の動きで、ページから止められない。一番伸びた形に固定する */
const freezeSpinner = (css) =>
  css.replaceAll(/%3Canimate .*?\/%3E/g, "").replaceAll("stroke-dasharray='1 200'", "stroke-dasharray='90 200'");

/** dist を返すサーバー。ポートは空いているものを使う */
async function serve(root) {
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url, "http://localhost");
    const file = resolve(join(root, pathname === "/" ? "index.html" : pathname));
    if (!file.startsWith(root + sep) || !existsSync(file)) return response.writeHead(404).end();
    const body = extname(file) === ".css" ? freezeSpinner(readFileSync(file, "utf8")) : readFileSync(file);
    response.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" }).end(body);
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  return { server, base: `http://127.0.0.1:${server.address().port}/` };
}

/** 動いているものが止まるまで待つ。スピナーのように終わらない動きは、決まった時点で止める */
const settle = (page) =>
  page.evaluate(async () => {
    const frame = () => new Promise(requestAnimationFrame);
    const isEndless = (animation) => animation.effect.getComputedTiming().endTime === Infinity;
    const moving = () => document.getAnimations().filter((a) => a.playState === "running" && !isEndless(a));
    await document.fonts.ready;
    await frame();
    await frame();
    while (moving().length > 0) {
      await Promise.allSettled(moving().map((animation) => animation.finished));
      await frame();
    }
    for (const animation of document.getAnimations().filter(isEndless)) {
      animation.pause();
      animation.currentTime = 300;
    }
    await frame();
  });

const shown = (page, selector) => page.locator(selector).filter({ visible: true }).first().waitFor();

/** 開いた状態を撮るもの。名前は shared/content.ts の overlays と同じ */
const OVERLAYS = {
  dialog: { size: [720, 600], open: (page) => openDialog(page, "dialog") },
  "dialog-danger": { size: [720, 360], open: (page) => openDialog(page, "alertdialog") },
  select: { size: [480, 320], open: (page) => openList(page) },
  combobox: { size: [480, 440], open: (page) => openList(page) },
  "combobox-empty": {
    size: [480, 240],
    open: async (page) => {
      await page.getByRole("combobox").fill("該当しない名前");
      await shown(page, '[data-scope="combobox"][data-part="empty"]');
    },
  },
  "date-picker": {
    size: [480, 480],
    open: (page) => openCalendar(page),
  },
  "date-picker-hover": {
    size: [480, 480],
    open: async (page) => {
      await openCalendar(page);
      await page.locator("[data-in-range]:not([data-selected])").filter({ visible: true }).nth(2).hover();
    },
  },
  menu: {
    size: [480, 320],
    open: async (page) => {
      await page.getByRole("button").first().click();
      await page.getByRole("menuitem").nth(1).hover();
    },
  },
  popover: {
    size: [480, 320],
    open: async (page) => {
      await page.getByRole("button").first().click();
      await shown(page, '[data-scope="popover"][data-part="content"]');
    },
  },
  tooltip: {
    size: [480, 160],
    open: async (page) => {
      await page.getByRole("button").first().hover();
      await shown(page, '[data-scope="tooltip"][data-part="content"]');
    },
  },
  toast: {
    size: [480, 400],
    open: async (page) => {
      await page.getByRole("button").first().click();
      await page.waitForFunction(
        () => document.querySelectorAll('[data-scope="toast"][data-part="root"][data-mounted]').length === 3,
      );
    },
  },
};
async function openDialog(page, role) {
  await page.getByRole("button").first().click();
  await page.getByRole(role).waitFor();
}
async function openCalendar(page) {
  await page.getByRole("button", { name: "カレンダーを開く" }).click();
  await shown(page, '[data-scope="date-picker"][data-part="content"]');
}
async function openList(page) {
  await page.getByRole("combobox").click();
  await page.getByRole("option").first().waitFor();
}

async function shoot(app, browser) {
  const { label, title } = APPS[app];
  const root = join(examples, app);
  const build = spawnSync("pnpm", ["build"], { cwd: root, encoding: "utf8" });
  if (build.status !== 0) throw new Error(`${app} のビルドに失敗しました\n${build.stdout}${build.stderr}`);
  const dir = join(out, app);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });

  const { server, base } = await serve(join(root, "dist"));
  const jobs = THEMES.flatMap((theme) => [
    { theme, run: shootParts },
    { theme, run: shootStates },
    ...Object.keys(OVERLAYS).map((name) => ({ theme, name, run: shootOverlay })),
    ...["list", "form"].map((name) => ({ theme, name, run: shootScreen })),
  ]);
  const problems = [];
  const taken = [];
  const waiting = [...jobs.entries()];
  // テーマごとに 1 つのブラウザの状態を使い回し、同時に開くページは 6 つまでにする
  const contexts = Object.fromEntries(
    await Promise.all(THEMES.map(async (theme) => [theme, await openContext(browser)])),
  );
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let next = waiting.shift(); next; next = waiting.shift()) {
        const [index, { theme, name, run }] = next;
        taken[index] = [];
        await run({ app, title, theme, name, base, context: contexts[theme], dir, problems, shots: taken[index] });
      }
    }),
  );
  await Promise.all(Object.values(contexts).map((context) => context.close()));
  server.close();

  const shots = new Map();
  for (const { theme, size, ...shot } of taken.flat()) shots.set(shot.name, { ...shot, ...shots.get(shot.name), [theme]: size });
  writeFileSync(join(dir, "shots.json"), JSON.stringify({ app, label, pageTitle: title, shots: [...shots.values()] }, null, 2));
  console.log(`${label}（ページのタイトル: ${title}）: ${shots.size} 種類 × ${THEMES.length} を撮影しました`);
  return problems;
}

async function openContext(browser) {
  const context = await browser.newContext({ deviceScaleFactor: 2, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
  // Date だけを固定する。Playwright の clock は requestAnimationFrame も置き換えるので使わない
  await context.addInitScript((now) => {
    globalThis.Date = class extends Date {
      constructor(...values) {
        super(...(values.length > 0 ? values : [now]));
      }
      static now() {
        return now;
      }
    };
  }, NOW);
  return context;
}

async function openPage({ app, title, theme, base, context, problems }, query, [width, height]) {
  const page = await context.newPage();
  const report = (message) => problems.push(`${app} ${theme} ${query}: ${message}`);
  page.on("console", (message) => ["error", "warning"].includes(message.type()) && report(message.text()));
  page.on("pageerror", (error) => report(String(error)));
  await page.setViewportSize({ width, height });
  await page.goto(`${base}?${query}&theme=${theme}`);
  await page.locator("[data-title]").first().waitFor();
  const actual = await page.title();
  if (actual !== title) throw new Error(`${app} のページではありません（タイトル: ${actual}）`);
  await settle(page);
  return page;
}

/** target はページか、ページの中の要素。owner は data-title の付いた要素 */
async function save({ dir, theme, shots }, target, name, owner = target) {
  await settle(target.page?.() ?? target);
  const image = await target.screenshot({ path: join(dir, `${name}-${theme}.png`) });
  // PNG の先頭にある幅と高さ
  const size = { width: image.readUInt32BE(16) / 2, height: image.readUInt32BE(20) / 2 };
  shots.push({ name, title: await owner.getAttribute("data-title"), theme, size });
}

/** 高さの端数を切り上げ、上の部品の高さが変わっても、下の部品の描画の位置がずれないようにする */
const snap = (page) =>
  page.locator("[data-shot]").evaluateAll((elements) => {
    for (const element of elements) element.style.minHeight = `${Math.ceil(element.getBoundingClientRect().height)}px`;
  });

async function shootParts(job) {
  const page = await openPage(job, "page=parts", [560, 1600]);
  await page.locator('[data-shot="file-upload-selected"] input[type="file"]').setInputFiles([
    { name: "receipt-1.pdf", mimeType: "application/pdf", buffer: Buffer.alloc(125_000) },
    { name: "memo.txt", mimeType: "text/plain", buffer: Buffer.alloc(2_000) },
  ]);
  // Kerf には、最初から文字を表示する指定がないので、ボタンを押す
  for (const button of await page.locator("[data-show-password] button").all()) await button.click();
  await page.evaluate(() => document.activeElement?.blur());
  await page.mouse.move(0, 0);
  await snap(page);
  for (const element of await page.locator("[data-shot]").all()) {
    const name = await element.getAttribute("data-shot");
    const overflow = await element.evaluate((node) => node.scrollWidth - node.clientWidth);
    if (overflow > 0) job.problems.push(`${job.app} ${job.theme} ${name}: 横に ${overflow}px はみ出しています`);
    await save(job, element, name);
  }
  await page.close();
}

async function shootStates(job) {
  const page = await openPage(job, "page=states", [560, 1600]);
  await snap(page);
  for (const element of await page.locator("[data-shot]").all()) {
    const name = await element.getAttribute("data-shot");
    await page.mouse.move(0, 0);
    // マウスを重ねたあとで撮影のためにスクロールすると、別の要素に重なる。先に全体が見える位置へ移す
    await element.scrollIntoViewIfNeeded();
    if (name.startsWith("focus-")) {
      // 枠が表示されるように、キーボードで移す
      await element.evaluate((node) => node.focus());
      await page.keyboard.press("Tab");
      const isInside = await element.evaluate((node) => node !== document.activeElement && node.contains(document.activeElement));
      if (!isInside) job.problems.push(`${job.app} ${job.theme} ${name}: フォーカスが移りませんでした`);
    } else {
      await page.evaluate(() => document.activeElement?.blur());
      await element.locator("[data-target]").hover();
    }
    await save(job, element, name);
  }
  await page.close();
}

async function shootOverlay(job) {
  const { size, open } = OVERLAYS[job.name];
  const page = await openPage(job, `page=open&name=${job.name}`, size);
  await open(page);
  if (!["menu", "tooltip", "date-picker-hover"].includes(job.name)) await page.mouse.move(0, 0);
  await save(job, page, `open-${job.name}`, page.locator("[data-open]"));
  await page.close();
}

async function shootScreen(job) {
  const page = await openPage(job, `page=screen&name=${job.name}`, [1280, 900]);
  // 本文は AppShell の中でスクロールするので、全体が収まる高さに広げる
  const hidden = await page
    .locator('[data-scope="app-shell"][data-part="body"]')
    .evaluateAll((elements) => Math.max(...elements.map((element) => element.scrollHeight - element.clientHeight)));
  await page.setViewportSize({ width: 1280, height: 900 + Math.ceil(hidden) });
  await save(job, page, `screen-${job.name}`, page.locator("[data-screen]"));
  await page.close();
}

/** React と Hono は同じ CSS と同じ HTML なので、画像も一致するはず。違うものを表示する */
function compareReactAndHono() {
  const [react, hono] = ["react", "hono"].map((app) => join(out, app));
  if (![react, hono].every((dir) => existsSync(join(dir, "shots.json")))) return;
  const files = JSON.parse(readFileSync(join(react, "shots.json"), "utf8")).shots.flatMap(({ name }) =>
    THEMES.map((theme) => `${name}-${theme}.png`),
  );
  const isSame = (file) => existsSync(join(hono, file)) && readFileSync(join(react, file)).equals(readFileSync(join(hono, file)));
  const different = files.filter((file) => !isSame(file));
  console.log(`React と Hono で一致した画像: ${files.length - different.length} / ${files.length}`);
  if (different.length > 0) console.log(["違う画像", ...different].join("\n  "));
}

/** 3 つを横に並べて見るページ。画像だけを参照するので、ファイルを直接開いて表示できる */
function writeIndex() {
  // 変更前があれば、React 版と Hono 版の代わりに、変更前と変更後を並べる。Hono 版との違いは compareReactAndHono で調べる
  const columns = existsSync(join(out, "before"))
    ? { current: APPS.current.label, before: "変更前の Kerf", react: "変更後の Kerf" }
    : Object.fromEntries(Object.entries(APPS).map(([app, { label }]) => [app, label]));
  const apps = Object.entries(columns).map(([app, label]) => {
    const file = join(out, app, "shots.json");
    const shots = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).shots : [];
    return { app, label, shots: new Map(shots.map((shot) => [shot.name, shot])) };
  });
  const order = new Map(apps.flatMap(({ shots }) => [...shots.values()].map(({ name, title }) => [name, title])));
  const figure = ({ app, label, shots }, name, theme) => {
    const size = shots.get(name)?.[theme];
    if (!size) return `<div class="none">${app === "current" && KERF_ONLY.includes(name) ? "今の kohaku にはない種類" : "画像なし"}</div>`;
    const src = `${app}/${name}-${theme}.png`;
    return `<a href="${src}"><img src="${src}" width="${size.width}" height="${size.height}" loading="lazy" alt="${label}"></a>`;
  };
  const sections = [...order].map(
    ([name, title]) => `<section id="${name}"><h2>${title}</h2>${THEMES.map(
      (theme) => `<div class="images ${theme}">${apps.map((app) => figure(app, name, theme)).join("")}</div>`,
    ).join("")}</section>`,
  );
  writeFileSync(
    join(out, "index.html"),
    `<!doctype html>
<html lang="ja">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>kohaku の比較</title>
<style>
  :root { color-scheme: light; }
  :root:has(#dark:checked) { color-scheme: dark; }
  :root:has(#light:checked) .images.dark, :root:has(#dark:checked) .images.light { display: none; }
  body { margin: 0; font: 14px/1.6 system-ui, sans-serif; background: Canvas; color: CanvasText; }
  header { position: sticky; top: 0; padding: 12px 24px 8px; background: Canvas; border-bottom: 1px solid color-mix(in srgb, CanvasText 20%, Canvas); }
  header label { margin-inline-end: 16px; }
  .images, .names { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; align-items: start; }
  .names { margin-top: 8px; font-weight: 600; }
  section { padding: 24px 24px 0; scroll-margin-top: 80px; }
  h2 { margin: 0 0 8px; font-size: 16px; }
  img { display: block; max-width: 100%; height: auto; outline: 1px solid color-mix(in srgb, CanvasText 15%, Canvas); }
  .none { color: GrayText; }
  main { padding-bottom: 64px; }
</style>
<header>
  <label><input type="radio" name="theme" id="light" checked> light</label>
  <label><input type="radio" name="theme" id="dark"> dark</label>
  <div class="names">${apps.map(({ label }) => `<div>${label}</div>`).join("")}</div>
</header>
<main>
${sections.join("\n")}
</main>
</html>
`,
  );
  // アプリによって撮影した種類が違うと、並べて比べられない
  const taken = apps.filter(({ app, shots }) => app !== "before" && shots.size > 0);
  const isMissing = (app, shots, name) => !shots.has(name) && !(app === "current" && KERF_ONLY.includes(name));
  return taken.flatMap(({ app, shots }) =>
    [...order.keys()].filter((name) => isMissing(app, shots, name)).map((name) => `${app} に ${name} の画像がありません`),
  );
}

if (before) {
  if (!existsSync(join(before, "shots.json"))) throw new Error(`${before} に shots.json がありません`);
  rmSync(join(out, "before"), { recursive: true, force: true });
  cpSync(before, join(out, "before"), { recursive: true });
}

const browser = await chromium.launch();
const problems = [];
try {
  for (const app of targets) problems.push(...(await shoot(app, browser)));
} finally {
  await browser.close();
}
problems.push(...writeIndex());
compareReactAndHono();
console.log(`${join(out, "index.html")} を作成しました`);
if (problems.length > 0) {
  console.error(["問題があります", ...new Set(problems)].join("\n  "));
  process.exit(1);
}
