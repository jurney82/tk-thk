/* © 2026 태광베어링 · 볼부쉬 호환 찾기 (삼익정공 ↔ THK, 양쪽 이름으로 찾기) · 무단 복제·배포·자동 수집 금지 */
(function () {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var nk = function (s) { return String(s || '').toUpperCase().replace(/[\s\-_.…·\/]/g, '').replace(/^([A-Z]+)0(\d)/, '$1$2'); };
  var GATE = /^(LM[A-Z]*|CLB|SC[A-Z]?|SL|SLB|SBR|TBR|SBS|TBS|SK)(\d|$)/;
  /* THK에만 있는 이름 → 삼익정공 이름 */
  var NAME = { LMIF: 'LMFP', LMIK: 'LMKP', LMIH: 'LMHP', LMCF: 'LMFM', LMCK: 'LMKM', LMCH: 'LMHM', SL: 'SC…WUU' };
  var R = null;
  function rows() {
    if (R) return R; var B = window.THK_BUSH; if (!B) return null;
    R = B.r.map(function (a) { var o = {}; B.f.forEach(function (k, i) { o[k] = a[i]; }); o.k = nk(o.m); o.tk = nk(o.tm); return o; }); return R;
  }
  var v = function (x) { return x == null || x === '' ? '—' : (typeof x === 'number' ? String(+x) : String(x)); };
  var kgf = function (n) { return n ? ' <span class="hint">(' + Math.round(n / 9.80665).toLocaleString() + 'kgf)</span>' : ''; };
  var chips = function (a) { return '<div class="chips">' + a.map(function (m) { return '<button type="button" class="chip mono" data-xq="' + esc(m) + '">' + esc(m) + '</button>'; }).join('') + '</div>'; };
  function card(r, rev) {
    var has = !!r.tm, d = r.diff || [], A = '삼익정공 ' + r.m, T = 'THK ' + (r.tm || '');
    var two = function (a, b) { return rev ? b + a : a + b; };
    var badge = has ? (r.g === 'A' ? '<span class="xg a">장착 치수 동일</span>' : '<span class="xg b">조건부</span>') : '<span class="xg b">THK 대응 없음</span>';
    var h = '<div class="ans" style="margin-bottom:10px"><div class="ans-h"><strong>' + esc(rev ? T : A) + '</strong><span>' + esc(r.ty) + '</span>' + badge + (has ? '<span>→ <b>' + esc(rev ? A : T) + '</b></span>' : '') + '</div><div class="tw"><table class="st xt"><thead><tr><th>항목</th>' + two('<th>' + esc(A) + '</th>', '<th>' + esc(T) + '</th>') + '</tr></thead><tbody>';
    (r.x || []).forEach(function (x) { var c = d.indexOf(x[0]) >= 0 ? ' class="xd"' : ''; h += '<tr><th>' + esc(x[0]) + '</th>' + two('<td' + (rev ? c : '') + '>' + v(x[1]) + '</td>', '<td' + (rev ? '' : c) + '>' + (has ? v(x[2]) : '—') + '</td>') + '</tr>'; });
    if (r.C != null) [['동정격하중 C', r.C, r.tC], ['정정격하중 C0', r.C0, r.tC0]].forEach(function (z) {
      h += '<tr><th>' + z[0] + (r.inch ? '' : ' (N)') + '</th>' + two('<td>' + v(z[1]) + (r.inch ? '' : kgf(z[1])) + '</td>', '<td>' + (z[2] != null ? v(z[2]) + kgf(z[2]) : '—') + '</td>') + '</tr>'; });
    var cat = typeof window.CATGOF === 'function' ? '<button type="button" class="catgo" data-cat-file="삼익정공 리니어부싱 카탈로그.pdf" data-cat-p="' + esc(r.pg) + '">삼익정공 카탈로그 p.' + esc(r.pg) + ' 보기</button>' : '삼익정공 통합카탈로그 p.' + esc(r.pg);
    h += '<tr><th>근거</th>' + two('<td class="tx">' + cat + '</td>', '<td class="tx">' + (has && r.turl ? '<a href="' + esc(r.turl) + '" target="_blank" rel="noopener">THK 카탈로그 ' + esc(r.tpg) + ' 열기</a>' : '—') + '</td>') + '</tr></tbody></table></div></div>';
    return h;
  }
  function notes(r) {
    var n = [], has = !!r.tm, d = r.diff || [];
    if (has && r.g === 'A') n.push('표에 있는 장착 치수가 모두 같아 같은 자리에 들어갑니다.');
    if (has && r.g !== 'A') n.push('다른 치수: ' + d.map(esc).join(', ') + '. 장착부 간섭·볼트 위치를 확인하세요.');
    if (!has) n.push('THK에는 같은 형식·크기가 없습니다. 비슷한 크기의 다른 형식을 「검색」에서 확인하세요.');
    if (/^LMHP\d+UU$/.test(r.m) && has) n.push('LMIH와 LMHP는 둘 다 <b>양쪽을 자른 플랜지</b>입니다. 원형 플랜지인 LMFP는 ' + (r.d <= 13 ? '볼트구멍 간격은 같지만 플랜지가 둥글어 옆 공간이 더 필요합니다.' : '볼트구멍 위치가 달라 그대로 바꿀 수 없습니다.'));
    if (r.inch) n.push('인치 규격 제품입니다. 치수는 inch, 하중은 카탈로그 표기 그대로입니다.');
    if (has && r.tC == null && r.C != null) n.push('THK 쪽 정격하중은 표 자료에 없어 링크한 카탈로그 쪽에서 확인하세요.');
    n.push('동정격하중은 두 회사 모두 50km 정격수명 기준입니다. 씰·리테이너(수지/스틸) 사양은 주문 시 따로 확인하세요.');
    return '<ul class="xnote">' + n.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
  }
  var ga = function (a, b) { return (a.g > b.g) - (a.g < b.g) || (a.diff || []).length - (b.diff || []).length; };
  function find(q) {
    var rs = rows(); if (!rs) return null;
    var k = nk(q).replace(/(\d)A$/, '$1'); if (!GATE.test(k)) return null;
    var p = /^[A-Z]+/.exec(k)[0], only = !!NAME[p];
    if (k === p) {                                            // 계열 이름만 넣었을 때
      var L = rs.filter(function (r) { return only ? r.tk.replace(/\d.*$/, '') === p : r.k.replace(/\d.*$/, '') === p && !/SUS$/.test(r.k); });
      if (!L.length) return null;
      var s = {}, a = []; L.forEach(function (r) { var m = only ? r.tm : r.m; if (!s[m]) { s[m] = 1; a.push(m); } });
      return { t: 'list', p: p, a: a.slice(0, 48) };
    }
    var ks = [k]; if (!/UU|U$/.test(k)) ks.push(/^LM/.test(k) || /^S[CL]/.test(k) ? k.replace(/^([A-Z]+\d+(?:[A-Z]*L|M|ML|SL|S)?)(.*)$/, '$1UU$2') : k);
    var rev = [];
    ks.some(function (z) { rev = rs.filter(function (r) { return r.tk && r.tk === z; }); if (!rev.length) rev = rs.filter(function (r) { return r.tk && z.indexOf(r.tk) === 0; }); return rev.length; });
    if (rev.length) { var mx = Math.max.apply(null, rev.map(function (r) { return r.tk.length; })); rev = rev.filter(function (r) { return r.tk.length === mx; }).sort(ga); }
    if (only) return rev.length ? { t: 'rev', rev: rev } : { t: 'nomap', q: q, p: p };
    var hit = null; rs.forEach(function (r) { if (k.indexOf(r.k) === 0 && (!hit || r.k.length > hit.k.length)) hit = r; });
    if (!hit) { var g = rs.filter(function (r) { return r.k.indexOf(k) === 0; }).slice(0, 24); return g.length ? { t: 'list', p: '', a: g.map(function (r) { return r.m; }) } : null; }
    return { t: 'fwd', hit: hit, rev: rev.filter(function (r) { return r !== hit; }) };
  }
  window.BUSH_HAS = function (q) { return !!find(q); };
  window.BUSH_HTML = function (q) {
    var f = find(q); if (!f) return '';
    if (f.t === 'list') return '<div class="panel"><h2>' + (NAME[f.p] ? 'THK ' + esc(f.p) + ' ↔ 삼익정공 ' + NAME[f.p] : '볼부쉬 형번') + '</h2><p class="hint" style="margin:0 0 8px">크기를 고르면 비교표가 나옵니다.</p>' + chips(f.a) + '</div>';
    if (f.t === 'nomap') return '<div class="note">THK 「' + esc(f.q) + '」과 같은 크기의 삼익정공 제품을 카탈로그에서 찾지 못했습니다. ' + esc(f.p) + '의 다른 크기는 <button type="button" class="chip mono" data-xq="' + esc(f.p) + '">' + esc(f.p) + ' 전체</button>에서 보세요.</div>';
    if (f.t === 'rev') return f.rev.map(function (r) { return card(r, true); }).join('') + notes(f.rev[0]);
    var h = card(f.hit, false) + notes(f.hit);
    if (f.rev.length) h += '<div class="sec-h" style="margin-top:14px"><span>THK ' + esc(f.rev[0].tm) + '을 바꿀 때 함께 볼 삼익정공 형번</span></div>' + f.rev.slice(0, 2).map(function (r) { return card(r, true); }).join('');
    return h;
  };
})();
