import * as T from 'three'
import {gsap} from 'gsap'
import {stage,embers} from './stage'
import {glass} from './effects'
export {default as artwork} from '../assets/katana.webp'

const impact=4.2

function sound(ctx:AudioContext|null,hit:boolean){
  if(ctx?.state!=='running') return
  const buffer=ctx.createBuffer(1,Math.round(ctx.sampleRate*(hit?1.2:.36)),ctx.sampleRate)
  const samples=buffer.getChannelData(0)
  let filtered=0
  for(let i=0;i<samples.length;i++){
    const t=i/ctx.sampleRate
    const noise=Math.random()*2-1
    filtered+=.16*(noise-filtered)
    samples[i]=hit
      ? .64*Math.sin(290*t+6*(1-Math.exp(-60*t)))*Math.exp(-12*t)
        +noise*(.34*Math.exp(-24*t)+.24*Math.sin(t*83)**6*Math.exp(-3*t))
      : filtered*Math.sin(Math.PI*i/samples.length)**3
  }
  const node=ctx.createBufferSource()
  node.buffer=buffer
  node.connect(ctx.destination)
  node.start()
}

export function play(canvas:HTMLCanvasElement,image:HTMLImageElement,finish:()=>void,audio:()=>AudioContext|null){
  const low=innerWidth<800 || navigator.hardwareConcurrency<=4
  const renderer=new T.WebGLRenderer({canvas,alpha:true,depth:false})
  const camera=new T.Camera()
  const scene=new T.Scene()
  const overlay=new T.Scene()
  const atlas=new T.Texture(image)
  atlas.generateMipmaps=false
  atlas.minFilter=T.LinearFilter
  atlas.needsUpdate=true
  const shot=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
  const {mesh,uniforms:u,code,noise}=stage(atlas)
  const shards=glass(shot.texture,low)
  const sparks=embers(low)
  scene.add(mesh)
  overlay.add(shards,sparks)
  const film=canvas.parentElement!
  const move={pose:0,push:.87,lean:0,streak:0}
  // Slow dolly, two short match cuts, anticipation and a fast follow-through.
  const timeline=gsap.timeline({paused:true})
    .to(move,{push:1.02,lean:-.055,duration:1.64,ease:'sine.inOut'},0)
    .to(move,{pose:1,duration:.14,ease:'power2.inOut'},1.36)
    .to(move,{push:1.13,lean:.03,duration:1.32,ease:'sine.inOut'},1.64)
    .to(move,{pose:2,duration:.14,ease:'power2.inOut'},2.79)
    .to(move,{push:1.01,lean:.096,duration:.94,ease:'power2.out'},2.96)
    .to(move,{push:1.29,lean:-.085,duration:.4,ease:'power3.in'},3.88)
    .to(move,{pose:3,duration:.085,ease:'power2.in'},3.96)
    .to(move,{pose:4,duration:.085,ease:'power2.in'},4.09)
    .to(move,{pose:5,duration:.092,ease:'power2.out'},4.26)
    .to(move,{streak:1,duration:.16,ease:'power2.in'},4.04)
    .to(move,{streak:0,duration:.32,ease:'power2.out'},impact)
    .to(move,{push:1.14,lean:-.04,duration:.54,ease:'power3.out'},4.28)
  let frame=0,start=0,last=0,width=0,height=0,slow=0
  let quality=Math.min(devicePixelRatio,low?1.25:1.6)
  let swung=false,hit=false,frozen=false
  function dispose(){
    cancelAnimationFrame(frame)
    timeline.kill()
    for(const obj of [mesh,shards,sparks]){
      obj.geometry.dispose()
      obj.material.dispose()
    }
    for(const resource of [shot,atlas,code,noise]) resource.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }

  const tick=(now:number)=>{
    try{
      if(!start) start=now
      const t=(now-start)/1000
      if(t>=6.2){finish();return}
      if(last && t<3.9){
        slow=Math.max(0,slow+(now-last>22?1:-1))
        if(slow>=6 && quality>.68){
          quality*=.82
          slow=0
          width=0
        }
      }
      last=now
      if(width!==canvas.clientWidth || height!==canvas.clientHeight){
        width=Math.max(1,canvas.clientWidth)
        height=Math.max(1,canvas.clientHeight)
        const scale=Math.min(quality,Math.sqrt((low?950000:2350000)/(width*height)))
        renderer.setSize(Math.round(width*scale),Math.round(height*scale),false)
        shot.setSize(canvas.width,canvas.height)
        frozen=false
        u.aspect.value=shards.material.uniforms.aspect.value=sparks.material.uniforms.aspect.value=width/height
        sparks.material.uniforms.scale.value=scale
      }
      const age=Math.max(0,t-impact)
      timeline.time(t)
      u.time.value=sparks.material.uniforms.time.value=t
      u.pose.value=move.pose
      u.lean.value=move.lean
      const portrait=1-T.MathUtils.smoothstep(width/height,.44,1)
      const guard=Math.max(0,1-Math.abs(move.pose-2))
      u.push.value=move.push*(1-portrait*(.25+.12*guard))
      u.streak.value=move.streak
      u.shake.value=age>0 ? .038*Math.exp(-age*13):0
      shards.visible=t>=impact
      shards.material.uniforms.age.value=age
      if(t>=3.94&&!swung){sound(audio(),false);swung=true}
      if(shards.visible&&!hit){sound(audio(),true);hit=true}
      canvas.style.opacity=String(T.MathUtils.smoothstep(t,0,.67)*(1-T.MathUtils.smoothstep(age,1.23,1.98)))
      if(shards.visible){
        film.style.background='transparent'
        renderer.setRenderTarget(shot)
      }
      renderer.autoClear=true
      if(!frozen) renderer.render(scene,camera)
      if(age>.61) frozen=true
      if(shards.visible) renderer.setRenderTarget(null)
      renderer.autoClear=shards.visible
      renderer.render(overlay,camera)
      frame=requestAnimationFrame(tick)
    }catch{finish()}
  }
  frame=requestAnimationFrame(tick)
  return dispose
}
