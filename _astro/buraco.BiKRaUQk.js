import{i}from"./buraco.CaZhh-uc.js";import{Ct as t,Dn as n,Xn as r,Zn as e,st as a}from"./three.core.BWEr5lQI.js";var o=(o,s)=>{let{cena:c,camera:l,vista:u}=o;Object.assign(u,{modo:`orbita`,giro:.6,altura:.42,minAltura:.03,maxAltura:1.45});let d={ceu:{value:o.textura(`via-lactea-ceu`)},olho:{value:new e},frente:{value:new e},lado:{value:new e},cima:{value:new e},tela:{value:new r(1,1)},curva:{value:1},t:{value:0}},f=new a(new t(2,2),new n({uniforms:d,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }`,fragmentShader:`uniform sampler2D ceu; uniform vec3 olho, frente, lado, cima; uniform vec2 tela; uniform float curva, t; varying vec2 v;
      float acaso(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float ruido(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(acaso(i), acaso(i + vec2(1, 0)), f.x), mix(acaso(i + vec2(0, 1)), acaso(i + 1.0), f.x), f.y); }
      vec4 disco(vec3 c, vec3 d) {
        float r = length(c.xz);
        if (r < 2.6 || r > 9.0) return vec4(0.0);
        float a = atan(c.z, c.x);
        float w = 1.6 / pow(r, 1.5);
        float g1 = a - t * w * 1.4;
        float faixa = 0.55 + 0.75 * ruido(vec2(r * 5.0, cos(g1) * 3.0 + 9.0)) * ruido(vec2(r * 2.0 + 4.0, sin(g1) * 4.0 + 20.0)) + 0.25 * ruido(vec2(r * 16.0, 3.0));
        float b = 1.0 / sqrt(2.0 * (r - 1.0));
        vec3 rumo = vec3(-c.z, 0.0, c.x) / r;
        float g = sqrt(1.0 - 1.0 / r) * sqrt(1.0 - b * b) / (1.0 - b * dot(rumo, -d) * curva);
        float calor = pow(2.8 / r, 1.15) * smoothstep(2.6, 3.1, r) * (1.0 - smoothstep(6.0, 9.0, r));
        float luz = calor * faixa * g * g * g;
        vec3 cor = mix(vec3(1.0, 0.26, 0.05), vec3(1.0, 0.72, 0.36), clamp(luz * 1.1, 0.0, 1.0));
        cor = mix(cor, vec3(0.86, 0.94, 1.0), clamp((luz - 0.9) * 0.7, 0.0, 1.0));
        return vec4(cor * luz * 2.1, clamp(calor * faixa * 2.4, 0.0, 0.96));
      }
      void main() {
        vec3 d = normalize(frente + lado * v.x * tela.x + cima * v.y * tela.y);
        vec3 p = olho;
        float r0 = length(p);
        vec3 radial = p / r0;
        float c0 = dot(d, radial);
        vec3 tang = d - radial * c0;
        vec3 q = mix(d, radial * c0 + tang / sqrt(1.0 - 1.0 / r0), curva);
        vec3 m = cross(p, q);
        float h2 = dot(m, m);
        vec3 soma = vec3(0.0);
        float passa = 1.0;
        bool caiu = false;
        for (int i = 0; i < 130; i++) {
          float r = length(p);
          if (r < 1.004) { caiu = true; break; }
          if (r > 27.0 && dot(p, q) > 0.0) break;
          float passo = min(0.1 * r, 0.3 * (r - 1.0) + 0.02) / length(q);
          q -= curva * 1.5 * h2 * p / pow(r, 5.0) * passo;
          vec3 n = p + q * passo;
          if (p.y * n.y < 0.0) {
            vec4 k = disco(mix(p, n, p.y / (p.y - n.y)), normalize(q));
            soma += k.rgb * passa;
            passa *= 1.0 - k.a;
            if (passa < 0.03) break;
          }
          p = n;
        }
        if (!caiu && passa > 0.03) {
          vec3 e = normalize(q);
          vec2 uv = vec2(atan(e.z, e.x) / 6.2831853 + 0.5, asin(clamp(e.y * 0.8 + e.x * 0.6, -1.0, 1.0)) / 3.14159265 + 0.5);
          vec3 fundo = textureLod(ceu, uv, 0.0).rgb;
          vec2 malha = vec2(atan(e.z, e.x) * 34.0, e.y * 60.0);
          float estrela = step(0.984, acaso(floor(malha))) * (0.4 + 0.6 * acaso(floor(malha) + 7.0)) * smoothstep(0.17, 0.0, length(fract(malha) - 0.5));
          soma += passa * (fundo * 0.85 + vec3(0.9, 0.95, 1.0) * estrela);
        }
        gl_FragColor = vec4(soma, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));f.frustumCulled=!1,c.add(f);let p=o.rotulo(`sombra`,new e(0,0,0),{classe:`forte`}),m=o.rotulo(`a parte de trás do disco, por cima`,new e,{dy:-12,visivel:0}),h=new e,g=s.r,_=+!s.reta;return{quadro(t,n,r){let e=o.calmo?1:1-Math.exp(-t*5);g+=(r.r-g)*e,_+=(Number(!r.reta)-_)*e;let{giro:a,altura:s}=u,c=d.frente.value.set(-Math.sin(a)*Math.cos(s),-Math.sin(s),-Math.cos(a)*Math.cos(s));d.olho.value.copy(c).multiplyScalar(-g),d.lado.value.set(Math.cos(a),0,-Math.sin(a)),d.cima.value.crossVectors(d.lado.value,c);let f=i(Math.max(1.05,g)),v=_*Math.max(0,(f-21)*(Math.PI/180)*Math.min(1.12,1+f/900));v>0&&(h.copy(c),c.multiplyScalar(Math.cos(v)).addScaledVector(d.cima.value,Math.sin(v)),d.cima.value.multiplyScalar(Math.cos(v)).addScaledVector(h,-Math.sin(v))),l.fov=48,l.near=.01;let y=Math.tan((24+14*Math.min(1,v))*Math.PI/180)*Math.max(1,1.15/(o.tela.L/o.tela.A));l.fov=Math.atan(y)*360/Math.PI,d.tela.value.set(y*o.tela.L/o.tela.A,y),d.curva.value=_,d.t.value=n,u.dist=g,m.visivel=+(_>.7&&s<.3&&g>8),m.em.copy(d.cima.value).multiplyScalar(4.7),p.visivel=+(v<.05),p.texto=r.reta?`horizonte`:`sombra`}}};export{o as montar};