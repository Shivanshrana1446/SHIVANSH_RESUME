import * as T from 'three'

export function glass(source:T.Texture,low:boolean){
  const pos:number[]=[],centers:number[]=[],edges:number[]=[],seeds:number[]=[]
  const count=low?20:32
  const random=Math.random
  const angles=Array.from({length:count},(_,i)=>(i+random()*.75)*Math.PI*2/count)
  let prev=angles.map(()=>new T.Vector2())
  function triangle(a:T.Vector2,b:T.Vector2,c:T.Vector2){
    const center=a.clone().add(b).add(c).divideScalar(3)
    const seed=random()
    for(const p of [a,b,c]){
      pos.push(p.x,p.y,0)
      centers.push(center.x,center.y)
      seeds.push(seed)
    }
    edges.push(1,0,0,0,1,0,0,0,1)
  }
  for(const r of [.025,.053,.095,.16,.25,.39,.57,.85,1.26,1.9,3,5,8]){
    const ring=angles.map(a=>new T.Vector2(1,0).multiplyScalar(r*(.82+.35*random())).rotateAround(new T.Vector2(),a+(random()-.5)*.115))
    ring.forEach((p,i)=>{
      const j=(i+1)%count
      triangle(prev[i],p,ring[j])
      if(r>.025) triangle(prev[i],ring[j],prev[j])
    })
    prev=ring
  }
  const geometry=new T.BufferGeometry()
  for(const [name,data,n] of [['position',pos,3],['centerXY',centers,2],['edge',edges,3],['seed',seeds,1]] as const)
    geometry.setAttribute(name,new T.Float32BufferAttribute(data,n))
  const material=new T.ShaderMaterial({
    transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,
    uniforms:{source:{value:source},age:{value:0},aspect:{value:1}},
    vertexShader:`
      attribute vec2 centerXY;
      attribute vec3 edge;
      attribute float seed;
      uniform float age,aspect;
      varying vec3 e;
      varying vec2 coord;
      varying float glint,crack,flight;
      void main(){
        vec2 axis=vec2(.84,.543);
        float radius=length(centerXY-axis*clamp(dot(centerXY,axis),-.58,.58));
        float wave=age-radius*.063;
        crack=smoothstep(0.,.022,wave);
        flight=max(0.,wave-.16-.105*seed);
        e=edge;
        e.y+=step(.22,seed)*.13*(1.-smoothstep(.10,.25,wave));
        e.x+=step(.58,seed)*.1*(1.-smoothstep(.10,.25,wave));
        float a=flight*(3.+seed*11.);
        vec3 local=vec3(position.xy-centerXY,0.);
        local.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*local.xz;
        a*=.61;
        local.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*local.xy;
        float depth=1.-flight*(.45+seed*1.15)-local.z;
        vec2 velocity=normalize(centerXY)*(.17+.8*seed)+vec2(.12*sin(51.*seed),.2);
        vec2 p=local.xy+centerXY+velocity*flight-vec2(0.,1.38*flight*flight);
        gl_Position=vec4(p.x/aspect,p.y,0.,depth);
        coord=position.xy/vec2(aspect,1.)*.5+.5;
        glint=pow(abs(sin(a*1.7+seed*19.)),14.);
      }
    `,
    fragmentShader:`
      uniform sampler2D source;
      varying vec3 e;
      varying vec2 coord;
      varying float glint,crack,flight;
      void main(){
        vec3 lines=e/max(fwidth(e),vec3(.00001));
        float d=min(lines.x,min(lines.y,lines.z));
        float rim=exp(-d*1.85)+.14*exp(-d*.27);
        vec3 image=texture2D(source,coord).rgb;
        float fade=smoothstep(.0,.48,flight);
        vec3 reflection=mix(vec3(.58,.78,1.),vec3(1.,.48,.16),smoothstep(.24,.65,coord.y));
        float shine=crack*(rim+.55*glint*(.09+fade));
        vec3 color=image*(1.-.75*fade)+reflection*shine;
        gl_FragColor=vec4(color,min(1.,1.-fade*.78+shine)*(1.-smoothstep(.65,1.4,flight)));
      }
    `
  })
  const mesh=new T.Mesh(geometry,material)
  mesh.frustumCulled=false
  return mesh
}
