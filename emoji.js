// Emoji berterbangan dari bawah ke atas
(() => {
  const emoji = ['💙', '✨', '⚽', '⭐', '🎵', '📸'];
  const wadah = document.createElement('div');
  wadah.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:999';
  document.body.appendChild(wadah);

  function terbang() {
    if (document.hidden) return;
    const e = document.createElement('span');
    e.textContent = emoji[Math.floor(Math.random() * emoji.length)];
    e.style.cssText = `position:absolute;top:100%;left:${Math.random() * 95}%;font-size:${18 + Math.random() * 22}px`;
    wadah.appendChild(e);
    const geser = Math.random() * 120 - 60;
    e.animate([
      { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${geser}px, -110vh) rotate(${geser * 4}deg)`, opacity: 0 }
    ], { duration: 4000 + Math.random() * 3000, easing: 'linear' }).onfinish = () => e.remove();
  }

  setInterval(terbang, 350);
})();
