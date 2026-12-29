const {chromium} = require('playwright'); const fs = require('fs');
const B = process.env.BASE || 'http://localhost:8765/', API = process.env.API || 'http://localhost:8790/', OUT = process.env.OUT || '/tmp/shots';
const ADMIN = (fs.readFileSync(require('path').join(__dirname, '..', 'backend', 'Code.gs'), 'utf8').match(/ADMIN_PASSWORD = '([^']*)'/) || [])[1];
const LOGIN = fs.readFileSync(require('path').join(__dirname, '..', 'backend', 'Code.gs'), 'utf8').match(/ADMIN_LOGIN = '([^']*)'/)[1];
const data = fs.readFileSync(require('path').join(__dirname, '..', 'data.js'), 'utf8').replace(/api: '[^']*'/, "api: '" + API + "'");
(async () => {
  const b = await chromium.launch(); const errs = [];
  const mk = async () => {const c = await b.newContext({viewport:{width:1366, height:900}, locale:'ru-RU', acceptDownloads:true}); await c.route('**/data.js*', r => r.fulfill({body:data, contentType:'application/javascript'}));
    await c.addInitScript(() => {const mm = window.matchMedia.bind(window); window.matchMedia = q => q === '(pointer:coarse)' ? {matches:true} : mm(q); navigator.canShare = d => !!(d && d.files); navigator.share = async d => {window.__shared = {name:d.files[0].name, text:d.text}}});
    const p = await c.newPage(); p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => {if (m.type() === 'error') errs.push('CE ' + m.text())}); return p};
  const panel = async p => {await p.waitForSelector('#drw.on .drw', {timeout:8000}); await p.waitForTimeout(150); await p.waitForFunction(() => {const e = document.querySelector('.pvb'); return e && !e.classList.contains('busy') && e.querySelectorAll('.pvs img').length}, null, {timeout:60000})};
  const send = async p => {await panel(p); await p.evaluate(() => window.__shared = null); await p.click('.drw [data-ch=whatsapp]'); await p.waitForFunction(() => window.__shared, null, {timeout:60000}); await p.waitForSelector('.snd-ok'); await p.click('[data-act=dclose]')};
  let fails = 0; const ok = (c, m) => {if (!c) fails++; console.log((c ? 'OK  ' : 'FAIL') + ' ' + m)};
  const A = await mk(), Bp = await mk(), Ad = await mk();
  // register on device A
  await A.goto(B + '#/register'); await A.waitForTimeout(500);
  ok(!(await A.content()).includes('Пока сервер'), 'no local-storage hint');
  await A.fill('[name=fn]', 'Aliya'); await A.fill('[name=ln]', 'Almas'); await A.fill('[name=agency]', 'Hub'); await A.fill('[name=city]', 'Алматы'); await A.fill('[name=email]', 'aliya@example.com');
  await A.fill('[name=phone]', '8 775 898 76 77'); await A.fill('[name=pass]', 'pass123'); await A.click('#authf button.gold'); await A.waitForTimeout(1200);
  ok((await A.evaluate(() => location.hash)) === '#/units', 'register via server');
  // duplicate on B
  await Bp.goto(B + '#/register'); await Bp.waitForTimeout(400);
  await Bp.fill('[name=fn]', 'X'); await Bp.fill('[name=agency]', 'Y'); await Bp.fill('[name=phone]', '+7 775 898 76 77'); await Bp.fill('[name=pass]', 'zzzzzz'); await Bp.click('#authf button.gold'); await Bp.waitForTimeout(800);
  ok((await Bp.textContent('#autherr')).includes('уже зарегистрирован'), 'duplicate rejected: ' + await Bp.textContent('#autherr'));
  // login on B (other device) with wrong then right password
  await Bp.goto(B + '#/login'); await Bp.waitForTimeout(400);
  await Bp.fill('[name=phone]', '+77758987677'); await Bp.fill('[name=pass]', 'wrong1'); await Bp.click('#authf button.gold'); await Bp.waitForTimeout(800);
  ok((await Bp.textContent('#autherr')).includes('Неверный пароль'), 'wrong pass: ' + await Bp.textContent('#autherr'));
  await Bp.fill('[name=pass]', 'pass123'); await Bp.click('[data-act=eyepass]'); ok((await Bp.getAttribute('[name=pass]', 'type')) === 'text', 'show password'); await Bp.click('#authf button.gold'); await Bp.waitForTimeout(1000);
  ok((await Bp.evaluate(() => location.hash)) === '#/units', 'login on second device');
  await Bp.goto(B + '#/login'); await Bp.waitForTimeout(200);
  // unknown phone
  const C = await mk(); await C.goto(B + '#/login'); await C.waitForTimeout(300); await C.fill('[name=phone]', '+90 533 000 00 00'); await C.fill('[name=pass]', 'abcdef'); await C.click('#authf button.gold'); await C.waitForTimeout(700); ok((await C.textContent('#autherr')).includes('не найден'), 'unknown phone');
  // KP on A + WhatsApp share (Web Share with PDF)
  await A.goto(B + '#/u/lp/A12'); await A.waitForTimeout(500); await A.click('[data-act=preset][data-id=dev48]'); await A.click('[data-act=addcalc]'); await send(A);
  const sh = await A.evaluate(() => window.__shared); ok(sh && sh.name.endsWith('.pdf'), 'share PDF ' + (sh && sh.name)); fs.writeFileSync(OUT + '/wa1.txt', sh.text);
  ok(/\*.+\*/.test(sh.text) && sh.text.includes('£') && sh.text.includes('+77758987677'), 'WhatsApp text formatted with price and agent phone');
  // second unit for multi text
  await A.goto(B + '#/u/lu/A01'); await A.waitForTimeout(400); await A.click('[data-act=addcalc]'); await panel(A);
  await A.fill('[data-o=note]', 'Оба объекта готовы, можно посмотреть на этой неделе.'); await A.waitForTimeout(1000); await send(A); await A.waitForTimeout(1500);
  fs.writeFileSync(OUT + '/wa2.txt', (await A.evaluate(() => window.__shared)).text);
  // admin
  await Ad.goto(B + '#/admin'); await Ad.waitForTimeout(400); await Ad.fill('[name=login]', LOGIN); await Ad.fill('[name=key]', 'bad'); await Ad.click('#admf button.gold'); await Ad.waitForTimeout(600); ok((await Ad.textContent('.err')).includes('Неверный'), 'admin bad pass');
  ok((await Ad.inputValue('[name=login]')) === LOGIN && !(await Ad.inputValue('[name=key]')), 'the login stays after a mistake, the password is cleared');
  await Ad.fill('[name=login]', 'nobody'); await Ad.fill('[name=key]', ADMIN); await Ad.click('#admf button.gold'); await Ad.waitForTimeout(700); ok((await Ad.textContent('.err')).includes('Неверный логин'), 'the right password with another login is refused');
  await Ad.fill('[name=login]', ' ' + LOGIN + ' '); await Ad.fill('[name=key]', ADMIN); await Ad.click('#admf button.gold'); await Ad.waitForTimeout(800);
  const t = await Ad.textContent('main'); ok(t.includes('Aliya Almas') && t.includes('aliya@example.com') && t.includes('+77758987677'), 'admin sees agent phone+email'); ok(!t.includes('КП собрано0') && (await Ad.textContent('.adm-k div:nth-child(3) b')) !== '0', 'admin KP count ' + await Ad.textContent('.adm-k div:nth-child(3) b'));
  await Ad.screenshot({path:OUT + '/adm1.png'});
  await Ad.click('[data-act=atab][data-k=offers]'); await Ad.waitForTimeout(300); ok((await Ad.$$eval('table.adm-t tbody tr', x => x.length)) >= 1, 'admin offers ' + await Ad.$$eval('table.adm-t tbody tr', x => x.length)); await Ad.screenshot({path:OUT + '/adm2.png'});
  await Ad.click('[data-act=atab][data-k=units]'); await Ad.click('[data-act=aproj][data-p=lu]'); await Ad.waitForTimeout(300);
  await Ad.selectOption('[data-akey="lu:A06"]', 's'); await Ad.waitForTimeout(800); await Ad.screenshot({path:OUT + '/adm3.png', fullPage:false});
  // agent B sees it sold after reload
  await Bp.goto(B + '#/p/lu'); await Bp.reload(); await Bp.waitForTimeout(1500);
  const sold = await Bp.evaluate(() => IGAPP.UK['lu:A06'].st); ok(sold === 's', 'agent sees sold status: ' + sold);
  ok(!(await Bp.$('[data-key="lu:A06"]')), 'sold unit has no add button');
  // reset password
  await Ad.click('[data-act=atab][data-k=agents]'); await Ad.waitForTimeout(200); await Ad.click('[data-act=areset]'); await Ad.fill('[name=np]', 'newpass9'); await Ad.click('#resetf button'); await Ad.waitForTimeout(800);
  await Bp.click('[data-act=logout]').catch(() => {}); await Bp.goto(B + '#/login'); await Bp.waitForTimeout(300); await Bp.fill('[name=phone]', '+7 775 898 7677'); await Bp.fill('[name=pass]', 'newpass9'); await Bp.click('#authf button.gold'); await Bp.waitForTimeout(900);
  ok((await Bp.evaluate(() => location.hash)) === '#/units', 'login with reset password');
  // block
  await Ad.click('[data-act=ablock]'); await Ad.waitForTimeout(800); await A.reload(); await A.waitForTimeout(1500); ok((await A.evaluate(() => location.hash)) === '#/', 'blocked agent logged out on reload');
  await Ad.click('[data-act=ablock]'); await Ad.waitForTimeout(800);
  // logo sync
  await Bp.goto(B + '#/me'); await Bp.waitForTimeout(300); await Bp.setInputFiles('#logof', require('path').join(__dirname, '..', 'img', 'lat-mark.png')); await Bp.waitForTimeout(1200);
  const D2 = await mk(); await D2.goto(B + '#/login'); await D2.waitForTimeout(300); await D2.fill('[name=phone]', '+77758987677'); await D2.fill('[name=pass]', 'newpass9'); await D2.click('#authf button.gold'); await D2.waitForTimeout(900);
  ok(await D2.evaluate(() => !!(JSON.parse(localStorage.getItem('lat-me')).logo)), 'logo available on another device');
  // mobile admin
  await Ad.setViewportSize({width:390, height:844}); await Ad.waitForTimeout(300); await Ad.screenshot({path:OUT + '/adm-m.png', fullPage:true});
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
