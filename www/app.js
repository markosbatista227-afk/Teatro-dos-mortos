(()=>{var ze={radius:.34,eyeHeight:1.62,walk:3.4,sprint:5.4,adsMul:.62,maxHp:100,regenDelay:4.5,regenRate:38},zn=.46,Pl=15,Ae={m1911:{id:"m1911",name:"M1911",cls:"pistol",auto:!1,dmg:36,interval:.16,mag:8,reserve:80,reload:1.6,pellets:1,spread:.012,ads:.004,kick:.018,range:90,falloff:[40,90],price:0,ammoPrice:200,snd:"pistol",headMul:2},olympia:{id:"olympia",name:"Cano Duplo",cls:"shotgun",auto:!1,dmg:26,interval:.2,mag:2,reserve:38,reload:2.4,pellets:8,spread:.055,ads:.04,kick:.07,range:30,falloff:[5,15],price:500,ammoPrice:250,snd:"shotgun",headMul:1.5},m14:{id:"m14",name:"M14",cls:"rifle",auto:!1,dmg:125,interval:.22,mag:8,reserve:96,reload:2.1,pellets:1,spread:.006,ads:.0012,kick:.03,range:120,falloff:[60,120],price:500,ammoPrice:250,snd:"rifle",headMul:2.2},mp40:{id:"mp40",name:"MP40",cls:"smg",auto:!0,dmg:40,interval:.085,mag:32,reserve:192,reload:2,pellets:1,spread:.022,ads:.009,kick:.012,range:70,falloff:[20,60],price:1e3,ammoPrice:500,snd:"smg",headMul:2},ak74u:{id:"ak74u",name:"AK-74u",cls:"smg",auto:!0,dmg:46,interval:.078,mag:30,reserve:270,reload:2.1,pellets:1,spread:.024,ads:.009,kick:.016,range:80,falloff:[25,70],price:1200,ammoPrice:600,snd:"smg2",headMul:2},mp5k:{id:"mp5k",name:"MP5K",cls:"smg",auto:!0,dmg:40,interval:.068,mag:30,reserve:240,reload:1.9,pellets:1,spread:.02,ads:.008,kick:.011,range:70,falloff:[20,60],price:1e3,ammoPrice:500,snd:"smg",headMul:2},stakeout:{id:"stakeout",name:"Pump 12",cls:"shotgun",auto:!1,dmg:34,interval:.85,mag:6,reserve:54,reload:3.2,pellets:8,spread:.048,ads:.032,kick:.09,range:35,falloff:[6,18],price:1500,ammoPrice:750,snd:"shotgun2",headMul:1.5},galil:{id:"galil",name:"Galil",cls:"rifle",auto:!0,dmg:64,interval:.095,mag:35,reserve:315,reload:2.4,pellets:1,spread:.018,ads:.006,kick:.02,range:110,falloff:[50,110],price:2e3,ammoPrice:1e3,snd:"rifle2",headMul:2},commando:{id:"commando",name:"Fuzil C-33",cls:"rifle",auto:!0,dmg:74,interval:.1,mag:30,reserve:270,reload:2.3,pellets:1,spread:.016,ads:.005,kick:.021,range:110,falloff:[50,110],price:1200,ammoPrice:600,snd:"rifle2",headMul:2},rpk:{id:"rpk",name:"RPK",cls:"lmg",auto:!0,dmg:68,interval:.085,mag:100,reserve:400,reload:4.6,pellets:1,spread:.024,ads:.009,kick:.017,range:110,falloff:[50,110],price:0,ammoPrice:1200,snd:"rifle2",headMul:2},raygun:{id:"raygun",name:"Desintegrador",cls:"raygun",auto:!1,dmg:1e3,interval:.28,mag:20,reserve:160,reload:3,pellets:1,spread:.004,ads:0,kick:.03,range:100,falloff:[100,100],price:0,ammoPrice:4500,snd:"raygun",headMul:1,projectile:!0,speed:62,splash:2.6}},Il=[["olympia",10],["m14",10],["mp40",10],["ak74u",9],["mp5k",9],["stakeout",8],["galil",7],["commando",7],["rpk",6],["raygun",3]],bn={jug:{id:"jug",name:"T\xF4nico Vital",cost:2500,color:"#c4121a",desc:"Vida m\xE1xima 250"},speed:{id:"speed",name:"Elixir \xC1gil",cost:3e3,color:"#1f9d55",desc:"Recarga 2x mais r\xE1pida"},dtap:{id:"dtap",name:"Dedo Nervoso",cost:2e3,color:"#d99a1a",desc:"Cad\xEAncia de tiro +50%"},qr:{id:"qr",name:"Segunda Chance",cost:1500,color:"#2b7bd6",desc:"Reanima voc\xEA uma vez"}},Gl={A:750,B:750,C:1e3,D:1250,E:1250,F:1e3,G:1e3},Wl={A:"Bar do Teatro",B:"Sala de Proje\xE7\xE3o",C:"Plateia",D:"Bastidores (esq.)",E:"Bastidores (dir.)",F:"Corredor dos Camarins",G:"Corredor dos Camarins"},qo=950,Ll=250,Us=4,si={hit:10,kill:60,head:100,melee:130,explosive:50,repair:10};function Yo(r){if(r<10)return 150+100*(r-1);let t=950;for(let e=10;e<=r;e++)t*=1.08;return Math.round(t)}function Dl(r){let t=[6,8,12,16,22];if(r<=5)return t[r-1];let e=r-5;return Math.round(22+e*5.5+e*e*.15)}var Ns={low:{maxAlive:14,pixelRatio:.75,fogParticles:0,lamps:2,antialias:!1,particles:80},medium:{maxAlive:18,pixelRatio:1,fogParticles:12,lamps:3,antialias:!0,particles:160},high:{maxAlive:24,pixelRatio:1.4,fogParticles:22,lamps:4,antialias:!0,particles:260}};var ld=60,hd=46,ud={1:{weapon:"olympia"},2:{weapon:"m14"},3:{weapon:"mp40"},4:{weapon:"mp5k"},5:{weapon:"ak74u"},6:{weapon:"stakeout"},7:{weapon:"galil"},8:{weapon:"commando"},9:{grenades:!0}},Ul={u:"jug",x:"speed",y:"dtap",z:"qr"},Fs=[[1,0],[-1,0],[0,1],[0,-1]];function $i(r){return r>="A"&&r<="G"}function mn(r){return r>="1"&&r<="9"}function Mr(r){return!(r==="."||r==="T"||r==="S")}function Nl(r){switch(r){case"#":return 4.5;case"q":return 1;case"c":return 1.1;case"b":return .9;case"k":return 1;case"u":case"x":case"y":case"z":return 2.1;case" ":return 0;default:return $i(r)||mn(r)?4.5:0}}function Fl(){let r=ld,t=hd,e=Array.from({length:t},()=>Array(r).fill(" ")),n=(a,c,l)=>{a>=0&&a<r&&c>=0&&c<t&&(e[c][a]=l)},i=(a,c,l,h,d)=>{for(let u=c;u<=h;u++)for(let f=a;f<=l;f++)n(f,u,d)},s=[[22,33,37,44],[3,33,22,44],[37,33,56,44],[11,4,48,33],[2,4,11,24],[48,4,57,24],[4,24,9,33],[50,24,55,33]];s.forEach(a=>i(a[0],a[1],a[2],a[3],"#")),s.forEach(a=>i(a[0]+1,a[1]+1,a[2]-1,a[3]-1,".")),i(5,33,8,33,"."),i(51,33,54,33,"."),i(22,38,22,40,"A"),i(37,38,37,40,"B"),i(28,33,31,33,"C"),i(11,14,11,16,"D"),i(48,7,48,9,"E"),i(5,24,8,24,"F"),i(51,24,54,24,"G"),i(12,5,47,13,"T");for(let a=17;a<=31;a+=2)i(14,a,26,a,"q"),i(33,a,45,a,"q");return i(19,15,20,16,"#"),i(39,15,40,16,"#"),i(26,37,33,37,"c"),i(7,39,15,39,"c"),i(44,38,46,39,"c"),i(50,41,51,42,"c"),i(14,6,15,6,"c"),i(44,6,45,6,"c"),i(33,9,34,9,"c"),i(3,11,10,11,"#"),i(3,19,10,19,"#"),i(11,6,11,8,"."),i(50,11,54,11,"#"),i(49,19,53,19,"#"),[[26,44],[27,44],[32,44],[33,44],[3,37],[3,38],[8,44],[9,44],[15,44],[16,44],[56,37],[56,38],[42,44],[43,44],[49,44],[50,44],[20,4],[21,4],[22,4],[37,4],[38,4],[39,4],[2,8],[2,9],[2,22],[2,23],[5,4],[6,4],[57,8],[57,9],[57,18],[57,19],[51,4],[52,4],[4,28],[4,29],[55,28],[55,29]].forEach(([a,c])=>n(a,c,"w")),n(24,44,"1"),n(35,44,"2"),n(12,44,"3"),n(46,44,"4"),n(29,4,"5"),n(57,13,"6"),n(2,13,"7"),n(56,41,"8"),n(30,44,"9"),n(23,36,"z"),n(12,9,"u"),n(3,21,"x"),n(56,21,"y"),n(36,35,"k"),n(47,28,"k"),n(4,35,"b"),n(54,35,"b"),n(10,6,"b"),n(46,20,"b"),n(30,40,"S"),Zo(e,r,t)}function Zo(r,t,e,n={}){let i=(g,x)=>g<0||g>=t||x<0||x>=e?" ":r[x][g],s=g=>!(g===" "||g==="#"||g==="w"||$i(g)||mn(g)),o=new Int8Array(t*e).fill(-1),a=0;for(let g=0;g<e;g++)for(let x=0;x<t;x++){if(!s(r[g][x])||o[g*t+x]>=0)continue;let _=a++,A=[[x,g]];for(o[g*t+x]=_;A.length;){let[B,G]=A.pop();for(let[U,L]of Fs){let H=B+U,N=G+L;H<0||H>=t||N<0||N>=e||o[N*t+H]>=0||!s(r[N][H])||(o[N*t+H]=_,A.push([H,N]))}}}let c=(g,x)=>g<0||g>=t||x<0||x>=e?-1:o[x*t+g],l=(g,x)=>g>=3&&g<=11&&x>=12&&x<=18?g===11?-1.6:Math.max(-2.8,-1.9-(10-g)*.3):g>=28&&g<=31&&x>=10&&x<=13?-.45*(x-10):g>=12&&g<=47&&x>=14&&x<=32?-.2*Math.floor((32-x)/2):0,h=n.h||new Float32Array(t*e);if(!n.h)for(let g=0;g<e;g++)for(let x=0;x<t;x++){let _=r[g][x];h[g*t+x]=_===" "||_==="#"||_==="w"||mn(_)?0:l(x,g)||0}let d=(g,x)=>g<0||g>=t||x<0||x>=e?0:h[x*t+g],u={};for(let g=0;g<e;g++)for(let x=0;x<t;x++){let _=r[g][x];if(!$i(_))continue;let A=u[_]||(u[_]={letter:_,cells:[],price:Gl[_],name:Wl[_],open:!1,zones:new Set});A.cells.push({x,z:g});for(let[B,G]of Fs){let U=c(x+B,g+G);U>=0&&A.zones.add(U)}}for(let g of Object.values(u)){g.zones=[...g.zones];let x=g.cells.map(A=>A.x),_=g.cells.map(A=>A.z);g.rect={x0:Math.min(...x),x1:Math.max(...x)+1,z0:Math.min(..._),z1:Math.max(..._)+1},g.cx=(g.rect.x0+g.rect.x1)/2,g.cz=(g.rect.z0+g.rect.z1)/2,g.vertical=g.rect.z1-g.rect.z0>g.rect.x1-g.rect.x0,g.base=d(g.cells[0].x,g.cells[0].z)}let f=[];for(let g=0;g<e;g++)for(let x=0;x<t;x++){if(r[g][x]!=="w")continue;let _=null;for(let[A,B]of Fs)if(i(x+A,g+B)===" "&&s(i(x-A,g-B))){_={x:A,z:B};break}_&&f.push({x,z:g,n:_})}let M=[],y=new Set;for(let g of f){let x=g.x+","+g.z;if(y.has(x))continue;let _=[g];y.add(x);let A=Math.abs(g.n.z),B=Math.abs(g.n.x);for(let H of[1,-1]){let N=g.x+H*A,K=g.z+H*B;for(;;){let tt=N+","+K,it=f.find(yt=>yt.x===N&&yt.z===K&&yt.n.x===g.n.x&&yt.n.z===g.n.z);if(!it||y.has(tt))break;y.add(tt),_.push(it),N+=H*A,K+=H*B}}let G=_.reduce((H,N)=>H+N.x+.5,0)/_.length,U=_.reduce((H,N)=>H+N.z+.5,0)/_.length,L={x:g.x-g.n.x,z:g.z-g.n.z};M.push({id:M.length,cells:_,n:g.n,t:{x:-g.n.z,z:g.n.x},cx:G,cz:U,width:_.length,zone:c(L.x,L.z),boards:6,attackers:0,fh:d(L.x,L.z)})}let m=[],p=[],w=[],b=[],v={x:30.5,z:40.5},I=(g,x)=>{for(let[_,A]of Fs)if(s(i(g+_,x+A)))return{x:_,z:A};return{x:0,z:1}},C=(g,x)=>{for(let[_,A]of Fs)if(i(g+_,x+A)==="#")return{x:-_,z:-A};return{x:0,z:1}};for(let g=0;g<e;g++)for(let x=0;x<t;x++){let _=r[g][x];if(mn(_)){let A=ud[_],B=I(x,g);m.push({id:m.length,ch:_,x,z:g,face:B,weapon:A.weapon||null,grenades:!!A.grenades,px:x+.5+B.x*.62,pz:g+.5+B.z*.62,zone:c(x+B.x,g+B.z),fh:d(x+B.x,g+B.z)})}else if(Ul[_]){let A=C(x,g);p.push({perk:Ul[_],x,z:g,face:A,cx:x+.5,cz:g+.5,zone:c(x+A.x,g+A.z),fh:d(x,g)})}else if(_==="b"){let A=C(x,g);w.push({x,z:g,face:A,cx:x+.5,cz:g+.5,zone:c(x+A.x,g+A.z),fh:d(x,g)})}else if(_==="k"){let A=C(x,g);b.push({x,z:g,face:A,cx:x+.5,cz:g+.5,zone:c(x+A.x,g+A.z),fh:d(x,g)})}else _==="S"&&(v={x:x+.5,z:g+.5})}let P=n.lamps||[{x:30,y:3.4,z:39,color:16756838,i:1.5,d:20},{x:12,y:3.2,z:39,color:16752720,i:1.3,d:18},{x:47,y:3.2,z:39,color:11585791,i:1.2,d:18},{x:20,y:3,z:27,color:16754784,i:1.6,d:22},{x:30,y:2,z:21,color:16747600,i:1.6,d:22},{x:40,y:3,z:27,color:16754784,i:1.6,d:22},{x:30,y:.9,z:15.5,color:16751200,i:1.5,d:18},{x:18,y:3.8,z:9,color:16738890,i:1.7,d:22},{x:41,y:3.8,z:9,color:16738890,i:1.7,d:22},{x:6.5,y:.2,z:15,color:10145952,i:1.5,d:14},{x:53,y:3,z:15,color:13672560,i:1.3,d:16},{x:6.5,y:3,z:29,color:16752720,i:1.2,d:14},{x:52.5,y:3,z:29,color:10137855,i:1.2,d:14},{x:6,y:3,z:5.5,color:16740416,i:1,d:12},{x:53,y:3,z:6,color:16740416,i:1,d:12}],T=c(Math.floor(v.x),Math.floor(v.z));return{g:r,W:t,H:e,h,hAt:d,zoneId:o,zoneCount:a,zoneAt:c,doors:u,windows:M,wallbuys:m,perks:p,boxLocs:w,crates:b,lamps:P,ceilings:n.h?[]:[{x0:3,z0:12,x1:11,z1:19,y:1}],start:v,startZone:T,isZoneCell:s,at:i}}var xr=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],yr=class{constructor(t){this.map=t,this.W=t.W,this.H=t.H,this.h=t.h,this.walk=new Uint8Array(this.W*this.H),this.dist=new Int16Array(this.W*this.H),this.queue=new Int32Array(this.W*this.H),this.lastCell=-1,this.dirty=!0,this.refresh()}refresh(){let{W:t,H:e,map:n}=this;for(let i=0;i<e;i++)for(let s=0;s<t;s++)this.walk[i*t+s]=Mr(n.g[i][s])?0:1;this.dirty=!0}linked(t,e){return Math.abs(this.h[t]-this.h[e])<=zn}canStep(t,e,n,i){let{W:s}=this,o=e*s+t,a=i*s+n;if(!this.walk[a]||!this.linked(o,a))return!1;if(n!==t&&i!==e){let c=e*s+n,l=i*s+t;if(!this.walk[c]||!this.walk[l]||!this.linked(o,c)||!this.linked(c,a)||!this.linked(o,l)||!this.linked(l,a))return!1}return!0}isWalk(t,e){return t<0||t>=this.W||e<0||e>=this.H?!1:this.walk[e*this.W+t]===1}update(t,e){let n=Math.floor(t),i=Math.floor(e);if(!this.isWalk(n,i)){let o=!1;for(let a=1;a<3&&!o;a++)for(let c=-a;c<=a&&!o;c++)for(let l=-a;l<=a;l++)if(this.isWalk(n+l,i+c)){n+=l,i+=c,o=!0;break}if(!o)return}let s=i*this.W+n;!this.dirty&&s===this.lastCell||(this.lastCell=s,this.dirty=!1,this.compute(n,i))}compute(t,e){let{W:n,H:i,dist:s,queue:o,walk:a}=this;s.fill(32767);let c=0,l=0,h=e*n+t;for(s[h]=0,o[l++]=h;c<l;){let d=o[c++],u=d%n,f=d/n|0,M=s[d]+1;for(let y=0;y<8;y++){let m=u+xr[y][0],p=f+xr[y][1];if(m<0||m>=n||p<0||p>=i)continue;let w=p*n+m;s[w]<=M||!this.canStep(u,f,m,p)||(s[w]=M,o[l++]=w)}}}next(t,e){let{W:n,H:i,dist:s,walk:o}=this,a=Math.floor(t),c=Math.floor(e);if(a<0||a>=n||c<0||c>=i)return null;let l=s[c*n+a],h=-1,d=-1;for(let u=0;u<8;u++){let f=a+xr[u][0],M=c+xr[u][1];if(f<0||f>=n||M<0||M>=i)continue;let y=M*n+f;this.canStep(a,c,f,M)&&s[y]<l&&(l=s[y],h=f,d=M)}return h<0?null:{x:h+.5,z:d+.5}}lineClear(t,e,n,i,s=.3){let o=n-t,a=i-e,c=Math.hypot(o,a);if(c<1e-4)return!0;let l=o/c,h=a/c,d=-h*s,u=l*s,{W:f}=this,M=this.h[Math.floor(e)*f+Math.floor(t)];for(let y=0;y<=c;y+=.3){let m=t+l*y,p=e+h*y,w=Math.floor(m),b=Math.floor(p);if(!this.isWalk(w,b))return!1;let v=this.h[b*f+w];if(Math.abs(v-M)>zn)return!1;M=v;for(let I of[1,-1]){let C=Math.floor(m+d*I),P=Math.floor(p+u*I);if(!this.isWalk(C,P)||Math.abs(this.h[P*f+C]-v)>zn)return!1}}return!0}};var dd=["MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWW","MMMMMMMMMGGGMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWWW","MMMMMMMMGGGGGMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWWWWW","MMMMMMMGGGGGGGMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWWWWWWW","MMMMMMMGGGGGGGGGMMRRMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWRRRRRWWWW","MMMMMMGGGGGGGGGGGRRRRMMMMMMMMMMMMMGGGGGGMMMMMMMMMMMMMMWWWWWWWWWWWWWWWWWRRRRWWWWW","MMMMMRGGGGGGGGGGGGRRRRMMMMMMMMMMMGGGGGGGGGMMMMMMMMMMMWWWWWWWWWWWWWWWWBBBBBBBWWWW","MMMMRRGGGGGGGGGGGGGRRRMMMMMMMMMMMGGGGGGGGGGMMMMMMMMMWWWWWWWWWWWWWWBBBBBBBBBBWWWW","MMMRRRGGGGGGGGGGGGGGRRGGMMMMMMMMGGGGGGGGGGGGMMMMMMWWWWWWWWWWWWWBBBBBBBBBBBBBWWWW","MMMRRGGGGGGGGGGGGGGGGGGGGGMMMMMMGGGGMMMGGGGGGGMMWWWWRRRRRWWWWBBBBBBBBBBBBBBBWWWW","MMRRRGGGGGGGGGGGGGGGGGGGGGGMMMMGGGGMMMMMMGGGGGGWWWWRRRRRBBBBBBBBBBBBBBBBBBBBWWWW","MMMMMGGGGGGGGGGGGGGGGGGGGGGGMMMGGGGMMMMMMGGGGGGGWBBRRBBBBBBBBBBBBBBBBBBBBBBBWWWW","MMMMMMGGGGGGGGGGGGGGGMMGGGGGGMMGGGGMMMMMMMGGGBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBWWWW","MMMMMMGGGGGGGGGGGGGGMMMMGGGGGMMGGGMMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWBBWWWWW","MMMMMMGGGGGGGGGGGGGMMMMMGGGGGGGGGGMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBWWWWWWWBBBWWWWW","MMMMMMGGGGGGGGGGGGMMMMMMGGGGGGGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWWWBBBWWWWW","MMMMMMGGGGGGGGGGGGMMMMMGGGGGMMGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBRRWWWBBBWWWWW","MMMMMMGGGGGGGGGGGMMMMMGGGGGGMMGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBRRWWWBBBWWWWW","MMMMMGGGMMGGGGGGMMMMMGGGGGGMMGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRWWWBBWWWWWW","MMMMMGGMMMGGGGGMMMMMGGGGGGMMMGGGGMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRWWBBWWWWWW","MMMMGGGMMGGGGGMMMMMMGGGGGGGMGGGGMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRWWBBBWWWWW","MMMMGGGMMGGGMMMMMMMMGGGGGGGGGGGGMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRWWBBBBWWWWW","MMMGGGGMGGGMMMMMMMMMGGGGGGGGGGGMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWBBBBBWWWWW","MMGGGGGGGGGMMMMMMMMMMGGGGGGGGMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBWWWWW","MMGGGGGGGGGMMMMMMMMMMMGGGGGMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMGGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMGGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMMGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMMMGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMWBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMMMMGGGGGGGGMMMMMMMMMMMMMMMMMMMMWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBWWWWW","MMMMMMGGGGGGGMMMMMMMMMMMMMMMMMMMWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBWWWWW","MMMMMMMGGGGGGGMMMMMMMMMMMMMMMMMWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBGGGMMMMM","MMMMMMMMGGGGGGMMMMMMMMMMMMMMMMMWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWWMGGGGMMMMM","MMMMMMMMGGGGGGMMMMMMMMMMMMMMMMWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWMMGGGGMMMMM","MMMMMMMMGGGGGGMMMMMMMMMMMMMMMMWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBWWWMMMGGGGGGMMMM","MMMMMMMMMGGGGGMMMMMMMMMMMMMBBBBBWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBWWWWMMMGGGGGGGMMMM","MMMMMMMMMGGGGGMMMMMMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRRRWWWWMMMGGGGGGGGGMMM","MMMMMMMMMGGGGGMMMMMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRRRWWWWMMMGGGGGGGGGGGMM","MMMMMMMMMGGGGGMMMMMMMMMMBBBBBBBWWWWWWWWWWWWWWWWWWBBBBBBRRWWWWWWMMMGGGGGGGGGGGGRR","MMMMMMMMMGGGGGMMMMMMMMMBBBBBWWWWWWWWWWWWWWWWWWWWWWBBBBBWWWWWWWWMMGGGGGGGGGGGGGRR","MMMMMMMMMGGGGGMMMMMMWWWBBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBWWWWWWWMMMGGGGGGGGGGGGGRR","WWWMMMMMMGGGGGMMMWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWWMMMMGGGGGGGGGGGGGR","WWWWWWMBBBBBBBBWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWMMMMMMMMMGGGGGGGGGG","WWWWWWBBBBBBBBBWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWMMMMMMMMMMGGGGGGGGG","WWWWWBBBBBBBBBBBWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWMMMMMMMMMMGGGGGGMMM","WWWWBBBBBBBBBBBBWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWMMMMMMMMMMGGGGGGMMMM","WWRRBBBBBBBBBBBBWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWMMMMMMMMMMGGGGGGMMMM","WRRRBBBBBBBBBBBBWWWWWWBBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWMMMMMMMMMGGGGGGMMMMM","WRRRBBBBBBBBBBBBBWWWWBBBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBBWWWWMMGGGGGGGGGGGGGMMMMM","WRRRBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWWWWWWWWWWWWWWBBBBBBBBBWGGGGGGGGGGGGGGGGGGMMMM","WWWBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGMMMM","WWWBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGGMMM","WWWBBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGGMMM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGMMM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGGMM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBMMMMGGGGGGGGGGGGGGGMM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBMMMMMMGGGGGGGGGGGGGGMM","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBBWWWWWWWWWWWWWWWMMMMMMMMMMMMGGGGGMMGGGGGGGGM","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBWWWWWWWWWWWWWWWMMMMMMMMMMMMMGGGGMMMMMGGGGGGG","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBWWWWWWWWWWWWWMMMMMMMMMMMMMMMGGGMMMMMMMGGGGGG","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBWWWWWWWWWWWWWMMMMMMMMMMMMMMMGGGGMMMMMMMGGGGGG","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBWWWWWWWWWWWMMMMMMMMMMMMMMMMMGGGGMMMMMMGGGGGGG","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBWWWWWWWWWWWMMMMMMMMMMMMMMMMMMGGGMMMMMMMGGGGGGM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWBBBBBWWWWWWWWWWMMMMMMMMMGGGMMMMMMMGGGMMMMMMMGGGGGMM","WWWWRRRRBBBBBBBBBBBBWWWWWWWWBBBBBWWWWWWWWWWMMMMMMMMMGGGGGGMMMMMGGGGMMMMMGGGGGGMM","WWWWRRRRWBBBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWMMMMMMMMMGGGGGGGGGMMMGGGGMMMMGGGGGGRRM","WWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBMMMMMMMMMMMMMMMMMMGGGGGGGGGGGMGGGGGGMMGGGGGGRRRM","WWWWWWWWWBBBBBBBBBBBBBBBBBBGGGGGMMMMMMMMMMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGGGGGGRRRM","WWWWWWWWWWBBBBBBWWWWWWWWWMGGGGGGMMMMMMMMMMMMMMMMGGGGGGMMMGGGGGGGGGGGGGGGGGGGRRRM","WWWWWWWWWWWWWWWWWWWWWWWWMMMGGGGGGMMMMMMMMMMMMMMGGGGGGMMMMMGGGGGGGGGGGGGGGGGGGRMM","WWWWWWWWWWWWWWWWWWWWWWMMMMMMGGGGGGGGGGGGGGGGGGGGGGGGMMMMMMMGGGGGGGGGGGGGGGGGGMMM","WWWWWWWWWWWWWWWWWWWWMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGGGMMMMMMMGGGGGGGGGGGGGGGGGMMMM","WWWWWWWWWWWWWWWWWWWMMMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGGMMMMMMMMGGGGGGGGGGGGGGGMMMMM","WWWWWWWWWWWWWWWWWWMMMMMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGMMMMMMMMGGGGGGGGGGGGGGMMMMMM","WWWWWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMGGGGGGGGGGGGMMMMMMMMMGGGGGGGGGGGMMMMMMMM","WWWWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGGGGGGMMMMMMMMMMGRRRRRGMMMMMMMMMMM","WWWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGGGGRMMMMMMMMMMMRRRRRMMMMMMMMMMMM","WWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGGGRRRMMMMMMMMMMMRRRMMMMMMMMMMMMM","WWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGRRRRMMMMMMMMMMMMMMMMMMMMMMMMMMM","WWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGRRRMMMMMMMMMMMMMMMMMMMMMMMMMMMMM"],Kt={OPEN:1,TUNNEL:2,MOUNT:3,TREE:4},Bi=1.5,Yt=Math.round(80*Bi),ce=Math.round(80*Bi),Ut=r=>Math.round(r*Bi),ri=[[1,0],[-1,0],[0,1],[0,-1]],fd={A:[23,43,25,44],B:[30,60,34,61],C:[9,38,13,39],D:[41,10,47,11],E:[58,49,59,54],F:[71,32,74,33],G:[26,68,32,69]},pd={A:"Trilha do Riacho",B:"Clareira Sul",C:"Caverna Oeste",D:"Boca da Gruta",E:"T\xFAnel Leste",F:"Passagem do Oval",G:"T\xFAnel Profundo"};function md(r,t){let e=r*374761393+t*668265263|0;return e=(e^e>>13)*1274126177,((e^e>>16)>>>0)%1e4/1e4}function gd(r,t){return 1*Math.sin(r*.11+.6)*Math.cos(t*.085)+.55*Math.sin((r+t)*.13+1.3)+.35*Math.cos(r*.2-t*.17)+1.7*Math.exp(-((r-52)**2+(t-24)**2)/90)+1.3*Math.exp(-((r-9)**2+(t-56)**2)/70)-1.1*Math.exp(-((r-72)**2+(t-20)**2)/120)+1.2*Math.exp(-((r-40)**2+(t-53)**2)/60)}function Ol(){let r=new Uint8Array(Yt*ce),t=(_,A)=>A*Yt+_,e=_=>_==="B"?Kt.OPEN:_==="G"?Kt.TUNNEL:_==="M"?Kt.MOUNT:Kt.TREE,n=new Uint8Array(Yt*ce);for(let _=0;_<ce;_++)for(let A=0;A<Yt;A++){let B=dd[Math.min(79,Math.floor(_/Bi))][Math.min(79,Math.floor(A/Bi))];if(B==="R"){n[t(A,_)]=1;continue}r[t(A,_)]=e(B)}for(let _=0;_<ce;_++)for(let A=0;A<Yt;A++){if(!n[t(A,_)])continue;let B=[0,0,0,0,0];for(let G=-2;G<=2;G++)for(let U=-2;U<=2;U++){let L=A+U,H=_+G;L<0||H<0||L>=Yt||H>=ce||n[t(L,H)]||B[r[t(L,H)]]++}r[t(A,_)]=B[Kt.TUNNEL]>B[Kt.OPEN]?Kt.TUNNEL:B[Kt.OPEN]+B[Kt.TUNNEL]>0?Kt.OPEN:Kt.TREE}{let _=r.slice();for(let A=1;A<ce-1;A++)for(let B=1;B<Yt-1;B++){if(_[t(B,A)]<=Kt.TUNNEL)continue;let G=0,U=0;for(let[L,H]of ri){let N=_[t(B+L,A+H)];N===Kt.OPEN?G++:N===Kt.TUNNEL&&U++}G+U>0&&(r[t(B,A)]=U>G?Kt.TUNNEL:Kt.OPEN)}}for(let _=0;_<Yt;_++)for(let[A,B]of[[_,0],[_,ce-1],[0,_],[Yt-1,_]])r[t(A,B)]<=Kt.TUNNEL&&(r[t(A,B)]=Kt.MOUNT);let i=(_,A)=>_>=0&&A>=0&&_<Yt&&A<ce&&r[t(_,A)]<=Kt.TUNNEL,s=new Float32Array(Yt*ce);for(let _=0;_<ce;_++)for(let A=0;A<Yt;A++)s[t(A,_)]=gd((A+.5)/Bi,(_+.5)/Bi)*1.3;for(let _=0;_<40;_++){let A=!1;for(let B=0;B<ce;B++)for(let G=0;G<Yt;G++)for(let[U,L]of[[1,0],[0,1]]){let H=G+U,N=B+L;if(H>=Yt||N>=ce)continue;let K=t(G,B),tt=t(H,N),it=s[tt]-s[K],yt=.22;if(Math.abs(it)>yt){let Wt=(Math.abs(it)-yt)/2*Math.sign(it);s[K]+=Wt,s[tt]-=Wt,A=!0}}if(!A)break}let o=[];for(let _=0;_<ce;_++){let A=[];for(let B=0;B<Yt;B++)A.push(i(B,_)?".":"#");o.push(A)}for(let[_,[A,B,G,U]]of Object.entries(fd)){let L=Ut(A)-1,H=Ut(B)-1,N=Ut(G+1)+0,K=Ut(U+1)+0;for(let tt=H;tt<=K;tt++)for(let it=L;it<=N;it++)i(it,tt)&&(o[tt][it]=_)}let a=new Uint8Array(Yt*ce),c=[];for(let _=0;_<ce;_++)for(let A=0;A<Yt;A++){if(!n[t(A,_)]||a[t(A,_)])continue;let B=[[A,_]],G=[];for(a[t(A,_)]=1;B.length;){let[K,tt]=B.pop();G.push([K,tt]);for(let it=-1;it<=1;it++)for(let yt=-1;yt<=1;yt++){let Wt=K+yt,Z=tt+it;Wt<0||Z<0||Wt>=Yt||Z>=ce||!n[t(Wt,Z)]||a[t(Wt,Z)]||(a[t(Wt,Z)]=1,B.push([Wt,Z]))}}let U=0,L=0;for(let[K,tt]of G)U+=K,L+=tt;U/=G.length,L/=G.length;let H=null,N=1e9;for(let[K,tt]of G){if(!i(K,tt)||o[tt][K]!=="."||K<2||tt<2||K>Yt-3||tt>ce-3)continue;let it=(K-U)**2+(tt-L)**2;it<N&&(N=it,H=[K,tt])}H&&c.push({x:H[0]+.5,z:H[1]+.5,size:G.length})}let l=new Set,h=(_,A)=>{for(let B=-2;B<=2;B++)for(let G=-2;G<=2;G++)if(l.has(_+G+","+(A+B)))return!0;return!1},d=(_,A)=>c.some(B=>Math.hypot(B.x-_-.5,B.z-A-.5)<5),u=_=>_>="A"&&_<="G",f=(_,A)=>{var B;for(let G=-2;G<=2;G++)for(let U=-2;U<=2;U++){let L=(B=o[A+G])==null?void 0:B[_+U];if(L&&u(L))return!0}return!1},M=(_,A,B)=>{for(let G=0;G<14;G++)for(let U=-G;U<=G;U++)for(let L=-G;L<=G;L++){if(Math.max(Math.abs(L),Math.abs(U))!==G)continue;let H=_+L,N=A+U;if(!(H<3||N<3||H>Yt-4||N>ce-4)&&B(H,N))return[H,N]}throw new Error("sem lugar para "+_+","+A)},y=(_,A)=>ri.reduce((B,[G,U])=>B+(o[A+U][_+G]==="."?1:0),0),m=(_,A)=>ri.reduce((B,[G,U])=>B+(o[A+U][_+G]==="#"?1:0),0),p=(_,A,B)=>{let[G,U]=M(A,B,(L,H)=>o[H][L]==="#"&&y(L,H)===1&&!h(L,H)&&!d(L,H)&&!f(L,H)&&ri.every(([N,K])=>!(o[H+K][L+N]==="."&&ri.every(([it,yt])=>{var Wt;return((Wt=o[H+K+yt])==null?void 0:Wt[L+N+it])!=="#"||!0})&&y(L+N,H+K)<3)));o[U][G]=_,l.add(G+","+U)},w=(_,A,B)=>{let[G,U]=M(A,B,(L,H)=>o[H][L]==="."&&m(L,H)>=1&&y(L,H)>=2&&!h(L,H)&&!d(L,H)&&!f(L,H)&&ri.every(([N,K])=>o[H+K][L+N]!=="."||y(L+N,H+K)>=2));o[U][G]=_,l.add(G+","+U)};p("1",Ut(3),Ut(56)),p("2",Ut(16),Ut(54)),p("9",Ut(15),Ut(60)),w("z",Ut(5),Ut(60)),w("b",Ut(14),Ut(50)),p("3",Ut(30),Ut(36)),p("4",Ut(48),Ut(13)),p("5",Ut(63),Ut(36)),w("u",Ut(40),Ut(31)),w("b",Ut(60),Ut(26)),w("k",Ut(52),Ut(44)),w("k",Ut(70),Ut(12)),p("6",Ut(10),Ut(15)),w("x",Ut(37),Ut(8)),w("b",Ut(28),Ut(15)),p("7",Ut(70),Ut(60)),p("8",Ut(73),Ut(70)),w("y",Ut(55),Ut(72)),w("b",Ut(66),Ut(52)),w("k",Ut(62),Ut(70)),o[Ut(56)][Ut(8)]="S";let b=Zo(o,Yt,ce,{h:s,lamps:[]});b.kind="forest",b.name="Floresta Sombria",b.smooth=!0,b.cellKind=r;for(let _ of Object.values(b.doors)){_.name=pd[_.letter];let A=99,B=-99;for(let G of _.cells)A=Math.min(A,s[t(G.x,G.z)]),B=Math.max(B,s[t(G.x,G.z)]);_.base=A-.4,_.top=B+4.2}let v=new Int16Array(Yt*ce).fill(-1),I=new Int16Array(Yt*ce).fill(-1),C=(_,A,B)=>{let G=[];for(let U=0;U<Yt*ce;U++)_(U)&&(A[U]=0,G.push(U));for(let U=0;U<G.length;U++){let L=G[U],H=L%Yt,N=L/Yt|0;for(let[K,tt]of ri){let it=H+K,yt=N+tt;if(it<0||yt<0||it>=Yt||yt>=ce)continue;let Wt=t(it,yt);A[Wt]>=0||!B(Wt)||(A[Wt]=A[L]+1,G.push(Wt))}}};C(_=>r[_]<=Kt.TUNNEL,v,()=>!0),C(_=>r[_]===Kt.OPEN,I,_=>r[_]!==Kt.OPEN),b.depthWalk=v,b.depthSky=I;let P=new Float32Array(Yt*ce),T=new Float32Array(Yt*ce),g=new Float32Array(Yt*ce);for(let _=0;_<Yt*ce;_++){let A=_%Yt,B=_/Yt|0,G=md(A,B),U=Math.max(0,I[_]);g[_]=s[_]+5.5+Math.min(U,8)*1.15+Math.round(G*3)*.5,r[_]===Kt.TUNNEL&&(T[_]=s[_]+4.4);let L=o[B][A];r[_]===Kt.MOUNT?P[_]=g[_]:r[_]===Kt.TREE&&(P[_]=s[_]+4.6),L>="A"&&L<="G"&&(P[_]=s[_]+4.2),L>="1"&&L<="9"&&(P[_]=s[_]+3.4)}b.wt=P,b.roof=T,b.mtop=g,b.hAtF=(_,A)=>{let B=Math.max(0,Math.min(Yt-1.001,_-.5)),G=Math.max(0,Math.min(ce-1.001,A-.5)),U=Math.floor(B),L=Math.floor(G),H=B-U,N=G-L,K=s[L*Yt+U],tt=s[L*Yt+U+1],it=s[(L+1)*Yt+U],yt=s[(L+1)*Yt+U+1];return K+(tt-K)*H+(it-K)*N+(K-tt-it+yt)*H*N};for(let _ of c){let A=b.zoneAt(Math.floor(_.x),Math.floor(_.z));b.windows.push({id:b.windows.length,kind:"spawn",cells:[],n:{x:0,z:1},t:{x:-1,z:0},cx:_.x,cz:_.z,width:3,zone:A,boards:6,attackers:0,fh:b.hAtF(_.x,_.z)})}b.spawns=c;let x=[];for(let _=6;_<ce-4;_+=4)for(let A=6;A<Yt-4;A+=4){if(!i(A,_)||o[_][A]!=="."||m(A,_)<0||!ri.some(([U,L])=>o[_+L][A+U]==="#")||x.some(U=>Math.hypot(U.x-A,U.z-_)<12))continue;let B=r[t(A,_)]===Kt.TUNNEL,G=s[t(A,_)];x.push({x:A+.5,y:G+(B?3:3.1),z:_+.5,color:B?16753752:11127039,i:B?1.5:1.35,d:26,pole:G,tunnel:B})}for(let _ of c)x.push({x:_.x,y:b.hAtF(_.x,_.z)+.6,z:_.z,color:8257434,i:.8,d:11,pole:null,tunnel:!1});return b.lamps=x,b}function Md(r){return function(){r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var kn=(r,t,e)=>Math.max(t,Math.min(e,r));function zl(){return{moveX:0,moveZ:0,lookX:0,lookY:0,fire:!1,aim:!1,sprint:!1,interactHeld:!1,autoFire:!1,aimAssist:!1,pressed:{reload:!1,swap:!1,grenade:!1,melee:!1,interact:!1}}}var Os=class{constructor(t={}){this.rand=Md(t.seed??Date.now()&2147483647),this.quality=t.quality||"medium",this.maxAlive=Ns[this.quality].maxAlive,this.map=t.map==="floresta"?Ol():Fl(),this.events=[],this.time=0,this.round=0,this.state="playing",this.zombies=[],this.nextZid=1,this.grenadesActive=[],this.projectiles=[],this.victoryReached=!1,this.stats={kills:0,headshots:0,shots:0,hits:0,pointsEarned:0,repairs:0},this.spawn={total:0,spawned:0,killed:0,timer:0,inter:3,active:!1};let e=this.map;for(let o of e.boxLocs)e.g[o.z][o.x]=".";let n=e.boxLocs.filter(o=>e.zoneAt(o.x,o.z)!==void 0),i=e.boxLocs.filter(o=>Math.hypot(o.cx-e.start.x,o.cz-e.start.z)<40),s=i[Math.floor(this.rand()*i.length)]||n[0];this.box={loc:e.boxLocs.indexOf(s),state:"closed",t:0,weapon:null,display:null,uses:0,teddy:!1,spinDur:4,readyDur:9,cycleT:0},e.g[s.z][s.x]="b",this.nav=new yr(e),this.zoneActive=new Uint8Array(e.zoneCount),this.recomputeZones(),this.player={x:e.start.x,z:e.start.z,y:0,vy:0,yaw:Math.PI,pitch:0,hp:ze.maxHp,maxHp:ze.maxHp,points:500,weapons:[{id:"m1911",mag:Ae.m1911.mag,reserve:Ae.m1911.reserve,nextShot:0},null],cur:0,grenades:2,perks:{jug:!1,speed:!1,dtap:!1,qr:!1},qrUsed:0,reload:null,triggerHeld:!1,lastHurt:-99,ads:0,sprinting:!1,moving:!1,invuln:0,meleeCool:0,grenadeCool:0,stepDist:0,repairT:0,prompt:null,emptyClicked:!1,swapT:0},e.smooth&&(this.player.y=e.hAtF(e.start.x,e.start.z)),this.nav.update(this.player.x,this.player.z)}emit(t,e={}){e.type=t,this.events.push(e)}drainEvents(){let t=this.events;return this.events=[],t}cellChar(t,e){let n=this.map;return t<0||t>=n.W||e<0||e>=n.H?" ":n.g[e][t]}solidAt(t,e){return Mr(this.cellChar(t,e))}topOf(t,e,n){return t==="#"||$i(t)||mn(t)?this.map.wt&&n!==void 0?this.map.wt[n]:4.5:t===" "?0:e+Nl(t)}blocksAt(t,e,n){let i=this.map;if(t<0||t>=i.W||e<0||e>=i.H)return n<0;let s=i.g[e][t],o=i.h[e*i.W+t];return s==="w"?n<o+.9||n>o+2.4:n<this.topOf(s,o,e*i.W+t)}ceilAt(t,e){let n=this.map;if(n.roof){let i=Math.floor(t),s=Math.floor(e);if(i<0||s<0||i>=n.W||s>=n.H)return 60;let o=n.roof[s*n.W+i];return o>0?o:60}for(let i of this.map.ceilings)if(t>=i.x0&&t<i.x1&&e>=i.z0&&e<i.z1)return i.y;return 4.6}groundAt(t,e,n,i=.2){let s=this.map,o=s.W;if(s.smooth)return s.hAtF(t,e);let a=-1/0,c=Math.floor(t-i),l=Math.floor(t+i),h=Math.floor(e-i),d=Math.floor(e+i);for(let u=h;u<=d;u++)for(let f=c;f<=l;f++){if(f<0||f>=o||u<0||u>=s.H||this.solidAt(f,u))continue;let M=s.h[u*o+f];M>n+zn+.01||M>a&&(a=M)}return a===-1/0?n:a}updateVertical(t,e){let n=this.groundAt(t.x,t.z,t.y);t.y<n?(t.y=Math.min(n,t.y+14*e),t.vy=0):t.y>n+1e-4?t.vy===0&&t.y-n<=.5?t.y=Math.max(n,t.y-8*e):(t.vy-=22*e,t.y+=t.vy*e,t.y<=n&&(t.vy<-5&&this.emit("land"),t.y=n,t.vy=0)):(t.y=n,t.vy=0)}followGround(t,e){let n=this.groundAt(t.x,t.z,t.y,.2),i=n-t.y;Math.abs(i)>.7?t.y=n:t.y+=kn(i,-9*e,9*e)}resolveWalls(t,e,n=1/0){let i=this.map,s=i.W,o=t.y||0;for(let a=0;a<3;a++){let c=Math.floor(t.x-e),l=Math.floor(t.x+e),h=Math.floor(t.z-e),d=Math.floor(t.z+e);for(let u=h;u<=d;u++)for(let f=c;f<=l;f++){let M=this.solidAt(f,u);if(!M){let v=i.h[u*s+f];M=v>o+zn+.01||v<o-n-.01}if(!M)continue;let y=kn(t.x,f,f+1),m=kn(t.z,u,u+1),p=t.x-y,w=t.z-m,b=p*p+w*w;if(!(b>=e*e))if(b>1e-8){let v=Math.sqrt(b),I=e-v;t.x+=p/v*I,t.z+=w/v*I}else{let v=t.x-f,I=f+1-t.x,C=t.z-u,P=u+1-t.z,T=Math.min(v,I,C,P);T===v?t.x=f-e:T===I?t.x=f+1+e:T===C?t.z=u-e:t.z=u+1+e}}}}recomputeZones(){let t=this.map;this.zoneActive.fill(0);let e=[t.startZone];for(this.zoneActive[t.startZone]=1;e.length;){let n=e.pop();for(let i of Object.values(t.doors))if(i.open&&i.zones.includes(n))for(let s of i.zones)this.zoneActive[s]||(this.zoneActive[s]=1,e.push(s))}}curSlot(){return this.player.weapons[this.player.cur]}curDef(){return Ae[this.curSlot().id]}forward(){let t=this.player,e=Math.cos(t.pitch);return{x:-Math.sin(t.yaw)*e,y:Math.sin(t.pitch),z:-Math.cos(t.yaw)*e}}rayWall(t,e,n,i,s,o,a){for(let l=.12;l<=a;l+=.12){let h=t+i*l,d=e+s*l,u=n+o*l;if(d>this.ceilAt(h,u)||this.blocksAt(Math.floor(h),Math.floor(u),d))return l}return 1/0}rayZombies(t,e,n,i,s,o,a,c){let l=null,h=.38+(c?.12:0),d=.22+(c?.08:0);for(let u of this.zombies){if(u.state==="dead"||u.state==="rise")continue;let f=u.x-t,M=u.z-n;if(f*f+M*M>(a+2)*(a+2))continue;let y=u.y+1.62+(u.yOff||0),m=t-u.x,p=e-y,w=n-u.z,b=m*i+p*s+w*o,v=m*m+p*p+w*w-d*d,I=b*b-v,C=1/0;if(I>=0){let _=-b-Math.sqrt(I);_>0&&_<=a&&(C=_)}let P=i*i+o*o,T=1/0;if(P>1e-6){let _=(t-u.x)*i+(n-u.z)*o,A=(t-u.x)*(t-u.x)+(n-u.z)*(n-u.z)-h*h,B=_*_-P*A;if(B>=0){let G=(-_-Math.sqrt(B))/P;if(G>0&&G<=a){let U=e+s*G-(u.yOff||0)-u.y;U>=0&&U<=1.85&&(T=G)}}}let g=Math.min(C,T);if(g===1/0)continue;let x=C<=T+.25;(!l||g<l.t)&&(l={z:u,t:x?C:T,head:x})}return l}aimTarget(t=!0){let e=this.player,n=this.forward(),i=e.y+ze.eyeHeight,s=this.rayWall(e.x,i,e.z,n.x,n.y,n.z,60);return!!this.rayZombies(e.x,i,e.z,n.x,n.y,n.z,Math.min(s,60),t)}startReload(){let t=this.player,e=this.curSlot(),n=Ae[e.id];if(t.reload||e.mag>=n.mag||e.reserve<=0)return!1;let i=n.reload*(t.perks.speed?.5:1);return t.reload={t:0,dur:i},this.emit("reloadStart",{weapon:e.id,dur:i}),!0}finishReload(){let t=this.player,e=this.curSlot(),i=Ae[e.id].mag-e.mag,s=Math.min(i,e.reserve);e.mag+=s,e.reserve-=s,t.reload=null,this.emit("reloadEnd",{weapon:e.id})}shoot(){let t=this.player,e=this.curSlot(),n=Ae[e.id];e.mag--,e.nextShot=this.time+n.interval*(t.perks.dtap?.66:1),this.stats.shots++;let i=t.x,s=t.y+ze.eyeHeight,o=t.z,a=this.forward(),c=Math.cos(t.yaw),l=-Math.sin(t.yaw),h=-l*a.y,d=l*a.x-c*a.z,u=c*a.y,f=t.moving?1.6:1,M=(n.spread+(n.ads-n.spread)*t.ads)*f;if(this.emit("shot",{weapon:e.id,snd:n.snd,kick:n.kick*(1-t.ads*.5),pellets:n.pellets,x:i,z:o}),t.pitch=kn(t.pitch+n.kick*.22*(1-t.ads*.4),-1.45,1.45),n.projectile){let w=this.spreadDir(a,c,l,h,d,u,M);this.projectiles.push({x:i+w.x*.6+c*.2,y:s-.15+w.y*.6,z:o+w.z*.6+l*.2,vx:w.x*n.speed,vy:w.y*n.speed,vz:w.z*n.speed,life:2.2,def:n});return}let y=new Map,m=[],p=!!this.assistActive;for(let w=0;w<n.pellets;w++){let b=this.spreadDir(a,c,l,h,d,u,M),v=this.rayWall(i,s,o,b.x,b.y,b.z,n.range),I=this.rayZombies(i,s,o,b.x,b.y,b.z,Math.min(v,n.range),p),C=Math.min(v,n.range);if(I){C=I.t;let P=I.t,T=n.falloff,g=P<=T[0]?1:P>=T[1]?.4:1-.6*(P-T[0])/(T[1]-T[0]),x=n.dmg*g*(I.head?n.headMul:1),_=i+b.x*I.t,A=s+b.y*I.t,B=o+b.z*I.t,G=this.damageZombie(I.z,x,"bullet",I.head,{x:_,y:A,z:B});G||y.set(I.z.id,!0),this.stats.hits++,this.emit("hitmarker",{head:I.head,kill:G})}else v!==1/0&&v<=n.range&&this.emit("impact",{x:i+b.x*v,y:s+b.y*v,z:o+b.z*v,nx:-b.x,ny:-b.y,nz:-b.z});m.push([i+b.x*C,s+b.y*C,o+b.z*C])}y.size&&this.addPoints(si.hit*y.size),this.emit("tracers",{from:[i,s,o],ends:m})}spreadDir(t,e,n,i,s,o,a){let c=this.rand()*Math.PI*2,l=a*Math.sqrt(this.rand()),h=Math.cos(c)*l,d=Math.sin(c)*l,u=t.x+e*h+i*d,f=t.y+s*d,M=t.z+n*h+o*d,y=Math.hypot(u,f,M);return{x:u/y,y:f/y,z:M/y}}addPoints(t){this.player.points+=t,t>0&&(this.stats.pointsEarned+=t),this.emit("points",{n:t})}damageZombie(t,e,n,i,s){return t.state==="dead"?!1:(t.hp-=e,t.hitFlash=.1,this.emit("zhit",{id:t.id,x:s?s.x:t.x,y:s?s.y:t.y+1.2,z:s?s.z:t.z,head:i,kind:n}),t.hp<=0?(this.killZombie(t,n,i),!0):(n!=="explosive"&&(t.stagger=.2),!1))}killZombie(t,e,n){t.win&&(t.state==="toWin"||t.state==="tear"||t.state==="climb")&&(t.win.attackers=Math.max(0,t.win.attackers-1)),t.state="dead",t.deadT=0,t.deathDir=e==="explosive"?1:0,this.spawn.killed++,this.stats.kills++;let i=si.kill;e==="melee"?i=si.melee:e==="explosive"?i=si.explosive:n&&(i=si.head,this.stats.headshots++),this.addPoints(i),this.emit("kill",{id:t.id,x:t.x,y:t.y,z:t.z,head:n,kind:e,pts:i})}hurt(t,e,n){let i=this.player;if(!(i.invuln>0||this.state!=="playing")&&(i.hp-=t,i.lastHurt=this.time,this.emit("hurt",{dmg:t,sx:e,sz:n}),i.hp<=0))if(i.perks.qr){i.perks.qr=!1,i.qrUsed++,i.hp=i.maxHp*.6,i.invuln=2.5;for(let s of this.zombies){if(s.state==="dead")continue;let o=s.x-i.x,a=s.z-i.z,c=Math.hypot(o,a)||1;c<6&&(s.x+=o/c*3,s.z+=a/c*3,this.resolveWalls(s,.3,zn),s.stagger=1.2)}this.emit("revive")}else i.hp=0,this.state="dead",this.emit("gameOver",{round:this.round})}updatePlayer(t,e){let n=this.player;n.yaw+=e.lookX,n.pitch=kn(n.pitch+e.lookY,-1.45,1.45),e.lookX=0,e.lookY=0,n.invuln=Math.max(0,n.invuln-t),n.meleeCool=Math.max(0,n.meleeCool-t),n.grenadeCool=Math.max(0,n.grenadeCool-t);let i=e.moveX,s=e.moveZ,o=Math.hypot(i,s);o>1&&(i/=o,s/=o),n.moving=o>.15;let a=this.curSlot();n.sprinting=e.sprint&&s>.3&&!e.aim&&!n.reload&&!(e.fire&&a.mag>0);let c=e.aim&&!n.sprinting&&!n.reload?1:0;n.ads+=(c-n.ads)*Math.min(1,t*12);let l=n.sprinting?ze.sprint:ze.walk;l*=1-n.ads*(1-ze.adsMul);let h=-Math.sin(n.yaw),d=-Math.cos(n.yaw),u=Math.cos(n.yaw),f=-Math.sin(n.yaw),M=(h*s+u*i)*l,y=(d*s+f*i)*l,m=2;for(let v=0;v<m;v++)n.x+=M*t/m,n.z+=y*t/m,this.resolveWalls(n,ze.radius),this.pushOutOfZombies(n),this.updateVertical(n,t/m);let p=Math.hypot(M,y)*t;n.stepDist+=p;let w=n.sprinting?1.9:1.3;n.stepDist>w&&(n.stepDist=0,this.emit("step",{sprint:n.sprinting}));let b=n.perks.qr?ze.regenDelay*.5:ze.regenDelay;this.time-n.lastHurt>b&&n.hp<n.maxHp&&(n.hp=Math.min(n.maxHp,n.hp+ze.regenRate*t)),this.nav.update(n.x,n.z)}pushOutOfZombies(t){for(let e of this.zombies){if(e.state==="dead"||e.state==="toWin"||e.state==="tear"||e.state==="rise"||Math.abs(e.y-t.y)>1)continue;let n=t.x-e.x,i=t.z-e.z,s=Math.hypot(n,i),o=ze.radius+.3;s<o&&s>1e-4&&(t.x+=n/s*(o-s),t.z+=i/s*(o-s),this.resolveWalls(t,ze.radius))}}updateWeapon(t,e){let n=this.player,i=this.curSlot(),s=Ae[i.id];n.swapT=Math.max(0,n.swapT-t),e.pressed.swap&&n.weapons[1]&&!n.reload?(n.cur=1-n.cur,n.swapT=.35,i=this.curSlot(),s=Ae[i.id],i.nextShot=Math.max(i.nextShot,this.time+.3),this.emit("swap",{weapon:i.id})):e.pressed.swap&&n.weapons[1]&&n.reload&&(n.reload=null,n.cur=1-n.cur,n.swapT=.35,i=this.curSlot(),s=Ae[i.id],this.emit("swap",{weapon:i.id})),e.pressed.reload&&this.startReload(),n.reload&&(n.reload.t+=t,n.reload.t>=n.reload.dur&&this.finishReload());let o=e.fire&&!n.sprinting;this.assistActive=!!e.aimAssist,o&&!n.reload&&this.time>=i.nextShot&&n.swapT<=0&&(i.mag>0?(s.auto||!n.triggerHeld||e.autoFire)&&(this.shoot(),n.emptyClicked=!1):i.reserve>0?this.startReload():n.emptyClicked||(this.emit("empty"),n.emptyClicked=!0)),e.fire||(n.emptyClicked=!1),n.triggerHeld=e.fire,i.mag===0&&i.reserve>0&&!n.reload&&!e.fire&&this.startReload()}melee(){let t=this.player;if(t.meleeCool>0||t.reload)return;t.meleeCool=.55;let e=-Math.sin(t.yaw),n=-Math.cos(t.yaw),i=null,s=1.9;for(let o of this.zombies){if(o.state==="dead")continue;let a=o.x-t.x,c=o.z-t.z,l=Math.hypot(a,c);l>s||Math.abs(o.y-t.y)>1.2||(a*e+c*n)/(l||1)<.45||(i=o,s=l)}if(this.emit("melee",{hit:!!i}),i){let o=this.damageZombie(i,150,"melee",!1,{x:i.x,y:i.y+1.2,z:i.z});o||(this.addPoints(si.hit),i.stagger=.5),this.emit("hitmarker",{head:!1,kill:o})}}throwGrenade(){let t=this.player;if(t.grenades<=0||t.grenadeCool>0)return;t.grenades--,t.grenadeCool=.9;let e=this.forward();this.grenadesActive.push({x:t.x+e.x*.5,y:t.y+ze.eyeHeight-.15,z:t.z+e.z*.5,vx:e.x*13,vy:e.y*13+3.2,vz:e.z*13,t:0}),this.emit("grenadeThrow")}updateGrenades(t){for(let n of this.grenadesActive){n.t+=t,n.vy-=15*t;let i=n.x+n.vx*t,s=n.z+n.vz*t;this.blocksAt(Math.floor(i),Math.floor(n.z),n.y)?n.vx*=-.4:n.x=i,this.blocksAt(Math.floor(n.x),Math.floor(s),n.y)?n.vz*=-.4:n.z=s,n.y+=n.vy*t;let o=Math.floor(n.x),a=Math.floor(n.z),c=this.map,l=0;if(o>=0&&o<c.W&&a>=0&&a<c.H){let d=c.g[a][o],u=c.h[a*c.W+o];l=d==="#"||d==="w"||$i(d)||mn(d)?u:this.topOf(d,u),c.smooth&&l===u&&(l=c.hAtF(n.x,n.z))}n.y<l+.1&&(n.y=l+.1,n.vy=-n.vy*.35,n.vx*=.72,n.vz*=.72,Math.abs(n.vy)<.6&&(n.vy=0));let h=this.ceilAt(n.x,n.z)-.4;n.y>h&&(n.y=h,n.vy=-Math.abs(n.vy)*.3)}let e=[];for(let n of this.grenadesActive){if(n.t<2.3){e.push(n);continue}this.explode(n.x,n.y,n.z,6.5,1400,"explosive",!0)}this.grenadesActive=e}explode(t,e,n,i,s,o,a){this.emit("explosion",{x:t,y:e,z:n,radius:i,kind:o});for(let c of this.zombies){if(c.state==="dead")continue;let l=Math.hypot(c.x-t,c.z-n);if(l>i||Math.abs(c.y+1-e)>2.6)continue;let h=s*(1-l/i*.75);this.damageZombie(c,h,o==="ray"?"bullet":"explosive",!1,{x:c.x,y:c.y+1.2,z:c.z})}if(a){let c=this.player,l=Math.hypot(c.x-t,c.z-n);l<i*.7&&Math.abs(c.y+1-e)<2.6&&this.hurt(Math.round(70*(1-l/(i*.7)))+10,t,n)}}updateProjectiles(t){let e=[];for(let n of this.projectiles){n.life-=t;let i=3,s=n.life<=0;for(let o=0;o<i&&!s;o++)if(n.x+=n.vx*t/i,n.y+=n.vy*t/i,n.z+=n.vz*t/i,(n.y>this.ceilAt(n.x,n.z)||this.blocksAt(Math.floor(n.x),Math.floor(n.z),n.y))&&(s=!0),!s)for(let a of this.zombies){if(a.state==="dead")continue;let c=a.x-n.x,l=a.z-n.z;if(c*c+l*l<.5*.5&&n.y>a.y&&n.y<a.y+1.9){s=!0;break}}s?this.explode(n.x,n.y,n.z,n.def.splash,n.def.dmg,"ray",!1):e.push(n)}this.projectiles=e}hasWeapon(t){return this.player.weapons.some(e=>e&&e.id===t)}weaponSlotOf(t){return this.player.weapons.findIndex(e=>e&&e.id===t)}sideOk(t,e,n,i,s){return(t-n)*s.x+(e-i)*s.z>0}computePrompt(){let t=this.player,e=this.map,n=null,i=1/0,s=(a,c)=>{a<i&&(i=a,n=c)};for(let a of Object.values(e.doors)){if(a.open)continue;let c=a.rect,l=Math.max(c.x0-t.x,0,t.x-c.x1),h=Math.max(c.z0-t.z,0,t.z-c.z1),d=Math.hypot(l,h);d<1.7&&Math.abs(t.y-a.base)<1.3&&s(d,{type:"door",door:a,cost:a.price,text:`Abrir porta: ${a.name}`,hold:!1})}for(let a of e.wallbuys){let c=Math.hypot(t.x-a.px,t.z-a.pz);if(!(c>1.7||Math.abs(t.y-a.fh)>1.3||!this.sideOk(t.x,t.z,a.x+.5,a.z+.5,a.face)))if(a.grenades){let l=t.grenades>=Us;s(c,{type:"grenades",cost:Ll,text:l?"Granadas cheias":"Comprar granada",disabled:l})}else{let l=Ae[a.weapon];if(this.hasWeapon(a.weapon)){let h=t.weapons[this.weaponSlotOf(a.weapon)],d=h.reserve>=l.reserve&&h.mag>=l.mag;s(c,{type:"ammo",weapon:a.weapon,cost:l.ammoPrice,text:d?`${l.name}: muni\xE7\xE3o cheia`:`Comprar muni\xE7\xE3o: ${l.name}`,disabled:d})}else s(c,{type:"weapon",weapon:a.weapon,cost:l.price,text:`Comprar ${l.name}`})}}for(let a of e.perks){let c=Math.hypot(t.x-a.cx,t.z-a.cz);if(c>1.9||Math.abs(t.y-a.fh)>1.3||!this.sideOk(t.x,t.z,a.cx,a.cz,a.face))continue;let l=bn[a.perk];t.perks[a.perk]?s(c,{type:"perk",perk:a.perk,cost:0,text:`${l.name} ativo`,disabled:!0,noCost:!0}):s(c,{type:"perk",perk:a.perk,cost:l.cost,text:`Comprar ${l.name}`})}for(let a of e.crates){let c=Math.hypot(t.x-a.cx,t.z-a.cz);if(c>1.9||Math.abs(t.y-a.fh)>1.3||!this.sideOk(t.x,t.z,a.cx,a.cz,a.face))continue;let l=this.curDef(),h=this.curSlot(),d=h.reserve>=l.reserve&&h.mag>=l.mag;s(c,{type:"crate",cost:l.ammoPrice,text:d?`${l.name}: muni\xE7\xE3o cheia`:`Caixa de muni\xE7\xE3o: ${l.name}`,disabled:d})}let o=e.boxLocs[this.box.loc];{let a=Math.hypot(t.x-o.cx,t.z-o.cz);a<2.1&&Math.abs(t.y-o.fh)<1.3&&this.sideOk(t.x,t.z,o.cx,o.cz,o.face)&&(this.box.state==="closed"&&this.zoneActive[o.zone]?s(a,{type:"box",cost:qo,text:"Ba\xFA Sinistro"}):this.box.state==="ready"&&s(a,{type:"boxTake",cost:0,noCost:!0,text:`Pegar ${Ae[this.box.weapon].name}`}))}for(let a of e.windows){if(a.boards>=6||a.attackers>0)continue;let c=a.cx-a.n.x*1,l=a.cz-a.n.z*1,h=Math.hypot(t.x-c,t.z-l);h<1.4+a.width*.4&&Math.abs(t.y-a.fh)<1.3&&this.sideOk(t.x,t.z,a.cx,a.cz,{x:-a.n.x,z:-a.n.z})&&s(h-.5,{type:"repair",win:a,cost:0,noCost:!0,text:"Segure para reparar a barricada",hold:!0})}return n}buy(t){let e=this.player;if(!t||t.disabled){t&&t.disabled&&this.emit("denied",{reason:t.text});return}if(t.cost>e.points){this.emit("denied",{reason:"Pontos insuficientes"});return}switch(t.type){case"door":{e.points-=t.cost,this.openDoor(t.door);break}case"weapon":{e.points-=t.cost,this.giveWeapon(t.weapon,!1),this.emit("buy",{what:"weapon",weapon:t.weapon});break}case"ammo":case"crate":{e.points-=t.cost;let n=t.type==="ammo"?e.weapons[this.weaponSlotOf(t.weapon)]:this.curSlot(),i=Ae[n.id];n.reserve=i.reserve,n.mag=i.mag,e.reload&&this.curSlot()===n&&(e.reload=null),this.emit("buy",{what:"ammo"});break}case"grenades":{e.points-=t.cost,e.grenades=Math.min(Us,e.grenades+2),this.emit("buy",{what:"grenades"});break}case"perk":{e.points-=t.cost,this.givePerk(t.perk),this.emit("perk",{perk:t.perk});break}case"box":{e.points-=t.cost,this.startBox();break}case"boxTake":{this.takeBoxWeapon();break}}this.emit("pointsChanged")}giveWeapon(t,e){let n=this.player,i=Ae[t],s={id:t,mag:i.mag,reserve:i.reserve,nextShot:this.time+.4};n.reload=null,!n.weapons[1]&&n.cur===0?(n.weapons[1]=s,n.cur=1):n.weapons[1]?n.weapons[n.cur]=s:(n.weapons[1]=s,n.cur=1),n.swapT=.4,this.emit("swap",{weapon:t})}givePerk(t){let e=this.player;e.perks[t]=!0,t==="jug"&&(e.maxHp=250,e.hp=250)}openDoor(t){t.open=!0;for(let e of t.cells)this.map.g[e.z][e.x]=".";this.nav.refresh(),this.recomputeZones(),this.emit("doorOpen",{letter:t.letter})}pickBoxWeapon(){let t=Il.filter(([i])=>!this.hasWeapon(i)),e=t.reduce((i,[,s])=>i+s,0),n=this.rand()*e;for(let[i,s]of t)if(n-=s,n<=0)return i;return t[0][0]}startBox(){let t=this.box;t.state="spinning",t.t=0,t.uses++;let e=t.uses>=3?Math.min(.55,.15+(t.uses-3)*.1):0;t.teddy=this.rand()<e,t.weapon=this.pickBoxWeapon(),t.cycleT=0,t.display=t.weapon,this.emit("boxOpen")}takeBoxWeapon(){let t=this.box;t.state==="ready"&&(this.giveWeapon(t.weapon,!0),t.state="closed",t.weapon=null,this.emit("boxTake"))}updateBox(t){let e=this.box,n=this.map;if(e.state!=="closed"){if(e.t+=t,e.state==="spinning"){if(e.cycleT-=t,e.cycleT<=0){e.cycleT=.11+e.t/e.spinDur*.18;let i=Object.keys(Ae).filter(s=>s!=="m1911");e.display=i[Math.floor(this.rand()*i.length)]}e.t>=e.spinDur&&(e.teddy?(e.state="leaving",e.t=0,this.player.points+=qo,this.emit("boxTeddy")):(e.state="ready",e.t=0,e.display=e.weapon,this.emit("boxReady",{weapon:e.weapon})))}else if(e.state==="ready")e.t>=e.readyDur&&(e.state="closed",e.weapon=null,this.emit("boxClose"));else if(e.state==="leaving"&&e.t>=3.2){let i=n.boxLocs[e.loc];n.g[i.z][i.x]=".";let s=n.boxLocs.map((a,c)=>c).filter(a=>a!==e.loc);e.loc=s[Math.floor(this.rand()*s.length)];let o=n.boxLocs[e.loc];n.g[o.z][o.x]="b",this.nav.refresh(),e.state="closed",e.t=0,e.uses=0,e.weapon=null,this.emit("boxMoved")}}}updateInteraction(t,e){let n=this.player,i=this.computePrompt();n.prompt=i,e.pressed.interact&&i&&!i.hold&&this.buy(i),e.interactHeld&&i&&i.type==="repair"?(n.repairT+=t,n.repairT>=.75&&(n.repairT=0,i.win.boards=Math.min(6,i.win.boards+1),this.stats.repairs++,this.addPoints(si.repair),this.emit("boardRepair",{win:i.win.id}))):n.repairT=0}startRound(t){this.round=t;let e=this.spawn;e.total=Dl(t),e.spawned=0,e.killed=0,e.timer=1.5,e.inter=0,e.active=!0,this.emit("roundStart",{round:t,total:e.total})}pickWindow(){let t=this.player,n=this.map.windows.filter(o=>o.zone>=0&&this.zoneActive[o.zone]);if(!n.length)return null;let i=n.map(o=>({w:o,d:Math.hypot(o.cx-t.x,o.cz-t.z)})).sort((o,a)=>o.d-a.d),s=i.filter(o=>o.d>4);return s.length||(s=i),s=s.slice(0,5),s[Math.floor(this.rand()*s.length)].w}spawnZombie(){let t=this.pickWindow();if(!t)return!1;if(t.kind==="spawn")return this.spawnRising(t);let e=this.round,n=this.rand(),i="walk",s=kn((e-5)*.12,0,.65),o=kn((e-1)*.22,0,.75);n<s?i="sprint":n<s+o*(1-s)&&(i="run");let a=i==="walk"?1.35:i==="run"?2.7:4.3,c=(this.rand()-.5)*Math.max(.4,t.width-1.1),l=t.cx+t.n.x*1.05+t.t.x*c,h=t.cz+t.n.z*1.05+t.t.z*c,d=Yo(e),u={id:this.nextZid++,x:l+t.n.x*3.2,z:h+t.n.z*3.2,y:t.fh,yaw:Math.atan2(-t.n.x,-t.n.z),hp:d,maxHp:d,speed:a*(.9+this.rand()*.2),type:i,state:"toWin",win:t,off:c,tear:{x:l,z:h},tearTimer:.5,attackCool:.5,attackT:-1,stagger:0,hitFlash:0,anim:this.rand()*10,climbT:0,deadT:0,yOff:0,groanT:2+this.rand()*5,swing:0,skin:Math.floor(this.rand()*4),outfit:Math.floor(this.rand()*6),deathDir:0};return t.attackers++,this.zombies.push(u),this.spawn.spawned++,this.emit("spawn",{id:u.id}),!0}spawnRising(t){let e=this.round,n=this.rand(),i="walk",s=kn((e-5)*.12,0,.65),o=kn((e-1)*.22,0,.75);n<s?i="sprint":n<s+o*(1-s)&&(i="run");let a=i==="walk"?1.35:i==="run"?2.7:4.3,c=this.map,l=t.cx,h=t.cz;for(let f=0;f<6;f++){let M=t.cx+(this.rand()-.5)*2.6,y=t.cz+(this.rand()-.5)*2.6;if(!this.solidAt(Math.floor(M),Math.floor(y))){l=M,h=y;break}}let d=Yo(e),u={id:this.nextZid++,x:l,z:h,y:c.hAtF(l,h),yaw:this.rand()*6.28,hp:d,maxHp:d,speed:a*(.9+this.rand()*.2),type:i,state:"rise",win:t,off:0,tear:{x:l,z:h},tearTimer:0,attackCool:.5,attackT:-1,stagger:0,hitFlash:0,anim:this.rand()*10,climbT:0,deadT:0,yOff:-2.2,groanT:2+this.rand()*5,swing:0,skin:Math.floor(this.rand()*4),outfit:Math.floor(this.rand()*6),deathDir:0};return this.zombies.push(u),this.spawn.spawned++,this.emit("spawn",{id:u.id}),this.emit("rise",{x:l,y:u.y,z:h}),!0}alive(){let t=0;for(let e of this.zombies)e.state!=="dead"&&t++;return t}updateRounds(t){let e=this.spawn;if(!e.active){e.inter-=t,e.inter<=0&&this.startRound(this.round+1);return}e.timer-=t,e.spawned<e.total&&e.timer<=0&&this.alive()<this.maxAlive&&(this.spawnZombie()?e.timer=Math.max(.45,2-this.round*.12):e.timer=1),e.spawned>=e.total&&this.alive()===0&&(e.active=!1,e.inter=8,this.emit("roundEnd",{round:this.round}),this.round>=Pl&&!this.victoryReached&&(this.victoryReached=!0,this.emit("victory",{round:this.round})))}updateZombies(t){let e=this.player,n=this.nav;for(let s of this.zombies){if(s.hitFlash=Math.max(0,s.hitFlash-t),s.anim+=t*(s.type==="walk"?3.2:s.type==="run"?5.5:8),s.state==="dead"){s.deadT+=t;continue}switch(s.stagger=Math.max(0,s.stagger-t),s.attackCool-=t,s.groanT-=t,s.groanT<=0&&this.state==="playing"&&(s.groanT=3+this.rand()*6,this.emit("groan",{x:s.x,y:s.y,z:s.z,zt:s.type})),s.state){case"toWin":{let o=s.tear.x-s.x,a=s.tear.z-s.z,c=Math.hypot(o,a);if(c<.12){s.state="tear",s.tearTimer=.4+this.rand()*.5;break}let l=Math.min(c,2.2*t);s.x+=o/c*l,s.z+=a/c*l,s.yaw=Math.atan2(o,a);break}case"tear":{s.yaw=Math.atan2(-s.win.n.x,-s.win.n.z),s.win.boards>0?(s.tearTimer-=t,s.swing=Math.max(0,s.tearTimer)<.35?1:0,s.tearTimer<=0&&(s.win.boards--,s.tearTimer=1.1+this.rand()*.9,this.emit("boardTear",{win:s.win.id,x:s.x,z:s.z}))):(s.state="climb",s.climbT=0,s.swing=0,s.from={x:s.x,z:s.z},s.to={x:s.win.cx-s.win.n.x*1.5+s.win.t.x*s.off,z:s.win.cz-s.win.n.z*1.5+s.win.t.z*s.off});break}case"climb":{s.climbT+=t/1.5;let o=Math.min(1,s.climbT);s.x=s.from.x+(s.to.x-s.from.x)*o,s.z=s.from.z+(s.to.z-s.from.z)*o,s.yOff=Math.sin(Math.PI*o)*.3,o>=1&&(s.state="hunt",s.yOff=0,s.win.attackers=Math.max(0,s.win.attackers-1));break}case"rise":{s.climbT+=t/1.7;let o=Math.min(1,s.climbT);s.yOff=-2.2*(1-o)*(1-o*.3),s.y=this.groundAt(s.x,s.z,s.y),o>=1&&(s.state="hunt",s.yOff=0);break}case"hunt":this.huntPlayer(s,t);break}}let i=this.zombies.filter(s=>s.state==="hunt");for(let s=0;s<i.length;s++)for(let o=s+1;o<i.length;o++){let a=i[s],c=i[o],l=c.x-a.x,h=c.z-a.z,d=l*l+h*h;if(d<.5*.5&&d>1e-6){let u=Math.sqrt(d),f=(.5-u)*.5;a.x-=l/u*f,a.z-=h/u*f,c.x+=l/u*f,c.z+=h/u*f}}for(let s of i)this.resolveWalls(s,.28,zn),this.followGround(s,t);this.zombies=this.zombies.filter(s=>s.state!=="dead"||s.deadT<3.2)}huntPlayer(t,e){let n=this.player,i=n.x-t.x,s=n.z-t.z,o=Math.hypot(i,s);if(t.attackT>=0){t.attackT+=e,t.attackT>=.42&&(t.attackT=-1,t.attackCool=1.05,o<1.55&&Math.abs(n.y-t.y)<1.1&&(this.hurt(50,t.x,t.z),this.emit("zattack",{x:t.x,z:t.z}))),t.yaw=Math.atan2(i,s);return}if(o<1.1&&Math.abs(n.y-t.y)<1.1&&t.attackCool<=0&&this.state==="playing"){t.attackT=0;return}let a,c;if(o<7&&this.nav.lineClear(t.x,t.z,n.x,n.z,.3))a=n.x,c=n.z;else{let M=this.nav.next(t.x,t.z);M?(a=M.x,c=M.z):(a=n.x,c=n.z)}let l=a-t.x,h=c-t.z,d=Math.hypot(l,h)||1,f=Math.atan2(l,h)-t.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;if(t.yaw+=f*Math.min(1,e*9),o>.85||this.state!=="playing"){let M=t.speed*(t.stagger>0?.25:1)*e;t.x+=l/d*M,t.z+=h/d*M}}update(t,e){if(this.state!=="playing"){this.time+=t,this.updateZombies(t),e.pressed.reload=e.pressed.swap=e.pressed.grenade=e.pressed.melee=e.pressed.interact=!1;return}this.time+=t,this.updatePlayer(t,e),this.updateWeapon(t,e),e.pressed.melee&&this.melee(),e.pressed.grenade&&this.throwGrenade(),this.updateInteraction(t,e),this.updateGrenades(t),this.updateProjectiles(t),this.updateBox(t),this.updateRounds(t),this.updateZombies(t),e.pressed.reload=e.pressed.swap=e.pressed.grenade=e.pressed.melee=e.pressed.interact=!1}};var xd=0,kl=1,yd=2;var Kh=1,_d=2,Zn=3,Mi=0,Ke=1,on=2,pi=0,gs=1,Qe=2,Hl=3,Vl=4,vd=5,Ui=100,bd=101,Sd=102,wd=103,Ed=104,Td=200,Ad=201,Rd=202,Bd=203,Ba=204,Ca=205,Cd=206,Pd=207,Id=208,Gd=209,Wd=210,Ld=211,Dd=212,Ud=213,Nd=214,Pa=0,Ia=1,Ga=2,_s=3,Wa=4,La=5,Da=6,Ua=7,Yc=0,Fd=1,Od=2,mi=0,zd=1,kd=2,Hd=3,Zc=4,Vd=5,Xd=6,qd=7;var Qh=300,vs=301,bs=302,Na=303,Fa=304,Co=306,er=1e3,Fi=1001,Oa=1002,un=1003,Yd=1004;var _r=1005;var In=1006,$o=1007;var Oi=1008;var Qn=1009,jh=1010,tu=1011,nr=1012,$c=1013,zi=1014,Gn=1015,cr=1016,Jc=1017,Kc=1018,Ss=1020,eu=35902,nu=1021,iu=1022,Tn=1023,su=1024,ru=1025,Ms=1026,ws=1027,Qc=1028,jc=1029,ou=1030,tl=1031;var el=1033,Jr=33776,Kr=33777,Qr=33778,jr=33779,za=35840,ka=35841,Ha=35842,Va=35843,Xa=36196,qa=37492,Ya=37496,Za=37808,$a=37809,Ja=37810,Ka=37811,Qa=37812,ja=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,to=36492,cc=36494,lc=36495,au=36283,hc=36284,uc=36285,dc=36286;var eo=2300,fc=2301,Jo=2302,Xl=2400,ql=2401,Yl=2402;var Zd=3200,$d=3201;var cu=0,Jd=1,di="",Je="srgb",Is="srgb-linear",Po="linear",he="srgb";var Ji=7680;var Zl=519,Kd=512,Qd=513,jd=514,lu=515,tf=516,ef=517,nf=518,sf=519,pc=35044;var $l="300 es",Jn=2e3,no=2001,xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ko=Math.PI/180,mc=180/Math.PI;function gi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[r&255]+Ze[r>>8&255]+Ze[r>>16&255]+Ze[r>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function rn(r,t,e){return Math.max(t,Math.min(e,r))}function rf(r,t){return(r%t+t)%t}function Qo(r,t,e){return(1-e)*r+e*t}function Pn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ue(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Ot=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class r{constructor(t,e,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],M=n[8],y=i[0],m=i[3],p=i[6],w=i[1],b=i[4],v=i[7],I=i[2],C=i[5],P=i[8];return s[0]=o*y+a*w+c*I,s[3]=o*m+a*b+c*C,s[6]=o*p+a*v+c*P,s[1]=l*y+h*w+d*I,s[4]=l*m+h*b+d*C,s[7]=l*p+h*v+d*P,s[2]=u*y+f*w+M*I,s[5]=u*m+f*b+M*C,s[8]=u*p+f*v+M*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*s,f=l*s-o*c,M=e*d+n*u+i*f;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/M;return t[0]=d*y,t[1]=(i*l-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=u*y,t[4]=(h*e-i*c)*y,t[5]=(i*s-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jo.makeScale(t,e)),this}rotate(t){return this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new Ht;function hu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function io(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function of(){let r=io("canvas");return r.style.display="block",r}var Jl={};function Qs(r){r in Jl||(Jl[r]=!0,console.warn(r))}function af(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function cf(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lf(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(r.r=Kn(r.r),r.g=Kn(r.g),r.b=Kn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(r.r=xs(r.r),r.g=xs(r.g),r.b=xs(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===di?Po:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Kn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Kl=[.64,.33,.3,.6,.15,.06],Ql=[.2126,.7152,.0722],jl=[.3127,.329],th=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[Is]:{primaries:Kl,whitePoint:jl,transfer:Po,toXYZ:th,fromXYZ:eh,luminanceCoefficients:Ql,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:Kl,whitePoint:jl,transfer:he,toXYZ:th,fromXYZ:eh,luminanceCoefficients:Ql,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});var Ki,gc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ki===void 0&&(Ki=io("canvas")),Ki.width=t.width,Ki.height=t.height;let n=Ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Kn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hf=0,so=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ta(i[o].image)):s.push(ta(i[o]))}else s=ta(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ta(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?gc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uf=0,an=class r extends xi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Fi,i=Fi,s=In,o=Oi,a=Tn,c=Qn,l=r.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=gi(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Qh;an.DEFAULT_ANISOTROPY=1;var de=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],M=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(M-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(M+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(f+1)/2,I=(p+1)/2,C=(h+u)/4,P=(d+y)/4,T=(M+m)/4;return b>v&&b>I?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=C/n,s=P/n):v>I?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=C/i,s=T/i):I<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(I),n=P/s,i=T/s),this.set(n,i,s,e),this}let w=Math.sqrt((m-M)*(m-M)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-M)/w,this.y=(d-y)/w,this.z=(u-h)/w,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends xi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new an(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new so(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ro=class extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xc=class extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=s[o+0],f=s[o+1],M=s[o+2],y=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=M,t[e+3]=y;return}if(d!==y||c!==u||l!==f||h!==M){let m=1-a,p=c*u+l*f+h*M+d*y,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let I=Math.sqrt(b),C=Math.atan2(I,p*w);m=Math.sin(m*C)/I,a=Math.sin(a*C)/I}let v=a*w;if(c=c*m+u*v,l=l*m+f*v,h=h*m+M*v,d=d*m+y*v,m===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=I,l*=I,h*=I,d*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],M=s[o+3];return t[e]=a*M+h*d+c*f-l*u,t[e+1]=c*M+h*u+l*d-a*f,t[e+2]=l*M+h*f+a*u-c*d,t[e+3]=h*M-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(s/2),u=c(n/2),f=c(i/2),M=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*f*M,this._y=l*f*d-u*h*M,this._z=l*h*M+u*f*d,this._w=l*h*d-u*f*M;break;case"YXZ":this._x=u*h*d+l*f*M,this._y=l*f*d-u*h*M,this._z=l*h*M-u*f*d,this._w=l*h*d+u*f*M;break;case"ZXY":this._x=u*h*d-l*f*M,this._y=l*f*d+u*h*M,this._z=l*h*M+u*f*d,this._w=l*h*d-u*f*M;break;case"ZYX":this._x=u*h*d-l*f*M,this._y=l*f*d+u*h*M,this._z=l*h*M-u*f*d,this._w=l*h*d+u*f*M;break;case"YZX":this._x=u*h*d+l*f*M,this._y=l*f*d+u*h*M,this._z=l*h*M-u*f*d,this._w=l*h*d-u*f*M;break;case"XZY":this._x=u*h*d-l*f*M,this._y=l*f*d-u*h*M,this._z=l*h*M+u*f*d,this._w=l*h*d+u*f*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-s*d,this.z=i+c*d+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ea.copy(this).projectOnVector(t),this.sub(ea)}reflect(t){return this.sub(ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ea=new D,nh=new dn,ti=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(s,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),br.subVectors(this.max,zs),Qi.subVectors(t.a,zs),ji.subVectors(t.b,zs),ts.subVectors(t.c,zs),oi.subVectors(ji,Qi),ai.subVectors(ts,ji),Ci.subVectors(Qi,ts);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Ci.z,Ci.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Ci.z,0,-Ci.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Ci.y,Ci.x,0];return!na(e,Qi,ji,ts,br)||(e=[1,0,0,0,1,0,0,0,1],!na(e,Qi,ji,ts,br))?!1:(Sr.crossVectors(oi,ai),e=[Sr.x,Sr.y,Sr.z],na(e,Qi,ji,ts,br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hn=[new D,new D,new D,new D,new D,new D,new D,new D],Sn=new D,vr=new ti,Qi=new D,ji=new D,ts=new D,oi=new D,ai=new D,Ci=new D,zs=new D,br=new D,Sr=new D,Pi=new D;function na(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Pi.fromArray(r,s);let a=i.x*Math.abs(Pi.x)+i.y*Math.abs(Pi.y)+i.z*Math.abs(Pi.z),c=t.dot(Pi),l=e.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var df=new ti,ks=new D,ia=new D,ei=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):df.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ks,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(ia)),this.expandByPoint(ks.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new D,sa=new D,wr=new D,ci=new D,ra=new D,Er=new D,oa=new D,ir=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){sa.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(sa);let s=t.distanceTo(e)*.5,o=-this.direction.dot(wr),a=ci.dot(this.direction),c=-ci.dot(wr),l=ci.lengthSq(),h=Math.abs(1-o*o),d,u,f,M;if(h>0)if(d=o*c-a,u=o*a-c,M=s*h,d>=0)if(u>=-M)if(u<=M){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-M?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=M?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(sa).addScaledVector(wr,u),f}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);let n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,i,s){ra.subVectors(e,t),Er.subVectors(n,t),oa.crossVectors(ra,Er);let o=this.direction.dot(oa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);let c=a*this.direction.dot(Er.crossVectors(ci,Er));if(c<0)return null;let l=a*this.direction.dot(ra.cross(ci));if(l<0||c+l>o)return null;let h=-a*ci.dot(oa);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class r{constructor(t,e,n,i,s,o,a,c,l,h,d,u,f,M,y,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,d,u,f,M,y,m)}set(t,e,n,i,s,o,a,c,l,h,d,u,f,M,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=M,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/es.setFromMatrixColumn(t,0).length(),s=1/es.setFromMatrixColumn(t,1).length(),o=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=o*h,f=o*d,M=a*h,y=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+M*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=M+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,M=l*h,y=l*d;e[0]=u+y*a,e[4]=M*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-M,e[6]=y+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,M=l*h,y=l*d;e[0]=u-y*a,e[4]=-o*d,e[8]=M+f*a,e[1]=f+M*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,M=a*h,y=a*d;e[0]=c*h,e[4]=M*l-f,e[8]=u*l+y,e[1]=c*d,e[5]=y*l+u,e[9]=f*l-M,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,M=a*c,y=a*l;e[0]=c*h,e[4]=y-u*d,e[8]=M*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+M,e[10]=u-y*d}else if(t.order==="XZY"){let u=o*c,f=o*l,M=a*c,y=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+y,e[5]=o*h,e[9]=f*d-M,e[2]=M*d-f,e[6]=a*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ff,t,pf)}lookAt(t,e,n){let i=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),li.crossVectors(n,ln),li.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),li.crossVectors(n,ln)),li.normalize(),Tr.crossVectors(ln,li),i[0]=li.x,i[4]=Tr.x,i[8]=ln.x,i[1]=li.y,i[5]=Tr.y,i[9]=ln.y,i[2]=li.z,i[6]=Tr.z,i[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],M=n[2],y=n[6],m=n[10],p=n[14],w=n[3],b=n[7],v=n[11],I=n[15],C=i[0],P=i[4],T=i[8],g=i[12],x=i[1],_=i[5],A=i[9],B=i[13],G=i[2],U=i[6],L=i[10],H=i[14],N=i[3],K=i[7],tt=i[11],it=i[15];return s[0]=o*C+a*x+c*G+l*N,s[4]=o*P+a*_+c*U+l*K,s[8]=o*T+a*A+c*L+l*tt,s[12]=o*g+a*B+c*H+l*it,s[1]=h*C+d*x+u*G+f*N,s[5]=h*P+d*_+u*U+f*K,s[9]=h*T+d*A+u*L+f*tt,s[13]=h*g+d*B+u*H+f*it,s[2]=M*C+y*x+m*G+p*N,s[6]=M*P+y*_+m*U+p*K,s[10]=M*T+y*A+m*L+p*tt,s[14]=M*g+y*B+m*H+p*it,s[3]=w*C+b*x+v*G+I*N,s[7]=w*P+b*_+v*U+I*K,s[11]=w*T+b*A+v*L+I*tt,s[15]=w*g+b*B+v*H+I*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],M=t[3],y=t[7],m=t[11],p=t[15];return M*(+s*c*d-i*l*d-s*a*u+n*l*u+i*a*f-n*c*f)+y*(+e*c*f-e*l*u+s*o*u-i*o*f+i*l*h-s*c*h)+m*(+e*l*d-e*a*f-s*o*d+n*o*f+s*a*h-n*l*h)+p*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],M=t[12],y=t[13],m=t[14],p=t[15],w=d*m*l-y*u*l+y*c*f-a*m*f-d*c*p+a*u*p,b=M*u*l-h*m*l-M*c*f+o*m*f+h*c*p-o*u*p,v=h*y*l-M*d*l+M*a*f-o*y*f-h*a*p+o*d*p,I=M*d*c-h*y*c-M*a*u+o*y*u+h*a*m-o*d*m,C=e*w+n*b+i*v+s*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=w*P,t[1]=(y*u*s-d*m*s-y*i*f+n*m*f+d*i*p-n*u*p)*P,t[2]=(a*m*s-y*c*s+y*i*l-n*m*l-a*i*p+n*c*p)*P,t[3]=(d*c*s-a*u*s-d*i*l+n*u*l+a*i*f-n*c*f)*P,t[4]=b*P,t[5]=(h*m*s-M*u*s+M*i*f-e*m*f-h*i*p+e*u*p)*P,t[6]=(M*c*s-o*m*s-M*i*l+e*m*l+o*i*p-e*c*p)*P,t[7]=(o*u*s-h*c*s+h*i*l-e*u*l-o*i*f+e*c*f)*P,t[8]=v*P,t[9]=(M*d*s-h*y*s-M*n*f+e*y*f+h*n*p-e*d*p)*P,t[10]=(o*y*s-M*a*s+M*n*l-e*y*l-o*n*p+e*a*p)*P,t[11]=(h*a*s-o*d*s-h*n*l+e*d*l+o*n*f-e*a*f)*P,t[12]=I*P,t[13]=(h*y*i-M*d*i+M*n*u-e*y*u-h*n*m+e*d*m)*P,t[14]=(M*a*i-o*y*i-M*n*c+e*y*c+o*n*m-e*a*m)*P,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*P,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,d=a+a,u=s*l,f=s*h,M=s*d,y=o*h,m=o*d,p=a*d,w=c*l,b=c*h,v=c*d,I=n.x,C=n.y,P=n.z;return i[0]=(1-(y+p))*I,i[1]=(f+v)*I,i[2]=(M-b)*I,i[3]=0,i[4]=(f-v)*C,i[5]=(1-(u+p))*C,i[6]=(m+w)*C,i[7]=0,i[8]=(M+b)*P,i[9]=(m-w)*P,i[10]=(1-(u+y))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=es.set(i[0],i[1],i[2]).length(),o=es.set(i[4],i[5],i[6]).length(),a=es.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);let l=1/s,h=1/o,d=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,e.setFromRotationMatrix(wn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Jn){let c=this.elements,l=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),f,M;if(a===Jn)f=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===no)f=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Jn){let c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(o-s),u=(e+t)*l,f=(n+i)*h,M,y;if(a===Jn)M=(o+s)*d,y=-2*d;else if(a===no)M=s*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},es=new D,wn=new jt,ff=new D(0,0,0),pf=new D(1,1,1),li=new D,Tr=new D,ln=new D,ih=new jt,sh=new dn,Wn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(rn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-rn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sh.setFromEuler(this),this.setFromQuaternion(sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mf=0,rh=new D,ns=new dn,Xn=new jt,Ar=new D,Hs=new D,gf=new D,Mf=new dn,oh=new D(1,0,0),ah=new D(0,1,0),ch=new D(0,0,1),lh={type:"added"},xf={type:"removed"},is={type:"childadded",child:null},aa={type:"childremoved",child:null},Fe=class r extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new D,e=new Wn,n=new dn,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ht}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(ah,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return rh.copy(t).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(ah,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ar.copy(t):Ar.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Hs,Ar,this.up):Xn.lookAt(Ar,Hs,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),ns.setFromRotationMatrix(Xn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lh),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xf),aa.child=t,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lh),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,gf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Mf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),M=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),M.length>0&&(n.nodes=M)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Fe.DEFAULT_UP=new D(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new D,qn=new D,ca=new D,Yn=new D,ss=new D,rs=new D,hh=new D,la=new D,ha=new D,ua=new D,da=new de,fa=new de,pa=new de,fi=class r{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),En.subVectors(t,e),i.cross(En);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){En.subVectors(i,e),qn.subVectors(n,e),ca.subVectors(t,e);let o=En.dot(En),a=En.dot(qn),c=En.dot(ca),l=qn.dot(qn),h=qn.dot(ca),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,M=(o*h-a*c)*u;return s.set(1-f-M,M,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Yn.x),c.addScaledVector(o,Yn.y),c.addScaledVector(a,Yn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(t,e),fa.fromBufferAttribute(t,n),pa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(da,s.x),o.addScaledVector(fa,s.y),o.addScaledVector(pa,s.z),o}static isFrontFacing(t,e,n,i){return En.subVectors(n,e),qn.subVectors(t,e),En.cross(qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),En.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;ss.subVectors(i,n),rs.subVectors(s,n),la.subVectors(t,n);let c=ss.dot(la),l=rs.dot(la);if(c<=0&&l<=0)return e.copy(n);ha.subVectors(t,i);let h=ss.dot(ha),d=rs.dot(ha);if(h>=0&&d<=h)return e.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ss,o);ua.subVectors(t,s);let f=ss.dot(ua),M=rs.dot(ua);if(M>=0&&f<=M)return e.copy(s);let y=f*l-c*M;if(y<=0&&l>=0&&M<=0)return a=l/(l-M),e.copy(n).addScaledVector(rs,a);let m=h*M-f*d;if(m<=0&&d-h>=0&&f-M>=0)return hh.subVectors(s,i),a=(d-h)/(d-h+(f-M)),e.copy(i).addScaledVector(hh,a);let p=1/(m+y+u);return o=y*p,a=u*p,e.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function ma(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=rf(t,1),e=rn(e,0,1),n=rn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ma(o,s,t+1/3),this.g=ma(o,s,t),this.b=ma(o,s,t-1/3)}return ee.toWorkingColorSpace(this,i),this}setStyle(t,e=Je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ee.fromWorkingColorSpace($e.copy(this),t),Math.round(rn($e.r*255,0,255))*65536+Math.round(rn($e.g*255,0,255))*256+Math.round(rn($e.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace($e.copy(this),e);let n=$e.r,i=$e.g,s=$e.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Je){ee.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,i=$e.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Rr);let n=Qo(hi.h,Rr.h,e),i=Qo(hi.s,Rr.s,e),s=Qo(hi.l,Rr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Pt;Pt.NAMES=uu;var yf=0,Ln=class extends xi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=gi(),this.name="",this.blending=gs,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=Ca,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Me=class extends Ln{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new D,Br=new Ot,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pc&&(t.usage=this.usage),t}};var ao=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var co=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},_f=0,gn=new jt,ga=new Fe,os=new D,hn=new ti,Vs=new ti,Ne=new D,Te=class r extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?co:ao)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ht().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(hn.min,Vs.min),hn.expandByPoint(Ne),Ne.addVectors(hn.max,Vs.max),hn.expandByPoint(Ne)):(hn.expandByPoint(Vs.min),hn.expandByPoint(Vs.max))}hn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ne.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ne.fromBufferAttribute(a,l),c&&(os.fromBufferAttribute(t,l),Ne.add(os)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new D,c[T]=new D;let l=new D,h=new D,d=new D,u=new Ot,f=new Ot,M=new Ot,y=new D,m=new D;function p(T,g,x){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,g),d.fromBufferAttribute(n,x),u.fromBufferAttribute(s,T),f.fromBufferAttribute(s,g),M.fromBufferAttribute(s,x),h.sub(l),d.sub(l),f.sub(u),M.sub(u);let _=1/(f.x*M.y-M.x*f.y);isFinite(_)&&(y.copy(h).multiplyScalar(M.y).addScaledVector(d,-f.y).multiplyScalar(_),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-M.x).multiplyScalar(_),a[T].add(y),a[g].add(y),a[x].add(y),c[T].add(m),c[g].add(m),c[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,g=w.length;T<g;++T){let x=w[T],_=x.start,A=x.count;for(let B=_,G=_+A;B<G;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new D,v=new D,I=new D,C=new D;function P(T){I.fromBufferAttribute(i,T),C.copy(I);let g=a[T];b.copy(g),b.sub(I.multiplyScalar(I.dot(g))).normalize(),v.crossVectors(C,g);let _=v.dot(c[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,_)}for(let T=0,g=w.length;T<g;++T){let x=w[T],_=x.start,A=x.count;for(let B=_,G=_+A;B<G;B+=3)P(t.getX(B+0)),P(t.getX(B+1)),P(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new D,s=new D,o=new D,a=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let M=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,M),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,M),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(M,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,M=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let p=0;p<h;p++)u[M++]=l[f++]}return new we(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uh=new jt,Ii=new ir,Cr=new ei,dh=new D,Pr=new D,Ir=new D,Gr=new D,Ma=new D,Wr=new D,fh=new D,Lr=new D,xt=class extends Fe{constructor(t=new Te,e=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Wr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],d=s[c];h!==0&&(Ma.fromBufferAttribute(d,t),o?Wr.addScaledVector(Ma,h):Wr.addScaledVector(Ma.sub(e),h))}e.add(Wr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Ii.copy(t.ray).recast(t.near),!(Cr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Cr,dh)===null||Ii.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(uh.copy(s).invert(),Ii.copy(t.ray).applyMatrix4(uh),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let M=0,y=u.length;M<y;M++){let m=u[M],p=o[m.materialIndex],w=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,I=b;v<I;v+=3){let C=a.getX(v),P=a.getX(v+1),T=a.getX(v+2);i=Dr(this,p,t,n,l,h,d,C,P,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let M=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=M,p=y;m<p;m+=3){let w=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);i=Dr(this,o,t,n,l,h,d,w,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let M=0,y=u.length;M<y;M++){let m=u[M],p=o[m.materialIndex],w=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,I=b;v<I;v+=3){let C=v,P=v+1,T=v+2;i=Dr(this,p,t,n,l,h,d,C,P,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let M=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=M,p=y;m<p;m+=3){let w=m,b=m+1,v=m+2;i=Dr(this,o,t,n,l,h,d,w,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function vf(r,t,e,n,i,s,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===Mi,a),c===null)return null;Lr.copy(a),Lr.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Lr);return l<e.near||l>e.far?null:{distance:l,point:Lr.clone(),object:r}}function Dr(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,Pr),r.getVertexPosition(c,Ir),r.getVertexPosition(l,Gr);let h=vf(r,t,e,n,Pr,Ir,Gr,fh);if(h){let d=new D;fi.getBarycoord(fh,Pr,Ir,Gr,d),i&&(h.uv=fi.getInterpolatedAttribute(i,a,c,l,d,new Ot)),s&&(h.uv1=fi.getInterpolatedAttribute(s,a,c,l,d,new Ot)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new D,materialIndex:0};fi.getNormal(Pr,Ir,Gr,u.normal),h.face=u,h.barycoord=d}return h}var se=class r extends Te{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;M("z","y","x",-1,-1,n,e,t,o,s,0),M("z","y","x",1,-1,n,e,-t,o,s,1),M("x","z","y",1,1,t,n,e,i,o,2),M("x","z","y",1,-1,t,n,-e,i,o,3),M("x","y","z",1,-1,t,e,n,i,s,4),M("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2));function M(y,m,p,w,b,v,I,C,P,T,g){let x=v/P,_=I/T,A=v/2,B=I/2,G=C/2,U=P+1,L=T+1,H=0,N=0,K=new D;for(let tt=0;tt<L;tt++){let it=tt*_-B;for(let yt=0;yt<U;yt++){let Wt=yt*x-A;K[y]=Wt*w,K[m]=it*b,K[p]=G,l.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[p]=C>0?1:-1,h.push(K.x,K.y,K.z),d.push(yt/P),d.push(1-tt/T),H+=1}}for(let tt=0;tt<T;tt++)for(let it=0;it<P;it++){let yt=u+it+U*tt,Wt=u+it+U*(tt+1),Z=u+(it+1)+U*(tt+1),st=u+(it+1)+U*tt;c.push(yt,Wt,st),c.push(Wt,Z,st),N+=6}a.addGroup(f,N,g),f+=N,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function en(r){let t={};for(let e=0;e<r.length;e++){let n=Es(r[e]);for(let i in n)t[i]=n[i]}return t}function bf(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function du(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Sf={clone:Es,merge:en},wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Ln{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},lo=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new D,ph=new Ot,mh=new Ot,ke=class extends lo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,ph,mh),e.subVectors(mh,ph)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},as=-90,cs=1,yc=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ke(as,cs,t,e);i.layers=this.layers,this.add(i);let s=new ke(as,cs,t,e);s.layers=this.layers,this.add(s);let o=new ke(as,cs,t,e);o.layers=this.layers,this.add(o);let a=new ke(as,cs,t,e);a.layers=this.layers,this.add(a);let c=new ke(as,cs,t,e);c.layers=this.layers,this.add(c);let l=new ke(as,cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},ho=class extends an{constructor(t,e,n,i,s,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_c=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ho(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new se(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:pi});s.uniforms.tEquirect.value=e;let o=new xt(i,s),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=In),new yc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},xa=new D,Tf=new D,Af=new Ht,$n=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=xa.subVectors(n,e).cross(Tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Af.getNormalMatrix(t),i=this.coplanarPoint(xa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new ei,Ur=new D,sr=class{constructor(t=new $n,e=new $n,n=new $n,i=new $n,s=new $n,o=new $n){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],M=i[9],y=i[10],m=i[11],p=i[12],w=i[13],b=i[14],v=i[15];if(n[0].setComponents(c-s,u-l,m-f,v-p).normalize(),n[1].setComponents(c+s,u+l,m+f,v+p).normalize(),n[2].setComponents(c+o,u+h,m+M,v+w).normalize(),n[3].setComponents(c-o,u-h,m-M,v-w).normalize(),n[4].setComponents(c-a,u-d,m-y,v-b).normalize(),e===Jn)n[5].setComponents(c+a,u+d,m+y,v+b).normalize();else if(e===no)n[5].setComponents(a,d,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ur.x=i.normal.x>0?t.max.x:t.min.x,Ur.y=i.normal.y>0?t.max.y:t.min.y,Ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fu(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Rf(r){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(r.bindBuffer(l,a),d.length===0)r.bufferSubData(l,0,h);else{d.sort((f,M)=>f.start-M.start);let u=0;for(let f=1;f<d.length;f++){let M=d[u],y=d[f];y.start<=M.start+M.count+1?M.count=Math.max(M.count,y.start+y.count-M.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,M=d.length;f<M;f++){let y=d[f];r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var He=class r extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],M=[],y=[],m=[];for(let p=0;p<h;p++){let w=p*u-o;for(let b=0;b<l;b++){let v=b*d-s;M.push(v,-w,0),y.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){let b=w+l*p,v=w+l*(p+1),I=w+1+l*(p+1),C=w+1+l*p;f.push(b,v,C),f.push(v,I,C)}this.setIndex(f),this.setAttribute("position",new fe(M,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Qf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_p=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,vp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ap=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Np=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,s0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,f0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,S0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,A0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,L0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,D0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,U0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,k0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,H0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Y0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,J0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,j0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,em=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,im=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,om=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,am=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:Bf,alphahash_pars_fragment:Cf,alphamap_fragment:Pf,alphamap_pars_fragment:If,alphatest_fragment:Gf,alphatest_pars_fragment:Wf,aomap_fragment:Lf,aomap_pars_fragment:Df,batching_pars_vertex:Uf,batching_vertex:Nf,begin_vertex:Ff,beginnormal_vertex:Of,bsdfs:zf,iridescence_fragment:kf,bumpmap_pars_fragment:Hf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Xf,clipping_planes_pars_vertex:qf,clipping_planes_vertex:Yf,color_fragment:Zf,color_pars_fragment:$f,color_pars_vertex:Jf,color_vertex:Kf,common:Qf,cube_uv_reflection_fragment:jf,defaultnormal_vertex:tp,displacementmap_pars_vertex:ep,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:sp,colorspace_fragment:rp,colorspace_pars_fragment:op,envmap_fragment:ap,envmap_common_pars_fragment:cp,envmap_pars_fragment:lp,envmap_pars_vertex:hp,envmap_physical_pars_fragment:vp,envmap_vertex:up,fog_vertex:dp,fog_pars_vertex:fp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:Mp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:yp,lights_pars_begin:_p,lights_toon_fragment:bp,lights_toon_pars_fragment:Sp,lights_phong_fragment:wp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Tp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Rp,lights_fragment_maps:Bp,lights_fragment_end:Cp,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Wp,map_fragment:Lp,map_pars_fragment:Dp,map_particle_fragment:Up,map_particle_pars_fragment:Np,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphinstance_vertex:zp,morphcolor_vertex:kp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Xp,normal_fragment_begin:qp,normal_fragment_maps:Yp,normal_pars_fragment:Zp,normal_pars_vertex:$p,normal_vertex:Jp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:t0,iridescence_pars_fragment:e0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:s0,project_vertex:r0,dithering_fragment:o0,dithering_pars_fragment:a0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:h0,shadowmap_pars_vertex:u0,shadowmap_vertex:d0,shadowmask_pars_fragment:f0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:M0,specularmap_fragment:x0,specularmap_pars_fragment:y0,tonemapping_fragment:_0,tonemapping_pars_fragment:v0,transmission_fragment:b0,transmission_pars_fragment:S0,uv_pars_fragment:w0,uv_pars_vertex:E0,uv_vertex:T0,worldpos_vertex:A0,background_vert:R0,background_frag:B0,backgroundCube_vert:C0,backgroundCube_frag:P0,cube_vert:I0,cube_frag:G0,depth_vert:W0,depth_frag:L0,distanceRGBA_vert:D0,distanceRGBA_frag:U0,equirect_vert:N0,equirect_frag:F0,linedashed_vert:O0,linedashed_frag:z0,meshbasic_vert:k0,meshbasic_frag:H0,meshlambert_vert:V0,meshlambert_frag:X0,meshmatcap_vert:q0,meshmatcap_frag:Y0,meshnormal_vert:Z0,meshnormal_frag:$0,meshphong_vert:J0,meshphong_frag:K0,meshphysical_vert:Q0,meshphysical_frag:j0,meshtoon_vert:tm,meshtoon_frag:em,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:om,sprite_frag:am},at={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Cn={basic:{uniforms:en([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:en([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Pt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:en([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:en([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:en([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Pt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:en([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:en([at.points,at.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:en([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:en([at.common,at.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:en([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:en([at.sprite,at.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:en([at.common,at.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:en([at.lights,at.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Cn.physical={uniforms:en([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Nr={r:0,b:0,g:0},Wi=new Wn,cm=new jt;function lm(r,t,e,n,i,s,o){let a=new Pt(0),c=s===!0?0:1,l,h,d=null,u=0,f=null;function M(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function y(w){let b=!1,v=M(w);v===null?p(a,c):v&&v.isColor&&(p(v,1),b=!0);let I=r.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(w,b){let v=M(b);v&&(v.isCubeTexture||v.mapping===Co)?(h===void 0&&(h=new xt(new se(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Es(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Wi.copy(b.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(Wi)),h.material.toneMapped=ee.getTransfer(v.colorSpace)!==he,(d!==v||u!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=r.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new xt(new He(2,2),new Dn({name:"BackgroundMaterial",uniforms:Es(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ee.getTransfer(v.colorSpace)!==he,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,d=v,u=v.version,f=r.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,b){w.getRGB(Nr,du(r)),n.buffers.color.setClear(Nr.r,Nr.g,Nr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:y,addToRenderList:m}}function hm(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,o=!1;function a(x,_,A,B,G){let U=!1,L=d(B,A,_);s!==L&&(s=L,l(s.object)),U=f(x,B,A,G),U&&M(x,B,A,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(x,_,A,B),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return r.createVertexArray()}function l(x){return r.bindVertexArray(x)}function h(x){return r.deleteVertexArray(x)}function d(x,_,A){let B=A.wireframe===!0,G=n[x.id];G===void 0&&(G={},n[x.id]=G);let U=G[_.id];U===void 0&&(U={},G[_.id]=U);let L=U[B];return L===void 0&&(L=u(c()),U[B]=L),L}function u(x){let _=[],A=[],B=[];for(let G=0;G<e;G++)_[G]=0,A[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:A,attributeDivisors:B,object:x,attributes:{},index:null}}function f(x,_,A,B){let G=s.attributes,U=_.attributes,L=0,H=A.getAttributes();for(let N in H)if(H[N].location>=0){let tt=G[N],it=U[N];if(it===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(it=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(it=x.instanceColor)),tt===void 0||tt.attribute!==it||it&&tt.data!==it.data)return!0;L++}return s.attributesNum!==L||s.index!==B}function M(x,_,A,B){let G={},U=_.attributes,L=0,H=A.getAttributes();for(let N in H)if(H[N].location>=0){let tt=U[N];tt===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(tt=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(tt=x.instanceColor));let it={};it.attribute=tt,tt&&tt.data&&(it.data=tt.data),G[N]=it,L++}s.attributes=G,s.attributesNum=L,s.index=B}function y(){let x=s.newAttributes;for(let _=0,A=x.length;_<A;_++)x[_]=0}function m(x){p(x,0)}function p(x,_){let A=s.newAttributes,B=s.enabledAttributes,G=s.attributeDivisors;A[x]=1,B[x]===0&&(r.enableVertexAttribArray(x),B[x]=1),G[x]!==_&&(r.vertexAttribDivisor(x,_),G[x]=_)}function w(){let x=s.newAttributes,_=s.enabledAttributes;for(let A=0,B=_.length;A<B;A++)_[A]!==x[A]&&(r.disableVertexAttribArray(A),_[A]=0)}function b(x,_,A,B,G,U,L){L===!0?r.vertexAttribIPointer(x,_,A,G,U):r.vertexAttribPointer(x,_,A,B,G,U)}function v(x,_,A,B){y();let G=B.attributes,U=A.getAttributes(),L=_.defaultAttributeValues;for(let H in U){let N=U[H];if(N.location>=0){let K=G[H];if(K===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),K!==void 0){let tt=K.normalized,it=K.itemSize,yt=t.get(K);if(yt===void 0)continue;let Wt=yt.buffer,Z=yt.type,st=yt.bytesPerElement,St=Z===r.INT||Z===r.UNSIGNED_INT||K.gpuType===$c;if(K.isInterleavedBufferAttribute){let ct=K.data,It=ct.stride,Dt=K.offset;if(ct.isInstancedInterleavedBuffer){for(let Vt=0;Vt<N.locationSize;Vt++)p(N.location+Vt,ct.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Vt=0;Vt<N.locationSize;Vt++)m(N.location+Vt);r.bindBuffer(r.ARRAY_BUFFER,Wt);for(let Vt=0;Vt<N.locationSize;Vt++)b(N.location+Vt,it/N.locationSize,Z,tt,It*st,(Dt+it/N.locationSize*Vt)*st,St)}else{if(K.isInstancedBufferAttribute){for(let ct=0;ct<N.locationSize;ct++)p(N.location+ct,K.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ct=0;ct<N.locationSize;ct++)m(N.location+ct);r.bindBuffer(r.ARRAY_BUFFER,Wt);for(let ct=0;ct<N.locationSize;ct++)b(N.location+ct,it/N.locationSize,Z,tt,it*st,it/N.locationSize*ct*st,St)}}else if(L!==void 0){let tt=L[H];if(tt!==void 0)switch(tt.length){case 2:r.vertexAttrib2fv(N.location,tt);break;case 3:r.vertexAttrib3fv(N.location,tt);break;case 4:r.vertexAttrib4fv(N.location,tt);break;default:r.vertexAttrib1fv(N.location,tt)}}}}w()}function I(){T();for(let x in n){let _=n[x];for(let A in _){let B=_[A];for(let G in B)h(B[G].object),delete B[G];delete _[A]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;let _=n[x.id];for(let A in _){let B=_[A];for(let G in B)h(B[G].object),delete B[G];delete _[A]}delete n[x.id]}function P(x){for(let _ in n){let A=n[_];if(A[x.id]===void 0)continue;let B=A[x.id];for(let G in B)h(B[G].object),delete B[G];delete A[x.id]}}function T(){g(),o=!0,s!==i&&(s=i,l(s.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:g,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function um(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(r.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let M=0;M<d;M++)f+=h[M];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let M=0;M<l.length;M++)o(l[M],h[M],u[M]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let M=0;for(let y=0;y<d;y++)M+=h[y]*u[y];e.update(M,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function dm(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){return!(P!==Tn&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let T=P===cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Qn&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Gn&&!T)}function c(P){if(P==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),I=M>0,C=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:M,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:I,maxSamples:C}}function fm(r){let t=this,e=null,n=0,i=!1,s=!1,o=new $n,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let M=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!i||M===null||M.length===0||s&&!m)s?h(null):l();else{let w=s?0:n,b=w*4,v=p.clippingState||null;c.value=v,v=h(M,u,b,f);for(let I=0;I!==b;++I)v[I]=e[I];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,M){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,M!==!0||m===null){let p=f+y*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==y;++b,v+=4)o.copy(d[b]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function pm(r){let t=new WeakMap;function e(o,a){return a===Na?o.mapping=vs:a===Fa&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Na||a===Fa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _c(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var uo=class extends lo{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ms=4,gh=[.125,.215,.35,.446,.526,.582],Ni=20,ya=new uo,Mh=new Pt,_a=null,va=0,ba=0,Sa=!1,Di=(1+Math.sqrt(5))/2,ls=1/Di,xh=[new D(-Di,ls,0),new D(Di,ls,0),new D(-ls,0,Di),new D(ls,0,Di),new D(0,Di,-ls),new D(0,Di,ls),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],fo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){_a=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_a,va,ba),this._renderer.xr.enabled=Sa,t.scissorTest=!1,Fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_a=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:cr,format:Tn,colorSpace:Is,depthBuffer:!1},i=yh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mm(s)),this._blurMaterial=gm(s,t,e)}return i}_compileMaterial(t){let e=new xt(this._lodPlanes[0],t);this._renderer.compile(e,ya)}_sceneToCubeUV(t,e,n,i){let a=new ke(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Mh),h.toneMapping=mi,h.autoClear=!1;let f=new Me({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),M=new xt(new se,f),y=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,y=!0):(f.color.copy(Mh),y=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):w===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let b=this._cubeSize;Fr(i,w*b,p>2?b:0,b,b),h.setRenderTarget(i),y&&h.render(M,a),h.render(t,a)}M.geometry.dispose(),M.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===vs||t.mapping===bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_h());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;Fr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ya)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=xh[(i-s-1)%xh.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new xt(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,M=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ni-1),y=s/M,m=isFinite(s)?1+Math.floor(h*y):Ni;m>Ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);let p=[],w=0;for(let P=0;P<Ni;++P){let T=P/y,g=Math.exp(-T*T/2);p.push(g),P===0?w+=g:P<m&&(w+=2*g)}for(let P=0;P<p.length;P++)p[P]=p[P]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=M,u.mipInt.value=b-n;let v=this._sizeLods[i],I=3*v*(i>b-ms?i-b+ms:0),C=4*(this._cubeSize-v);Fr(e,I,C,3*v,2*v),c.setRenderTarget(e),c.render(d,ya)}};function mm(r){let t=[],e=[],n=[],i=r,s=r-ms+1+gh.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-ms?c=gh[o-r+ms-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,M=6,y=3,m=2,p=1,w=new Float32Array(y*M*f),b=new Float32Array(m*M*f),v=new Float32Array(p*M*f);for(let C=0;C<f;C++){let P=C%3*2/3-1,T=C>2?0:-1,g=[P,T,0,P+2/3,T,0,P+2/3,T+1,0,P,T,0,P+2/3,T+1,0,P,T+1,0];w.set(g,y*M*C),b.set(u,m*M*C);let x=[C,C,C,C,C,C];v.set(x,p*M*C)}let I=new Te;I.setAttribute("position",new we(w,y)),I.setAttribute("uv",new we(b,m)),I.setAttribute("faceIndex",new we(v,p)),t.push(I),i>ms&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yh(r,t,e){let n=new jn(r,t,e);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function gm(r,t,e){let n=new Float32Array(Ni),i=new D(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function _h(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function vh(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function nl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Mm(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Na||c===Fa,h=c===vs||c===bs;if(l||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new fo(r)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new fo(r)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function xm(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ym(r,t,e,n){let i={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let M in u.attributes)t.remove(u.attributes[M]);for(let M in u.morphAttributes){let y=u.morphAttributes[M];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}u.removeEventListener("dispose",o),delete i[u.id];let f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let M in u)t.update(u[M],r.ARRAY_BUFFER);let f=d.morphAttributes;for(let M in f){let y=f[M];for(let m=0,p=y.length;m<p;m++)t.update(y[m],r.ARRAY_BUFFER)}}function l(d){let u=[],f=d.index,M=d.attributes.position,y=0;if(f!==null){let w=f.array;y=f.version;for(let b=0,v=w.length;b<v;b+=3){let I=w[b+0],C=w[b+1],P=w[b+2];u.push(I,C,C,P,P,I)}}else if(M!==void 0){let w=M.array;y=M.version;for(let b=0,v=w.length/3-1;b<v;b+=3){let I=b+0,C=b+1,P=b+2;u.push(I,C,C,P,P,I)}}else return;let m=new(hu(u)?co:ao)(u,1);m.version=y;let p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function _m(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,f){r.drawElements(n,f,s,u*o),e.update(f,n,1)}function l(u,f,M){M!==0&&(r.drawElementsInstanced(n,f,s,u*o,M),e.update(f,n,M))}function h(u,f,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,M);let m=0;for(let p=0;p<M;p++)m+=f[p];e.update(m,n,1)}function d(u,f,M,y){if(M===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,y,0,M);let p=0;for(let w=0;w<M;w++)p+=f[w]*y[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function vm(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function bm(r,t,e){let n=new WeakMap,i=new de;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let g=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",g)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;f===!0&&(b=1),M===!0&&(b=2),y===!0&&(b=3);let v=a.attributes.position.count*b,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let C=new Float32Array(v*I*4*d),P=new ro(C,v,I,d);P.type=Gn,P.needsUpdate=!0;let T=b*4;for(let x=0;x<d;x++){let _=m[x],A=p[x],B=w[x],G=v*I*4*x;for(let U=0;U<_.count;U++){let L=U*T;f===!0&&(i.fromBufferAttribute(_,U),C[G+L+0]=i.x,C[G+L+1]=i.y,C[G+L+2]=i.z,C[G+L+3]=0),M===!0&&(i.fromBufferAttribute(A,U),C[G+L+4]=i.x,C[G+L+5]=i.y,C[G+L+6]=i.z,C[G+L+7]=0),y===!0&&(i.fromBufferAttribute(B,U),C[G+L+8]=i.x,C[G+L+9]=i.y,C[G+L+10]=i.z,C[G+L+11]=B.itemSize===4?i.w:1)}}u={count:d,texture:P,size:new Ot(v,I)},n.set(a,u),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let M=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",M),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Sm(r,t,e,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var po=class extends an{constructor(t,e,n,i,s,o,a,c,l,h=Ms){if(h!==Ms&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ms&&(n=zi),n===void 0&&h===ws&&(n=Ss),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pu=new an,bh=new po(1,1),mu=new ro,gu=new xc,Mu=new ho,Sh=[],wh=[],Eh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function Gs(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Sh[i];if(s===void 0&&(s=new Float32Array(i),Sh[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function We(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Le(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Io(r,t){let e=wh[t];e===void 0&&(e=new Int32Array(t),wh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function wm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Em(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;r.uniform2fv(this.addr,t),Le(e,t)}}function Tm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;r.uniform3fv(this.addr,t),Le(e,t)}}function Am(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;r.uniform4fv(this.addr,t),Le(e,t)}}function Rm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(We(e,n))return;Ah.set(n),r.uniformMatrix2fv(this.addr,!1,Ah),Le(e,n)}}function Bm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(We(e,n))return;Th.set(n),r.uniformMatrix3fv(this.addr,!1,Th),Le(e,n)}}function Cm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(We(e,n))return;Eh.set(n),r.uniformMatrix4fv(this.addr,!1,Eh),Le(e,n)}}function Pm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Im(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;r.uniform2iv(this.addr,t),Le(e,t)}}function Gm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;r.uniform3iv(this.addr,t),Le(e,t)}}function Wm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;r.uniform4iv(this.addr,t),Le(e,t)}}function Lm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Dm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;r.uniform2uiv(this.addr,t),Le(e,t)}}function Um(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;r.uniform3uiv(this.addr,t),Le(e,t)}}function Nm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;r.uniform4uiv(this.addr,t),Le(e,t)}}function Fm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(bh.compareFunction=lu,s=bh):s=pu,e.setTexture2D(t||s,i)}function Om(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gu,i)}function zm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Mu,i)}function km(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mu,i)}function Hm(r){switch(r){case 5126:return wm;case 35664:return Em;case 35665:return Tm;case 35666:return Am;case 35674:return Rm;case 35675:return Bm;case 35676:return Cm;case 5124:case 35670:return Pm;case 35667:case 35671:return Im;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return Lm;case 36294:return Dm;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return km}}function Vm(r,t){r.uniform1fv(this.addr,t)}function Xm(r,t){let e=Gs(t,this.size,2);r.uniform2fv(this.addr,e)}function qm(r,t){let e=Gs(t,this.size,3);r.uniform3fv(this.addr,e)}function Ym(r,t){let e=Gs(t,this.size,4);r.uniform4fv(this.addr,e)}function Zm(r,t){let e=Gs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function $m(r,t){let e=Gs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Jm(r,t){let e=Gs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Km(r,t){r.uniform1iv(this.addr,t)}function Qm(r,t){r.uniform2iv(this.addr,t)}function jm(r,t){r.uniform3iv(this.addr,t)}function tg(r,t){r.uniform4iv(this.addr,t)}function eg(r,t){r.uniform1uiv(this.addr,t)}function ng(r,t){r.uniform2uiv(this.addr,t)}function ig(r,t){r.uniform3uiv(this.addr,t)}function sg(r,t){r.uniform4uiv(this.addr,t)}function rg(r,t,e){let n=this.cache,i=t.length,s=Io(e,i);We(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||pu,s[o])}function og(r,t,e){let n=this.cache,i=t.length,s=Io(e,i);We(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||gu,s[o])}function ag(r,t,e){let n=this.cache,i=t.length,s=Io(e,i);We(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Mu,s[o])}function cg(r,t,e){let n=this.cache,i=t.length,s=Io(e,i);We(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||mu,s[o])}function lg(r){switch(r){case 5126:return Vm;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return Zm;case 35675:return $m;case 35676:return Jm;case 5124:case 35670:return Km;case 35667:case 35671:return Qm;case 35668:case 35672:return jm;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return cg}}var vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hm(e.type)}},bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lg(e.type)}},Sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},wa=/(\w+)(\])?(\[|\.)?/g;function Rh(r,t){r.seq.push(t),r.map[t.id]=t}function hg(r,t,e){let n=r.name,i=n.length;for(wa.lastIndex=0;;){let s=wa.exec(n),o=wa.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Rh(e,l===void 0?new vc(a,r,t):new bc(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new Sc(a),Rh(e,d)),e=d}}}var ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);hg(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Bh(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var ug=37297,dg=0;function fg(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ch=new Ht;function pg(r){ee._getMatrix(Ch,ee.workingColorSpace,r);let t=`mat3( ${Ch.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(r)){case Po:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Ph(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+fg(r.getShaderSource(t),o)}else return i}function mg(r,t){let e=pg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gg(r,t){let e;switch(t){case zd:e="Linear";break;case kd:e="Reinhard";break;case Hd:e="Cineon";break;case Zc:e="ACESFilmic";break;case Xd:e="AgX";break;case qd:e="Neutral";break;case Vd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Or=new D;function Mg(){ee.getLuminanceCoefficients(Or);let r=Or.x.toFixed(4),t=Or.y.toFixed(4),e=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function yg(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _g(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function js(r){return r!==""}function Ih(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(r){return r.replace(vg,Sg)}var bg=new Map;function Sg(r,t){let e=qt[t];if(e===void 0){let n=bg.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wc(e)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(r){return r.replace(wg,Eg)}function Eg(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Lh(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===_d?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ag(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case vs:case bs:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rg(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function Bg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Yc:t="ENVMAP_BLENDING_MULTIPLY";break;case Fd:t="ENVMAP_BLENDING_MIX";break;case Od:t="ENVMAP_BLENDING_ADD";break}return t}function Cg(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pg(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Tg(e),l=Ag(e),h=Rg(e),d=Bg(e),u=Cg(e),f=xg(e),M=yg(s),y=i.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(js).join(`
`),p.length>0&&(p+=`
`)):(m=[Lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[Lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?qt.tonemapping_pars_fragment:"",e.toneMapping!==mi?gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,mg("linearToOutputTexel",e.outputColorSpace),Mg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=wc(o),o=Ih(o,e),o=Gh(o,e),a=wc(a),a=Ih(a,e),a=Gh(a,e),o=Wh(o),a=Wh(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+m+o,v=w+p+a,I=Bh(i,i.VERTEX_SHADER,b),C=Bh(i,i.FRAGMENT_SHADER,v);i.attachShader(y,I),i.attachShader(y,C),e.index0AttributeName!==void 0?i.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function P(_){if(r.debug.checkShaderErrors){let A=i.getProgramInfoLog(y).trim(),B=i.getShaderInfoLog(I).trim(),G=i.getShaderInfoLog(C).trim(),U=!0,L=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,y,I,C);else{let H=Ph(i,I,"vertex"),N=Ph(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+A+`
`+H+`
`+N)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(B===""||G==="")&&(L=!1);L&&(_.diagnostics={runnable:U,programLog:A,vertexShader:{log:B,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(I),i.deleteShader(C),T=new ys(i,y),g=_g(i,y)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let g;this.getAttributes=function(){return g===void 0&&P(this),g};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(y,ug)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=C,this}var Ig=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tc(t),e.set(t,n)),n}},Tc=class{constructor(t){this.id=Ig++,this.code=t,this.usedTimes=0}};function Gg(r,t,e,n,i,s,o){let a=new oo,c=new Ec,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,x,_,A,B){let G=A.fog,U=B.geometry,L=g.isMeshStandardMaterial?A.environment:null,H=(g.isMeshStandardMaterial?e:t).get(g.envMap||L),N=H&&H.mapping===Co?H.image.height:null,K=M[g.type];g.precision!==null&&(f=i.getMaxPrecision(g.precision),f!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",f,"instead."));let tt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,it=tt!==void 0?tt.length:0,yt=0;U.morphAttributes.position!==void 0&&(yt=1),U.morphAttributes.normal!==void 0&&(yt=2),U.morphAttributes.color!==void 0&&(yt=3);let Wt,Z,st,St;if(K){let ae=Cn[K];Wt=ae.vertexShader,Z=ae.fragmentShader}else Wt=g.vertexShader,Z=g.fragmentShader,c.update(g),st=c.getVertexShaderID(g),St=c.getFragmentShaderID(g);let ct=r.getRenderTarget(),It=r.state.buffers.depth.getReversed(),Dt=B.isInstancedMesh===!0,Vt=B.isBatchedMesh===!0,pe=!!g.map,V=!!g.matcap,et=!!H,W=!!g.aoMap,Gt=!!g.lightMap,Mt=!!g.bumpMap,pt=!!g.normalMap,ot=!!g.displacementMap,Ct=!!g.emissiveMap,ut=!!g.metalnessMap,R=!!g.roughnessMap,S=g.anisotropy>0,k=g.clearcoat>0,J=g.dispersion>0,Q=g.iridescence>0,$=g.sheen>0,Rt=g.transmission>0,ht=S&&!!g.anisotropyMap,_t=k&&!!g.clearcoatMap,te=k&&!!g.clearcoatNormalMap,nt=k&&!!g.clearcoatRoughnessMap,vt=Q&&!!g.iridescenceMap,Lt=Q&&!!g.iridescenceThicknessMap,Nt=$&&!!g.sheenColorMap,bt=$&&!!g.sheenRoughnessMap,Qt=!!g.specularMap,Xt=!!g.specularColorMap,me=!!g.specularIntensityMap,F=Rt&&!!g.transmissionMap,lt=Rt&&!!g.thicknessMap,Y=!!g.gradientMap,j=!!g.alphaMap,mt=g.alphaTest>0,dt=!!g.alphaHash,zt=!!g.extensions,Ee=mi;g.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ee=r.toneMapping);let Ye={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:Wt,fragmentShader:Z,defines:g.defines,customVertexShaderID:st,customFragmentShaderID:St,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:f,batching:Vt,batchingColor:Vt&&B._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&B.instanceColor!==null,instancingMorph:Dt&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Is,alphaToCoverage:!!g.alphaToCoverage,map:pe,matcap:V,envMap:et,envMapMode:et&&H.mapping,envMapCubeUVHeight:N,aoMap:W,lightMap:Gt,bumpMap:Mt,normalMap:pt,displacementMap:u&&ot,emissiveMap:Ct,normalMapObjectSpace:pt&&g.normalMapType===Jd,normalMapTangentSpace:pt&&g.normalMapType===cu,metalnessMap:ut,roughnessMap:R,anisotropy:S,anisotropyMap:ht,clearcoat:k,clearcoatMap:_t,clearcoatNormalMap:te,clearcoatRoughnessMap:nt,dispersion:J,iridescence:Q,iridescenceMap:vt,iridescenceThicknessMap:Lt,sheen:$,sheenColorMap:Nt,sheenRoughnessMap:bt,specularMap:Qt,specularColorMap:Xt,specularIntensityMap:me,transmission:Rt,transmissionMap:F,thicknessMap:lt,gradientMap:Y,opaque:g.transparent===!1&&g.blending===gs&&g.alphaToCoverage===!1,alphaMap:j,alphaTest:mt,alphaHash:dt,combine:g.combine,mapUv:pe&&y(g.map.channel),aoMapUv:W&&y(g.aoMap.channel),lightMapUv:Gt&&y(g.lightMap.channel),bumpMapUv:Mt&&y(g.bumpMap.channel),normalMapUv:pt&&y(g.normalMap.channel),displacementMapUv:ot&&y(g.displacementMap.channel),emissiveMapUv:Ct&&y(g.emissiveMap.channel),metalnessMapUv:ut&&y(g.metalnessMap.channel),roughnessMapUv:R&&y(g.roughnessMap.channel),anisotropyMapUv:ht&&y(g.anisotropyMap.channel),clearcoatMapUv:_t&&y(g.clearcoatMap.channel),clearcoatNormalMapUv:te&&y(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&y(g.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&y(g.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&y(g.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&y(g.sheenColorMap.channel),sheenRoughnessMapUv:bt&&y(g.sheenRoughnessMap.channel),specularMapUv:Qt&&y(g.specularMap.channel),specularColorMapUv:Xt&&y(g.specularColorMap.channel),specularIntensityMapUv:me&&y(g.specularIntensityMap.channel),transmissionMapUv:F&&y(g.transmissionMap.channel),thicknessMapUv:lt&&y(g.thicknessMap.channel),alphaMapUv:j&&y(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pt||S),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(pe||j),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:B.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:yt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ee,decodeVideoTexture:pe&&g.map.isVideoTexture===!0&&ee.getTransfer(g.map.colorSpace)===he,decodeVideoTextureEmissive:Ct&&g.emissiveMap.isVideoTexture===!0&&ee.getTransfer(g.emissiveMap.colorSpace)===he,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===on,flipSided:g.side===Ke,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:zt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&g.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function p(g){let x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(let _ in g.defines)x.push(_),x.push(g.defines[_]);return g.isRawShaderMaterial===!1&&(w(x,g),b(x,g),x.push(r.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function w(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function b(g,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),g.push(a.mask)}function v(g){let x=M[g.type],_;if(x){let A=Cn[x];_=Sf.clone(A.uniforms)}else _=g.uniforms;return _}function I(g,x){let _;for(let A=0,B=h.length;A<B;A++){let G=h[A];if(G.cacheKey===x){_=G,++_.usedTimes;break}}return _===void 0&&(_=new Pg(r,x,g,s),h.push(_)),_}function C(g){if(--g.usedTimes===0){let x=h.indexOf(g);h[x]=h[h.length-1],h.pop(),g.destroy()}}function P(g){c.remove(g)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:I,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:T}}function Wg(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Lg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Dh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Uh(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,M,y,m){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:M,renderOrder:d.renderOrder,z:y,group:m},r[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=M,p.renderOrder=d.renderOrder,p.z=y,p.group=m),t++,p}function a(d,u,f,M,y,m){let p=o(d,u,f,M,y,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,M,y,m){let p=o(d,u,f,M,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Lg),n.length>1&&n.sort(u||Dh),i.length>1&&i.sort(u||Dh)}function h(){for(let d=t,u=r.length;d<u;d++){let f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function Dg(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Uh,r.set(n,[o])):i>=s.length?(o=new Uh,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Ug(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Pt};break;case"SpotLight":e={position:new D,direction:new D,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function Ng(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Fg=0;function Og(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function zg(r){let t=new Ug,e=Ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let i=new D,s=new jt,o=new jt;function a(l){let h=0,d=0,u=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let f=0,M=0,y=0,m=0,p=0,w=0,b=0,v=0,I=0,C=0,P=0;l.sort(Og);for(let g=0,x=l.length;g<x;g++){let _=l[g],A=_.color,B=_.intensity,G=_.distance,U=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)h+=A.r*B,d+=A.g*B,u+=A.b*B;else if(_.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(_.sh.coefficients[L],B);P++}else if(_.isDirectionalLight){let L=t.get(_);if(L.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let H=_.shadow,N=e.get(_);N.shadowIntensity=H.intensity,N.shadowBias=H.bias,N.shadowNormalBias=H.normalBias,N.shadowRadius=H.radius,N.shadowMapSize=H.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=_.shadow.matrix,w++}n.directional[f]=L,f++}else if(_.isSpotLight){let L=t.get(_);L.position.setFromMatrixPosition(_.matrixWorld),L.color.copy(A).multiplyScalar(B),L.distance=G,L.coneCos=Math.cos(_.angle),L.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),L.decay=_.decay,n.spot[y]=L;let H=_.shadow;if(_.map&&(n.spotLightMap[I]=_.map,I++,H.updateMatrices(_),_.castShadow&&C++),n.spotLightMatrix[y]=H.matrix,_.castShadow){let N=e.get(_);N.shadowIntensity=H.intensity,N.shadowBias=H.bias,N.shadowNormalBias=H.normalBias,N.shadowRadius=H.radius,N.shadowMapSize=H.mapSize,n.spotShadow[y]=N,n.spotShadowMap[y]=U,v++}y++}else if(_.isRectAreaLight){let L=t.get(_);L.color.copy(A).multiplyScalar(B),L.halfWidth.set(_.width*.5,0,0),L.halfHeight.set(0,_.height*.5,0),n.rectArea[m]=L,m++}else if(_.isPointLight){let L=t.get(_);if(L.color.copy(_.color).multiplyScalar(_.intensity),L.distance=_.distance,L.decay=_.decay,_.castShadow){let H=_.shadow,N=e.get(_);N.shadowIntensity=H.intensity,N.shadowBias=H.bias,N.shadowNormalBias=H.normalBias,N.shadowRadius=H.radius,N.shadowMapSize=H.mapSize,N.shadowCameraNear=H.camera.near,N.shadowCameraFar=H.camera.far,n.pointShadow[M]=N,n.pointShadowMap[M]=U,n.pointShadowMatrix[M]=_.shadow.matrix,b++}n.point[M]=L,M++}else if(_.isHemisphereLight){let L=t.get(_);L.skyColor.copy(_.color).multiplyScalar(B),L.groundColor.copy(_.groundColor).multiplyScalar(B),n.hemi[p]=L,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.directionalLength!==f||T.pointLength!==M||T.spotLength!==y||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==v||T.numSpotMaps!==I||T.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=M,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,T.directionalLength=f,T.pointLength=M,T.spotLength=y,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=v,T.numSpotMaps=I,T.numLightProbes=P,n.version=Fg++)}function c(l,h){let d=0,u=0,f=0,M=0,y=0,m=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let b=l[p];if(b.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(b.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let v=n.rectArea[M];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),M++}else if(b.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function Nh(r){let t=new zg(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function kg(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Nh(r),t.set(i,[a])):s>=o.length?(a=new Nh(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ac=class extends Ln{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rc=class extends Ln{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Xg(r,t,e){let n=new sr,i=new Ot,s=new Ot,o=new de,a=new Ac({depthPacking:$d}),c=new Rc,l={},h=e.maxTextureSize,d={[Mi]:Ke,[Ke]:Mi,[on]:on},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Hg,fragmentShader:Vg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let M=new Te;M.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new xt(M,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let p=this.type;this.render=function(C,P,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let g=r.getRenderTarget(),x=r.getActiveCubeFace(),_=r.getActiveMipmapLevel(),A=r.state;A.setBlending(pi),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let B=p!==Zn&&this.type===Zn,G=p===Zn&&this.type!==Zn;for(let U=0,L=C.length;U<L;U++){let H=C[U],N=H.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let K=N.getFrameExtents();if(i.multiply(K),s.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/K.x),i.x=s.x*K.x,N.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/K.y),i.y=s.y*K.y,N.mapSize.y=s.y)),N.map===null||B===!0||G===!0){let it=this.type!==Zn?{minFilter:un,magFilter:un}:{};N.map!==null&&N.map.dispose(),N.map=new jn(i.x,i.y,it),N.map.texture.name=H.name+".shadowMap",N.camera.updateProjectionMatrix()}r.setRenderTarget(N.map),r.clear();let tt=N.getViewportCount();for(let it=0;it<tt;it++){let yt=N.getViewport(it);o.set(s.x*yt.x,s.y*yt.y,s.x*yt.z,s.y*yt.w),A.viewport(o),N.updateMatrices(H,it),n=N.getFrustum(),v(P,T,N.camera,H,this.type)}N.isPointLightShadow!==!0&&this.type===Zn&&w(N,T),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(g,x,_)};function w(C,P){let T=t.update(y);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new jn(i.x,i.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,r.setRenderTarget(C.mapPass),r.clear(),r.renderBufferDirect(P,null,T,u,y,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,r.setRenderTarget(C.map),r.clear(),r.renderBufferDirect(P,null,T,f,y,null)}function b(C,P,T,g){let x=null,_=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(_!==void 0)x=_;else if(x=T.isPointLight===!0?c:a,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let A=x.uuid,B=P.uuid,G=l[A];G===void 0&&(G={},l[A]=G);let U=G[B];U===void 0&&(U=x.clone(),G[B]=U,P.addEventListener("dispose",I)),x=U}if(x.visible=P.visible,x.wireframe=P.wireframe,g===Zn?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:d[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let A=r.properties.get(x);A.light=T}return x}function v(C,P,T,g,x){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===Zn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let B=t.update(C),G=C.material;if(Array.isArray(G)){let U=B.groups;for(let L=0,H=U.length;L<H;L++){let N=U[L],K=G[N.materialIndex];if(K&&K.visible){let tt=b(C,K,g,x);C.onBeforeShadow(r,C,P,T,B,tt,N),r.renderBufferDirect(T,null,B,tt,C,N),C.onAfterShadow(r,C,P,T,B,tt,N)}}}else if(G.visible){let U=b(C,G,g,x);C.onBeforeShadow(r,C,P,T,B,U,null),r.renderBufferDirect(T,null,B,U,C,null),C.onAfterShadow(r,C,P,T,B,U,null)}}let A=C.children;for(let B=0,G=A.length;B<G;B++)v(A[B],P,T,g,x)}function I(C){C.target.removeEventListener("dispose",I);for(let T in l){let g=l[T],x=C.target.uuid;x in g&&(g[x].dispose(),delete g[x])}}}var qg={[Pa]:Ia,[Ga]:Da,[Wa]:Ua,[_s]:La,[Ia]:Pa,[Da]:Ga,[Ua]:Wa,[La]:_s};function Yg(r,t){function e(){let F=!1,lt=new de,Y=null,j=new de(0,0,0,0);return{setMask:function(mt){Y!==mt&&!F&&(r.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){F=mt},setClear:function(mt,dt,zt,Ee,Ye){Ye===!0&&(mt*=Ee,dt*=Ee,zt*=Ee),lt.set(mt,dt,zt,Ee),j.equals(lt)===!1&&(r.clearColor(mt,dt,zt,Ee),j.copy(lt))},reset:function(){F=!1,Y=null,j.set(-1,0,0,0)}}}function n(){let F=!1,lt=!1,Y=null,j=null,mt=null;return{setReversed:function(dt){if(lt!==dt){let zt=t.get("EXT_clip_control");lt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let Ee=mt;mt=null,this.setClear(Ee)}lt=dt},getReversed:function(){return lt},setTest:function(dt){dt?ct(r.DEPTH_TEST):It(r.DEPTH_TEST)},setMask:function(dt){Y!==dt&&!F&&(r.depthMask(dt),Y=dt)},setFunc:function(dt){if(lt&&(dt=qg[dt]),j!==dt){switch(dt){case Pa:r.depthFunc(r.NEVER);break;case Ia:r.depthFunc(r.ALWAYS);break;case Ga:r.depthFunc(r.LESS);break;case _s:r.depthFunc(r.LEQUAL);break;case Wa:r.depthFunc(r.EQUAL);break;case La:r.depthFunc(r.GEQUAL);break;case Da:r.depthFunc(r.GREATER);break;case Ua:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}j=dt}},setLocked:function(dt){F=dt},setClear:function(dt){mt!==dt&&(lt&&(dt=1-dt),r.clearDepth(dt),mt=dt)},reset:function(){F=!1,Y=null,j=null,mt=null,lt=!1}}}function i(){let F=!1,lt=null,Y=null,j=null,mt=null,dt=null,zt=null,Ee=null,Ye=null;return{setTest:function(ae){F||(ae?ct(r.STENCIL_TEST):It(r.STENCIL_TEST))},setMask:function(ae){lt!==ae&&!F&&(r.stencilMask(ae),lt=ae)},setFunc:function(ae,_n,Fn){(Y!==ae||j!==_n||mt!==Fn)&&(r.stencilFunc(ae,_n,Fn),Y=ae,j=_n,mt=Fn)},setOp:function(ae,_n,Fn){(dt!==ae||zt!==_n||Ee!==Fn)&&(r.stencilOp(ae,_n,Fn),dt=ae,zt=_n,Ee=Fn)},setLocked:function(ae){F=ae},setClear:function(ae){Ye!==ae&&(r.clearStencil(ae),Ye=ae)},reset:function(){F=!1,lt=null,Y=null,j=null,mt=null,dt=null,zt=null,Ee=null,Ye=null}}}let s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,f=[],M=null,y=!1,m=null,p=null,w=null,b=null,v=null,I=null,C=null,P=new Pt(0,0,0),T=0,g=!1,x=null,_=null,A=null,B=null,G=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,H=0,N=r.getParameter(r.VERSION);N.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(N)[1]),L=H>=1):N.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),L=H>=2);let K=null,tt={},it=r.getParameter(r.SCISSOR_BOX),yt=r.getParameter(r.VIEWPORT),Wt=new de().fromArray(it),Z=new de().fromArray(yt);function st(F,lt,Y,j){let mt=new Uint8Array(4),dt=r.createTexture();r.bindTexture(F,dt),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let zt=0;zt<Y;zt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(lt,0,r.RGBA,1,1,j,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(lt+zt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return dt}let St={};St[r.TEXTURE_2D]=st(r.TEXTURE_2D,r.TEXTURE_2D,1),St[r.TEXTURE_CUBE_MAP]=st(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[r.TEXTURE_2D_ARRAY]=st(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),St[r.TEXTURE_3D]=st(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(r.DEPTH_TEST),o.setFunc(_s),Mt(!1),pt(kl),ct(r.CULL_FACE),W(pi);function ct(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function It(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function Dt(F,lt){return d[F]!==lt?(r.bindFramebuffer(F,lt),d[F]=lt,F===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=lt),F===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=lt),!0):!1}function Vt(F,lt){let Y=f,j=!1;if(F){Y=u.get(lt),Y===void 0&&(Y=[],u.set(lt,Y));let mt=F.textures;if(Y.length!==mt.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let dt=0,zt=mt.length;dt<zt;dt++)Y[dt]=r.COLOR_ATTACHMENT0+dt;Y.length=mt.length,j=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,j=!0);j&&r.drawBuffers(Y)}function pe(F){return M!==F?(r.useProgram(F),M=F,!0):!1}let V={[Ui]:r.FUNC_ADD,[bd]:r.FUNC_SUBTRACT,[Sd]:r.FUNC_REVERSE_SUBTRACT};V[wd]=r.MIN,V[Ed]=r.MAX;let et={[Td]:r.ZERO,[Ad]:r.ONE,[Rd]:r.SRC_COLOR,[Ba]:r.SRC_ALPHA,[Wd]:r.SRC_ALPHA_SATURATE,[Id]:r.DST_COLOR,[Cd]:r.DST_ALPHA,[Bd]:r.ONE_MINUS_SRC_COLOR,[Ca]:r.ONE_MINUS_SRC_ALPHA,[Gd]:r.ONE_MINUS_DST_COLOR,[Pd]:r.ONE_MINUS_DST_ALPHA,[Ld]:r.CONSTANT_COLOR,[Dd]:r.ONE_MINUS_CONSTANT_COLOR,[Ud]:r.CONSTANT_ALPHA,[Nd]:r.ONE_MINUS_CONSTANT_ALPHA};function W(F,lt,Y,j,mt,dt,zt,Ee,Ye,ae){if(F===pi){y===!0&&(It(r.BLEND),y=!1);return}if(y===!1&&(ct(r.BLEND),y=!0),F!==vd){if(F!==m||ae!==g){if((p!==Ui||v!==Ui)&&(r.blendEquation(r.FUNC_ADD),p=Ui,v=Ui),ae)switch(F){case gs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qe:r.blendFunc(r.ONE,r.ONE);break;case Hl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Vl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case gs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qe:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Hl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Vl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,b=null,I=null,C=null,P.set(0,0,0),T=0,m=F,g=ae}return}mt=mt||lt,dt=dt||Y,zt=zt||j,(lt!==p||mt!==v)&&(r.blendEquationSeparate(V[lt],V[mt]),p=lt,v=mt),(Y!==w||j!==b||dt!==I||zt!==C)&&(r.blendFuncSeparate(et[Y],et[j],et[dt],et[zt]),w=Y,b=j,I=dt,C=zt),(Ee.equals(P)===!1||Ye!==T)&&(r.blendColor(Ee.r,Ee.g,Ee.b,Ye),P.copy(Ee),T=Ye),m=F,g=!1}function Gt(F,lt){F.side===on?It(r.CULL_FACE):ct(r.CULL_FACE);let Y=F.side===Ke;lt&&(Y=!Y),Mt(Y),F.blending===gs&&F.transparent===!1?W(pi):W(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let j=F.stencilWrite;a.setTest(j),j&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ct(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):It(r.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(F){x!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),x=F)}function pt(F){F!==xd?(ct(r.CULL_FACE),F!==_&&(F===kl?r.cullFace(r.BACK):F===yd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):It(r.CULL_FACE),_=F}function ot(F){F!==A&&(L&&r.lineWidth(F),A=F)}function Ct(F,lt,Y){F?(ct(r.POLYGON_OFFSET_FILL),(B!==lt||G!==Y)&&(r.polygonOffset(lt,Y),B=lt,G=Y)):It(r.POLYGON_OFFSET_FILL)}function ut(F){F?ct(r.SCISSOR_TEST):It(r.SCISSOR_TEST)}function R(F){F===void 0&&(F=r.TEXTURE0+U-1),K!==F&&(r.activeTexture(F),K=F)}function S(F,lt,Y){Y===void 0&&(K===null?Y=r.TEXTURE0+U-1:Y=K);let j=tt[Y];j===void 0&&(j={type:void 0,texture:void 0},tt[Y]=j),(j.type!==F||j.texture!==lt)&&(K!==Y&&(r.activeTexture(Y),K=Y),r.bindTexture(F,lt||St[F]),j.type=F,j.texture=lt)}function k(){let F=tt[K];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{r.compressedTexImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{r.texSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{r.texSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{r.texStorage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{r.texStorage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(F){Wt.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Wt.copy(F))}function bt(F){Z.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function Qt(F,lt){let Y=l.get(lt);Y===void 0&&(Y=new WeakMap,l.set(lt,Y));let j=Y.get(F);j===void 0&&(j=r.getUniformBlockIndex(lt,F.name),Y.set(F,j))}function Xt(F,lt){let j=l.get(lt).get(F);c.get(lt)!==j&&(r.uniformBlockBinding(lt,j,F.__bindingPointIndex),c.set(lt,j))}function me(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},K=null,tt={},d={},u=new WeakMap,f=[],M=null,y=!1,m=null,p=null,w=null,b=null,v=null,I=null,C=null,P=new Pt(0,0,0),T=0,g=!1,x=null,_=null,A=null,B=null,G=null,Wt.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ct,disable:It,bindFramebuffer:Dt,drawBuffers:Vt,useProgram:pe,setBlending:W,setMaterial:Gt,setFlipSided:Mt,setCullFace:pt,setLineWidth:ot,setPolygonOffset:Ct,setScissorTest:ut,activeTexture:R,bindTexture:S,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:vt,texImage3D:Lt,updateUBOMapping:Qt,uniformBlockBinding:Xt,texStorage2D:te,texStorage3D:nt,texSubImage2D:$,texSubImage3D:Rt,compressedTexSubImage2D:ht,compressedTexSubImage3D:_t,scissor:Nt,viewport:bt,reset:me}}function Fh(r,t,e,n){let i=Zg(n);switch(e){case nu:return r*t;case su:return r*t;case ru:return r*t*2;case Qc:return r*t/i.components*i.byteLength;case jc:return r*t/i.components*i.byteLength;case ou:return r*t*2/i.components*i.byteLength;case tl:return r*t*2/i.components*i.byteLength;case iu:return r*t*3/i.components*i.byteLength;case Tn:return r*t*4/i.components*i.byteLength;case el:return r*t*4/i.components*i.byteLength;case Jr:case Kr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Qr:case jr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ka:case Va:return Math.max(r,16)*Math.max(t,8)/4;case za:case Ha:return Math.max(r,8)*Math.max(t,8)/2;case Xa:case qa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ya:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case to:case cc:case lc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case au:case hc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case uc:case dc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zg(r){switch(r){case Qn:case jh:return{byteLength:1,components:1};case nr:case tu:case cr:return{byteLength:2,components:1};case Jc:case Kc:return{byteLength:2,components:4};case zi:case $c:case Gn:return{byteLength:4,components:1};case eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function $g(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ot,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(R,S){return f?new OffscreenCanvas(R,S):io("canvas")}function y(R,S,k){let J=1,Q=ut(R);if((Q.width>k||Q.height>k)&&(J=k/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(J*Q.width),Rt=Math.floor(J*Q.height);d===void 0&&(d=M($,Rt));let ht=S?M($,Rt):d;return ht.width=$,ht.height=Rt,ht.getContext("2d").drawImage(R,0,0,$,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Rt+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){r.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(R,S,k,J,Q=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=S;if(S===r.RED&&(k===r.FLOAT&&($=r.R32F),k===r.HALF_FLOAT&&($=r.R16F),k===r.UNSIGNED_BYTE&&($=r.R8)),S===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&($=r.R8UI),k===r.UNSIGNED_SHORT&&($=r.R16UI),k===r.UNSIGNED_INT&&($=r.R32UI),k===r.BYTE&&($=r.R8I),k===r.SHORT&&($=r.R16I),k===r.INT&&($=r.R32I)),S===r.RG&&(k===r.FLOAT&&($=r.RG32F),k===r.HALF_FLOAT&&($=r.RG16F),k===r.UNSIGNED_BYTE&&($=r.RG8)),S===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&($=r.RG8UI),k===r.UNSIGNED_SHORT&&($=r.RG16UI),k===r.UNSIGNED_INT&&($=r.RG32UI),k===r.BYTE&&($=r.RG8I),k===r.SHORT&&($=r.RG16I),k===r.INT&&($=r.RG32I)),S===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&($=r.RGB8UI),k===r.UNSIGNED_SHORT&&($=r.RGB16UI),k===r.UNSIGNED_INT&&($=r.RGB32UI),k===r.BYTE&&($=r.RGB8I),k===r.SHORT&&($=r.RGB16I),k===r.INT&&($=r.RGB32I)),S===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&($=r.RGBA8UI),k===r.UNSIGNED_SHORT&&($=r.RGBA16UI),k===r.UNSIGNED_INT&&($=r.RGBA32UI),k===r.BYTE&&($=r.RGBA8I),k===r.SHORT&&($=r.RGBA16I),k===r.INT&&($=r.RGBA32I)),S===r.RGB&&k===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),S===r.RGBA){let Rt=Q?Po:ee.getTransfer(J);k===r.FLOAT&&($=r.RGBA32F),k===r.HALF_FLOAT&&($=r.RGBA16F),k===r.UNSIGNED_BYTE&&($=Rt===he?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(R,S){let k;return R?S===null||S===zi||S===Ss?k=r.DEPTH24_STENCIL8:S===Gn?k=r.DEPTH32F_STENCIL8:S===nr&&(k=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===zi||S===Ss?k=r.DEPTH_COMPONENT24:S===Gn?k=r.DEPTH_COMPONENT32F:S===nr&&(k=r.DEPTH_COMPONENT16),k}function I(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==un&&R.minFilter!==In?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=R.target;S.removeEventListener("dispose",C),T(S),S.isVideoTexture&&h.delete(S)}function P(R){let S=R.target;S.removeEventListener("dispose",P),x(S)}function T(R){let S=n.get(R);if(S.__webglInit===void 0)return;let k=R.source,J=u.get(k);if(J){let Q=J[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&g(R),Object.keys(J).length===0&&u.delete(k)}n.remove(R)}function g(R){let S=n.get(R);r.deleteTexture(S.__webglTexture);let k=R.source,J=u.get(k);delete J[S.__cacheKey],o.memory.textures--}function x(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let Q=0;Q<S.__webglFramebuffer[J].length;Q++)r.deleteFramebuffer(S.__webglFramebuffer[J][Q]);else r.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)r.deleteFramebuffer(S.__webglFramebuffer[J]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=R.textures;for(let J=0,Q=k.length;J<Q;J++){let $=n.get(k[J]);$.__webglTexture&&(r.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(k[J])}n.remove(R)}let _=0;function A(){_=0}function B(){let R=_;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),_+=1,R}function G(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function U(R,S){let k=n.get(R);if(R.isVideoTexture&&ot(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,R,S);return}}e.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+S)}function L(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Z(k,R,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+S)}function H(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Z(k,R,S);return}e.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+S)}function N(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){st(k,R,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+S)}let K={[er]:r.REPEAT,[Fi]:r.CLAMP_TO_EDGE,[Oa]:r.MIRRORED_REPEAT},tt={[un]:r.NEAREST,[Yd]:r.NEAREST_MIPMAP_NEAREST,[_r]:r.NEAREST_MIPMAP_LINEAR,[In]:r.LINEAR,[$o]:r.LINEAR_MIPMAP_NEAREST,[Oi]:r.LINEAR_MIPMAP_LINEAR},it={[Kd]:r.NEVER,[sf]:r.ALWAYS,[Qd]:r.LESS,[lu]:r.LEQUAL,[jd]:r.EQUAL,[nf]:r.GEQUAL,[tf]:r.GREATER,[ef]:r.NOTEQUAL};function yt(R,S){if(S.type===Gn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===In||S.magFilter===$o||S.magFilter===_r||S.magFilter===Oi||S.minFilter===In||S.minFilter===$o||S.minFilter===_r||S.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,K[S.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,K[S.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,K[S.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,tt[S.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,tt[S.minFilter]),S.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,it[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===un||S.minFilter!==_r&&S.minFilter!==Oi||S.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Wt(R,S){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",C));let J=S.source,Q=u.get(J);Q===void 0&&(Q={},u.set(J,Q));let $=G(S);if($!==R.__cacheKey){Q[$]===void 0&&(Q[$]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[$].usedTimes++;let Rt=Q[R.__cacheKey];Rt!==void 0&&(Q[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&g(S)),R.__cacheKey=$,R.__webglTexture=Q[$].texture}return k}function Z(R,S,k){let J=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=r.TEXTURE_3D);let Q=Wt(R,S),$=S.source;e.bindTexture(J,R.__webglTexture,r.TEXTURE0+k);let Rt=n.get($);if($.version!==Rt.__version||Q===!0){e.activeTexture(r.TEXTURE0+k);let ht=ee.getPrimaries(ee.workingColorSpace),_t=S.colorSpace===di?null:ee.getPrimaries(S.colorSpace),te=S.colorSpace===di||ht===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let nt=y(S.image,!1,i.maxTextureSize);nt=Ct(S,nt);let vt=s.convert(S.format,S.colorSpace),Lt=s.convert(S.type),Nt=b(S.internalFormat,vt,Lt,S.colorSpace,S.isVideoTexture);yt(J,S);let bt,Qt=S.mipmaps,Xt=S.isVideoTexture!==!0,me=Rt.__version===void 0||Q===!0,F=$.dataReady,lt=I(S,nt);if(S.isDepthTexture)Nt=v(S.format===ws,S.type),me&&(Xt?e.texStorage2D(r.TEXTURE_2D,1,Nt,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,Nt,nt.width,nt.height,0,vt,Lt,null));else if(S.isDataTexture)if(Qt.length>0){Xt&&me&&e.texStorage2D(r.TEXTURE_2D,lt,Nt,Qt[0].width,Qt[0].height);for(let Y=0,j=Qt.length;Y<j;Y++)bt=Qt[Y],Xt?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,bt.width,bt.height,vt,Lt,bt.data):e.texImage2D(r.TEXTURE_2D,Y,Nt,bt.width,bt.height,0,vt,Lt,bt.data);S.generateMipmaps=!1}else Xt?(me&&e.texStorage2D(r.TEXTURE_2D,lt,Nt,nt.width,nt.height),F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,nt.width,nt.height,vt,Lt,nt.data)):e.texImage2D(r.TEXTURE_2D,0,Nt,nt.width,nt.height,0,vt,Lt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&me&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,Nt,Qt[0].width,Qt[0].height,nt.depth);for(let Y=0,j=Qt.length;Y<j;Y++)if(bt=Qt[Y],S.format!==Tn)if(vt!==null)if(Xt){if(F)if(S.layerUpdates.size>0){let mt=Fh(bt.width,bt.height,S.format,S.type);for(let dt of S.layerUpdates){let zt=bt.data.subarray(dt*mt/bt.data.BYTES_PER_ELEMENT,(dt+1)*mt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,dt,bt.width,bt.height,1,vt,zt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,bt.width,bt.height,nt.depth,vt,bt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,Nt,bt.width,bt.height,nt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?F&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,bt.width,bt.height,nt.depth,vt,Lt,bt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,Nt,bt.width,bt.height,nt.depth,0,vt,Lt,bt.data)}else{Xt&&me&&e.texStorage2D(r.TEXTURE_2D,lt,Nt,Qt[0].width,Qt[0].height);for(let Y=0,j=Qt.length;Y<j;Y++)bt=Qt[Y],S.format!==Tn?vt!==null?Xt?F&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,bt.width,bt.height,vt,bt.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,Nt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,bt.width,bt.height,vt,Lt,bt.data):e.texImage2D(r.TEXTURE_2D,Y,Nt,bt.width,bt.height,0,vt,Lt,bt.data)}else if(S.isDataArrayTexture)if(Xt){if(me&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,Nt,nt.width,nt.height,nt.depth),F)if(S.layerUpdates.size>0){let Y=Fh(nt.width,nt.height,S.format,S.type);for(let j of S.layerUpdates){let mt=nt.data.subarray(j*Y/nt.data.BYTES_PER_ELEMENT,(j+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,vt,Lt,mt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,Lt,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Nt,nt.width,nt.height,nt.depth,0,vt,Lt,nt.data);else if(S.isData3DTexture)Xt?(me&&e.texStorage3D(r.TEXTURE_3D,lt,Nt,nt.width,nt.height,nt.depth),F&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,Lt,nt.data)):e.texImage3D(r.TEXTURE_3D,0,Nt,nt.width,nt.height,nt.depth,0,vt,Lt,nt.data);else if(S.isFramebufferTexture){if(me)if(Xt)e.texStorage2D(r.TEXTURE_2D,lt,Nt,nt.width,nt.height);else{let Y=nt.width,j=nt.height;for(let mt=0;mt<lt;mt++)e.texImage2D(r.TEXTURE_2D,mt,Nt,Y,j,0,vt,Lt,null),Y>>=1,j>>=1}}else if(Qt.length>0){if(Xt&&me){let Y=ut(Qt[0]);e.texStorage2D(r.TEXTURE_2D,lt,Nt,Y.width,Y.height)}for(let Y=0,j=Qt.length;Y<j;Y++)bt=Qt[Y],Xt?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,vt,Lt,bt):e.texImage2D(r.TEXTURE_2D,Y,Nt,vt,Lt,bt);S.generateMipmaps=!1}else if(Xt){if(me){let Y=ut(nt);e.texStorage2D(r.TEXTURE_2D,lt,Nt,Y.width,Y.height)}F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt,Lt,nt)}else e.texImage2D(r.TEXTURE_2D,0,Nt,vt,Lt,nt);m(S)&&p(J),Rt.__version=$.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function st(R,S,k){if(S.image.length!==6)return;let J=Wt(R,S),Q=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+k);let $=n.get(Q);if(Q.version!==$.__version||J===!0){e.activeTexture(r.TEXTURE0+k);let Rt=ee.getPrimaries(ee.workingColorSpace),ht=S.colorSpace===di?null:ee.getPrimaries(S.colorSpace),_t=S.colorSpace===di||Rt===ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let te=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,vt=[];for(let j=0;j<6;j++)!te&&!nt?vt[j]=y(S.image[j],!0,i.maxCubemapSize):vt[j]=nt?S.image[j].image:S.image[j],vt[j]=Ct(S,vt[j]);let Lt=vt[0],Nt=s.convert(S.format,S.colorSpace),bt=s.convert(S.type),Qt=b(S.internalFormat,Nt,bt,S.colorSpace),Xt=S.isVideoTexture!==!0,me=$.__version===void 0||J===!0,F=Q.dataReady,lt=I(S,Lt);yt(r.TEXTURE_CUBE_MAP,S);let Y;if(te){Xt&&me&&e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,Qt,Lt.width,Lt.height);for(let j=0;j<6;j++){Y=vt[j].mipmaps;for(let mt=0;mt<Y.length;mt++){let dt=Y[mt];S.format!==Tn?Nt!==null?Xt?F&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,0,0,dt.width,dt.height,Nt,dt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,Qt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,0,0,dt.width,dt.height,Nt,bt,dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,Qt,dt.width,dt.height,0,Nt,bt,dt.data)}}}else{if(Y=S.mipmaps,Xt&&me){Y.length>0&&lt++;let j=ut(vt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,Qt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){Xt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,vt[j].width,vt[j].height,Nt,bt,vt[j].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qt,vt[j].width,vt[j].height,0,Nt,bt,vt[j].data);for(let mt=0;mt<Y.length;mt++){let zt=Y[mt].image[j].image;Xt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,0,0,zt.width,zt.height,Nt,bt,zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,Qt,zt.width,zt.height,0,Nt,bt,zt.data)}}else{Xt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Nt,bt,vt[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qt,Nt,bt,vt[j]);for(let mt=0;mt<Y.length;mt++){let dt=Y[mt];Xt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,0,0,Nt,bt,dt.image[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,Qt,Nt,bt,dt.image[j])}}}m(S)&&p(r.TEXTURE_CUBE_MAP),$.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function St(R,S,k,J,Q,$){let Rt=s.convert(k.format,k.colorSpace),ht=s.convert(k.type),_t=b(k.internalFormat,Rt,ht,k.colorSpace),te=n.get(S),nt=n.get(k);if(nt.__renderTarget=S,!te.__hasExternalTextures){let vt=Math.max(1,S.width>>$),Lt=Math.max(1,S.height>>$);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,$,_t,vt,Lt,S.depth,0,Rt,ht,null):e.texImage2D(Q,$,_t,vt,Lt,0,Rt,ht,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),pt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,Q,nt.__webglTexture,0,Mt(S)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,Q,nt.__webglTexture,$),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(R,S,k){if(r.bindRenderbuffer(r.RENDERBUFFER,R),S.depthBuffer){let J=S.depthTexture,Q=J&&J.isDepthTexture?J.type:null,$=v(S.stencilBuffer,Q),Rt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=Mt(S);pt(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht,$,S.width,S.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht,$,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,$,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Rt,r.RENDERBUFFER,R)}else{let J=S.textures;for(let Q=0;Q<J.length;Q++){let $=J[Q],Rt=s.convert($.format,$.colorSpace),ht=s.convert($.type),_t=b($.internalFormat,Rt,ht,$.colorSpace),te=Mt(S);k&&pt(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,te,_t,S.width,S.height):pt(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,_t,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,_t,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function It(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),U(S.depthTexture,0);let Q=J.__webglTexture,$=Mt(S);if(S.depthTexture.format===Ms)pt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(S.depthTexture.format===ws)pt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Dt(R){let S=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=J}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");It(S.__webglFramebuffer,R)}else if(k){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=r.createRenderbuffer(),ct(S.__webglDepthbuffer[J],R,!1);else{let Q=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,$)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ct(S.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,Q)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Vt(R,S,k){let J=n.get(R);S!==void 0&&St(J.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&Dt(R)}function pe(R){let S=R.texture,k=n.get(R),J=n.get(S);R.addEventListener("dispose",P);let Q=R.textures,$=R.isWebGLCubeRenderTarget===!0,Rt=Q.length>1;if(Rt||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=S.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ht]=[];for(let _t=0;_t<S.mipmaps.length;_t++)k.__webglFramebuffer[ht][_t]=r.createFramebuffer()}else k.__webglFramebuffer[ht]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)k.__webglFramebuffer[ht]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(Rt)for(let ht=0,_t=Q.length;ht<_t;ht++){let te=n.get(Q[ht]);te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&pt(R)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){let _t=Q[ht];k.__webglColorRenderbuffer[ht]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[ht]);let te=s.convert(_t.format,_t.colorSpace),nt=s.convert(_t.type),vt=b(_t.internalFormat,te,nt,_t.colorSpace,R.isXRRenderTarget===!0),Lt=Mt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,vt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,k.__webglColorRenderbuffer[ht])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if($){e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),yt(r.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)St(k.__webglFramebuffer[ht][_t],R,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,_t);else St(k.__webglFramebuffer[ht],R,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ht=0,_t=Q.length;ht<_t;ht++){let te=Q[ht],nt=n.get(te);e.bindTexture(r.TEXTURE_2D,nt.__webglTexture),yt(r.TEXTURE_2D,te),St(k.__webglFramebuffer,R,te,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,0),m(te)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ht=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),yt(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)St(k.__webglFramebuffer[_t],R,S,r.COLOR_ATTACHMENT0,ht,_t);else St(k.__webglFramebuffer,R,S,r.COLOR_ATTACHMENT0,ht,0);m(S)&&p(ht),e.unbindTexture()}R.depthBuffer&&Dt(R)}function V(R){let S=R.textures;for(let k=0,J=S.length;k<J;k++){let Q=S[k];if(m(Q)){let $=w(R),Rt=n.get(Q).__webglTexture;e.bindTexture($,Rt),p($),e.unbindTexture()}}}let et=[],W=[];function Gt(R){if(R.samples>0){if(pt(R)===!1){let S=R.textures,k=R.width,J=R.height,Q=r.COLOR_BUFFER_BIT,$=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Rt=n.get(R),ht=S.length>1;if(ht)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),ht){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[_t]);let te=n.get(S[_t]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,te,0)}r.blitFramebuffer(0,0,k,J,0,0,k,J,Q,r.NEAREST),c===!0&&(et.length=0,W.length=0,et.push(r.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&(et.push($),W.push($),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,W)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ht)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[_t]);let te=n.get(S[_t]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,te,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Mt(R){return Math.min(i.maxSamples,R.samples)}function pt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ot(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ct(R,S){let k=R.colorSpace,J=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Is&&k!==di&&(ee.getTransfer(k)===he?(J!==Tn||Q!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function ut(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=A,this.setTexture2D=U,this.setTexture2DArray=L,this.setTexture3D=H,this.setTextureCube=N,this.rebindTextures=Vt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=pt}function Jg(r,t){function e(n,i=di){let s,o=ee.getTransfer(i);if(n===Qn)return r.UNSIGNED_BYTE;if(n===Jc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Kc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===jh)return r.BYTE;if(n===tu)return r.SHORT;if(n===nr)return r.UNSIGNED_SHORT;if(n===$c)return r.INT;if(n===zi)return r.UNSIGNED_INT;if(n===Gn)return r.FLOAT;if(n===cr)return r.HALF_FLOAT;if(n===nu)return r.ALPHA;if(n===iu)return r.RGB;if(n===Tn)return r.RGBA;if(n===su)return r.LUMINANCE;if(n===ru)return r.LUMINANCE_ALPHA;if(n===Ms)return r.DEPTH_COMPONENT;if(n===ws)return r.DEPTH_STENCIL;if(n===Qc)return r.RED;if(n===jc)return r.RED_INTEGER;if(n===ou)return r.RG;if(n===tl)return r.RG_INTEGER;if(n===el)return r.RGBA_INTEGER;if(n===Jr||n===Kr||n===Qr||n===jr)if(o===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Jr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Jr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===ka||n===Ha||n===Va)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===za)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===Ya)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xa||n===qa)return o===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ya)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===$a||n===Ja||n===Ka||n===Qa||n===ja||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Za)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===to||n===cc||n===lc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===to)return o===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===au||n===hc||n===uc||n===dc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===to)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Bc=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ve=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,M=.005;l.inputState.pinching&&u>f+M?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-M&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new an,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:Qg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pc=class extends xi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,M=null,y=new Cc,m=e.getContextAttributes(),p=null,w=null,b=[],v=[],I=new Ot,C=null,P=new ke;P.viewport=new de;let T=new ke;T.viewport=new de;let g=[P,T],x=new Bc,_=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=b[Z];return st===void 0&&(st=new tr,b[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=b[Z];return st===void 0&&(st=new tr,b[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=b[Z];return st===void 0&&(st=new tr,b[Z]=st),st.getHandSpace()};function B(Z){let st=v.indexOf(Z.inputSource);if(st===-1)return;let St=b[st];St!==void 0&&(St.update(Z.inputSource,Z.frame,l||o),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",U);for(let Z=0;Z<b.length;Z++){let st=v[Z];st!==null&&(v[Z]=null,b[Z].disconnect(st))}_=null,A=null,y.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,w=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return M},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",G),i.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),i.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new jn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,St=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?ws:Ms,St=m.stencil?Ss:zi);let It={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(It),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new jn(u.textureWidth,u.textureHeight,{format:Tn,type:Qn,depthTexture:new po(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Wt.setContext(i),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function U(Z){for(let st=0;st<Z.removed.length;st++){let St=Z.removed[st],ct=v.indexOf(St);ct>=0&&(v[ct]=null,b[ct].disconnect(St))}for(let st=0;st<Z.added.length;st++){let St=Z.added[st],ct=v.indexOf(St);if(ct===-1){for(let Dt=0;Dt<b.length;Dt++)if(Dt>=v.length){v.push(St),ct=Dt;break}else if(v[Dt]===null){v[Dt]=St,ct=Dt;break}if(ct===-1)break}let It=b[ct];It&&It.connect(St)}}let L=new D,H=new D;function N(Z,st,St){L.setFromMatrixPosition(st.matrixWorld),H.setFromMatrixPosition(St.matrixWorld);let ct=L.distanceTo(H),It=st.projectionMatrix.elements,Dt=St.projectionMatrix.elements,Vt=It[14]/(It[10]-1),pe=It[14]/(It[10]+1),V=(It[9]+1)/It[5],et=(It[9]-1)/It[5],W=(It[8]-1)/It[0],Gt=(Dt[8]+1)/Dt[0],Mt=Vt*W,pt=Vt*Gt,ot=ct/(-W+Gt),Ct=ot*-W;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ct),Z.translateZ(ot),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),It[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let ut=Vt+ot,R=pe+ot,S=Mt-Ct,k=pt+(ct-Ct),J=V*pe/R*ut,Q=et*pe/R*ut;Z.projectionMatrix.makePerspective(S,k,J,Q,ut,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function K(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let st=Z.near,St=Z.far;y.texture!==null&&(y.depthNear>0&&(st=y.depthNear),y.depthFar>0&&(St=y.depthFar)),x.near=T.near=P.near=st,x.far=T.far=P.far=St,(_!==x.near||A!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),_=x.near,A=x.far),P.layers.mask=Z.layers.mask|2,T.layers.mask=Z.layers.mask|4,x.layers.mask=P.layers.mask|T.layers.mask;let ct=Z.parent,It=x.cameras;K(x,ct);for(let Dt=0;Dt<It.length;Dt++)K(It[Dt],ct);It.length===2?N(x,P,T):x.projectionMatrix.copy(P.projectionMatrix),tt(Z,x,ct)};function tt(Z,st,St){St===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=mc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let it=null;function yt(Z,st){if(h=st.getViewerPose(l||o),M=st,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let ct=!1;St.length!==x.cameras.length&&(x.cameras.length=0,ct=!0);for(let Dt=0;Dt<St.length;Dt++){let Vt=St[Dt],pe=null;if(f!==null)pe=f.getViewport(Vt);else{let et=d.getViewSubImage(u,Vt);pe=et.viewport,Dt===0&&(t.setRenderTargetTextures(w,et.colorTexture,u.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(w))}let V=g[Dt];V===void 0&&(V=new ke,V.layers.enable(Dt),V.viewport=new de,g[Dt]=V),V.matrix.fromArray(Vt.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Vt.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(pe.x,pe.y,pe.width,pe.height),Dt===0&&(x.matrix.copy(V.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ct===!0&&x.cameras.push(V)}let It=i.enabledFeatures;if(It&&It.includes("depth-sensing")){let Dt=d.getDepthInformation(St[0]);Dt&&Dt.isValid&&Dt.texture&&y.init(t,Dt,i.renderState)}}for(let St=0;St<b.length;St++){let ct=v[St],It=b[St];ct!==null&&It!==void 0&&It.update(ct,st,l||o)}it&&it(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),M=null}let Wt=new fu;Wt.setAnimationLoop(yt),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}},Li=new Wn,tM=new jt;function eM(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,du(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),M(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,w,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),b=w.envMap,v=w.envMapRotation;b&&(m.envMap.value=b,Li.copy(v),Li.x*=-1,Li.y*=-1,Li.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(Li)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function M(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function nM(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){let v=b.program;n.uniformBlockBinding(w,v)}function l(w,b){let v=i[w.id];v===void 0&&(M(w),v=h(w),i[w.id]=v,w.addEventListener("dispose",m));let I=b.program;n.updateUBOMapping(w,I);let C=t.render.frame;s[w.id]!==C&&(u(w),s[w.id]=C)}function h(w){let b=d();w.__bindingPointIndex=b;let v=r.createBuffer(),I=w.__size,C=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,I,C),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,v),v}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let b=i[w.id],v=w.uniforms,I=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let C=0,P=v.length;C<P;C++){let T=Array.isArray(v[C])?v[C]:[v[C]];for(let g=0,x=T.length;g<x;g++){let _=T[g];if(f(_,C,g,I)===!0){let A=_.__offset,B=Array.isArray(_.value)?_.value:[_.value],G=0;for(let U=0;U<B.length;U++){let L=B[U],H=y(L);typeof L=="number"||typeof L=="boolean"?(_.__data[0]=L,r.bufferSubData(r.UNIFORM_BUFFER,A+G,_.__data)):L.isMatrix3?(_.__data[0]=L.elements[0],_.__data[1]=L.elements[1],_.__data[2]=L.elements[2],_.__data[3]=0,_.__data[4]=L.elements[3],_.__data[5]=L.elements[4],_.__data[6]=L.elements[5],_.__data[7]=0,_.__data[8]=L.elements[6],_.__data[9]=L.elements[7],_.__data[10]=L.elements[8],_.__data[11]=0):(L.toArray(_.__data,G),G+=H.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,A,_.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(w,b,v,I){let C=w.value,P=b+"_"+v;if(I[P]===void 0)return typeof C=="number"||typeof C=="boolean"?I[P]=C:I[P]=C.clone(),!0;{let T=I[P];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return I[P]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function M(w){let b=w.uniforms,v=0,I=16;for(let P=0,T=b.length;P<T;P++){let g=Array.isArray(b[P])?b[P]:[b[P]];for(let x=0,_=g.length;x<_;x++){let A=g[x],B=Array.isArray(A.value)?A.value:[A.value];for(let G=0,U=B.length;G<U;G++){let L=B[G],H=y(L),N=v%I,K=N%H.boundary,tt=N+K;v+=K,tt!==0&&I-tt<H.storage&&(v+=I-tt),A.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=v,v+=H.storage}}}let C=v%I;return C>0&&(v+=I-C),w.__size=v,w.__cache={},this}function y(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function p(){for(let w in i)r.deleteBuffer(i[w]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}var mo=class{constructor(t={}){let{canvas:e=of(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let M=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=mi,this.toneMappingExposure=1;let v=this,I=!1,C=0,P=0,T=null,g=-1,x=null,_=new de,A=new de,B=null,G=new Pt(0),U=0,L=e.width,H=e.height,N=1,K=null,tt=null,it=new de(0,0,L,H),yt=new de(0,0,L,H),Wt=!1,Z=new sr,st=!1,St=!1,ct=new jt,It=new jt,Dt=new D,Vt=new de,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function et(){return T===null?N:1}let W=n;function Gt(E,O){return e.getContext(E,O)}try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),W===null){let O="webgl2";if(W=Gt(O,E),W===null)throw Gt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Mt,pt,ot,Ct,ut,R,S,k,J,Q,$,Rt,ht,_t,te,nt,vt,Lt,Nt,bt,Qt,Xt,me,F;function lt(){Mt=new xm(W),Mt.init(),Xt=new Jg(W,Mt),pt=new dm(W,Mt,t,Xt),ot=new Yg(W,Mt),pt.reverseDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),Ct=new vm(W),ut=new Wg,R=new $g(W,Mt,ot,ut,pt,Xt,Ct),S=new pm(v),k=new Mm(v),J=new Rf(W),me=new hm(W,J),Q=new ym(W,J,Ct,me),$=new Sm(W,Q,J,Ct),Nt=new bm(W,pt,R),nt=new fm(ut),Rt=new Gg(v,S,k,Mt,pt,me,nt),ht=new eM(v,ut),_t=new Dg,te=new kg(Mt),Lt=new lm(v,S,k,ot,$,f,c),vt=new Xg(v,$,pt),F=new nM(W,Ct,pt,ot),bt=new um(W,Mt,Ct),Qt=new _m(W,Mt,Ct),Ct.programs=Rt.programs,v.capabilities=pt,v.extensions=Mt,v.properties=ut,v.renderLists=_t,v.shadowMap=vt,v.state=ot,v.info=Ct}lt();let Y=new Pc(v,W);this.xr=Y,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=Mt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Mt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(E){E!==void 0&&(N=E,this.setSize(L,H,!1))},this.getSize=function(E){return E.set(L,H)},this.setSize=function(E,O,X=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=E,H=O,e.width=Math.floor(E*N),e.height=Math.floor(O*N),X===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(L*N,H*N).floor()},this.setDrawingBufferSize=function(E,O,X){L=E,H=O,N=X,e.width=Math.floor(E*X),e.height=Math.floor(O*X),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(_)},this.getViewport=function(E){return E.copy(it)},this.setViewport=function(E,O,X,q){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,O,X,q),ot.viewport(_.copy(it).multiplyScalar(N).round())},this.getScissor=function(E){return E.copy(yt)},this.setScissor=function(E,O,X,q){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,O,X,q),ot.scissor(A.copy(yt).multiplyScalar(N).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(E){ot.setScissorTest(Wt=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(E=!0,O=!0,X=!0){let q=0;if(E){let z=!1;if(T!==null){let rt=T.texture.format;z=rt===el||rt===tl||rt===jc}if(z){let rt=T.texture.type,ft=rt===Qn||rt===zi||rt===nr||rt===Ss||rt===Jc||rt===Kc,Et=Lt.getClearColor(),Tt=Lt.getClearAlpha(),Ft=Et.r,kt=Et.g,At=Et.b;ft?(M[0]=Ft,M[1]=kt,M[2]=At,M[3]=Tt,W.clearBufferuiv(W.COLOR,0,M)):(y[0]=Ft,y[1]=kt,y[2]=At,y[3]=Tt,W.clearBufferiv(W.COLOR,0,y))}else q|=W.COLOR_BUFFER_BIT}O&&(q|=W.DEPTH_BUFFER_BIT),X&&(q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),_t.dispose(),te.dispose(),ut.dispose(),S.dispose(),k.dispose(),$.dispose(),me.dispose(),F.dispose(),Rt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Sl),Y.removeEventListener("sessionend",wl),Ri.stop()};function j(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let E=Ct.autoReset,O=vt.enabled,X=vt.autoUpdate,q=vt.needsUpdate,z=vt.type;lt(),Ct.autoReset=E,vt.enabled=O,vt.autoUpdate=X,vt.needsUpdate=q,vt.type=z}function dt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function zt(E){let O=E.target;O.removeEventListener("dispose",zt),Ee(O)}function Ee(E){Ye(E),ut.remove(E)}function Ye(E){let O=ut.get(E).programs;O!==void 0&&(O.forEach(function(X){Rt.releaseProgram(X)}),E.isShaderMaterial&&Rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,X,q,z,rt){O===null&&(O=pe);let ft=z.isMesh&&z.matrixWorld.determinant()<0,Et=od(E,O,X,q,z);ot.setMaterial(q,ft);let Tt=X.index,Ft=1;if(q.wireframe===!0){if(Tt=Q.getWireframeAttribute(X),Tt===void 0)return;Ft=2}let kt=X.drawRange,At=X.attributes.position,ie=kt.start*Ft,ge=(kt.start+kt.count)*Ft;rt!==null&&(ie=Math.max(ie,rt.start*Ft),ge=Math.min(ge,(rt.start+rt.count)*Ft)),Tt!==null?(ie=Math.max(ie,0),ge=Math.min(ge,Tt.count)):At!=null&&(ie=Math.max(ie,0),ge=Math.min(ge,At.count));let ye=ge-ie;if(ye<0||ye===1/0)return;me.setup(z,q,Et,X,Tt);let sn,re=bt;if(Tt!==null&&(sn=J.get(Tt),re=Qt,re.setIndex(sn)),z.isMesh)q.wireframe===!0?(ot.setLineWidth(q.wireframeLinewidth*et()),re.setMode(W.LINES)):re.setMode(W.TRIANGLES);else if(z.isLine){let Bt=q.linewidth;Bt===void 0&&(Bt=1),ot.setLineWidth(Bt*et()),z.isLineSegments?re.setMode(W.LINES):z.isLineLoop?re.setMode(W.LINE_LOOP):re.setMode(W.LINE_STRIP)}else z.isPoints?re.setMode(W.POINTS):z.isSprite&&re.setMode(W.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)re.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))re.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Bt=z._multiDrawStarts,On=z._multiDrawCounts,oe=z._multiDrawCount,vn=Tt?J.get(Tt).bytesPerElement:1,Zi=ut.get(q).currentProgram.getUniforms();for(let cn=0;cn<oe;cn++)Zi.setValue(W,"_gl_DrawID",cn),re.render(Bt[cn]/vn,On[cn])}else if(z.isInstancedMesh)re.renderInstances(ie,ye,z.count);else if(X.isInstancedBufferGeometry){let Bt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,On=Math.min(X.instanceCount,Bt);re.renderInstances(ie,ye,On)}else re.render(ie,ye)};function ae(E,O,X){E.transparent===!0&&E.side===on&&E.forceSinglePass===!1?(E.side=Ke,E.needsUpdate=!0,gr(E,O,X),E.side=Mi,E.needsUpdate=!0,gr(E,O,X),E.side=on):gr(E,O,X)}this.compile=function(E,O,X=null){X===null&&(X=E),p=te.get(X),p.init(O),b.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==X&&E.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let q=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let rt=z.material;if(rt)if(Array.isArray(rt))for(let ft=0;ft<rt.length;ft++){let Et=rt[ft];ae(Et,X,z),q.add(Et)}else ae(rt,X,z),q.add(rt)}),b.pop(),p=null,q},this.compileAsync=function(E,O,X=null){let q=this.compile(E,O,X);return new Promise(z=>{function rt(){if(q.forEach(function(ft){ut.get(ft).currentProgram.isReady()&&q.delete(ft)}),q.size===0){z(E);return}setTimeout(rt,10)}Mt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let _n=null;function Fn(E){_n&&_n(E)}function Sl(){Ri.stop()}function wl(){Ri.start()}let Ri=new fu;Ri.setAnimationLoop(Fn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(E){_n=E,Y.setAnimationLoop(E),E===null?Ri.stop():Ri.start()},Y.addEventListener("sessionstart",Sl),Y.addEventListener("sessionend",wl),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,T),p=te.get(E,b.length),p.init(O),b.push(p),It.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Z.setFromProjectionMatrix(It),St=this.localClippingEnabled,st=nt.init(this.clippingPlanes,St),m=_t.get(E,w.length),m.init(),w.push(m),Y.enabled===!0&&Y.isPresenting===!0){let rt=v.xr.getDepthSensingMesh();rt!==null&&Xo(rt,O,-1/0,v.sortObjects)}Xo(E,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(K,tt),V=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,V&&Lt.addToRenderList(m,E),this.info.render.frame++,st===!0&&nt.beginShadows();let X=p.state.shadowsArray;vt.render(X,E,O),st===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,z=m.transmissive;if(p.setupLights(),O.isArrayCamera){let rt=O.cameras;if(z.length>0)for(let ft=0,Et=rt.length;ft<Et;ft++){let Tt=rt[ft];Tl(q,z,E,Tt)}V&&Lt.render(E);for(let ft=0,Et=rt.length;ft<Et;ft++){let Tt=rt[ft];El(m,E,Tt,Tt.viewport)}}else z.length>0&&Tl(q,z,E,O),V&&Lt.render(E),El(m,E,O);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(v,E,O),me.resetDefaultState(),g=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],st===!0&&nt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Xo(E,O,X,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){q&&Vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(It);let ft=$.update(E),Et=E.material;Et.visible&&m.push(E,ft,Et,X,Vt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){let ft=$.update(E),Et=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Vt.copy(E.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Vt.copy(ft.boundingSphere.center)),Vt.applyMatrix4(E.matrixWorld).applyMatrix4(It)),Array.isArray(Et)){let Tt=ft.groups;for(let Ft=0,kt=Tt.length;Ft<kt;Ft++){let At=Tt[Ft],ie=Et[At.materialIndex];ie&&ie.visible&&m.push(E,ft,ie,X,Vt.z,At)}}else Et.visible&&m.push(E,ft,Et,X,Vt.z,null)}}let rt=E.children;for(let ft=0,Et=rt.length;ft<Et;ft++)Xo(rt[ft],O,X,q)}function El(E,O,X,q){let z=E.opaque,rt=E.transmissive,ft=E.transparent;p.setupLightsView(X),st===!0&&nt.setGlobalState(v.clippingPlanes,X),q&&ot.viewport(_.copy(q)),z.length>0&&mr(z,O,X),rt.length>0&&mr(rt,O,X),ft.length>0&&mr(ft,O,X),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Tl(E,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new jn(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?cr:Qn,minFilter:Oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let rt=p.state.transmissionRenderTarget[q.id],ft=q.viewport||_;rt.setSize(ft.z,ft.w);let Et=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(G),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),V&&Lt.render(X);let Tt=v.toneMapping;v.toneMapping=mi;let Ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),st===!0&&nt.setGlobalState(v.clippingPlanes,q),mr(E,X,q),R.updateMultisampleRenderTarget(rt),R.updateRenderTargetMipmap(rt),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let At=0,ie=O.length;At<ie;At++){let ge=O[At],ye=ge.object,sn=ge.geometry,re=ge.material,Bt=ge.group;if(re.side===on&&ye.layers.test(q.layers)){let On=re.side;re.side=Ke,re.needsUpdate=!0,Al(ye,X,q,sn,re,Bt),re.side=On,re.needsUpdate=!0,kt=!0}}kt===!0&&(R.updateMultisampleRenderTarget(rt),R.updateRenderTargetMipmap(rt))}v.setRenderTarget(Et),v.setClearColor(G,U),Ft!==void 0&&(q.viewport=Ft),v.toneMapping=Tt}function mr(E,O,X){let q=O.isScene===!0?O.overrideMaterial:null;for(let z=0,rt=E.length;z<rt;z++){let ft=E[z],Et=ft.object,Tt=ft.geometry,Ft=q===null?ft.material:q,kt=ft.group;Et.layers.test(X.layers)&&Al(Et,O,X,Tt,Ft,kt)}}function Al(E,O,X,q,z,rt){E.onBeforeRender(v,O,X,q,z,rt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(v,O,X,q,E,rt),z.transparent===!0&&z.side===on&&z.forceSinglePass===!1?(z.side=Ke,z.needsUpdate=!0,v.renderBufferDirect(X,O,q,z,E,rt),z.side=Mi,z.needsUpdate=!0,v.renderBufferDirect(X,O,q,z,E,rt),z.side=on):v.renderBufferDirect(X,O,q,z,E,rt),E.onAfterRender(v,O,X,q,z,rt)}function gr(E,O,X){O.isScene!==!0&&(O=pe);let q=ut.get(E),z=p.state.lights,rt=p.state.shadowsArray,ft=z.state.version,Et=Rt.getParameters(E,z.state,rt,O,X),Tt=Rt.getProgramCacheKey(Et),Ft=q.programs;q.environment=E.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(E.isMeshStandardMaterial?k:S).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",zt),Ft=new Map,q.programs=Ft);let kt=Ft.get(Tt);if(kt!==void 0){if(q.currentProgram===kt&&q.lightsStateVersion===ft)return Bl(E,Et),kt}else Et.uniforms=Rt.getUniforms(E),E.onBeforeCompile(Et,v),kt=Rt.acquireProgram(Et,Tt),Ft.set(Tt,kt),q.uniforms=Et.uniforms;let At=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(At.clippingPlanes=nt.uniform),Bl(E,Et),q.needsLights=cd(E),q.lightsStateVersion=ft,q.needsLights&&(At.ambientLightColor.value=z.state.ambient,At.lightProbe.value=z.state.probe,At.directionalLights.value=z.state.directional,At.directionalLightShadows.value=z.state.directionalShadow,At.spotLights.value=z.state.spot,At.spotLightShadows.value=z.state.spotShadow,At.rectAreaLights.value=z.state.rectArea,At.ltc_1.value=z.state.rectAreaLTC1,At.ltc_2.value=z.state.rectAreaLTC2,At.pointLights.value=z.state.point,At.pointLightShadows.value=z.state.pointShadow,At.hemisphereLights.value=z.state.hemi,At.directionalShadowMap.value=z.state.directionalShadowMap,At.directionalShadowMatrix.value=z.state.directionalShadowMatrix,At.spotShadowMap.value=z.state.spotShadowMap,At.spotLightMatrix.value=z.state.spotLightMatrix,At.spotLightMap.value=z.state.spotLightMap,At.pointShadowMap.value=z.state.pointShadowMap,At.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=kt,q.uniformsList=null,kt}function Rl(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=ys.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Bl(E,O){let X=ut.get(E);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function od(E,O,X,q,z){O.isScene!==!0&&(O=pe),R.resetTextureUnits();let rt=O.fog,ft=q.isMeshStandardMaterial?O.environment:null,Et=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Is,Tt=(q.isMeshStandardMaterial?k:S).get(q.envMap||ft),Ft=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,kt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),At=!!X.morphAttributes.position,ie=!!X.morphAttributes.normal,ge=!!X.morphAttributes.color,ye=mi;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ye=v.toneMapping);let sn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,re=sn!==void 0?sn.length:0,Bt=ut.get(q),On=p.state.lights;if(st===!0&&(St===!0||E!==x)){let pn=E===x&&q.id===g;nt.setState(q,E,pn)}let oe=!1;q.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==On.state.version||Bt.outputColorSpace!==Et||z.isBatchedMesh&&Bt.batching===!1||!z.isBatchedMesh&&Bt.batching===!0||z.isBatchedMesh&&Bt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Bt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Bt.instancing===!1||!z.isInstancedMesh&&Bt.instancing===!0||z.isSkinnedMesh&&Bt.skinning===!1||!z.isSkinnedMesh&&Bt.skinning===!0||z.isInstancedMesh&&Bt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Bt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Bt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Bt.instancingMorph===!1&&z.morphTexture!==null||Bt.envMap!==Tt||q.fog===!0&&Bt.fog!==rt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==nt.numPlanes||Bt.numIntersection!==nt.numIntersection)||Bt.vertexAlphas!==Ft||Bt.vertexTangents!==kt||Bt.morphTargets!==At||Bt.morphNormals!==ie||Bt.morphColors!==ge||Bt.toneMapping!==ye||Bt.morphTargetsCount!==re)&&(oe=!0):(oe=!0,Bt.__version=q.version);let vn=Bt.currentProgram;oe===!0&&(vn=gr(q,O,z));let Zi=!1,cn=!1,Ls=!1,_e=vn.getUniforms(),Bn=Bt.uniforms;if(ot.useProgram(vn.program)&&(Zi=!0,cn=!0,Ls=!0),q.id!==g&&(g=q.id,cn=!0),Zi||x!==E){ot.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),cf(ct),lf(ct),_e.setValue(W,"projectionMatrix",ct)):_e.setValue(W,"projectionMatrix",E.projectionMatrix),_e.setValue(W,"viewMatrix",E.matrixWorldInverse);let ni=_e.map.cameraPosition;ni!==void 0&&ni.setValue(W,Dt.setFromMatrixPosition(E.matrixWorld)),pt.logarithmicDepthBuffer&&_e.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_e.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,cn=!0,Ls=!0)}if(z.isSkinnedMesh){_e.setOptional(W,z,"bindMatrix"),_e.setOptional(W,z,"bindMatrixInverse");let pn=z.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),_e.setValue(W,"boneTexture",pn.boneTexture,R))}z.isBatchedMesh&&(_e.setOptional(W,z,"batchingTexture"),_e.setValue(W,"batchingTexture",z._matricesTexture,R),_e.setOptional(W,z,"batchingIdTexture"),_e.setValue(W,"batchingIdTexture",z._indirectTexture,R),_e.setOptional(W,z,"batchingColorTexture"),z._colorsTexture!==null&&_e.setValue(W,"batchingColorTexture",z._colorsTexture,R));let Ds=X.morphAttributes;if((Ds.position!==void 0||Ds.normal!==void 0||Ds.color!==void 0)&&Nt.update(z,X,vn),(cn||Bt.receiveShadow!==z.receiveShadow)&&(Bt.receiveShadow=z.receiveShadow,_e.setValue(W,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Bn.envMap.value=Tt,Bn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Bn.envMapIntensity.value=O.environmentIntensity),cn&&(_e.setValue(W,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&ad(Bn,Ls),rt&&q.fog===!0&&ht.refreshFogUniforms(Bn,rt),ht.refreshMaterialUniforms(Bn,q,N,H,p.state.transmissionRenderTarget[E.id]),ys.upload(W,Rl(Bt),Bn,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ys.upload(W,Rl(Bt),Bn,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_e.setValue(W,"center",z.center),_e.setValue(W,"modelViewMatrix",z.modelViewMatrix),_e.setValue(W,"normalMatrix",z.normalMatrix),_e.setValue(W,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let pn=q.uniformsGroups;for(let ni=0,ii=pn.length;ni<ii;ni++){let Cl=pn[ni];F.update(Cl,vn),F.bind(Cl,vn)}}return vn}function ad(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function cd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,O,X){ut.get(E.texture).__webglTexture=O,ut.get(E.depthTexture).__webglTexture=X;let q=ut.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){let X=ut.get(E);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,X=0){T=E,C=O,P=X;let q=!0,z=null,rt=!1,ft=!1;if(E){let Tt=ut.get(E);if(Tt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(W.FRAMEBUFFER,null),q=!1;else if(Tt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Tt.__hasExternalTextures)R.rebindTextures(E,ut.get(E.texture).__webglTexture,ut.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let At=E.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&ut.has(At)&&(E.width!==At.image.width||E.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Ft=E.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(ft=!0);let kt=ut.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?z=kt[O][X]:z=kt[O],rt=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?z=ut.get(E).__webglMultisampledFramebuffer:Array.isArray(kt)?z=kt[X]:z=kt,_.copy(E.viewport),A.copy(E.scissor),B=E.scissorTest}else _.copy(it).multiplyScalar(N).floor(),A.copy(yt).multiplyScalar(N).floor(),B=Wt;if(ot.bindFramebuffer(W.FRAMEBUFFER,z)&&q&&ot.drawBuffers(E,z),ot.viewport(_),ot.scissor(A),ot.setScissorTest(B),rt){let Tt=ut.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,X)}else if(ft){let Tt=ut.get(E.texture),Ft=O||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Tt.__webglTexture,X||0,Ft)}g=-1},this.readRenderTargetPixels=function(E,O,X,q,z,rt,ft){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ft!==void 0&&(Et=Et[ft]),Et){ot.bindFramebuffer(W.FRAMEBUFFER,Et);try{let Tt=E.texture,Ft=Tt.format,kt=Tt.type;if(!pt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&X>=0&&X<=E.height-z&&W.readPixels(O,X,q,z,Xt.convert(Ft),Xt.convert(kt),rt)}finally{let Tt=T!==null?ut.get(T).__webglFramebuffer:null;ot.bindFramebuffer(W.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(E,O,X,q,z,rt,ft){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ft!==void 0&&(Et=Et[ft]),Et){let Tt=E.texture,Ft=Tt.format,kt=Tt.type;if(!pt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-q&&X>=0&&X<=E.height-z){ot.bindFramebuffer(W.FRAMEBUFFER,Et);let At=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,At),W.bufferData(W.PIXEL_PACK_BUFFER,rt.byteLength,W.STREAM_READ),W.readPixels(O,X,q,z,Xt.convert(Ft),Xt.convert(kt),0);let ie=T!==null?ut.get(T).__webglFramebuffer:null;ot.bindFramebuffer(W.FRAMEBUFFER,ie);let ge=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await af(W,ge,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,At),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,rt),W.deleteBuffer(At),W.deleteSync(ge),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,X=0){E.isTexture!==!0&&(Qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);let q=Math.pow(2,-X),z=Math.floor(E.image.width*q),rt=Math.floor(E.image.height*q),ft=O!==null?O.x:0,Et=O!==null?O.y:0;R.setTexture2D(E,0),W.copyTexSubImage2D(W.TEXTURE_2D,X,0,0,ft,Et,z,rt),ot.unbindTexture()},this.copyTextureToTexture=function(E,O,X=null,q=null,z=0){E.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],O=arguments[2],z=arguments[3]||0,X=null);let rt,ft,Et,Tt,Ft,kt,At,ie,ge,ye=E.isCompressedTexture?E.mipmaps[z]:E.image;X!==null?(rt=X.max.x-X.min.x,ft=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,Tt=X.min.x,Ft=X.min.y,kt=X.isBox3?X.min.z:0):(rt=ye.width,ft=ye.height,Et=ye.depth||1,Tt=0,Ft=0,kt=0),q!==null?(At=q.x,ie=q.y,ge=q.z):(At=0,ie=0,ge=0);let sn=Xt.convert(O.format),re=Xt.convert(O.type),Bt;O.isData3DTexture?(R.setTexture3D(O,0),Bt=W.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Bt=W.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Bt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,O.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,O.unpackAlignment);let On=W.getParameter(W.UNPACK_ROW_LENGTH),oe=W.getParameter(W.UNPACK_IMAGE_HEIGHT),vn=W.getParameter(W.UNPACK_SKIP_PIXELS),Zi=W.getParameter(W.UNPACK_SKIP_ROWS),cn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,ye.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ye.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Tt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ft),W.pixelStorei(W.UNPACK_SKIP_IMAGES,kt);let Ls=E.isDataArrayTexture||E.isData3DTexture,_e=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Bn=ut.get(E),Ds=ut.get(O),pn=ut.get(Bn.__renderTarget),ni=ut.get(Ds.__renderTarget);ot.bindFramebuffer(W.READ_FRAMEBUFFER,pn.__webglFramebuffer),ot.bindFramebuffer(W.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let ii=0;ii<Et;ii++)Ls&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ut.get(E).__webglTexture,z,kt+ii),E.isDepthTexture?(_e&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ut.get(O).__webglTexture,z,ge+ii),W.blitFramebuffer(Tt,Ft,rt,ft,At,ie,rt,ft,W.DEPTH_BUFFER_BIT,W.NEAREST)):_e?W.copyTexSubImage3D(Bt,z,At,ie,ge+ii,Tt,Ft,rt,ft):W.copyTexSubImage2D(Bt,z,At,ie,ge+ii,Tt,Ft,rt,ft);ot.bindFramebuffer(W.READ_FRAMEBUFFER,null),ot.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else _e?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(Bt,z,At,ie,ge,rt,ft,Et,sn,re,ye.data):O.isCompressedArrayTexture?W.compressedTexSubImage3D(Bt,z,At,ie,ge,rt,ft,Et,sn,ye.data):W.texSubImage3D(Bt,z,At,ie,ge,rt,ft,Et,sn,re,ye):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,z,At,ie,rt,ft,sn,re,ye.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,z,At,ie,ye.width,ye.height,sn,ye.data):W.texSubImage2D(W.TEXTURE_2D,z,At,ie,rt,ft,sn,re,ye);W.pixelStorei(W.UNPACK_ROW_LENGTH,On),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,oe),W.pixelStorei(W.UNPACK_SKIP_PIXELS,vn),W.pixelStorei(W.UNPACK_SKIP_ROWS,Zi),W.pixelStorei(W.UNPACK_SKIP_IMAGES,cn),z===0&&O.generateMipmaps&&W.generateMipmap(Bt),ot.unbindTexture()},this.copyTextureToTexture3D=function(E,O,X=null,q=null,z=0){return E.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,E=arguments[2],O=arguments[3],z=arguments[4]||0),Qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,X,q,z)},this.initRenderTarget=function(E){ut.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){C=0,P=0,T=null,ot.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}},Ts=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rr=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ic=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new D,go=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fn=class extends Ln{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hs,Xs=new D,us=new D,ds=new D,fs=new Ot,qs=new Ot,xu=new jt,zr=new D,Ys=new D,kr=new D,Oh=new Ot,Ea=new Ot,zh=new Ot,Mn=class extends Fe{constructor(t=new fn){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ic(e,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new go(n,3,0,!1)),hs.setAttribute("uv",new go(n,2,3,!1))}this.geometry=hs,this.material=t,this.center=new Ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),xu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-ds.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;Hr(zr.set(-.5,-.5,0),ds,o,us,i,s),Hr(Ys.set(.5,-.5,0),ds,o,us,i,s),Hr(kr.set(.5,.5,0),ds,o,us,i,s),Oh.set(0,0),Ea.set(1,0),zh.set(1,1);let a=t.ray.intersectTriangle(zr,Ys,kr,!1,Xs);if(a===null&&(Hr(Ys.set(-.5,.5,0),ds,o,us,i,s),Ea.set(0,1),a=t.ray.intersectTriangle(zr,kr,Ys,!1,Xs),a===null))return;let c=t.ray.origin.distanceTo(Xs);c<t.near||c>t.far||e.push({distance:c,point:Xs.clone(),uv:fi.getInterpolation(Xs,zr,Ys,kr,Oh,Ea,zh,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Hr(r,t,e,n,i,s){fs.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(qs.x=s*fs.x-i*fs.y,qs.y=i*fs.x+s*fs.y):qs.copy(fs),r.copy(t),r.x+=qs.x,r.y+=qs.y,r.applyMatrix4(xu)}var Gc=class extends an{constructor(t=null,e=1,n=1,i,s,o,a,c,l=un,h=un,d,u){super(null,o,a,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mo=class extends we{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ps=new jt,kh=new jt,Vr=[],Hh=new ti,iM=new jt,Zs=new xt,$s=new ei,yi=class extends xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,iM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Hh.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),$s.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union($s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),t.ray.intersectsSphere($s)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ps),kh.multiplyMatrices(n,ps),Zs.matrixWorld=kh,Zs.raycast(t,Vr);for(let o=0,a=Vr.length;o<a;o++){let c=Vr[o];c.instanceId=s,c.object=this,e.push(c)}Vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gc(new Float32Array(i*this.count),i,this.count,Qc,Gn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var or=class extends Ln{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xo=new D,yo=new D,Vh=new jt,Js=new ir,Xr=new ei,Ta=new D,Xh=new D,_o=class extends Fe{constructor(t=new Te,e=new or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)xo.fromBufferAttribute(e,i-1),yo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=xo.distanceTo(yo);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Xr.radius+=s,t.ray.intersectsSphere(Xr)===!1)return;Vh.copy(i).invert(),Js.copy(t.ray).applyMatrix4(Vh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),M=Math.min(h.count,o.start+o.count);for(let y=f,m=M-1;y<m;y+=l){let p=h.getX(y),w=h.getX(y+1),b=qr(this,t,Js,c,p,w);b&&e.push(b)}if(this.isLineLoop){let y=h.getX(M-1),m=h.getX(f),p=qr(this,t,Js,c,y,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),M=Math.min(u.count,o.start+o.count);for(let y=f,m=M-1;y<m;y+=l){let p=qr(this,t,Js,c,y,y+1);p&&e.push(p)}if(this.isLineLoop){let y=qr(this,t,Js,c,M-1,f);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function qr(r,t,e,n,i,s){let o=r.geometry.attributes.position;if(xo.fromBufferAttribute(o,i),yo.fromBufferAttribute(o,s),e.distanceSqToSegment(xo,yo,Ta,Xh)>n)return;Ta.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Ta);if(!(c<t.near||c>t.far))return{distance:c,point:Xh.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var _i=class extends Ln{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qh=new jt,Wc=new ir,Yr=new ei,Zr=new D,As=class extends Fe{constructor(t=new Te,e=new _i){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Yr.radius+=s,t.ray.intersectsSphere(Yr)===!1)return;qh.copy(i).invert(),Wc.copy(t.ray).applyMatrix4(qh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let M=u,y=f;M<y;M++){let m=l.getX(M);Zr.fromBufferAttribute(d,m),Yh(Zr,m,c,i,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let M=u,y=f;M<y;M++)Zr.fromBufferAttribute(d,M),Yh(Zr,M,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Yh(r,t,e,n,i,s,o){let a=Wc.distanceSqToPoint(r);if(a<e){let c=new D;Wc.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var vo=class extends an{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var je=class r extends Te{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],M=0,y=[],m=n/2,p=0;w(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function w(){let v=new D,I=new D,C=0,P=(e-t)/n;for(let T=0;T<=s;T++){let g=[],x=T/s,_=x*(e-t)+t;for(let A=0;A<=i;A++){let B=A/i,G=B*c+a,U=Math.sin(G),L=Math.cos(G);I.x=_*U,I.y=-x*n+m,I.z=_*L,d.push(I.x,I.y,I.z),v.set(U,P,L).normalize(),u.push(v.x,v.y,v.z),f.push(B,1-x),g.push(M++)}y.push(g)}for(let T=0;T<i;T++)for(let g=0;g<s;g++){let x=y[g][T],_=y[g+1][T],A=y[g+1][T+1],B=y[g][T+1];(t>0||g!==0)&&(h.push(x,_,B),C+=3),(e>0||g!==s-1)&&(h.push(_,A,B),C+=3)}l.addGroup(p,C,0),p+=C}function b(v){let I=M,C=new Ot,P=new D,T=0,g=v===!0?t:e,x=v===!0?1:-1;for(let A=1;A<=i;A++)d.push(0,m*x,0),u.push(0,x,0),f.push(.5,.5),M++;let _=M;for(let A=0;A<=i;A++){let G=A/i*c+a,U=Math.cos(G),L=Math.sin(G);P.x=g*L,P.y=m*x,P.z=g*U,d.push(P.x,P.y,P.z),u.push(0,x,0),C.x=U*.5+.5,C.y=L*.5*x+.5,f.push(C.x,C.y),M++}for(let A=0;A<i;A++){let B=I+A,G=_+A;v===!0?h.push(G,G+1,B):h.push(G+1,G,B),T+=3}l.addGroup(p,T,v===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ar=class r extends je{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bo=class r extends Te{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(s.slice(),3)),this.setAttribute("uv",new fe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let b=new D,v=new D,I=new D;for(let C=0;C<e.length;C+=3)f(e[C+0],b),f(e[C+1],v),f(e[C+2],I),c(b,v,I,w)}function c(w,b,v,I){let C=I+1,P=[];for(let T=0;T<=C;T++){P[T]=[];let g=w.clone().lerp(v,T/C),x=b.clone().lerp(v,T/C),_=C-T;for(let A=0;A<=_;A++)A===0&&T===C?P[T][A]=g:P[T][A]=g.clone().lerp(x,A/_)}for(let T=0;T<C;T++)for(let g=0;g<2*(C-T)-1;g++){let x=Math.floor(g/2);g%2===0?(u(P[T][x+1]),u(P[T+1][x]),u(P[T][x])):(u(P[T][x+1]),u(P[T+1][x+1]),u(P[T+1][x]))}}function l(w){let b=new D;for(let v=0;v<s.length;v+=3)b.x=s[v+0],b.y=s[v+1],b.z=s[v+2],b.normalize().multiplyScalar(w),s[v+0]=b.x,s[v+1]=b.y,s[v+2]=b.z}function h(){let w=new D;for(let b=0;b<s.length;b+=3){w.x=s[b+0],w.y=s[b+1],w.z=s[b+2];let v=m(w)/2/Math.PI+.5,I=p(w)/Math.PI+.5;o.push(v,1-I)}M(),d()}function d(){for(let w=0;w<o.length;w+=6){let b=o[w+0],v=o[w+2],I=o[w+4],C=Math.max(b,v,I),P=Math.min(b,v,I);C>.9&&P<.1&&(b<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),I<.2&&(o[w+4]+=1))}}function u(w){s.push(w.x,w.y,w.z)}function f(w,b){let v=w*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function M(){let w=new D,b=new D,v=new D,I=new D,C=new Ot,P=new Ot,T=new Ot;for(let g=0,x=0;g<s.length;g+=9,x+=6){w.set(s[g+0],s[g+1],s[g+2]),b.set(s[g+3],s[g+4],s[g+5]),v.set(s[g+6],s[g+7],s[g+8]),C.set(o[x+0],o[x+1]),P.set(o[x+2],o[x+3]),T.set(o[x+4],o[x+5]),I.copy(w).add(b).add(v).divideScalar(3);let _=m(I);y(C,x+0,w,_),y(P,x+2,b,_),y(T,x+4,v,_)}}function y(w,b,v,I){I<0&&w.x===1&&(o[b]=w.x-1),v.x===0&&v.z===0&&(o[b]=I/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},So=class r extends bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var wo=class r extends bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Eo=class r extends Te{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],d=t,u=(e-t)/i,f=new D,M=new Ot;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){let p=s+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),M.x=(f.x/e+1)/2,M.y=(f.y/e+1)/2,h.push(M.x,M.y)}d+=u}for(let y=0;y<i;y++){let m=y*(n+1);for(let p=0;p<n;p++){let w=p+m,b=w,v=w+n+1,I=w+n+2,C=w+1;a.push(b,v,C),a.push(v,I,C)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xn=class r extends Te{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new D,u=new D,f=[],M=[],y=[],m=[];for(let p=0;p<=n;p++){let w=[],b=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){let C=I/e;d.x=-t*Math.cos(i+C*s)*Math.sin(o+b*a),d.y=t*Math.cos(o+b*a),d.z=t*Math.sin(i+C*s)*Math.sin(o+b*a),M.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(C+v,1-b),w.push(l++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let b=h[p][w+1],v=h[p][w],I=h[p+1][w],C=h[p+1][w+1];(p!==0||o>0)&&f.push(b,v,C),(p!==n-1||c<Math.PI)&&f.push(v,I,C)}this.setIndex(f),this.setAttribute("position",new fe(M,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var To=class r extends Te{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new D,d=new D,u=new D;for(let f=0;f<=n;f++)for(let M=0;M<=i;M++){let y=M/i*s,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(M/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let M=1;M<=i;M++){let y=(i+1)*f+M-1,m=(i+1)*(f-1)+M-1,p=(i+1)*(f-1)+M,w=(i+1)*f+M;o.push(y,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $t=class extends Ln{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function $r(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function sM(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lc=class extends Rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ql:s=t,a=2*e-n;break;case Yl:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ql:o=t,c=2*n-e;break;case Yl:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,M=(n-e)/(i-e),y=M*M,m=y*M,p=-u*m+2*u*y-u*M,w=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*M+1,b=(-1-f)*m+(1.5+f)*y+.5*M,v=f*m-f*y;for(let I=0;I!==a;++I)s[I]=p*o[h+I]+w*o[l+I]+b*o[c+I]+v*o[d+I];return s}},Dc=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}},Uc=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$r(e,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$r(t.times,Array),values:$r(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case fc:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&sM(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Jo,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let M=0;M!==n;++M){let y=e[d+M];if(y!==e[u+M]||y!==e[f+M]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=fc;var ki=class extends An{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=eo;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends An{};Nc.prototype.ValueTypeName="color";var Fc=class extends An{};Fc.prototype.ValueTypeName="number";var Oc=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)dn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ao=class extends An{InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends An{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=eo;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends An{};zc.prototype.ValueTypeName="vector";var kc=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],M=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return M}return null}}},rM=new kc,Hc=class{constructor(t){this.manager=t!==void 0?t:rM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ro=class extends Bs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Aa=new jt,Zh=new D,$h=new D,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zh),$h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($h),e.updateMatrixWorld(),Aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Aa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Jh=new jt,Ks=new D,Ra=new D,Vc=class extends Bo{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ks),Ra.copy(n.position),Ra.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ra),n.updateMatrixWorld(),i.makeTranslation(-Ks.x,-Ks.y,-Ks.z),Jh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh)}},Cs=class extends Bs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Xc=class extends Bo{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Bs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Xc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Vi=class extends Bs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var il="\\[\\]\\.:\\/",oM=new RegExp("["+il+"]","g"),sl="[^"+il+"]",aM="[^"+il.replace("\\.","")+"]",cM=/((?:WC+[\/:])*)/.source.replace("WC",sl),lM=/(WCOD+)?/.source.replace("WCOD",aM),hM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),uM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),dM=new RegExp("^"+cM+lM+hM+uM+"$"),fM=["material","materials","bones","map"],qc=class{constructor(t,e,n){let i=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(oM,"")}static parseTrackName(t){let e=dM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);fM.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=qc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var rl=987654;function wt(){return rl=rl*1664525+1013904223>>>0,rl/4294967296}function Re(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function Be(r,t=!0){let e=new vo(r);return e.colorSpace=Je,t&&(e.wrapS=e.wrapT=er),e.anisotropy=4,e}function Ve(r,t,e,n,i,s=!0){for(let o=0;o<n;o++){let a=s?0:255;r.fillStyle=`rgba(${a},${a},${a},${wt()*i})`,r.fillRect(wt()*t,wt()*e,1+wt()*2,1+wt()*2)}}function Pe(r,t,e,n,i,s,o,a){for(let c=0;c<n;c++){let l=wt()*t,h=wt()*e,d=o+wt()*(a-o),u=r.createRadialGradient(l,h,0,l,h,d);u.addColorStop(0,`rgba(${i},${s*(.4+wt()*.6)})`),u.addColorStop(1,`rgba(${i},0)`),r.fillStyle=u,r.fillRect(l-d,h-d,d*2,d*2)}}function yu(){let e=Re(128,512),n=e.getContext("2d");n.fillStyle="#5a3a32",n.fillRect(0,0,128,512);for(let s=0;s<128;s+=16)n.fillStyle=s%32===0?"rgba(150,110,70,0.22)":"rgba(20,8,8,0.12)",n.fillRect(s,0,8,512);for(let s=0;s<24;s++)for(let o=0;o<4;o++)n.fillStyle="rgba(170,130,70,0.18)",n.beginPath(),n.arc(8+o*32,40+s*14,2.5,0,7),n.fill();let i=512*.76;n.fillStyle="#2a1a12",n.fillRect(0,i,128,512-i);for(let s=0;s<128;s+=32)n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(s,i,2,512-i);n.fillStyle="#3d2a1c",n.fillRect(0,i-6,128,8),n.fillStyle="#1a0f0a",n.fillRect(0,i+2,128,2),n.fillStyle="#2d1f18",n.fillRect(0,0,128,22),n.fillStyle="#4b372a",n.fillRect(0,20,128,4),Pe(n,128,512,14,"10,6,4",.55,14,60),Pe(n,128,512,5,"40,70,40",.25,10,30);for(let s=0;s<2;s++){n.fillStyle="rgba(190,170,140,0.25)";let o=wt()*128,a=40+wt()*250;n.beginPath(),n.moveTo(o,a),n.lineTo(o+10+wt()*16,a+6),n.lineTo(o+4,a+22+wt()*16),n.closePath(),n.fill()}return Ve(n,128,512,900,.3),Be(e)}function Un(r="#4b3322",t=32){let i=Re(128,128),s=i.getContext("2d");s.fillStyle=r,s.fillRect(0,0,128,128);for(let o=0;o<128;o+=t){s.fillStyle=`rgba(0,0,0,${.18+wt()*.18})`,s.fillRect(0,o,128,2),s.fillStyle=`rgba(255,220,170,${.02+wt()*.06})`,s.fillRect(0,o+3,128,t-4);for(let a=0;a<6;a++){s.strokeStyle=`rgba(0,0,0,${.1+wt()*.15})`,s.lineWidth=1;let c=o+4+wt()*(t-8);s.beginPath(),s.moveTo(0,c),s.bezierCurveTo(128*.3,c+wt()*3,128*.6,c-wt()*3,128,c),s.stroke()}s.fillStyle="rgba(0,0,0,0.3)",s.fillRect(wt()*128,o,1.5,t)}return Ve(s,128,128,400,.25),Be(i)}function _u(){let e=Re(128,32),n=e.getContext("2d");n.fillStyle="#6b4a2b",n.fillRect(0,0,128,32);for(let i=0;i<10;i++){n.strokeStyle=`rgba(30,15,5,${.25+wt()*.3})`,n.lineWidth=1;let s=3+wt()*26;n.beginPath(),n.moveTo(0,s),n.bezierCurveTo(128*.3,s+wt()*4-2,128*.6,s+wt()*4-2,128,s),n.stroke()}return n.fillStyle="rgba(0,0,0,0.5)",n.fillRect(0,0,128,2),n.fillRect(0,30,128,2),n.fillStyle="#222",n.beginPath(),n.arc(10,16,2,0,7),n.arc(118,16,2,0,7),n.fill(),Ve(n,128,32,120,.35),Be(e)}function pM(){let e=Re(128,128),n=e.getContext("2d");n.fillStyle="#5a1018",n.fillRect(0,0,128,128),n.strokeStyle="rgba(190,140,60,0.35)",n.lineWidth=2;for(let i=0;i<2;i++)for(let s=0;s<2;s++){let o=32+i*64,a=32+s*64;n.beginPath(),n.moveTo(o,a-22),n.lineTo(o+22,a),n.lineTo(o,a+22),n.lineTo(o-22,a),n.closePath(),n.stroke(),n.beginPath(),n.arc(o,a,8,0,7),n.stroke()}return Ve(n,128,128,1500,.22),Ve(n,128,128,500,.08,!1),Pe(n,128,128,5,"10,0,0",.45,10,30),Be(e)}function mM(){let e=Re(128,128),n=e.getContext("2d");for(let i=0;i<2;i++)for(let s=0;s<2;s++)n.fillStyle=(i+s)%2?"#1c1815":"#b8ab92",n.fillRect(i*64,s*64,64,64);return n.strokeStyle="rgba(0,0,0,0.5)",n.lineWidth=2,n.strokeRect(1,1,62,62),n.strokeRect(65,1,62,62),n.strokeRect(1,65,62,62),n.strokeRect(65,65,62,62),Pe(n,128,128,8,"30,20,10",.5,10,40),Ve(n,128,128,900,.3),Be(e)}function gM(){let e=Re(128,128),n=e.getContext("2d");return n.fillStyle="#4a4a48",n.fillRect(0,0,128,128),Pe(n,128,128,18,"15,15,15",.4,8,40),Pe(n,128,128,6,"90,90,86",.3,8,30),n.strokeStyle="rgba(0,0,0,0.5)",n.beginPath(),n.moveTo(0,20),n.lineTo(40,30),n.lineTo(70,22),n.lineTo(128,50),n.stroke(),Ve(n,128,128,1300,.3),Be(e)}function ol(){let e=Re(128,128),n=e.getContext("2d");n.fillStyle="#2a2420",n.fillRect(0,0,128,128),n.strokeStyle="rgba(0,0,0,0.5)",n.lineWidth=2;for(let i=0;i<128;i+=64)n.strokeRect(i,0,64,64),n.strokeRect(i,64,64,64);return Pe(n,128,128,12,"8,6,4",.55,10,45),Pe(n,128,128,4,"70,60,40",.25,10,25),Ve(n,128,128,600,.3),Be(e)}function Go(){let e=Re(128,256),n=e.getContext("2d");n.fillStyle="#3b2a1c",n.fillRect(0,0,128,256);for(let i=0;i<128;i+=21)n.fillStyle=`rgba(0,0,0,${.3+wt()*.2})`,n.fillRect(i,0,2,256),n.fillStyle=`rgba(255,210,150,${.04+wt()*.05})`,n.fillRect(i+2,0,18,256);n.fillStyle="#1b1b1d",n.fillRect(0,28,128,16),n.fillRect(0,212,128,16),n.fillStyle="#5b5b60";for(let i=8;i<128;i+=24)n.beginPath(),n.arc(i,36,2.5,0,7),n.arc(i,220,2.5,0,7),n.fill();return n.save(),n.translate(128/2,256/2),n.rotate(-.55),n.fillStyle="#6d4c2d",n.fillRect(-120,-9,240,18),n.fillStyle="rgba(0,0,0,0.4)",n.fillRect(-120,-9,240,2),n.restore(),n.save(),n.translate(128/2,256/2),n.rotate(.55),n.fillStyle="#5e4125",n.fillRect(-120,-9,240,18),n.fillStyle="rgba(0,0,0,0.4)",n.fillRect(-120,-9,240,2),n.restore(),Pe(n,128,256,8,"10,5,0",.5,10,40),Ve(n,128,256,700,.3),Be(e)}function al(){let e=Re(128,128),n=e.getContext("2d");for(let i=0;i<128;i+=8){let s=n.createLinearGradient(i,0,i+8,0);s.addColorStop(0,"#2a0409"),s.addColorStop(.5,"#7a0f1c"),s.addColorStop(1,"#2a0409"),n.fillStyle=s,n.fillRect(i,0,8,128)}return Pe(n,128,128,8,"0,0,0",.5,10,40),Ve(n,128,128,500,.3),Be(e)}function vu(){let e=Re(64,64),n=e.getContext("2d");n.fillStyle="#9a9a9a",n.fillRect(0,0,64,64),Pe(n,64,64,10,"20,10,10",.6,4,16),Pe(n,64,64,3,"110,0,0",.6,3,10);for(let i=0;i<5;i++){n.strokeStyle="rgba(0,0,0,0.5)",n.beginPath();let s=wt()*64,o=wt()*64;n.moveTo(s,o),n.lineTo(s+wt()*14-7,o+8+wt()*8),n.stroke()}return Ve(n,64,64,500,.4),Be(e)}function bu(){let e=Re(64,64),n=e.getContext("2d");n.clearRect(0,0,64,64),n.fillStyle="rgba(10,4,4,0.85)",n.fillRect(10,20,17,12),n.fillRect(37,20,17,12),n.fillStyle="#ffd35a",n.shadowColor="#ff9a00",n.shadowBlur=8,n.fillRect(15,24,8,5),n.fillRect(41,24,8,5),n.shadowBlur=0,n.fillStyle="rgba(15,0,0,0.9)",n.fillRect(20,42,24,10),n.fillStyle="rgba(210,200,170,0.9)";for(let i=0;i<5;i++)n.fillRect(21+i*5,42,3,3);return n.fillStyle="rgba(120,0,0,0.7)",n.fillRect(28,50,4,10),Be(e,!1)}function Su(){let r=Re(64,64),t=r.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Be(r,!1)}function wu(){let r=Re(128,128),t=r.getContext("2d");for(let n=0;n<9;n++){let i=30+wt()*68,s=30+wt()*68,o=26+wt()*34,a=t.createRadialGradient(i,s,0,i,s,o);a.addColorStop(0,"rgba(255,255,255,0.3)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,0,128,128)}let e=t.createRadialGradient(64,64,20,64,64,64);return e.addColorStop(0,"rgba(0,0,0,0)"),e.addColorStop(1,"rgba(0,0,0,1)"),t.globalCompositeOperation="destination-out",t.fillStyle=e,t.fillRect(0,0,128,128),Be(r,!1)}function Eu(r,t){let n=r.W*16,i=r.H*16,s=Re(n,i),o=s.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,n,i);let a=Un("#4a3220",32).image,c=pM().image,l=mM().image,h=gM().image,d=Un("#6a4a2a",40).image,u=Un("#3b2a1e",24).image,f={wood:a,carpet:c,tile:l,concrete:h,stage:d,plank:u};for(let y=0;y<r.H;y++)for(let m=0;m<r.W;m++){let p=r.g[y][m];if(p==="#"||p===" ")continue;let w=t(m,y,p),b=f[w]||u,v=(m*37+y*11)%7*16,I=(y*29+m*5)%7*16;o.drawImage(b,v,I,16,16,m*16,y*16,16,16)}Pe(o,n,i,140,"8,4,2",.5,12,60),Pe(o,n,i,26,"70,0,0",.4,6,22),Pe(o,n,i,20,"20,40,20",.25,8,30),Ve(o,n,i,12e3,.25);let M=Be(s,!1);return M.anisotropy=4,M}function vi(r,t={}){let e=t.w||256,n=t.h||128,i=Re(e,n),s=i.getContext("2d");t.bg&&(s.fillStyle=t.bg,s.fillRect(0,0,e,n)),t.border&&(s.strokeStyle=t.border,s.lineWidth=4,s.strokeRect(4,4,e-8,n-8)),s.textAlign="center",s.textBaseline="middle";let o=r.length;return r.forEach((c,l)=>{let h=c.size||36;s.font=`${c.weight||"bold"} ${h}px ${c.font||"sans-serif"}`,s.fillStyle=c.color||"#fff",c.shadow&&(s.shadowColor=c.shadow,s.shadowBlur=10),s.fillText(c.text,e/2,n*(l+1)/(o+1)),s.shadowBlur=0}),Be(i,!1)}function Tu(r){let n=Re(256,160),i=n.getContext("2d");i.fillStyle="rgba(8,8,10,0.92)",i.fillRect(0,0,256,160),i.strokeStyle="rgba(210,190,140,0.8)",i.lineWidth=3,i.strokeRect(5,5,246,150),i.fillStyle="#e8e2d0",i.save(),i.translate(128,66);let s=(o,a,c,l)=>i.fillRect(o,a,c,l);switch(r.cls){case"shotgun":s(-100,-6,130,7),s(-100,3,130,7),s(30,-8,40,22),s(70,4,30,12);break;case"rifle":s(-105,-6,150,8),s(-30,2,40,10),s(45,-8,60,20),s(-10,12,10,18);break;case"lmg":s(-105,-6,150,9),s(-30,3,55,22),s(45,-8,60,20),s(-60,3,8,20);break;case"smg":s(-80,-7,110,10),s(-20,3,14,30),s(30,-8,50,18),s(-80,-9,24,4);break;case"pistol":s(-30,-8,70,12),s(10,4,20,28);break;default:s(-80,-8,140,14),s(10,4,20,24)}return i.restore(),i.textAlign="center",i.fillStyle="#e6d9b0",i.font="bold 26px sans-serif",i.fillText(r.name.toUpperCase(),128,112),i.fillStyle="#ffd24a",i.font="bold 22px sans-serif",i.fillText(`${r.price}`,128,140),Be(n,!1)}function Au(){let t=Re(256,256),e=t.getContext("2d");e.fillStyle="#b4b4b4",e.fillRect(0,0,256,256),Pe(e,256,256,40,"60,60,60",.45,10,40),Pe(e,256,256,30,"200,200,200",.3,8,30),Ve(e,256,256,900,.25,!0),Ve(e,256,256,500,.2,!1);for(let n=0;n<70;n++){let i=wt()*256,s=wt()*256,o=1.5+wt()*3;e.fillStyle=`rgba(${90+wt()*80},${90+wt()*80},${90+wt()*80},0.9)`,e.beginPath(),e.ellipse(i,s,o,o*.7,wt()*3,0,7),e.fill()}for(let n=0;n<90;n++){let i=wt()*256,s=wt()*256;e.strokeStyle=wt()<.5?"rgba(40,40,30,0.6)":"rgba(210,210,190,0.5)",e.lineWidth=1,e.beginPath(),e.moveTo(i,s),e.lineTo(i+(wt()-.5)*7,s-3-wt()*6),e.stroke()}return Be(t)}function Ru(){let t=Re(128,128),e=t.getContext("2d");e.fillStyle="#6d6f78",e.fillRect(0,0,128,128);for(let n=0;n<9;n++){let i=n*15+wt()*6;e.fillStyle=`rgba(${wt()<.5?"30,32,40":"150,155,170"},${.12+wt()*.18})`,e.fillRect(0,i,128,6+wt()*9)}Pe(e,128,128,22,"20,24,30",.5,8,28),Pe(e,128,128,8,"70,100,60",.32,8,22);for(let n=0;n<24;n++){e.strokeStyle="rgba(10,12,16,0.55)",e.lineWidth=1,e.beginPath();let i=wt()*128,s=wt()*128;e.moveTo(i,s);for(let o=0;o<4;o++)i+=(wt()-.5)*18,s+=4+wt()*10,e.lineTo(i,s);e.stroke()}return Ve(e,128,128,900,.4,!0),Ve(e,128,128,500,.3,!1),Be(t)}function Bu(){let e=Re(512,256),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"#050a1c"),i.addColorStop(.55,"#10234a"),i.addColorStop(1,"#2b4676"),n.fillStyle=i,n.fillRect(0,0,512,256);for(let s=0;s<260;s++){let o=.35+wt()*.65,a=wt()*256*.8;n.fillStyle=`rgba(255,255,${220+wt()*35},${o*(1-a/256)})`;let c=wt()<.08?2:1;n.fillRect(wt()*512,a,c,c)}return Pe(n,512,256,7,"120,150,220",.1,40,90),Be(e,!1)}function Cu(){let t=Re(128,128),e=t.getContext("2d"),n=e.createRadialGradient(64,64,8,64,64,64);return n.addColorStop(0,"rgba(210,225,255,0.9)"),n.addColorStop(.3,"rgba(150,185,255,0.25)"),n.addColorStop(1,"rgba(120,160,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),e.fillStyle="#eef3ff",e.beginPath(),e.arc(64,64,17,0,7),e.fill(),e.fillStyle="rgba(150,165,200,0.5)",e.beginPath(),e.arc(58,60,4,0,7),e.arc(70,69,3,0,7),e.fill(),Be(t,!1)}function cl(){let t=Re(64,64),e=t.getContext("2d");e.fillStyle="#4a3526",e.fillRect(0,0,64,64);for(let n=0;n<64;n+=4)e.fillStyle=`rgba(0,0,0,${.15+wt()*.3})`,e.fillRect(n,0,2,64);return Ve(e,64,64,200,.4,!0),Be(t)}function Se(r,t,e=0){let n=r*374761393+t*668265263+e*982451653|0;return n=(n^n>>13)*1274126177,((n^n>>16)>>>0)%1e4/1e4}function Iu(r){r.scene.background=new Pt(924730),r.scene.fog=new Ts(1452365,.017),r.camera.far=140,r.camera.updateProjectionMatrix(),r.gl.toneMappingExposure=1.35,r.ambient=new Vi(8229839,2),r.scene.add(r.ambient),r.hemi=new Ro(10468607,2832938,1.3),r.scene.add(r.hemi),r.moonLight=new Ps(12177151,2.1),r.moonLight.position.set(-30,50,-20),r.scene.add(r.moonLight);let t=new xt(new xn(120,24,12),new Me({map:Bu(),side:Ke,fog:!1,depthWrite:!1}));t.renderOrder=-10,r.sky=t,r.scene.add(t);let e=new Mn(new fn({map:Cu(),fog:!1,depthWrite:!1,transparent:!0}));e.scale.set(34,34,1),e.position.set(-60,70,-70),r.moon=e,r.scene.add(e)}function Gu(r){let t=r.game,e=t.map,n=e.W,i=e.H,s=e.cellKind,o=e.h,a=(V,et)=>et*n+V,c=(V,et)=>o[a(Math.max(0,Math.min(n-1,V)),Math.max(0,Math.min(i-1,et)))],l=[0];for(let V=0;V<n;V++)l.push(V+.5);l.push(n);let h=[0];for(let V=0;V<i;V++)h.push(V+.5);h.push(i);let d=l.length,u=h.length,f=new Float32Array(d*u*3),M=new Float32Array(d*u*3),y=new Float32Array(d*u*2),m=new Pt(12166270),p=new Pt(10129544),w=new Pt(5797951),b=new Pt(8748404),v=new Pt;for(let V=0;V<u;V++)for(let et=0;et<d;et++){let W=Math.max(0,Math.min(n-1,Math.round(l[et]-.5))),Gt=Math.max(0,Math.min(i-1,Math.round(h[V]-.5))),Mt=0,pt=0,ot=0,Ct=0;for(let S=-1;S<=0;S++)for(let k=-1;k<=0;k++){let J=Math.max(0,Math.min(n-1,Math.floor(l[et])+k+(l[et]%1,0))),Q=Math.max(0,Math.min(i-1,Math.floor(h[V])+S)),$=s[a(J,Q)];v.copy($===Kt.OPEN?m:$===Kt.TUNNEL?p:$===Kt.MOUNT?b:w),Mt+=v.r,pt+=v.g,ot+=v.b,Ct++}let ut=.82+Se(et,V,3)*.3,R=V*d+et;M[R*3]=Mt/Ct*ut,M[R*3+1]=pt/Ct*ut,M[R*3+2]=ot/Ct*ut,f[R*3]=l[et],f[R*3+1]=e.hAtF(l[et],h[V]),f[R*3+2]=h[V],y[R*2]=l[et]/5,y[R*2+1]=h[V]/5}let I=[];for(let V=0;V<u-1;V++)for(let et=0;et<d-1;et++){let W=V*d+et,Gt=W+1,Mt=W+d,pt=Mt+1;I.push(W,Mt,Gt,Gt,Mt,pt)}let C=new Te;C.setAttribute("position",new we(f,3)),C.setAttribute("color",new we(M,3)),C.setAttribute("uv",new we(y,2)),C.setIndex(I),C.computeVertexNormals(),r.scene.add(new xt(C,new $t({map:Au(),vertexColors:!0})));let P=Ru(),T=new $t({map:P,color:13814724}),g=new se(1,1,1),x=[],_=[];for(let V=0;V<i;V++)for(let et=0;et<n;et++){let W=a(et,V),Gt=s[W],Mt=e.depthWalk[W],pt=e.g[V][et];Gt===Kt.MOUNT&&Mt<=9?x.push(W):Gt===Kt.TUNNEL?_.push(W):Gt===Kt.OPEN&&pt>="A"&&pt<="G"}let A=(V,et,W)=>{let Gt=new yi(g,T,Math.max(1,V.length)),Mt=new jt,pt=new Pt;return V.forEach((ot,Ct)=>{let ut=ot%n,R=ot/n|0,S=et(ot),k=W(ot);Mt.compose(new D(ut+.5,(S+k)/2,R+.5),new dn,new D(1,k-S,1)),Gt.setMatrixAt(Ct,Mt);let J=.75+Se(ut,R,9)*.45;pt.setRGB(J,J*.97,J*.94),Gt.setColorAt(Ct,pt)}),Gt.count=V.length,Gt.instanceMatrix.needsUpdate=!0,Gt.instanceColor&&(Gt.instanceColor.needsUpdate=!0),r.scene.add(Gt),Gt};A(x,V=>o[V]-2.5,V=>e.mtop[V]),A(_,V=>e.roof[V],V=>Math.max(e.roof[V]+1.5,e.mtop[V]));let B=[],G=[],U=[],L=[],H=[];for(let V=1;V<i-1;V++)for(let et=1;et<n-1;et++){let W=a(et,V);if(s[W]!==Kt.TREE||e.depthWalk[W]>7)continue;let Gt=e.depthWalk[W],Mt=Se(et,V,1),pt=Gt<=1?1:Gt<=3?.8:.5;if(Mt>pt)continue;let ot=et+.15+Se(et,V,2)*.7,Ct=V+.15+Se(et,V,4)*.7,ut=e.hAtF(ot,Ct),R=.85+Se(et,V,5)*.7;Se(et,V,6)<.09&&Gt<=4?L.push([ot,ut,Ct,R]):(B.push([ot,ut,Ct,R]),G.push([ot,ut,Ct,R]),U.push([ot,ut,Ct,R])),Gt<=2&&Se(et,V,7)<.55&&H.push([et+.5+(Se(et,V,8)-.5)*.4,e.hAtF(et+.5,V+.5),V+.5,.8+Se(et,V,10)*.6])}let N=(V,et,W,Gt,Mt=1)=>{let pt=new yi(V,et,Math.max(1,W.length)),ot=new jt,Ct=new Pt,ut=new dn;return W.forEach(([R,S,k,J],Q)=>{ut.setFromAxisAngle(new D(0,1,0),Se(Q,3)*6.28),ot.compose(new D(R,S+Gt*J,k),ut,new D(J*Mt,J*Mt,J*Mt)),pt.setMatrixAt(Q,ot);let $=.8+Se(Q,11)*.4;Ct.setRGB($*.8,$,$*.85),pt.setColorAt(Q,Ct)}),pt.count=W.length,pt.instanceMatrix.needsUpdate=!0,pt.instanceColor&&(pt.instanceColor.needsUpdate=!0),r.scene.add(pt),pt},K=new $t({map:cl(),color:11573894}),tt=new $t({color:3107651}),it=new $t({color:3832397});N(new je(.18,.3,2.6,6),K,B,1.3),N(new ar(1.6,3.2,7),tt,G,3.6),N(new ar(1.15,2.9,7),it,U,5.6);{let V=new $t({map:cl(),color:8022626});N(new je(.08,.28,5.2,5),V,L,2.6);let et=L.map(([W,Gt,Mt,pt])=>[W,Gt+0*pt,Mt,pt*.8]);N(new je(.03,.09,2.2,4).rotateZ(1),V,et,3.8)}N(new wo(.75,0),new $t({color:3498035,flatShading:!0}),H,.35);let yt=[],Wt=[],Z=[];for(let V=2;V<i-2;V++)for(let et=2;et<n-2;et++){let W=a(et,V);if(s[W]>Kt.TUNNEL||e.g[V][et]!==".")continue;let Gt=Se(et,V,20);yM.some(([Mt,pt])=>e.g[V+pt][et+Mt]==="#")&&(Gt<.12?yt.push([et+.5+(Se(et,V,21)-.5)*.6,e.hAtF(et+.5,V+.5),V+.5,.45+Se(et,V,22)*.7]):Gt<.19?Wt.push([et+.5,e.hAtF(et+.5,V+.5),V+.5,.7+Se(et,V,23)*.6]):Gt<.22&&Z.push([et+.5,e.hAtF(et+.5,V+.5),V+.5,1]))}N(new So(.6,0),new $t({map:P,color:10132648,flatShading:!0}),yt,.25),N(new xn(.16,6,4).scale(1,.6,1),new Me({color:8060864}),Wt,.1),N(new je(.22,.22,2.2,6).rotateZ(Math.PI/2),K,Z,.22);let st=new $t({color:3877922}),St=new $t({color:6969414});r.spawnGlows=[];for(let V of e.spawns){let et=e.hAtF(V.x,V.z),W=new ve;W.position.set(V.x,et,V.z);let Gt=new xt(new je(1.5,2.1,.35,10),st);Gt.position.y=.05,W.add(Gt);for(let ot=0;ot<4;ot++){let Ct=ot*1.7+Se(ot,1,30)*2,ut=1.2+Se(ot,2,31)*1.2,R=new ve;R.position.set(Math.cos(Ct)*ut,.1,Math.sin(Ct)*ut),R.rotation.set((Se(ot,3,32)-.5)*.4,Ct,(Se(ot,4,33)-.5)*.4);let S=new xt(new se(.1,1.1+Se(ot,5,34)*.4,.1),St);S.position.y=.55,R.add(S);let k=new xt(new se(.55,.1,.1),St);k.position.y=.85,R.add(k),W.add(R)}let Mt=new xt(new Eo(.9,2.3,24),new Me({color:6750105,transparent:!0,opacity:.32,blending:Qe,depthWrite:!1,side:on}));Mt.rotation.x=-Math.PI/2,Mt.position.y=.28,W.add(Mt);let pt=new Mn(new fn({map:r.tex.glow,color:5635976,transparent:!0,opacity:.5,blending:Qe,depthWrite:!1}));pt.scale.set(5,3.2,1),pt.position.y=1.2,W.add(pt),r.scene.add(W),r.spawnGlows.push({ring:Mt,sp:pt})}let ct=[];for(let V=0;V<i;V++)for(let et=0;et<n;et++){let W=e.g[V][et];W>="1"&&W<="9"&&ct.push(a(et,V))}A(ct,V=>o[V]-1,V=>o[V]+3.4),r.winViews=[],r.doorViews={};let It=Go();for(let V of Object.values(e.doors)){let et=V.rect.x1-V.rect.x0,W=V.rect.z1-V.rect.z0,Gt=It.clone();Gt.needsUpdate=!0,Gt.repeat.set(V.vertical?W/2:et/2,1);let Mt=V.top-V.base,pt=V.base+Mt/2,ot=new xt(new se(et,Mt,W),new $t({map:Gt,color:11901568})),Ct=new ve;Ct.position.set(V.cx,pt,V.cz),Ct.add(ot);let ut=new Me({map:vi([{text:V.name,size:26,color:"#e8dcc0"},{text:"ABRIR  "+V.price,size:44,color:"#ffcc33",shadow:"#000"}],{w:320,h:140,bg:"rgba(10,8,6,0.85)",border:"#a98a4a"}),transparent:!0}),R=(k,J)=>{let Q=new xt(new He(1.9,.85),ut);Q.position.set(...k),Q.rotation.y=J,Ct.add(Q)},S=1.7-Mt/2-(V.base+.4-(V.base+.4));V.vertical?(R([et/2+.02,S,0],Math.PI/2),R([-et/2-.02,S,0],-Math.PI/2)):(R([0,S,W/2+.02],0),R([0,S,-W/2-.02],Math.PI)),r.scene.add(Ct),r.doorViews[V.letter]={grp:Ct,open:!1,t:0,d:V,cy:pt,hgt:Mt}}let Dt=r.q.fogParticles?90:40,Vt=new Float32Array(Dt*3);r.fireflies={N:Dt,pos:Vt,seed:Array.from({length:Dt},(V,et)=>[Se(et,1,50)*6.28,Se(et,2,51)*6.28,.3+Se(et,3,52)])};let pe=new Te;pe.setAttribute("position",new we(Vt,3)),r.fireflies.pts=new As(pe,new _i({size:.16,color:14221178,map:r.tex.glow,transparent:!0,blending:Qe,depthWrite:!1})),r.fireflies.pts.frustumCulled=!1,r.scene.add(r.fireflies.pts)}var MM=new Pt(11710648),xM=new Pt(8229839),yM=[[1,0],[-1,0],[0,1],[0,-1]];function Wu(r,t){let e=r.game,n=e.player,i=e.map,s=r.time;r.sky.position.set(r.camera.position.x,0,r.camera.position.z),r.moon.position.set(r.camera.position.x-60,70,r.camera.position.z-70);let o=Math.floor(n.x),a=Math.floor(n.z),c=o>=0&&a>=0&&o<i.W&&a<i.H&&i.roof[a*i.W+o]>0,l=Math.min(1,t*4);r.ambient.intensity+=((c?1.7:2)-r.ambient.intensity)*l,r.ambient.color.lerp(c?MM:xM,l),r.hemi.intensity+=((c?.7:1.3)-r.hemi.intensity)*l,r.moonLight.intensity+=((c?0:2.1)-r.moonLight.intensity)*l;for(let d of r.spawnGlows){let u=.75+.25*Math.sin(s*2.2);d.ring.material.opacity=.3*u,d.sp.material.opacity=.45*u}let h=r.fireflies;for(let d=0;d<h.N;d++){let[u,f,M]=h.seed[d];h.pos[d*3]=n.x+Math.sin(u+s*.2*M)*(4+d%9),h.pos[d*3+2]=n.z+Math.cos(f+s*.17*M)*(4+d*7%9),h.pos[d*3+1]=i.hAtF(h.pos[d*3],h.pos[d*3+2])+.8+Math.sin(s*M+d)*.5+d%3*.4}h.pts.geometry.attributes.position.needsUpdate=!0}var Ge=(r,t={})=>new $t({color:r,...t}),Zt=Ge(2763825),Ie=Ge(4935253),gt=Ge(1711136),Xi=Ge(3553846),Xe=Ge(1447706),qi=Ge(2434603),xe=Ge(9277590),Lu=Ge(11569722),Oe=Ge(921104),Wo=Ge(8010266),ll=new Me({color:6750071}),hr=Ge(3397210,{emissive:1018410}),Du=null,Uu=null,yn=()=>Du||(Du=Ge(9067060,{map:Un("#8a5a34",16)})),bi=()=>Uu||(Uu=Ge(5913122,{map:Un("#5a3a22",16)})),Yi=Ge(2828324),Ws=Ge(1841687),ku=Ge(1118481),Lo=Ge(3820090),Hu=Ge(2898476),VM=Ge(13213820);function hl(r){return{box(e,n,i,s,o,a,c,l=0,h=0,d=0){let u=new xt(new se(e,n,i),s);return u.position.set(o,a,c),u.rotation.set(l,h,d),r.add(u),u},cyl(e,n,i,s,o,a,c,l=8){let h=new xt(new je(n,e,i,l).rotateX(Math.PI/2),s);return h.position.set(o,a,c),r.add(h),h},cylY(e,n,i,s,o,a,c=8){let l=new xt(new je(e,e,n,c),i);return l.position.set(s,o,a),r.add(l),l}}}function _M(r,t,e,n,i=!0){let s=hl(r);s.box(.075,.07,.085,Yi,t,e,n+.03),s.box(.06,.012,.07,ku,t,e+.04,n+.03),s.box(.026,.026,.07,Yi,t-.05,e+.012,n-.005,0,.35,0),s.box(.022,.022,.04,Ws,t-.058,e+.012,n-.04,0,.5,0);for(let o=0;o<3;o++)s.box(.022,.024,.06,Yi,t+.042,e-.012-o*.026,n-0),s.box(.022,.024,.03,Ws,t+.036,e-.012-o*.026,n-.04);i&&(s.box(.02,.02,.06,Yi,t+.03,e+.03,n-.04),s.box(.018,.018,.03,Ws,t+.03,e+.028,n-.085)),s.box(.07,.065,.07,Ws,t,e+.015,n+.1),s.box(.095,.09,.24,Lo,t+.005,e+0,n+.26,.28,0,0),s.box(.1,.095,.05,Hu,t+.005,e+.01,n+.15,.28,0,0),s.box(.105,.1,.3,Lo,t+.01,e-.02,n+.5,.42,0,0)}function Nu(r,t,e,n,i=!0){let s=hl(r);s.box(.085,.045,.085,Yi,t-.005,e-.045,n),s.box(.07,.012,.06,ku,t-.005,e-.072,n);for(let o=0;o<4;o++)s.box(.022,.05,.02,Yi,t+.047,e-.015,n-.032+o*.022),s.box(.02,.018,.02,Ws,t+.035,e+.018,n-.032+o*.022);s.box(.026,.026,.065,Yi,t-.052,e-.01,n-.012,0,-.3,.3),s.box(.07,.06,.07,Ws,t-.01,e-.05,n+.08),s.box(.09,.085,.32,Lo,t-.03,e-.075,n+.28,0,.1,0),s.box(.095,.09,.05,Hu,t-.025,e-.07,n+.14,0,.1,0),s.box(.1,.095,.3,Lo,t-.07,e-.1,n+.55,.12,.2,0)}function vM(r,t,e,n=.06){r.box(.01,.028,.012,gt,0,n+.014,t),r.box(.004,.012,.004,xe,0,n+.034,t),r.box(.03,.016,.014,gt,0,n,e),r.box(.006,.014,.01,gt,-.011,n+.014,e),r.box(.006,.014,.01,gt,.011,n+.014,e)}function Rn(r,t,e,n=.09){r.box(.012,.01,n,Zt,0,t-.03,e),r.box(.012,.035,.01,Zt,0,t-.012,e-n/2),r.box(.012,.035,.01,Zt,0,t-.012,e+n/2),r.box(.008,.026,.008,gt,0,t-.01,e+n*.15,.3,0,0)}function bM(r,t,e,n,i,s,o,a,c,l){for(let h=0;h<e;h++)r.box(a,c,l,t,n,i,s+h*o)}var Fu={m1911:{muzzle:-.31,grip:[-.08,.02],fore:null},olympia:{muzzle:-.64,grip:[-.06,.12],fore:[-.03,-.2]},stakeout:{muzzle:-.58,grip:[-.1,.12],fore:[-.04,-.3]},m14:{muzzle:-.66,grip:[-.07,.12],fore:[-.05,-.28]},mp40:{muzzle:-.56,grip:[-.08,.04],fore:[-.17,-.14]},ak74u:{muzzle:-.58,grip:[-.1,.07],fore:[-.045,-.3]},mp5k:{muzzle:-.5,grip:[-.1,.06],fore:[-.14,-.14]},galil:{muzzle:-.76,grip:[-.1,.08],fore:[-.04,-.34]},commando:{muzzle:-.7,grip:[-.1,.07],fore:[-.05,-.3]},rpk:{muzzle:-.88,grip:[-.1,.09],fore:[-.05,-.34]},raygun:{muzzle:-.56,grip:[-.1,.04],fore:[-.05,-.2]}};function Do(r,t=!1){let e=new ve,n=hl(e),i=Fu[r]||Fu.m1911;switch(r){case"m1911":{n.box(.032,.048,.27,Ie,0,0,-.13),n.box(.034,.012,.26,gt,0,.03,-.13),bM(n,gt,6,0,0,0,0,0,0,0);for(let s=0;s<6;s++)n.box(.036,.04,.006,gt,0,.003,-.01+s*.012-0);for(let s=0;s<4;s++)n.box(.036,.04,.006,gt,0,.003,-.205+s*.011);n.box(.002,.018,.05,Oe,.017,.012,-.1),n.box(.026,.03,.24,Zt,0,-.034,-.1),n.box(.024,.012,.06,Zt,0,-.045,-.235),n.cyl(.011,.011,.03,xe,0,-.005,-.27),n.cyl(.006,.006,.02,gt,0,-.005,-.295),vM(n,-.255,-0,.026),n.box(.026,.05,.05,Zt,0,-.045,.06,-.25,0,0),n.box(.008,.026,.04,Zt,0,-.01,.03),n.box(.01,.02,.012,gt,0,.024,.012,.4,0,0),n.box(.006,.014,.03,xe,-.018,-.016,-.03);for(let s of[-1,1])n.box(.006,.085,.066,yn(),s*.019,-.095,.04,-.22,0,0);for(let s=0;s<4;s++)for(let o of[-1,1])n.box(.007,.005,.06,bi(),o*.02,-.07-s*.017,.045-s*.014,-.22,0,0);n.box(.024,.014,.05,Ie,0,-.145,.057,-.22,0,0),n.box(.02,.02,.012,gt,0,-.018,-.145),Rn(n,0,-.01,.075);break}case"olympia":{for(let s of[-1,1])n.cyl(.0175,.0175,.58,Zt,s*.0185,.012,-.34,10),n.cyl(.0125,.0125,.012,Oe,s*.0185,.012,-.636,10),n.box(.009,.012,.09,gt,s*.0185,-.01,-.07);n.box(.016,.01,.56,xe,0,.034,-.34),n.cyl(.005,.005,.012,Lu,0,.044,-.62),n.box(.07,.056,.16,Ie,0,-.005,-.01),n.box(.074,.06,.012,xe,0,-.005,-.09);for(let s of[-1,1])n.box(.014,.03,.016,Zt,s*.022,.04,.05,-.5,0,0),n.box(.01,.014,.012,gt,s*.022,.056,.062);n.box(.03,.008,.012,xe,0,.026,.07),n.box(.048,.046,.26,yn(),0,-.045,-.2),n.box(.054,.012,.26,bi(),0,-.07,-.2),n.box(.01,.03,.01,xe,0,-.075,-.075),n.box(.05,.06,.1,yn(),0,-.02,.12,0,0,0),n.box(.05,.085,.2,yn(),0,-.045,.27,-.16,0,0),n.box(.052,.1,.014,Oe,0,-.06,.38,-.16,0,0);for(let s=0;s<5;s++)n.box(.051,.004,.14,bi(),0,-.035-s*.012,.25,-.16,0,0);Rn(n,-.01,.07,.1),n.box(.006,.02,.008,gt,.01,-.02,.05,.3,0,0);break}case"stakeout":{n.cyl(.0185,.0185,.5,gt,0,.018,-.32,10),n.cyl(.015,.015,.01,Oe,0,.018,-.572,10),n.cyl(.015,.015,.42,Ie,0,-.025,-.28,8),n.cyl(.02,.02,.016,xe,0,-.025,-.495,8),n.box(.032,.012,.4,xe,0,.038,-.3);for(let s=0;s<14;s++)n.box(.034,.003,.008,gt,0,.0445,-.12-s*.026);n.cyl(.005,.005,.014,Lu,0,.043,-.545,6),n.box(.062,.066,.24,Zt,0,-0,.03),n.box(.002,.016,.06,Oe,.032,.012,.02),n.box(.066,.02,.05,Ie,0,-.03,.15),n.box(.058,.052,.19,yn(),0,-.032,-.31);for(let s=0;s<6;s++)n.box(.06,.054,.006,bi(),0,-.032,-.4+s*.03);n.box(.012,.012,.012,gt,0,-.03,-.17),n.box(.048,.08,.1,yn(),0,-.07,.15,.55,0,0);for(let s=0;s<3;s++)n.box(.05,.003,.085,bi(),0,-.06-s*.015,.145+s*.008,.55,0,0);n.box(.05,.062,.1,Oe,0,-.025,.35,-.12,0,0),Rn(n,-.01,.1,.09);break}case"m14":{n.cyl(.0105,.0105,.5,gt,0,.022,-.36,8),n.cyl(.015,.012,.06,gt,0,.022,-.64,8);for(let s=0;s<3;s++)n.box(.007,.034,.012,Oe,0,.022,-.625-s*.015);n.cyl(.012,.012,.15,Ie,0,-.005,-.5,8),n.box(.006,.05,.012,gt,0,.055,-.6),n.box(.032,.012,.012,gt,0,.082,-.6),n.box(.034,.045,.3,Zt,0,.01,-.13),n.box(.034,.006,.1,xe,0,.037,-.17),n.cyl(.011,.011,.018,gt,-.001,.045,.02,8),n.box(.002,.014,.06,Oe,.018,.015,-.1),n.box(.007,.007,.07,xe,.02,0,-.05),n.box(.014,.02,.014,xe,.025,0,-.01),n.box(.05,.05,.5,yn(),0,-.032,-.2),n.box(.044,.01,.16,bi(),0,.014,-.4),n.box(.046,.026,.2,yn(),0,-.018,-.46),n.box(.05,.08,.28,yn(),0,-.05,.17,-.1,0,0),n.box(.052,.095,.014,Oe,0,-.06,.315,-.1,0,0),n.box(.034,.1,.04,Ie,0,-.1,-.12),n.box(.036,.012,.045,xe,0,-.152,-.12),n.box(.01,.01,.01,xe,.027,-.04,-.36),Rn(n,-.02,.05,.1);break}case"mp40":{n.cyl(.0205,.0205,.3,Xi,0,.005,-.1,10),n.cyl(.0205,.0205,.012,Ie,0,.005,.054,10),n.cyl(.0185,.0185,.2,Xi,0,.012,-.36,10);for(let s=0;s<6;s++)n.box(.042,.011,.012,Oe,0,.012,-.28-s*.026);n.cyl(.0085,.0085,.05,gt,0,.012,-.5,8),n.box(.034,.02,.02,gt,0,.04,-.5),n.box(.005,.02,.008,xe,0,.056,-.5),n.box(.01,.014,.012,gt,0,.045,-.03),n.box(.026,.008,.012,gt,0,.037,-.03),n.box(.01,.01,.07,xe,.024,.014,-.1),n.box(.016,.016,.016,gt,.03,.014,-.04),n.box(.038,.07,.15,qi,0,-.045,.01);for(let s=0;s<6;s++)n.box(.04,.062,.005,Xe,0,-.045,-.055+s*.022);n.box(.034,.075,.05,qi,0,-.1,.06,-.22,0,0),n.box(.026,.28,.04,Ie,0,-.18,-.12);for(let s=0;s<7;s++)n.box(.028,.004,.042,gt,0,-.07-s*.034,-.12);n.box(.034,.014,.05,Zt,0,-.325,-.12),n.box(.01,.012,.16,Zt,.017,-.04,.18),n.box(.01,.012,.16,Zt,-.017,-.04,.18),n.box(.044,.05,.016,Zt,0,-.04,.27),Rn(n,-.01,.03,.07);break}case"ak74u":{n.box(.044,.06,.26,Xi,0,0,-.06),n.box(.046,.016,.26,Ie,0,.035,-.06);for(let s=0;s<4;s++)n.box(.048,.01,.006,gt,0,.037,-.14+s*.05);n.cyl(.0105,.0105,.2,gt,0,.02,-.35,8),n.cyl(.0125,.0125,.026,gt,0,.02,-.28,8),n.cyl(.011,.011,.14,Zt,0,.044,-.3,8),n.cyl(.012,.016,.07,gt,0,.02,-.5,8);for(let s=0;s<2;s++)n.box(.036,.007,.012,Oe,0,.02,-.51-s*.02);n.box(.006,.04,.008,gt,0,.06,-.47),n.box(.026,.01,.01,gt,0,.082,-.47),n.box(.022,.012,.028,gt,0,.049,-.17),n.box(.042,.042,.13,qi,0,-.014,-.32);for(let s=0;s<5;s++)n.box(.044,.044,.005,Xe,0,-.014,-.37+s*.022);n.box(.008,.008,.05,xe,.027,.02,-.05),n.box(.012,.016,.014,xe,.03,.016,-.02),n.box(.032,.09,.05,Wo,0,-.085,-.075,.12,0,0),n.box(.032,.08,.05,Wo,0,-.165,-.04,.3,0,0),n.box(.034,.012,.052,gt,0,-.21,-.02,.3,0,0);for(let s=0;s<4;s++)n.box(.034,.003,.05,Xe,0,-.06-s*.03,-.07+s*.012,.2,0,0);n.box(.034,.075,.046,Xe,0,-.065,.075,-.3,0,0),n.box(.011,.011,.17,Zt,.021,0,.2),n.box(.011,.011,.17,Zt,-.021,0,.2),n.box(.05,.075,.014,Ie,0,0,.29),n.box(.011,.06,.011,Zt,0,-0,.12),Rn(n,-.01,.03,.08);break}case"mp5k":{n.box(.044,.062,.22,Xe,0,0,-.05),n.cyl(.0095,.0095,.18,gt,0,.012,-.28,8),n.cyl(.0125,.0125,.03,gt,0,.012,-.4,8);for(let s=0;s<3;s++)n.box(.028,.006,.01,Oe,0,.012,-.4-s*.012);n.box(.046,.05,.16,Xe,0,-.008,-.24);for(let s=0;s<5;s++)n.box(.048,.003,.14,qi,0,.012-s*.012,-.24);n.box(.032,.05,.03,Xe,0,-.07,-.3);for(let s=0;s<4;s++)n.box(.034,.004,.032,Oe,0,-.05-s*.012,-.3);n.cylY(.014,.022,gt,0,.046,-.01,8),n.box(.008,.028,.01,gt,0,.044,-.36),n.cylY(.01,.01,gt,0,.048,-.37,8),n.box(.036,.04,.07,Xe,0,-.03,.08),n.box(.034,.075,.046,Xe,0,-.075,.09,-.3,0,0),n.box(.008,.018,.012,xe,-.024,-.02,.07),n.box(.028,.1,.045,Xe,0,-.08,-.07,.07,0,0),n.box(.028,.08,.045,Xe,0,-.17,-.052,.17,0,0),n.box(.03,.012,.048,Zt,0,-.215,-.04,.17,0,0),n.box(.012,.016,.07,Zt,0,0,.14),n.box(.04,.05,.018,qi,0,0,.18),n.cyl(.011,.011,.03,Zt,0,0,.205,8),n.box(.008,.008,.05,xe,.026,.018,-.07),Rn(n,-.01,.06,.07);break}case"galil":{n.box(.042,.062,.34,Xi,0,0,-.08),n.box(.044,.014,.34,Ie,0,.037,-.08),n.cyl(.0115,.0115,.3,gt,0,.02,-.44,8),n.cyl(.015,.015,.07,gt,0,.02,-.74,8);for(let s=0;s<3;s++)n.box(.006,.036,.01,Oe,0,.02,-.73+s*.018);n.cyl(.014,.014,.03,Zt,0,.026,-.56,8),n.cyl(.008,.008,.2,Zt,0,.046,-.48,6),n.box(.054,.046,.22,Xe,0,-.005,-.36);for(let s=0;s<8;s++)n.box(.056,.048,.005,qi,0,-.005,-.455+s*.026);n.box(.022,.04,.012,gt,0,.065,-.62),n.box(.004,.026,.004,xe,0,.09,-.62),n.box(.008,.044,.01,gt,-.011,.066,-.62),n.box(.008,.044,.01,gt,.011,.066,-.62),n.box(.044,.01,.012,gt,0,.056,-.05),n.box(.01,.03,.012,gt,.014,.07,-.05),n.box(.01,.03,.012,gt,-.014,.07,-.05),n.box(.012,.012,.012,Zt,.032,.02,-.07),n.box(.008,.008,.07,xe,.026,.022,-.1),n.box(.034,.095,.05,Ie,0,-.08,-.08,.1,0,0),n.box(.034,.085,.05,Ie,0,-.16,-.055,.25,0,0);for(let s=0;s<4;s++)n.box(.036,.003,.05,gt,0,-.06-s*.03,-.075+s*.012,.18,0,0);n.box(.034,.075,.046,Xe,0,-.075,.085,-.3,0,0),n.box(.01,.012,.22,Zt,.02,.012,.28),n.box(.01,.012,.22,Zt,-.02,.012,.28),n.box(.01,.07,.012,Zt,.02,-.02,.2),n.box(.01,.06,.012,Zt,-.02,-.02,.2),n.box(.054,.08,.016,Oe,0,-.01,.395),Rn(n,-.01,.045,.08);break}case"commando":{n.box(.04,.052,.2,Xi,0,0,-.01),n.box(.038,.04,.14,Xi,0,-.045,.01),n.box(.01,.026,.05,gt,0,.048,0),n.box(.01,.008,.14,Ie,0,.066,-.02),n.box(.01,.018,.012,gt,0,.058,.04),n.cylY(.01,.02,gt,0,.03,.06,8),n.box(.024,.012,.05,gt,0,.027,.08),n.cyl(.0105,.0105,.34,gt,0,.012,-.32,8),n.box(.048,.056,.15,Xe,0,-.006,-.19);for(let s=0;s<6;s++)n.box(.05,.003,.14,qi,0,.018-s*.012,-.19);n.cyl(.0165,.0165,.17,Zt,0,.012,-.6,10);for(let s=0;s<4;s++)n.box(.036,.003,.008,gt,0,.012,-.55-s*.03);n.box(.012,.05,.02,gt,0,.044,-.38),n.box(.004,.02,.004,xe,0,.07,-.38),n.box(.032,.1,.05,Ie,0,-.1,-.03,.08,0,0),n.box(.032,.012,.052,gt,0,-.155,-.02,.08,0,0);for(let s=0;s<4;s++)n.box(.034,.003,.05,gt,0,-.07-s*.025,-.03,.08,0,0);n.box(.034,.075,.046,Xe,0,-.092,.09,-.3,0,0),n.box(.014,.014,.1,Ie,0,-.018,.2),n.box(.04,.052,.2,Xe,0,-.03,.27,.05,0,0),n.box(.042,.06,.014,Oe,0,-.03,.375,.05,0,0),n.box(.01,.014,.02,xe,.021,-.016,0),Rn(n,-.02,.04,.08);break}case"rpk":{n.box(.044,.064,.3,Xi,0,0,-.1),n.box(.046,.014,.3,Ie,0,.038,-.1),n.cyl(.0125,.0125,.52,gt,0,.02,-.52,8),n.cyl(.0145,.0145,.05,gt,0,.02,-.82,8);for(let s=0;s<3;s++)n.box(.034,.006,.01,Oe,0,.02,-.82-s*.012);n.cyl(.01,.01,.34,Zt,0,.048,-.52,6),n.box(.05,.05,.24,yn(),0,-.008,-.44),n.box(.044,.014,.18,bi(),0,.032,-.45),n.box(.012,.036,.012,gt,0,.06,-.78),n.box(.03,.01,.014,gt,0,.086,-.78),n.box(.024,.018,.026,gt,0,.052,-.14),n.cyl(.004,.004,.18,Zt,-.016,-.04,-.68,5),n.cyl(.004,.004,.18,Zt,.016,-.04,-.68,5),n.box(.044,.016,.02,Zt,0,-.03,-.6),n.box(.034,.1,.06,Wo,0,-.1,-.1,.06,0,0),n.box(.034,.1,.06,Wo,0,-.2,-.085,.14,0,0),n.box(.036,.014,.064,gt,0,-.255,-.07,.14,0,0);for(let s=0;s<6;s++)n.box(.036,.003,.06,Xe,0,-.06-s*.034,-.1+s*.01,.1,0,0);n.box(.034,.075,.046,bi(),0,-.075,.08,-.3,0,0),n.box(.048,.074,.3,yn(),0,-.01,.31,0,0,0),n.box(.044,.05,.12,yn(),0,0,.14),n.box(.05,.084,.014,Oe,0,-.02,.465),n.box(.008,.008,.05,xe,.028,.02,-.05),n.box(.012,.016,.014,xe,.03,.02,-.02),Rn(n,-.01,.045,.08);break}case"raygun":{n.cyl(.04,.04,.26,Ie,0,0,-.03,14),n.cyl(.03,.025,.2,Zt,0,0,-.27,12);for(let s=0;s<4;s++){let o=new xt(new To(.036-s*.003,.008,6,14),ll);o.position.set(0,0,-.14-s*.05),e.add(o)}n.cyl(.02,.012,.1,hr,0,0,-.43,10),n.cyl(.014,.014,.012,ll,0,0,-.485,10),n.box(.012,.13,.16,hr,0,.09,-.1),n.box(.012,.1,.12,zu(),0,-.07,-.13),n.box(.1,.012,.12,zu(),0,.01,-.12),n.cyl(.018,.018,.1,hr,.052,.012,0,8),n.cyl(.018,.018,.1,hr,-.052,.012,0,8),n.cyl(.022,.022,.014,Zt,.052,.012,.055,8),n.cyl(.022,.022,.014,Zt,-.052,.012,.055,8),n.box(.05,.1,.06,Zt,0,-.08,.05,-.3,0,0);for(let s=0;s<3;s++)n.box(.052,.006,.062,gt,0,-.06-s*.02,.05-s*.006,-.3,0,0);n.box(.06,.07,.16,Ie,0,-.01,.17),n.cyl(.03,.03,.012,ll,0,-.01,.255,10),n.box(.012,.04,.1,hr,0,.055,.1),Rn(n,-0,0,.08);break}default:n.box(.05,.07,.4,Zt,0,0,-.2)}if(!t){let[s,o]=i.grip;_M(e,0,s+.006,o),i.fore?Nu(e,0,i.fore[0],i.fore[1]):Nu(e,-.012,-.075,.035,!1)}return{group:e,muzzle:new D(0,0,i.muzzle)}}var Ou=null,zu=()=>Ou||(Ou=Ge(5922406));var ur=(r,t,e)=>new se(r,t,e),Nn={torso:ur(.5,.62,.26),pelvis:ur(.44,.24,.24),head:ur(.27,.3,.27),arm:ur(.13,.66,.13),leg:ur(.19,.84,.19),face:new He(.27,.27)};Nn.arm.translate(0,-.3,0);Nn.leg.translate(0,-.4,0);var ul=null,dl=null,Vu=[8026752,5913396,4016728,6971464,4860730,9079418],Xu=[8227434,9080696,7305830,9672063];function qu(){ul=ul||vu(),dl=dl||bu();let r=new $t({map:ul,color:8947848}),t=new $t({color:8227434}),e=new Me({map:dl,transparent:!0,depthWrite:!1}),n=new ve,i=new ve;n.add(i);let s=new xt(Nn.pelvis,r);s.position.y=.92,i.add(s);let o=new ve;o.position.y=1.04,i.add(o);let a=new xt(Nn.torso,r);a.position.y=.31,o.add(a);let c=new xt(Nn.head,t);c.position.y=.78,o.add(c);let l=new xt(Nn.face,e);l.position.set(0,0,.138),c.add(l);let h=new xt(Nn.arm,t);h.position.set(-.32,.58,0),o.add(h);let d=new xt(Nn.arm,t);d.position.set(.32,.58,0),o.add(d);let u=new xt(Nn.leg,r);u.position.set(-.12,.9,0),i.add(u);let f=new xt(Nn.leg,r);return f.position.set(.12,.9,0),i.add(f),n.userData={body:i,torsoPivot:o,head:c,armL:h,armR:d,legL:u,legR:f,cloth:r,skin:t,flash:0},n.traverse(M=>{M.frustumCulled=!0}),n}function Yu(r,t){let e=r.userData;e.cloth.color.setHex(Vu[t.outfit%Vu.length]),e.skin.color.setHex(Xu[t.skin%Xu.length]),e.cloth.emissive.setHex(0),e.skin.emissive.setHex(0);let n=.94+t.id*37%13/100;r.scale.set(n,n,n)}function Zu(r,t,e){let n=r.userData,i=t.anim,s=t.type==="walk"?.55:t.type==="run"?.85:1.1,o=0,a=-1.35,c=0,l=.12,h=0,d=0;switch(t.state){case"toWin":o=Math.sin(i)*.7,c=Math.sin(i*.5)*.15,l=.1;break;case"tear":{let f=t.swing?1:0;a=-2.2+Math.sin(i*2.6)*.9*(.4+f),o=0,l=.18+f*.15;break}case"climb":o=Math.sin(i*2)*.9,a=-1.9,l=.2;break;case"hunt":if(t.attackT>=0){let f=Math.min(1,t.attackT/.42);a=-2.3+f*2,l=.1+f*.4,o=0}else o=Math.sin(i)*(.55+s*.35),a=t.type==="sprint"?-.5+Math.sin(i)*.7:-1.3+Math.sin(i*.5)*.1,c=t.type==="walk"?Math.sin(i*.5)*.18:0,l=t.type==="walk"?.12:t.type==="run"?.28:.5;break;case"dead":{let f=Math.min(1,t.deadT/.55);h=-1.55*f*f,d=(1-.25)*f*0,o=0,a=-1.3+f*1.2,l=0;break}}n.legL.rotation.x=o,n.legR.rotation.x=-o,n.armL.rotation.x=a+c,n.armR.rotation.x=a-c,n.armL.rotation.z=.06,n.armR.rotation.z=-.06,n.torsoPivot.rotation.x=l,n.head.rotation.z=t.state==="hunt"?Math.sin(i*.7)*.18:0,n.head.rotation.x=t.state==="dead"?.3:.05,n.body.rotation.x=h,n.body.position.y=t.state==="dead"?Math.max(0,.9*Math.sin(Math.min(1,t.deadT/.55)*Math.PI/2))*0+h*-.05:Math.abs(Math.sin(i))*.04*(t.state==="hunt"?1:0),n.body.position.z=t.state==="dead"?h*.35:0;let u=t.hitFlash>0?.55:0;u!==n.flash&&(n.cloth.emissive.setRGB(u,0,0),n.skin.emissive.setRGB(u,0,0),n.flash=u)}var Si=4.5,fl=(r,t,e)=>Math.max(t,Math.min(e,r));function pl(r,t,e){let n=r.attributes.uv;for(let i=0;i<n.count;i++)n.setY(i,t+n.getY(i)*(e-t));return n.needsUpdate=!0,r}var Uo=class{constructor(t,e,n,i){this.max=t,this.grav=n,this.fade=i,this.next=0,this.floor=null,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.base=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.ttl=new Float32Array(t);for(let o=0;o<t;o++)this.pos[o*3+1]=-100;let s=new Te;s.setAttribute("position",new we(this.pos,3)),s.setAttribute("color",new we(this.col,3)),this.points=new As(s,e),this.points.frustumCulled=!1}emit(t,e,n,i,s,o,a,c,l,h){let d=this.next;this.next=(d+1)%this.max;let u=d*3;this.pos[u]=t,this.pos[u+1]=e,this.pos[u+2]=n,this.vel[u]=i,this.vel[u+1]=s,this.vel[u+2]=o,this.life[d]=a,this.ttl[d]=a,this.base[u]=c,this.base[u+1]=l,this.base[u+2]=h,this.col[u]=c,this.col[u+1]=l,this.col[u+2]=h}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0)continue;let n=e*3;if(this.life[e]-=t,this.life[e]<=0){this.pos[n+1]=-100;continue}this.vel[n+1]-=this.grav*t,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t;let i=(this.floor?this.floor(this.pos[n],this.pos[n+2]):0)+.03;if(this.pos[n+1]<i&&(this.pos[n+1]=i,this.vel[n]*=.3,this.vel[n+1]=0,this.vel[n+2]*=.3),this.fade){let s=this.life[e]/this.ttl[e];this.col[n]=this.base[n]*s,this.col[n+1]=this.base[n+1]*s,this.col[n+2]=this.base[n+2]*s}}this.points.geometry.attributes.position.needsUpdate=!0,this.fade&&(this.points.geometry.attributes.color.needsUpdate=!0)}},No=class{constructor(t,e,n="medium"){this.canvas=t,this.q=Ns[n]||Ns.medium;let i=new mo({canvas:t,antialias:this.q.antialias,powerPreference:"high-performance",alpha:!1});this.gl=i,i.autoClear=!1,i.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.pixelRatio)),i.outputColorSpace=Je,i.toneMapping=Zc,i.toneMappingExposure=1.5,this.scene=null,this.attachGame(e)}disposeAll(){let t=e=>e.traverse(n=>{n.geometry&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(i=>{i.map&&i.map.dispose(),i.dispose()})});this.scene&&t(this.scene),this.vmScene&&t(this.vmScene)}attachGame(t){this.disposeAll(),this.game=t,this.floorAt=t.map.smooth?((e,n)=>t.map.hAtF(e,n)):((e,n)=>t.map.hAt(Math.floor(e),Math.floor(n))),this.scene=new rr,this.scene.background=new Pt(131588),this.scene.fog=new Ts(658194,.04),this.camera=new ke(74,1,.05,90),this.camera.rotation.order="YXZ",this.time=0,this.shake=0,this.flash=0,this.tex={glow:Su(),fog:wu()},t.map.kind==="forest"?Iu(this):(this.camera.far=90,this.gl.toneMappingExposure=1.5,this.scene.add(new Vi(5660799,2.3))),this.buildLights(),this.buildWorld(),this.buildProps(),this.buildFx(),this.buildViewmodel(),this.rigs=new Map,this.freeRigs=[],this.zGroup=new ve,this.scene.add(this.zGroup),this.resize()}resize(){let t=window.innerWidth,e=window.innerHeight;this.gl.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.vmCam.aspect=t/e,this.vmCam.updateProjectionMatrix()}buildLights(){let t=this.game,e=this.q.lamps;this.slots=[];for(let i=0;i<e;i++){let s=new Cs(16752736,0,24,1.6);this.scene.add(s),this.slots.push({light:s,lamp:null,k:0,target:0})}this.fxLight=new Cs(16755285,0,14,1.5),this.scene.add(this.fxLight),this.fxLightT=0;let n=new xn(.12,8,6);this.lampMeshes=[],t.map.lamps.forEach((i,s)=>{let o=new xt(n,new Me({color:i.color}));if(o.position.set(i.x,i.y,i.z),this.scene.add(o),t.map.kind==="forest"){if(i.pole!==null){let c=new xt(new je(.05,.07,i.y-i.pole,5),new $t({color:3812642}));c.position.set(i.x,i.pole+(i.y-i.pole)/2,i.z),this.scene.add(c);let l=new xt(new se(.26,.34,.26),new Me({color:i.color,transparent:!0,opacity:.85}));l.position.copy(o.position),l.position.y-=.05,this.scene.add(l)}}else{let c=new xt(new je(.015,.015,Si-i.y,4),new Me({color:1380622}));c.position.set(i.x,i.y+(Si-i.y)/2,i.z),this.scene.add(c)}let a=new Mn(new fn({map:this.tex.glow,color:i.color,transparent:!0,opacity:.7,blending:Qe,depthWrite:!1}));a.scale.set(2.4,2.4,1),a.position.copy(o.position),this.scene.add(a),this.lampMeshes.push({m:o,sp:a,base:.7})})}updateLights(t){let e=this.game,n=e.player,i=e.map.lamps,s=this.slots.length,o=i.map((c,l)=>({i:l,d:(c.x-n.x)**2+(c.z-n.z)**2+.6*(c.y-(n.y+1.6))**2})).sort((c,l)=>c.d-l.d).slice(0,s).map(c=>c.i);for(let c of this.slots)c.lamp!==null&&!o.includes(c.lamp)&&(c.target=0,c.k<=.02&&(c.lamp=null));for(let c of o){if(this.slots.some(d=>d.lamp===c)){this.slots.find(d=>d.lamp===c).target=1;continue}let l=this.slots.find(d=>d.lamp===null);if(!l)continue;l.lamp=c,l.target=1,l.k=0;let h=i[c];l.light.position.set(h.x,h.y-.2,h.z),l.light.color.setHex(h.color),l.light.distance=h.d*1.3}let a=this.time;for(let c of this.slots){if(c.k+=(c.target-c.k)*Math.min(1,t*4),c.lamp===null){c.light.intensity=0;continue}let l=i[c.lamp],h=.9+.1*Math.sin(a*11+c.lamp*3)*Math.sin(a*5.3+c.lamp);c.lamp%3===1&&Math.sin(a*.55+c.lamp*5)>.93&&(h*=.2),c.light.intensity=l.i*46*c.k*h}this.lampMeshes.forEach((c,l)=>{let h=1;l%3===1&&Math.sin(a*.55+l*5)>.93&&(h=.25),c.sp.material.opacity=c.base*h,c.m.material.color.setHex(e.map.lamps[l].color).multiplyScalar(.4+.6*h)}),this.fxLightT=Math.max(0,this.fxLightT-t),this.fxLight.intensity=this.fxLightT>0?this.fxLightI*(this.fxLightT/this.fxLightDur):0}fxFlash(t,e,n,i,s,o){this.fxLight.position.set(t,e,n),this.fxLight.color.setHex(i),this.fxLightI=s,this.fxLightDur=o,this.fxLightT=o}buildWorld(){if(this.game.map.kind==="forest")return Gu(this);let t=this.game,e=t.map,n=e.W,i=e.H,s=(T,g,x)=>x==="T"?"stage":T>=28&&T<=31&&g>=14&&g<=32?"carpet":T>=12&&T<=47&&g>=14&&g<=32?"wood":T>=22&&T<=37&&g>=33?"tile":T>=3&&T<=22&&g>=33?"wood":T>=37&&g>=33?"concrete":T>=11&&T<=48&&g>=4&&g<=33?"carpet":"plank";this.buildFloor(s);let o=ol();o.repeat.set(n/2,i/2);let a=new xt(new He(n,i),new $t({map:o}));a.rotation.x=Math.PI/2,a.position.set(n/2,Si,i/2),this.scene.add(a);for(let T of e.ceilings){let g=T.x1-T.x0,x=T.z1-T.z0,_=ol();_.repeat.set(g/2,x/2);let A=new xt(new He(g,x),new $t({map:_}));A.rotation.x=Math.PI/2,A.position.set(T.x0+g/2,T.y,T.z0+x/2),this.scene.add(A)}let c=yu(),l=new $t({map:c}),h={wall:[],low:[],high:[],seat:[],crate:[]},d=(T,g)=>{let x=e.at(T,g);return x!==" "&&x!=="#"};for(let T=0;T<i;T++)for(let g=0;g<n;g++){let x=e.g[T][g],_=d(g+1,T)||d(g-1,T)||d(g,T+1)||d(g,T-1);x==="#"&&_?h.wall.push([g,T]):mn(x)||x==="u"||x==="x"||x==="y"||x==="z"||x==="b"||x==="k"?mn(x)&&h.wall.push([g,T]):x==="w"?(h.low.push([g,T]),h.high.push([g,T])):x==="q"?h.seat.push([g,T]):x==="c"&&h.crate.push([g,T])}let u=(T,g,x,_,A=!1)=>{let B=new yi(T,g,Math.max(1,x.length)),G=new jt;return x.forEach(([U,L],H)=>{G.makeTranslation(U+.5,_+(A?e.hAt(U,L):0),L+.5),B.setMatrixAt(H,G)}),B.count=x.length,B.instanceMatrix.needsUpdate=!0,this.scene.add(B),B};u(new se(1,Si,1),l,h.wall,Si/2);{let T=new Map;for(let[g,x]of h.wall){let _=0;for(let[A,B]of[[1,0],[-1,0],[0,1],[0,-1]]){let G=e.at(g+A,x+B);G===" "||G==="#"||G==="w"||mn(G)||(_=Math.min(_,e.hAt(g+A,x+B)))}if(_<-.01){let A=Math.round(-_*10)/10;T.has(A)||T.set(A,[]),T.get(A).push([g,x])}}for(let[g,x]of T)u(pl(new se(1,g,1),.02,.2),l,x,-g/2)}u(pl(new se(1,.9,1),0,.2),l,h.low,.45),u(pl(new se(1,2.1,1),.533,1),l,h.high,3.45);let f=Un("#5b3f27",32);f.repeat.set(1,1),u(new se(1,1.1,1),new $t({map:f}),h.crate,.55,!0);let M=new $t({map:al(),color:13404296}),y=u(new se(.82,.42,.72),M,h.seat,.25,!0),m=new yi(new se(.82,.78,.12),M,Math.max(1,h.seat.length));{let T=new jt;h.seat.forEach(([g,x],_)=>{T.makeTranslation(g+.5,.62+e.hAt(g,x),x+.88),m.setMatrixAt(_,T)}),m.count=h.seat.length,this.scene.add(m)}let p=new $t({map:al(),side:on}),w=(T,g,x,_=0)=>{let A=g-T,B=new xt(new He(A,Si-.3),p.clone());B.material.map=B.material.map.clone(),B.material.map.repeat.set(A/1.2,1),B.material.map.needsUpdate=!0,B.position.set((T+g)/2,(Si-.3)/2+.3,x),B.rotation.y=_,this.scene.add(B)};w(13,19.6,5.12),w(23.4,36.6,5.12),w(40.4,46,5.12),this.winViews=[];let b=_u(),v=new $t({map:b}),I=new $t({color:1905421}),C=new Me({color:2110556,fog:!1});for(let T of e.windows){let g=new ve,x=Math.atan2(-T.t.z,T.t.x);g.rotation.y=x,g.position.set(T.cx-T.n.x*.36,T.fh,T.cz-T.n.z*.36);let _=T.width,A=(U,L,H,N,K)=>{let tt=new xt(new se(U,L,H),I);tt.position.set(N,K,0),g.add(tt)};A(_+.1,.1,.18,0,.9),A(_+.1,.1,.18,0,2.4),A(.1,1.6,.18,-_/2,1.65),A(.1,1.6,.18,_/2,1.65);let B=[];for(let U=0;U<6;U++){let L=new xt(new se(_*.98+.06,.21,.06),v);L.position.set((U*37%7-3)*.02,.98+U*.25,U%2?.04:-.04),L.rotation.z=(U*53%9-4)*.018,g.add(L),B.push(L)}this.scene.add(g);let G=new xt(new He(_+1.5,3.2),C);G.position.set(T.cx+T.n.x*.9,1.65+T.fh,T.cz+T.n.z*.9),G.rotation.y=Math.atan2(-T.n.x,-T.n.z),this.scene.add(G),this.winViews.push({w:T,planks:B,shown:6})}this.doorViews={};let P=Go();for(let T of Object.values(e.doors)){let g=T.rect.x1-T.rect.x0,x=T.rect.z1-T.rect.z0,_=P.clone();_.needsUpdate=!0,_.repeat.set(T.vertical?x/2:g/2,1);let A=new $t({map:_}),B=Si-T.base,G=T.base+B/2,U=new xt(new se(g,B,x),A),L=new ve;L.position.set(T.cx,G,T.cz),L.add(U);let H=new Me({map:vi([{text:T.name,size:26,color:"#e8dcc0"},{text:"ABRIR  "+T.price,size:44,color:"#ffcc33",shadow:"#000"}],{w:320,h:140,bg:"rgba(10,8,6,0.85)",border:"#a98a4a"}),transparent:!0}),N=(tt,it)=>{let yt=new xt(new He(1.7,.75),H);yt.position.set(...tt),yt.rotation.y=it,L.add(yt)},K=1.65-B/2;T.vertical?(N([g/2+.02,K,0],Math.PI/2),N([-g/2-.02,K,0],-Math.PI/2)):(N([0,K,x/2+.02],0),N([0,K,-x/2-.02],Math.PI)),this.scene.add(L),this.doorViews[T.letter]={grp:L,open:!1,t:0,d:T,cy:G,hgt:B}}}buildFloor(t){let e=this.game.map,n=e.W,i=e.H,s=f=>f===" "||f==="#"||f==="w"||mn(f),o=[],a=[],c=[],l=[],h=(f,M,y,m,p)=>{let w=f[1][0]-f[0][0],b=f[1][1]-f[0][1],v=f[1][2]-f[0][2],I=f[2][0]-f[0][0],C=f[2][1]-f[0][1],P=f[2][2]-f[0][2],g=(b*P-v*C)*y[0]+(v*I-w*P)*y[1]+(w*C-b*I)*y[2]>=0?[0,1,2,0,2,3]:[0,3,2,0,2,1];for(let x of g)m.push(...f[x]),p.push(...M[x])};for(let f=0;f<i;f++)for(let M=0;M<n;M++){let y=e.g[f][M];if(s(y))continue;let m=e.hAt(M,f),p=M/n,w=(M+1)/n,b=1-f/i,v=1-(f+1)/i;h([[M,m,f],[M+1,m,f],[M+1,m,f+1],[M,m,f+1]],[[p,b],[w,b],[w,v],[p,v]],[0,1,0],o,a);for(let[I,C]of[[1,0],[0,1]]){let P=M+I,T=f+C;if(P>=n||T>=i||s(e.g[T][P]))continue;let g=e.hAt(P,T);if(Math.abs(g-m)<.01)continue;let x=Math.min(m,g),_=Math.max(m,g),A=m>g?1:-1,B=(_-x)/1.2;I?h([[P,x,f],[P,x,f+1],[P,_,f+1],[P,_,f]],[[0,0],[1,0],[1,B],[0,B]],[A,0,0],c,l):h([[M,x,T],[M+1,x,T],[M+1,_,T],[M,_,T]],[[0,0],[1,0],[1,B],[0,B]],[0,0,A],c,l)}}let d=(f,M,y)=>{let m=new Te;m.setAttribute("position",new fe(f,3)),m.setAttribute("uv",new fe(M,2)),m.computeVertexNormals(),this.scene.add(new xt(m,y))};d(o,a,new $t({map:Eu(e,t)}));let u=Un("#2b1b11",28);u.repeat.set(1,1),d(c,l,new $t({map:u,color:11571320}))}buildProps(){let t=this.game,e=t.map;for(let n of e.wallbuys){let i,s=1.6,o=1;n.grenades?i=vi([{text:"GRANADAS",size:34,color:"#e6d9b0"},{text:"250",size:38,color:"#ffd24a"}],{w:256,h:160,bg:"rgba(8,8,10,0.92)",border:"#d2be8c"}):i=Tu(Ae[n.weapon]);let a=new Me({map:i}),c=new xt(new He(s,o),a);c.position.set(n.x+.5+n.face.x*.505,1.55+n.fh,n.z+.5+n.face.z*.505),c.rotation.y=Math.atan2(n.face.x,n.face.z),this.scene.add(c)}for(let n of e.perks){let i=bn[n.perk],s=new $t({color:new Pt(i.color).multiplyScalar(.45)}),o=new Me({map:vi([{text:"\u25AE",size:90,color:i.color},{text:i.name.toUpperCase(),size:30,color:"#f3ead2"},{text:String(i.cost),size:34,color:"#ffd24a"}],{w:256,h:384,bg:"#12100e",border:i.color})}),a=[s,s,s,s,s,s],c=n.face.x===1?0:n.face.x===-1?1:n.face.z===1?4:5;a[c]=o;let l=new xt(new se(.92,2.1,.92),a);l.position.set(n.cx,1.05+n.fh,n.cz),this.scene.add(l);let h=new xt(new se(.96,.16,.96),new Me({color:i.color}));h.position.set(n.cx,2.12+n.fh,n.cz),this.scene.add(h);let d=new Mn(new fn({map:this.tex.glow,color:i.color,transparent:!0,opacity:.55,blending:Qe,depthWrite:!1}));d.scale.set(3,3,1),d.position.set(n.cx+n.face.x*.7,1.6+n.fh,n.cz+n.face.z*.7),this.scene.add(d)}for(let n of e.crates){let i=new ve;i.position.set(n.cx-n.face.x*.1,n.fh,n.cz-n.face.z*.1),i.rotation.y=Math.atan2(n.face.x,n.face.z);let s=new xt(new se(.8,.6,.5),new $t({color:3820074}));s.position.y=.5,i.add(s);let o=new xt(new He(.7,.3),new Me({map:vi([{text:"MUNI\xC7\xC3O",size:52,color:"#f1e6c0"}],{w:256,h:100,bg:"#262d1c",border:"#8f9a60"})}));o.position.set(0,.55,.255),i.add(o),this.scene.add(i)}this.boxViews=e.boxLocs.map(n=>{let i=new ve;i.position.set(n.cx-n.face.x*.18,n.fh,n.cz-n.face.z*.18),i.rotation.y=Math.atan2(n.face.x,n.face.z);let s=new $t({map:Un("#3a2514",40),color:11176038}),o=new $t({color:10255410}),a=new xt(new se(1.05,.55,.62),s);a.position.y=.4,i.add(a);for(let b of[-.45,.45]){let v=new xt(new se(.08,.58,.66),o);v.position.set(b,.4,0),i.add(v)}let c=new ve;c.position.set(0,.68,-.31),i.add(c);let l=new xt(new se(1.05,.12,.62),s);l.position.z=.31,c.add(l);let h=new xt(new He(.4,.4),new Me({map:vi([{text:"?",size:120,color:"#7fd0ff",shadow:"#2090ff"}],{w:128,h:128}),transparent:!0}));h.position.set(0,.45,.32),i.add(h);let d=new xt(new je(.28,.42,4,12,1,!0),new Me({color:6732799,transparent:!0,opacity:.28,blending:Qe,depthWrite:!1,side:on}));d.position.y=2.65,d.visible=!1,i.add(d);let u=new Mn(new fn({map:this.tex.glow,color:5614335,transparent:!0,opacity:0,blending:Qe,depthWrite:!1}));u.scale.set(3.5,3.5,1),u.position.y=1.1,i.add(u);let f=new ve,M=new $t({color:8014378}),y=new xt(new xn(.14,8,6),M),m=new xt(new xn(.1,8,6),M);m.position.y=.2;let p=new xt(new xn(.04,6,4),M);p.position.set(-.08,.3,0);let w=p.clone();return w.position.x=.08,f.add(y,m,p,w),f.visible=!1,i.add(f),this.scene.add(i),i.visible=!1,{grp:i,lidPivot:c,beam:d,glow:u,bear:f,display:null,displayId:null}}),this.gunCache={}}gunModel(t,e){let n=t+(e?"d":"v");return this.gunCache[n]||(this.gunCache[n]=Do(t,e)),this.gunCache[n]}buildFx(){let t=this.q;this.blood=new Uo(t.particles,new _i({size:.09,map:this.tex.glow,vertexColors:!0,transparent:!0,depthWrite:!1}),9,!1),this.sparks=new Uo(t.particles,new _i({size:.1,map:this.tex.glow,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Qe}),7,!0),this.blood.floor=this.sparks.floor=this.floorAt,this.scene.add(this.blood.points,this.sparks.points),this.tracers=[];for(let e=0;e<14;e++){let n=new Te;n.setAttribute("position",new we(new Float32Array(6),3));let i=new _o(n,new or({color:16769952,transparent:!0,opacity:.7,blending:Qe,depthWrite:!1}));i.visible=!1,i.frustumCulled=!1,this.scene.add(i),this.tracers.push({ln:i,t:0})}this.tracerNext=0,this.booms=[];for(let e=0;e<4;e++){let n=new xt(new xn(1,12,8),new Me({color:16751155,transparent:!0,opacity:.8,blending:Qe,depthWrite:!1}));n.visible=!1,this.scene.add(n),this.booms.push({mesh:n,t:0,dur:.45,r:3})}this.boomNext=0,this.projSprites=[];for(let e=0;e<8;e++){let n=new Mn(new fn({map:this.tex.glow,color:6750088,transparent:!0,blending:Qe,depthWrite:!1}));n.scale.set(.9,.9,1),n.visible=!1,this.scene.add(n),this.projSprites.push(n)}this.nadeMeshes=[];for(let e=0;e<4;e++){let n=new xt(new xn(.07,8,6),new $t({color:3820074}));n.visible=!1,this.scene.add(n),this.nadeMeshes.push(n)}this.fogSprites=[];for(let e=0;e<t.fogParticles;e++){let n=new Mn(new fn({map:this.tex.fog,color:9082032,transparent:!0,opacity:.05+Math.random()*.05,depthWrite:!1})),i=5+Math.random()*5;n.scale.set(i,i*.6,1),n.userData={vx:(Math.random()-.5)*.4,vz:(Math.random()-.5)*.4,ox:(Math.random()-.5)*28,oz:(Math.random()-.5)*28,y:.5+Math.random()*1.6},n.position.set(0,n.userData.y,0),this.scene.add(n),this.fogSprites.push(n)}}buildViewmodel(){this.vmScene=new rr,this.vmCam=new ke(58,1,.02,10),this.vmAmb=new Vi(7370128,1.4),this.vmScene.add(this.vmAmb);let t=new Ps(16769216,2.2);t.position.set(-1,2,1),this.vmScene.add(t),this.vmFlashLight=new Cs(16755268,0,3,1.5),this.vmScene.add(this.vmFlashLight),this.vmRoot=new ve,this.vmRoot.scale.setScalar(.78),this.vmScene.add(this.vmRoot),this.vmCurrent=null,this.vmKick=0,this.vmFlash=0,this.vmMelee=0,this.vmReload=null,this.vmBob=0,this.flashSprite=new Mn(new fn({map:this.tex.glow,color:16764006,transparent:!0,blending:Qe,depthWrite:!1,opacity:0})),this.flashSprite.scale.set(.3,.3,1),this.vmScene.add(this.flashSprite),this.vmId=null}setViewmodel(t){if(this.vmId===t)return;this.vmId=t,this.vmCurrent&&this.vmRoot.remove(this.vmCurrent);let e=this.gunModel(t,!1);this.vmCurrent=e.group,this.vmMuzzle=e.muzzle,this.vmRoot.add(e.group);let n=t==="raygun"?11206587:16764006;this.flashSprite.material.color.setHex(n),this.vmFlashLight.color.setHex(t==="raygun"?4521847:16755268)}updateViewmodel(t){let e=this.game,n=e.player,i=e.curSlot();this.setViewmodel(i.id);let s=Ae[i.id];this.vmKick=Math.max(0,this.vmKick-t*9),this.vmFlash=Math.max(0,this.vmFlash-t),this.vmMelee=Math.max(0,this.vmMelee-t);let o=n.ads,a=[.15,-.135,-.42],c=[0,-.125,-.27],l=a[0]+(c[0]-a[0])*o,h=a[1]+(c[1]-a[1])*o,d=a[2]+(c[2]-a[2])*o,u=n.moving?n.sprinting?1.6:1:0;this.vmBob+=t*(n.sprinting?11:7.5)*u;let f=1-o*.85;l+=Math.sin(this.vmBob)*.012*u*f,h+=Math.abs(Math.cos(this.vmBob))*.01*u*f,h+=Math.sin(this.time*1.4)*.002;let M=0,y=0,m=0;if(d+=this.vmKick*.07*s.kick*12,M+=this.vmKick*.12*(s.kick*12),n.sprinting&&(y+=.55,M-=.25,l-=.05,h-=.03),n.swapT>0){let b=n.swapT/.35;h-=b*.3,M-=b*.5}if(n.reload){let b=fl(n.reload.t/n.reload.dur,0,1),v=Math.sin(b*Math.PI);h-=v*.16,M-=v*.5,m+=v*.3,l-=v*.05}if(this.vmMelee>0){let b=1-this.vmMelee/.3,v=Math.sin(b*Math.PI);d-=v*.22,y+=v*.8,M+=v*.3}this.vmRoot.position.set(l,h,d),this.vmRoot.rotation.set(M,y,m);let p=this.vmMuzzle;if(this.vmFlash>0){let b=this.vmFlash/.06,v=new D(p.x,p.y,p.z-.02).applyMatrix4(this.vmRoot.matrixWorld.identity().compose(this.vmRoot.position,new dn().setFromEuler(this.vmRoot.rotation),new D(1,1,1)));this.flashSprite.position.copy(v);let I=.25+Math.random()*.25;this.flashSprite.scale.set(I,I,1),this.flashSprite.material.opacity=Math.min(1,b*1.3),this.vmFlashLight.position.copy(v),this.vmFlashLight.intensity=6*b}else this.flashSprite.material.opacity=0,this.vmFlashLight.intensity=0;let w=99;for(let b of e.map.lamps)w=Math.min(w,Math.hypot(b.x-n.x,b.z-n.z));this.vmAmb.intensity=.9+1.4*fl(1-w/14,0,1),this.vmCam.fov=58-o*12,this.vmCam.updateProjectionMatrix()}handleEvent(t){let e=this.game,n=e.player;switch(t.type){case"shot":{let i=Ae[t.weapon];this.vmKick=1,this.vmFlash=.06,this.fxFlash(n.x-Math.sin(n.yaw)*.8,n.y+1.6,n.z-Math.cos(n.yaw)*.8,t.weapon==="raygun"?4521847:16755268,i.pellets>1?70:45,.07),this.shake=Math.max(this.shake,i.pellets>1?.012:.004);break}case"tracers":{let i=this.camera,s=new D;i.getWorldDirection(s);let o=new D().crossVectors(s,new D(0,1,0)).normalize(),a=i.position.x+s.x*.6+o.x*.16,c=i.position.y-.13+s.y*.6,l=i.position.z+s.z*.6+o.z*.16,h=Math.min(3,t.ends.length);for(let d=0;d<h;d++){let u=this.tracers[this.tracerNext];this.tracerNext=(this.tracerNext+1)%this.tracers.length;let f=u.ln.geometry.attributes.position;f.setXYZ(0,a,c,l),f.setXYZ(1,t.ends[d][0],t.ends[d][1],t.ends[d][2]),f.needsUpdate=!0,u.ln.visible=!0,u.t=.06}break}case"impact":for(let i=0;i<4;i++)this.sparks.emit(t.x,t.y,t.z,(Math.random()-.5)*2+t.nx*1.5,Math.random()*2+.5,(Math.random()-.5)*2+t.nz*1.5,.35,1,.8,.4);break;case"zhit":{let i=t.kind==="explosive"?3:5;for(let s=0;s<i;s++)this.blood.emit(t.x,t.y,t.z,(Math.random()-.5)*2.5,Math.random()*2.2,(Math.random()-.5)*2.5,.8+Math.random()*.6,.45+Math.random()*.2,.02,.02);break}case"kill":for(let i=0;i<14;i++)this.blood.emit(t.x,(t.y||0)+.6+Math.random()*.9,t.z,(Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4,1.2,.4+Math.random()*.2,.02,.02);break;case"rise":for(let i=0;i<14;i++)this.blood.emit(t.x+(Math.random()-.5),t.y+.1,t.z+(Math.random()-.5),(Math.random()-.5)*2,1+Math.random()*2.5,(Math.random()-.5)*2,1,.3,.22,.12);break;case"boardTear":for(let i=0;i<8;i++)this.blood.emit(t.x,1.2+Math.random()*.6,t.z,(Math.random()-.5)*3,Math.random()*2.5,(Math.random()-.5)*3,1,.42,.28,.14);break;case"explosion":{let i=this.booms[this.boomNext];this.boomNext=(this.boomNext+1)%this.booms.length,i.t=i.dur,i.r=t.kind==="ray"?t.radius*.7:t.radius*.55,i.mesh.position.set(t.x,Math.max(this.floorAt(t.x,t.z)+.4,t.y),t.z),i.mesh.material.color.setHex(t.kind==="ray"?4521847:16751155),i.mesh.visible=!0;let s=t.kind==="ray"?[.3,1,.5]:[1,.7,.3];for(let a=0;a<26;a++)this.sparks.emit(t.x,t.y,t.z,(Math.random()-.5)*12,Math.random()*8,(Math.random()-.5)*12,.7,s[0],s[1],s[2]);this.fxFlash(t.x,Math.max(this.floorAt(t.x,t.z)+1,t.y+.5),t.z,t.kind==="ray"?4521847:16746547,180,.35);let o=Math.hypot(n.x-t.x,n.z-t.z);this.shake=Math.max(this.shake,fl(.05*(1-o/14),0,.05));break}case"hurt":this.shake=Math.max(this.shake,.03);break;case"melee":this.vmMelee=.3;break;case"revive":this.flash=1;break}}syncZombies(t){let e=this.game,n=new Set;for(let i of e.zombies){n.add(i.id);let s=this.rigs.get(i.id);s||(s=this.freeRigs.pop()||qu(),Yu(s,i),s.visible=!0,this.zGroup.add(s),this.rigs.set(i.id,s));let o=i.state==="dead"&&i.deadT>2.3?(i.deadT-2.3)*.7:0;s.position.set(i.x,(i.y||0)+(i.yOff||0)-o,i.z),s.rotation.y=i.yaw,Zu(s,i,t)}for(let[i,s]of this.rigs)n.has(i)||(this.rigs.delete(i),this.zGroup.remove(s),s.visible=!1,this.freeRigs.push(s))}syncWorld(t){let e=this.game,n=e.map;for(let s of this.winViews){let o=s.w.boards;o!==s.shown&&(s.planks.forEach((a,c)=>{a.visible=c<o}),s.shown=o)}for(let s of Object.values(this.doorViews))if(s.d.open&&!s.open&&(s.open=!0,s.t=0),s.open&&s.grp.visible){s.t+=t/.9;let o=Math.min(1,s.t);s.grp.position.y=s.cy-o*o*(s.hgt+.2),o>=1&&(s.grp.visible=!1)}let i=e.box;this.boxViews.forEach((s,o)=>{if(s.grp.visible=o===i.loc,o!==i.loc)return;let a=i.state==="spinning"||i.state==="ready"||i.state==="leaving",c=a?-1.15:0;s.lidPivot.rotation.x+=(c-s.lidPivot.rotation.x)*Math.min(1,t*8),s.beam.visible=a,s.glow.material.opacity=a?.6+.25*Math.sin(this.time*6):0;let l=null,h=1.1;if(i.state==="spinning"?(l=i.display,h=.7+Math.min(1,i.t/i.spinDur)*.6):i.state==="ready"&&(l=i.display,h=1.3+Math.sin(this.time*3)*.05),s.displayId!==l&&(s.display&&s.grp.remove(s.display),s.display=null,s.displayId=l,l)){let d=Do(l,!0);d.group.scale.setScalar(1.35),s.display=d.group,s.grp.add(d.group)}s.display&&(s.display.position.set(0,h,0),s.display.rotation.y=this.time*1.8),s.bear.visible=i.state==="leaving"||i.state==="spinning"&&i.teddy&&i.t>i.spinDur*.85,s.bear.visible&&(s.bear.position.set(0,1+Math.min(1,i.t/1.5)*.8,0),s.bear.rotation.y=this.time*3)}),this.projSprites.forEach((s,o)=>{let a=e.projectiles[o];if(a){s.visible=!0,s.position.set(a.x,a.y,a.z);let c=.8+.25*Math.sin(this.time*40+o);s.scale.set(c,c,1)}else s.visible=!1}),this.nadeMeshes.forEach((s,o)=>{let a=e.grenadesActive[o];a?(s.visible=!0,s.position.set(a.x,a.y,a.z)):s.visible=!1})}updateFx(t){this.blood.update(t),this.sparks.update(t);for(let n of this.tracers)n.t>0&&(n.t-=t,n.t<=0&&(n.ln.visible=!1));for(let n of this.booms){if(n.t<=0)continue;n.t-=t;let i=1-Math.max(0,n.t)/n.dur;n.mesh.scale.setScalar(.3+n.r*Math.sqrt(i)),n.mesh.material.opacity=.85*(1-i),n.t<=0&&(n.mesh.visible=!1)}let e=this.game.player;for(let n of this.fogSprites){let i=n.userData;i.ox+=i.vx*t,i.oz+=i.vz*t,i.ox>14&&(i.ox=-14),i.ox<-14&&(i.ox=14),i.oz>14&&(i.oz=-14),i.oz<-14&&(i.oz=14),n.position.set(e.x+i.ox,e.y+i.y,e.z+i.oz)}}adapt(t){this.adaptLow=t<38?(this.adaptLow||0)+1:0,this.adaptHigh=t>57?(this.adaptHigh||0)+1:0;let e=this.gl.getPixelRatio(),n=Math.min(window.devicePixelRatio||1,this.q.pixelRatio);this.adaptLow>=3&&e>.5?(this.gl.setPixelRatio(Math.max(.5,e-.1)),this.resize(),this.adaptLow=0):this.adaptHigh>=10&&e<n&&(this.gl.setPixelRatio(Math.min(n,e+.05)),this.resize(),this.adaptHigh=0)}frame(t){this.time+=t;let e=this.game,n=e.player,i=this.camera;this.shake=Math.max(0,this.shake-t*.12);let s=this.shake,o=n.moving?Math.sin(this.vmBob*1)*.015*(n.sprinting?1.6:1):0;i.position.set(n.x+(Math.random()-.5)*s,n.y+ze.eyeHeight+o+(Math.random()-.5)*s,n.z+(Math.random()-.5)*s),i.rotation.y=n.yaw,i.rotation.x=n.pitch,i.rotation.z=e.state==="dead"?.25:Math.sin(this.vmBob*.5)*.004*(n.moving?1:0),e.state==="dead"?i.position.y=Math.max(n.y+.35,i.position.y-1.2*Math.min(1,(e.time-(this.deadAt??=e.time))*.7)):this.deadAt=void 0;let a=n.ads;i.fov=74-a*14+(n.sprinting?4:0),i.updateProjectionMatrix(),this.updateLights(t),e.map.kind==="forest"&&Wu(this,t),this.syncZombies(t),this.syncWorld(t),this.updateFx(t),this.updateViewmodel(t);let c=this.gl;c.clear(),c.render(this.scene,i),e.state==="playing"&&(c.clearDepth(),c.render(this.vmScene,this.vmCam))}};var Fo=class{constructor(t){this.inp=zl(),this.root=t,this.sens=1,this.touchMode=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.keys=new Set,this.stick={id:null,ox:0,oy:0,x:0,y:0},this.looks=new Map,this.btnHeld={},this.aimToggle=!1,this.fireLook=!0,this.enabled=!1,this.onPause=null,this.bindTouch(),this.bindKeyboard()}setEnabled(t){this.enabled=t,t||this.release()}release(){var e;let t=this.inp;t.moveX=t.moveZ=0,t.fire=!1,t.aim=!1,t.sprint=!1,t.interactHeld=!1,this.stick.id=null,this.looks.clear(),this.keys.clear(),this.aimToggle=!1,(e=document.getElementById("stick-base"))==null||e.classList.remove("on"),document.querySelectorAll(".btn.held").forEach(n=>n.classList.remove("held"))}bindTouch(){let t=document.getElementById("touch-zone"),e=document.getElementById("stick-base"),n=document.getElementById("stick-knob"),i=62,s=this.stick,o=this.inp,a=y=>{var p;if(!this.enabled||y.target.closest(".btn"))return;y.preventDefault();let m=y.clientX<window.innerWidth*.42;m&&s.id===null?(s.id=y.pointerId,s.ox=y.clientX,s.oy=y.clientY,s.x=0,s.y=0,e.style.left=y.clientX-70+"px",e.style.top=y.clientY-70+"px",n.style.transform="translate(0px,0px)",e.classList.add("on")):m||this.looks.set(y.pointerId,{x:y.clientX,y:y.clientY});try{(p=t.setPointerCapture)==null||p.call(t,y.pointerId)}catch{}},c=y=>{if(this.enabled){if(y.pointerId===s.id){let m=y.clientX-s.ox,p=y.clientY-s.oy,w=Math.hypot(m,p);w>i&&(m=m/w*i,p=p/w*i),s.x=m/i,s.y=p/i,n.style.transform=`translate(${m}px,${p}px)`,w>i*2.2&&(s.ox+=(y.clientX-s.ox)*.08,s.oy+=(y.clientY-s.oy)*.08,e.style.left=s.ox-70+"px",e.style.top=s.oy-70+"px");let b=.12,v=Math.hypot(s.x,s.y);if(v<b)o.moveX=0,o.moveZ=0;else{let I=(v-b)/(1-b)/v;o.moveX=s.x*I,o.moveZ=-s.y*I}o.sprint=v>.93&&s.y<-.5}else if(this.looks.has(y.pointerId)){let m=this.looks.get(y.pointerId),p=y.clientX-m.x,w=y.clientY-m.y;m.x=y.clientX,m.y=y.clientY;let b=.0042*this.sens*(o.aim?.6:1);o.lookX-=p*b,o.lookY-=w*b}}},l=y=>{y.pointerId===s.id&&(s.id=null,o.moveX=0,o.moveZ=0,o.sprint=!1,e.classList.remove("on")),this.looks.delete(y.pointerId)};t.addEventListener("pointerdown",a),t.addEventListener("pointermove",c),t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),t.addEventListener("contextmenu",y=>y.preventDefault());let h=(y,m,p)=>{let w=document.getElementById(y);if(!w)return;w.addEventListener("pointerdown",v=>{var I;if(this.enabled){v.preventDefault(),v.stopPropagation();try{(I=w.setPointerCapture)==null||I.call(w,v.pointerId)}catch{}w.classList.add("held"),m&&m()}});let b=v=>{w.classList.remove("held"),p&&p()};w.addEventListener("pointerup",b),w.addEventListener("pointercancel",b),w.addEventListener("contextmenu",v=>v.preventDefault())};h("btn-fire",()=>{o.fire=!0},()=>{o.fire=!1});let d=document.getElementById("btn-fire"),u=null;d==null||d.addEventListener("pointerdown",y=>{this.enabled&&(u={id:y.pointerId,x:y.clientX,y:y.clientY})}),d==null||d.addEventListener("pointermove",y=>{if(!this.enabled||!u||y.pointerId!==u.id||!this.fireLook)return;let m=y.clientX-u.x,p=y.clientY-u.y;u.x=y.clientX,u.y=y.clientY;let w=.0042*this.sens*(o.aim?.6:1);o.lookX-=m*w,o.lookY-=p*w});let f=y=>{u&&y.pointerId===u.id&&(u=null)};d==null||d.addEventListener("pointerup",f),d==null||d.addEventListener("pointercancel",f),h("btn-aim",()=>{this.aimToggle=!this.aimToggle,o.aim=this.aimToggle,document.getElementById("btn-aim").classList.toggle("active",this.aimToggle)}),h("btn-reload",()=>{o.pressed.reload=!0}),h("btn-swap",()=>{o.pressed.swap=!0}),h("btn-grenade",()=>{o.pressed.grenade=!0}),h("btn-melee",()=>{o.pressed.melee=!0}),h("btn-use",()=>{o.pressed.interact=!0,o.interactHeld=!0},()=>{o.interactHeld=!1}),h("btn-sprint",()=>{o.sprint=!o.sprint});let M=document.getElementById("btn-pause");M==null||M.addEventListener("pointerdown",y=>{y.preventDefault(),y.stopPropagation(),this.onPause&&this.onPause()})}bindKeyboard(){let t=this.inp,e={KeyW:"f",KeyS:"b",KeyA:"l",KeyD:"r",ArrowUp:"f",ArrowDown:"b",ArrowLeft:"l",ArrowRight:"r"},n=()=>{if(this.stick.id!==null)return;let s=this.keys;t.moveZ=(s.has("f")?1:0)-(s.has("b")?1:0),t.moveX=(s.has("r")?1:0)-(s.has("l")?1:0),t.sprint=s.has("sprint")&&t.moveZ>0};window.addEventListener("keydown",s=>{if(!s.repeat){if(s.code==="Escape"){this.onPause&&this.onPause();return}this.enabled&&(e[s.code]?(this.keys.add(e[s.code]),n()):s.code==="ShiftLeft"||s.code==="ShiftRight"?(this.keys.add("sprint"),n()):s.code==="KeyR"?t.pressed.reload=!0:s.code==="KeyQ"||s.code==="Tab"||s.code==="Digit1"||s.code==="Digit2"?(t.pressed.swap=!0,s.preventDefault()):s.code==="KeyG"?t.pressed.grenade=!0:s.code==="KeyV"?t.pressed.melee=!0:s.code==="KeyE"||s.code==="KeyF"?(t.pressed.interact=!0,t.interactHeld=!0):s.code==="Space"&&(t.fire=!0))}}),window.addEventListener("keyup",s=>{e[s.code]?(this.keys.delete(e[s.code]),n()):s.code==="ShiftLeft"||s.code==="ShiftRight"?(this.keys.delete("sprint"),n()):s.code==="KeyE"||s.code==="KeyF"?t.interactHeld=!1:s.code==="Space"&&(t.fire=!1)});let i=document.getElementById("game");window.addEventListener("mousemove",s=>{if(!this.enabled||document.pointerLockElement!==i)return;let o=.0022*this.sens*(t.aim?.6:1);t.lookX-=s.movementX*o,t.lookY-=s.movementY*o}),window.addEventListener("mousedown",s=>{var o;if(!(!this.enabled||this.touchMode)){if(document.pointerLockElement!==i){(o=i.requestPointerLock)==null||o.call(i);return}s.button===0?t.fire=!0:s.button===2&&(t.aim=!0)}}),window.addEventListener("mouseup",s=>{this.touchMode||(s.button===0?t.fire=!1:s.button===2&&(t.aim=!1))}),window.addEventListener("contextmenu",s=>s.preventDefault()),window.addEventListener("blur",()=>this.release())}};var $u=(r,t,e)=>Math.max(t,Math.min(e,r)),Oo=class{constructor(){this.ctx=null,this.on=!0,this.listener={x:0,z:0,yaw:0},this.lastGroan=0,this.voices=0,this.ambient=null,this.heart=0,this.boxLoop=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.85;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.master.connect(n),n.connect(e.destination);let i=e.sampleRate*2,s=e.createBuffer(1,i,e.sampleRate),o=s.getChannelData(0);for(let l=0;l<i;l++)o[l]=Math.random()*2-1;this.noiseBuf=s;let a=e.sampleRate*1.8,c=e.createBuffer(2,a,e.sampleRate);for(let l=0;l<2;l++){let h=c.getChannelData(l);for(let d=0;d<a;d++)h[d]=(Math.random()*2-1)*Math.pow(1-d/a,2.6)}this.reverb=e.createConvolver(),this.reverb.buffer=c,this.revGain=e.createGain(),this.revGain.gain.value=.28,this.reverb.connect(this.revGain),this.revGain.connect(this.master),this.startAmbient()}setListener(t){this.listener.x=t.x,this.listener.z=t.z,this.listener.yaw=t.yaw}setEnabled(t){this.on=t,this.master&&(this.master.gain.value=t?.85:0)}out(t,e,n=.3){let i=this.ctx,s=i.createGain(),o=s;if(t!==void 0){let a=t-this.listener.x,c=e-this.listener.z,l=Math.hypot(a,c)||.001,h=Math.cos(this.listener.yaw),d=-Math.sin(this.listener.yaw),u=$u((a*h+c*d)/l,-1,1)*$u(l/3,0,1);if(s.gain.value=1/(1+l*l*.03),i.createStereoPanner){let f=i.createStereoPanner();f.pan.value=u,s.connect(f),o=f}}if(o.connect(this.master),n>0){let a=i.createGain();a.gain.value=n,s.connect(a),a.connect(this.reverb)}return s}noise(t,e,n,i,s,o,a,c=1){let l=this.ctx,h=l.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0;let d=l.createBiquadFilter();d.type=i,d.Q.value=c,d.frequency.setValueAtTime(s,e),d.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+n);let u=l.createGain();u.gain.setValueAtTime(a,e),u.gain.exponentialRampToValueAtTime(8e-4,e+n),h.connect(d),d.connect(u),u.connect(t),h.start(e,Math.random()),h.stop(e+n+.05)}tone(t,e,n,i,s,o,a,c=.005){let l=this.ctx,h=l.createOscillator();h.type=i,h.frequency.setValueAtTime(s,e),h.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+n);let d=l.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(a,e+c),d.gain.exponentialRampToValueAtTime(8e-4,e+n),h.connect(d),d.connect(t),h.start(e),h.stop(e+n+.05)}shot(t,e,n){if(!this.ctx||!this.on)return;let i=this.ctx,s=i.currentTime,o=this.out(e,n,.35);switch(t){case"pistol":this.noise(o,s,.16,"bandpass",2600,500,.9,.8),this.tone(o,s,.12,"sine",180,50,.7);break;case"shotgun":this.noise(o,s,.4,"lowpass",3500,250,1.1,.7),this.tone(o,s,.3,"sine",120,38,1),this.noise(o,s+.04,.25,"bandpass",900,200,.4);break;case"shotgun2":this.noise(o,s,.5,"lowpass",3e3,200,1.2,.7),this.tone(o,s,.4,"sine",100,32,1.1),this.noise(o,s+.05,.3,"bandpass",700,150,.5);break;case"rifle":this.noise(o,s,.28,"bandpass",2200,300,1,.7),this.tone(o,s,.22,"sine",150,40,.9);break;case"rifle2":this.noise(o,s,.22,"bandpass",2e3,350,.95,.7),this.tone(o,s,.16,"sine",160,45,.8);break;case"smg":this.noise(o,s,.13,"bandpass",3e3,700,.8,.9),this.tone(o,s,.08,"sine",200,70,.5);break;case"smg2":this.noise(o,s,.15,"bandpass",2400,550,.9,.8),this.tone(o,s,.1,"sine",170,55,.6);break;case"raygun":this.tone(o,s,.35,"sawtooth",1400,180,.35),this.tone(o,s,.3,"square",700,120,.2),this.noise(o,s,.2,"highpass",4e3,1500,.25),this.tone(o,s+.03,.25,"sine",90,40,.6);break}}reload(t,e){if(!this.ctx||!this.on)return;let n=this.ctx,i=n.currentTime,s=this.out(void 0,void 0,.1),o=(a,c,l=.5)=>{this.noise(s,i+a,.05,"bandpass",c,c*.5,l,3),this.tone(s,i+a,.04,"square",c*.4,c*.2,l*.3)};o(e*.18,1800),o(e*.45,1200,.6),o(e*.78,2200,.7),o(e*.92,900,.8)}empty(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,0);this.noise(e,t,.04,"bandpass",2400,1500,.5,4)}melee(t){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.1);this.noise(n,e,.15,"bandpass",700,300,.5),t&&this.tone(n,e+.07,.12,"sine",120,50,.8)}swap(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,0);this.noise(e,t,.08,"bandpass",1e3,500,.4,2),this.noise(e,t+.12,.05,"bandpass",1600,800,.4,3)}grenadeThrow(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.1);this.noise(e,t,.2,"bandpass",600,1400,.4)}explosion(t,e,n){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime,s=this.out(t,e,.5);if(n){this.tone(s,i,.5,"sawtooth",600,60,.45),this.noise(s,i,.4,"lowpass",2500,200,.7),this.tone(s,i,.4,"sine",90,30,1);return}this.noise(s,i,1.1,"lowpass",2200,80,1.4,.6),this.tone(s,i,.9,"sine",80,24,1.3),this.noise(s,i+.08,.6,"bandpass",500,100,.6)}impact(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(t,e,.1);this.noise(i,n,.06,"bandpass",3500,1500,.2,2)}hitmarker(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(void 0,void 0,0);this.tone(i,n,.05,"square",t?1800:1200,t?1500:900,.12),e&&this.tone(i,n+.04,.09,"triangle",700,400,.18)}groan(t,e,n){if(!this.ctx||!this.on)return;let i=this.ctx,s=i.currentTime;if(s-this.lastGroan<.18||this.voices>6||Math.hypot(t-this.listener.x,e-this.listener.z)>26)return;this.lastGroan=s,this.voices++;let a=this.out(t,e,.4),c=(n==="walk"?62:n==="run"?78:92)+Math.random()*28,l=.9+Math.random()*.9,h=i.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(c,s),h.frequency.linearRampToValueAtTime(c*(.65+Math.random()*.2),s+l);let d=i.createOscillator();d.frequency.value=5+Math.random()*4;let u=i.createGain();u.gain.value=6,d.connect(u),u.connect(h.frequency);let f=i.createBiquadFilter();f.type="bandpass",f.Q.value=5,f.frequency.setValueAtTime(420,s),f.frequency.linearRampToValueAtTime(260+Math.random()*250,s+l);let M=i.createBiquadFilter();M.type="bandpass",M.Q.value=6,M.frequency.value=900+Math.random()*500;let y=i.createGain();y.gain.setValueAtTime(1e-4,s),y.gain.linearRampToValueAtTime(.5,s+.12),y.gain.linearRampToValueAtTime(.35,s+l*.6),y.gain.linearRampToValueAtTime(1e-4,s+l),h.connect(f),h.connect(M),f.connect(y);let m=i.createGain();m.gain.value=.35,M.connect(m),m.connect(y),y.connect(a),h.start(s),d.start(s),h.stop(s+l+.05),d.stop(s+l+.05),setTimeout(()=>{this.voices=Math.max(0,this.voices-1)},l*1e3),n!=="walk"&&Math.random()<.5&&this.noise(a,s,.35,"bandpass",1500,600,.12,2)}zattack(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(t,e,.2);this.noise(i,n,.15,"bandpass",900,300,.5),this.tone(i,n,.12,"sine",100,50,.6)}kill(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(t,e,.25);this.noise(i,n,.25,"lowpass",1200,200,.7),this.tone(i,n,.2,"sine",90,40,.5)}boardTear(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(t,e,.3);this.noise(i,n,.28,"bandpass",1800,400,.7,1.5),this.tone(i,n,.1,"square",300,120,.25)}boardRepair(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.2);this.tone(e,t,.08,"square",260,90,.35),this.noise(e,t,.1,"bandpass",1400,600,.5,2),this.tone(e,t+.1,.06,"square",300,100,.25)}step(t){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.15);this.noise(n,e,.09,"lowpass",500+Math.random()*200,150,t?.32:.2,1)}hurt(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.2);this.tone(e,t,.25,"sine",90,40,1),this.noise(e,t,.2,"lowpass",900,200,.7),this.tone(e,t+.02,.5,"sine",3200,3e3,.04)}buy(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.15);this.tone(e,t,.12,"triangle",1318,1318,.25),this.tone(e,t+.09,.3,"triangle",1976,1976,.25),this.noise(e,t,.06,"highpass",6e3,6e3,.15)}denied(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,0);this.tone(e,t,.2,"sawtooth",130,110,.3),this.tone(e,t+.01,.2,"square",135,105,.15)}door(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.5);this.noise(e,t,1.1,"lowpass",400,120,.8),this.tone(e,t,1,"sawtooth",70,45,.3),this.noise(e,t+.8,.4,"bandpass",600,200,.5)}perk(t){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.4);[523,659,784,1047,1319].forEach((i,s)=>this.tone(n,e+s*.11,.35,"triangle",i,i,.22))}pickup(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.2);this.tone(e,t,.1,"triangle",600,900,.25),this.tone(e,t+.08,.2,"triangle",900,1200,.25)}boxOpen(){if(!this.ctx||!this.on)return;this.stopBoxLoop();let t=this.ctx,e=t.currentTime,n=this.out(void 0,void 0,.5),i=[392,494,587,523,659,784,698,587,523,440,494,587,659,784,880,988];this.boxLoop={stop:!1};let s=this.boxLoop;i.forEach((o,a)=>this.tone(n,e+a*.25,.3,"triangle",o,o,.18)),this.tone(n,e,4,"sine",196,196,.15)}stopBoxLoop(){this.boxLoop=null}boxReady(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.5);[880,1109,1319].forEach((n,i)=>this.tone(e,t+i*.07,.5,"sine",n,n,.22))}teddy(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.5);[659,622,587,554,523,494,466].forEach((n,i)=>this.tone(e,t+i*.18,.3,"sawtooth",n,n*.98,.15))}roundStart(t){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.7);this.tone(n,e,2.2,"sawtooth",55,40,.3),this.tone(n,e,2,"sawtooth",82.4,58,.2),this.noise(n,e,1.8,"lowpass",300,60,.6),this.thunder(.6)}roundEnd(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.8);[220,261.6,329.6,440].forEach((n,i)=>this.tone(e,t+i*.16,2.2,"sine",n,n,.14,.05)),this.tone(e,t,2.6,"triangle",110,110,.12,.05)}gameOver(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.8);this.tone(e,t,3.5,"sawtooth",130,30,.4),this.tone(e,t,3.5,"sawtooth",138,32,.3),this.noise(e,t,3,"lowpass",600,60,.7)}victory(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.6);[523,659,784,1047,784,1047,1319].forEach((n,i)=>this.tone(e,t+i*.2,.6,"triangle",n,n,.2))}thunder(t=1){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.8);this.noise(n,e,3.2,"lowpass",600,40,.9*t,.7),this.noise(n,e+.4,2.2,"lowpass",400,40,.6*t),this.tone(n,e,2.5,"sine",55,28,.5*t)}heartbeat(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,0);this.tone(e,t,.14,"sine",62,38,.9),this.tone(e,t+.2,.14,"sine",56,34,.65)}startAmbient(){let t=this.ctx,e=t.createGain();e.gain.value=.55,e.connect(this.master);let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=160,n.connect(e),[41,41.6,61.5].forEach((u,f)=>{let M=t.createOscillator();M.type=f===2?"sine":"sawtooth",M.frequency.value=u;let y=t.createGain();y.gain.value=f===2?.1:.16;let m=t.createOscillator();m.frequency.value=.07+f*.03;let p=t.createGain();p.gain.value=.05,m.connect(p),p.connect(y.gain),M.connect(y),y.connect(n),M.start(),m.start()});let i=t.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;let s=t.createBiquadFilter();s.type="bandpass",s.Q.value=1.4,s.frequency.value=420;let o=t.createGain();o.gain.value=.09;let a=t.createOscillator();a.frequency.value=.11;let c=t.createGain();c.gain.value=.07,a.connect(c),c.connect(o.gain);let l=t.createOscillator();l.frequency.value=.07;let h=t.createGain();h.gain.value=180,l.connect(h),h.connect(s.frequency),i.connect(s),s.connect(o),o.connect(e),i.start(),a.start(),l.start();let d=()=>{if(this.ctx){if(this.on){let u=Math.random(),f=t.currentTime;if(u<.4)this.thunder(.35);else if(u<.75){let M=this.out(Math.random()*60,Math.random()*46,.6);this.tone(M,f,.9,"sawtooth",200,140,.1,.2),this.noise(M,f,.8,"bandpass",700,300,.12,6)}else{let M=this.out(Math.random()*60,Math.random()*46,.7);this.noise(M,f,.3,"bandpass",300,150,.4,3),this.tone(M,f,.25,"sine",80,40,.5)}}this.ambTimer=setTimeout(d,9e3+Math.random()*14e3)}};this.ambTimer=setTimeout(d,6e3)}};var De=r=>document.getElementById(r),zo=class{constructor(){this.el={round:De("round-num"),points:De("points-val"),pointsBox:De("points"),wname:De("wname"),mag:De("mag"),res:De("res"),ammo:De("ammo"),nades:De("nades"),health:De("health").firstElementChild,prompt:De("prompt"),banner:De("banner"),vignette:De("vignette"),arcs:De("arcs"),hit:De("hit"),cross:De("crosshair"),perks:De("perks"),perkMsg:De("perk-msg"),flash:De("flash"),use:De("btn-use")},this.cache={},this.hitTimer=null,this.lastPrompt=""}set(t,e,n){this.cache[t]!==e&&(this.cache[t]=e,n(e))}reset(){this.cache={},this.el.perks.innerHTML="",this.perkIcons={},this.el.banner.classList.remove("show"),this.el.arcs.innerHTML=""}update(t){let e=t.player,n=t.curSlot(),i=Ae[n.id],s=this.el;this.set("round",t.round||1,u=>{s.round.textContent=u}),this.set("points",e.points,u=>{s.points.textContent=u}),this.set("wname",i.name,u=>{s.wname.textContent=u}),this.set("mag",n.mag,u=>{s.mag.textContent=u}),this.set("res",n.reserve,u=>{s.res.textContent=u});let o=n.mag<=Math.max(1,Math.floor(i.mag*.25));this.set("low",o,u=>s.ammo.classList.toggle("low",u)),this.set("nades",e.grenades,u=>{s.nades.textContent="GRANADAS \xD7"+u+(u>=Us?" (m\xE1x.)":"")});let a=Math.max(0,Math.round(e.hp/e.maxHp*100));this.set("hp",a,u=>{s.health.style.width=u+"%",s.vignette.style.opacity=u<60?((60-u)/60*.95).toFixed(2):0}),this.set("ads",e.ads>.5,u=>s.cross.classList.toggle("ads",u));for(let u of Object.keys(bn))if(e.perks[u]&&!(this.perkIcons&&this.perkIcons[u])){this.perkIcons=this.perkIcons||{};let f=document.createElement("div");f.className="perk",f.style.background=bn[u].color,f.textContent=bn[u].name[0],f.title=bn[u].name,s.perks.appendChild(f),this.perkIcons[u]=f}else!e.perks[u]&&this.perkIcons&&this.perkIcons[u]&&(this.perkIcons[u].remove(),delete this.perkIcons[u]);let c=e.prompt,l="",h="";if(c){let u=c.disabled||!c.noCost&&c.cost>e.points;l=c.text+(c.noCost||!c.cost?"":` <span class="cost">[${c.cost}]</span>`),h=u?"no":""}let d=l+h;d!==this.lastPrompt&&(this.lastPrompt=d,s.prompt.innerHTML=l,s.prompt.className="hud"+(l?" on":"")+(h?" "+h:""),s.use.classList.toggle("ready",!!c&&!h))}onEvent(t,e){let n=this.el;switch(t.type){case"points":t.n>0&&this.pop("+"+t.n);break;case"hitmarker":n.hit.className="hud on"+(t.kill?" kill":t.head?" head":""),clearTimeout(this.hitTimer),this.hitTimer=setTimeout(()=>{n.hit.className="hud"},90);break;case"roundStart":this.banner("ROUND "+t.round,t.round===1?"Eles est\xE3o chegando...":"");break;case"roundEnd":this.banner("ROUND "+t.round+" COMPLETO","Prepare-se");break;case"perk":this.perkMsg(bn[t.perk].name+": "+bn[t.perk].desc);break;case"doorOpen":break;case"boxTeddy":this.perkMsg("O ba\xFA fugiu! Pontos devolvidos.");break;case"denied":this.perkMsg(t.reason||"N\xE3o foi poss\xEDvel");break;case"revive":this.perkMsg("Segunda Chance usada!"),n.flash.className="hud on",setTimeout(()=>{n.flash.className="hud"},600);break;case"hurt":{if(t.sx===void 0)break;let i=e.player,s=t.sx-i.x,o=t.sz-i.z,a=-Math.sin(i.yaw),c=-Math.cos(i.yaw),l=Math.cos(i.yaw),h=-Math.sin(i.yaw),d=Math.atan2(s*l+o*h,s*a+o*c)*180/Math.PI,u=document.createElement("div");u.className="arc",u.style.transform=`rotate(${d}deg)`,n.arcs.appendChild(u),setTimeout(()=>u.remove(),1200);break}}}pop(t){let e=document.createElement("span");for(e.className="pop",e.textContent=t,this.el.pointsBox.appendChild(e),setTimeout(()=>e.remove(),900);this.el.pointsBox.querySelectorAll(".pop").length>6;)this.el.pointsBox.querySelector(".pop").remove()}banner(t,e){let n=this.el.banner;n.innerHTML=t+(e?`<small>${e}</small>`:""),n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}perkMsg(t){let e=this.el.perkMsg;e.textContent=t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}};var Ju="tdm-layout",ko=["hud-top-left","hud-top-right","health","btn-pause","btn-fire","btn-aim","btn-use","btn-reload","btn-swap","btn-grenade","btn-melee","btn-sprint"],Ho=class{constructor(){this.editing=!1,this.saved=this.load(),this.drag=null;for(let t of ko)this.bindDrag(document.getElementById(t));window.addEventListener("resize",()=>this.apply()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.apply(),250)),this.apply()}load(){try{let t=JSON.parse(localStorage.getItem(Ju)||"{}");return t&&typeof t=="object"?t:{}}catch{return{}}}save(){try{localStorage.setItem(Ju,JSON.stringify(this.saved))}catch{}}place(t,e,n){let i=window.innerWidth,s=window.innerHeight,o=t.offsetWidth,a=t.offsetHeight,c=Math.min(Math.max(e*i,0),Math.max(0,i-o)),l=Math.min(Math.max(n*s,0),Math.max(0,s-a)),h=t.style;return h.left=c+"px",h.top=l+"px",h.right="auto",h.bottom="auto",t.id==="health"&&(h.transform="none"),[c/i,l/s]}apply(){for(let t of ko){let e=document.getElementById(t),n=this.saved[t];e&&n&&this.place(e,n[0],n[1])}}reset(){var t;this.saved={},this.save();for(let e of ko){let n=(t=document.getElementById(e))==null?void 0:t.style;n&&(n.left=n.top=n.right=n.bottom=n.transform="")}}setEditing(t){var e;this.editing=t,document.body.classList.toggle("editing",t);for(let n of ko)(e=document.getElementById(n))==null||e.classList.toggle("drag",t);this.apply()}bindDrag(t){if(!t)return;t.addEventListener("pointerdown",n=>{var s;if(!this.editing)return;n.preventDefault(),n.stopImmediatePropagation();let i=t.getBoundingClientRect();this.drag={el:t,id:n.pointerId,dx:n.clientX-i.left,dy:n.clientY-i.top};try{(s=t.setPointerCapture)==null||s.call(t,n.pointerId)}catch{}document.body.classList.add("dragging")},!0),t.addEventListener("pointermove",n=>{let i=this.drag;!this.editing||!i||i.el!==t||i.id!==n.pointerId||(n.preventDefault(),this.saved[t.id]=this.place(t,(n.clientX-i.dx)/window.innerWidth,(n.clientY-i.dy)/window.innerHeight))});let e=n=>{!this.drag||this.drag.id!==n.pointerId||(this.drag=null,document.body.classList.remove("dragging"),this.save())};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}};var le=r=>document.getElementById(r),wi=new URLSearchParams(location.search),Ku=()=>{let r=matchMedia("(pointer: coarse)").matches,t=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=3;return{quality:r?t?"low":"medium":"high",sens:1,auto:!1,fireLook:!0,sound:!0,best:0,map:"teatro"}};function SM(){try{return Object.assign(Ku(),JSON.parse(localStorage.getItem("tdm-settings")||"{}"))}catch{return Ku()}}function Ei(){try{localStorage.setItem("tdm-settings",JSON.stringify(ne))}catch{}}var ne=SM();wi.get("q")&&(ne.quality=wi.get("q"));wi.get("map")&&(ne.map=wi.get("map"));var wM=le("game"),qe=new Fo(document.body),Jt=new Oo,Vo=new zo,fr=new Ho,nn=new Os({quality:ne.quality,map:ne.map,seed:wi.get("seed")?+wi.get("seed"):void 0}),Ti;try{Ti=new No(wM,nn,ne.quality)}catch(r){throw document.body.insertAdjacentHTML("beforeend",'<div class="screen show" style="z-index:200"><h2>WebGL indispon\xEDvel</h2><div class="sub">Este navegador/dispositivo n\xE3o conseguiu iniciar os gr\xE1ficos 3D.</div></div>'),r}var Ue="menu";qe.sens=ne.sens;qe.fireLook=ne.fireLook;qe.touchMode?document.body.classList.add("touch"):(le("help-touch").style.display="none",le("help-kb").style.display="block");le("opt-map").value=ne.map;le("opt-map").onchange=r=>{ne.map=r.target.value,Ei(),location.reload()};le("opt-q").value=ne.quality;le("opt-s").value=ne.sens;le("opt-a").checked=ne.auto;le("opt-m").checked=ne.sound;le("opt-f").checked=ne.fireLook;le("opt-q").onchange=r=>{ne.quality=r.target.value,Ei(),location.reload()};le("opt-s").oninput=r=>{ne.sens=+r.target.value,qe.sens=ne.sens,Ei()};le("opt-a").onchange=r=>{ne.auto=r.target.checked,Ei()};le("opt-f").onchange=r=>{ne.fireLook=r.target.checked,qe.fireLook=ne.fireLook,Ei()};le("opt-m").onchange=r=>{ne.sound=r.target.checked,Jt.setEnabled(ne.sound),Ei()};function Ai(r){document.querySelectorAll(".screen").forEach(t=>t.classList.toggle("show",t.id===r))}async function EM(){try{let r=document.documentElement;!document.fullscreenElement&&r.requestFullscreen&&await r.requestFullscreen({navigationUI:"hide"}),screen.orientation&&screen.orientation.lock&&await screen.orientation.lock("landscape")}catch{}}var ju="scr-start";function td(r){ju=r,Ai(""),fr.setEditing(!0)}function TM(){fr.setEditing(!1),Ai(ju)}le("edit-hud-1").onclick=()=>td("scr-start");le("edit-hud-2").onclick=()=>td("scr-pause");le("edit-done").onclick=TM;le("edit-reset").onclick=()=>{fr.reset(),fr.setEditing(!0)};function ed(){nn=new Os({quality:ne.quality,map:ne.map}),Ti.attachGame(nn),Vo.reset(),qe.release(),dr=0}function nd(){Jt.init(),Jt.setEnabled(ne.sound),Ai(""),Ue="playing",qe.setEnabled(!0),qe.touchMode&&EM()}function pr(){ed(),nd()}function bl(){var r;Ue==="playing"?(Ue="paused",qe.setEnabled(!1),Ai("scr-pause"),(r=document.exitPointerLock)==null||r.call(document)):Ue==="paused"&&id()}function id(){Ue==="paused"&&(Ai(""),Ue="playing",qe.setEnabled(!0))}qe.onPause=bl;le("play").onclick=()=>{nn.time>0&&ed(),nd()};le("resume").onclick=id;le("restart1").onclick=pr;le("restart2").onclick=pr;le("restart3").onclick=pr;le("keep").onclick=()=>{Ai(""),Ue="playing",qe.setEnabled(!0)};document.addEventListener("visibilitychange",()=>{document.hidden&&Ue==="playing"&&bl()});window.addEventListener("resize",()=>Ti.resize());window.addEventListener("orientationchange",()=>setTimeout(()=>Ti.resize(),200));function Qu(r){let t=r.stats,e=t.shots?Math.round(t.hits/t.shots*100):0;return[["Round alcan\xE7ado",r.round],["Zumbis eliminados",t.kills],["Tiros na cabe\xE7a",t.headshots],["Precis\xE3o",e+"%"],["Pontos ganhos",t.pointsEarned],["Barricadas reparadas",t.repairs],["Melhor round",ne.best]].map(i=>`<span>${i[0]}</span><b>${i[1]}</b>`).join("")}function sd(r){var t,e;switch(Ti.handleEvent(r),Vo.onEvent(r,nn),r.type){case"shot":Jt.shot(r.snd,r.x,r.z);break;case"reloadStart":Jt.reload(r.weapon,r.dur);break;case"empty":Jt.empty();break;case"melee":Jt.melee(r.hit);break;case"swap":Jt.swap();break;case"grenadeThrow":Jt.grenadeThrow();break;case"explosion":Jt.explosion(r.x,r.z,r.kind==="ray");break;case"impact":Jt.impact(r.x,r.z);break;case"hitmarker":Jt.hitmarker(r.head,r.kill);break;case"kill":Jt.kill(r.x,r.z);break;case"zattack":Jt.zattack(r.x,r.z);break;case"groan":Jt.groan(r.x,r.z,r.zt||"walk");break;case"boardTear":Jt.boardTear(r.x,r.z);break;case"boardRepair":Jt.boardRepair();break;case"step":Jt.step(r.sprint);break;case"land":Jt.step(!0),Jt.step(!0);break;case"hurt":Jt.hurt();break;case"buy":Jt.buy();break;case"denied":Jt.denied();break;case"doorOpen":Jt.buy(),Jt.door();break;case"perk":Jt.perk();break;case"boxOpen":Jt.boxOpen();break;case"boxReady":Jt.boxReady();break;case"boxTake":Jt.pickup();break;case"boxTeddy":Jt.teddy();break;case"roundStart":Jt.roundStart(r.round);break;case"roundEnd":Jt.roundEnd();break;case"revive":Jt.perk();break;case"gameOver":Jt.gameOver(),ne.best=Math.max(ne.best,r.round),Ei(),Ue="over",qe.setEnabled(!1),(t=document.exitPointerLock)==null||t.call(document),le("over-sub").textContent=`Voc\xEA sobreviveu at\xE9 o round ${r.round}`,le("over-stats").innerHTML=Qu(nn),setTimeout(()=>{Ue==="over"&&Ai("scr-over")},1800);break;case"victory":Jt.victory(),ne.best=Math.max(ne.best,r.round),Ei(),Ue="win",qe.setEnabled(!1),(e=document.exitPointerLock)==null||e.call(document),le("win-stats").innerHTML=Qu(nn),setTimeout(()=>{Ue==="win"&&Ai("scr-win")},1200);break}}var ml=1/60,dr=0,_l=performance.now(),gl=0,Ml=0,xl=0,yl=0,vl=le("fps");wi.get("fps")&&(vl.style.display="block");function rd(r){requestAnimationFrame(rd);let t=(r-_l)/1e3;_l=r,t>.1&&(t=.1);let e=Ue==="playing"||Ue==="over"||Ue==="win";if(e){dr+=t;let n=0;for(;dr>=ml&&n++<4;){let s=qe.inp;s.aimAssist=qe.touchMode&&ne.auto,s.autoFire=!1;let o=s.fire;ne.auto&&Ue==="playing"&&!s.fire&&nn.aimTarget(!0)&&(s.fire=!0,s.autoFire=!0),nn.update(ml,s),s.autoFire&&(s.fire=o),dr-=ml;let a=nn.drainEvents();for(let c of a)sd(c)}n>=4&&(dr=0),Jt.setListener(nn.player);let i=nn.player;Ue==="playing"&&i.hp/i.maxHp<.35&&(gl-=t,gl<=0&&(Jt.heartbeat(),gl=.75+i.hp/i.maxHp*1.2)),Vo.update(nn)}if(Ti.frame(e?t:t*0+.016),Ml+=t,xl++,yl+=t,yl>1){let n=xl/Ml;Ml=0,xl=0,yl=0,vl.style.display==="block"&&(vl.textContent=n.toFixed(0)+" fps  zumbis:"+nn.alive()),Ue==="playing"&&Ti.adapt(n)}}window.__tdm={get game(){return nn},get renderer(){return Ti},input:qe,audio:Jt,hud:Vo,get mode(){return Ue},layout:fr,start:pr,pause:bl,dispatch:sd};requestAnimationFrame(r=>{_l=r,rd(r)});wi.get("autostart")&&pr();})();
