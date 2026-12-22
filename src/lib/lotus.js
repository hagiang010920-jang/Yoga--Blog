// Hoa sen 3 chiều vẽ bằng WebGL2, không cần thư viện. Cánh là mặt cong thật nên khép và nở tự nhiên.
// Kiểu: 'ngoc' (ngọc trai, có sáng tối), 'net' (nét vàng mảnh), 'tren' (nhìn từ trên xuống).
const VS = `#version 300 es
precision highp float;
in vec2 p; // u: -1..1 ngang cánh, v: 0..1 dọc cánh
uniform float az, len, wid, open, curl, cup, tilt, aspect, zoom, lift, flip, kind, off, bloom;
out vec2 uv; out vec3 pos; out vec3 nor; 
vec3 spin(vec3 q){ float c=cos(az), s=sin(az); return vec3(q.x*c+q.z*s, q.y, -q.x*s+q.z*c); }
vec3 surf(vec2 q){
  float u=q.x, v=q.y;
  if(kind>1.5){ // đài sen
    float a=u*3.14159265, r=v<.7?mix(.07,.19,smoothstep(0.,.7,v)):.19*(1.-(v-.7)/.3), y=v<.7?v/.7*.27:.27+.018*sin((v-.7)/.3*1.57);
    return vec3(r*sin(a), y, r*cos(a));
  }
  float a=open+curl*.5, c=curl, th=a-c*v;
  float r=(cos(th)-cos(a))/c, y=(sin(a)-sin(th))/c;
  float w=kind>.5 ? wid : wid*(.16*(1.-v)*(1.-v)+pow(max(sin(3.14159265*pow(v,1.3)),0.),.82))*(1.-.12*v);
  float x=w*sin(u*cup)/cup, z=w*(1.-cos(u*cup))/cup;
  // mép cánh lượn rất nhẹ
  z+=kind>.5?0.:.018*bloom*sin(v*7.+az*3.)*u*u*u;
  return spin(vec3(x, y*len+sin(th)*z, .055+r*len-cos(th)*z));
}
void main(){
  float e=.004; vec2 q=vec2(p.x, clamp(p.y,.006,.994));
  vec3 P=surf(q);
  nor=cross(surf(q+vec2(e,0))-surf(q-vec2(e,0)), surf(q+vec2(0,e))-surf(q-vec2(0,e)));
  uv=p; pos=P; P.y=(P.y+lift)*flip;
  float c=cos(tilt), s=sin(tilt);
  vec3 V=vec3(P.x, P.y*c-P.z*s, P.y*s+P.z*c);
  float d=1./(1.-V.z*.13);
  gl_Position=vec4(V.x*zoom*d/aspect, V.y*zoom*d+off, -V.z*.3, 1.);
}`;
const FS = `#version 300 es
precision highp float;
in vec2 uv; in vec3 pos; in vec3 nor;
layout(location=0) out vec4 o; layout(location=1) out vec4 oid;
uniform float kind, tilt, flip, layer, bloom, seed; uniform int look;
const vec3 GOLD=vec3(.70,.54,.34);
float line(float d,float px){ float w=fwidth(d); return 1.-smoothstep(px*w-w*.6,px*w+w*.6,d); }
void main(){
  vec3 V=vec3(0.,sin(tilt),cos(tilt)), N=normalize(nor); float nv=dot(N,V), face=nv<0.?1.:.5;
  if(nv<0.) N=-N; nv=abs(nv);
  float u=abs(uv.x), v=uv.y; vec3 c;
  // gân cánh: các đường cong chụm ở gốc và ở đầu cánh
  float g=0.; for(int i=1;i<5;i++) g=max(g,line(abs(u-float(i)*.2),.5)); g=max(g,line(u,.55));
  g*=smoothstep(.08,.3,v)*(1.-smoothstep(.62,.93,v+.12*u));
  float edge=line(1.-u,look==0?.9:1.5);
  if(kind>1.5){
    float top=step(.7,v), r=(1.-v)/.3, a=uv.x*3.14159;
    float dots=0.; vec2 q=vec2(sin(a),cos(a))*r;
    for(int i=0;i<9;i++){ float k=float(i); vec2 s=i==0?vec2(0.):(i<4?.36:.72)*vec2(sin(k*(i<4?2.094:1.2566)),cos(k*(i<4?2.094:1.2566))); dots=max(dots,1.-smoothstep(.10,.13,length(q-s))); }
    c=mix(vec3(.80,.66,.42),vec3(.93,.83,.62),top); c*=.82+.22*max(dot(N,normalize(vec3(-.4,.8,.45))),0.); c=mix(c,vec3(.62,.46,.25),dots*top);
    if(look!=0) c=mix(vec3(.97,.93,.85),GOLD,max(dots*top,line(abs(v-.7),1.2)));
  } else if(kind>.5){ c=mix(vec3(.86,.70,.42),vec3(.74,.53,.24),smoothstep(.8,.86,v)); if(look==0) c*=.85+.3*v; }
  else if(look==0){
    vec3 L=normalize(vec3(-.5,.75,.55));
    float dif=dot(N,L), wrap=clamp((dif+.55)/1.55,0.,1.);
    vec3 warm=vec3(.90,.80,.63), pearl=vec3(.985,.978,.965), tip=vec3(.93,.83,.66);
    c=mix(warm,pearl,smoothstep(.02,.52,v)); c=mix(c,tip,smoothstep(.80,1.,v)*.75);
    vec3 shade=mix(vec3(.66,.635,.61),vec3(1.02,1.02,1.015),smoothstep(.12,.92,wrap));
    c*=shade; 
    c+=vec3(.05,.035,.015)*pow(1.-nv,2.);                       // ánh sáng xuyên mép cánh
    c*=mix(1.,.80,(1.-smoothstep(.0,.38,v))*bloom);             // tối dần vào lòng hoa
    c=mix(c,GOLD,g*.16); c=mix(c,vec3(.80,.66,.46),edge*.75);
  } else if(look==1){
    c=mix(vec3(.93,.885,.81),vec3(.995,.985,.965),smoothstep(.0,.55,v));
    c=mix(c,GOLD,g*.45);
  } else {
    vec3 a=mix(vec3(.84,.74,.58),vec3(.965,.93,.87),layer);
    c=mix(a*.90,mix(a,vec3(1.),.62),smoothstep(.15,.95,v));
    c=mix(c,GOLD,g*.40); c=mix(c,vec3(1.,.99,.96),line(1.-u,3.6));
  }
  float al=1.; if(flip<0.) al=.26*(1.-smoothstep(.0,.5,pos.y));
  o=vec4(c*al,al); oid=vec4((seed+1.)/255.,face,0.,1.);
}`;

