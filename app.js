{
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => Math.round(n).toLocaleString('ko-KR');
  const picked = (name) => document.querySelector(`[name=${name}]:checked`).value;

  // [id, 이름, 설명, 대표 걸음수, 걸음수에 안 잡히는 활동 보정]
  const JOBS = [
    ['home', '재택, 집에서 생활', '외출이 거의 없어요', 2500, 0],
    ['office', '사무직', '출퇴근 말고는 앉아 있어요', 4000, 0],
    ['student', '학생', '수업 듣고 캠퍼스를 오가요', 6500, 0],
    ['shop', '매장, 카페 알바', '주로 서서 일해요', 9000, .05],
    ['kitchen', '주방, 서빙 알바', '쉬지 않고 움직여요', 12000, .08],
    ['field', '택배, 물류, 현장직', '무거운 짐을 들어요', 15000, .15],
  ];
  const EX = [['안 해요', 0], ['주 1~2회', .05], ['주 3~4회', .1], ['주 5회 이상', .16]];
  // 걸음수 → 활동 배수 (사이 값은 직선으로 이음)
  const PAL = [[1000, 1.2], [3000, 1.23], [5000, 1.3], [7500, 1.4], [10000, 1.5], [12500, 1.6], [15000, 1.7], [20000, 1.85], [25000, 1.95]];
  const BMI = [[18.5, '저체중'], [23, '정상'], [25, '비만 전단계'], [30, '1단계 비만'], [35, '2단계 비만'], [Infinity, '3단계 비만']];
  const GOALS = { lose: ['감량', 'var(--s)'], keep: ['유지', 'var(--y)'], gain: ['증량', 'var(--p)'] };

  // 운동: 이름, 집 동작, 헬스장 동작, MET
  const W = {
    A: ['전신 근력 1', ['스쿼트', '무릎 푸시업', '플랭크 (30초씩)'], ['고블릿 스쿼트', '덤벨 벤치프레스', '랫풀다운'], 4.5],
    B: ['전신 근력 2', ['런지 (양쪽)', '힙 브리지', '슈퍼맨'], ['루마니안 데드리프트', '숄더 프레스', '시티드 로우'], 4.5],
    U1: ['상체 근력 1', ['푸시업', '의자 딥스', '가방 들고 로우'], ['벤치프레스', '랫풀다운', '숄더 프레스'], 5],
    L1: ['하체 근력 1', ['가방 메고 스쿼트', '런지 (양쪽)', '카프 레이즈'], ['스쿼트', '레그 컬', '카프 레이즈'], 5],
    U2: ['상체 근력 2', ['파이크 푸시업', '좁은 푸시업', '슈퍼맨'], ['시티드 로우', '인클라인 프레스', '이두 컬'], 5],
    L2: ['하체 근력 2', ['불가리안 스플릿 스쿼트', '한 발 힙 브리지', '플랭크 (45초씩)'], ['루마니안 데드리프트', '레그 프레스', '행잉 레그레이즈'], 5],
    C: ['유산소', ['숨이 조금 찰 만큼 빠르게 걷기'], ['러닝머신 빠르게 걷기'], 4.3],
    S: ['회복 스트레칭', ['종아리, 허벅지, 허리 천천히 늘리기'], ['폼롤러로 종아리, 허벅지, 허리 풀기'], 2.3],
    R: ['쉬는 날', ['평소처럼 생활해요'], ['평소처럼 생활해요'], 1],
  };
  const WEEK = {
    fat: ['A45', 'C30', 'B45', 'S15', 'A45', 'C30', 'R0'],
    weight: ['C45', 'A40', 'C45', 'B40', 'C40', 'C50', 'R0'],
    keep: ['A40', 'R0', 'C30', 'B40', 'R0', 'C30', 'R0'],
    gain: ['U150', 'L150', 'R0', 'U250', 'L250', 'S15', 'R0'],
  };
  const REPS = { lose: '15회씩 3세트', keep: '12회씩 3세트', gain: '8~10회씩 4세트' };
  const TIP = { lose: '세트 사이 45초 쉬기', keep: '세트 사이 1분 쉬기', gain: '세트 사이 2분 쉬기' };

  // 종목: 이름, 검색어, [가볍게, 보통, 격하게] MET, 강도 설명 (2024 Compendium of Physical Activities)
  const SPORTS = {
    swim: ['수영', '자유형 평영', [5.8, 8, 9.8], ['천천히 자유형', '중간 속도 자유형', '빠르게 자유형']],
    ice: ['아이스 스케이트', '빙상', [5.5, 7, 9], ['천천히', '보통', '시속 14km 넘게']],
    inline: ['인라인 스케이트', '롤러', [7.5, 9.8, 12.3], ['시속 14km', '시속 18km', '시속 21km']],
    basket: ['농구', '', [5, 7.5, 8], ['슛 연습', '보통', '경기']],
    soccer: ['축구', '풋살', [3.5, 7, 9.5], ['걸으며 공차기', '가벼운 경기', '치열한 경기']],
    baseball: ['야구', '소프트볼 캐치볼', [2.5, 5, 6], ['캐치볼', '경기', '투수']],
    badminton: ['배드민턴', '', [5.5, 7, 9], ['즐겁게 치기', '경쟁하며 치기', '시합']],
    tennis: ['테니스', '', [5, 6.8, 8], ['공 치기 연습', '보통', '단식 경기']],
    pingpong: ['탁구', '', [4, 4, 4], ['강도와 관계없이 같은 값', '강도와 관계없이 같은 값', '강도와 관계없이 같은 값']],
    volley: ['배구', '', [3, 4, 6], ['가볍게', '보통', '경기']],
    run: ['러닝', '달리기 조깅 마라톤', [7.5, 9.3, 11.8], ['조깅', '시속 10km', '시속 12km']],
    bike: ['자전거', '사이클', [4.3, 7, 9], ['편하게', '보통', '힘차게']],
    hike: ['등산', '하이킹', [5.3, 6, 7.8], ['완만한 길', '보통', '배낭 메고']],
    rope: ['줄넘기', '', [8.3, 11.8, 12.3], ['1분 100번 아래', '1분 100~120번', '1분 120번 넘게']],
    gym: ['헬스 (근력)', '웨이트 근력운동', [3.5, 5, 6], ['여러 동작 가볍게', '스쿼트, 데드리프트', '고강도']],
    yoga: ['요가', '', [2.3, 2.7, 4], ['하타', '빈야사', '파워']],
    pilates: ['필라테스', '', [1.8, 2.8, 2.8], ['매트', '일반', '자료에 더 높은 값이 없어요']],
    box: ['복싱', '권투', [5.8, 7.8, 12.3], ['샌드백', '스파링', '링 위 경기']],
    climb: ['클라이밍', '암벽 볼더링', [5.8, 7.3, 8.8], ['쉬운 벽', '어려운 벽', '볼더링']],
    dance: ['춤', '댄스', [3, 4.5, 9.8], ['느린 춤', '재즈 댄스', '신나게 계속']],
    golf: ['골프', '', [3.5, 4.3, 4.5], ['카트 타고', '가방 메고 걷기', '가방 끌고 걷기']],
    ski: ['스키/보드', '스노보드', [4.3, 6.3, 8], ['가볍게 (타는 시간만)', '보통 (타는 시간만)', '격하게 (타는 시간만)']],
  };
  // 건강 앱에서만 들어오는 종목
  const EXTRA = { walk: ['걷기', '', [3.8, 3.8, 3.8]], other: ['기타 운동', '', [4, 4, 4]] };
  const sport = (k) => SPORTS[k] || EXTRA[k] || EXTRA.other;
  const POWER = ['가볍게', '보통', '격하게'];
  // HealthKit 운동 종류 번호 → 종목
  const HK = { 4: 'badminton', 5: 'baseball', 6: 'basket', 8: 'box', 9: 'climb', 13: 'bike', 14: 'dance', 20: 'gym', 21: 'golf', 24: 'hike', 37: 'run', 39: 'ice', 41: 'soccer', 42: 'baseball', 46: 'swim', 47: 'pingpong', 48: 'tennis', 50: 'gym', 51: 'volley', 52: 'walk', 57: 'yoga', 61: 'ski', 64: 'rope', 65: 'box', 66: 'pilates', 67: 'ski', 77: 'dance', 78: 'dance' };
  // 부위: 이름, 집 동작, 헬스장 동작, 하체인지
  const PARTS = {
    chest: ['가슴', ['와이드 푸시업', '푸시업 버티기', '의자 짚고 푸시업'], ['체스트 프레스', '케이블 플라이', '펙덱 플라이']],
    back: ['등', ['엎드려 Y자 들기', '수건 로우', '리버스 스노우 엔젤'], ['케이블 로우', '어시스트 풀업', '암 풀다운']],
    shoulder: ['어깨', ['물병 옆으로 들기', '어깨 탭', '물병 머리 위로 밀기'], ['사이드 레터럴 레이즈', '페이스 풀', '리버스 플라이']],
    arm: ['팔', ['물병 컬', '물병 킥백', '다이아몬드 푸시업'], ['해머 컬', '트라이셉스 푸시다운', '케이블 컬']],
    abs: ['복부', ['데드버그', '바이시클 크런치', '사이드 플랭크'], ['케이블 크런치', '팔로프 프레스', '니 레이즈']],
    glute: ['엉덩이', ['덩키 킥', '클램셸', '옆으로 누워 다리 들기'], ['힙 쓰러스트', '케이블 킥백', '힙 어브덕션']],
    thigh: ['허벅지', ['벽 스쿼트 버티기', '사이드 런지', '스텝업'], ['레그 익스텐션', '이너 타이', '핵 스쿼트']],
    calf: ['종아리', ['한 발 카프 레이즈', '계단 카프 레이즈', '앉아서 뒤꿈치 들기'], ['시티드 카프 레이즈', '레그 프레스 카프 레이즈', '스탠딩 카프 머신']],
  };
  for (const k of ['glute', 'thigh', 'calf']) PARTS[k][3] = true;
  // 한 개의 kcal (USDA FoodData Central: 밥 210g, 바나나 118g)
  const RICE = 273, BANANA = 105;

  // ---- 저장 ----
  const KEY = 'bmr.v1';
  let st = { form: {}, days: {}, h: null, plan: {} };
  // cur: 지금 계산 결과. 홈, 식단, 기록, 운동 화면이 함께 쓴다
  let cur = null, partMode = 'strong', pDay = (new Date().getDay() + 6) % 7, mDay = pDay, fDay = null, more = false;
  try { st = { ...st, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
  const keyOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const todayKey = () => keyOf(new Date());
  const dayOf = (k) => (st.days[k] ||= { w: [] });
  const checked = (name) => [...document.querySelectorAll(`[name=${name}]:checked`)].map((e) => e.value);
  const chips = (name, type, entries, on, art) => entries.map(([k, [n]]) => `<label><input class="sr" type="${type}" name="${name}" value="${k}" ${k === on ? 'checked' : ''}><span>${art ? art(k) : ''}${n}</span></label>`).join('');
  $('sports').innerHTML = chips('sport', 'radio', Object.entries(SPORTS), 'basket', Art.sport);
  $('power').innerHTML = POWER.map((n, i) => `<label><input class="sr" type="radio" name="power" value="${i}" ${i === 1 ? 'checked' : ''}><span>${Art.flame(i + 1)}${n}</span></label>`).join('');
  $('slim').innerHTML = chips('slim', 'checkbox', Object.entries(PARTS));
  $('strong').innerHTML = chips('strong', 'checkbox', Object.entries(PARTS));

  // 건강 앱 7일 평균이 있고 직접 고치지 않았으면 그 값을 쓴다
  const avgSteps = () => st.h && !st.h.manual && st.h.avg != null ? st.h.avg : Number($('steps').value);
  const autoToday = () => st.h && st.h.day === todayKey() ? st.h.steps ?? null : null;
  const burnOf = (x, w) => x.kcal ?? (sport(x.s)[2][x.i] - 1) * w * x.min / 60;
  const spanOf = (x) => x.start ? [x.start, x.end ?? x.start + x.min * 6e4] : null;
  // 건강 앱 운동과 같아 보이는 직접 입력 운동
  const twin = (x, all) => !x.hk || x.ok ? null : all.find((m) => {
    if (m.hk) return false;
    const a = spanOf(x), b = spanOf(m);
    return a && b ? a[0] < b[1] && b[0] < a[1] : m.s === x.s;
  });

  $('jobs').innerHTML = JOBS.map(([, n, d], i) => `<label><input class="sr" type="radio" name="job" value="${i}" ${i === 1 ? 'checked' : ''}><span title="${d}">${Art.job(i)}${n}</span></label>`).join('');
  $('ex').innerHTML = EX.map(([n], i) => `<label><input class="sr" type="radio" name="ex" value="${i}" ${i ? '' : 'checked'}><span>${n}</span></label>`).join('');
  $('goals').innerHTML = Object.entries(GOALS).map(([k, [n]]) => `<label><input class="sr" type="radio" name="goal" value="${k}" ${k === 'keep' ? 'checked' : ''}><span><b>${n}</b><em id="g-${k}"></em> kcal</span></label>`).join('');
  $('lanes').innerHTML = ['bmr', 'lose', 'keep', 'gain'].map((k) => {
    const [n, c] = GOALS[k] || ['기초대사량', '#e6e0fa'];
    return `<div class="lane"><div class="bar" id="b-${k}" style="--c:${c}"><div><b>${n}</b><small id="s-${k}"></small></div><strong id="n-${k}"></strong></div></div>`;
  }).join('') ;
  const bpos = (v) => (Math.min(Math.max(v, 15), 40) - 15) * 4;
  $('scale').innerHTML = BMI.map(([t], i) => `<i style="flex:${bpos(t) - bpos(i ? BMI[i - 1][0] : 15)} 0 0"></i>`).join('') + '<u id="pin"></u>';
  $('ticks').innerHTML = BMI.slice(0, 5).map(([t]) => `<span style="left:${bpos(t)}%">${t}</span>`).join('');
  const WALK = [2500, 5000, 7500, 10000, 12500, 15000];
  $('cols').innerHTML = WALK.map((s) => `<button type="button" class="col" data-s="${s}"><b></b><i></i><small>${fmt(s)}</small></button>`).join('');

  function bmrOf(sex, age, h, w, fat, f) {
    const m = sex === 'male';
    if (f === 'mifflin') return 10 * w + 6.25 * h - 5 * age + (m ? 5 : -161);
    if (f === 'harris') return m ? 88.362 + 13.397 * w + 4.799 * h - 5.677 * age : 447.593 + 9.247 * w + 3.098 * h - 4.33 * age;
    return 370 + 21.6 * w * (1 - fat / 100);
  }
  function factor(steps, ex = EX[picked('ex')][1]) {
    steps = Math.min(Math.max(steps, 1000), 25000);
    const i = Math.max(1, PAL.findIndex(([s]) => steps <= s));
    const [s0, f0] = PAL[i - 1], [s1, f1] = PAL[i];
    return f0 + (f1 - f0) * (steps - s0) / (s1 - s0) + JOBS[picked('job')][4] + ex;
  }
  const RULES = [['age', 15, 100, '나이는 15~100세'], ['height', 100, 250, '키는 100~250cm'], ['weight', 25, 300, '몸무게는 25~300kg'], ['fat', 3, 70, '체지방률은 3~70%']];

  function update() {
    const f = $('formula').value, steps = avgSteps();
    $('fatBox').hidden = f !== 'katch';
    $('stepsOut').innerHTML = `${fmt(steps)}<small>보</small>`;
    $('steps').style.setProperty('--p2', Math.min(100, Math.max(0, (steps - 1000) / 240)) + '%');
    $('steps').setAttribute('aria-valuetext', fmt(steps) + '보');
    $('stepsHint').textContent = steps < 5000 ? '거의 앉아서 지내는 편이에요.' : steps < 7500 ? '활동이 조금 적은 편이에요.' : steps < 10000 ? '적당히 움직이는 편이에요.' : steps < 12500 ? '활발한 편이에요.' : '아주 활발한 편이에요.';

    const msgs = RULES.filter(([id, lo, hi]) => {
      if (id === 'fat' && f !== 'katch') return false;
      const v = $(id).value.trim(), n = Number(v), bad = v === '' || !(n >= lo && n <= hi);
      $(id).closest('.box').classList.toggle('bad', bad);
      $(id).setAttribute('aria-invalid', bad);
      return bad;
    }).map((r) => r[3]);
    $('err').textContent = msgs.length ? msgs.join(', ') + ' 사이로 입력하세요.' : '';
    for (const id of ['lanes', 'plan', 'cols', 'today', 'meals', 'map']) $(id).classList.toggle('stale', msgs.length > 0);
    if (msgs.length) { if (!cur) { $('hLeft').textContent = '?'; $('hLeftSub').textContent = '내 몸을 먼저 입력해요'; $('next1').href = '#me'; $('next1').innerHTML = `<div>${Art.oni('stand')}</div><div><h2>내 몸 입력하기</h2></div>`; } return; }

    const [age, h, w, fat] = RULES.map(([id]) => Number($(id).value));
    const sex = picked('sex'), bmr = bmrOf(sex, age, h, w, fat, f), tdee = bmr * factor(steps), bmi = w / (h / 100) ** 2;
    // 안전장치: 저체중·미성년자에게는 감량을 권하지 않고, 최소 섭취량 아래로 내리지 않음
    const noCut = bmi < 18.5 || age < 18;
    const floor = Math.min(tdee, sex === 'male' ? 1500 : 1200);
    const loss = picked('loss'), aimCut = loss === 'fat' ? Math.min(500, tdee * .15) : 500;
    const kcal = { bmr, lose: noCut ? tdee : Math.max(tdee - aimCut, floor), keep: tdee, gain: tdee + 500 };
    const cut = tdee - kcal.lose;

    $('tdee').textContent = fmt(tdee) + ' ';
    $('lead').textContent = `가만히 있어도 쓰는 기초대사량이 ${fmt(bmr)}kcal, 걷고 일하고 운동하며 쓰는 양이 ${fmt(tdee - bmr)}kcal예요.`;
    const sub = { bmr: '누워만 있어도', lose: noCut ? '권하지 않아요' : `${fmt(cut)} 덜 먹기`, keep: '이만큼 먹기', gain: '500 더 먹기' };
    for (const k in kcal) {
      const pct = kcal[k] / kcal.gain * 100;
      $('b-' + k).style.width = pct + '%';
      $('s-' + k).textContent = sub[k];
      $('n-' + k).textContent = k === 'lose' && noCut ? '-' : fmt(kcal[k]);
      if (k !== 'bmr') $('g-' + k).textContent = k === 'lose' && noCut ? '-' : fmt(kcal[k]);
    }
    $('warn').hidden = !noCut && cut >= aimCut - 1;
    $('warn').textContent = age < 18 ? '성장기에는 감량 식단을 권하지 않아요. 필요하면 의사와 상의하세요.' : noCut ? '저체중이라 감량은 권하지 않아요. 유지나 증량을 골라 주세요.' : `너무 적게 먹지 않도록 감량은 하루 ${fmt(kcal.lose)}kcal까지만 줄였어요.`;
    const ci = BMI.findIndex(([t]) => bmi < t);
    $('bmi').textContent = bmi.toFixed(1);
    $('cat').textContent = BMI[ci][1];
    document.querySelectorAll('#scale i').forEach((e, i) => e.classList.toggle('on', i === ci));
    $('pin').style.left = bpos(bmi) + '%';

    renderToday(bmr, w, steps);

    // 운동 루틴
    const goal = picked('goal'), place = Number(picked('place')), busy = steps >= 12000, stop = goal === 'lose' && noCut;
    $('lossBox').hidden = goal !== 'lose' || noCut;
    $('slimBtn').hidden = noCut;
    if (noCut) partMode = 'strong';
    const slim = noCut ? [] : checked('slim'), strong = checked('strong'), focus = [...new Set([...strong, ...slim])];
    $('slimNote').hidden = !slim.length;
    const eff = stop ? 'keep' : goal, codes = WEEK[eff === 'lose' ? loss : eff];
    const split = (code) => { let key = code.match(/^(?:[UL]\d|[A-Z])/)[0], min = Number(code.slice(key.length)); if (busy && key === 'C') { key = 'S'; min = 20; } return [key, min]; };
    const isStrength = (c) => 'ABUL'.includes(c[0]);
    // 고른 부위를 근력 운동 날에 나눠 넣는다 (상체 날엔 상체, 하체 날엔 하체)
    const fits = (c) => focus.filter((p) => c[0] === 'U' ? !PARTS[p][3] || p === 'abs' : c[0] === 'L' ? PARTS[p][3] || p === 'abs' : true);
    const turn = {};
    const extra = (code, base) => {
      const pool = fits(code), type = 'UL'.includes(code[0]) ? code[0] : 'A';
      const days = codes.filter((c) => isStrength(c) && ('UL'.includes(c[0]) ? c[0] : 'A') === type).length;
      const n = Math.min(pool.length, Math.max(2, Math.ceil(pool.length / days)));
      return Array.from({ length: n }, () => {
        const t = turn[type] = (turn[type] ?? -1) + 1, p = pool[t % pool.length], all = PARTS[p][1 + place].filter((m) => !base.includes(m));
        return [all[Math.floor(t / pool.length) % all.length], strong.includes(p) ? '10회씩 3세트' : '20회씩 3세트', PARTS[p][0]];
      });
    };
    let total = 0;
    const days = codes.map((code) => {
      let [key, min] = split(code);
      const [name, ...x] = W[key], strength = isStrength(key), plus = strength ? extra(key, x[place]) : [];
      min += plus.length * 5;
      const burn = Math.max(0, x[2] - 1) * w * min / 60;
      total += burn;
      return { key, name, min, burn, type: strength ? 'power' : key === 'C' ? 'cardio' : 'rest', list: [...x[place].map((m) => [m, strength ? REPS[eff] : '', '']), ...plus] };
    });
    const pace = (d) => (d * 7 / 7700).toFixed(1);
    $('planSum').textContent = (stop ? $('warn').textContent + ' ' : '') + `하루 ${fmt(kcal[eff])}kcal를 먹으면서 이 루틴을 하면 운동으로 일주일에 약 ${fmt(total)}kcal를 써요. `
      + (eff === 'lose' ? (cut >= 70 ? `식사만으로 일주일에 약 ${pace(cut)}kg씩 줄어드는 속도예요. ` : '먹는 양을 더 줄이기보다 움직임을 늘려 보세요. ') : eff === 'keep' ? '지금 체중을 지키면서 체력을 기르는 구성이에요. ' : `일주일에 약 ${pace(500)}kg씩 늘어나는 속도예요. `)
      + (eff === 'lose' && loss === 'fat' ? `근육을 지키려면 단백질을 하루 ${fmt(Math.min(w, 25 * (h / 100) ** 2) * 1.6)}g쯤 드세요. ` : '') + `${TIP[eff]}가 좋아요. ` + (busy ? '이미 많이 걷고 있어서 유산소 대신 회복 스트레칭을 넣었어요. ' : '') + '루틴을 꾸준히 하게 되면 내 몸에서 "따로 하는 운동"을 바꿔 주세요.';
    cur = { aim: Math.round(kcal[eff]), goal, eff, stop, days, place, warn: $('warn').textContent };
    renderPlan();
    renderParts();
    renderFood();

    // 걸음수 비교
    const vals = WALK.map((s) => bmr * factor(s)), max = Math.max(...vals);
    document.querySelectorAll('.col').forEach((c, i) => {
      c.querySelector('b').textContent = fmt(vals[i]);
      c.querySelector('i').style.height = vals[i] / max * 125 + 'px';
      c.classList.toggle('on', WALK[i] === steps);
      c.setAttribute('aria-pressed', WALK[i] === steps);
    });
  }

  // ---- 오늘 ----
  const recorded = (k) => { const d = st.days[k]; return !!d && (d.w.length > 0 || !!d.rest); };
  function streak() {
    const d = new Date(); d.setHours(12, 0, 0, 0);
    if (!recorded(keyOf(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (recorded(keyOf(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  let last = null, shown = todayKey(), calAt = null;
  const minutes = () => { const n = Number($('min').value); return n >= 1 && n <= 600 ? n : 0; };

  function renderToday(bmr, w, steps) {
    const k = todayKey(), d = st.days[k] || { w: [] };
    const auto = autoToday(), used = d.steps ?? auto ?? steps;
    const life = bmr * (factor(used, 0) - 1);
    const burn = d.w.reduce((a, x) => a + (twin(x, d.w) ? 0 : burnOf(x, w)), 0);
    const total = bmr + life + burn;
    last = { total, burn, w, items: d.w.filter((x) => !twin(x, d.w)) };
    $('tTotal').textContent = fmt(total);
    $('burnArt').innerHTML = d.w.length ? Art.oni('run') : d.rest ? Art.oni('sleep') : Art.oni('stand');
    $('tLead').textContent = d.steps == null && auto != null ? `지금까지 걸은 ${fmt(auto)}보 기준이에요. 더 걸으면 늘어나요.` : `오늘 ${fmt(used)}보를 걷는다고 보고 계산했어요.`;
    const seg = [['기초대사량', bmr], ['생활 활동', life], ['오늘 운동', burn]];
    $('parts3').innerHTML = seg.map(([n, v], i) => `<div><dt><i class="k${i + 1}"></i>${n}</dt><dd>${fmt(v)}</dd></div>`).join('');
    document.querySelectorAll('#stack i').forEach((e, i) => { e.style.width = seg[i][1] / total * 100 + '%'; });
    $('tStepSrc').textContent = auto != null ? '건강 앱 값' : '평균 걸음수';
    $('tSteps').placeholder = Math.round(auto ?? steps);
    if (document.activeElement !== $('tSteps')) $('tSteps').value = d.steps ?? '';

    $('list').innerHTML = d.w.map((x) => {
      const t = twin(x, d.w), n = sport(x.s)[0];
      const time = x.start ? new Date(x.start).toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' }) + ', ' : '';
      return `<div class="item">${Art.sport(x.s)}<div>${n}<small>${time}${Math.round(x.min)}분, ${x.hk ? '건강 앱' : POWER[x.i]}</small></div><strong>${t ? '-' : fmt(burnOf(x, w))}</strong><button type="button" data-del="${x.id}" aria-label="${n} 삭제">×</button></div>` +
        (t ? `<div class="dup">직접 입력한 ${sport(t.s)[0]} ${t.min}분과 같은 운동인가요?<br><button type="button" data-same="${x.id}">같아요</button><button type="button" data-diff="${x.id}">달라요</button></div>` : '');
    }).join('') || '<p class="hint">아직 기록한 운동이 없어요.</p>';

    $('food').hidden = burn < 20;
    const half = (v) => (Math.round(v * 2) / 2).toLocaleString('ko-KR');
    $('food').textContent = `운동으로 쓴 ${fmt(burn)}kcal는 ${burn >= RICE / 2 ? `밥 약 ${half(burn / RICE)}공기` : `바나나 약 ${half(Math.max(.5, burn / BANANA))}개`}만큼의 에너지예요.`;

    const s = picked('sport'), i = Number(picked('power')), met = SPORTS[s][2][i], m = minutes();
    $('metHint').textContent = `${SPORTS[s][0]}, ${POWER[i]}: ${SPORTS[s][3][i]} (MET ${met})`;
    $('add').disabled = !m;
    $('add').textContent = m ? `${SPORTS[s][0]} ${m}분 추가, 약 ${fmt(burnOf({ s, i, min: m }, w))}kcal` : '시간은 1~600분으로 입력하세요';
    $('rest').textContent = d.rest ? '쉬었어요 취소' : '오늘은 쉬었어요';
    $('rest').disabled = d.w.length > 0;
    renderCal();
    renderHealth();
  }

  function renderCal() {
    const n = streak(), now = new Date(), c = calAt || new Date(now.getFullYear(), now.getMonth(), 1);
    $('streak').textContent = n ? `${n}일째 기록 중이에요` : '오늘부터 기록을 시작해요';
    $('month').textContent = `${c.getFullYear()}년 ${c.getMonth() + 1}월`;
    $('next').disabled = c.getFullYear() === now.getFullYear() && c.getMonth() === now.getMonth();
    let out = [...'일월화수목금토'].map((x) => `<small>${x}</small>`).join('') + '<span></span>'.repeat(c.getDay());
    const days = new Date(c.getFullYear(), c.getMonth() + 1, 0).getDate();
    for (let i = 1; i <= days; i++) {
      const k = keyOf(new Date(c.getFullYear(), c.getMonth(), i)), d = st.days[k];
      const did = d && d.w.length, off = d && d.rest && !did;
      out += `<span class="${did ? 'did' : off ? 'off' : ''} ${k === todayKey() ? 'now' : ''}" aria-label="${i}일${did ? ', 운동함' : off ? ', 쉼' : ''}">${i}</span>`;
    }
    $('grid7').innerHTML = out;
  }
  const moveCal = (n) => { const now = new Date(), c = calAt || new Date(now.getFullYear(), now.getMonth(), 1); calAt = new Date(c.getFullYear(), c.getMonth() + n, 1); renderCal(); };
  $('prev').onclick = () => moveCal(-1);
  $('next').onclick = () => moveCal(1);

  function filterSports() {
    const q = $('find').value.replace(/\s/g, '').toLowerCase();
    document.querySelectorAll('[name=sport]').forEach((e) => {
      const [n, alias] = SPORTS[e.value];
      e.parentElement.hidden = !!q && !(n + alias).replace(/\s/g, '').toLowerCase().includes(q);
    });
  }
  $('find').addEventListener('input', () => {
    filterSports();
    const on = document.querySelector('[name=sport]:checked'), first = document.querySelector('#sports label:not([hidden]) input');
    if (on.parentElement.hidden && first) first.checked = true;
  });
  // 저장하고 다시 그리기. 건강 앱이 연결돼 있으면 겹친 걸음을 다시 계산한다
  const changed = (resync) => { save(); update(); if (resync) sync(); };
  $('addForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const min = minutes();
    if (!min) return;
    const x = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), s: picked('sport'), i: Number(picked('power')), min };
    if (st.h && $('start').value) {
      const [hh, mm] = $('start').value.split(':').map(Number), t = new Date();
      t.setHours(hh, mm, 0, 0);
      x.start = t.getTime();
    }
    const d = dayOf(todayKey());
    d.w.push(x);
    delete d.rest;
    $('start').value = '';
    changed(true);
  });
  $('list').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = dayOf(todayKey()), { del, same, diff } = b.dataset, x = d.w.find((v) => v.id === (del || same || diff));
    if (!x) return;
    if (del) {
      d.w = d.w.filter((v) => v !== x);
      if (x.hk) (d.hide ||= []).push(x.id);
    } else if (same) { const t = twin(x, d.w); d.w = d.w.filter((v) => v !== t); }
    else x.ok = true;
    changed(true);
  });
  $('rest').onclick = () => { const d = dayOf(todayKey()); if (d.rest) delete d.rest; else d.rest = true; changed(); };
  $('tSteps').addEventListener('input', () => {
    const v = $('tSteps').value.trim(), n = Number(v), d = dayOf(todayKey());
    if (v === '' || !(n >= 0 && n <= 200000)) delete d.steps; else d.steps = n;
  });
  $('wipe').onclick = () => {
    if (!confirm('입력한 정보와 음식, 운동 기록을 모두 지울까요? 되돌릴 수 없어요.')) return;
    localStorage.removeItem(KEY);
    location.reload();
  };

  // ---- 공유 카드 (신체 정보는 넣지 않는다) ----
  async function drawCard() {
    const c = document.createElement('canvas'), g = c.getContext('2d');
    c.width = 1080; c.height = 1920;
    const text = (t, x, y, size, color, fat, max = 920) => { g.fillStyle = color; g.font = fat ? `400 ${size}px 'Bagel Fat One', 'Pretendard Variable', 'Apple SD Gothic Neo', sans-serif` : `800 ${size}px 'Pretendard Variable', 'Apple SD Gothic Neo', sans-serif`; g.fillText(t, x, y, max); };
    const K = '#1d1a2b', now = new Date(), n = streak(), rows = last.items.slice(0, 4);
    g.fillStyle = '#7b5cff'; g.fillRect(0, 0, 1080, 1920);
    g.fillStyle = '#8be0a4'; g.beginPath(); g.ellipse(540, 1500, 900, 560, 0, 0, 7); g.rect(0, 1500, 1080, 420); g.fill();
    text(`${now.getMonth() + 1}월 ${now.getDate()}일`, 80, 210, 54, '#fff');
    text('오늘 하루 쓴 칼로리', 80, 310, 78, '#fff', true);
    text(fmt(last.total), 74, 570, 260, '#ffcf24', true);
    text('kcal', 84, 660, 64, '#fff');
    const pic = new Image(), m = last.items.length ? 'run' : dayOf(todayKey()).rest ? 'sleep' : 'cheer';
    pic.src = 'data:image/svg+xml,' + encodeURIComponent(Art.oni(m).replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="576" height="520"'));
    await pic.decode();
    g.drawImage(pic, 330, 690, 576, 520);
    const y0 = 1260, rh = 112;
    (rows.length ? rows : [null]).forEach((x, i) => {
      const y = y0 + i * rh;
      g.fillStyle = '#fff'; g.strokeStyle = K; g.lineWidth = 8; g.beginPath(); g.roundRect(80, y, 920, rh - 16, 32); g.fill(); g.stroke();
      if (!x) return text(m === 'sleep' ? '오늘은 푹 쉬었어요' : '오늘도 잘 움직였어요', 120, y + 64, 46, K);
      text(`${sport(x.s)[0]} ${Math.round(x.min)}분`, 120, y + 64, 46, K, false, 520);
      g.textAlign = 'right'; text(`${fmt(burnOf(x, last.w))} kcal`, 960, y + 64, 46, '#5a39e0'); g.textAlign = 'left';
    });
    if (last.items.length > 4) text(`그 밖에 ${last.items.length - 4}개 더`, 90, y0 + 4 * rh + 36, 40, K);
    if (n) { g.textAlign = 'right'; text(`${n}일째`, 1000, 1850, 64, K, true); g.textAlign = 'left'; }
    text('먹고뛰고', 80, 1850, 72, K, true);
    return c;
  }
  $('share').onclick = async () => {
    if (!last) return;
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
    const name = `먹고뛰고-${todayKey()}.png`;
    try {
      const c = await drawCard();
      if (native()) return await call('share', { image: c.toDataURL('image/png').split(',')[1] });
      const blob = await new Promise((r) => c.toBlob(r, 'image/png')), file = new File([blob], name, { type: 'image/png' });
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file] });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    } catch (e) { if (e.name !== 'AbortError') alert('공유 카드를 만들지 못했어요. 다시 눌러 주세요.'); }
  };

  // ---- 애플 건강 (iPhone 앱에서만, 읽기만) ----
  function native() { return !!window.Capacitor?.isNativePlatform?.(); }
  const call = (method, args = {}) => window.Capacitor.nativePromise('Health', method, args);
  let healthMsg = '', busySync = false, again = false;

  function renderHealth() {
    $('health').hidden = !native();
    $('startBox').hidden = $('startHint').hidden = !native() || !st.h;
    if (!native()) return;
    const h = st.h;
    $('health').innerHTML = !h
      ? `<b>걸음수와 운동을 자동으로 채울까요?</b><p class="hint">애플 건강에서 걸음수, 운동, 몸무게를 읽기만 해요. 기기 밖으로 보내지 않아요.</p><button type="button" class="btn" data-h="on">애플 건강 연결</button><p class="err">${healthMsg}</p>`
      : `<b>애플 건강과 연결됨</b><p class="hint">${h.last ? `마지막 동기화 ${new Date(h.last).toLocaleString('ko-KR', { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' })}. ` : '불러오는 중이에요. '}${h.last && h.steps == null && h.avg == null ? '걸음수 데이터가 없어서 직접 입력한 값으로 계산해요. 건강 앱 권한도 확인해 보세요.' : h.avg != null ? `최근 7일 평균 <span style="white-space:nowrap">${fmt(h.avg)}보</span>${h.manual ? ' (지금은 직접 고친 값을 써요)' : ''}.` : ''}</p><button type="button" class="link" data-h="sync">새로고침</button>${h.manual && h.avg != null ? '<button type="button" class="link" data-h="auto">7일 평균 쓰기</button>' : ''}<button type="button" class="link" data-h="off">연결 해제</button><p class="err">${healthMsg}</p>`;
  }
  $('health').addEventListener('click', async (e) => {
    const a = e.target.closest('[data-h]')?.dataset.h;
    if (!a) return;
    healthMsg = '';
    if (a === 'on') {
      try { await call('connect'); st.h = { wt: 0 }; changed(true); }
      catch { healthMsg = '연결하지 못했어요. 직접 입력해도 모두 쓸 수 있어요.'; renderHealth(); }
    } else if (a === 'sync') sync();
    else if (a === 'auto') { delete st.h.manual; changed(); }
    else {
      if (st.h.avg != null && !st.h.manual) $('steps').value = st.h.avg;
      st.h = null;
      for (const d of Object.values(st.days)) { d.w = d.w.filter((x) => !x.hk); delete d.hide; }
      keepForm();
      changed();
    }
  });

  // 겹치는 구간을 합쳐 같은 걸음을 두 번 빼지 않게 한다
  function merge(spans) {
    const out = [];
    for (const [a, b] of spans.sort((x, y) => x[0] - y[0])) {
      const p = out[out.length - 1];
      if (p && a <= p[1]) p[1] = Math.max(p[1], b); else out.push([a, b]);
    }
    return out;
  }
  async function sync() {
    if (!native() || !st.h) return;
    if (busySync) { again = true; return; }
    busySync = true;
    const h = st.h;
    try {
      const now = new Date(), dates = Array.from({ length: 8 }, (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - i));
      const { workouts } = await call('workouts', { start: dates[7].getTime(), end: now.getTime() });
      if (st.h !== h) return;
      for (const d0 of dates) {
        const k = keyOf(d0), old = st.days[k], got = workouts.filter((x) => keyOf(new Date(x.start)) === k && !old?.hide?.includes(x.id));
        if (!old && !got.length) continue;
        const d = dayOf(k), seen = new Map(d.w.filter((x) => x.hk).map((x) => [x.id, x]));
        d.w = [...d.w.filter((x) => !x.hk), ...got.map((x) => ({ id: x.id, hk: true, s: HK[x.type] || 'other', i: 1, min: x.minutes, start: x.start, end: x.end, ...(x.kcal > 0 && { kcal: x.kcal }), ...(seen.get(x.id)?.ok && { ok: true }) }))];
        if (d.w.length) delete d.rest;
      }
      const spans = merge(dates.flatMap((d0) => (st.days[keyOf(d0)]?.w || []).map(spanOf).filter(Boolean)).map((x) => [...x]));
      const ranges = [], owner = [];
      dates.forEach((d0, i) => {
        const a = d0.getTime(), b = i ? dates[i - 1].getTime() : now.getTime();
        ranges.push([a, b]); owner.push([i, 1]);
        for (const [s, e] of spans) { const x = Math.max(a, s), y = Math.min(b, e); if (y > x) { ranges.push([x, y]); owner.push([i, -1]); } }
      });
      const { sums } = await call('steps', { ranges });
      const { kg, time } = (await call('weight')) || {};
      if (st.h !== h) return;
      const net = Array(8).fill(null);
      owner.forEach(([i, sign], n) => { if (sums[n] >= 0) net[i] = (net[i] ?? 0) + sign * sums[n]; });
      const past = net.slice(1).filter((v) => v != null).map((v) => Math.max(0, v));
      h.day = keyOf(now);
      h.steps = net[0] == null ? null : Math.round(Math.max(0, net[0]));
      h.avg = past.length ? Math.round(past.reduce((a, b) => a + b) / past.length) : null;
      if (h.avg != null && !h.manual) $('steps').value = h.avg;
      if (kg && time > (h.wt || 0)) { $('weight').value = Math.round(kg * 10) / 10; h.wt = time; }
      h.last = Date.now();
      healthMsg = '';
      keepForm();
    } catch (e) { console.error('건강 동기화 실패', e); healthMsg = '건강 앱을 읽지 못했어요. 마지막 값이나 직접 입력한 값으로 계산해요.'; }
    finally { busySync = false; }
    changed();
    if (again) { again = false; sync(); }
  }


  // ---- 부위와 루틴 그림 ----
  const dow = () => (new Date().getDay() + 6) % 7;
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const TYPE = { power: ['gym', '근력 운동 날, 단백질 듬뿍'], cardio: ['run', '유산소 날, 탄수화물 든든히'], rest: ['yoga', '가벼운 날, 채소와 과일 듬뿍'] };
  const still = () => st.still ?? matchMedia('(prefers-reduced-motion: reduce)').matches;
  let toastT;
  function toast(t) { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 1800); }
  // 바뀐 내용이 없으면 다시 그리지 않아 누르던 것과 움직이던 그림을 지킨다
  const put = (id, html) => { const e = $(id); if (e._h !== html) { e._h = html; e.innerHTML = html; } };
  const weekHtml = (sel) => [...'월화수목금토일'].map((d, i) => `<button type="button" data-day="${i}" aria-pressed="${i === sel}" class="${i === dow() ? 'now' : ''}" aria-label="${d}요일, ${cur.days[i].name}">${d}${cur.days[i].key === 'R' ? Art.oni('sleep') : Art.sport(TYPE[cur.days[i].type][0])}</button>`).join('');

  function renderPlan() {
    const d = cur.days[pDay];
    put('pWeek', weekHtml(pDay));
    $('still').textContent = still() ? '그림 움직이기' : '그림 멈추기';
    const card = ([name, reps, part]) => {
      const [, n, sets] = reps.match(/^(.+)씩 (\d)세트$/) || [], hold = name.match(/\((\d+초)씩\)/);
      const right = sets ? `${hold ? hold[1] : n}<span role="img" aria-label="${sets}세트">${'<i></i>'.repeat(sets)}</span>` : `${d.min}분`;
      return `<div class="card movec">${Art.move(name, cur.place, !still())}<h3>${name.replace(/ \(\d+초씩\)/, '')}${part ? `<span class="tag">${part}</span>` : ''}<span>${right}</span></h3></div>`;
    };
    put('plan', (cur.stop ? `<p class="warn">${cur.warn}</p>` : '') + (d.key === 'R' ? `<div class="card restc">${Art.oni('sleep')}<h2>쉬는 날</h2></div>` : `<div class="dayhead"><h2>${d.name}</h2><b>${Art.flame()}${d.min}분, ${fmt(d.burn)}kcal</b></div>` + d.list.map(card).join('')));
  }
  function renderParts() {
    document.querySelectorAll('#partMode [data-mode]').forEach((e) => e.setAttribute('aria-pressed', e.dataset.mode === partMode));
    $('slimBox').hidden = partMode !== 'slim';
    $('strongBox').hidden = partMode !== 'strong';
    const slim = checked('slim'), strong = checked('strong');
    document.querySelectorAll('.part').forEach((e) => { e.classList.toggle('strong', strong.includes(e.dataset.part)); e.classList.toggle('slim', !$('slimBtn').hidden && slim.includes(e.dataset.part)); });
  }
  $('bodyArt').innerHTML = Art.body;
  $('bodyArt').addEventListener('click', (e) => {
    const p = e.target.dataset.part, box = p && document.querySelector(`[name=${partMode}][value=${p}]`);
    if (box) { box.checked = !box.checked; box.dispatchEvent(new Event('input', { bubbles: true })); }
  });
  $('partMode').addEventListener('click', (e) => { const m = e.target.dataset.mode; if (m) { partMode = m; renderParts(); } });
  $('pWeek').addEventListener('click', (e) => { const b = e.target.closest('[data-day]'); if (b) { pDay = Number(b.dataset.day); renderPlan(); } });
  $('still').onclick = () => { st.still = !still(); save(); renderPlan(); renderHome(); };

  // ---- 식단과 먹은 것 ----
  const NO = { m: ['우유', 'milk'], e: ['달걀', 'egg'], n: ['견과', 'nut'], w: ['밀', 'bread'], s: ['대두', 'tofu'], f: ['생선', 'fish'], c: ['새우, 게', 'shrimp'], p: ['돼지', 'meat'], b: ['소', 'meat'], k: ['닭', 'chicken'], v: ['채식', 'green'] };
  $('no').innerHTML = Object.entries(NO).map(([k, [n, ic]]) => `<label><input class="sr" type="checkbox" name="no" value="${k}"><span>${Art.food(ic)}${n}</span></label>`).join('');
  $('goalPick').innerHTML = Object.entries(GOALS).map(([k, [n]]) => `<button type="button" data-goal="${k}">${n}</button>`).join('');
  $('slots').innerHTML = SLOTS.map((n, i) => `<label><input class="sr" type="radio" name="slot" value="${i}"><span>${n}</span></label>`).join('');
  const nowSlot = () => { const h = new Date().getHours(); return h >= 4 && h < 10 ? 0 : h >= 10 && h < 15 ? 1 : h >= 17 && h < 22 ? 2 : 3; };
  document.querySelectorAll('[name=slot]')[nowSlot()].checked = true;
  const num = (q) => String(Math.round(q * 10) / 10);
  const foods = (k) => st.days[k]?.f || [];
  const eaten = (k) => foods(k).reduce((a, x) => a + x.k * x.q, 0);
  const entry = (n, q, m, pl) => { const x = FOOD[n]; return { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), n, q, m, k: x.kcal, c: x.c, p: x.p, t: x.f, ic: x.ic, ...(pl && { pl: 1 }) }; };
  const dateOf = (i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - dow() + i); return keyOf(d); };

  function planFor(i) {
    const key = dateOf(i), no = checked('no').join(''), type = cur.days[i].type, sig = [cur.aim, type, no].join('/');
    let p = st.plan[key];
    if (p?.sig !== sig || p.meals?.flat().some(([n]) => !FOOD[n])) {
      for (const k in st.plan) if (k < dateOf(0)) delete st.plan[k];
      p = st.plan[key] = { sig, meals: Planner.day(cur.aim, type, no, key + sig) };
      save();
    }
    return p;
  }
  const amount = (n, q) => FOOD[n].ic === 'rice' ? `${Art.food('rice')}${num(q)}공기` : FOOD[n].role === 'M' ? `${Art.hand}${num(Math.max(.5, Math.round(FOOD[n].g * q / 50) / 2))}` : `${num(q)}인분`;
  const taken = (slot) => foods(todayKey()).filter((x) => x.pl && x.m === slot);

  function renderMeal() {
    document.querySelectorAll('#goalPick [data-goal]').forEach((e) => e.setAttribute('aria-pressed', e.dataset.goal === cur.eff));
    $('mWarn').hidden = !cur.stop;
    $('mWarn').textContent = cur.warn;
    put('mWeek', weekHtml(mDay));
    const type = cur.days[mDay].type, p = planFor(mDay), today = mDay === dow();
    put('mKind', Art.sport(TYPE[type][0]) + `<h2>${fmt(cur.aim)}<small>kcal</small></h2><span>${TYPE[type][1]}</span>`);
    if (!p.meals) return put('meals', `<div class="card restc">${Art.oni('stand')}<h2>만들 수 있는 식단이 없어요</h2><p>못 먹는 음식을 하나만 빼 보세요.</p></div>`);
    put('meals', [0, 1, 3, 2].map((s) => {
      const ate = today ? taken(s) : [], items = ate.length ? ate.map((x) => [x.n, x.q]) : p.meals[s], kcal = ate.length ? ate.reduce((a, x) => a + x.k * x.q, 0) : Planner.kcalOf(items);
      const known = items.filter(([n]) => FOOD[n]);
      return `<div class="card mealc ${ate.length ? 'done' : ''}">${Art.plate(known.map(([n]) => FOOD[n].ic), `${SLOTS[s]}: ${known.map(([n]) => n).join(', ')}`)}<div><h3>${SLOTS[s]}<b>${fmt(kcal)}kcal</b></h3><ul>${known.map(([n, q]) => `<li>${n}<em>${amount(n, q)}</em></li>`).join('')}</ul></div><div class="two"><button type="button" class="btn ghost" data-swap="${s}" ${ate.length ? 'disabled' : ''}>다른 메뉴</button>${today ? `<button type="button" class="btn" data-ate="${s}">${ate.length ? '취소' : '먹었어요'}</button>` : ''}</div></div>`;
    }).join(''));
  }
  $('meals').addEventListener('click', (e) => {
    const { swap, ate } = e.target.closest('button')?.dataset || {}, p = cur && planFor(mDay);
    if (swap) {
      const m = Planner.swap(p.meals, Number(swap), cur.aim, cur.days[mDay].type, checked('no').join(''));
      if (m) p.meals[swap] = m; else toast('바꿀 메뉴가 없어요');
    } else if (ate) {
      const s = Number(ate), d = dayOf(todayKey());
      if (taken(s).length) d.f = d.f.filter((x) => !(x.pl && x.m === s));
      else { (d.f ||= []).push(...p.meals[s].map(([n, q]) => entry(n, q, s, true))); toast(`${SLOTS[s]} 기록했어요`); }
    } else return;
    changed();
  });
  $('goalPick').addEventListener('click', (e) => { const g = e.target.dataset.goal, x = g && document.querySelector(`[name=goal][value=${g}]`); if (x) { x.checked = true; x.dispatchEvent(new Event('input', { bubbles: true })); } });
  $('mWeek').addEventListener('click', (e) => { const b = e.target.closest('[data-day]'); if (b) { mDay = Number(b.dataset.day); renderMeal(); } });

  function renderLog() {
    const k = fDay || todayKey(), f = foods(k), e = eaten(k), left = cur.aim - e, d = new Date(k + 'T12:00');
    $('fDate').textContent = k === todayKey() ? '오늘' : `${d.getMonth() + 1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`;
    $('fNext').disabled = k === todayKey();
    put('fGauge', Art.gauge(e / cur.aim, `목표의 ${Math.round(e / cur.aim * 100)}퍼센트를 먹음`));
    put('fNums', [['먹은 양', e], ['목표', cur.aim], left >= 0 ? ['남은 양', left] : ['목표보다 더', -left]].map(([n, v]) => `<div><dt>${n}</dt><dd>${fmt(v)}</dd></div>`).join(''));
    const mac = ['c', 'p', 't'].map((x) => f.reduce((a, y) => a + (y[x] || 0) * y.q, 0));
    $('macroCard').hidden = !f.length;
    put('fPie', Art.pie([mac[0] * 4, mac[1] * 4, mac[2] * 9], '탄수화물, 단백질, 지방 비율'));
    put('fMacro', [['탄수화물', 'var(--y)'], ['단백질', 'var(--r)'], ['지방', 'var(--v)']].map(([n, c], i) => `<li><i style="background:${c}"></i>${n}<b>${fmt(mac[i])}g</b></li>`).join(''));
    put('fList', SLOTS.map((n, s) => {
      const it = f.filter((x) => x.m === s);
      return it.length ? `<h3>${n}<b>${fmt(it.reduce((a, x) => a + x.k * x.q, 0))}kcal</b></h3>` + it.map((x) => `<div class="item">${Art.food(x.ic)}<div>${esc(x.n)}<small>${fmt(x.k * x.q)}kcal${FOOD[x.n] ? `, ${fmt(FOOD[x.n].g * x.q)}${FOOD[x.n].ml ? 'mL' : 'g'}` : ''}</small></div><span class="qty"><button type="button" data-q="-.5" data-id="${x.id}" aria-label="${esc(x.n)} 줄이기" ${x.q <= .5 ? 'disabled' : ''}>−</button><b>${num(x.q)}</b><button type="button" data-q=".5" data-id="${x.id}" aria-label="${esc(x.n)} 늘리기">+</button></span><button type="button" data-rm="${x.id}" aria-label="${esc(x.n)} 삭제">×</button></div>`).join('') : '';
    }).join(''));
    renderTiles();
  }
  // 검색: 띄어 쓴 낱말이 모두 들어 있는 음식을 찾고, 정확히 같은 이름과 기본 음식을 앞에 둔다
  const flat = (t) => t.toLowerCase().replace(/[\s()·,_\-]/g, '');
  const INDEX = [...FOODS, ...MORE].map((x) => ({ x, n: flat(x.n), all: flat(x.n + (x.mk || '')) }));
  function findFoods(text, count) {
    const key = flat(text), q = ALIAS[key] || key, words = ALIAS[key] ? [q] : text.split(/\s+/).map(flat).filter(Boolean);
    const score = (i) => (i.n === q ? 100 : i.n.startsWith(q) ? 20 : i.n.endsWith(q) ? 12 : 0) + (i.x.cat ? 0 : 15) + Math.min(count[i.x.n] || 0, 10) * 6 - i.n.length * .3;
    const sort = (l) => l.sort((a, b) => score(b) - score(a)).map((i) => i.x);
    const hit = INDEX.filter((i) => i.all.includes(q) || i.all.includes(key) || words.every((w) => i.all.includes(w)));
    if (hit.length) return { list: sort(hit), near: false };
    // 없으면 두 글자씩 겹치는 정도로 비슷한 이름을 찾는다
    const bits = new Set(Array.from({ length: Math.max(0, q.length - 1) }, (_, i) => q.slice(i, i + 2)));
    const near = INDEX.map((i) => [i, [...bits].filter((t) => i.all.includes(t)).length]).filter(([, c]) => c && c >= bits.size * .5).sort((a, b) => b[1] - a[1] || score(b[0]) - score(a[0])).slice(0, 10);
    return { list: near.map(([i]) => i.x), near: true };
  }
  const unit = (x, q) => `${num(q)}${x.u || '인분'}`;
  let cat = '', rowMax = 30;
  put('fCats', [['', '자주 먹는 것'], ...Object.entries(CATS)].map(([k, n]) => `<label><input class="sr" type="radio" name="fcat" value="${k}" ${k ? '' : 'checked'}><span>${n}</span></label>`).join(''));
  $('fCats').addEventListener('click', (e) => { if (e.target.name !== 'fcat') return; cat = e.target.value; $('fFind').value = ''; more = false; rowMax = 30; renderTiles(); });
  function renderTiles() {
    const q = $('fFind').value.trim(), count = {};
    for (const d of Object.values(st.days)) for (const x of d.f || []) if (FOOD[x.n]) count[x.n] = (count[x.n] || 0) + 1;
    const rows = !!(q || cat);
    $('fTiles').className = rows ? 'found' : 'tiles';
    if (!rows) {
      const all = [...FOODS, ...MORE.filter((x) => count[x.n])].sort((a, b) => (count[b.n] || 0) - (count[a.n] || 0));
      put('fTiles', (more ? all : all.slice(0, 16)).map((x) => `<button type="button" data-food="${esc(x.n)}">${Art.food(x.ic)}${esc(x.n)}<small>${fmt(x.kcal)}</small></button>`).join(''));
      $('fMore').hidden = more;
      return;
    }
    const { list, near } = q ? findFoods(q, count) : { list: MORE.filter((x) => x.cat === cat).sort((a, b) => (count[b.n] || 0) - (count[a.n] || 0)), near: false };
    put('fTiles', (near ? `<p class="hint">${list.length ? `'${esc(q)}'와 비슷한 음식이에요.` : `'${esc(q)}'를 찾지 못했어요.`}</p>` : '') +
      list.slice(0, rowMax).map((x) => `<button type="button" data-food="${esc(x.n)}">${Art.food(x.ic)}<span>${esc(x.n)}<small>${x.mk ? esc(x.mk) + ', ' : ''}${unit(x, 1)} ${fmt(x.g)}${x.ml ? 'mL' : 'g'}</small></span><b>${fmt(x.kcal)}<small>kcal</small></b></button>`).join('') +
      (near ? `<button type="button" class="btn ghost" data-new>'${esc(q)}' 직접 추가</button>` : ''));
    $('fMore').hidden = list.length <= rowMax;
  }
  function moveDay(n) { const d = new Date((fDay || todayKey()) + 'T12:00'); d.setDate(d.getDate() + n); const k = keyOf(d); if (k <= todayKey()) { fDay = k === todayKey() ? null : k; if (cur) renderLog(); } }
  $('fPrev').onclick = () => moveDay(-1);
  $('fNext').onclick = () => moveDay(1);
  $('fMore').onclick = () => { if ($('fFind').value.trim() || cat) rowMax += 30; else more = true; renderTiles(); };
  $('fList').addEventListener('click', (e) => {
    const { q, id, rm } = e.target.closest('button')?.dataset || {}, d = st.days[fDay || todayKey()];
    if (rm) d.f = d.f.filter((x) => x.id !== rm);
    else if (q) { const x = d.f.find((v) => v.id === id); x.q = Math.min(20, Math.max(.5, x.q + Number(q))); }
    else return;
    changed();
  });
  const slotNow = () => Number(picked('slot'));
  let pick = null, from = null;
  const sum = () => { const x = FOOD[pick.n], q = pick.q, g = (v) => v == null ? '비공개' : fmt(v * q) + 'g'; return `<b>${fmt(x.kcal * q)}kcal</b><br><small>탄수화물 ${g(x.c)}, 단백질 ${g(x.p)}, 지방 ${g(x.f)}</small>`; };
  $('sheet').addEventListener('input', (e) => {
    if (e.target.id !== 'gram' || !pick) return;
    const x = FOOD[pick.n], v = Number(e.target.value), ok = v >= 1 && v <= 5000;
    $('sheet').querySelector('[data-a=ok]').disabled = !ok;
    if (!ok) return;
    pick.q = v / x.g;
    $('pUnit').textContent = unit(x, pick.q); $('pSum').innerHTML = sum();
    $('sheet').querySelector('[data-a="-"]').disabled = pick.q <= .5;
  });
  function drawSheet() {
    const x = FOOD[pick.n];
    $('sheet').innerHTML = `<div role="dialog" aria-modal="true" aria-label="${esc(pick.n)} 양 고르기">${Art.food(x.ic)}<h2>${esc(pick.n)}</h2>${x.mk ? `<p class="hint">${esc(x.mk)}</p>` : ''}<div class="amount"><button type="button" data-a="-" aria-label="줄이기" ${pick.q <= .5 ? 'disabled' : ''}>−</button><b id="pUnit">${unit(x, pick.q)}</b><button type="button" data-a="+" aria-label="늘리기">+</button></div><label class="gram"><input type="number" inputmode="numeric" id="gram" min="1" max="5000" value="${Math.round(x.g * pick.q)}" aria-label="먹은 양">${x.ml ? 'mL' : 'g'}</label><p id="pSum">${sum()}</p><div class="two"><button type="button" class="btn ghost" data-a="x">닫기</button><button type="button" class="btn" data-a="ok">${SLOTS[slotNow()]}에 추가</button></div></div>`;
  }
  const closeSheet = () => { $('sheet').hidden = true; pick = null; from?.focus({ preventScroll: true }); };
  $('fTiles').addEventListener('click', (e) => { if (e.target.closest('[data-new]')) { $('cName').value = $('fFind').value.trim().slice(0, 20); $('cKcal').focus(); return; } const b = e.target.closest('[data-food]'); if (!b) return; from = b; pick = { n: b.dataset.food, q: 1 }; drawSheet(); $('sheet').hidden = false; $('sheet').querySelector('[data-a=ok]').focus(); });
  $('sheet').addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (e.target === $('sheet') || a === 'x') return closeSheet();
    if (a === '+' || a === '-') { pick.q = Math.min(20, Math.max(.5, pick.q + (a === '+' ? .5 : -.5))); drawSheet(); $('sheet').querySelector(`[data-a="${a}"]`).focus(); }
    if (a === 'ok') { const x = entry(pick.n, pick.q, slotNow()); (dayOf(fDay || todayKey()).f ||= []).push(x); closeSheet(); changed(); toast(`${x.n} 추가했어요`); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pick) closeSheet(); });
  $('fCustom').addEventListener('submit', (e) => {
    e.preventDefault();
    const n = $('cName').value.trim(), k = Number($('cKcal').value);
    if (!n || !(k >= 1 && k <= 5000)) { $('cErr').textContent = !n ? '음식 이름을 입력하세요.' : '칼로리는 1~5,000으로 입력하세요.'; return; }
    $('cErr').textContent = $('cName').value = $('cKcal').value = '';
    (dayOf(fDay || todayKey()).f ||= []).push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), n, q: 1, m: slotNow(), k, ic: 'custom' });
    changed();
    toast(`${n} 추가했어요`);
  });

  // ---- 홈 ----
  function renderHome() {
    if (!cur) return;
    const k = todayKey(), e = eaten(k), left = cur.aim - e, d = st.days[k] || { w: [] }, plan = planFor(dow()), job = cur.days[dow()], restDay = job.key === 'R';
    put('hGauge', Art.gauge(e / cur.aim, `목표의 ${Math.round(e / cur.aim * 100)}퍼센트를 먹음`));
    $('hLeft').textContent = fmt(Math.abs(left));
    $('hLeftSub').textContent = left >= 0 ? 'kcal 더 먹을 수 있어요' : 'kcal 목표보다 더 먹었어요';
    const ate = (s) => foods(k).some((x) => x.m === s), n = streak();
    const stops = [['아침', 70, 62, '#meal', ate(0), 0], ['점심', 276, 88, '#meal', ate(1), 1], ['간식', 150, 190, '#meal', ate(3), 3], [restDay ? '쉬는 날' : '운동', 70, 298, '#move', d.w.length > 0 || !!d.rest || restDay, 'w'], ['저녁', 280, 330, '#meal', ate(2), 2]];
    // 지난 끼니에 머물지 않고 지금 시간 이후의 첫 할 일로 간다
    const hr = new Date().getHours(), from2 = hr < 10 ? 0 : hr < 15 ? 1 : hr < 17 ? 2 : 3, later = stops.findIndex((x, i) => i >= from2 && !x[4]), at = later >= 0 ? later : stops.findIndex((x) => !x[4]), { o, l, at: put2, colors: { K, Y, G } } = Art;
    const road = 'M70 62C170 40 250 50 276 88S220 170 150 190S40 240 70 298S200 372 280 330';
    put('map', `<svg viewBox="0 0 360 400" role="group" aria-label="오늘의 코스">${l(road, K, 42)}${l(road, '#fff', 31)}<path d="${road}" fill="none" stroke="#cfc8ea" stroke-width="4" stroke-dasharray="1 14" stroke-linecap="round"/>` + stops.map(([t, x, y, href, done, s], i) => {
      const ic = s === 'w' ? (restDay ? put2(0, -6, .5, Art.oniG('sleep')) : put2(0, -6, 1, Art.SPORT[TYPE[job.type][0]])) : put2(0, -6, .85, Art.FOOD[plan.meals ? FOOD[plan.meals[s][0][0]].ic : 'rice']);
      return `<a href="${href}" aria-label="${t}${done ? ', 완료' : i === at ? ', 지금 할 차례' : ''}"><g transform="translate(${x} ${y})"><ellipse cy="9" rx="44" ry="29" fill="${K}"/><ellipse rx="44" ry="29" fill="${i === at ? Y : done ? '#c9f5d5' : '#fff'}" stroke="${K}" stroke-width="5"/>${i === at ? '' : ic}${done ? `<circle cx="36" cy="-20" r="12" fill="${G}" stroke="#fff" stroke-width="3"/>${l('M31-20L35-16L42-24', '#fff', 3)}` : ''}<rect x="${-t.length * 10 - 8}" y="36" width="${t.length * 20 + 16}" height="26" rx="13" fill="#fff" stroke="${K}" stroke-width="3"/><text y="55" font-size="17" fill="${K}">${t}</text></g></a>`;
    }).join('') + (at >= 0 ? `<g transform="translate(${stops[at][1]} ${stops[at][2] - 36})" style="pointer-events:none"><g class="${still() ? '' : 'bob'}">${put2(0, 0, .72, Art.oniG('run'))}</g></g>` : `<g transform="translate(176 106)" style="pointer-events:none">${put2(0, 0, 1, Art.oniG('cheer'))}</g>`) + (n ? `<g transform="translate(318 196)">${put2(0, -8, 1.1, o('M1-20C3-9 15-4 15 7A15 15 0 0 1-15 7C-15 0-9-3-7-10-4-7-3-5-2-3 1-8 2-13 1-20Z', '#ff4d2e'))}<text y="38" font-size="18" fill="${K}">${n}일째</text></g>` : '') + '</svg>');
    const s = at < 0 ? null : stops[at][5], a = $('next1');
    if (s === null) { a.href = '#log'; put('next1', `<div>${Art.oni('cheer')}</div><div><h2>오늘 코스 완주!</h2></div>`); }
    else if (s === 'w') { a.href = '#move'; put('next1', `<div>${Art.move(job.list[0][0], cur.place, !still())}</div><div><h2>${job.name}</h2><p>${job.min}분, ${fmt(job.burn)}kcal</p></div>`); }
    else { a.href = '#meal'; put('next1', plan.meals ? `<div>${Art.plate(plan.meals[s].map(([x]) => FOOD[x].ic))}</div><div><h2>${SLOTS[s]}</h2><p>${fmt(Planner.kcalOf(plan.meals[s]))}kcal</p></div>` : `<div>${Art.oni('eat')}</div><div><h2>${SLOTS[s]}</h2></div>`); }
  }
  function renderFood() { renderHome(); renderMeal(); renderLog(); }
  for (const id of ['next1', 'map']) $(id).addEventListener('click', () => { pDay = mDay = dow(); if (cur) { renderPlan(); renderMeal(); } });

  // ---- 메뉴 이동 (주소의 # 뒤로 화면을 고른다) ----
  const TABS = [['home', '홈'], ['meal', '식단'], ['log', '기록'], ['move', '운동'], ['me', '내 몸']];
  $('tabs').innerHTML = TABS.map(([k, n]) => `<a href="#${k}">${Art.nav(k)}${n}</a>`).join('');
  function route() {
    const [name, sub = 'food'] = location.hash.slice(1).split('-'), v = TABS.some(([k]) => k === name) ? name : 'home';
    if (pick) closeSheet();
    document.querySelectorAll('.view').forEach((e) => { e.hidden = e.dataset.name !== v; });
    const mark = (e, on) => on ? e.setAttribute('aria-current', 'page') : e.removeAttribute('aria-current');
    document.querySelectorAll('#tabs a').forEach((e) => mark(e, e.hash === '#' + v));
    if (v === 'log') {
      const p = ['food', 'move', 'cal'].includes(sub) ? sub : 'food';
      document.querySelectorAll('[data-panel]').forEach((e) => { e.hidden = e.dataset.panel !== p; });
      document.querySelectorAll('.sub a').forEach((e) => mark(e, e.dataset.sub === p));
    }
    document.body.style.setProperty('--top', { home: 'var(--v)', meal: 'var(--p)', log: 'var(--y)', move: 'var(--v)', me: 'var(--s)' }[v]);
    scrollTo(0, 0);
  }
  addEventListener('hashchange', route);

  // ---- 처음 실행할 때 보여주는 그림 3장 ----
  const INTRO = [['재고', '내 몸에 맞는 칼로리', 'var(--v)', '#fff', Art.svg('-90 -60 180 150', Art.b(-46, 58, 92, 16, 6, '#1d1a2b') + Art.b(-18, 61, 36, 9, 3, '#fff', 0) + Art.oniG('stand'))], ['먹고', '매일 식단과 먹은 양', 'var(--p)', '#1d1a2b', Art.svg('-90 -60 190 150', Art.oniG('eat') + Art.at(70, 14, 1, Art.FOOD.rice))], ['뛰고', '나에게 맞는 운동', 'var(--y)', '#1d1a2b', Art.svg('-110 -60 200 150', Art.l('M-104-10H-74M-110 14H-82M-100 38H-72', '#1d1a2b', 6) + Art.oniG('run'))]];
  function intro(i = 0) {
    const [t, sub, bg, fg, pic] = INTRO[i], el = $('intro');
    el.hidden = false; el.style.background = bg; el.style.color = fg;
    $('tabs').inert = document.querySelector('main').inert = true;
    document.body.style.overflow = 'hidden';
    el.innerHTML = `<div class="pic"><h1>먹고뛰고</h1>${pic}<h2>${t}</h2><p>${sub}</p></div><div><div class="dots">${INTRO.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div><button type="button" class="btn">${i < 2 ? '다음' : '내 몸 입력하기'}</button>${i < 2 ? '<button type="button" class="skip">건너뛰기</button>' : ''}</div>`;
    el.querySelector('.btn').onclick = () => i < 2 ? intro(i + 1) : done();
    if (i < 2) el.querySelector('.skip').onclick = done;
    el.tabIndex = -1; el.focus({ preventScroll: true });
    function done() { st.seen = 1; save(); el.hidden = true; $('tabs').inert = document.querySelector('main').inert = false; document.body.style.overflow = ''; location.hash = 'me'; route(); }
  }
  $('again').onclick = () => intro();
  route();
  if (!st.seen) intro();

  // ---- 입력 저장과 복원 ----
  const FIELDS = ['age', 'height', 'weight', 'steps', 'formula', 'fat'], RADIOS = ['sex', 'job', 'ex', 'place', 'goal', 'loss'], CHECKS = ['slim', 'strong', 'no'];
  function keepForm() {
    for (const f of FIELDS) st.form[f] = $(f).value;
    for (const r of RADIOS) st.form[r] = picked(r);
    for (const c of CHECKS) st.form[c] = checked(c);
  }
  for (const f of FIELDS) if (st.form[f] != null) $(f).value = st.form[f];
  for (const r of RADIOS) document.querySelectorAll(`[name=${r}]`).forEach((e) => { if (st.form[r] != null) e.checked = e.value === st.form[r]; });
  for (const c of CHECKS) document.querySelectorAll(`[name=${c}]`).forEach((e) => { e.checked = (st.form[c] || []).includes(e.value); });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'fFind') { rowMax = 30; if (cur) renderTiles(); return; }
    if (e.target.id === 'gram' || e.target.name === 'fcat') return;
    if (['cName', 'cKcal'].includes(e.target.id)) return;
    if (e.target.name === 'job' && !(st.h && !st.h.manual && st.h.avg != null)) $('steps').value = JOBS[e.target.value][3];
    if (e.target.id === 'steps' && st.h) st.h.manual = true;
    keepForm();
    save();
    update();
  });
  $('cols').addEventListener('click', (e) => {
    const c = e.target.closest('.col');
    if (!c) return;
    $('steps').value = c.dataset.s;
    if (st.h) st.h.manual = true;
    keepForm();
    changed();
  });
  $('form').addEventListener('submit', (e) => e.preventDefault());

  // 자정이 지나거나 앱으로 돌아오면 새로 그린다
  const tick = () => { if (shown !== todayKey()) { shown = todayKey(); calAt = null; fDay = null; pDay = mDay = dow(); update(); sync(); } };
  setInterval(tick, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { tick(); update(); sync(); } });

  update();
  sync();
  if ('serviceWorker' in navigator && !native() && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
