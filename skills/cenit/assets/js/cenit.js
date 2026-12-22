/*! Cenit · MIT · https://github.com/KevAyala/cenit */
(function(){
var R=window.React,h=R.createElement;
var AL={blue:'cool','blue-mid':'mid',orange:'warm',red:'vivid','red-deep':'deep'};
function v(t){return 'var(--'+(AL[t]||t)+')';}
function Heading(p){return h('div',{className:'cenit-heading'},p.kicker?h('p',{className:'cenit-kicker'},p.kicker):null,h(p.level||'h2',{className:'cenit-heading-t'},p.light,' ',h('b',null,p.strong)));}
function Stat(p){return h('div',{className:'cenit-stat'+(p.size==='m'?' cenit-stat-m':'')},h('p',{className:'cenit-stat-n t-'+(AL[p.tone]||p.tone||'ink')},p.value),h('p',{className:'cenit-stat-t'},p.text));}
var BASE=[['blue',[[440,.07],[408,.07],[376,.08],[344,.09],[313,.13],[296,.15]]],['ring-base',[[280,1]]],['orange-fixed',[[280,.16],[250,.16],[220,.18],[191,.2]]],['red-fixed',[[161,.28],[143,.3],[124,.5]]]];
var FIXED={'orange-fixed':'var(--warm)','red-fixed':'var(--vivid-fixed)'};
function Rings(p){
  var out=[],k=0,c=460;
  function circ(r,fill,o){out.push(h('circle',{key:k++,cx:c,cy:c,r:r,style:{fill:fill},fillOpacity:o}));}
  if(!p.groups){
    BASE.forEach(function(g){g[1].forEach(function(x){circ(x[0],FIXED[g[0]]||v(g[0]),x[1]);});});
    circ(92,v('deep'),.45);circ(58,v('deep'),1);circ(26,v('core'),1);
  }else{
    var tot=p.groups.reduce(function(a,g){return a+g.value;},0),rest=tot;
    p.groups.forEach(function(g,i){
      var r0=440*Math.sqrt(rest/tot);rest-=g.value;var r1=440*Math.sqrt(Math.max(rest,0)/tot);
      var n=Math.max(1,Math.round((r0-r1)/30)),top=g.strength||.6,a=1-Math.pow(1-top,1/n);
      circ(r0,v(/^(blue|cool|mid)/.test(g.color)?'paper':'ring-base'),1);
      for(var j=0;j<n;j++)circ(r0-(r0-r1)*j/n,v(g.color),a);
    });
  }
  return h('svg',{className:'cenit-rings','data-palette':p.palette,viewBox:'0 0 920 920',role:p.text?'img':undefined,'aria-label':p.text,'aria-hidden':p.text?undefined:true},out);
}
function Button(p){var q=Object.assign({},p);['variant','size','icon','iconEnd','loading','wide','children'].forEach(function(k){delete q[k];});q.type=p.type||'button';if(p.loading){q['aria-busy']=true;q.disabled=true;}
  q.className='cenit-button'+(p.variant&&p.variant!=='primary'?' cenit-button-'+p.variant:'')+(p.size?' cenit-button-'+p.size:'')+(p.wide?' cenit-button-wide':'');
  return h('button',q,p.loading?h(Icon,{name:'loader',className:'cenit-spin'}):p.icon?h(Icon,{name:p.icon}):null,p.children,p.iconEnd?h(Icon,{name:p.iconEnd}):null);}
function Field(p){var id=p.id||'c-'+String(p.label).replace(/[^a-zA-Z0-9]/g,'');var q=Object.assign({},p);['label','hint','error'].forEach(function(k){delete q[k];});q.id=id;q['aria-invalid']=p.error?true:undefined;q['aria-describedby']=(p.error||p.hint)?id+'-n':undefined;
  return h('div',{className:'cenit-field'+(p.error?' cenit-field-error':'')},h('label',{htmlFor:id},p.label),h('input',q),(p.error||p.hint)?h('span',{className:'cenit-note',id:id+'-n'},p.error||p.hint):null);}
/* ---- part two: graphics, web and image ---- */
var U=R.useState,E=R.useEffect,Rf=R.useRef,ID=R.useId;
var IC={arrow:'M4 12h16M13 5l7 7-7 7',external:'M8 16 18 6M9 6h9v9',search:'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20',menu:'M4 7h16M4 12h16M4 17h16',close:'M6 6l12 12M18 6 6 18',plus:'M12 5v14M5 12h14',minus:'M5 12h14',check:'M5 12.5 10 17.5 19 7',down:'M6 9l6 6 6-6',left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',person:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c1-4 4-5.5 7.500-5.500s6.500 1.500 7.500 5.500',calendar:'M4 6h16v14H4zM4 10.500h16M8 3.500v4M16 3.500v4',download:'M12 4v11M7 11l5 5 5-5M5 20h14',upload:'M12 16V5M7 9l5-5 5 5M5 20h14',image:'M4 5h16v14H4zM4 16l4.500-4.500 4 4 3-3 4.500 4.500M15.500 9.500h.01',edit:'M5 19l1-4L16 5l3 3L9 18zM14 7l3 3',trash:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',heart:'M12 20S4 15 4 9.300A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.800C20 15 12 20 12 20z',play:'M8 5l11 7-11 7z',bell:'M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4',settings:'M4 8h9M17 8h3M4 16h3M11 16h9M15 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',lock:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',mail:'M4 6h16v12H4zM4 7l8 6 8-6',pin:'M12 21s6.500-6 6.500-11a6.500 6.500 0 0 0-13 0c0 5 6.500 11 6.500 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',clock:'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 7.500V12l3 2',loader:'M12 3.500a8.500 8.500 0 1 0 8.500 8.500',more:'M5 11h1v2h-1zM11.500 11h1v2h-1zM18 11h1v2h-1z'};
function Icon(p){return h('svg',{className:'cenit-icon '+(p.className||''),viewBox:'0 0 24 24',style:p.size?{width:p.size,height:p.size}:undefined,role:p.text?'img':undefined,'aria-label':p.text,'aria-hidden':p.text?undefined:true},h('path',{d:IC[p.name]}));}
var INV={cool:'vivid',vivid:'cool',mid:'warm',warm:'mid',deep:'cool'};
function Motif(p){
 var c=function(n){return v(p.invert&&INV[n]?INV[n]:n);},k=0,o=[];
 function a(t,q,f,op){q.key=k++;q.style={fill:f?c(f):'none'};if(op!=null)q.fillOpacity=op;o.push(h(t,q));}
 function C(x,y,r,f,op){a('circle',{cx:x,cy:y,r:r},f,op);}
 function L(t,q,s,w){q.key=k++;q.style={fill:'none',stroke:c(s),strokeWidth:w};o.push(h(t,q));}
 var f=p.shape||'rings',i,j;
 if(f==='rings'){[[190,.1],[172,.12],[154,.16],[136,.24]].forEach(function(x){C(200,200,x[0],'cool',x[1]);});C(200,200,122,'ring-base');[[122,.2],[106,.24],[90,.3]].forEach(function(x){C(200,200,x[0],'warm',x[1]);});C(200,200,72,'vivid',.7);C(200,200,56,'vivid');C(200,200,38,'deep');C(200,200,16,'core');}
 if(f==='eclipse'){C(230,170,150,'mid');C(170,230,150,'cool');a('path',{d:'M98.250 98.250A150 150 0 0 1 301.750 301.750A150 150 0 0 1 98.250 98.250Z'},'warm');C(200,200,46,'deep');}
 if(f==='arches'){[['cool',400],['mid',330],['ring-base',260],['warm',200],['vivid',140],['deep',80]].forEach(function(x){a('path',{d:'M0 400V'+(400-x[1])+'A'+x[1]+' '+x[1]+' 0 0 1 '+x[1]+' 400Z'},x[0]);});}
 if(f==='mosaic'){var T=['cool','mid','warm','vivid'],G='0213 1b30 2301 30a2'.split(' ');for(j=0;j<4;j++)for(i=0;i<4;i++){var x=i*100,y=j*100,m=(i*3+j*5)%4,cl=T[(i+j*2)%4],c2=T[(i+j*2+2)%4];a('rect',{x:x,y:y,width:i<3?101:100,height:j<3?101:100},cl);
   if((i+j)%5===4)C(x+50,y+50,34,c2);else a('path',{d:['M'+x+' '+y+'h100a100 100 0 0 1-100 100Z','M'+(x+100)+' '+y+'v100a100 100 0 0 1-100-100Z','M'+(x+100)+' '+(y+100)+'h-100a100 100 0 0 1 100-100Z','M'+x+' '+(y+100)+'v-100a100 100 0 0 1 100 100Z'][m]},c2);}}
 if(f==='waves'){C(270,120,70,'vivid');[['mid',170,34],['cool',225,-30],['warm',285,26],['deep',340,-18]].forEach(function(w){var y=w[1],d=w[2];a('path',{d:'M0 '+y+'C70 '+(y-d)+' 130 '+(y-d)+' 200 '+y+'S330 '+(y+d)+' 400 '+y+'V400H0Z'},w[0]);});}
 if(f==='orbits'){[185,145,105,65].forEach(function(r,n){L('circle',{cx:200,cy:200,r:r},'ink',2);});C(200,200,34,'vivid');[[185,-40,20,'cool'],[145,120,14,'mid'],[105,215,18,'warm'],[65,20,9,'deep'],[185,150,10,'vivid']].forEach(function(q){var t=q[1]*Math.PI/180;C(200+q[0]*Math.cos(t),200+q[0]*Math.sin(t),q[2],q[3]);});}
 if(f==='grid'){for(j=0;j<11;j++)for(i=0;i<11;i++){var X=20+i*36,Y=20+j*36,D=Math.hypot(X-236,Y-164),z=Math.max(3,17-D/17);C(X,Y,z,D<62?'vivid':D<118?'warm':D<178?'mid':'cool');}}
 if(f==='pillars'){[[.45,'mid'],[.72,'cool'],[1,'cool'],[.6,'warm'],[.86,'vivid'],[.34,'deep']].forEach(function(q,n){a('rect',{x:8+n*66,y:390-380*q[0],width:54,height:380*q[0],rx:27},q[1]);});}
 return h('svg',{className:'cenit-motif',viewBox:'0 0 400 400','data-palette':p.palette,role:p.text?'img':undefined,'aria-label':p.text,'aria-hidden':p.text?undefined:true},o);
}
function IconButton(p){var q=Object.assign({},p);delete q.icon;delete q.text;return h('button',Object.assign({type:'button',className:'cenit-icon-button','aria-label':p.text,title:p.text},q),h(Icon,{name:p.icon}));}
function TextArea(p){var id=ID(),q=Object.assign({},p);delete q.label;delete q.hint;return h('div',{className:'cenit-field'},h('label',{htmlFor:id},p.label),h('textarea',Object.assign(q,{id:id,'aria-describedby':p.hint?id+'n':undefined})),p.hint?h('span',{className:'cenit-note',id:id+'n'},p.hint):null);}
function Select(p){var id=ID(),q=Object.assign({},p);delete q.label;delete q.options;return h('div',{className:'cenit-field'},h('label',{htmlFor:id},p.label),h('div',{className:'cenit-select'},h('select',Object.assign(q,{id:id}),p.options.map(function(o){return h('option',{key:o},o);})),h(Icon,{name:'down'})));}
function Choice(p){var q=Object.assign({},p);delete q.label;q.type=p.type||'checkbox';return h('label',{className:'cenit-choice'},h('input',q),p.label);}
function Switch(p){var s=U(!!p.on),id=ID();return h('div',{className:'cenit-switch'},h('span',{id:id},p.label),h('button',{type:'button',role:'switch','aria-checked':s[0],'aria-labelledby':id,onClick:function(){s[1](!s[0]);p.onChange&&p.onChange(!s[0]);}}));}
function Footer(p){return h('footer',null,h(Fill,{color:p.color||'cool'},h('div',{className:'cenit-footer'},h('div',{className:'cenit-footer-a'},p.groups.map(function(g,i){return h('nav',{key:i,'aria-label':g.title},h('h3',null,g.title),g.links.map(function(e){return h('a',{key:e,href:'#'},e);}));}),h('span',{className:'cenit-note'},p.note)),h('div',{className:'cenit-footer-m',style:{'--l':p.brand.length}},p.brand))));}
function Badge(p){return h('span',{className:'cenit-badge'+(p.variant?' cenit-badge-'+p.variant:'')},p.icon?h(Icon,{name:p.icon,size:14}):null,p.children);}
function Accordion(p){return h('div',{className:'cenit-accordion'},p.items.map(function(q,i){return h('details',{key:i,open:i===0&&p.open},h('summary',null,q.title,h(Icon,{name:'plus'})),h('p',{className:'cenit-text'},q.text));}));}
function Quote(p){return h('blockquote',{className:'cenit-quote'},h('p',null,p.light,' ',h('b',null,p.strong)),h('span',{className:'cenit-note'},p.author));}
function Table(p){return h('table',{className:'cenit-table'},h('caption',{className:'cenit-hidden'},p.title),h('thead',null,h('tr',null,p.columns.map(function(c,i){return h('th',{key:i,scope:'col',className:c.number?'n':undefined},c.title||c);}))),h('tbody',null,p.rows.map(function(f,i){return h('tr',{key:i},f.map(function(x,j){return h('td',{key:j,className:p.columns[j].number?'n':undefined},x);}));})));}
function Skeleton(p){return h('div',{className:'cenit-skeleton',role:'status'},h('span',{className:'cenit-hidden'},'Loading'),[100,92,64].slice(0,p.lines||3).map(function(w,i){return h('i',{key:i,style:{width:w+'%'}});}));}
function EmptyState(p){return h('div',{className:'cenit-empty'},h(Motif,{shape:p.shape||'orbits'}),h('div',{style:{display:'grid',gap:12,justifyItems:'start'}},h('h3',null,p.light,' ',h('b',null,p.strong)),h('p',{className:'cenit-text'},p.text),p.children));}
/* image */
function hex(s){s=s.trim();return [1,3,5].map(function(i){return parseInt(s.substr(i,2),16);});}
function develop(cv,img,o){
 var cs=getComputedStyle(cv),col=function(n){return hex(cs.getPropertyValue('--'+n));};
 var w=Math.min(960,Math.max(720,img.naturalWidth)),hh=Math.round(w*img.naturalHeight/img.naturalWidth);cv.width=w;cv.height=hh;
 var g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,w,hh);var t=o.treatment||'natural',br=(o.brightness||0)/100,ct=1+(o.contrast||0)/100;
 if(t==='natural'&&!br&&ct===1)return;
 var d=g.getImageData(0,0,w,hh),a=d.data,i,k,Lu=new Float32Array(w*hh);
 for(i=0,k=0;i<a.length;i+=4,k++){for(var q=0;q<3;q++){a[i+q]=Math.max(0,Math.min(255,((a[i+q]/255-.5)*ct+.5+br)*255));}Lu[k]=(a[i]*.3+a[i+1]*.59+a[i+2]*.11)/255;}
 if(t==='natural'){g.putImageData(d,0,0);return;}
 var base=col('ring-base'),fr=col('cool-fixed'),R1={gray:[[22,24,27],base],duotone:[fr,base],warm:[col('core'),col('vivid-fixed'),col('warm'),base],blend:[col('core'),fr,col('mid'),col('warm'),base]};
 if(t==='halftone'){var s=o.dotSize||8,x,y;g.fillStyle='rgb('+base+')';g.fillRect(0,0,w,hh);g.fillStyle='rgb('+fr+')';var co=Math.cos(.785),se=Math.sin(.785),M=Math.ceil((w+hh)/s);
  for(y=-M;y<M;y++)for(x=-M;x<M;x++){var X=(x*co-y*se)*s+w/2,Y=(x*se+y*co)*s+hh/2;if(X<-s||Y<-s||X>w+s||Y>hh+s)continue;var l=Lu[Math.max(0,Math.min(hh-1,Y|0))*w+Math.max(0,Math.min(w-1,X|0))],rr=s*.74*Math.sqrt(1-l);if(rr>.4){g.beginPath();g.arc(X,Y,rr,0,6.3);g.fill();}}return;}
 var levels=t==='levels',r=levels?[col('core'),fr,col('vivid-fixed'),col('warm'),base]:R1[t];
 for(i=0,k=0;i<a.length;i+=4,k++){var z=Lu[k],m;if(levels){m=r[Math.min(4,z*5.2|0)];}else{var u=z*(r.length-1),b=Math.min(r.length-2,u|0),fz=u-b;m=[0,1,2].map(function(q){return r[b][q]+(r[b+1][q]-r[b][q])*fz;});}a[i]=m[0];a[i+1]=m[1];a[i+2]=m[2];}
 g.putImageData(d,0,0);
}
function Photo(p){var r=Rf(null),im=Rf(null);
 E(function(){var alive=true;function paint(){if(alive&&r.current&&im.current)develop(r.current,im.current,p);}if(im.current&&im.current.dataset.s===p.src){paint();return;}var i=new Image();i.dataset.s=p.src;i.onload=function(){im.current=i;paint();};i.src=p.src;return function(){alive=false;};});
 return h('figure',{className:'cenit-photo','data-palette':p.palette},h('div',{className:'cenit-photo-c f-'+(p.shape||'rect'),style:{aspectRatio:p.ratio||'3 / 2'}},h('canvas',{ref:r,role:'img','aria-label':p.alt})),p.caption?h('figcaption',{className:'cenit-note'},p.caption):null);}
var TR={Natural:'natural',Gray:'gray',Duotone:'duotone','Warm':'warm',Blend:'blend',Levels:'levels',Halftone:'halftone'},FO={Rectangle:'rect','Circle':'circle',Arch:'arch',Leaf:'leaf',Quarter:'quarter'},CO=['iris','medusa','selva','aqua','cobalto','grafito'];
function PhotoEditor(p){var start={src:p.src,t:'Duotone',f:'Rectangle',c:'iris',b:0,k:10,s:8},st=U(start),e=st[0],S=function(o){st[1](Object.assign({},e,o));},ref=Rf(null);
 return h('div',{className:'cenit-editor'},h(Photo,{src:e.src,alt:'Preview of the edited photo',treatment:TR[e.t],shape:FO[e.f],palette:e.c,brightness:e.b,contrast:e.k,dotSize:e.s,ratio:e.f==='Rectangle'?'3 / 2':'1'}),
 h('div',{className:'cenit-editor-p'},h(Segmented,{label:'Treatment',options:Object.keys(TR),value:e.t,onChange:function(x){S({t:x});}}),h('div',{className:'cenit-swatches',role:'group','aria-label':'Palette'},CO.map(function(c){return h('button',{key:c,type:'button','data-palette':c,'aria-label':c,title:c,'aria-pressed':e.c===c,onClick:function(){S({c:c});}},h('i',{style:{background:v('cool')}}),h('i',{style:{background:v('vivid')}}));})),h(Segmented,{label:'Shape',options:Object.keys(FO),value:e.f,onChange:function(x){S({f:x});}}),
 h(Slider,{label:'Brightness',min:-40,max:40,value:e.b,onChange:function(x){S({b:+x.target.value});}}),h(Slider,{label:'Contrast',min:-40,max:80,value:e.k,onChange:function(x){S({k:+x.target.value});}}),e.t==='Halftone'?h(Slider,{label:'Dot size',min:5,max:20,value:e.s,onChange:function(x){S({s:+x.target.value});}}):null,
 h('div',{className:'cenit-row'},h('input',{ref:ref,type:'file',accept:'image/*',className:'cenit-hidden',tabIndex:-1,'aria-hidden':true,onChange:function(x){var f=x.target.files[0];if(f)S({src:URL.createObjectURL(f)});}}),h(Button,{size:'s',icon:'upload',onClick:function(){ref.current.click();}},'Use my photo'),h(Button,{size:'s',variant:'text',onClick:function(){st[1](Object.assign({},start,{src:e.src}));}},'Reset'))));}
/* ---- part three: scale ---- */
function Fill(p){return h('div',{className:'cenit-fill '+(p.className||''),'data-fill':p.color||'paper','data-palette':p.palette,style:Object.assign({height:p.height},p.style)},p.art,h('div',{className:'cenit-fill-i',style:p.inner},p.children));}
function art(f,background){
 var P=['cool','mid','warm','vivid','deep'].filter(function(x){return x!==background;});if(background==='paper')P=['cool','warm','vivid','mid','deep'];if(background==='cool')P=['warm','vivid','mid','deep'];if(background==='warm')P=['cool','vivid','mid','deep'];if(background==='vivid')P=['warm','cool','mid','deep'];if(background==='mid')P=['cool','warm','vivid','deep'];if(background==='deep')P=['vivid','warm','mid','cool'];
 var o=[],k=0,i,j;function e(t,q,c,w){q.key=k++;q.style=w?{fill:'none',stroke:v(c),strokeWidth:w}:{fill:v(c)};o.push(h(t,q));}
 if(f==='discs'){e('circle',{cx:1330,cy:500,r:450},P[0]);e('circle',{cx:1600,cy:90,r:260},P[1]);e('circle',{cx:1040,cy:860,r:130},P[2]);}
 if(f==='eclipse'){e('circle',{cx:1370,cy:320,r:420},P[0]);e('circle',{cx:1110,cy:640,r:420},P[1]);e('path',{d:lens(1370,320,1110,640,420)},P[2]);e('circle',{cx:1240,cy:480,r:100},P[3]);}
 if(f==='arches'){[900,750,600,450,300,150].forEach(function(r,n){e('circle',{cx:1600,cy:900,r:r},n===3?'ring-base':P[(n>3?n-1:n)%P.length]);});}
 if(f==='rings'){[760,660,560,460,360,270,180,90].forEach(function(r,n){e('circle',{cx:1340,cy:470,r:r},n===3?'ring-base':P[n%P.length]);});}
 if(f==='waves'){e('circle',{cx:1180,cy:300,r:210},P[1]);[[P[0],470,90],[P[2],600,-80],[P[3],730,70]].forEach(function(w){var y=w[1],d=w[2];e('path',{d:'M0 '+y+'C270 '+(y-d)+' 530 '+(y-d)+' 800 '+y+'S1330 '+(y+d)+' 1600 '+y+'V900H0Z'},w[0]);});}
 if(f==='grid'){for(j=0;j<9;j++)for(i=0;i<16;i++){var r=Math.max(0,(i-3+Math.sin(j*.8)*1.6)*4.300);if(r>2)e('circle',{cx:50+i*100,cy:50+j*100,r:Math.min(50,r)},i>12?P[1]:i>8?P[0]:P[2]);}}
 return h('svg',{className:'cenit-scene-art',viewBox:'0 0 1600 900',preserveAspectRatio:'xMaxYMax slice','aria-hidden':true},o);
}
function lens(ax,ay,bx,by,r){var mx=(ax+bx)/2,my=(ay+by)/2,dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy),q=Math.sqrt(r*r-d*d/4),x=-dy/d*q,y=dx/d*q;return 'M'+(mx+x)+' '+(my+y)+'A'+r+' '+r+' 0 0 1 '+(mx-x)+' '+(my-y)+'A'+r+' '+r+' 0 0 1 '+(mx+x)+' '+(my+y)+'Z';}
function Scene(p){return h(Fill,{color:p.background||'cool',height:p.height||560,palette:p.palette,art:art(p.shape||'discs',p.background||'cool'),inner:p.inner},p.children);}
var FIG={quarter:'M0 0H100A100 100 0 0 1 0 100Z',half:'M0 0A50 50 0 0 0 100 0Z',leaf:'M0 0H50A50 50 0 0 1 100 50V100H50A50 50 0 0 1 0 50Z',triangle:'M0 0L100 100H0Z',arch:'M0 100V50A50 50 0 0 1 100 50V100Z'};
function Mosaic(p){return h('div',{className:'cenit-mosaic','data-palette':p.palette,style:{gridTemplateColumns:'repeat('+p.cols+',minmax(0,1fr))',gridAutoRows:p.cell}},p.cells.map(function(c,i){
  var st={gridColumn:'span '+(c.colSpan||1),gridRow:'span '+(c.rowSpan||1)};
  if(c.src)return h('div',{key:i,style:Object.assign(st,{background:v(c.background||'paper-2')})},h(Photo,{src:c.src,alt:c.alt,treatment:c.treatment,shape:c.shape,contrast:c.contrast,brightness:c.brightness,dotSize:c.dotSize}));
  if(c.content)return h(Fill,{key:i,color:c.background||'paper',style:st},h('div',{className:'cenit-cell'},c.content));
  var d=c.figure==='circle'?h('circle',{cx:50,cy:50,r:c.radius||50}):c.figure==='ring'?[50,34,18].map(function(r,n){return h('circle',{key:n,cx:50,cy:50,r:r,style:{fill:v(n===1?(c.background||'paper'):c.color)}});}):h('path',{d:FIG[c.figure||'quarter']});
  return h('div',{key:i,style:Object.assign(st,{background:v(c.background||'paper')})},h('svg',{className:'fig',viewBox:'0 0 100 100',preserveAspectRatio:c.figure==='circle'||c.figure==='ring'?'xMidYMid meet':'none','aria-hidden':true},h('g',{style:{fill:v(c.color||'vivid')},transform:'rotate('+(c.turn||0)*90+' 50 50)'},d)));}));}
