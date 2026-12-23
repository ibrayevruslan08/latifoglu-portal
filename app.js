/* Latifoğlu Development · agent portal */
(() => {
'use strict';
const D = window.IG;
const I18 = window.CCI18N || {LANGS:[['ru', 'Русский', 'RU']], tr:s => s, lang:'ru', watch(){}, set(){}};
/* currency of the offer: fx.js */
const FX = window.KPFX || {init(){}, box:() => '', attr:() => '', wa:s => s};
const kpLang = () => (OFFER && OFFER.lang) || I18.lang;
const langSel = (cls = '') => I18.LANGS.length > 1 ? `<label class="lsel ${cls}" data-notr><span class="sr">Language</span><select data-lang aria-label="Language">${I18.LANGS.map(([k, n, c]) => `<option value="${k}"${I18.lang === k ? ' selected' : ''}>${c}</option>`).join('')}</select></label>` : '';
const langHtml = (cls = '') => I18.LANGS.length > 1 ? `<div class="lng ${cls}" data-notr role="group" aria-label="Language">${I18.LANGS.map(([k, n, c]) => `<button type="button" data-act="lang" data-l="${k}" title="${n}" aria-pressed="${I18.lang === k}">${c}</button>`).join('')}</div>` : '';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const num = v => {const n = parseFloat(String(v ?? '').replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : 0};
const money = n => '£\u202f' + Math.round(n || 0).toLocaleString('ru-RU');
const m2 = n => n ? String(n).replace('.', ',') + '\u202fм²' : '';
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => ymd(new Date());
const fdate = s => {if (!s) return ''; const [y, m, d] = s.slice(0, 10).split('-'); return (d ? d + '.' : '') + m + '.' + y};
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const img = (n, s) => n ? (n.includes('/') ? n : 'img/' + n + (s ? '-s' : '') + '.jpg') : '';
const plural = (n, a, b, c) => {n = Math.abs(n) % 100; const d = n % 10; return n > 10 && n < 20 ? c : d > 1 && d < 5 ? b : d === 1 ? a : c};
const store = {
  get(k, d) {try {const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v)} catch (e) {return d}},
  set(k, v) {try {localStorage.setItem(k, JSON.stringify(v)); return true} catch (e) {return false}},
  del(k) {try {localStorage.removeItem(k)} catch (e) {}}
};
const toast = (s, ms = 2600) => {const e = $('#toast'); e.textContent = s; e.hidden = false; clearTimeout(e._t); e._t = setTimeout(() => e.hidden = true, ms)};
const IC = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15v3"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  out:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="M5 12l5 5 9-10"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  pdf:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14l3 3 3-3"/>',
  wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  pin:'<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>', tour:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'
};
const ic = n => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>';

/* ---------- data ---------- */
const PJ = Object.fromEntries(D.projects.map(p => [p.id, p]));
const TY = {}; D.projects.forEach(p => p.types.forEach(t => TY[p.id + ':' + t.id] = t));
D.projects.forEach(p => p.units.forEach(u => {u.st0 = u.st; u.pr0 = u.price || 0}));
const UNITS = D.projects.flatMap(p => p.units.map(u => ({...u, pid:p.id, key:p.id + ':' + u.id})));
const UK = Object.fromEntries(UNITS.map(u => [u.key, u]));
const typeOf = u => TY[u.pid + ':' + u.t] || {name:'', cat:'', ext:[], int:[], plans:[], feat:[]};
const ulabel = u => (u.label || ('№ ' + u.id));
const uname = u => {const t = typeOf(u); return t.name + ' · ' + ulabel(u)};
const kindOf = u => u.kind || typeOf(u).cat;
const cover = u => {const t = typeOf(u); return (t.real && t.real[0] && u.st === 'a' && realFor(u)) ? t.real[0] : t.ext[0] || PJ[u.pid].hero};
const realFor = u => !!typeOf(u).real;
const ST = {a:'Свободен', r:'Резерв', s:'Продан'};
const CAT = [['all', 'Все'], ['Студия', 'Студия'], ['1+1', '1+1'], ['2+1', '2+1'], ['3+1', '3+1']];
const avail = p => p.units.filter(u => u.st === 'a');
const minPrice = us => {const p = us.map(u => u.price).filter(Boolean); return p.length ? Math.min(...p) : 0};

/* ---------- payment calculator ---------- */
const PLANS = Object.fromEntries(D.plans.map(p => [p.id, p]));
const addM = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), 28));
const MON = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const MONF = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
const dmy = d => pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear();
const monthsBetween = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth();
const projPlans = pid => (PJ[pid] && PJ[pid].plans || D.plans.map(x => x.id)).map(id => PLANS[id]).filter(Boolean);
function defPlan(id, pid){if (!id || id === 'dev') id = (projPlans(pid)[0] || D.plans[0]).id; const P = PLANS[id] || D.plans[0]; const p = {...P.p, id:P.id, disc:0, start:today()}; if (p.keys) {const k = addM(new Date(), 12); p.keysDate = k.getFullYear() + '-' + pad(k.getMonth() + 1)} return p}
function schedule(price, p){
  p = p || defPlan(); price = Math.max(0, num(price));
  const disc = Math.min(price, Math.max(0, num(p.disc))), net = price - disc;
  const start = p.start ? new Date(p.start + 'T12:00:00') : new Date();
  const rows = [];
  const dep = Math.min(net, Math.max(0, num(p.dep)));
  const downPct = Math.min(100, Math.max(0, num(p.down)));
  const downTotal = Math.max(dep, net * downPct / 100);
  if (dep > 0) rows.push({d:start, l:'Депозит (бронирование)', a:dep, k:'dep'});
  const downD = addM(start, Math.max(0, num(p.downIn)));
  if (downTotal - dep > 0.5) rows.push({d:downD, l:downPct >= 100 ? 'Оплата остатка' : 'Первый взнос до ' + downPct + '%', a:downTotal - dep, k:'down'});
  let rest = net - downTotal; const every = Math.max(1, num(p.every) || 1);
  const mk = Math.max(0, num(p.mk)); const markup = rest * mk / 100; rest += markup;
  let keysD = null, n1 = 0, n2 = 0;
  if (rest > 0.5) {
    if (p.keys && p.keysDate) {
      keysD = new Date(p.keysDate + '-15T12:00:00');
      const pre = Math.min(rest, (net + markup) * Math.max(0, num(p.keysShare)) / 100); const post = rest - pre;
      n1 = Math.max(1, Math.floor(monthsBetween(downD, keysD) / every));
      for (let i = 1; i <= n1; i++) rows.push({d:addM(downD, i * every), l:'Взнос ' + i + ' из ' + n1 + ' до ключей', a:pre / n1, k:'pre'});
      n2 = Math.max(post > 0.5 ? 1 : 0, Math.round(num(p.after)));
      for (let i = 1; i <= n2; i++) rows.push({d:addM(keysD, i * every), l:'Взнос ' + i + ' из ' + n2 + ' после ключей', a:post / n2, k:'post'});
    } else {
      n1 = Math.max(1, Math.round(num(p.n)));
      for (let i = 1; i <= n1; i++) rows.push({d:addM(downD, i * every), l:'Взнос ' + i + ' из ' + n1, a:rest / n1, k:'inst'});
    }
  }
  rows.sort((a, b) => a.d - b.d);
  let cum = 0; const total = net + markup;
  rows.forEach(r => {cum += r.a; r.cum = cum; r.left = Math.max(0, total - cum); r.pct = total ? cum / total * 100 : 0});
  const inst = rows.filter(r => ['inst', 'pre', 'post'].includes(r.k));
  const last = rows.length ? rows[rows.length - 1].d : start;
  return {price, disc, net, markup, total, dep, downTotal, downPct, rows, inst, perInst:inst.length ? inst[0].a : 0, n:inst.length, every, keysD, n1, n2, start, end:last, months:monthsBetween(start, last), p};
}
const everyName = e => ({1:'ежемесячно', 3:'раз в квартал', 6:'раз в полгода', 12:'раз в год'})[e] || 'раз в ' + e + ' мес.';
const instText = s => {if (!s.n) return ''; if (s.n1 && s.n2) {const a = s.inst[0].a, b = s.inst[s.inst.length - 1].a; if (Math.abs(a - b) > 1) return s.n1 + ' × ' + money(a) + ' + ' + s.n2 + ' × ' + money(b)} return s.n + ' × ' + money(s.perInst)};
function planSummary(s){
  if (!s.inst.length) return 'Полная оплата: ' + money(s.total);
  return 'Первый взнос ' + money(s.downTotal) + ' (' + Math.round(s.downTotal / s.total * 100) + '%), затем ' + s.inst.length + ' ' + plural(s.inst.length, 'платёж', 'платежа', 'платежей') + ' ' + everyName(s.every) + (s.markup ? '' : ' без процентов');
}
function extrasFor(pid, price){
  return D.extras.filter(e => !e.only || e.only.includes(pid)).map(e => ({...e, amt:e.pct ? price * e.pct / 100 : e.gbp || 0}));
}

