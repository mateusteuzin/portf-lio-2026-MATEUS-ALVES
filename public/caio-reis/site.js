'use strict'

const $ = (selector, base = document) => base.querySelector(selector)
const $$ = (selector, base = document) => Array.from(base.querySelectorAll(selector))
const pad = n => String(n).padStart(2, '0')
const money = new Intl.NumberFormat('pt-BR', {style:'currency',currency:'BRL',minimumFractionDigits:0,maximumFractionDigits:2})
const brl = value => money.format(value)
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const header = $('#header')
const toggle = $('.toggle')
const hero = $('#inicio')
const links = $$('#menu a').map(link => [link,$(link.hash)])
const layers = $$('.motion-band img, .about-photo img')

function menu(open) {
  header.classList.toggle('menu-open',open)
  toggle.setAttribute('aria-expanded',open)
  toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')
  if (open) $('#menu a').focus()
}
toggle.onclick = () => menu(!header.classList.contains('menu-open'))
$$('#header a').forEach(link => link.onclick = () => menu(false))
window.addEventListener('keydown',e => {
  if(e.key==='Escape' && header.classList.contains('menu-open')) {
    menu(false)
    toggle.focus()
  }
})
header.addEventListener('focusout',event=>{
  if(!header.contains(event.relatedTarget) && header.classList.contains('menu-open')) menu(false)
})

