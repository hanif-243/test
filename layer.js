/* v246 NEW LOOK: 9 menus, one top bar, Today, Leads in 3 views. Every button still runs the original code underneath. */
(function () {
'use strict';
if (window.__nx) return; window.__nx = 1;
var H = document.documentElement, side0 = document.getElementById('sidebar'); if (!side0) return;
var $ = function (i) { return document.getElementById(i); }, esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = function (k, v) { try { localStorage.setItem(k, v); } catch (e) { } };
var P = {
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2.200.8 3.500 2.800 3.500 5.500"/>', cap: '<path d="M2 9.500L12 5l10 4.500L12 14z"/><path d="M6 11.500V16c1.500 1.600 3.500 2.400 6 2.400s4.500-.8 6-2.400v-4.500"/>',
  hand: '<path d="M3 7l4-1 5 2 5-2 4 1v9l-3 1-6 3-6-3-3-1z"/><path d="M12 8l-3 4 2 1.500 3-2.500 4 4"/>', mega: '<path d="M4 10v4h3l8 4V6l-8 4zM18 9.500a3.500 3.500 0 0 1 0 5M7 14l1.500 5H11"/>', coin: '<circle cx="12" cy="12" r="9"/><path d="M8.500 7.500h7M8.500 10.500h7M9 7.500c5 0 5 6 0 6l5 4"/>', team: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 12.500h18"/>',
  chart: '<path d="M4 4v16h16M8.500 16v-4M12.500 16V8M16.500 16v-6"/>', gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>', chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>', dots: '<circle cx="5" cy="12" r="1.200" fill="currentColor"/><circle cx="12" cy="12" r="1.200" fill="currentColor"/><circle cx="19" cy="12" r="1.200" fill="currentColor"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  phone: '<path d="M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3C10 21 3 14 3 6a3 3 0 0 1 3-3z"/>', list: '<path d="M4 6h16M4 12h16M4 18h16"/>', split: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 4v16"/>', board: '<rect x="3" y="4" width="5" height="16" rx="1.500"/><rect x="10" y="4" width="5" height="11" rx="1.500"/><rect x="17" y="4" width="4" height="8" rx="1.500"/>', filter: '<path d="M4 6h16M7 12h10M10 18h4"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  plane: '<path d="M21 12c0-1-1-1.700-2-1.700h-4.500L9 3H7l2.500 7.300H5.500L4 8H2.500l1 4-1 4H4l1.500-2.300h4L7 21h2l5.500-7.300H19c1 0 2-.7 2-1.700z" fill="currentColor" stroke="none"/>'
};
var ic = function (n, z) { z = z || 18; return '<svg width="' + z + '" height="' + z + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || '') + '</svg>'; };

/* ---------- the 9 menus. s = the original menu entry each one opens; it shows only if that entry shows for this person ---------- */
var DESK = { 'fin-view': 'finView', 'hr-view': 'hrView', 'ma-view': 'maView', 'own-view': 'ownView', 'td-view': 'tdView', 'ac-view': 'acView', 'ev-view': 'evView', 'b2b-view': 'b2bView', 'visa-view': 'visaView', 'cf-view': 'cfView', 'arch-view': 'archView', 'cc-open': 'ccView', 'lp-open': 'lpView', 'sq-view': 'sqView', 'pb-view': 'pbView', 'ho-view': 'hoView', 'ol-view': 'olView', 'dq-view': 'dqView', 'dr-view': 'drView' };
function I(l, s, o) { o = o || {}; o.l = l; o.s = s; if (s) { var m = /data-([a-z0-9-]+?)(?:=|$|\])/.exec(s), v = /="?([^"\]]+)/.exec(s); o.d = m && m[1] === 'view' ? (/^app-/.test(v[1]) ? 'appTeamView' : /^student-/.test(v[1]) ? 'studentExpView' : 's10View') : (m && DESK[m[1]]) || ''; } return o; }
var q = function (a, v) { return 'data-' + a + (v ? '="' + v + '"' : ''); };
var MENU = [
  { n: 'Today', i: 'home', it: [I('Overview', '', { dash: 'overview' }), I('Last 7 days', '', { dash: 'week' }), I('Follow-ups', '', { dash: 'leads', st: 'FollowUps' })] },
  { n: 'Leads', i: 'users', it: 'leads' },
  { n: 'Students', i: 'cap', it: [I('Applications', q('view', 'app-dashboard'), { t: 'Dashboard' }), I('Application list', q('view', 'app-dashboard'), { t: 'Applications', tab: 1 }), I('My queue', q('view', 'app-dashboard'), { t: 'My queue', tab: 1 }), I('Documents', q('view', 'app-docs'), { t: 'Student Docs' }), I('Deadlines', q('own-view', 'deadlines')), I('Visa cases', q('visa-view', 'cases'), { t: 'Cases' }), I('Appointments', q('visa-view', 'appointments')), I('Visa documents', q('visa-view', 'documents'), { t: 'Documents' }), I('Google reviews', '', { hub: 'reviews' }), I('Course finder', q('cf-view')), I('Scholarships', q('fin-view', 'scholarships')), I('Accommodation', q('fin-view', 'accommodation')), I('IELTS classes', q('td-view', 'ielts'), { h: 'IELTS' }), I('Travel desk', q('td-view', 'travel'), { h: 'Travel' }), I('Student portals', q('view', 'student-portals'), { t: 'Student Portals' }), I('Questions', q('sq-view', 'questions'))] },
  { n: 'Partners', i: 'hand', it: [I('B2B desk', q('b2b-view', 'desk'), { t: 'Students' }), I('Agents and dues', q('b2b-view', 'desk'), { t: 'Agents & dues', tab: 1 }), I('Performance', q('b2b-view', 'desk'), { t: 'Performance', tab: 1 }), I('Referrals', q('b2b-view', 'desk'), { t: 'Referrals', tab: 1 }), I('Marketing kit', q('b2b-view', 'desk'), { t: 'Marketing kit', tab: 1 }), I('Agreements', q('fin-view', 'mous'), { t: 'MOUs' })] },
  { n: 'Marketing', i: 'mega', it: [I('Meta ads', q('ma-view', 'meta-ads')), I('Campaigns', q('ma-view', 'meta-campaigns'), { t: 'Campaign Manager' }), I('Ad performance', q('ma-view', 'meta-ad-performance'), { t: 'Ad Performance' }), I('Meta report', q('ma-view', 'meta-report'), { t: 'Report' }), I('Landing pages', q('lp-open')), I('Events and QR', q('ev-view', 'events')), I('Content calendar', q('cc-open')), I('Emails', q('view', 'emails')), I('WhatsApp campaigns', q('view', 'campaigns')), I('WhatsApp templates', q('view', 'wa-templates'))] },
  { n: 'Money', i: 'coin', it: [I('Overview', q('fin-view', 'financials')), I('Payments', q('fin-view', 'payments')), I('Commissions', q('fin-view', 'commissions')), I('Invoices', q('fin-view', 'invoices')), I('Enrolments', q('fin-view', 'enrollments'), { t: 'Enrollments' }), I('Refunds', q('fin-view', 'refunds')), I('Services', q('fin-view', 'services')), I('Pipeline', q('fin-view', 'revenue-pipeline')), I('Budget', q('fin-view', 'budget')), I('Profit and loss', q('fin-view', 'pnl'), { t: 'P&L' }), I('Branch profit', q('own-view', 'bpnl')), I('Cost per student', q('own-view', 'cps')), I('Money reminders', q('own-view', 'reminders')), I('University fees', q('fin-view', 'university-fees'), { t: 'Uni Fees' }), I('Exchange rates', q('fin-view', 'fx-rates'), { t: 'Exchange Rates' })] },
  { n: 'Team', i: 'team', it: [I('Today', q('hr-view', 'team-hub'), { t: 'Team' }), I('Workload', '', { dash: 'team' }), I('Attendance', q('hr-view', 'attendance')), I('Leave', q('hr-view', 'leave')), I('Shifts', q('hr-view', 'shifts')), I('Sessions', q('hr-view', 'counselling-sessions')), I('Session analytics', q('hr-view', 'session-analytics'), { t: 'Session Analytics' }), I('Lead allocation', q('hr-view', 'team-hub'), { t: 'Lead allocation', tab: 1 }), I('Availability', q('hr-view', 'team-hub'), { t: 'Availability', tab: 1 }), I('Performance', q('hr-view', 'performance')), I('Training', q('hr-view', 'training')), I('Playbook', q('pb-view', 'home'))] },
  { n: 'Reports', i: 'chart', it: [I('All reports', '', { hub: 'reports' }), I('Daily report', q('dr-view'), { g: 'leads' }), I('Telecaller report', 'data-tr-nav', { g: 'leads', tr: 1 }), I('Last 7 days', '', { dash: 'week', dup: 1, g: 'leads' }), I('Why leads are lost', '', { dash: 'insights', g: 'leads' }), I('Best hours', '', { dash: 'timing', g: 'leads' }), I('Countries', '', { dash: 'markets', g: 'leads' }),
    I('Leaderboard', q('own-view', 'leaderboard'), { g: 'team' }), I('Team productivity', q('own-view', 'productivity'), { g: 'team' }), I('Remark quality', q('own-view', 'quality'), { g: 'team' }), I('Student journey', q('own-view', 'journey'), { g: 'students' }), I('Application performance', q('view', 'app-performance'), { t: 'Performance', g: 'students' }), I('Application forecast', q('view', 'app-insights'), { t: 'Insights', g: 'students' }), I('Visa results', q('visa-view', 'analytics'), { t: 'Analytics', g: 'students' }), I('Student feedback', q('view', 'student-nps'), { t: 'Student NPS', g: 'students' }), I('Business health', q('own-view', 'health'), { g: 'biz' })] },
  { n: 'Settings', i: 'gear', it: [I('All settings', '', { hub: 'settings' }), I('Users', '', { btn: 'userMgmtTopBtn' }), I('Security', q('own-view', 'security')), I('Audit log', q('own-view', 'audit')), I('Backups', q('own-view', 'backup')), I('Phone alerts', q('own-view', 'alerts')), I('Automation', q('view', 'automation')), I('Meta connection', q('ma-view', 'meta-settings'), { t: 'Meta Settings' }), I('Student app content', q('ac-view'))] }
];
var DESKS = ['ceoView', 'appTeamView', 'studentExpView', 's10View', 'finView', 'hrView', 'b2bView', 'visaView', 'maView', 'sqView', 'callView', 'hoView', 'olView', 'archView', 'b2bDbView', 'ownView', 'lpView', 'pbView', 'evView', 'tdView', 'acView', 'ccView', 'dqView', 'drView', 'cfView', 'telecallerApp'];
/* on these desks the side menu already lists every tab, so the row of tabs is not repeated */
var FULL = { finView: 1, hrView: 1, maView: 1, studentExpView: 1 };
var cur = null, hub = '', home = false, openM = '', hold = 0;

function shown(el) { if (!el) return false; for (var x = el; x && x !== side0; x = x.parentElement) if (getComputedStyle(x).display === 'none') return false; return true; }
function node(it) { if (it.tr) { var a = side0.querySelectorAll('.nav-item'); for (var i = 0; i < a.length; i++) if (/^\s*Telecaller report\s*$/.test(a[i].textContent)) return a[i]; return null; } return it.s ? side0.querySelector('.nav-item[' + it.s + ']') : null; }
function dashTab(k) { return document.querySelector('.dash-tab[data-dash-tab="' + k + '"]'); }
function can(it) {
  if (it.el) return true;
  if (it.dash) { var t = dashTab(it.dash); if (!t || t.style.display === 'none') return false; if (it.st === 'FollowUps') return !!$('sfFollowUpsBtn') && $('sfFollowUpsBtn').style.display !== 'none'; return true; }
  if (it.btn) { var b = $(it.btn); return !!b && b.style.display !== 'none'; }
  if (it.hub) return it.hub !== 'reviews' || !document.body.classList.contains('tc-staff');
  return shown(node(it));
}
function leadItems() {
  var out = [], main = side0.querySelector('.lead-set-item[data-leadset="main"]');
  document.querySelectorAll('#navItems .nav-item').forEach(function (n) {
    var c = n.querySelector('.count'), sp = n.querySelector('span:not(.nav-dot):not(.count)'), t = (sp ? sp.textContent : n.textContent).trim(), b = n.getAttribute('data-branch');
    if (!t) return; out.push({ l: b === 'All' ? 'All leads' : t.replace(/\s*\d+$/, ''), c: c ? c.textContent.trim() : '', br: b || '', set: 'main', el: 1, rg: n.getAttribute('data-region-switch') || '' });
  });
  [['bulk', 'Bulk uploads'], ['sulekha', 'Sulekha'], ['b2b', 'B2B leads']].forEach(function (x) { var e = side0.querySelector('.lead-set-item[data-leadset="' + x[0] + '"]'); if (shown(e)) out.push({ l: x[1], set: x[0], el: 1, only: 1 }); });
  if (document.body.classList.contains('tc-staff') && out.some(function (o) { return o.only; })) out = out.filter(function (o) { return o.only; });
  [I('Other leads', q('ol-view')), I('Handed over', q('ho-view')), I('Duplicates', q('dq-view')), I('Archive', q('arch-view', 'archive'))].forEach(function (i) { if (can(i)) out.push(i); });
  return out;
}
function items(m) { return m.it === 'leads' ? leadItems() : m.it.filter(can); }
function openDesk() { for (var i = 0; i < DESKS.length; i++) { var e = $(DESKS[i]); if (e && e.style.display && e.style.display !== 'none' && e.offsetHeight > 0) return DESKS[i]; } return ''; }
function vis() { return DESKS.filter(function (d) { var e = $(d); return e && e.style.display && e.style.display !== 'none'; }); }
function set() { return window._leadSet || 'main'; }
function dash() { var c = $('dashContent'); return (c && c.dataset.dash) || 'overview'; }
function tabText(d) { var t = $(d) && $(d).querySelector('.sx-tab.active,.at-tab.active'); return t ? t.textContent.replace(/\s*\d+\s*$/, '').trim().toLowerCase() : ''; }

