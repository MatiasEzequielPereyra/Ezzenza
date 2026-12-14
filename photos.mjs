import { mkdir, writeFile, readFile } from 'node:fs/promises';
const photos = {
  "wave": [
    "https://prod.parcoscom.hyperx.cloud/media/catalog/product/8/0/8011003858156_1_1.webp",
    "https://bizweb.dktcdn.net/100/495/179/products/missoni-wave-edt.png?v=1757938039007",
    "https://belvish.com/cdn/shop/files/Missoni-Wave.jpg?v=1707487007"
  ],
  "explorer": [
    "https://media.ulta.com/i/ulta/2548501?%24ProductCardNeutralBGLight%24=&fmt=auto&h=800&w=800",
    "https://mirageperfumes.com.au/cdn/shop/files/677289160_1_6_720x928__56188.jpg?v=1767946631"
  ],
  "scandal": [
    "https://static.thcdn.com/productimg/original/11707264-2474925749982856.jpg",
    "https://media.marionnaud.fr/medias/sys_master/prd-images/h56/h77/12442932969502/prd-back-101191150_2000x2000/prd-back-101191150-2000x2000.png"
  ],
  "dylan": [
    "https://media.ulta.com/i/ulta/2500264?fmt=auto&h=1080&w=1080",
    "https://media.sephora.eu/content/dam/digital/pim/published/V/VERSACE/363750/16790-media_swatch.jpg"
  ],
  "energy": [
    "https://media.ulta.com/i/ulta/2630388?fmt=auto&h=1080&w=1080",
    "https://epocacosmeticos.vteximg.com.br/arquivos/ids/890923-800-800/17501033597641.jpg?v=638901684991230000"
  ],
  "fraiche": [
    "https://media.ulta.com/i/ulta/2137630?fmt=png&w=720"
  ],
  "paradise": [
    "https://media.ulta.com/i/ulta/2638920?fmt=auto&h=600&w=600"
  ],
  "profondo": [
    "https://media.ulta.com/i/ulta/2626773?fmt=auto&h=1080&w=1080"
  ],
  "lightblue": [
    "https://www.sephora.com/productimages/sku/s2863264-main-zoom.jpg"
  ],
  "crystal": [
    "https://unaluka.com/cdn/shop/files/resizedImg_1000x1000_0_a08511e2-4e1e-4f80-ae1b-2cf9a46a74ee_2048x.jpg?v=1745418054",
    "https://f.fcdn.app/imgs/ff90ee/www.sanroque.com.uy/sanruy/0577/original/catalogo/72771_72771_1/1920-1200/perfume-versace-bright-crystal-edt-90ml-perfume-versace-bright-crystal-edt-90ml.jpg"
  ],
  "intense": [
    "https://beautyhouse.com/cdn/shop/files/02caml6ug7.png?v=1762297310&width=1080",
    "https://www.sephora.fr/on/demandware.static/-/Sites-masterCatalog_Sephora/default/dwf57e556e/images/hi-res/SKU/SKU_5351/660219_swatch.jpg"
  ],
  "ysly": [
    "https://media.ulta.com/i/ulta/2534072?w=600"
  ],
  "libre": [
    "https://www.sephora.com/productimages/sku/s2249746-main-zoom.jpg"
  ],
  "coral": [
    "https://saviapr.com/cdn/shop/files/3614273672412_VALENTINO_CORAL_FANTASY_M_3.4O_7fef8e02-ebad-4e6f-ab71-42490582d117.png?v=1765400716&width=1445",
    "https://juleriaque.vtexassets.com/arquivos/ids/254837-1440-auto/1008006.webp?quality=8&v=638816157975870000"
  ],
  "gio": [
    "https://media.ulta.com/i/ulta/2023546?fmt=auto&h=1600&w=1600",
    "https://www.armanibeauty.fr/dw/image/v2/AAQP_PRD/on/demandware.static/-/Sites-gac-master-catalog/default/dw224fc892/products/ww-00843-arm/3614273955539/3614273955539_acqua-di-gio-eau-de-toilette_200ml_main_v2.jpg"
  ],
  "elixir": [
    "https://media.ulta.com/i/ulta/2616350?fmt=auto&h=1080&w=1080",
    "https://media.marionnaud.at/medias/sys_master/prd-images/hb7/h61/12464496771102/prd-front-13492758_2000x2000/prd-front-13492758-2000x2000.jpg"
  ],
  "swy": [
    "https://media.marionnaud.fr/medias/sys_master/prd-images/h5e/h23/12407228039198/prd-back-101602668_2000x2000/prd-back-101602668-2000x2000.png",
    "https://www.drogaraia.com.br/_next/image?q=40&url=https%3A%2F%2Fproduct-data.raiadrogasil.io%2Fimages%2F16575562.webp&w=3840"
  ],
  "blush": [
    "https://www.sephora.com/productimages/sku/s2671832-main-zoom.jpg"
  ],
  "boss": [
    "https://media.ulta.com/i/ulta/2056402_alt01?fmt=auto&h=800&w=800",
    "https://www.koku.hu/buxus/images/products/697445_20294921674729847.jpg"
  ]
};
await mkdir('dist/photos', { recursive: true });
let source = await readFile('dist/app.js', 'utf8');
async function download([id, urls]) {
  for (const url of urls) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(6500), headers: { Accept: 'image/jpeg,image/png,image/webp' } });
      if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) continue;
      const bytes = Buffer.from(await response.arrayBuffer());
      if (bytes.length < 2500) continue;
      const ext = { 'image/webp':'webp', 'image/jpeg':'jpg', 'image/png':'png', 'image/avif':'avif' }[response.headers.get('content-type').split(';')[0]];
      if (!ext) continue;
      const path = 'photos/' + id + '.' + ext;
      await writeFile('dist/' + path, bytes);
      source = source.replace('photos/' + id + '.jpg', path);
      return;
    } catch { /* Try the alternate retailer. */ }
  }
  source = source.replace('photos/' + id + '.jpg', urls[0]);
  console.warn('External photo fallback:', id);
}
await Promise.all(Object.entries(photos).map(download));
await writeFile('dist/app.js', source);
