// Walking only changes the friend's position. A stop opens on its own button or Enter.
window.tourWalk = (() => {
  const stops = {shelf:14, gallery:38, board:62, desk:86}
  const directions = {ArrowLeft:[-1,0], ArrowUp:[0,1], ArrowDown:[0,-1], ArrowRight:[1,0]}
  const wasd = {KeyA:'ArrowLeft', KeyW:'ArrowUp', KeyS:'ArrowDown', KeyD:'ArrowRight'}
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const limit = (n,min,max) => Math.max(min,Math.min(max,n))
  let unmount, previous

  function mount() {
    unmount?.()
    const stage = document.querySelector('.tour .stage')
    const walker = stage?.querySelector('.walker')
    const pad = document.querySelector('.tourStrip .walkpad')
    if (!walker || !pad) return
    const controller = new AbortController()
    const on = (node,type,fn) => node.addEventListener(type,fn,{signal:controller.signal})
    const position = () => stops[stage.dataset.zone] ?? 50
    const resume = previous?.zone === stage.dataset.zone
    let x = resume ? previous.x : position(), y = resume ? previous.y : 8
    let toX = x, toY = y, frame = 0, last = 0, drag = null
    const held = new Map()
    const active = () => walker.firstElementChild && stage.isConnected && !document.querySelector('dialog[open]')
    const paint = () => {
      walker.style.left = x+'%'
      walker.style.bottom = y+'%'
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      last = 0
      drag = null
      held.clear()
      toX = x
      toY = y
      walker.classList.remove('walking')
    }
    const aim = (a,b) => {
      const edge = walker.offsetWidth * 50 / (stage.clientWidth || 1)
      toX = limit(a,edge,100-edge)
      toY = limit(b,2,17)
    }
    function tick(time) {
      if (!active()) return stop()
      const dt = last ? Math.min(48,time-last) : 16
      last = time
      let dx = 0, dy = 0
      for (const [a,b] of held.values()) { dx += a; dy += b }
      if (dx || dy) aim(toX + Math.sign(dx)*dt*.045, toY + Math.sign(dy)*dt*.032)
      const distance = Math.hypot(toX-x,toY-y)
      const fraction = reduced.matches || distance===0 ? 1 : Math.min(1,dt*.085/distance)
      x += (toX-x)*fraction
      y += (toY-y)*fraction
      paint()
      walker.classList.toggle('walking',distance>0.01)
      if (held.size || fraction<1) frame = requestAnimationFrame(tick)
      else { frame = 0; last = 0; walker.classList.remove("walking") }
    }
    function start() {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    function step(id,key) {
      const dir = directions[key]
      if (!dir || held.has(id)) return
      if (!held.size) { toX = x; toY = y }
      held.set(id,dir)
      aim(toX+dir[0]*5,toY+dir[1]*3)
      start()
    }
    function arrive() {
      stop()
      aim(position(),8)
      start()
    }
    const zones = new MutationObserver(arrive)
    zones.observe(stage,{attributes:true,attributeFilter:['data-zone']})
    // Also walk back when the visitor taps the already-open stop.
    on(stage,'click',e=>{
      if (e.target.closest('.spot')?.dataset.zone===stage.dataset.zone) arrive()
    })
    function point(e) {
      const box = stage.getBoundingClientRect()
      aim((e.clientX-box.left)*100/box.width,(box.bottom-e.clientY)*100/box.height)
      start()
    }
    on(stage,'pointerdown',e=>{
      if (!active() || !e.isPrimary || e.button!==0 || e.target.closest('button,a,input,textarea,select')) return
      if (e.clientY < stage.getBoundingClientRect().top + stage.clientHeight*.48) return
      stop()
      drag = e.pointerId
      stage.setPointerCapture(drag)
      point(e)
    })
    on(stage,'pointermove',e=>{ if (drag===e.pointerId) point(e) })
    on(stage,'lostpointercapture',e=>{ if (drag===e.pointerId) drag=null })

    on(document,'keydown',e=>{
      if (e.defaultPrevented || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey ||
          e.target.isContentEditable || e.target.closest('textarea,input,select,button,a,summary,dialog,[role=textbox]') ||
          !active() || stage.getBoundingClientRect().bottom<=0) return
      const key = wasd[e.code] || e.key
      if (Object.hasOwn(directions,key)) {
        e.preventDefault()
        if (!e.repeat) step(e.code || key,key)
      } else if (key==='Enter' && !e.repeat && !held.size && !frame && drag===null) {
        const nearest = [...stage.querySelectorAll('.spot[data-zone]')].sort((a,b)=>
          Math.abs(stops[a.dataset.zone]-x) - Math.abs(stops[b.dataset.zone]-x))[0]
        if (nearest) { e.preventDefault(); nearest.click() }
      }
    })
    on(document,'keyup',e=>held.delete(e.code || e.key))
    on(window,'blur',stop)
    on(document,'visibilitychange',stop)
    on(document,'focusin',e=>{if (e.target.closest('input,textarea,select,dialog,[contenteditable]')) stop()})

    pad.setAttribute('role','group')
    pad.setAttribute('aria-label',l('책방 친구 이동','ともだちを動かす','Move your bookshop friend'))
    const labels = [l('왼쪽','左','Left'),l('위','上','Up'),l('아래','下','Down'),l('오른쪽','右','Right')]
    pad.innerHTML = Object.keys(directions).map((key,i)=>
      '<button type="button" data-dir="'+key+'" aria-label="'+labels[i]+'"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7 2h2v2h2v2h2v2h2v2h-4V8h-1v6H6V8H5v2H1V8h2V6h2V4h2z"/></svg></button>'
    ).join('')
    on(pad,'pointerdown',e=>{
      const button = e.target.closest('button')
      if (!button || e.button!==0 || !active()) return
      button.setPointerCapture(e.pointerId)
      step(e.pointerId,button.dataset.dir)
    })
    on(pad,'lostpointercapture',e=>held.delete(e.pointerId))
    on(pad,'click',e=>{
      const button=e.target.closest('button')
      if (button && !e.detail && active()) {
        step('tap',button.dataset.dir)
        held.delete('tap')
      }
    })
    function sync() {
      pad.hidden = !walker.firstElementChild
      if (pad.hidden) stop()
    }
    on(document,'friendchange',sync)
    sync()
    walker.classList.add('walk-ready')
    paint()
    unmount = () => {
      previous = {zone:stage.dataset.zone,x,y}
      stop()
      zones.disconnect()
      controller.abort()
    }
  }
  return {mount}
})()
