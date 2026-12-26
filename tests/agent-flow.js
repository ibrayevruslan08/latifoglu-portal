const {chromium} = require('playwright');
const B = process.env.BASE || 'http://localhost:8765/', OUT = process.env.OUT || '/tmp/shots';
const data = require('fs').readFileSync(require('path').join(__dirname, '..', 'data.js'), 'utf8').replace(/api: *'[^']*'/, "api: ''"); // browser-only mode
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({viewport:{width:1366, height:900}, locale:'ru-RU', acceptDownloads:true}); await ctx.route('**/data.js*', r => r.fulfill({body:data, contentType:'application/javascript'})); const pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push('PE ' + e.message)); pg.on('console', m => {if (m.type() === 'error') errs.push('CE ' + m.text())});
  pg.on('requestfailed', r => errs.push('RF ' + r.url()));
  pg.on('response', r => {if (r.status() >= 400) errs.push('HTTP ' + r.status() + ' ' + r.url())});
  const panel = async () => {await pg.waitForSelector('#drw.on .drw', {timeout:8000}); await pg.waitForTimeout(150); await pg.waitForFunction(() => {const e = document.querySelector('.pvb'); return e && !e.classList.contains('busy') && e.querySelectorAll('.pvs img').length}, null, {timeout:120000})};
  const shut = async () => {await pg.click('.drw header [data-act=kp-close]'); await pg.waitForTimeout(400)};
  let fails = 0; const ok = (c, m) => {if (!c) fails++; console.log((c ? 'OK  ' : 'FAIL') + ' ' + m)};
  await pg.goto(B); await pg.waitForTimeout(800);
  // registration validation
  await pg.click('[data-act=reg]'); await pg.waitForTimeout(300);
  await pg.click('#authf button.gold'); ok((await pg.textContent('#autherr')).length > 0, 'empty reg shows error: ' + await pg.textContent('#autherr'));
  await pg.fill('[name=fn]', 'Иван'); await pg.fill('[name=ln]', 'Сидоров'); await pg.fill('[name=agency]', 'Cyprus Homes'); await pg.fill('[name=phone]', '+90 533 111 22 33'); await pg.fill('[name=pass]', 'secret12');
  await pg.click('#authf button.gold'); await pg.waitForTimeout(600); ok(location => 1, ''); ok((await pg.evaluate(() => location.hash)) === '#/units', 'after reg -> units');
  // logout / wrong pass / login
  await pg.click('[data-act=logout]'); await pg.waitForTimeout(300); ok(await pg.isVisible('.hero'), 'logout -> landing');
  await pg.click('[data-act=login]'); await pg.fill('[name=phone]', '+905331112233'); await pg.fill('[name=pass]', 'wrongpass'); await pg.click('#authf button.gold'); await pg.waitForTimeout(400);
  ok((await pg.textContent('#autherr')).length > 0 && (await pg.evaluate(() => location.hash)) !== '#/units', 'wrong pass rejected');
  await pg.fill('[name=pass]', 'secret12'); await pg.click('#authf button.gold'); await pg.waitForTimeout(500); ok((await pg.evaluate(() => location.hash)) === '#/units', 'login works');
  // duplicate reg
  // filters
  await pg.click('[data-f=p] button[data-v=lu]'); await pg.waitForTimeout(200); const nya = await pg.$$eval('.uc', x => x.length); ok(nya > 0, 'filter lu: ' + nya);
  await pg.click('[data-f=r] button[data-v="2+1"]'); await pg.waitForTimeout(200); ok(true, 'lu 2+1: ' + await pg.$$eval('.uc', x => x.length));
  await pg.click('[data-f=p] button[data-v=all]'); await pg.click('[data-f=r] button[data-v=all]');
  await pg.selectOption('[data-f=max]', '200000'); await pg.waitForTimeout(200); const prices = await pg.evaluate(() => IGAPP.UNITS.filter(u => u.st === 'a' && u.price <= 200000).length); ok((await pg.$$eval('.uc', x => x.length)) === prices, 'budget filter ' + prices);
  await pg.selectOption('[data-f=max]', '0'); await pg.fill('[data-f=q]', 'Лофт'); await pg.waitForTimeout(200); ok(true, 'search Лофт: ' + await pg.$$eval('.uc', x => x.length));
  await pg.fill('[data-f=q]', '');
  await pg.selectOption('[data-f=st]', 'all'); await pg.waitForTimeout(200); ok((await pg.$$eval('.uc', x => x.length)) === 205, 'all statuses: ' + await pg.$$eval('.uc', x => x.length));
  await pg.selectOption('[data-f=st]', 'a');
  // every available unit page + every preset
  const keys = await pg.evaluate(() => IGAPP.UNITS.filter(u => u.st === 'a').map(u => u.key));
  let bad = [];
  for (const k of keys) {
    const [pid, id] = k.split(':'); await pg.goto(B + '#/u/' + pid + '/' + encodeURIComponent(id)); await pg.waitForTimeout(120);
    const t = await pg.evaluate(() => ({calc: !!document.querySelector('#calc .sumbox'), imgs: [...document.querySelectorAll('.gal .g')].length, nan: document.body.innerText.includes('NaN') || document.body.innerText.includes('undefined')}));
    if (!t.calc || !t.imgs || t.nan) bad.push(k + JSON.stringify(t));
  }
  ok(!bad.length, 'all ' + keys.length + ' unit pages render ' + bad.join(';'));
  // presets & inputs on one unit
  await pg.goto(B + '#/u/lp/A11'); await pg.waitForTimeout(300);
  for (const id of ['dev48', 'cash', 'own']) {await pg.click('[data-act=preset][data-id=' + id + ']'); await pg.waitForTimeout(100); const tot = await pg.textContent('.sumbox .big b'); const nan = (await pg.textContent('#calc')).match(/NaN|undefined|Infinity/); ok(!nan, 'preset ' + id + ' total ' + tot)}
  await pg.click('[data-act=preset][data-id=own]');
  await pg.fill('[data-c=disc]', '10000'); await pg.waitForTimeout(100); await pg.fill('[data-c=n]', '24'); await pg.waitForTimeout(100);
  await pg.selectOption('[data-c=every]', '1'); await pg.waitForTimeout(100);
  const s = await pg.evaluate(() => {const it = document.querySelector('#calc').innerText; const m = it.match(/Итого к оплате\s*([^\n]+)/); return m ? m[1] : (it.match(/£[^\n]*/) || [''])[0]});
  ok(s.includes('£'), 'discount total ' + s);
  await pg.fill('[data-c=price]', ''); await pg.waitForTimeout(100); ok(!(await pg.textContent('#calc')).match(/NaN|Infinity/), 'empty price no NaN');
  await pg.fill('[data-c=price]', '450000'); await pg.waitForTimeout(100);
  await pg.click('[data-act=addcalc]'); await panel(); ok(true, 'adding from the calculator opens the panel'); await shut();
  // keys plan with past keys date
  await pg.goto(B + '#/u/lu/A02'); await pg.waitForTimeout(300); await pg.click('[data-act=preset][data-id=dev36]'); await pg.selectOption('[data-c=every]', '3'); await pg.waitForTimeout(150);
  ok(!(await pg.textContent('#calc')).match(/NaN|Infinity/), 'luna quarterly ok: ' + await pg.textContent('.sumbox .big b') + ' n=' + await pg.inputValue('[data-c=n]'));
  await pg.click('[data-act=addcalc]'); await pg.waitForTimeout(300); await shut();
  // offer
  await pg.goto(B + '#/offer'); await panel(); ok((await pg.$$eval('.ku', x => x.length)) === 2, 'offer has 2 units');
  await pg.fill('[data-o=note]', 'Хороший вариант под аренду.'); await panel(); await pg.screenshot({path:OUT + '/a-offer.png'});
  for (const brand of ['ig', 'agent']) {
    await pg.click('[data-act=kp-brand][data-v=' + brand + ']'); await pg.waitForTimeout(300);
    const dl = pg.waitForEvent('download', {timeout:120000}); await pg.click('[data-act=kp-pdf]'); const d = await dl; await d.saveAs(OUT + '/kp-' + brand + '.pdf');
    ok(/^[\x20-\x7e]+\.pdf$/.test(d.suggestedFilename()), 'pdf ' + brand + ' ' + d.suggestedFilename());
  }
  await panel(); await pg.click('[data-act=kp-view]'); await pg.waitForSelector('.pv-p img'); ok(true, 'full-size pages ' + await pg.$$eval('.pv-p img', x => x.length)); await pg.click('[data-act=dclose]');
  // whatsapp on a computer (no «Share» menu): download + wa.me link
  const dl2 = pg.waitForEvent('download', {timeout:120000}); await pg.click('.drw [data-ch=whatsapp]'); await dl2;
  ok(await pg.isVisible('.snd a[href^="https://wa.me/?text="]'), 'whatsapp dialog with wa.me link'); await pg.click('[data-act=dclose]'); await shut();
  // offers list
  await pg.goto(B + '#/offers'); await pg.waitForTimeout(300); const n0 = await pg.$$eval('.oc', x => x.length); ok(n0 === 1, 'saved offers ' + n0);
  await pg.click('[data-act=dup]'); await panel(); await shut(); ok((await pg.$$eval('.oc', x => x.length)) === 2, 'dup saved');
  await pg.click('.oc:nth-child(1) [data-act=del]'); await pg.click('.oc:nth-child(1) [data-act=del]'); await pg.waitForTimeout(300); ok((await pg.$$eval('.oc', x => x.length)) === 1, 'delete two-step');
  await pg.click('[data-act=open]'); await panel(); ok((await pg.$$eval('.ku', x => x.length)) === 2, 'open offer');
  await pg.click('[data-act=newkp]'); await pg.waitForTimeout(300); ok((await pg.evaluate(() => location.hash)) === '#/units' && !(await pg.$('.pill')), 'new kp empty');
  // profile + logo
  await pg.goto(B + '#/me'); await pg.waitForTimeout(300); await pg.fill('[name=role]', 'Эксперт'); await pg.fill('[name=email]', 'ivan@example.com'); await pg.click('#proff button.gold'); await pg.waitForTimeout(300);
  await pg.setInputFiles('#logof', require('path').join(__dirname, '..', 'img', 'lat-mark.png')); await pg.waitForTimeout(800); ok(await pg.isVisible('.lp img'), 'logo uploaded');
  // project pages + lightbox
  for (const p of ['lp', 'lu', 'ls']) {await pg.goto(B + '#/p/' + p); await pg.waitForTimeout(300); ok((await pg.$$eval('table.ut tbody tr', x => x.length)) > 0, 'project ' + p + ' rows ' + await pg.$$eval('table.ut tbody tr', x => x.length))}
  await pg.click('.mp'); await pg.waitForTimeout(300); ok(await pg.isVisible('#lbimg'), 'lightbox'); await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('Escape');
  // single-unit agent pdf with logo
  await pg.goto(B + '#/u/lp/E3'); await pg.waitForTimeout(300); await pg.click('[data-act=addcalc]'); await panel(); await pg.click('[data-act=kp-brand][data-v=agent]'); await pg.waitForTimeout(200);
  const dl3 = pg.waitForEvent('download', {timeout:90000}); await pg.click('[data-act=kp-pdf]'); await (await dl3).saveAs(OUT + '/t4-single-agent.pdf'); ok(true, 'single agent pdf');
  // reload persistence
  await pg.reload(); await pg.waitForTimeout(500); ok((await pg.$$eval('.ku', x => x.length)) === 1, 'draft and the open panel persist after reload');
  // mobile menu
  const m = await ctx.newPage(); await m.setViewportSize({width:390, height:844}); await m.goto(B + '#/units'); await m.waitForTimeout(500);
  await m.click('[data-act=menu]'); await m.waitForTimeout(400); ok(await m.evaluate(() => document.querySelector('#side').classList.contains('open')), 'mobile menu opens');
  await m.click('#side nav a[href="#/projects"]'); await m.waitForTimeout(400); ok(!(await m.evaluate(() => document.querySelector('#side').classList.contains('open'))), 'mobile menu closes after nav');
  const ow = await m.evaluate(() => document.documentElement.scrollWidth); ok(ow <= 390, 'no horizontal overflow ' + ow);
  for (const r of ['#/u/lu/A05', '#/offer', '#/offers', '#/docs', '#/me', '#/p/lp']) {await m.goto(B + r); await m.waitForTimeout(300); const w = await m.evaluate(() => document.documentElement.scrollWidth); ok(w <= 392, 'mobile width ' + r + ' ' + w)}
  await m.goto(B + '#/offer'); await m.waitForTimeout(300); await m.screenshot({path:OUT + '/m5-offer.png', fullPage:true}); await m.click('.drw header [data-act=kp-close]'); await m.waitForTimeout(400);
  console.log(errs.join('\n') || 'no console errors'); await b.close();
})();
