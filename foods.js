// 음식 자료와 식단 짜기. 영양값 출처: 식품의약품안전처 식품영양성분 데이터베이스 (2026-12-08 확인)
// [이름, 1인분 g, kcal, 탄수화물 g, 단백질 g, 지방 g, 그림, 식단에서 맡는 자리, 들어 있을 수 있는 재료]
// 자리: B 밥·빵·고구마, M 주요리, S 국, V 반찬, D 한 그릇, F 과일, P 간단한 단백질 (비어 있으면 추천하지 않고 기록에만 쓴다)
// 재료: m 우유 e 달걀 n 땅콩·견과 w 밀 s 대두 f 생선 c 갑각류 p 돼지 b 소 k 닭 x 조개·오징어. 조리법마다 다를 수 있어 넉넉하게 표시했다
const FOODS = [
  ["쌀밥",210,349,78.4,7.1,0.7,"rice","B",""],
  ["현미밥",210,361,81.7,6.5,1.0,"rice","B",""],
  ["잡곡밥",210,307,61.6,11.1,1.8,"rice","B",""],
  ["보리밥",210,338,77.2,6.1,0.5,"rice","B",""],
  ["김치볶음밥",320,416,68.8,12.2,8.9,"fried","","wsfcpme"],
  ["오므라이스",400,692,82.2,26.0,28.9,"fried","D","ewsmpkb"],
  ["비빔밥",450,639,84.8,30.9,19.4,"bibim","D","wseb"],
  ["회덮밥",500,685,103.3,30.2,16.6,"bibim","D","wsf"],
  ["카레라이스",480,518,99.6,14.9,6.7,"curry","D","wsmpbk"],
  ["짜장밥",520,484,81.0,14.8,10.1,"curry","","wsp"],
  ["제육덮밥",400,732,102.5,21.7,26.2,"curry","D","wsp"],
  ["오징어덮밥",500,455,72.5,25.5,6.7,"curry","D","wsx"],
  ["잡채밥",550,825,141.8,22.1,18.8,"bibim","D","wspbe"],
  ["김밥",230,322,46.0,11.1,10.5,"roll","D","wsepfb"],
  ["삼각김밥",94,175,28.9,4.5,4.2,"onigiri","D","wsfem"],
  ["유부초밥",200,388,59.6,11.6,11.5,"roll","D","ws"],
  ["주먹밥",291,393,74.3,6.7,6.1,"onigiri","D","wsf"],
  ["전복죽",400,316,38.5,7.3,14.9,"porridge","D","xs"],
  ["호박죽",400,196,26.3,7.7,6.8,"porridge","B",""],
  ["닭죽",400,176,28.6,10.7,2.3,"porridge","D","k"],
  ["잡곡죽",325,263,46.1,11.4,3.8,"porridge","B",""],
  ["국밥",800,416,58.6,27.6,8.2,"soup","","wsbpf"],
  ["콩나물국밥",830,498,88.7,22.1,6.1,"soup","D","wsefc"],
  ["순대국",600,510,89.7,14.1,10.5,"soup","","wsp"],
  ["설렁탕",500,120,1.8,21.3,2.9,"soup","S","bwm"],
  ["갈비탕",670,362,2.7,57.0,13.8,"soup","S","bws"],
  ["삼계탕",900,909,34.6,96.1,43.2,"soup","D","kn"],
  ["육개장",440,132,6.6,16.2,4.4,"redsoup","S","bwse"],
  ["추어탕",500,160,13.4,11.3,6.6,"redsoup","S","fws"],
  ["곰탕",300,183,18.1,19.4,3.7,"soup","S","b"],
  ["감자탕",530,376,12.0,33.4,21.5,"redsoup","","pws"],
  ["미역국",400,48,3.5,2.6,2.4,"soup","S","swfbx"],
  ["소고기미역국",300,63,2.8,4.8,4.1,"soup","S","bws"],
  ["무된장국",450,104,14.7,6.1,2.4,"soup","S","swf"],
  ["콩나물국",400,24,2.4,3.0,0.4,"soup","S","sfw"],
  ["어묵국",600,192,25.0,13.2,4.7,"soup","S","fwse"],
  ["떡국",700,588,114.6,24.0,3.7,"soup","D","bews"],
  ["된장찌개",200,92,8.9,6.8,3.3,"soup","S","swfx"],
  ["김치찌개",400,244,11.9,15.1,15.0,"redsoup","S","pfcsw"],
  ["순두부찌개",200,70,4.3,6.0,3.2,"redsoup","S","swfcxpe"],
  ["부대찌개",600,402,39.7,18.4,18.6,"redsoup","","pwsmfcb"],
  ["동태찌개",200,88,3.4,12.2,2.7,"redsoup","S","fws"],
  ["청국장찌개",200,94,3.8,10.1,4.2,"soup","S","swfcp"],
  ["두부전골",500,315,17.1,25.6,16.1,"soup","S","swbf"],
  ["라면",550,451,75.1,9.5,12.5,"noodle","","wsmebpkfcx"],
  ["잔치국수",800,488,84.6,19.2,6.7,"noodle","D","wsfe"],
  ["비빔국수",400,452,80.0,13.6,8.4,"rednoodle","D","wse"],
  ["칼국수",700,539,104.3,23.1,3.4,"noodle","D","wsfx"],
  ["물냉면",780,749,142.1,28.1,5.5,"noodle","D","wbekps"],
  ["비빔냉면",500,500,66.8,28.4,13.2,"rednoodle","D","wseb"],
  ["막국수",733,425,80.3,14.7,4.4,"rednoodle","D","wse"],
  ["콩국수",800,648,71.4,31.2,26.8,"noodle","D","ws"],
  ["우동",800,568,102.1,17.1,8.8,"noodle","D","wsfe"],
  ["짜장면",600,918,174.8,31.8,15.4,"rednoodle","","wsp"],
  ["짬뽕",800,464,66.1,22.3,12.3,"rednoodle","","wspxcf"],
  ["쫄면",550,710,127.9,17.7,13.9,"rednoodle","","wse"],
  ["쌀국수",600,318,55.1,15.6,4.2,"noodle","D","bwsf"],
  ["수제비",650,377,72.0,15.0,3.4,"noodle","D","wsf"],
  ["월남쌈",250,295,30.6,14.9,12.4,"roll","D","wscfn"],
  ["소불고기",200,340,8.5,32.8,19.3,"meat","M","bws"],
  ["제육볶음",200,302,11.5,24.4,16.8,"redmeat","M","pws"],
  ["닭갈비",300,558,23.8,41.9,32.9,"redmeat","M","kws"],
  ["닭볶음탕",300,333,25.6,35.7,9.7,"redmeat","M","kws"],
  ["찜닭",300,273,27.9,22.8,7.8,"meat","M","kws"],
  ["삼겹살구이",150,700,0.5,33.8,62.5,"meat","","p"],
  ["목살구이",150,396,0.0,36.1,25.8,"meat","M","p"],
  ["돼지갈비찜",300,582,22.3,39.9,37.0,"meat","M","pws"],
  ["소갈비구이",216,644,19.5,31.1,46.7,"meat","M","bws"],
  ["족발",250,582,2.3,65.1,34.8,"meat","","pws"],
  ["닭튀김",300,903,48.8,65.2,49.7,"chicken","","kwsem"],
  ["닭강정",184,403,39.4,32.9,11.4,"chicken","","kwsn"],
  ["탕수육",343,388,38.5,23.0,15.1,"chicken","","pwes"],
  ["돈가스",200,560,31.8,27.7,35.9,"cutlet","","pwesm"],
  ["생선까스",200,654,46.6,24.3,41.1,"cutlet","","fwesm"],
  ["함박스테이크",200,348,14.4,24.2,21.5,"meat","M","bpwesm"],
  ["닭꼬치구이",90,163,5.0,28.9,2.3,"meat","M","kws"],
  ["고등어구이",170,241,4.6,16.2,17.0,"fish","M","f"],
  ["삼치구이",200,356,2.9,42.8,19.1,"fish","M","f"],
  ["갈치구이",140,206,1.2,17.7,13.7,"fish","M","f"],
  ["연어구이",100,234,0.2,24.8,14.9,"fish","M","f"],
  ["조기구이",180,319,0.8,34.8,19.5,"fish","M","f"],
  ["오징어볶음",200,256,14.9,19.7,13.0,"redmeat","M","wsx"],
  ["낙지볶음",200,182,17.2,11.5,7.5,"redmeat","M","wsx"],
  ["새우구이",180,261,5.1,42.1,8.0,"shrimp","M","c"],
  ["새우튀김",118,171,19.5,8.3,6.5,"shrimp","","cwe"],
  ["달걀말이",100,193,1.4,17.2,13.2,"eggroll","M","em"],
  ["달걀찜",110,131,1.8,12.2,7.7,"egg","M","efc"],
  ["두부조림",100,143,4.4,9.6,9.7,"tofu","M","ws"],
  ["두부김치",250,288,14.1,19.5,17.1,"tofu","","wsfcp"],
  ["마파두부",160,174,8.6,11.7,10.4,"tofu","M","wspbx"],
  ["멸치볶음",50,138,6.8,19.7,3.5,"side","V","fwsn"],
  ["어묵볶음",140,276,34.1,11.8,10.2,"side","V","fwse"],
  ["감자조림",80,91,14.5,1.9,2.8,"potato","V","ws"],
  ["감자볶음",100,100,12.4,1.8,4.8,"potato","V",""],
  ["콩자반",30,84,10.4,5.4,2.3,"side","V","ws"],
  ["소고기장조림",100,69,4.8,10.4,0.9,"meat","M","bws"],
  ["달걀장조림",100,138,8.7,9.8,7.1,"egg","M","ews"],
  ["잡채",200,292,48.5,9.4,6.6,"noodle","V","wsbpe"],
  ["시금치나물",50,34,1.7,1.9,2.2,"green","V","ws"],
  ["콩나물무침",50,34,1.6,1.9,2.3,"green","V","ws"],
  ["고사리나물",60,20,2.1,1.6,1.0,"green","V","wsf"],
  ["도라지나물",60,22,3.2,0.5,0.9,"green","V","wsf"],
  ["오이무침",108,38,5.9,1.4,1.4,"green","V","ws"],
  ["가지나물",50,18,2.1,0.7,0.8,"green","V","ws"],
  ["애호박볶음",50,30,2.6,0.7,1.8,"green","V","wsfc"],
  ["모듬버섯볶음",100,69,6.8,3.0,4.6,"green","V","ws"],
  ["브로콜리볶음",90,46,5.0,4.0,1.2,"green","V","wsx"],
  ["브로콜리무침",50,16,3.5,0.8,0.1,"green","V","ws"],
  ["배추김치",50,19,3.2,1.0,0.2,"kimchi","V","fcws"],
  ["깍두기",50,16,2.1,0.8,0.5,"kimchi","V","fcws"],
  ["열무김치",50,18,2.9,1.2,0.2,"kimchi","V","fcws"],
  ["오이소박이",60,22,4.0,1.1,0.2,"kimchi","V","fcws"],
  ["동치미",100,14,2.3,0.3,0.4,"kimchi","V","fcws"],
  ["파전",150,292,34.8,6.8,14.0,"pancake","","wexcs"],
  ["김치전",150,201,28.5,7.6,6.3,"pancake","","wfces"],
  ["감자전",200,266,33.6,3.4,13.1,"pancake","","ws"],
  ["떡볶이",180,259,46.7,6.3,5.3,"redmeat","","wsfe"],
  ["순대",220,411,78.6,6.1,8.0,"meat","","pws"],
  ["군만두",257,563,64.9,21.9,23.8,"dumpling","","wpsbe"],
  ["핫도그",100,341,24.9,8.0,23.2,"hotdog","","wepmsk"],
  ["햄버거",200,450,31.3,22.1,26.2,"burger","","wbpmesk"],
  ["피자",150,387,53.3,15.0,12.6,"pizza","","wmpbsek"],
  ["샌드위치",150,309,28.6,6.4,18.8,"sandwich","D","wempsk"],
  ["감자튀김",100,312,35.1,4.5,17.0,"fries","",""],
  ["닭가슴살 샐러드",300,111,6.1,12.3,4.1,"salad","M","kwsem"],
  ["감자샐러드",100,161,15.6,2.7,10.0,"salad","","ems"],
  ["단호박찜",150,62,15.1,1.4,0.2,"potato","B",""],
  ["식빵",70,185,35.6,6.5,1.8,"bread","B","wmes"],
  ["카페라떼",355,135,12.7,6.0,6.5,"coffee","","m"],
  ["아메리카노",355,14,2.3,0.8,0.1,"coffee","",""],
  ["바나나",100,77,20.0,1.1,0.2,"banana","F",""],
  ["사과",200,104,27.9,0.5,0.1,"apple","F",""],
  ["배",200,90,24.5,0.6,0.1,"pear","F",""],
  ["귤",150,64,16.2,1.5,0.2,"orange","F",""],
  ["딸기",150,50,12.2,1.1,0.2,"berry","F",""],
  ["키위",100,61,14.6,0.9,0.7,"kiwi","F",""],
  ["오렌지",200,94,23.7,2.3,0.2,"orange","F",""],
  ["블루베리",100,43,11.1,0.5,0.1,"blue","F",""],
  ["토마토",200,38,8.5,1.5,0.4,"tomato","F",""],
  ["방울토마토",150,38,8.8,1.5,0.3,"tomato","F",""],
  ["수박",250,75,19.0,1.9,0.1,"melon","F",""],
  ["복숭아",200,98,26.2,1.2,0.1,"apple","F",""],
  ["찐 고구마",150,244,59.1,1.6,0.2,"sweet","B",""],
  ["군고구마",150,282,68.2,1.7,0.2,"sweet","B",""],
  ["찐 감자",150,120,27.3,3.2,0.1,"potato","B",""],
  ["찐 단호박",150,99,23.2,2.6,1.3,"potato","B",""],
  ["삶은 달걀",50,72,0.7,6.7,4.3,"egg","P","e"],
  ["두부",150,146,5.6,14.4,6.9,"tofu","P","s"],
  ["연두부",150,75,2.9,7.0,3.8,"tofu","P","s"],
  ["아몬드",15,89,3.1,3.5,7.7,"nut","P","n"],
  ["호두",15,107,1.8,2.2,10.3,"nut","P","n"],
  ["땅콩",15,85,3.0,4.3,6.9,"nut","P","n"],
  ["우유",200,134,9.7,6.2,7.7,"milk","P","m"],
  ["저지방우유",200,92,9.9,6.5,2.9,"milk","P","m"],
  ["두유",190,89,3.2,9.0,4.5,"milk","P","s"],
  ["플레인 요거트",100,86,9.7,4.5,3.2,"yogurt","P","m"],
  ["체다치즈",20,60,1.2,3.8,4.3,"cheese","P","m"],
  ["훈제 닭가슴살",100,114,0.7,24.1,1.6,"chicken","P","kws"],
  ["훈제 연어",80,170,0.2,18.8,9.6,"fish","P","f"],
  ["오이",100,13,2.8,1.1,0.1,"green","V",""],
  ["당근",70,23,5.4,0.5,0.1,"green","V",""],
  ["찐 양배추",100,28,6.8,1.3,0.1,"green","V",""],
  ["상추",70,13,2.6,1.0,0.2,"green","V",""],
  ["삶은 밤",60,93,20.4,1.9,0.4,"nut","",""],
  ["고구마말랭이",50,156,37.9,1.1,0.1,"sweet","",""],
  ["즉석밥",210,319,70.5,4.4,0.6,"rice","",""],
  ["컵라면",65,292,42.5,6.5,10.6,"noodle","","wsmebpkfcx"],
  ["참치통조림",100,210,0.0,19.0,15.0,"fish","P","fs"],
  ["소시지",70,154,10.1,8.9,8.7,"hotdog","","pkws"],
  ["콜라",355,135,33.6,0.0,0.0,"soda","",""],
  ["오렌지주스",200,72,19.0,1.2,0.1,"juice","",""],
  ["맥주",355,163,11.6,0.7,0.0,"beer","","w"],
  ["소주",50,64,0.0,0.0,0.0,"beer","",""],
  ["초콜릿",30,171,15.1,3.0,10.9,"choco","","mns"],
  ["아이스크림",100,223,21.1,2.2,14.4,"ice","","mes"],
  ["감자칩",30,161,18.3,1.5,9.1,"fries","",""]
].map(([n, g, kcal, c, p, f, ic, role, has]) => ({ n, g, kcal, c, p, f, ic, role, has }));

