/* Compact cinematic tools. No network or booking writes; canonical routes stay in project.js. */
(() => {
 'use strict';
 const photos = [
  { code:'DPS', place:'Bali', airport:'DPS / BALI', file:'bali.jpg', alt:'Pemandangan alam Bali', description:'Ruang untuk ritme pulau.' },
  { code:'LBJ', place:'Labuan Bajo', airport:'LBJ / FLORES', file:'labuan-bajo.jpg', alt:'Perbukitan dan laut di Labuan Bajo', description:'Tiga teluk. Ritme yang berbeda.' },
  { code:'SOQ', place:'Raja Ampat', airport:'SOQ / PAPUA BARAT', file:'raja-ampat.jpg', alt:'Gugusan pulau di Raja Ampat', description:'Gugusan pulau, sejauh mata memandang.' }
 ];
 let current = 1;
 const t = value => window.NusaWingLocale?.translate(value) || value;
 function selectGalleryPhoto(index) {
  if (!Number.isInteger(index) || !photos[index]) return;
  current = index;
  const photo=photos[index],image=document.getElementById('gallery-image');
  image.src=`/assets/${photo.file}`;image.alt=t(photo.alt);
  const number = value => String(value).padStart(2, '0');
  document.getElementById('gallery-counter').textContent = `${number(index + 1)} / ${number(photos.length)}`;
  document.getElementById('gallery-place').textContent=photo.place;
  document.getElementById('gallery-airport').textContent=photo.airport;
  document.getElementById('gallery-description').textContent=t(photo.description);
  document.querySelectorAll('[data-gallery-index]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.galleryIndex)===index)));
  syncFavorite();
 }
 function syncFavorite(){document.getElementById('gallery-save')?.setAttribute('aria-pressed',String(state.favoriteDestinations.includes(photos[current].code)));}
 const gallery = document.getElementById('gallery-modal');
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
  if (event.target.hasAttribute('data-gallery-index')) {
   gallery.querySelector('[data-gallery-index][aria-pressed="true"]').focus();
  }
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
