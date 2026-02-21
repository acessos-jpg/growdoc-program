const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function scrapeWallOfLove() {
  console.log('Iniciando scraping da Wall of Love...');

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    // Acessar a Wall of Love
    await page.goto('https://walloflove.growdoc.com.br/', {
      waitUntil: 'networkidle',
      timeout: 30000
    });

    console.log('Página carregada, aguardando conteúdo...');

    // Aguardar os cards de depoimentos carregarem
    await page.waitForSelector('[data-testid="testimonial-card"], .testimonial, .tweet-card, [class*="testimonial"]', {
      timeout: 10000
    }).catch(() => {
      console.log('Selector específico não encontrado, tentando genérico...');
    });

    // Tirar screenshot para debug
    await page.screenshot({ path: '/tmp/walloflove-debug.png', fullPage: true });
    console.log('Screenshot salvo em /tmp/walloflove-debug.png');

    // Extrair dados dos depoimentos
    const testimonials = await page.evaluate(() => {
      const results = [];

      // Tentar vários seletores possíveis
      const cards = document.querySelectorAll([
        '[data-testid="testimonial-card"]',
        '.testimonial',
        '.tweet-card',
        '[class*="testimonial"]',
        '[class*="card"]',
        'article',
        '.wall-item'
      ].join(', '));

      console.log(`Encontrados ${cards.length} cards`);

      cards.forEach((card, index) => {
        // Tentar extrair nome
        const nameEl = card.querySelector([
          '[data-testid="author-name"]',
          '.author-name',
          '.name',
          'h3',
          'h4',
          '.username',
          '[class*="name"]'
        ].join(', '));

        // Tentar extrair especialidade/título
        const titleEl = card.querySelector([
          '[data-testid="author-title"]',
          '.author-title',
          '.title',
          '.specialty',
          '[class*="title"]',
          '[class*="specialty"]'
        ].join(', '));

        // Tentar extrair texto do depoimento
        const textEl = card.querySelector([
          '[data-testid="testimonial-text"]',
          '.testimonial-text',
          '.text',
          'p',
          '[class*="text"]',
          '[class*="content"]'
        ].join(', '));

        // Tentar extrair imagem
        const imgEl = card.querySelector([
          '[data-testid="author-avatar"]',
          '.author-avatar',
          '.avatar img',
          'img',
          '[class*="avatar"] img',
          '[class*="image"]'
        ].join(', '));

        const name = nameEl?.textContent?.trim() || '';
        const title = titleEl?.textContent?.trim() || '';
        const text = textEl?.textContent?.trim() || '';
        const imageUrl = imgEl?.src || imgEl?.getAttribute('data-src') || '';

        if (name && text) {
          results.push({
            index,
            name,
            title,
            text: text.substring(0, 200) + (text.length > 200 ? '...' : ''),
            imageUrl
          });
        }
      });

      return results;
    });

    console.log(`\nEncontrados ${testimonials.length} depoimentos:\n`);
    testimonials.forEach((t, i) => {
      console.log(`${i + 1}. ${t.name} - ${t.title}`);
      console.log(`   Texto: ${t.text.substring(0, 100)}...`);
      console.log(`   Foto: ${t.imageUrl ? 'Sim' : 'Não'}`);
      console.log('');
    });

    // Salvar resultados
    const outputPath = path.join(__dirname, '..', 'public', 'data', 'testimonials.json');
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, JSON.stringify(testimonials, null, 2));
    console.log(`\nDados salvos em: ${outputPath}`);

    // Baixar as imagens
    const imagesDir = path.join(__dirname, '..', 'public', 'images', 'doctors');
    fs.mkdirSync(imagesDir, { recursive: true });

    for (let i = 0; i < testimonials.length; i++) {
      const t = testimonials[i];
      if (t.imageUrl) {
        try {
          const imageName = `doctor-${i + 1}.jpg`;
          const imagePath = path.join(imagesDir, imageName);

          // Baixar imagem
          const response = await page.goto(t.imageUrl, { timeout: 10000 });
          if (response) {
            const buffer = await response.body();
            fs.writeFileSync(imagePath, buffer);
            console.log(`✓ Imagem salva: ${imageName}`);
          }

          // Voltar para a página principal
          await page.goto('https://walloflove.growdoc.com.br/', {
            waitUntil: 'networkidle',
            timeout: 30000
          });
        } catch (e) {
          console.log(`✗ Erro ao baixar imagem ${i + 1}: ${e.message}`);
        }
      }
    }

    console.log('\n✓ Scraping concluído!');

  } catch (error) {
    console.error('Erro durante scraping:', error.message);

    // Screenshot do erro
    try {
      await page.screenshot({ path: '/tmp/walloflove-error.png', fullPage: true });
      console.log('Screenshot de erro salvo em /tmp/walloflove-error.png');
    } catch {}

  } finally {
    await browser.close();
  }
}

scrapeWallOfLove();