/* ---------- auth & storage ---------- */
let ME = store.get('lat-me', null);
let OFFERS = [];
const blankOffer = () => ({id:uid('KP'), title:'', items:[], brand:'ig', lang:I18.lang, show:{project:true, real:true, plans:true, extras:true, schedule:true}, note:'', status:'draft', created:today(), updated:today()});
let OFFER = null;
const okey = () => 'lat-offers-' + (ME ? ME.phone : '');
function loadMine(){OFFERS = store.get(okey(), []); OFFER = store.get('lat-draft-' + (ME ? ME.phone : ''), null) || blankOffer()}
const saveDraft = () => {if (ME) store.set('lat-draft-' + ME.phone, OFFER)};
const saveOffers = () => store.set(okey(), OFFERS);
const normPhone = s => String(s || '').replace(/[^\d+]/g, '').replace(/^00/, '+');
async function sha(s){
  try {const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('lat:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')}
  catch (e) {let h = 0; for (const c of 'lat:' + s) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h}
}
const API_ERR = {
  net:'Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.', server:'Сервер временно недоступен. Попробуйте через минуту.',
  exists:'Этот номер уже зарегистрирован. Нажмите «Войти» и введите пароль.', not_found:'Агент с таким номером не найден. Проверьте номер или зарегистрируйтесь.',
  password:'Неверный пароль. Если забыли его, напишите администратору — он сбросит пароль.', blocked:'Доступ к порталу приостановлен. Свяжитесь с администратором.',
  phone:'Укажите телефон полностью, с кодом страны.', fields:'Заполните имя и агентство.', auth:'Сессия устарела. Войдите ещё раз.'
};
async function api(action, body = {}, tries = 2){
  if (!D.api) return null;
  for (let t = 0; t < tries; t++) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 25000);
    try {
      const r = await fetch(D.api, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({action, ...body}), signal:ctl.signal, redirect:'follow'});
      clearTimeout(timer);
      const j = await r.json(); if (j && j.error === 'server' && t < tries - 1) {await new Promise(r => setTimeout(r, 1200)); continue} return j;
    } catch (e) {clearTimeout(timer); if (t < tries - 1) {await new Promise(r => setTimeout(r, 1200)); continue} return {ok:false, error:'net'}}
  }
}
const phoneKey = p => {let d = String(p || '').replace(/\D/g, ''); if (d.length === 11 && d[0] === '8') d = '7' + d.slice(1); return d};
const errText = r => API_ERR[r && r.error] || API_ERR.server;
function mergeOffers(phone, list){if (!Array.isArray(list)) return; const k = 'lat-offers-' + phone, loc = store.get(k, []), ids = new Set(loc.map(o => o.id)); store.set(k, [...loc, ...list.filter(o => o && !ids.has(o.id))])}
async function register(f){
  const phone = '+' + phoneKey(f.phone), hash = await sha(phoneKey(f.phone) + ':' + f.pass);
  const prof = {fn:f.fn.trim(), ln:(f.ln || '').trim(), agency:f.agency.trim(), city:(f.city || '').trim(), email:(f.email || '').trim(), phone, created:today()};
  if (D.api) {
    const r = await api('register', {agent:prof, hash});
    if (!r || !r.ok) return errText(r);
    ME = {...prof, ...r.agent, phone}; store.set('lat-me', ME); if (r.units) applyStatus(r.units, r.prices); return '';
  }
  const users = store.get('lat-users', {});
  if (users[phone]) return API_ERR.exists;
  users[phone] = {hash, prof}; store.set('lat-users', users);
  ME = prof; store.set('lat-me', ME); return '';
}
async function login(phoneIn, pass){
  const phone = '+' + phoneKey(phoneIn), hash = await sha(phoneKey(phoneIn) + ':' + pass);
  if (D.api) {
    const r = await api('login', {phone, hash});
    if (!r || !r.ok) return errText(r);
    ME = {...r.agent, phone}; store.set('lat-me', ME); mergeOffers(phone, r.offers); if (r.units) applyStatus(r.units, r.prices);
    return '';
  }
  const u = store.get('lat-users', {})[phone];
  if (!u) return API_ERR.not_found;
  if (u.hash !== hash) return 'Неверный пароль.';
  ME = u.prof; store.set('lat-me', ME); return '';
}
/* unit statuses set by the admin override the price list */
let STATUS = store.get('lat-status', {});
let PRICES = store.get('lat-prices', {});
/* prices set in the admin panel override the price list; 0 or empty = back to the price list */
function applyPrices(map){
  if (!map || typeof map !== 'object') return false; let ch = false; PRICES = map; store.set('lat-prices', map);
  UNITS.forEach(u => {const v = num(map[u.key]) || u.pr0 || 0; if (u.price !== v) {u.price = v; ch = true}});
  D.projects.forEach(p => p.units.forEach(u => {u.price = num(map[p.id + ':' + u.id]) || u.pr0 || 0}));
  return ch;
}
function applyStatus(map, prices){
  const pc = prices ? applyPrices(prices) : false;
  if (!map || typeof map !== 'object') return pc; let ch = pc;
  STATUS = map; store.set('lat-status', map);
  UNITS.forEach(u => {const st = map[u.key] || u.st0; if (u.st !== st) {u.st = st; ch = true}});
  D.projects.forEach(p => p.units.forEach(u => {const st = map[p.id + ':' + u.id] || u.st0; if (st) u.st = st}));
  return ch;
}
async function syncServer(){
  if (!D.api) return;
  if (ME && ME.token) {
    const r = await api('me', {phone:ME.phone, token:ME.token}, 1);
    if (r && r.ok) {ME = {...ME, ...r.agent, logo:r.agent.logo || ME.logo}; store.set('lat-me', ME); mergeOffers(ME.phone, r.offers); OFFERS = store.get(okey(), []); applyStatus(r.units, r.prices); rerender()}
    else if (r && (r.error === 'auth' || r.error === 'blocked')) {toast(errText(r), 5000); logout()}
  } else {
    const r = await api('status', {}, 1); if (r && r.ok && applyStatus(r.units, r.prices || {})) rerender();
  }
}
function rerender(){if (route().v === 'admin') return; const y = scrollY; render(); scrollTo(0, y)}
function logout(){ME = null; store.del('lat-me'); location.hash = '#/'; render()}
function saveProfile(p){
  ME = {...ME, ...p}; store.set('lat-me', ME);
  const users = store.get('lat-users', {}); if (users[ME.phone]) {users[ME.phone].prof = ME; store.set('lat-users', users)}
  api('profile', {agent:ME, phone:ME.phone, token:ME.token});
}

/* ---------- offer ---------- */
const inOffer = key => OFFER.items.some(i => i.key === key);
function addToOffer(key, plan){
  if (inOffer(key)) return;
  const u = UK[key]; if (!u) return;
  OFFER.items.push({key, price:u.price || 0, plan:plan ? {...plan} : defPlan('', u.pid)}); OFFER.updated = today(); saveDraft(); navBadge();
  toast(I18.tr('Добавлено в КП') + ': ' + I18.tr(uname(u)));
}
function removeFromOffer(key){OFFER.items = OFFER.items.filter(i => i.key !== key); saveDraft(); navBadge()}
const offerTotal = o => (o.items || []).reduce((s, i) => s + schedule(i.price, i.plan).total, 0);
const offerName = o => o.title || (o.items || []).map(i => UK[i.key] ? typeOf(UK[i.key]).name + ' ' + ulabel(UK[i.key]) : '').filter(Boolean).join(', ') || 'Без названия';
function storeOffer(status){
  if (!OFFER.items.length) {toast('Добавьте в КП хотя бы один юнит'); return false}
  OFFER.updated = today(); if (status) OFFER.status = status;
  const i = OFFERS.findIndex(o => o.id === OFFER.id); const copy = JSON.parse(JSON.stringify(OFFER));
  if (i >= 0) OFFERS[i] = copy; else OFFERS.unshift(copy);
  saveOffers(); saveDraft();
  api('saveOffer', {agentId:ME && ME.id, phone:ME && ME.phone, token:ME && ME.token, offer:copy, summary:{name:offerName(copy), total:offerTotal(copy), units:copy.items.map(x => x.key).join(', ')}}).then(r => {if (r && (r.error === 'auth' || r.error === 'blocked')) {toast(errText(r), 5000); logout()}});
  return true;
}

/* ---------- render: landing ---------- */
const brandHtml = light => '<a class="brand' + (light ? ' light' : '') + '" href="#/"><img src="img/' + (light ? 'lat-logo-w' : 'lat-logo') + '.png" alt="Latifoğlu Development"><span data-notr>' + esc(I18.tr('Портал агента')).replace(' ', ' <br>') + '</span></a>';
function landing(){
  const all = UNITS.filter(u => u.st === 'a');
  return `<div class="pub">
  <header class="nav" id="nav"><div class="wrap">${brandHtml(true)}
    <nav class="links"><a href="#projects">Проекты</a><a href="#how">Как это работает</a><a href="#contacts">Контакты</a></nav>
    <div class="nav-r">${langSel('dk')}${ME ? `<a class="btn sm gold" href="#/units">Мой кабинет</a>` : `<button class="btn sm ghost-w" data-act="login">Войти</button><button class="btn sm gold" data-act="reg">Регистрация</button>`}</div>
  </div></header>
  <section class="hero">
    <div class="hero-bg" style="background-image:url(${img('lp-hero')})"></div>
    <div class="wrap hero-in">
      <div class="eyebrow">Latifoğlu Development · Северный Кипр</div>
      <h1>Портал для агентов:<br><i>подбор, рассрочка<br>и КП за минуту</i></h1>
      <p>Lilium Park, Luna Residences и Life Square: актуальные прайс-листы, генплан и шахматка свободных квартир, рассрочка застройщика до 48 месяцев и коммерческие предложения в PDF — с логотипом Latifoğlu или под вашим брендом.</p>
      <div class="cta">${ME ? `<a class="btn gold" href="#/units">Открыть подбор ${ic('arrow')}</a>` : `<button class="btn gold" data-act="reg">Зарегистрироваться ${ic('arrow')}</button><button class="btn ghost-w" data-act="login">У меня есть аккаунт</button>`}</div>
    </div>
    <div class="hero-band"><div class="wrap">
      <div><b>${all.length}</b><span>свободных юнитов</span></div>
      <div><b>${money(minPrice(all))}</b><span>минимальная цена</span></div>
      <div><b>48 мес.</b><span>рассрочка застройщика</span></div>
      <div><b>3</b><span>проекта у Лонг Бич</span></div>
    </div></div>
  </section>
  <section id="projects" class="sec"><div class="wrap">
    <div class="sh"><div><div class="eyebrow dk">Проекты</div><h2>Что вы предлагаете клиенту</h2></div><p>Два строящихся комплекса и готовый пентхаус в районе Лонг Бич, Искеле. Цены и наличие — по прайс-листам застройщика.</p></div>
    <div class="pcards">${D.projects.map(p => {const a = avail(p); return `<a class="pcard" href="${ME ? '#/p/' + p.id : '#/login'}" data-pid="${p.id}">
      <div class="ph" style="background-image:url(${img(p.hero, 1)})"><span class="chip">${esc(p.status)}</span></div>
      <div class="pc-b"><div class="eyebrow dk">${esc(p.place)}</div><h3>${esc(p.name)}</h3><p>${esc(p.lead)}</p>
      <div class="pc-f"><div><b>${a.length}</b><span>${plural(a.length, 'свободный юнит', 'свободных юнита', 'свободных юнитов')}</span></div><div><b>от ${money(minPrice(a))}</b><span>${[...new Set(a.map(u => u.rooms))].sort().join(' · ')}</span></div></div></div></a>`}).join('')}</div>
  </div></section>
  <section id="how" class="sec how"><div class="wrap">
    <div class="sh"><div><div class="eyebrow dk">Как это работает</div><h2>От подбора до PDF за минуту</h2></div></div>
    <ol class="steps">
      <li><b>Регистрация</b><span>Имя, агентство и WhatsApp. Вход по номеру и паролю с любого устройства.</span></li>
      <li><b>Подбор квартиры</b><span>Генплан и шахматка по блокам, фильтры по проекту, комнатам и бюджету. У каждой квартиры — площади, этаж, сад или терраса, фото и планировки.</span></li>
      <li><b>Рассрочка</b><span>План застройщика проекта или свой график: первый взнос, срок, периодичность.</span></li>
      <li><b>КП в PDF</b><span>С логотипом Latifoğlu или без него — под брендом вашего агентства. Без персональных данных клиента.</span></li>
    </ol>
  </div></section>
  <footer class="foot" id="contacts"><div class="wrap">
    ${brandHtml(true)}
    <div class="fc"><b>Отдел продаж Latifoğlu</b>${D.company.phones.map(([p, l]) => `<a href="tel:${p.replace(/\s/g, '')}">${p} <small>${l}</small></a>`).join('')}</div>
    <div class="fc"><b>Почта и офис</b>${D.company.emails.map(e => `<a href="mailto:${e}">${e}</a>`).join('')}<span>${esc(D.company.address)}</span></div>
    <div class="fc"><b>Данные</b><a href="#/admin">Вход для администратора</a><span>Цены и статусы — прайс-листы застройщика: Lilium Park ${PJ.lp.priceDate}, Luna ${PJ.lu.priceDate}, Life Square ${PJ.ls.priceDate}.</span></div>
  </div></footer></div>`;
}

