import * as T from 'three'

// One cached texture for all holograms. The shader offsets each column independently.
function codeTexture(){
  const sheet=document.createElement('canvas')
  sheet.width=1024
  sheet.height=1024
  const ctx=sheet.getContext('2d')!
  ctx.font='500 16px monospace'
  const lines=[
    'const scene = new Scene()', 'renderer.render(scene, camera)', '',
    'export function frame(t) {','  const dt = t - last','  step(dt * velocity)','  return next(t)','}', '',
    'uniform vec3 light;', 'float d = length(p);','vec3 n = normalize(ray);','gl_FragColor = vec4(c, 1.);','',
    'async function build() {','  await compile(shader)','  return app.mount(root)','}'
  ]
  for(let i=0;i<3;i++){
    for(let j=0;j<42;j++){
      ctx.fillStyle=j%5===0?'#ffdba4':'#ff7429'
      ctx.fillText(lines[(j+i*7)%lines.length],i*340+12,20+j*24)
    }
  }
  const texture=new T.CanvasTexture(sheet)
  texture.wrapT=T.RepeatWrapping
  return texture
}

export function stage(atlas:T.Texture){
  const code=codeTexture()
  const noise=new T.DataTexture(crypto.getRandomValues(new Uint8Array(256*256)),256,256,T.RedFormat)
  noise.wrapS=noise.wrapT=T.RepeatWrapping
  noise.magFilter=noise.minFilter=T.LinearFilter
  noise.needsUpdate=true
  const uniforms={
    atlas:{value:atlas},glyphs:{value:code},grain:{value:noise},
    aspect:{value:1},time:{value:0},pose:{value:0},push:{value:1},lean:{value:0},
    streak:{value:0},shake:{value:0}
  }
  const material=new T.ShaderMaterial({
    uniforms,depthTest:false,depthWrite:false,
    vertexShader:`
      varying vec2 v;
      void main(){v=position.xy;gl_Position=vec4(v,0.,1.);}
    `,
    fragmentShader:`
      uniform sampler2D atlas,glyphs,grain;
      uniform float aspect,time,pose,push,lean,streak,shake;
      varying vec2 v;
      float mist(vec2 p){
        float a=texture2D(grain,p*.018).r;
        float b=texture2D(grain,p*.042+a*.013).r;
        return a*.55+b*.3+texture2D(grain,p*.096+b*.025).r*.15;
      }
      vec3 samplePose(float f,vec2 uv){
        vec2 cell=vec2(mod(f,3.),1.-floor(f/3.));
        return texture2D(atlas,(cell+clamp(uv,.006,.994))/vec2(3.,2.)).rgb;
      }
      vec3 hologram(vec2 p,float id){
        vec2 uv=vec2(p.x*.97+.5,p.y*.36);
        float mask=1.-smoothstep(.37,.495,abs(uv.x-.5));
        uv.x=(clamp(uv.x,0.,1.)+id)/3.;
        uv.y+=id*.251-time*(.024+.008*id);
        vec4 c=texture2D(glyphs,uv);
        return c.rgb*mask*(.44+.22*sin(uv.y*21.+time))*(.87+.13*sin(p.y*750.));
      }
      void main(){
        vec2 p=v*vec2(aspect,1.)+shake*vec2(sin(151.*time),cos(123.*time));
        float breath=sin(time*3.1);
        vec2 q=p/push;
        float guard=smoothstep(1.,2.,pose)*(1.-smoothstep(2.,3.,pose));
        q.x+=guard*.37*(1.-smoothstep(.48,1.15,aspect));
        q.y-=.34*max(0.,1.-abs(pose-4.));
        q.x-=lean*(.68+.32*q.y);
        q.y-=.014*breath*(1.+q.y);
        float cloth=smoothstep(.18,.58,abs(q.x))*(1.-smoothstep(.0,.51,q.y));
        q.x+=cloth*.013*sin(8.*q.y+time*4.);
        vec2 uv=q*.5+vec2(.5,.55);
        float f=floor(pose);
        vec3 c=samplePose(f,uv);
        if(fract(pose)>.001) c=mix(c,samplePose(min(5.,f+1.),uv),fract(pose));
        if(streak>.015){
          vec2 delta=vec2(.013,.009)*streak;
          vec3 blur=samplePose(f,uv+delta)+samplePose(f,uv+2.*delta)+samplePose(f,uv+3.*delta);
          c=mix(c,blur/3.,.48*streak);
        }
        float border=(1.-smoothstep(.405,.498,abs(uv.x-.5)))*(1.-smoothstep(.43,.498,abs(uv.y-.5)));
        float cloud=mist(p*1.45+vec2(.075,-.13)*time);
        vec3 amber=vec3(1.,.32,.055);
        vec3 smoke=vec3(.02,.018,.024)+vec3(.39,.136,.045)*cloud*cloud;
        vec3 color=mix(smoke,c,border);
        color+=amber*cloud*cloud*(.06+.21*smoothstep(.28,.94,abs(q.x)));
        float offset=min(1.23,aspect*.77);
        float drift=.05*sin(time*.8);
        vec3 code=hologram(p-vec2(offset+drift,.1),0.)+hologram(p+vec2(offset-drift,.5),1.);
        color+=code*smoothstep(.22,.73,abs(q.x))*(.5+cloud);
        // Swept luminous blade with a narrow core and two wider falloff lobes.
        float along=dot(p,vec2(.84,.543));
        float dist=abs(dot(p,vec2(-.543,.84))+.032*along*along+(time-4.2)*2.1);
        float hot=streak*smoothstep(-.15,.28,along+10.*(time-4.06));
        color+=hot*(vec3(1.,.91,.67)*exp(-dist*165.)+amber*(1.6*exp(-dist*26.)+.54*exp(-dist*5.)));
        color+=vec3(1.,.64,.29)*exp(-abs(time-4.2)*31.)*.38;
        color*=1.-.63*smoothstep(.45,1.47,length(v));
        gl_FragColor=vec4(color,1.);
      }
    `
  })
  const mesh=new T.Mesh(new T.PlaneGeometry(2,2),material)
  mesh.frustumCulled=false
  return {mesh,uniforms,code,noise}
}

