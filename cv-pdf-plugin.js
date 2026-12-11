// Prints each built CV page to its PDF with headless Chrome after every
// production build, so the downloadable CV is always generated from the HTML —
// edit src/data/profile.js or the CV styles, never the PDF.
// Override the browser with CHROME_PATH.
import { execFile } from 'node:child_process';
import process from 'node:process';
import { createReadStream, existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { promisify } from 'node:util';
import { join, resolve } from 'node:path';
import { preview } from 'vite';

const PAGES = [
  ['cv.html', 'Nguyen-Hoai-Nam_Software-AI-Platform-Engineer.pdf'],
  ['cv-vi.html', 'Nguyen-Hoai-Nam_Software-AI-Platform-Engineer_VI.pdf'],
  ['cv-detailed.html', 'Nguyen-Hoai-Nam_Software-AI-Platform-Engineer_Detailed.pdf'],
  ['cv-detailed-vi.html', 'Nguyen-Hoai-Nam_Software-AI-Platform-Engineer_Detailed_VI.pdf'],
];

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome-stable',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
];

export default function cvPdf() {
  let config;
  return {
    name: 'cv-pdf',
    configResolved(resolved) {
      config = resolved;
    },
    configureServer(server) {
      // In dev mode, Vite's SPA fallback otherwise returns index.html (200 text/html)
      // for unbuilt *.pdf routes. Serve dist/*.pdf when present or redirect to the HTML CV.
      server.middlewares.use((req, res, next) => {
        const pathOnly = (req.url || '').split('?')[0];
        const match = PAGES.find(([, pdf]) => pathOnly === `${config.base}${pdf}`);
        if (!match) return next();

        const [htmlPage, pdfName] = match;
        const builtPdf = resolve(config.root, config.build.outDir, pdfName);
        if (existsSync(builtPdf)) {
          const { size } = statSync(builtPdf);
          res.writeHead(200, {
            'Content-Type': 'application/pdf',
            'Content-Length': size,
            'Content-Disposition': `inline; filename="${pdfName}"`,
            'Cache-Control': 'no-store',
          });
          createReadStream(builtPdf).pipe(res);
          return;
        }

        res.writeHead(302, {
          Location: `${config.base}${htmlPage}`,
          'Cache-Control': 'no-store',
        });
        res.end();
      });
    },
    async closeBundle() {
      if (config?.command !== 'build') return;
      const chrome = CHROME_CANDIDATES.find((p) => p && existsSync(p));
      if (!chrome) {
        config.logger.warn('[cv-pdf] no Chrome/Chromium found (set CHROME_PATH) — CV PDFs not generated');
        return;
      }

      const outDir = resolve(config.root, config.build.outDir);
      const server = await preview({
        root: config.root,
        base: config.base,
        configFile: false,
        logLevel: 'silent',
        build: { outDir },
        preview: { port: 0, open: false },
      });
      const profile = mkdtempSync(join(tmpdir(), 'cv-pdf-'));

      try {
        for (const [page, pdf] of PAGES) {
          const url = new URL(`${config.base}${page}`, server.resolvedUrls.local[0]).href;
          // async: the preview server lives in this process and must keep serving
          await promisify(execFile)(
            chrome,
            [
              '--headless',
              '--disable-gpu',
              '--no-pdf-header-footer',
              '--export-tagged-pdf',
              // own profile, so a running desktop Chrome doesn't swallow the call
              `--user-data-dir=${profile}`,
              ...(process.env.CI ? ['--no-sandbox'] : []),
              `--print-to-pdf=${join(outDir, pdf)}`,
              url,
            ],
            { timeout: 60_000 },
          );
          config.logger.info(`[cv-pdf] ${url} → ${config.build.outDir}/${pdf}`);
        }
      } finally {
        await server.close();
        rmSync(profile, { recursive: true, force: true });
      }
    },
  };
}
