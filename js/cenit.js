/*! Cenit · MIT · https://github.com/KevAyala/cenit */
(function(){
var R=window.React,h=R.createElement;
var AL={azul:'frio','azul-medio':'medio',naranja:'calido',rojo:'intenso','rojo-hondo':'hondo'};
function v(t){return 'var(--'+(AL[t]||t)+')';}
function Titulo(p){return h('div',{className:'cenit-titulo'},p.kicker?h('p',{className:'cenit-kicker'},p.kicker):null,h(p.nivel||'h2',{className:'cenit-titulo-t'},p.ligera,' ',h('b',null,p.fuerte)));}
function Cifra(p){return h('div',{className:'cenit-cifra'+(p.tamano==='m'?' cenit-cifra-m':'')},h('p',{className:'cenit-cifra-n t-'+(AL[p.tono]||p.tono||'tinta')},p.valor),h('p',{className:'cenit-cifra-t'},p.texto));}
var BASE=[['azul',[[440,.07],[408,.07],[376,.08],[344,.09],[313,.13],[296,.15]]],['anillo-base',[[280,1]]],['naranja-fijo',[[280,.16],[250,.16],[220,.18],[191,.2]]],['rojo-fijo',[[161,.28],[143,.3],[124,.5]]]];
var FIJO={'naranja-fijo':'var(--calido)','rojo-fijo':'var(--intenso-fijo)'};
function Anillos(p){
  var out=[],k=0,c=460;
  function circ(r,fill,o){out.push(h('circle',{key:k++,cx:c,cy:c,r:r,style:{fill:fill},fillOpacity:o}));}
  if(!p.grupos){
    BASE.forEach(function(g){g[1].forEach(function(x){circ(x[0],FIJO[g[0]]||v(g[0]),x[1]);});});
    circ(92,v('hondo'),.45);circ(58,v('hondo'),1);circ(26,v('nucleo'),1);
  }else{
    var tot=p.grupos.reduce(function(a,g){return a+g.valor;},0),resto=tot;
    p.grupos.forEach(function(g,i){
      var r0=440*Math.sqrt(resto/tot);resto-=g.valor;var r1=440*Math.sqrt(Math.max(resto,0)/tot);
      var n=Math.max(1,Math.round((r0-r1)/30)),tope=g.fuerza||.6,a=1-Math.pow(1-tope,1/n);
      circ(r0,v(/^(azul|frio|medio)/.test(g.color)?'papel':'anillo-base'),1);
      for(var j=0;j<n;j++)circ(r0-(r0-r1)*j/n,v(g.color),a);
    });
  }
  return h('svg',{className:'cenit-anillos','data-combo':p.combo,viewBox:'0 0 920 920',role:p.texto?'img':undefined,'aria-label':p.texto,'aria-hidden':p.texto?undefined:true},out);
}
var CLARO={'azul':1,'rojo':1,'rojo-hondo':1,frio:1,intenso:1,hondo:1};
var EST={orden:['verde','En orden'],revisar:['ambar','Revisar'],atender:['rojo','Atender pronto'],duda:['gris-oscuro','Lo revisa una persona']};
function Boton(p){var q=Object.assign({},p);['variante','tamano','icono','iconoFin','cargando','ancho','children'].forEach(function(k){delete q[k];});q.type=p.type||'button';if(p.cargando){q['aria-busy']=true;q.disabled=true;}
  q.className='cenit-boton'+(p.variante&&p.variante!=='primario'?' cenit-boton-'+p.variante:'')+(p.tamano?' cenit-boton-'+p.tamano:'')+(p.ancho?' cenit-boton-ancho':'');
  return h('button',q,p.cargando?h(Icono,{nombre:'cargando',className:'cenit-giro'}):p.icono?h(Icono,{nombre:p.icono}):null,p.children,p.iconoFin?h(Icono,{nombre:p.iconoFin}):null);}
function Campo(p){var id=p.id||'c-'+String(p.etiqueta).replace(/[^a-zA-Z0-9]/g,'');var q=Object.assign({},p);['etiqueta','ayuda','error'].forEach(function(k){delete q[k];});q.id=id;q['aria-invalid']=p.error?true:undefined;q['aria-describedby']=(p.error||p.ayuda)?id+'-n':undefined;
  return h('div',{className:'cenit-campo'+(p.error?' cenit-campo-error':'')},h('label',{htmlFor:id},p.etiqueta),h('input',q),(p.error||p.ayuda)?h('span',{className:'cenit-nota',id:id+'-n'},p.error||p.ayuda):null);}
/* ---- segunda parte: gráficos, web e imagen ---- */
var U=R.useState,E=R.useEffect,Rf=R.useRef,ID=R.useId;
var IC={flecha:'M4 12h16M13 5l7 7-7 7',externo:'M8 16 18 6M9 6h9v9',buscar:'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20',menu:'M4 7h16M4 12h16M4 17h16',cerrar:'M6 6l12 12M18 6 6 18',mas:'M12 5v14M5 12h14',menos:'M5 12h14',palomita:'M5 12.5 10 17.5 19 7',abajo:'M6 9l6 6 6-6',izquierda:'M15 6l-6 6 6 6',derecha:'M9 6l6 6-6 6',persona:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c1-4 4-5.5 7.500-5.500s6.500 1.500 7.500 5.500',calendario:'M4 6h16v14H4zM4 10.500h16M8 3.500v4M16 3.500v4',descargar:'M12 4v11M7 11l5 5 5-5M5 20h14',subir:'M12 16V5M7 9l5-5 5 5M5 20h14',imagen:'M4 5h16v14H4zM4 16l4.500-4.500 4 4 3-3 4.500 4.500M15.500 9.500h.01',editar:'M5 19l1-4L16 5l3 3L9 18zM14 7l3 3',borrar:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',corazon:'M12 20S4 15 4 9.300A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.800C20 15 12 20 12 20z',reproducir:'M8 5l11 7-11 7z',campana:'M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4',ajustes:'M4 8h9M17 8h3M4 16h3M11 16h9M15 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',candado:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',correo:'M4 6h16v12H4zM4 7l8 6 8-6',lugar:'M12 21s6.500-6 6.500-11a6.500 6.500 0 0 0-13 0c0 5 6.500 11 6.500 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',reloj:'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 7.500V12l3 2',cargando:'M12 3.500a8.500 8.500 0 1 0 8.500 8.500',puntos:'M5 11h1v2h-1zM11.500 11h1v2h-1zM18 11h1v2h-1z'};
function Icono(p){return h('svg',{className:'cenit-icono '+(p.className||''),viewBox:'0 0 24 24',style:p.tamano?{width:p.tamano,height:p.tamano}:undefined,role:p.texto?'img':undefined,'aria-label':p.texto,'aria-hidden':p.texto?undefined:true},h('path',{d:IC[p.nombre]}));}
var INV={frio:'intenso',intenso:'frio',medio:'calido',calido:'medio',hondo:'frio'};
function Motivo(p){
 var c=function(n){return v(p.invertir&&INV[n]?INV[n]:n);},k=0,o=[];
 function a(t,q,f,op){q.key=k++;q.style={fill:f?c(f):'none'};if(op!=null)q.fillOpacity=op;o.push(h(t,q));}
 function C(x,y,r,f,op){a('circle',{cx:x,cy:y,r:r},f,op);}
 function L(t,q,s,w){q.key=k++;q.style={fill:'none',stroke:c(s),strokeWidth:w};o.push(h(t,q));}
 var f=p.forma||'anillos',i,j;
 if(f==='anillos'){[[190,.1],[172,.12],[154,.16],[136,.24]].forEach(function(x){C(200,200,x[0],'frio',x[1]);});C(200,200,122,'anillo-base');[[122,.2],[106,.24],[90,.3]].forEach(function(x){C(200,200,x[0],'calido',x[1]);});C(200,200,72,'intenso',.7);C(200,200,56,'intenso');C(200,200,38,'hondo');C(200,200,16,'nucleo');}
 if(f==='eclipse'){C(230,170,150,'medio');C(170,230,150,'frio');a('path',{d:'M98.250 98.250A150 150 0 0 1 301.750 301.750A150 150 0 0 1 98.250 98.250Z'},'calido');C(200,200,46,'hondo');}
 if(f==='arcos'){[['frio',400],['medio',330],['anillo-base',260],['calido',200],['intenso',140],['hondo',80]].forEach(function(x){a('path',{d:'M0 400V'+(400-x[1])+'A'+x[1]+' '+x[1]+' 0 0 1 '+x[1]+' 400Z'},x[0]);});}
 if(f==='mosaico'){var T=['frio','medio','calido','intenso'],G='0213 1b30 2301 30a2'.split(' ');for(j=0;j<4;j++)for(i=0;i<4;i++){var x=i*100,y=j*100,m=(i*3+j*5)%4,cl=T[(i+j*2)%4],c2=T[(i+j*2+2)%4];a('rect',{x:x,y:y,width:i<3?101:100,height:j<3?101:100},cl);
   if((i+j)%5===4)C(x+50,y+50,34,c2);else a('path',{d:['M'+x+' '+y+'h100a100 100 0 0 1-100 100Z','M'+(x+100)+' '+y+'v100a100 100 0 0 1-100-100Z','M'+(x+100)+' '+(y+100)+'h-100a100 100 0 0 1 100-100Z','M'+x+' '+(y+100)+'v-100a100 100 0 0 1 100 100Z'][m]},c2);}}
 if(f==='ondas'){C(270,120,70,'intenso');[['medio',170,34],['frio',225,-30],['calido',285,26],['hondo',340,-18]].forEach(function(w){var y=w[1],d=w[2];a('path',{d:'M0 '+y+'C70 '+(y-d)+' 130 '+(y-d)+' 200 '+y+'S330 '+(y+d)+' 400 '+y+'V400H0Z'},w[0]);});}
 if(f==='orbitas'){[185,145,105,65].forEach(function(r,n){L('circle',{cx:200,cy:200,r:r},'tinta',2);});C(200,200,34,'intenso');[[185,-40,20,'frio'],[145,120,14,'medio'],[105,215,18,'calido'],[65,20,9,'hondo'],[185,150,10,'intenso']].forEach(function(q){var t=q[1]*Math.PI/180;C(200+q[0]*Math.cos(t),200+q[0]*Math.sin(t),q[2],q[3]);});}
 if(f==='rejilla'){for(j=0;j<11;j++)for(i=0;i<11;i++){var X=20+i*36,Y=20+j*36,D=Math.hypot(X-236,Y-164),z=Math.max(3,17-D/17);C(X,Y,z,D<62?'intenso':D<118?'calido':D<178?'medio':'frio');}}
 if(f==='pilares'){[[.45,'medio'],[.72,'frio'],[1,'frio'],[.6,'calido'],[.86,'intenso'],[.34,'hondo']].forEach(function(q,n){a('rect',{x:8+n*66,y:390-380*q[0],width:54,height:380*q[0],rx:27},q[1]);});}
 return h('svg',{className:'cenit-motivo',viewBox:'0 0 400 400','data-combo':p.combo,role:p.texto?'img':undefined,'aria-label':p.texto,'aria-hidden':p.texto?undefined:true},o);
}
function BotonIcono(p){var q=Object.assign({},p);delete q.icono;delete q.texto;return h('button',Object.assign({type:'button',className:'cenit-bi','aria-label':p.texto,title:p.texto},q),h(Icono,{nombre:p.icono}));}
function AreaTexto(p){var id=ID(),q=Object.assign({},p);delete q.etiqueta;delete q.ayuda;return h('div',{className:'cenit-campo'},h('label',{htmlFor:id},p.etiqueta),h('textarea',Object.assign(q,{id:id,'aria-describedby':p.ayuda?id+'n':undefined})),p.ayuda?h('span',{className:'cenit-nota',id:id+'n'},p.ayuda):null);}
function Selector(p){var id=ID(),q=Object.assign({},p);delete q.etiqueta;delete q.opciones;return h('div',{className:'cenit-campo'},h('label',{htmlFor:id},p.etiqueta),h('div',{className:'cenit-select'},h('select',Object.assign(q,{id:id}),p.opciones.map(function(o){return h('option',{key:o},o);})),h(Icono,{nombre:'abajo'})));}
function Opcion(p){var q=Object.assign({},p);delete q.etiqueta;q.type=p.type||'checkbox';return h('label',{className:'cenit-opcion'},h('input',q),p.etiqueta);}
function Interruptor(p){var s=U(!!p.activo),id=ID();return h('div',{className:'cenit-interruptor'},h('span',{id:id},p.etiqueta),h('button',{type:'button',role:'switch','aria-checked':s[0],'aria-labelledby':id,onClick:function(){s[1](!s[0]);p.alCambiar&&p.alCambiar(!s[0]);}}));}
function PieDePagina(p){return h('footer',null,h(Fondo,{color:p.color||'frio'},h('div',{className:'cenit-pie'},h('div',{className:'cenit-pie-a'},p.grupos.map(function(g,i){return h('nav',{key:i,'aria-label':g.titulo},h('h3',null,g.titulo),g.enlaces.map(function(e){return h('a',{key:e,href:'#'},e);}));}),h('span',{className:'cenit-nota'},p.nota)),h('div',{className:'cenit-pie-m',style:{'--l':p.marca.length}},p.marca))));}
function Insignia(p){return h('span',{className:'cenit-insignia'+(p.variante?' cenit-insignia-'+p.variante:'')},p.icono?h(Icono,{nombre:p.icono,tamano:14}):null,p.children);}
function Acordeon(p){return h('div',{className:'cenit-acordeon'},p.preguntas.map(function(q,i){return h('details',{key:i,open:i===0&&p.abierto},h('summary',null,q.titulo,h(Icono,{nombre:'mas'})),h('p',{className:'cenit-texto'},q.texto));}));}
function Cita(p){return h('blockquote',{className:'cenit-cita'},h('p',null,p.ligera,' ',h('b',null,p.fuerte)),h('span',{className:'cenit-nota'},p.autor));}
function Tabla(p){return h('table',{className:'cenit-tabla'},h('caption',{className:'cenit-oculto'},p.titulo),h('thead',null,h('tr',null,p.columnas.map(function(c,i){return h('th',{key:i,scope:'col',className:c.numero?'n':undefined},c.titulo||c);}))),h('tbody',null,p.filas.map(function(f,i){return h('tr',{key:i},f.map(function(x,j){return h('td',{key:j,className:p.columnas[j].numero?'n':undefined},x);}));})));}
function Carga(p){return h('div',{className:'cenit-carga',role:'status'},h('span',{className:'cenit-oculto'},'Cargando'),[100,92,64].slice(0,p.lineas||3).map(function(w,i){return h('i',{key:i,style:{width:w+'%'}});}));}
function Vacio(p){return h('div',{className:'cenit-vacio'},h(Motivo,{forma:p.forma||'orbitas'}),h('div',{style:{display:'grid',gap:12,justifyItems:'start'}},h('h3',null,p.ligera,' ',h('b',null,p.fuerte)),h('p',{className:'cenit-texto'},p.texto),p.children));}
/* imagen */
function hex(s){s=s.trim();return [1,3,5].map(function(i){return parseInt(s.substr(i,2),16);});}
function revelar(cv,img,o){
 var cs=getComputedStyle(cv),col=function(n){return hex(cs.getPropertyValue('--'+n));};
 var w=Math.min(960,Math.max(720,img.naturalWidth)),hh=Math.round(w*img.naturalHeight/img.naturalWidth);cv.width=w;cv.height=hh;
 var g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,w,hh);var t=o.tratamiento||'natural',br=(o.brillo||0)/100,ct=1+(o.contraste||0)/100;
 if(t==='natural'&&!br&&ct===1)return;
 var d=g.getImageData(0,0,w,hh),a=d.data,i,k,Lu=new Float32Array(w*hh);
 for(i=0,k=0;i<a.length;i+=4,k++){for(var q=0;q<3;q++){a[i+q]=Math.max(0,Math.min(255,((a[i+q]/255-.5)*ct+.5+br)*255));}Lu[k]=(a[i]*.3+a[i+1]*.59+a[i+2]*.11)/255;}
 if(t==='natural'){g.putImageData(d,0,0);return;}
 var base=col('anillo-base'),fr=col('frio-fijo'),R1={gris:[[22,24,27],base],duotono:[fr,base],calido:[col('nucleo'),col('intenso-fijo'),col('calido'),base],mezcla:[col('nucleo'),fr,col('medio'),col('calido'),base]};
 if(t==='trama'){var s=o.trama||8,x,y;g.fillStyle='rgb('+base+')';g.fillRect(0,0,w,hh);g.fillStyle='rgb('+fr+')';var co=Math.cos(.785),se=Math.sin(.785),M=Math.ceil((w+hh)/s);
  for(y=-M;y<M;y++)for(x=-M;x<M;x++){var X=(x*co-y*se)*s+w/2,Y=(x*se+y*co)*s+hh/2;if(X<-s||Y<-s||X>w+s||Y>hh+s)continue;var l=Lu[Math.max(0,Math.min(hh-1,Y|0))*w+Math.max(0,Math.min(w-1,X|0))],rr=s*.74*Math.sqrt(1-l);if(rr>.4){g.beginPath();g.arc(X,Y,rr,0,6.3);g.fill();}}return;}
 var niv=t==='niveles',r=niv?[col('nucleo'),fr,col('intenso-fijo'),col('calido'),base]:R1[t];
 for(i=0,k=0;i<a.length;i+=4,k++){var z=Lu[k],m;if(niv){m=r[Math.min(4,z*5.2|0)];}else{var u=z*(r.length-1),b=Math.min(r.length-2,u|0),fz=u-b;m=[0,1,2].map(function(q){return r[b][q]+(r[b+1][q]-r[b][q])*fz;});}a[i]=m[0];a[i+1]=m[1];a[i+2]=m[2];}
 g.putImageData(d,0,0);
}
function Imagen(p){var r=Rf(null),im=Rf(null);
 E(function(){var viva=true;function pinta(){if(viva&&r.current&&im.current)revelar(r.current,im.current,p);}if(im.current&&im.current.dataset.s===p.src){pinta();return;}var i=new Image();i.dataset.s=p.src;i.onload=function(){im.current=i;pinta();};i.src=p.src;return function(){viva=false;};});
 return h('figure',{className:'cenit-img','data-combo':p.combo},h('div',{className:'cenit-img-c f-'+(p.forma||'recta'),style:{aspectRatio:p.proporcion||'3 / 2'}},h('canvas',{ref:r,role:'img','aria-label':p.alt})),p.pie?h('figcaption',{className:'cenit-nota'},p.pie):null);}
var TR={Natural:'natural',Gris:'gris',Duotono:'duotono','Cálido':'calido',Mezcla:'mezcla',Niveles:'niveles',Trama:'trama'},FO={Recta:'recta','Círculo':'circulo',Arco:'arco',Hoja:'hoja',Cuarto:'cuarto'},CO=['iris','medusa','selva','aqua','cobalto','grafito'];
function EditorImagen(p){var ini={src:p.src,t:'Duotono',f:'Recta',c:'iris',b:0,k:10,s:8},st=U(ini),e=st[0],S=function(o){st[1](Object.assign({},e,o));},ref=Rf(null);
 return h('div',{className:'cenit-editor'},h(Imagen,{src:e.src,alt:'Vista previa de la imagen editada',tratamiento:TR[e.t],forma:FO[e.f],combo:e.c,brillo:e.b,contraste:e.k,trama:e.s,proporcion:e.f==='Recta'?'3 / 2':'1'}),
 h('div',{className:'cenit-editor-p'},h(Segmento,{etiqueta:'Tratamiento',opciones:Object.keys(TR),valor:e.t,alCambiar:function(x){S({t:x});}}),h('div',{className:'cenit-muestras',role:'group','aria-label':'Combinación'},CO.map(function(c){return h('button',{key:c,type:'button','data-combo':c,'aria-label':c,title:c,'aria-pressed':e.c===c,onClick:function(){S({c:c});}},h('i',{style:{background:v('frio')}}),h('i',{style:{background:v('intenso')}}));})),h(Segmento,{etiqueta:'Forma',opciones:Object.keys(FO),valor:e.f,alCambiar:function(x){S({f:x});}}),
 h(Deslizador,{etiqueta:'Brillo',min:-40,max:40,value:e.b,onChange:function(x){S({b:+x.target.value});}}),h(Deslizador,{etiqueta:'Contraste',min:-40,max:80,value:e.k,onChange:function(x){S({k:+x.target.value});}}),e.t==='Trama'?h(Deslizador,{etiqueta:'Tamaño del punto',min:5,max:20,value:e.s,onChange:function(x){S({s:+x.target.value});}}):null,
 h('div',{className:'cenit-fila'},h('input',{ref:ref,type:'file',accept:'image/*',className:'cenit-oculto',tabIndex:-1,'aria-hidden':true,onChange:function(x){var f=x.target.files[0];if(f)S({src:URL.createObjectURL(f)});}}),h(Boton,{tamano:'s',icono:'subir',onClick:function(){ref.current.click();}},'Usar mi foto'),h(Boton,{tamano:'s',variante:'texto',onClick:function(){st[1](Object.assign({},ini,{src:e.src}));}},'Restablecer'))));}
/* ---- tercera parte: escala ---- */
function Fondo(p){return h('div',{className:'cenit-fondo '+(p.className||''),'data-fondo':p.color||'papel','data-combo':p.combo,style:Object.assign({height:p.alto},p.style)},p.arte,h('div',{className:'cenit-fondo-i',style:p.dentro},p.children));}
function arte(f,fondo){
 var P=['frio','medio','calido','intenso','hondo'].filter(function(x){return x!==fondo;});if(fondo==='papel')P=['frio','calido','intenso','medio','hondo'];if(fondo==='frio')P=['calido','intenso','medio','hondo'];if(fondo==='calido')P=['frio','intenso','medio','hondo'];if(fondo==='intenso')P=['calido','frio','medio','hondo'];if(fondo==='medio')P=['frio','calido','intenso','hondo'];if(fondo==='hondo')P=['intenso','calido','medio','frio'];
 var o=[],k=0,i,j;function e(t,q,c,w){q.key=k++;q.style=w?{fill:'none',stroke:v(c),strokeWidth:w}:{fill:v(c)};o.push(h(t,q));}
 if(f==='discos'){e('circle',{cx:1330,cy:500,r:450},P[0]);e('circle',{cx:1600,cy:90,r:260},P[1]);e('circle',{cx:1040,cy:860,r:130},P[2]);}
 if(f==='eclipse'){e('circle',{cx:1370,cy:320,r:420},P[0]);e('circle',{cx:1110,cy:640,r:420},P[1]);e('path',{d:lente(1370,320,1110,640,420)},P[2]);e('circle',{cx:1240,cy:480,r:100},P[3]);}
 if(f==='arcos'){[900,750,600,450,300,150].forEach(function(r,n){e('circle',{cx:1600,cy:900,r:r},n===3?'anillo-base':P[(n>3?n-1:n)%P.length]);});}
 if(f==='anillos'){[760,660,560,460,360,270,180,90].forEach(function(r,n){e('circle',{cx:1340,cy:470,r:r},n===3?'anillo-base':P[n%P.length]);});}
 if(f==='ondas'){e('circle',{cx:1180,cy:300,r:210},P[1]);[[P[0],470,90],[P[2],600,-80],[P[3],730,70]].forEach(function(w){var y=w[1],d=w[2];e('path',{d:'M0 '+y+'C270 '+(y-d)+' 530 '+(y-d)+' 800 '+y+'S1330 '+(y+d)+' 1600 '+y+'V900H0Z'},w[0]);});}
 if(f==='rejilla'){for(j=0;j<9;j++)for(i=0;i<16;i++){var r=Math.max(0,(i-3+Math.sin(j*.8)*1.6)*4.300);if(r>2)e('circle',{cx:50+i*100,cy:50+j*100,r:Math.min(50,r)},i>12?P[1]:i>8?P[0]:P[2]);}}
 return h('svg',{className:'cenit-escena-a',viewBox:'0 0 1600 900',preserveAspectRatio:'xMaxYMax slice','aria-hidden':true},o);
}
function lente(ax,ay,bx,by,r){var mx=(ax+bx)/2,my=(ay+by)/2,dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy),q=Math.sqrt(r*r-d*d/4),x=-dy/d*q,y=dx/d*q;return 'M'+(mx+x)+' '+(my+y)+'A'+r+' '+r+' 0 0 1 '+(mx-x)+' '+(my-y)+'A'+r+' '+r+' 0 0 1 '+(mx+x)+' '+(my+y)+'Z';}
function Escena(p){return h(Fondo,{color:p.fondo||'frio',alto:p.alto||560,combo:p.combo,arte:arte(p.forma||'discos',p.fondo||'frio'),dentro:p.dentro},p.children);}
var FIG={cuarto:'M0 0H100A100 100 0 0 1 0 100Z',medio:'M0 0A50 50 0 0 0 100 0Z',hoja:'M0 0H50A50 50 0 0 1 100 50V100H50A50 50 0 0 1 0 50Z',triangulo:'M0 0L100 100H0Z',arco:'M0 100V50A50 50 0 0 1 100 50V100Z'};
function Mosaico(p){return h('div',{className:'cenit-mosaico','data-combo':p.combo,style:{gridTemplateColumns:'repeat('+p.cols+',minmax(0,1fr))',gridAutoRows:p.celda}},p.celdas.map(function(c,i){
  var st={gridColumn:'span '+(c.ancho||1),gridRow:'span '+(c.alto||1)};
  if(c.src)return h('div',{key:i,style:Object.assign(st,{background:v(c.fondo||'papel-2')})},h(Imagen,{src:c.src,alt:c.alt,tratamiento:c.tratamiento,forma:c.forma,contraste:c.contraste,brillo:c.brillo,trama:c.trama}));
  if(c.contenido)return h(Fondo,{key:i,color:c.fondo||'papel',style:st},h('div',{className:'cenit-celda'},c.contenido));
  var d=c.figura==='circulo'?h('circle',{cx:50,cy:50,r:c.radio||50}):c.figura==='anillo'?[50,34,18].map(function(r,n){return h('circle',{key:n,cx:50,cy:50,r:r,style:{fill:v(n===1?(c.fondo||'papel'):c.color)}});}):h('path',{d:FIG[c.figura||'cuarto']});
  return h('div',{key:i,style:Object.assign(st,{background:v(c.fondo||'papel')})},h('svg',{className:'fig',viewBox:'0 0 100 100',preserveAspectRatio:c.figura==='circulo'||c.figura==='anillo'?'xMidYMid meet':'none','aria-hidden':true},h('g',{style:{fill:v(c.color||'intenso')},transform:'rotate('+(c.giro||0)*90+' 50 50)'},d)));}));}
function Pilares(p){var m=Math.max.apply(null,p.datos.map(function(d){return d.valor;})),T={frio:'sobre-color',intenso:'sobre-color',hondo:'sobre-color'};return h('div',{className:'cenit-pilares',role:'img','aria-label':p.titulo+': '+p.datos.map(function(d){return d.etiqueta+' '+(d.mostrar||d.valor);}).join(', ')},p.datos.map(function(d,i){var t=d.tono||'medio';return h('div',{key:i,style:{height:(d.valor/m*100)+'%',minHeight:96,background:v(t),color:T[t]?v(T[t]):'#16181b'}},h('b',null,d.mostrar||d.valor),h('span',null,d.etiqueta));}));}
/* ---- cuarta parte: horizonte y fase ---- */
function Fase(p){var c=p.color||'var(--tinta)',n=p.nivel;return h('svg',{className:'cenit-fase',viewBox:'0 0 14 14','aria-hidden':true},h('circle',{cx:7,cy:7,r:6.400,style:{fill:n===1?c:'none',stroke:c,strokeWidth:1.200}}),n===.5?h('path',{d:'M7 .6A6.4 6.4 0 0 1 7 13.4Z',style:{fill:c}}):null);}
function T(t){return h('span',{'data-t':t},t);}
function Navegacion(p){return h('nav',{className:'cenit-nav','aria-label':'Principal'},h('strong',null,p.marca),p.enlaces.map(function(e,i){return h('a',{key:i,className:'cenit-h',href:e.href||'#','aria-current':e.actual?'page':undefined},T(e.texto));}),p.children);}
function Pestanas(p){var s=U(p.inicial||0),id=ID(),r=Rf([]);function k(e){var n=p.pestanas.length,d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var j=(s[0]+d+n)%n;s[1](j);r.current[j].focus();}}
 return h('div',null,h('div',{className:'cenit-tabs',role:'tablist',onKeyDown:k},p.pestanas.map(function(t,i){return h('button',{key:i,ref:function(e){r.current[i]=e;},className:'cenit-h',type:'button',role:'tab',id:id+i,'aria-selected':s[0]===i,'aria-controls':id+'p',tabIndex:s[0]===i?0:-1,onClick:function(){s[1](i);}},T(t.titulo));})),h('div',{role:'tabpanel',className:'cenit-tabs-p',id:id+'p','aria-labelledby':id+s[0]},p.pestanas[s[0]].contenido));}
