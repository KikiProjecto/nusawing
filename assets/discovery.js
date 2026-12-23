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
  document.getElementById('gallery-place').textContent=photo.place;
  document.getElementById('gallery-airport').textContent=photo.airport;
  document.getElementById('gallery-description').textContent=t(photo.description);
  document.querySelectorAll('[data-gallery-index]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.galleryIndex)===index)));
  syncFavorite();
 }
 function syncFavorite(){document.getElementById('gallery-save')?.setAttribute('aria-pressed',String(state.favoriteDestinations.includes(photos[current].code)));}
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