/* where are we? worked out from what is on screen, so the marker is always right */
function where() {
  var d = openDesk(), found = null, menu = '';
  H.dataset.nxDesk = d || ''; H.dataset.nxHub = hub;
  if (!home) MENU.forEach(function (m) {
    items(m).forEach(function (it) {
      var ok = false;
      if (hub) ok = it.hub === hub;
      else if (d) { if (it.d === d) { var t = tabText(d), h = $(d).querySelector('.sx-title,.at-title'), hx = h ? h.dataset.nx0 || h.textContent : ''; ok = d === 'ownView' ? (cur && cur.d === d ? cur.l === it.l && cur.m === m.n : false) : it.h ? hx.indexOf(it.h) > -1 : !t || t === String(it.t || it.l).toLowerCase(); } }
      else if (it.dash) ok = it.dash === dash() && !it.dup && (it.dash !== 'leads' || activeStatusFilter === 'FollowUps' && !!it.st);
      else if (it.el) ok = dash() === 'leads' && activeStatusFilter !== 'FollowUps' && (it.only ? set() === it.set : (!it.set || set() === 'main') && (it.br === activeBranch || !it.br && !it.rg && !!viewerBranch));
      if (ok && (!found || (cur && cur.l === it.l && cur.m === m.n))) { found = it; menu = m.n; }
    });
  });
  if (!found && d && cur && cur.d === d) { found = cur; menu = cur.m; }
  H.dataset.nxSec = d ? 'desk' : hub ? 'hub' : dash();
  return { it: found, m: menu };
}
function go(it, m) {
  var before = vis(), was = hub; hub = it.hub || ''; it.m = m; cur = it; closeSheet();
  if (it.btn) { var b = $(it.btn); hub = was; if (b) b.click(); return paint(); }
  if (it.dash || it.hub || it.el) {
    if (before.length || it.el) {
      var main = side0.querySelector('.lead-set-item[data-leadset="' + (it.only ? it.set : 'main') + '"]');
      if (it.el && (it.only || it.set === 'main') && set() !== (it.set || 'main') && shown(main)) main.click();
      var n = it.el && it.br ? document.querySelector('#navItems .nav-item[data-branch="' + it.br + '"]') : it.el && it.rg ? document.querySelector('#navItems .nav-item[data-region-switch="' + it.rg + '"]') : null;
      if (!n && before.length) n = document.querySelector('#navItems .nav-item[data-branch="' + activeBranch + '"]') || document.querySelector('#navItems .nav-item');
      if (n) n.click();
    }
    vis().forEach(function (d) { $(d).style.display = 'none'; }); var app = document.querySelector('.app'); if (app) app.style.display = '';
    var k = it.dash || (it.el ? 'leads' : ''); if (k !== 'leads') closeLeadPop(); if (k && dashTab(k)) dashTab(k).click(); if (k && window.setDashSection) window.setDashSection(k);
    var f = it.st || ''; if (k === 'leads' && activeStatusFilter !== f && (f || activeStatusFilter === 'FollowUps')) { var c = document.querySelector('#statusFilterBar .sf-btn[onclick*="\'' + f + '\'"]'); if (c) c.click(); }
    if (it.hub) drawHub(); window.scrollTo(0, 0); return paint();
  }
  var e = node(it); if (!e) return; var ch = $('akChat'), co = ch && ch.classList.contains('open'); if (it.tr) { hub = was; e.click(); return paint(); } closeLeadPop(); hold = Date.now() + 1500; e.click(); if (ch && !co && ch.classList.contains('open')) $('akChatBtn').click();
  setTimeout(function () { var now = vis(); if (now.length > 1) before.forEach(function (d) { if (d !== it.d && now.indexOf(d) > -1) $(d).style.display = 'none'; }); if (it.tab) pickTab(it.d, it.t); paint(); }, 30);
  window.scrollTo(0, 0);
}
function pickTab(d, t, n) { n = n || 0; var a = $(d) ? $(d).querySelectorAll('.sx-tab,.at-tab') : []; for (var i = 0; i < a.length; i++) if (a[i].textContent.trim().toLowerCase().indexOf(t.toLowerCase()) === 0) { if (!a[i].classList.contains('active')) a[i].click(); return paint(); } if (n < 20) setTimeout(function () { pickTab(d, t, n + 1); }, 150); }

/* ---------- frame ---------- */
var side = document.createElement('nav'); side.id = 'nxSide'; side.setAttribute('aria-label', 'Main menu');
var top = document.createElement('header'); top.id = 'nxTop';
var bar = document.createElement('nav'); bar.id = 'nxBar'; bar.setAttribute('aria-label', 'Quick menu');
var page = document.createElement('div'); page.id = 'nxHub'; var head = null, today = null, lv = null;
var last = '';
function drawSide(w) {
  var h = '<div class="nx-logo"><img src="' + esc((document.querySelector('[data-brand-logo]') || {}).src || '') + '" alt="Akbar Study Abroad"><button type="button" data-nx-close aria-label="Close menu">' + ic('x', 20) + '</button></div><div class="nx-menu">';
  if (home) { var d = openDesk(), ts = d ? $(d).querySelectorAll('.sx-tab,.at-tab') : []; h += '<div class="nx-m on"><span>' + ic(d === 'b2bView' ? 'hand' : 'cap') + (d === 'b2bView' ? 'Partners' : d === 'visaView' ? 'Visa desk' : 'Students') + '</span></div><div class="nx-sub">'; ts.forEach(function (t, i) { var n = t.querySelector('span,b,i'); h += '<button type="button" data-nx-tab="' + i + '" class="' + (t.classList.contains('active') ? 'on' : '') + '"><span>' + esc(t.textContent.replace(/\s*\d+\s*$/, '')) + '</span>' + (n && /\d/.test(n.textContent) ? '<span>' + esc(n.textContent) + '</span>' : '') + '</button>'; }); h += '</div>'; }
  else MENU.forEach(function (m, mi) {
    var its = items(m); if (!its.length || (its.length === 1 && its[0].hub)) return; var on = w.m === m.n, op = openM ? openM === m.n : on;
    h += '<button type="button" class="nx-m' + (on ? ' on' : '') + '" data-nx-m="' + mi + '" aria-expanded="' + op + '">' + ic(m.i) + '<span>' + m.n + '</span></button>';
    if (op) h += '<div class="nx-sub">' + its.map(function (it, i) { var o = on && w.it && w.it.l === it.l; return '<button type="button" data-nx-i="' + mi + '.' + i + '"' + (o ? ' class="on" aria-current="page"' : '') + '><span>' + esc(it.l) + '</span>' + (it.c ? '<span>' + esc(it.c) + '</span>' : '') + '</button>'; }).join('') + '</div>';
  });
  h += '</div>';
  if (h !== last) { last = h; var b = side.querySelector('.nx-body') || side.insertBefore(Object.assign(document.createElement('div'), { className: 'nx-body' }), side.firstChild); var st = b.querySelector('.nx-menu'), y = st ? st.scrollTop : 0; b.innerHTML = h; b.querySelector('.nx-menu').scrollTop = y; }
}
function closeSheet() { H.classList.remove('nx-open'); }
function build() {
  document.body.appendChild(side); document.body.appendChild(top); document.body.appendChild(bar);
  var foot = document.createElement('div'); foot.className = 'nx-foot'; side.appendChild(foot); if ($('userMenuWrap')) foot.appendChild($('userMenuWrap'));
  top.innerHTML = '<button type="button" class="nx-b sq nx-ham" data-nx-more aria-label="Menu">' + ic('menu') + '</button><button type="button" class="nx-srch" data-nx-search>' + ic('search') + '<span>Search a student, phone or page</span><kbd>Ctrl K</kbd></button><span class="nx-gap"></span>';
  var punch = document.createElement('button'); punch.className = 'ak-punch nx-b'; punch.type = 'button'; punch.setAttribute('data-ak-punch', ''); punch.innerHTML = '<i></i><span>Punch in</span>'; top.appendChild(punch);
  var chat = document.createElement('button'); chat.type = 'button'; chat.className = 'nx-b sq nx-chat'; chat.setAttribute('aria-label', 'Team chat'); chat.title = 'Team chat'; chat.innerHTML = ic('chat') + '<b hidden></b>'; chat.onclick = function () { var c = $('akChatBtn'); if (c) c.click(); }; top.appendChild(chat);
  if ($('bell')) top.appendChild($('bell').parentElement);
  if ($('hdrActions')) { top.appendChild($('hdrActions')); $('hdrActionsBtn').innerHTML = ic('dots'); $('hdrActionsBtn').setAttribute('aria-label', 'More actions'); }
  var add = document.createElement('button'); add.type = 'button'; add.className = 'nx-b red nx-add'; add.textContent = 'Add lead'; add.onclick = function () { $('addLeadBtn').click(); }; top.appendChild(add);
  var n0 = $('akChatN'); if (n0) { var sy = function () { var b = chat.querySelector('b'); b.hidden = n0.hidden; b.textContent = n0.textContent; }; new MutationObserver(sy).observe(n0, { attributes: true, childList: true, characterData: true, subtree: true }); sy(); }
  bar.innerHTML = [['Today', 'home'], ['Leads', 'users'], ['Students', 'cap'], ['Search', 'search'], ['More', 'menu']].map(function (x) { return '<button type="button" data-nx-b="' + x[0] + '">' + ic(x[1], 22) + '<span>' + x[0] + '</span></button>'; }).join('');
  var main = document.querySelector('.main'), tb = document.querySelector('.topbar'); head = document.createElement('h1'); head.id = 'nxH'; tb.insertBefore(head, tb.firstChild);
  var seg = document.createElement('div'); seg.className = 'nx-seg'; seg.id = 'nxSeg'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'How to show the leads');
  seg.innerHTML = [['list', 'List'], ['side', 'Side by side', 'split'], ['board', 'Board']].map(function (x) { return '<button type="button" data-nx-lv="' + x[0] + '">' + ic(x[2] || x[0], 15) + x[1] + '</button>'; }).join(''); head.after(seg);
  var fb = document.createElement('button'); fb.type = 'button'; fb.className = 'nx-b'; fb.id = 'nxFil'; fb.innerHTML = ic('filter', 16) + 'Filters'; tb.appendChild(fb); fb.onclick = function () { H.classList.toggle('nx-fil'); fb.setAttribute('aria-expanded', H.classList.contains('nx-fil')); };
  var lc = $('leadCounselor'); if (lc) tb.insertBefore(lc, fb);
  var bs = document.createElement('select'); bs.id = 'nxBr'; bs.setAttribute('aria-label', 'Branch'); bs.onchange = function () { var n = document.querySelector('#navItems .nav-item[data-branch="' + bs.value + '"]'), k = dash(); if (n) n.click(); if (window.setDashSection) window.setDashSection(k); soon(); }; tb.appendChild(bs);
  today = document.createElement('div'); today.id = 'nxToday'; today.setAttribute('data-dash-section', 'overview'); var dc = $('dashContent'); dc.insertBefore(today, dc.firstChild);
  lv = document.createElement('div'); lv.id = 'nxLv'; $('tableScroll').before(lv);
  main.after(page);
  H.dataset.nxLv = get('nx_lv') || (innerWidth > 1180 ? 'side' : 'list');
}
document.addEventListener('click', function (e) {
  var t = e.target.closest ? e.target : null; if (!t) return; var b;
  if ((b = t.closest('[data-nx-i]'))) { var a = b.dataset.nxI.split('.'), m = MENU[+a[0]]; openM = ''; go(items(m)[+a[1]], m.n); }
  else if ((b = t.closest('[data-nx-m]'))) { var m2 = MENU[+b.dataset.nxM]; if (innerWidth <= 900) { openM = openM === m2.n ? '-' : m2.n; drawSide(where()); } else { openM = ''; go(items(m2)[0], m2.n); } }
  else if ((b = t.closest('[data-nx-tab]'))) { var d = openDesk(); $(d).querySelectorAll('.sx-tab,.at-tab')[+b.dataset.nxTab].click(); closeSheet(); setTimeout(paint, 60); }
  else if (t.closest('[data-nx-search]')) openCmdk();
  else if (t.closest('[data-nx-more]')) H.classList.toggle('nx-open');
  else if (t.closest('[data-nx-close]')) closeSheet();
  else if ((b = t.closest('[data-nx-b]'))) { var n = b.dataset.nxB; if (n === 'Search') openCmdk(); else if (n === 'More') H.classList.toggle('nx-open'); else { var m3 = MENU.filter(function (x) { return x.n === n; })[0], l = items(m3); if (l[0]) go(l[0], n); } }
  else if ((b = t.closest('[data-nx-go]'))) { var g = b.dataset.nxGo.split('|'); jump(g[0], g[1]); }
  else if ((b = t.closest('[data-nx-lv]')) && b.tagName === 'BUTTON') { H.dataset.nxLv = b.dataset.nxLv; put('nx_lv', b.dataset.nxLv); if (b.dataset.nxLv !== 'side' && expandedLeadIds.size) closeLeadPop(); drawLeads(); paint(); }
  else if ((b = t.closest('[data-nx-lead]'))) openLead(b.dataset.nxLead);
  else if ((b = t.closest('[data-nx-chip]'))) { jump('Leads', ''); var c = document.querySelector('#statusFilterBar .sf-btn[onclick*="\'' + b.dataset.nxChip + '\'"]'); if (c) c.click(); }
  soon();
});
function jump(menu, label) { var m = MENU.filter(function (x) { return x.n === menu; })[0]; if (!m) return; var l = items(m), it = label ? l.filter(function (x) { return x.l === label; })[0] : l.filter(function (x) { return x.br === activeBranch; })[0] || l[0]; if (it) go(it, menu); }
function openLead(id) { if (dash() !== 'leads' && window.innerWidth <= 900) window.setDashSection('leads'); var r = findRowByLeadId(id); if (!r) return; if (dash() !== 'leads') { jump('Leads', ''); if (activeStatusFilter) { var c = document.querySelector('#statusFilterBar .sf-btn[onclick*="\'\'"]'); if (c) c.click(); } } expandedLeadIds.clear(); expandedLeadIds.add(id); forceRender(); var e = lv.querySelector('.nx-li.on'); if (e) e.scrollIntoView({ block: 'nearest' }); }