function Migas(p){var n=p.ruta.length;return h('nav',{className:'cenit-migas','aria-label':'Ruta'},h('ol',null,p.ruta.map(function(t,i){return h('li',{key:i,'aria-current':i===n-1?'page':undefined},i===n-1?t:h('a',{href:'#'},t));})));}
function Paginacion(p){var s=U(p.pagina||1),n=p.total,x=s[0];function ir(y){return function(){s[1](y);p.alCambiar&&p.alCambiar(y);};}var b=[],ult=0;for(var i=1;i<=n;i++){if(n>7&&i!==1&&i!==n&&Math.abs(i-x)>1)continue;if(i-ult>1)b.push(h('span',{key:'e'+i,'aria-hidden':true},'…'));ult=i;b.push(h('button',{key:i,type:'button',className:'cenit-h','aria-label':'Página '+i,'aria-current':x===i?'page':undefined,onClick:ir(i)},T(i)));}
 return h('nav',{className:'cenit-pag','aria-label':'Páginas'},h('button',{type:'button',className:'lado','aria-label':'Anterior',disabled:x===1,onClick:ir(x-1)},h(Icono,{nombre:'izquierda'})),b,h('button',{type:'button',className:'lado','aria-label':'Siguiente',disabled:x===n,onClick:ir(x+1)},h(Icono,{nombre:'derecha'})));}