function Pillars(p){var m=Math.max.apply(null,p.data.map(function(d){return d.value;})),T={cool:'on-color',vivid:'on-color',deep:'on-color'};return h('div',{className:'cenit-pillars',role:'img','aria-label':p.title+': '+p.data.map(function(d){return d.label+' '+(d.display||d.value);}).join(', ')},p.data.map(function(d,i){var t=d.tone||'mid';return h('div',{key:i,style:{height:(d.value/m*100)+'%',minHeight:96,background:v(t),color:T[t]?v(T[t]):'#16181b'}},h('b',null,d.display||d.value),h('span',null,d.label));}));}
/* ---- part four: horizon and phase ---- */
function Phase(p){var c=p.color||'var(--ink)',n=p.level;return h('svg',{className:'cenit-phase',viewBox:'0 0 14 14','aria-hidden':true},h('circle',{cx:7,cy:7,r:6.400,style:{fill:n===1?c:'none',stroke:c,strokeWidth:1.200}}),n===.5?h('path',{d:'M7 .6A6.4 6.4 0 0 1 7 13.4Z',style:{fill:c}}):null);}
function T(t){return h('span',{'data-t':t},t);}
function Navbar(p){return h('nav',{className:'cenit-navbar','aria-label':'Main'},h('strong',null,p.brand),p.links.map(function(e,i){return h('a',{key:i,className:'cenit-h',href:e.href||'#','aria-current':e.current?'page':undefined},T(e.text));}),p.children);}
function Tabs(p){var s=U(p.initial||0),id=ID(),r=Rf([]);function k(e){var n=p.tabs.length,d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var j=(s[0]+d+n)%n;s[1](j);r.current[j].focus();}}
 return h('div',null,h('div',{className:'cenit-tabs',role:'tablist',onKeyDown:k},p.tabs.map(function(t,i){return h('button',{key:i,ref:function(e){r.current[i]=e;},className:'cenit-h',type:'button',role:'tab',id:id+i,'aria-selected':s[0]===i,'aria-controls':id+'p',tabIndex:s[0]===i?0:-1,onClick:function(){s[1](i);}},T(t.title));})),h('div',{role:'tabpanel',className:'cenit-tabs-p',id:id+'p','aria-labelledby':id+s[0]},p.tabs[s[0]].content));}
