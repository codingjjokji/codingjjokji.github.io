// 방문 수 세기 (구글 애널리틱스). 공개 사이트에서만 켜고, 키·몸무게·음식·운동 기록은 보내지 않는다
{
  const ID = 'G-HLZF0C2SCN', KEY = 'bmr.stat', box = document.getElementById('statNote'), btn = document.getElementById('statBtn');
  const site = location.hostname === 'hyeonseob040930.github.io';
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  // 유럽 방문자와 브라우저에서 추적 거부를 켠 방문자는 세지 않는다
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  const skip = /^(Europe\/|Atlantic\/(Azores|Canary|Faroe|Madeira|Reykjavik))/.test(zone) || navigator.globalPrivacyControl || navigator.doNotTrack === '1';
  let loaded = false;
  function start() {
    window['ga-disable-' + ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_domain: 'none', cookie_path: '/bmr-calculator/', cookie_expires: 31536000, page_location: location.origin + location.pathname + location.search });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.append(s);
  }
  function stop() {
    window['ga-disable-' + ID] = true;
    for (const c of document.cookie.split('; ')) { const n = c.split('=')[0]; if (/^_ga/.test(n)) for (const p of ['/', '/bmr-calculator', '/bmr-calculator/']) for (const d of ['', `; domain=${location.hostname}`]) document.cookie = `${n}=; Max-Age=0; path=${p}${d}`; }
  }
  function draw() { btn.textContent = read() === 'off' ? '방문 집계 켜기' : '방문 집계 끄기'; }
  if (site) {
    box.hidden = false;
    btn.hidden = skip;
    draw();
    btn.onclick = () => {
      const off = read() !== 'off';
      try { localStorage.setItem(KEY, off ? 'off' : 'on'); } catch {}
      if (off) stop(); else start();
      draw();
    };
    if (!skip && read() !== 'off') start();
  }
}
