// Menu menempel di atas + foto gallery bisa diperbesar
(() => {
  const gaya = document.createElement('style');
  gaya.textContent = `
    header { position: sticky; z-index: 100; }
    #pesan { scroll-margin-top: 90px; }
    .gallery img { cursor: zoom-in; }
    #zoom { margin: auto; padding: 16px; border: 0; border-radius: 20px; background: #0f172a; text-align: center; max-width: 95vw; }
    #zoom::backdrop { background: rgba(0,0,0,.85); }
    #zoom img { display: block; margin: 0 auto 12px; max-width: 100%; max-height: 75vh; border-radius: 12px; }
    #zoom button { margin: 4px; padding: 10px 16px; }`;
  document.head.appendChild(gaya);

  // Judul ikut tergulir, hanya menu yang tertinggal di atas
  const header = document.querySelector('header');
  const nav = header.querySelector('nav');
  const atur = () => { header.style.top = -(nav.offsetTop - 15) + 'px'; header.style.paddingBottom = '15px'; };
  atur();
  addEventListener('resize', atur);

  const foto = [...document.querySelectorAll('.gallery img')];
  if (!foto.length) return;

  const zoom = document.createElement('dialog');
  zoom.id = 'zoom';
  zoom.innerHTML = '<img alt=""><button type="button">◀ Sebelumnya</button><button type="button">✖ Tutup</button><button type="button">Berikutnya ▶</button>';
  document.body.appendChild(zoom);
  const besar = zoom.querySelector('img');
  const [mundur, tutup, maju] = zoom.querySelectorAll('button');
  let posisi = 0;
  const tampil = i => {
    posisi = (i + foto.length) % foto.length;
    besar.src = foto[posisi].src;
    besar.alt = foto[posisi].alt;
  };

  foto.forEach((f, i) => f.addEventListener('click', () => { tampil(i); zoom.showModal(); }));
  mundur.onclick = () => tampil(posisi - 1);
  maju.onclick = () => tampil(posisi + 1);
  tutup.onclick = () => zoom.close();
  zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });
  zoom.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') tampil(posisi - 1);
    if (e.key === 'ArrowRight') tampil(posisi + 1);
  });
})();
