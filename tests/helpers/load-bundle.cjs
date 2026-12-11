const path = require('node:path');
const main = process.env.SIGNATURE_TEST_BUNDLE || path.resolve(__dirname,'../../dist/ha-signature-cards.js');

module.exports = async function loadBundle(page) {
  const base = 'http://signature-assets.test/local/community/ha-signature-cards/';
  await page.route(base+'*.js*', route => {
    const name = path.basename(new URL(route.request().url()).pathname);
    return route.fulfill({path:name === 'ha-signature-cards.js' ? main : path.join(path.dirname(main),name),
      contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}});
  });
  await page.addScriptTag({url:base+'ha-signature-cards.js?v=test',type:'module'});
};
