const header=document.querySelector('header')
addEventListener('scroll',()=>header.querySelector('section').classList.toggle('the7-e-sticky-effects',scrollY>50))
document.querySelectorAll('.elementor-menu-toggle').forEach(button=>{
 button.onclick=()=>{
 const active=button.classList.toggle('elementor-active')
 button.setAttribute('aria-expanded',active)
 button.nextElementSibling.setAttribute('aria-hidden',!active)
 }
})
document.querySelectorAll('.elementor-gallery-item').forEach(link=>{
 const img=new Image()
 img.src=link.href
 img.alt=link.dataset.elementorLightboxTitle||''
 link.replaceChildren(img)
})
document.querySelectorAll('.elementor-tab-title').forEach(button=>{
 function toggle(open){
 button.classList.toggle('elementor-active',open)
 button.setAttribute('aria-expanded',open)
 button.nextElementSibling.style.display=open?'block':'none'
 }
 toggle(button.classList.contains('active-default'))
 button.onclick=e=>{e.preventDefault();toggle(!button.classList.contains('elementor-active'))}
})
document.querySelectorAll('.elementor-widget-gallery').forEach(widget=>{
 const settings=JSON.parse(widget.dataset.settings)
 const grid=widget.querySelector('.elementor-gallery__container')
 if(!grid)return
 grid.classList.toggle('photos',settings.gallery_layout==='grid')
 function arrange(){
  const suffix=innerWidth<=767?'_mobile':innerWidth<=1024?'_tablet':''
  grid.style.gridTemplateColumns='repeat('+(settings['columns'+suffix]||settings.columns)+',1fr)'
  grid.style.gap=(settings['gap'+suffix]||settings.gap).size+'px'
 }
 arrange()
 addEventListener('resize',arrange)
})
document.querySelectorAll('.elementor-menu-toggle,.elementor-tab-title').forEach(el=>{
 el.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}
 }
})
document.querySelectorAll('.e-parent').forEach(el=>el.classList.add('e-lazyloaded'))