function Breadcrumbs(p){var n=p.path.length;return h('nav',{className:'cenit-breadcrumbs','aria-label':'Breadcrumb'},h('ol',null,p.path.map(function(t,i){return h('li',{key:i,'aria-current':i===n-1?'page':undefined},i===n-1?t:h('a',{href:'#'},t));})));}
function Pagination(p){var s=U(p.page||1),n=p.total,x=s[0];function go(y){return function(){s[1](y);p.onChange&&p.onChange(y);};}var b=[],last=0;for(var i=1;i<=n;i++){if(n>7&&i!==1&&i!==n&&Math.abs(i-x)>1)continue;if(i-last>1)b.push(h('span',{key:'e'+i,'aria-hidden':true},'…'));last=i;b.push(h('button',{key:i,type:'button',className:'cenit-h','aria-label':'Page '+i,'aria-current':x===i?'page':undefined,onClick:go(i)},T(i)));}
 return h('nav',{className:'cenit-pagination','aria-label':'Pages'},h('button',{type:'button',className:'side','aria-label':'Previous',disabled:x===1,onClick:go(x-1)},h(Icon,{name:'left'})),b,h('button',{type:'button',className:'side','aria-label':'Next',disabled:x===n,onClick:go(x+1)},h(Icon,{name:'right'})));}