function BarraApp(p){var s=U(p.actual||0);return h('nav',{className:'cenit-app','aria-label':p.etiqueta||'Secciones'},p.secciones.map(function(e,i){return h('button',{key:i,type:'button',className:'cenit-h','aria-current':s[0]===i?'page':undefined,onClick:function(){s[1](i);p.alCambiar&&p.alCambiar(i);}},h(Icono,{nombre:e.icono}),T(e.texto));}));}
function Segmento(p){var s=U(p.valor||p.opciones[0]),x=p.alCambiar?p.valor:s[0];return h('div',{className:'cenit-segmento',role:'group','aria-label':p.etiqueta},p.opciones.map(function(o){return h('button',{key:o,type:'button','aria-pressed':x===o,onClick:function(){s[1](o);p.alCambiar&&p.alCambiar(o);}},o);}));}
function medida(t,n,u){return h('span',{className:'cenit-medida'},t,h('b',null,n,u?h('small',null,u):null));}
function Deslizador(p){var q=Object.assign({},p),a=+(p.min||0),b=+(p.max===undefined?100:p.max),f=(p.value-a)/(b-a);delete q.etiqueta;delete q.unidad;return h('label',{className:'cenit-desliza'},medida(p.etiqueta,p.value,(p.unidad||'').trim()),h('input',Object.assign(q,{type:'range',style:{'--p':'calc(16px + (100% - 32px)*'+f+')'}})));}
function Progreso(p){return h('div',{className:'cenit-progreso'},medida(p.etiqueta,p.valor,'%'),h('div',{role:'progressbar','aria-label':p.etiqueta,'aria-valuenow':p.valor,'aria-valuemin':0,'aria-valuemax':100},h('i',{style:{width:p.valor+'%'}})));}
function Tarjeta(p){return h(p.href?'a':'article',{href:p.href,className:'cenit-tarjeta'+(p.caja?' cenit-tarjeta-caja':'')},p.media,p.meta?h('span',{className:'cenit-nota'},p.meta):null,h('h3',null,p.titulo),p.texto?h('p',{className:'cenit-cifra-t'},p.texto):null,p.children);}
function Columna(p){return h('div',{className:'cenit-columna',style:{'--_t':v(p.tono||'tinta')}},h('h3',null,p.titulo),p.children);}
function Etiqueta(p){return h('span',{className:'cenit-etiqueta'},h('i',{style:{background:v(p.tono||'frio')}}),h('strong',null,p.numero!==undefined?h('em',null,p.numero):null,p.titulo),p.detalle?h('span',{className:'cenit-nota'},p.detalle):null);}
function Puntos(p){var n=Math.round(p.valor),a=[],g=p.vacio||p.tono==='gris';for(var i=0;i<n;i++)a.push(h('i',{key:i,className:g?'aro':undefined}));return h('div',{className:'cenit-puntos',style:{'--_t':v(p.tono||'frio')}},h('div',{className:'cenit-puntos-n'},h('b',null,p.valor),h('span',{className:'cenit-nota'},p.nota||p.etiqueta)),h('div',{className:'cenit-puntos-g','aria-hidden':true},a));}
function Barras(p){var m=p.max||Math.max.apply(null,p.datos.map(function(d){return d.valor;}));return h('div',{className:'cenit-barras'},p.datos.map(function(d,i){return h('div',{className:'cenit-barra',key:i},h('span',null,d.texto),h('div',{style:{width:(d.valor/m*100)+'%',background:v(d.tono||'frio')}}),h('b',null,d.mostrar||d.valor));}));}
function Linea(p){var W=640,H=250,A=W-76,m=Math.max.apply(null,[].concat.apply([],p.series.map(function(s){return s.valores;}))),n=p.etiquetas.length,X=function(i){return i*A/(n-1);},Y=function(y){return H-34-y/m*(H-54);};
 return h('div',{className:'cenit-linea'},h('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':p.titulo},h('line',{x1:0,x2:W,y1:H-34,y2:H-34,style:{stroke:v('tinta'),strokeWidth:1}}),p.series.map(function(s,j){var c=v(s.tono||(j?'gris':'frio')),u=s.valores[n-1],y=Y(u);return h('g',{key:j},j?null:h('line',{x1:A,x2:A,y1:y,y2:H-34,style:{stroke:c,strokeWidth:1}}),h('polyline',{points:s.valores.map(function(z,i){return X(i)+','+Y(z);}).join(' '),style:{fill:'none',stroke:c,strokeWidth:j?1.500:2.500,strokeLinejoin:'round',strokeLinecap:'round'}}),h('circle',{cx:A,cy:y,r:j?3.500:6,style:{fill:c}}),h('text',{x:A+16,y:y+4,style:{fill:v(j?'tenue':'tinta'),font:j?'400 15px var(--font-sans)':'600 22px var(--font-sans)',letterSpacing:'-.03em'}},u),h('text',{x:A+16,y:y+21,style:{fill:v('tenue'),font:'500 12px var(--font-sans)'}},s.nombre));}),p.etiquetas.map(function(t,i){return h('text',{key:i,x:X(i),y:H-10,textAnchor:i===0?'start':'middle',style:{fill:v('tenue'),font:'500 12px var(--font-sans)'}},t);})));}