// Use a posição atual da página e respeite a preferência de movimento do visitante.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(items => {
    for (const {target,isIntersecting} of items) if (isIntersecting) {
      target.classList.add('in')
      observer.unobserve(target)
    }
  },{rootMargin:'0px 0px -5% 0px'})
  $$('.reveal').forEach(item=>observer.observe(item))
  document.documentElement.classList.add('motion')
}
let queued=false
function paint() {
  queued=false
  const y=Math.max(0,scrollY)
  const h=hero.offsetHeight
  header.classList.toggle('compact',y>40)
  if(header.classList.contains('menu-open') && innerWidth>920) menu(false)
  let active=links[0][0]
  for (const [link,section] of links) if(section.getBoundingClientRect().top<=innerHeight*.32) active=link
  if(innerHeight+y>=document.documentElement.scrollHeight-2) active=links.at(-1)[0]
  for (const [link] of links) {
    link.classList.toggle('active',link===active)
    if(link===active) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
  if (reduced.matches) {
    for (const el of [hero,...layers]) el.removeAttribute('style')
    return
  }
  if(y<h+10) {
    hero.style.setProperty('--drift', y*.22+'px')
    hero.style.setProperty('--rise', -y*.095+'px')
    hero.style.setProperty('--fade', Math.max(0,1-y/(h*.82)))
  }
  for(const layer of layers) {
    const rect=layer.parentNode.getBoundingClientRect()
    if(rect.top>innerHeight || rect.bottom<0) continue
    const k=layer.parentNode.classList.contains('motion-band') ? 0.135 : 0.052
    const progress=(innerHeight-rect.top)/(innerHeight+rect.height)
    layer.style.setProperty('--offset',(progress*2-1)*rect.height*k+'px')
  }
}
function schedule(){
  if(!queued){queued=true; requestAnimationFrame(paint)}
}
window.addEventListener('scroll',schedule,{passive:true})
window.addEventListener('resize',schedule)
reduced.addEventListener('change',schedule)
window.addEventListener('load',schedule)
paint()

function photo(file,alt,portrait,size){
  const image=new Image()
  image.alt=alt
  image.sizes=size
  image.srcset=[960,1920,3840].map(n=>'assets/'+file+'-'+n+'.webp '+(portrait?n*2/3:n)+'w').join(', ')
  image.src='assets/'+file+'-1920.webp'
  return image
}
function pager(area,change,swipe=false){
  $('.next',area).onclick=()=>change(1)
  $('.prev',area).onclick=()=>change(-1)
  if(!swipe) return
  let start
  area.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
  area.addEventListener('touchend',e=>{
    if(!start)return
    const dx=e.changedTouches[0].clientX-start.clientX
    const dy=e.changedTouches[0].clientY-start.clientY
    if(Math.abs(dx)>55 && Math.abs(dx)>1.4*Math.abs(dy)) change(dx<0?1:-1)
    start=null
  },{passive:true})
}
const slides=[
  ['caio','Modelo que representa o personal Caio Reis com halteres na academia'],
  ['barra','Atleta segurando a barra de levantamento terra'],
  ['forca','Atleta fazendo um agachamento com barra']
]
let slideIndex=0, pending=0
function switchSlide(step){
  const version=++pending
  slideIndex=(slideIndex+step+slides.length)%slides.length
  const [id,alt]=slides[slideIndex]
  const next=photo(id,alt,id==='caio',id==='caio'?'(max-width:760px) 112vw,65vw':'100vw')
  next.className=(id==='caio'?'portrait':'training')+' new'
  next.onload=()=>{
    if(version!==pending) return
    const previous=$$('#frames img')
    $('#frames').append(next)
    $('#index').textContent=pad(slideIndex+1)
    $('.track i').style.transform='translateX('+slideIndex*100+'%)'
    $('.sign').style.opacity=slideIndex===0?1:0
    setTimeout(()=>previous.forEach(el=>el.remove()),reduced.matches?0:880)
  }
}
pager(hero,switchSlide,true)

// Cada par tem uma única fonte pública. Os créditos completos estão em CREDITOS.md.
const cases=[
  {
    name:'Matthew Riggs', title:'Definição muscular', image:'matthew',
    copy:'Matthew compartilhou estes dois retratos no projeto PHAT2FIT. De frente para a câmera, ele mostra a mudança na definição do abdômen e dos braços.',
    alt:['Matthew Riggs de frente, com os braços relaxados','Matthew Riggs após a transformação, com as mãos na cintura'],
    source:'PHAT2FIT · Mrriggs1', url:'https://commons.wikimedia.org/wiki/File:Matthew_Riggs_PHAT2FIT.jpg'
  },
  {
    name:'Sumaya Kazi', title:'Emagrecimento', image:'sumaya',
    copy:'Sumaya registrou um ano de mudanças em duas fotos com a mesma pose. O caimento do vestido na cintura é uma das diferenças que ela mostra.',
    alt:['Sumaya Kazi no início, de vestido azul e cinto preto','Sumaya Kazi um ano depois, com o mesmo vestido'],
    source:'Registro de um ano · Sumayakazi', url:'https://commons.wikimedia.org/wiki/File:Sumaya_Kazi,_Intermittent_Fasting_Progress.jpg'
  },
  {
    name:'Shivendu Solanki', title:'Perda de peso', image:'shivendu',
    copy:'Shivendu relata ter perdido 35,5 kg em oito meses. As fotos da série dele mostram a mudança no rosto, nos ombros e no tronco.',
    alt:['Shivendu antes, de camisa verde','Shivendu depois, de camisa vinho'],
    source:'My weight loss journey · SHIVAFITNESSCLUB', url:'https://commons.wikimedia.org/wiki/File:My_weight_loss_journey4.jpg'
  },
  {
    name:'Jonathan Gleich', title:'Evolução em etapas', image:'jonathan',
    copy:'Jonathan registrou o processo em várias fotos. Aqui você vê dois momentos da série, em novembro de 2003 e outubro de 2004, quase um ano depois.',
    alt:['Jonathan de frente em novembro de 2003','Jonathan na mesma posição em outubro de 2004'],
    source:'Jonathan Gleich · Lscappel', url:'https://commons.wikimedia.org/wiki/File:Jonathan-Gleich.jpg'
  }
]
$('#photo-credits').innerHTML=cases.map(item=>{
  const cc0=item.image==='jonathan'
  const license=cc0?'publicdomain/zero/1.0':'licenses/by-sa/4.0'
  return `<p><a href="${item.url}" target="_blank" rel="noopener">${item.source}</a> ·
    <a href="https://creativecommons.org/${license}/" target="_blank" rel="license noopener">${cc0?'CC0 1.0':'CC BY-SA 4.0'}</a></p>`
}).join('')
const compare=$('#compare')
const range=$('input',compare)
let caseIndex=0
function split(value){
  const dual=value==='dual'
  const n=dual?50:Number(value)
  range.value=n
  if(dual!==range.disabled) $('.drag-hint').textContent=dual?'Toque em Comparar para usar a divisória.':'Arraste a divisória para comparar as fotos.'
  range.disabled=dual
  compare.classList.toggle('dual',dual)
  compare.classList.toggle('solo',n===0 || n===100)
  compare.style.setProperty('--split',n+'%')
  range.setAttribute('aria-valuetext',Math.round(n)+'% antes e '+Math.round(100-n)+'% depois')
  $('.tags span:first-child').style.opacity=n<30?0:1
  $('.tags span:last-child').style.opacity=n>70?0:1
  $$('.photos img').forEach((img,i)=>img.setAttribute('aria-hidden',i?n===100:n===0))
  $$('[data-split]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.split===String(value)))
}
range.oninput=()=>split(range.value)
range.onkeydown=e=>{
  if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault()
  const change=['ArrowRight','ArrowUp'].includes(e.key)?1:-1
  range.value=Number(range.value)+change*(e.shiftKey?10:1)
  split(range.value)
}
$$('[data-split]').forEach(btn=>btn.onclick=()=>split(btn.dataset.split))
function result(step=0){
  caseIndex=(caseIndex+step+cases.length)%cases.length
  const item=cases[caseIndex]
  const wrap=$('.photos')
  const imgs=item.alt.map((alt,i)=>{
    const image=new Image()
    image.alt=alt
    image.src='assets/transformacoes/'+item.image+(i?'-depois':'-antes')+'.webp'
    return image
  })
  wrap.replaceChildren(...imgs)
  wrap.classList.remove('changing')
  void wrap.offsetHeight
  wrap.classList.add('changing')
  $('#case-details').innerHTML=`
    <div class="case-id">${pad(caseIndex+1)} / ${pad(cases.length)} &nbsp; · &nbsp; ${item.name}</div>
    <h3>${item.title}</h3><p>${item.copy}</p>
    <a class="reference" href="${item.url}" target="_blank" rel="noopener">
      <span>${item.source}</span> <svg aria-hidden="true"><use href="#up"/></svg>
    </a>`
  split(range.disabled?'dual':50)
}
pager($('#resultados'),result)
result()

const offers=[
 {title:'Online',rate:250,desc:'Pra quem treina por conta própria e quer orientação de perto.',items:['Ficha de treino individual','Revisão semanal por vídeo','Ajustes de carga e volume']},
 {title:'Híbrido',rate:480,desc:'Pra combinar autonomia com ajustes técnicos ao vivo.',items:['Tudo do plano online','2 sessões presenciais por mês','Avaliação de movimento']},
 {title:'Presencial',rate:920,desc:'Pra ter companhia na sala de musculação toda semana.',items:['8 sessões de 60 min por mês','Correção durante os exercícios','Ficha para os dias sem personal']}
]
let term=1
const cost=(item)=>term===3?item.rate*.9:item.rate
function updatePrices(n){
  term=n
  $$('[data-term]').forEach(button=>button.setAttribute('aria-pressed',Number(button.dataset.term)===term))
  $$('.cost').forEach((el,i)=>{
    const rate=cost(offers[i])
    el.innerHTML='<strong>'+brl(rate)+'</strong> / mês<small>'+(term===3?brl(rate*term)+' pelo trimestre':'Cobrança mensal')+'</small>'
  })
}
offers.forEach((offer,i)=>{
  const el=document.createElement('article')
  el.className='offer'
  el.innerHTML=`<h3>${offer.title}</h3><p>${offer.desc}</p><div class="cost" aria-live="polite"></div>
  <ul>${offer.items.map(item=>'<li>'+item+'</li>').join('')}</ul>
  <button class="btn" aria-label="Escolher plano ${offer.title}">Escolher plano<svg><use href="#up"/></svg></button>`
  $('button',el).onclick=()=>openLead(i)
  $('#offers').append(el)
})
$$('[data-term]').forEach(button=>button.onclick=()=>updatePrices(Number(button.dataset.term)))
updatePrices(1)

const lead=$('#lead')
const brief=$('#brief')
const offer=$('#offer')
const summary=$('#summary')
const message=$('#message')
const steps=$$('.step',brief)
const objective=$('#objective')
const target=$('#kg-target')
let currentStep=0
$('#frequency').innerHTML=[1,2,3,4,5,6,7].map(n=>`<label><input type="radio" name="days" required value="${n}"><span>${n}</span></label>`).join('')
function showStep(index){
  currentStep=index
  const finished=index===steps.length
  steps.forEach((step,i)=>{
    step.hidden=i!==index
    $$('input,select,textarea',step).forEach(control=>control.disabled=step.hidden)
  })
  target.disabled=index!==0 || $('#kg-field').hidden
  $('#lead-title').textContent=finished?'Sua mensagem.':steps[index].dataset.title
  $('#step-count').textContent=finished?'Revisão':pad(index+1)+' / '+pad(steps.length)
  $('.progress i').style.width=Math.min(100,100*(index+1)/steps.length)+'%'
  $('#prev-step').hidden=index===0
  $('#brief .btn span').textContent=index===steps.length-1?'Revisar mensagem':'Continuar'
  brief.hidden=finished
  summary.hidden=!finished
  $('#status').textContent=''
  $('#lead-title').focus({preventScroll:true})
  lead.scrollTop=0
}
objective.onchange=()=>{
  const lose=objective.value==='Emagrecer'
  const kg=lose||objective.value==='Ganhar massa muscular'
  $('#kg-field').hidden=!kg
  target.disabled=!kg
  target.value=''
  target.setCustomValidity('')
  $('#kg-field label span').textContent=lose?'Quantos quilos gostaria de perder?':'Quantos quilos gostaria de ganhar?'
  $('#goal').placeholder=lose?'Ex. Melhorar o fôlego para caminhar até junho':kg?'Ex. Desenvolver pernas e costas neste semestre':'Ex. Correr 5 km em três meses'
}
for(const field of $$('[inputmode="decimal"]',brief)){
  field.oninput=()=>{
    const raw=field.value.trim()
    const n=Number(raw.replace(',','.'))
    const valid=/^\d{1,3}([,.]\d{1,2})?$/.test(raw) && n>0
    const cm=field.id==='height'
    field.setCustomValidity(!raw?'':cm && (!valid||n<30||n>280)?'Informe a altura em centímetros, por exemplo 172.':!valid?'Informe um valor positivo em kg, por exemplo 5,5.':'')
  }
}
function openLead(i=-1){
  menu(false)
  offer.replaceChildren(new Option('Quero ajuda para escolher',-1))
  offers.forEach((item,j)=>offer.add(new Option(item.title+' · '+(term===3?brl(cost(item)*3)+'/tri':brl(cost(item))+'/mês'),j)))
  offer.value=i
  lead.showModal()
  showStep(0)
}
lead.onclose=()=>{
  brief.reset()
  objective.onchange()
  $$('input',brief).forEach(input=>input.setCustomValidity(''))
  message.value=''
  if(location.hash==='#avaliacao')history.replaceState(null,'',location.pathname+location.search)
}
$$('.contact').forEach(btn=>btn.onclick=()=>openLead())
function prepareMessage(){
  const fields=brief.elements
  const value=key=>fields.namedItem(key).value.trim()
  const item=offers[Number(offer.value)]
  const goal=objective.value
  const who=value('firstName')
  const days=value('days')
  const lines=[
    'Oi, Caio!'+(who?' Meu nome é '+who+'.':''),
    item?'Tenho interesse no plano '+item.title+' '+(term===3?'trimestral':'mensal')+'.':'Quero ajuda para escolher um plano.',
    '', '*Objetivo*', goal+(target.value?' ('+value('target')+' kg)':'')
  ]
  const add=(label,key,unit='')=>{if(value(key))lines.push(label+': '+value(key)+unit)}
  add('Meta e prazo','goal')
  lines.push('', '*Sobre mim*')
  add('Idade','age',' anos')
  add('Altura','height',' cm')
  add('Peso atual','weight',' kg')
  add('Experiência','experience')
  add('Atividades atuais','activities')
  add('Sono','sleep')
  lines.push('', '*Rotina de treino*', 'Disponibilidade: '+days+(days==='1'?' dia':' dias')+' por semana')
  add('Tempo por treino','duration')
  add('Local','place')
  add('Horário','schedule')
  add('Dificuldades','obstacles')
  add('Preferências','likes')
  if(fields.includeHealth.checked && ['pain','restriction','adapt'].some(key=>value(key))){
    lines.push('', '*Cuidados no treino*')
    add('Dor ou lesão que limita movimentos','pain')
    add('Orientação médica para adaptar exercícios','restriction')
    add('Adaptações','adapt')
  }
  lines.push('', 'Como funciona a primeira avaliação?')
  message.value=lines.join('\n')
  message.scrollTop=0
}
brief.onsubmit=e=>{
  e.preventDefault()
  if(currentStep===steps.length-1)prepareMessage()
  showStep(currentStep+1)
}
$('#prev-step').onclick=()=>showStep(currentStep-1)
$('.back').onclick=()=>showStep(0)
message.oninput=()=>$('#status').textContent=''
function hasMessage(){
  if(message.value.trim())return true
  $('#status').textContent='Escreva uma mensagem ou revise suas respostas para gerar o texto novamente.'
  message.focus()
  return false
}
$('#whatsapp').onclick=()=>{
  if(!hasMessage())return
  $('#status').textContent='Simulação concluída. Na versão do seu site, o aluno poderá enviar o resumo para o seu WhatsApp.'
}
$('#copy').onclick=async()=>{
  if(!hasMessage())return
  let success=false
  try{
    await navigator.clipboard.writeText(message.value)
    success=true
  }catch{
    message.focus()
    message.select()
    success=document.execCommand('copy')
  }
  $('#status').textContent=success?'Mensagem copiada.':'Selecione e copie o texto acima.'
}
const film=$('#film')
const video=$('video',film)
$$('[data-film]').forEach(btn=>btn.onclick=()=>{
  film.showModal()
  video.currentTime=0
  video.play().catch(()=>{video.controls=true})
})
film.onclose=()=>video.pause()
$$('dialog').forEach(dialog=>{
  $('.close',dialog).onclick=()=>dialog.close()
  dialog.onclick=e=>{
    if(e.target!==dialog)return
    const box=dialog.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom) dialog.close()
  }
})
$('#credits').onclick=()=>$('#sources').showModal()
document.addEventListener('keydown',event=>{
  if($('dialog[open]')||header.classList.contains('menu-open')||event.target===range)return
  const dir=event.key==='ArrowLeft'?-1:event.key==='ArrowRight'?1:0
  if(!dir)return
  if($('.hero').getBoundingClientRect().bottom>innerHeight*.5) switchSlide(dir)
  else if($('#resultados').getBoundingClientRect().top<innerHeight*.5 && $('#resultados').getBoundingClientRect().bottom>innerHeight*.5) result(dir)
})

function openEvaluationLink(){
  if(location.hash==='#avaliacao'&&!$('dialog[open]'))openLead()
}
window.addEventListener('hashchange',openEvaluationLink)
openEvaluationLink()
