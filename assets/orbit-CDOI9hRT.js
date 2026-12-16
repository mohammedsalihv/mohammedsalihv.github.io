import{W as I,S as X,O as Y,m as E,d as L,a as H,n as T,D as J,o as K,p as V,G as N,q as Q,i as W,r as Z,B as $,s as w}from"./three.module-DqTzS22P.js";const ee=""+new URL("earth_daymap-DKLT2WuX.jpg",import.meta.url).href,te=""+new URL("earth_nightmap-BBH1PX2h.jpg",import.meta.url).href,oe=""+new URL("earth_clouds-DOLuqenA.jpg",import.meta.url).href,ae=""+new URL("mars-BX2JGd6W.jpg",import.meta.url).href,re=""+new URL("moon-BMpRMzYO.jpg",import.meta.url).href;function ne(){const r=new N;function t(s,o,S,h,l,d,u){const p=new L(new $(h,l,d),new W({color:u,metalness:.28,roughness:.47}));p.position.set(s,o,S),r.add(p)}t(0,0,0,2.2,.05,.05,13555691),t(0,0,0,.38,.49,.35,14789202),t(0,.19,0,.43,.11,.39,13688811),t(0,-.23,0,.43,.06,.39,4612481);for(const s of[-1,1]){t(.87*s,0,0,1.04,.44,.04,1135793);for(let o=0;o<=6;o++)t(s*(.35+o*1.04/6),0,.025,.014,.44,.013,10211055);for(const o of[-.22,0,.22])t(.87*s,o,.024,1.04,.013,.014,10211055)}const i=new L(new Q(.32,24,12,0,Math.PI*2,0,1.07),new W({color:14412287,side:Z}));return i.scale.y=.62,i.rotation.z=Math.PI-.47,i.position.y=.51,r.add(i),r}function se(r,t){if(!r.getContext("webgl2",{alpha:!0,antialias:!0}))return;const i=new I({canvas:r,alpha:!0,antialias:!0}),s=new X,o=new Y(-1,1,1,-1,.1,2e4);o.position.z=1e4;const S=new E,h=[];function l(e){const a=S.load(e,()=>{d||x()});return a.wrapS=V,h.push(a),{value:a}}let d=!1;const u={dayMap:l(ee),nightMap:l(te),cloudMap:l(oe),marsMap:l(ae),moonMap:l(re),clock:{value:0},body:{value:0}},p=new L(new H(2.3,2.3),new T({transparent:!0,depthWrite:!1,uniforms:u,vertexShader:`varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;
      uniform sampler2D dayMap,nightMap,cloudMap,marsMap,moonMap;
      uniform float clock,body;
      void main(){
        float r=length(p);
        if(r>1.14)discard;
        vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));
        vec3 sun=normalize(vec3(-.75,.72,.06));
        float light=dot(n,sun);
        float lit=smoothstep(-.14,.28,light);
        vec2 uv=vec2(.57+atan(n.x,max(n.z,.0001))/6.283185+clock*.003,.5+asin(clamp(n.y,-1.,1.))/3.141593);
        vec3 color;
        if(body==0.){
          vec3 day=texture2D(dayMap,uv).rgb*vec3(.7,.88,1.1);
          vec3 night=texture2D(nightMap,uv).rgb*vec3(1.28,1.12,.94);
          float cloud=texture2D(cloudMap,uv+vec2(clock*.0008,0.)).r;
          color=mix(night,mix(day,vec3(.89,.94,1.),cloud)*(.32+.76*max(light,0.)),lit);
        }else{
          vec3 rock=body==1.?texture2D(marsMap,uv).rgb:texture2D(moonMap,uv).rgb;
          color=rock*(.055+max(light,0.));
        }
        float red=step(.5,body),grey=step(1.5,body);
        vec3 air=mix(vec3(.14,.56,1.),mix(vec3(.99,.46,.22),vec3(.55,.74,1.),grey),red);
        float glow=(.24+.76*lit)*(1.-.7*grey);
        color+=air*glow*(pow(1.-n.z,3.)+ .45*pow(1.-n.z,12.));
        float outside=exp(-max(0.,r-1.)*36.);
        gl_FragColor=r<=1.?vec4(color,1.):vec4(air,glow*outside);
      }`})),f=ne(),j=new J(14413567,3.6);j.position.set(-4,6,4),s.add(p,f,j,new K(12377343,2));let n,c,g,R=0,v=0,m=[];function A(){n=r.clientWidth,c=r.clientHeight,i.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(2e6/(n*c)))),i.setSize(n,c,!1),Object.assign(o,{left:0,right:n,top:c,bottom:0}),o.updateProjectionMatrix(),m=["home","experience","server","skills","city","routing","virtual","architecture","fiber","qualifications"].map(e=>{const a=document.getElementById(e);return a?a.getBoundingClientRect().top+scrollY:0}),x()}function x(){if(!n||d)return;const e=n<760,a=t.paused?0:scrollY,D=(_,C)=>w.smoothstep(a,m[_],m[C]),y=w.smoothstep(a,m[1]-c,m[1]),P=(e?.71:.96)*(1-.51*y);r.style.opacity!==String(P)&&(r.style.opacity=P);const q=D(2,4)+D(6,8),U=D(8,9),B=Math.sin(a/(c*1.25)),M=Math.min(n*.31,c*.46),F=e?.95:.818,G=M*1.6*Math.sin(Math.PI*q)**2+w.lerp(F*n,(1.05-.16*B)*n,y),O=w.lerp(c*(e?.48:.53),c*(.52+.23*B),y);p.position.set(G,O,0),p.scale.setScalar(M*(1+.4*y)),p.rotation.z=.29,u.clock.value=v+a*.006,u.body.value=Math.round(q);const b=.48+v*.058+a*.001;f.position.set(G-M*1.09*Math.cos(b),O+M*.76*Math.sin(b),10),f.scale.setScalar(Math.min(n*.044,56)*(1-.55*U)),f.rotation.set(.32+.11*Math.sin(v*.41),.24*Math.cos(b),-.42+.22*Math.sin(b)),i.render(s,o)}function k(e){!t.paused&&e-R>=32&&(v+=Math.min(.1,(e-R)/1e3),R=e,x()),t.paused||(g=requestAnimationFrame(k))}t.sync=()=>{cancelAnimationFrame(g),x(),t.paused||(g=requestAnimationFrame(k))};const z=new ResizeObserver(A);return z.observe(document.querySelector("main")),z.observe(r),t.sync(),()=>{d=!0,delete t.sync,cancelAnimationFrame(g),z.disconnect(),s.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),h.forEach(e=>e.dispose()),i.dispose()}}export{se as mountOrbit};
