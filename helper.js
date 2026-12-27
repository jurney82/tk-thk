/* © 2026 태광베어링 · 검색 도우미: 시리즈·숫자·부품 이름·타사 형번으로 찾기 + 새 버전 알림 */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var nz = function (s) { return String(s || '').toUpperCase().replace(/[\s\-_.·\/]/g, ''); };
  /* 1. 검색 도우미 ---------------------------------------------------- */
  var WORDS = [
    [/^(sup+o?r?t|써포트|서포트)\s*(units?|유니트|유닛)?$/i, '서포트 유니트', ['EK', 'BK', 'FK', 'EF', 'BF', 'FF']],
    [/^(ball\s*screw|볼\s*스크류|볼\s*나사)$/i, '볼나사 시리즈', ['BNK', 'BIF', 'DIK', 'SBN', 'SBK', 'BNFN', 'BLK', 'BTK', 'WGF', 'BNT']],
    [/^(lm\s*guide|lm\s*가이드|엘엠\s*가이드|리니어\s*가이드)$/i, 'LM가이드 시리즈', ['HSR', 'SHS', 'SSR', 'SR', 'SRS', 'RSX', 'SHW', 'HRW', 'SRG']],
    [/^(cam\s*follower|캠\s*팔로워|캠\s*플로워)$/i, '캠팔로워 시리즈', ['CF', 'CFN', 'CFH', 'CFT', 'CFS']],
    [/^(cross\s*roller(\s*ring)?|크로스\s*롤러(링)?)$/i, '크로스롤러링 시리즈', ['RU', 'RB', 'RE', 'RA', 'RAU']]
  ];
  var LMC = /^(HG[HWL]|QH[HW]|EG[HW]|QE[HW]|MG[NW]|WE[HW]|QW[HW]|RG[HWL]|QR[HWL]|MS[ABCDGR]|SM[ER]|SB[IG]|SM[NW]|L[HSWUE]|N[HS]|RA|ARC|HRC|ERC|MR)\d/;
  var BSC = /^(SF|OF|DF)[A-Z]{1,3}(\d|$)/;
  var idx = null;
  function build() {
    if (idx) return idx;
    var S = window.THK_SPECS; if (!S || !S.length) return null;
    var ser = {}, all = {};
    S.forEach(function (r) {
      var b = r.m.split('+')[0].replace(/G[0T2]$/, '').trim(), k = nz(b), p = (/^[A-Z]+/.exec(k) || [''])[0];
      if (!p || all[k]) return; all[k] = 1;
      (ser[p] = ser[p] || []).push(b);
    });
    var list = []; Object.keys(ser).forEach(function (p) { ser[p].forEach(function (b) { list.push([p, b, nz(b).slice(p.length)]); }); });
    return idx = { ser: ser, list: list };
  }
  function chips(a) { return '<div class="chips">' + a.map(function (b) { return '<button type="button" class="chip mono" data-hq="' + esc(b) + '">' + esc(b) + '</button>'; }).join('') + '</div>'; }
  function suggest(q) {
    var I = build(); if (!I) return '';
    q = q.trim(); var k = nz(q), i, h;
    for (i = 0; i < WORDS.length; i++) if (WORDS[i][0].test(q)) {
      var s = WORDS[i][2].filter(function (p) { return I.ser[p]; });
      return '<h2>' + WORDS[i][1] + '</h2>' + chips(s);
    }
    if (/(대체|호환|크로스)/.test(q) || LMC.test(k) || BSC.test(k)) {
      var bs = BSC.test(k), v = q.replace(/(PMI|HIWIN|WON|원에스티|NSK|SBC|IKO|CPC|대체품?|호환품?|크로스|찾기)/gi, '').trim();
      return '<h2>타사 형번은 「호환 찾기」에서 찾습니다</h2><div class="chips"><button type="button" class="chip" data-hx="' + (bs ? 'bs' : 'lm') + '" data-hv="' + esc(v) + '">' + (v ? esc(v) + ' → THK 호환 찾기' : 'LM가이드 호환 찾기') + '</button>' + (v ? '' : '<button type="button" class="chip" data-hx="bs" data-hv="">볼나사 호환 찾기</button>') + '</div>';
    }
    if (/^[A-Z]{2,5}$/.test(k) && I.ser[k]) {
      var a = I.ser[k], g = {}, sz = [];
      a.forEach(function (b) { var m = /^[A-Z]+\s?\d+/.exec(b); if (m && !g[nz(m[0])]) { g[nz(m[0])] = 1; sz.push(m[0].replace(/\s/g, '')); } });
      sz.sort(function (x, y) { return (+/\d+/.exec(x)[0]) - (+/\d+/.exec(y)[0]); });
      return '<h2>' + esc(k) + ' 형번 바로 고르기 <span class="hint" style="font-weight:400">' + a.length + '개 형번</span></h2>' + chips(sz.slice(0, 60));
    }
    if (/^\d{2,5}[A-Z]{0,3}\d*$/.test(k)) {
      h = {}; I.list.forEach(function (r) { if (r[2].indexOf(k) === 0) (h[r[0]] = h[r[0]] || []).push(r[1]); });
      var ks = Object.keys(h); if (!ks.length) return '';
      var pri = ['BNK', 'HSR', 'SHS', 'SSR', 'SR', 'SRS', 'BLK', 'BTK', 'BIF', 'DIK', 'BNT'];
      ks.sort(function (x, y) { return (pri.indexOf(x) + 1 || 99) - (pri.indexOf(y) + 1 || 99); });
      return '<h2>「' + esc(q) + '」로 시작하는 형번</h2>' + ks.slice(0, 12).map(function (p) { return chips(h[p].slice(0, 8)); }).join('<div style="height:6px"></div>');
    }
    return '';
  }
  var BSX = /^(SF|OF|DF|PF|FS|FD|OS|BN|BI|BL|BT|SB[NK]|SD|DI|DK|MDK|MBF|JPF|WTF|CNF|MTF|WGF|WHF|HZ|HD|GR|GG|HG\d{4}|MS[FP])[A-Z]*\d{3,}|^1?R?\d{1,3}-\d{1,2}[A-Z]\d|^(SF|OF|DF)[A-Z]{1,3}$/i;
  window.XHINT = function (q, tab) {
    q = String(q || '').trim(); var k = q.toUpperCase().replace(/\s/g, ''), to = '';
    if (tab === 'lm' && (BSX.test(k) || BSC.test(nz(q)))) to = 'bs';
    if (tab === 'bs' && (LMC.test(nz(q)) || (window.BUSH_HAS && window.BUSH_HAS(q)))) to = 'lm';
    if (!to) return '';
    return '<div class="note info" style="margin-bottom:8px">「' + esc(q) + '」은 <b>' + (to === 'bs' ? '볼나사' : 'LM가이드·볼부쉬') + '</b> 형번으로 보입니다.<div class="chips" style="margin-top:8px"><button type="button" class="chip" data-hx="' + to + '" data-hv="' + esc(q) + '">' + (to === 'bs' ? '볼나사' : 'LM가이드·볼부쉬') + ' 호환 찾기에서 찾기 →</button></div></div>';
  };
  /* BNK 축단 완성품에 맞는 서포트 유니트 (THK 볼나사 A15-120·121, 국산 볼나사 No.219 p.38) */
  var SU = { '0401,0501': ['EK4 FK4', ''], '0601,0608': ['EK5 FK5', ''], '0801,0802,0810': ['EK6 FK6', 'EF6 FF6'], '1002': ['EK8 FK8', 'EF8 FF6'],
    '1004,1010,1202,1205,1208,1210': ['EK10 BK10 FK10', 'EF10 BF10 FF10'], '1402,1404,1408,1510,1520,1530,1616': ['EK12 BK12 FK12', 'EF12 BF12 FF12'],
    '2010,2020,2030,2040': ['EK15 FK15', 'EF15 FF15'], '2520': ['EK20 FK20', 'EF20 FF20'] };
  window.BNK_SU = function (m) {
    var k = /^BNK(\d{4})/.exec(nz(m)), s = null; if (!k) return '';
    Object.keys(SU).forEach(function (x) { if (x.split(',').indexOf(k[1]) >= 0) s = SU[x]; }); if (!s) return '';
    var c = function (t) { return t.split(' ').map(function (u) { return '<button type="button" class="chip mono" data-su="' + u + '">' + u + '</button>'; }).join(' '); };
    return '<div class="su-line" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px"><b style="font-size:13px">맞는 서포트 유닛</b><span class="hint">고정측</span>' + c(s[0]) + '<span class="hint">지지측</span>' + (s[1] ? c(s[1]) : '<span class="hint">없음 (고정-자유)</span>') + '<span class="hint" style="width:100%">축단 완성품 기준입니다. 미가공품·가공품은 축 끝 치수에 맞춰 고르세요.</span></div>';
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-su]'); if (!b) return; e.preventDefault();
    $('#t-search').click(); setVal($('#q'), b.dataset.su); window.scrollTo({ top: 0 });
  });
  function suggest2(q) {
    var h = suggest(q), k = nz(q);
    if (/^(LM[A-Z]*|SC|SL)(\d|$)/.test(k) && k.length > 2 && window.BUSH_HAS && window.BUSH_HAS(q)) h += (h ? '<div style="height:8px"></div>' : '<h2>볼부쉬 대체품</h2>') + '<div class="chips"><button type="button" class="chip" data-hx="lm" data-hv="' + esc(q.trim()) + '">' + esc(q.trim()) + ' → 삼익정공 ↔ THK 비교</button></div>';
    var su = /^BNK\d{4}/.test(k) ? window.BNK_SU(q) : ''; if (su) h = (h || '') + su;
    return h;
  }
  function paint() {
    var R = $('#results'), q = $('#q'); if (!R || !q) return;
    var old = $('#hint-panel'), h = q.value.trim().length > 1 ? suggest2(q.value) : '';
    if (!h) { if (old) old.remove(); return; }
    if (old && old.dataset.q === q.value && R.firstElementChild === old) return;
    if (old) old.remove();
    var d = document.createElement('div'); d.id = 'hint-panel'; d.className = 'panel'; d.dataset.q = q.value; d.innerHTML = h; R.insertBefore(d, R.firstChild);
  }
  function setVal(el, v) { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-hq],[data-hx]'); if (!b) return;
    if (b.dataset.hq !== undefined) { setVal($('#q'), b.dataset.hq); window.scrollTo({ top: 0 }); return; }
    var bs = b.dataset.hx === 'bs', v = b.dataset.hv, n = 0; $('#t-xref').click();
    var t = setInterval(function () {
      if (++n > 60) return clearInterval(t);
      var m = $('[data-bsx-mode="' + (bs ? 'bs' : 'lm') + '"]') || [].filter.call(document.querySelectorAll('#bsx-sw button,.bsx-sw button'), function (x) { return x.textContent.trim() === (bs ? '볼나사' : 'LM가이드'); })[0];
      if (m && !m.dataset.hd) { m.dataset.hd = 1; m.click(); setTimeout(function () { delete m.dataset.hd; }, 1500); return; }
      var i = $(bs ? '#bsx-q' : '#xr-q'); if (!i || i.offsetParent === null) return;
      clearInterval(t); if (v) setVal(i, v); i.focus();
    }, 120);
  });
  function start() {
    var R = $('#results'); if (!R) return;
    var w = 0; new MutationObserver(function () { if (!w) { w = 1; Promise.resolve().then(function () { w = 0; paint(); }); } }).observe(R, { childList: true });
    var n = 0, t = setInterval(function () { if (window.THK_SPECS || ++n > 120) { clearInterval(t); setTimeout(paint, 300); } }, 500);
  }
  /* 2. 새 버전 알림 · 저장 ------------------------------------------- */
  function bar() {
    if ($('#newver')) return;
    var d = document.createElement('div'); d.id = 'newver';
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:90;background:#0b5c8f;color:#fff;border-radius:10px;padding:10px 14px;display:flex;gap:12px;align-items:center;justify-content:space-between;font-size:14px;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:520px;margin:0 auto';
    d.innerHTML = '<span>앱이 새로 바뀌었습니다.</span><button type="button" style="border:0;border-radius:6px;padding:7px 14px;background:#fff;color:#0b5c8f;font-weight:700">새로 열기</button>';
    d.querySelector('button').onclick = function () { fetch(location.pathname, { cache: 'reload' }).catch(function () {}).then(function () { location.reload(); }); };
    document.body.appendChild(d);
  }
  var last = 0;
  function check() {
    if (!window.APP_VER || !/^https?:/.test(location.protocol) || Date.now() - last < 60000) return; last = Date.now();
    fetch('version.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { if (j.v && j.v !== window.APP_VER) bar(); }).catch(function () {});
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(function () {});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  setTimeout(check, 4000);
})();