/* ---------- auth modal ---------- */
function authHtml(mode){
  const reg = mode === 'reg';
  return `<div class="auth"><div class="auth-ph" style="background-image:url(${img(reg ? 'lu-e10' : 'lp-e20', 1)})"><div><img src="img/lat-logo-w.png" alt=""><ul><li>Актуальные цены и наличие</li><li>Генплан и шахматка</li><li>Калькулятор рассрочки</li><li>КП с логотипом и без</li></ul></div></div>
  <form class="auth-f" id="authf" novalidate data-mode="${mode}">
    <div class="eyebrow dk">${reg ? 'Регистрация агента' : 'Вход для агентов'}</div>
    <h3>${reg ? 'Создайте кабинет' : 'С возвращением'}</h3>
    ${reg ? `<div class="two"><label class="fl"><span>Имя</span><input name="fn" autocomplete="given-name" required></label><label class="fl"><span>Фамилия</span><input name="ln" autocomplete="family-name" required></label></div>
    <label class="fl"><span>Агентство</span><input name="agency" autocomplete="organization" required></label>
    <div class="two"><label class="fl"><span>Город / страна</span><input name="city"></label><label class="fl"><span>Email</span><input name="email" type="email" autocomplete="email"></label></div>` : ''}
    <label class="fl"><span>Телефон / WhatsApp</span><input name="phone" type="tel" autocomplete="tel" placeholder="+7 900 000 00 00" required></label>
    <label class="fl"><span>Пароль${reg ? ' (минимум 6 символов)' : ''}</span><span class="pw"><input name="pass" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" minlength="6" required><button type="button" class="eyeb" data-act="eyepass" aria-label="Показать пароль">${ic('eye')}</button></span></label>
    ${reg ? '<label class="cons"><input type="checkbox" name="ok" checked> Согласен на передачу моих контактов застройщику Latifoğlu</label>' : ''}
    <div class="err" id="autherr"></div>
    <button class="btn gold wide">${reg ? 'Создать кабинет' : 'Войти'}</button>
    ${reg ? '' : '<p class="forgot">Забыли пароль? Напишите администратору портала — он сбросит пароль, и вы войдёте с новым.</p>'}
    <p class="switch">${reg ? 'Уже есть аккаунт? <a href="#/login">Войти</a>' : 'Нет аккаунта? <a href="#/register">Зарегистрироваться</a>'}</p>
  </form></div>`;
}
async function submitAuth(f){
  const fd = Object.fromEntries(new FormData(f)); const err = $('#autherr'); err.textContent = '';
  const reg = f.dataset.mode === 'reg';
  if (phoneKey(fd.phone).length < 9) return err.textContent = 'Укажите телефон полностью, с кодом страны, например +7 900 123 45 67.';
  if ((fd.pass || '').length < 6) return err.textContent = 'Пароль — минимум 6 символов.';
  if (reg && fd.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fd.email.trim())) return err.textContent = 'Проверьте email.';
  if (reg && (!fd.fn.trim() || !fd.agency.trim())) return err.textContent = 'Заполните имя и агентство.';
  if (reg && !fd.ok) return err.textContent = 'Нужно согласие на передачу контактов.';
  const b = $('button', f); b.disabled = true; b.textContent = 'Подождите…';
  const e = reg ? await register(fd) : await login(fd.phone, fd.pass);
  b.disabled = false; b.textContent = reg ? 'Создать кабинет' : 'Войти';
  if (e) return err.textContent = e;
  dlgClose(); loadMine(); location.hash = PENDING || '#/units'; PENDING = null; render();
  toast(reg ? 'Кабинет создан. Добро пожаловать!' : 'Здравствуйте, ' + ME.fn + '!');
}

/* ---------- shell ---------- */
const VIEWS = [['units', 'Подбор', 'grid'], ['projects', 'Проекты', 'home'], ['offer', 'Конструктор КП', 'calc'], ['offers', 'Мои КП', 'doc'], ['docs', 'Материалы', 'folder'], ['me', 'Профиль', 'user']];
function shell(view, body){
  return `<div class="app">
  <aside class="side" id="side">${brandHtml(true)}
    <nav>${VIEWS.map(([v, n, i]) => `<a href="#/${v}" class="${view === v ? 'on' : ''}">${ic(i)}<span>${n}</span>${v === 'offer' ? `<em id="kpn"${OFFER.items.length ? '' : ' hidden'}>${OFFER.items.length}</em>` : ''}</a>`).join('')}</nav>
    ${langHtml('side-l')}
    <div class="side-me"><div class="av">${esc(((ME.fn || '')[0] || '') + ((ME.ln || '')[0] || ''))}</div><div><b>${esc(ME.fn + ' ' + (ME.ln || ''))}</b><span>${esc(ME.agency || '')}</span></div><button data-act="logout" title="Выйти" aria-label="Выйти">${ic('out')}</button></div>
  </aside>
  <div class="main"><div class="topm"><button class="burger" data-act="menu" aria-label="Меню">${ic('menu')}</button>${brandHtml(false)}${langSel('top-l')}<a href="#/offer" class="kpbtn">${ic('calc')}<em>${OFFER.items.length}</em></a></div>${body}</div></div>`;
}
function navBadge(){const e = $('#kpn'); if (e) {e.textContent = OFFER.items.length; e.hidden = !OFFER.items.length} const m = $('.kpbtn em'); if (m) m.textContent = OFFER.items.length}
const head = (title, sub, right = '') => `<header class="vh"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right}</header>`;

