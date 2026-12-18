import { useEffect, useRef, useState } from 'react'
import './intro.css'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)')

export default function Intro(){
  const [active,setActive] = useState(() => !reduced().matches)
  const [sound,setSound] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const audio = useRef<AudioContext | null>(null)
  useEffect(()=>{
    if(!active) return
    const el = dialog.current!
    const screen = canvas.current!
    const preference = reduced()
    let dead = false
    let dispose: (()=>void) | undefined
    const finish = () => { if(!dead) setActive(false) }
    el.showModal()
    preference.addEventListener('change',finish)
    screen.addEventListener('webglcontextlost',finish)
    const timeout = window.setTimeout(finish,6500)
    import('./cinema').then(async ({play,artwork})=>{
      if(dead) return
      const image = new Image()
      image.src = artwork
      await image.decode()
      if(dead) return
      clearTimeout(timeout)
      dispose = play(screen,image,finish,()=>audio.current)
    }).catch(finish)
    return ()=>{
      dead = true
      clearTimeout(timeout)
      preference.removeEventListener('change',finish)
      screen.removeEventListener('webglcontextlost',finish)
      dispose?.()
      void audio.current?.close()
      audio.current = null
      el.close()
    }
  },[active])
  function toggle(){
    const ctx = audio.current ??= new AudioContext()
    if(sound) void ctx.suspend()
    else void ctx.resume()
    setSound(!sound)
  }
  if(!active) return <button className="film-repeat" onClick={()=>{
    window.scrollTo({top:0,behavior:'instant'})
    setSound(false)
    setActive(true)
  }}>↻ Replay Intro</button>
  return <dialog ref={dialog} className="film" aria-label="Portfolio introduction" onCancel={()=>setActive(false)}>
    <canvas ref={canvas} aria-hidden="true"/>
    <div className="film-actions">
      <button onClick={()=>setActive(false)}>Skip Intro ›</button>
      {typeof AudioContext !== 'undefined' && <button aria-pressed={sound} onClick={toggle}>Sound {sound?'on':'off'}</button>}
    </div>
  </dialog>
}