/* ---------- headings ---------- */
var HEAD = { week: 'Last 7 days', team: 'Who is working on what', insights: 'Why leads are lost', timing: 'The best hours to call', markets: 'Where students want to go' };
function waiting() { return scoped().filter(function (r) { return statusPill(r.status).label === 'New' && !leadTries(r); }).sort(function (a, b) { return Date.parse(a.createdAt) - Date.parse(b.createdAt); }); }
function scoped() { return (typeof allRows === 'undefined' ? [] : allRows).filter(function (r) { return activeBranch === 'All' || r.branch === activeBranch; }); }
function paint() {
  if (!H.classList.contains('nx')) return;
  home = !!window._akHomeView; H.classList.toggle('nx-home', home);
  var w = where(), k = H.dataset.nxSec; drawSide(w);
  if (home && !openDesk()) return;
  bar.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.dataset.nxB === w.m); });
  var n = k === 'overview' ? waiting().length : 0, t = k === 'overview' ? (n ? n + (n === 1 ? ' student is' : ' students are') + ' waiting for a first call' : 'Every new student has been called') : k === 'leads' ? (activeStatusFilter === 'FollowUps' ? 'Follow-ups' : ({ bulk: 'Bulk uploads', sulekha: 'Sulekha leads', b2b: 'B2B leads' })[set()] || (activeBranch === 'All' ? viewerBranch ? viewerBranch + ' leads' : 'Leads' : activeBranch + ' leads')) : HEAD[k] || '';
  if (t && head.textContent !== t) head.textContent = t;
  var bs = $('nxBr'), bl = leadItems().filter(function (x) { return x.br; }), bh = bl.map(function (x) { return '<option value="' + esc(x.br) + '"' + (x.br === activeBranch ? ' selected' : '') + '>' + esc(x.br === 'All' ? 'All branches' : x.l) + '</option>'; }).join(''); if (bs.dataset.h !== bh) { bs.dataset.h = bh; bs.innerHTML = bh; } bs.hidden = bl.length < 2;
  titles(w);
  document.title = (H.classList.contains('ak-test') ? 'Test copy, ' : '') + (w.it ? (w.m === w.it.l ? '' : w.it.l + ', ') : '') + (w.m || 'Lead Ops');
  document.querySelectorAll('#nxSeg button').forEach(function (b) { var on = b.dataset.nxLv === H.dataset.nxLv; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  var ad = $('addLeadBtn'); top.querySelector('.nx-add').style.display = !home && ad && ad.style.display !== 'none' ? '' : 'none';
  eye(); if (k === 'overview') drawToday(); if (k === 'leads') drawLeads(); if (k === 'hub') drawHub();
  desks();
}
var tm = 0; function soon() { clearTimeout(tm); tm = setTimeout(paint, 50); }

/* ---------- Today ---------- */
var tile = function (t) { return '<span class="nx-tile">' + String(t).split('').map(function (c) { return '<i>' + c + '</i>'; }).join('') + '</span>'; };
var wait = function (r) { var h = Math.max(0, Math.floor((Date.now() - Date.parse(r.createdAt)) / 36e5)), d = Math.floor(h / 24); return h < 24 ? [('0' + h).slice(-2), h === 1 ? 'hour' : 'hours'] : [d > 99 ? '99' : ('0' + d).slice(-2), d === 1 ? 'day' : 'days']; };
var sig = '';
function drawToday() {
  var R = scoped(), W = waiting(), many = activeBranch === 'All' && !viewerBranch, me = !!viewerCounselor, n = Date.now();
  var fu = R.filter(function (r) { return window.akFuToday && window.akFuToday(r); }).length, un = R.filter(function (r) { return !String(r.counselor || '').trim(); }).length, tried = R.filter(leadIsTried).length, quiet = R.filter(function (r) { return /Hot|Warm/.test(statusPill(r.status).label) && n - leadLastTouch(r).ms > 3 * 864e5; }).length;
  var s2 = [R.length, W.length, fu, un, tried, quiet, activeBranch, R.length && R[0].leadId, Math.floor(n / 36e5)].join(); if (s2 === sig && today.innerHTML) return; sig = s2;
  var row = function (r) { var w = wait(r); return '<div class="nx-dr"><span class="nx-w">' + tile(w[0]) + '<small>' + w[1] + '</small></span><b>' + esc(r.name || 'No name') + '<small class="nx-ph">' + esc((r.country || 'Not decided') + (many ? ', ' + r.branch : '')) + '</small></b><span class="nx-c">' + esc(r.country || 'Not decided') + '</span><span class="nx-c">' + (r.counselor ? esc(r.counselor) : '<em>No counsellor</em>') + '<small>' + esc(r.branch) + '</small></span><button type="button" data-nx-lead="' + esc(r.leadId) + '"' + (r.counselor ? '' : ' class="o"') + '>' + (r.counselor ? 'Open' : 'Assign') + '</button></div>'; };
  var todo = [[fu, 'follow-ups to call today', 'Start', 'Today|Follow-ups'], [un, 'leads with no counsellor', 'Assign', '', 'Unassigned'], [tried, 'called, but no status yet', 'Finish', '', 'Tried'], [quiet, 'hot or warm, quiet for 3 days', 'See', '', 'Inactive7']].filter(function (t) { return !(me && t[4] === 'Unassigned'); });
  var days = [], i; for (i = 6; i >= 0; i--) { var a = new Date(); a.setHours(0, 0, 0, 0); a = a.getTime() - i * 864e5; var l = R.filter(function (r) { var c = Date.parse(r.createdAt); return c >= a && c < a + 864e5; }); days.push([new Date(a).toLocaleDateString('en-IN', { weekday: 'short' }), l.length, l.filter(function (r) { return W.indexOf(r) > -1; }).length]); }
  var tot = days.reduce(function (x, d) { return x + d[1]; }, 0), nc = days.reduce(function (x, d) { return x + d[2]; }, 0), mx = Math.max.apply(0, days.map(function (d) { return d[1]; }).concat(1));
  var keys = many ? BRANCHES.slice() : R.reduce(function (x, r) { var c = String(r.counselor || '').trim(); if (c && x.indexOf(c) < 0) x.push(c); return x; }, []).sort(), tb = keys.map(function (k) { var l = R.filter(function (r) { return many ? r.branch === k : String(r.counselor || '').trim() === k; }); return [k, l.length, l.filter(function (r) { return W.indexOf(r) > -1; }).length, l.filter(function (r) { return !String(r.counselor || '').trim(); }).length, l.length ? Math.round(l.filter(function (r) { return /Hot|Warm/.test(statusPill(r.status).label); }).length / l.length * 100) : 0]; }).filter(function (x) { return x[1]; }).slice(0, 8), worst = Math.max.apply(0, tb.map(function (x) { return x[2]; }).concat(1));
  var h = '<div class="nx-g1"><section class="nx-dep"><header><h2>Waiting for a first call</h2><small>longest first</small>' + (W.length ? '<button type="button" data-nx-chip="New">See all ' + W.length + '</button>' : '') + '</header>' + (W.length ? W.slice(0, 6).map(row).join('') : '<p class="nx-clear">Nobody is waiting. Every new student has had a first call.</p>') + '</section>'
    + '<section class="nx-card nx-also"><h2>Also today</h2>' + todo.map(function (t) { return '<div><b>' + t[0] + '</b><span>' + t[1] + '</span>' + (t[0] ? '<button type="button" class="nx-b sm" ' + (t[3] ? 'data-nx-go="' + t[3] + '"' : 'data-nx-chip="' + t[4] + '"') + '>' + t[2] + '</button>' : '') + '</div>'; }).join('') + '</section></div>'
    + '<div class="nx-g2"><section class="nx-card"><header><h2>' + tot + ' leads this week</h2><small><i class="nx-k"></i>not called ' + nc + '</small></header><div class="nx-bars">' + days.map(function (d) { return '<div><b>' + d[1] + '</b><span style="height:' + (d[1] / mx * 150).toFixed(0) + 'px">' + (d[2] ? '<i style="height:' + (d[2] / d[1] * 100).toFixed(0) + '%"></i>' : '') + '</span><small>' + d[0] + '</small></div>'; }).join('') + '</div></section>'
    + (tb.length ? '<section class="nx-card np"><header><h2>' + (many ? 'Branches' : 'Counsellors') + '</h2></header><div class="nx-scr"><table class="nx-t"><thead><tr><th>' + (many ? 'Branch' : 'Name') + '</th><th class="r">Leads</th><th class="r">Not called</th>' + (many ? '<th class="r">No counsellor</th>' : '') + '<th class="nx-hw">Hot or warm</th></tr></thead><tbody>' + tb.map(function (x) { return '<tr' + (many ? ' data-nx-go="Leads|' + esc(x[0]) + '"' : '') + '><td><b>' + esc(x[0]) + '</b></td><td class="r">' + x[1] + '</td><td class="r' + (x[2] === worst ? ' now' : '') + '">' + x[2] + '</td>' + (many ? '<td class="r">' + x[3] + '</td>' : '') + '<td class="nx-hw"><div><span class="nx-br"><i style="width:' + x[4] + '%"></i></span>' + x[4] + '%</div></td></tr>'; }).join('') + '</tbody></table></div></section>' : '') + '</div>';
  today.innerHTML = h;
}

/* ---------- Leads: list, side by side, board ---------- */
var LAB = { hot: 'hot', warm: 'warm', cold: 'cold', junk: 'junk', created: 'new', tried: 'warm' };
var pill = function (r) { var p = leadPill(r); return '<span class="nx-st ' + (LAB[p.cls] || 'new') + '"' + (p.title ? ' title="' + esc(p.title) + '"' : '') + '>' + esc(p.label) + '</span>'; };
function lastCall(r) { var t = String(r.remark || ''), m = /\[(\d{1,2} \w{3})\w* \d{4},? (\d{1,2}:\d{2}) ?([AP]M)?[^\]]*\]\s*([^\n\[]*)/i.exec(t); if (!m) { if (t.trim()) return [t.trim().slice(0, 42), '']; return ['Not called yet', 'Came in ' + timeAgo(r.createdAt)]; } var x = m[4].replace(/^📞\s*/, '').trim() || 'Remark added'; return [x.length > 40 ? x.slice(0, 40) + '…' : x, m[1] + ', ' + m[2] + ' ' + (m[3] || '').toLowerCase()]; }
function next(r) { var l = leadPill(r); if (window.akFuToday && window.akFuToday(r)) return ['Follow-up', 'Due now', 1]; if (window.akFuHas && window.akFuHas(r)) return ['Follow-up', 'Planned']; if (l.cls === 'created') return ['First call', 'Now', 1]; if (l.cls === 'tried') return ['Call again', 'Pick a call result']; if (/hot|warm/.test(l.cls)) return ['No follow-up set', '']; return ['', '']; }
var DEC = 'Not decided';
function drawLeads() {
  if (dash() !== 'leads' || openDesk()) return;
  var L = typeof lastFiltered === 'undefined' ? [] : lastFiltered, v = innerWidth <= 900 && H.dataset.nxLv === 'side' ? 'list' : H.dataset.nxLv; H.dataset.nxShow = v;
  document.querySelectorAll('#tableBody tr.lead-row:not([data-nx])').forEach(function (tr) {
    var r = findRowByLeadId(tr.dataset.leadId); if (!r) return; tr.dataset.nx = 1; var c = tr.children, a = lastCall(r), n = next(r);
    c[3].innerHTML = '<span' + (r.country ? '' : ' class="mu"') + '>' + esc(r.country || DEC) + '</span>'; c[4].removeAttribute('style'); c[4].className = ''; c[4].title = r.source || '';
    var tc = c[4].querySelector('.tc-badge'); c[4].innerHTML = esc(a[0]) + '<small>' + esc(a[1]) + '</small>'; var sla = c[5].textContent.trim();
    c[5].innerHTML = '<span class="' + (n[2] ? 'now' : 'mu') + '">' + esc(n[0]) + (n[1] ? '<small>' + esc(n[1]) + '</small>' : '') + '</span>'; c[5].title = sla;
    c[6].innerHTML = (r.counselor ? esc(r.counselor) : '<span class="mu">No counsellor</span>') + '<small>' + (tc ? 'Telecaller, ' : '') + esc(r.branch) + '</small>'; c[7].innerHTML = pill(r);
    var nm = tr.querySelector('.lead-name'); if (nm) nm.title = r.email || ''; var em = tr.querySelector('.lead-email'); if (em) em.textContent = r.source || '';
  });
  if (v === 'list') { lv.innerHTML = ''; return; }
  if (v === 'side') {
    var shownL = L.slice(0, 120), id = Array.from(expandedLeadIds)[0]; 
    if (!L.length) { lv.innerHTML = ''; return; }
    if (Date.now() < hold && cur && cur.d) return;
    if (!id || !L.some(function (r) { return r.leadId === id; })) { if (!(typeof leadPopBusy === 'function' && leadPopBusy())) { expandedLeadIds.clear(); expandedLeadIds.add(L[0].leadId); forceRender(); return; } }
    var ol = lv.querySelector('.nx-l'), y = ol ? ol.scrollTop : 0;
    lv.innerHTML = '<div class="nx-l">' + shownL.map(function (r) { var n = next(r); return '<button type="button" class="nx-li' + (r.leadId === id ? ' on' : '') + '" data-nx-lead="' + esc(r.leadId) + '"><span><b>' + esc(r.name || 'No name') + '</b><small>' + esc((r.country || DEC) + ', ' + r.branch) + '</small></span><span>' + pill(r) + '<small class="' + (n[2] ? 'now' : '') + '">' + esc(n[2] ? n[0] === 'First call' ? 'Call now' : n[1] : n[0]) + '</small></span></button>'; }).join('') + (L.length > 120 ? '<p>Showing the first 120 of ' + L.length + '. Use the filters or search to find the rest.</p>' : '') + '</div>';
    lv.querySelector('.nx-l').scrollTop = y; place();
  } else {
    var C = [['First call', 'created'], ['Call again', 'tried'], ['Warm', 'warm'], ['Hot', 'hot'], ['Cold', 'cold']];
    lv.innerHTML = '<div class="nx-bd">' + C.map(function (c) { var l = L.filter(function (r) { return leadPill(r).cls === c[1]; }); return '<section class="' + c[1] + '"><header><h2>' + c[0] + '</h2><span>' + l.length + '</span></header>' + l.slice(0, 12).map(function (r) { var w = wait(r), n = next(r), tel = String(r.phone || '').replace(/^p:/i, '').replace(/[^\d+]/g, ''); return '<article data-nx-lead="' + esc(r.leadId) + '" tabindex="0"><div><b>' + esc(r.name || 'No name') + '</b><small>' + (+w[0]) + ' ' + w[1].charAt(0) + '</small></div><small>' + esc(r.country || DEC) + '</small><div><span><em class="' + (n[2] ? 'now' : '') + '">' + esc(n[2] && n[0] === 'First call' ? 'Call now' : n[0] || 'Nothing planned') + '</em><small>' + esc(r.counselor || 'No counsellor') + '</small></span>' + (tel ? '<a href="tel:' + tel + '" aria-label="Call">' + ic('phone', 15) + '</a>' : '') + '</div></article>'; }).join('') + (l.length > 12 ? '<p>and ' + (l.length - 12) + ' more</p>' : '') + (l.length ? '' : '<p>None</p>') + '</section>'; }).join('') + '</div>';
  }
}
function place() { var b = lv.getBoundingClientRect(); H.style.setProperty('--nx-y', Math.round(b.top + scrollY) + 'px'); }
addEventListener('resize', function () { if (H.dataset.nxShow === 'side') { place(); } soon(); });

/* ---------- Reports and Settings front pages ---------- */
function firstCallMins(r) { var re = /\[(\d{1,2}) (\w{3})\w* (\d{4}),? (\d{1,2}):(\d{2}) ?([AP]M)?/gi, m, best = 0, t = String(r.remark || ''); while ((m = re.exec(t))) { var h = +m[4]; if (m[6]) h = h % 12 + (/p/i.test(m[6]) ? 12 : 0); var x = new Date(m[1] + ' ' + m[2] + ' ' + m[3]).setHours(h, +m[5]); if (!best || x < best) best = x; } return best ? (best - Date.parse(r.createdAt)) / 6e4 : null; }
var hubSig = '';
function drawHub() {
  if (!hub) return; if (window.nxHubs && window.nxHubs[hub]) { hubSig = ''; return window.nxHubs[hub](page); } var m = MENU.filter(function (x) { return x.n === (hub === 'reports' ? 'Reports' : 'Settings'); })[0], l = items(m).filter(function (i) { return !i.hub; }), s = hub + l.length + scoped().length + activeBranch; if (s === hubSig && page.innerHTML) return; hubSig = s;
  var row = function (i, d) { return '<button type="button" data-nx-go="' + (i.m0 || m.n) + '|' + esc(i.l) + '"><span><b>' + esc(i.l) + '</b>' + (d ? '<small>' + d + '</small>' : '') + '</span>' + ic('arrow', 17) + '</button>'; };
  if (hub === 'reports') {
    var W = [], i; for (i = 7; i >= 0; i--) { var a = Date.now() - (i + 1) * 6048e5, x = scoped().filter(function (r) { var c = Date.parse(r.createdAt); return c >= a && c < a + 6048e5; }); W.push(x.length ? Math.round(x.filter(function (r) { var f = firstCallMins(r); return f !== null && f <= 60; }).length / x.length * 100) : null); }
    var now = W[7], old = W.filter(function (v) { return v !== null; })[0], mx = Math.max.apply(0, W.concat(10)), pts = W.map(function (v, k) { return [k * 100, v === null ? null : 110 - v / mx * 84]; }).filter(function (p) { return p[1] !== null; }), D = 'M' + pts.map(function (p) { return p[0] + ' ' + p[1].toFixed(1); }).join('L');
    var G = [['How are leads doing?', 'leads'], ['How is the team doing?', 'team'], ['Are students moving?', 'students'], ['How is the business?', 'biz']], mon = MENU.filter(function (z) { return z.n === 'Money'; })[0].it.filter(function (z) { return /^(Cost per student|Profit and loss|Branch profit|Pipeline)$/.test(z.l) && can(z); }).map(function (z) { return Object.assign({ m0: 'Money' }, z); });
    page.innerHTML = '<h1 class="nx-h">What do you want to know?</h1>' + (now === null || now === undefined ? '' : '<section class="nx-dep nx-hero"><div><small>This week</small><h2>' + now + '% of new leads were called within one hour</h2>' + (l.some(function (z) { return z.l === 'Daily report'; }) ? '<button type="button" data-nx-go="Reports|Daily report">Open the daily report</button>' : '') + '</div><div><svg viewBox="0 0 700 118" preserveAspectRatio="none" aria-hidden="true"><path d="' + D + 'L' + pts[pts.length - 1][0] + ' 118L' + pts[0][0] + ' 118Z" fill="rgba(255,196,92,.12)"/><path d="' + D + '" fill="none" stroke="#FFC45C" stroke-width="2.500" vector-effect="non-scaling-stroke"/></svg><p><span>8 weeks ago, ' + old + '%</span><span>This week, ' + now + '%</span></p></div></section>')
      + '<div class="nx-hubg">' + G.map(function (g) { var r = l.filter(function (z) { return z.g === g[1]; }); if (g[1] === 'biz') r = r.concat(mon); return r.length ? '<section class="nx-card np"><header><h2>' + g[0] + '</h2></header>' + r.map(function (z) { return row(z); }).join('') + '</section>' : ''; }).join('') + '</div>';
  } else {
    var S = { Users: 'Who can sign in and what they can open', Security: 'Automatic jobs, sign-in and the server key', 'Audit log': 'Who changed what, and when', Backups: 'Daily copies of the lead sheets', 'Phone alerts': 'Which alerts reach a phone', Automation: 'Reminders and messages that run by themselves', 'Meta connection': 'The link to the Meta ad account', 'Student app content': 'What students see in their app' }, th = H.dataset.theme === 'dark' || document.body.dataset.theme === 'dark';
    var gr = [['People and safety', ['Users', 'Security', 'Audit log', 'Backups']], ['Messages and connections', ['Phone alerts', 'Automation', 'Meta connection', 'Student app content']]];
    page.innerHTML = '<h1 class="nx-h">Settings</h1><div class="nx-hubg">' + gr.map(function (g) { var r = l.filter(function (z) { return g[1].indexOf(z.l) > -1; }); return r.length ? '<section class="nx-card np"><header><h2>' + g[0] + '</h2></header>' + r.map(function (z) { return row(z, S[z.l]); }).join('') + '</section>' : ''; }).join('') + '<section class="nx-card np"><header><h2>This screen</h2></header><button type="button" data-nx-theme><span><b>Dark mode</b><small>Easier on the eyes in the evening</small></span><i class="nx-sw' + (th ? ' on' : '') + '"></i></button></section></div>';
  }
}
document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-nx-theme]')) { toggleTheme(); hubSig = ''; setTimeout(drawHub, 40); } });

/* ---------- Ctrl K also finds pages ---------- */
function pal() {
  var box = $('cmdkResults'), inp = $('cmdkInput'); if (!box || !inp) return; inp.placeholder = 'Search a student, phone or page';
  var t = inp.value.trim().toLowerCase(), old = box.querySelector('.nx-pg'); if (old) old.remove(); if (home) return;
  var l = []; MENU.forEach(function (m) { items(m).forEach(function (i) { var s = (m.n + ' ' + i.l).toLowerCase(); if (!i.dup && (t ? s.indexOf(t) > -1 : /^(Overview|Follow-ups|All leads|Applications|Visa cases|B2B desk|All reports)$/.test(i.l) && !(m.n === 'Money'))) l.push([m, i]); }); });
  if (!l.length) return; var d = document.createElement('div'); d.className = 'nx-pg'; d.innerHTML = '<div class="nx-pl">Pages</div>' + l.slice(0, 7).map(function (x) { return '<button type="button" data-nx-pg="' + x[0].n + '|' + esc(x[1].l) + '">' + ic(x[0].i, 16) + '<span>' + esc(x[1].l) + '</span><small>' + x[0].n + '</small></button>'; }).join('');
  var em = box.querySelector('.cmdk-empty'); if (em) em.remove(); var lead = box.querySelector('[data-action="lead"]'); if (t && lead) { var ls = box.querySelectorAll('[data-action="lead"]'); ls[ls.length - 1].after(d); box.insertBefore(lead, box.firstChild); for (var i = ls.length - 1; i > 0; i--) lead.after(ls[i]); } else box.insertBefore(d, box.firstChild);
}
document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-nx-pg]'); if (!b) return; $('cmdkBackdrop').classList.remove('open'); var g = b.dataset.nxPg.split('|'); jump(g[0], g[1]); });

