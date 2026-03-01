const pptxgen = require('pptxgenjs');
const html2pptx = require('C:/Users/老K/.codex/skills/.system/pptx/scripts/html2pptx');

async function build() {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'Codex';
  pptx.title = '未来学习空间-产品介绍';

  const slides = [
    'pptx_slides/slide-01.html',
    'pptx_slides/slide-02.html',
    'pptx_slides/slide-03.html',
    'pptx_slides/slide-04.html',
    'pptx_slides/slide-05.html',
    'pptx_slides/slide-06.html',
    'pptx_slides/slide-07.html',
    'pptx_slides/slide-08.html',
    'pptx_slides/slide-09.html',
    'pptx_slides/slide-10.html',
    'pptx_slides/slide-11.html',
    'pptx_slides/slide-12.html'
  ];

  for (const file of slides) {
    await html2pptx(file, pptx);
  }

  await pptx.writeFile({ fileName: 'future-learning-space-product.pptx' });
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
