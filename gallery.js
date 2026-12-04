document.addEventListener('DOMContentLoaded',()=>{
 const dialog=document.createElement('dialog');dialog.className='site-lightbox';dialog.setAttribute('aria-label','Enlarged work sample');dialog.innerHTML='<div class="lightbox-inner"><button class="lightbox-close" type="button">Close ✕</button><img alt=""><span class="lightbox-caption"></span></div>';document.body.appendChild(dialog);
 const close=()=>dialog.close();dialog.querySelector('.lightbox-close').addEventListener('click',close);dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
 document.querySelectorAll('[data-gallery]').forEach(gallery=>{
  const slides=[...gallery.querySelectorAll('.gallery-slide')],thumbs=[...gallery.querySelectorAll('[data-go]')],counter=gallery.querySelector('.gallery-count');let active=0;
  const show=i=>{active=(i+slides.length)%slides.length;slides.forEach((el,j)=>el.hidden=j!==active);thumbs.forEach((el,j)=>{el.classList.toggle('active',j===active);el.setAttribute('aria-current',j===active?'true':'false')});counter.textContent=`${active+1} / ${slides.length}`};
  gallery.querySelector('[data-prev]').addEventListener('click',()=>show(active-1));gallery.querySelector('[data-next]').addEventListener('click',()=>show(active+1));thumbs.forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.go))));
  gallery.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){show(active-1);e.preventDefault()}else if(e.key==='ArrowRight'){show(active+1);e.preventDefault()}});
  gallery.querySelectorAll('[data-zoom-img]').forEach(btn=>btn.addEventListener('click',()=>{const img=dialog.querySelector('img');img.src=btn.dataset.zoomImg;img.alt=btn.querySelector('img').alt;dialog.querySelector('.lightbox-caption').textContent=btn.dataset.zoomCaption;dialog.showModal()}));
  show(0);
 });
});