/* ---------- tidy the desks: no emoji on buttons and headings, no second "Back" button ---------- */
var EMO = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, TID = '.um-btn,.sx-tab,.at-tab,.sx-kpi,.at-kpi,h2,h3,h4,.fin-alert,.vd-grp *,.ak-strip-c,.bulk-btn,.hdr-menu .bell,.sf-btn,.insight-title,.ow-sec,.at-alert,.fin-hub *,.team-hub *,.hub-card *,.at-chip,.sx-chip,.lead-manage button,.dt-tab,.ab-row *,.today-board *,.note-res-row label';
function tidy(root) {
  if (!root || root.nodeType !== 1 || root.closest('#akChat,.em-ed,.em-pics,textarea,.wa-tpl,[contenteditable]')) return;
  var l = root.matches(TID) ? [root] : []; root.querySelectorAll(TID).forEach(function (x) { l.push(x); });
  l.forEach(function (x) {
    for (var i = 0; i < x.childNodes.length; i++) { var n = x.childNodes[i]; if (n.nodeType === 3 && /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/u.test(n.data)) { var t = n.data.replace(EMO, '').replace(/^\s+/, i ? ' ' : ''); if (n.data !== t) n.data = t; if (!t.trim() && x.childNodes.length > 1) continue; if (!t.trim() && !x.children.length && !x.closest('button')) x.classList.add('nx-none'); } }
    if (x.classList.contains('um-btn') && /^\W*Back to dashboard\W*$/i.test(x.textContent)) x.classList.add('nx-none');
  });
}
/* the page heading says the same words as the menu */
function titles(w) { var d = openDesk(); if (!d) return; var e = $(d).querySelector('.sx-top .sx-title,.at-top .at-title'); if (!e) return; if (!e.dataset.nx0 || (e.textContent !== e.dataset.nx1 && e.textContent !== e.dataset.nx0)) e.dataset.nx0 = e.textContent; var it = w.it, t = window.nxTitle && window.nxTitle(d, tabText(d)) || (home || !it ? e.dataset.nx0 : it.l === 'Overview' ? w.m : it.l === 'Today' ? 'Team today' : it.l); e.dataset.nx1 = t; if (e.textContent !== t) e.textContent = t;
  var s = $(d).querySelector('.sx-top .sx-sub'); if (s && s.children.length === 0 && / · build /.test(s.textContent)) s.textContent = s.textContent.replace(/ · build .*$/, ''); }
