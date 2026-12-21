'use strict'
const $ = (selector, base = document) => base.querySelector(selector)
const $$ = (selector, base = document) => [...base.querySelectorAll(selector)]
const pad = number => String(number).padStart(2, '0')
const price = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const arrow = '<svg class="icon"><use href="#up"/></svg>'
const descriptions = {
  horizonte: 'Cabana nas colinas sob o sol baixo',
  copa: 'Cabana triangular entre árvores altas',
  janela: 'Quarto de madeira com vista para a mata',
  cama: 'Cama de casal junto à janela da cabana',
  sala: 'Poltronas em uma sala revestida de madeira',
  estar: 'Sala iluminada sob o telhado inclinado',
  lenha: 'Cabana com chaminé na beira do bosque',
  luz: 'Luz quente sobre os travesseiros',
  lareira: 'Lareira junto à pequena cozinha de madeira',
  cafe: 'Café e pães sobre a mesa',
  vale: 'Vale coberto por névoa',
  fogo: 'Fogueira ao ar livre',
  trilha: 'Luz da manhã entre as árvores na encosta',
  serra: 'Nuvens e montanhas no horizonte'
}
function photo(name, sizes = '100vw', lazy = false) {
  const image = new Image()
  image.alt = descriptions[name]
  image.dataset.id = name
  if (lazy) image.loading = 'lazy'
  image.sizes = sizes
  image.srcset = [960,1920,3840].map(w => 'assets/' + name + w + '.webp ' + w + 'w').join(',')
  image.src = 'assets/' + name + '1920.webp'
  return image
}
$$('[data-photo]').forEach(node => {
  const size = node.classList.contains('hills') ? '100vw' : '(max-width:680px) 95vw, 45vw'
  node.append(photo(node.dataset.photo, size, true))
})
const topbar = $('#top')
const toggle = $('.toggle')
function menu(open) {
  topbar.classList.toggle('menu', open)
  toggle.setAttribute('aria-expanded', open)
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu')
}
toggle.onclick = () => menu(!topbar.classList.contains('menu'))
$$('#top a').forEach(a => a.onclick = () => menu(false))
window.addEventListener('resize', () => { if (innerWidth > 880) menu(false) })
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const reveal = new IntersectionObserver(entries => {
  for(const item of entries) if(item.isIntersecting) {
    item.target.classList.add('seen')
    reveal.unobserve(item.target)
  }
}, {rootMargin:'0px 0px -5% 0px'})
$$('.reveal').forEach(node => reveal.observe(node))
document.documentElement.classList.add('js')
const hero = $('.hero')
const moving = $$('[data-speed]')
const links = $$('#nav a').map(link => [link,$(link.hash)])
let frame
function scrollEffect() {
  frame = null
  const y = Math.max(0,scrollY)
  topbar.classList.toggle('solid', y>72)
  if(y>70) topbar.style.animation='none'
  for(const [a,section] of links) {
    const pos=section.getBoundingClientRect()
    a.classList.toggle('active',pos.top<=120 && pos.bottom>120)
  }
  if(reduce.matches) return
  if(y<=hero.offsetHeight+100) {
    hero.style.setProperty('--drift', y*.29+'px')
    hero.style.setProperty('--lift', -y*.14+'px')
    hero.style.setProperty('--fade', Math.max(0,1-y/(hero.offsetHeight*.68)))
  }
  for(const el of moving) {
    const rect=el.getBoundingClientRect()
    const offset=(innerHeight/2-rect.top-rect.height/2)*el.dataset.speed
    const limit=rect.height*.14
    if(rect.bottom>=0 && rect.top<innerHeight) el.style.setProperty('--y', Math.min(limit,Math.max(-limit,offset))+'px')
  }
}
function schedule(){if(!frame) frame=requestAnimationFrame(scrollEffect)}
window.addEventListener('scroll',schedule,{passive:true})
window.addEventListener('resize',schedule)
scrollEffect()

