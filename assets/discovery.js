/* Compact cinematic tools. No network or booking writes; canonical routes stay in project.js. */
(() => {
 'use strict';
 const photos = [
  { code:'DPS', place:'Bali', airport:'DPS / BALI', file:'bali.jpg', alt:'Pemandangan alam Bali', description:'Ruang untuk ritme pulau.' },
  { code:'LBJ', place:'Labuan Bajo', airport:'LBJ / FLORES', file:'labuan-bajo.jpg', alt:'Perbukitan dan laut di Labuan Bajo', description:'Tiga teluk. Ritme yang berbeda.' },
  { code:'SOQ', place:'Raja Ampat', airport:'SOQ / PAPUA BARAT', file:'raja-ampat.jpg', alt:'Gugusan pulau di Raja Ampat', description:'Gugusan pulau, sejauh mata memandang.' },
  { code:'LOP', place:'Lombok', airport:'LOP / LOMBOK', file:'lombok.webp', alt:'Gunung Rinjani dan lanskap Lombok', description:'Lanskap vulkanik di kaki Rinjani.' },
  { code:'TJQ', place:'Belitung', airport:'TJQ / BELITUNG', file:'belitung.webp', alt:'Pantai dan batu granit di Belitung', description:'Pantai tenang dan batu granit.' },
  { code:'BWX', place:'Banyuwangi', airport:'BWX / JAWA TIMUR', file:'banyuwangi.webp', alt:'Kawah Ijen di Banyuwangi', description:'Gerbang menuju birunya Kawah Ijen.' },
  { code:'TTE', place:'Ternate', airport:'TTE / MALUKU UTARA', file:'ternate.webp', alt:'Pulau vulkanik di Ternate', description:'Jejak kepulauan rempah.' },
  { code:'WNI', place:'Wakatobi', airport:'WNI / SULAWESI TENGGARA', file:'wakatobi.webp', alt:'Perairan jernih Kepulauan Wakatobi', description:'Kepulauan di jantung segitiga karang.' },
  { code:'PDG', place:'Padang', airport:'PDG / SUMATRA BARAT', file:'padang.webp', alt:'Atap gonjong rumah adat Minangkabau', description:'Dari Padang, telusuri dataran tinggi Minangkabau.' },
  { code:'MDC', place:'Manado', airport:'MDC / SULAWESI UTARA', file:'manado.webp', alt:'Penyu hijau di atas terumbu karang Bunaken', description:'Berenang bersama penyu di Bunaken.' },
  { code:'MLG', place:'Malang', airport:'MLG / JAWA TIMUR', file:'malang.webp', alt:'Puncak Gunung Bromo di atas kabut pagi', description:'Saksikan fajar di atas lautan pasir Bromo.' },
  { code:'PLM', place:'Palembang', airport:'PLM / SUMATRA SELATAN', file:'palembang.webp', alt:'Jembatan Ampera melintasi Sungai Musi', description:'Susuri Sungai Musi di bawah Jembatan Ampera.' },
  { code:'SRG', place:'Semarang', airport:'SRG / JAWA TENGAH', file:'semarang.webp', alt:'Menara kembar Lawang Sewu di Semarang', description:'Jelajahi lorong-lorong panjang Lawang Sewu.' }
 ];
 let current = 1;
 const t = value => window.NusaWingLocale?.translate(value) || value;
 function selectGalleryPhoto(index) {
  if (!Number.isInteger(index) || !photos[index]) return;
  current = index;
  const photo=photos[index],image=document.getElementById('gallery-image');
  image.src=`/assets/${photo.file}`;image.alt=t(photo.alt);
  document.getElementById('gallery-place').textContent=photo.place;
  document.getElementById('gallery-airport').textContent=photo.airport;
  document.getElementById('gallery-description').textContent=t(photo.description);
  syncFavorite();
 }
 function syncFavorite(){document.getElementById('gallery-save')?.setAttribute('aria-pressed',String(state.favoriteDestinations.includes(photos[current].code)));}
 const gallery = document.getElementById('gallery-modal');
 const strip = document.querySelector('.scene-photo-strip');
 const track = strip?.querySelector('.scene-photo-track');
 if (track) {
  const copy = track.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  // Keep the repeated cards tappable without repeating keyboard stops.
  copy.querySelectorAll('button').forEach(button => button.tabIndex = -1);
  track.after(copy);
 }
 function stepPhoto(delta) {
  selectGalleryPhoto((current + delta + photos.length) % photos.length);
 }
 document.getElementById('gallery-prev').addEventListener('click', () => stepPhoto(-1));
 document.getElementById('gallery-next').addEventListener('click', () => stepPhoto(1));
 gallery.addEventListener('keydown', event => {
  if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  stepPhoto(event.key === 'ArrowRight' ? 1 : -1);
 });
 let swipe;
 gallery.addEventListener('touchstart', event => {
  swipe = event.touches.length === 1 && !event.target.closest('button') && event.target.closest('.gallery-content')
   ? event.touches[0] : null;
 }, { passive: true });
 gallery.addEventListener('touchcancel', () => { swipe = null; });
 gallery.addEventListener('touchend', event => {
  if (!swipe) return;
  const dx = event.changedTouches[0].clientX - swipe.clientX;
  const dy = event.changedTouches[0].clientY - swipe.clientY;
  swipe = null;
  if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) stepPhoto(dx < 0 ? 1 : -1);
 }, { passive: true });
 window.selectGalleryPhoto=selectGalleryPhoto;
 window.openTripGallery=(index=1)=>{selectGalleryPhoto(index);openModal('gallery-modal');lucide.createIcons();};
 window.openExploreMenu=()=>{renderTravelTools();openModal('explore-modal');lucide.createIcons();};
 window.navigateExplore=tab=>{closeModal('explore-modal');switchMainTab(tab);};
 window.searchGalleryRoute=()=>{closeModal('gallery-modal');closeModal('explore-modal');exploreDestination(photos[current].code);};
 window.saveGalleryDestination=()=>{toggleFavoriteDestination(photos[current].code);syncFavorite();};
 // Recent/favorite routes remain the original live controls, now in a floating menu.
 document.getElementById('explore-modal').addEventListener('click',event=>{
  if(event.target.closest('.route-chip'))closeModal('explore-modal');
 });
 window.addEventListener('nusawing:languagechange',()=>selectGalleryPhoto(current));
})();