function desks() { }
window.nxOn = {}; /* page extras (extras.js) hook in here by desk id */
var queue = [], qt = 0;
function flush() { qt = 0; var l = queue; queue = []; l.forEach(function (n) { if (n.isConnected) tidy(n); }); var d = openDesk(); if (d && window.nxOn[d]) try { window.nxOn[d]($(d), tabText(d)); } catch (e) { console.error('new look extra skipped', d, e); } soon(); }
var mo, so, seen = {};
/* some pages are made only when first opened: start watching each one as soon as it exists */
function eye() { if (!mo || !so) return; DESKS.forEach(function (i) { var e = $(i); if (e && !seen[i]) { seen[i] = 1; mo.observe(e, { childList: true, subtree: true }); so.observe(e, { attributes: true, attributeFilter: ['style'] }); tidy(e); } }); }
function watch() {
  mo = new MutationObserver(function (ms) { var any = 0; ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && !(n.className && String(n.className).indexOf('nx') === 0)) { queue.push(n); any = 1; } }); }); if (any && !qt) qt = setTimeout(flush, 16); });
  ['dashContent', 'hdrMenu'].forEach(function (i) { var e = $(i); if (e) { mo.observe(e, { childList: true, subtree: true }); tidy(e); } });
  so = new MutationObserver(soon); eye();
  so.observe(document.querySelector('.app'), { attributes: true, attributeFilter: ['style'] }); so.observe($('dashContent'), { attributes: true, attributeFilter: ['data-dash'] }); so.observe($('navItems'), { childList: true }); so.observe(document.body, { attributes: true, attributeFilter: ['class'] }); so.observe($('addLeadBtn'), { attributes: true, attributeFilter: ['style'] });
  new MutationObserver(function () { drawLeads(); soon(); }).observe($('tableBody'), { childList: true });
  var pb = false; new MutationObserver(function () { if (pb) return; pb = true; try { pal(); } finally { setTimeout(function () { pb = false; }, 0); } }).observe($('cmdkResults'), { childList: true });
}
/* ---------- start once signed in ---------- */
build(); watch();
function ready() { var a = $('mainApp'), l = $('loginScreen'), on = !!openDesk() || (typeof allRows !== 'undefined' && allRows.length > 0) || (a && a.style.display !== 'none' && (!l || l.style.display === 'none')); if (l && l.style.display !== 'none' && l.offsetHeight) on = false; if (on !== H.classList.contains('nx')) { H.classList.toggle('nx', on); paint(); } return on; }
new MutationObserver(ready).observe($('loginScreen') || document.body, { attributes: true, attributeFilter: ['style'] }); new MutationObserver(ready).observe($('mainApp') || document.body, { attributes: true, attributeFilter: ['style'] }); ready();
window.nx = { has: function (m, l) { return !home && MENU.some(function (x) { return x.n === m && items(x).some(function (i) { return i.l === l; }); }); },  menu: function () { return MENU.map(function (m) { return [m.n, items(m).map(function (i) { return i.l; })]; }); }, where: function () { var w = where(); return w.m + '|' + (w.it ? w.it.l : '') + '|' + vis().join('+'); }, tabText: tabText, openDesk: openDesk, ic: ic, esc: esc, jump: jump, tile: tile, paint: paint, P: P };
})();