const FOOD = Object.fromEntries(FOODS.map((x) => [x.n, x]));
const SLOTS = ['아침', '점심', '저녁', '간식'];

const Planner = (() => {
  const SHARE = [.25, .35, .3, .1];
  const rng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const hash = (t) => { let h = 7; for (const c of t) h = Math.imul(h, 31) + c.charCodeAt(0) | 0; return h; };
  // no: 못 먹는 재료 글자들. 'v'는 채식
  const banned = (no) => new Set([...no].flatMap((c) => c === 'v' ? [...'fcpbkx'] : [c]));
  const kcalOf = (meal) => meal.reduce((a, [n, q]) => a + FOOD[n].kcal * q, 0);

  // 한 끼: 여러 조합을 만들어 보고 목표 칼로리와 그날 운동에 가장 잘 맞는 것을 고른다
  function meal(slot, target, type, no, seed, avoid = []) {
    const r = rng(seed), bad = banned(no);
    const pool = (role, fn = () => true) => FOODS.filter((x) => x.role.includes(role) && fn(x) && ![...x.has].some((c) => bad.has(c)) && !avoid.includes(x.n));
    const rice = pool('B', (x) => x.ic === 'rice'), simple = pool('B', (x) => x.ic !== 'rice');
    const M = pool('M'), S = pool('S'), V = pool('V'), D = pool('D'), F = pool('F'), P = pool('P');
    const hearty = M.filter((x) => x.p >= 10), solid = P.filter((x) => x.p >= 4);
    const one = (a) => a[Math.floor(r() * a.length)];
    const patterns = [];
    const add = (...parts) => { if (parts.every((a) => a.length)) patterns.push(parts); };
    const soup = S.length ? [S] : [], veg = V.length ? [V] : [], fruit = F.length ? [F] : [];
    const more = type === 'rest' ? [...veg, ...veg] : veg;
    if (slot === 3) {
      if (type === 'power') { add(solid, F); add(solid); }
      else if (type === 'cardio') { add(F, simple); add(F); }
      else { add(F, V.filter((x) => !x.has && x.ic === 'green')); add(F, P); }
      if (!patterns.length) { add(F); add(P); }
    } else {
      const main = hearty.length ? hearty : M.length ? M : solid;
      if (slot === 0) { add(simple, solid, ...fruit); add(simple, solid, solid); }
      add(rice, main, ...soup, ...more);
      if (type === 'power') add(rice, main, solid.filter((x) => ['egg', 'tofu'].includes(x.ic)), ...more);
      else add(D, ...more);
      if (slot === 0) add(rice, solid.filter((x) => ['egg', 'tofu'].includes(x.ic)), ...more);
    }
    if (!patterns.length) return null;
    let best = null, bestScore = Infinity;
    for (let t = 0; t < 36; t++) {
      const picks = one(patterns).map(one);
      if (new Set(picks).size < picks.length || picks.filter((x) => x.ic === 'kimchi').length > 1) continue;
      const top = Math.max(2, Math.ceil(target / 450) / 2 + 1);
      const opts = picks.map((x) => {
        const max = x.role.includes('S') ? 1 : x.role.includes('V') ? 1.5 : x.role.includes('F') ? Math.max(2, top - 1) : top;
        return Array.from({ length: max * 2 }, (_, i) => (i + 1) / 2);
      });
      const q = picks.map(() => 0);
      const walk = (i, kcal, odd) => {
        if (i === picks.length) {
          const score = Math.abs(kcal - target) / target * 25 + odd * .25;
          if (score >= bestScore + 3) return;
          let C = 0, pr = 0;
          picks.forEach((x, j) => { C += x.c * q[j]; pr += x.p * q[j]; });
          const fit = type === 'power' ? Math.min(pr * 4 / kcal, .25) * 8 : type === 'cardio' ? Math.min(C * 4 / kcal, .65) * 5 + Math.min(pr * 4 / kcal, .15) * 8 : picks.filter((x) => 'VF'.includes(x.role)).length + Math.min(pr * 4 / kcal, .15) * 8;
          if (score - fit < bestScore) { bestScore = score - fit; best = picks.map((x, j) => [x.n, q[j]]); }
          return;
        }
        for (const v of opts[i]) {
          const k = kcal + picks[i].kcal * v;
          if (k > target * 1.15 && v > .5) break;
          q[i] = v;
          walk(i + 1, k, odd + Math.abs(v - 1));
        }
      };
      walk(0, 0, 0);
    }
    return best;
  }
  const used = (meals) => meals.filter(Boolean).flat().map(([n]) => n).filter((n) => FOOD[n].ic !== 'rice');
  // 하루: 큰 끼니부터 채우고 남은 칼로리를 다음 끼니로 넘겨 합계를 맞춘다
  function day(target, type, no, key) {
    for (let t = 0; t < 8; t++) {
      const out = [];
      let left = target, share = 1;
      for (const s of [1, 2, 0, 3]) {
        const m = meal(s, left * SHARE[s] / share, type, no, hash(key + s + '/' + t), used(out));
        if (!m) { out.length = 0; break; }
        out[s] = m; left -= kcalOf(m); share -= SHARE[s];
      }
      if (out.length === 4 && Math.abs(total(out) - target) <= target * .05) return out;
    }
    return null;
  }
  const total = (meals) => meals.reduce((a, m) => a + kcalOf(m), 0);
  // 한 끼만 바꾸기: 나머지 끼니를 뺀 만큼을 새 메뉴로 채운다
  function swap(meals, slot, target, type, no) {
    const rest = meals.filter((_, i) => i !== slot), aim = target - total(rest);
    for (let t = 0; t < 12; t++) {
      const m = meal(slot, aim, type, no, (Math.random() * 2 ** 31) | 0, [...(t < 6 ? used(rest) : []), ...used([meals[slot]])]) || null;
      if (m && Math.abs(kcalOf(m) - aim) <= target * .05) return m;
    }
    return null;
  }
  return { day, swap, total, kcalOf };
})();
if (typeof module !== 'undefined') module.exports = { FOODS, FOOD, Planner };