function TabBar(p){var s=U(p.current||0);return h('nav',{className:'cenit-tabbar','aria-label':p.label||'Sections'},p.sections.map(function(e,i){return h('button',{key:i,type:'button',className:'cenit-h','aria-current':s[0]===i?'page':undefined,onClick:function(){s[1](i);p.onChange&&p.onChange(i);}},h(Icon,{name:e.icon}),T(e.text));}));}
function Segmented(p){var s=U(p.value||p.options[0]),x=p.onChange?p.value:s[0];return h('div',{className:'cenit-segmented',role:'group','aria-label':p.label},p.options.map(function(o){return h('button',{key:o,type:'button','aria-pressed':x===o,onClick:function(){s[1](o);p.onChange&&p.onChange(o);}},o);}));}
function measure(t,n,u){return h('span',{className:'cenit-measure'},t,h('b',null,n,u?h('small',null,u):null));}
function Slider(p){var q=Object.assign({},p),a=+(p.min||0),b=+(p.max===undefined?100:p.max),f=(p.value-a)/(b-a);delete q.label;delete q.unit;return h('label',{className:'cenit-slider'},measure(p.label,p.value,(p.unit||'').trim()),h('input',Object.assign(q,{type:'range',style:{'--p':'calc(16px + (100% - 32px)*'+f+')'}})));}
function Progress(p){return h('div',{className:'cenit-progress'},measure(p.label,p.value,'%'),h('div',{role:'progressbar','aria-label':p.label,'aria-valuenow':p.value,'aria-valuemin':0,'aria-valuemax':100},h('i',{style:{width:p.value+'%'}})));}
function Card(p){return h(p.href?'a':'article',{href:p.href,className:'cenit-card'+(p.boxed?' cenit-card-boxed':'')},p.media,p.meta?h('span',{className:'cenit-note'},p.meta):null,h('h3',null,p.title),p.text?h('p',{className:'cenit-stat-t'},p.text):null,p.children);}
function Column(p){return h('div',{className:'cenit-column',style:{'--_t':v(p.tone||'ink')}},h('h3',null,p.title),p.children);}
function Marker(p){return h('span',{className:'cenit-marker'},h('i',{style:{background:v(p.tone||'cool')}}),h('strong',null,p.number!==undefined?h('em',null,p.number):null,p.title),p.detail?h('span',{className:'cenit-note'},p.detail):null);}
function Dots(p){var n=Math.round(p.value),a=[],g=p.empty||p.tone==='gray';for(var i=0;i<n;i++)a.push(h('i',{key:i,className:g?'ring':undefined}));return h('div',{className:'cenit-dots',style:{'--_t':v(p.tone||'cool')}},h('div',{className:'cenit-dots-n'},h('b',null,p.value),h('span',{className:'cenit-note'},p.note||p.label)),h('div',{className:'cenit-dots-g','aria-hidden':true},a));}
function Bars(p){var m=p.max||Math.max.apply(null,p.data.map(function(d){return d.value;}));return h('div',{className:'cenit-bars'},p.data.map(function(d,i){return h('div',{className:'cenit-bar',key:i},h('span',null,d.text),h('div',{style:{width:(d.value/m*100)+'%',background:v(d.tone||'cool')}}),h('b',null,d.display||d.value));}));}
function LineChart(p){var W=640,H=250,A=W-76,m=Math.max.apply(null,[].concat.apply([],p.series.map(function(s){return s.values;}))),n=p.labels.length,X=function(i){return i*A/(n-1);},Y=function(y){return H-34-y/m*(H-54);};
 return h('div',{className:'cenit-line-chart'},h('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':p.title},h('line',{x1:0,x2:W,y1:H-34,y2:H-34,style:{stroke:v('ink'),strokeWidth:1}}),p.series.map(function(s,j){var c=v(s.tone||(j?'gray':'cool')),u=s.values[n-1],y=Y(u);return h('g',{key:j},j?null:h('line',{x1:A,x2:A,y1:y,y2:H-34,style:{stroke:c,strokeWidth:1}}),h('polyline',{points:s.values.map(function(z,i){return X(i)+','+Y(z);}).join(' '),style:{fill:'none',stroke:c,strokeWidth:j?1.500:2.500,strokeLinejoin:'round',strokeLinecap:'round'}}),h('circle',{cx:A,cy:y,r:j?3.500:6,style:{fill:c}}),h('text',{x:A+16,y:y+4,style:{fill:v(j?'muted':'ink'),font:j?'400 15px var(--font-sans)':'600 22px var(--font-sans)',letterSpacing:'-.03em'}},u),h('text',{x:A+16,y:y+21,style:{fill:v('muted'),font:'500 12px var(--font-sans)'}},s.name));}),p.labels.map(function(t,i){return h('text',{key:i,x:X(i),y:H-10,textAnchor:i===0?'start':'middle',style:{fill:v('muted'),font:'500 12px var(--font-sans)'}},t);})));}