/* v246 the one special piece on each page. It only reads answers the page already asked for: no extra server calls. */
(function () {
'use strict';
if (!window.nx || window.nxGot) return; var N = window.nx, esc = N.esc, got = window.nxGot = {}, H = document.documentElement;
var WANT = /^(getApplicationDashboard|getFilteredApplications|getB2BDesk|getMetaAdsDashboard|getFinancialSummary|getTeamHub|getAttendance)$/;
function keep(fn, v) { if (!WANT.test(fn) || !v) return; got[fn] = v; setTimeout(function () { draw(); N.paint(); }, 120); }
try {
  var R0 = window.google.script.run, wrap = function (s) { return new Proxy({}, { get: function (_, k) {
    if (k === 'withSuccessHandler') return function (h) { return wrap(Object.assign({}, s, { s: h })); };
    if (k === 'withFailureHandler') return function (h) { return wrap(Object.assign({}, s, { f: h })); };
    if (k === 'withUserObject') return function (u) { return wrap(Object.assign({}, s, { u: u, hu: 1 })); };
    if (typeof k !== 'string') return undefined;
    return function () { var r = R0; if (s.s || WANT.test(k)) r = r.withSuccessHandler(function (v, u) { try { keep(k, v); if (k === 'runBatch' && Array.isArray(v)) { } } finally { if (s.s) s.s(v, u); } }); if (s.f) r = r.withFailureHandler(s.f); if (s.hu) r = r.withUserObject(s.u); return r[k].apply(r, arguments); };
  } }); };
  window.google.script.run = wrap({});
} catch (e) { console.error('new look: page extras are off', e); }
var inr = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
var X = function (host, key, html, before) { var e = host.querySelector('.nx-x[data-k="' + key + '"]'); if (!html) { if (e) e.remove(); return; } if (!e) { e = document.createElement('div'); e.className = 'nx-x'; e.dataset.k = key; } if (e.nextSibling !== before || e.parentNode !== before.parentNode) before.parentNode.insertBefore(e, before); if (e.dataset.h !== html) { e.dataset.h = html; e.innerHTML = html; } };
/* route line */
var plane = function (x, y, z, bg) { return '<g transform="translate(' + (x - z / 2) + ' ' + (y - z / 2) + ')" color="var(--red)"><rect width="' + z + '" height="' + z + '" fill="' + bg + '"/><svg width="' + z + '" height="' + z + '" viewBox="0 0 24 24">' + N.P.plane + '</svg></g>'; };
function route(at, w, dark) { var n = 6, p = function (i) { return 9 + i * (w - 18) / (n - 1); }, c = dark ? '#fff' : 'var(--ink)', m = dark ? '#56607A' : 'var(--soft)', bg = dark ? '#12172B' : 'var(--card)', s = '<svg class="nx-rt" ' + (dark ? 'viewBox="0 0 ' + w + ' 18"' : 'width="' + w + '"') + ' height="18" aria-hidden="true"><path d="M' + p(0) + ' 9H' + p(n - 1) + '" stroke="' + m + '" stroke-width="1.500" stroke-dasharray="2 4"/><path d="M' + p(0) + ' 9H' + p(at) + '" stroke="' + c + '" stroke-width="2"/>'; for (var i = 0; i < n; i++) if (i !== at) s += '<circle cx="' + p(i) + '" cy="9" r="3.500" fill="' + (i < at ? c : bg) + '" stroke="' + (i < at ? c : m) + '" stroke-width="1.500"/>'; return s + plane(p(at), 9, 18, bg) + '</svg>'; }
var STEP = { New: 0, 'docs pending': 0, 'documents pending': 0, submitted: 0, applied: 0, offer: 1, 'offer received': 1, deposit: 2, 'deposit paid': 2, cas: 3, 'cas received': 3, 'visa applied': 4, 'visa approved': 5, enrolled: 5, enrolled2: 5 };
var stepOf = function (t) { t = String(t || '').trim().toLowerCase(); return t === 'new' ? 0 : STEP[t]; };

window.nxOn.appTeamView = function (el, tab) {
  var d = got.getApplicationDashboard, f = el.querySelector('.at-filters'), show = /^(dashboard|applications)$/.test(tab);
  if (f && d && d.pipeline) {
    var l = d.pipeline.filter(function (p) { return !/clos|reject|refus|withdraw/i.test(p.stage || p.key); }), W = 1100, n = l.length, x = function (i) { return 60 + i * (W - 120) / (n - 1); }, far = 0; l.forEach(function (p, i) { if (p.count) far = i; });
    X(el, 'jr', show && n > 2 ? '<div class="nx-card nx-jr"><svg viewBox="0 0 ' + W + ' 96" role="img" aria-label="Students at each step"><path d="M' + x(0) + ' 50H' + x(n - 1) + '" stroke="var(--soft)" stroke-width="1.500" stroke-dasharray="2 5"/><path d="M' + x(0) + ' 50H' + x(far) + '" stroke="var(--ink)" stroke-width="2"/>' + l.map(function (p, i) { return (i === far ? plane(x(i), 50, 24, 'var(--card)') : '<circle cx="' + x(i) + '" cy="50" r="5" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>') + '<text x="' + x(i) + '" y="28" text-anchor="middle" font-size="22" font-weight="600" fill="var(--ink)">' + p.count + '</text><text x="' + x(i) + '" y="80" text-anchor="middle" font-size="13.500" fill="var(--muted)">' + esc(p.stage) + '</text>'; }).join('') + '</svg></div>' : '', f);
  }
  el.querySelectorAll('.at-table .at-pill:not([data-nx])').forEach(function (p) { p.dataset.nx = 1; var s = stepOf(p.textContent); if (s === undefined || !/pipe-/.test(p.className)) return; p.classList.add('nx-p'); p.insertAdjacentHTML('beforebegin', route(s, 122)); });
  var box = el.querySelector('.at-mbox'), rows = (got.getFilteredApplications || {}).rows || [];
  if (box && !box.querySelector('.nx-pass')) { var t = box.textContent, r = rows.filter(function (a) { return t.indexOf(a.id) > -1; })[0], b = box.querySelector('.at-mbody'); if (r && b && b.querySelector('.at-steps')) { var u = String(r.university || '').replace(/^(The )?University of (the )?|\s*(University|College).*$/gi, '').trim() || r.country; b.insertAdjacentHTML('afterbegin', '<div class="nx-pass"><header><p><b>Boarding pass</b><span>' + esc(r.id) + '</span></p><div><h2>India</h2>' + route(stepOf(r.status) || 0, 220, 1) + '<h2>' + esc(u) + '</h2></div></header><dl>' + [['Student', r.student], ['Intake', r.intake], ['Counsellor', r.counsellor], ['Deposit', r.depositStatus]].map(function (k) { return '<div><dt>' + k[0] + '</dt><dd>' + esc(k[1] || 'Not set') + '</dd></div>'; }).join('') + '</dl></div>'); } }
};
window.nxOn.b2bView = function (el, tab) {
  var d = got.getB2BDesk, b = document.getElementById('b2bBody'); if (!b || !d || !d.agents) return;
  var y = Date.now() - 365 * 864e5, l = d.agents.filter(function (a) { return !a.deleted; }).map(function (a) { return { a: a, s: d.students.filter(function (s) { return s.agentId === a.id && !s.deleted; }).length, v: d.cases.filter(function (c) { return c.agentId === a.id && !c.deleted && /approved/i.test(c.stage) && Date.parse(c.decisionDate || c.stageAt || c.updatedAt) > y; }).length }; }).sort(function (p, q) { return q.v - p.v || q.s - p.s; }).slice(0, 3).filter(function (x) { return x.s; });
  X(el, 'pl', tab === 'performance' && l.length ? '<div class="nx-pls">' + l.map(function (x) { var t = x.v >= 10 ? 'Gold' : x.v >= 4 ? 'Silver' : x.v >= 1 ? 'Bronze' : ''; return '<section class="nx-pl ' + (t ? t.toLowerCase() : 'none') + '"><p><b>' + (t ? t + ' partner' : 'No level yet') + '</b><span>Last 12 months</span></p><h2>' + esc(x.a.company || x.a.name) + '</h2><div>' + esc((x.a.city ? x.a.city + ', ' : '') + x.s + (x.s === 1 ? ' student, ' : ' students, ') + x.v + (x.v === 1 ? ' visa' : ' visas')) + '</div></section>'; }).join('') + '</div>' : '', b);
};
window.nxOn.finView = function (el, tab) {
  var d = got.getFinancialSummary, b = document.getElementById('finBody'); if (!b) return; var p = d && d.payments;
  if (tab !== 'overview' || !p || !(p.due > 0)) return X(el, 'mb', '', b);
  var late = p.overdue || 0, soon = p.dueSoon || 0, rest = Math.max(0, p.due - late - soon), S = [['Due later', rest, 'var(--inkf)'], ['Due in the next 7 days', soon, '#66708C'], ['Late', late, 'var(--red)']];
  X(el, 'mb', '<div class="nx-card nx-mb"><div><div><small>To collect from students</small><div class="nx-fig">' + inr(p.due) + '</div></div>' + (d.pnl && d.pnl.netProfit != null ? '<div style="text-align:right"><small>Profit, ' + esc(d.pnl.month) + '</small><div class="nx-fig">' + inr(d.pnl.netProfit) + '</div></div>' : '') + '</div><div class="nx-bar">' + S.map(function (s) { return s[1] ? '<i style="flex:' + s[1] + ';background:' + s[2] + '"></i>' : ''; }).join('') + '</div><div class="nx-lg">' + S.map(function (s) { return '<div><small><i style="background:' + s[2] + '"></i>' + s[0] + '</small><b>' + inr(s[1]) + '</b></div>'; }).join('') + '</div></div>', b);
};
window.nxOn.hrView = function (el, tab) {
  var b = document.getElementById('hrBody'); if (!b) return; var a = tab === 'attendance' ? (got.getAttendance || {}).todayStatus : tab === 'team' ? ((got.getTeamHub || {}).attendance || {}).today : null;
  if (!a || !a.length) return X(el, 'tl', '', b);
  var ist = function (t) { var x = new Date(Date.parse(t) + 198e5); return x.getUTCHours() + x.getUTCMinutes() / 60; }, pc = function (h) { return Math.max(0, Math.min(100, (h - 9) * 10)); }, now = ist(new Date().toISOString());
  var l = a.slice().sort(function (p, q) { return (q.loginAt ? 1 : 0) - (p.loginAt ? 1 : 0) || String(p.loginAt).localeCompare(String(q.loginAt)); });
  X(el, 'tl', '<div class="nx-card np"><div class="nx-scr"><table class="nx-tl"><thead><tr><th>Who</th><th><div class="nx-ax"><span>9 am</span><span>11 am</span><span>1 pm</span><span>3 pm</span><span>5 pm</span><span>7 pm</span></div></th><th>Hours today</th></tr></thead><tbody>' + l.map(function (p) { var s = p.loginAt ? ist(p.loginAt) : 0, e = s + (p.hoursSoFar || 0); return '<tr><td><b>' + esc(p.name) + '</b><small' + (p.lateBy ? ' class="now"' : '') + '>' + esc(p.branch || p.role || '') + (p.lateBy ? ', ' + p.lateBy + ' min late' : '') + '</small></td><td><div class="nx-tr">' + (p.loginAt ? '<i style="left:' + pc(s) + '%;width:' + Math.max(.8, pc(e) - pc(s)) + '%"></i>' : '<span>' + esc(p.status || 'Not in yet') + '</span>') + (now > 9 && now < 19 ? '<u style="left:' + pc(now) + '%"></u>' : '') + '</div></td><td>' + (p.loginAt ? (p.hoursSoFar || 0).toFixed(1) : '') + '</td></tr>'; }).join('') + '</tbody></table></div></div>', b);
};
var PH = [[/uk|united kingdom|britain|london|england/i, 'uk'], [/ireland|dublin/i, 'ireland'], [/german|berlin/i, 'germany'], [/canad/i, 'canada'], [/australia|sydney/i, 'australia'], [/usa|united states|america/i, 'usa'], [/franc|paris/i, 'france'], [/ital/i, 'italy'], [/new zealand/i, 'newzealand'], [/dubai|uae/i, 'uae']];
window.nxOn.maView = function (el, tab) {
  var d = got.getMetaAdsDashboard, b = document.getElementById('maBody'); if (!b) return;
  el.querySelectorAll('td b:not([data-nx]),td .strong:not([data-nx])').forEach(function (e) { e.dataset.nx = 1; if (e.closest('tr').querySelector('td b,td .strong') !== e) return; var h = PH.filter(function (p) { return p[0].test(e.textContent); })[0]; if (h && !e.closest('td').querySelector('img')) e.insertAdjacentHTML('beforebegin', '<span class="nx-cp" style="background-image:url(img/mail/' + h[1] + '.jpg)"></span>'); });
  if (tab !== 'meta ads' || !d || !d.trend || !d.summary || !d.summary.totalLeads) return X(el, 'mk', '', b);
  var T = d.trend, V = T.map(function (_, i) { var a = T.slice(Math.max(0, i - 6), i + 1), s = 0, n = 0; a.forEach(function (x) { s += x.spend; n += x.leads; }); return n ? s / n : null; }).map(function (v, i) { return [i, v]; }).filter(function (v) { return v[1] !== null; }), hi = Math.max.apply(0, V.map(function (v) { return v[1]; })) * 1.12, lo = Math.min.apply(0, V.map(function (v) { return v[1]; })) * .84, x = function (i) { return 8 + i * 700 / Math.max(1, T.length - 1); }, y = function (v) { return 24 + (hi - v) / (hi - lo || 1) * 150; }, D = 'M' + V.map(function (v) { return x(v[0]).toFixed(1) + ' ' + y(v[1]).toFixed(1); }).join('L'), e = V[V.length - 1], q = d.quality || {}, dt = function (s) { return new Date(s + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }); };
  X(el, 'mk', '<div class="nx-mk"><section class="nx-card"><header><h2>Cost for one lead</h2><small>Average of the last 7 days</small></header><svg viewBox="0 0 790 212" role="img" aria-label="Cost for one lead over time">' + [hi * .98, (hi + lo) / 2, lo * 1.04].map(function (v) { return '<path d="M8 ' + y(v).toFixed(1) + 'H708" stroke="var(--ln2)"/><text x="722" y="' + (y(v) + 4).toFixed(1) + '" font-size="13" fill="var(--muted)">' + inr(v) + '</text>'; }).join('') + '<path d="' + D + 'L' + x(e[0]) + ' 178L' + x(V[0][0]) + ' 178Z" fill="var(--redb)"/><path d="' + D + '" fill="none" stroke="var(--red)" stroke-width="2"/><circle cx="' + x(e[0]) + '" cy="' + y(e[1]).toFixed(1) + '" r="4.500" fill="var(--red)" stroke="var(--card)" stroke-width="2"/><text x="8" y="202" font-size="13" fill="var(--muted)">' + dt(T[0].date) + '</text><text x="708" y="202" text-anchor="end" font-size="13" fill="var(--muted)">' + dt(T[T.length - 1].date) + '</text></svg></section><section class="nx-card"><h2>These ' + T.length + ' days</h2>' + [['Spent', inr(d.summary.totalSpend)], ['Leads', d.summary.totalLeads.toLocaleString('en-IN')], ['Cost for one lead', inr(d.summary.avgCPL)], ['Campaigns running', d.summary.activeCampaigns]].map(function (k) { return '<div class="nx-kv"><span>' + k[0] + '</span><b>' + k[1] + '</b></div>'; }).join('') + '</section></div>', b);
};
/* a heading that says the most useful fact, only when the page has the number */
window.nxTitle = function (d, tab) {
  if (d === 'maView' && tab === 'meta ads') { var m = got.getMetaAdsDashboard; return m && m.summary && m.summary.totalLeads ? 'Each lead costs ' + inr(m.summary.avgCPL) : ''; }
  if (d === 'finView' && tab === 'overview') { var f = got.getFinancialSummary; return f && f.payments && f.payments.overdue ? inr(f.payments.overdue) + ' is late and needs a call' : ''; }
  if (d === 'hrView' && tab === 'team') { var h = ((got.getTeamHub || {}).attendance || {}).today; return h && h.length ? h.filter(function (p) { return p.loginAt; }).length + ' of ' + h.length + ' people are working today' : ''; }
  if (d === 'appTeamView' && tab === 'dashboard') { var p = ((got.getApplicationDashboard || {}).pipeline || []).filter(function (x) { return /visa applied/i.test(x.stage); })[0]; return p && p.count ? p.count + (p.count === 1 ? ' student is' : ' students are') + ' waiting for a visa decision' : ''; }
  if (d === 'b2bView' && tab === 'students') { var n = ((got.getB2BDesk || {}).students || []).filter(function (s) { return s.lead && s.lead.work && s.lead.work.stale; }).length; return n ? n + ' agent lead' + (n === 1 ? ' needs' : 's need') + ' a call' : ''; }
  return '';
};
function draw() { var d = N.openDesk(); if (d && window.nxOn[d]) try { window.nxOn[d](document.getElementById(d), N.tabText(d)); } catch (e) { console.error('new look extra skipped', d, e); } }
})();

/* v247 three additions: speak the remark, parent link, Google review request */
(function () {
'use strict';
if (!window.nx || window.nxAdds) return; window.nxAdds = 1;
var N = window.nx, esc = N.esc, $ = function (i) { return document.getElementById(i); }, H = document.documentElement;
N.P.mic = '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>';
N.P.star = '<path d="M12 4l2.500 5.100 5.500.8-4 3.900 1 5.600-5-2.700-5 2.700 1-5.600-4-3.900 5.500-.8z"/>';
N.P.copy = '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>';
function call(fn) { var a = [].slice.call(arguments, 1); return new Promise(function (ok, no) { var r = google.script.run.withSuccessHandler(ok).withFailureHandler(no); r[fn].apply(r, [window._authToken].concat(a)); }); }
function say(t, bad) { if (typeof showToast === 'function') showToast(t, bad ? 'error' : 'success'); }
function msg(e) { return String(e && e.message || e || 'Something went wrong').replace(/^Error:\s*/, ''); }
function when(s) { var t = Date.parse(s); return t ? new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : ''; }
function ago(s) { var d = Math.floor((Date.now() - Date.parse(s)) / 864e5); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; }
function copy(t) { var ok = function () { say('Link copied'); }; if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () { say('Press and hold the link to copy it', 1); }); }
function whatsapp(phone, text) { var u = typeof waLink === 'function' ? waLink(phone) : ''; if (!u) { say('This phone number does not look right', 1); return false; } window.open(u + '?text=' + encodeURIComponent(text), '_blank', 'noopener'); return true; }

/* ---------- window ---------- */
var dlg = document.createElement('dialog'); dlg.id = 'nxDlg'; dlg.setAttribute('aria-labelledby', 'nxDlgT'); document.body.appendChild(dlg);
dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-x]')) dlg.close(); });
/* keys pressed in this window must not reach the shortcuts of the page behind it */
dlg.addEventListener('keydown', function (e) { e.stopPropagation(); });
function open(t, sub, body) { dlg.innerHTML = '<div class="nxd"><header><div><h2 id="nxDlgT">' + esc(t) + '</h2>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div><button type="button" class="nx-b sq" data-x aria-label="Close">' + N.ic('x') + '</button></header><div class="nxd-b">' + body + '</div></div>'; if (!dlg.open) dlg.showModal(); }