// Uma troca por clique, seta ou gesto. A imagem anterior permanece durante o carregamento.
function carousel(root, step) {
  $('.prev',root).onclick=()=>step(-1)
  $('.next',root).onclick=()=>step(1)
  let x, y
  root.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
  root.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-x
    if(Math.abs(dx)>60 && Math.abs(dx)>1.4*Math.abs(e.changedTouches[0].clientY-y)) step(dx<0?1:-1)
  },{passive:true})
}
const slides = ['horizonte','janela','copa','vale']
let scene = 0, requestId = 0
function changeScene(step){
  scene=(scene+step+slides.length)%slides.length
  const id=++requestId
  const node=photo(slides[scene],'(max-aspect-ratio: 3/2) 145svh, 100vw')
  node.onload=()=>{
    if(id!==requestId) return
    const old=$$('#slides img')
    node.classList.add('enter')
    $('#slides').append(node)
    $('#slideNum').textContent=pad(scene+1)
    $('.track').style.setProperty('--step',scene*100+'%')
    setTimeout(()=>old.forEach(el=>el.remove()),reduce.matches?0:1150)
  }
}
carousel(hero,changeScene)
const audio=$('#audio')
const sound=$('#som')
audio.volume=.48
sound.onclick=async()=>{
  if(!audio.paused) return audio.pause()
  try {await audio.play()} catch { $('span:last-child',sound).textContent='Tentar áudio' }
}
for(const event of ['play','pause']) audio.addEventListener(event,()=>{
  sound.setAttribute('aria-pressed',!audio.paused)
  $('span:last-child',sound).textContent=audio.paused?'Som ambiente':'Pausar som'
})

