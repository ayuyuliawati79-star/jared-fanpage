// Musik tetap menyala antarhalaman, berhenti sementara saat video diputar
(() => {
  let musik = document.getElementById('music');
  if (!musik) {
    musik = new Audio('aboutyou.mp3');
    musik.id = 'music';
    musik.loop = true;
    document.body.appendChild(musik);
  }

  const baca = k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  const tulis = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} };
  let karenaVideo = false;

  const mulai = () => musik.play().catch(() => {
    // Browser memblokir putar otomatis: lanjutkan saat halaman diklik
    document.addEventListener('click', e => {
      if (!karenaVideo && !e.target.closest('button')) musik.play().catch(() => {});
    }, { once: true });
  });

  musik.currentTime = Number(baca('posisiMusik')) || 0;
  musik.addEventListener('play', () => tulis('musikNyala', '1'));
  musik.addEventListener('pause', () => { if (!karenaVideo) tulis('musikNyala', '0'); });
  addEventListener('pagehide', () => tulis('posisiMusik', musik.currentTime));
  if (baca('musikNyala') === '1') mulai();

  function videoMain() {
    if (!musik.paused) { karenaVideo = true; musik.pause(); }
  }
  function videoBerhenti() {
    if (karenaVideo) { karenaVideo = false; mulai(); }
  }

  // Video biasa (mp4)
  document.querySelectorAll('video').forEach(v => {
    v.addEventListener('play', videoMain);
    v.addEventListener('pause', videoBerhenti);
  });

  // Video YouTube
  const bingkai = [...document.querySelectorAll('iframe[src*="youtube"]')];
  if (!bingkai.length) return;
  bingkai.forEach(f => {
    const alamat = new URL(f.src);
    alamat.searchParams.set('enablejsapi', '1');
    f.src = alamat.href;
  });
  window.onYouTubeIframeAPIReady = () => bingkai.forEach(f => new YT.Player(f, {
    events: {
      onStateChange: e => {
        if (e.data === YT.PlayerState.PLAYING) videoMain();
        if (e.data === YT.PlayerState.PAUSED || e.data === YT.PlayerState.ENDED) videoBerhenti();
      }
    }
  }));
  const api = document.createElement('script');
  api.src = 'https://www.youtube.com/iframe_api';
  document.body.appendChild(api);
})();