var EST={ok:['green',1,'All good'],review:['amber',.5,'Review'],act:['red',1,'Act soon'],unsure:['ink',0,'A person will review it'],info:['cool',1,'']};
function phase(n){var e=EST[n];return h(Phase,{color:'var(--'+e[0]+')',level:e[1]});}
function Status(p){var n=p.level||'ok';return h('section',{className:'cenit-status'},h('div',{className:'cenit-status-c'},phase(n),p.label||EST[n][2]),h('h3',null,p.light,' ',h('b',null,p.strong)),h('p',{className:'cenit-text'},p.text),p.children);}
function Notice(p){var s=U(true),n=p.level||'info';if(!s[0])return null;return h('div',{className:'cenit-notice',role:n==='act'?'alert':'status'},phase(n),h('div',null,h('b',null,p.title),p.text),h('button',{type:'button','aria-label':'Dismiss message',onClick:function(){s[1](false);}},h(Icon,{name:'close'})));}
function Dialog(p){var r=Rf(null),id=ID(),t=p.tone||'cool';E(function(){var d=r.current;if(p.inline||!d)return;if(p.open&&!d.open)d.showModal();if(!p.open&&d.open)d.close();},[p.open]);
 return h('dialog',{ref:r,className:'cenit-dialog'+(p.inline?' cenit-dialog-inline':''),open:p.inline||undefined,'aria-labelledby':id,onClose:p.onClose,style:{'--_t':v(t),'--_x':t==='mid'||t==='warm'?'#16181b':v('on-color')}},h('h2',{id:id},p.light,' ',h('b',null,p.strong)),h('p',{className:'cenit-text'},p.text),h('div',{className:'cenit-row'},p.children),h('button',{type:'button',className:'cenit-dialog-x','aria-label':'Close',onClick:function(){if(!p.inline)r.current.close();}},h(Icon,{name:'close',size:24})));}

window.Cenit={Scene:Scene,Mosaic:Mosaic,Motif:Motif,Rings:Rings,Fill:Fill,Photo:Photo,PhotoEditor:PhotoEditor,Icon:Icon,Button:Button,IconButton:IconButton,Segmented:Segmented,Field:Field,TextArea:TextArea,Select:Select,Choice:Choice,Switch:Switch,Slider:Slider,Navbar:Navbar,Tabs:Tabs,Breadcrumbs:Breadcrumbs,Pagination:Pagination,TabBar:TabBar,Footer:Footer,Heading:Heading,Card:Card,Column:Column,Badge:Badge,Marker:Marker,Accordion:Accordion,Quote:Quote,Stat:Stat,Bars:Bars,Pillars:Pillars,LineChart:LineChart,Dots:Dots,Progress:Progress,Table:Table,Status:Status,Notice:Notice,Dialog:Dialog,Skeleton:Skeleton,EmptyState:EmptyState};
})();
