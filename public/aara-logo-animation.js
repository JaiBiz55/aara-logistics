/*
 * AARA Logistics: animated logo (sun, ripple rings, 3D lightning bolt)
 * Plain JavaScript, no libraries. Draws on a <canvas> that this script creates.
 *
 * Use: put   data-aara-logo   on the hero element (it must be position:relative; overflow:hidden).
 *      Load this file once with <script src="aara-logo-animation.js" defer></script>
 * The canvas is styled by aara-sunrise.css (.aara-logo-canvas).
 * Respects "reduce motion" (shows one still frame) and pauses when off screen.
 */
(function(){
  function initialize(host){
  if(!host || host.dataset.aaraLogoInitialized === 'true') return;
  host.dataset.aaraLogoInitialized = 'true';
  var cv=document.createElement('canvas'); cv.setAttribute('aria-hidden','true'); cv.className='aara-logo-canvas'; host.insertBefore(cv,host.firstChild);
  var ctx=cv.getContext('2d');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var scale=1;
  function size(){var r=cv.getBoundingClientRect();var d=Math.min(window.devicePixelRatio||1,2);cv.width=Math.max(2,Math.round(r.width*d));cv.height=cv.width;scale=cv.width/600;}
  var C=300,TI=0.95,F=900;
  function clamp(x,a,b){a=a===undefined?0:a;b=b===undefined?1:b;return Math.max(a,Math.min(b,x));}
  function easeOut(x){return 1-Math.pow(1-x,3);} function easeIn(x){return x*x*x;}
  var RAW=[[28,2],[8,27],[21,27],[17,46],[40,19],[26.5,19]],S=2.75,D=17;
  var PTS=RAW.map(function(p){return [(p[0]-24)*S,(p[1]-24)*S];});
  var area=0;for(var i=0;i<6;i++){var j=(i+1)%6;area+=(PTS[i][0]*PTS[j][1]-PTS[j][0]*PTS[i][1])/2;}
  var SIGN=area>0?1:-1;
  function rot(p,th,ph){var x=p[0],y=p[1],z=p[2];var nx=x*Math.cos(th)+z*Math.sin(th),nz=-x*Math.sin(th)+z*Math.cos(th);x=nx;z=nz;var ny=y*Math.cos(ph)-z*Math.sin(ph);nz=y*Math.sin(ph)+z*Math.cos(ph);return [x,ny,nz];}
  function proj(p,zc){var k=F/(F+zc-p[2]);return [C+p[0]*k,C+p[1]*k];}
  function norm(v){var m=Math.sqrt(v[0]*v[0]+v[1]*v[1]+v[2]*v[2])||1;return [v[0]/m,v[1]/m,v[2]/m];}
  function shade(n,b){var L=[-0.35,-0.55,0.76],m=Math.sqrt(L[0]*L[0]+L[1]*L[1]+L[2]*L[2]);var d=Math.max(0,(n[0]*L[0]+n[1]*L[1]+n[2]*L[2])/m);var f=0.30+0.80*d;return 'rgb('+b.map(function(v){return Math.round(clamp(v*f,0,255));}).join(',')+')';}
  var SIDE=[70,30,130],BACK=[25,10,70];
  function poly(pts,fill,stroke,lw){ctx.beginPath();pts.forEach(function(p,i){i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.stroke();}}
  function bolt(th,ph,zc,glow){
    var fr=[],bk=[];
    PTS.forEach(function(p){fr.push(rot([p[0],p[1],D],th,ph));bk.push(rot([p[0],p[1],-D],th,ph));});
    var cam=[0,0,F+zc],faces=[];
    faces.push({k:'f',p:fr,n:norm(rot([0,0,1],th,ph))});
    faces.push({k:'b',p:bk.slice().reverse(),n:norm(rot([0,0,-1],th,ph))});
    for(var i=0;i<6;i++){var j=(i+1)%6;var dx=PTS[j][0]-PTS[i][0],dy=PTS[j][1]-PTS[i][1];faces.push({k:'s',p:[fr[i],fr[j],bk[j],bk[i]],n:norm(rot([dy*SIGN,-dx*SIGN,0],th,ph))});}
    var vis=[];
    faces.forEach(function(f){var c=[0,0,0];f.p.forEach(function(q){c[0]+=q[0];c[1]+=q[1];c[2]+=q[2];});c=c.map(function(v){return v/f.p.length;});var dot=(cam[0]-c[0])*f.n[0]+(cam[1]-c[1])*f.n[1]+(cam[2]-c[2])*f.n[2];if(dot>0)vis.push({z:c[2],f:f});});
    vis.sort(function(a,b){return a.z-b.z;});
    var fp=fr.map(function(p){return proj(p,zc);});
    if(glow>0){ctx.save();ctx.shadowColor='rgba(255,255,255,'+glow+')';ctx.shadowBlur=34*scale;ctx.fillStyle='rgba(255,255,255,'+(glow*0.5)+')';ctx.beginPath();fp.forEach(function(p,i){i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.closePath();ctx.fill();ctx.restore();}
    vis.forEach(function(v){var f=v.f,pts=f.p.map(function(p){return proj(p,zc);});
      if(f.k==='f'){var xs=pts.map(function(p){return p[0];}),ys=pts.map(function(p){return p[1];});var g=ctx.createLinearGradient(Math.min.apply(null,xs),Math.min.apply(null,ys),Math.max.apply(null,xs),Math.max.apply(null,ys));g.addColorStop(0,'#7B4CD6');g.addColorStop(.5,'#3F1D94');g.addColorStop(1,'#1E0B57');poly(pts,g,'#FFD36B',1.2);}
      else if(f.k==='b'){poly(pts,shade(f.n,BACK));}
      else{var c=shade(f.n,SIDE);poly(pts,c,c,0.8);}
    });
  }
  function rose(R,a,k,ph){ctx.beginPath();for(var i=0;i<=360;i++){var t=2*Math.PI*i/360,r=R+a*Math.cos(k*t+ph);var x=C+r*Math.sin(t),y=C-r*Math.cos(t);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();}
  var RINGS=[[240,16,0],[206,13,Math.PI],[172,10,0],[140,7,Math.PI]];
  function draw(t){
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.setTransform(scale,0,0,scale,0,0);
    var since=t-TI;
    var surge=since>0?1+1.4*Math.exp(-since/0.55):1, kick=since>0?0.9*Math.exp(-since/0.7):0;
    for(var i=0;i<4;i++){
      var R=RINGS[i][0],a=RINGS[i][1],ph0=RINGS[i][2];
      var st=0.05+(3-i)*0.12,g=easeOut(clamp((t-st)/0.7));if(g<=0)continue;
      var d=i%2===0?1:-1;
      var phase=ph0+d*(t*2*Math.PI/6)+d*kick*(3-i)*0.6;
      var amp=a*surge*(0.85+0.25*Math.sin(2*Math.PI*(t/2-i*0.18)));
      var Rb=R*(0.55+0.45*g)+5*Math.sin(2*Math.PI*(t/2-i*0.16))+(since>0?10*Math.exp(-since/0.5)*(1+i*0.2):0);
      ctx.globalAlpha=g*(t<TI?0.6:1);ctx.strokeStyle=i%2===0?'#FFF6E0':'#FFD36B';ctx.lineWidth=7-i;ctx.lineJoin='round';rose(Rb,amp,12,phase);ctx.stroke();
    }
    ctx.globalAlpha=1;
    if(since>0&&since<0.9){var x=since/0.9;ctx.globalAlpha=0.9*(1-x);ctx.strokeStyle='#FFF3C4';ctx.lineWidth=6*(1-x)+1;ctx.beginPath();ctx.arc(C,C,104+190*easeOut(x),0,2*Math.PI);ctx.stroke();ctx.globalAlpha=1;}
    var dg=easeOut(clamp((t-0.1)/0.6));var pulse=t>TI?1+0.04*Math.sin(2*Math.PI*(t-TI)/2):1;var rd=104*dg*pulse;
    if(rd>0.5){
      var hg=ctx.createRadialGradient(C,C,rd*0.6,C,C,rd*1.5);hg.addColorStop(0,'rgba(255,255,255,'+(0.35+0.12*Math.sin(2*Math.PI*Math.max(0,t-TI)/2))+')');hg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(C,C,rd*1.5,0,2*Math.PI);ctx.fill();
      var dgr=ctx.createRadialGradient(C-0.1*2*rd,C-0.2*2*rd,0,C-0.1*2*rd,C-0.2*2*rd,0.9*2*rd);dgr.addColorStop(0,'#FFF3B0');dgr.addColorStop(.55,'#FFB33A');dgr.addColorStop(1,'#F2602A');
      ctx.fillStyle=dgr;ctx.beginPath();ctx.arc(C,C,rd,0,2*Math.PI);ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=2;ctx.stroke();
      ctx.save();ctx.translate(C-30*dg,C-62*dg);ctx.rotate(-28*Math.PI/180);ctx.scale(44*dg,22*dg);var sg=ctx.createRadialGradient(0,0,0,0,0,1);sg.addColorStop(0,'rgba(255,255,255,.55)');sg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.arc(0,0,1,0,2*Math.PI);ctx.fill();ctx.restore();
    }
    var zc,th,ph,glow;
    if(t<TI){var x2=clamp(t/TI);zc=4200*(1-easeIn(x2));th=(540*(1-easeOut(x2))-16*easeIn(x2))*Math.PI/180;ph=(-35*(1-x2)+8*easeIn(x2))*Math.PI/180;glow=0.15+0.35*x2;}
    else{var s=t-TI,sway=Math.min(1,s/1.2);zc=-70*Math.exp(-s/0.18)*Math.cos(s*18);th=(-16+34*Math.sin(2*Math.PI*s/4)*sway)*Math.PI/180;ph=(8+6*Math.sin(2*Math.PI*s/4+1.2)*sway)*Math.PI/180;glow=0.45+0.15*Math.sin(2*Math.PI*s/2);}
    bolt(th,ph,zc,glow);
    if(since>0&&since<0.4){var x3=since/0.4;var fg=ctx.createRadialGradient(C,C,0,C,C,60+190*x3);fg.addColorStop(0,'rgba(255,255,255,'+(1-x3)+')');fg.addColorStop(.4,'rgba(255,233,160,'+(0.7*(1-x3))+')');fg.addColorStop(1,'rgba(255,179,58,0)');ctx.fillStyle=fg;ctx.beginPath();ctx.arc(C,C,60+190*x3,0,2*Math.PI);ctx.fill();}
  }
  var start=performance.now(),running=false,visible=true;
  function loop(now){if(!visible){running=false;return;}draw((now-start)/1000);requestAnimationFrame(loop);}
  function go(){if(!running){running=true;requestAnimationFrame(loop);}}
  size();
  addEventListener('resize',function(){size();if(reduce)draw(5);});
  if(reduce){draw(5);}else{go();
    if('IntersectionObserver' in window){new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)go();}).observe(cv);}
  }
  }
  function scan(node){
    if(node.nodeType!==1) return;
    if(node.matches('[data-aara-logo]')) initialize(node);
    node.querySelectorAll('[data-aara-logo]').forEach(initialize);
  }
  scan(document.documentElement);
  new MutationObserver(function(mutations){
    mutations.forEach(function(mutation){
      mutation.addedNodes.forEach(scan);
    });
  }).observe(document.documentElement,{childList:true,subtree:true});
})();
