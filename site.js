const one = s => document.querySelector(s)
const clock = new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'})
function tick(){
  const now = new Date()
  one('time').textContent = clock.format(now)
  one('time').dateTime = now.toISOString()
}
tick()
setInterval(tick,10000)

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
  one('.invoice .readout').textContent = active ? 'Within coverage dates' : 'Outside coverage'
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