const cabins=[
  {name:'Horizonte',area:52,feature:'Vista para o vale',rate:890,photos:['cama','horizonte','sala'],
   text:'A janela do quarto dá para o nascente. Da cama, você vê a neblina se desfazer sobre o vale enquanto o café chega à varanda.'},
  {name:'Copa',area:46,feature:'Varanda na mata',rate:790,photos:['copa','janela','estar'],
   text:'A varanda fica na altura dos galhos. Por trás da fachada de vidro, dá pra acompanhar o movimento dos pássaros até nos dias de chuva.'},
  {name:'Lenha',area:42,feature:'Lareira a lenha',rate:720,photos:['lareira','lenha','luz'],
   text:'No fim da trilha, uma clareira só sua. A cozinha e a lareira dividem o mesmo espaço, e a primeira cesta de lenha fica por nossa conta.'}
]
// Três pequenas gravuras inspiradas nos perfis das cabanas.
const elevations = [
  'M30 49V30L43 9H84L98 31H56L43 9M56 31V49M94 31V49M27 31L43 6H85L101 31M44 49V32H36V49M42 21V26H46V21ZM63 36H73V44H63ZM79 36H89V44H79ZM68 36V44M84 36V44M67 7V1H72V7M48 13L57 28M53 13L62 28M58 13L67 28M63 13L72 28M68 13L77 28M73 13L82 28M78 13L87 28M83 13L92 28M30 40H36M45 40H55M30 44H36M45 44H55M30 36H36M45 36H55',
  'M30 46L57 2L84 46M35 45L57 9L79 45M57 2H77L105 46H84M57 10V45M46 27H68M43 33H72M50 28V45M64 28V45M28 46H107M31 46V50M80 46V50M102 46V50M63 6L85 42M68 6L90 42M73 6L95 42M78 6L100 42M28 46V37H83V46M37 37V46M46 37V46M55 37V46M64 37V46M73 37V46',
  'M26 31L49 11H80L105 31H71L49 11M31 28V49H101V31M68 29V49M35 30H68M37 30V49M52 30V49M32 41H67M76 36H84V45H76ZM89 36H96V45H89ZM55 13L72 28M61 13L78 28M67 13L84 28M73 13L90 28M79 13L96 28M37 26H64M41 22H60M45 18H55M41 41V49M46 41V49M57 41V49M62 41V49M74 10V5H79V10M75 3C75 -2 83 5 83 -2'
]
function engraving(index){
  return `<svg aria-hidden="true" class="etching" viewBox="0 -3 144 58" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round">
   <path d="M1 51Q26 48 57 50T143 49M26 53H62M83 53H109"/>
   <path d="${elevations[index]}"/>
   <g stroke-width="1">
    <path d="M115 50V6M115 10L110 20L115 17L121 21L115 9M113 19L107 29L115 25L123 30L117 20M111 28L104 40L115 35L125 40L119 28M127 50V22M126 26L122 33L127 31L132 34L127 24M129 33L135 44L127 40L123 43M13 50V24M13 24L8 36L13 32L19 36L13 24M10 35L5 44L13 40L22 45L16 35"/>
    <path d="M22 48L19 45M22 48L23 43M108 48L105 45M108 48L109 43M132 49L136 45"/>
   </g></svg>`
}
let room=0, picture=0
const gallery=$('#gallery')
function updatePictures(step=0){
  const c=cabins[room]
  picture=(picture+step+c.photos.length)%c.photos.length
  const img=photo(c.photos[picture],'(max-width:880px) 95vw,55vw')
  const container=$('.roompic')
  container.dataset.requested=img.dataset.id
  if($('img:last-of-type',container)?.dataset.id !== img.dataset.id) {
    img.onload=()=>{
      if(container.dataset.requested !== img.dataset.id) return
      const before=$$('img',container)
      container.insertBefore(img,$('#openphoto'))
      setTimeout(()=>before.forEach(photo=>photo.remove()),reduce.matches?0:700)
    }
  }
  $('#roomNum').textContent=pad(picture+1)+' / '+pad(c.photos.length)
  if(gallery.open){
    $('.bigpic').replaceChildren(photo(c.photos[picture]))
    $('#caption').textContent=c.name+' · '+(picture+1)+' / '+c.photos.length
  }
}
function roomView(index){
  room=index
  picture=0
  const c=cabins[index]
  $$('#tabs button').forEach((el,i)=>el.setAttribute('aria-pressed',i===index))
  $('#roomtext').innerHTML=`<div>
    ${engraving(index)}
    <h3>${c.name}</h3>
    <div class="facts"><span>${c.area} m²</span><span>2 adultos</span><span>${c.feature}</span></div>
    <p>${c.text}</p>
    <div class="stay">
      <div class="price"><strong>${price(c.rate)}</strong> por noite</div>
      <button class="pill" aria-label="Ver datas da cabana ${c.name}">Ver datas ${arrow}</button>
    </div>
  </div>`
  $('#roomtext button').onclick=()=>openBooking(index)
  updatePictures()
}
cabins.forEach((item,i)=>{
  const tab=document.createElement('button')
  tab.textContent=item.name
  tab.onclick=()=>roomView(i)
  $('#tabs').append(tab)
})
roomView(0)
carousel($('.roompic'),updatePictures)
carousel(gallery,updatePictures)
$('#openphoto').onclick=()=>{
  gallery.showModal()
  updatePictures()
}
$$('dialog').forEach(dialog=>{
  $('.exit',dialog).onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.target===dialog && e.clientX<dialog.getBoundingClientRect().left) dialog.close()}
})
document.addEventListener('keydown',event=>{
  if(event.key==='Escape') menu(false)
  const d=event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0
  if(!d) return
  if(gallery.open) updatePictures(d)
  else if(!$('dialog[open]') && !topbar.classList.contains('menu')){
    if(scrollY<hero.offsetHeight*.45) changeScene(d)
    else if($('#cabanas').getBoundingClientRect().top<innerHeight*.55 && $('#cabanas').getBoundingClientRect().bottom>innerHeight*.4) updatePictures(d)
  }
})
$('#credits').onclick=()=>$('#sources').showModal()

