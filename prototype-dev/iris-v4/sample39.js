/* v3.9 견본 데이터 생성기(iris-console-ext-v39.js IrisSample) 그대로 옮김 — 고정 시드 · 오늘 2025-05-19. 읽기 전용 원본에서 복사, 이름만 IRIS_S39로 */
(() => {
  if (window.IRIS_S39) return;
  const RNG = (seed) => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const p2 = (n) => String(n).padStart(2, '0');
  const won = (n) => '₩' + Number(n).toLocaleString('ko-KR');
  const SUR = [['김','kim',20],['이','lee',14],['박','park',8],['최','choi',5],['정','jung',5],['강','kang',3],['조','cho',3],['윤','yoon',3],['장','jang',3],['임','lim',2],['한','han',2],['오','oh',2],['서','seo',2],['신','shin',2],['권','kwon',2],['황','hwang',2],['안','ahn',2],['송','song',2],['류','ryu',1],['전','jeon',1],['홍','hong',1],['고','ko',1],['문','moon',1],['양','yang',1],['손','son',1],['배','bae',1],['백','baek',1],['허','heo',1],['유','yoo',1],['남','nam',1],['심','shim',1],['노','noh',1],['하','ha',1],['곽','kwak',1],['성','sung',1],['차','cha',1],['주','joo',1],['우','woo',1],['구','koo',1],['민','min',1],['진','jin',1],['나','na',1],['지','ji',1],['엄','eom',1],['원','won',1],['채','chae',1],['천','cheon',1],['방','bang',1],['공','kong',1],['현','hyun',1]];
  const SW = []; SUR.forEach(x => { for (let i = 0; i < x[2]; i++) SW.push(x); });
  const GIV = '민준 서준 도윤 예준 시우 하준 지호 주원 지후 준우 준서 건우 현우 우진 선우 서진 민재 연우 유준 정우 승우 승현 시윤 준혁 은우 지환 승민 유찬 윤우 민성 준영 시후 진우 지원 수호 재윤 시현 동현 수현 서윤 지유 하윤 서현 민서 하은 하린 수아 지아 지민 윤서 채원 지윤 은서 다은 예은 수빈 소율 예린 지안 서아 시은 유나 가은 예원 채은 민지 예진 혜진 유진 지현 은지 소연 미진 정민 상훈 성민 재현 동욱 영수 성호 경민 태영 재훈 종현 현석 상우 준호 성진 영호 민호 태준 형준 진혁 대현 기현 경호 정훈 용준 재원 승훈 우성 혜원 은영 미경 수정 은정 선영 지혜 현정 보람 다혜 소영 한별 나연 슬기 아름 진영 태현 규리 세영 도연 은비 주희 명수 광호 병철 창민'.split(' ');
  const INI = ['g','k','n','d','t','r','m','b','p','s','s','','j','j','c','k','t','p','h'], VOW = ['a','a','y','y','e','e','y','y','o','w','w','o','y','u','w','w','w','y','e','u','i'];
  const ini = (ch) => { const c = ch.charCodeAt(0) - 0xAC00; if (c < 0 || c > 11171) return 'x'; return INI[Math.floor(c / 588)] || VOW[Math.floor((c % 588) / 28)]; };
  const ORG = [['인사총무본부', 42, ['인사팀', '총무팀', '노무팀']], ['경영지원실', 24, ['재무팀', '회계팀']], ['건축사업본부', 128, ['건축1팀', '건축2팀', '설계팀', '공무팀']], ['토목사업본부', 64, ['토목팀', '공무팀']], ['플랜트본부', 48, ['플랜트공사팀', '설비팀']], ['안전관리실', 12, ['안전팀']]];
  const used = new Set(['박철수', '한서연', '김도현', '이수민', '정재훈', '한지훈', '김하늘', '오세훈', '최민석', '윤지호', '윤가람', '장하윤']);
  const person = (r) => { for (let k = 0; k < 400; k++) { const s = pick(r, SW), g = pick(r, GIV), nm = s[0] + g; if (!used.has(nm)) { used.add(nm); return { nm, mail: s[1] + '.' + ini(g[0]) + ini(g[1]) }; } } return { nm: '김' + Math.floor(r() * 1e4), mail: 'kim.x' }; };
  const phone = (r) => '010-' + (1000 + Math.floor(r() * 9000)) + '-' + (1000 + Math.floor(r() * 9000));
  let EMP = null;
  const B9 = [['박철수','차장','인사총무본부','인사팀','팀원','','park.cs@sunjin.co.kr'],['한서연','팀장','인사총무본부','총무팀','팀장','','han.sy@sunjin.co.kr'],['김도현','과장','인사총무본부','인사팀','팀원','','kim.dh@sunjin.co.kr'],['이수민','대리','경영지원실','재무팀','팀원','','lee.sumin@sunjin.co.kr'],['정재훈','사원','건축사업본부','건축1팀','팀원','','jung.jh@sunjin.co.kr'],['한지훈','과장','건축사업본부','건축2팀','팀원','','han.jh@sunjin.co.kr'],['김하늘','대리','토목사업본부','공무팀','팀원','','kim.hn@sunjin.co.kr'],['오세훈','과장','플랜트본부','플랜트공사팀','현장 책임자','','oh.sh@sunjin.co.kr'],['최민석','부장','안전관리실','안전팀','팀장','','choi.ms@sunjin.co.kr']];
  const emps = (base) => { if (EMP) return EMP; base = B9; const r = RNG(318); const mails = new Set((base || []).map(e => e[6])); const out = [];
    const RK = [['사원', 30], ['대리', 26], ['과장', 20], ['차장', 13], ['부장', 8]]; const YR = { 사원: [2022, 2025], 대리: [2017, 2022], 과장: [2012, 2018], 차장: [2007, 2013], 부장: [1998, 2008] }; const ORD = ['부장', '차장', '과장', '대리', '사원'];
    ORG.forEach(([dept, total, teams]) => { const have = (base || []).filter(e => e[2] === dept); const head = new Set(have.filter(e => e[4] === '팀장').map(e => e[3])); const list = [];
      for (let i = 0; i < total - have.length; i++) { const team = teams[i % teams.length]; let rank = '사원', role = '팀원';
        if (!head.has(team)) { head.add(team); rank = '부장'; role = '팀장'; } else { const x = r() * 97; let acc = 0; for (const k of RK) { acc += k[1]; if (x < acc) { rank = k[0]; break; } } }
        const P = person(r); let mail = P.mail, q = 2; while (mails.has(mail + '@sunjin.co.kr')) mail = P.mail + (q++); mail += '@sunjin.co.kr'; mails.add(mail);
        const yr = YR[rank]; const y = yr[0] + Math.floor(r() * (yr[1] - yr[0] + 1)); const mo = y === 2025 ? 1 + Math.floor(r() * 4) : 1 + Math.floor(r() * 12); const dd = 1 + Math.floor(r() * 28); const ten = 2025 - y;
        list.push([P.nm, rank, dept, team, role, phone(r), mail, y + '.' + p2(mo) + '.' + p2(dd), ten > 0 ? '근속 ' + ten + '년' : '근속 1년 미만']); }
      list.sort((a, b) => teams.indexOf(a[3]) - teams.indexOf(b[3]) || ORD.indexOf(a[1]) - ORD.indexOf(b[1])); out.push(...list); });
    return (EMP = out); };
  // 거래처 36곳 + 발송(화환 42 · 경조금 32)
  const PTN = [['한일산업','협력사'],['삼호철강','협력사'],['우성건재','협력사'],['대림자재','협력사'],['성원기공','협력사'],['동방전기','협력사'],['신화엔지니어링','협력사'],['금강레미콘','협력사'],['청운설비','협력사'],['한라석재','협력사'],['정우토건','협력사'],['보성크레인','협력사'],['대한조경','협력사'],['미래창호','협력사'],['일신도장','협력사'],['태평양배관','협력사'],['세진안전','협력사'],['동진측량','협력사'],['국제전설','협력사'],['아주철물','협력사'],['남양타일','협력사'],['서해골재','협력사'],['영진방수','협력사'],['광명엘리베이터','협력사'],['한성개발','고객사'],['푸른도시개발','고객사'],['새한리츠','고객사'],['코리아에너지','고객사'],['동해화학','고객사'],['경인물류','고객사'],['서울시설관리','고객사'],['남부발전','고객사'],['대한전문건설협회','협회'],['한국플랜트협회','협회'],['건설안전포럼','협회'],['한국엔지니어링협회','협회']];
  const OWN = { 협력사: ['건축사업본부', '건축사업본부', '건축사업본부', '토목사업본부', '토목사업본부', '플랜트본부', '안전관리실'], 고객사: ['건축사업본부', '플랜트본부', '토목사업본부'], 협회: ['경영지원실', '인사총무본부', '안전관리실'] };
  const TIT = ['대표', '이사', '상무', '부장', '팀장', '과장', '차장'];
  const DEATH = ['부친상', '모친상', '조모상', '조부상', '빙부상', '빙모상'], HAPPY = ['자녀 결혼', '본인 결혼', '형제자매 결혼'];
  const HALL = ['한빛병원 장례식장', '새솔병원 장례식장', '중앙참병원 장례식장', '늘봄장례문화원', '가온병원 장례식장', '하늘정원 장례식장', '도담병원 장례식장', '은하병원 장례식장', '온누리병원 장례식장', '푸른숲 추모원'];
  const WED = ['라온컨벤션', '더채움웨딩홀', '루체홀 그랜드볼룸', '아델리아 웨딩', '메리움 컨벤션', '그랜드세인트 볼룸', '빛가람 웨딩홀', '온새미 컨벤션', '벨로아 웨딩', '하모니홀'];
  const BANK = ['신한 110', '국민 942', '우리 1002', '하나 351', '농협 302', '기업 010'];
  const MD = (d) => (d.getMonth() + 1) + '/' + d.getDate();
  let PT = null;
  const build = () => { if (PT) return PT; const r = RNG(42); const S = new Date(2024, 11, 1).getTime();
    const pts = PTN.map(([name, cat], i) => { const own = pick(r, OWN[cat]); const P = person(r); const assoc = cat === '협회'; const tit = assoc ? '사무총장' : pick(r, TIT); const ph = assoc ? '02-' + (3000 + Math.floor(r() * 6000)) + '-' + (1000 + Math.floor(r() * 9000)) : phone(r);
      return { id: 7 + i, name, cat, owner: own, who: assoc ? '사무국' : P.nm + ' ' + tit, whoTo: assoc ? '사무총장' : P.nm + ' ' + tit, ph, sends: [] }; });
    const when = (r) => { const d = new Date(S + Math.floor(r() * 166) * 864e5); d.setHours(8 + Math.floor(r() * 10), Math.floor(r() * 12) * 5, 0, 0); return d; };
    const tag = (d) => MD(d) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes());
    const flowers = [], money = [];
    for (let i = 0; i < 42; i++) { const pt = pick(r, pts); const d = when(r); const death = r() < 0.66; const occ = death ? pick(r, DEATH) : pick(r, ['자녀 결혼', '본인 결혼']);
      const prod = death ? pick(r, [['근조 3단 화환', 150000], ['근조 화환', 120000], ['근조 바구니', 140000]]) : pick(r, [['축하 3단 화환', 120000], ['축하 화환', 100000]]);
      const x = r(); const st = x < 0.86 ? '배송 완료' : x < 0.95 ? '취소' : '반려';
      const arr = new Date(d.getTime() + (d.getHours() < 15 ? (3 + Math.floor(r() * 2)) * 36e5 : 0)); if (d.getHours() >= 15) { arr.setDate(arr.getDate() + 1); arr.setHours(9, Math.floor(r() * 6) * 10, 0, 0); }
      const note = st === '배송 완료' ? tag(arr) + ' 도착' : st === '취소' ? pick(r, ['유족 요청으로 화환 사양', '유족 요청으로 화환 사양', '주소 오류 · 다시 주문', '중복 주문']) : pick(r, ['서류 미비', '정책 한도 초과']);
      const row = { id: 'fg' + i, product: prod[0], place: death ? pick(r, HALL) + ' ' + (1 + Math.floor(r() * 9)) + '호실' : pick(r, WED), to: pt.name + ' ' + pt.whoTo + ' ' + occ, toMeta: '거래처 · ' + pt.owner, date: tag(d), state: st, tab: st === '배송 완료' ? 'done' : st === '취소' ? 'cancel' : 'rejected', amount: won(prod[1]), note, photo: st === '배송 완료', _t: d.getTime(), _amt: prod[1], _pt: pt, _occ: occ, _death: death };
      flowers.push(row); pt.sends.push(row); }
    for (let i = 0; i < 32; i++) { const pt = pick(r, pts); const d = when(r); const death = r() < 0.6; const occ = death ? pick(r, DEATH) : pick(r, HAPPY); const amt = death ? pick(r, [300000, 500000, 500000]) : pick(r, [200000, 300000]);
      const row = { id: 'mg' + i, to: pt.name, toMeta: pt.who + ' · ' + pt.owner, reason: occ + (death ? ' 부의금' : ' 축의금'), account: pick(r, BANK) + '-***-' + (1000 + Math.floor(r() * 9000)), date: tag(d), state: '송금 완료', tab: 'done', amount: won(amt), note: 'SMS 발송됨', _t: d.getTime(), _amt: amt, _pt: pt, _occ: occ, _death: death, _money: true };
      money.push(row); pt.sends.push(row); }
    flowers.sort((a, b) => b._t - a._t); money.sort((a, b) => b._t - a._t);
    const partners = pts.map(pt => { const ok = pt.sends.filter(x => !/취소|반려/.test(x.state) && !(window.__irxNoMoney !== false && x._money)).sort((a, b) => b._t - a._t); const L = ok[0]; const n = ok.filter(x => new Date(x._t).getFullYear() === 2025).length;
      return { id: pt.id, name: pt.name, cat: pt.cat, owner: pt.owner, contact: pt.who + ' · ' + pt.ph, last: L ? MD(new Date(L._t)) + ' ' + L._occ + (L._money ? (L._death ? ' 부의금' : ' 축의금') : (L._death ? ' 근조화환' : ' 화환')) : '—', n: n + '건' }; });
    // 임직원 복지 결제 46건
    const E = emps(null); const r2 = RNG(126); const welfare = [];
    for (let i = 0; i < 46; i++) { const e = E[Math.floor(r2() * E.length)]; const d = when(r2); const x = r2();
      const it = x < 0.3 ? ['부의금', pick(r2, ['부친상', '모친상']), 500000] : x < 0.42 ? ['부의금', pick(r2, ['조모상', '조부상', '빙부상', '빙모상']), 300000] : x < 0.6 ? ['근조 3단 화환', pick(r2, ['부친상', '모친상', '조모상']), 150000] : ['축의금', '결혼', 300000];
      welfare.push({ id: 'pw' + i, when: MD(d), what: it[0] + ' · ' + e[0] + ' ' + e[1] + ' ' + it[1], method: /화환/.test(it[0]) ? '신한 1234' : '법인계좌 송금', dept: e[2], amount: won(it[2]), status: '완료', cat: 'e', _t: d.getTime(), _who: e[0] + ' ' + e[1], _occ: it[1] }); }
    const pays = flowers.map(f => ({ id: 'p' + f.id, when: f.date.split(' ')[0], what: f.product + ' · ' + f.to, method: '신한 1234', dept: f._pt.owner, amount: f.amount, status: f.state === '배송 완료' ? '완료' : f.state, cat: 'p', _t: f._t }))
      .concat(money.map(m => ({ id: 'p' + m.id, when: m.date.split(' ')[0], what: (m._death ? '부의금' : '축의금') + ' · ' + m.to + ' ' + m.toMeta.split(' · ')[0], method: '법인계좌 송금', dept: m._pt.owner, amount: m.amount, status: '완료', cat: 'p', _t: m._t })), welfare).sort((a, b) => b._t - a._t);
    // 활동 로그 209건 = 결제 120 + 신청 · 승인 · 변경 89
    const ADM = ['한서연 팀장', '김도현 과장', '오세훈 과장', '이수민 대리']; const r3 = RNG(214);
    const lt = (t) => { const d = new Date(t); return MD(d) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); };
    const logs = flowers.map(f => ({ id: 'l' + f.id, when: lt(f._t), who: pick(r3, ADM), what: f.to + ' · ' + f.product + ' 주문', kind: '발송', _t: f._t }))
      .concat(money.map(m => ({ id: 'l' + m.id, when: lt(m._t), who: pick(r3, ADM), what: m.to + ' ' + m.toMeta.split(' · ')[0] + ' · ' + m.reason + ' ' + m.amount + ' 송금', kind: '지급', _t: m._t })))
      .concat(welfare.map(w => ({ id: 'l' + w.id, when: lt(w._t), who: pick(r3, ADM), what: w._who + ' ' + w._occ + ' · ' + w.what.split(' · ')[0] + ' ' + w.amount + (/화환/.test(w.what) ? ' 주문' : ' 송금'), kind: /화환/.test(w.what) ? '발송' : '지급', _t: w._t })));
    for (let i = 0; i < 89; i++) { const e = E[Math.floor(r3() * E.length)]; const d = when(r3); const x = r3(); const occ = pick(r3, ['부친상', '모친상', '조모상', '결혼']);
      const L = x < 0.35 ? [e[0] + ' ' + e[1], e[0] + ' ' + e[1] + ' ' + occ + ' 경조금 신청', '신청'] : x < 0.7 ? [pick(r3, ADM), e[0] + ' ' + e[1] + ' ' + occ + ' · 승인', '승인'] : x < 0.85 ? [e[0] + ' ' + e[1], e[0] + ' ' + e[1] + ' · 계좌 정보 변경', '변경'] : [pick(r3, ADM), pick(r3, ['복지 정책 · 결혼 지원 금액 변경', '부고장 서식 설정 변경', '거래처 ' + pick(r3, PTN)[0] + ' 담당자 변경', '알림 설정 변경', e[0] + ' ' + e[1] + ' · 본부 변경']), pick(r3, ['설정', '변경'])];
      logs.push({ id: 'lx' + i, when: lt(d.getTime()), who: L[0], what: L[1], kind: L[2], _t: d.getTime() }); }
    logs.sort((a, b) => b._t - a._t);
    flowers.concat(money).forEach(x => { delete x._pt; });
    return (PT = { partners, flowers, money, pays, logs }); };
  let CS = null;
  const cases = () => { if (CS) return CS; const E = emps(null); const r = RNG(77); const out = []; const WDN = '일월화수목금토';
    const KD = [['부고', '부친상', '부친', 500000, '5일', '근조 3단 화환'], ['부고', '모친상', '모친', 500000, '5일', '근조 3단 화환'], ['부고', '조모상', '조모', 300000, '3일', '근조 화환'], ['부고', '조부상', '조부', 300000, '3일', '근조 화환'], ['부고', '빙모상', '배우자 모친', 300000, '3일', '근조 화환'], ['결혼', '본인 결혼', '본인', 300000, '5일', '축하 3단 화환'], ['결혼', '자녀 결혼', '자녀', 300000, '1일', '축하 3단 화환'], ['결혼', '형제자매 결혼', '형제자매', 300000, '1일', '축하 3단 화환']];
    const S0 = new Date(2024, 11, 2).getTime();
    for (let i = 0; i < 46; i++) { const e = E[Math.floor(r() * E.length)]; const recent = i < 32; const day = recent ? 81 + Math.floor(r() * 85) : Math.floor(r() * 78); const d = new Date(S0 + day * 864e5); const k = pick(r, KD); const death = k[0] === '부고';
      const ap = new Date(d.getTime() - (1 + Math.floor(r() * 2)) * 864e5); const md = (x) => (x.getMonth() + 1) + '/' + x.getDate(); const x = r(); const st = x < 0.8 ? 'done' : x < 0.9 ? 'rejected' : 'cancel';
      const hh = death ? pick(r, ['06:00', '06:30', '07:00', '08:00']) : pick(r, ['11:00', '12:00', '13:30']);
      const sched = (death ? '발인 ' : '예식 ') + md(d) + ' (' + WDN[d.getDay()] + ')' + (' ' + hh);
      const fl = k[5] !== '—'; const items = [['화환', fl ? (st === 'done' ? '배송 완료' : '해당 없음') : '해당 없음'], ['경조금', st === 'done' ? '송금 완료' : '해당 없음'], ['부고장', death && st === 'done' ? '발송 완료' : '해당 없음']].filter(x => !(window.__irxNoMoney !== false && x[0] === '경조금'));
      out.push({ id: 'cg' + i, y: d.getFullYear(), ini: e[0][0], name: e[0] + ' ' + e[1], kind: k[0] + ' · ' + k[1], dept: e[2] + ' · ' + e[3], rank: e[1], phone: e[5], rel: k[2], sched, place: death ? pick(r, HALL) + ' ' + (1 + Math.floor(r() * 9)) + '호실' : k[1].indexOf('결혼') >= 0 ? pick(r, WED) : '—', time: md(ap), unread: false, st, home: null, amt: k[3], req: k[3], leave: k[4], flower: k[5], docs: [[death ? '부고장' : '청첩장', true]], items, sum: st === 'done' ? '완료' : st === 'rejected' ? '반려' : '취소',
        steps: [['등록', md(ap) + ' 09:10', 2], ['승인', st === 'done' ? md(ap) + ' 09:40' : '—', st === 'done' ? 2 : 0], ['발송', st === 'done' ? md(ap) + ' 10:20' : '—', st === 'done' ? 2 : 0], ['완료', md(d), st === 'done' ? 2 : 0]], hist: [[md(ap) + ' 09:10', e[0] + ' ' + e[1] + ' 신청']] }); }
    out.sort((a, b) => b.y - a.y || 0); return (CS = out); };
  window.IRIS_S39 = { emps, cases, partners: () => build().partners, flowers: () => build().flowers, money: () => build().money, pays: () => build().pays, logs: () => build().logs };
})();