/* ---------- units view ---------- */
let F = store.get('lat-filter', {p:'lp', r:'all', st:'a', max:0, q:'', sort:'price'});
function unitCard(u){
  const t = typeOf(u), p = PJ[u.pid], on = inOffer(u.key);
  return `<article class="uc st-${u.st}">
    <a class="uc-ph" href="#/u/${u.pid}/${encodeURIComponent(u.id)}" style="background-image:url(${img(cover(u), 1)})"><span class="tag">${esc(p.short)}</span>${u.st !== 'a' ? `<span class="tag st">${ST[u.st]}</span>` : ''}${realFor(u) && u.st === 'a' ? '<span class="tag real">Реальные фото</span>' : ''}</a>
    <div class="uc-b">
      <div class="uc-t"><a href="#/u/${u.pid}/${encodeURIComponent(u.id)}"><b>${esc(t.name)}</b> <span>${esc(ulabel(u))}</span></a><em>${esc(u.rooms)}</em></div>
      <div class="uc-k">${esc(kindOf(u))}</div>
      <div class="uc-s">${[m2(u.net), u.land ? 'участок ' + m2(u.land) : '', u.floor].filter(Boolean).map(esc).join(' · ')}</div>
      <div class="uc-out">${esc(u.out || '')}</div>
      <div class="uc-f"><div class="pr">${u.price ? money(u.price) : '—'}</div>
      ${u.st === 'a' ? `<button class="btn sm ${on ? 'on' : 'line'}" data-act="add" data-key="${u.key}">${on ? ic('check') + 'В КП' : ic('plus') + 'В КП'}</button>` : ''}</div>
    </div></article>`;
}
function filtered(){
  const q = (F.q || '').toLowerCase().trim();
  let us = UNITS.filter(u => (F.p === 'all' || u.pid === F.p) && (F.r === 'all' || u.rooms === F.r) && (F.st === 'all' || u.st === F.st || (F.st === 'a' && u.st === 'r' && false)) && (!F.max || (u.price && u.price <= F.max)));
  if (q) us = us.filter(u => (uname(u) + ' ' + PJ[u.pid].name + ' ' + kindOf(u) + ' ' + (u.out || '') + ' ' + u.blk).toLowerCase().includes(q));
  const k = F.sort; us.sort((a, b) => k === 'price' ? (a.price || 9e9) - (b.price || 9e9) : k === 'pricedesc' ? (b.price || 0) - (a.price || 0) : k === 'area' ? (b.net || 0) - (a.net || 0) : 0);
  return us;
}
function unitsView(){
  const us = filtered();
  const maxes = [0, 150000, 200000, 300000, 400000, 500000];
  return head('Подбор юнитов', `${UNITS.filter(u => u.st === 'a').length} свободных из ${UNITS.length} · цены по прайс-листам застройщика`) + `
  <div class="flt" id="flt">
    <div class="seg" data-f="p">${[['all', 'Все проекты'], ...D.projects.map(p => [p.id, p.name])].map(([v, n]) => `<button aria-pressed="${F.p === v}" data-v="${v}">${esc(n)}</button>`).join('')}</div>
    <div class="seg" data-f="r">${CAT.map(([v, n]) => `<button aria-pressed="${F.r === v}" data-v="${v}">${n}</button>`).join('')}</div>
    <div class="flt-r">
      <label class="sel"><span>Бюджет до</span><select data-f="max">${maxes.map(m => `<option value="${m}"${F.max == m ? ' selected' : ''}>${m ? money(m) : 'любой'}</option>`).join('')}</select></label>
      <label class="sel"><span>Статус</span><select data-f="st">${[['a', 'Свободные'], ['all', 'Все'], ['r', 'Резерв'], ['s', 'Проданные']].map(([v, n]) => `<option value="${v}"${F.st === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="sel"><span>Сортировка</span><select data-f="sort">${[['price', 'Сначала дешевле'], ['pricedesc', 'Сначала дороже'], ['area', 'По площади']].map(([v, n]) => `<option value="${v}"${F.sort === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="srch">${ic('eye')}<input type="search" placeholder="Поиск: лофт, сад, A-11…" value="${esc(F.q)}" data-f="q"></label>
    </div>
  </div>
  ${F.p !== 'all' && PJ[F.p] ? planSection(PJ[F.p], true) : ''}
  <div class="cnt">${us.length} ${plural(us.length, 'юнит', 'юнита', 'юнитов')}</div>
  <div class="ugrid" id="ugrid">${us.map(unitCard).join('') || '<div class="empty">Ничего не найдено. Измените фильтры.</div>'}</div>`;
}

/* ---------- site plan & unit chess ---------- */
let BLK = {};
const kmoney = v => '£' + (v >= 1e6 ? (Math.round(v / 1e5) / 10) + 'M' : Math.round(v / 1000) + 'k');
function chessHtml(p, only){
  const blocks = [...new Set(p.units.map(u => u.blk))].filter(b => !only || b === only);
  return `<div class="chess">${blocks.map(b => {
    const us = UNITS.filter(u => u.pid === p.id && u.blk === b), fls = [...new Set(us.map(u => u.fl))].sort((x, y) => y - x), f = us.filter(u => u.st === 'a').length;
    return `<div class="cb-blk${f ? '' : ' out'}"><div class="cb-h"><b><span>Блок</span> <span data-notr>${esc(b)}</span></b><small>${f ? f + ' ' + plural(f, 'свободна', 'свободны', 'свободно') : 'всё продано'}</small></div>${fls.map(fl => `<div class="cb-row"><span class="cb-fl">${fl === 0 ? 'Земля' : fl + ' эт.'}</span><div class="cb-cells">${us.filter(u => u.fl === fl).map(u => `<a class="cell c-${u.st}" href="#/u/${p.id}/${encodeURIComponent(u.id)}" title="${esc(I18.tr(uname(u)))}"><b data-notr>${esc(u.label || u.id)}</b><small>${u.st === 'a' && u.price ? '<span data-notr>' + kmoney(u.price) + '</span>' : ST[u.st]}</small><i data-notr>${esc(u.rooms === 'Студия' ? 'St' : u.rooms)}</i></a>`).join('')}</div></div>`).join('')}</div>`;
  }).join('')}</div><div class="cb-leg"><span class="c-a">Свободен</span><span class="c-r">Резерв</span><span class="c-s">Продан</span></div>`;
}
function sitePlan(p){
  if (!p.pins) return `<button class="mp" data-act="lb" data-list="${esc([p.masterplan, p.masterplan2].filter(Boolean).join(','))}" data-i="0"><img src="${img(p.masterplan)}" alt="${esc(p.name)}"></button>`;
  const sel = BLK[p.id] || '';
  return `<div class="splan"><img src="${img(p.masterplan)}" alt="${esc(p.name)}">${Object.entries(p.pins).map(([b, [x, y]]) => {const f = p.units.filter(u => u.blk === b && u.st === 'a').length; return `<button class="pin${b === sel ? ' on' : ''}${f ? '' : ' none'}" style="left:${x}%;top:${y}%" data-act="blk" data-pid="${p.id}" data-b="${b}" aria-label="${esc(b)}"><b data-notr>${esc(b)}</b><i data-notr>${f}</i></button>`}).join('')}</div>`;
}
function planSection(p, inUnits){
  const sel = p.pins ? (BLK[p.id] || '') : '';
  return `<section class="card plansec" id="chess"><div class="ch"><h3>Генплан и шахматка · ${esc(p.name)}</h3>${p.pins ? `<div class="seg"><button aria-pressed="${!sel}" data-act="blk" data-pid="${p.id}" data-b="">Все блоки</button>${sel ? `<button aria-pressed="true" data-act="blk" data-pid="${p.id}" data-b="${sel}"><span>Блок</span> <span data-notr>${esc(sel)}</span></button>` : ''}</div>` : ''}</div>
  <div class="ps-g${sel ? '' : ' all'}">${sitePlan(p)}<div class="ps-c">${p.pins && !sel ? '<p class="hint">Нажмите на блок на генплане: цифра показывает, сколько квартир в нём свободно.</p>' : ''}${chessHtml(p, sel)}</div></div>
  ${inUnits ? '' : `<p class="muted">${esc(p.mapNote || '')}</p>`}</section>`;
}

/* ---------- unit page ---------- */
function specRows(u){
  const t = typeOf(u), p = PJ[u.pid];
  return [
    ['Проект', p.name + ' · ' + p.place], ['Тип', t.name + ' — ' + kindOf(u)], ['Номер', ulabel(u) + (u.old ? ' (старый № ' + u.old + ')' : '')], ['Блок', u.blk],
    ['Комнат', u.rooms], ['Этаж', u.floor], ['Закрытая площадь', m2(u.net)], ['Общая площадь', m2(u.gross)], ['Участок / сад', m2(u.land)],
    ['Терраса', m2(u.ter)], ['Терраса на крыше', m2(u.roof)], ['Балкон', m2(u.bal)], ['Сторона света', u.face], ['Бассейн', u.pool], ['Особенности', u.out],
    ['Статус', ST[u.st]], ['Сдача', p.status]
  ].filter(r => r[1]);
}
function gallery(list, cls = ''){
  return `<div class="gal ${cls}">${list.map((g, i) => `<button class="g${i === 0 ? ' big' : ''}" data-act="lb" data-list="${esc(list.join(','))}" data-i="${i}" style="background-image:url(${img(g, i ? 1 : 0)})" aria-label="Фото ${i + 1}"></button>`).join('')}</div>`;
}
let CALC = null;
function unitView(pid, id){
  const u = UK[pid + ':' + id]; if (!u) return head('Юнит не найден', '<a href="#/units">Вернуться к подбору</a>');
  const t = typeOf(u), p = PJ[u.pid];
  const ext = [...(realFor(u) ? t.real || [] : []), ...t.ext].slice(0, 5);
  if (!CALC || CALC.key !== u.key) {const it = OFFER.items.find(i => i.key === u.key); CALC = {key:u.key, price:it ? it.price : u.price, plan:it ? {...it.plan} : defPlan('', u.pid)}}
  return `<div class="crumbs"><a href="#/units">${ic('back')} Подбор</a> / <a href="#/p/${p.id}">${esc(p.name)}</a> / ${esc(ulabel(u))}</div>
  <div class="uhead"><div><div class="eyebrow dk">${esc(p.name)} · ${esc(p.place)}</div><h1>${esc(t.name)} <span>${esc(ulabel(u))}</span></h1><p>${esc(kindOf(u))} · ${esc(u.rooms)} · ${esc(m2(u.net))}${u.land ? ' · участок ' + esc(m2(u.land)) : ''}</p></div>
  <div class="uh-r"><div class="pr">${u.price ? money(u.price) : '—'}</div><span class="stb st-${u.st}">${ST[u.st]}</span></div></div>
  ${gallery(ext, 'g5')}
  <div class="ucols">
    <div class="ucol-l">
      <section class="card"><h3>Характеристики</h3><dl class="spec">${specRows(u).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
      ${u.rent && u.price ? `<div class="rent">${ic('sun')} Ожидаемая аренда по оценке застройщика ≈ ${u.rent}% в год — около ${money(u.price * u.rent / 100)}.</div>` : ''}</section>
      <section class="card"><h3>На шахматке</h3>${chessHtml(p, u.blk).replace('class="cell c-' + u.st + '" href="#/u/' + p.id + '/' + encodeURIComponent(u.id) + '"', 'class="cell c-' + u.st + ' me" href="#/u/' + p.id + '/' + encodeURIComponent(u.id) + '"')}</section>
      <section class="card"><h3>О квартире</h3><p>${esc(t.desc)}</p>${t.feat.length ? `<ul class="feat">${t.feat.map(f => `<li>${ic('check')}${esc(f)}</li>`).join('')}</ul>` : ''}</section>
      ${t.plans.length ? `<section class="card"><h3>Планировки</h3><div class="plans">${t.plans.map(([s, c], i) => `<figure><button data-act="lb" data-list="${esc(t.plans.map(x => x[0]).join(','))}" data-i="${i}" style="background-image:url(${img(s, 1)})" aria-label="${esc(c)}"></button><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div></section>` : ''}
      ${t.int.length ? `<section class="card"><h3>Интерьеры</h3>${gallery(t.int, 'g3')}<p class="muted">3D-визуализация застройщика. Мебель в стоимость не входит, если не оговорено отдельно.</p></section>` : ''}
      ${realFor(u) && t.real ? `<section class="card"><h3>${esc(t.realNote || 'Реальные фото')}</h3>${gallery(t.real, 'g3')}</section>` : ''}
    </div>
    <div class="ucol-r"><section class="card calc" id="calc">${calcHtml(u)}</section></div>
  </div>`;
}
function calcHtml(u){
  const c = CALC, p = c.plan, s = schedule(c.price, p), on = inOffer(u.key);
  const fld = (k, l, v, o = {}) => `<label class="fl sm"><span>${l}</span><input data-c="${k}" type="${o.type || 'number'}" value="${esc(v)}"${o.step ? ' step="' + o.step + '"' : ''}${o.min != null ? ' min="' + o.min + '"' : ''}${o.max != null ? ' max="' + o.max + '"' : ''}></label>`;
  return `<div class="calc-h"><h3>Калькулятор рассрочки</h3><span>${esc(PLANS[p.id] ? PLANS[p.id].t : '')}</span></div>
  <div class="presets">${projPlans(u.pid).map(P => `<button aria-pressed="${p.id === P.id}" data-act="preset" data-id="${P.id}">${esc(P.n)}</button>`).join('')}</div>
  <div class="cgrid">
    ${fld('price', 'Цена по прайсу, £', c.price, {step:1000, min:0})}
    ${fld('disc', 'Скидка, £', p.disc || 0, {step:1000, min:0})}
    ${fld('dep', 'Депозит, £', p.dep, {step:500, min:0})}
    <label class="fl sm"><span>Первый взнос: <b id="downv">${p.down}%</b></span><input data-c="down" type="range" min="10" max="100" step="5" value="${p.down}"></label>
    ${p.down < 100 ? (p.keys ? `${fld('keysDate', 'Дата ключей', p.keysDate || '', {type:'month'})}${fld('keysShare', 'До ключей, % цены', p.keysShare, {min:0, max:90})}${fld('after', 'Платежей после ключей', p.after, {min:0, max:60})}` : fld('n', 'Количество платежей', p.n, {min:1, max:120})) : ''}
    ${p.down < 100 ? `<label class="fl sm"><span>Периодичность</span><select data-c="every">${[1, 3, 6].map(e => `<option value="${e}"${p.every == e ? ' selected' : ''}>${everyName(e)}</option>`).join('')}</select></label>${fld('mk', 'Наценка за рассрочку, %', p.mk || 0, {min:0, max:50, step:0.5})}` : ''}
    ${fld('start', 'Дата бронирования', p.start || today(), {type:'date'})}
  </div>
  <div class="sumbox">
    <div class="big"><span>Итого к оплате</span><b>${money(s.total)}</b>${s.disc ? `<small>скидка ${money(s.disc)}</small>` : ''}${s.markup ? `<small>с наценкой ${money(s.markup)}</small>` : ''}</div>
    <div class="kv"><span>Первый взнос до ${s.downPct}%</span><b>${money(s.downTotal)}</b></div>
    ${s.n ? `<div class="kv"><span>${s.n} ${plural(s.n, 'платёж', 'платежа', 'платежей')} ${everyName(s.every)}</span><b>${s.n1 && s.n2 ? money(s.inst[0].a) + ' / ' + money(s.inst[s.inst.length - 1].a) : money(s.perInst)}</b></div>
    <div class="kv"><span>Последний платёж</span><b>${dmy(s.end)}</b></div>` : ''}
    ${bar(s)}
  </div>
  <details class="sched" open><summary>График платежей · ${s.rows.length} ${plural(s.rows.length, 'строка', 'строки', 'строк')}</summary>${schedTable(s)}</details>
  <div class="calc-a">${u.st === 'a' ? `<button class="btn gold wide" data-act="addcalc" data-key="${u.key}">${on ? ic('check') + 'Обновить в КП' : ic('plus') + 'Добавить в КП с этим планом'}</button>` : '<div class="muted">Юнит не в продаже</div>'}
  ${on ? `<a class="btn line wide" href="#/offer">Открыть конструктор КП ${ic('arrow')}</a>` : ''}</div>`;
}
function bar(s){
  const segs = [['dep', 'Депозит', s.dep], ['down', 'Первый взнос', s.downTotal - s.dep], ['pre', 'До ключей', s.rows.filter(r => r.k === 'pre').reduce((a, r) => a + r.a, 0)], ['inst', 'Рассрочка', s.rows.filter(r => r.k === 'inst').reduce((a, r) => a + r.a, 0)], ['post', 'После ключей', s.rows.filter(r => r.k === 'post').reduce((a, r) => a + r.a, 0)]].filter(x => x[2] > 0.5);
  return `<div class="bar">${segs.map(([k, , a]) => `<i class="b-${k}" style="flex:${a}"></i>`).join('')}</div><div class="legend">${segs.map(([k, n, a]) => `<span><i class="b-${k}"></i>${n} ${Math.round(a / s.total * 100)}%</span>`).join('')}</div>`;
}
function schedTable(s){
  return `<table class="st"><thead><tr><th>Дата</th><th>Платёж</th><th>Сумма</th><th>Остаток</th></tr></thead><tbody>${s.rows.map(r => `<tr class="k-${r.k}"><td>${dmy(r.d)}</td><td>${esc(r.l)}</td><td>${money(r.a)}</td><td>${money(r.left)}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="2">Итого</td><td>${money(s.total)}</td><td></td></tr></tfoot></table>`;
}
/* A new periodicity keeps the term in months, so the last payment stays put:
   36 monthly payments become 12 quarterly ones (not 36 quarters), 5 quarterly after keys become 15 monthly. */
function setEvery(P, e){
  const o = Math.max(1, num(P.every) || 1); e = Math.max(1, e || 1);
  if (num(P.after) > 0) {P.afterM = P.afterM || num(P.after) * o; P.after = Math.max(1, Math.round(P.afterM / e))}
  if (num(P.n) > 0) {P.nM = P.nM || num(P.n) * o; P.n = Math.max(1, Math.round(P.nM / e))}
  P.every = e;
}
function calcInput(e){
  const k = e.target.dataset.c; if (!k || !CALC) return;
  const v = e.target.value;
  if (k === 'price') CALC.price = num(v);
  else if (['keysDate', 'start'].includes(k)) CALC.plan[k] = v;
  else if (k === 'every') setEvery(CALC.plan, num(v));
  else {CALC.plan[k] = num(v); if (k === 'after') delete CALC.plan.afterM; if (k === 'n') delete CALC.plan.nM}
  if (k === 'down') {const b = $('#downv'); if (b) b.textContent = v + '%'}
  if (e.type === 'change' || k !== 'down') refreshCalc(e.target);
}
function refreshCalc(focusEl){
  const box = $('#calc'), u = CALC && UK[CALC.key]; if (!box || !u) return;
  const k = focusEl && focusEl.dataset.c, open = $('.sched', box) && $('.sched', box).open;
  box.innerHTML = calcHtml(u); if (open === false && $('.sched', box)) $('.sched', box).open = false;
  if (k) {const el = $('[data-c="' + k + '"]', box); if (el && el.type !== 'range' && el.tagName !== 'SELECT') {el.focus(); try {const l = el.value.length; el.setSelectionRange && el.type === 'text' && el.setSelectionRange(l, l)} catch (x) {}}}
  if (inOffer(CALC.key)) {const it = OFFER.items.find(i => i.key === CALC.key); it.price = CALC.price; it.plan = {...CALC.plan}; saveDraft()}
}

/* ---------- projects ---------- */
function projectsView(){
  return head('Проекты', 'Описание, генплан, локация и материалы застройщика') + `<div class="pcards in">${D.projects.map(p => {const a = avail(p); return `<a class="pcard" href="#/p/${p.id}"><div class="ph" style="background-image:url(${img(p.hero, 1)})"><span class="chip">${esc(p.status)}</span></div><div class="pc-b"><div class="eyebrow dk">${esc(p.place)}</div><h3>${esc(p.name)}</h3><p>${esc(p.lead)}</p><div class="pc-f"><div><b>${a.length}</b><span>свободно</span></div><div><b>от ${money(minPrice(a))}</b><span>${[...new Set(a.map(u => u.rooms))].sort().join(' · ')}</span></div></div></div></a>`}).join('')}</div>`;
}
function projectView(pid){
  const p = PJ[pid]; if (!p) return head('Проект не найден', '');
  const a = avail(p);
  const byType = p.types.map(t => ({t, us:UNITS.filter(u => u.pid === p.id && u.t === t.id)})).filter(x => x.us.some(u => u.st === 'a'));
  return `<div class="crumbs"><a href="#/projects">${ic('back')} Проекты</a> / ${esc(p.name)}</div>
  <section class="phero" style="background-image:linear-gradient(180deg,rgba(13,22,38,.05),rgba(13,22,38,.75)),url(${img(p.hero)})"><div><div class="eyebrow">${esc(p.place)} · ${esc(p.status)}</div><h1>${esc(p.name)} <i>${esc(p.sub)}</i></h1><p>${esc(p.lead)}</p>
  <div class="pacts">${p.tour ? `<a class="btn sm ghost-w" href="${p.tour}" target="_blank" rel="noopener">${ic('tour')} 3D-тур 360°</a>` : ''}${p.video ? `<a class="btn sm ghost-w" href="${p.video}" target="_blank" rel="noopener">${ic('play')} Видео</a>` : ''}<a class="btn sm ghost-w" href="${p.folder}" target="_blank" rel="noopener">${ic('folder')} Папка на Drive</a></div></div></section>
  <div class="pfacts">${p.facts.map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div>
  <div class="pcols"><section class="card"><h3>О проекте</h3>${p.about.map(x => `<p>${esc(x)}</p>`).join('')}</section>
  <section class="card"><h3>Почему клиенту стоит купить</h3><ul class="inv">${p.inv.map(([t, x]) => `<li><b>${esc(t)}</b><span>${esc(x)}</span></li>`).join('')}</ul></section></div>
  <section class="card"><div class="ch"><h3>Свободные юниты · ${a.length}</h3><a href="#/units" data-act="flt" data-p="${p.id}">Открыть в подборе ${ic('arrow')}</a></div>
  ${byType.map(({t, us}) => `<div class="tblock"><div class="tb-h"><img src="${img(t.ext[0], 1)}" alt=""><div><b>${esc(t.name)}</b><span>${esc(t.cat)} · ${esc(t.blocks)}</span><p>${esc(t.desc)}</p></div></div>
  <table class="ut"><thead><tr><th>№</th><th>Этаж</th><th>Площадь</th><th>Участок / терраса</th><th>Особенности</th><th>Цена</th><th></th></tr></thead><tbody>${us.filter(u => u.st !== 's').map(u => `<tr class="st-${u.st}"><td><a href="#/u/${p.id}/${encodeURIComponent(u.id)}">${esc(ulabel(u))}</a></td><td>${esc(u.floor)}</td><td>${esc(m2(u.net))}${u.gross ? ' / ' + esc(m2(u.gross)) : ''}</td><td>${esc([u.land ? m2(u.land) : '', u.ter ? 'тер. ' + m2(u.ter) : '', u.roof ? 'крыша ' + m2(u.roof) : ''].filter(Boolean).join(' · ') || '—')}</td><td>${esc(u.out || '')}</td><td class="pr">${u.st === 'a' ? money(u.price) : ST[u.st]}</td><td>${u.st === 'a' ? `<button class="mini ${inOffer(u.key) ? 'on' : ''}" data-act="add" data-key="${u.key}" title="В КП">${ic(inOffer(u.key) ? 'check' : 'plus')}</button>` : ''}</td></tr>`).join('')}</tbody></table></div>`).join('')}
  <p class="muted">Прайс-лист застройщика от ${esc(p.priceDate)}. Продано: ${p.units.filter(u => u.st === 's').length} из ${p.units.length}.</p></section>
  ${planSection(p)}
  ${p.floorplans && p.floorplans.length ? `<section class="card"><h3>Поэтажные планы</h3><div class="plans">${p.floorplans.map(([s, c], i) => `<figure><button data-act="lb" data-list="${esc(p.floorplans.map(x => x[0]).join(','))}" data-i="${i}" style="background-image:url(${img(s, 1)})" aria-label="${esc(c)}"></button><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div></section>` : ''}
  <div class="pcols"><section class="card"><h3>Локация</h3><ul class="dist">${p.dist.map(([l, v]) => `<li><span>${esc(l)}</span><b>${esc(v)}</b></li>`).join('')}</ul></section>
  <section class="card"><h3>Галерея</h3>${gallery(p.gallery.slice(0, 7), 'g7')}</section></div>`;
}

/* ---------- offer builder ---------- */
function offerView(){
  const o = OFFER;
  if (!o.items.length) return head('Конструктор КП', 'Соберите коммерческое предложение для клиента') + `<div class="emptybig">${ic('calc')}<h3>В КП пока нет юнитов</h3><p>Откройте подбор, выберите юнит и настройте рассрочку — он появится здесь.</p><a class="btn gold" href="#/units">Перейти к подбору ${ic('arrow')}</a></div>`;
  const tot = offerTotal(o);
  return head('Конструктор КП', 'Без персональных данных клиента: в КП только объекты, цены и график оплаты', `<div class="vh-a"><button class="btn line" data-act="newkp">Новое КП</button></div>`) + `
  <div class="kp"${FX.attr(o)}>
    <div class="kp-l">
      <section class="card"><h3>Оформление</h3>
        <div class="brandpick">
          <label class="bp ${o.brand === 'ig' ? 'on' : ''}"><input type="radio" name="brand" value="ig" ${o.brand === 'ig' ? 'checked' : ''}><div class="bp-ph ig"><img src="img/lat-logo-w.png" alt=""></div><b>С логотипом Latifoğlu</b><span>Логотип и контакты отдела продаж застройщика + ваши контакты</span></label>
          <label class="bp ${o.brand === 'agent' ? 'on' : ''}"><input type="radio" name="brand" value="agent" ${o.brand === 'agent' ? 'checked' : ''}><div class="bp-ph ag">${ME.logo ? `<img src="${ME.logo}" alt="">` : `<b>${esc(ME.agency || 'Ваше агентство')}</b>`}</div><b>Без логотипа застройщика</b><span>Под брендом вашего агентства, без контактов Latifoğlu</span></label>
        </div>
        ${o.brand === 'agent' && !ME.logo ? `<p class="hint">Загрузите логотип агентства в <a href="#/me">профиле</a> — он появится на обложке. Без него на обложке будет название агентства.</p>` : ''}
        <label class="fl"><span>Название КП (видите только вы)</span><input data-o="title" value="${esc(o.title)}" placeholder="Например: квартиры у Лонг Бич до £200 000"></label>
        <label class="fl"><span>Комментарий для клиента (необязательно)</span><textarea data-o="note" rows="3" placeholder="Например: отличный вариант под аренду — 1 км до пляжа Лонг Бич.">${esc(o.note)}</textarea></label>
        <div class="kplang"><span>Язык КП, PDF и текста для WhatsApp</span><div class="seg" data-notr>${I18.LANGS.map(([k, n]) => `<button type="button" data-act="kplang" data-l="${k}" aria-pressed="${kpLang() === k}">${n}</button>`).join('')}</div></div>
        ${FX.box(o)}
        <div class="checks">${[['project', 'Страница о проекте'], ['plans', 'Планировки'], ['schedule', 'Полный график платежей'], ['extras', 'Дополнительные расходы (НДС, сборы)']].map(([k, n]) => `<label><input type="checkbox" data-show="${k}" ${o.show[k] ? 'checked' : ''}> ${n}</label>`).join('')}</div>
      </section>
      ${o.items.map((it, i) => kpItem(it, i)).join('')}
    </div>
    <aside class="kp-r"><section class="card sticky">
      <h3>Итого по КП</h3>
      <ul class="kpsum">${o.items.map(it => {const u = UK[it.key], s = schedule(it.price, it.plan); return `<li><span>${esc(uname(u))}</span><b>${money(s.total)}</b></li>`}).join('')}</ul>
      <div class="kptot"><span>${o.items.length} ${plural(o.items.length, 'объект', 'объекта', 'объектов')}</span><b>${money(tot)}</b></div>
      <button class="btn gold wide" data-act="pdf">${ic('pdf')} Скачать PDF</button>
      <button class="btn line wide" data-act="preview">${ic('eye')} Предпросмотр</button>
      <button class="btn wa wide" data-act="wa">${ic('wa')} Отправить в WhatsApp</button>
      <button class="btn ghost wide" data-act="savekp">Сохранить в «Мои КП»</button>
      <p class="muted">${o.brand === 'ig' ? 'PDF собирается прямо в браузере: с логотипом Latifoğlu.' : `<span>PDF собирается прямо в браузере, под брендом агентства</span>${ME.agency ? ` <span data-notr>«${esc(ME.agency)}»</span>` : ''}.`}</p>
    </section></aside>
  </div>`;
}
function kpItem(it, i){
  const u = UK[it.key]; if (!u) return '';
  const s = schedule(it.price, it.plan), t = typeOf(u);
  return `<section class="card kpi"><div class="kpi-h"><img src="${img(cover(u), 1)}" alt=""><div><div class="eyebrow dk">${esc(PJ[u.pid].name)}</div><h3>${esc(t.name)} ${esc(ulabel(u))}</h3><p>${esc(kindOf(u))} · ${esc(u.rooms)} · ${esc(m2(u.net))}</p></div>
  <div class="kpi-a"><a class="btn sm line" href="#/u/${u.pid}/${encodeURIComponent(u.id)}">${ic('edit')} Рассрочка</a><button class="mini" data-act="rm" data-key="${u.key}" title="Убрать из КП">${ic('trash')}</button></div></div>
  <div class="kpi-b"><div><span>Цена</span><b>${money(s.price)}</b></div>${s.disc ? `<div><span>Скидка</span><b>− ${money(s.disc)}</b></div>` : ''}<div><span>План</span><b>${esc((PLANS[it.plan.id] || {}).n || 'Свой')}</b></div><div><span>Первый взнос</span><b>${money(s.downTotal)}</b></div>${s.n ? `<div><span>Платежи</span><b>${instText(s)}</b></div>` : ''}</div>
  <p class="muted">${esc(planSummary(s))}${s.n ? ', до ' + dmy(s.end) : ''}.</p></section>`;
}

/* ---------- my offers ---------- */
function offersView(){
  return head('Мои КП', OFFERS.length ? OFFERS.length + ' ' + plural(OFFERS.length, 'предложение', 'предложения', 'предложений') : 'Сохранённые предложения появятся здесь') +
  (OFFERS.length ? `<div class="olist">${OFFERS.map(o => `<article class="oc"><div class="oc-ph" style="background-image:url(${img(UK[o.items[0] && o.items[0].key] ? cover(UK[o.items[0].key]) : 'lp-hero', 1)})"></div><div class="oc-b"><b>${esc(offerName(o))}</b><span${FX.attr(o)}>${o.items.length} ${plural(o.items.length, 'объект', 'объекта', 'объектов')} · ${money(offerTotal(o))} · ${o.brand === 'ig' ? 'с логотипом' : 'без логотипа'}</span><small>${fdate(o.updated)} · ${o.status === 'sent' ? 'отправлено' : 'черновик'}</small></div>
  <div class="oc-a"><button class="btn sm line" data-act="open" data-id="${o.id}">${ic('edit')} Открыть</button><button class="btn sm line" data-act="dup" data-id="${o.id}">${ic('copy')} Копия</button><button class="mini" data-act="del" data-id="${o.id}" title="Удалить">${ic('trash')}</button></div></article>`).join('')}</div>`
  : `<div class="emptybig">${ic('doc')}<h3>Пока нет сохранённых КП</h3><p>Соберите первое предложение в конструкторе.</p><a class="btn gold" href="#/units">Начать подбор</a></div>`);
}

/* ---------- materials & profile ---------- */
function docsView(){
  return head('Материалы застройщика', 'Презентации, рендеры, планировки и прайс-листы на Google Drive Latifoğlu') + `<div class="docs">${D.projects.map(p => `<article class="card dc"><div class="dc-ph" style="background-image:url(${img(p.gallery[1] || p.hero, 1)})"></div><h3>${esc(p.name)}</h3><p>${esc(p.place)}</p>
  <div class="dc-l"><a href="${p.folder}" target="_blank" rel="noopener">${ic('folder')} Папка проекта на Drive</a>${p.tour ? `<a href="${p.tour}" target="_blank" rel="noopener">${ic('tour')} 3D-тур 360°</a>` : ''}${p.video ? `<a href="${p.video}" target="_blank" rel="noopener">${ic('play')} Видео на YouTube</a>` : ''}<a href="#/p/${p.id}">${ic('home')} Страница проекта</a></div></article>`).join('')}
  <article class="card dc"><div class="dc-ph" style="background-image:url(${img('ls-6', 1)})"></div><h3>Весь диск Latifoğlu</h3><p>Все проекты, фото хода строительства</p><div class="dc-l"><a href="${D.company.drive}" target="_blank" rel="noopener">${ic('folder')} Открыть Google Drive</a><a href="${D.company.site}" target="_blank" rel="noopener">${ic('tour')} Сайт застройщика</a></div></article></div>
  <section class="card"><h3>Дополнительные расходы покупателя</h3><table class="ut"><thead><tr><th>Платёж</th><th>Размер</th><th>Когда</th></tr></thead><tbody>${D.extras.map(e => `<tr><td>${esc(e.n)}</td><td>${e.id === 'title' ? '4% за первую недвижимость, 5,5% за вторую' : e.pct ? String(e.pct).replace('.', ',') + '% от цены' : e.gbp ? (e.from ? 'от ' : '') + money(e.gbp) : esc(e.text)}</td><td>${esc(e.when)}</td></tr>`).join('')}</tbody></table><p class="muted">Ориентировочный расчёт от цены по договору. Титул: ставка Тапу для иностранного покупателя 4% за первую недвижимость и 5,5% за вторую (сниженная ставка до 05.01.2027). Платится при переоформлении, по ставке на эту дату.</p></section>
  <section class="card"><h3>Отдел продаж Latifoğlu</h3><div class="contacts">${D.company.phones.map(([p, l]) => `<a href="https://wa.me/${p.replace(/\D/g, '')}" target="_blank" rel="noopener">${ic('wa')} ${p} <small>${l}</small></a>`).join('')}${D.company.emails.map(e => `<a href="mailto:${e}">${ic('doc')} ${e}</a>`).join('')}</div></section>`;
}
function meView(){
  return head('Профиль', 'Эти данные попадают в КП как ваши контакты') + `<section class="card prof"><form id="proff">
  <div class="two"><label class="fl"><span>Имя</span><input name="fn" value="${esc(ME.fn)}"></label><label class="fl"><span>Фамилия</span><input name="ln" value="${esc(ME.ln)}"></label></div>
  <div class="two"><label class="fl"><span>Агентство</span><input name="agency" value="${esc(ME.agency)}"></label><label class="fl"><span>Должность</span><input name="role" value="${esc(ME.role || '')}" placeholder="Эксперт по недвижимости"></label></div>
  <div class="two"><label class="fl"><span>Телефон / WhatsApp (логин)</span><input value="${esc(ME.phone)}" disabled></label><label class="fl"><span>Email</span><input name="email" value="${esc(ME.email || '')}"></label></div>
  <div class="two"><label class="fl"><span>Город / страна</span><input name="city" value="${esc(ME.city || '')}"></label><label class="fl"><span>Сайт или Instagram</span><input name="web" value="${esc(ME.web || '')}"></label></div>
  <div class="logo-up"><div class="lp">${ME.logo ? `<img src="${ME.logo}" alt="Логотип">` : ic('img')}</div><div><b>Логотип агентства</b><span>Для КП без логотипа застройщика. PNG или JPG, лучше на прозрачном фоне.</span><label class="btn sm line"><input type="file" accept="image/*" id="logof" hidden> Загрузить</label>${ME.logo ? '<button type="button" class="btn sm ghost" data-act="rmlogo">Убрать</button>' : ''}</div></div>
  <button class="btn gold">Сохранить</button></form></section>`;
}

/* ---------- PDF / share ---------- */
let DL = null; try {if (window.claude && window.claude.use) window.claude.use('downloads').then(x => DL = x).catch(() => {})} catch (e) {}
const TR = {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'};
const latin = s => String(s).replace(/[а-яё]/gi, c => {const l = TR[c.toLowerCase()] || ''; return c === c.toLowerCase() ? l : l.charAt(0).toUpperCase() + l.slice(1)}).replace(/№\s*/g, 'No ').replace(/[^\w.\- ]+/g, ' ').replace(/\s+/g, ' ').trim();
const fname = () => ('KP ' + latin(offerName(OFFER)).slice(0, 60) + ' ' + fdate(today())).trim().replace(/ /g, '_') + '.pdf';
async function buildPdf(){
  const ctx = {D, PJ, UK, typeOf, kindOf, ulabel, realFor, schedule, money, m2, dmy, extrasFor, specRows, planSummary, everyName, plural, PLANS, img, tr:s => I18.tr(s, kpLang())};
  toast('Собираю PDF…', 20000);
  try {const blob = await window.IGPDF.build(OFFER, ME, ctx); $('#toast').hidden = true; return blob}
  catch (e) {console.error(e); toast('Не удалось собрать PDF: ' + e.message, 5000); return null}
}
async function download(blob){
  const name = fname();
  if (DL) {try {await DL.save({filename:name, data:blob}); return true} catch (e) {if (e && /declin|cancel|abort/i.test(e.code || e.name || e.message || '')) return false}}
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return true;
}
function waText(){
  const KL = kpLang(), T = x => I18.tr(x, KL), P = v => I18.pct ? I18.pct(v, KL) : v + '%';
  const ig = OFFER.brand === 'ig', many = OFFER.items.length > 1, L = [];
  L.push('*' + T('Коммерческое предложение') + '*' + (ig ? '\nLatifoğlu Development · ' + T('Северный Кипр') : ' · ' + T('Северный Кипр')));
  OFFER.items.forEach((it, i) => {
    const u = UK[it.key]; if (!u) return; const s = schedule(it.price, it.plan), p = PJ[u.pid], t = typeOf(u);
    L.push('');
    L.push((many ? (i + 1) + '. ' : '🏠 ') + '*' + T(t.name) + ', ' + T(ulabel(u)) + '*');
    L.push(p.name + ' · ' + T(p.place));
    L.push([kindOf(u) !== t.cat ? T(kindOf(u)) : '', T(u.rooms), T(m2(u.net)), u.land ? T('участок') + ' ' + T(m2(u.land)) : '', u.ter ? T('терраса') + ' ' + T(m2(u.ter)) : '', u.roof ? T('крыша') + ' ' + T(m2(u.roof)) : ''].filter(Boolean).join(' · '));
    L.push('');
    L.push('💷 ' + T('Цена') + ': *' + money(s.total) + '*' + (s.disc ? ' (' + T('скидка') + ' ' + money(s.disc) + ')' : ''));
    if (p.keys) L.push('🔑 ' + T(p.status));
    if (!s.inst.length) {L.push('💳 ' + T('Оплата') + ': ' + P(100) + ' — ' + T('бронь') + ' ' + money(s.dep) + ', ' + T('остаток') + ' ' + money(s.total - s.dep) + ' ' + T('до') + ' ' + dmy(s.rows[s.rows.length - 1].d))}
    else {
      L.push('💳 ' + T('Рассрочка') + (s.markup ? '' : ' ' + P(0)) + ':');
      L.push('• ' + T('бронь') + ': ' + money(s.dep) + ' — ' + T('сразу'));
      if (s.downTotal - s.dep > 0.5) L.push('• ' + T('первый взнос') + ': ' + money(s.downTotal - s.dep) + ' — ' + T('до') + ' ' + dmy(s.rows.find(r => r.k === 'down').d) + ' (' + T('вместе с бронью') + ' ' + P(s.downPct) + ')');
      const pays = n => T(n + ' ' + plural(n, 'платёж', 'платежа', 'платежей'));
      const pre = s.rows.filter(r => r.k === 'pre' || r.k === 'inst'), post = s.rows.filter(r => r.k === 'post');
      if (pre.length) L.push('• ' + pays(pre.length) + ' ' + T('по') + ' ' + money(pre[0].a) + ' ' + T(everyName(s.every)) + (post.length ? ' ' + T('до ключей') : '') + ', ' + T('с') + ' ' + dmy(pre[0].d).slice(3));
      if (post.length) L.push('• ' + pays(post.length) + ' ' + T('по') + ' ' + money(post[0].a) + ' ' + T(everyName(s.every)) + ' ' + T('после ключей'));
      L.push('• ' + T('последний платёж') + ': ' + dmy(s.end));
    }
  });
  if (many) {L.push(''); L.push(T('Итого по предложению') + ': *' + money(offerTotal(OFFER)) + '*')}
  if (D.promo) {L.push(''); L.push('🎁 ' + T(D.promo))}
  if (OFFER.note) {L.push(''); L.push('💬 ' + OFFER.note)}
  L.push(''); L.push('📎 ' + T('Фото, планировки и полный график платежей — в PDF.'));
  L.push(''); L.push(T('Ваш агент') + ': *' + [ME.fn, ME.ln].filter(Boolean).join(' ') + '*' + (ME.agency ? ', ' + ME.agency : ''));
  L.push('📞 ' + ME.phone);
  return FX.wa(L.join('\n'), OFFER, {main:x => /^💷/.test(x) || x.startsWith(T('Итого по предложению'))});
}
async function doPdf(){if (!storeOffer()) return; const b = await buildPdf(); if (b && await download(b)) {storeOffer('sent'); toast('PDF скачан и сохранён в «Мои КП»')}}
let WAFILE = null;
const canShareFile = f => {try {return !!(navigator.canShare && navigator.share && navigator.canShare({files:[f]}))} catch (e) {return false}};
async function shareWa(){
  if (!WAFILE) return false;
  try {await navigator.share({files:[WAFILE], text:waText()}); dlgClose(); toast('КП отправлено'); return true}
  catch (e) {if (e && e.name === 'AbortError') {toast('Отправка отменена'); return true} return false}
}
async function doWa(){
  if (!storeOffer('sent')) return;
  const b = await buildPdf(); if (!b) return;
  WAFILE = new File([b], fname(), {type:'application/pdf'});
  const url = 'https://wa.me/?text=' + encodeURIComponent(waText());
  if (canShareFile(WAFILE)) {
    if (await shareWa()) return;
    showDlg(`<div class="wad"><h3>КП готово</h3><p>Нажмите кнопку — откроется меню «Поделиться». Выберите WhatsApp и чат клиента: PDF и краткое описание прикрепятся сами.</p><div class="wad-a"><button class="btn wa big" data-act="sharewa">${ic('wa')} Отправить PDF в WhatsApp</button></div></div>`);
    return;
  }
  await download(b);
  showDlg(`<div class="wad"><h3>Отправка в WhatsApp</h3><p>PDF скачан. Откройте WhatsApp, выберите клиента и прикрепите файл из «Загрузок». Текст с кратким описанием уже подставлен.</p><pre data-notr>${esc(waText())}</pre><div class="wad-a"><a class="btn wa" href="${url}" target="_blank" rel="noopener">${ic('wa')} Открыть WhatsApp</a><button class="btn line" data-act="copywa">${ic('copy')} Скопировать текст</button></div><p class="muted">На телефоне PDF прикрепляется к сообщению автоматически.</p></div>`);
}
async function preview(){
  if (!OFFER.items.length) return;
  const ctx = {D, PJ, UK, typeOf, kindOf, ulabel, realFor, schedule, money, m2, dmy, extrasFor, specRows, planSummary, everyName, plural, PLANS, img, tr:s => I18.tr(s, kpLang())};
  showDlg('<div class="pv"><div class="pv-h"><b>Предпросмотр КП</b><span>Страницы A4 так, как их увидит клиент</span></div><div class="pv-p" id="pvp"><div class="spin"></div></div></div>', 'wide');
  try {const cs = await window.IGPDF.pages(OFFER, ME, ctx); const box = $('#pvp'); box.innerHTML = ''; cs.forEach(c => {const i = new Image(); i.src = c.toDataURL('image/jpeg', .8); box.appendChild(i)})}
  catch (e) {console.error(e); $('#pvp').textContent = 'Ошибка: ' + e.message}
}

/* ---------- dialogs & lightbox ---------- */
const dlg = $('#dlg');
let PENDING = null;
function showDlg(html, cls = ''){$('.dbody', dlg).innerHTML = html; dlg.className = 'dlg ' + cls; if (!dlg.open) dlg.showModal()}
function dlgClose(){if (dlg.open) dlg.close()}
function lightbox(list, i){
  const go = n => {i = (n + list.length) % list.length; $('#lbimg').src = img(list[i]); $('#lbn').textContent = (i + 1) + ' / ' + list.length};
  showDlg(`<div class="lb"><img id="lbimg" alt=""><button class="lbp" data-act="lbp" aria-label="Назад">${ic('back')}</button><button class="lbn" data-act="lbn" aria-label="Вперёд">${ic('arrow')}</button><span id="lbn"></span></div>`, 'lbd');
  go(i); dlg._lb = go; dlg._i = () => i;
}


/* ---------- admin ---------- */
let ADM = {key:sessionStorage.getItem('lat-admin') || '', tab:'agents', data:null, q:'', p:'lp', busy:false, err:''};
const fdt = v => {if (!v) return '—'; const d = new Date(v); return isNaN(d) ? esc(v) : pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())};
async function adminLoad(){
  ADM.busy = true; ADM.err = ''; if (route().v === 'admin') render();
  const r = await api('admin', {admin:ADM.key});
  ADM.busy = false;
  if (r && r.ok) {ADM.data = r; applyStatus(r.units, r.prices || {}); sessionStorage.setItem('lat-admin', ADM.key)}
  else {ADM.err = r && r.error === 'admin' ? 'Неверный пароль администратора.' : errText(r); if (r && r.error === 'admin') {ADM.key = ''; sessionStorage.removeItem('lat-admin')}}
  if (route().v === 'admin') render();
}
function adminView(){
  const top = `<header class="adm-top"><div class="wrap">${brandHtml(true)}<b class="adm-title">Админка</b>${ADM.data ? `<nav>${[['agents', 'Агенты'], ['offers', 'КП'], ['units', 'Квартиры и цены']].map(([k, n]) => `<button aria-pressed="${ADM.tab === k}" data-act="atab" data-k="${k}">${n}</button>`).join('')}</nav><div class="adm-r">${langHtml()}<button class="btn sm ghost-w" data-act="aload">Обновить</button><button class="btn sm ghost-w" data-act="aout">Выйти</button></div>` : '<div class="adm-r">' + langHtml() + '<a class="btn sm ghost-w" href="#/">На сайт</a></div>'}</div></header>`;
  if (!D.api) return top + `<main class="wrap adm"><section class="card adm-login"><h3>Сервер ещё не подключён</h3><p>Админка работает через Google Таблицу. Подключите её по инструкции <b>backend/SETUP.md</b> в репозитории и вставьте адрес сервера в <b>data.js</b>.</p></section></main>`;
  if (!ADM.data) return top + `<main class="wrap adm"><form class="card adm-login" id="admf"><div class="eyebrow dk">Latifoğlu · портал агента</div><h3>Вход администратора</h3><label class="fl"><span>Пароль администратора</span><span class="pw"><input name="key" type="password" autocomplete="current-password" value="${esc(ADM.key)}" required><button type="button" class="eyeb" data-act="eyepass" aria-label="Показать пароль">${ic('eye')}</button></span></label><div class="err">${esc(ADM.err)}</div><button class="btn gold wide"${ADM.busy ? ' disabled' : ''}>${ADM.busy ? 'Проверяю…' : 'Войти'}</button></form></main>`;
  const d = ADM.data, ag = d.agents || [], of = d.offers || [], wk = Date.now() - 7 * 864e5;
  const sold = UNITS.filter(u => u.st === 's').length, av = UNITS.filter(u => u.st === 'a').length;
  const kpi = `<div class="adm-k"><div><b>${ag.length}</b><span>агентов</span></div><div><b>${ag.filter(a => new Date(a.created) > wk).length}</b><span>новых за 7 дней</span></div><div><b>${of.length}</b><span>КП собрано</span></div><div><b>${av}</b><span>свободно · продано ${sold}</span></div></div>`;
  let body = '';
  const q = ADM.q.toLowerCase();
  if (ADM.tab === 'agents') {
    const list = ag.filter(a => !q || Object.values(a).join(' ').toLowerCase().includes(q)).sort((a, b) => String(b.created).localeCompare(String(a.created)));
    body = `<div class="adm-bar"><label class="srch">${ic('eye')}<input type="search" data-adm="q" placeholder="Поиск: имя, агентство, телефон, email" value="${esc(ADM.q)}"></label><button class="btn sm line" data-act="acsv">${ic('copy')} Скопировать таблицу</button></div>
    <div class="scroll"><table class="ut adm-t"><thead><tr><th>Агент</th><th>Агентство</th><th>Телефон</th><th>Email</th><th>Регистрация</th><th>Последний вход</th><th>КП</th><th></th></tr></thead><tbody>${list.map(a => {const ph = String(a.phone || '').replace(/\D/g, ''); return `<tr class="${a.blocked ? 'blk' : ''}"><td><b>${esc(a.fn + ' ' + a.ln)}</b>${a.role ? `<small>${esc(a.role)}</small>` : ''}${a.city ? `<small>${esc(a.city)}</small>` : ''}</td><td>${esc(a.agency)}</td><td class="nw"><a href="https://wa.me/${ph}" target="_blank" rel="noopener">${ic('wa')} ${esc(a.phone)}</a></td><td>${a.email ? `<a href="mailto:${esc(a.email)}">${esc(a.email)}</a>` : '—'}</td><td class="nw">${fdt(a.created)}</td><td class="nw">${fdt(a.lastLogin)}${a.logins ? `<small>${esc(a.logins)} ${plural(+a.logins, 'вход', 'входа', 'входов')}</small>` : ''}</td><td>${esc(a.offers || 0)}</td><td class="nw"><button class="mini" title="Сбросить пароль" data-act="areset" data-id="${esc(a.id)}">${ic('lock')}</button> <button class="mini${a.blocked ? ' on' : ''}" title="${a.blocked ? 'Разблокировать' : 'Заблокировать'}" data-act="ablock" data-id="${esc(a.id)}" data-b="${a.blocked ? 0 : 1}">${ic('x')}</button> <button class="mini" title="Удалить агента" data-act="adel" data-id="${esc(a.id)}">${ic('trash')}</button></td></tr>`}).join('') || '<tr><td colspan="8" class="muted">Пока никто не зарегистрировался.</td></tr>'}</tbody></table></div>`;
  } else if (ADM.tab === 'offers') {
    const list = of.filter(o => !q || Object.values(o).join(' ').toLowerCase().includes(q)).sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
    body = `<div class="adm-bar"><label class="srch">${ic('eye')}<input type="search" data-adm="q" placeholder="Поиск: агент, объект" value="${esc(ADM.q)}"></label></div>
    <div class="scroll"><table class="ut adm-t"><thead><tr><th>Обновлено</th><th>Агент</th><th>Объекты</th><th>Сумма</th><th>Оформление</th><th>Статус</th></tr></thead><tbody>${list.map(o => `<tr><td class="nw">${fdt(o.updated)}</td><td><b>${esc(o.agent)}</b><small>${esc(o.phone)}</small></td><td>${esc(o.units.split(', ').map(k => UK[k] ? uname(UK[k]) + ' (' + PJ[UK[k].pid].name + ')' : k).join('; '))}</td><td class="nw">${money(o.total)}</td><td>${esc(o.brand)}</td><td>${esc(o.status)}</td></tr>`).join('') || '<tr><td colspan="6" class="muted">КП пока нет.</td></tr>'}</tbody></table></div>`;
  } else {
    const p = PJ[ADM.p];
    body = `<div class="adm-bar"><div class="seg">${D.projects.map(x => `<button aria-pressed="${ADM.p === x.id}" data-act="aproj" data-p="${x.id}">${esc(x.name)}</button>`).join('')}</div><span class="muted">Статус и цена сразу меняются у всех агентов: на генплане, в шахматке, в карточках и в КП. Пустая цена — цена из прайс-листа от ${esc(p.priceDate)}.</span></div>
    <div class="scroll"><table class="ut adm-t"><thead><tr><th>Квартира</th><th>Тип</th><th>Площадь</th><th>Цена на сайте, £</th><th>По прайсу</th><th>Статус на сайте</th></tr></thead><tbody>${UNITS.filter(u => u.pid === p.id).map(u => `<tr class="st-${u.st}"><td><b>${esc(ulabel(u))}</b></td><td>${esc(typeOf(u).name)}<small>${esc(u.rooms)}</small></td><td class="nw">${esc(m2(u.net))}</td><td><form class="aprice" data-key="${u.key}"><input type="number" min="0" step="1000" name="price" value="${u.price || ''}" placeholder="${u.pr0 || ''}" aria-label="Цена"><button class="btn sm line">Сохранить</button></form>${PRICES[u.key] && num(PRICES[u.key]) !== u.pr0 ? '<small>изменено вручную</small>' : ''}</td><td class="nw">${ST[u.st0]}${u.pr0 ? '<small>' + money(u.pr0) + '</small>' : ''}</td><td><select class="ast st-${u.st}" data-akey="${u.key}">${['a', 'r', 's'].map(k => `<option value="${k}"${u.st === k ? ' selected' : ''}>${ST[k]}</option>`).join('')}</select>${STATUS[u.key] && STATUS[u.key] !== u.st0 ? '<small>изменено вручную</small>' : ''}</td></tr>`).join('')}</tbody></table></div>`;
  }
  return top + `<main class="wrap adm">${kpi}<section class="card">${body}</section></main>`;
}
function agentsCsv(){
  const ag = (ADM.data && ADM.data.agents) || [];
  return [['Имя', 'Фамилия', 'Агентство', 'Город', 'Телефон', 'Email', 'Регистрация', 'Последний вход', 'КП'].join('\t'), ...ag.map(a => [a.fn, a.ln, a.agency, a.city, a.phone, a.email, fdt(a.created), fdt(a.lastLogin), a.offers || 0].join('\t'))].join('\n');
}
async function adminAct(a, t){
  if (a === 'atab') {ADM.tab = t.dataset.k; ADM.q = ''; render(); return}
  if (a === 'aproj') {ADM.p = t.dataset.p; render(); return}
  if (a === 'aload') {adminLoad(); return}
  if (a === 'aout') {ADM = {...ADM, key:'', data:null}; sessionStorage.removeItem('lat-admin'); render(); return}
  if (a === 'acsv') {try {await navigator.clipboard.writeText(agentsCsv()); toast('Таблица скопирована — вставьте в Excel или Google Таблицу')} catch (e) {toast('Не удалось скопировать')} return}
  const ag = ((ADM.data && ADM.data.agents) || []).find(x => x.id === t.dataset.id);
  if (a === 'areset' && ag) {showDlg(`<form class="wad" id="resetf" data-id="${esc(ag.id)}"><h3>Новый пароль</h3><p><span>Агент:</span> <span data-notr>${esc(ag.fn + ' ' + ag.ln)}, ${esc(ag.phone)}</span>. <span>Сообщите агенту новый пароль — он сможет поменять данные в профиле.</span></p><label class="fl"><span>Новый пароль (минимум 6 символов)</span><input name="np" minlength="6" required value="${Math.random().toString(36).slice(2, 10)}"></label><div class="err" id="reseterr"></div><div class="wad-a"><button class="btn gold">Сохранить пароль</button></div></form>`); return}
  if (a === 'ablock' && ag) {const r = await api('block', {admin:ADM.key, id:ag.id, blocked:t.dataset.b === '1'}); toast(r && r.ok ? (t.dataset.b === '1' ? 'Агент заблокирован' : 'Агент разблокирован') : errText(r)); adminLoad(); return}
  if (a === 'adel' && ag) {if (!t.classList.contains('sure')) {t.classList.add('sure'); toast('Нажмите ещё раз, чтобы удалить агента ' + ag.fn); setTimeout(() => t.classList.remove('sure'), 3000); return} const r = await api('deleteAgent', {admin:ADM.key, id:ag.id}); toast(r && r.ok ? 'Агент удалён' : errText(r)); adminLoad(); return}
}

/* ---------- router ---------- */
function route(){
  const h = location.hash.replace(/^#\/?/, '');
  const [v, a, b] = h.split('/').map(decodeURIComponent);
  return {v:v || '', a, b};
}
function render(){
  const r = route(), app = $('#app');
  if (r.v === 'admin') {dlgClose(); document.title = 'Админка · Latifoğlu'; if (D.api && ADM.key && !ADM.data && !ADM.busy && !ADM.err) {adminLoad(); return} app.innerHTML = adminView(); return}
  document.title = 'Latifoğlu · портал агента';
  if (r.v === 'login' || r.v === 'register') {
    if (ME) {location.hash = '#/units'; return}
    app.innerHTML = landing(); showDlg(authHtml(r.v === 'register' ? 'reg' : 'login'), 'authd'); bindNav(); return;
  }
  if (!ME || !r.v) {dlgClose(); app.innerHTML = landing(); bindNav(); if (r.v && !ME) {PENDING = location.hash; showDlg(authHtml('login'), 'authd')} return}
  dlgClose();
  let body = '';
  const view = r.v === 'u' ? 'units' : r.v === 'p' ? 'projects' : r.v;
  if (r.v === 'units') body = unitsView();
  else if (r.v === 'u') body = unitView(r.a, r.b);
  else if (r.v === 'projects') body = projectsView();
  else if (r.v === 'p') body = projectView(r.a);
  else if (r.v === 'offer') body = offerView();
  else if (r.v === 'offers') body = offersView();
  else if (r.v === 'docs') body = docsView();
  else if (r.v === 'me') body = meView();
  else {location.hash = '#/units'; return}
  app.innerHTML = shell(view, `<div class="view v-${r.v}">${body}</div>`);
  if (r.v !== 'u') CALC = null;
  window.scrollTo(0, 0);
}
function bindNav(){const n = $('#nav'); if (!n) return; const f = () => n.classList.toggle('solid', scrollY > 40); f(); window.onscroll = f}
window.addEventListener('hashchange', render);

/* ---------- events ---------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-act],[data-f] button'); if (!t) return;
  if (t.closest('[data-f]') && !t.dataset.act) {const f = t.closest('[data-f]').dataset.f; F[f] = t.dataset.v; store.set('lat-filter', F); rerenderUnits(); return}
  const a = t.dataset.act;
  if (/^a(tab|proj|load|out|csv|reset|block|del)$/.test(a)) return adminAct(a, t);
  if (a === 'login') {location.hash = '#/login'; return}
  if (a === 'reg') {location.hash = '#/register'; return}
  if (a === 'dclose') {dlgClose(); if (/^#\/(login|register)/.test(location.hash)) location.hash = '#/'; return}
  if (a === 'logout') return logout();
  if (a === 'menu') {$('#side').classList.toggle('open'); return}
  if (a === 'add') {const k = t.dataset.key; if (inOffer(k)) removeFromOffer(k); else addToOffer(k); const was = window.scrollY; render(); window.scrollTo(0, was); return}
  if (a === 'addcalc') {const k = t.dataset.key; if (inOffer(k)) {const it = OFFER.items.find(i => i.key === k); it.price = CALC.price; it.plan = {...CALC.plan}; saveDraft(); toast('План обновлён в КП')} else addToOffer(k, CALC.plan), OFFER.items.find(i => i.key === k).price = CALC.price, saveDraft(); refreshCalc(); return}
  if (a === 'preset') {const id = t.dataset.id, keep = {disc:CALC.plan.disc, start:CALC.plan.start}; CALC.plan = {...defPlan(id, UK[CALC.key].pid), ...keep}; refreshCalc(); return}
  if (a === 'blk') {BLK[t.dataset.pid] = t.dataset.b; const y = window.scrollY; if ($('.v-units')) rerenderUnits(); else render(); window.scrollTo(0, y); return}
  if (a === 'rm') {removeFromOffer(t.dataset.key); render(); return}
  if (a === 'lb') {lightbox(t.dataset.list.split(','), +t.dataset.i); return}
  if (a === 'lbp') {dlg._lb(dlg._i() - 1); return}
  if (a === 'lbn') {dlg._lb(dlg._i() + 1); return}
  if (a === 'lang') return setLang(t.dataset.l);
  if (a === 'kplang') {OFFER.lang = t.dataset.l; saveDraft(); const y = window.scrollY; render(); window.scrollTo(0, y); return}
  if (a === 'pdf') return doPdf();
  if (a === 'wa') return doWa();
  if (a === 'preview') return preview();
  if (a === 'savekp') {if (storeOffer()) toast('Сохранено в «Мои КП»'); return}
  if (a === 'newkp') {if (OFFER.items.length) storeOffer(); OFFER = blankOffer(); saveDraft(); render(); toast('Начато новое КП'); return}
  if (a === 'open' || a === 'dup') {const o = OFFERS.find(x => x.id === t.dataset.id); if (!o) return; OFFER = JSON.parse(JSON.stringify(o)); if (a === 'dup') {OFFER.id = uid('KP'); OFFER.title = (o.title || offerName(o)) + ' (копия)'; OFFER.status = 'draft'; OFFER.created = today()} saveDraft(); location.hash = '#/offer'; return}
  if (a === 'sharewa') {if (!(await shareWa())) {await download(WAFILE); toast('Не удалось открыть «Поделиться» — PDF скачан, прикрепите его в WhatsApp')} return}
  if (a === 'eyepass') {const i = t.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; return}
  if (a === 'copywa') {try {await navigator.clipboard.writeText(waText()); toast('Текст скопирован')} catch (x) {toast('Не удалось скопировать — выделите текст вручную')} return}
  if (a === 'del') {if (t.classList.contains('sure')) api('deleteOffer', {id:t.dataset.id, phone:ME.phone, token:ME.token}); if (!t.classList.contains('sure')) {t.classList.add('sure'); t.title = 'Нажмите ещё раз, чтобы удалить'; toast('Нажмите ещё раз, чтобы удалить КП'); setTimeout(() => t.classList.remove('sure'), 3000); return} OFFERS = OFFERS.filter(x => x.id !== t.dataset.id); saveOffers(); render(); return}
  if (a === 'flt') {F.p = t.dataset.p; F.st = 'a'; store.set('lat-filter', F); return}
  if (a === 'rmlogo') {saveProfile({logo:''}); render(); return}
});
function rerenderUnits(){const v = $('.v-units'); if (!v) return; v.innerHTML = unitsView(); const s = $('[data-f="q"]'); if (s && document.activeElement !== s && F.q) {}}
document.addEventListener('input', e => {
  if (e.target.dataset.c) return calcInput(e);
  if (e.target.dataset.adm === 'q') {ADM.q = e.target.value; const pos = e.target.selectionStart; render(); const i = $('[data-adm=q]'); i.focus(); i.setSelectionRange(pos, pos); return}
  if (e.target.dataset.f === 'q') {F.q = e.target.value; store.set('lat-filter', F); const g = $('#ugrid'); const us = filtered(); g.innerHTML = us.map(unitCard).join('') || '<div class="empty">Ничего не найдено.</div>'; $('.cnt').textContent = us.length + ' ' + plural(us.length, 'юнит', 'юнита', 'юнитов'); return}
  if (e.target.dataset.o) {OFFER[e.target.dataset.o] = e.target.value; saveDraft()}
});
function setLang(L){if (L === I18.lang) return; const y = window.scrollY, reopen = dlg.open && /^#\/(login|register)/.test(location.hash); I18.set(L); if (!OFFER.items.length) {OFFER.lang = L; saveDraft()} if (dlg.open && !reopen) dlgClose(); render(); I18.watch(); window.scrollTo(0, y)}
document.addEventListener('change', e => {
  const el = e.target;
  if (el.hasAttribute('data-lang')) return setLang(el.value);
  if (el.dataset.c) return calcInput(e);
  if (el.tagName === 'SELECT' && el.dataset.f) {F[el.dataset.f] = el.dataset.f === 'max' ? +el.value : el.value; store.set('lat-filter', F); rerenderUnits(); return}
  if (el.dataset.akey) {const k = el.dataset.akey, v = el.value; el.disabled = true; api('setStatus', {admin:ADM.key, key:k, status:v}).then(r => {if (r && r.ok) {applyStatus(r.units, r.prices || {}); toast(uname(UK[k]) + ': ' + ST[v])} else toast(errText(r)); render()}); return}
  if (el.name === 'brand') {OFFER.brand = el.value; saveDraft(); render(); return}
  if (el.dataset.show) {OFFER.show[el.dataset.show] = el.checked; saveDraft(); return}
  if (el.id === 'logof' && el.files[0]) {
    const f = el.files[0]; const r = new FileReader();
    r.onload = () => {const i = new Image(); i.onload = () => {let px = 420, d = ''; for (; px >= 120; px -= 60) {const c = document.createElement('canvas'), s = Math.min(1, px / Math.max(i.width, i.height)); c.width = Math.round(i.width * s); c.height = Math.round(i.height * s); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); d = c.toDataURL('image/png'); if (d.length > 46000) d = c.toDataURL('image/webp', .9); if (d.length < 46000) break} saveProfile({logo:d}); render(); toast('Логотип сохранён')}; i.src = r.result};
    r.readAsDataURL(f);
  }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'authf') return submitAuth(e.target);
  if (e.target.id === 'admf') {ADM.key = new FormData(e.target).get('key'); adminLoad(); return}
  if (e.target.id === 'resetf') {const f = e.target, np = new FormData(f).get('np'), ag = ADM.data.agents.find(x => x.id === f.dataset.id); if (String(np).length < 6) {$('#reseterr').textContent = 'Минимум 6 символов.'; return} (async () => {const r = await api('resetPassword', {admin:ADM.key, id:ag.id, hash:await sha(phoneKey(ag.phone) + ':' + np)}); if (r && r.ok) {dlgClose(); toast('Пароль изменён: ' + np, 8000)} else $('#reseterr').textContent = errText(r)})(); return}
  if (e.target.classList.contains('aprice')) {const f = e.target, k = f.dataset.key, v = Math.max(0, Math.round(num(new FormData(f).get('price')))), b = $('button', f); b.disabled = true; b.textContent = I18.tr('Сохраняю…'); (async () => {const r = await api('setPrice', {admin:ADM.key, key:k, price:v}); if (r && r.ok) {applyStatus(r.units, r.prices || {}); toast(I18.tr(uname(UK[k])) + ': ' + (v ? money(v) : I18.tr('цена из прайс-листа')))} else toast(errText(r)); render()})(); return}
  if (e.target.id === 'proff') {const fd = Object.fromEntries(new FormData(e.target)); saveProfile(fd); toast('Профиль сохранён'); render()}
});
dlg.addEventListener('click', e => {if (e.target === dlg) {dlgClose(); if (/^#\/(login|register)/.test(location.hash)) location.hash = '#/'}});
dlg.addEventListener('close', () => {if (/^#\/(login|register)/.test(location.hash) && !ME) history.replaceState(null, '', '#/')});
document.addEventListener('keydown', e => {if (dlg.open && dlg._lb && dlg.classList.contains('lbd')) {if (e.key === 'ArrowLeft') dlg._lb(dlg._i() - 1); if (e.key === 'ArrowRight') dlg._lb(dlg._i() + 1)}});

applyStatus(STATUS, PRICES);
if (ME) loadMine(); else OFFER = blankOffer();
FX.init({offer:() => OFFER, save:saveDraft, render(){const y = window.scrollY; render(); window.scrollTo(0, y)}, tr:x => I18.tr(x), lang:() => I18.lang, kpLang, toast});
render();
I18.watch();
syncServer();
window.IGAPP = {schedule, defPlan, UNITS, UK};
})();