// Datas civis são números de dias UTC para que horário de verão não mude o total.
const day=86400000
const now=new Date()
const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/day
const fmt=(d,year=false)=>new Date(d*day).toLocaleDateString('pt-BR',{timeZone:'UTC',day:'2-digit',month:'2-digit',...(year?{year:'numeric'}:{})})
const booking=$('#booking'), reserve=$('#reserve')
let arrival,leave,month,guests,choice
function openBooking(index){
  menu(false)
  choice=index
  arrival=leave=null
  guests=2
  month=0
  booking.showModal()
  bookingForm()
}
$$('[data-book]').forEach(button=>button.onclick=()=>openBooking(room))
function bookingForm(){
  $('#drawerTitle').textContent='Sua estadia'
  reserve.innerHTML=`<div class="fields">
  <label>Cabana<select id="choose">${cabins.map((c,i)=>'<option value="'+i+'">'+c.name+'</option>').join('')}</select></label>
  <label>Hóspedes<select id="guests"><option value="1">1 adulto</option><option value="2">2 adultos</option></select></label></div>
  <div class="dates"><span id="from"></span><span id="until"></span><button id="clear">Limpar</button></div>
  <div class="month"><button class="circle prev" aria-label="Mês anterior"><svg class="icon"><use href="#arrow"/></svg></button>
  <span aria-live="polite"></span><button class="circle next" aria-label="Mês seguinte"><svg class="icon"><use href="#arrow"/></svg></button></div>
  <div class="week">${'DSTQQSS'.split('').map(d=>'<span>'+d+'</span>').join('')}</div>
  <div class="days"></div><p id="message" role="status"></p>
  <div class="total"></div><button id="review" class="pill">Revisar estadia ${arrow}</button>`
  $('#choose').value=choice
  $('#guests').value=guests
  $('#choose').onchange=e=>{choice=Number(e.target.value);calendar()}
  $('#guests').onchange=e=>{guests=Number(e.target.value)}
  $('#clear').onclick=()=>{arrival=leave=null;calendar()}
  $('.month .prev').onclick=()=>{month--;calendar()}
  $('.month .next').onclick=()=>{month++;calendar()}
  $('#review').onclick=()=>review(false)
  calendar()
  booking.scrollTop=0
}
function calendar(){
  const start=new Date(Date.UTC(now.getFullYear(),now.getMonth()+month,1))
  const first=start.getTime()/day
  const count=new Date(Date.UTC(start.getUTCFullYear(),start.getUTCMonth()+1,0)).getUTCDate()
  $('.month span').textContent=start.toLocaleDateString('pt-BR',{month:'long',year:'numeric',timeZone:'UTC'})
  $('.month .prev').disabled=month===0
  $('.month .next').disabled=month===12
  $('.days').replaceChildren()
  for(let i=0;i<count;i++){
    const d=first+i, button=document.createElement('button')
    button.textContent=i+1
    if(!i) button.style.gridColumnStart=1+start.getUTCDay()
    button.disabled=d<today || (month===12 && i===count-1 && (!arrival || leave))
    button.setAttribute('aria-label',fmt(d,true))
    if(d===arrival || d===leave) button.className='selected'
    else if(d>arrival && d<leave) button.className='inside'
    button.setAttribute('aria-pressed',d===arrival||d===leave)
    button.onclick=()=>{
      if(!arrival || leave || d<=arrival){arrival=d;leave=null}
      else leave=d
      calendar()
      $('.days').children[i].focus({preventScroll:true})
    }
    $('.days').append(button)
  }
  $('#from').textContent='Entrada · '+(arrival?fmt(arrival):'—')
  $('#until').textContent='Saída · '+(leave?fmt(leave):'—')
  $('#message').textContent=!arrival?'Selecione a data de entrada.':!leave?'Selecione uma data posterior para a saída.':'Cabana disponível para as datas escolhidas.'
  const n=leave?leave-arrival:1
  $('.total').innerHTML='<span>'+(leave?n+(n===1?' noite':' noites')+' · Total':'Diária')+'</span><strong>'+price(n*cabins[choice].rate)+'</strong>'
  $('#review').disabled=!leave
}
function review(complete){
  const n=leave-arrival,c=cabins[choice]
  $('#drawerTitle').textContent=complete?'Tudo pronto.':'Confira as datas'
  reserve.innerHTML=(complete?'<svg class="done"><use href="#sol"/></svg><p>Simulação concluída. Aqui está o resumo da sua estadia na Brumélia.</p>':'')+
    '<div class="bill">'+[['Cabana',c.name],['Entrada',fmt(arrival,true)+' · 15h'],['Saída',fmt(leave,true)+' · 12h'],['Hóspedes',guests===2?'2 adultos':'1 adulto'],['Diárias',n+' × '+price(c.rate)],['Total',price(n*c.rate)]].map(pair=>'<div><span>'+pair[0]+'</span><b>'+pair[1]+'</b></div>').join('')+'</div>'+
    (complete?'<button class="pill" id="finish">Fechar</button>':'<button class="pill" id="finish">Confirmar simulação</button><button id="edit">Alterar estadia</button>')
  $('#finish').onclick=()=>complete?booking.close():review(true)
  if(!complete) $('#edit').onclick=bookingForm
  booking.scrollTop=0
  $('#finish').focus({preventScroll:true})
}