// Lượt hai cho kiểu nét: kẻ viền ở chỗ hai cánh khác nhau gặp nhau, nên nét luôn liền
const VS2 = `#version 300 es
in vec2 p; void main(){ gl_Position=vec4(p.x,p.y*2.-1.,0.,1.); }`;
const FS2 = `#version 300 es
precision highp float; uniform sampler2D ca, ia; uniform float px; out vec4 o;
void main(){
  ivec2 q=ivec2(gl_FragCoord.xy), m=textureSize(ca,0)-1; vec4 c=texelFetch(ca,q,0); vec2 me=texelFetch(ia,q,0).xy; float n=0.;
  for(int i=0;i<16;i++){ float a=float(i)*.3927, r=i%2==0?px:px*.55; ivec2 k=clamp(q+ivec2(round(vec2(cos(a),sin(a))*r)),ivec2(0),m);
    vec2 d=abs(texelFetch(ia,k,0).xy-me); n+=step(.003,d.x+d.y); }
  float e=smoothstep(.0,.42,n/16.)*.95; vec3 g=vec3(.66,.49,.28);
  o=vec4(mix(c.rgb,g,e),max(c.a,e));
}`;

const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => a + (b - a) * k;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };

// n: số cánh, open: góc ngả khi nở hết (độ), s..e: khoảng thời gian lớp này nở
const SIDE = [
  { n: 8, open: 74, len: 1.06, wid: 0.37, curl: 0.95, s: 0.0, e: 0.6 },
  { n: 8, open: 59, len: 1.07, wid: 0.385, curl: 0.9, s: 0.1, e: 0.74 },
  { n: 7, open: 48, len: 0.98, wid: 0.37, curl: 0.92, s: 0.22, e: 0.88 },
  { n: 5, open: 37, len: 0.78, wid: 0.31, curl: 1.0, s: 0.36, e: 1 },
];
const TOP = [
  { n: 12, open: 84, len: 1.3, wid: 0.29, curl: 0.3, s: 0.0, e: 0.6 },
  { n: 12, open: 74, len: 1.09, wid: 0.26, curl: 0.4, s: 0.1, e: 0.74 },
  { n: 12, open: 64, len: 0.88, wid: 0.21, curl: 0.5, s: 0.22, e: 0.88 },
  { n: 12, open: 54, len: 0.66, wid: 0.155, curl: 0.6, s: 0.36, e: 1 },
];
const LOOKS = {
  ngoc: { look: 0, tilt: 0.56, zoom: 0.92, off: -0.36, rows: SIDE, wild: 1, mirror: true },
  net: { look: 1, tilt: 0.36, zoom: 0.92, off: -0.56, rows: SIDE, wild: 0.6, mirror: false },
  tren: { look: 2, tilt: 1.5708, zoom: 0.7, off: 0, rows: TOP, wild: 0, mirror: false },
};

