import scrape from 'website-scraper';
import PuppeteerPlugin from 'website-scraper-puppeteer';
import SaveToExistingDirectoryPlugin from 'website-scraper-existing-directory';

const PASTA_ALVO = 'deolane-clone-doentio';
const DOMINIO_ALVO = 'www.deolanebeauty.com.br';

async function main() {
  const url = `https://${DOMINIO_ALVO}`;
  const directory = `${process.cwd()}\\${PASTA_ALVO}`;

  try {
    const baseDomain = DOMINIO_ALVO.replace(/^www\./, '');
    const allowedHosts = new Set([
      DOMINIO_ALVO,
      baseDomain,
      `www.${baseDomain}`,
      'images.tcdn.com.br',
      'fonts.googleapis.com',
      'fonts.gstatic.com'
    ]);

    const result = await scrape({
      urls: [url],
      directory,
      recursive: true,
      maxRecursiveDepth: 10,
      maxDepth: 5,
      requestConcurrency: 8,
      filenameGenerator: 'bySiteStructure',
      request: {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36'
        }
      },
      urlFilter: (currentUrl) => {
        try {
          const u = new URL(currentUrl, url);
          const host = u.host;
          const hostname = host.replace(/^www\./, '');
          const excluded = ['google.com', 'googletagmanager.com', 'facebook.com', 'instagram.com', 'tiktok.com', 'youtube.com'];
          if (excluded.some(d => hostname === d || hostname.endsWith('.' + d))) return false;
          return hostname === baseDomain || hostname.endsWith('.' + baseDomain) || allowedHosts.has(host) || allowedHosts.has(hostname);
        } catch {
          return true; // não bloquear se não conseguirmos analisar
        }
      },
      subdirectories: [
        { directory: 'img', extensions: ['.jpg', '.jpeg', '.png', '.svg', '.gif', '.webp'] },
        { directory: 'js', extensions: ['.js'] },
        { directory: 'css', extensions: ['.css'] }
      ],
      prettifyUrls: false,
      defaultFilename: 'index.html',
      ignoreErrors: true,
      plugins: [
        new PuppeteerPlugin({
          launchOptions: { headless: true },
          gotoOptions: { waitUntil: 'domcontentloaded', timeout: 90000 },
          scrollToBottom: { timeout: 60000, viewportN: 10 }
        }),
        new SaveToExistingDirectoryPlugin()
      ]
    });

    console.log(`Download concluído. Total de recursos: ${result?.length ?? 0}`);
  } catch (err) {
    console.error('Erro ao espelhar o site:', err);
    process.exit(1);
  }
}

main();