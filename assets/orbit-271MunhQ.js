import{W as se,S as ie,O as le,m as ce,h as V,d as M,a as Q,n as C,D as ue,o as fe,p as de,q as me,r as pe,s as he,G as ge,t as ve,i as N,u as xe,B as ye,v as O}from"./three.module-CN4Xnrse.js";const k=""+new URL("earth_daymap-DKLT2WuX.jpg",import.meta.url).href,we=""+new URL("earth_nightmap-BBH1PX2h.jpg",import.meta.url).href,be=""+new URL("earth_clouds-DOLuqenA.jpg",import.meta.url).href,Me=""+new URL("mars-BX2JGd6W.jpg",import.meta.url).href,Se=""+new URL("moon-BMpRMzYO.jpg",import.meta.url).href,Re=""+new URL("mercury-lhhbYhEJ.jpg",import.meta.url).href,ze=""+new URL("venus_atmosphere-gS8AudbJ.jpg",import.meta.url).href,je=""+new URL("jupiter-CEiO5JSj.jpg",import.meta.url).href,Le=""+new URL("saturn-BOztX_Vf.jpg",import.meta.url).href,Pe=""+new URL("uranus-QU9XKwEw.jpg",import.meta.url).href,Ue=""+new URL("neptune-CRPHsRry.jpg",import.meta.url).href,B=[["home",k,2591999],["experience",Se,9351371],["server",Re,10205397],["skills",ze,16758120],["city",Me,16742208],["routing",je,15912624],["virtual",Le,16768664],["architecture",Pe,7730686],["fiber",Ue,4819967],["qualifications",k,2591999]];function _e(){const n=new ge;function t(a,r,A,S,p,b,h){const l=new M(new ye(S,p,b),new N({color:h,metalness:.28,roughness:.47}));l.position.set(a,r,A),n.add(l)}t(0,0,0,2.2,.05,.05,13555691),t(0,0,0,.38,.49,.35,14789202),t(0,.19,0,.43,.11,.39,13688811),t(0,-.23,0,.43,.06,.39,4612481);for(const a of[-1,1]){t(.87*a,0,0,1.04,.44,.04,1135793);for(let r=0;r<=6;r++)t(a*(.35+r*1.04/6),0,.025,.014,.44,.013,10211055);for(const r of[-.22,0,.22])t(.87*a,r,.024,1.04,.013,.014,10211055)}const i=new M(new ve(.32,24,12,0,Math.PI*2,0,1.07),new N({color:14412287,side:xe}));return i.scale.y=.62,i.rotation.z=Math.PI-.47,i.position.y=.51,n.add(i),n}function Oe(n,t){if(!n.getContext("webgl2",{alpha:!0,antialias:!0}))return;const i=new se({canvas:n,alpha:!0,antialias:!0}),a=new ie,r=new le(-1,1,1,-1,.1,2e4);r.position.z=1e4;const A=new ce,S=[];function p(e){const s=A.load(e,()=>{b||L()});return s.wrapS=he,S.push(s),{value:s}}let b=!1;const h={dayMap:p(k),nightMap:p(we),cloudMap:p(be),surface:{value:null},clock:{value:0},body:{value:0},air:{value:new V},side:{value:1},fade:{value:1}},l=new M(new Q(2.3,2.3),new C({transparent:!0,depthWrite:!1,uniforms:h,vertexShader:`varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;
      uniform sampler2D dayMap,nightMap,cloudMap,surface;
      uniform float clock,body,side,fade;uniform vec3 air;
      void main(){
        float r=length(p);
        if(r>1.14)discard;
        vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));
        vec3 sun=normalize(vec3(-.75*side,.72,.12));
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
          vec3 rock=texture2D(surface,uv).rgb;
          color=rock*(.055+max(light,0.));
        }
        float grey=body==1.?1.:0.;
        float glow=(.24+.76*lit)*(1.-.7*grey);
        color+=air*glow*(pow(1.-n.z,3.)+ .45*pow(1.-n.z,12.));
        float outside=exp(-max(0.,r-1.)*36.);
        gl_FragColor=r<=1.?vec4(color,1.):vec4(air,glow*outside);
        gl_FragColor.a*=fade;
      }`})),g=_e(),E=new ue(14413567,3.6);E.position.set(-4,6,4);const R=B.map(([,e,s],c)=>{const x=new C({vertexShader:l.material.vertexShader,fragmentShader:l.material.fragmentShader,transparent:!0,depthWrite:!1,uniforms:{...h,surface:{value:null},body:{value:e===k?0:c},air:{value:new V(s)},side:{value:c%2?-1:1},fade:{value:1}}}),y=new M(l.geometry,x);return y.renderOrder=20-c,y.rotation.z=c%2?-.24:.29,a.add(y),y});l.material.dispose();const Y=new M(new Q(4.7,1.45),new C({transparent:!0,depthWrite:!1,uniforms:{fade:R[6].material.uniforms.fade},vertexShader:l.material.vertexShader,fragmentShader:`varying vec2 p;uniform float fade;
      void main(){
        float r=length(vec2(p.x,p.y*3.4));
        if(r<1.19||r>2.32||(p.y>0.&&length(p)<1.))discard;
        float bands=.43+.13*sin(r*132.)+.06*sin(r*351.);
        if(r>1.92&&r<2.)bands*=.12;
        gl_FragColor=vec4(.91,.8,.62,fade*bands);
      }`}));Y.renderOrder=15,R[6].add(Y);const H={value:0},X=new fe,D=new Float32Array(450*3);for(let e=0;e<D.length;e++)D[e]=Math.random();X.setAttribute("position",new de(D,3));const I=new me(X,new C({transparent:!0,depthWrite:!1,uniforms:{travel:H},vertexShader:`uniform float travel;
      varying float light;
      void main(){
        float z=fract(position.z-travel*.68);
        vec2 xy=(position.xy-.5)*2./(.22+z*1.65);
        gl_Position=vec4(xy,0.,1.);
        gl_PointSize=1.+2.6*pow(1.-z,3.);
        light=.84*smoothstep(0.,.14,z)*(1.-smoothstep(.24,1.,z));
      }`,fragmentShader:`varying float light;
      void main(){
        gl_FragColor=vec4(.6,.84,1.,light*(1.-smoothstep(.12,.5,length(gl_PointCoord-.5))));
      }`}));I.frustumCulled=!1,a.add(I),g.renderOrder=30,a.add(g,E,new pe(12377343,2));let o,f,z,F=0,j=0,v=[];function Z(){o=n.clientWidth,f=n.clientHeight,i.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(2e6/(o*f)))),i.setSize(o,f,!1),Object.assign(r,{left:0,right:o,top:f,bottom:0}),r.updateProjectionMatrix(),v=B.map(([e],s)=>{if(!s)return 0;const c=document.getElementById(e).getBoundingClientRect().top+scrollY;return Math.min(c-f*.16,document.documentElement.scrollHeight-innerHeight)}),L()}function L(){if(!o||b)return;const e=o<760,s=t.paused?0:scrollY,c=v.findLastIndex(m=>s>=m),x=Math.max(0,Math.min(c,v.length-2)),y=O.clamp((s-v[x])/Math.max(1,v[x+1]-v[x]),0,1),d=x+y;H.value=d;const $=O.smoothstep(d,.16,.95),ee=(e?.74:.96)*(1-.48*$);n.style.opacity=ee.toFixed(2),h.clock.value=j+d*9;const te=Math.min(o*.31,f*.46);R.forEach((m,w)=>{const u=w-d,_=m.material.uniforms;if(Math.abs(u)<1.95&&!_.surface.value&&(_.surface=w===0||w===B.length-1?h.dayMap:p(B[w][1])),m.visible=u<1.45&&u>-.72,!m.visible)return;const re=_.side.value,q=Math.max(0,-u),G=u>=0?1+u*3.9:1/(1+q*2.6),T=te/G,ae=(e?.45:.318)*o/G+q*q*(T*3.2+o*.75),oe=o*.5+re*ae,ne=f*(.5+((e?-.02:.03)+.13*Math.sin(w*3.7))/G);m.position.set(oe,ne,-w),m.scale.setScalar(T),_.fade.value=(1-O.smoothstep(u,1,1.45))*O.smoothstep(u,-.72,-.51)});const P=R[0],U=.48+j*.058+d*.85;g.visible=d<.7,g.position.set(P.position.x-P.scale.x*1.09*Math.cos(U),P.position.y+P.scale.x*.76*Math.sin(U),10),g.scale.setScalar(Math.min(o*.044,56)*(1+d)),g.rotation.set(.32+.11*Math.sin(j*.41),.24*Math.cos(U),-.42+.22*Math.sin(U)),i.render(a,r)}function J(e){!t.paused&&(e-F>=32||scrollY!==K)&&(K=scrollY,j+=Math.min(.1,(e-F)/1e3),F=e,L()),t.paused||(z=requestAnimationFrame(J))}let K=-1;t.sync=()=>{cancelAnimationFrame(z),L(),t.paused||(z=requestAnimationFrame(J))};const W=new ResizeObserver(Z);return W.observe(document.querySelector("main")),W.observe(n),t.sync(),()=>{b=!0,delete t.sync,cancelAnimationFrame(z),W.disconnect(),a.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),S.forEach(e=>e.dispose()),i.dispose()}}export{Oe as mountOrbit};