/* ================= 1. speak the remark ================= */
var LANG = [['en-IN', 'EN', 'English'], ['hi-IN', 'HI', 'हिन्दी'], ['ml-IN', 'ML', 'മലയാളം']], SR = window.SpeechRecognition || window.webkitSpeechRecognition;
var BOX = '.note-input,[data-co-note],#qrText,#cqNotes,[data-tdb-note]', live = null;
function lang() { var v = ''; try { v = localStorage.getItem('nx_mic') || ''; } catch (e) { } return LANG.some(function (l) { return l[0] === v; }) ? v : 'en-IN'; }
function code() { var v = lang(); return LANG.filter(function (l) { return l[0] === v; })[0][1]; }
function mics() {
  document.querySelectorAll(BOX).forEach(function (b) {
    if (b.dataset.nxm && b.nextElementSibling && b.nextElementSibling.classList.contains('nx-mic')) return; b.dataset.nxm = 1;
    var s = document.createElement('span'); s.className = 'nx-mic';
    s.innerHTML = '<button type="button" class="nx-micb" aria-pressed="false" aria-label="Speak the remark" title="Speak the remark">' + N.ic('mic', 19) + '</button><label title="Language you speak"><span>' + code() + '</span><select aria-label="Language you speak">' + LANG.map(function (l) { return '<option value="' + l[0] + '"' + (l[0] === lang() ? ' selected' : '') + '>' + l[2] + '</option>'; }).join('') + '</select></label>';
    b.after(s);
  });
}
function selOf(b) { var f; if (b.id) return '#' + b.id; if (b.classList.contains('note-input')) return '.note-input[data-lead-id="' + CSS.escape(b.dataset.leadId || '') + '"]'; if ((f = b.closest('[data-co-form]'))) return '[data-co-form="' + CSS.escape(f.dataset.coForm) + '"] [data-co-note]'; f = b.closest('[data-tdb]'); return f ? '[data-tdb="' + CSS.escape(f.dataset.tdb) + '"] [data-tdb-note]' : ''; }
/* the page redraws itself while someone is talking, so the box is looked up again each time */
function box() { if (!live) return null; if (!live.el.isConnected) { var e = live.sel && document.querySelector(live.sel); if (e) live.el = e; } return live.el.isConnected ? live.el : null; }
function note(t, bad) { var b = live && live.el || note.b; if (!b || !b.isConnected) return; mics(); var m = b.nextElementSibling, p = m && m.querySelector('.nx-mics'); if (!m) return; if (!t) { if (p) p.remove(); return; } if (!p) { p = document.createElement('small'); p.className = 'nx-mics'; p.setAttribute('role', 'status'); m.appendChild(p); } p.className = 'nx-mics' + (bad ? ' bad' : ''); p.textContent = t; }
function mark() { document.querySelectorAll('.nx-mic').forEach(function (m) { var on = !!live && m.previousElementSibling === live.el, b = m.querySelector('.nx-micb'); m.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Stop listening' : 'Speak the remark'); }); }
function write(t) {
  var b = box(); if (!b) return stop(); t = t.replace(/\s+/g, ' ').trim(); var a = live.base;
  if (t && !a.trim()) t = t.charAt(0).toUpperCase() + t.slice(1);
  live.mine = true; b.value = a + (a && t && !/\s$/.test(a) ? ' ' : '') + t; b.dispatchEvent(new Event('input', { bubbles: true })); if (live) live.mine = false; b.scrollTop = b.scrollHeight; b.scrollLeft = b.scrollWidth;
}
function stop() { if (!live) return; var l = live; clearTimeout(l.quiet); note.b = l.el; try { l.r.stop(); } catch (e) { } }
function start(b) {
  if (live) { var same = live.el === b; stop(); if (same) return; live.r.onend = null; live = null; mark(); }
  note.b = b; if (!SR) return note('Speaking works in Chrome and Edge. Please open the CRM there.', 1);
  var r = new SR(), L = live = { el: b, sel: selOf(b), base: b.value, r: r, got: '' };
  r.lang = lang(); r.interimResults = true; r.maxAlternatives = 1; r.continuous = !/Android|iPhone|iPad/i.test(navigator.userAgent);
  var quiet = function () { clearTimeout(L.quiet); L.quiet = setTimeout(function () { if (live === L) stop(); }, 12000); };
  r.onstart = function () { if (live !== L) return; mark(); note('Listening. Tap the mic to stop. Google turns your voice into text, and the CRM keeps only the text.'); quiet(); };
  r.onresult = function (e) { if (live !== L) return; var t = ''; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + ' '; L.got = t; write(t); mark(); quiet(); };
  r.onerror = function (e) { L.err = { 'not-allowed': 'The microphone is blocked. Click the icon beside the web address and allow the microphone.', 'service-not-allowed': 'Speaking is switched off in this browser. Please use Chrome or Edge.', 'audio-capture': 'No microphone was found on this device.', network: 'The voice service could not be reached. Check the internet and try again.', 'language-not-supported': 'This language is not available in this browser. Please use Chrome.', 'no-speech': 'Nothing was heard. Tap the mic and try again.' }[e.error] || (e.error === 'aborted' ? '' : 'The mic stopped. Please try again.'); };
  r.onend = function () { if (live !== L) return; clearTimeout(L.quiet); var el = box() || L.el; live = null; note.b = el; mark(); if (L.err && !L.got) note(L.err, 1); else if (L.got) { note('Read it once, then save.'); if (el.isConnected) el.focus(); } else note(''); };
  try { r.start(); mark(); note('Starting the mic…'); } catch (e) { live = null; mark(); note('The mic did not start. Please try again.', 1); }
}
/* a tap must not reach the page behind: it would fold the lead or close the form */
document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.nx-mic'); if (!b) return; e.stopPropagation(); if (e.target.closest('.nx-micb')) { e.preventDefault(); start(b.previousElementSibling); } }, true);
document.addEventListener('change', function (e) { var s = e.target.closest && e.target.closest('.nx-mic select'); if (!s) return; e.stopPropagation(); try { localStorage.setItem('nx_mic', s.value); } catch (x) { } document.querySelectorAll('.nx-mic').forEach(function (m) { m.querySelector('label span').textContent = code(); m.querySelector('select').value = lang(); }); if (live) stop(); }, true);
/* typing or saving ends the listening, so nothing is added behind the person's back */
document.addEventListener('input', function (e) { if (live && !live.mine && e.target === live.el) stop(); }, true);
document.addEventListener('click', function (e) { if (live && e.target.closest && e.target.closest('.note-save-btn,[data-co-save],[data-tdb-save],#cqSave,[data-co-cancel],[data-co]')) { live.r.onresult = null; stop(); } }, true);

/* ================= 2. parent link ================= */
function parentBtn() {
  document.querySelectorAll('.lead-manage [data-sx-portal-lead]:not([data-nxp])').forEach(function (b) { b.dataset.nxp = 1; var p = document.createElement('button'); p.type = 'button'; p.className = 'um-btn nx-par'; p.dataset.nxPar = b.dataset.sxPortalLead; p.textContent = 'Parent link'; b.after(p); });
  var ap = document.querySelector('#appTeamView .at-mbox .nx-pass:not([data-nxp])') || document.querySelector('.at-mbox .nx-pass:not([data-nxp])');
  if (ap) { ap.dataset.nxp = 1; var box0 = ap.closest('.at-mbox'), a = (((window.nxGot || {}).getFilteredApplications || {}).rows || []).filter(function (x) { return box0.textContent.indexOf(x.id) > -1; })[0], f = box0.querySelector('.at-hacts'); if (a && a.studentId && f && !f.querySelector('.nx-par')) { var q = document.createElement('button'); q.type = 'button'; q.className = 'um-btn nx-par'; q.dataset.nxPar = a.studentId; q.dataset.nm = a.student || ''; q.dataset.app = a.id; q.textContent = 'Parent link'; f.appendChild(q); } }
}
var PL = null;
function parentOpen(id, nm, app) {
  var r = !app && typeof findRowByLeadId === 'function' ? findRowByLeadId(id) : null; nm = nm || (r && r.name) || 'this student'; PL = { id: id, nm: nm, first: nm.split(' ')[0], by: r && r.counselor || '', ref: app ? { appId: app, leadId: id } : { leadId: id, branch: r && r.branch || '' } };
  open('Parent link for ' + nm, 'One private page where the parents can see how things are going. No password.', '<div class="skeleton" style="height:180px"></div>');
  call('getParentLink', PL.ref).then(function (d) { if (!PL || PL.id !== id) return; PL.d = d; if (d.url && !d.stopped) parentReady(); else parentForm(); }).catch(function (e) { open('Parent link', '', '<p class="nxd-e">' + esc(msg(e)) + '</p>'); });
}
function fld(l, h) { return '<label class="nxd-f"><span>' + l + '</span>' + h + '</label>'; }
function tick(n, l, s, on, lock) { return '<label class="nxd-t"><input type="checkbox" name="' + n + '"' + (on ? ' checked' : '') + (lock ? ' disabled' : '') + '><span><b>' + l + '</b>' + (s ? '<small>' + s + '</small>' : '') + '</span></label>'; }
function parentForm() {
  var d = PL.d, s = d.shows || { docs: true, fees: true };
  open('Parent link for ' + PL.nm, 'One private page where the parents can see how things are going. No password.', '<form id="nxPf"><div class="nxd-g">' + fld('Parent’s name', '<input name="name" autofocus required maxlength="60" autocomplete="off" value="' + esc(d.name || '') + '">') + fld('Relation', '<select name="rel">' + ['Father', 'Mother', 'Guardian'].map(function (x) { return '<option' + (x === d.rel ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select>') + fld('Parent’s WhatsApp number', '<input name="phone" type="tel" required inputmode="tel" autocomplete="off" value="' + esc(d.phone || '') + '">') + '</div>'
    + '<fieldset><legend>What the parents will see</legend>' + tick('steps', 'Application and visa steps', '', true, true) + tick('docs', 'Documents still needed', '', s.docs) + tick('fees', 'Fees to pay and fees paid', '', s.fees) + '</fieldset>'
    + '<div class="nxd-ok">' + tick('ok', esc(PL.first) + ' has agreed to share this with the parents', 'Ask the student first. The page never shows phone numbers, passport details, remarks or files.', d.url && !d.stopped) + '</div><p class="nxd-e" hidden></p><footer><button type="button" class="nx-b" data-x>Cancel</button><button class="nx-b red">' + (d.url && !d.stopped ? 'Save' : 'Create link') + '</button></footer></form>');
  $('nxPf').onsubmit = function (e) {
    e.preventDefault(); var f = e.target, er = f.querySelector('.nxd-e'), no = function (t) { er.textContent = t; er.hidden = false; }, id = PL.id;
    if (f.phone.value.replace(/\D/g, '').length < 10) return no('Please enter the full WhatsApp number.');
    if (!f.ok.checked) return no('Please ask ' + PL.first + ' first, then tick the box.');
    var b = f.querySelector('.red'); b.disabled = true; er.hidden = true;
    call('saveParentLink', PL.ref, { name: f.name.value.trim(), rel: f.rel.value, phone: f.phone.value.trim(), shows: { docs: f.docs.checked, fees: f.fees.checked }, agreed: true }).then(function (d) { if (PL && PL.id === id) { PL.d = d; parentReady(); } }).catch(function (x) { b.disabled = false; no(msg(x)); });
  };
}
function parentReady() {
  var d = PL.d, t = 'Hello ' + d.name + ',\n\nThis is ' + (PL.by ? PL.by + ' from ' : '') + 'Akbar Study Abroad. You can see how ' + PL.first + '’s study abroad plan is going here, at any time:\n' + d.url + '\n\nNo password is needed. Please keep this link within the family.';
  open('Parent link for ' + PL.nm, d.name + ', ' + String(d.rel || '').toLowerCase() + '. Works until ' + when(d.until) + '. ' + (d.opens ? 'Opened ' + d.opens + (d.opens === 1 ? ' time' : ' times') + ', last ' + ago(d.last) + '.' : 'Not opened yet.'),
    '<div class="nxd-l"><input readonly aria-label="Parent link" value="' + esc(d.url) + '"><button type="button" class="nx-b" data-c>' + N.ic('copy', 16) + 'Copy</button><button type="button" class="nx-b" data-v>See the page</button></div>' + (d.about ? '<p class="nx-rn">' + esc(d.about) + '</p>' : '') + fld('WhatsApp message, you can change it', '<textarea rows="8">' + esc(t) + '</textarea>')
    + '<footer><button type="button" class="nx-b nxd-stop" data-s>Stop this link</button><button type="button" class="nx-b" data-ed>Change</button><button type="button" class="nx-b red" data-w autofocus>Open WhatsApp</button></footer>');
  var q = function (s) { return dlg.querySelector(s); };
  q('[data-c]').onclick = function () { copy(d.url); this.lastChild.textContent = 'Copied'; }; q('[data-v]').onclick = function () { window.open(d.url.replace('#', '?staff=1#'), '_blank', 'noopener'); }; q('[data-ed]').onclick = parentForm;
  q('[data-w]').onclick = function () { if (whatsapp(d.phone, q('textarea').value)) dlg.close(); };
  q('[data-s]').onclick = function () { var b = this; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Yes, stop it'; return; } b.disabled = true; call('stopParentLink', PL.ref).then(function () { dlg.close(); say('The parent link is off'); }).catch(function (e) { b.disabled = false; say(msg(e), 1); }); };
}
document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-nx-par]'); if (!b) return; e.preventDefault(); e.stopPropagation(); parentOpen(b.dataset.nxPar, b.dataset.nm, b.dataset.app); }, true);

/* ================= 3. Google review request ================= */
var RV = null, RVat = 0, RVe = '', asked0 = {}, hostR = null;
function reviews(force) { if (!force && RV && Date.now() - RVat < 6e4) return Promise.resolve(RV); return call('getReviewList').then(function (d) { RV = d; RVat = Date.now(); RVe = ''; return d; }); }
function due() { return RV.rows.filter(function (r) { return !r.askedAt; }).sort(function (a, b) { return a.approvedOn < b.approvedOn ? 1 : -1; }); }
function rvHtml() {
  var d = due(), a = RV.rows.filter(function (r) { return r.askedAt; }).sort(function (x, y) { return x.askedAt < y.askedAt ? 1 : -1; }), got = a.filter(function (r) { return r.done; }).length;
  var br = RV.rows.concat(RV.links.map(function (l) { return { branch: l.branch }; })).reduce(function (s, r) { if (s.indexOf(r.branch) < 0) s.push(r.branch); return s; }, []).length > 1;
  return '<div class="nx-rv"><section class="nx-card np"><header><h2>Got the visa, not asked yet</h2><small>newest first</small></header>' + (d.length ? d.map(function (r) { return '<div class="nx-rr"><span class="nx-rs">' + N.ic('star', 18) + '</span><b>' + esc(r.name) + '<small>' + esc([r.country, r.university].filter(Boolean).join(', ')) + '</small></b><span>Visa approved ' + ago(r.approvedOn) + '<small>' + esc([r.counsellor, br ? r.branch : ''].filter(Boolean).join(', ')) + '</small></span><button type="button" class="nx-b red" data-rv-ask="' + esc(r.id) + '">Ask</button></div>'; }).join('') : '<p class="nx-rn">Everyone with a visa has been asked.</p>') + '</section>'
    + '<div><section class="nx-card np"><header><h2>Already asked</h2><small>' + got + ' of ' + a.length + ' left a review</small></header>' + (a.length ? a.map(function (r) { return '<label class="nx-rd"><input type="checkbox" data-rv-done="' + esc(r.id) + '"' + (r.done ? ' checked' : '') + '><b>' + esc(r.name) + '<small>Asked ' + ago(r.askedAt) + (r.askedBy ? ' by ' + esc(r.askedBy) : '') + '</small></b><span>' + (r.done ? 'Reviewed' : 'Waiting') + '</span></label>'; }).join('') + '<p class="nx-rn">Google does not tell us who wrote a review. Tick the name when you see it.</p>' : '<p class="nx-rn">Nobody yet.</p>') + '</section>'
    + (RV.canEdit ? '<section class="nx-card np"><header><h2>Google review link</h2><small>one for each branch</small></header><form id="nxRl">' + RV.links.map(function (l, i) { return '<label class="nxd-f"><span>' + esc(l.branch) + '</span><input name="l' + i + '" type="url" placeholder="https://g.page/r/…/review" value="' + esc(l.url) + '"></label>'; }).join('') + '<button class="nx-b">Save links</button></form></section>' : '') + '<p class="nx-rn">Ask every student in the same way, and never offer a gift for a review. Google can remove reviews for that.</p></div></div>';
}
function rvDraw() {
  if (!hostR || !hostR.isConnected) return; var ti = hostR.closest('#nxHub') ? '<h1 class="nx-h">' + (RV ? (due().length ? due().length + (due().length === 1 ? ' student' : ' students') + ' can be asked for a review' : 'Google reviews') : 'Google reviews') + '</h1>' : '';
  hostR.innerHTML = ti + (RVe ? '<p class="nx-rn">' + esc(RVe) + '</p>' : RV ? rvHtml() : '<div class="skeleton" style="height:260px"></div>');
  var f = hostR.querySelector('#nxRl'); if (f) f.onsubmit = function (e) { e.preventDefault(); var b = f.querySelector('button'); b.disabled = true; call('saveReviewLinks', RV.links.map(function (l, i) { return { branch: l.branch, url: f['l' + i].value.trim() }; })).then(function (l) { RV.links = l; b.disabled = false; say('Review links saved'); }).catch(function (x) { b.disabled = false; say(msg(x), 1); }); };
}
function rvLoad() { return reviews().then(rvDraw).catch(function (e) { RVe = msg(e); rvDraw(); }); }
window.nxHubs = window.nxHubs || {}; window.nxHubs.reviews = function (page) { var h = page.querySelector('.nx-rvh'); if (h) return; page.innerHTML = '<div class="nx-rvh"></div>'; hostR = page.firstChild; rvDraw(); rvLoad(); };
function ask(id) {
  var go = function () {
    var r = RV.rows.filter(function (x) { return x.id === id; })[0]; if (!r) return; var l = (RV.links.filter(function (x) { return x.branch === r.branch; })[0] || {}).url || '', first = r.name.split(' ')[0];
    var c = { 'United Kingdom': 'the UK', 'United States': 'the US' }[r.country] || r.country, t = 'Hi ' + first + ',\n\nCongratulations on your visa' + (c ? ' for ' + c : '') + '. We are glad we could be part of it.\n\nIf you have a minute, please tell other students how it went with us on Google:\n' + l + '\n\nThank you,\nAkbar Study Abroad' + (r.branch ? ', ' + r.branch : '');
    open('Ask ' + r.name + ' for a Google review', 'Visa approved ' + ago(r.approvedOn) + '. ' + r.phone, (l ? fld('WhatsApp message, you can change it', '<textarea rows="11">' + esc(t) + '</textarea>') : '<p class="nxd-e">The Google review link for ' + esc(r.branch) + ' is not added yet. ' + (RV.canEdit ? 'Add it on the Google reviews page.' : 'Please ask your manager to add it.') + '</p>') + '<footer><button type="button" class="nx-b" data-x>Later</button>' + (l ? '<button type="button" class="nx-b red" data-w autofocus>Open WhatsApp</button>' : '') + '</footer>');
    var w = dlg.querySelector('[data-w]'); if (w) w.onclick = function () { if (!whatsapp(r.phone, dlg.querySelector('textarea').value)) return; dlg.close(); mark1(r, true); };
  };
  if (RV) go(); else reviews().then(go).catch(function (e) { say(msg(e), 1); });
}
function mark1(r, on) { var o = [r.askedAt, r.askedBy]; r.askedAt = on ? new Date().toISOString() : ''; r.askedBy = on ? 'you' : ''; rvDraw(); strip(); call('markReviewAsked', r.id, on).catch(function (e) { r.askedAt = o[0]; r.askedBy = o[1]; rvDraw(); say(msg(e), 1); }); if (on) undo(r); }
/* one small card at the bottom: used for "just approved" and for "marked as asked" */
var card = document.createElement('div'); card.id = 'nxCard'; card.setAttribute('role', 'status'); card.hidden = true; document.body.appendChild(card); var ct = 0;
function pop(h, ms) { card.innerHTML = h; card.hidden = false; clearTimeout(ct); if (ms) ct = setTimeout(function () { card.hidden = true; }, ms); }
function undo(r) { pop('<p><b>' + esc(r.name) + ' is marked as asked</b></p><div><button type="button" class="nx-b sm" data-rv-un="' + esc(r.id) + '">I did not send it</button></div>', 9000); }
function approved(id) { if (asked0[id]) return; reviews(true).then(function () { var r = RV.rows.filter(function (x) { return x.id === id && !x.askedAt; })[0]; rvDraw(); strip(); if (!r) return; asked0[id] = 1; pop('<p><b>' + esc(r.name) + ' got the visa</b>Ask for a Google review while the news is fresh?</p><div><button type="button" class="nx-b sm" data-rv-x>Later</button><button type="button" class="nx-b sm red" data-rv-ask="' + esc(id) + '">Ask now</button></div>'); }).catch(function () { }); }
document.addEventListener('click', function (e) {
  var t = e.target, b; if (!t.closest) return;
  if ((b = t.closest('[data-rv-ask]'))) { card.hidden = true; ask(b.dataset.rvAsk); }
  else if (t.closest('[data-rv-x]')) card.hidden = true;
  else if ((b = t.closest('[data-rv-un]'))) { card.hidden = true; var r = RV.rows.filter(function (x) { return x.id === b.dataset.rvUn; })[0]; if (r) mark1(r, false); }
  else if (t.closest('[data-rv-list]')) { if (N.has && N.has('Students', 'Google reviews')) return N.jump('Students', 'Google reviews'); open('Google reviews', 'Students who got their visa', '<div class="nx-rvh"></div>'); hostR = dlg.querySelector('.nx-rvh'); rvDraw(); rvLoad(); }
});
document.addEventListener('change', function (e) { var b = e.target.closest && e.target.closest('[data-rv-done]'); if (!b) return; var r = RV.rows.filter(function (x) { return x.id === b.dataset.rvDone; })[0], on = b.checked; r.done = on; rvDraw(); call('markReviewDone', r.id, on).catch(function (x) { r.done = !on; rvDraw(); say(msg(x), 1); }); });
/* a line on the visa desk, only when somebody is waiting */
function strip() { var v = $('visaView'), f = v && v.querySelector('.sx-tabs,.at-tabs'); if (!v || !v.offsetHeight || !f) return; var o = v.querySelector('.nx-rvs'), n = RV && N.tabText('visaView') === 'cases' ? due().length : 0; if (!n) { if (o) o.remove(); return; } var h = N.ic('star', 18) + '<span><b>' + n + (n === 1 ? ' student' : ' students') + '</b> got the visa and can be asked for a Google review</span><button type="button" class="nx-b sm" data-rv-list>Open the list</button>'; if (!o) { o = document.createElement('div'); o.className = 'nx-rvs'; f.after(o); } if (o.dataset.n !== String(n)) { o.dataset.n = n; o.innerHTML = h; } }
var v0 = window.nxOn.visaView, asking = 0; window.nxOn.visaView = function (el, tab) { if (v0) v0(el, tab); if (RV) strip(); else if (!asking) { asking = 1; reviews().then(strip).catch(function () { }); } };
/* the stage was changed to Approved: only after the server has said yes */
try {
  var R0 = google.script.run, wrap = function (s) { return new Proxy({}, { get: function (_, k) {
    if (typeof k !== 'string') return undefined;
    if (k === 'withSuccessHandler') return function (h) { return wrap(Object.assign({}, s, { s: h })); }; if (k === 'withFailureHandler') return function (h) { return wrap(Object.assign({}, s, { f: h })); }; if (k === 'withUserObject') return function (u) { return wrap(Object.assign({}, s, { u: u, hu: 1 })); };
    return function () { var a = [].slice.call(arguments), r = R0, id = k === 'setVisaStage' && a[2] === 'Approved' ? a[1] : k === 'saveVisaCase' && a[1] && a[1].stage === 'Approved' ? a[1].id : ''; if (id) r = r.withSuccessHandler(function (v, u) { if (s.s) s.s(v, u); setTimeout(function () { approved(id); }, 700); }); else if (s.s) r = r.withSuccessHandler(s.s); if (s.f) r = r.withFailureHandler(s.f); if (s.hu) r = r.withUserObject(s.u); return r[k].apply(r, a); };
  } }); }; google.script.run = wrap({});
} catch (e) { console.error('review question is off', e); }

/* ---------- keep the buttons in place when the page redraws ---------- */
var q = 0; function put() { q = 0; try { mics(); parentBtn(); if (live) { box(); mark(); } } catch (e) { console.error('additions skipped', e); } }
new MutationObserver(function () { if (!q) q = requestAnimationFrame(put); }).observe(document.body, { childList: true, subtree: true }); put();
})();