export function embers(low:boolean){
  const count=low?360:950
  const geo=new T.BufferGeometry()
  const data=Float32Array.from({length:count*3},()=>Math.random())
  geo.setAttribute('position',new T.BufferAttribute(data,3))
  const mat=new T.ShaderMaterial({
    uniforms:{aspect:{value:1},time:{value:0},scale:{value:1}},
    depthTest:false,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float aspect,time,scale;
      varying float alpha;
      void main(){
        vec3 s=position;
        float t=time-4.2;
        vec2 p;
        float size;
        if(s.z<.32){
          p=vec2((s.x*2.-1.)*aspect+.05*sin(time+s.y*20.),fract(s.y+time*(.04+s.z*.3))*2.-1.);
          size=2.+s.z*17.;
          alpha=(.4+.3*sin(time*3.+s.x*80.))*(1.-smoothstep(.0,.55,t));
        }else{
          float angle=s.x*6.283;
          vec2 direction=vec2(cos(angle),sin(angle));
          p=vec2(.84,.543)*(s.z-.66)*1.5+direction*t*(.65+3.7*s.y)-vec2(0.,t*t*1.8);
          p/=max(.2,1.-t*s.z);
          size=2.+6.*s.y;
          alpha=step(0.,t)*(1.-smoothstep(.09,s.z,t));
        }
        gl_Position=vec4(p.x/aspect,p.y,0.,1.);
        gl_PointSize=size*scale;
      }
    `,
    fragmentShader:`
      varying float alpha;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(1.,.31+.55*exp(-r*9.),.055,alpha*(1.-smoothstep(.0,.5,r)));
      }
    `
  })
  const points=new T.Points(geo,mat)
  points.frustumCulled=false
  points.renderOrder=20
  return points
}
