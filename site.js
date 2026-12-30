const one = s => document.querySelector(s)
const clock = new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata', hour:'2-digit',minute:'2-digit',hour12:true})

// Approximate apparent sunrise and sunset for Hyderabad. No network or device location.
function isDaylight(now) {
  const rad = Math.PI / 180
  const lat = 17.385 * rad, longitude = 78.487
  const local = new Date(now.getTime() + 330 * 60000)
  const year = local.getUTCFullYear()
  const jan1 = Date.UTC(year, 0, 1)
  const minutes = local.getUTCHours()*60 + local.getUTCMinutes() + local.getUTCSeconds()/60
  const day = Math.floor((local.getTime()-jan1)/86400000)
  // NOAA fractional year, equation of time and solar declination.
  const g = 2*Math.PI*(day + minutes/1440 - .5)/((Date.UTC(year+1,0,1)-jan1)/86400000)
  const {cos, sin} = Math
  const eq = 229.18*(.000075+.001868*cos(g)-.032077*sin(g)-.014615*cos(2*g)-.040849*sin(2*g))
  const dec = .006918-.399912*cos(g)+.070257*sin(g)-.006758*cos(2*g)+.000907*sin(2*g)-.002697*cos(3*g)+.00148*sin(3*g)
  const angle = rad*((minutes + eq + 4*longitude - 330)/4 - 180)
  return sin(lat)*sin(dec)+cos(lat)*cos(dec)*cos(angle) >= sin(-.833*rad)
}
function tick(){
  const now = new Date()
  const night = !isDaylight(now)
  const time = one('time')
  time.textContent = clock.format(now)+' IST'
  time.dateTime = now.toISOString()
  document.documentElement.classList.toggle('night',night)
  const icon = night ? 'moon.svg' : 'sun.svg?v=4'
  if(one('.local img').getAttribute('src')!==icon){
    one('.local img').src=icon
    one('link[rel=icon]').href=icon
  }
}
tick()
setInterval(tick,10000)
document.addEventListener('visibilitychange',tick)
const screens = document.querySelectorAll('.screen')
let screenIndex = 0
one('#monitor').onclick = () => {
  screens[screenIndex].classList.remove('is-on')
  screenIndex = (screenIndex+1)%screens.length
  screens[screenIndex].classList.add('is-on')
  one('#screen-name').textContent = ['Line chart','Pixel cat','Mountain sunset'][screenIndex]
}

function demo(selector,label,update){
  const box = one(selector)
  const button = box.querySelector('button')
  const original = button.textContent
  let active = false
  button.onclick = () => {
    active = !active
    button.textContent = active ? label : original
    update(active,box)
  }
}
demo('.invoice','Reset incident date', active => {
  one('#when').textContent = active ? '29 Dec 2025' : '5 Jan 2026'
  one('.invoice .readout').textContent = active ? 'Within coverage dates' : 'Outside coverage dates'
})
demo('.trade','Undo the purchase', active => {
  one('#internal').classList.toggle('matched',active)
  one('#internal b').textContent = active ? '€600' : '€500'
  one('#internal b+b').textContent = active ? '€400' : '€500'
  one('.trade [role=status]').textContent = active ? 'Balances match. Total still €1,000.' : 'Balances differ by €100. Total still €1,000.'
})
demo('.search','Show all sections',(active,box)=>{
  box.classList.toggle('grouped',active)
  one('.search .readout').textContent = active ? '2 distinct pages' : '5 sections across 2 pages'
})

const places = document.querySelectorAll('.places button')
const landmark = one('#landmark')
let chosen
for (const item of places){
  item.onmouseenter = item.onfocus = ()=> landmark.textContent = item.dataset.name
  item.onmouseleave = item.onblur = ()=> landmark.textContent = chosen?.dataset.name || ''
  item.onclick = ()=>{
    chosen = chosen === item ? null : item
    for (const other of places) other.setAttribute('aria-pressed',String(other===chosen))
    landmark.textContent = chosen?.dataset.name || ''
  }
}
let clearCopy
one('#copy').onclick = async ()=>{
  const link = one('.email a')
  const status = one('.email span')
  clearTimeout(clearCopy)
  try{
    await navigator.clipboard.writeText(link.textContent)
    status.textContent='Email copied'
  }catch{
    const range = document.createRange()
    range.selectNodeContents(link)
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    status.textContent='Email selected for copying'
  }
  clearCopy=setTimeout(()=>status.textContent='',2600)
}
