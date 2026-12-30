import{a as i,c as e,d as t,f as a,i as n,l as r,n as o,o as s,p as c,r as l,s as u,t as d,u as f}from"./terra-noite.C4U9YNDn.js";import{t as p}from"./sorteio.B06j1SJG.js";import{$ as m,B as h,C as g,Ct as _,Dn as v,En as y,Fn as b,G,Hn as S,N,On as w,Ot as T,Pt as ee,Q as E,Qn as D,Tt as O,Xn as te,Zn as k,_n as ne,a as A,at as re,bt as ie,d as ae,et as oe,g as se,jn as ce,kn as le,m as ue,o as j,ot as M,q as de,s as et,st as C,wn as tt,x,xt as nt,yn as rt}from"./three.core.BWEr5lQI.js";var it=40,at=24,F=Math.PI*2,ot=(e,t,n)=>Math.max(t,Math.min(n,e)),st=e=>e*e*e*(e*(6*e-15)+10),ct=(e,t)=>t+F*Math.round((e-t)/F),lt=3.1,I=256,ut=10;function L(e,t){let n=Float32Array.from({length:t*t},e);return(e,r)=>{let i=e/I*t,a=r/I*t,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=c*c*(3-2*c),d=l*l*(3-2*l),f=o%t,p=s%t*t,m=(o+1)%t,h=(s+1)%t*t,g=n[f+p]+(n[m+p]-n[f+p])*u;return g+(n[f+h]+(n[m+h]-n[f+h])*u-g)*d}}function dt(e,t){let n=Array.from({length:t*t},()=>[e(),e(),.72+.5*e(),e()]);return(e,r)=>{let i=e/I*t,a=r/I*t,o=0,s=.5;for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let c=Math.floor(i)+r,l=Math.floor(a)+e,[u,d,f,p]=n[(c+t)%t+(l+t)%t*t],m=f*f-(c+u-i)**2-(l+d-a)**2;m>o&&([o,s]=[m,p])}return{alto:Math.sqrt(o),tom:s}}}function en(){let e=p(1954),t=L(e,4),n=L(e,8),r=L(e,16),i=L(e,32),a=L(e,64),o=L(e,128),s=(e,t)=>{let o=(n(e,t)-.5)*10,s=e=>1-Math.abs(e*2-1);return s(r((e+o+I)%I,t))*1.1+s(i(e,(t+o+I)%I))*.6+s(a(e,t))*.22},c=dt(e,20),l=dt(e,44),u=(e,t)=>c(e,t).alto+l(e,t).alto*.34,d=(e,t)=>r(e,t)*1.1+i(e,t)*.55+a(e,t)*.26+n(e,t)*.8,f=Array.from({length:256},()=>e()<.44?.35+e()*.65:0),m=Array.from({length:64},()=>.5+e()*.22);return[()=>[1,1,0,0],(e,t)=>{let r=e%64<1.5,o=t%128<1.5;return[1.02-(n(e,t)*.06+a(e,t)*.03+i(e,t*.12%I)*.05)-(r||o?.16:0),0,r?.3:0,o?.3:0]},e=>{let t=e/I*Math.PI*2*16;return[.93+.07*Math.sin(t),0,Math.cos(t)*.62,0]},(e,t)=>{let n=s(e,t);return[.78+n*.2,0,(s((e+1)%I,t)-n)*5.2,(s(e,(t+1)%I)-n)*5.2]},(e,t)=>{let n=e%32,r=t%32,i=n<1.4||r<1.4||n>30.6||r>30.6,a=Math.abs(n-16)+Math.abs(r-16)>27,o=n%8<.9,s=m[Math.floor(e/32)+Math.floor(t/32)*8];return[i||a?1.7:o?s+.3:s,0,0,0]},(e,n)=>{let s=n%32<1.2?.12:0,c=Math.hypot(e%32-16,n%32-16)<1.3?.14:0;return[1.16-(t(e,n)*.1+r(e,n)*.09+o(e,n)*.08+i(e,n*.08%I)*.14)-s-c,0,(a(e,n)-.5)*.16,(a(n,e)-.5)*.16+(s?.25:0)]},(e,t)=>{let n=e%16,r=t%16,i=n>3&&n<13&&r>4&&r<13,a=Math.floor(e/16)+Math.floor(t/16)*16;return[i?.45:1,i?f[a]:0,0,0]},(e,t)=>{let n=e/I*Math.PI*2*16,i=t%32/32;return[.8+.22*i+r(e,t)*.14-(i<.08?.35:0),0,Math.cos(n)*.55,i<.08?.5:0]},(e,t)=>{let n=u(e,t),{alto:r,tom:i}=c(e,t);return[.35+.62*r+.36*i,0,(n-u((e+1)%I,t))*5,(n-u(e,(t+1)%I))*5]},(e,t)=>{let n=d(e,t);return[n/2.7,0,(n-d((e+1)%I,t))*6.5,(n-d(e,(t+1)%I))*6.5]}]}var tn=e=>Math.max(0,Math.min(255,Math.round(e))),R=new k,nn=new k,rn=new ue,z=new re,B=new k(0,1,0),V=class{pos=[];nor=[];uv=[];cor=[];pele=[];ind=[];por(e,t,n=new M){let r=this.pos.length/3,i=e.getAttribute(`position`),a=e.getAttribute(`normal`),o=e.getAttribute(`uv`),s=typeof t.cor==`string`?new ue(t.cor):t.cor,[c,l]=t.vezes??[1,1];z.getNormalMatrix(n);for(let e=0;e<i.count;e++)R.fromBufferAttribute(i,e).applyMatrix4(n),nn.fromBufferAttribute(a,e).applyMatrix3(z).normalize(),this.pos.push(R.x,R.y,R.z),this.nor.push(nn.x,nn.y,nn.z),this.uv.push((o?o.getX(e):0)*c,(o?o.getY(e):0)*l),rn.copy(s),t.tingir?.(R,rn),this.cor.push(rn.r,rn.g,rn.b),this.pele.push(t.camada??0,t.luz??0,t.metal??0,t.tom??.35);let u=e.index;if(u)for(let e=0;e<u.count;e++)this.ind.push(r+u.getX(e));else for(let e=0;e<i.count;e++)this.ind.push(r+e);return e.dispose(),this}barra(e,t,n,r){let i=new k().subVectors(t,e),a=i.length(),o=new x(n/2,n/2,a,4,1,!0),s=new M().compose(new k().addVectors(e,t).multiplyScalar(.5),new T().setFromUnitVectors(B,i.divideScalar(a)),new k(1,1,1));return this.por(o,r,s)}caixa(e,t,n,r,i,a,o,s=0){return this.por(new A(r,i,a),o,new M().makeRotationY(s).setPosition(e,t+i/2,n))}tubo(e,t,n,r,i,a,o,s=20,c=!0){return this.por(new x(i,r,a,s,1,c),o,new M().makeTranslation(e,t+a/2,n))}pronto(){let e=new et;return e.setAttribute(`position`,new j(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new j(new Float32Array(this.nor),3)),e.setAttribute(`uv`,new j(new Float32Array(this.uv),2)),e.setAttribute(`cor`,new j(new Float32Array(this.cor),3)),e.setAttribute(`pele`,new j(new Float32Array(this.pele),4)),e.setIndex(new j(this.pos.length/3>65535?new Uint32Array(this.ind):new Uint16Array(this.ind),1)),e.computeBoundingSphere(),e}},H=(e,t=28,n=0,r=Math.PI*2)=>new de(e.map(([e,t])=>new te(e,t)),t,n,r),an=(e,t,n=20)=>new se(e,t,n),on=(e,t=24,n=16)=>new ce(e,t,n);function sn(e,t){let n=new Float32Array(e*3),r=new Float32Array(e*3),i=new Float32Array(e*3);for(let a=0;a<e;a++){let e=t(a);e.p.toArray(n,a*3),e.c.toArray(r,a*3),i.set([e.t,e.fase??0,e.sorte??0],a*3)}let a=new et;return a.setAttribute(`position`,new j(n,3)),a.setAttribute(`cor`,new j(r,3)),a.setAttribute(`dado`,new j(i,3)),a.computeBoundingSphere(),a}var cn=()=>({tempo:{value:0},escala:{value:1},neblina:{value:new te(14,.03)}}),ln=()=>({presenca:{value:1},destaque:{value:0},energia:{value:0}}),U=new k(-.862,.281,.421).normalize(),W=e=>new ue(e),un=W(`#ffb45c`),dn=W(`#6fa3a8`),er=`
  uniform float tempo; uniform float presenca; uniform float destaque; uniform float energia; uniform vec2 neblina;
  const vec3 LUZ = vec3(-0.862, 0.281, 0.421);
  const vec3 SOL = vec3(1.0, 0.80, 0.55);
  // O meio da câmara de bolhas: petróleo, mais claro embaixo.
  vec3 meio(float h) {
    vec3 c = mix(vec3(0.0072, 0.0640, 0.0880), vec3(0.0036, 0.0310, 0.0460), smoothstep(-0.34, -0.04, h));
    return mix(c, vec3(0.0014, 0.0140, 0.0225), smoothstep(-0.04, 0.32, h));
  }
  float grao() { return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); }
  // Sumir por pontinhos dispensa ordenar transparências.
  void desbotar() { if (presenca < 0.995 && grao() > presenca) discard; }
  vec3 clarear(vec3 c) { return c * (destaque > 0.0 ? 1.0 + 0.5 * destaque : 1.0 + 0.55 * destaque); }
  vec3 enevoar(vec3 c, vec3 p) {
    vec3 d = p - cameraPosition;
    float l = length(d);
    return mix(c, meio(d.y / l), 1.0 - exp(-max(0.0, l - neblina.x) * neblina.y));
  }`,P=(e,t)=>({...e,...t}),tr=`
  attribute vec3 cor; attribute vec4 pele;
  varying vec3 vCor; varying vec4 vPele; varying vec2 vUv; varying vec3 vN; varying vec3 vP;
  void main() {
    vec4 p = vec4(position, 1.0);
    vec3 n = normal;
    #ifdef USE_INSTANCING
      p = instanceMatrix * p;
      n = mat3(instanceMatrix) * n;
    #endif
    p = modelMatrix * p;
    vN = mat3(modelMatrix) * n;
    vP = p.xyz;
    vUv = uv;
    vCor = cor;
    vPele = pele;
    gl_Position = projectionMatrix * viewMatrix * p;
  }`,nr=`
  precision highp sampler2DArray;
  uniform sampler2DArray peles; uniform vec4 lampada; uniform vec3 lampadaCor; uniform float sol;
  varying vec3 vCor; varying vec4 vPele; varying vec2 vUv; varying vec3 vN; varying vec3 vP;
  ${er}
  void main() {
    desbotar();
    vec4 t = texture(peles, vec3(vUv, floor(vPele.x + 0.5)));
    vec3 V = normalize(cameraPosition - vP);
    vec3 N = normalize(vN);
    if (!gl_FrontFacing) N = -N;
    // Relevo guardado nos canais b e a, aplicado sem precisar de tangentes na geometria.
    vec3 q0 = dFdx(vP); vec3 q1 = dFdy(vP); vec2 s0 = dFdx(vUv); vec2 s1 = dFdy(vUv);
    vec3 T = q0 * s1.y - q1 * s0.y; vec3 B = q1 * s0.x - q0 * s1.x;
    float m = max(dot(T, T), dot(B, B));
    vec2 r = (t.ba - 0.50196) * 2.0;
    if (m > 0.0) N = normalize(N + (T * r.x + B * r.y) * inversesqrt(m) * sign(s0.x * s1.y - s1.x * s0.y));
    float metal = vPele.z;
    vec3 tinta = vCor * t.r * 2.0;
    float l = dot(N, LUZ);
    float d = max(0.0, l) * 0.88 + 0.12 * max(0.0, l * 0.5 + 0.5);
    vec3 ceu = mix(vec3(0.006, 0.026, 0.034), vec3(0.030, 0.118, 0.146), N.y * 0.5 + 0.5);
    vec3 H = normalize(LUZ + V);
    float nv = max(0.0, dot(N, V));
    float fres = pow(1.0 - nv, 4.0);
    float esp = pow(max(0.0, dot(N, H)), mix(18.0, 60.0, metal)) * mix(0.18, 1.5, metal);
    vec3 R = reflect(-V, N);
    // Sem mapa de ambiente: o metal reflete o próprio meio e a primeira luz.
    vec3 volta = mix(vec3(0.012, 0.050, 0.062), vec3(0.120, 0.330, 0.370), smoothstep(-0.5, 0.9, R.y)) + SOL * 0.9 * pow(max(0.0, dot(R, LUZ)), 5.0);
    vec3 c = tinta * (SOL * d * 1.7 * sol + ceu) * (1.0 - metal * 0.72);
    c += mix(vec3(0.05), tinta, metal) * (SOL * esp * sol + volta * (0.10 + 0.95 * metal));
    c += vec3(0.16, 0.36, 0.39) * fres * (0.35 + 0.4 * sol);
    vec3 Lp = lampada.xyz - vP;
    float d2 = dot(Lp, Lp);
    c += (tinta * (1.0 - 0.5 * metal) + 0.1 * metal) * lampadaCor * max(0.0, dot(N, Lp) / sqrt(d2 + 1e-5) * 0.8 + 0.2) / (1.0 + d2 * lampada.w);
    // Janelas e lâmpadas: âmbar, com algumas brancas e frias.
    vec3 acesa = vPele.w < 0.75 ? mix(vec3(1.0, 0.50, 0.17), vec3(1.0, 0.72, 0.40), vPele.w) : vec3(0.72, 0.90, 0.92);
    c += acesa * t.g * vPele.y * (0.75 + 0.75 * energia);
    c += vec3(1.0, 0.55, 0.2) * max(0.0, destaque) * (0.05 + 0.5 * fres);
    gl_FragColor = vec4(enevoar(clarear(c), vP), 1.0);
    #include <colorspace_fragment>
  }`;function K(e,t,n){return new v({uniforms:{...P(e,t),peles:{value:n.peles},lampada:{value:n.lampada??new D(0,1e4,0,1)},lampadaCor:{value:n.lampadaCor??new ue(0,0,0)},sol:{value:n.sol??1}},vertexShader:tr,fragmentShader:nr,side:n.dupla?2:0})}var rr=`
  varying vec3 vN; varying vec3 vP; varying vec2 vUv;
  void main() {
    vec4 p = modelMatrix * vec4(position, 1.0);
    vN = mat3(modelMatrix) * normal;
    vP = p.xyz;
    vUv = uv;
    gl_Position = projectionMatrix * viewMatrix * p;
  }`,ir=`
  uniform sampler2D mapa; uniform float chegou; uniform vec3 media; uniform vec3 ar; uniform float forca;
  #ifdef COM_NOITE
    uniform sampler2D noite; uniform float chegouNoite; uniform sampler2D nuvens; uniform float chegouNuvens;
  #endif
  #ifdef COM_ANEL
    uniform sampler2D aneis; uniform vec3 eixo; uniform vec3 centro; uniform float raio;
  #endif
  varying vec3 vN; varying vec3 vP; varying vec2 vUv;
  ${er}
  void main() {
    desbotar();
    vec3 N = normalize(vN);
    vec3 V = normalize(cameraPosition - vP);
    float l = dot(N, LUZ);
    float dia = smoothstep(-0.14, 0.62, l);
    #ifdef COM_ANEL
      float k = -dot(vP - centro, eixo) / dot(eixo, LUZ);
      float u = (length(vP + LUZ * k - centro) / raio - 1.236) / 1.034;
      if (k > 0.0 && u > 0.0 && u < 1.0) dia *= 1.0 - 0.8 * texture2D(aneis, vec2(u, 0.5)).a;
    #endif
    vec3 t = mix(media, texture2D(mapa, vUv).rgb, chegou);
    float borda = 1.0 - max(0.0, dot(N, V));
    #ifdef COM_NOITE
      // Mar um pouco mais claro que no mapa, que foi feito sem o azul do ar; por cima, as nuvens.
      float mar = smoothstep(0.0, 0.05, t.b - t.r);
      t = t * 1.12 + vec3(0.004, 0.026, 0.048) * mar;
      float nuvem = texture2D(nuvens, vUv + vec2(tempo * 0.0002, 0.0)).r * chegouNuvens;
      t = mix(t, vec3(0.86, 0.88, 0.87), nuvem * 0.92);
    #endif
    vec3 c = t * SOL * dia * forca * (1.0 - 0.45 * borda * borda);
    c += t * vec3(0.012, 0.046, 0.058);
    #ifdef COM_NOITE
      vec3 H = normalize(LUZ + V);
      c += SOL * pow(max(0.0, dot(N, H)), 90.0) * 0.5 * mar * (1.0 - nuvem) * dia;
      float escuro = smoothstep(0.14, -0.08, l) * chegouNoite;
      float cidade = smoothstep(0.010, 0.085, texture2D(noite, vUv, -0.7).r);
      float clarao = smoothstep(0.003, 0.045, texture2D(noite, vUv, 2.6).r);
      c += escuro * (1.0 - nuvem * 0.7) * (vec3(1.0, 0.62, 0.27) * cidade * (2.2 + 1.8 * energia) + vec3(1.0, 0.40, 0.11) * clarao * (0.42 + 0.4 * energia));
    #endif
    c += ar * pow(borda, 2.6) * (dia * 1.15 + 0.16);
    c += vec3(1.0, 0.55, 0.2) * max(0.0, destaque) * 0.55 * pow(borda, 3.0);
    gl_FragColor = vec4(enevoar(clarear(c), vP), 1.0);
    #include <colorspace_fragment>
  }`;function ar(e,t,n){return new v({defines:{...n.noite?{COM_NOITE:``}:{},...n.anel?{COM_ANEL:``}:{}},uniforms:{...P(e,t),mapa:{value:null},chegou:{value:0},media:{value:W(n.media)},ar:{value:n.ar},forca:{value:n.forca??1.55},...n.noite?{noite:{value:null},chegouNoite:{value:0},nuvens:{value:null},chegouNuvens:{value:0}}:{},...n.anel?{aneis:{value:null},eixo:{value:n.anel.eixo},centro:{value:n.anel.centro},raio:{value:n.anel.raio}}:{}},vertexShader:rr,fragmentShader:ir})}function or(e,t,n={}){return new v({uniforms:{...P(e,t),menor:{value:n.menor??1.5},oca:{value:n.oca??.6},...n.uniformes},vertexShader:`
      attribute vec3 cor; attribute vec3 dado;
      uniform float escala; uniform float menor;
      ${Object.entries(n.uniformes??{}).map(([e,t])=>`uniform ${sr(t.value)} ${e};`).join(` `)}
      varying vec3 vCor; varying float vA; varying float vG;
      uniform float tempo; uniform float presenca; uniform float destaque; uniform float energia;
      void main() {
        vec3 p = position; vec3 c = cor; float a = 1.0; float tam = dado.x;
        ${n.mover??``}
        vec4 v = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * v;
        float px = tam * escala / max(0.05, -v.z);
        a *= min(1.0, px / menor);
        gl_PointSize = clamp(px, menor, 90.0);
        // Encostou na câmera: some antes de virar um borrão.
        a *= smoothstep(0.25, 0.9, -v.z);
        vG = smoothstep(5.0, 15.0, px);
        vA = a * presenca * (destaque > 0.0 ? 1.0 + 0.5 * destaque : 1.0 + 0.6 * destaque);
        vCor = c;
      }`,fragmentShader:`
      uniform float oca;
      varying vec3 vCor; varying float vA; varying float vG;
      void main() {
        vec2 q = gl_PointCoord * 2.0 - 1.0;
        float d = dot(q, q);
        if (d > 1.0 || vA < 0.004) discard;
        float corpo = mix(1.0, 0.42 + 0.85 * smoothstep(0.25, 0.85, d) + 0.9 * smoothstep(0.22, 0.0, length(q - vec2(-0.34, -0.36))), vG * oca);
        gl_FragColor = vec4(vCor * corpo, min(1.0, vA) * (1.0 - smoothstep(0.55, 1.0, d)));
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,depthTest:!n.semProfundidade,blending:n.soma===!1?1:2})}var sr=e=>typeof e==`number`?`float`:e instanceof te?`vec2`:e instanceof D?`vec4`:`vec3`,cr=`
  attribute float u;
  uniform float escala; uniform vec4 pulsos; uniform float comprimento; uniform float grossura; uniform float ate; uniform float forca; uniform float ambiente;
  uniform float tempo; uniform vec3 trecho;
  varying float vLuz; varying float vA; varying float vPx;
  float onda(float onde) {
    float d = (u - onde) * comprimento;
    return exp(-d * d * 5.0) + (d < 0.0 ? 0.62 * exp(d * 0.75) : 0.0);
  }
  void main() {
    vec4 v = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * v;
    float luz = max(max(onda(pulsos.x), onda(pulsos.y)), max(onda(pulsos.z), onda(pulsos.w)));
    // De perto a conta cresce menos do que a perspectiva manda, para o fio não tapar o tema.
    float longe = max(0.2, -v.z);
    float px = grossura * escala / longe * pow(longe / ambiente, 0.42) * (1.0 + 0.55 * luz);
    gl_PointSize = clamp(px, 1.5, 120.0);
    vPx = gl_PointSize;
    vLuz = luz;
    // De perto, o fio dos outros temas recua para não embaralhar a imagem nem o texto.
    float fora = smoothstep(trecho.y, trecho.y * 2.2, abs(u - trecho.x));
    vA = forca * smoothstep(0.15, 0.6, longe) * step(u, ate) * mix(1.0, 0.16, fora * trecho.z);
  }`;function lr(e,t,n){return new v({uniforms:{...P(e,t),tinta:{value:n.tinta},forca:{value:n.forca},miolo:{value:n.miolo??0},pulsa:{value:n.pulsa??.8}},vertexShader:`
      varying vec2 q;
      void main() {
        q = position.xy;
        vec4 v = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        v.xy += position.xy * length(modelMatrix[0].xyz);
        gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      uniform vec3 tinta; uniform float forca; uniform float miolo; uniform float pulsa;
      varying vec2 q;
      ${er}
      void main() {
        float d = length(q);
        if (d > 1.0) discard;
        float f = 1.0 - d;
        float halo = f * f * f;
        float nucleo = miolo > 0.0 ? smoothstep(miolo, miolo * 0.35, d) : 0.0;
        vec3 c = mix(tinta, vec3(1.0, 0.95, 0.86), nucleo);
        float a = (halo + nucleo) * forca * (1.0 + pulsa * energia) * (destaque > 0.0 ? 1.0 + 0.4 * destaque : 1.0 + 0.6 * destaque);
        gl_FragColor = vec4(c, min(1.0, a) * presenca + (grao() - 0.5) * 0.006);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,depthTest:n.profundidade!==!1,blending:2})}var ur=.062,dr=-9,ei={vertical:!1,lente:30,meiaLargura:10,altura:.13,lugares:{espaco:{u:-.7,v:-.32,prof:-1,escala:.95},galaxias:{u:-.21,v:.38,prof:-3.5,escala:.96},planetas:{u:-.2,v:-.47,prof:1,escala:.78},satelites:{u:.115,v:.3,prof:0,escala:.84},naves:{u:.36,v:.24,prof:.4,escala:.98},chao:{u:.575,v:-.72,prof:0,escala:1}},ceu:{u:.74,v:.28,rumo:[.62,.78]}},ti={vertical:!0,lente:34,meiaLargura:3.7,altura:.12,lugares:{espaco:{u:.66,v:.56,prof:-1,escala:.44},galaxias:{u:.42,v:.21,prof:-3,escala:.62},planetas:{u:-.5,v:.12,prof:1,escala:.52},satelites:{u:.5,v:-.12,prof:0,escala:.62},naves:{u:-.55,v:-.17,prof:.4,escala:.8},chao:{u:0,v:-.57,prof:0,escala:.96}},ceu:{u:.2,v:0,rumo:[.8,.6]}},ni=e=>e<1.15?ti:ei,ri=Math.PI/180;function ii(e,t){return e.meiaLargura/(t*Math.tan(e.lente*ri/2))}function ai(e,t,n,r,i){let a=ii(e,t),o=Math.tan(e.lente*ri/2),s=Math.sin(e.altura),c=Math.cos(e.altura),l=a-i;return new k(n*l*o*t,s*(a-l)+r*l*o*c,c*(a-l)-r*l*o*s)}var oi={giro:.5,baixo:-.06,alto:.6};function si(e,t){return{x:0,y:0,z:0,giro:0,altura:e.altura,distancia:ii(e,t),lado:0,cima:0}}var q={giro:1/0,baixo:-.9,alto:1.2},J={giro:.95,baixo:.03,alto:.75},ci={espaco:{cenario:`espaco`,olhar:[.25,0,0],raio:1.75,giro:.25,altura:.12,limites:q},galaxias:{cenario:`galaxias`,olhar:[0,0,0],raio:1.75,giro:.2,altura:.16,limites:q},planetas:{cenario:`planetas`,olhar:[.2,0,0],raio:1.95,giro:-.12,altura:.16,limites:q},satelites:{cenario:`satelites`,olhar:[.1,.02,0],raio:1.42,giro:.8,altura:.02,limites:q},naves:{cenario:`naves`,olhar:[0,-.15,0],raio:1.35,giro:.5,altura:.08,limites:q},energia:{cenario:`chao`,olhar:[-1.75,.72,-.5],raio:1.4,giro:.3,altura:.12,limites:J},usina:{cenario:`chao`,olhar:[1.35,.55,-.2],raio:1.42,giro:-.22,altura:.17,limites:J}},li=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},ui=64,di=p(1972),ea=Float32Array.from({length:4096},di);function ta(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=(e,t)=>ea[(e%ui+ui)%ui+(t%ui+ui)%ui*ui];return c(n,r)*(1-o)*(1-s)+c(n+1,r)*o*(1-s)+c(n,r+1)*(1-o)*s+c(n+1,r+1)*o*s}var na=(e,t,n,r,i,a)=>Math.exp(-(((e-n)/i)**2)-((t-r)/a)**2),ra=e=>1.12+.2*Math.sin(e*.9+.7)+.09*Math.sin(e*2.3)-.5*li(-3.6,-5.4,e);function Y(e,t){let n=na(e,0,3.1,0,2.3,1),r=li(-1.75-2.5*n,-4.9-1.7*n,t),i=function(e,t){let n=0,r=1,i=.52;for(let a=0,o=1;a<5;a++,o*=2.07){let s=(1-Math.abs(ta(e*o+a*9.7,t*o+a*4.1)*2-1))**2*r;n+=s*i,r=Math.min(1,s*1.7),i*=.52}return n}(e*.34+2.2,t*.34+5.3),a=.03+.03*ta(e*1.9,t*1.9);return a+=r*(.12+i*(1.75+1.35*na(e,t,-2.4,-6,1.5,3)+1.1*na(e,t,6.3,-6,1.4,3)-.6*n)),(a+=.4*na(e,t,-3.7,-2.1,1.5,.7)+.2*na(e,t,-1.7,-3,1.1,.6))-(a+.14)*li(ra(e)-.16,ra(e)+.12,t)}var ia=[[.55,.42,.62,1],[1.3,.5,.6,.9],[2.9,-2.6,1.5,.75],[2.62,.72,.4,1],[4.6,-2,1.2,.5]];function aa({comum:e,peles:t,completo:n},r){let i=new h,[a,o]=n?[150,92]:[92,56],[s,c,l,u]=[-7,9,-8,1.75],d=new Float32Array((a+1)*(o+1)*3),f=new Float32Array(d.length),p=new Float32Array((a+1)*(o+1)),m=new k,g=0;for(let e=0;e<=o;e++)for(let t=0;t<=a;t++,g++){let n=s+(c-s)*t/a,r=l+(u-l)*(1-(1-e/o)**1.15);d.set([n,Y(n,r),r],g*3),m.set(Y(n-.04,r)-Y(n+.04,r),.08,Y(n,r-.04)-Y(n,r+.04)).normalize(),f.set([m.x,m.y,m.z],g*3),p[g]=ia.reduce((e,[t,i,a,o])=>e+o*Math.exp(-((n-t)**2+(r-i)**2)/(a*a)),0)}let y=[];for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=e*(a+1)+t;y.push(n,n+a+1,n+1,n+1,n+a+1,n+a+2)}let b=new et;b.setAttribute(`position`,new j(d,3)),b.setAttribute(`normal`,new j(f,3)),b.setAttribute(`luz`,new j(p,1)),b.setIndex(y);let G=new v({uniforms:{...e,...r,peles:{value:t}},vertexShader:`
      attribute float luz;
      varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vLuz;
      void main() {
        vL = position; vN = normal; vLuz = luz;
        vec4 p = modelMatrix * vec4(position, 1.0);
        vP = p.xyz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      precision highp sampler2DArray;
      uniform sampler2DArray peles;
      varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vLuz;
      ${er}
      void main() {
        desbotar();
        vec4 copa = texture(peles, vec3(vL.xz * 0.95, 8.0));
        float mato = smoothstep(0.045, 0.16, vL.y);
        vec3 M = normalize(vN);
        vec3 N = normalize(M + vec3(copa.b - 0.502, 0.0, copa.a - 0.502) * 1.5 * (0.2 + 0.8 * mato));
        // Encosta virada para a primeira luz ganha âmbar; a outra fica no petróleo.
        float d = max(0.0, dot(N, LUZ)) * smoothstep(-0.12, 0.3, dot(M, LUZ));
        vec3 base = mix(vec3(0.026, 0.066, 0.064), vec3(0.013, 0.050, 0.046), mato) * (0.35 + 1.0 * copa.r);
        vec3 c = base * (vec3(0.07, 0.24, 0.30) + vec3(0.12, 0.38, 0.46) * max(0.0, N.y)) + base * SOL * d * 5.2;
        c += (base * 7.0 + 0.010) * vec3(1.0, 0.50, 0.17) * vLuz * (0.75 + 0.5 * energia) * (0.3 + 0.7 * max(0.0, N.y));
        // Curvas de nível bem de leve: isto é um mapa.
        float h = vL.y * 5.0;
        float w = fwidth(h);
        c += vec3(0.10, 0.26, 0.29) * (1.0 - smoothstep(w * 0.4, w * 1.5, abs(fract(h) - 0.5))) * 0.20 * mato * smoothstep(0.7, 0.15, w);
        c = mix(c, vec3(0.030, 0.062, 0.062), smoothstep(0.018, -0.02, vL.y) * 0.8);
        // Bruma nos vales, mais grossa ao longe.
        float bruma = smoothstep(-1.8, -6.5, vL.z) * smoothstep(1.7, 0.0, vL.y);
        c = mix(c, vec3(0.012, 0.086, 0.112) + vec3(0.075, 0.034, 0.010) * exp(-pow((vL.x - 3.0) * 0.42, 2.0)), bruma * 0.72);
        float beira = smoothstep(-6.3, -3.9, vL.x + 0.35 * sin(vL.z * 1.7)) * smoothstep(8.6, 6.4, vL.x) * smoothstep(-7.9, -6.9, vL.z);
        gl_FragColor = vec4(enevoar(clarear(c), vP), beira);
        #include <colorspace_fragment>
      }`,transparent:!0}),S=new C(b,G);S.renderOrder=-5,i.add(S);let N=new v({uniforms:{...e,...r,peles:{value:t},luzes:{value:ia.map(([e,t,,n])=>new D(e,t,0,n))},doChao:{value:i.matrixWorld}},vertexShader:`
      varying vec3 vP; varying vec3 vL; varying vec3 vOlho;
      uniform mat4 doChao;
      void main() {
        // Em coordenadas do chão, e não da placa deitada.
        vL = vec3(position.x + 1.0, 0.0, 3.0 - position.y);
        vec4 p = modelMatrix * vec4(position, 1.0);
        vP = p.xyz;
        vOlho = (inverse(doChao) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      precision highp sampler2DArray;
      uniform sampler2DArray peles; uniform vec4 luzes[${ia.length}];
      varying vec3 vP; varying vec3 vL; varying vec3 vOlho;
      ${er}
      float praia(float x) { return 1.12 + 0.2 * sin(x * 0.9 + 0.7) + 0.09 * sin(x * 2.3) - 0.5 * smoothstep(-3.6, -5.4, x); }
      void main() {
        vec2 q = vL.xz;
        vec4 o1 = texture(peles, vec3(q * vec2(0.42, 0.9) + vec2(tempo * 0.010, tempo * 0.018), 9.0));
        vec4 o2 = texture(peles, vec3(q * vec2(1.1, 2.3) - vec2(tempo * 0.021, -tempo * 0.012), 9.0));
        vec2 onda = (o1.ba - 0.502) + (o2.ba - 0.502) * 0.8;
        vec3 olho = normalize(vP - cameraPosition);
        float fres = pow(1.0 - max(0.0, -olho.y), 4.0);
        vec3 c = mix(vec3(0.0022, 0.0200, 0.0290), vec3(0.0105, 0.0760, 0.1000), clamp(fres * 0.75 + onda.y * 0.55, 0.0, 1.0));
        // Cada luz da margem deita um caminho na água, na direção de quem olha.
        vec2 ida = normalize(q - vOlho.xz);
        for (int i = 0; i < ${ia.length}; i++) {
          vec2 l = luzes[i].xy - q;
          float dist = length(l);
          float desvio = (ida.x * l.y - ida.y * l.x) / dist + onda.x * 0.42;
          c += vec3(1.0, 0.47, 0.15) * luzes[i].w * exp(-desvio * desvio * 150.0) * (0.16 + 1.5 * smoothstep(0.02, 0.4, onda.y)) * 0.5 / (0.45 + dist * 0.95) * (0.8 + 0.5 * energia);
        }
        // Espuma pontilhada na beira.
        float espuma = smoothstep(0.62, 0.75, o2.r + 0.25 * o1.r) * smoothstep(0.42, 0.0, abs(vL.z - praia(vL.x)));
        c += vec3(0.16, 0.34, 0.37) * espuma * 0.5;
        float beira = smoothstep(-6.0, -3.2, vL.x + 0.35 * sin(vL.z * 1.7)) * smoothstep(8.6, 6.2, vL.x) * smoothstep(5.6, 3.2, vL.z);
        gl_FragColor = vec4(enevoar(clarear(c), vP), beira * presenca);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),w=new C(new _(17,5.6,1,1),N);return w.rotation.x=-Math.PI/2,w.position.set(1,0,3),w.renderOrder=-4,i.add(w),i}var oa=1.62,sa=[[.98,.3],[1.2,.37],[1.42,.27]],ca=.115;function la(e,t,n,r){return Array.from({length:r+1},(i,a)=>{let o=a/r;return new k().lerpVectors(e,t,o).setY(e.y+(t.y-e.y)*o-4*n*o*(1-o))})}var X=[[-2.1,.5],[-1.38,-.12],[-.64,-.76],[.1,-1.4]];function ua({comum:e,peles:t}){let n=new h,r=ln(),i=K(e,r,{peles:t,sol:.85,dupla:!0}),a=new k(X[3][0]-X[0][0],0,X[3][1]-X[0][1]).normalize(),o=Math.atan2(-a.z,a.x),s=new G(function(){let e=new V,t={cor:`#9fb3b4`,camada:0,metal:.45},n=e=>e<.86?.19-e/.86*.128:.062-.03*((e-.86)/.7600000000000001),r=[[1,1],[1,-1],[-1,-1],[-1,1]],i=(e,t)=>new k(r[t%4][0]*n(e),e,r[t%4][1]*n(e)),a=[0,.26,.48,.67,.83,.98,1.09,1.2,1.31,1.42,1.52];for(let n=0;n<a.length-1;n++)for(let r=0;r<4;r++){let[o,s]=[a[n],a[n+1]],c=n<4?.0085:.0065;e.barra(i(o,r),i(s,r),n<4?.015:.011,t),e.barra(i(o,r),i(s,r+1),c,t),e.barra(i(o,r+1),i(s,r),c,t),e.barra(i(s,r),i(s,r+1),c,t)}for(let n=0;n<4;n++)e.barra(i(1.52,n),new k(0,oa,0),.008,t);for(let[r,i]of sa)for(let a of[-1,1]){let o=new k(0,r+.012,a*i),s=n(r);for(let n of[-1,1])e.barra(new k(n*s,r,a*s),o,.0095,t),e.barra(new k(n*s,r+.075,a*s),o,.0085,t),e.barra(new k(n*s*.55,r+.004,a*(s+(i-s)*.45)),new k(n*s*.62,r+.042,a*(s+(i-s)*.42)),.006,t);for(let t=0;t<5;t++)e.por(new x(.0135,.0175,.011,8),{cor:`#7fc3c4`,metal:.3},new M().makeTranslation(0,r-.008-t*.0205,a*i))}return e.pronto()}(),i,X.length),c=X.map(([e,t])=>new M().makeRotationY(o).setPosition(e,Y(e,t)-.01,t));c.forEach((e,t)=>s.setMatrixAt(t,e)),s.frustumCulled=!1,n.add(s);let l=(e,t,n)=>new k(0,sa[t][0]-ca,n*sa[t][1]).applyMatrix4(c[e]),u=e=>new k(0,oa,0).applyMatrix4(c[e]),d=[],f=e=>{for(let t=0;t<e.length-1;t++)d.push(...e[t].toArray(),...e[t+1].toArray())};for(let e=0;e<X.length-1;e++){f(la(u(e),u(e+1),.05,12));for(let t=0;t<3;t++)for(let n of[-1,1])(t!==1||n!==1)&&f(la(l(e,t,n),l(e+1,t,n),.13,14))}let p=new et;p.setAttribute(`position`,new j(new Float32Array(d),3));let m=new E(p,function(e,t,n,r){return new v({uniforms:{...P(e,t),tinta:{value:n},forca:{value:r}},vertexShader:`
      varying vec3 vP;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.0);
        vP = p.xyz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      uniform vec3 tinta; uniform float forca;
      varying vec3 vP;
      ${er}
      void main() {
        gl_FragColor = vec4(enevoar(clarear(tinta), vP), forca * presenca);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1})}(e,r,W(`#8fc0c4`),.55));m.renderOrder=1,n.add(m);let g=new V,_={cor:`#eef2ed`,camada:1,metal:.08,vezes:[1,1]},y=[[-4.1,-1.55,1],[-3.35,-2.2,1],[-2.5,-2.85,1]],b=[],S=new T().setFromAxisAngle(new k(0,1,0),.32);y.forEach(([e,t,n],r)=>{let i=Y(e,t)-.02,a=1.38*n;g.tubo(e,i,t,.032*n,.018*n,a,_,14),g.por(new A(.052*n,.054*n,.15*n),_,new M().compose(new k(e,i+a+.012,t),S,new k(1,1,1))),b.push({p:new k(0,0,.09*n).applyQuaternion(S).add(new k(e,i+a+.012,t)),e:n,fase:r*.9})});for(let e=0;e<4;e++)for(let t=0;t<6;t++){let n=-3.75+t*.265+e*.05,r=.1+e*.17+t*.03,i=Y(n,r);i<.02||(g.por(new A(.24,.006,.12),{cor:`#2a5f9a`,camada:4,metal:.6,vezes:[1,.5]},new M().makeRotationX(.42).setPosition(n,i+.06,r)),g.barra(new k(n,i,r),new k(n,i+.06,r),.008,{cor:`#8fa3a4`,metal:.4}))}n.add(new C(g.pronto(),i));let N=new G(function(){let e=new V,t={cor:`#f0f3ee`,camada:0,metal:.12};e.por(H([[.001,.05],[.022,.036],[.032,.01],[.032,-.02]],14),t,new M().makeRotationX(Math.PI/2));for(let n=0;n<3;n++){let r=new A(1,1,1,1,10,1),i=r.getAttribute(`position`);for(let e=0;e<i.count;e++){let t=i.getY(e)+.5,n=.02+.05*Math.min(1,t*7)*(1-.8*t),r=.5*(1-t),[a,o]=[i.getX(e)*n+n*.18,i.getZ(e)*.011*(1.3-t)];i.setXYZ(e,a*Math.cos(r)-o*Math.sin(r),.02+t*.62,a*Math.sin(r)+o*Math.cos(r))}r.computeVertexNormals(),e.por(r,t,new M().makeRotationZ(n*Math.PI*2/3))}return e.pronto()}(),i,y.length);N.frustumCulled=!1,n.add(N);let w=new M,ee=new T,D=new k,te=new k(0,0,1),ne=e=>{b.forEach(({p:t,e:n,fase:r},i)=>{ee.setFromAxisAngle(te,-(e*.62+r)).premultiply(S),N.setMatrixAt(i,w.compose(t,ee,D.setScalar(n)))}),N.instanceMatrix.needsUpdate=!0};ne(0);let re=[...X.map((e,t)=>u(t)),...b.map(({p:e})=>e.clone().add(new k(0,.045,0)))],ie=new O(sn(re.length,e=>({p:re[e],c:W(`#ff3b22`),t:.05,fase:e%3/3})),or(e,r,{menor:2.2,oca:0,mover:`a = 0.35 + 0.65 * smoothstep(0.55, 1.0, sin(tempo * 1.7 + dado.y * 0.6));`}));ie.renderOrder=2,n.add(ie);let ae=[];for(let e=0;e<X.length-1;e++)ae.push(...la(l(e,1,1),l(e+1,1,1),.15,8).slice(+!!e));return{grupo:n,estado:r,trilha:ae,coracao:12,nome:new k(-2,-.05,1.35),centro:new k(-2.2,.75,-.5),raio:1.25,animar:(e,t)=>ne(t)}}function da({comum:e,sorteio:t,completo:n,movimento:r}){let i=new h,a=ln(),o={value:1},s=W(`#fff1d8`),c=W(`#c4652a`),l=n?92:50,u=new k(.12,.2,1).normalize(),d=[];for(let e=0;e<l;e++){let n=1-2*(e+.5)/l,r=e*2.399963,i=Math.sqrt(1-n*n),a=new k(i*Math.cos(r)+.32,n,i*Math.sin(r)*.9).normalize(),o=+(t()<.34),s=o?1.5+t()*1.3:.75+t()**1.6*1.7,c=(t()<.5?1:-1)*(o?.55+t()*.5:.1+t()*.55),f=a.clone().multiplyScalar(.1+t()*.06),p=s/54,m=[],h=t();for(let e=0;e<54;e++){let t=e/53;m.push({p:f.clone(),s:t,enrola:o,sorte:h}),a.applyAxisAngle(u,c*p*(1+(o?46*t**3.2:2*t))),f.addScaledVector(a,p*(o?1-.62*t:1))}d.push(m)}let f=new ue,p=sn(l*54,e=>{let t=d[Math.floor(e/54)][e%54];return t.s<.3?f.copy(s).lerp(un,t.s/.3):t.sorte<.42?f.copy(un).lerp(c,(t.s-.3)/.7):f.copy(un).lerp(dn,Math.min(1,(t.s-.3)/.35)),{p:t.p,c:f.clone(),t:.04*(1-.55*t.s)*(.75+.5*t.sorte),fase:t.s,sorte:t.sorte}}),m=new O(p,or(e,a,{menor:1.5,uniformes:{abertura:o},mover:`
        // Uma onda de luz sai do centro e reacende as trilhas por onde passa.
        float frente = fract(tempo * 0.11) * 1.7 - 0.2;
        float onda = exp(-pow((dado.y - frente) * 6.0, 2.0));
        float ida = clamp((abertura * 1.25 - dado.y) * 7.0, 0.0, 1.0);
        p *= mix(0.55, 1.0, smoothstep(0.0, 1.0, abertura));
        a = ida * (0.62 - 0.30 * dado.y + 0.75 * onda + 0.5 * energia);
        tam *= 1.0 + 0.5 * onda;`}));i.add(m);let g=d.filter(e=>e[0].enrola).map(e=>e[53].p),v=sn(g.length*46,e=>{let t=Math.floor(e/46),n=e%46/46,r=(e%2?Math.PI:0)+n*5.2+t,i=.012+n*.1,a=new k(Math.sin(t*7.1),Math.cos(t*3.7),.9).normalize(),o=new k(1,0,0).cross(a).normalize(),c=a.clone().cross(o),l=g[t].clone().addScaledVector(o,Math.cos(r)*i).addScaledVector(c,Math.sin(r)*i);return f.copy(s).lerp(t%3?dn:un,n),{p:l,c:f.clone(),t:.022*(1.2-n),fase:1,sorte:n}});i.add(new O(v,or(e,a,{menor:1.4,uniformes:{abertura:o},mover:`a = smoothstep(0.8, 1.0, abertura) * 0.95;`,oca:0})));let y=new _(2,2),b=(t,n,r,o=0)=>{let s=new C(y,lr(e,a,{tinta:n,forca:r,miolo:o}));return s.scale.setScalar(t),i.add(s),s};b(2.5,W(`#b8571f`),.34),b(.95,W(`#ff9d3f`),.8);let G=b(.42,W(`#ffd9a0`),1.25,.42),S=1;return{grupo:i,estado:a,trilha:[new k(0,0,0),new k(.55,.05,.12),new k(1.25,.22,.2)],coracao:0,nome:new k(.1,-1.22,0),centro:new k(0,0,0),raio:1.35,chegar:()=>S=+!r,animar(e,t){S<1&&(S=Math.min(1,S+e/2.6)),o.value=1-(1-S)**3,G.scale.setScalar(.42*(1+.05*Math.sin(t*2.1)+1.1*(1-S)**2))}}}var eo=`/_astro/mapa-galaxia.Hc00wkn7.webp`,to=1.75,no=(e,t)=>-2.45*Math.log(e/.13)+t*Math.PI;function ro({comum:e,sorteio:t,completo:n,textura:r}){let i=new h,a=new h,o=new h;a.rotation.set(-1.02,.34,.2,`YXZ`),o.scale.x=-1,o.rotation.z=-1.15,a.add(o),i.add(a);let s=ln(),c=()=>t()+t()+t()+t()-2,l=new v({uniforms:{...e,...s,mapa:{value:null},chegou:{value:0}},vertexShader:`
      varying vec2 vUv; varying vec3 vP; varying vec3 vN;
      void main() {
        vUv = uv;
        vec4 p = modelMatrix * vec4(position, 1.0);
        vP = p.xyz; vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      uniform sampler2D mapa; uniform float chegou;
      varying vec2 vUv; varying vec3 vP; varying vec3 vN;
      ${er}
      void main() {
        vec3 c = texture2D(mapa, vUv).rgb;
        // De perfil, um disco sem espessura viraria um risco: apaga antes disso.
        float perfil = smoothstep(0.03, 0.34, abs(dot(vN, normalize(cameraPosition - vP))));
        gl_FragColor = vec4(clarear(c) * (1.15 + 0.5 * energia), chegou * presenca * perfil);
        #include <colorspace_fragment>
      }`,side:2,transparent:!0,depthWrite:!1,blending:2});r(eo,l,`mapa`,`chegou`),o.add(new C(new _(2*to,2*to),l));let u=W(`#ffe9c4`),d=W(`#cfeaee`),f=W(`#6fb4bf`),p=W(`#ff9a58`),m=new ue,g=sn(n?8800:3600,e=>{let n=t(),r=t();if(n<.16){let e=Math.abs(c())*.26;return{p:new k(c(),c(),c()*.62).normalize().multiplyScalar(e),c:m.copy(u).lerp(un,r*.8).clone(),t:.011+.012*r,fase:e,sorte:r}}let i=n<.8,a=i?.14+.84*t()**.78:.1+.88*Math.sqrt(t()),o=i?no(a,e%2)+c()*(.2+.1*a):t()*Math.PI*2,s=new k(Math.cos(o)*a*to,Math.sin(o)*a*to,c()*.045),l=i&&r>.978;return m.copy(a<.36?u:d).lerp(a<.36?un:f,t()*.8),l&&m.copy(p),{p:s,c:m.clone(),t:l?.036:.006+.02*r**6+(i?.003:0),fase:a,sorte:r}});o.add(new O(g,or(e,s,{menor:1.35,oca:0,mover:`a = (0.42 + 0.24 * sin(tempo * (0.4 + dado.z) + dado.z * 60.0)) * (1.0 + 0.9 * energia * exp(-dado.y * 2.0));`})));let y=new _(2,2),b=new C(y,lr(e,s,{tinta:W(`#ffb765`),forca:.55,pulsa:1.4}));b.scale.setScalar(.85),i.add(b);let G=new C(y,lr(e,s,{tinta:W(`#ffe2b0`),forca:.75,pulsa:1.2}));G.scale.setScalar(.3),i.add(G),o.updateMatrix(),a.updateMatrix();let S=e=>[...Array.from({length:14},(t,n)=>{let r=.74*(.1/.74)**(n/13),i=no(r,e);return new k(Math.cos(i)*r*to,Math.sin(i)*r*to,.05).applyMatrix4(o.matrix).applyMatrix4(a.matrix)}),new k(-.12,-.42,.62),new k(-.75,-1.05,1.1)];return{grupo:i,estado:s,trilha:S(1),trilhaEmPe:S(0),coracao:13,nome:new k(0,-1.02,.3),centro:new k(0,0,0),raio:1.35,animar(e){o.rotation.z+=e*.012}}}var io=110.6,ao=2.3/io,oo=`#eef1ea`,so=`#14191b`;function co({comum:e,sorteio:t,completo:n,peles:r}){let i=new h,a=ln(),o=new h;o.rotation.set(.1,0,.17),i.add(o);let s=new D(0,0,0,5.5),c=new ue,l=new C(function(e){let t=new V,n=(e,t)=>t.multiplyScalar(.62+.38*Math.min(1,Math.max(0,(e.y-2)/13))),r=(e,t=1,r=[4,1])=>({cor:e,camada:t,vezes:r,metal:e===so?.12:.06,tingir:n}),i=(n,r,i,a,o)=>t.por(new x(a,i,r-n,e,1,!0),o,new M().makeTranslation(0,(n+r)/2,0)),a=(n,i,a,o,s=1)=>{for(let c=0;c<4;c++)t.por(new x(a,a,i-n,e/4,1,!0,o+c*Math.PI/2,Math.PI/2),r(c%2?so:oo,s,s===2?[1.5,1]:[1,.6]),new M().makeTranslation(0,(n+i)/2,0))};a(3,12,5.03,.4),i(12,21,5.03,5.03,r(oo)),a(21,27,5.05,.4,2),i(27,39,5.03,5.03,r(oo)),a(39,42.4,5.05,.4,2),i(42.4,47.6,5.05,5.05,r(oo,2,[6,1])),i(47.6,50,5.04,5.04,r(so)),i(50,63.6,5.03,5.03,r(oo)),a(63.6,66.2,5.05,1.2,2),i(66.2,72.4,5.05,3.32,r(oo,2,[5,1])),i(72.4,74.2,3.32,3.32,r(so)),i(74.2,83,3.3,3.3,r(oo,1,[3,1])),a(83,86,3.32,.4,2),i(86,94.6,3.3,1.97,r(oo,1,[3,1])),i(94.6,99,1.96,1.96,{cor:`#c4cdcc`,camada:1,metal:.55,vezes:[3,.6]}),t.por(H([[1.98,99],[1.9,99.5],[.5,102.4],[.36,102.7]],e),r(oo,0));let o={cor:`#d8dedb`,metal:.4};for(let e=0;e<4;e++){let n=e*Math.PI/2+.4,r=n+Math.PI/2,i=new k(Math.cos(n)*.7,102.3,Math.sin(n)*.7),a=new k(Math.cos(n)*.36,105.6,Math.sin(n)*.36);t.barra(i,a,.13,o),t.barra(i,new k(Math.cos(r)*.36,105.6,Math.sin(r)*.36),.09,o)}t.por(H([[.5,105.4],[.4,105.9],[.4,109.2],[.24,110],[.05,io]],14),r(oo,0));let s=[[1.86,0],[1.72,.9],[1.4,2.1],[.95,3.2],[.62,3.9]],c={cor:`#7d7468`,camada:2,metal:.75,vezes:[2,1]};t.por(H(s,18),c);for(let e=0;e<4;e++){let i=e*Math.PI/2+.4+Math.PI/4,[a,o]=[Math.cos(i),Math.sin(i)];t.por(H(s,18),c,new M().makeTranslation(a*4.6,0,o*4.6)),t.por(H([[2.5,2.6],[2.35,4.4],[1.1,9],[.1,12.4]],18),r(e%2?so:oo,1,[1,1]),new M().makeTranslation(a*4.55,0,o*4.55));let l=new x(.12,.12,1,4,1,!1);l.scale(1,1,1),l.dispose(),t.por(new x(1.6560000000000001,2.3000000000000003,4.6,4,1,!1,Math.PI/4),{cor:`#dfe5df`,camada:0,metal:.1,tingir:n},new M().makeRotationY(-i).multiply(new M().makeTranslation(8.1,5.4,0)).multiply(new M().makeScale(1.4,1,.09)))}t.por(new x(4.95,4.95,.3,e),{cor:`#2a2624`,metal:.3},new M().makeTranslation(0,3.2,0));let l=t.pronto();return l.scale(ao,ao,ao),l.translate(0,-55.3*ao,0),l.computeBoundingSphere(),l}(n?40:24),K(e,a,{peles:r,lampada:s,lampadaCor:c}));l.rotation.y=.5,o.add(l);let u=-55.3*ao,d=new v({uniforms:{...e,...a},vertexShader:`
      varying vec2 vUv; varying vec3 vP; varying vec3 vN;
      void main() {
        vUv = uv;
        vec4 p = modelMatrix * vec4(position, 1.0);
        vP = p.xyz; vN = mat3(modelMatrix) * normal;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      varying vec2 vUv; varying vec3 vP; varying vec3 vN;
      ${er}
      float onda(float a, float y) { return sin(a * 3.0 + y * 21.0 + tempo * 31.0) * 0.5 + sin(a * 7.0 - y * 34.0 + tempo * 47.0) * 0.3 + sin(y * 61.0 + tempo * 71.0) * 0.2; }
      void main() {
        float y = 1.0 - vUv.y; // 0 na boca, 1 na ponta
        float frente = abs(dot(normalize(vN), normalize(cameraPosition - vP)));
        float t = onda(vUv.x * 6.2832, y);
        float a = pow(frente, 1.3) * pow(1.0 - y, 1.5) * (0.86 + 0.2 * t) * smoothstep(0.0, 0.015, y);
        vec3 c = mix(vec3(1.0, 0.36, 0.06), vec3(1.0, 0.86, 0.60), smoothstep(0.35, 1.0, frente * (1.0 - y * 0.7)));
        gl_FragColor = vec4(clarear(c), min(1.0, a * (1.2 + 0.5 * energia)) * presenca);
        #include <colorspace_fragment>
      }`,side:2,transparent:!0,depthWrite:!1,blending:2}),f=(e,t,n)=>{let r=H([[.004,-n],[t*.55,-n*.72],[t,-n*.32],[(e+t)*.52,-n*.08],[e,0]],24),i=new C(r,d);return i.position.y=-1.138,i.renderOrder=3,o.add(i),i},p=[f(.12,.155,1.15),f(.075,.085,.72)],m=n?1500:650,g=new ue,y=new O(sn(m,()=>{let e=t()*Math.PI*2,n=t();return g.copy(un).lerp(dn,t()*.35),{p:new k(Math.cos(e),t(),Math.sin(e)).multiply(new k(Math.sqrt(n),1,Math.sqrt(n))),c:g.clone(),t:.02+.035*t()**3,fase:t(),sorte:t()}}),or(e,a,{menor:1.5,mover:`
        float idade = fract(dado.y + tempo * (0.16 + 0.05 * dado.z));
        float larga = 0.10 + 0.30 * pow(idade, 0.8);
        p = vec3(position.x * larga, ${(-1.21).toFixed(3)} - idade * 2.9, position.z * larga);
        // O rastro fica para trás na curva do fio.
        p.x += idade * idade * 0.42; p.z -= idade * idade * 0.1;
        a = smoothstep(0.0, 0.05, idade) * pow(1.0 - idade, 1.25) * 0.95;
        c = mix(vec3(1.0, 0.72, 0.42), c, smoothstep(0.0, 0.35, idade));
        tam *= 0.8 + 1.3 * idade;`}));y.frustumCulled=!1,o.add(y);let b=new _(2,2),G=new C(b,lr(e,a,{tinta:W(`#ff9a3c`),forca:.62,pulsa:.7}));G.position.y=-1.3299999999999998,G.scale.setScalar(.95),o.add(G),o.updateMatrix();let S=[new k(0,1.85,0),new k(0,1.3,0),new k(0,0,0),new k(0,u,0),new k(.03,-1.8499999999999999,0),new k(.12,-2.55,-.02)].map(e=>e.applyMatrix4(o.matrix)),N=new k,w=W(`#ff9a45`);return{grupo:i,estado:a,trilha:S,coracao:2,nome:new k(.62,.1,0),centro:new k(0,-.1,0),raio:1.2,situar(){N.set(0,-1.3099999999999998,0).applyMatrix4(o.matrixWorld),s.set(N.x,N.y,N.z,4.6),c.copy(w).multiplyScalar(2.4)},animar(e,t){let n=1+.035*Math.sin(t*43)+.025*Math.sin(t*71);p[0].scale.set(1,n,1),p[1].scale.set(1,2-n,1),c.copy(w).multiplyScalar(2.4*n*(1+.5*a.energia.value))}}}var lo=.86/69911,uo=[{km:2440,onde:[-1.62,-.72,1.75],media:`#8c8781`,ar:[`#6fa3a8`,.1],mapa:r,depois:!0},{km:6052,onde:[-1.2,-.66,1.9],media:`#c98b46`,ar:[`#ffcf8f`,.5],mapa:l,depois:!0,comeca:2},{km:6371,onde:[-.72,-.62,2],media:`#4a7893`,ar:[`#6fc3e0`,.9],mapa:i,depois:!0,inclina:.41,comeca:2.2},{km:3390,onde:[-.3,-.52,1.8],media:`#b5603a`,ar:[`#e8a06a`,.4],mapa:f,depois:!0,inclina:.44},{km:69911,onde:[-.62,.3,-.35],media:`#b99a78`,ar:[`#d9b98c`,.2],mapa:t,inclina:.05,gira:.05,comeca:3.6},{km:58232,onde:[1.12,.02,.2],media:`#d9c08c`,ar:[`#e8d2a0`,.2],mapa:s,inclina:.46,gira:.045},{km:25362,onde:[2.1,.78,-.9],media:`#9ccdd2`,ar:[`#c4eef0`,.35],mapa:n,inclina:1.7},{km:24622,onde:[2.86,.62,-1.5],media:`#3f63c4`,ar:[`#7fa6ff`,.35],mapa:e,inclina:.49}];function es({comum:e,completo:t,textura:n}){let r=new h,i=ln(),a=[],o=[],c=()=>{};uo.forEach(l=>{let d=l.km*lo,f=new h;f.position.set(...l.onde);let p=W(l.ar[0]).multiplyScalar(l.ar[1]),m=l.mapa===s?{eixo:new k(0,1,0),centro:new k,raio:d}:void 0;m?f.rotation.set(.33,.2,-l.inclina):f.rotation.z=-(l.inclina??0);let g=ar(e,i,{media:l.media,ar:p,anel:m,forca:d<.1?1.9:1.55}),_=d>.5?64:d>.2?40:28,y=new C(new ce(d,_,_/2),g);y.rotation.y=l.comeca??0,f.add(y),r.add(f),l.gira&&o.push([y,l.gira]);let b=()=>n(l.mapa,g,`mapa`,`chegou`);if(l.depois?a.push(b):b(),m){let[a,o]=[1.236*d,2.27*d],s=new rt(a,o,t?128:72,1),l=s.getAttribute(`position`),p=new Float32Array(l.count*2);for(let e=0;e<l.count;e++)p[e*2]=(Math.hypot(l.getX(e),l.getY(e))-a)/(o-a);s.setAttribute(`uv`,new j(p,2));let h=function(e,t,n){return new v({uniforms:{...P(e,t),aneis:{value:null},chegou:{value:0},eixo:{value:n.eixo},centro:{value:n.centro},raio:{value:n.raio}},vertexShader:rr,fragmentShader:`
      uniform sampler2D aneis; uniform float chegou; uniform vec3 eixo; uniform vec3 centro; uniform float raio;
      varying vec3 vN; varying vec3 vP; varying vec2 vUv;
      ${er}
      void main() {
        vec4 t = texture2D(aneis, vec2(vUv.x, 0.5));
        vec3 q = vP - centro;
        float ao = dot(q, LUZ);
        float sombra = ao < 0.0 ? smoothstep(0.96, 1.04, length(q - ao * LUZ) / raio) : 1.0;
        vec3 c = t.rgb * (SOL * 1.25 * sombra + vec3(0.03, 0.09, 0.11));
        gl_FragColor = vec4(enevoar(clarear(c), vP), t.a * chegou * presenca);
        #include <colorspace_fragment>
      }`,side:2,transparent:!0,depthWrite:!1})}(e,i,m),_=new C(s,h);_.rotation.x=-Math.PI/2,_.renderOrder=1,f.add(_),n(u,h,`aneis`,`chegou`),n(u,g,`aneis`,``),c=()=>{f.getWorldPosition(m.centro),m.eixo.set(0,1,0).transformDirection(f.matrixWorld),g.uniforms.raio.value=h.uniforms.raio.value=d*r.scale.x}}});let l=new C(new _(2,2),lr(e,i,{tinta:new ue(`#3b8794`),forca:.16,pulsa:1.5}));l.position.set(.2,.15,-1),l.scale.setScalar(2.7),r.add(l);let d=uo.map(e=>new k(...e.onde));return{grupo:r,estado:i,trilha:[new k(-2.2,-.62,1.4),...d.slice(0,4),new k(-.2,-.1,1.1),d[4],new k(.28,.34,-.2),d[5],new k(1.7,.42,-.2),d[6],d[7]],coracao:6,nome:new k(.1,-.98,.6),centro:new k(.3,.1,0),raio:1.5,situar:()=>c(),chegar:()=>a.splice(0).forEach(e=>e()),animar:e=>o.forEach(([t,n])=>t.rotation.y+=e*n)}}var ts=`/_astro/mapa-nuvens.CgG9FBzk.webp`,ns=1.52,rs=3,is=84;function as({comum:e,textura:t,peles:n}){let r=new h,a=ln(),s=new h;s.rotation.z=-.41;let c=ar(e,a,{media:`#1d4a63`,ar:W(`#58c4e0`).multiplyScalar(.95),noite:!0,forca:1.75}),l=new C(new ce(1,72,40),c);l.rotation.y=.3,s.add(l),r.add(s),t(i,c,`mapa`,`chegou`),t(d,c,`noite`,`chegouNoite`),t(ts,c,`nuvens`,`chegouNuvens`);let u=new C(new ce(1.075,56,32),function(e,t,n){return new v({uniforms:{...P(e,t),tinta:{value:n}},vertexShader:rr,fragmentShader:`
      uniform vec3 tinta;
      varying vec3 vN; varying vec3 vP;
      ${er}
      void main() {
        vec3 N = normalize(vN);
        float f = max(0.0, -dot(N, normalize(cameraPosition - vP)));
        float dia = smoothstep(-0.55, 0.6, dot(N, LUZ));
        gl_FragColor = vec4(clarear(tinta), pow(f, 3.2) * (0.16 + 1.25 * dia) * presenca);
        #include <colorspace_fragment>
      }`,side:1,transparent:!0,depthWrite:!1,blending:2})}(e,a,W(`#4fb9d6`)));r.add(u);let f=new C(new _(2,2),lr(e,a,{tinta:W(`#2f8fa8`),forca:.34,pulsa:.6}));f.scale.setScalar(1.85),f.position.z=-.9,r.add(f);let p=ar(e,a,{media:`#a5a199`,ar:W(`#000000`),forca:1.5}),m=new C(new ce(.273,40,20),p);m.position.set(-1.75,1.35,-3.4),m.rotation.y=-1.4,r.add(m);let g=new k(.2,.84,.5).normalize(),y=new k(0,0,1).addScaledVector(g,-g.z).normalize(),b=new k().crossVectors(g,y).normalize(),S=(e,t=ns)=>new k().addScaledVector(y,Math.cos(e)*t).addScaledVector(b,Math.sin(e)*t),N=K(e,a,{peles:n,dupla:!0}),w=new G(function(){let e=new V,t={cor:`#e9efec`,camada:1,metal:.1},n={cor:`#aeb9ba`,camada:0,metal:.7};e.por(new A(.17,.2,.15),{cor:`#e3a540`,camada:3,metal:.9,vezes:[.7,.7]}),e.caixa(0,.1,0,.185,.014,.165,n),e.caixa(0,-.114,0,.185,.014,.165,n),e.caixa(0,-.075,.078,.12,.13,.006,t);let r=Array.from({length:9},(e,t)=>[.012+t/8*.1,-.2-.03*(t/8)**2+.03]);e.por(H(r,24),t),e.barra(new k(0,-.12,0),new k(0,-.25,0),.012,n);for(let t of[0,2.1,4.2])e.barra(new k(Math.cos(t)*.1,-.2,Math.sin(t)*.1),new k(0,-.262,0),.005,n);return e.por(an(.018,.03,10),n,new M().makeRotationX(Math.PI).setPosition(0,-.265,0)),e.por(H([[.016,0],[.024,.02],[.04,.06]],16),{cor:`#8f8273`,camada:0,metal:.9},new M().makeTranslation(0,.11,0)),e.barra(new k(.05,.1,.05),new k(.1,.27,.1),.005,n),e.barra(new k(-.05,.1,-.04),new k(-.09,.24,-.08),.005,n),e.tubo(.055,-.15,.05,.016,.016,.04,n,10,!1),e.barra(new k(-.62,0,0),new k(.62,0,0),.011,n),e.pronto()}(),N,rs),T=new G(function(){let e=new V;for(let t of[-1,1])for(let n=0;n<3;n++){let r=t*(.215+n*.158);e.por(new A(.15,.24,.006),{cor:`#2b62a0`,camada:4,metal:.55,vezes:[.62,1]},new M().makeTranslation(r,0,0)),e.barra(new k(r-.075,.122,0),new k(r+.075,.122,0),.007,{cor:`#c9d3d2`,metal:.7}),e.barra(new k(r-.075,-.122,0),new k(r+.075,-.122,0),.007,{cor:`#c9d3d2`,metal:.7})}return e.pronto()}(),N,rs);w.frustumCulled=T.frustumCulled=!1,r.add(w,T);let ee=new M,[E,D,O,te]=[new k,new k,new k,new k];function ne(e){for(let t=0;t<rs;t++){let n=S(.12+(e/is+t/rs)*Math.PI*2);E.copy(n).normalize(),D.crossVectors(g,E),ee.makeBasis(g,E,D).scale(te.setScalar(1.05)).setPosition(n),w.setMatrixAt(t,ee),O.copy(U).addScaledVector(g,-U.dot(g)).normalize(),D.crossVectors(O,g),ee.makeBasis(g,D,O).scale(te.setScalar(1.05)).setPosition(n),T.setMatrixAt(t,ee)}w.instanceMatrix.needsUpdate=T.instanceMatrix.needsUpdate=!0}ne(0);let re=[S(-.75,ns*1.28),...Array.from({length:21},(e,t)=>S(t/20*Math.PI*2)),S(.75,ns*1.28)],ie=!1;return{grupo:r,estado:a,trilha:re,coracao:1,nome:new k(0,-1.36,.5),centro:new k(0,0,0),raio:1.55,chegar(){ie||(ie=!0,t(o,p,`mapa`,`chegou`))},animar(e,t){l.rotation.y+=e*.009,ne(t)}}}var Z={x:.52,z:-.12,r:.4,corpo:.6},Q={x:1.72,z:-.95,alto:1.72},os={x:2.4,z:.52},ss={x:3.02,z:.62},$=(e,t,n)=>new k(e,t,n);function cs({comum:e,sorteio:t,completo:n,peles:r}){let i=new h,a=ln(),o=new D,s=K(e,a,{peles:r,sol:.42,dupla:!0,lampada:o,lampadaCor:W(`#ffb765`).multiplyScalar(1.15)}),c=new C(function(){let e=new V,t=(e,t=`#d7dbd2`)=>({cor:t,camada:5,vezes:e,metal:.02}),n={cor:`#b9c8c5`,camada:2,vezes:[2,1],metal:.15},r=Y(Z.x,Z.z)-.02;e.caixa(.75,r-.06,.02,1.95,.075,1.3,{cor:`#7d9390`,camada:5,vezes:[6,4]});let i=r+.01;e.tubo(Z.x,i,Z.z,Z.r,Z.r,Z.corpo,t([7,1.6]),48),e.tubo(Z.x,i+Z.corpo-.035,Z.z,Z.r+.016,Z.r+.016,.05,t([7,.15],`#c3c9c1`),48),e.por(on(Z.r,48,24),t([7,4]),new M().makeScale(1,.86,1).setPosition(Z.x,i+Z.corpo,Z.z));for(let n=0;n<6;n++){let r=Math.PI/3*n+.42;e.caixa(Z.x+Math.cos(r)*(Z.r+.006),i,Z.z+Math.sin(r)*(Z.r+.006),.05,Z.corpo,.07,t([.3,1.6],`#c8cec6`),-r)}e.tubo(Z.x,i+Z.corpo+Z.r*.86-.012,Z.z,.05,.035,.035,t([1,.1]),14,!1),e.caixa(1.18,i,.22,.86,.3,.4,n),e.caixa(1.18,i+.3,.22,.88,.02,.42,{cor:`#8ea19e`,camada:0}),e.caixa(1.18,i+.32,.22,.6,.045,.1,n),e.caixa(1.18,i+.19,.4215,.8,.055,.005,{cor:`#ffce8a`,camada:6,luz:1.7,vezes:[2,.25]}),e.caixa(1.18,i+.06,.4215,.8,.07,.005,{cor:`#ffb866`,camada:6,luz:1.3,vezes:[1.2,.25]}),e.caixa(.16,i,.16,.34,.24,.32,t([1,.7],`#cdd3cb`)),e.caixa(.16,i+.1,.3215,.28,.07,.005,{cor:`#ffce8a`,camada:6,luz:1.5,vezes:[.75,.25]}),e.caixa(.52,i,.36,.3,.16,.2,t([1,.5],`#bfc8c1`)),e.caixa(.98,i,-.34,.3,.36,.3,t([1,1],`#cfd5cd`)),e.tubo(.98,i+.34,-.34,.026,.02,.8,{cor:`#e2e6df`,camada:0},14);for(let t of[.5,.78])e.tubo(.98,i+.34+t,-.34,.0265,.026,.06,{cor:`#c4452c`,camada:0},14);for(let n=0;n<4;n++)e.caixa(.45+n*.11,r-.08,.78,.07,.13,.1,t([.3,.3],`#9fafaa`));let a=Y(Q.x,Q.z)-.02,o=e=>.335*Math.sqrt(1+((e-1.3)/.98)**2),s=Array.from({length:22},(e,t)=>{let n=.13+(Q.alto-.13)*t/21;return[o(n),n]});e.por(H(s,56),t([10,4],`#cfd4ca`),new M().makeTranslation(Q.x,a,Q.z)),e.por(H([[o(Q.alto),Q.alto-.012],[o(Q.alto)+.014,Q.alto],[o(Q.alto)-.012,Q.alto+.006]],56),t([8,.1],`#dfe3da`),new M().makeTranslation(Q.x,a,Q.z));let c=o(.13);for(let t=0;t<28;t++){let n=t/28*Math.PI*2;for(let t of[-1,1]){let r=n+t*.11;e.barra($(Q.x+Math.cos(n)*(c+.035),a,Q.z+Math.sin(n)*(c+.035)),$(Q.x+Math.cos(r)*c,a+.135,Q.z+Math.sin(r)*c),.013,{cor:`#b9c1b9`})}}return e.tubo(Q.x,a,Q.z,c*.86,c*.86,.1,{cor:`#ffad55`,camada:0,luz:.5},32),e.pronto()}(),s);i.add(c);let l=new V,{poste:u,entrada:d,janela:f}=function(e){let{x:t,z:n}=os,r=Y(t,n)-.012,i={cor:`#e9dcc3`,camada:5,vezes:[1,.5]},a=new M().makeRotationY(.34).setPosition(t,r,n),o=(t,n,r,i,o,s=new M)=>e.por(t,n,a.clone().multiply(new M().makeTranslation(r,i,o)).multiply(s));o(new A(.36,.17,.24),i,0,.085,0);let s=new w;s.moveTo(-.12,0).lineTo(.12,0).lineTo(0,.095).lineTo(-.12,0);for(let e of[-1,1])o(new le(s),{...i,vezes:[1,1]},e*.18,.17,0,new M().makeRotationY(e*Math.PI/2));let c=Math.atan2(.095,.12);for(let e of[-1,1])o(new A(.42,.014,.178),{cor:`#b4552f`,camada:7,vezes:[1.4,.7]},0,.213,e*.071,new M().makeRotationX(e*c));o(new A(.42,.014,.022),{cor:`#a24a28`},0,.268,0);let l=(e,t,n,r,i=.1215)=>{o(new A(n+.014,r+.014,.004),{cor:`#f4efe2`},e,t,i),o(new A(n,r,.006),{cor:`#ffc878`,camada:0,luz:1.5},e,t,i+.001)};l(-.1,.1,.07,.062),l(.1,.1,.07,.062),o(new A(.052,.112,.006),{cor:`#6e3f24`},0,.056,.121),o(new A(.4,.012,.09),{cor:`#8f9f98`,camada:5},0,.004,.165),o(new x(.01,.014,.13,6),{cor:`#4a3626`},.32,.06,-.02);for(let[e,t,n]of[[0,.17,.075],[.045,.14,.055],[-.045,.145,.058]])o(on(n,10,8),{cor:`#1d5a4c`,camada:5,vezes:[2,2]},.32+e,t,-.02);let u=$(t-.52,Y(t-.52,n+.02)-.01,n+.02);return e.tubo(u.x,u.y,u.z,.017,.012,.5,{cor:`#b8bfb6`,camada:5,vezes:[.4,2]},10),e.barra($(u.x,u.y+.45,u.z-.09),$(u.x,u.y+.45,u.z+.09),.014,{cor:`#8b6b4c`}),e.tubo(u.x+.03,u.y+.33,u.z,.026,.026,.075,{cor:`#9fb0b0`,metal:.4},12,!1),{poste:$(u.x,u.y+.475,u.z),entrada:$(-.17,.16,.1).applyMatrix4(a),janela:$(0,.1,.2).applyMatrix4(a)}}(l),p=function(e,t,n){let[r,i,a]=[.34,.5,.035],o=Y(t,n)+.05,s=new M().makeRotationY(-.16).setPosition(t,o+i/2,n),c=new w,l=.045;c.moveTo(-r/2+l,-i/2).lineTo(r/2-l,-i/2).quadraticCurveTo(r/2,-i/2,r/2,-i/2+l).lineTo(r/2,i/2-l).quadraticCurveTo(r/2,i/2,r/2-l,i/2).lineTo(-r/2+l,i/2).quadraticCurveTo(-r/2,i/2,-r/2,i/2-l).lineTo(-r/2,-i/2+l).quadraticCurveTo(-r/2,-i/2,-r/2+l,-i/2);let u=(e,t)=>{let n=new ie;return[[-t,e],[t,e],[t+e*.95,0],[t,-e],[-t,-e],[-t-e*.95,0]].forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t)),n.closePath(),n};c.holes.push(u(.082,.06)),e.por(new N(c,{depth:a,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:6}),{cor:`#f3f4ee`,camada:0,metal:.12},s);let d=new w(u(.084,.061).getPoints());for(let e of[-.06,0,.06])d.holes.push(new ie().absarc(e,e?0:-.012,.017,0,Math.PI*2,!0));return e.por(new le(d,8),{cor:`#dfe2da`,camada:0},s.clone().multiply(new M().makeTranslation(0,0,.006))),e.por(new A(.2,.08,.002),{cor:`#ffb45c`,camada:0,luz:2.6,tom:.4},s.clone().multiply(new M().makeTranslation(0,0,-.001))),e.caixa(t,o-.075,n+.01,r*.8,.075,.12,{cor:`#8fa09b`,camada:5,vezes:[1,.3]},-.16),new k(0,0,-.05).applyMatrix4(s)}(l,ss.x,ss.z);i.add(new C(l.pronto(),K(e,a,{peles:r,sol:.55,dupla:!0})));let{geometria:m,luzes:g}=function(e,t){let n=new V,r=[],i=[`#1d4650`,`#173b45`,`#26545e`,`#1a3f47`];for(let a=0;a<t;a++){let t=1.1+e()*4.9,o=-1.95-e()**.85*1.9,s=Y(t,o);if(s>.1||Math.hypot(t-Q.x,o-Q.z)<.75)continue;let c=Math.hypot(t-3,(o+2.9)/.62),l=.05+.07*e()+.72*Math.exp(-c*c*1.5)*(.3+.7*e()),[u,d]=[.07+e()*.075,.07+e()*.07],f=new A(u,l,d),p=f.getAttribute(`uv`),m=f.getAttribute(`normal`),[h,g]=[Math.floor(e()*16)/16,Math.floor(e()*16)/16];for(let e=0;e<p.count;e++){let t=Math.abs(m.getX(e))>.5?d:u,n=Math.abs(m.getY(e))>.5;p.setXY(e,n?.01:h+p.getX(e)*Math.max(2,Math.round(t/.021))/16,n?.01:g+p.getY(e)*Math.max(2,Math.round(l/.028))/16)}n.por(f,{cor:i[a%4],camada:6,luz:1.1+e(),tom:e()},new M().makeRotationY(e()*.4-.2).setPosition(t,s-.02+l/2,o)),l>.56&&r.push($(t,s+l+.002,o))}return{geometria:n.pronto(),luzes:r}}(t,n?300:170);i.add(new C(m,K(e,a,{peles:r,sol:.3})));let v=new ue,y=n?620:300,b=[un,W(`#ffd9a0`),W(`#ff8f3e`)],G=new O(sn(y,e=>{let n=.9+t()*5.4,r=-1.75-t()**.9*2.6;for(e%3==0&&(r=-2-Math.round(t()*5)*.42+n*.06);Y(n,r)>.12&&r<-1.7;)r+=.2;return{p:$(n,Y(n,r)+.03,r),c:v.copy(b[e%3]).clone(),t:.02+.02*t(),fase:t(),sorte:t()}}),or(e,a,{menor:1.5,oca:0,mover:`a = 0.8 + 0.2 * sin(tempo * 0.8 + dado.y * 50.0) + 0.6 * energia;`}));i.add(G);let S=Y(Q.x,Q.z),T=$(Q.x,S+Q.alto-.05,Q.z),ee=new O(sn(n?1500:620,()=>{let e=t()*Math.PI*2,n=Math.sqrt(t());return v.copy(W(`#dcebe8`)).lerp(W(`#7fb3b8`),t()*.7),{p:$(Math.cos(e)*n,t(),Math.sin(e)*n),c:v.clone(),t:.028+.05*t()**2,fase:t(),sorte:t()}}),or(e,a,{menor:1.5,oca:0,uniformes:{boca:{value:T}},mover:`
        float idade = fract(dado.y + tempo * (0.018 + 0.008 * dado.z));
        float larga = 0.31 + 0.42 * idade + 0.12 * sin(idade * 7.0 + dado.z * 6.0);
        p = boca + vec3(position.x * larga, idade * 1.75, position.z * larga);
        p.x += idade * idade * 0.85 + 0.05 * sin(tempo * 0.3 + idade * 9.0 + dado.z * 6.3);
        p.y += 0.06 * sin(position.x * 5.0 + idade * 11.0 + tempo * 0.2);
        a = smoothstep(0.0, 0.05, idade) * pow(1.0 - idade, 1.3) * 0.15;
        c = mix(vec3(1.0, 0.62, 0.32), c, smoothstep(0.0, 0.25, idade));
        tam *= 0.7 + 1.5 * idade;`}));ee.frustumCulled=!1,ee.renderOrder=1,i.add(ee);let E=[T.clone().add($(-.35,.06,.1)),T.clone().add($(.35,.06,.1)),$(.98,Y(.98,-.34)+1.16,-.34),...g],te=new O(sn(E.length,e=>({p:E[e],c:W(`#ff3b22`),t:.045,fase:e%3/3})),or(e,a,{menor:2.2,oca:0,mover:`a = 0.35 + 0.65 * smoothstep(0.55, 1.0, sin(tempo * 1.7 + dado.y * 0.6));`}));te.renderOrder=2,i.add(te);let ne=new _(2,2),re=(t,n,r,o,s)=>{let c=new C(ne,lr(e,a,{tinta:W(r),forca:o,pulsa:s}));return c.position.copy(t),c.scale.setScalar(n),i.add(c),c};re($(3,.35,-3.6),2.6,`#ff8c33`,.24,1.1),re($(.9,.25,.65),.95,`#ff9a45`,.26,1.2),re(f,.42,`#ffb35a`,.6,1.4);let ae=Y(Z.x,Z.z),oe=$(Z.x,ae+.36,Z.z),se=[$(Z.x-.12,ae+1.12,Z.z-.1),$(Z.x,ae+.84,Z.z),oe,$(Z.x+.3,ae+.25,Z.z+.22),$(1.18,ae+.25,.22),$(1.6,ae+.3,.42),u,d,$(2.72,ae+.42,.4),p],ce=new k;return{grupo:i,estado:a,trilha:se,coracao:2,nome:$(1.1,-.05,1.35),centro:$(1.35,.7,-.4),raio:1.25,situar(){ce.set(.75,ae+.12,.95).applyMatrix4(i.matrixWorld),o.set(ce.x,ce.y,ce.z,1.5)}}}var ls=[`espaco`,`galaxias`,`planetas`,`satelites`,`naves`,`energia`,`usina`],us=[1.5,1,.8,.65],ds=[1,.7,.45,.3],ec=6,tc=()=>new Promise(e=>setTimeout(e)),nc=e=>e.startsWith(`data:`)?e:new URL(e.split(`/`).pop(),import.meta.url).href,rc=(e,t,n)=>Math.max(t,Math.min(n,e)),ic=(e,t,n)=>{let r=rc((n-e)/(t-e),0,1);return r*r*(3-2*r)};async function ac(e,{nivel:t,movimento:n,rotulos:r,aoTocar:i,aoApontar:o}){let s=t===`completo`,l=e.parentElement,u=new c({canvas:e,antialias:s,alpha:!1,stencil:!1,powerPreference:`high-performance`});u.setClearColor(`#0d3440`);let d=new y,f=new nt(30,1,.08,140),_=cn();n||(_.tempo.value=ec);let G=!0,N=!1,w=0,T=!0;function E(){!w&&T&&G&&N&&(w=requestAnimationFrame(ea))}let te=[],A=[],re=new Map,ie=e=>{let t=re.get(e);if(t)return t;let n=(async()=>{let t=new Image;t.crossOrigin=`anonymous`,t.decoding=`async`,t.src=nc(e),await t.decode();let n=new b(t);return n.colorSpace=tt,n.anisotropy=s?4:1,n.needsUpdate=!0,n})();return re.set(e,n),n},se=(e,t,r,i)=>{ie(e).then(e=>{if(!G)return e.dispose();te.push(()=>{u.initTexture(e),t.uniforms[r].value=e,i&&(n?A.push({material:t,nome:i}):t.uniforms[i].value=1)}),E()},()=>{})},le=p(1954),de=function(){let e=new Uint8Array(I*I*4*ut),t=0;for(let n of en())for(let r=0;r<I;r++)for(let i=0;i<I;i++){let[a,o,s,c]=n(i,r);e[t++]=tn(a*127.5),e[t++]=tn(o*255),e[t++]=tn(128+s*127),e[t++]=tn(128+c*127)}let n=new g(e,I,I,ut);return n.format=ee,n.type=S,n.colorSpace=``,n.wrapS=n.wrapT=ne,n.minFilter=oe,n.magFilter=m,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}();await tc();let x={comum:_,sorteio:le,completo:s,movimento:n,peles:de,textura:se},rt=function(e,t,n){let r=new h,i=ln(),a=new v({uniforms:{...e,...i,mapa:{value:null},chegou:{value:0},brasa:{value:new k(-1,0,0)},horizonte:{value:new k(1,-.2,0)}},vertexShader:`
      varying vec3 vDir; varying vec2 vUv;
      void main() {
        vDir = mat3(modelMatrix) * position;
        vUv = uv;
        // Preso à câmera: por mais que ela viaje, o céu continua longe.
        vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * vDir, 1.0);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      uniform sampler2D mapa; uniform float chegou; uniform vec3 brasa; uniform vec3 horizonte;
      varying vec3 vDir; varying vec2 vUv;
      ${er}
      void main() {
        vec3 d = normalize(vDir);
        vec3 c = meio(d.y);
        // A faixa entra comprimida: assim se reconhece a Via Láctea inteira, e não só uma nuvem.
        vec2 q = (vUv - 0.5) * vec2(1.55, 2.1) + 0.5;
        vec3 v = texture2D(mapa, q).rgb * step(abs(q.y - 0.5), 0.5);
        float l = dot(v, vec3(0.30, 0.50, 0.20));
        float volta = smoothstep(0.5, 0.34, abs(vUv.x - 0.5));
        // Vista através do petróleo: o brilho vira rastro, e só o centro guarda o âmbar.
        vec3 via = mix(vec3(0.17, 0.52, 0.58), vec3(0.40, 0.58, 0.52), smoothstep(0.35, 0.95, l)) * l;
        c += via * chegou * volta * 0.34;
        // O calor da primeira luz e o da cidade tingem o meio, só em volta deles.
        c += vec3(0.060, 0.022, 0.004) * pow(max(0.0, dot(d, brasa)), 90.0) * (1.0 + 0.6 * energia);
        c += vec3(0.070, 0.030, 0.007) * pow(max(0.0, dot(d, horizonte)), 60.0);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
        gl_FragColor.rgb += (grao() - 0.5) / 255.0;
      }`,side:1,depthWrite:!1,depthTest:!1}),o=new C(new ce(1,48,24),a);o.frustumCulled=!1,o.renderOrder=-10,r.add(o);let s=[W(`#e6f1ef`),W(`#bfe0e8`),W(`#8fc3cc`),W(`#e6f1ef`),W(`#ffd9a6`)],c=(e,n,r,i)=>{let a=new ue;return sn(e,()=>{let e;if(t()<i){let n=(t()-.5)*Math.PI*2*(.12+.88*t()),r=(t()+t()+t()-1.5)*(.17+.13*Math.exp(-n*n*4));e=new k(Math.cos(r)*Math.cos(n),Math.sin(r),Math.cos(r)*Math.sin(n))}else{let n=t()*2-1,r=t()*Math.PI*2,i=Math.sqrt(1-n*n);e=new k(i*Math.cos(r),n,i*Math.sin(r))}let o=t();return a.copy(s[Math.floor(t()*s.length)]).multiplyScalar(.22+.6*t()**1.6),{p:e.multiplyScalar(n),c:a.clone(),t:r*(.45+1.9*o**7),fase:t(),sorte:t()}})},l=or(e,i,{menor:1.6,mover:`a *= 0.72 + 0.28 * sin(tempo * (0.5 + dado.z * 1.4) + dado.y * 40.0);`,oca:0}),u=[c(n?4600:2e3,70,.085,.8),c(n?700:350,40,.085,.4),c(n?200:100,26,.08,0)].map(e=>{let t=new O(e,l);return t.frustumCulled=!1,t.renderOrder=-9,r.add(t),t}),d=new O(sn(n?220:110,()=>({p:new k((t()-.5)*26,(t()-.5)*14,(t()-.6)*14),c:t()<.22?un:dn,t:.018+t()**4*.05,fase:t(),sorte:t()})),or(e,i,{menor:1.6,mover:`p.y = mod(p.y + 7.0 + tempo * (0.012 + 0.02 * dado.z), 14.0) - 7.0; p.x += sin(tempo * 0.2 + dado.y * 30.0) * 0.06; a = 0.55;`}));return d.frustumCulled=!1,r.add(d),{grupo:r,estado:i,material:a,apontar:function(e,t){let n=e.clone().normalize(),r=t.clone().addScaledVector(n,-t.dot(n)).normalize(),i=new k().crossVectors(r,n).normalize(),a=new M().makeBasis(n,i,r);o.quaternion.setFromRotationMatrix(a);for(let e of u)e.quaternion.copy(o.quaternion)}}}(_,le,s);d.add(rt.grupo),se(a,rt.material,`mapa`,`chegou`),await tc();let F={};F.espaco=da(x),F.galaxias=ro(x),await tc(),F.planetas=es(x),F.satelites=as(x),await tc(),F.naves=co(x),await tc();let L=ln(),dt=aa(x,L);await tc(),F.energia=ua(x),F.usina=cs(x),dt.add(F.energia.grupo,F.usina.grupo),await tc();let R=function(e,t){let n=new h,r={pulsos:{value:new D(dr,dr,dr,dr)},comprimento:{value:1},ate:{value:1},trecho:{value:new k(0,1,0)},ambiente:{value:14}},i=new et,a=(t,a)=>{let o=new O(i,function(e,t,n){let r=n===`halo`;return new v({uniforms:{...e,...t,grossura:{value:r?.46:.078},forca:{value:n===`conta`?1:.17}},vertexShader:cr,fragmentShader:r?`
      varying float vLuz; varying float vA;
      void main() {
        float d = length(gl_PointCoord * 2.0 - 1.0);
        if (d > 1.0) discard;
        float f = (1.0 - d) * (1.0 - d);
        gl_FragColor = vec4(mix(vec3(1.0, 0.42, 0.10), vec3(1.0, 0.72, 0.36), vLuz), f * vA * (0.75 + 2.6 * vLuz));
        #include <colorspace_fragment>
      }`:`
      varying float vLuz; varying float vA; varying float vPx;
      void main() {
        vec2 q = gl_PointCoord * 2.0 - 1.0;
        float d = dot(q, q);
        if (d > 1.0) discard;
        // Uma conta de âmbar acesa por dentro: clara no miolo, funda na borda, com um reflexo do lado da primeira luz.
        float z = sqrt(1.0 - d);
        vec3 c = mix(vec3(0.62, 0.20, 0.035), vec3(1.0, 0.47, 0.115), smoothstep(0.0, 0.75, z));
        c = mix(c, vec3(1.0, 0.80, 0.48), vLuz * 0.85);
        c += vec3(1.0, 0.82, 0.55) * (0.9 * smoothstep(0.34, 0.0, length(q - vec2(-0.32, -0.34))) + 0.7 * vLuz * z);
        float borda = clamp((1.0 - sqrt(d)) * vPx * 0.5, 0.0, 1.0);
        gl_FragColor = vec4(c, borda * vA);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,depthFunc:n===`raio-x`?6:3,blending:r?2:1})}(e,r,t));return o.frustumCulled=!1,o.renderOrder=a,n.add(o),o},o=a(`halo`,3),s=a(`raio-x`,4),c=a(`conta`,5),l,u=[dr,dr,dr],d=0,f=0;return{grupo:n,uniformes:r,tracar:function(e,n){l=new ae(e,!1,`centripetal`);let a=(e.length-1)*24;l.arcLengthDivisions=a;let u=l.getLengths(a),d=u[a],f=Math.round(d/(t?ur:ur*1.25)),p=e=>{let t=Math.floor(f/e)+1,n=new Float32Array(t*3),r=new Float32Array(t),i=new k;for(let a=0;a<t;a++)r[a]=a*e/f,l.getPointAt(Math.min(1,r[a]),i).toArray(n,a*3);let a=new et;return a.setAttribute(`position`,new j(n,3)),a.setAttribute(`u`,new j(r,1)),a};return c.geometry!==i&&(c.geometry.dispose(),o.geometry.dispose()),c.geometry=s.geometry=p(1),o.geometry=p(3),r.comprimento.value=d,n.map(t=>u[Math.round(t/(e.length-1)*a)]/d)},ponto:e=>l?.getPointAt(Math.max(0,Math.min(1,e)))??new k,soltar(e=0){u[d]=e,d=(d+1)%u.length,f=0},passo(e,t){(f+=e)>7.5&&this.soltar(0),u.forEach((n,i)=>{if(n<-1)return;let a=n+3.4*e/r.comprimento.value;t(n,a),u[i]=a>1.12?dr:a});let[n,i,a]=u;r.pulsos.value.set(n,i,a,r.pulsos.value.w)},guiar:e=>r.pulsos.value.w=e??dr,parado(e){r.pulsos.value.set(...e,dr)}}}(_,s);d.add(R.grupo);let nn={espaco:F.espaco.grupo,galaxias:F.galaxias.grupo,planetas:F.planetas.grupo,satelites:F.satelites.grupo,naves:F.naves.grupo,chao:dt};for(let e of Object.values(nn))d.add(e);let rn=e=>ci[e].cenario,z=0,B=0,V=ni(2),H={},an={},on={},U=null,P=function(e,t,n){let r={...e},i=t,a={...e},o=0,s=0,c=0,l=0,u={giro:0,altura:0},d=!1,f=null,p=()=>({de:i.baixo-r.altura,ate:i.alto-r.altura}),m=(e,t,n)=>e>n?n+(e-n)/(1+(e-n)*6):e<t?t-(t-e)/(1+(t-e)*6):e,h={get vista(){return a},get voando(){return!!f},get segurando(){return d},pousar(e,t){f=null,r={...e},i=t,o=s=c=l=0,a={...e}},voar(e,t,u){if(!n){h.pousar(e,t),u?.();return}let d={...a},p=Math.hypot(e.x-d.x,e.y-d.y,e.z-d.z),m={...e,giro:ct(d.giro,e.giro)};r=m,i=t,o=s=c=l=0;let g=p+Math.abs(e.distancia-d.distancia),_=Math.min(d.distancia,e.distancia);f={de:d,para:m,t:0,dura:ot(1+g*.055,1.15,1.9),salto:Math.max(0,p*.62-Math.max(0,Math.max(d.distancia,e.distancia)-_)*.5),fim:u}},pegar(){d=!0,c=l=0,u={giro:o,altura:s}},puxar(e,t,n){if(f)return;u.giro+=e,u.altura+=t;let r=p();o=m(u.giro,-i.giro,i.giro),s=m(u.altura,r.de,r.ate);let a=Math.max(n,1/240);c+=(ot(e/a,-5,5)-c)*.45,l+=(ot(t/a,-3,3)-l)*.45},soltar(e=!1){d=!1,(e||!n)&&(c=l=0)},empurrar(e,t){if(f)return;if(n){c+=e*lt,l+=t*lt;return}let u=p();o=ot(o+e,-i.giro,i.giro),s=ot(s+t,u.de,u.ate),a={...r,giro:r.giro+o,altura:r.altura+s}},passo(e){if(f){f.t=Math.min(1,f.t+e/f.dura);let t=st(f.t),{de:n,para:i}=f;for(let e of[`x`,`y`,`z`,`giro`,`altura`,`distancia`,`lado`,`cima`])a[e]=n[e]+(i[e]-n[e])*t;if(a.distancia+=Math.sin(Math.PI*t)*f.salto,f.t>=1){let{fim:e}=f;f=null,a={...r},e?.()}}else{if(!d){o+=c*e,s+=l*e;let t=Math.exp(-3.1*e);c*=t,l*=t;let n=p(),r=1-Math.exp(-9*e),a=ot(o,-i.giro,i.giro),u=ot(s,n.de,n.ate);a!==o&&(o+=(a-o)*r,c*=.8),u!==s&&(s+=(u-s)*r,l*=.8)}a={...r,giro:r.giro+o,altura:r.altura+s}}}};return h}(si(V,2),oi,n),tr=e=>new k(0,Math.sin(V.altura)*e,Math.cos(V.altura)*e);function nr(e){let t=ci[e],n=nn[t.cenario],r=new k(...t.olhar).applyMatrix4(n.matrixWorld),i=t.raio*n.scale.x,a=Math.tan(V.lente*Math.PI/360),o=z/B,[s,c,l,u]=V.vertical?[0,.4,1,.42]:[rc(.62-.5/o,.2,.36),.02,.62,.94];return{x:r.x,y:r.y,z:r.z,giro:t.giro,altura:t.altura,distancia:Math.max(i/(a*u),i/(a*o*l)),lado:s,cima:c}}let K=function(e){let t=[],n={degrau:0,quadro(e){if(e>1e3)return t=[],!1;if(t.push(e),t.length<it)return!1;let r=[...t].sort((e,t)=>e-t)[it/2];return t=[],r<=at||n.degrau>=3?!1:(n.degrau++,!0)}};return n}(4),rr=16;function ir(){u.setPixelRatio(Math.min(devicePixelRatio,us[K.degrau],s?1.5:1.25)),u.setSize(z,B,!1),_.escala.value=B*u.getPixelRatio()/(2*Math.tan(V.lente*Math.PI/360))}function ar(){let e=l.getBoundingClientRect();e.width&&e.height&&(e.width!==z||e.height!==B)&&(z=e.width,B=e.height,function(){let e=z/B;V=ni(e);let t=ii(V,e);for(let[n,r]of Object.entries(nn)){let i=V.lugares[n];r.position.copy(ai(V,e,i.u,i.v,i.prof)),r.scale.setScalar(n===`chao`?i.escala:i.escala*(t-i.prof)/t),r.updateMatrixWorld(!0)}let n=[],r=[],i=[];for(let e of ls){let t=F[e];i.push(n.length),r.push(n.length+t.coracao);for(let e of V.vertical&&t.trilhaEmPe||t.trilha)n.push(e.clone().applyMatrix4(t.grupo.matrixWorld));on[e]=t.centro.clone().applyMatrix4(t.grupo.matrixWorld),t.situar?.()}let a=R.tracar(n,[...r,...i]);ls.forEach((e,t)=>{H[e]=a[t];let[n,r]=[a[ls.length+t],a[ls.length+t+1]??1];an[e]=Math.max(a[t]-n,r-a[t])+.012}),R.uniformes.ambiente.value=t;let o=ai(V,e,V.ceu.u,V.ceu.v,-40).sub(tr(t)),s=ai(V,e,V.ceu.u+V.ceu.rumo[0]/e,V.ceu.v+V.ceu.rumo[1],-40).sub(tr(t));rt.apontar(o,s.sub(o)),rt.material.uniforms.brasa.value=on.espaco.clone().sub(tr(t)).normalize(),rt.material.uniforms.horizonte.value=on.usina.clone().sub(tr(t)).normalize(),f.fov=V.lente}(),ir(),f.aspect=z/B,U?P.pousar(nr(U),ci[U].limites):P.pousar(si(V,f.aspect),oi),N&&(cancelAnimationFrame(w),w=0,sr=0,ea(performance.now())))}let sr=0,lr=!1,ei=null,ti=null,ri=0,q={x:0,y:0,ax:0,ay:0},J={de:0,para:0,ativo:!1,t:0},li=new k,ui=new k,di={};function ea(t){w=0;let i=sr?t-sr:0;if(n&&sr&&i<9.5||n&&sr&&K.degrau===3&&!P.voando&&!P.segurando&&(lr=!lr))return E();n&&sr&&i<1e3&&(rr+=(Math.min(i,120)-rr)/4,K.quadro(rr*1.17/(K.degrau===3?2:1))&&(d.traverse(e=>{e instanceof O&&e.geometry.hasAttribute(`dado`)&&e.geometry.setDrawRange(0,Math.round(e.geometry.getAttribute(`position`).count*ds[K.degrau]))}),ir(),e.dataset.degrau=String(K.degrau)));let a=Math.min(.05,i/1e3);sr=t,te.shift()?.();for(let e=A.length-1;e>=0;e--){let t=A[e].material.uniforms[A[e].nome];t.value=Math.min(1,t.value+a*1.8),t.value>=1&&A.splice(e,1)}if(n){_.tempo.value+=a;let e=1-Math.exp(-a*2.6);if(q.x+=(q.ax-q.x)*e,q.y+=(q.ay-q.y)*e,R.passo(a,(e,t)=>{for(let n of ls)H[n]>=e&&H[n]<t&&(F[n].estado.energia.value=1)}),J.ativo){J.t=Math.min(1,J.t+a/1.5);let e=J.t*J.t*(3-2*J.t);R.guiar(J.de+(J.para-J.de)*e),J.t>=1&&(J.ativo=!1,R.guiar(null),U&&(F[U].estado.energia.value=1))}}P.passo(a),function(e){let{x:t,y:r,z:i,giro:a,altura:o,distancia:s,lado:c,cima:l}=P.vista,u=a+(n?Math.sin(e/5200)*.035+q.x*.06:0),d=o+(n?Math.sin(e/7100)*.012+q.y*.035:0);f.position.set(t+s*Math.sin(u)*Math.cos(d),r+s*Math.sin(d),i+s*Math.cos(u)*Math.cos(d)),f.lookAt(t,r,i),f.updateProjectionMatrix(),f.projectionMatrix.elements[8]=-c,f.projectionMatrix.elements[9]=-l,f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),f.updateMatrixWorld(),_.neblina.value.set(s+1.6,.04)}(n?t:0),function(e){let t=n?1-Math.exp(-e*7):1;ri+=(+!!U-ri)*(n?1-Math.exp(-e*3.2):1),U?R.uniformes.trecho.value.set(H[U],an[U],ri):R.uniformes.trecho.value.z=ri;let r=ei??ti,i=U?f.position.distanceTo(on[U]):0;for(let a of ls){let o=F[a],s=U!==null&&rn(a)===rn(U),c=0;!U&&r?c=r===a?1:-.55:U&&!s&&(c=-.45),o.estado.destaque.value+=(c-o.estado.destaque.value)*t;let l=f.position.distanceTo(on[a])-o.raio*o.grupo.getWorldScale(ui).x,u=s||!U?1:(U===`energia`||U===`usina`)&&a===`naves`?0:ic(i*.62,i*.95,l);o.estado.presenca.value+=(u-o.estado.presenca.value)*(n?1-Math.exp(-e*5):1),a!==`energia`&&a!==`usina`&&(o.grupo.visible=o.estado.presenca.value>.01),n&&(o.estado.energia.value*=Math.exp(-e/2.2))}L.presenca.value=F.usina.estado.presenca.value,L.destaque.value=Math.max(F.usina.estado.destaque.value,F.energia.estado.destaque.value),L.energia.value=F.usina.estado.energia.value,rt.estado.energia.value=F.espaco.estado.energia.value,dt.visible=L.presenca.value>.01}(a);for(let e of ls){let t=F[e];t.grupo.visible&&t.animar?.(n?a:0,_.tempo.value)}for(let e of ls){li.copy(F[e].nome).applyMatrix4(F[e].grupo.matrixWorld).project(f);let t=(li.x+1)/2*z,n=(1-li.y)/2*B,i=`translate(${t.toFixed(1)}px, ${n.toFixed(1)}px)`;i!==di[e]&&(di[e]=i,r[e].style.transform=i)}u.render(d,f);let{calls:o,triangles:s,points:c}=u.info.render,l=`${o} ${s} ${c}`;e.dataset.custo!==l&&(e.dataset.custo=l),(n||te.length||A.length)&&E()}function ta(e,t){let n=null,r=1;for(let i of ls){let a=F[i];if(a.estado.presenca.value<.5||(li.copy(on[i]).project(f),li.z>1))continue;let o=f.position.distanceTo(on[i]),s=a.raio*a.grupo.getWorldScale(ui).x*_.escala.value/u.getPixelRatio()/o,c=Math.hypot((li.x+1)/2*z-e,(1-li.y)/2*B-t)/Math.max(26,s*.86);c<r&&([r,n]=[c,i])}return n}let na=new Map,ra=null,Y=0,ia=e=>{let t=l.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]},oa=e=>{e.button!==0||e.target.closest?.(`[data-solto]`)||(na.set(e.pointerId,{x:e.clientX,y:e.clientY}),Y=e.timeStamp,ra=na.size===1?{x:e.clientX,y:e.clientY,quando:e.timeStamp,id:e.pointerId,noDesenho:!e.target.closest?.(`a, button`)}:null,P.pegar(),E())},sa=e=>{let t=na.get(e.pointerId);if(!t){if(e.pointerType!==`mouse`||!l.contains(e.target))return;let[t,n]=ia(e);q.ax=t/z*2-1,q.ay=n/B*2-1,X(U||e.target.closest?.(`[data-solto]`)?null:e.target.closest(`[data-ponto]`)?.dataset.ponto??ta(t,n));return}let n=(e.timeStamp-Y)/1e3;Y=e.timeStamp,P.puxar(-(e.clientX-t.x)/Math.min(z,1100)*Math.PI,(e.clientY-t.y)/Math.max(B,420)*1.5,n),na.set(e.pointerId,{x:e.clientX,y:e.clientY}),E()},ca=e=>{if(na.delete(e.pointerId)&&!na.size){if(P.soltar(e.timeStamp-Y>90),e.type===`pointerup`&&ra&&ra.id===e.pointerId&&ra.noDesenho&&Math.hypot(e.clientX-ra.x,e.clientY-ra.y)<7&&e.timeStamp-ra.quando<600&&!U){let t=ta(...ia(e));t&&i(t)}ra=null,E()}},la=()=>{q.ax=q.ay=0,X(null)};function X(e){e!==ei&&(ei=e,o(e),E())}l.addEventListener(`pointerdown`,oa),l.addEventListener(`pointerleave`,la),window.addEventListener(`pointermove`,sa,{passive:!0}),window.addEventListener(`pointerup`,ca),window.addEventListener(`pointercancel`,ca);let eo=new ResizeObserver(ar),to=!0,no=()=>{(T=to&&!document.hidden)?(sr=0,E()):w&&=(cancelAnimationFrame(w),0)},io=new IntersectionObserver(e=>{to=!!e.at(-1)?.isIntersecting,no()});return ar(),n?R.soltar(0):R.parado([.1,.46,.9]),await Promise.race([u.compileAsync(d,f),new Promise(e=>setTimeout(e,4e3))]),eo.observe(l),io.observe(l),document.addEventListener(`visibilitychange`,no),N=!0,E(),{irPara(e){let t=U;U=e,X(null),F[e].chegar?.(),P.voar(nr(e),ci[e].limites),n&&t?Object.assign(J,{de:H[t],para:H[e],ativo:!0,t:0}):n&&(F[e].estado.energia.value=1),E()},mapaInteiro(){U=null,J.ativo=!1,R.guiar(null),P.voar(si(V,f.aspect),oi),E()},realcar(e){ti=e,E()},girar(e,t){P.empurrar(e,t),E()},destruir:function(){if(G){G=!1,cancelAnimationFrame(w),eo.disconnect(),io.disconnect(),document.removeEventListener(`visibilitychange`,no),l.removeEventListener(`pointerdown`,oa),l.removeEventListener(`pointerleave`,la),window.removeEventListener(`pointermove`,sa),window.removeEventListener(`pointerup`,ca),window.removeEventListener(`pointercancel`,ca),d.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose()}),de.dispose();for(let e of re.values())e.then(e=>e.dispose(),()=>{});u.dispose()}}}}export{ac as criarCena};