export function createLotus(canvas, style = 'ngoc') {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  const program = (vs, fs) => {
    const pr = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(pr, sh);
    }
    gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    return pr;
  };
  let pg, pg2;
  try { pg = program(VS, FS); pg2 = program(VS2, FS2); } catch (e) { console.error(e); return null; }
  gl.useProgram(pg);
  const U = new Proxy({}, { get: (m, k) => (m[k] ??= gl.getUniformLocation(pg, k)) });
  const NU = 20, NV = 36, verts = [], idx = [];
  for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) verts.push((i / NU) * 2 - 1, j / NV);
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + NU + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  let S = LOOKS[style] ?? LOOKS.ngoc, last = 1;

  let fb = null, tex = [];
  function target(w, h) {
    if (fb && fb.w === w && fb.h === h) return gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    tex.forEach((x) => gl.deleteTexture(x)); if (fb) { gl.deleteRenderbuffer(fb.z); gl.deleteFramebuffer(fb); }
    fb = gl.createFramebuffer(); fb.w = w; fb.h = h;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    tex = [0, 1].map((i) => {
      const x = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, x, 0);
      return x;
    });
    fb.z = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, fb.z);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, fb.z);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
  }

  const part = (o) => { for (const k in o) gl.uniform1f(U[k], o[k]); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0); };

  function flower(t, flip) {
    gl.uniform1f(U.flip, flip);
    const yaw = 0.2 + t * 0.35;
    S.rows.forEach((r, l) => {
      const k = ease((t - r.s) / (r.e - r.s));
      for (let i = 0; i < r.n; i++) {
        const id = l * 20 + i, shell = 0.96 - l * 0.17 - i * 0.02, // lúc còn nụ, các cánh lồng vào nhau như từng lớp vỏ
          w = S.wild;
        part({
          kind: 0, layer: l / 3, bloom: k, seed: id,
          az: yaw + ((i + (l % 2) / 2) / r.n) * Math.PI * 2 + rnd(id) * 0.07 * w,
          len: mix(shell, r.len * (1 + rnd(id + 50) * 0.05 * w), k),
          wid: mix(0.37 * shell, r.wid, k),
          open: mix(-0.05, ((r.open + rnd(id + 90) * 5 * w) * Math.PI) / 180, k),
          curl: mix(1.8, r.curl, k), cup: mix(1.45, S.look === 2 ? 0.6 : 1.15, k),
        });
      }
    });
    const h = ease((t - 0.35) / 0.5);
    if (h > 0.01) {
      const n = S.look === 0 ? 64 : 36;
      for (let i = 0; i < n; i++) part({ kind: 1, seed: 200, az: (i / n) * Math.PI * 2 + rnd(i) * 0.05, len: (0.36 + rnd(i + 7) * 0.05) * h, wid: 0.0075, open: mix(0.1, 0.62 + rnd(i + 30) * 0.22, h), curl: 0.5, cup: 0.5 });
      part({ kind: 2, seed: 210, az: 0 });
    }
  }

  function draw(t = last) {
    last = t;
    const w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(3, Math.max(2, (devicePixelRatio || 1) * 1.25));
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); }
    const pen = S.look > 0;
    gl.useProgram(pg);
    if (pen) target(canvas.width, canvas.height); else gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1i(U.look, S.look); gl.uniform1f(U.tilt, S.tilt); gl.uniform1f(U.aspect, w / h);
    gl.uniform1f(U.zoom, S.zoom); gl.uniform1f(U.off, S.off); gl.uniform1f(U.lift, S.mirror ? 0.13 : 0.08);
    if (S.mirror) { flower(t, -1); gl.clear(gl.DEPTH_BUFFER_BIT); }
    flower(t, 1);
    if (!pen) return;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.useProgram(pg2);
    gl.uniform1i(gl.getUniformLocation(pg2, 'ca'), 0); gl.uniform1i(gl.getUniformLocation(pg2, 'ia'), 1);
    gl.uniform1f(gl.getUniformLocation(pg2, 'px'), Math.max(1.2, 0.75 * d));
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
  }
  new ResizeObserver(() => draw()).observe(canvas);
  return { draw, setStyle(n) { S = LOOKS[n] ?? S; draw(); } };
}