var EST={orden:['verde',1,'En orden'],revisar:['ambar',.5,'Revisar'],atender:['rojo',1,'Atender pronto'],duda:['tinta',0,'Lo revisa una persona'],info:['frio',1,'']};
function fase(n){var e=EST[n];return h(Fase,{color:'var(--'+e[0]+')',nivel:e[1]});}
function Estado(p){var n=p.nivel||'orden';return h('section',{className:'cenit-estado'},h('div',{className:'cenit-estado-c'},fase(n),p.rotulo||EST[n][2]),h('h3',null,p.ligera,' ',h('b',null,p.fuerte)),h('p',{className:'cenit-texto'},p.texto),p.children);}
function Aviso(p){var s=U(true),n=p.nivel||'info';if(!s[0])return null;return h('div',{className:'cenit-aviso',role:n==='atender'?'alert':'status'},fase(n),h('div',null,h('b',null,p.titulo),p.texto),h('button',{type:'button','aria-label':'Cerrar aviso',onClick:function(){s[1](false);}},h(Icono,{nombre:'cerrar'})));}
function Dialogo(p){var r=Rf(null),id=ID(),t=p.tono||'frio';E(function(){var d=r.current;if(p.fijo||!d)return;if(p.abierto&&!d.open)d.showModal();if(!p.abierto&&d.open)d.close();},[p.abierto]);
 return h('dialog',{ref:r,className:'cenit-dialogo'+(p.fijo?' cenit-dialogo-fijo':''),open:p.fijo||undefined,'aria-labelledby':id,onClose:p.alCerrar,style:{'--_t':v(t),'--_x':t==='medio'||t==='calido'?'#16181b':v('sobre-color')}},h('h2',{id:id},p.ligera,' ',h('b',null,p.fuerte)),h('p',{className:'cenit-texto'},p.texto),h('div',{className:'cenit-fila'},p.children),h('button',{type:'button',className:'cenit-dialogo-x','aria-label':'Cerrar',onClick:function(){if(!p.fijo)r.current.close();}},h(Icono,{nombre:'cerrar',tamano:24})));}

window.Cenit={Escena:Escena,Mosaico:Mosaico,Motivo:Motivo,Anillos:Anillos,Fondo:Fondo,Imagen:Imagen,EditorImagen:EditorImagen,Icono:Icono,Boton:Boton,BotonIcono:BotonIcono,Segmento:Segmento,Campo:Campo,AreaTexto:AreaTexto,Selector:Selector,Opcion:Opcion,Interruptor:Interruptor,Deslizador:Deslizador,Navegacion:Navegacion,Pestanas:Pestanas,Migas:Migas,Paginacion:Paginacion,BarraApp:BarraApp,PieDePagina:PieDePagina,Titulo:Titulo,Tarjeta:Tarjeta,Columna:Columna,Insignia:Insignia,Etiqueta:Etiqueta,Acordeon:Acordeon,Cita:Cita,Cifra:Cifra,Barras:Barras,Pilares:Pilares,Linea:Linea,Puntos:Puntos,Progreso:Progreso,Tabla:Tabla,Estado:Estado,Aviso:Aviso,Dialogo:Dialogo,Carga:Carga,Vacio:Vacio};
})();
