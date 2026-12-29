(()=>{var Ye={radius:.34,eyeHeight:1.62,walk:3.4,sprint:5.4,adsMul:.62,maxHp:100,regenDelay:4.5,regenRate:38},qn=.46,Jl=15,Ge={m1911:{id:"m1911",name:"M1911",cls:"pistol",auto:!1,dmg:36,interval:.16,mag:8,reserve:80,reload:1.6,pellets:1,spread:.012,ads:.004,kick:.018,range:90,falloff:[40,90],price:0,ammoPrice:200,snd:"pistol",headMul:2},olympia:{id:"olympia",name:"Cano Duplo",cls:"shotgun",auto:!1,dmg:26,interval:.2,mag:2,reserve:38,reload:2.4,pellets:8,spread:.055,ads:.04,kick:.07,range:30,falloff:[5,15],price:500,ammoPrice:250,snd:"shotgun",headMul:1.5},m14:{id:"m14",name:"M14",cls:"rifle",auto:!1,dmg:125,interval:.22,mag:8,reserve:96,reload:2.1,pellets:1,spread:.006,ads:.0012,kick:.03,range:120,falloff:[60,120],price:500,ammoPrice:250,snd:"rifle",headMul:2.2},mp40:{id:"mp40",name:"MP40",cls:"smg",auto:!0,dmg:40,interval:.085,mag:32,reserve:192,reload:2,pellets:1,spread:.022,ads:.009,kick:.012,range:70,falloff:[20,60],price:1e3,ammoPrice:500,snd:"smg",headMul:2},ak74u:{id:"ak74u",name:"AK-74u",cls:"smg",auto:!0,dmg:46,interval:.078,mag:30,reserve:270,reload:2.1,pellets:1,spread:.024,ads:.009,kick:.016,range:80,falloff:[25,70],price:1200,ammoPrice:600,snd:"smg2",headMul:2},mp5k:{id:"mp5k",name:"MP5K",cls:"smg",auto:!0,dmg:40,interval:.068,mag:30,reserve:240,reload:1.9,pellets:1,spread:.02,ads:.008,kick:.011,range:70,falloff:[20,60],price:1e3,ammoPrice:500,snd:"smg",headMul:2},stakeout:{id:"stakeout",name:"Pump 12",cls:"shotgun",auto:!1,dmg:34,interval:.85,mag:6,reserve:54,reload:3.2,pellets:8,spread:.048,ads:.032,kick:.09,range:35,falloff:[6,18],price:1500,ammoPrice:750,snd:"shotgun2",headMul:1.5},galil:{id:"galil",name:"Galil",cls:"rifle",auto:!0,dmg:64,interval:.095,mag:35,reserve:315,reload:2.4,pellets:1,spread:.018,ads:.006,kick:.02,range:110,falloff:[50,110],price:2e3,ammoPrice:1e3,snd:"rifle2",headMul:2},commando:{id:"commando",name:"Fuzil C-33",cls:"rifle",auto:!0,dmg:74,interval:.1,mag:30,reserve:270,reload:2.3,pellets:1,spread:.016,ads:.005,kick:.021,range:110,falloff:[50,110],price:1200,ammoPrice:600,snd:"rifle2",headMul:2},rpk:{id:"rpk",name:"RPK",cls:"lmg",auto:!0,dmg:68,interval:.085,mag:100,reserve:400,reload:4.6,pellets:1,spread:.024,ads:.009,kick:.017,range:110,falloff:[50,110],price:0,ammoPrice:1200,snd:"rifle2",headMul:2},raygun:{id:"raygun",name:"Desintegrador",cls:"raygun",auto:!1,dmg:1e3,interval:.28,mag:20,reserve:160,reload:3,pellets:1,spread:.004,ads:0,kick:.03,range:100,falloff:[100,100],price:0,ammoPrice:4500,snd:"raygun",headMul:1,projectile:!0,speed:62,splash:2.6}},Kl=[["olympia",10],["m14",10],["mp40",10],["ak74u",9],["mp5k",9],["stakeout",8],["galil",7],["commando",7],["rpk",6],["raygun",3]],Rn={jug:{id:"jug",name:"T\xF4nico Vital",cost:2500,color:"#c4121a",desc:"Vida m\xE1xima 250"},speed:{id:"speed",name:"Elixir \xC1gil",cost:3e3,color:"#1f9d55",desc:"Recarga 2x mais r\xE1pida"},dtap:{id:"dtap",name:"Dedo Nervoso",cost:2e3,color:"#d99a1a",desc:"Cad\xEAncia de tiro +50%"},qr:{id:"qr",name:"Segunda Chance",cost:1500,color:"#2b7bd6",desc:"Reanima voc\xEA uma vez"}},Ql={A:750,B:750,C:1e3,D:1250,E:1250,F:1e3,G:1e3},jl={A:"Bar do Teatro",B:"Sala de Proje\xE7\xE3o",C:"Plateia",D:"Bastidores (esq.)",E:"Bastidores (dir.)",F:"Corredor dos Camarins",G:"Corredor dos Camarins"},ra=950,th=250,$s=4,ui={hit:10,kill:60,head:100,melee:130,explosive:50,repair:10};function oa(r){if(r<10)return 150+100*(r-1);let t=950;for(let e=10;e<=r;e++)t*=1.08;return Math.round(t)}function eh(r){let t=[6,8,12,16,22];if(r<=5)return t[r-1];let e=r-5;return Math.round(22+e*5.5+e*e*.15)}var Js={low:{maxAlive:14,pixelRatio:.75,fogParticles:0,lamps:2,antialias:!1,particles:80},medium:{maxAlive:18,pixelRatio:1,fogParticles:12,lamps:3,antialias:!0,particles:160},high:{maxAlive:24,pixelRatio:1.4,fogParticles:22,lamps:4,antialias:!0,particles:260}};var Zd=60,$d=46,Jd={1:{weapon:"olympia"},2:{weapon:"m14"},3:{weapon:"mp40"},4:{weapon:"mp5k"},5:{weapon:"ak74u"},6:{weapon:"stakeout"},7:{weapon:"galil"},8:{weapon:"commando"},9:{grenades:!0}},nh={u:"jug",x:"speed",y:"dtap",z:"qr"},Ks=[[1,0],[-1,0],[0,1],[0,-1]];function os(r){return r>="A"&&r<="G"}function vn(r){return r>="1"&&r<="9"}function Ir(r){return!(r==="."||r==="T"||r==="S")}function ih(r){switch(r){case"#":return 4.5;case"q":return 1;case"c":return 1.1;case"b":return .9;case"k":return 1;case"u":case"x":case"y":case"z":return 2.1;case" ":return 0;default:return os(r)||vn(r)?4.5:0}}function sh(){let r=Zd,t=$d,e=Array.from({length:t},()=>Array(r).fill(" ")),n=(a,c,l)=>{a>=0&&a<r&&c>=0&&c<t&&(e[c][a]=l)},i=(a,c,l,h,u)=>{for(let d=c;d<=h;d++)for(let f=a;f<=l;f++)n(f,d,u)},s=[[22,33,37,44],[3,33,22,44],[37,33,56,44],[11,4,48,33],[2,4,11,24],[48,4,57,24],[4,24,9,33],[50,24,55,33]];s.forEach(a=>i(a[0],a[1],a[2],a[3],"#")),s.forEach(a=>i(a[0]+1,a[1]+1,a[2]-1,a[3]-1,".")),i(5,33,8,33,"."),i(51,33,54,33,"."),i(22,38,22,40,"A"),i(37,38,37,40,"B"),i(28,33,31,33,"C"),i(11,14,11,16,"D"),i(48,7,48,9,"E"),i(5,24,8,24,"F"),i(51,24,54,24,"G"),i(12,5,47,13,"T");for(let a=17;a<=31;a+=2)i(14,a,26,a,"q"),i(33,a,45,a,"q");return i(19,15,20,16,"#"),i(39,15,40,16,"#"),i(26,37,33,37,"c"),i(7,39,15,39,"c"),i(44,38,46,39,"c"),i(50,41,51,42,"c"),i(14,6,15,6,"c"),i(44,6,45,6,"c"),i(33,9,34,9,"c"),i(3,11,10,11,"#"),i(3,19,10,19,"#"),i(11,6,11,8,"."),i(50,11,54,11,"#"),i(49,19,53,19,"#"),[[26,44],[27,44],[32,44],[33,44],[3,37],[3,38],[8,44],[9,44],[15,44],[16,44],[56,37],[56,38],[42,44],[43,44],[49,44],[50,44],[20,4],[21,4],[22,4],[37,4],[38,4],[39,4],[2,8],[2,9],[2,22],[2,23],[5,4],[6,4],[57,8],[57,9],[57,18],[57,19],[51,4],[52,4],[4,28],[4,29],[55,28],[55,29]].forEach(([a,c])=>n(a,c,"w")),n(24,44,"1"),n(35,44,"2"),n(12,44,"3"),n(46,44,"4"),n(29,4,"5"),n(57,13,"6"),n(2,13,"7"),n(56,41,"8"),n(30,44,"9"),n(23,36,"z"),n(12,9,"u"),n(3,21,"x"),n(56,21,"y"),n(36,35,"k"),n(47,28,"k"),n(4,35,"b"),n(54,35,"b"),n(10,6,"b"),n(46,20,"b"),n(30,40,"S"),aa(e,r,t)}function aa(r,t,e,n={}){let i=(x,y)=>x<0||x>=t||y<0||y>=e?" ":r[y][x],s=x=>!(x===" "||x==="#"||x==="w"||os(x)||vn(x)),o=new Int8Array(t*e).fill(-1),a=0;for(let x=0;x<e;x++)for(let y=0;y<t;y++){if(!s(r[x][y])||o[x*t+y]>=0)continue;let _=a++,E=[[y,x]];for(o[x*t+y]=_;E.length;){let[T,I]=E.pop();for(let[W,L]of Ks){let F=T+W,U=I+L;F<0||F>=t||U<0||U>=e||o[U*t+F]>=0||!s(r[U][F])||(o[U*t+F]=_,E.push([F,U]))}}}let c=(x,y)=>x<0||x>=t||y<0||y>=e?-1:o[y*t+x],l=(x,y)=>x>=3&&x<=11&&y>=12&&y<=18?x===11?-1.6:Math.max(-2.8,-1.9-(10-x)*.3):x>=28&&x<=31&&y>=10&&y<=13?-.45*(y-10):x>=12&&x<=47&&y>=14&&y<=32?-.2*Math.floor((32-y)/2):0,h=n.h||new Float32Array(t*e);if(!n.h)for(let x=0;x<e;x++)for(let y=0;y<t;y++){let _=r[x][y];h[x*t+y]=_===" "||_==="#"||_==="w"||vn(_)?0:l(y,x)||0}let u=(x,y)=>x<0||x>=t||y<0||y>=e?0:h[y*t+x],d={};for(let x=0;x<e;x++)for(let y=0;y<t;y++){let _=r[x][y];if(!os(_))continue;let E=d[_]||(d[_]={letter:_,cells:[],price:Ql[_],name:jl[_],open:!1,zones:new Set});E.cells.push({x:y,z:x});for(let[T,I]of Ks){let W=c(y+T,x+I);W>=0&&E.zones.add(W)}}for(let x of Object.values(d)){x.zones=[...x.zones];let y=x.cells.map(E=>E.x),_=x.cells.map(E=>E.z);x.rect={x0:Math.min(...y),x1:Math.max(...y)+1,z0:Math.min(..._),z1:Math.max(..._)+1},x.cx=(x.rect.x0+x.rect.x1)/2,x.cz=(x.rect.z0+x.rect.z1)/2,x.vertical=x.rect.z1-x.rect.z0>x.rect.x1-x.rect.x0,x.base=u(x.cells[0].x,x.cells[0].z)}let f=[];for(let x=0;x<e;x++)for(let y=0;y<t;y++){if(r[x][y]!=="w")continue;let _=null;for(let[E,T]of Ks)if(i(y+E,x+T)===" "&&s(i(y-E,x-T))){_={x:E,z:T};break}_&&f.push({x:y,z:x,n:_})}let g=[],M=new Set;for(let x of f){let y=x.x+","+x.z;if(M.has(y))continue;let _=[x];M.add(y);let E=Math.abs(x.n.z),T=Math.abs(x.n.x);for(let F of[1,-1]){let U=x.x+F*E,J=x.z+F*T;for(;;){let et=U+","+J,it=f.find(ht=>ht.x===U&&ht.z===J&&ht.n.x===x.n.x&&ht.n.z===x.n.z);if(!it||M.has(et))break;M.add(et),_.push(it),U+=F*E,J+=F*T}}let I=_.reduce((F,U)=>F+U.x+.5,0)/_.length,W=_.reduce((F,U)=>F+U.z+.5,0)/_.length,L={x:x.x-x.n.x,z:x.z-x.n.z};g.push({id:g.length,cells:_,n:x.n,t:{x:-x.n.z,z:x.n.x},cx:I,cz:W,width:_.length,zone:c(L.x,L.z),boards:6,attackers:0,fh:u(L.x,L.z)})}let m=[],p=[],b=[],w=[],v={x:30.5,z:40.5},G=(x,y)=>{for(let[_,E]of Ks)if(s(i(x+_,y+E)))return{x:_,z:E};return{x:0,z:1}},C=(x,y)=>{for(let[_,E]of Ks)if(i(x+_,y+E)==="#")return{x:-_,z:-E};return{x:0,z:1}};for(let x=0;x<e;x++)for(let y=0;y<t;y++){let _=r[x][y];if(vn(_)){let E=Jd[_],T=G(y,x);m.push({id:m.length,ch:_,x:y,z:x,face:T,weapon:E.weapon||null,grenades:!!E.grenades,px:y+.5+T.x*.62,pz:x+.5+T.z*.62,zone:c(y+T.x,x+T.z),fh:u(y+T.x,x+T.z)})}else if(nh[_]){let E=C(y,x);p.push({perk:nh[_],x:y,z:x,face:E,cx:y+.5,cz:x+.5,zone:c(y+E.x,x+E.z),fh:u(y,x)})}else if(_==="b"){let E=C(y,x);b.push({x:y,z:x,face:E,cx:y+.5,cz:x+.5,zone:c(y+E.x,x+E.z),fh:u(y,x)})}else if(_==="k"){let E=C(y,x);w.push({x:y,z:x,face:E,cx:y+.5,cz:x+.5,zone:c(y+E.x,x+E.z),fh:u(y,x)})}else _==="S"&&(v={x:y+.5,z:x+.5})}let P=n.lamps||[{x:30,y:3.4,z:39,color:16756838,i:1.5,d:20},{x:12,y:3.2,z:39,color:16752720,i:1.3,d:18},{x:47,y:3.2,z:39,color:11585791,i:1.2,d:18},{x:20,y:3,z:27,color:16754784,i:1.6,d:22},{x:30,y:2,z:21,color:16747600,i:1.6,d:22},{x:40,y:3,z:27,color:16754784,i:1.6,d:22},{x:30,y:.9,z:15.5,color:16751200,i:1.5,d:18},{x:18,y:3.8,z:9,color:16738890,i:1.7,d:22},{x:41,y:3.8,z:9,color:16738890,i:1.7,d:22},{x:6.5,y:.2,z:15,color:10145952,i:1.5,d:14},{x:53,y:3,z:15,color:13672560,i:1.3,d:16},{x:6.5,y:3,z:29,color:16752720,i:1.2,d:14},{x:52.5,y:3,z:29,color:10137855,i:1.2,d:14},{x:6,y:3,z:5.5,color:16740416,i:1,d:12},{x:53,y:3,z:6,color:16740416,i:1,d:12}],A=c(Math.floor(v.x),Math.floor(v.z));return{g:r,W:t,H:e,h,hAt:u,zoneId:o,zoneCount:a,zoneAt:c,doors:d,windows:g,wallbuys:m,perks:p,boxLocs:b,crates:w,lamps:P,ceilings:n.h?[]:[{x0:3,z0:12,x1:11,z1:19,y:1}],start:v,startZone:A,isZoneCell:s,at:i}}var Pr=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Gr=class{constructor(t){this.map=t,this.W=t.W,this.H=t.H,this.h=t.h,this.walk=new Uint8Array(this.W*this.H),this.dist=new Int16Array(this.W*this.H),this.queue=new Int32Array(this.W*this.H),this.lastCell=-1,this.dirty=!0,this.refresh()}refresh(){let{W:t,H:e,map:n}=this;for(let i=0;i<e;i++)for(let s=0;s<t;s++)this.walk[i*t+s]=Ir(n.g[i][s])?0:1;this.dirty=!0}linked(t,e){return Math.abs(this.h[t]-this.h[e])<=qn}canStep(t,e,n,i){let{W:s}=this,o=e*s+t,a=i*s+n;if(!this.walk[a]||!this.linked(o,a))return!1;if(n!==t&&i!==e){let c=e*s+n,l=i*s+t;if(!this.walk[c]||!this.walk[l]||!this.linked(o,c)||!this.linked(c,a)||!this.linked(o,l)||!this.linked(l,a))return!1}return!0}isWalk(t,e){return t<0||t>=this.W||e<0||e>=this.H?!1:this.walk[e*this.W+t]===1}update(t,e){let n=Math.floor(t),i=Math.floor(e);if(!this.isWalk(n,i)){let o=!1;for(let a=1;a<3&&!o;a++)for(let c=-a;c<=a&&!o;c++)for(let l=-a;l<=a;l++)if(this.isWalk(n+l,i+c)){n+=l,i+=c,o=!0;break}if(!o)return}let s=i*this.W+n;!this.dirty&&s===this.lastCell||(this.lastCell=s,this.dirty=!1,this.compute(n,i))}compute(t,e){let{W:n,H:i,dist:s,queue:o,walk:a}=this;s.fill(32767);let c=0,l=0,h=e*n+t;for(s[h]=0,o[l++]=h;c<l;){let u=o[c++],d=u%n,f=u/n|0,g=s[u]+1;for(let M=0;M<8;M++){let m=d+Pr[M][0],p=f+Pr[M][1];if(m<0||m>=n||p<0||p>=i)continue;let b=p*n+m;s[b]<=g||!this.canStep(d,f,m,p)||(s[b]=g,o[l++]=b)}}}next(t,e){let{W:n,H:i,dist:s,walk:o}=this,a=Math.floor(t),c=Math.floor(e);if(a<0||a>=n||c<0||c>=i)return null;let l=s[c*n+a],h=-1,u=-1;for(let d=0;d<8;d++){let f=a+Pr[d][0],g=c+Pr[d][1];if(f<0||f>=n||g<0||g>=i)continue;let M=g*n+f;this.canStep(a,c,f,g)&&s[M]<l&&(l=s[M],h=f,u=g)}return h<0?null:{x:h+.5,z:u+.5}}lineClear(t,e,n,i,s=.3){let o=n-t,a=i-e,c=Math.hypot(o,a);if(c<1e-4)return!0;let l=o/c,h=a/c,u=-h*s,d=l*s,{W:f}=this,g=this.h[Math.floor(e)*f+Math.floor(t)];for(let M=0;M<=c;M+=.3){let m=t+l*M,p=e+h*M,b=Math.floor(m),w=Math.floor(p);if(!this.isWalk(b,w))return!1;let v=this.h[w*f+b];if(Math.abs(v-g)>qn)return!1;g=v;for(let G of[1,-1]){let C=Math.floor(m+u*G),P=Math.floor(p+d*G);if(!this.isWalk(C,P)||Math.abs(this.h[P*f+C]-v)>qn)return!1}}return!0}};var Kd=["MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWW","MMMMMMMMMGGGMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWWW","MMMMMMMMGGGGGMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWWWWW","MMMMMMMGGGGGGGMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWWWWWWW","MMMMMMMGGGGGGGGGMMRRMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWRRRRRWWWW","MMMMMMGGGGGGGGGGGRRRRMMMMMMMMMMMMMGGGGGGMMMMMMMMMMMMMMWWWWWWWWWWWWWWWWWRRRRWWWWW","MMMMMRGGGGGGGGGGGGRRRRMMMMMMMMMMMGGGGGGGGGMMMMMMMMMMMWWWWWWWWWWWWWWWWBBBBBBBWWWW","MMMMRRGGGGGGGGGGGGGRRRMMMMMMMMMMMGGGGGGGGGGMMMMMMMMMWWWWWWWWWWWWWWBBBBBBBBBBWWWW","MMMRRRGGGGGGGGGGGGGGRRGGMMMMMMMMGGGGGGGGGGGGMMMMMMWWWWWWWWWWWWWBBBBBBBBBBBBBWWWW","MMMRRGGGGGGGGGGGGGGGGGGGGGMMMMMMGGGGMMMGGGGGGGMMWWWWRRRRRWWWWBBBBBBBBBBBBBBBWWWW","MMRRRGGGGGGGGGGGGGGGGGGGGGGMMMMGGGGMMMMMMGGGGGGWWWWRRRRRBBBBBBBBBBBBBBBBBBBBWWWW","MMMMMGGGGGGGGGGGGGGGGGGGGGGGMMMGGGGMMMMMMGGGGGGGWBBRRBBBBBBBBBBBBBBBBBBBBBBBWWWW","MMMMMMGGGGGGGGGGGGGGGMMGGGGGGMMGGGGMMMMMMMGGGBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBWWWW","MMMMMMGGGGGGGGGGGGGGMMMMGGGGGMMGGGMMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWBBWWWWW","MMMMMMGGGGGGGGGGGGGMMMMMGGGGGGGGGGMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBWWWWWWWBBBWWWWW","MMMMMMGGGGGGGGGGGGMMMMMMGGGGGGGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWWWBBBWWWWW","MMMMMMGGGGGGGGGGGGMMMMMGGGGGMMGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBRRWWWBBBWWWWW","MMMMMMGGGGGGGGGGGMMMMMGGGGGGMMGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBRRWWWBBBWWWWW","MMMMMGGGMMGGGGGGMMMMMGGGGGGMMGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRWWWBBWWWWWW","MMMMMGGMMMGGGGGMMMMMGGGGGGMMMGGGGMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRWWBBWWWWWW","MMMMGGGMMGGGGGMMMMMMGGGGGGGMGGGGMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRWWBBBWWWWW","MMMMGGGMMGGGMMMMMMMMGGGGGGGGGGGGMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRWWBBBBWWWWW","MMMGGGGMGGGMMMMMMMMMGGGGGGGGGGGMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWBBBBBWWWWW","MMGGGGGGGGGMMMMMMMMMMGGGGGGGGMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBWWWWW","MMGGGGGGGGGMMMMMMMMMMMGGGGGMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMGGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMGGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMMGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMMMGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMWBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMMMMGGGGGGGGMMMMMMMMMMMMMMMMMMMMWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBWWWWW","MMMMMMGGGGGGGMMMMMMMMMMMMMMMMMMMWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBWWWWW","MMMMMMMGGGGGGGMMMMMMMMMMMMMMMMMWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBGGGMMMMM","MMMMMMMMGGGGGGMMMMMMMMMMMMMMMMMWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWWMGGGGMMMMM","MMMMMMMMGGGGGGMMMMMMMMMMMMMMMMWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWMMGGGGMMMMM","MMMMMMMMGGGGGGMMMMMMMMMMMMMMMMWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBWWWMMMGGGGGGMMMM","MMMMMMMMMGGGGGMMMMMMMMMMMMMBBBBBWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBWWWWMMMGGGGGGGMMMM","MMMMMMMMMGGGGGMMMMMMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRRRWWWWMMMGGGGGGGGGMMM","MMMMMMMMMGGGGGMMMMMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRRRWWWWMMMGGGGGGGGGGGMM","MMMMMMMMMGGGGGMMMMMMMMMMBBBBBBBWWWWWWWWWWWWWWWWWWBBBBBBRRWWWWWWMMMGGGGGGGGGGGGRR","MMMMMMMMMGGGGGMMMMMMMMMBBBBBWWWWWWWWWWWWWWWWWWWWWWBBBBBWWWWWWWWMMGGGGGGGGGGGGGRR","MMMMMMMMMGGGGGMMMMMMWWWBBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBWWWWWWWMMMGGGGGGGGGGGGGRR","WWWMMMMMMGGGGGMMMWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWWMMMMGGGGGGGGGGGGGR","WWWWWWMBBBBBBBBWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWMMMMMMMMMGGGGGGGGGG","WWWWWWBBBBBBBBBWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWMMMMMMMMMMGGGGGGGGG","WWWWWBBBBBBBBBBBWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWMMMMMMMMMMGGGGGGMMM","WWWWBBBBBBBBBBBBWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWMMMMMMMMMMGGGGGGMMMM","WWRRBBBBBBBBBBBBWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWMMMMMMMMMMGGGGGGMMMM","WRRRBBBBBBBBBBBBWWWWWWBBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWMMMMMMMMMGGGGGGMMMMM","WRRRBBBBBBBBBBBBBWWWWBBBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBBWWWWMMGGGGGGGGGGGGGMMMMM","WRRRBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWWWWWWWWWWWWWWBBBBBBBBBWGGGGGGGGGGGGGGGGGGMMMM","WWWBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGMMMM","WWWBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGGMMM","WWWBBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGGMMM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGMMM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGGMM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBMMMMGGGGGGGGGGGGGGGMM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBMMMMMMGGGGGGGGGGGGGGMM","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBBWWWWWWWWWWWWWWWMMMMMMMMMMMMGGGGGMMGGGGGGGGM","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBWWWWWWWWWWWWWWWMMMMMMMMMMMMMGGGGMMMMMGGGGGGG","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBWWWWWWWWWWWWWMMMMMMMMMMMMMMMGGGMMMMMMMGGGGGG","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBWWWWWWWWWWWWWMMMMMMMMMMMMMMMGGGGMMMMMMMGGGGGG","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBWWWWWWWWWWWMMMMMMMMMMMMMMMMMGGGGMMMMMMGGGGGGG","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBWWWWWWWWWWWMMMMMMMMMMMMMMMMMMGGGMMMMMMMGGGGGGM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWBBBBBWWWWWWWWWWMMMMMMMMMGGGMMMMMMMGGGMMMMMMMGGGGGMM","WWWWRRRRBBBBBBBBBBBBWWWWWWWWBBBBBWWWWWWWWWWMMMMMMMMMGGGGGGMMMMMGGGGMMMMMGGGGGGMM","WWWWRRRRWBBBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWMMMMMMMMMGGGGGGGGGMMMGGGGMMMMGGGGGGRRM","WWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBMMMMMMMMMMMMMMMMMMGGGGGGGGGGGMGGGGGGMMGGGGGGRRRM","WWWWWWWWWBBBBBBBBBBBBBBBBBBGGGGGMMMMMMMMMMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGGGGGGRRRM","WWWWWWWWWWBBBBBBWWWWWWWWWMGGGGGGMMMMMMMMMMMMMMMMGGGGGGMMMGGGGGGGGGGGGGGGGGGGRRRM","WWWWWWWWWWWWWWWWWWWWWWWWMMMGGGGGGMMMMMMMMMMMMMMGGGGGGMMMMMGGGGGGGGGGGGGGGGGGGRMM","WWWWWWWWWWWWWWWWWWWWWWMMMMMMGGGGGGGGGGGGGGGGGGGGGGGGMMMMMMMGGGGGGGGGGGGGGGGGGMMM","WWWWWWWWWWWWWWWWWWWWMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGGGMMMMMMMGGGGGGGGGGGGGGGGGMMMM","WWWWWWWWWWWWWWWWWWWMMMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGGMMMMMMMMGGGGGGGGGGGGGGGMMMMM","WWWWWWWWWWWWWWWWWWMMMMMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGMMMMMMMMGGGGGGGGGGGGGGMMMMMM","WWWWWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMGGGGGGGGGGGGMMMMMMMMMGGGGGGGGGGGMMMMMMMM","WWWWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGGGGGGMMMMMMMMMMGRRRRRGMMMMMMMMMMM","WWWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGGGGRMMMMMMMMMMMRRRRRMMMMMMMMMMMM","WWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGGGRRRMMMMMMMMMMMRRRMMMMMMMMMMMMM","WWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGRRRRMMMMMMMMMMMMMMMMMMMMMMMMMMM","WWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGRRRMMMMMMMMMMMMMMMMMMMMMMMMMMMMM"],ee={OPEN:1,TUNNEL:2,MOUNT:3,TREE:4},Di=1.5,Jt=Math.round(80*Di),ue=Math.round(80*Di),Dt=r=>Math.round(r*Di),di=[[1,0],[-1,0],[0,1],[0,-1]],Qd={A:[23,43,25,44],B:[30,60,34,61],C:[9,38,13,39],D:[41,10,47,11],E:[58,49,59,54],F:[71,32,74,33],G:[26,68,32,69]},jd={A:"Trilha do Riacho",B:"Clareira Sul",C:"Caverna Oeste",D:"Boca da Gruta",E:"T\xFAnel Leste",F:"Passagem do Oval",G:"T\xFAnel Profundo"};function tf(r,t){let e=r*374761393+t*668265263|0;return e=(e^e>>13)*1274126177,((e^e>>16)>>>0)%1e4/1e4}function ef(r,t){return 1*Math.sin(r*.11+.6)*Math.cos(t*.085)+.55*Math.sin((r+t)*.13+1.3)+.35*Math.cos(r*.2-t*.17)+1.7*Math.exp(-((r-52)**2+(t-24)**2)/90)+1.3*Math.exp(-((r-9)**2+(t-56)**2)/70)-1.1*Math.exp(-((r-72)**2+(t-20)**2)/120)+1.2*Math.exp(-((r-40)**2+(t-53)**2)/60)}function rh(){let r=new Uint8Array(Jt*ue),t=(_,E)=>E*Jt+_,e=_=>_==="B"?ee.OPEN:_==="G"?ee.TUNNEL:_==="M"?ee.MOUNT:ee.TREE,n=new Uint8Array(Jt*ue);for(let _=0;_<ue;_++)for(let E=0;E<Jt;E++){let T=Kd[Math.min(79,Math.floor(_/Di))][Math.min(79,Math.floor(E/Di))];if(T==="R"){n[t(E,_)]=1;continue}r[t(E,_)]=e(T)}for(let _=0;_<ue;_++)for(let E=0;E<Jt;E++){if(!n[t(E,_)])continue;let T=[0,0,0,0,0];for(let I=-2;I<=2;I++)for(let W=-2;W<=2;W++){let L=E+W,F=_+I;L<0||F<0||L>=Jt||F>=ue||n[t(L,F)]||T[r[t(L,F)]]++}r[t(E,_)]=T[ee.TUNNEL]>T[ee.OPEN]?ee.TUNNEL:T[ee.OPEN]+T[ee.TUNNEL]>0?ee.OPEN:ee.TREE}{let _=r.slice();for(let E=1;E<ue-1;E++)for(let T=1;T<Jt-1;T++){if(_[t(T,E)]<=ee.TUNNEL)continue;let I=0,W=0;for(let[L,F]of di){let U=_[t(T+L,E+F)];U===ee.OPEN?I++:U===ee.TUNNEL&&W++}I+W>0&&(r[t(T,E)]=W>I?ee.TUNNEL:ee.OPEN)}}for(let _=0;_<Jt;_++)for(let[E,T]of[[_,0],[_,ue-1],[0,_],[Jt-1,_]])r[t(E,T)]<=ee.TUNNEL&&(r[t(E,T)]=ee.MOUNT);let i=(_,E)=>_>=0&&E>=0&&_<Jt&&E<ue&&r[t(_,E)]<=ee.TUNNEL,s=new Float32Array(Jt*ue);for(let _=0;_<ue;_++)for(let E=0;E<Jt;E++)s[t(E,_)]=ef((E+.5)/Di,(_+.5)/Di)*1.3;for(let _=0;_<40;_++){let E=!1;for(let T=0;T<ue;T++)for(let I=0;I<Jt;I++)for(let[W,L]of[[1,0],[0,1]]){let F=I+W,U=T+L;if(F>=Jt||U>=ue)continue;let J=t(I,T),et=t(F,U),it=s[et]-s[J],ht=.22;if(Math.abs(it)>ht){let Wt=(Math.abs(it)-ht)/2*Math.sign(it);s[J]+=Wt,s[et]-=Wt,E=!0}}if(!E)break}let o=[];for(let _=0;_<ue;_++){let E=[];for(let T=0;T<Jt;T++)E.push(i(T,_)?".":"#");o.push(E)}for(let[_,[E,T,I,W]]of Object.entries(Qd)){let L=Dt(E)-1,F=Dt(T)-1,U=Dt(I+1)+0,J=Dt(W+1)+0;for(let et=F;et<=J;et++)for(let it=L;it<=U;it++)i(it,et)&&(o[et][it]=_)}let a=new Uint8Array(Jt*ue),c=[];for(let _=0;_<ue;_++)for(let E=0;E<Jt;E++){if(!n[t(E,_)]||a[t(E,_)])continue;let T=[[E,_]],I=[];for(a[t(E,_)]=1;T.length;){let[J,et]=T.pop();I.push([J,et]);for(let it=-1;it<=1;it++)for(let ht=-1;ht<=1;ht++){let Wt=J+ht,j=et+it;Wt<0||j<0||Wt>=Jt||j>=ue||!n[t(Wt,j)]||a[t(Wt,j)]||(a[t(Wt,j)]=1,T.push([Wt,j]))}}let W=0,L=0;for(let[J,et]of I)W+=J,L+=et;W/=I.length,L/=I.length;let F=null,U=1e9;for(let[J,et]of I){if(!i(J,et)||o[et][J]!=="."||J<2||et<2||J>Jt-3||et>ue-3)continue;let it=(J-W)**2+(et-L)**2;it<U&&(U=it,F=[J,et])}F&&c.push({x:F[0]+.5,z:F[1]+.5,size:I.length})}let l=new Set,h=(_,E)=>{for(let T=-2;T<=2;T++)for(let I=-2;I<=2;I++)if(l.has(_+I+","+(E+T)))return!0;return!1},u=(_,E)=>c.some(T=>Math.hypot(T.x-_-.5,T.z-E-.5)<5),d=_=>_>="A"&&_<="G",f=(_,E)=>{var T;for(let I=-2;I<=2;I++)for(let W=-2;W<=2;W++){let L=(T=o[E+I])==null?void 0:T[_+W];if(L&&d(L))return!0}return!1},g=(_,E,T)=>{for(let I=0;I<14;I++)for(let W=-I;W<=I;W++)for(let L=-I;L<=I;L++){if(Math.max(Math.abs(L),Math.abs(W))!==I)continue;let F=_+L,U=E+W;if(!(F<3||U<3||F>Jt-4||U>ue-4)&&T(F,U))return[F,U]}throw new Error("sem lugar para "+_+","+E)},M=(_,E)=>di.reduce((T,[I,W])=>T+(o[E+W][_+I]==="."?1:0),0),m=(_,E)=>di.reduce((T,[I,W])=>T+(o[E+W][_+I]==="#"?1:0),0),p=(_,E,T)=>{let[I,W]=g(E,T,(L,F)=>o[F][L]==="#"&&M(L,F)===1&&!h(L,F)&&!u(L,F)&&!f(L,F)&&di.every(([U,J])=>!(o[F+J][L+U]==="."&&di.every(([it,ht])=>{var Wt;return((Wt=o[F+J+ht])==null?void 0:Wt[L+U+it])!=="#"||!0})&&M(L+U,F+J)<3)));o[W][I]=_,l.add(I+","+W)},b=(_,E,T)=>{let[I,W]=g(E,T,(L,F)=>o[F][L]==="."&&m(L,F)>=1&&M(L,F)>=2&&!h(L,F)&&!u(L,F)&&!f(L,F)&&di.every(([U,J])=>o[F+J][L+U]!=="."||M(L+U,F+J)>=2));o[W][I]=_,l.add(I+","+W)};p("1",Dt(3),Dt(56)),p("2",Dt(16),Dt(54)),p("9",Dt(15),Dt(60)),b("z",Dt(5),Dt(60)),b("b",Dt(14),Dt(50)),p("3",Dt(30),Dt(36)),p("4",Dt(48),Dt(13)),p("5",Dt(63),Dt(36)),b("u",Dt(40),Dt(31)),b("b",Dt(60),Dt(26)),b("k",Dt(52),Dt(44)),b("k",Dt(70),Dt(12)),p("6",Dt(10),Dt(15)),b("x",Dt(37),Dt(8)),b("b",Dt(28),Dt(15)),p("7",Dt(70),Dt(60)),p("8",Dt(73),Dt(70)),b("y",Dt(55),Dt(72)),b("b",Dt(66),Dt(52)),b("k",Dt(62),Dt(70)),o[Dt(56)][Dt(8)]="S";let w=aa(o,Jt,ue,{h:s,lamps:[]});w.kind="forest",w.name="Floresta Sombria",w.smooth=!0,w.cellKind=r;for(let _ of Object.values(w.doors)){_.name=jd[_.letter];let E=99,T=-99;for(let I of _.cells)E=Math.min(E,s[t(I.x,I.z)]),T=Math.max(T,s[t(I.x,I.z)]);_.base=E-.4,_.top=T+4.2}let v=new Int16Array(Jt*ue).fill(-1),G=new Int16Array(Jt*ue).fill(-1),C=(_,E,T)=>{let I=[];for(let W=0;W<Jt*ue;W++)_(W)&&(E[W]=0,I.push(W));for(let W=0;W<I.length;W++){let L=I[W],F=L%Jt,U=L/Jt|0;for(let[J,et]of di){let it=F+J,ht=U+et;if(it<0||ht<0||it>=Jt||ht>=ue)continue;let Wt=t(it,ht);E[Wt]>=0||!T(Wt)||(E[Wt]=E[L]+1,I.push(Wt))}}};C(_=>r[_]<=ee.TUNNEL,v,()=>!0),C(_=>r[_]===ee.OPEN,G,_=>r[_]!==ee.OPEN),w.depthWalk=v,w.depthSky=G;let P=new Float32Array(Jt*ue),A=new Float32Array(Jt*ue),x=new Float32Array(Jt*ue);for(let _=0;_<Jt*ue;_++){let E=_%Jt,T=_/Jt|0,I=tf(E,T),W=Math.max(0,G[_]);x[_]=s[_]+5.5+Math.min(W,8)*1.15+Math.round(I*3)*.5,r[_]===ee.TUNNEL&&(A[_]=s[_]+4.4);let L=o[T][E];r[_]===ee.MOUNT?P[_]=x[_]:r[_]===ee.TREE&&(P[_]=s[_]+4.6),L>="A"&&L<="G"&&(P[_]=s[_]+4.2),L>="1"&&L<="9"&&(P[_]=s[_]+3.4)}w.wt=P,w.roof=A,w.mtop=x,w.hAtF=(_,E)=>{let T=Math.max(0,Math.min(Jt-1.001,_-.5)),I=Math.max(0,Math.min(ue-1.001,E-.5)),W=Math.floor(T),L=Math.floor(I),F=T-W,U=I-L,J=s[L*Jt+W],et=s[L*Jt+W+1],it=s[(L+1)*Jt+W],ht=s[(L+1)*Jt+W+1];return J+(et-J)*F+(it-J)*U+(J-et-it+ht)*F*U};for(let _ of c){let E=w.zoneAt(Math.floor(_.x),Math.floor(_.z));w.windows.push({id:w.windows.length,kind:"spawn",cells:[],n:{x:0,z:1},t:{x:-1,z:0},cx:_.x,cz:_.z,width:3,zone:E,boards:6,attackers:0,fh:w.hAtF(_.x,_.z)})}w.spawns=c;let y=[];for(let _=6;_<ue-4;_+=4)for(let E=6;E<Jt-4;E+=4){if(!i(E,_)||o[_][E]!=="."||m(E,_)<0||!di.some(([W,L])=>o[_+L][E+W]==="#")||y.some(W=>Math.hypot(W.x-E,W.z-_)<12))continue;let T=r[t(E,_)]===ee.TUNNEL,I=s[t(E,_)];y.push({x:E+.5,y:I+(T?3:3.1),z:_+.5,color:T?16753752:11127039,i:T?1.5:1.35,d:26,pole:I,tunnel:T})}for(let _ of c)y.push({x:_.x,y:w.hAtF(_.x,_.z)+.6,z:_.z,color:8257434,i:.8,d:11,pole:null,tunnel:!1});return w.lamps=y,w}function nf(r){return function(){r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Yn=(r,t,e)=>Math.max(t,Math.min(e,r));function oh(){return{moveX:0,moveZ:0,lookX:0,lookY:0,fire:!1,aim:!1,sprint:!1,interactHeld:!1,autoFire:!1,aimAssist:!1,pressed:{reload:!1,swap:!1,grenade:!1,melee:!1,interact:!1}}}var Qs=class{constructor(t={}){this.rand=nf(t.seed??Date.now()&2147483647),this.quality=t.quality||"medium",this.maxAlive=Js[this.quality].maxAlive,this.map=t.map==="floresta"?rh():sh(),this.events=[],this.time=0,this.round=0,this.state="playing",this.zombies=[],this.nextZid=1,this.grenadesActive=[],this.projectiles=[],this.victoryReached=!1,this.stats={kills:0,headshots:0,shots:0,hits:0,pointsEarned:0,repairs:0},this.spawn={total:0,spawned:0,killed:0,timer:0,inter:3,active:!1};let e=this.map;for(let o of e.boxLocs)e.g[o.z][o.x]=".";let n=e.boxLocs.filter(o=>e.zoneAt(o.x,o.z)!==void 0),i=e.boxLocs.filter(o=>Math.hypot(o.cx-e.start.x,o.cz-e.start.z)<40),s=i[Math.floor(this.rand()*i.length)]||n[0];this.box={loc:e.boxLocs.indexOf(s),state:"closed",t:0,weapon:null,display:null,uses:0,teddy:!1,spinDur:4,readyDur:9,cycleT:0},e.g[s.z][s.x]="b",this.nav=new Gr(e),this.zoneActive=new Uint8Array(e.zoneCount),this.recomputeZones(),this.player={x:e.start.x,z:e.start.z,y:0,vy:0,yaw:Math.PI,pitch:0,hp:Ye.maxHp,maxHp:Ye.maxHp,points:500,weapons:[{id:"m1911",mag:Ge.m1911.mag,reserve:Ge.m1911.reserve,nextShot:0},null],cur:0,grenades:2,perks:{jug:!1,speed:!1,dtap:!1,qr:!1},qrUsed:0,reload:null,triggerHeld:!1,lastHurt:-99,ads:0,sprinting:!1,moving:!1,invuln:0,meleeCool:0,grenadeCool:0,stepDist:0,repairT:0,prompt:null,emptyClicked:!1,swapT:0},e.smooth&&(this.player.y=e.hAtF(e.start.x,e.start.z)),this.nav.update(this.player.x,this.player.z)}emit(t,e={}){e.type=t,this.events.push(e)}drainEvents(){let t=this.events;return this.events=[],t}cellChar(t,e){let n=this.map;return t<0||t>=n.W||e<0||e>=n.H?" ":n.g[e][t]}solidAt(t,e){return Ir(this.cellChar(t,e))}topOf(t,e,n){return t==="#"||os(t)||vn(t)?this.map.wt&&n!==void 0?this.map.wt[n]:4.5:t===" "?0:e+ih(t)}blocksAt(t,e,n){let i=this.map;if(t<0||t>=i.W||e<0||e>=i.H)return n<0;let s=i.g[e][t],o=i.h[e*i.W+t];return s==="w"?n<o+.9||n>o+2.4:n<this.topOf(s,o,e*i.W+t)}ceilAt(t,e){let n=this.map;if(n.roof){let i=Math.floor(t),s=Math.floor(e);if(i<0||s<0||i>=n.W||s>=n.H)return 60;let o=n.roof[s*n.W+i];return o>0?o:60}for(let i of this.map.ceilings)if(t>=i.x0&&t<i.x1&&e>=i.z0&&e<i.z1)return i.y;return 4.6}groundAt(t,e,n,i=.2){let s=this.map,o=s.W;if(s.smooth)return s.hAtF(t,e);let a=-1/0,c=Math.floor(t-i),l=Math.floor(t+i),h=Math.floor(e-i),u=Math.floor(e+i);for(let d=h;d<=u;d++)for(let f=c;f<=l;f++){if(f<0||f>=o||d<0||d>=s.H||this.solidAt(f,d))continue;let g=s.h[d*o+f];g>n+qn+.01||g>a&&(a=g)}return a===-1/0?n:a}updateVertical(t,e){let n=this.groundAt(t.x,t.z,t.y);t.y<n?(t.y=Math.min(n,t.y+14*e),t.vy=0):t.y>n+1e-4?t.vy===0&&t.y-n<=.5?t.y=Math.max(n,t.y-8*e):(t.vy-=22*e,t.y+=t.vy*e,t.y<=n&&(t.vy<-5&&this.emit("land"),t.y=n,t.vy=0)):(t.y=n,t.vy=0)}followGround(t,e){let n=this.groundAt(t.x,t.z,t.y,.2),i=n-t.y;Math.abs(i)>.7?t.y=n:t.y+=Yn(i,-9*e,9*e)}resolveWalls(t,e,n=1/0){let i=this.map,s=i.W,o=t.y||0;for(let a=0;a<3;a++){let c=Math.floor(t.x-e),l=Math.floor(t.x+e),h=Math.floor(t.z-e),u=Math.floor(t.z+e);for(let d=h;d<=u;d++)for(let f=c;f<=l;f++){let g=this.solidAt(f,d);if(!g){let v=i.h[d*s+f];g=v>o+qn+.01||v<o-n-.01}if(!g)continue;let M=Yn(t.x,f,f+1),m=Yn(t.z,d,d+1),p=t.x-M,b=t.z-m,w=p*p+b*b;if(!(w>=e*e))if(w>1e-8){let v=Math.sqrt(w),G=e-v;t.x+=p/v*G,t.z+=b/v*G}else{let v=t.x-f,G=f+1-t.x,C=t.z-d,P=d+1-t.z,A=Math.min(v,G,C,P);A===v?t.x=f-e:A===G?t.x=f+1+e:A===C?t.z=d-e:t.z=d+1+e}}}}recomputeZones(){let t=this.map;this.zoneActive.fill(0);let e=[t.startZone];for(this.zoneActive[t.startZone]=1;e.length;){let n=e.pop();for(let i of Object.values(t.doors))if(i.open&&i.zones.includes(n))for(let s of i.zones)this.zoneActive[s]||(this.zoneActive[s]=1,e.push(s))}}curSlot(){return this.player.weapons[this.player.cur]}curDef(){return Ge[this.curSlot().id]}forward(){let t=this.player,e=Math.cos(t.pitch);return{x:-Math.sin(t.yaw)*e,y:Math.sin(t.pitch),z:-Math.cos(t.yaw)*e}}rayWall(t,e,n,i,s,o,a){for(let l=.12;l<=a;l+=.12){let h=t+i*l,u=e+s*l,d=n+o*l;if(u>this.ceilAt(h,d)||this.blocksAt(Math.floor(h),Math.floor(d),u))return l}return 1/0}rayZombies(t,e,n,i,s,o,a,c){let l=null,h=.38+(c?.12:0),u=.22+(c?.08:0);for(let d of this.zombies){if(d.state==="dead"||d.state==="rise")continue;let f=d.x-t,g=d.z-n;if(f*f+g*g>(a+2)*(a+2))continue;let M=d.y+1.62+(d.yOff||0),m=t-d.x,p=e-M,b=n-d.z,w=m*i+p*s+b*o,v=m*m+p*p+b*b-u*u,G=w*w-v,C=1/0;if(G>=0){let _=-w-Math.sqrt(G);_>0&&_<=a&&(C=_)}let P=i*i+o*o,A=1/0;if(P>1e-6){let _=(t-d.x)*i+(n-d.z)*o,E=(t-d.x)*(t-d.x)+(n-d.z)*(n-d.z)-h*h,T=_*_-P*E;if(T>=0){let I=(-_-Math.sqrt(T))/P;if(I>0&&I<=a){let W=e+s*I-(d.yOff||0)-d.y;W>=0&&W<=1.85&&(A=I)}}}let x=Math.min(C,A);if(x===1/0)continue;let y=C<=A+.25;(!l||x<l.t)&&(l={z:d,t:y?C:A,head:y})}return l}aimTarget(t=!0){let e=this.player,n=this.forward(),i=e.y+Ye.eyeHeight,s=this.rayWall(e.x,i,e.z,n.x,n.y,n.z,60);return!!this.rayZombies(e.x,i,e.z,n.x,n.y,n.z,Math.min(s,60),t)}startReload(){let t=this.player,e=this.curSlot(),n=Ge[e.id];if(t.reload||e.mag>=n.mag||e.reserve<=0)return!1;let i=n.reload*(t.perks.speed?.5:1);return t.reload={t:0,dur:i},this.emit("reloadStart",{weapon:e.id,dur:i}),!0}finishReload(){let t=this.player,e=this.curSlot(),i=Ge[e.id].mag-e.mag,s=Math.min(i,e.reserve);e.mag+=s,e.reserve-=s,t.reload=null,this.emit("reloadEnd",{weapon:e.id})}shoot(){let t=this.player,e=this.curSlot(),n=Ge[e.id];e.mag--,e.nextShot=this.time+n.interval*(t.perks.dtap?.66:1),this.stats.shots++;let i=t.x,s=t.y+Ye.eyeHeight,o=t.z,a=this.forward(),c=Math.cos(t.yaw),l=-Math.sin(t.yaw),h=-l*a.y,u=l*a.x-c*a.z,d=c*a.y,f=t.moving?1.6:1,g=(n.spread+(n.ads-n.spread)*t.ads)*f;if(this.emit("shot",{weapon:e.id,snd:n.snd,kick:n.kick*(1-t.ads*.5),pellets:n.pellets,x:i,z:o}),t.pitch=Yn(t.pitch+n.kick*.22*(1-t.ads*.4),-1.45,1.45),n.projectile){let b=this.spreadDir(a,c,l,h,u,d,g);this.projectiles.push({x:i+b.x*.6+c*.2,y:s-.15+b.y*.6,z:o+b.z*.6+l*.2,vx:b.x*n.speed,vy:b.y*n.speed,vz:b.z*n.speed,life:2.2,def:n});return}let M=new Map,m=[],p=!!this.assistActive;for(let b=0;b<n.pellets;b++){let w=this.spreadDir(a,c,l,h,u,d,g),v=this.rayWall(i,s,o,w.x,w.y,w.z,n.range),G=this.rayZombies(i,s,o,w.x,w.y,w.z,Math.min(v,n.range),p),C=Math.min(v,n.range);if(G){C=G.t;let P=G.t,A=n.falloff,x=P<=A[0]?1:P>=A[1]?.4:1-.6*(P-A[0])/(A[1]-A[0]),y=n.dmg*x*(G.head?n.headMul:1),_=i+w.x*G.t,E=s+w.y*G.t,T=o+w.z*G.t,I=this.damageZombie(G.z,y,"bullet",G.head,{x:_,y:E,z:T});I||M.set(G.z.id,!0),this.stats.hits++,this.emit("hitmarker",{head:G.head,kill:I})}else v!==1/0&&v<=n.range&&this.emit("impact",{x:i+w.x*v,y:s+w.y*v,z:o+w.z*v,nx:-w.x,ny:-w.y,nz:-w.z});m.push([i+w.x*C,s+w.y*C,o+w.z*C])}M.size&&this.addPoints(ui.hit*M.size),this.emit("tracers",{from:[i,s,o],ends:m})}spreadDir(t,e,n,i,s,o,a){let c=this.rand()*Math.PI*2,l=a*Math.sqrt(this.rand()),h=Math.cos(c)*l,u=Math.sin(c)*l,d=t.x+e*h+i*u,f=t.y+s*u,g=t.z+n*h+o*u,M=Math.hypot(d,f,g);return{x:d/M,y:f/M,z:g/M}}addPoints(t){this.player.points+=t,t>0&&(this.stats.pointsEarned+=t),this.emit("points",{n:t})}damageZombie(t,e,n,i,s){return t.state==="dead"?!1:(t.hp-=e,t.hitFlash=.1,this.emit("zhit",{id:t.id,x:s?s.x:t.x,y:s?s.y:t.y+1.2,z:s?s.z:t.z,head:i,kind:n}),t.hp<=0?(this.killZombie(t,n,i),!0):(n!=="explosive"&&(t.stagger=.2),!1))}killZombie(t,e,n){t.win&&(t.state==="toWin"||t.state==="tear"||t.state==="climb")&&(t.win.attackers=Math.max(0,t.win.attackers-1)),t.state="dead",t.deadT=0,t.deathDir=e==="explosive"?1:0,this.spawn.killed++,this.stats.kills++;let i=ui.kill;e==="melee"?i=ui.melee:e==="explosive"?i=ui.explosive:n&&(i=ui.head,this.stats.headshots++),this.addPoints(i),this.emit("kill",{id:t.id,x:t.x,y:t.y,z:t.z,head:n,kind:e,pts:i})}hurt(t,e,n){let i=this.player;if(!(i.invuln>0||this.state!=="playing")&&(i.hp-=t,i.lastHurt=this.time,this.emit("hurt",{dmg:t,sx:e,sz:n}),i.hp<=0))if(i.perks.qr){i.perks.qr=!1,i.qrUsed++,i.hp=i.maxHp*.6,i.invuln=2.5;for(let s of this.zombies){if(s.state==="dead")continue;let o=s.x-i.x,a=s.z-i.z,c=Math.hypot(o,a)||1;c<6&&(s.x+=o/c*3,s.z+=a/c*3,this.resolveWalls(s,.3,qn),s.stagger=1.2)}this.emit("revive")}else i.hp=0,this.state="dead",this.emit("gameOver",{round:this.round})}updatePlayer(t,e){let n=this.player;n.yaw+=e.lookX,n.pitch=Yn(n.pitch+e.lookY,-1.45,1.45),e.lookX=0,e.lookY=0,n.invuln=Math.max(0,n.invuln-t),n.meleeCool=Math.max(0,n.meleeCool-t),n.grenadeCool=Math.max(0,n.grenadeCool-t);let i=e.moveX,s=e.moveZ,o=Math.hypot(i,s);o>1&&(i/=o,s/=o),n.moving=o>.15;let a=this.curSlot();n.sprinting=e.sprint&&s>.3&&!e.aim&&!n.reload&&!(e.fire&&a.mag>0);let c=e.aim&&!n.sprinting&&!n.reload?1:0;n.ads+=(c-n.ads)*Math.min(1,t*12);let l=n.sprinting?Ye.sprint:Ye.walk;l*=1-n.ads*(1-Ye.adsMul);let h=-Math.sin(n.yaw),u=-Math.cos(n.yaw),d=Math.cos(n.yaw),f=-Math.sin(n.yaw),g=(h*s+d*i)*l,M=(u*s+f*i)*l,m=2;for(let v=0;v<m;v++)n.x+=g*t/m,n.z+=M*t/m,this.resolveWalls(n,Ye.radius),this.pushOutOfZombies(n),this.updateVertical(n,t/m);let p=Math.hypot(g,M)*t;n.stepDist+=p;let b=n.sprinting?1.9:1.3;n.stepDist>b&&(n.stepDist=0,this.emit("step",{sprint:n.sprinting}));let w=n.perks.qr?Ye.regenDelay*.5:Ye.regenDelay;this.time-n.lastHurt>w&&n.hp<n.maxHp&&(n.hp=Math.min(n.maxHp,n.hp+Ye.regenRate*t)),this.nav.update(n.x,n.z)}pushOutOfZombies(t){for(let e of this.zombies){if(e.state==="dead"||e.state==="toWin"||e.state==="tear"||e.state==="rise"||Math.abs(e.y-t.y)>1)continue;let n=t.x-e.x,i=t.z-e.z,s=Math.hypot(n,i),o=Ye.radius+.3;s<o&&s>1e-4&&(t.x+=n/s*(o-s),t.z+=i/s*(o-s),this.resolveWalls(t,Ye.radius))}}updateWeapon(t,e){let n=this.player,i=this.curSlot(),s=Ge[i.id];n.swapT=Math.max(0,n.swapT-t),e.pressed.swap&&n.weapons[1]&&!n.reload?(n.cur=1-n.cur,n.swapT=.35,i=this.curSlot(),s=Ge[i.id],i.nextShot=Math.max(i.nextShot,this.time+.3),this.emit("swap",{weapon:i.id})):e.pressed.swap&&n.weapons[1]&&n.reload&&(n.reload=null,n.cur=1-n.cur,n.swapT=.35,i=this.curSlot(),s=Ge[i.id],this.emit("swap",{weapon:i.id})),e.pressed.reload&&this.startReload(),n.reload&&(n.reload.t+=t,n.reload.t>=n.reload.dur&&this.finishReload());let o=e.fire&&!n.sprinting;this.assistActive=!!e.aimAssist,o&&!n.reload&&this.time>=i.nextShot&&n.swapT<=0&&(i.mag>0?(this.shoot(),n.emptyClicked=!1):i.reserve>0?this.startReload():n.emptyClicked||(this.emit("empty"),n.emptyClicked=!0)),e.fire||(n.emptyClicked=!1),n.triggerHeld=e.fire,i.mag===0&&i.reserve>0&&!n.reload&&!e.fire&&this.startReload()}melee(){let t=this.player;if(t.meleeCool>0||t.reload)return;t.meleeCool=.55;let e=-Math.sin(t.yaw),n=-Math.cos(t.yaw),i=null,s=1.9;for(let o of this.zombies){if(o.state==="dead")continue;let a=o.x-t.x,c=o.z-t.z,l=Math.hypot(a,c);l>s||Math.abs(o.y-t.y)>1.2||(a*e+c*n)/(l||1)<.45||(i=o,s=l)}if(this.emit("melee",{hit:!!i}),i){let o=this.damageZombie(i,150,"melee",!1,{x:i.x,y:i.y+1.2,z:i.z});o||(this.addPoints(ui.hit),i.stagger=.5),this.emit("hitmarker",{head:!1,kill:o})}}throwGrenade(){let t=this.player;if(t.grenades<=0||t.grenadeCool>0)return;t.grenades--,t.grenadeCool=.9;let e=this.forward();this.grenadesActive.push({x:t.x+e.x*.5,y:t.y+Ye.eyeHeight-.15,z:t.z+e.z*.5,vx:e.x*13,vy:e.y*13+3.2,vz:e.z*13,t:0}),this.emit("grenadeThrow")}updateGrenades(t){for(let n of this.grenadesActive){n.t+=t,n.vy-=15*t;let i=n.x+n.vx*t,s=n.z+n.vz*t;this.blocksAt(Math.floor(i),Math.floor(n.z),n.y)?n.vx*=-.4:n.x=i,this.blocksAt(Math.floor(n.x),Math.floor(s),n.y)?n.vz*=-.4:n.z=s,n.y+=n.vy*t;let o=Math.floor(n.x),a=Math.floor(n.z),c=this.map,l=0;if(o>=0&&o<c.W&&a>=0&&a<c.H){let u=c.g[a][o],d=c.h[a*c.W+o];l=u==="#"||u==="w"||os(u)||vn(u)?d:this.topOf(u,d),c.smooth&&l===d&&(l=c.hAtF(n.x,n.z))}n.y<l+.1&&(n.y=l+.1,n.vy=-n.vy*.35,n.vx*=.72,n.vz*=.72,Math.abs(n.vy)<.6&&(n.vy=0));let h=this.ceilAt(n.x,n.z)-.4;n.y>h&&(n.y=h,n.vy=-Math.abs(n.vy)*.3)}let e=[];for(let n of this.grenadesActive){if(n.t<2.3){e.push(n);continue}this.explode(n.x,n.y,n.z,6.5,1400,"explosive",!0)}this.grenadesActive=e}explode(t,e,n,i,s,o,a){this.emit("explosion",{x:t,y:e,z:n,radius:i,kind:o});for(let c of this.zombies){if(c.state==="dead")continue;let l=Math.hypot(c.x-t,c.z-n);if(l>i||Math.abs(c.y+1-e)>2.6)continue;let h=s*(1-l/i*.75);this.damageZombie(c,h,o==="ray"?"bullet":"explosive",!1,{x:c.x,y:c.y+1.2,z:c.z})}if(a){let c=this.player,l=Math.hypot(c.x-t,c.z-n);l<i*.7&&Math.abs(c.y+1-e)<2.6&&this.hurt(Math.round(70*(1-l/(i*.7)))+10,t,n)}}updateProjectiles(t){let e=[];for(let n of this.projectiles){n.life-=t;let i=3,s=n.life<=0;for(let o=0;o<i&&!s;o++)if(n.x+=n.vx*t/i,n.y+=n.vy*t/i,n.z+=n.vz*t/i,(n.y>this.ceilAt(n.x,n.z)||this.blocksAt(Math.floor(n.x),Math.floor(n.z),n.y))&&(s=!0),!s)for(let a of this.zombies){if(a.state==="dead")continue;let c=a.x-n.x,l=a.z-n.z;if(c*c+l*l<.5*.5&&n.y>a.y&&n.y<a.y+1.9){s=!0;break}}s?this.explode(n.x,n.y,n.z,n.def.splash,n.def.dmg,"ray",!1):e.push(n)}this.projectiles=e}hasWeapon(t){return this.player.weapons.some(e=>e&&e.id===t)}weaponSlotOf(t){return this.player.weapons.findIndex(e=>e&&e.id===t)}sideOk(t,e,n,i,s){return(t-n)*s.x+(e-i)*s.z>0}computePrompt(){let t=this.player,e=this.map,n=null,i=1/0,s=(a,c)=>{a<i&&(i=a,n=c)};for(let a of Object.values(e.doors)){if(a.open)continue;let c=a.rect,l=Math.max(c.x0-t.x,0,t.x-c.x1),h=Math.max(c.z0-t.z,0,t.z-c.z1),u=Math.hypot(l,h);u<1.7&&Math.abs(t.y-a.base)<1.3&&s(u,{type:"door",door:a,cost:a.price,text:`Abrir porta: ${a.name}`,hold:!1})}for(let a of e.wallbuys){let c=Math.hypot(t.x-a.px,t.z-a.pz);if(!(c>1.7||Math.abs(t.y-a.fh)>1.3||!this.sideOk(t.x,t.z,a.x+.5,a.z+.5,a.face)))if(a.grenades){let l=t.grenades>=$s;s(c,{type:"grenades",cost:th,text:l?"Granadas cheias":"Comprar granada",disabled:l})}else{let l=Ge[a.weapon];if(this.hasWeapon(a.weapon)){let h=t.weapons[this.weaponSlotOf(a.weapon)],u=h.reserve>=l.reserve&&h.mag>=l.mag;s(c,{type:"ammo",weapon:a.weapon,cost:l.ammoPrice,text:u?`${l.name}: muni\xE7\xE3o cheia`:`Comprar muni\xE7\xE3o: ${l.name}`,disabled:u})}else s(c,{type:"weapon",weapon:a.weapon,cost:l.price,text:`Comprar ${l.name}`})}}for(let a of e.perks){let c=Math.hypot(t.x-a.cx,t.z-a.cz);if(c>1.9||Math.abs(t.y-a.fh)>1.3||!this.sideOk(t.x,t.z,a.cx,a.cz,a.face))continue;let l=Rn[a.perk];t.perks[a.perk]?s(c,{type:"perk",perk:a.perk,cost:0,text:`${l.name} ativo`,disabled:!0,noCost:!0}):s(c,{type:"perk",perk:a.perk,cost:l.cost,text:`Comprar ${l.name}`})}for(let a of e.crates){let c=Math.hypot(t.x-a.cx,t.z-a.cz);if(c>1.9||Math.abs(t.y-a.fh)>1.3||!this.sideOk(t.x,t.z,a.cx,a.cz,a.face))continue;let l=this.curDef(),h=this.curSlot(),u=h.reserve>=l.reserve&&h.mag>=l.mag;s(c,{type:"crate",cost:l.ammoPrice,text:u?`${l.name}: muni\xE7\xE3o cheia`:`Caixa de muni\xE7\xE3o: ${l.name}`,disabled:u})}let o=e.boxLocs[this.box.loc];{let a=Math.hypot(t.x-o.cx,t.z-o.cz);a<2.1&&Math.abs(t.y-o.fh)<1.3&&this.sideOk(t.x,t.z,o.cx,o.cz,o.face)&&(this.box.state==="closed"&&this.zoneActive[o.zone]?s(a,{type:"box",cost:ra,text:"Ba\xFA Sinistro"}):this.box.state==="ready"&&s(a,{type:"boxTake",cost:0,noCost:!0,text:`Pegar ${Ge[this.box.weapon].name}`}))}for(let a of e.windows){if(a.boards>=6||a.attackers>0)continue;let c=a.cx-a.n.x*1,l=a.cz-a.n.z*1,h=Math.hypot(t.x-c,t.z-l);h<1.4+a.width*.4&&Math.abs(t.y-a.fh)<1.3&&this.sideOk(t.x,t.z,a.cx,a.cz,{x:-a.n.x,z:-a.n.z})&&s(h-.5,{type:"repair",win:a,cost:0,noCost:!0,text:"Segure para reparar a barricada",hold:!0})}return n}buy(t){let e=this.player;if(!t||t.disabled){t&&t.disabled&&this.emit("denied",{reason:t.text});return}if(t.cost>e.points){this.emit("denied",{reason:"Pontos insuficientes"});return}switch(t.type){case"door":{e.points-=t.cost,this.openDoor(t.door);break}case"weapon":{e.points-=t.cost,this.giveWeapon(t.weapon,!1),this.emit("buy",{what:"weapon",weapon:t.weapon});break}case"ammo":case"crate":{e.points-=t.cost;let n=t.type==="ammo"?e.weapons[this.weaponSlotOf(t.weapon)]:this.curSlot(),i=Ge[n.id];n.reserve=i.reserve,n.mag=i.mag,e.reload&&this.curSlot()===n&&(e.reload=null),this.emit("buy",{what:"ammo"});break}case"grenades":{e.points-=t.cost,e.grenades=Math.min($s,e.grenades+2),this.emit("buy",{what:"grenades"});break}case"perk":{e.points-=t.cost,this.givePerk(t.perk),this.emit("perk",{perk:t.perk});break}case"box":{e.points-=t.cost,this.startBox();break}case"boxTake":{this.takeBoxWeapon();break}}this.emit("pointsChanged")}giveWeapon(t,e){let n=this.player,i=Ge[t],s={id:t,mag:i.mag,reserve:i.reserve,nextShot:this.time+.4};n.reload=null,!n.weapons[1]&&n.cur===0?(n.weapons[1]=s,n.cur=1):n.weapons[1]?n.weapons[n.cur]=s:(n.weapons[1]=s,n.cur=1),n.swapT=.4,this.emit("swap",{weapon:t})}givePerk(t){let e=this.player;e.perks[t]=!0,t==="jug"&&(e.maxHp=250,e.hp=250)}openDoor(t){t.open=!0;for(let e of t.cells)this.map.g[e.z][e.x]=".";this.nav.refresh(),this.recomputeZones(),this.emit("doorOpen",{letter:t.letter})}pickBoxWeapon(){let t=Kl.filter(([i])=>!this.hasWeapon(i)),e=t.reduce((i,[,s])=>i+s,0),n=this.rand()*e;for(let[i,s]of t)if(n-=s,n<=0)return i;return t[0][0]}startBox(){let t=this.box;t.state="spinning",t.t=0,t.uses++;let e=t.uses>=3?Math.min(.55,.15+(t.uses-3)*.1):0;t.teddy=this.rand()<e,t.weapon=this.pickBoxWeapon(),t.cycleT=0,t.display=t.weapon,this.emit("boxOpen")}takeBoxWeapon(){let t=this.box;t.state==="ready"&&(this.giveWeapon(t.weapon,!0),t.state="closed",t.weapon=null,this.emit("boxTake"))}updateBox(t){let e=this.box,n=this.map;if(e.state!=="closed"){if(e.t+=t,e.state==="spinning"){if(e.cycleT-=t,e.cycleT<=0){e.cycleT=.11+e.t/e.spinDur*.18;let i=Object.keys(Ge).filter(s=>s!=="m1911");e.display=i[Math.floor(this.rand()*i.length)]}e.t>=e.spinDur&&(e.teddy?(e.state="leaving",e.t=0,this.player.points+=ra,this.emit("boxTeddy")):(e.state="ready",e.t=0,e.display=e.weapon,this.emit("boxReady",{weapon:e.weapon})))}else if(e.state==="ready")e.t>=e.readyDur&&(e.state="closed",e.weapon=null,this.emit("boxClose"));else if(e.state==="leaving"&&e.t>=3.2){let i=n.boxLocs[e.loc];n.g[i.z][i.x]=".";let s=n.boxLocs.map((a,c)=>c).filter(a=>a!==e.loc);e.loc=s[Math.floor(this.rand()*s.length)];let o=n.boxLocs[e.loc];n.g[o.z][o.x]="b",this.nav.refresh(),e.state="closed",e.t=0,e.uses=0,e.weapon=null,this.emit("boxMoved")}}}updateInteraction(t,e){let n=this.player,i=this.computePrompt();n.prompt=i,e.pressed.interact&&i&&!i.hold&&this.buy(i),e.interactHeld&&i&&i.type==="repair"?(n.repairT+=t,n.repairT>=.75&&(n.repairT=0,i.win.boards=Math.min(6,i.win.boards+1),this.stats.repairs++,this.addPoints(ui.repair),this.emit("boardRepair",{win:i.win.id}))):n.repairT=0}startRound(t){this.round=t;let e=this.spawn;e.total=eh(t),e.spawned=0,e.killed=0,e.timer=1.5,e.inter=0,e.active=!0,this.emit("roundStart",{round:t,total:e.total})}pickWindow(){let t=this.player,n=this.map.windows.filter(o=>o.zone>=0&&this.zoneActive[o.zone]);if(!n.length)return null;let i=n.map(o=>({w:o,d:Math.hypot(o.cx-t.x,o.cz-t.z)})).sort((o,a)=>o.d-a.d),s=i.filter(o=>o.d>4);return s.length||(s=i),s=s.slice(0,5),s[Math.floor(this.rand()*s.length)].w}spawnZombie(){let t=this.pickWindow();if(!t)return!1;if(t.kind==="spawn")return this.spawnRising(t);let e=this.round,n=this.rand(),i="walk",s=Yn((e-5)*.12,0,.65),o=Yn((e-1)*.22,0,.75);n<s?i="sprint":n<s+o*(1-s)&&(i="run");let a=i==="walk"?1.35:i==="run"?2.7:4.3,c=(this.rand()-.5)*Math.max(.4,t.width-1.1),l=t.cx+t.n.x*1.05+t.t.x*c,h=t.cz+t.n.z*1.05+t.t.z*c,u=oa(e),d={id:this.nextZid++,x:l+t.n.x*3.2,z:h+t.n.z*3.2,y:t.fh,yaw:Math.atan2(-t.n.x,-t.n.z),hp:u,maxHp:u,speed:a*(.9+this.rand()*.2),type:i,state:"toWin",win:t,off:c,tear:{x:l,z:h},tearTimer:.5,attackCool:.5,attackT:-1,stagger:0,hitFlash:0,anim:this.rand()*10,climbT:0,deadT:0,yOff:0,groanT:2+this.rand()*5,swing:0,skin:Math.floor(this.rand()*4),outfit:Math.floor(this.rand()*6),deathDir:0};return t.attackers++,this.zombies.push(d),this.spawn.spawned++,this.emit("spawn",{id:d.id}),!0}spawnRising(t){let e=this.round,n=this.rand(),i="walk",s=Yn((e-5)*.12,0,.65),o=Yn((e-1)*.22,0,.75);n<s?i="sprint":n<s+o*(1-s)&&(i="run");let a=i==="walk"?1.35:i==="run"?2.7:4.3,c=this.map,l=t.cx,h=t.cz;for(let f=0;f<6;f++){let g=t.cx+(this.rand()-.5)*2.6,M=t.cz+(this.rand()-.5)*2.6;if(!this.solidAt(Math.floor(g),Math.floor(M))){l=g,h=M;break}}let u=oa(e),d={id:this.nextZid++,x:l,z:h,y:c.hAtF(l,h),yaw:this.rand()*6.28,hp:u,maxHp:u,speed:a*(.9+this.rand()*.2),type:i,state:"rise",win:t,off:0,tear:{x:l,z:h},tearTimer:0,attackCool:.5,attackT:-1,stagger:0,hitFlash:0,anim:this.rand()*10,climbT:0,deadT:0,yOff:-2.2,groanT:2+this.rand()*5,swing:0,skin:Math.floor(this.rand()*4),outfit:Math.floor(this.rand()*6),deathDir:0};return this.zombies.push(d),this.spawn.spawned++,this.emit("spawn",{id:d.id}),this.emit("rise",{x:l,y:d.y,z:h}),!0}alive(){let t=0;for(let e of this.zombies)e.state!=="dead"&&t++;return t}updateRounds(t){let e=this.spawn;if(!e.active){e.inter-=t,e.inter<=0&&this.startRound(this.round+1);return}e.timer-=t,e.spawned<e.total&&e.timer<=0&&this.alive()<this.maxAlive&&(this.spawnZombie()?e.timer=Math.max(.45,2-this.round*.12):e.timer=1),e.spawned>=e.total&&this.alive()===0&&(e.active=!1,e.inter=8,this.emit("roundEnd",{round:this.round}),this.round>=Jl&&!this.victoryReached&&(this.victoryReached=!0,this.emit("victory",{round:this.round})))}updateZombies(t){let e=this.player,n=this.nav;for(let s of this.zombies){if(s.hitFlash=Math.max(0,s.hitFlash-t),s.anim+=t*(s.type==="walk"?3.2:s.type==="run"?5.5:8),s.state==="dead"){s.deadT+=t;continue}switch(s.stagger=Math.max(0,s.stagger-t),s.attackCool-=t,s.groanT-=t,s.groanT<=0&&this.state==="playing"&&(s.groanT=3+this.rand()*6,this.emit("groan",{x:s.x,y:s.y,z:s.z,zt:s.type})),s.state){case"toWin":{let o=s.tear.x-s.x,a=s.tear.z-s.z,c=Math.hypot(o,a);if(c<.12){s.state="tear",s.tearTimer=.4+this.rand()*.5;break}let l=Math.min(c,2.2*t);s.x+=o/c*l,s.z+=a/c*l,s.yaw=Math.atan2(o,a);break}case"tear":{s.yaw=Math.atan2(-s.win.n.x,-s.win.n.z),s.win.boards>0?(s.tearTimer-=t,s.swing=Math.max(0,s.tearTimer)<.35?1:0,s.tearTimer<=0&&(s.win.boards--,s.tearTimer=1.1+this.rand()*.9,this.emit("boardTear",{win:s.win.id,x:s.x,z:s.z}))):(s.state="climb",s.climbT=0,s.swing=0,s.from={x:s.x,z:s.z},s.to={x:s.win.cx-s.win.n.x*1.5+s.win.t.x*s.off,z:s.win.cz-s.win.n.z*1.5+s.win.t.z*s.off});break}case"climb":{s.climbT+=t/1.5;let o=Math.min(1,s.climbT);s.x=s.from.x+(s.to.x-s.from.x)*o,s.z=s.from.z+(s.to.z-s.from.z)*o,s.yOff=Math.sin(Math.PI*o)*.3,o>=1&&(s.state="hunt",s.yOff=0,s.win.attackers=Math.max(0,s.win.attackers-1));break}case"rise":{s.climbT+=t/1.7;let o=Math.min(1,s.climbT);s.yOff=-2.2*(1-o)*(1-o*.3),s.y=this.groundAt(s.x,s.z,s.y),o>=1&&(s.state="hunt",s.yOff=0);break}case"hunt":this.huntPlayer(s,t);break}}let i=this.zombies.filter(s=>s.state==="hunt");for(let s=0;s<i.length;s++)for(let o=s+1;o<i.length;o++){let a=i[s],c=i[o],l=c.x-a.x,h=c.z-a.z,u=l*l+h*h;if(u<.5*.5&&u>1e-6){let d=Math.sqrt(u),f=(.5-d)*.5;a.x-=l/d*f,a.z-=h/d*f,c.x+=l/d*f,c.z+=h/d*f}}for(let s of i)this.resolveWalls(s,.28,qn),this.followGround(s,t);this.zombies=this.zombies.filter(s=>s.state!=="dead"||s.deadT<3.2)}huntPlayer(t,e){let n=this.player,i=n.x-t.x,s=n.z-t.z,o=Math.hypot(i,s);if(t.attackT>=0){t.attackT+=e,t.attackT>=.42&&(t.attackT=-1,t.attackCool=1.05,o<1.55&&Math.abs(n.y-t.y)<1.1&&(this.hurt(50,t.x,t.z),this.emit("zattack",{x:t.x,z:t.z}))),t.yaw=Math.atan2(i,s);return}if(o<1.1&&Math.abs(n.y-t.y)<1.1&&t.attackCool<=0&&this.state==="playing"){t.attackT=0;return}let a,c;if(o<7&&this.nav.lineClear(t.x,t.z,n.x,n.z,.3))a=n.x,c=n.z;else{let g=this.nav.next(t.x,t.z);g?(a=g.x,c=g.z):(a=n.x,c=n.z)}let l=a-t.x,h=c-t.z,u=Math.hypot(l,h)||1,f=Math.atan2(l,h)-t.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;if(t.yaw+=f*Math.min(1,e*9),o>.85||this.state!=="playing"){let g=t.speed*(t.stagger>0?.25:1)*e;t.x+=l/u*g,t.z+=h/u*g}}update(t,e){if(this.state!=="playing"){this.time+=t,this.updateZombies(t),e.pressed.reload=e.pressed.swap=e.pressed.grenade=e.pressed.melee=e.pressed.interact=!1;return}this.time+=t,this.updatePlayer(t,e),this.updateWeapon(t,e),e.pressed.melee&&this.melee(),e.pressed.grenade&&this.throwGrenade(),this.updateInteraction(t,e),this.updateGrenades(t),this.updateProjectiles(t),this.updateBox(t),this.updateRounds(t),this.updateZombies(t),e.pressed.reload=e.pressed.swap=e.pressed.grenade=e.pressed.melee=e.pressed.interact=!1}};var sf=0,ah=1,rf=2;var gu=1,of=2,jn=3,Si=0,sn=1,$e=2,vi=0,As=1,We=2,ch=3,lh=4,af=5,Vi=100,cf=101,lf=102,hf=103,uf=104,df=200,ff=201,pf=202,mf=203,ka=204,Ha=205,gf=206,Mf=207,xf=208,yf=209,_f=210,vf=211,bf=212,wf=213,Sf=214,Va=0,Xa=1,qa=2,Is=3,Ya=4,Za=5,$a=6,Ja=7,ol=0,Ef=1,Tf=2,bi=0,Af=1,Rf=2,Bf=3,al=4,Cf=5,If=6,Pf=7;var Mu=300,Ps=301,Gs=302,Ka=303,Qa=304,Oo=306,fr=1e3,qi=1001,ja=1002,Mn=1003,Gf=1004;var Lr=1005;var Fn=1006,ca=1007;var Yi=1008;var ii=1009,xu=1010,yu=1011,pr=1012,cl=1013,Zi=1014,On=1015,br=1016,ll=1017,hl=1018,Ls=1020,_u=35902,vu=1021,bu=1022,Pn=1023,wu=1024,Su=1025,Rs=1026,Ws=1027,ul=1028,dl=1029,Eu=1030,fl=1031;var pl=1033,ho=33776,uo=33777,fo=33778,po=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,oc=37496,ac=37808,cc=37809,lc=37810,hc=37811,uc=37812,dc=37813,fc=37814,pc=37815,mc=37816,gc=37817,Mc=37818,xc=37819,yc=37820,_c=37821,mo=36492,vc=36494,bc=36495,Tu=36283,wc=36284,Sc=36285,Ec=36286;var go=2300,Tc=2301,la=2302,hh=2400,uh=2401,dh=2402;var Lf=3200,Wf=3201;var Au=0,Df=1,yi="",nn="srgb",Vs="srgb-linear",zo="linear",pe="srgb";var as=7680;var fh=519,Uf=512,Nf=513,Ff=514,Ru=515,Of=516,zf=517,kf=518,Hf=519,Ac=35044;var ph="300 es",ei=2e3,Mo=2001,Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ha=Math.PI/180,Rc=180/Math.PI;function wi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ln(r,t,e){return Math.max(t,Math.min(e,r))}function Vf(r,t){return(r%t+t)%t}function ua(r,t,e){return(1-e)*r+e*t}function Nn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function me(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var It=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class r{constructor(t,e,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],M=i[0],m=i[3],p=i[6],b=i[1],w=i[4],v=i[7],G=i[2],C=i[5],P=i[8];return s[0]=o*M+a*b+c*G,s[3]=o*m+a*w+c*C,s[6]=o*p+a*v+c*P,s[1]=l*M+h*b+u*G,s[4]=l*m+h*w+u*C,s[7]=l*p+h*v+u*P,s[2]=d*M+f*b+g*G,s[5]=d*m+f*w+g*C,s[8]=d*p+f*v+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=u*M,t[1]=(i*l-h*n)*M,t[2]=(a*n-i*o)*M,t[3]=d*M,t[4]=(h*e-i*c)*M,t[5]=(i*s-a*e)*M,t[6]=f*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*s)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},da=new qt;function Bu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function xo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xf(){let r=xo("canvas");return r.style.display="block",r}var mh={};function hr(r){r in mh||(mh[r]=!0,console.warn(r))}function qf(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Yf(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Zf(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(r.r=ni(r.r),r.g=ni(r.g),r.b=ni(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(r.r=Bs(r.r),r.g=Bs(r.g),r.b=Bs(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yi?zo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ni(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Bs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var gh=[.64,.33,.3,.6,.15,.06],Mh=[.2126,.7152,.0722],xh=[.3127,.329],yh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Vs]:{primaries:gh,whitePoint:xh,transfer:zo,toXYZ:yh,fromXYZ:_h,luminanceCoefficients:Mh,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:gh,whitePoint:xh,transfer:pe,toXYZ:yh,fromXYZ:_h,luminanceCoefficients:Mh,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var cs,Bc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cs===void 0&&(cs=xo("canvas")),cs.width=t.width,cs.height=t.height;let n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ni(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$f=0,yo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(fa(i[o].image)):s.push(fa(i[o]))}else s=fa(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function fa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Bc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jf=0,fn=class r extends Ei{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=qi,i=qi,s=Fn,o=Yi,a=Pn,c=ii,l=r.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=wi(),this.name="",this.source=new yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fr:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fr:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Mu;fn.DEFAULT_ANISOTROPY=1;var ge=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],M=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,v=(f+1)/2,G=(p+1)/2,C=(h+d)/4,P=(u+M)/4,A=(g+m)/4;return w>v&&w>G?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=C/n,s=P/n):v>G?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=C/i,s=A/i):G<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(G),n=P/s,i=A/s),this.set(n,i,s,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-M)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends Ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new fn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new yo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Cc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_o=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],g=s[o+2],M=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=M;return}if(u!==M||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*M,b=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let G=Math.sqrt(w),C=Math.atan2(G,p*b);m=Math.sin(m*C)/G,a=Math.sin(a*C)/G}let v=a*b;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+M*v,m===1-a){let G=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=G,l*=G,h*=G,u*=G}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),d=c(n/2),f=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pa=new D,vh=new Je,ri=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(s,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),Dr.subVectors(this.max,js),ls.subVectors(t.a,js),hs.subVectors(t.b,js),us.subVectors(t.c,js),fi.subVectors(hs,ls),pi.subVectors(us,hs),Ui.subVectors(ls,us);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ui.z,Ui.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ui.z,0,-Ui.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ui.y,Ui.x,0];return!ma(e,ls,hs,us,Dr)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,ls,hs,us,Dr))?!1:(Ur.crossVectors(fi,pi),e=[Ur.x,Ur.y,Ur.z],ma(e,ls,hs,us,Dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Zn=[new D,new D,new D,new D,new D,new D,new D,new D],Bn=new D,Wr=new ri,ls=new D,hs=new D,us=new D,fi=new D,pi=new D,Ui=new D,js=new D,Dr=new D,Ur=new D,Ni=new D;function ma(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ni.fromArray(r,s);let a=i.x*Math.abs(Ni.x)+i.y*Math.abs(Ni.y)+i.z*Math.abs(Ni.z),c=t.dot(Ni),l=e.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Kf=new ri,tr=new D,ga=new D,oi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(tr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(ga)),this.expandByPoint(tr.copy(t.center).sub(ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new D,Ma=new D,Nr=new D,mi=new D,xa=new D,Fr=new D,ya=new D,mr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ma.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Ma);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Nr),a=mi.dot(this.direction),c=-mi.dot(Nr),l=mi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let M=1/h;u*=M,d*=M,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ma).addScaledVector(Nr,d),f}intersectSphere(t,e){$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),i=$n.dot($n)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,i,s){xa.subVectors(e,t),Fr.subVectors(n,t),ya.crossVectors(xa,Fr);let o=this.direction.dot(ya),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,t);let c=a*this.direction.dot(Fr.crossVectors(mi,Fr));if(c<0)return null;let l=a*this.direction.dot(xa.cross(mi));if(l<0||c+l>o)return null;let h=-a*mi.dot(ya);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class r{constructor(t,e,n,i,s,o,a,c,l,h,u,d,f,g,M,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,u,d,f,g,M,m)}set(t,e,n,i,s,o,a,c,l,h,u,d,f,g,M,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ds.setFromMatrixColumn(t,0).length(),s=1/ds.setFromMatrixColumn(t,1).length(),o=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,M=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-M*l,e[9]=-a*c,e[2]=M-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,M=l*u;e[0]=d+M*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=M+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,M=l*u;e[0]=d-M*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=M-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,M=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+M,e[1]=c*u,e[5]=M*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,M=a*l;e[0]=c*h,e[4]=M-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-M*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,M=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+M,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qf,t,jf)}lookAt(t,e,n){let i=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),gi.crossVectors(n,mn),gi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),gi.crossVectors(n,mn)),gi.normalize(),Or.crossVectors(mn,gi),i[0]=gi.x,i[4]=Or.x,i[8]=mn.x,i[1]=gi.y,i[5]=Or.y,i[9]=mn.y,i[2]=gi.z,i[6]=Or.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],M=n[6],m=n[10],p=n[14],b=n[3],w=n[7],v=n[11],G=n[15],C=i[0],P=i[4],A=i[8],x=i[12],y=i[1],_=i[5],E=i[9],T=i[13],I=i[2],W=i[6],L=i[10],F=i[14],U=i[3],J=i[7],et=i[11],it=i[15];return s[0]=o*C+a*y+c*I+l*U,s[4]=o*P+a*_+c*W+l*J,s[8]=o*A+a*E+c*L+l*et,s[12]=o*x+a*T+c*F+l*it,s[1]=h*C+u*y+d*I+f*U,s[5]=h*P+u*_+d*W+f*J,s[9]=h*A+u*E+d*L+f*et,s[13]=h*x+u*T+d*F+f*it,s[2]=g*C+M*y+m*I+p*U,s[6]=g*P+M*_+m*W+p*J,s[10]=g*A+M*E+m*L+p*et,s[14]=g*x+M*T+m*F+p*it,s[3]=b*C+w*y+v*I+G*U,s[7]=b*P+w*_+v*W+G*J,s[11]=b*A+w*E+v*L+G*et,s[15]=b*x+w*T+v*F+G*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],M=t[7],m=t[11],p=t[15];return g*(+s*c*u-i*l*u-s*a*d+n*l*d+i*a*f-n*c*f)+M*(+e*c*f-e*l*d+s*o*d-i*o*f+i*l*h-s*c*h)+m*(+e*l*u-e*a*f-s*o*u+n*o*f+s*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],M=t[13],m=t[14],p=t[15],b=u*m*l-M*d*l+M*c*f-a*m*f-u*c*p+a*d*p,w=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,v=h*M*l-g*u*l+g*a*f-o*M*f-h*a*p+o*u*p,G=g*u*c-h*M*c-g*a*d+o*M*d+h*a*m-o*u*m,C=e*b+n*w+i*v+s*G;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=b*P,t[1]=(M*d*s-u*m*s-M*i*f+n*m*f+u*i*p-n*d*p)*P,t[2]=(a*m*s-M*c*s+M*i*l-n*m*l-a*i*p+n*c*p)*P,t[3]=(u*c*s-a*d*s-u*i*l+n*d*l+a*i*f-n*c*f)*P,t[4]=w*P,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*P,t[6]=(g*c*s-o*m*s-g*i*l+e*m*l+o*i*p-e*c*p)*P,t[7]=(o*d*s-h*c*s+h*i*l-e*d*l-o*i*f+e*c*f)*P,t[8]=v*P,t[9]=(g*u*s-h*M*s-g*n*f+e*M*f+h*n*p-e*u*p)*P,t[10]=(o*M*s-g*a*s+g*n*l-e*M*l-o*n*p+e*a*p)*P,t[11]=(h*a*s-o*u*s-h*n*l+e*u*l+o*n*f-e*a*f)*P,t[12]=G*P,t[13]=(h*M*i-g*u*i+g*n*d-e*M*d-h*n*m+e*u*m)*P,t[14]=(g*a*i-o*M*i-g*n*c+e*M*c+o*n*m-e*a*m)*P,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*P,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,M=o*h,m=o*u,p=a*u,b=c*l,w=c*h,v=c*u,G=n.x,C=n.y,P=n.z;return i[0]=(1-(M+p))*G,i[1]=(f+v)*G,i[2]=(g-w)*G,i[3]=0,i[4]=(f-v)*C,i[5]=(1-(d+p))*C,i[6]=(m+b)*C,i[7]=0,i[8]=(g+w)*P,i[9]=(m-b)*P,i[10]=(1-(d+M))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=ds.set(i[0],i[1],i[2]).length(),o=ds.set(i[4],i[5],i[6]).length(),a=ds.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Cn.copy(this);let l=1/s,h=1/o,u=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=ei){let c=this.elements,l=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(a===ei)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Mo)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=ei){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*l,f=(n+i)*h,g,M;if(a===ei)g=(o+s)*u,M=-2*u;else if(a===Mo)g=s*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=M,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ds=new D,Cn=new jt,Qf=new D(0,0,0),jf=new D(1,1,1),gi=new D,Or=new D,mn=new D,bh=new jt,wh=new Je,wn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wh.setFromEuler(this),this.setFromQuaternion(wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t0=0,Sh=new D,fs=new Je,Jn=new jt,zr=new D,er=new D,e0=new D,n0=new Je,Eh=new D(1,0,0),Th=new D(0,1,0),Ah=new D(0,0,1),Rh={type:"added"},i0={type:"removed"},ps={type:"childadded",child:null},_a={type:"childremoved",child:null},De=class r extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new D,e=new wn,n=new Je,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new jt},normalMatrix:{value:new qt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Eh,t)}rotateY(t){return this.rotateOnAxis(Th,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return Sh.copy(t).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eh,t)}translateY(t){return this.translateOnAxis(Th,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(er,zr,this.up):Jn.lookAt(zr,er,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),fs.setFromRotationMatrix(Jn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(i0),_a.child=t,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,e0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,n0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};De.DEFAULT_UP=new D(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new D,Kn=new D,va=new D,Qn=new D,ms=new D,gs=new D,Bh=new D,ba=new D,wa=new D,Sa=new D,Ea=new ge,Ta=new ge,Aa=new ge,_i=class r{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),In.subVectors(t,e),i.cross(In);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){In.subVectors(i,e),Kn.subVectors(n,e),va.subVectors(t,e);let o=In.dot(In),a=In.dot(Kn),c=In.dot(va),l=Kn.dot(Kn),h=Kn.dot(va),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return Ea.setScalar(0),Ta.setScalar(0),Aa.setScalar(0),Ea.fromBufferAttribute(t,e),Ta.fromBufferAttribute(t,n),Aa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ea,s.x),o.addScaledVector(Ta,s.y),o.addScaledVector(Aa,s.z),o}static isFrontFacing(t,e,n,i){return In.subVectors(n,e),Kn.subVectors(t,e),In.cross(Kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),In.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;ms.subVectors(i,n),gs.subVectors(s,n),ba.subVectors(t,n);let c=ms.dot(ba),l=gs.dot(ba);if(c<=0&&l<=0)return e.copy(n);wa.subVectors(t,i);let h=ms.dot(wa),u=gs.dot(wa);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ms,o);Sa.subVectors(t,s);let f=ms.dot(Sa),g=gs.dot(Sa);if(g>=0&&f<=g)return e.copy(s);let M=f*l-c*g;if(M<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(gs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Bh.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Bh,a);let p=1/(m+M+d);return o=M*p,a=d*p,e.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Ra(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=Vf(t,1),e=ln(e,0,1),n=ln(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ra(o,s,t+1/3),this.g=Ra(o,s,t),this.b=Ra(o,s,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=nn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=Cu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return se.fromWorkingColorSpace(en.copy(this),t),Math.round(ln(en.r*255,0,255))*65536+Math.round(ln(en.g*255,0,255))*256+Math.round(ln(en.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(en.copy(this),e);let n=en.r,i=en.g,s=en.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=nn){se.fromWorkingColorSpace(en.copy(this),t);let e=en.r,n=en.g,i=en.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(kr);let n=ua(Mi.h,kr.h,e),i=ua(Mi.s,kr.s,e),s=ua(Mi.l,kr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Ct;Ct.NAMES=Cu;var s0=0,zn=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=wi(),this.name="",this.blending=As,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=Ha,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ae=class extends zn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new D,Hr=new It,oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ac&&(t.usage=this.usage),t}};var bo=class extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wo=class extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zt=class extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},r0=0,bn=new jt,Ba=new De,Ms=new D,gn=new ri,nr=new ri,Ve=new D,de=class r extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?wo:bo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(gn.min,nr.min),gn.expandByPoint(Ve),Ve.addVectors(gn.max,nr.max),gn.expandByPoint(Ve)):(gn.expandByPoint(nr.min),gn.expandByPoint(nr.max))}gn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ve.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ve));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ve.fromBufferAttribute(a,l),c&&(Ms.fromBufferAttribute(t,l),Ve.add(Ms)),i=Math.max(i,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new D,c[A]=new D;let l=new D,h=new D,u=new D,d=new It,f=new It,g=new It,M=new D,m=new D;function p(A,x,y){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,x),g.fromBufferAttribute(s,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let _=1/(f.x*g.y-g.x*f.y);isFinite(_)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(_),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(_),a[A].add(M),a[x].add(M),a[y].add(M),c[A].add(m),c[x].add(m),c[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,x=b.length;A<x;++A){let y=b[A],_=y.start,E=y.count;for(let T=_,I=_+E;T<I;T+=3)p(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let w=new D,v=new D,G=new D,C=new D;function P(A){G.fromBufferAttribute(i,A),C.copy(G);let x=a[A];w.copy(x),w.sub(G.multiplyScalar(G.dot(x))).normalize(),v.crossVectors(C,x);let _=v.dot(c[A])<0?-1:1;o.setXYZW(A,w.x,w.y,w.z,_)}for(let A=0,x=b.length;A<x;++A){let y=b[A],_=y.start,E=y.count;for(let T=_,I=_+E;T<I;T+=3)P(t.getX(T+0)),P(t.getX(T+1)),P(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),M=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let M=0,m=c.length;M<m;M++){a.isInterleavedBufferAttribute?f=c[M]*a.data.stride+a.offset:f=c[M]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new oe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ch=new jt,Fi=new mr,Vr=new oi,Ih=new D,Xr=new D,qr=new D,Yr=new D,Ca=new D,Zr=new D,Ph=new D,$r=new D,xt=class extends De{constructor(t=new de,e=new ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Zr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Ca.fromBufferAttribute(u,t),o?Zr.addScaledVector(Ca,h):Zr.addScaledVector(Ca.sub(e),h))}e.add(Zr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(s),Fi.copy(t.ray).recast(t.near),!(Vr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Vr,Ih)===null||Fi.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Ch.copy(s).invert(),Fi.copy(t.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=d.length;g<M;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,G=w;v<G;v+=3){let C=a.getX(v),P=a.getX(v+1),A=a.getX(v+2);i=Jr(this,p,t,n,l,h,u,C,P,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){let b=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);i=Jr(this,o,t,n,l,h,u,b,w,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,M=d.length;g<M;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,G=w;v<G;v+=3){let C=v,P=v+1,A=v+2;i=Jr(this,p,t,n,l,h,u,C,P,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),M=Math.min(c.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){let b=m,w=m+1,v=m+2;i=Jr(this,o,t,n,l,h,u,b,w,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function o0(r,t,e,n,i,s,o,a){let c;if(t.side===sn?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===Si,a),c===null)return null;$r.copy(a),$r.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo($r);return l<e.near||l>e.far?null:{distance:l,point:$r.clone(),object:r}}function Jr(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,Xr),r.getVertexPosition(c,qr),r.getVertexPosition(l,Yr);let h=o0(r,t,e,n,Xr,qr,Yr,Ph);if(h){let u=new D;_i.getBarycoord(Ph,Xr,qr,Yr,u),i&&(h.uv=_i.getInterpolatedAttribute(i,a,c,l,u,new It)),s&&(h.uv1=_i.getInterpolatedAttribute(s,a,c,l,u,new It)),o&&(h.normal=_i.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};_i.getNormal(Xr,qr,Yr,d.normal),h.face=d,h.barycoord=u}return h}var xe=class r extends de{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function g(M,m,p,b,w,v,G,C,P,A,x){let y=v/P,_=G/A,E=v/2,T=G/2,I=C/2,W=P+1,L=A+1,F=0,U=0,J=new D;for(let et=0;et<L;et++){let it=et*_-T;for(let ht=0;ht<W;ht++){let Wt=ht*y-E;J[M]=Wt*b,J[m]=it*w,J[p]=I,l.push(J.x,J.y,J.z),J[M]=0,J[m]=0,J[p]=C>0?1:-1,h.push(J.x,J.y,J.z),u.push(ht/P),u.push(1-et/A),F+=1}}for(let et=0;et<A;et++)for(let it=0;it<P;it++){let ht=d+it+W*et,Wt=d+it+W*(et+1),j=d+(it+1)+W*(et+1),rt=d+(it+1)+W*et;c.push(ht,Wt,rt),c.push(Wt,j,rt),U+=6}a.addGroup(f,U,x),f+=U,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ds(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function cn(r){let t={};for(let e=0;e<r.length;e++){let n=Ds(r[e]);for(let i in n)t[i]=n[i]}return t}function a0(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Iu(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var c0={clone:Ds,merge:cn},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends zn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=h0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=a0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},So=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new D,Gh=new It,Lh=new It,Ze=class extends So{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rc*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Gh,Lh),e.subVectors(Lh,Gh)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ha*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,ys=1,Pc=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ze(xs,ys,t,e);i.layers=this.layers,this.add(i);let s=new Ze(xs,ys,t,e);s.layers=this.layers,this.add(s);let o=new Ze(xs,ys,t,e);o.layers=this.layers,this.add(o);let a=new Ze(xs,ys,t,e);a.layers=this.layers,this.add(a);let c=new Ze(xs,ys,t,e);c.layers=this.layers,this.add(c);let l=new Ze(xs,ys,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends fn{constructor(t,e,n,i,s,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ps,super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gc=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Eo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xe(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:vi});s.uniforms.tEquirect.value=e;let o=new xt(i,s),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Fn),new Pc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Ia=new D,u0=new D,d0=new qt,ti=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ia.subVectors(n,e).cross(u0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ia),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||d0.getNormalMatrix(t),i=this.coplanarPoint(Ia).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new oi,Kr=new D,gr=class{constructor(t=new ti,e=new ti,n=new ti,i=new ti,s=new ti,o=new ti){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],M=i[10],m=i[11],p=i[12],b=i[13],w=i[14],v=i[15];if(n[0].setComponents(c-s,d-l,m-f,v-p).normalize(),n[1].setComponents(c+s,d+l,m+f,v+p).normalize(),n[2].setComponents(c+o,d+h,m+g,v+b).normalize(),n[3].setComponents(c-o,d-h,m-g,v-b).normalize(),n[4].setComponents(c-a,d-u,m-M,v-w).normalize(),e===ei)n[5].setComponents(c+a,d+u,m+M,v+w).normalize();else if(e===Mo)n[5].setComponents(a,u,M,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Kr.x=i.normal.x>0?t.max.x:t.min.x,Kr.y=i.normal.y>0?t.max.y:t.min.y,Kr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pu(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function f0(r){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],M=u[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let M=u[f];r.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var Pe=class r extends de{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],M=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let w=0;w<l;w++){let v=w*u-s;g.push(v,-b,0),M.push(0,0,1),m.push(w/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let w=b+l*p,v=b+l*(p+1),G=b+1+l*(p+1),C=b+1+l*p;f.push(w,v,C),f.push(v,G,C)}this.setIndex(f),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(M,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,U0=`#define PI 3.141592653589793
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
} // validated`,N0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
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
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,up=`PhysicalMaterial material;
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
#endif`,dp=`struct PhysicalMaterial {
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
}`,fp=`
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qp=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
}`,vm=`#define DISTANCE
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
}`,bm=`#define DISTANCE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Bm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Nm=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Om=`#define TOON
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
}`,zm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Xm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:M0,alphatest_fragment:x0,alphatest_pars_fragment:y0,aomap_fragment:_0,aomap_pars_fragment:v0,batching_pars_vertex:b0,batching_vertex:w0,begin_vertex:S0,beginnormal_vertex:E0,bsdfs:T0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:P0,color_fragment:G0,color_pars_fragment:L0,color_pars_vertex:W0,color_vertex:D0,common:U0,cube_uv_reflection_fragment:N0,defaultnormal_vertex:F0,displacementmap_pars_vertex:O0,displacementmap_vertex:z0,emissivemap_fragment:k0,emissivemap_pars_fragment:H0,colorspace_fragment:V0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:Z0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:op,envmap_vertex:J0,fog_vertex:K0,fog_pars_vertex:Q0,fog_fragment:j0,fog_pars_fragment:tp,gradientmap_pars_fragment:ep,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:sp,lights_pars_begin:rp,lights_toon_fragment:ap,lights_toon_pars_fragment:cp,lights_phong_fragment:lp,lights_phong_pars_fragment:hp,lights_physical_fragment:up,lights_physical_pars_fragment:dp,lights_fragment_begin:fp,lights_fragment_maps:pp,lights_fragment_end:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:yp,map_fragment:_p,map_pars_fragment:vp,map_particle_fragment:bp,map_particle_pars_fragment:wp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:Ep,morphinstance_vertex:Tp,morphcolor_vertex:Ap,morphnormal_vertex:Rp,morphtarget_pars_vertex:Bp,morphtarget_vertex:Cp,normal_fragment_begin:Ip,normal_fragment_maps:Pp,normal_pars_fragment:Gp,normal_pars_vertex:Lp,normal_vertex:Wp,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:Np,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Op,opaque_fragment:zp,packing:kp,premultiplied_alpha_fragment:Hp,project_vertex:Vp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:$p,shadowmap_pars_vertex:Jp,shadowmap_vertex:Kp,shadowmask_pars_fragment:Qp,skinbase_vertex:jp,skinning_pars_vertex:tm,skinning_vertex:em,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:om,transmission_fragment:am,transmission_pars_fragment:cm,uv_pars_fragment:lm,uv_pars_vertex:hm,uv_vertex:um,worldpos_vertex:dm,background_vert:fm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:Mm,cube_frag:xm,depth_vert:ym,depth_frag:_m,distanceRGBA_vert:vm,distanceRGBA_frag:bm,equirect_vert:wm,equirect_frag:Sm,linedashed_vert:Em,linedashed_frag:Tm,meshbasic_vert:Am,meshbasic_frag:Rm,meshlambert_vert:Bm,meshlambert_frag:Cm,meshmatcap_vert:Im,meshmatcap_frag:Pm,meshnormal_vert:Gm,meshnormal_frag:Lm,meshphong_vert:Wm,meshphong_frag:Dm,meshphysical_vert:Um,meshphysical_frag:Nm,meshtoon_vert:Fm,meshtoon_frag:Om,points_vert:zm,points_frag:km,shadow_vert:Hm,shadow_frag:Vm,sprite_vert:Xm,sprite_frag:qm},dt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Un={basic:{uniforms:cn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:cn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:cn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:cn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:cn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:cn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:cn([dt.points,dt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:cn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:cn([dt.common,dt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:cn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:cn([dt.sprite,dt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:cn([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:cn([dt.lights,dt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Un.physical={uniforms:cn([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Qr={r:0,b:0,g:0},zi=new wn,Ym=new jt;function Zm(r,t,e,n,i,s,o){let a=new Ct(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?e:t).get(w)),w}function M(b){let w=!1,v=g(b);v===null?p(a,c):v&&v.isColor&&(p(v,1),w=!0);let G=r.xr.getEnvironmentBlendMode();G==="additive"?n.buffers.color.setClear(0,0,0,1,o):G==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(b,w){let v=g(w);v&&(v.isCubeTexture||v.mapping===Oo)?(h===void 0&&(h=new xt(new xe(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ds(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(G,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),zi.copy(w.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(zi)),h.material.toneMapped=se.getTransfer(v.colorSpace)!==pe,(u!==v||d!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new xt(new Pe(2,2),new kn({name:"BackgroundMaterial",uniforms:Ds(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=se.getTransfer(v.colorSpace)!==pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,w){b.getRGB(Qr,Iu(r)),n.buffers.color.setClear(Qr.r,Qr.g,Qr.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:M,addToRenderList:m}}function $m(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(y,_,E,T,I){let W=!1,L=u(T,E,_);s!==L&&(s=L,l(s.object)),W=f(y,T,E,I),W&&g(y,T,E,I),I!==null&&t.update(I,r.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(y,_,E,T),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return r.createVertexArray()}function l(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,_,E){let T=E.wireframe===!0,I=n[y.id];I===void 0&&(I={},n[y.id]=I);let W=I[_.id];W===void 0&&(W={},I[_.id]=W);let L=W[T];return L===void 0&&(L=d(c()),W[T]=L),L}function d(y){let _=[],E=[],T=[];for(let I=0;I<e;I++)_[I]=0,E[I]=0,T[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:E,attributeDivisors:T,object:y,attributes:{},index:null}}function f(y,_,E,T){let I=s.attributes,W=_.attributes,L=0,F=E.getAttributes();for(let U in F)if(F[U].location>=0){let et=I[U],it=W[U];if(it===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),et===void 0||et.attribute!==it||it&&et.data!==it.data)return!0;L++}return s.attributesNum!==L||s.index!==T}function g(y,_,E,T){let I={},W=_.attributes,L=0,F=E.getAttributes();for(let U in F)if(F[U].location>=0){let et=W[U];et===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(et=y.instanceColor));let it={};it.attribute=et,et&&et.data&&(it.data=et.data),I[U]=it,L++}s.attributes=I,s.attributesNum=L,s.index=T}function M(){let y=s.newAttributes;for(let _=0,E=y.length;_<E;_++)y[_]=0}function m(y){p(y,0)}function p(y,_){let E=s.newAttributes,T=s.enabledAttributes,I=s.attributeDivisors;E[y]=1,T[y]===0&&(r.enableVertexAttribArray(y),T[y]=1),I[y]!==_&&(r.vertexAttribDivisor(y,_),I[y]=_)}function b(){let y=s.newAttributes,_=s.enabledAttributes;for(let E=0,T=_.length;E<T;E++)_[E]!==y[E]&&(r.disableVertexAttribArray(E),_[E]=0)}function w(y,_,E,T,I,W,L){L===!0?r.vertexAttribIPointer(y,_,E,I,W):r.vertexAttribPointer(y,_,E,T,I,W)}function v(y,_,E,T){M();let I=T.attributes,W=E.getAttributes(),L=_.defaultAttributeValues;for(let F in W){let U=W[F];if(U.location>=0){let J=I[F];if(J===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){let et=J.normalized,it=J.itemSize,ht=t.get(J);if(ht===void 0)continue;let Wt=ht.buffer,j=ht.type,rt=ht.bytesPerElement,Et=j===r.INT||j===r.UNSIGNED_INT||J.gpuType===cl;if(J.isInterleavedBufferAttribute){let ft=J.data,Pt=ft.stride,Nt=J.offset;if(ft.isInstancedInterleavedBuffer){for(let Yt=0;Yt<U.locationSize;Yt++)p(U.location+Yt,ft.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Yt=0;Yt<U.locationSize;Yt++)m(U.location+Yt);r.bindBuffer(r.ARRAY_BUFFER,Wt);for(let Yt=0;Yt<U.locationSize;Yt++)w(U.location+Yt,it/U.locationSize,j,et,Pt*rt,(Nt+it/U.locationSize*Yt)*rt,Et)}else{if(J.isInstancedBufferAttribute){for(let ft=0;ft<U.locationSize;ft++)p(U.location+ft,J.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ft=0;ft<U.locationSize;ft++)m(U.location+ft);r.bindBuffer(r.ARRAY_BUFFER,Wt);for(let ft=0;ft<U.locationSize;ft++)w(U.location+ft,it/U.locationSize,j,et,it*rt,it/U.locationSize*ft*rt,Et)}}else if(L!==void 0){let et=L[F];if(et!==void 0)switch(et.length){case 2:r.vertexAttrib2fv(U.location,et);break;case 3:r.vertexAttrib3fv(U.location,et);break;case 4:r.vertexAttrib4fv(U.location,et);break;default:r.vertexAttrib1fv(U.location,et)}}}}b()}function G(){A();for(let y in n){let _=n[y];for(let E in _){let T=_[E];for(let I in T)h(T[I].object),delete T[I];delete _[E]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let _=n[y.id];for(let E in _){let T=_[E];for(let I in T)h(T[I].object),delete T[I];delete _[E]}delete n[y.id]}function P(y){for(let _ in n){let E=n[_];if(E[y.id]===void 0)continue;let T=E[y.id];for(let I in T)h(T[I].object),delete T[I];delete E[y.id]}}function A(){x(),o=!0,s!==i&&(s=i,l(s.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:x,dispose:G,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function Jm(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let M=0;M<u;M++)g+=h[M]*d[M];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Km(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){return!(P!==Pn&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let A=P===br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ii&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==On&&!A)}function c(P){if(P==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),G=g>0,C=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:G,maxSamples:C}}function Qm(r){let t=this,e=null,n=0,i=!1,s=!1,o=new ti,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{let b=s?0:n,w=b*4,v=p.clippingState||null;c.value=v,v=h(g,d,w,f);for(let G=0;G!==w;++G)v[G]=e[G];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=c.value,g!==!0||m===null){let p=f+M*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,v=f;w!==M;++w,v+=4)o.copy(u[w]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function jm(r){let t=new WeakMap;function e(o,a){return a===Ka?o.mapping=Ps:a===Qa&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ka||a===Qa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Gc(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var To=class extends So{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ts=4,Wh=[.125,.215,.35,.446,.526,.582],Xi=20,Pa=new To,Dh=new Ct,Ga=null,La=0,Wa=0,Da=!1,Hi=(1+Math.sqrt(5))/2,_s=1/Hi,Uh=[new D(-Hi,_s,0),new D(Hi,_s,0),new D(-_s,0,Hi),new D(_s,0,Hi),new D(0,Hi,-_s),new D(0,Hi,_s),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ao=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ga=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ga,La,Wa),this._renderer.xr.enabled=Da,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ga=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:br,format:Pn,colorSpace:Vs,depthBuffer:!1},i=Nh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nh(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(s)),this._blurMaterial=eg(s,t,e)}return i}_compileMaterial(t){let e=new xt(this._lodPlanes[0],t);this._renderer.compile(e,Pa)}_sceneToCubeUV(t,e,n,i){let a=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Dh),h.toneMapping=bi,h.autoClear=!1;let f=new ae({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new xt(new xe,f),M=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,M=!0):(f.color.copy(Dh),M=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let w=this._cubeSize;jr(i,b*w,p>2?w:0,w,w),h.setRenderTarget(i),M&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ps||t.mapping===Gs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;jr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Pa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Uh[(i-s-1)%Uh.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xt(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Xi-1),M=s/g,m=isFinite(s)?1+Math.floor(h*M):Xi;m>Xi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);let p=[],b=0;for(let P=0;P<Xi;++P){let A=P/M,x=Math.exp(-A*A/2);p.push(x),P===0?b+=x:P<m&&(b+=2*x)}for(let P=0;P<p.length;P++)p[P]=p[P]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let v=this._sizeLods[i],G=3*v*(i>w-Ts?i-w+Ts:0),C=4*(this._cubeSize-v);jr(e,G,C,3*v,2*v),c.setRenderTarget(e),c.render(u,Pa)}};function tg(r){let t=[],e=[],n=[],i=r,s=r-Ts+1+Wh.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-Ts?c=Wh[o-r+Ts-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,M=3,m=2,p=1,b=new Float32Array(M*g*f),w=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let C=0;C<f;C++){let P=C%3*2/3-1,A=C>2?0:-1,x=[P,A,0,P+2/3,A,0,P+2/3,A+1,0,P,A,0,P+2/3,A+1,0,P,A+1,0];b.set(x,M*g*C),w.set(d,m*g*C);let y=[C,C,C,C,C,C];v.set(y,p*g*C)}let G=new de;G.setAttribute("position",new oe(b,M)),G.setAttribute("uv",new oe(w,m)),G.setAttribute("faceIndex",new oe(v,p)),t.push(G),i>Ts&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nh(r,t,e){let n=new si(r,t,e);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function eg(r,t,e){let n=new Float32Array(Xi),i=new D(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ml(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Fh(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Oh(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function ng(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ka||c===Qa,h=c===Ps||c===Gs;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ao(r)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ao(r)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ig(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function sg(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let M=d.morphAttributes[g];for(let m=0,p=M.length;m<p;m++)t.remove(M[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let M=f[g];for(let m=0,p=M.length;m<p;m++)t.update(M[m],r.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,M=0;if(f!==null){let b=f.array;M=f.version;for(let w=0,v=b.length;w<v;w+=3){let G=b[w+0],C=b[w+1],P=b[w+2];d.push(G,C,C,P,P,G)}}else if(g!==void 0){let b=g.array;M=g.version;for(let w=0,v=b.length/3-1;w<v;w+=3){let G=w+0,C=w+1,P=w+2;d.push(G,C,C,P,P,G)}}else return;let m=new(Bu(d)?wo:bo)(d,1);m.version=M;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function rg(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,M){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],M[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,M,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*M[b];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function og(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ag(r,t,e){let n=new WeakMap,i=new ge;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let x=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),M===!0&&(w=3);let v=a.attributes.position.count*w,G=1;v>t.maxTextureSize&&(G=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let C=new Float32Array(v*G*4*u),P=new _o(C,v,G,u);P.type=On,P.needsUpdate=!0;let A=w*4;for(let y=0;y<u;y++){let _=m[y],E=p[y],T=b[y],I=v*G*4*y;for(let W=0;W<_.count;W++){let L=W*A;f===!0&&(i.fromBufferAttribute(_,W),C[I+L+0]=i.x,C[I+L+1]=i.y,C[I+L+2]=i.z,C[I+L+3]=0),g===!0&&(i.fromBufferAttribute(E,W),C[I+L+4]=i.x,C[I+L+5]=i.y,C[I+L+6]=i.z,C[I+L+7]=0),M===!0&&(i.fromBufferAttribute(T,W),C[I+L+8]=i.x,C[I+L+9]=i.y,C[I+L+10]=i.z,C[I+L+11]=T.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new It(v,G)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let M=0;M<l.length;M++)f+=l[M];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function cg(r,t,e,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var Ro=class extends fn{constructor(t,e,n,i,s,o,a,c,l,h=Rs){if(h!==Rs&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rs&&(n=Zi),n===void 0&&h===Ws&&(n=Ls),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mn,this.minFilter=c!==void 0?c:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gu=new fn,zh=new Ro(1,1),Lu=new _o,Wu=new Ic,Du=new Eo,kh=[],Hh=[],Vh=new Float32Array(16),Xh=new Float32Array(9),qh=new Float32Array(4);function Xs(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=kh[i];if(s===void 0&&(s=new Float32Array(i),kh[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Oe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function ze(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function ko(r,t){let e=Hh[t];e===void 0&&(e=new Int32Array(t),Hh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function lg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function hg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2fv(this.addr,t),ze(e,t)}}function ug(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;r.uniform3fv(this.addr,t),ze(e,t)}}function dg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4fv(this.addr,t),ze(e,t)}}function fg(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;qh.set(n),r.uniformMatrix2fv(this.addr,!1,qh),ze(e,n)}}function pg(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Xh.set(n),r.uniformMatrix3fv(this.addr,!1,Xh),ze(e,n)}}function mg(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Vh.set(n),r.uniformMatrix4fv(this.addr,!1,Vh),ze(e,n)}}function gg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Mg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2iv(this.addr,t),ze(e,t)}}function xg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;r.uniform3iv(this.addr,t),ze(e,t)}}function yg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4iv(this.addr,t),ze(e,t)}}function _g(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function vg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2uiv(this.addr,t),ze(e,t)}}function bg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;r.uniform3uiv(this.addr,t),ze(e,t)}}function wg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4uiv(this.addr,t),ze(e,t)}}function Sg(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(zh.compareFunction=Ru,s=zh):s=Gu,e.setTexture2D(t||s,i)}function Eg(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Wu,i)}function Tg(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Du,i)}function Ag(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Lu,i)}function Rg(r){switch(r){case 5126:return lg;case 35664:return hg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return Mg;case 35668:case 35672:return xg;case 35669:case 35673:return yg;case 5125:return _g;case 36294:return vg;case 36295:return bg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Bg(r,t){r.uniform1fv(this.addr,t)}function Cg(r,t){let e=Xs(t,this.size,2);r.uniform2fv(this.addr,e)}function Ig(r,t){let e=Xs(t,this.size,3);r.uniform3fv(this.addr,e)}function Pg(r,t){let e=Xs(t,this.size,4);r.uniform4fv(this.addr,e)}function Gg(r,t){let e=Xs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Lg(r,t){let e=Xs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Wg(r,t){let e=Xs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Dg(r,t){r.uniform1iv(this.addr,t)}function Ug(r,t){r.uniform2iv(this.addr,t)}function Ng(r,t){r.uniform3iv(this.addr,t)}function Fg(r,t){r.uniform4iv(this.addr,t)}function Og(r,t){r.uniform1uiv(this.addr,t)}function zg(r,t){r.uniform2uiv(this.addr,t)}function kg(r,t){r.uniform3uiv(this.addr,t)}function Hg(r,t){r.uniform4uiv(this.addr,t)}function Vg(r,t,e){let n=this.cache,i=t.length,s=ko(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),ze(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Gu,s[o])}function Xg(r,t,e){let n=this.cache,i=t.length,s=ko(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),ze(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Wu,s[o])}function qg(r,t,e){let n=this.cache,i=t.length,s=ko(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),ze(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Du,s[o])}function Yg(r,t,e){let n=this.cache,i=t.length,s=ko(e,i);Oe(n,s)||(r.uniform1iv(this.addr,s),ze(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Lu,s[o])}function Zg(r){switch(r){case 5126:return Bg;case 35664:return Cg;case 35665:return Ig;case 35666:return Pg;case 35674:return Gg;case 35675:return Lg;case 35676:return Wg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return zg;case 36295:return kg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}var Lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rg(e.type)}},Wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zg(e.type)}},Dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Ua=/(\w+)(\])?(\[|\.)?/g;function Yh(r,t){r.seq.push(t),r.map[t.id]=t}function $g(r,t,e){let n=r.name,i=n.length;for(Ua.lastIndex=0;;){let s=Ua.exec(n),o=Ua.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Yh(e,l===void 0?new Lc(a,r,t):new Wc(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Dc(a),Yh(e,u)),e=u}}}var Cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);$g(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Zh(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Jg=37297,Kg=0;function Qg(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $h=new qt;function jg(r){se._getMatrix($h,se.workingColorSpace,r);let t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(r)){case zo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Jh(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Qg(r.getShaderSource(t),o)}else return i}function tM(r,t){let e=jg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function eM(r,t){let e;switch(t){case Af:e="Linear";break;case Rf:e="Reinhard";break;case Bf:e="Cineon";break;case al:e="ACESFilmic";break;case If:e="AgX";break;case Pf:e="Neutral";break;case Cf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var to=new D;function nM(){se.getLuminanceCoefficients(to);let r=to.x.toFixed(4),t=to.y.toFixed(4),e=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function sM(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rM(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ur(r){return r!==""}function Kh(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(r){return r.replace(oM,cM)}var aM=new Map;function cM(r,t){let e=$t[t];if(e===void 0){let n=aM.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uc(e)}var lM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(r){return r.replace(lM,hM)}function hM(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function tu(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function uM(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===gu?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===of?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function dM(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ps:case Gs:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fM(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Gs&&(t="ENVMAP_MODE_REFRACTION"),t}function pM(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ol:t="ENVMAP_BLENDING_MULTIPLY";break;case Ef:t="ENVMAP_BLENDING_MIX";break;case Tf:t="ENVMAP_BLENDING_ADD";break}return t}function mM(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function gM(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=uM(e),l=dM(e),h=fM(e),u=pM(e),d=mM(e),f=iM(e),g=sM(s),M=i.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),p.length>0&&(p+=`
`)):(m=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),p=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?$t.tonemapping_pars_fragment:"",e.toneMapping!==bi?eM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,tM("linearToOutputTexel",e.outputColorSpace),nM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),o=Uc(o),o=Kh(o,e),o=Qh(o,e),a=Uc(a),a=Kh(a,e),a=Qh(a,e),o=jh(o),a=jh(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=b+m+o,v=b+p+a,G=Zh(i,i.VERTEX_SHADER,w),C=Zh(i,i.FRAGMENT_SHADER,v);i.attachShader(M,G),i.attachShader(M,C),e.index0AttributeName!==void 0?i.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function P(_){if(r.debug.checkShaderErrors){let E=i.getProgramInfoLog(M).trim(),T=i.getShaderInfoLog(G).trim(),I=i.getShaderInfoLog(C).trim(),W=!0,L=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,M,G,C);else{let F=Jh(i,G,"vertex"),U=Jh(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+E+`
`+F+`
`+U)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(T===""||I==="")&&(L=!1);L&&(_.diagnostics={runnable:W,programLog:E,vertexShader:{log:T,prefix:m},fragmentShader:{log:I,prefix:p}})}i.deleteShader(G),i.deleteShader(C),A=new Cs(i,M),x=rM(i,M)}let A;this.getUniforms=function(){return A===void 0&&P(this),A};let x;this.getAttributes=function(){return x===void 0&&P(this),x};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(M,Jg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kg++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=G,this.fragmentShader=C,this}var MM=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fc(t),e.set(t,n)),n}},Fc=class{constructor(t){this.id=MM++,this.code=t,this.usedTimes=0}};function xM(r,t,e,n,i,s,o){let a=new vo,c=new Nc,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,_,E,T){let I=E.fog,W=T.geometry,L=x.isMeshStandardMaterial?E.environment:null,F=(x.isMeshStandardMaterial?e:t).get(x.envMap||L),U=F&&F.mapping===Oo?F.image.height:null,J=g[x.type];x.precision!==null&&(f=i.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,it=et!==void 0?et.length:0,ht=0;W.morphAttributes.position!==void 0&&(ht=1),W.morphAttributes.normal!==void 0&&(ht=2),W.morphAttributes.color!==void 0&&(ht=3);let Wt,j,rt,Et;if(J){let he=Un[J];Wt=he.vertexShader,j=he.fragmentShader}else Wt=x.vertexShader,j=x.fragmentShader,c.update(x),rt=c.getVertexShaderID(x),Et=c.getFragmentShaderID(x);let ft=r.getRenderTarget(),Pt=r.state.buffers.depth.getReversed(),Nt=T.isInstancedMesh===!0,Yt=T.isBatchedMesh===!0,ye=!!x.map,te=!!x.matcap,we=!!F,k=!!x.aoMap,on=!!x.lightMap,V=!!x.bumpMap,tt=!!x.normalMap,st=!!x.displacementMap,St=!!x.emissiveMap,lt=!!x.metalnessMap,B=!!x.roughnessMap,S=x.anisotropy>0,O=x.clearcoat>0,K=x.dispersion>0,$=x.iridescence>0,Z=x.sheen>0,mt=x.transmission>0,ct=S&&!!x.anisotropyMap,ut=O&&!!x.clearcoatMap,Ht=O&&!!x.clearcoatNormalMap,ot=O&&!!x.clearcoatRoughnessMap,bt=$&&!!x.iridescenceMap,Gt=$&&!!x.iridescenceThicknessMap,Ut=Z&&!!x.sheenColorMap,wt=Z&&!!x.sheenRoughnessMap,ne=!!x.specularMap,Zt=!!x.specularColorMap,_e=!!x.specularIntensityMap,N=mt&&!!x.transmissionMap,pt=mt&&!!x.thicknessMap,Q=!!x.gradientMap,nt=!!x.alphaMap,yt=x.alphaTest>0,gt=!!x.alphaHash,Vt=!!x.extensions,Ie=bi;x.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Ie=r.toneMapping);let je={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Wt,fragmentShader:j,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Yt,batchingColor:Yt&&T._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&T.instanceColor!==null,instancingMorph:Nt&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ft===null?r.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Vs,alphaToCoverage:!!x.alphaToCoverage,map:ye,matcap:te,envMap:we,envMapMode:we&&F.mapping,envMapCubeUVHeight:U,aoMap:k,lightMap:on,bumpMap:V,normalMap:tt,displacementMap:d&&st,emissiveMap:St,normalMapObjectSpace:tt&&x.normalMapType===Df,normalMapTangentSpace:tt&&x.normalMapType===Au,metalnessMap:lt,roughnessMap:B,anisotropy:S,anisotropyMap:ct,clearcoat:O,clearcoatMap:ut,clearcoatNormalMap:Ht,clearcoatRoughnessMap:ot,dispersion:K,iridescence:$,iridescenceMap:bt,iridescenceThicknessMap:Gt,sheen:Z,sheenColorMap:Ut,sheenRoughnessMap:wt,specularMap:ne,specularColorMap:Zt,specularIntensityMap:_e,transmission:mt,transmissionMap:N,thicknessMap:pt,gradientMap:Q,opaque:x.transparent===!1&&x.blending===As&&x.alphaToCoverage===!1,alphaMap:nt,alphaTest:yt,alphaHash:gt,combine:x.combine,mapUv:ye&&M(x.map.channel),aoMapUv:k&&M(x.aoMap.channel),lightMapUv:on&&M(x.lightMap.channel),bumpMapUv:V&&M(x.bumpMap.channel),normalMapUv:tt&&M(x.normalMap.channel),displacementMapUv:st&&M(x.displacementMap.channel),emissiveMapUv:St&&M(x.emissiveMap.channel),metalnessMapUv:lt&&M(x.metalnessMap.channel),roughnessMapUv:B&&M(x.roughnessMap.channel),anisotropyMapUv:ct&&M(x.anisotropyMap.channel),clearcoatMapUv:ut&&M(x.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&M(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&M(x.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&M(x.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&M(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&M(x.sheenColorMap.channel),sheenRoughnessMapUv:wt&&M(x.sheenRoughnessMap.channel),specularMapUv:ne&&M(x.specularMap.channel),specularColorMapUv:Zt&&M(x.specularColorMap.channel),specularIntensityMapUv:_e&&M(x.specularIntensityMap.channel),transmissionMapUv:N&&M(x.transmissionMap.channel),thicknessMapUv:pt&&M(x.thicknessMap.channel),alphaMapUv:nt&&M(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(tt||S),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!W.attributes.uv&&(ye||nt),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pt,skinning:T.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ht,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ie,decodeVideoTexture:ye&&x.map.isVideoTexture===!0&&se.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:St&&x.emissiveMap.isVideoTexture===!0&&se.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$e,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function p(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let _ in x.defines)y.push(_),y.push(x.defines[_]);return x.isRawShaderMaterial===!1&&(b(y,x),w(y,x),y.push(r.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function b(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function w(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){let y=g[x.type],_;if(y){let E=Un[y];_=c0.clone(E.uniforms)}else _=x.uniforms;return _}function G(x,y){let _;for(let E=0,T=h.length;E<T;E++){let I=h[E];if(I.cacheKey===y){_=I,++_.usedTimes;break}}return _===void 0&&(_=new gM(r,y,x,s),h.push(_)),_}function C(x){if(--x.usedTimes===0){let y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function P(x){c.remove(x)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:G,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:A}}function yM(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function _M(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function eu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function nu(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,M,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:M,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=M,p.group=m),t++,p}function a(u,d,f,g,M,m){let p=o(u,d,f,g,M,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,g,M,m){let p=o(u,d,f,g,M,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||_M),n.length>1&&n.sort(d||eu),i.length>1&&i.sort(d||eu)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function vM(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new nu,r.set(n,[o])):i>=s.length?(o=new nu,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function bM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ct};break;case"SpotLight":e={position:new D,direction:new D,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function wM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var SM=0;function EM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function TM(r){let t=new bM,e=wM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let i=new D,s=new jt,o=new jt;function a(l){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,M=0,m=0,p=0,b=0,w=0,v=0,G=0,C=0,P=0;l.sort(EM);for(let x=0,y=l.length;x<y;x++){let _=l[x],E=_.color,T=_.intensity,I=_.distance,W=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)h+=E.r*T,u+=E.g*T,d+=E.b*T;else if(_.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(_.sh.coefficients[L],T);P++}else if(_.isDirectionalLight){let L=t.get(_);if(L.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let F=_.shadow,U=e.get(_);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=_.shadow.matrix,b++}n.directional[f]=L,f++}else if(_.isSpotLight){let L=t.get(_);L.position.setFromMatrixPosition(_.matrixWorld),L.color.copy(E).multiplyScalar(T),L.distance=I,L.coneCos=Math.cos(_.angle),L.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),L.decay=_.decay,n.spot[M]=L;let F=_.shadow;if(_.map&&(n.spotLightMap[G]=_.map,G++,F.updateMatrices(_),_.castShadow&&C++),n.spotLightMatrix[M]=F.matrix,_.castShadow){let U=e.get(_);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,n.spotShadow[M]=U,n.spotShadowMap[M]=W,v++}M++}else if(_.isRectAreaLight){let L=t.get(_);L.color.copy(E).multiplyScalar(T),L.halfWidth.set(_.width*.5,0,0),L.halfHeight.set(0,_.height*.5,0),n.rectArea[m]=L,m++}else if(_.isPointLight){let L=t.get(_);if(L.color.copy(_.color).multiplyScalar(_.intensity),L.distance=_.distance,L.decay=_.decay,_.castShadow){let F=_.shadow,U=e.get(_);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,U.shadowCameraNear=F.camera.near,U.shadowCameraFar=F.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=_.shadow.matrix,w++}n.point[g]=L,g++}else if(_.isHemisphereLight){let L=t.get(_);L.skyColor.copy(_.color).multiplyScalar(T),L.groundColor.copy(_.groundColor).multiplyScalar(T),n.hemi[p]=L,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==M||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==w||A.numSpotShadows!==v||A.numSpotMaps!==G||A.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+G-C,n.spotLightMap.length=G,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,A.directionalLength=f,A.pointLength=g,A.spotLength=M,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=w,A.numSpotShadows=v,A.numSpotMaps=G,A.numLightProbes=P,n.version=SM++)}function c(l,h){let u=0,d=0,f=0,g=0,M=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let w=l[p];if(w.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(w.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let v=n.hemi[M];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(m),M++}}}return{setup:a,setupView:c,state:n}}function iu(r){let t=new TM(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function AM(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new iu(r),t.set(i,[a])):s>=o.length?(a=new iu(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Oc=class extends zn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zc=class extends zn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BM=`uniform sampler2D shadow_pass;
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
}`;function CM(r,t,e){let n=new gr,i=new It,s=new It,o=new ge,a=new Oc({depthPacking:Wf}),c=new zc,l={},h=e.maxTextureSize,u={[Si]:sn,[sn]:Si,[$e]:$e},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:RM,fragmentShader:BM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new xt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gu;let p=this.type;this.render=function(C,P,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let x=r.getRenderTarget(),y=r.getActiveCubeFace(),_=r.getActiveMipmapLevel(),E=r.state;E.setBlending(vi),E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let T=p!==jn&&this.type===jn,I=p===jn&&this.type!==jn;for(let W=0,L=C.length;W<L;W++){let F=C[W],U=F.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let J=U.getFrameExtents();if(i.multiply(J),s.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/J.x),i.x=s.x*J.x,U.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/J.y),i.y=s.y*J.y,U.mapSize.y=s.y)),U.map===null||T===!0||I===!0){let it=this.type!==jn?{minFilter:Mn,magFilter:Mn}:{};U.map!==null&&U.map.dispose(),U.map=new si(i.x,i.y,it),U.map.texture.name=F.name+".shadowMap",U.camera.updateProjectionMatrix()}r.setRenderTarget(U.map),r.clear();let et=U.getViewportCount();for(let it=0;it<et;it++){let ht=U.getViewport(it);o.set(s.x*ht.x,s.y*ht.y,s.x*ht.z,s.y*ht.w),E.viewport(o),U.updateMatrices(F,it),n=U.getFrustum(),v(P,A,U.camera,F,this.type)}U.isPointLightShadow!==!0&&this.type===jn&&b(U,A),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(x,y,_)};function b(C,P){let A=t.update(M);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new si(i.x,i.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,r.setRenderTarget(C.mapPass),r.clear(),r.renderBufferDirect(P,null,A,d,M,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,r.setRenderTarget(C.map),r.clear(),r.renderBufferDirect(P,null,A,f,M,null)}function w(C,P,A,x){let y=null,_=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(_!==void 0)y=_;else if(y=A.isPointLight===!0?c:a,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let E=y.uuid,T=P.uuid,I=l[E];I===void 0&&(I={},l[E]=I);let W=I[T];W===void 0&&(W=y.clone(),I[T]=W,P.addEventListener("dispose",G)),y=W}if(y.visible=P.visible,y.wireframe=P.wireframe,x===jn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let E=r.properties.get(y);E.light=A}return y}function v(C,P,A,x,y){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===jn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);let T=t.update(C),I=C.material;if(Array.isArray(I)){let W=T.groups;for(let L=0,F=W.length;L<F;L++){let U=W[L],J=I[U.materialIndex];if(J&&J.visible){let et=w(C,J,x,y);C.onBeforeShadow(r,C,P,A,T,et,U),r.renderBufferDirect(A,null,T,et,C,U),C.onAfterShadow(r,C,P,A,T,et,U)}}}else if(I.visible){let W=w(C,I,x,y);C.onBeforeShadow(r,C,P,A,T,W,null),r.renderBufferDirect(A,null,T,W,C,null),C.onAfterShadow(r,C,P,A,T,W,null)}}let E=C.children;for(let T=0,I=E.length;T<I;T++)v(E[T],P,A,x,y)}function G(C){C.target.removeEventListener("dispose",G);for(let A in l){let x=l[A],y=C.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}var IM={[Va]:Xa,[qa]:$a,[Ya]:Ja,[Is]:Za,[Xa]:Va,[$a]:qa,[Ja]:Ya,[Za]:Is};function PM(r,t){function e(){let N=!1,pt=new ge,Q=null,nt=new ge(0,0,0,0);return{setMask:function(yt){Q!==yt&&!N&&(r.colorMask(yt,yt,yt,yt),Q=yt)},setLocked:function(yt){N=yt},setClear:function(yt,gt,Vt,Ie,je){je===!0&&(yt*=Ie,gt*=Ie,Vt*=Ie),pt.set(yt,gt,Vt,Ie),nt.equals(pt)===!1&&(r.clearColor(yt,gt,Vt,Ie),nt.copy(pt))},reset:function(){N=!1,Q=null,nt.set(-1,0,0,0)}}}function n(){let N=!1,pt=!1,Q=null,nt=null,yt=null;return{setReversed:function(gt){if(pt!==gt){let Vt=t.get("EXT_clip_control");pt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let Ie=yt;yt=null,this.setClear(Ie)}pt=gt},getReversed:function(){return pt},setTest:function(gt){gt?ft(r.DEPTH_TEST):Pt(r.DEPTH_TEST)},setMask:function(gt){Q!==gt&&!N&&(r.depthMask(gt),Q=gt)},setFunc:function(gt){if(pt&&(gt=IM[gt]),nt!==gt){switch(gt){case Va:r.depthFunc(r.NEVER);break;case Xa:r.depthFunc(r.ALWAYS);break;case qa:r.depthFunc(r.LESS);break;case Is:r.depthFunc(r.LEQUAL);break;case Ya:r.depthFunc(r.EQUAL);break;case Za:r.depthFunc(r.GEQUAL);break;case $a:r.depthFunc(r.GREATER);break;case Ja:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}nt=gt}},setLocked:function(gt){N=gt},setClear:function(gt){yt!==gt&&(pt&&(gt=1-gt),r.clearDepth(gt),yt=gt)},reset:function(){N=!1,Q=null,nt=null,yt=null,pt=!1}}}function i(){let N=!1,pt=null,Q=null,nt=null,yt=null,gt=null,Vt=null,Ie=null,je=null;return{setTest:function(he){N||(he?ft(r.STENCIL_TEST):Pt(r.STENCIL_TEST))},setMask:function(he){pt!==he&&!N&&(r.stencilMask(he),pt=he)},setFunc:function(he,Tn,Vn){(Q!==he||nt!==Tn||yt!==Vn)&&(r.stencilFunc(he,Tn,Vn),Q=he,nt=Tn,yt=Vn)},setOp:function(he,Tn,Vn){(gt!==he||Vt!==Tn||Ie!==Vn)&&(r.stencilOp(he,Tn,Vn),gt=he,Vt=Tn,Ie=Vn)},setLocked:function(he){N=he},setClear:function(he){je!==he&&(r.clearStencil(he),je=he)},reset:function(){N=!1,pt=null,Q=null,nt=null,yt=null,gt=null,Vt=null,Ie=null,je=null}}}let s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,M=!1,m=null,p=null,b=null,w=null,v=null,G=null,C=null,P=new Ct(0,0,0),A=0,x=!1,y=null,_=null,E=null,T=null,I=null,W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,F=0,U=r.getParameter(r.VERSION);U.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=F>=1):U.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=F>=2);let J=null,et={},it=r.getParameter(r.SCISSOR_BOX),ht=r.getParameter(r.VIEWPORT),Wt=new ge().fromArray(it),j=new ge().fromArray(ht);function rt(N,pt,Q,nt){let yt=new Uint8Array(4),gt=r.createTexture();r.bindTexture(N,gt),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Vt=0;Vt<Q;Vt++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(pt,0,r.RGBA,1,1,nt,0,r.RGBA,r.UNSIGNED_BYTE,yt):r.texImage2D(pt+Vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,yt);return gt}let Et={};Et[r.TEXTURE_2D]=rt(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=rt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=rt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=rt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(r.DEPTH_TEST),o.setFunc(Is),V(!1),tt(ah),ft(r.CULL_FACE),k(vi);function ft(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function Pt(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Nt(N,pt){return u[N]!==pt?(r.bindFramebuffer(N,pt),u[N]=pt,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=pt),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=pt),!0):!1}function Yt(N,pt){let Q=f,nt=!1;if(N){Q=d.get(pt),Q===void 0&&(Q=[],d.set(pt,Q));let yt=N.textures;if(Q.length!==yt.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let gt=0,Vt=yt.length;gt<Vt;gt++)Q[gt]=r.COLOR_ATTACHMENT0+gt;Q.length=yt.length,nt=!0}}else Q[0]!==r.BACK&&(Q[0]=r.BACK,nt=!0);nt&&r.drawBuffers(Q)}function ye(N){return g!==N?(r.useProgram(N),g=N,!0):!1}let te={[Vi]:r.FUNC_ADD,[cf]:r.FUNC_SUBTRACT,[lf]:r.FUNC_REVERSE_SUBTRACT};te[hf]=r.MIN,te[uf]=r.MAX;let we={[df]:r.ZERO,[ff]:r.ONE,[pf]:r.SRC_COLOR,[ka]:r.SRC_ALPHA,[_f]:r.SRC_ALPHA_SATURATE,[xf]:r.DST_COLOR,[gf]:r.DST_ALPHA,[mf]:r.ONE_MINUS_SRC_COLOR,[Ha]:r.ONE_MINUS_SRC_ALPHA,[yf]:r.ONE_MINUS_DST_COLOR,[Mf]:r.ONE_MINUS_DST_ALPHA,[vf]:r.CONSTANT_COLOR,[bf]:r.ONE_MINUS_CONSTANT_COLOR,[wf]:r.CONSTANT_ALPHA,[Sf]:r.ONE_MINUS_CONSTANT_ALPHA};function k(N,pt,Q,nt,yt,gt,Vt,Ie,je,he){if(N===vi){M===!0&&(Pt(r.BLEND),M=!1);return}if(M===!1&&(ft(r.BLEND),M=!0),N!==af){if(N!==m||he!==x){if((p!==Vi||v!==Vi)&&(r.blendEquation(r.FUNC_ADD),p=Vi,v=Vi),he)switch(N){case As:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case We:r.blendFunc(r.ONE,r.ONE);break;case ch:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case lh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case As:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case We:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case ch:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case lh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,w=null,G=null,C=null,P.set(0,0,0),A=0,m=N,x=he}return}yt=yt||pt,gt=gt||Q,Vt=Vt||nt,(pt!==p||yt!==v)&&(r.blendEquationSeparate(te[pt],te[yt]),p=pt,v=yt),(Q!==b||nt!==w||gt!==G||Vt!==C)&&(r.blendFuncSeparate(we[Q],we[nt],we[gt],we[Vt]),b=Q,w=nt,G=gt,C=Vt),(Ie.equals(P)===!1||je!==A)&&(r.blendColor(Ie.r,Ie.g,Ie.b,je),P.copy(Ie),A=je),m=N,x=!1}function on(N,pt){N.side===$e?Pt(r.CULL_FACE):ft(r.CULL_FACE);let Q=N.side===sn;pt&&(Q=!Q),V(Q),N.blending===As&&N.transparent===!1?k(vi):k(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let nt=N.stencilWrite;a.setTest(nt),nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),St(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ft(r.SAMPLE_ALPHA_TO_COVERAGE):Pt(r.SAMPLE_ALPHA_TO_COVERAGE)}function V(N){y!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),y=N)}function tt(N){N!==sf?(ft(r.CULL_FACE),N!==_&&(N===ah?r.cullFace(r.BACK):N===rf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Pt(r.CULL_FACE),_=N}function st(N){N!==E&&(L&&r.lineWidth(N),E=N)}function St(N,pt,Q){N?(ft(r.POLYGON_OFFSET_FILL),(T!==pt||I!==Q)&&(r.polygonOffset(pt,Q),T=pt,I=Q)):Pt(r.POLYGON_OFFSET_FILL)}function lt(N){N?ft(r.SCISSOR_TEST):Pt(r.SCISSOR_TEST)}function B(N){N===void 0&&(N=r.TEXTURE0+W-1),J!==N&&(r.activeTexture(N),J=N)}function S(N,pt,Q){Q===void 0&&(J===null?Q=r.TEXTURE0+W-1:Q=J);let nt=et[Q];nt===void 0&&(nt={type:void 0,texture:void 0},et[Q]=nt),(nt.type!==N||nt.texture!==pt)&&(J!==Q&&(r.activeTexture(Q),J=Q),r.bindTexture(N,pt||Et[N]),nt.type=N,nt.texture=pt)}function O(){let N=et[J];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function K(){try{r.compressedTexImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{r.compressedTexImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{r.texSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{r.texSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(){try{r.texStorage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{r.texStorage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{r.texImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Gt(){try{r.texImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(N){Wt.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),Wt.copy(N))}function wt(N){j.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),j.copy(N))}function ne(N,pt){let Q=l.get(pt);Q===void 0&&(Q=new WeakMap,l.set(pt,Q));let nt=Q.get(N);nt===void 0&&(nt=r.getUniformBlockIndex(pt,N.name),Q.set(N,nt))}function Zt(N,pt){let nt=l.get(pt).get(N);c.get(pt)!==nt&&(r.uniformBlockBinding(pt,nt,N.__bindingPointIndex),c.set(pt,nt))}function _e(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},J=null,et={},u={},d=new WeakMap,f=[],g=null,M=!1,m=null,p=null,b=null,w=null,v=null,G=null,C=null,P=new Ct(0,0,0),A=0,x=!1,y=null,_=null,E=null,T=null,I=null,Wt.set(0,0,r.canvas.width,r.canvas.height),j.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ft,disable:Pt,bindFramebuffer:Nt,drawBuffers:Yt,useProgram:ye,setBlending:k,setMaterial:on,setFlipSided:V,setCullFace:tt,setLineWidth:st,setPolygonOffset:St,setScissorTest:lt,activeTexture:B,bindTexture:S,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:$,texImage2D:bt,texImage3D:Gt,updateUBOMapping:ne,uniformBlockBinding:Zt,texStorage2D:Ht,texStorage3D:ot,texSubImage2D:Z,texSubImage3D:mt,compressedTexSubImage2D:ct,compressedTexSubImage3D:ut,scissor:Ut,viewport:wt,reset:_e}}function su(r,t,e,n){let i=GM(n);switch(e){case vu:return r*t;case wu:return r*t;case Su:return r*t*2;case ul:return r*t/i.components*i.byteLength;case dl:return r*t/i.components*i.byteLength;case Eu:return r*t*2/i.components*i.byteLength;case fl:return r*t*2/i.components*i.byteLength;case bu:return r*t*3/i.components*i.byteLength;case Pn:return r*t*4/i.components*i.byteLength;case pl:return r*t*4/i.components*i.byteLength;case ho:case uo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(r,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(r,8)*Math.max(t,8)/2;case sc:case rc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case oc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case dc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case mc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case xc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case mo:case vc:case bc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Tu:case wc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Sc:case Ec:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function GM(r){switch(r){case ii:case xu:return{byteLength:1,components:1};case pr:case yu:case br:return{byteLength:2,components:1};case ll:case hl:return{byteLength:2,components:4};case Zi:case cl:case On:return{byteLength:4,components:1};case _u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function LM(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,S){return f?new OffscreenCanvas(B,S):xo("canvas")}function M(B,S,O){let K=1,$=lt(B);if(($.width>O||$.height>O)&&(K=O/Math.max($.width,$.height)),K<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Z=Math.floor(K*$.width),mt=Math.floor(K*$.height);u===void 0&&(u=g(Z,mt));let ct=S?g(Z,mt):u;return ct.width=Z,ct.height=mt,ct.getContext("2d").drawImage(B,0,0,Z,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Z+"x"+mt+")."),ct}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),B;return B}function m(B){return B.generateMipmaps}function p(B){r.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?r.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(B,S,O,K,$=!1){if(B!==null){if(r[B]!==void 0)return r[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Z=S;if(S===r.RED&&(O===r.FLOAT&&(Z=r.R32F),O===r.HALF_FLOAT&&(Z=r.R16F),O===r.UNSIGNED_BYTE&&(Z=r.R8)),S===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(Z=r.R8UI),O===r.UNSIGNED_SHORT&&(Z=r.R16UI),O===r.UNSIGNED_INT&&(Z=r.R32UI),O===r.BYTE&&(Z=r.R8I),O===r.SHORT&&(Z=r.R16I),O===r.INT&&(Z=r.R32I)),S===r.RG&&(O===r.FLOAT&&(Z=r.RG32F),O===r.HALF_FLOAT&&(Z=r.RG16F),O===r.UNSIGNED_BYTE&&(Z=r.RG8)),S===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(Z=r.RG8UI),O===r.UNSIGNED_SHORT&&(Z=r.RG16UI),O===r.UNSIGNED_INT&&(Z=r.RG32UI),O===r.BYTE&&(Z=r.RG8I),O===r.SHORT&&(Z=r.RG16I),O===r.INT&&(Z=r.RG32I)),S===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),O===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),O===r.UNSIGNED_INT&&(Z=r.RGB32UI),O===r.BYTE&&(Z=r.RGB8I),O===r.SHORT&&(Z=r.RGB16I),O===r.INT&&(Z=r.RGB32I)),S===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),O===r.UNSIGNED_INT&&(Z=r.RGBA32UI),O===r.BYTE&&(Z=r.RGBA8I),O===r.SHORT&&(Z=r.RGBA16I),O===r.INT&&(Z=r.RGBA32I)),S===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),S===r.RGBA){let mt=$?zo:se.getTransfer(K);O===r.FLOAT&&(Z=r.RGBA32F),O===r.HALF_FLOAT&&(Z=r.RGBA16F),O===r.UNSIGNED_BYTE&&(Z=mt===pe?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(B,S){let O;return B?S===null||S===Zi||S===Ls?O=r.DEPTH24_STENCIL8:S===On?O=r.DEPTH32F_STENCIL8:S===pr&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zi||S===Ls?O=r.DEPTH_COMPONENT24:S===On?O=r.DEPTH_COMPONENT32F:S===pr&&(O=r.DEPTH_COMPONENT16),O}function G(B,S){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==Mn&&B.minFilter!==Fn?Math.log2(Math.max(S.width,S.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?S.mipmaps.length:1}function C(B){let S=B.target;S.removeEventListener("dispose",C),A(S),S.isVideoTexture&&h.delete(S)}function P(B){let S=B.target;S.removeEventListener("dispose",P),y(S)}function A(B){let S=n.get(B);if(S.__webglInit===void 0)return;let O=B.source,K=d.get(O);if(K){let $=K[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&x(B),Object.keys(K).length===0&&d.delete(O)}n.remove(B)}function x(B){let S=n.get(B);r.deleteTexture(S.__webglTexture);let O=B.source,K=d.get(O);delete K[S.__cacheKey],o.memory.textures--}function y(B){let S=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let $=0;$<S.__webglFramebuffer[K].length;$++)r.deleteFramebuffer(S.__webglFramebuffer[K][$]);else r.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)r.deleteFramebuffer(S.__webglFramebuffer[K]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let O=B.textures;for(let K=0,$=O.length;K<$;K++){let Z=n.get(O[K]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(O[K])}n.remove(B)}let _=0;function E(){_=0}function T(){let B=_;return B>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),_+=1,B}function I(B){let S=[];return S.push(B.wrapS),S.push(B.wrapT),S.push(B.wrapR||0),S.push(B.magFilter),S.push(B.minFilter),S.push(B.anisotropy),S.push(B.internalFormat),S.push(B.format),S.push(B.type),S.push(B.generateMipmaps),S.push(B.premultiplyAlpha),S.push(B.flipY),S.push(B.unpackAlignment),S.push(B.colorSpace),S.join()}function W(B,S){let O=n.get(B);if(B.isVideoTexture&&st(B),B.isRenderTargetTexture===!1&&B.version>0&&O.__version!==B.version){let K=B.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,B,S);return}}e.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+S)}function L(B,S){let O=n.get(B);if(B.version>0&&O.__version!==B.version){j(O,B,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+S)}function F(B,S){let O=n.get(B);if(B.version>0&&O.__version!==B.version){j(O,B,S);return}e.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+S)}function U(B,S){let O=n.get(B);if(B.version>0&&O.__version!==B.version){rt(O,B,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+S)}let J={[fr]:r.REPEAT,[qi]:r.CLAMP_TO_EDGE,[ja]:r.MIRRORED_REPEAT},et={[Mn]:r.NEAREST,[Gf]:r.NEAREST_MIPMAP_NEAREST,[Lr]:r.NEAREST_MIPMAP_LINEAR,[Fn]:r.LINEAR,[ca]:r.LINEAR_MIPMAP_NEAREST,[Yi]:r.LINEAR_MIPMAP_LINEAR},it={[Uf]:r.NEVER,[Hf]:r.ALWAYS,[Nf]:r.LESS,[Ru]:r.LEQUAL,[Ff]:r.EQUAL,[kf]:r.GEQUAL,[Of]:r.GREATER,[zf]:r.NOTEQUAL};function ht(B,S){if(S.type===On&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Fn||S.magFilter===ca||S.magFilter===Lr||S.magFilter===Yi||S.minFilter===Fn||S.minFilter===ca||S.minFilter===Lr||S.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(B,r.TEXTURE_WRAP_S,J[S.wrapS]),r.texParameteri(B,r.TEXTURE_WRAP_T,J[S.wrapT]),(B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY)&&r.texParameteri(B,r.TEXTURE_WRAP_R,J[S.wrapR]),r.texParameteri(B,r.TEXTURE_MAG_FILTER,et[S.magFilter]),r.texParameteri(B,r.TEXTURE_MIN_FILTER,et[S.minFilter]),S.compareFunction&&(r.texParameteri(B,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(B,r.TEXTURE_COMPARE_FUNC,it[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Mn||S.minFilter!==Lr&&S.minFilter!==Yi||S.type===On&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");r.texParameterf(B,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Wt(B,S){let O=!1;B.__webglInit===void 0&&(B.__webglInit=!0,S.addEventListener("dispose",C));let K=S.source,$=d.get(K);$===void 0&&($={},d.set(K,$));let Z=I(S);if(Z!==B.__cacheKey){$[Z]===void 0&&($[Z]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,O=!0),$[Z].usedTimes++;let mt=$[B.__cacheKey];mt!==void 0&&($[B.__cacheKey].usedTimes--,mt.usedTimes===0&&x(S)),B.__cacheKey=Z,B.__webglTexture=$[Z].texture}return O}function j(B,S,O){let K=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=r.TEXTURE_3D);let $=Wt(B,S),Z=S.source;e.bindTexture(K,B.__webglTexture,r.TEXTURE0+O);let mt=n.get(Z);if(Z.version!==mt.__version||$===!0){e.activeTexture(r.TEXTURE0+O);let ct=se.getPrimaries(se.workingColorSpace),ut=S.colorSpace===yi?null:se.getPrimaries(S.colorSpace),Ht=S.colorSpace===yi||ct===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let ot=M(S.image,!1,i.maxTextureSize);ot=St(S,ot);let bt=s.convert(S.format,S.colorSpace),Gt=s.convert(S.type),Ut=w(S.internalFormat,bt,Gt,S.colorSpace,S.isVideoTexture);ht(K,S);let wt,ne=S.mipmaps,Zt=S.isVideoTexture!==!0,_e=mt.__version===void 0||$===!0,N=Z.dataReady,pt=G(S,ot);if(S.isDepthTexture)Ut=v(S.format===Ws,S.type),_e&&(Zt?e.texStorage2D(r.TEXTURE_2D,1,Ut,ot.width,ot.height):e.texImage2D(r.TEXTURE_2D,0,Ut,ot.width,ot.height,0,bt,Gt,null));else if(S.isDataTexture)if(ne.length>0){Zt&&_e&&e.texStorage2D(r.TEXTURE_2D,pt,Ut,ne[0].width,ne[0].height);for(let Q=0,nt=ne.length;Q<nt;Q++)wt=ne[Q],Zt?N&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,wt.width,wt.height,bt,Gt,wt.data):e.texImage2D(r.TEXTURE_2D,Q,Ut,wt.width,wt.height,0,bt,Gt,wt.data);S.generateMipmaps=!1}else Zt?(_e&&e.texStorage2D(r.TEXTURE_2D,pt,Ut,ot.width,ot.height),N&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ot.width,ot.height,bt,Gt,ot.data)):e.texImage2D(r.TEXTURE_2D,0,Ut,ot.width,ot.height,0,bt,Gt,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Zt&&_e&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,Ut,ne[0].width,ne[0].height,ot.depth);for(let Q=0,nt=ne.length;Q<nt;Q++)if(wt=ne[Q],S.format!==Pn)if(bt!==null)if(Zt){if(N)if(S.layerUpdates.size>0){let yt=su(wt.width,wt.height,S.format,S.type);for(let gt of S.layerUpdates){let Vt=wt.data.subarray(gt*yt/wt.data.BYTES_PER_ELEMENT,(gt+1)*yt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,gt,wt.width,wt.height,1,bt,Vt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,wt.width,wt.height,ot.depth,bt,wt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,Ut,wt.width,wt.height,ot.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?N&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,wt.width,wt.height,ot.depth,bt,Gt,wt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Q,Ut,wt.width,wt.height,ot.depth,0,bt,Gt,wt.data)}else{Zt&&_e&&e.texStorage2D(r.TEXTURE_2D,pt,Ut,ne[0].width,ne[0].height);for(let Q=0,nt=ne.length;Q<nt;Q++)wt=ne[Q],S.format!==Pn?bt!==null?Zt?N&&e.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,wt.width,wt.height,bt,wt.data):e.compressedTexImage2D(r.TEXTURE_2D,Q,Ut,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?N&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,wt.width,wt.height,bt,Gt,wt.data):e.texImage2D(r.TEXTURE_2D,Q,Ut,wt.width,wt.height,0,bt,Gt,wt.data)}else if(S.isDataArrayTexture)if(Zt){if(_e&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,Ut,ot.width,ot.height,ot.depth),N)if(S.layerUpdates.size>0){let Q=su(ot.width,ot.height,S.format,S.type);for(let nt of S.layerUpdates){let yt=ot.data.subarray(nt*Q/ot.data.BYTES_PER_ELEMENT,(nt+1)*Q/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,nt,ot.width,ot.height,1,bt,Gt,yt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,bt,Gt,ot.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ut,ot.width,ot.height,ot.depth,0,bt,Gt,ot.data);else if(S.isData3DTexture)Zt?(_e&&e.texStorage3D(r.TEXTURE_3D,pt,Ut,ot.width,ot.height,ot.depth),N&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,bt,Gt,ot.data)):e.texImage3D(r.TEXTURE_3D,0,Ut,ot.width,ot.height,ot.depth,0,bt,Gt,ot.data);else if(S.isFramebufferTexture){if(_e)if(Zt)e.texStorage2D(r.TEXTURE_2D,pt,Ut,ot.width,ot.height);else{let Q=ot.width,nt=ot.height;for(let yt=0;yt<pt;yt++)e.texImage2D(r.TEXTURE_2D,yt,Ut,Q,nt,0,bt,Gt,null),Q>>=1,nt>>=1}}else if(ne.length>0){if(Zt&&_e){let Q=lt(ne[0]);e.texStorage2D(r.TEXTURE_2D,pt,Ut,Q.width,Q.height)}for(let Q=0,nt=ne.length;Q<nt;Q++)wt=ne[Q],Zt?N&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,bt,Gt,wt):e.texImage2D(r.TEXTURE_2D,Q,Ut,bt,Gt,wt);S.generateMipmaps=!1}else if(Zt){if(_e){let Q=lt(ot);e.texStorage2D(r.TEXTURE_2D,pt,Ut,Q.width,Q.height)}N&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,bt,Gt,ot)}else e.texImage2D(r.TEXTURE_2D,0,Ut,bt,Gt,ot);m(S)&&p(K),mt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version}function rt(B,S,O){if(S.image.length!==6)return;let K=Wt(B,S),$=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+O);let Z=n.get($);if($.version!==Z.__version||K===!0){e.activeTexture(r.TEXTURE0+O);let mt=se.getPrimaries(se.workingColorSpace),ct=S.colorSpace===yi?null:se.getPrimaries(S.colorSpace),ut=S.colorSpace===yi||mt===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Ht=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,bt=[];for(let nt=0;nt<6;nt++)!Ht&&!ot?bt[nt]=M(S.image[nt],!0,i.maxCubemapSize):bt[nt]=ot?S.image[nt].image:S.image[nt],bt[nt]=St(S,bt[nt]);let Gt=bt[0],Ut=s.convert(S.format,S.colorSpace),wt=s.convert(S.type),ne=w(S.internalFormat,Ut,wt,S.colorSpace),Zt=S.isVideoTexture!==!0,_e=Z.__version===void 0||K===!0,N=$.dataReady,pt=G(S,Gt);ht(r.TEXTURE_CUBE_MAP,S);let Q;if(Ht){Zt&&_e&&e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,ne,Gt.width,Gt.height);for(let nt=0;nt<6;nt++){Q=bt[nt].mipmaps;for(let yt=0;yt<Q.length;yt++){let gt=Q[yt];S.format!==Pn?Ut!==null?Zt?N&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,0,0,gt.width,gt.height,Ut,gt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,ne,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,0,0,gt.width,gt.height,Ut,wt,gt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,ne,gt.width,gt.height,0,Ut,wt,gt.data)}}}else{if(Q=S.mipmaps,Zt&&_e){Q.length>0&&pt++;let nt=lt(bt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,ne,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ot){Zt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,bt[nt].width,bt[nt].height,Ut,wt,bt[nt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ne,bt[nt].width,bt[nt].height,0,Ut,wt,bt[nt].data);for(let yt=0;yt<Q.length;yt++){let Vt=Q[yt].image[nt].image;Zt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,0,0,Vt.width,Vt.height,Ut,wt,Vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,ne,Vt.width,Vt.height,0,Ut,wt,Vt.data)}}else{Zt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ut,wt,bt[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ne,Ut,wt,bt[nt]);for(let yt=0;yt<Q.length;yt++){let gt=Q[yt];Zt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,0,0,Ut,wt,gt.image[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,ne,Ut,wt,gt.image[nt])}}}m(S)&&p(r.TEXTURE_CUBE_MAP),Z.__version=$.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version}function Et(B,S,O,K,$,Z){let mt=s.convert(O.format,O.colorSpace),ct=s.convert(O.type),ut=w(O.internalFormat,mt,ct,O.colorSpace),Ht=n.get(S),ot=n.get(O);if(ot.__renderTarget=S,!Ht.__hasExternalTextures){let bt=Math.max(1,S.width>>Z),Gt=Math.max(1,S.height>>Z);$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?e.texImage3D($,Z,ut,bt,Gt,S.depth,0,mt,ct,null):e.texImage2D($,Z,ut,bt,Gt,0,mt,ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,B),tt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,$,ot.__webglTexture,0,V(S)):($===r.TEXTURE_2D||$>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,$,ot.__webglTexture,Z),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ft(B,S,O){if(r.bindRenderbuffer(r.RENDERBUFFER,B),S.depthBuffer){let K=S.depthTexture,$=K&&K.isDepthTexture?K.type:null,Z=v(S.stencilBuffer,$),mt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=V(S);tt(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ct,Z,S.width,S.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,Z,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Z,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,mt,r.RENDERBUFFER,B)}else{let K=S.textures;for(let $=0;$<K.length;$++){let Z=K[$],mt=s.convert(Z.format,Z.colorSpace),ct=s.convert(Z.type),ut=w(Z.internalFormat,mt,ct,Z.colorSpace),Ht=V(S);O&&tt(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ht,ut,S.width,S.height):tt(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ht,ut,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,ut,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Pt(B,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,B),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);let $=K.__webglTexture,Z=V(S);if(S.depthTexture.format===Rs)tt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,$,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,$,0);else if(S.depthTexture.format===Ws)tt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,$,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Nt(B){let S=n.get(B),O=B.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==B.depthTexture){let K=B.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",$)};K.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=K}if(B.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Pt(S.__webglFramebuffer,B)}else if(O){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=r.createRenderbuffer(),ft(S.__webglDepthbuffer[K],B,!1);else{let $=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ft(S.__webglDepthbuffer,B,!1);else{let K=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,$)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Yt(B,S,O){let K=n.get(B);S!==void 0&&Et(K.__webglFramebuffer,B,B.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&Nt(B)}function ye(B){let S=B.texture,O=n.get(B),K=n.get(S);B.addEventListener("dispose",P);let $=B.textures,Z=B.isWebGLCubeRenderTarget===!0,mt=$.length>1;if(mt||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=S.version,o.memory.textures++),Z){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let ut=0;ut<S.mipmaps.length;ut++)O.__webglFramebuffer[ct][ut]=r.createFramebuffer()}else O.__webglFramebuffer[ct]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)O.__webglFramebuffer[ct]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(mt)for(let ct=0,ut=$.length;ct<ut;ct++){let Ht=n.get($[ct]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=r.createTexture(),o.memory.textures++)}if(B.samples>0&&tt(B)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ct=0;ct<$.length;ct++){let ut=$[ct];O.__webglColorRenderbuffer[ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[ct]);let Ht=s.convert(ut.format,ut.colorSpace),ot=s.convert(ut.type),bt=w(ut.internalFormat,Ht,ot,ut.colorSpace,B.isXRRenderTarget===!0),Gt=V(B);r.renderbufferStorageMultisample(r.RENDERBUFFER,Gt,bt,B.width,B.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,O.__webglColorRenderbuffer[ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),B.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),ft(O.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Z){e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),ht(r.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)Et(O.__webglFramebuffer[ct][ut],B,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ut);else Et(O.__webglFramebuffer[ct],B,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let ct=0,ut=$.length;ct<ut;ct++){let Ht=$[ct],ot=n.get(Ht);e.bindTexture(r.TEXTURE_2D,ot.__webglTexture),ht(r.TEXTURE_2D,Ht),Et(O.__webglFramebuffer,B,Ht,r.COLOR_ATTACHMENT0+ct,r.TEXTURE_2D,0),m(Ht)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ct=r.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ct=B.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),ht(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)Et(O.__webglFramebuffer[ut],B,S,r.COLOR_ATTACHMENT0,ct,ut);else Et(O.__webglFramebuffer,B,S,r.COLOR_ATTACHMENT0,ct,0);m(S)&&p(ct),e.unbindTexture()}B.depthBuffer&&Nt(B)}function te(B){let S=B.textures;for(let O=0,K=S.length;O<K;O++){let $=S[O];if(m($)){let Z=b(B),mt=n.get($).__webglTexture;e.bindTexture(Z,mt),p(Z),e.unbindTexture()}}}let we=[],k=[];function on(B){if(B.samples>0){if(tt(B)===!1){let S=B.textures,O=B.width,K=B.height,$=r.COLOR_BUFFER_BIT,Z=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=n.get(B),ct=S.length>1;if(ct)for(let ut=0;ut<S.length;ut++)e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ut=0;ut<S.length;ut++){if(B.resolveDepthBuffer&&(B.depthBuffer&&($|=r.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&($|=r.STENCIL_BUFFER_BIT)),ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,mt.__webglColorRenderbuffer[ut]);let Ht=n.get(S[ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ht,0)}r.blitFramebuffer(0,0,O,K,0,0,O,K,$,r.NEAREST),c===!0&&(we.length=0,k.length=0,we.push(r.COLOR_ATTACHMENT0+ut),B.depthBuffer&&B.resolveDepthBuffer===!1&&(we.push(Z),k.push(Z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,k)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ct)for(let ut=0;ut<S.length;ut++){e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,mt.__webglColorRenderbuffer[ut]);let Ht=n.get(S[ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,Ht,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let S=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function V(B){return Math.min(i.maxSamples,B.samples)}function tt(B){let S=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function st(B){let S=o.render.frame;h.get(B)!==S&&(h.set(B,S),B.update())}function St(B,S){let O=B.colorSpace,K=B.format,$=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||O!==Vs&&O!==yi&&(se.getTransfer(O)===pe?(K!==Pn||$!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function lt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=E,this.setTexture2D=W,this.setTexture2DArray=L,this.setTexture3D=F,this.setTextureCube=U,this.rebindTextures=Yt,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=on,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=tt}function WM(r,t){function e(n,i=yi){let s,o=se.getTransfer(i);if(n===ii)return r.UNSIGNED_BYTE;if(n===ll)return r.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return r.BYTE;if(n===yu)return r.SHORT;if(n===pr)return r.UNSIGNED_SHORT;if(n===cl)return r.INT;if(n===Zi)return r.UNSIGNED_INT;if(n===On)return r.FLOAT;if(n===br)return r.HALF_FLOAT;if(n===vu)return r.ALPHA;if(n===bu)return r.RGB;if(n===Pn)return r.RGBA;if(n===wu)return r.LUMINANCE;if(n===Su)return r.LUMINANCE_ALPHA;if(n===Rs)return r.DEPTH_COMPONENT;if(n===Ws)return r.DEPTH_STENCIL;if(n===ul)return r.RED;if(n===dl)return r.RED_INTEGER;if(n===Eu)return r.RG;if(n===fl)return r.RG_INTEGER;if(n===pl)return r.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ho)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ho)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===ec||n===nc||n===ic)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===tc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===oc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===sc||n===rc)return o===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===oc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ac||n===cc||n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===Mc||n===xc||n===yc||n===_c)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ac)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===vc||n===bc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===mo)return o===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tu||n===wc||n===Sc||n===Ec)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===mo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var kc=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Me=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},DM={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),p=this._getHandJoint(l,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(DM)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},UM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NM=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new fn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:UM,fragmentShader:NM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new Pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends Ei{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,M=new Hc,m=e.getContextAttributes(),p=null,b=null,w=[],v=[],G=new It,C=null,P=new Ze;P.viewport=new ge;let A=new Ze;A.viewport=new ge;let x=[P,A],y=new kc,_=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=w[j];return rt===void 0&&(rt=new dr,w[j]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=w[j];return rt===void 0&&(rt=new dr,w[j]=rt),rt.getGripSpace()},this.getHand=function(j){let rt=w[j];return rt===void 0&&(rt=new dr,w[j]=rt),rt.getHandSpace()};function T(j){let rt=v.indexOf(j.inputSource);if(rt===-1)return;let Et=w[rt];Et!==void 0&&(Et.update(j.inputSource,j.frame,l||o),Et.dispatchEvent({type:j.type,data:j.inputSource}))}function I(){i.removeEventListener("select",T),i.removeEventListener("selectstart",T),i.removeEventListener("selectend",T),i.removeEventListener("squeeze",T),i.removeEventListener("squeezestart",T),i.removeEventListener("squeezeend",T),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",W);for(let j=0;j<w.length;j++){let rt=v[j];rt!==null&&(v[j]=null,w[j].disconnect(rt))}_=null,E=null,M.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,b=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(G.width,G.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",T),i.addEventListener("selectstart",T),i.addEventListener("selectend",T),i.addEventListener("squeeze",T),i.addEventListener("squeezestart",T),i.addEventListener("squeezeend",T),i.addEventListener("end",I),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(G),i.renderState.layers===void 0){let rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new si(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,Et=null,ft=null;m.depth&&(ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?Ws:Rs,Et=m.stencil?Ls:Zi);let Pt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Pt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new si(d.textureWidth,d.textureHeight,{format:Pn,type:ii,depthTexture:new Ro(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Wt.setContext(i),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function W(j){for(let rt=0;rt<j.removed.length;rt++){let Et=j.removed[rt],ft=v.indexOf(Et);ft>=0&&(v[ft]=null,w[ft].disconnect(Et))}for(let rt=0;rt<j.added.length;rt++){let Et=j.added[rt],ft=v.indexOf(Et);if(ft===-1){for(let Nt=0;Nt<w.length;Nt++)if(Nt>=v.length){v.push(Et),ft=Nt;break}else if(v[Nt]===null){v[Nt]=Et,ft=Nt;break}if(ft===-1)break}let Pt=w[ft];Pt&&Pt.connect(Et)}}let L=new D,F=new D;function U(j,rt,Et){L.setFromMatrixPosition(rt.matrixWorld),F.setFromMatrixPosition(Et.matrixWorld);let ft=L.distanceTo(F),Pt=rt.projectionMatrix.elements,Nt=Et.projectionMatrix.elements,Yt=Pt[14]/(Pt[10]-1),ye=Pt[14]/(Pt[10]+1),te=(Pt[9]+1)/Pt[5],we=(Pt[9]-1)/Pt[5],k=(Pt[8]-1)/Pt[0],on=(Nt[8]+1)/Nt[0],V=Yt*k,tt=Yt*on,st=ft/(-k+on),St=st*-k;if(rt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(St),j.translateZ(st),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Pt[10]===-1)j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let lt=Yt+st,B=ye+st,S=V-St,O=tt+(ft-St),K=te*ye/B*lt,$=we*ye/B*lt;j.projectionMatrix.makePerspective(S,O,K,$,lt,B),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function J(j,rt){rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let rt=j.near,Et=j.far;M.texture!==null&&(M.depthNear>0&&(rt=M.depthNear),M.depthFar>0&&(Et=M.depthFar)),y.near=A.near=P.near=rt,y.far=A.far=P.far=Et,(_!==y.near||E!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),_=y.near,E=y.far),P.layers.mask=j.layers.mask|2,A.layers.mask=j.layers.mask|4,y.layers.mask=P.layers.mask|A.layers.mask;let ft=j.parent,Pt=y.cameras;J(y,ft);for(let Nt=0;Nt<Pt.length;Nt++)J(Pt[Nt],ft);Pt.length===2?U(y,P,A):y.projectionMatrix.copy(P.projectionMatrix),et(j,y,ft)};function et(j,rt,Et){Et===null?j.matrix.copy(rt.matrixWorld):(j.matrix.copy(Et.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Rc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let it=null;function ht(j,rt){if(h=rt.getViewerPose(l||o),g=rt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let ft=!1;Et.length!==y.cameras.length&&(y.cameras.length=0,ft=!0);for(let Nt=0;Nt<Et.length;Nt++){let Yt=Et[Nt],ye=null;if(f!==null)ye=f.getViewport(Yt);else{let we=u.getViewSubImage(d,Yt);ye=we.viewport,Nt===0&&(t.setRenderTargetTextures(b,we.colorTexture,d.ignoreDepthValues?void 0:we.depthStencilTexture),t.setRenderTarget(b))}let te=x[Nt];te===void 0&&(te=new Ze,te.layers.enable(Nt),te.viewport=new ge,x[Nt]=te),te.matrix.fromArray(Yt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Yt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ye.x,ye.y,ye.width,ye.height),Nt===0&&(y.matrix.copy(te.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ft===!0&&y.cameras.push(te)}let Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){let Nt=u.getDepthInformation(Et[0]);Nt&&Nt.isValid&&Nt.texture&&M.init(t,Nt,i.renderState)}}for(let Et=0;Et<w.length;Et++){let ft=v[Et],Pt=w[Et];ft!==null&&Pt!==void 0&&Pt.update(ft,rt,l||o)}it&&it(j,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let Wt=new Pu;Wt.setAnimationLoop(ht),this.setAnimationLoop=function(j){it=j},this.dispose=function(){}}},ki=new wn,FM=new jt;function OM(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Iu(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,w,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),M(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),w=b.envMap,v=b.envMapRotation;w&&(m.envMap.value=w,ki.copy(v),ki.x*=-1,ki.y*=-1,ki.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),m.envMapRotation.value.setFromMatrix4(FM.makeRotationFromEuler(ki)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zM(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,w){let v=w.program;n.uniformBlockBinding(b,v)}function l(b,w){let v=i[b.id];v===void 0&&(g(b),v=h(b),i[b.id]=v,b.addEventListener("dispose",m));let G=w.program;n.updateUBOMapping(b,G);let C=t.render.frame;s[b.id]!==C&&(d(b),s[b.id]=C)}function h(b){let w=u();b.__bindingPointIndex=w;let v=r.createBuffer(),G=b.__size,C=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,G,C),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,w,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let w=i[b.id],v=b.uniforms,G=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let C=0,P=v.length;C<P;C++){let A=Array.isArray(v[C])?v[C]:[v[C]];for(let x=0,y=A.length;x<y;x++){let _=A[x];if(f(_,C,x,G)===!0){let E=_.__offset,T=Array.isArray(_.value)?_.value:[_.value],I=0;for(let W=0;W<T.length;W++){let L=T[W],F=M(L);typeof L=="number"||typeof L=="boolean"?(_.__data[0]=L,r.bufferSubData(r.UNIFORM_BUFFER,E+I,_.__data)):L.isMatrix3?(_.__data[0]=L.elements[0],_.__data[1]=L.elements[1],_.__data[2]=L.elements[2],_.__data[3]=0,_.__data[4]=L.elements[3],_.__data[5]=L.elements[4],_.__data[6]=L.elements[5],_.__data[7]=0,_.__data[8]=L.elements[6],_.__data[9]=L.elements[7],_.__data[10]=L.elements[8],_.__data[11]=0):(L.toArray(_.__data,I),I+=F.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,E,_.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(b,w,v,G){let C=b.value,P=w+"_"+v;if(G[P]===void 0)return typeof C=="number"||typeof C=="boolean"?G[P]=C:G[P]=C.clone(),!0;{let A=G[P];if(typeof C=="number"||typeof C=="boolean"){if(A!==C)return G[P]=C,!0}else if(A.equals(C)===!1)return A.copy(C),!0}return!1}function g(b){let w=b.uniforms,v=0,G=16;for(let P=0,A=w.length;P<A;P++){let x=Array.isArray(w[P])?w[P]:[w[P]];for(let y=0,_=x.length;y<_;y++){let E=x[y],T=Array.isArray(E.value)?E.value:[E.value];for(let I=0,W=T.length;I<W;I++){let L=T[I],F=M(L),U=v%G,J=U%F.boundary,et=U+J;v+=J,et!==0&&G-et<F.storage&&(v+=G-et),E.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=v,v+=F.storage}}}let C=v%G;return C>0&&(v+=G-C),b.__size=v,b.__cache={},this}function M(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){let w=b.target;w.removeEventListener("dispose",m);let v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function p(){for(let b in i)r.deleteBuffer(i[b]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}var Bo=class{constructor(t={}){let{canvas:e=Xf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),M=new Int32Array(4),m=null,p=null,b=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=bi,this.toneMappingExposure=1;let v=this,G=!1,C=0,P=0,A=null,x=-1,y=null,_=new ge,E=new ge,T=null,I=new Ct(0),W=0,L=e.width,F=e.height,U=1,J=null,et=null,it=new ge(0,0,L,F),ht=new ge(0,0,L,F),Wt=!1,j=new gr,rt=!1,Et=!1,ft=new jt,Pt=new jt,Nt=new D,Yt=new ge,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function we(){return A===null?U:1}let k=n;function on(R,z){return e.getContext(R,z)}try{let R={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),k===null){let z="webgl2";if(k=on(z,R),k===null)throw on(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let V,tt,st,St,lt,B,S,O,K,$,Z,mt,ct,ut,Ht,ot,bt,Gt,Ut,wt,ne,Zt,_e,N;function pt(){V=new ig(k),V.init(),Zt=new WM(k,V),tt=new Km(k,V,t,Zt),st=new PM(k,V),tt.reverseDepthBuffer&&d&&st.buffers.depth.setReversed(!0),St=new og(k),lt=new yM,B=new LM(k,V,st,lt,tt,Zt,St),S=new jm(v),O=new ng(v),K=new f0(k),_e=new $m(k,K),$=new sg(k,K,St,_e),Z=new cg(k,$,K,St),Ut=new ag(k,tt,B),ot=new Qm(lt),mt=new xM(v,S,O,V,tt,_e,ot),ct=new OM(v,lt),ut=new vM,Ht=new AM(V),Gt=new Zm(v,S,O,st,Z,f,c),bt=new CM(v,Z,tt),N=new zM(k,St,tt,st),wt=new Jm(k,V,St),ne=new rg(k,V,St),St.programs=mt.programs,v.capabilities=tt,v.extensions=V,v.properties=lt,v.renderLists=ut,v.shadowMap=bt,v.state=st,v.info=St}pt();let Q=new Vc(v,k);this.xr=Q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=V.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=V.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(L,F,!1))},this.getSize=function(R){return R.set(L,F)},this.setSize=function(R,z,q=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=R,F=z,e.width=Math.floor(R*U),e.height=Math.floor(z*U),q===!0&&(e.style.width=R+"px",e.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(L*U,F*U).floor()},this.setDrawingBufferSize=function(R,z,q){L=R,F=z,U=q,e.width=Math.floor(R*q),e.height=Math.floor(z*q),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(_)},this.getViewport=function(R){return R.copy(it)},this.setViewport=function(R,z,q,Y){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,z,q,Y),st.viewport(_.copy(it).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(ht)},this.setScissor=function(R,z,q,Y){R.isVector4?ht.set(R.x,R.y,R.z,R.w):ht.set(R,z,q,Y),st.scissor(E.copy(ht).multiplyScalar(U).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(R){st.setScissorTest(Wt=R)},this.setOpaqueSort=function(R){J=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(R=!0,z=!0,q=!0){let Y=0;if(R){let H=!1;if(A!==null){let at=A.texture.format;H=at===pl||at===fl||at===dl}if(H){let at=A.texture.type,Mt=at===ii||at===Zi||at===pr||at===Ls||at===ll||at===hl,Tt=Gt.getClearColor(),At=Gt.getClearAlpha(),Ft=Tt.r,Xt=Tt.g,Rt=Tt.b;Mt?(g[0]=Ft,g[1]=Xt,g[2]=Rt,g[3]=At,k.clearBufferuiv(k.COLOR,0,g)):(M[0]=Ft,M[1]=Xt,M[2]=Rt,M[3]=At,k.clearBufferiv(k.COLOR,0,M))}else Y|=k.COLOR_BUFFER_BIT}z&&(Y|=k.DEPTH_BUFFER_BIT),q&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),ut.dispose(),Ht.dispose(),lt.dispose(),S.dispose(),O.dispose(),Z.dispose(),_e.dispose(),N.dispose(),mt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",kl),Q.removeEventListener("sessionend",Hl),Wi.stop()};function nt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;let R=St.autoReset,z=bt.enabled,q=bt.autoUpdate,Y=bt.needsUpdate,H=bt.type;pt(),St.autoReset=R,bt.enabled=z,bt.autoUpdate=q,bt.needsUpdate=Y,bt.type=H}function gt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Vt(R){let z=R.target;z.removeEventListener("dispose",Vt),Ie(z)}function Ie(R){je(R),lt.remove(R)}function je(R){let z=lt.get(R).programs;z!==void 0&&(z.forEach(function(q){mt.releaseProgram(q)}),R.isShaderMaterial&&mt.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,q,Y,H,at){z===null&&(z=ye);let Mt=H.isMesh&&H.matrixWorld.determinant()<0,Tt=Xd(R,z,q,Y,H);st.setMaterial(Y,Mt);let At=q.index,Ft=1;if(Y.wireframe===!0){if(At=$.getWireframeAttribute(q),At===void 0)return;Ft=2}let Xt=q.drawRange,Rt=q.attributes.position,re=Xt.start*Ft,ve=(Xt.start+Xt.count)*Ft;at!==null&&(re=Math.max(re,at.start*Ft),ve=Math.min(ve,(at.start+at.count)*Ft)),At!==null?(re=Math.max(re,0),ve=Math.min(ve,At.count)):Rt!=null&&(re=Math.max(re,0),ve=Math.min(ve,Rt.count));let Se=ve-re;if(Se<0||Se===1/0)return;_e.setup(H,Y,Tt,q,At);let dn,ce=wt;if(At!==null&&(dn=K.get(At),ce=ne,ce.setIndex(dn)),H.isMesh)Y.wireframe===!0?(st.setLineWidth(Y.wireframeLinewidth*we()),ce.setMode(k.LINES)):ce.setMode(k.TRIANGLES);else if(H.isLine){let Bt=Y.linewidth;Bt===void 0&&(Bt=1),st.setLineWidth(Bt*we()),H.isLineSegments?ce.setMode(k.LINES):H.isLineLoop?ce.setMode(k.LINE_LOOP):ce.setMode(k.LINE_STRIP)}else H.isPoints?ce.setMode(k.POINTS):H.isSprite&&ce.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ce.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Bt=H._multiDrawStarts,Xn=H._multiDrawCounts,le=H._multiDrawCount,An=At?K.get(At).bytesPerElement:1,rs=lt.get(Y).currentProgram.getUniforms();for(let pn=0;pn<le;pn++)rs.setValue(k,"_gl_DrawID",pn),ce.render(Bt[pn]/An,Xn[pn])}else if(H.isInstancedMesh)ce.renderInstances(re,Se,H.count);else if(q.isInstancedBufferGeometry){let Bt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Xn=Math.min(q.instanceCount,Bt);ce.renderInstances(re,Se,Xn)}else ce.render(re,Se)};function he(R,z,q){R.transparent===!0&&R.side===$e&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,Cr(R,z,q),R.side=Si,R.needsUpdate=!0,Cr(R,z,q),R.side=$e):Cr(R,z,q)}this.compile=function(R,z,q=null){q===null&&(q=R),p=Ht.get(q),p.init(z),w.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),R!==q&&R.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Y=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let at=H.material;if(at)if(Array.isArray(at))for(let Mt=0;Mt<at.length;Mt++){let Tt=at[Mt];he(Tt,q,H),Y.add(Tt)}else he(at,q,H),Y.add(at)}),w.pop(),p=null,Y},this.compileAsync=function(R,z,q=null){let Y=this.compile(R,z,q);return new Promise(H=>{function at(){if(Y.forEach(function(Mt){lt.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){H(R);return}setTimeout(at,10)}V.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Tn=null;function Vn(R){Tn&&Tn(R)}function kl(){Wi.stop()}function Hl(){Wi.start()}let Wi=new Pu;Wi.setAnimationLoop(Vn),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(R){Tn=R,Q.setAnimationLoop(R),R===null?Wi.stop():Wi.start()},Q.addEventListener("sessionstart",kl),Q.addEventListener("sessionend",Hl),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(z),z=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,z,A),p=Ht.get(R,w.length),p.init(z),w.push(p),Pt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),j.setFromProjectionMatrix(Pt),Et=this.localClippingEnabled,rt=ot.init(this.clippingPlanes,Et),m=ut.get(R,b.length),m.init(),b.push(m),Q.enabled===!0&&Q.isPresenting===!0){let at=v.xr.getDepthSensingMesh();at!==null&&sa(at,z,-1/0,v.sortObjects)}sa(R,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(J,et),te=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,te&&Gt.addToRenderList(m,R),this.info.render.frame++,rt===!0&&ot.beginShadows();let q=p.state.shadowsArray;bt.render(q,R,z),rt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,H=m.transmissive;if(p.setupLights(),z.isArrayCamera){let at=z.cameras;if(H.length>0)for(let Mt=0,Tt=at.length;Mt<Tt;Mt++){let At=at[Mt];Xl(Y,H,R,At)}te&&Gt.render(R);for(let Mt=0,Tt=at.length;Mt<Tt;Mt++){let At=at[Mt];Vl(m,R,At,At.viewport)}}else H.length>0&&Xl(Y,H,R,z),te&&Gt.render(R),Vl(m,R,z);A!==null&&(B.updateMultisampleRenderTarget(A),B.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(v,R,z),_e.resetDefaultState(),x=-1,y=null,w.pop(),w.length>0?(p=w[w.length-1],rt===!0&&ot.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function sa(R,z,q,Y){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||j.intersectsSprite(R)){Y&&Yt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Pt);let Mt=Z.update(R),Tt=R.material;Tt.visible&&m.push(R,Mt,Tt,q,Yt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||j.intersectsObject(R))){let Mt=Z.update(R),Tt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Yt.copy(R.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Yt.copy(Mt.boundingSphere.center)),Yt.applyMatrix4(R.matrixWorld).applyMatrix4(Pt)),Array.isArray(Tt)){let At=Mt.groups;for(let Ft=0,Xt=At.length;Ft<Xt;Ft++){let Rt=At[Ft],re=Tt[Rt.materialIndex];re&&re.visible&&m.push(R,Mt,re,q,Yt.z,Rt)}}else Tt.visible&&m.push(R,Mt,Tt,q,Yt.z,null)}}let at=R.children;for(let Mt=0,Tt=at.length;Mt<Tt;Mt++)sa(at[Mt],z,q,Y)}function Vl(R,z,q,Y){let H=R.opaque,at=R.transmissive,Mt=R.transparent;p.setupLightsView(q),rt===!0&&ot.setGlobalState(v.clippingPlanes,q),Y&&st.viewport(_.copy(Y)),H.length>0&&Br(H,z,q),at.length>0&&Br(at,z,q),Mt.length>0&&Br(Mt,z,q),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Xl(R,z,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new si(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?br:ii,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let at=p.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||_;at.setSize(Mt.z,Mt.w);let Tt=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(I),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),te&&Gt.render(q);let At=v.toneMapping;v.toneMapping=bi;let Ft=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),rt===!0&&ot.setGlobalState(v.clippingPlanes,Y),Br(R,q,Y),B.updateMultisampleRenderTarget(at),B.updateRenderTargetMipmap(at),V.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Rt=0,re=z.length;Rt<re;Rt++){let ve=z[Rt],Se=ve.object,dn=ve.geometry,ce=ve.material,Bt=ve.group;if(ce.side===$e&&Se.layers.test(Y.layers)){let Xn=ce.side;ce.side=sn,ce.needsUpdate=!0,ql(Se,q,Y,dn,ce,Bt),ce.side=Xn,ce.needsUpdate=!0,Xt=!0}}Xt===!0&&(B.updateMultisampleRenderTarget(at),B.updateRenderTargetMipmap(at))}v.setRenderTarget(Tt),v.setClearColor(I,W),Ft!==void 0&&(Y.viewport=Ft),v.toneMapping=At}function Br(R,z,q){let Y=z.isScene===!0?z.overrideMaterial:null;for(let H=0,at=R.length;H<at;H++){let Mt=R[H],Tt=Mt.object,At=Mt.geometry,Ft=Y===null?Mt.material:Y,Xt=Mt.group;Tt.layers.test(q.layers)&&ql(Tt,z,q,At,Ft,Xt)}}function ql(R,z,q,Y,H,at){R.onBeforeRender(v,z,q,Y,H,at),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(v,z,q,Y,R,at),H.transparent===!0&&H.side===$e&&H.forceSinglePass===!1?(H.side=sn,H.needsUpdate=!0,v.renderBufferDirect(q,z,Y,H,R,at),H.side=Si,H.needsUpdate=!0,v.renderBufferDirect(q,z,Y,H,R,at),H.side=$e):v.renderBufferDirect(q,z,Y,H,R,at),R.onAfterRender(v,z,q,Y,H,at)}function Cr(R,z,q){z.isScene!==!0&&(z=ye);let Y=lt.get(R),H=p.state.lights,at=p.state.shadowsArray,Mt=H.state.version,Tt=mt.getParameters(R,H.state,at,z,q),At=mt.getProgramCacheKey(Tt),Ft=Y.programs;Y.environment=R.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(R.isMeshStandardMaterial?O:S).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Ft===void 0&&(R.addEventListener("dispose",Vt),Ft=new Map,Y.programs=Ft);let Xt=Ft.get(At);if(Xt!==void 0){if(Y.currentProgram===Xt&&Y.lightsStateVersion===Mt)return Zl(R,Tt),Xt}else Tt.uniforms=mt.getUniforms(R),R.onBeforeCompile(Tt,v),Xt=mt.acquireProgram(Tt,At),Ft.set(At,Xt),Y.uniforms=Tt.uniforms;let Rt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Rt.clippingPlanes=ot.uniform),Zl(R,Tt),Y.needsLights=Yd(R),Y.lightsStateVersion=Mt,Y.needsLights&&(Rt.ambientLightColor.value=H.state.ambient,Rt.lightProbe.value=H.state.probe,Rt.directionalLights.value=H.state.directional,Rt.directionalLightShadows.value=H.state.directionalShadow,Rt.spotLights.value=H.state.spot,Rt.spotLightShadows.value=H.state.spotShadow,Rt.rectAreaLights.value=H.state.rectArea,Rt.ltc_1.value=H.state.rectAreaLTC1,Rt.ltc_2.value=H.state.rectAreaLTC2,Rt.pointLights.value=H.state.point,Rt.pointLightShadows.value=H.state.pointShadow,Rt.hemisphereLights.value=H.state.hemi,Rt.directionalShadowMap.value=H.state.directionalShadowMap,Rt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Rt.spotShadowMap.value=H.state.spotShadowMap,Rt.spotLightMatrix.value=H.state.spotLightMatrix,Rt.spotLightMap.value=H.state.spotLightMap,Rt.pointShadowMap.value=H.state.pointShadowMap,Rt.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Xt,Y.uniformsList=null,Xt}function Yl(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=Cs.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Zl(R,z){let q=lt.get(R);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Xd(R,z,q,Y,H){z.isScene!==!0&&(z=ye),B.resetTextureUnits();let at=z.fog,Mt=Y.isMeshStandardMaterial?z.environment:null,Tt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vs,At=(Y.isMeshStandardMaterial?O:S).get(Y.envMap||Mt),Ft=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,ve=!!q.morphAttributes.color,Se=bi;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Se=v.toneMapping);let dn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ce=dn!==void 0?dn.length:0,Bt=lt.get(Y),Xn=p.state.lights;if(rt===!0&&(Et===!0||R!==y)){let _n=R===y&&Y.id===x;ot.setState(Y,R,_n)}let le=!1;Y.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Xn.state.version||Bt.outputColorSpace!==Tt||H.isBatchedMesh&&Bt.batching===!1||!H.isBatchedMesh&&Bt.batching===!0||H.isBatchedMesh&&Bt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Bt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Bt.instancing===!1||!H.isInstancedMesh&&Bt.instancing===!0||H.isSkinnedMesh&&Bt.skinning===!1||!H.isSkinnedMesh&&Bt.skinning===!0||H.isInstancedMesh&&Bt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Bt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Bt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Bt.instancingMorph===!1&&H.morphTexture!==null||Bt.envMap!==At||Y.fog===!0&&Bt.fog!==at||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ot.numPlanes||Bt.numIntersection!==ot.numIntersection)||Bt.vertexAlphas!==Ft||Bt.vertexTangents!==Xt||Bt.morphTargets!==Rt||Bt.morphNormals!==re||Bt.morphColors!==ve||Bt.toneMapping!==Se||Bt.morphTargetsCount!==ce)&&(le=!0):(le=!0,Bt.__version=Y.version);let An=Bt.currentProgram;le===!0&&(An=Cr(Y,z,H));let rs=!1,pn=!1,Ys=!1,Ee=An.getUniforms(),Dn=Bt.uniforms;if(st.useProgram(An.program)&&(rs=!0,pn=!0,Ys=!0),Y.id!==x&&(x=Y.id,pn=!0),rs||y!==R){st.buffers.depth.getReversed()?(ft.copy(R.projectionMatrix),Yf(ft),Zf(ft),Ee.setValue(k,"projectionMatrix",ft)):Ee.setValue(k,"projectionMatrix",R.projectionMatrix),Ee.setValue(k,"viewMatrix",R.matrixWorldInverse);let li=Ee.map.cameraPosition;li!==void 0&&li.setValue(k,Nt.setFromMatrixPosition(R.matrixWorld)),tt.logarithmicDepthBuffer&&Ee.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ee.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,pn=!0,Ys=!0)}if(H.isSkinnedMesh){Ee.setOptional(k,H,"bindMatrix"),Ee.setOptional(k,H,"bindMatrixInverse");let _n=H.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ee.setValue(k,"boneTexture",_n.boneTexture,B))}H.isBatchedMesh&&(Ee.setOptional(k,H,"batchingTexture"),Ee.setValue(k,"batchingTexture",H._matricesTexture,B),Ee.setOptional(k,H,"batchingIdTexture"),Ee.setValue(k,"batchingIdTexture",H._indirectTexture,B),Ee.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&Ee.setValue(k,"batchingColorTexture",H._colorsTexture,B));let Zs=q.morphAttributes;if((Zs.position!==void 0||Zs.normal!==void 0||Zs.color!==void 0)&&Ut.update(H,q,An),(pn||Bt.receiveShadow!==H.receiveShadow)&&(Bt.receiveShadow=H.receiveShadow,Ee.setValue(k,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Dn.envMap.value=At,Dn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Dn.envMapIntensity.value=z.environmentIntensity),pn&&(Ee.setValue(k,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&qd(Dn,Ys),at&&Y.fog===!0&&ct.refreshFogUniforms(Dn,at),ct.refreshMaterialUniforms(Dn,Y,U,F,p.state.transmissionRenderTarget[R.id]),Cs.upload(k,Yl(Bt),Dn,B)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Cs.upload(k,Yl(Bt),Dn,B),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ee.setValue(k,"center",H.center),Ee.setValue(k,"modelViewMatrix",H.modelViewMatrix),Ee.setValue(k,"normalMatrix",H.normalMatrix),Ee.setValue(k,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let _n=Y.uniformsGroups;for(let li=0,hi=_n.length;li<hi;li++){let $l=_n[li];N.update($l,An),N.bind($l,An)}}return An}function qd(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Yd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,z,q){lt.get(R.texture).__webglTexture=z,lt.get(R.depthTexture).__webglTexture=q;let Y=lt.get(R);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,z){let q=lt.get(R);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,q=0){A=R,C=z,P=q;let Y=!0,H=null,at=!1,Mt=!1;if(R){let At=lt.get(R);if(At.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(k.FRAMEBUFFER,null),Y=!1;else if(At.__webglFramebuffer===void 0)B.setupRenderTarget(R);else if(At.__hasExternalTextures)B.rebindTextures(R,lt.get(R.texture).__webglTexture,lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Rt=R.depthTexture;if(At.__boundDepthTexture!==Rt){if(Rt!==null&&lt.has(Rt)&&(R.width!==Rt.image.width||R.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(R)}}let Ft=R.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Mt=!0);let Xt=lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[z])?H=Xt[z][q]:H=Xt[z],at=!0):R.samples>0&&B.useMultisampledRTT(R)===!1?H=lt.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?H=Xt[q]:H=Xt,_.copy(R.viewport),E.copy(R.scissor),T=R.scissorTest}else _.copy(it).multiplyScalar(U).floor(),E.copy(ht).multiplyScalar(U).floor(),T=Wt;if(st.bindFramebuffer(k.FRAMEBUFFER,H)&&Y&&st.drawBuffers(R,H),st.viewport(_),st.scissor(E),st.setScissorTest(T),at){let At=lt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,q)}else if(Mt){let At=lt.get(R.texture),Ft=z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.__webglTexture,q||0,Ft)}x=-1},this.readRenderTargetPixels=function(R,z,q,Y,H,at,Mt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt){st.bindFramebuffer(k.FRAMEBUFFER,Tt);try{let At=R.texture,Ft=At.format,Xt=At.type;if(!tt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-Y&&q>=0&&q<=R.height-H&&k.readPixels(z,q,Y,H,Zt.convert(Ft),Zt.convert(Xt),at)}finally{let At=A!==null?lt.get(A).__webglFramebuffer:null;st.bindFramebuffer(k.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(R,z,q,Y,H,at,Mt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt){let At=R.texture,Ft=At.format,Xt=At.type;if(!tt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=R.width-Y&&q>=0&&q<=R.height-H){st.bindFramebuffer(k.FRAMEBUFFER,Tt);let Rt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.bufferData(k.PIXEL_PACK_BUFFER,at.byteLength,k.STREAM_READ),k.readPixels(z,q,Y,H,Zt.convert(Ft),Zt.convert(Xt),0);let re=A!==null?lt.get(A).__webglFramebuffer:null;st.bindFramebuffer(k.FRAMEBUFFER,re);let ve=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await qf(k,ve,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,at),k.deleteBuffer(Rt),k.deleteSync(ve),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,z=null,q=0){R.isTexture!==!0&&(hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,R=arguments[1]);let Y=Math.pow(2,-q),H=Math.floor(R.image.width*Y),at=Math.floor(R.image.height*Y),Mt=z!==null?z.x:0,Tt=z!==null?z.y:0;B.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,Mt,Tt,H,at),st.unbindTexture()},this.copyTextureToTexture=function(R,z,q=null,Y=null,H=0){R.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1],z=arguments[2],H=arguments[3]||0,q=null);let at,Mt,Tt,At,Ft,Xt,Rt,re,ve,Se=R.isCompressedTexture?R.mipmaps[H]:R.image;q!==null?(at=q.max.x-q.min.x,Mt=q.max.y-q.min.y,Tt=q.isBox3?q.max.z-q.min.z:1,At=q.min.x,Ft=q.min.y,Xt=q.isBox3?q.min.z:0):(at=Se.width,Mt=Se.height,Tt=Se.depth||1,At=0,Ft=0,Xt=0),Y!==null?(Rt=Y.x,re=Y.y,ve=Y.z):(Rt=0,re=0,ve=0);let dn=Zt.convert(z.format),ce=Zt.convert(z.type),Bt;z.isData3DTexture?(B.setTexture3D(z,0),Bt=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(B.setTexture2DArray(z,0),Bt=k.TEXTURE_2D_ARRAY):(B.setTexture2D(z,0),Bt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Xn=k.getParameter(k.UNPACK_ROW_LENGTH),le=k.getParameter(k.UNPACK_IMAGE_HEIGHT),An=k.getParameter(k.UNPACK_SKIP_PIXELS),rs=k.getParameter(k.UNPACK_SKIP_ROWS),pn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Se.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Se.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,At),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ft),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Xt);let Ys=R.isDataArrayTexture||R.isData3DTexture,Ee=z.isDataArrayTexture||z.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Dn=lt.get(R),Zs=lt.get(z),_n=lt.get(Dn.__renderTarget),li=lt.get(Zs.__renderTarget);st.bindFramebuffer(k.READ_FRAMEBUFFER,_n.__webglFramebuffer),st.bindFramebuffer(k.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let hi=0;hi<Tt;hi++)Ys&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,lt.get(R).__webglTexture,H,Xt+hi),R.isDepthTexture?(Ee&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,lt.get(z).__webglTexture,H,ve+hi),k.blitFramebuffer(At,Ft,at,Mt,Rt,re,at,Mt,k.DEPTH_BUFFER_BIT,k.NEAREST)):Ee?k.copyTexSubImage3D(Bt,H,Rt,re,ve+hi,At,Ft,at,Mt):k.copyTexSubImage2D(Bt,H,Rt,re,ve+hi,At,Ft,at,Mt);st.bindFramebuffer(k.READ_FRAMEBUFFER,null),st.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ee?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Bt,H,Rt,re,ve,at,Mt,Tt,dn,ce,Se.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Bt,H,Rt,re,ve,at,Mt,Tt,dn,Se.data):k.texSubImage3D(Bt,H,Rt,re,ve,at,Mt,Tt,dn,ce,Se):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,H,Rt,re,at,Mt,dn,ce,Se.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,H,Rt,re,Se.width,Se.height,dn,Se.data):k.texSubImage2D(k.TEXTURE_2D,H,Rt,re,at,Mt,dn,ce,Se);k.pixelStorei(k.UNPACK_ROW_LENGTH,Xn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,le),k.pixelStorei(k.UNPACK_SKIP_PIXELS,An),k.pixelStorei(k.UNPACK_SKIP_ROWS,rs),k.pixelStorei(k.UNPACK_SKIP_IMAGES,pn),H===0&&z.generateMipmaps&&k.generateMipmap(Bt),st.unbindTexture()},this.copyTextureToTexture3D=function(R,z,q=null,Y=null,H=0){return R.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,R=arguments[2],z=arguments[3],H=arguments[4]||0),hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,z,q,Y,H)},this.initRenderTarget=function(R){lt.get(R).__webglFramebuffer===void 0&&B.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?B.setTextureCube(R,0):R.isData3DTexture?B.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?B.setTexture2DArray(R,0):B.setTexture2D(R,0),st.unbindTexture()},this.resetState=function(){C=0,P=0,A=null,st.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}},Us=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mr=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Co=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ac,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new D,xr=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rn=class extends zn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vs,ir=new D,bs=new D,ws=new D,Ss=new It,sr=new It,Uu=new jt,eo=new D,rr=new D,no=new D,ru=new It,Na=new It,ou=new It,hn=class extends De{constructor(t=new rn){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Co(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new xr(n,3,0,!1)),vs.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new It(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),Uu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-ws.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;io(eo.set(-.5,-.5,0),ws,o,bs,i,s),io(rr.set(.5,-.5,0),ws,o,bs,i,s),io(no.set(.5,.5,0),ws,o,bs,i,s),ru.set(0,0),Na.set(1,0),ou.set(1,1);let a=t.ray.intersectTriangle(eo,rr,no,!1,ir);if(a===null&&(io(rr.set(-.5,.5,0),ws,o,bs,i,s),Na.set(0,1),a=t.ray.intersectTriangle(eo,no,rr,!1,ir),a===null))return;let c=t.ray.origin.distanceTo(ir);c<t.near||c>t.far||e.push({distance:c,point:ir.clone(),uv:_i.getInterpolation(ir,eo,rr,no,ru,Na,ou,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function io(r,t,e,n,i,s){Ss.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(sr.x=s*Ss.x-i*Ss.y,sr.y=i*Ss.x+s*Ss.y):sr.copy(Ss),r.copy(t),r.x+=sr.x,r.y+=sr.y,r.applyMatrix4(Uu)}var Xc=class extends fn{constructor(t=null,e=1,n=1,i,s,o,a,c,l=Mn,h=Mn,u,d){super(null,o,a,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends oe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Es=new jt,au=new jt,so=[],cu=new ri,kM=new jt,or=new xt,ar=new oi,Hn=class extends xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),cu.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),ar.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),t.ray.intersectsSphere(ar)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Es),au.multiplyMatrices(n,Es),or.matrixWorld=au,or.raycast(t,so);for(let o=0,a=so.length;o<a;o++){let c=so[o];c.instanceId=s,c.object=this,e.push(c)}so.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xc(new Float32Array(i*this.count),i,this.count,ul,On));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var _r=class extends zn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Io=new D,Po=new D,lu=new jt,cr=new mr,ro=new oi,Fa=new D,hu=new D,Go=class extends De{constructor(t=new de,e=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Io.fromBufferAttribute(e,i-1),Po.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Io.distanceTo(Po);t.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(i),ro.radius+=s,t.ray.intersectsSphere(ro)===!1)return;lu.copy(i).invert(),cr.copy(t.ray).applyMatrix4(lu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let M=f,m=g-1;M<m;M+=l){let p=h.getX(M),b=h.getX(M+1),w=oo(this,t,cr,c,p,b);w&&e.push(w)}if(this.isLineLoop){let M=h.getX(g-1),m=h.getX(f),p=oo(this,t,cr,c,M,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let M=f,m=g-1;M<m;M+=l){let p=oo(this,t,cr,c,M,M+1);p&&e.push(p)}if(this.isLineLoop){let M=oo(this,t,cr,c,g-1,f);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function oo(r,t,e,n,i,s){let o=r.geometry.attributes.position;if(Io.fromBufferAttribute(o,i),Po.fromBufferAttribute(o,s),e.distanceSqToSegment(Io,Po,Fa,hu)>n)return;Fa.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Fa);if(!(c<t.near||c>t.far))return{distance:c,point:hu.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var Ti=class extends zn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uu=new jt,qc=new mr,ao=new oi,co=new D,Ns=class extends De{constructor(t=new de,e=new Ti){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(i),ao.radius+=s,t.ray.intersectsSphere(ao)===!1)return;uu.copy(i).invert(),qc.copy(t.ray).applyMatrix4(uu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,M=f;g<M;g++){let m=l.getX(g);co.fromBufferAttribute(u,m),du(co,m,c,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,M=f;g<M;g++)co.fromBufferAttribute(u,g),du(co,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function du(r,t,e,n,i,s,o){let a=qc.distanceSqToPoint(r);if(a<e){let c=new D;qc.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Lo=class extends fn{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wo=class r extends de{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ln(i,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,u=new D,d=new It,f=new D,g=new D,M=new D,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,M.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(M.x,M.y,M.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),c.push(f.x,f.y,f.z),M.copy(g)}for(let b=0;b<=e;b++){let w=n+b*h*i,v=Math.sin(w),G=Math.cos(w);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*v,u.y=t[C].y,u.z=t[C].x*G,o.push(u.x,u.y,u.z),d.x=b/e,d.y=C/(t.length-1),a.push(d.x,d.y);let P=c[3*C+0]*v,A=c[3*C+1],x=c[3*C+0]*G;l.push(P,A,x)}}for(let b=0;b<e;b++)for(let w=0;w<t.length-1;w++){let v=w+b*t.length,G=v,C=v+t.length,P=v+t.length+1,A=v+1;s.push(G,C,A),s.push(P,A,C)}this.setIndex(s),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Do=class r extends de{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new D,h=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xe=class r extends de{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,M=[],m=n/2,p=0;b(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function b(){let v=new D,G=new D,C=0,P=(e-t)/n;for(let A=0;A<=s;A++){let x=[],y=A/s,_=y*(e-t)+t;for(let E=0;E<=i;E++){let T=E/i,I=T*c+a,W=Math.sin(I),L=Math.cos(I);G.x=_*W,G.y=-y*n+m,G.z=_*L,u.push(G.x,G.y,G.z),v.set(W,P,L).normalize(),d.push(v.x,v.y,v.z),f.push(T,1-y),x.push(g++)}M.push(x)}for(let A=0;A<i;A++)for(let x=0;x<s;x++){let y=M[x][A],_=M[x+1][A],E=M[x+1][A+1],T=M[x][A+1];(t>0||x!==0)&&(h.push(y,_,T),C+=3),(e>0||x!==s-1)&&(h.push(_,E,T),C+=3)}l.addGroup(p,C,0),p+=C}function w(v){let G=g,C=new It,P=new D,A=0,x=v===!0?t:e,y=v===!0?1:-1;for(let E=1;E<=i;E++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let _=g;for(let E=0;E<=i;E++){let I=E/i*c+a,W=Math.cos(I),L=Math.sin(I);P.x=x*L,P.y=m*y,P.z=x*W,u.push(P.x,P.y,P.z),d.push(0,y,0),C.x=W*.5+.5,C.y=L*.5*y+.5,f.push(C.x,C.y),g++}for(let E=0;E<i;E++){let T=G+E,I=_+E;v===!0?h.push(I,I+1,T):h.push(I+1,I,T),A+=3}l.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yc=class r extends de{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(s.slice(),3)),this.setAttribute("uv",new zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let w=new D,v=new D,G=new D;for(let C=0;C<e.length;C+=3)f(e[C+0],w),f(e[C+1],v),f(e[C+2],G),c(w,v,G,b)}function c(b,w,v,G){let C=G+1,P=[];for(let A=0;A<=C;A++){P[A]=[];let x=b.clone().lerp(v,A/C),y=w.clone().lerp(v,A/C),_=C-A;for(let E=0;E<=_;E++)E===0&&A===C?P[A][E]=x:P[A][E]=x.clone().lerp(y,E/_)}for(let A=0;A<C;A++)for(let x=0;x<2*(C-A)-1;x++){let y=Math.floor(x/2);x%2===0?(d(P[A][y+1]),d(P[A+1][y]),d(P[A][y])):(d(P[A][y+1]),d(P[A+1][y+1]),d(P[A+1][y]))}}function l(b){let w=new D;for(let v=0;v<s.length;v+=3)w.x=s[v+0],w.y=s[v+1],w.z=s[v+2],w.normalize().multiplyScalar(b),s[v+0]=w.x,s[v+1]=w.y,s[v+2]=w.z}function h(){let b=new D;for(let w=0;w<s.length;w+=3){b.x=s[w+0],b.y=s[w+1],b.z=s[w+2];let v=m(b)/2/Math.PI+.5,G=p(b)/Math.PI+.5;o.push(v,1-G)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let w=o[b+0],v=o[b+2],G=o[b+4],C=Math.max(w,v,G),P=Math.min(w,v,G);C>.9&&P<.1&&(w<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),G<.2&&(o[b+4]+=1))}}function d(b){s.push(b.x,b.y,b.z)}function f(b,w){let v=b*3;w.x=t[v+0],w.y=t[v+1],w.z=t[v+2]}function g(){let b=new D,w=new D,v=new D,G=new D,C=new It,P=new It,A=new It;for(let x=0,y=0;x<s.length;x+=9,y+=6){b.set(s[x+0],s[x+1],s[x+2]),w.set(s[x+3],s[x+4],s[x+5]),v.set(s[x+6],s[x+7],s[x+8]),C.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),G.copy(b).add(w).add(v).divideScalar(3);let _=m(G);M(C,y+0,b,_),M(P,y+2,w,_),M(A,y+4,v,_)}}function M(b,w,v,G){G<0&&b.x===1&&(o[w]=b.x-1),v.x===0&&v.z===0&&(o[w]=G/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var vr=class r extends Yc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Uo=class r extends de{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/i,f=new D,g=new It;for(let M=0;M<=i;M++){for(let m=0;m<=n;m++){let p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let M=0;M<i;M++){let m=M*(n+1);for(let p=0;p<n;p++){let b=p+m,w=b,v=b+n+1,G=b+n+2,C=b+1;a.push(w,v,C),a.push(v,G,C)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xn=class r extends de{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,d=new D,f=[],g=[],M=[],m=[];for(let p=0;p<=n;p++){let b=[],w=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let G=0;G<=e;G++){let C=G/e;u.x=-t*Math.cos(i+C*s)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(i+C*s)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),m.push(C+v,1-w),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let w=h[p][b+1],v=h[p][b],G=h[p+1][b],C=h[p+1][b+1];(p!==0||o>0)&&f.push(w,v,C),(p!==n-1||c<Math.PI)&&f.push(v,G,C)}this.setIndex(f),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(M,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $i=class r extends de{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let M=g/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(M),u.y=(t+e*Math.cos(m))*Math.sin(M),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let M=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,b=(i+1)*f+g;o.push(M,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ot=class extends zn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function lo(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function HM(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Fs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zc=class extends Fs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:s=t,a=2*e-n;break;case dh:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uh:o=t,c=2*n-e;break;case dh:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),M=g*g,m=M*g,p=-d*m+2*d*M-d*g,b=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*M+.5*g,v=f*m-f*M;for(let G=0;G!==a;++G)s[G]=p*o[h+G]+b*o[l+G]+w*o[c+G]+v*o[u+G];return s}},$c=class extends Fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},Jc=class extends Fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lo(e,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lo(t.times,Array),values:lo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case go:e=this.InterpolantFactoryMethodDiscrete;break;case Tc:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&HM(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===la,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let M=e[u+g];if(M!==e[d+g]||M!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Tc;var Ji=class extends Gn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=go;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends Gn{};Kc.prototype.ValueTypeName="color";var Qc=class extends Gn{};Qc.prototype.ValueTypeName="number";var jc=class extends Fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Je.slerpFlat(s,0,o,l-a,o,l,c);return s}},No=class extends Gn{InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Gn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=go;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Gn{};tl.prototype.ValueTypeName="vector";var el=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},VM=new el,nl=class{constructor(t){this.manager=t!==void 0?t:VM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zs=class extends Os{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oa=new jt,fu=new D,pu=new D,Fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(fu),pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pu),e.updateMatrixWorld(),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mu=new jt,lr=new D,za=new D,il=class extends Fo{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),lr.setFromMatrixPosition(t.matrixWorld),n.position.copy(lr),za.copy(n.position),za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(za),n.updateMatrixWorld(),i.makeTranslation(-lr.x,-lr.y,-lr.z),mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mu)}},ks=class extends Os{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new il}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},sl=class extends Fo{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new sl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Qi=class extends Os{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var gl="\\[\\]\\.:\\/",XM=new RegExp("["+gl+"]","g"),Ml="[^"+gl+"]",qM="[^"+gl.replace("\\.","")+"]",YM=/((?:WC+[\/:])*)/.source.replace("WC",Ml),ZM=/(WCOD+)?/.source.replace("WCOD",qM),$M=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ml),JM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ml),KM=new RegExp("^"+YM+ZM+$M+JM+"$"),QM=["material","materials","bones","map"],rl=class{constructor(t,e,n){let i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(XM,"")}static parseTrackName(t){let e=KM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);QM.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=rl;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ix=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var xl=987654;function X(){return xl=xl*1664525+1013904223>>>0,xl/4294967296}function Re(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function Be(r,t=!0){let e=new Lo(r);return e.colorSpace=nn,t&&(e.wrapS=e.wrapT=fr),e.anisotropy=4,e}function Ue(r,t,e,n,i,s=!0){for(let o=0;o<n;o++){let a=s?0:255;r.fillStyle=`rgba(${a},${a},${a},${X()*i})`,r.fillRect(X()*t,X()*e,1+X()*2,1+X()*2)}}function Te(r,t,e,n,i,s,o,a){for(let c=0;c<n;c++){let l=X()*t,h=X()*e,u=o+X()*(a-o),d=r.createRadialGradient(l,h,0,l,h,u);d.addColorStop(0,`rgba(${i},${s*(.4+X()*.6)})`),d.addColorStop(1,`rgba(${i},0)`),r.fillStyle=d,r.fillRect(l-u,h-u,u*2,u*2)}}function Ai(r,t="wall",e=1){let n=r.width,i=r.height,s=r.getContext("2d"),o=l=>Math.max(1,Math.round(l*e));for(let l=0;l<o(t==="wood"?4:7);l++){let h=X()*n,u=i*(.25+X()*.6),d=3+X()*10,f=s.createLinearGradient(0,0,0,u);f.addColorStop(0,"rgba(20,14,8,0.32)"),f.addColorStop(1,"rgba(20,14,8,0)"),s.fillStyle=f,s.fillRect(h,0,d,u)}let a=s.createLinearGradient(0,i*.65,0,i);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.28)"),s.fillStyle=a,s.fillRect(0,i*.65,n,i*.35),Te(s,n,i,o(6),t==="wood"?"30,48,30":"36,52,34",.22,4,18);let c=t==="concrete"?5:t==="metal"?22:3;for(let l=0;l<o(c);l++){let h=X()*n,u=X()*i*.7,d=12+X()*i*.4,f=s.createLinearGradient(0,u,0,u+d);f.addColorStop(0,"rgba(140,62,18,0.5)"),f.addColorStop(1,"rgba(110,44,12,0)"),s.fillStyle=f,s.fillRect(h,u,2+X()*5,d),s.fillStyle="rgba(150,70,20,0.45)",s.beginPath(),s.arc(h+1,u,2+X()*3,0,7),s.fill()}t==="metal"&&Te(s,n,i,o(14),"130,60,20",.4,4,14);for(let l=0;l<o(t==="concrete"?8:4);l++){s.strokeStyle=`rgba(8,6,4,${.4+X()*.3})`,s.lineWidth=1,s.beginPath();let h=X()*n,u=X()*i;s.moveTo(h,u);for(let d=0;d<6;d++)h+=(X()-.5)*16,u+=5+X()*14,s.lineTo(h,u),X()<.2&&(s.moveTo(h,u),s.lineTo(h+(X()-.5)*18,u+X()*10),s.moveTo(h,u));s.stroke()}if(t==="wall")for(let l=0;l<o(5);l++){let h=X()*n,u=X()*i;s.fillStyle=`rgba(${150+X()*50},${135+X()*40},${110+X()*40},0.14)`,s.beginPath(),s.moveTo(h,u);for(let d=0;d<6;d++)s.lineTo(h+Math.cos(d)*(4+X()*9),u+Math.sin(d)*(4+X()*9));s.fill()}if(t!=="wood"&&X()<.35)for(let l=0;l<1;l++){let h=X()*n,u=X()*i*.8,d=3+X()*7;s.fillStyle=`rgba(${70+X()*30},4,6,0.5)`,s.beginPath(),s.ellipse(h,u,d,d*.7,X()*3,0,7),s.fill(),s.fillRect(h-1,u,1.5+X(),8+X()*22);for(let f=0;f<5;f++)s.beginPath(),s.arc(h+(X()-.5)*d*4,u+(X()-.5)*d*3,.7+X()*1.4,0,7),s.fill()}return Ue(s,n,i,Math.round(n*i/22),.22,!0),r}function Nu(){let e=Re(128,512),n=e.getContext("2d");n.fillStyle="#5a3a32",n.fillRect(0,0,128,512);for(let s=0;s<128;s+=16)n.fillStyle=s%32===0?"rgba(150,110,70,0.22)":"rgba(20,8,8,0.12)",n.fillRect(s,0,8,512);for(let s=0;s<24;s++)for(let o=0;o<4;o++)n.fillStyle="rgba(170,130,70,0.18)",n.beginPath(),n.arc(8+o*32,40+s*14,2.5,0,7),n.fill();let i=512*.76;n.fillStyle="#2a1a12",n.fillRect(0,i,128,512-i);for(let s=0;s<128;s+=32)n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(s,i,2,512-i);n.fillStyle="#3d2a1c",n.fillRect(0,i-6,128,8),n.fillStyle="#1a0f0a",n.fillRect(0,i+2,128,2),n.fillStyle="#2d1f18",n.fillRect(0,0,128,22),n.fillStyle="#4b372a",n.fillRect(0,20,128,4),Te(n,128,512,14,"10,6,4",.55,14,60),Te(n,128,512,5,"40,70,40",.25,10,30);for(let s=0;s<2;s++){n.fillStyle="rgba(190,170,140,0.25)";let o=X()*128,a=40+X()*250;n.beginPath(),n.moveTo(o,a),n.lineTo(o+10+X()*16,a+6),n.lineTo(o+4,a+22+X()*16),n.closePath(),n.fill()}return Ue(n,128,512,900,.3),Be(Ai(e,"wall",1))}function Sn(r="#4b3322",t=32){let i=Re(128,128),s=i.getContext("2d");s.fillStyle=r,s.fillRect(0,0,128,128);for(let o=0;o<128;o+=t){s.fillStyle=`rgba(0,0,0,${.18+X()*.18})`,s.fillRect(0,o,128,2),s.fillStyle=`rgba(255,220,170,${.02+X()*.06})`,s.fillRect(0,o+3,128,t-4);for(let a=0;a<6;a++){s.strokeStyle=`rgba(0,0,0,${.1+X()*.15})`,s.lineWidth=1;let c=o+4+X()*(t-8);s.beginPath(),s.moveTo(0,c),s.bezierCurveTo(128*.3,c+X()*3,128*.6,c-X()*3,128,c),s.stroke()}s.fillStyle="rgba(0,0,0,0.3)",s.fillRect(X()*128,o,1.5,t)}return Ue(s,128,128,400,.25),Be(Ai(i,"wood",1))}function Fu(){let e=Re(128,32),n=e.getContext("2d");n.fillStyle="#6b4a2b",n.fillRect(0,0,128,32);for(let i=0;i<10;i++){n.strokeStyle=`rgba(30,15,5,${.25+X()*.3})`,n.lineWidth=1;let s=3+X()*26;n.beginPath(),n.moveTo(0,s),n.bezierCurveTo(128*.3,s+X()*4-2,128*.6,s+X()*4-2,128,s),n.stroke()}return n.fillStyle="rgba(0,0,0,0.5)",n.fillRect(0,0,128,2),n.fillRect(0,30,128,2),n.fillStyle="#222",n.beginPath(),n.arc(10,16,2,0,7),n.arc(118,16,2,0,7),n.fill(),Ue(n,128,32,120,.35),Be(Ai(e,"wood",1))}function jM(){let e=Re(128,128),n=e.getContext("2d");n.fillStyle="#5a1018",n.fillRect(0,0,128,128),n.strokeStyle="rgba(190,140,60,0.35)",n.lineWidth=2;for(let i=0;i<2;i++)for(let s=0;s<2;s++){let o=32+i*64,a=32+s*64;n.beginPath(),n.moveTo(o,a-22),n.lineTo(o+22,a),n.lineTo(o,a+22),n.lineTo(o-22,a),n.closePath(),n.stroke(),n.beginPath(),n.arc(o,a,8,0,7),n.stroke()}return Ue(n,128,128,1500,.22),Ue(n,128,128,500,.08,!1),Te(n,128,128,5,"10,0,0",.45,10,30),Be(Ai(e,"wall",.8))}function tx(){let e=Re(128,128),n=e.getContext("2d");for(let i=0;i<2;i++)for(let s=0;s<2;s++)n.fillStyle=(i+s)%2?"#1c1815":"#b8ab92",n.fillRect(i*64,s*64,64,64);return n.strokeStyle="rgba(0,0,0,0.5)",n.lineWidth=2,n.strokeRect(1,1,62,62),n.strokeRect(65,1,62,62),n.strokeRect(1,65,62,62),n.strokeRect(65,65,62,62),Te(n,128,128,8,"30,20,10",.5,10,40),Ue(n,128,128,900,.3),Be(Ai(e,"concrete",.8))}function ex(){let e=Re(128,128),n=e.getContext("2d");return n.fillStyle="#4a4a48",n.fillRect(0,0,128,128),Te(n,128,128,18,"15,15,15",.4,8,40),Te(n,128,128,6,"90,90,86",.3,8,30),n.strokeStyle="rgba(0,0,0,0.5)",n.beginPath(),n.moveTo(0,20),n.lineTo(40,30),n.lineTo(70,22),n.lineTo(128,50),n.stroke(),Ue(n,128,128,1300,.3),Be(Ai(e,"concrete",1.3))}function yl(){let e=Re(128,128),n=e.getContext("2d");n.fillStyle="#2a2420",n.fillRect(0,0,128,128),n.strokeStyle="rgba(0,0,0,0.5)",n.lineWidth=2;for(let i=0;i<128;i+=64)n.strokeRect(i,0,64,64),n.strokeRect(i,64,64,64);return Te(n,128,128,12,"8,6,4",.55,10,45),Te(n,128,128,4,"70,60,40",.25,10,25),Ue(n,128,128,600,.3),Be(Ai(e,"wall",1.2))}function Ho(){let e=Re(128,256),n=e.getContext("2d");n.fillStyle="#3b2a1c",n.fillRect(0,0,128,256);for(let i=0;i<128;i+=21)n.fillStyle=`rgba(0,0,0,${.3+X()*.2})`,n.fillRect(i,0,2,256),n.fillStyle=`rgba(255,210,150,${.04+X()*.05})`,n.fillRect(i+2,0,18,256);n.fillStyle="#1b1b1d",n.fillRect(0,28,128,16),n.fillRect(0,212,128,16),n.fillStyle="#5b5b60";for(let i=8;i<128;i+=24)n.beginPath(),n.arc(i,36,2.5,0,7),n.arc(i,220,2.5,0,7),n.fill();return n.save(),n.translate(128/2,256/2),n.rotate(-.55),n.fillStyle="#6d4c2d",n.fillRect(-120,-9,240,18),n.fillStyle="rgba(0,0,0,0.4)",n.fillRect(-120,-9,240,2),n.restore(),n.save(),n.translate(128/2,256/2),n.rotate(.55),n.fillStyle="#5e4125",n.fillRect(-120,-9,240,18),n.fillStyle="rgba(0,0,0,0.4)",n.fillRect(-120,-9,240,2),n.restore(),Te(n,128,256,8,"10,5,0",.5,10,40),Ue(n,128,256,700,.3),Be(Ai(e,"wood",1.2))}function _l(){let e=Re(128,128),n=e.getContext("2d");for(let i=0;i<128;i+=8){let s=n.createLinearGradient(i,0,i+8,0);s.addColorStop(0,"#2a0409"),s.addColorStop(.5,"#7a0f1c"),s.addColorStop(1,"#2a0409"),n.fillStyle=s,n.fillRect(i,0,8,128)}return Te(n,128,128,8,"0,0,0",.5,10,40),Ue(n,128,128,500,.3),Be(e)}function Ou(){let t=Re(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128);for(let n of[26,76]){let i=e.createRadialGradient(n+13,50,2,n+13,50,20);i.addColorStop(0,"rgba(8,2,2,0.95)"),i.addColorStop(1,"rgba(8,2,2,0)"),e.fillStyle=i,e.fillRect(n-8,28,42,44)}e.shadowColor="#ff9a00",e.shadowBlur=10,e.fillStyle="#e8d890",e.beginPath(),e.ellipse(39,50,8,5,0,0,7),e.ellipse(89,50,8,5,0,0,7),e.fill(),e.shadowBlur=0,e.fillStyle="#4a1a08",e.beginPath(),e.arc(40,50,2.6,0,7),e.arc(88,50,2.6,0,7),e.fill(),e.fillStyle="rgba(120,0,0,0.6)",e.fillRect(30,55,18,2),e.fillRect(80,55,18,2),e.fillStyle="rgba(20,6,6,0.6)",e.fillRect(60,70,3,6),e.fillRect(66,70,3,6),e.fillStyle="rgba(25,2,2,0.95)",e.beginPath(),e.moveTo(40,92),e.quadraticCurveTo(64,108,88,92),e.quadraticCurveTo(64,120,40,92),e.fill(),e.fillStyle="rgba(214,204,172,0.95)";for(let n=0;n<6;n++)e.fillRect(45+n*6.5,93+n%2*1,4,5+n%3);for(let n=0;n<5;n++)e.fillRect(48+n*7,106-Math.abs(n-2)*2,3,4);e.fillStyle="rgba(110,5,8,0.85)",e.fillRect(58,108,6,16),e.fillRect(72,106,3,10),e.strokeStyle="rgba(70,10,10,0.8)",e.lineWidth=2,e.beginPath(),e.moveTo(98,34),e.lineTo(104,74),e.stroke(),e.strokeStyle="rgba(40,10,10,0.7)",e.lineWidth=1;for(let n=0;n<6;n++)e.beginPath(),e.moveTo(98+n%2*6-3,40+n*6),e.lineTo(106-n%2*6,42+n*6),e.stroke();return Be(t,!1)}function zu(){let r=Re(64,64),t=r.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Be(r,!1)}function ku(){let r=Re(128,128),t=r.getContext("2d");for(let n=0;n<9;n++){let i=30+X()*68,s=30+X()*68,o=26+X()*34,a=t.createRadialGradient(i,s,0,i,s,o);a.addColorStop(0,"rgba(255,255,255,0.3)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,0,128,128)}let e=t.createRadialGradient(64,64,20,64,64,64);return e.addColorStop(0,"rgba(0,0,0,0)"),e.addColorStop(1,"rgba(0,0,0,1)"),t.globalCompositeOperation="destination-out",t.fillStyle=e,t.fillRect(0,0,128,128),Be(r,!1)}function Hu(r,t){let n=r.W*16,i=r.H*16,s=Re(n,i),o=s.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,n,i);let a=Sn("#4a3220",32).image,c=jM().image,l=tx().image,h=ex().image,u=Sn("#6a4a2a",40).image,d=Sn("#3b2a1e",24).image,f={wood:a,carpet:c,tile:l,concrete:h,stage:u,plank:d};for(let M=0;M<r.H;M++)for(let m=0;m<r.W;m++){let p=r.g[M][m];if(p==="#"||p===" ")continue;let b=t(m,M,p),w=f[b]||d,v=(m*37+M*11)%7*16,G=(M*29+m*5)%7*16;o.drawImage(w,v,G,16,16,m*16,M*16,16,16)}Te(o,n,i,140,"8,4,2",.5,12,60),Te(o,n,i,26,"70,0,0",.4,6,22),Te(o,n,i,20,"20,40,20",.25,8,30),Ue(o,n,i,12e3,.25);let g=Be(s,!1);return g.anisotropy=4,g}function Ri(r,t={}){let e=t.w||256,n=t.h||128,i=Re(e,n),s=i.getContext("2d");t.bg&&(s.fillStyle=t.bg,s.fillRect(0,0,e,n)),t.border&&(s.strokeStyle=t.border,s.lineWidth=4,s.strokeRect(4,4,e-8,n-8)),s.textAlign="center",s.textBaseline="middle";let o=r.length;return r.forEach((c,l)=>{let h=c.size||36;s.font=`${c.weight||"bold"} ${h}px ${c.font||"sans-serif"}`,s.fillStyle=c.color||"#fff",c.shadow&&(s.shadowColor=c.shadow,s.shadowBlur=10),s.fillText(c.text,e/2,n*(l+1)/(o+1)),s.shadowBlur=0}),Be(i,!1)}function Vu(r){let n=Re(256,160),i=n.getContext("2d");i.fillStyle="rgba(8,8,10,0.92)",i.fillRect(0,0,256,160),i.strokeStyle="rgba(210,190,140,0.8)",i.lineWidth=3,i.strokeRect(5,5,246,150),i.fillStyle="#e8e2d0",i.save(),i.translate(128,66);let s=(o,a,c,l)=>i.fillRect(o,a,c,l);switch(r.cls){case"shotgun":s(-100,-6,130,7),s(-100,3,130,7),s(30,-8,40,22),s(70,4,30,12);break;case"rifle":s(-105,-6,150,8),s(-30,2,40,10),s(45,-8,60,20),s(-10,12,10,18);break;case"lmg":s(-105,-6,150,9),s(-30,3,55,22),s(45,-8,60,20),s(-60,3,8,20);break;case"smg":s(-80,-7,110,10),s(-20,3,14,30),s(30,-8,50,18),s(-80,-9,24,4);break;case"pistol":s(-30,-8,70,12),s(10,4,20,28);break;default:s(-80,-8,140,14),s(10,4,20,24)}return i.restore(),i.textAlign="center",i.fillStyle="#e6d9b0",i.font="bold 26px sans-serif",i.fillText(r.name.toUpperCase(),128,112),i.fillStyle="#ffd24a",i.font="bold 22px sans-serif",i.fillText(`${r.price}`,128,140),Be(n,!1)}function Xu(){let t=Re(256,256),e=t.getContext("2d");e.fillStyle="#b4b4b4",e.fillRect(0,0,256,256),Te(e,256,256,40,"60,60,60",.45,10,40),Te(e,256,256,30,"200,200,200",.3,8,30),Ue(e,256,256,900,.25,!0),Ue(e,256,256,500,.2,!1);for(let n=0;n<70;n++){let i=X()*256,s=X()*256,o=1.5+X()*3;e.fillStyle=`rgba(${90+X()*80},${90+X()*80},${90+X()*80},0.9)`,e.beginPath(),e.ellipse(i,s,o,o*.7,X()*3,0,7),e.fill()}for(let n=0;n<90;n++){let i=X()*256,s=X()*256;e.strokeStyle=X()<.5?"rgba(40,40,30,0.6)":"rgba(210,210,190,0.5)",e.lineWidth=1,e.beginPath(),e.moveTo(i,s),e.lineTo(i+(X()-.5)*7,s-3-X()*6),e.stroke()}return Be(t)}function qu(){let t=Re(128,128),e=t.getContext("2d");e.fillStyle="#6d6f78",e.fillRect(0,0,128,128);for(let n=0;n<9;n++){let i=n*15+X()*6;e.fillStyle=`rgba(${X()<.5?"30,32,40":"150,155,170"},${.12+X()*.18})`,e.fillRect(0,i,128,6+X()*9)}Te(e,128,128,22,"20,24,30",.5,8,28),Te(e,128,128,8,"70,100,60",.32,8,22);for(let n=0;n<24;n++){e.strokeStyle="rgba(10,12,16,0.55)",e.lineWidth=1,e.beginPath();let i=X()*128,s=X()*128;e.moveTo(i,s);for(let o=0;o<4;o++)i+=(X()-.5)*18,s+=4+X()*10,e.lineTo(i,s);e.stroke()}return Ue(e,128,128,900,.4,!0),Ue(e,128,128,500,.3,!1),Be(t)}function Yu(){let e=Re(512,256),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"#050a1c"),i.addColorStop(.55,"#10234a"),i.addColorStop(1,"#2b4676"),n.fillStyle=i,n.fillRect(0,0,512,256);for(let s=0;s<260;s++){let o=.35+X()*.65,a=X()*256*.8;n.fillStyle=`rgba(255,255,${220+X()*35},${o*(1-a/256)})`;let c=X()<.08?2:1;n.fillRect(X()*512,a,c,c)}return Te(n,512,256,7,"120,150,220",.1,40,90),Be(e,!1)}function Zu(){let t=Re(128,128),e=t.getContext("2d"),n=e.createRadialGradient(64,64,8,64,64,64);return n.addColorStop(0,"rgba(210,225,255,0.9)"),n.addColorStop(.3,"rgba(150,185,255,0.25)"),n.addColorStop(1,"rgba(120,160,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),e.fillStyle="#eef3ff",e.beginPath(),e.arc(64,64,17,0,7),e.fill(),e.fillStyle="rgba(150,165,200,0.5)",e.beginPath(),e.arc(58,60,4,0,7),e.arc(70,69,3,0,7),e.fill(),Be(t,!1)}function vl(){let t=Re(64,64),e=t.getContext("2d");e.fillStyle="#4a3526",e.fillRect(0,0,64,64);for(let n=0;n<64;n+=4)e.fillStyle=`rgba(0,0,0,${.15+X()*.3})`,e.fillRect(n,0,2,64);return Ue(e,64,64,200,.4,!0),Be(t)}function $u(){let t=Re(128,128),e=t.getContext("2d");e.fillStyle="#c4c0b8",e.fillRect(0,0,128,128),Te(e,128,128,26,"60,52,44",.4,4,18),Te(e,128,128,12,"90,70,50",.3,6,20);for(let n=0;n<9;n++){let i=X()*128,s=X()*128,o=3+X()*9;e.fillStyle=`rgba(${90+X()*40},6,8,${.45+X()*.35})`,e.beginPath(),e.ellipse(i,s,o,o*(.5+X()*.6),X()*3,0,7),e.fill();for(let a=0;a<4;a++)e.beginPath(),e.arc(i+(X()-.5)*o*3,s+(X()-.5)*o*3,.8+X()*1.6,0,7),e.fill()}for(let n=0;n<6;n++){let i=X()*128;e.fillStyle="rgba(80,4,6,0.5)",e.fillRect(i,X()*128*.5,1.5+X(),10+X()*26)}for(let n=0;n<14;n++){e.strokeStyle=n<8?"rgba(60,100,80,0.35)":"rgba(20,10,8,0.55)",e.lineWidth=1,e.beginPath();let i=X()*128,s=X()*128;e.moveTo(i,s);for(let o=0;o<4;o++)i+=(X()-.5)*22,s+=(X()-.5)*22,e.lineTo(i,s);e.stroke()}return Ue(e,128,128,1400,.35,!0),Ue(e,128,128,500,.25,!1),Be(t)}function Ju(){let t=Re(64,64),e=t.getContext("2d"),n=e.createRadialGradient(32,32,2,32,32,32);return n.addColorStop(0,"rgba(0,0,0,0.75)"),n.addColorStop(.55,"rgba(0,0,0,0.4)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),Be(t,!1)}function wr(r){let e=Re(128,128),n=e.getContext("2d");n.clearRect(0,0,128,128);let i=(s,o,a,c=.8)=>{n.fillStyle=`rgba(${85+X()*35},5,7,${c})`,n.beginPath();for(let l=0;l<12;l++){let h=l/12*6.283,u=a*(.65+X()*.55);n.lineTo(s+Math.cos(h)*u,o+Math.sin(h)*u*.8)}n.fill();for(let l=0;l<9;l++)n.beginPath(),n.arc(s+(X()-.5)*a*3.2,o+(X()-.5)*a*2.6,.8+X()*2.2,0,7),n.fill()};if(r==="blood")i(64,64,26,.85),i(40,80,12,.7),i(92,50,9,.7);else if(r==="drip"){i(64,30,14,.85);for(let s=0;s<6;s++){let o=40+X()*48;n.fillStyle="rgba(90,4,6,0.85)",n.fillRect(o,30,2+X()*2,20+X()*70),n.beginPath(),n.arc(o+1.5,52+X()*70,2.5,0,7),n.fill()}}else if(r==="hand"){n.fillStyle="rgba(95,5,8,0.85)",n.fillRect(46,60,34,38);for(let s=0;s<4;s++)n.fillRect(46+s*9,28+(s===1||s===2?-6:4),7,36);n.save(),n.translate(40,78),n.rotate(-.8),n.fillRect(0,0,8,24),n.restore();for(let s=0;s<5;s++)n.fillRect(50+s*7,98,2,10+X()*18)}else if(r==="help"){n.font="bold 30px Impact, Arial Black, sans-serif",n.textAlign="center",n.fillStyle="rgba(120,6,10,0.92)",n.fillText("SOCORRO",64,62);for(let s=0;s<8;s++){let o=16+s*14+X()*6;n.fillRect(o,62,2.2,8+X()*40),n.beginPath(),n.arc(o+1,72+X()*40,2.2,0,7),n.fill()}}else if(r==="bullets")for(let s=0;s<9;s++){let o=30+X()*68,a=30+X()*68,c=n.createRadialGradient(o,a,0,o,a,7);c.addColorStop(0,"rgba(0,0,0,0.95)"),c.addColorStop(.5,"rgba(30,24,20,0.6)"),c.addColorStop(1,"rgba(30,24,20,0)"),n.fillStyle=c,n.fillRect(o-8,a-8,16,16),n.strokeStyle="rgba(20,14,10,0.5)",n.lineWidth=1;for(let l=0;l<4;l++)n.beginPath(),n.moveTo(o,a),n.lineTo(o+(X()-.5)*22,a+(X()-.5)*22),n.stroke()}else if(r==="crack"){n.strokeStyle="rgba(8,6,4,0.8)",n.lineWidth=1.6,n.beginPath();let s=60,o=6;n.moveTo(s,o);for(let a=0;a<12;a++)s+=(X()-.5)*18,o+=9+X()*6,n.lineTo(s,o),X()<.35&&(n.moveTo(s,o),n.lineTo(s+(X()-.5)*36,o+10+X()*10),n.moveTo(s,o));n.stroke()}else if(r==="poster"){n.fillStyle="rgba(205,190,150,0.95)",n.beginPath(),n.moveTo(24,10),n.lineTo(100,14),n.lineTo(96,60),n.lineTo(104,112),n.lineTo(28,118),n.lineTo(34,70),n.closePath(),n.fill(),n.fillStyle="rgba(70,20,16,0.9)",n.fillRect(38,24,52,14),n.fillStyle="rgba(40,30,24,0.7)";for(let s=0;s<6;s++)n.fillRect(38,50+s*9,40+X()*14,3);Te(n,128,128,5,"90,70,40",.3,4,12),i(86,100,8,.6)}else if(r==="debris"){for(let s=0;s<6;s++)n.save(),n.translate(20+X()*90,20+X()*90),n.rotate(X()*3.14),n.fillStyle=`rgb(${70+X()*40},${48+X()*24},${28+X()*14})`,n.fillRect(-26,-3,52+X()*20,5+X()*3),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(-26,1,70,2),n.restore();for(let s=0;s<7;s++)n.save(),n.translate(X()*128,X()*128),n.rotate(X()*3),n.fillStyle=`rgba(${210+X()*30},${205+X()*30},${180+X()*30},0.9)`,n.fillRect(-8,-6,14,11),n.restore();n.fillStyle="rgba(160,200,210,0.6)";for(let s=0;s<10;s++)n.beginPath(),n.moveTo(X()*128,X()*128),n.lineTo(X()*128,X()*128),n.lineTo(X()*128,X()*128),n.fill()}else if(r==="web"){n.strokeStyle="rgba(225,225,230,0.55)",n.lineWidth=1;for(let s=0;s<=6;s++){let o=s/6*Math.PI/2;n.beginPath(),n.moveTo(0,0),n.lineTo(Math.cos(o)*126,Math.sin(o)*126),n.stroke()}for(let s=20;s<126;s+=17){n.beginPath();for(let o=0;o<=6;o++){let a=o/6*Math.PI/2,c=s-o%2*5*0-3,l=Math.cos(a)*c,h=Math.sin(a)*c;o?n.quadraticCurveTo((l+Math.cos(a-.13)*c)/2*.92,(h+Math.sin(a-.13)*c)/2*.92,l,h):n.moveTo(l,h)}n.stroke()}}else if(r==="shaft"){let s=n.createLinearGradient(0,0,0,128);s.addColorStop(0,"rgba(160,190,255,0.5)"),s.addColorStop(1,"rgba(160,190,255,0)"),n.fillStyle=s,n.fillRect(0,0,128,128);let o=n.createLinearGradient(0,0,128,0);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.5,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(0,0,0,1)"),n.globalCompositeOperation="destination-out",n.fillStyle=o,n.fillRect(0,0,128,128)}else if(r==="fire")for(let[s,o]of[[56,"rgba(255,90,10,0.35)"],[36,"rgba(255,150,30,0.6)"],[18,"rgba(255,230,120,0.9)"]]){let a=n.createRadialGradient(64,78,2,64,78,s);a.addColorStop(0,o),a.addColorStop(1,"rgba(255,60,0,0)"),n.fillStyle=a,n.beginPath(),n.moveTo(64-s*.5,100),n.quadraticCurveTo(64-s*.7,54,64,128-s*1.8-30+30),n.quadraticCurveTo(64+s*.7,54,64+s*.5,100),n.closePath(),n.fill()}return Be(e,!1)}function Ku(){let e=Re(128,128),n=e.getContext("2d");n.fillStyle="#7a3a22",n.fillRect(0,0,128,128),Te(n,128,128,26,"110,50,20",.5,6,22),Te(n,128,128,18,"40,20,14",.5,5,18),n.fillStyle="rgba(25,14,10,0.7)";for(let i of[14,54,94])n.fillRect(0,i,128,6);n.fillStyle="rgba(220,200,60,0.55)",n.fillRect(0,28,128,14),n.fillStyle="rgba(20,20,20,0.6)";for(let i=0;i<12;i++)n.beginPath(),n.moveTo(i*12,28),n.lineTo(i*12+6,28),n.lineTo(i*12-2,42),n.lineTo(i*12-8,42),n.fill();for(let i=0;i<30;i++)n.fillStyle=`rgba(${150+X()*50},${70+X()*30},20,0.55)`,n.fillRect(X()*128,X()*128,1+X()*3,6+X()*28);return Ue(n,128,128,900,.35,!0),Be(e)}function ts(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new de,l=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Qu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let M=0;M<o[h].length;++M)f.push(o[h][M][d]);let g=Qu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Qu(r){let t,e,n,i=-1,s=0;for(let l=0;l<r.length;++l){let h=r[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new oe(o,e,n),c=0;for(let l=0;l<r.length;++l){let h=r[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let M=h.getComponent(d,g);a.setComponent(d+u,g,M)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Sr(r){let t=r*2654435761>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Bi(r,t,e,n){let i=r*374761393+t*668265263+e*2147483647+n*982451653|0;return i=(i^i>>13)*1274126177,((i^i>>16)>>>0)%1e5/1e5}function Vo(r,t,e,n=0){let i=Math.floor(r),s=Math.floor(t),o=Math.floor(e),a=r-i,c=t-s,l=e-o,h=a*a*(3-2*a),u=c*c*(3-2*c),d=l*l*(3-2*l),f=(g,M,m)=>g+(M-g)*m;return f(f(f(Bi(i,s,o,n),Bi(i+1,s,o,n),h),f(Bi(i,s+1,o,n),Bi(i+1,s+1,o,n),h),u),f(f(Bi(i,s,o+1,n),Bi(i+1,s,o+1,n),h),f(Bi(i,s+1,o+1,n),Bi(i+1,s+1,o+1,n),h),u),d)}var nx=(r,t,e,n)=>Vo(r,t,e,n)*.6+Vo(r*2.1,t*2.1,e*2.1,n+7)*.3+Vo(r*4.3,t*4.3,e*4.3,n+13)*.1;function ju(r,t,e,n){r=r.index?r.toNonIndexed():r;let i=r.attributes.position,s=new Map;for(let o=0;o<i.count;o++){let a=i.getX(o),c=i.getY(o),l=i.getZ(o),h=a.toFixed(3)+c.toFixed(3)+l.toFixed(3),u=s.get(h);u===void 0&&(u=(nx(a*e,c*e,l*e,n)-.5)*2*t,s.set(h,u));let d=Math.hypot(a,c,l)||1;i.setXYZ(o,a+a/d*u,c+c/d*u,l+l/d*u)}return r.computeVertexNormals(),r}function Xo(r,t,{seg:e=7,rings:n=8,bend:i=0,seed:s=0,noise:o=.12,dir:a=[0,1,0],uvRep:c=1}={}){let l=[],h=[],u=[],d=Sr(s+3),f=d()*6.28,g=(d()-.5)*i,M=(d()-.5)*i;for(let w=0;w<=n;w++){let v=w/n,G=v*r,C=g*v*v*r,P=M*v*v*r;for(let A=0;A<=e;A++){let x=A/e*Math.PI*2,y=1+(Vo(Math.cos(x)*1.5+5,G*1.3,Math.sin(x)*1.5,s)-.5)*2*o,_=t(v)*y;l.push(C+Math.cos(x+f)*_,G,P+Math.sin(x+f)*_),h.push(A/e*c,v*r*.4)}}for(let w=0;w<n;w++)for(let v=0;v<e;v++){let G=w*(e+1)+v,C=G+e+1;u.push(G,C,G+1,C,C+1,G+1)}let m=new de;m.setAttribute("position",new zt(l,3)),m.setAttribute("uv",new zt(h,2)),m.setIndex(u),m.computeVertexNormals();let p=new D(...a).normalize(),b=new Je().setFromUnitVectors(new D(0,1,0),p);return m.applyQuaternion(b),m}function ix(r,t,e=0,n=0){let i=r.index?r.toNonIndexed():r,s=i.attributes.position.count,o=new Float32Array(s*3),a=Sr(n+99);for(let c=0;c<s;c+=3){let l=1+(a()-.5)*e;for(let h=0;h<3;h++)o[(c+h)*3]=t[0]*l,o[(c+h)*3+1]=t[1]*l,o[(c+h)*3+2]=t[2]*l}return i.setAttribute("color",new oe(o,3)),i.attributes.uv||i.setAttribute("uv",new oe(new Float32Array(s*2),2)),i}var wl=r=>r.index?r.toNonIndexed():r;function td(r){return Xo(4.2,t=>.3*(1-t*.78)+.16*Math.pow(1-t,8),{seg:7,rings:9,bend:.5,seed:r,noise:.16,uvRep:1.5})}function ed(r,t=5){let e=Sr(r+11),n=[];for(let i=0;i<t;i++){let s=i/(t-1),o=1.5+s*2.7,a=(1.7-s*1.25)*(.9+e()*.2),c=8+(e()*4|0),l=[],h=[],u=[],d=[0,o+1.05-s*.3,0];l.push(...d),h.push(.72,.95,.72);let f=[];for(let p=0;p<c*2;p++){let b=p/(c*2)*Math.PI*2+e()*.15,w=p%2===0,v=a*(w?1+(e()-.5)*.35:.52),G=o-(w?.38+e()*.2:.02);f.push(l.length/3),l.push(Math.cos(b)*v,G,Math.sin(b)*v),w?h.push(.95,1.1,.8):h.push(.55,.7,.55)}let g=l.length/3;l.push(0,o-.18,0),h.push(.35,.45,.35);for(let p=0;p<f.length;p++){let b=f[p],w=f[(p+1)%f.length];u.push(0,w,b),u.push(g,b,w)}let M=new de;M.setAttribute("position",new zt(l,3)),M.setAttribute("color",new zt(h,3)),M.setIndex(u);let m=M.toNonIndexed();m.computeVertexNormals(),m.setAttribute("uv",new oe(new Float32Array(m.attributes.position.count*2),2)),n.push(m)}return ts(n)}function nd(r,t=.65){let e=ju(new vr(.6,2),.22,1.6,r);return e.scale(1.1+r%3*.1,t,.95),e.computeVertexNormals(),e}function id(r){let t=Sr(r+5),e=[];for(let n=0;n<4;n++){let i=ju(new vr(.4+t()*.2,1),.12,2.5,r+n);i.translate((t()-.5)*.6,.2+t()*.2,(t()-.5)*.6),e.push(ix(i,[.25+t()*.1,.42+t()*.12,.22],.35,r+n))}return ts(e)}function sd(r){let t=Sr(r+21),e=[Xo(5.2,i=>.26*(1-i*.9)+.1*Math.pow(1-i,6),{seg:6,rings:9,bend:.8,seed:r,noise:.2})],n=(i,s,o,a,c,l,h)=>{let u=Xo(c,d=>l*(1-d*.85),{seg:4,rings:3,bend:.4,seed:r+h*7+(c*100|0),noise:.15,dir:a});if(u.translate(i,s,o),e.push(u),h<2)for(let d=0;d<2;d++){let f=new D(...a).add(new D((t()-.5)*1.2,.3+t()*.5,(t()-.5)*1.2)).normalize(),g=new D(...a).multiplyScalar(c*(.5+d*.4));n(i+g.x,s+g.y,o+g.z,f.toArray(),c*.6,l*.55,h+1)}};for(let i=0;i<6;i++){let s=t()*6.28,o=2+t()*2.8,a=new D(Math.cos(s),.5+t()*.6,Math.sin(s)).normalize();n(0,o,0,a.toArray(),1.1+t()*.9,.07,0)}return ts(e.map(wl))}function rd(r){let t=Xo(2.2,e=>.2+.03*Math.sin(e*9),{seg:8,rings:7,bend:.25,seed:r,noise:.14});return t.rotateZ(Math.PI/2),t.translate(-1.1,0,0),t}function od(){let r=new Xe(.03,.05,.14,6);r.translate(0,.07,0);let t=new xn(.13,8,5,0,Math.PI*2,0,Math.PI/2);return t.scale(1,.7,1),t.translate(0,.14,0),ts([wl(r),wl(t)].map(e=>(e.attributes.uv||e.setAttribute("uv",new oe(new Float32Array(e.attributes.position.count*2),2)),e)))}function Ln(r,t,e,n=.05,i=2){let s=new xe(r,t,e,i*2,i*2,i*2),o=s.attributes.position,a=s.attributes.normal,c=r/2-n,l=t/2-n,h=e/2-n,u=new D;for(let d=0;d<o.count;d++){let f=o.getX(d),g=o.getY(d),M=o.getZ(d),m=Math.max(-c,Math.min(c,f)),p=Math.max(-l,Math.min(l,g)),b=Math.max(-h,Math.min(h,M));u.set(f-m,g-p,M-b);let w=u.length();w>1e-6&&(u.divideScalar(w),o.setXYZ(d,m+u.x*n,p+u.y*n,b+u.z*n),a.setXYZ(d,u.x,u.y,u.z))}return s}function ad(){let r=[[0,0],[.34,0],[.37,.04],[.4,.3],[.42,.52],[.4,.78],[.37,1],[.36,1.05],[.33,1.05],[.32,1.02],[0,1.02]].map(([t,e])=>new It(t,e));return new Wo(r,14)}function cd(){return Ln(.82,.42,.72,.12,2)}function ld(){let r=Ln(.82,.78,.14,.06,2),t=r.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e);t.setZ(e,t.getZ(e)-.08*(n*n)*1.6+.05*Math.max(0,i))}return r.computeVertexNormals(),r}var qo=4.5;function sx(r){let t=r>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var El=[[13,6],[43,6],[31,9],[48,41],[41,38],[26,37]];function hd(r){let t=r.game.map,e=sx(1337),n=r.q,i=E=>E==="#"||E===" ",s=(E,T)=>{var I,W;return((I=t.g[T])==null?void 0:I[E])==="."||((W=t.g[T])==null?void 0:W[E])==="T"},o={},a=E=>o[E]||(o[E]=new Ot({map:wr(E),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),c=new Pe(1,1),l={},h=(E,T,I,W,L,F)=>{let U=new De;U.position.copy(T),F?U.rotation.set(-Math.PI/2,0,I):U.rotation.y=I,U.scale.set(W,L,1),U.updateMatrix(),(l[E]||(l[E]=[])).push(U.matrix.clone())},u=[[1,0],[-1,0],[0,1],[0,-1]],d=[];for(let E=1;E<t.H-1;E++)for(let T=1;T<t.W-1;T++)if(t.g[E][T]==="#")for(let[I,W]of u)s(T+I,E+W)&&t.g[E+W][T+I]==="."&&d.push([T,E,I,W]);let f=(E,T,I,W,L)=>{let[F,U,J,et]=T,it=t.hAt(F+J,U+et);h(E,new D(F+.5+J*.508,I+it,U+.5+et*.508),Math.atan2(J,et),W,L,!1)},g=()=>d[Math.floor(e()*d.length)],M=Math.round(46*(n.maxAlive>=18?1:.6)),m=["blood","drip","hand","bullets","crack","poster","crack","drip","bullets","poster"];for(let E=0;E<M;E++){let T=g(),I=m[E%m.length],W=.8+e()*.9;f(I,T,1.2+e()*1.7,W,W*(I==="crack"?2.2:1))}let p=d.filter(E=>E[3]===1||E[3]===-1).filter((E,T)=>T%11===0).slice(0,3);for(let E of p)f("help",E,2,2.6,2.6);let b=[];for(let E=1;E<t.H-1;E++)for(let T=1;T<t.W-1;T++)(t.g[E][T]==="."||t.g[E][T]==="T")&&b.push([T,E]);let w=Math.round(50*(n.maxAlive>=18?1:.6));for(let E=0;E<w;E++){let[T,I]=b[Math.floor(e()*b.length)],W=t.hAt(T,I),L=E%3===0?"blood":E%3===1?"debris":"drip";h(L,new D(T+.5+(e()-.5)*.6,W+.012+E*3e-5,I+.5+(e()-.5)*.6),e()*6.28,1.2+e()*1.3,1.2+e()*1.3,!0)}for(let[E,T]of Object.entries(l)){let I=new Hn(c,a(E),T.length);T.forEach((W,L)=>I.setMatrixAt(L,W)),I.instanceMatrix.needsUpdate=!0,I.renderOrder=1,r.scene.add(I)}let v=new ae({map:wr("web"),transparent:!0,depthWrite:!1,side:$e,opacity:.8}),G=0;for(let[E,T]of b){if(G>=26)break;let I=[1,-1].find(F=>i(t.g[T][E+F])&&t.g[T][E+F]!==" "),W=[1,-1].find(F=>{var U,J;return i((U=t.g[T+F])==null?void 0:U[E])&&((J=t.g[T+F])==null?void 0:J[E])!==" "});if(!I||!W||e()<.5)continue;let L=new xt(new Pe(1.5,1.5),v);L.position.set(E+.5+I*.42,qo-.6,T+.5+W*.42),L.rotation.set(0,Math.atan2(-I,-W)+Math.PI/2*0,0),L.rotation.y=Math.atan2(I,W)+Math.PI,L.rotation.x=.15,L.scale.set(1,1,1),r.scene.add(L),G++}let C=new Ot({map:Sn("#2c1d12",24),color:10520688}),P=new Ot({color:3813162});for(let[E,T,I,W]of[[10,46,14,32],[4,38,34,43]]){for(let L=I+2;L<W;L+=4){let F=new xt(new xe(T-E,.28,.3),C);F.position.set((E+T)/2,qo-.14,L),r.scene.add(F)}for(let L=0;L<2;L++){let F=new xt(new Xe(.07,.07,W-I,6).rotateX(Math.PI/2),P);F.position.set(E+4+L*20+e()*4,qo-.45,(I+W)/2),r.scene.add(F)}}let A=new ae({color:789001});for(let E=0;E<18;E++){let[T,I]=b[Math.floor(e()*b.length)],W=.8+e()*1.6,L=new xt(new Xe(.012,.012,W,4),A);L.position.set(T+e(),qo-W/2,I+e()),L.rotation.z=(e()-.5)*.2,r.scene.add(L)}let x=Ku(),y=new Ot({map:x}),_=wr("fire");if(r.fires=[],El.forEach(([E,T],I)=>{var J;if(((J=t.g[T])==null?void 0:J[E])!=="c")return;let W=t.hAt(E,T),L=new Me;L.position.set(E+.5,W,T+.5);let F=new xt(ad(),y);F.position.y=0,L.add(F);for(let[et,it]of[[.15,.378],[.55,.422],[.92,.383]]){let ht=new xt(new $i(it,.016,5,16).rotateX(Math.PI/2),P);ht.position.y=et,L.add(ht)}let U=new xt(new $i(.345,.03,5,14).rotateX(Math.PI/2),P);if(U.position.y=1.05,L.add(U),I%2===0){let et=new xt(new Do(.36,10).rotateX(-Math.PI/2),new ae({color:16742946}));et.position.y=1.02,L.add(et);let it=new hn(new rn({map:_,transparent:!0,depthWrite:!1,blending:We,fog:!1}));it.scale.set(1.2,1.5,1),it.position.y=1.55,L.add(it);let ht=new hn(new rn({map:r.tex.glow,color:16747056,transparent:!0,depthWrite:!1,blending:We,opacity:.55}));ht.scale.set(5,4,1),ht.position.y=1.5,L.add(ht),r.fires.push({fire:it,glow:ht,ph:e()*6,x:E+.5,y:W+1.6,z:T+.5})}r.scene.add(L)}),n.fogParticles>=12){let E=new ae({map:wr("shaft"),transparent:!0,depthWrite:!1,blending:We,side:$e,opacity:.55,fog:!1});for(let T of t.windows){if(T.kind==="spawn")continue;let I=3.6,W=T.width||1.6,L=new Pe(W,I);L.translate(0,-I/2,0);let F=new xt(L,E);F.position.set(T.cx+T.n.x*.2,2.5+(T.fh||0),T.cz+T.n.z*.2),F.rotation.order="YXZ",F.rotation.y=Math.atan2(T.n.x,T.n.z),F.rotation.x=.55,r.scene.add(F)}}}function ud(r,t){if(r.fires)for(let e of r.fires){let n=.85+.15*Math.sin(t*11+e.ph)*Math.sin(t*7.3+e.ph*2);e.fire.scale.set(1.1*n,1.5*(.9+.2*Math.sin(t*9+e.ph)),1),e.glow.material.opacity=.45*n}}function Ce(r,t,e=0){let n=r*374761393+t*668265263+e*982451653|0;return n=(n^n>>13)*1274126177,((n^n>>16)>>>0)%1e4/1e4}function dd(r){r.scene.background=new Ct(924730),r.scene.fog=new Us(1452365,.017),r.camera.far=140,r.camera.updateProjectionMatrix(),r.gl.toneMappingExposure=1.35,r.ambient=new Qi(8229839,2),r.scene.add(r.ambient),r.hemi=new zs(10468607,2832938,1.3),r.scene.add(r.hemi),r.moonLight=new Hs(12177151,2.1),r.moonLight.position.set(-30,50,-20),r.scene.add(r.moonLight);let t=new xt(new xn(120,24,12),new ae({map:Yu(),side:sn,fog:!1,depthWrite:!1}));t.renderOrder=-10,r.sky=t,r.scene.add(t);let e=new hn(new rn({map:Zu(),fog:!1,depthWrite:!1,transparent:!0}));e.scale.set(34,34,1),e.position.set(-60,70,-70),r.moon=e,r.scene.add(e)}function fd(r){let t=r.game,e=t.map,n=e.W,i=e.H,s=e.cellKind,o=e.h,a=(V,tt)=>tt*n+V,c=(V,tt)=>o[a(Math.max(0,Math.min(n-1,V)),Math.max(0,Math.min(i-1,tt)))],l=[0];for(let V=0;V<n;V++)l.push(V+.5);l.push(n);let h=[0];for(let V=0;V<i;V++)h.push(V+.5);h.push(i);let u=l.length,d=h.length,f=new Float32Array(u*d*3),g=new Float32Array(u*d*3),M=new Float32Array(u*d*2),m=new Ct(12166270),p=new Ct(10129544),b=new Ct(5797951),w=new Ct(8748404),v=new Ct;for(let V=0;V<d;V++)for(let tt=0;tt<u;tt++){let st=Math.max(0,Math.min(n-1,Math.round(l[tt]-.5))),St=Math.max(0,Math.min(i-1,Math.round(h[V]-.5))),lt=0,B=0,S=0,O=0;for(let Z=-1;Z<=0;Z++)for(let mt=-1;mt<=0;mt++){let ct=Math.max(0,Math.min(n-1,Math.floor(l[tt])+mt+(l[tt]%1,0))),ut=Math.max(0,Math.min(i-1,Math.floor(h[V])+Z)),Ht=s[a(ct,ut)];v.copy(Ht===ee.OPEN?m:Ht===ee.TUNNEL?p:Ht===ee.MOUNT?w:b),lt+=v.r,B+=v.g,S+=v.b,O++}let K=.82+Ce(tt,V,3)*.3,$=V*u+tt;g[$*3]=lt/O*K,g[$*3+1]=B/O*K,g[$*3+2]=S/O*K,f[$*3]=l[tt],f[$*3+1]=e.hAtF(l[tt],h[V]),f[$*3+2]=h[V],M[$*2]=l[tt]/5,M[$*2+1]=h[V]/5}let G=[];for(let V=0;V<d-1;V++)for(let tt=0;tt<u-1;tt++){let st=V*u+tt,St=st+1,lt=st+u,B=lt+1;G.push(st,lt,St,St,lt,B)}let C=new de;C.setAttribute("position",new oe(f,3)),C.setAttribute("color",new oe(g,3)),C.setAttribute("uv",new oe(M,2)),C.setIndex(G),C.computeVertexNormals(),r.scene.add(new xt(C,new Ot({map:Xu(),vertexColors:!0})));let P=qu(),A=new Ot({map:P,color:13814724}),x=new xe(1,1,1),y=[],_=[];for(let V=0;V<i;V++)for(let tt=0;tt<n;tt++){let st=a(tt,V),St=s[st],lt=e.depthWalk[st],B=e.g[V][tt];St===ee.MOUNT&&lt<=9?y.push(st):St===ee.TUNNEL?_.push(st):St===ee.OPEN&&B>="A"&&B<="G"}let E=(V,tt,st)=>{let St=new Hn(x,A,Math.max(1,V.length)),lt=new jt,B=new Ct;return V.forEach((S,O)=>{let K=S%n,$=S/n|0,Z=tt(S),mt=st(S);lt.compose(new D(K+.5,(Z+mt)/2,$+.5),new Je,new D(1,mt-Z,1)),St.setMatrixAt(O,lt);let ct=.75+Ce(K,$,9)*.45;B.setRGB(ct,ct*.97,ct*.94),St.setColorAt(O,B)}),St.count=V.length,St.instanceMatrix.needsUpdate=!0,St.instanceColor&&(St.instanceColor.needsUpdate=!0),r.scene.add(St),St};E(y,V=>o[V]-2.5,V=>e.mtop[V]),E(_,V=>e.roof[V],V=>Math.max(e.roof[V]+1.5,e.mtop[V]));let T=[],I=[],W=[],L=[],F=[];for(let V=1;V<i-1;V++)for(let tt=1;tt<n-1;tt++){let st=a(tt,V);if(s[st]!==ee.TREE||e.depthWalk[st]>7)continue;let St=e.depthWalk[st],lt=Ce(tt,V,1),B=St<=1?1:St<=3?.8:.5;if(lt>B)continue;let S=tt+.15+Ce(tt,V,2)*.7,O=V+.15+Ce(tt,V,4)*.7,K=e.hAtF(S,O),$=.85+Ce(tt,V,5)*.7;Ce(tt,V,6)<.09&&St<=4?L.push([S,K,O,$]):(T.push([S,K,O,$]),I.push([S,K,O,$]),W.push([S,K,O,$])),St<=2&&Ce(tt,V,7)<.55&&F.push([tt+.5+(Ce(tt,V,8)-.5)*.4,e.hAtF(tt+.5,V+.5),V+.5,.8+Ce(tt,V,10)*.6])}let U=(V,tt,st,St,lt=1)=>{let B=new Hn(V,tt,Math.max(1,st.length)),S=new jt,O=new Ct,K=new Je;return st.forEach(([$,Z,mt,ct],ut)=>{K.setFromAxisAngle(new D(0,1,0),Ce(ut,3)*6.28),S.compose(new D($,Z+St*ct,mt),K,new D(ct*lt,ct*lt,ct*lt)),B.setMatrixAt(ut,S);let Ht=.8+Ce(ut,11)*.4;O.setRGB(Ht*.8,Ht,Ht*.85),B.setColorAt(ut,O)}),B.count=st.length,B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),r.scene.add(B),B},J=new Ot({map:vl(),color:11573894}),et=new Ot({color:3107651}),it=new Ot({color:3832397}),ht=(V,tt,st)=>V.filter((St,lt)=>lt%st===tt),Wt=new Ot({color:3830600,vertexColors:!0,flatShading:!0});for(let V=0;V<3;V++)U(td(V+1),J,ht(T,V,3),0),U(ed(V+1,4+V),Wt,ht(I,V,3),0);{let V=new Ot({map:vl(),color:8022626});for(let tt=0;tt<2;tt++)U(sd(tt+3),V,ht(L,tt,2),0)}let j=new Ot({color:9084804,vertexColors:!0,flatShading:!0});for(let V=0;V<3;V++)U(id(V+1),j,ht(F,V,3),0);let rt=[],Et=[],ft=[];for(let V=2;V<i-2;V++)for(let tt=2;tt<n-2;tt++){let st=a(tt,V);if(s[st]>ee.TUNNEL||e.g[V][tt]!==".")continue;let St=Ce(tt,V,20);ax.some(([lt,B])=>e.g[V+B][tt+lt]==="#")&&(St<.12?rt.push([tt+.5+(Ce(tt,V,21)-.5)*.6,e.hAtF(tt+.5,V+.5),V+.5,.45+Ce(tt,V,22)*.7]):St<.19?Et.push([tt+.5,e.hAtF(tt+.5,V+.5),V+.5,.7+Ce(tt,V,23)*.6]):St<.22&&ft.push([tt+.5,e.hAtF(tt+.5,V+.5),V+.5,1]))}let Pt=new Ot({map:P,color:10132648,flatShading:!0});for(let V=0;V<4;V++)U(nd(V+1,.5+V*.1),Pt,ht(rt,V,4),.18);U(od(),new ae({color:8060864}),Et,0);for(let V=0;V<2;V++)U(rd(V+1),J,ht(ft,V,2),.2);let Nt=new Ot({color:3877922}),Yt=new Ot({color:6969414});r.spawnGlows=[];for(let V of e.spawns){let tt=e.hAtF(V.x,V.z),st=new Me;st.position.set(V.x,tt,V.z);let St=new xt(new Xe(1.5,2.1,.35,10),Nt);St.position.y=.05,st.add(St);for(let S=0;S<4;S++){let O=S*1.7+Ce(S,1,30)*2,K=1.2+Ce(S,2,31)*1.2,$=new Me;$.position.set(Math.cos(O)*K,.1,Math.sin(O)*K),$.rotation.set((Ce(S,3,32)-.5)*.4,O,(Ce(S,4,33)-.5)*.4);let Z=new xt(new xe(.1,1.1+Ce(S,5,34)*.4,.1),Yt);Z.position.y=.55,$.add(Z);let mt=new xt(new xe(.55,.1,.1),Yt);mt.position.y=.85,$.add(mt),st.add($)}let lt=new xt(new Uo(.9,2.3,24),new ae({color:6750105,transparent:!0,opacity:.32,blending:We,depthWrite:!1,side:$e}));lt.rotation.x=-Math.PI/2,lt.position.y=.28,st.add(lt);let B=new hn(new rn({map:r.tex.glow,color:5635976,transparent:!0,opacity:.5,blending:We,depthWrite:!1}));B.scale.set(5,3.2,1),B.position.y=1.2,st.add(B),r.scene.add(st),r.spawnGlows.push({ring:lt,sp:B})}let ye=[];for(let V=0;V<i;V++)for(let tt=0;tt<n;tt++){let st=e.g[V][tt];st>="1"&&st<="9"&&ye.push(a(tt,V))}E(ye,V=>o[V]-1,V=>o[V]+3.4),r.winViews=[],r.doorViews={};let te=Ho();for(let V of Object.values(e.doors)){let tt=V.rect.x1-V.rect.x0,st=V.rect.z1-V.rect.z0,St=te.clone();St.needsUpdate=!0,St.repeat.set(V.vertical?st/2:tt/2,1);let lt=V.top-V.base,B=V.base+lt/2,S=new xt(new xe(tt,lt,st),new Ot({map:St,color:11901568})),O=new Me;O.position.set(V.cx,B,V.cz),O.add(S);let K=new ae({map:Ri([{text:V.name,size:26,color:"#e8dcc0"},{text:"ABRIR  "+V.price,size:44,color:"#ffcc33",shadow:"#000"}],{w:320,h:140,bg:"rgba(10,8,6,0.85)",border:"#a98a4a"}),transparent:!0}),$=(mt,ct)=>{let ut=new xt(new Pe(1.9,.85),K);ut.position.set(...mt),ut.rotation.y=ct,O.add(ut)},Z=1.7-lt/2-(V.base+.4-(V.base+.4));V.vertical?($([tt/2+.02,Z,0],Math.PI/2),$([-tt/2-.02,Z,0],-Math.PI/2)):($([0,Z,st/2+.02],0),$([0,Z,-st/2-.02],Math.PI)),r.scene.add(O),r.doorViews[V.letter]={grp:O,open:!1,t:0,d:V,cy:B,hgt:lt}}let we=r.q.fogParticles?90:40,k=new Float32Array(we*3);r.fireflies={N:we,pos:k,seed:Array.from({length:we},(V,tt)=>[Ce(tt,1,50)*6.28,Ce(tt,2,51)*6.28,.3+Ce(tt,3,52)])};let on=new de;on.setAttribute("position",new oe(k,3)),r.fireflies.pts=new Ns(on,new Ti({size:.16,color:14221178,map:r.tex.glow,transparent:!0,blending:We,depthWrite:!1})),r.fireflies.pts.frustumCulled=!1,r.scene.add(r.fireflies.pts)}var rx=new Ct(11710648),ox=new Ct(8229839),ax=[[1,0],[-1,0],[0,1],[0,-1]];function pd(r,t){let e=r.game,n=e.player,i=e.map,s=r.time;r.sky.position.set(r.camera.position.x,0,r.camera.position.z),r.moon.position.set(r.camera.position.x-60,70,r.camera.position.z-70);let o=Math.floor(n.x),a=Math.floor(n.z),c=o>=0&&a>=0&&o<i.W&&a<i.H&&i.roof[a*i.W+o]>0,l=Math.min(1,t*4);r.ambient.intensity+=((c?1.7:2)-r.ambient.intensity)*l,r.ambient.color.lerp(c?rx:ox,l),r.hemi.intensity+=((c?.7:1.3)-r.hemi.intensity)*l,r.moonLight.intensity+=((c?0:2.1)-r.moonLight.intensity)*l;for(let u of r.spawnGlows){let d=.75+.25*Math.sin(s*2.2);u.ring.material.opacity=.3*d,u.sp.material.opacity=.45*d}let h=r.fireflies;for(let u=0;u<h.N;u++){let[d,f,g]=h.seed[u];h.pos[u*3]=n.x+Math.sin(d+s*.2*g)*(4+u%9),h.pos[u*3+2]=n.z+Math.cos(f+s*.17*g)*(4+u*7%9),h.pos[u*3+1]=i.hAtF(h.pos[u*3],h.pos[u*3+2])+.8+Math.sin(s*g+u)*.5+u%3*.4}h.pts.geometry.attributes.position.needsUpdate=!0}var Fe=(r,t={})=>new Ot({color:r,...t}),Kt=Fe(2763825),Ne=Fe(4935253),vt=Fe(1711136),es=Fe(3553846),Ke=Fe(1447706),ns=Fe(2434603),be=Fe(9277590),md=Fe(11569722),qe=Fe(921104),Yo=Fe(8010266),Tl=new ae({color:6750071}),Er=Fe(3397210,{emissive:1018410}),gd=null,Md=null,En=()=>gd||(gd=Fe(9067060,{map:Sn("#8a5a34",16)})),Ci=()=>Md||(Md=Fe(5913122,{map:Sn("#5a3a22",16)})),is=Fe(2828324),qs=Fe(1841687),bd=Fe(1118481),Zo=Fe(3820090),wd=Fe(2898476),kx=Fe(13213820);function Al(r){return{box(e,n,i,s,o,a,c,l=0,h=0,u=0){let d=new xt(new xe(e,n,i),s);return d.position.set(o,a,c),d.rotation.set(l,h,u),r.add(d),d},cyl(e,n,i,s,o,a,c,l=8){let h=new xt(new Xe(n,e,i,l).rotateX(Math.PI/2),s);return h.position.set(o,a,c),r.add(h),h},cylY(e,n,i,s,o,a,c=8){let l=new xt(new Xe(e,e,n,c),i);return l.position.set(s,o,a),r.add(l),l}}}function cx(r,t,e,n,i=!0){let s=Al(r);s.box(.075,.07,.085,is,t,e,n+.03),s.box(.06,.012,.07,bd,t,e+.04,n+.03),s.box(.026,.026,.07,is,t-.05,e+.012,n-.005,0,.35,0),s.box(.022,.022,.04,qs,t-.058,e+.012,n-.04,0,.5,0);for(let o=0;o<3;o++)s.box(.022,.024,.06,is,t+.042,e-.012-o*.026,n-0),s.box(.022,.024,.03,qs,t+.036,e-.012-o*.026,n-.04);i&&(s.box(.02,.02,.06,is,t+.03,e+.03,n-.04),s.box(.018,.018,.03,qs,t+.03,e+.028,n-.085)),s.box(.07,.065,.07,qs,t,e+.015,n+.1),s.box(.095,.09,.24,Zo,t+.005,e+0,n+.26,.28,0,0),s.box(.1,.095,.05,wd,t+.005,e+.01,n+.15,.28,0,0),s.box(.105,.1,.3,Zo,t+.01,e-.02,n+.5,.42,0,0)}function xd(r,t,e,n,i=!0){let s=Al(r);s.box(.085,.045,.085,is,t-.005,e-.045,n),s.box(.07,.012,.06,bd,t-.005,e-.072,n);for(let o=0;o<4;o++)s.box(.022,.05,.02,is,t+.047,e-.015,n-.032+o*.022),s.box(.02,.018,.02,qs,t+.035,e+.018,n-.032+o*.022);s.box(.026,.026,.065,is,t-.052,e-.01,n-.012,0,-.3,.3),s.box(.07,.06,.07,qs,t-.01,e-.05,n+.08),s.box(.09,.085,.32,Zo,t-.03,e-.075,n+.28,0,.1,0),s.box(.095,.09,.05,wd,t-.025,e-.07,n+.14,0,.1,0),s.box(.1,.095,.3,Zo,t-.07,e-.1,n+.55,.12,.2,0)}function lx(r,t,e,n=.06){r.box(.01,.028,.012,vt,0,n+.014,t),r.box(.004,.012,.004,be,0,n+.034,t),r.box(.03,.016,.014,vt,0,n,e),r.box(.006,.014,.01,vt,-.011,n+.014,e),r.box(.006,.014,.01,vt,.011,n+.014,e)}function Wn(r,t,e,n=.09){r.box(.012,.01,n,Kt,0,t-.03,e),r.box(.012,.035,.01,Kt,0,t-.012,e-n/2),r.box(.012,.035,.01,Kt,0,t-.012,e+n/2),r.box(.008,.026,.008,vt,0,t-.01,e+n*.15,.3,0,0)}function hx(r,t,e,n,i,s,o,a,c,l){for(let h=0;h<e;h++)r.box(a,c,l,t,n,i,s+h*o)}var yd={m1911:{muzzle:-.31,grip:[-.08,.02],fore:null},olympia:{muzzle:-.64,grip:[-.06,.12],fore:[-.03,-.2]},stakeout:{muzzle:-.58,grip:[-.1,.12],fore:[-.04,-.3]},m14:{muzzle:-.66,grip:[-.07,.12],fore:[-.05,-.28]},mp40:{muzzle:-.56,grip:[-.08,.04],fore:[-.17,-.14]},ak74u:{muzzle:-.58,grip:[-.1,.07],fore:[-.045,-.3]},mp5k:{muzzle:-.5,grip:[-.1,.06],fore:[-.14,-.14]},galil:{muzzle:-.76,grip:[-.1,.08],fore:[-.04,-.34]},commando:{muzzle:-.7,grip:[-.1,.07],fore:[-.05,-.3]},rpk:{muzzle:-.88,grip:[-.1,.09],fore:[-.05,-.34]},raygun:{muzzle:-.56,grip:[-.1,.04],fore:[-.05,-.2]}};function $o(r,t=!1){let e=new Me,n=Al(e),i=yd[r]||yd.m1911;switch(r){case"m1911":{n.box(.032,.048,.27,Ne,0,0,-.13),n.box(.034,.012,.26,vt,0,.03,-.13),hx(n,vt,6,0,0,0,0,0,0,0);for(let s=0;s<6;s++)n.box(.036,.04,.006,vt,0,.003,-.01+s*.012-0);for(let s=0;s<4;s++)n.box(.036,.04,.006,vt,0,.003,-.205+s*.011);n.box(.002,.018,.05,qe,.017,.012,-.1),n.box(.026,.03,.24,Kt,0,-.034,-.1),n.box(.024,.012,.06,Kt,0,-.045,-.235),n.cyl(.011,.011,.03,be,0,-.005,-.27),n.cyl(.006,.006,.02,vt,0,-.005,-.295),lx(n,-.255,-0,.026),n.box(.026,.05,.05,Kt,0,-.045,.06,-.25,0,0),n.box(.008,.026,.04,Kt,0,-.01,.03),n.box(.01,.02,.012,vt,0,.024,.012,.4,0,0),n.box(.006,.014,.03,be,-.018,-.016,-.03);for(let s of[-1,1])n.box(.006,.085,.066,En(),s*.019,-.095,.04,-.22,0,0);for(let s=0;s<4;s++)for(let o of[-1,1])n.box(.007,.005,.06,Ci(),o*.02,-.07-s*.017,.045-s*.014,-.22,0,0);n.box(.024,.014,.05,Ne,0,-.145,.057,-.22,0,0),n.box(.02,.02,.012,vt,0,-.018,-.145),Wn(n,0,-.01,.075);break}case"olympia":{for(let s of[-1,1])n.cyl(.0175,.0175,.58,Kt,s*.0185,.012,-.34,10),n.cyl(.0125,.0125,.012,qe,s*.0185,.012,-.636,10),n.box(.009,.012,.09,vt,s*.0185,-.01,-.07);n.box(.016,.01,.56,be,0,.034,-.34),n.cyl(.005,.005,.012,md,0,.044,-.62),n.box(.07,.056,.16,Ne,0,-.005,-.01),n.box(.074,.06,.012,be,0,-.005,-.09);for(let s of[-1,1])n.box(.014,.03,.016,Kt,s*.022,.04,.05,-.5,0,0),n.box(.01,.014,.012,vt,s*.022,.056,.062);n.box(.03,.008,.012,be,0,.026,.07),n.box(.048,.046,.26,En(),0,-.045,-.2),n.box(.054,.012,.26,Ci(),0,-.07,-.2),n.box(.01,.03,.01,be,0,-.075,-.075),n.box(.05,.06,.1,En(),0,-.02,.12,0,0,0),n.box(.05,.085,.2,En(),0,-.045,.27,-.16,0,0),n.box(.052,.1,.014,qe,0,-.06,.38,-.16,0,0);for(let s=0;s<5;s++)n.box(.051,.004,.14,Ci(),0,-.035-s*.012,.25,-.16,0,0);Wn(n,-.01,.07,.1),n.box(.006,.02,.008,vt,.01,-.02,.05,.3,0,0);break}case"stakeout":{n.cyl(.0185,.0185,.5,vt,0,.018,-.32,10),n.cyl(.015,.015,.01,qe,0,.018,-.572,10),n.cyl(.015,.015,.42,Ne,0,-.025,-.28,8),n.cyl(.02,.02,.016,be,0,-.025,-.495,8),n.box(.032,.012,.4,be,0,.038,-.3);for(let s=0;s<14;s++)n.box(.034,.003,.008,vt,0,.0445,-.12-s*.026);n.cyl(.005,.005,.014,md,0,.043,-.545,6),n.box(.062,.066,.24,Kt,0,-0,.03),n.box(.002,.016,.06,qe,.032,.012,.02),n.box(.066,.02,.05,Ne,0,-.03,.15),n.box(.058,.052,.19,En(),0,-.032,-.31);for(let s=0;s<6;s++)n.box(.06,.054,.006,Ci(),0,-.032,-.4+s*.03);n.box(.012,.012,.012,vt,0,-.03,-.17),n.box(.048,.08,.1,En(),0,-.07,.15,.55,0,0);for(let s=0;s<3;s++)n.box(.05,.003,.085,Ci(),0,-.06-s*.015,.145+s*.008,.55,0,0);n.box(.05,.062,.1,qe,0,-.025,.35,-.12,0,0),Wn(n,-.01,.1,.09);break}case"m14":{n.cyl(.0105,.0105,.5,vt,0,.022,-.36,8),n.cyl(.015,.012,.06,vt,0,.022,-.64,8);for(let s=0;s<3;s++)n.box(.007,.034,.012,qe,0,.022,-.625-s*.015);n.cyl(.012,.012,.15,Ne,0,-.005,-.5,8),n.box(.006,.05,.012,vt,0,.055,-.6),n.box(.032,.012,.012,vt,0,.082,-.6),n.box(.034,.045,.3,Kt,0,.01,-.13),n.box(.034,.006,.1,be,0,.037,-.17),n.cyl(.011,.011,.018,vt,-.001,.045,.02,8),n.box(.002,.014,.06,qe,.018,.015,-.1),n.box(.007,.007,.07,be,.02,0,-.05),n.box(.014,.02,.014,be,.025,0,-.01),n.box(.05,.05,.5,En(),0,-.032,-.2),n.box(.044,.01,.16,Ci(),0,.014,-.4),n.box(.046,.026,.2,En(),0,-.018,-.46),n.box(.05,.08,.28,En(),0,-.05,.17,-.1,0,0),n.box(.052,.095,.014,qe,0,-.06,.315,-.1,0,0),n.box(.034,.1,.04,Ne,0,-.1,-.12),n.box(.036,.012,.045,be,0,-.152,-.12),n.box(.01,.01,.01,be,.027,-.04,-.36),Wn(n,-.02,.05,.1);break}case"mp40":{n.cyl(.0205,.0205,.3,es,0,.005,-.1,10),n.cyl(.0205,.0205,.012,Ne,0,.005,.054,10),n.cyl(.0185,.0185,.2,es,0,.012,-.36,10);for(let s=0;s<6;s++)n.box(.042,.011,.012,qe,0,.012,-.28-s*.026);n.cyl(.0085,.0085,.05,vt,0,.012,-.5,8),n.box(.034,.02,.02,vt,0,.04,-.5),n.box(.005,.02,.008,be,0,.056,-.5),n.box(.01,.014,.012,vt,0,.045,-.03),n.box(.026,.008,.012,vt,0,.037,-.03),n.box(.01,.01,.07,be,.024,.014,-.1),n.box(.016,.016,.016,vt,.03,.014,-.04),n.box(.038,.07,.15,ns,0,-.045,.01);for(let s=0;s<6;s++)n.box(.04,.062,.005,Ke,0,-.045,-.055+s*.022);n.box(.034,.075,.05,ns,0,-.1,.06,-.22,0,0),n.box(.026,.28,.04,Ne,0,-.18,-.12);for(let s=0;s<7;s++)n.box(.028,.004,.042,vt,0,-.07-s*.034,-.12);n.box(.034,.014,.05,Kt,0,-.325,-.12),n.box(.01,.012,.16,Kt,.017,-.04,.18),n.box(.01,.012,.16,Kt,-.017,-.04,.18),n.box(.044,.05,.016,Kt,0,-.04,.27),Wn(n,-.01,.03,.07);break}case"ak74u":{n.box(.044,.06,.26,es,0,0,-.06),n.box(.046,.016,.26,Ne,0,.035,-.06);for(let s=0;s<4;s++)n.box(.048,.01,.006,vt,0,.037,-.14+s*.05);n.cyl(.0105,.0105,.2,vt,0,.02,-.35,8),n.cyl(.0125,.0125,.026,vt,0,.02,-.28,8),n.cyl(.011,.011,.14,Kt,0,.044,-.3,8),n.cyl(.012,.016,.07,vt,0,.02,-.5,8);for(let s=0;s<2;s++)n.box(.036,.007,.012,qe,0,.02,-.51-s*.02);n.box(.006,.04,.008,vt,0,.06,-.47),n.box(.026,.01,.01,vt,0,.082,-.47),n.box(.022,.012,.028,vt,0,.049,-.17),n.box(.042,.042,.13,ns,0,-.014,-.32);for(let s=0;s<5;s++)n.box(.044,.044,.005,Ke,0,-.014,-.37+s*.022);n.box(.008,.008,.05,be,.027,.02,-.05),n.box(.012,.016,.014,be,.03,.016,-.02),n.box(.032,.09,.05,Yo,0,-.085,-.075,.12,0,0),n.box(.032,.08,.05,Yo,0,-.165,-.04,.3,0,0),n.box(.034,.012,.052,vt,0,-.21,-.02,.3,0,0);for(let s=0;s<4;s++)n.box(.034,.003,.05,Ke,0,-.06-s*.03,-.07+s*.012,.2,0,0);n.box(.034,.075,.046,Ke,0,-.065,.075,-.3,0,0),n.box(.011,.011,.17,Kt,.021,0,.2),n.box(.011,.011,.17,Kt,-.021,0,.2),n.box(.05,.075,.014,Ne,0,0,.29),n.box(.011,.06,.011,Kt,0,-0,.12),Wn(n,-.01,.03,.08);break}case"mp5k":{n.box(.044,.062,.22,Ke,0,0,-.05),n.cyl(.0095,.0095,.18,vt,0,.012,-.28,8),n.cyl(.0125,.0125,.03,vt,0,.012,-.4,8);for(let s=0;s<3;s++)n.box(.028,.006,.01,qe,0,.012,-.4-s*.012);n.box(.046,.05,.16,Ke,0,-.008,-.24);for(let s=0;s<5;s++)n.box(.048,.003,.14,ns,0,.012-s*.012,-.24);n.box(.032,.05,.03,Ke,0,-.07,-.3);for(let s=0;s<4;s++)n.box(.034,.004,.032,qe,0,-.05-s*.012,-.3);n.cylY(.014,.022,vt,0,.046,-.01,8),n.box(.008,.028,.01,vt,0,.044,-.36),n.cylY(.01,.01,vt,0,.048,-.37,8),n.box(.036,.04,.07,Ke,0,-.03,.08),n.box(.034,.075,.046,Ke,0,-.075,.09,-.3,0,0),n.box(.008,.018,.012,be,-.024,-.02,.07),n.box(.028,.1,.045,Ke,0,-.08,-.07,.07,0,0),n.box(.028,.08,.045,Ke,0,-.17,-.052,.17,0,0),n.box(.03,.012,.048,Kt,0,-.215,-.04,.17,0,0),n.box(.012,.016,.07,Kt,0,0,.14),n.box(.04,.05,.018,ns,0,0,.18),n.cyl(.011,.011,.03,Kt,0,0,.205,8),n.box(.008,.008,.05,be,.026,.018,-.07),Wn(n,-.01,.06,.07);break}case"galil":{n.box(.042,.062,.34,es,0,0,-.08),n.box(.044,.014,.34,Ne,0,.037,-.08),n.cyl(.0115,.0115,.3,vt,0,.02,-.44,8),n.cyl(.015,.015,.07,vt,0,.02,-.74,8);for(let s=0;s<3;s++)n.box(.006,.036,.01,qe,0,.02,-.73+s*.018);n.cyl(.014,.014,.03,Kt,0,.026,-.56,8),n.cyl(.008,.008,.2,Kt,0,.046,-.48,6),n.box(.054,.046,.22,Ke,0,-.005,-.36);for(let s=0;s<8;s++)n.box(.056,.048,.005,ns,0,-.005,-.455+s*.026);n.box(.022,.04,.012,vt,0,.065,-.62),n.box(.004,.026,.004,be,0,.09,-.62),n.box(.008,.044,.01,vt,-.011,.066,-.62),n.box(.008,.044,.01,vt,.011,.066,-.62),n.box(.044,.01,.012,vt,0,.056,-.05),n.box(.01,.03,.012,vt,.014,.07,-.05),n.box(.01,.03,.012,vt,-.014,.07,-.05),n.box(.012,.012,.012,Kt,.032,.02,-.07),n.box(.008,.008,.07,be,.026,.022,-.1),n.box(.034,.095,.05,Ne,0,-.08,-.08,.1,0,0),n.box(.034,.085,.05,Ne,0,-.16,-.055,.25,0,0);for(let s=0;s<4;s++)n.box(.036,.003,.05,vt,0,-.06-s*.03,-.075+s*.012,.18,0,0);n.box(.034,.075,.046,Ke,0,-.075,.085,-.3,0,0),n.box(.01,.012,.22,Kt,.02,.012,.28),n.box(.01,.012,.22,Kt,-.02,.012,.28),n.box(.01,.07,.012,Kt,.02,-.02,.2),n.box(.01,.06,.012,Kt,-.02,-.02,.2),n.box(.054,.08,.016,qe,0,-.01,.395),Wn(n,-.01,.045,.08);break}case"commando":{n.box(.04,.052,.2,es,0,0,-.01),n.box(.038,.04,.14,es,0,-.045,.01),n.box(.01,.026,.05,vt,0,.048,0),n.box(.01,.008,.14,Ne,0,.066,-.02),n.box(.01,.018,.012,vt,0,.058,.04),n.cylY(.01,.02,vt,0,.03,.06,8),n.box(.024,.012,.05,vt,0,.027,.08),n.cyl(.0105,.0105,.34,vt,0,.012,-.32,8),n.box(.048,.056,.15,Ke,0,-.006,-.19);for(let s=0;s<6;s++)n.box(.05,.003,.14,ns,0,.018-s*.012,-.19);n.cyl(.0165,.0165,.17,Kt,0,.012,-.6,10);for(let s=0;s<4;s++)n.box(.036,.003,.008,vt,0,.012,-.55-s*.03);n.box(.012,.05,.02,vt,0,.044,-.38),n.box(.004,.02,.004,be,0,.07,-.38),n.box(.032,.1,.05,Ne,0,-.1,-.03,.08,0,0),n.box(.032,.012,.052,vt,0,-.155,-.02,.08,0,0);for(let s=0;s<4;s++)n.box(.034,.003,.05,vt,0,-.07-s*.025,-.03,.08,0,0);n.box(.034,.075,.046,Ke,0,-.092,.09,-.3,0,0),n.box(.014,.014,.1,Ne,0,-.018,.2),n.box(.04,.052,.2,Ke,0,-.03,.27,.05,0,0),n.box(.042,.06,.014,qe,0,-.03,.375,.05,0,0),n.box(.01,.014,.02,be,.021,-.016,0),Wn(n,-.02,.04,.08);break}case"rpk":{n.box(.044,.064,.3,es,0,0,-.1),n.box(.046,.014,.3,Ne,0,.038,-.1),n.cyl(.0125,.0125,.52,vt,0,.02,-.52,8),n.cyl(.0145,.0145,.05,vt,0,.02,-.82,8);for(let s=0;s<3;s++)n.box(.034,.006,.01,qe,0,.02,-.82-s*.012);n.cyl(.01,.01,.34,Kt,0,.048,-.52,6),n.box(.05,.05,.24,En(),0,-.008,-.44),n.box(.044,.014,.18,Ci(),0,.032,-.45),n.box(.012,.036,.012,vt,0,.06,-.78),n.box(.03,.01,.014,vt,0,.086,-.78),n.box(.024,.018,.026,vt,0,.052,-.14),n.cyl(.004,.004,.18,Kt,-.016,-.04,-.68,5),n.cyl(.004,.004,.18,Kt,.016,-.04,-.68,5),n.box(.044,.016,.02,Kt,0,-.03,-.6),n.box(.034,.1,.06,Yo,0,-.1,-.1,.06,0,0),n.box(.034,.1,.06,Yo,0,-.2,-.085,.14,0,0),n.box(.036,.014,.064,vt,0,-.255,-.07,.14,0,0);for(let s=0;s<6;s++)n.box(.036,.003,.06,Ke,0,-.06-s*.034,-.1+s*.01,.1,0,0);n.box(.034,.075,.046,Ci(),0,-.075,.08,-.3,0,0),n.box(.048,.074,.3,En(),0,-.01,.31,0,0,0),n.box(.044,.05,.12,En(),0,0,.14),n.box(.05,.084,.014,qe,0,-.02,.465),n.box(.008,.008,.05,be,.028,.02,-.05),n.box(.012,.016,.014,be,.03,.02,-.02),Wn(n,-.01,.045,.08);break}case"raygun":{n.cyl(.04,.04,.26,Ne,0,0,-.03,14),n.cyl(.03,.025,.2,Kt,0,0,-.27,12);for(let s=0;s<4;s++){let o=new xt(new $i(.036-s*.003,.008,6,14),Tl);o.position.set(0,0,-.14-s*.05),e.add(o)}n.cyl(.02,.012,.1,Er,0,0,-.43,10),n.cyl(.014,.014,.012,Tl,0,0,-.485,10),n.box(.012,.13,.16,Er,0,.09,-.1),n.box(.012,.1,.12,vd(),0,-.07,-.13),n.box(.1,.012,.12,vd(),0,.01,-.12),n.cyl(.018,.018,.1,Er,.052,.012,0,8),n.cyl(.018,.018,.1,Er,-.052,.012,0,8),n.cyl(.022,.022,.014,Kt,.052,.012,.055,8),n.cyl(.022,.022,.014,Kt,-.052,.012,.055,8),n.box(.05,.1,.06,Kt,0,-.08,.05,-.3,0,0);for(let s=0;s<3;s++)n.box(.052,.006,.062,vt,0,-.06-s*.02,.05-s*.006,-.3,0,0);n.box(.06,.07,.16,Ne,0,-.01,.17),n.cyl(.03,.03,.012,Tl,0,-.01,.255,10),n.box(.012,.04,.1,Er,0,.055,.1),Wn(n,-0,0,.08);break}default:n.box(.05,.07,.4,Kt,0,0,-.2)}if(!t){let[s,o]=i.grip;cx(e,0,s+.006,o),i.fore?xd(e,0,i.fore[0],i.fore[1]):xd(e,-.012,-.075,.035,!1)}return{group:e,muzzle:new D(0,0,i.muzzle)}}var _d=null,vd=()=>_d||(_d=Fe(5922406));var _t={SKIN:0,SHIRT:1,PANTS:2,DARK:3,BONE:4,BLOOD:5,HAIR:6,SLEEVE:7,MOUTH:8,LOWLEG:9,RIB:10,SCALP:11},Sd=new jt,ux=new Je,dx=new wn,ai=(r,t,e,n=7)=>new Xe(r,t,e,n,1),Qt=(r,t,e)=>{let n=Math.min(.03,Math.min(r,t,e)*.32);return n>.004?Ln(r,t,e,n,1):new xe(r,t,e)};function Lt(r,t,e,n,i,s=0,o=0,a=0,c=1,l=1,h=1){let u=r.clone();return Sd.compose(new D(e,n,i),ux.setFromEuler(dx.set(s,o,a)),new D(c,l,h)),u.applyMatrix4(Sd),u.setAttribute("role",new zt(new Float32Array(u.attributes.position.count).fill(t),1)),u}var ss=r=>ts(r,!1),Rl=null;function fx(){if(Rl)return Rl;let r={};r.pelvis=ss([Lt(ai(.2,.18,.26,8),_t.PANTS,0,0,0,0,0,0,1.2,1,.78),Lt(Qt(.46,.05,.22),_t.DARK,0,.12,0),Lt(Qt(.06,.05,.02),_t.BONE,0,.12,.115)]);let t=[];for(let e=0;e<6;e++){let n=e/6*Math.PI*2;t.push(Lt(Qt(.1+e%2*.03,.13+e%3*.05,.012),_t.SHIRT,Math.sin(n)*.255,0-e%3*.015,Math.cos(n)*.16,.12,n,0))}return r.torso=ss([Lt(ai(.21,.17,.58,8),_t.SHIRT,0,.31,0,0,0,0,1.3,1,.78),Lt(Qt(.58,.11,.23),_t.SHIRT,0,.58,0),Lt(Qt(.5,.05,.2),_t.SHIRT,0,.03,0),Lt(Qt(.14,.03,.05),_t.SHIRT,-.09,.64,.1,.2,0,-.5),Lt(Qt(.14,.03,.05),_t.SHIRT,.09,.64,.1,.2,0,.5),Lt(Qt(.1,.17,.012),_t.BLOOD,.1,.35,.168),Lt(Qt(.018,.012,.1),_t.RIB,.07,.4,.17,0,0,0),Lt(Qt(.018,.012,.1),_t.RIB,.07,.36,.17),Lt(Qt(.018,.012,.1),_t.RIB,.07,.32,.17),Lt(Qt(.018,.012,.1),_t.RIB,.07,.28,.17),Lt(Qt(.1,.012,.22),_t.DARK,0,.02,0),...t]),r.head=ss([Lt(ai(.05,.055,.12,6),_t.SKIN,0,.05,0),Lt(ai(.112,.092,.24,8),_t.SKIN,0,.22,0,0,0,0,1,1,1.04),Lt(Qt(.13,.06,.15),_t.SKIN,0,.11,.025),Lt(Qt(.085,.03,.02),_t.MOUTH,0,.115,.106),Lt(Qt(.03,.05,.04),_t.SKIN,0,.17,.118,.2),Lt(Qt(.18,.025,.03),_t.SKIN,0,.255,.105),Lt(Qt(.02,.05,.04),_t.SKIN,-.115,.2,0),Lt(Qt(.02,.05,.04),_t.SKIN,.115,.2,0),Lt(Qt(.2,.05,.23),_t.HAIR,0,.325,-.005,0,0,0,1,1,1),Lt(Qt(.04,.12,.2),_t.HAIR,-.1,.27,-.02),Lt(Qt(.04,.12,.2),_t.HAIR,.1,.27,-.02),Lt(Qt(.2,.14,.04),_t.HAIR,0,.26,-.115),Lt(Qt(.05,.03,.01),_t.BLOOD,.06,.3,.118,0,0,.5),Lt(Qt(.012,.09,.012),_t.BLOOD,.045,.07,.115)]),r.upperArm=ss([Lt(ai(.062,.05,.31,7),_t.SLEEVE,0,-.155,0),Lt(Qt(.045,.1,.012),_t.SLEEVE,.03,-.3,.04,0,0,.15),Lt(Qt(.04,.12,.012),_t.SLEEVE,-.025,-.3,-.04,0,0,-.1)]),r.foreArm=ss([Lt(ai(.047,.036,.26,7),_t.SKIN,0,-.13,0),Lt(ai(.05,.047,.08,7),_t.SLEEVE,0,-.04,0),Lt(Qt(.07,.085,.032),_t.SKIN,0,-.3,0),Lt(Qt(.014,.06,.014),_t.SKIN,-.026,-.37,.006,-.25),Lt(Qt(.014,.065,.014),_t.SKIN,-.009,-.375,.008,-.3),Lt(Qt(.014,.065,.014),_t.SKIN,.009,-.375,.008,-.3),Lt(Qt(.014,.055,.014),_t.SKIN,.026,-.365,.006,-.25),Lt(Qt(.012,.04,.014),_t.SKIN,.045,-.3,.02,0,0,-.5),Lt(Qt(.03,.02,.012),_t.BLOOD,.01,-.12,.04)]),r.thigh=ss([Lt(ai(.105,.078,.43,7),_t.PANTS,0,-.215,0),Lt(Qt(.06,.07,.012),_t.PANTS,.06,-.38,.07,0,0,.2)]),r.shin=ss([Lt(ai(.075,.052,.4,7),_t.LOWLEG,0,-.2,0),Lt(Qt(.1,.07,.24),_t.DARK,0,-.43,.045),Lt(Qt(.09,.03,.08),_t.DARK,0,-.455,.12),Lt(Qt(.05,.1,.012),_t.PANTS,.03,-.32,.06,0,0,-.2),Lt(Qt(.04,.03,.012),_t.BLOOD,-.02,-.12,.06)]),Rl=r,r}var Ed=[8026752,5913396,4016728,6971464,4860730,9079418,3095855,6961706],Td=[3882826,4866100,3095098,5260858,2763312,5917515],Ad=[8359800,9279368,7637616,10132104,6716008],Rd=[1709072,3811866,6974054,2759184,4864544],yn=Array.from({length:12},()=>new Ct),Bl=null,Cl=null,Il=null;function Bd(){Bl=Bl||$u(),Cl=Cl||Ou(),Il=Il||Ju();let r=fx(),t=new Ot({map:Bl,vertexColors:!0,color:16777215}),e=new ae({map:Cl,transparent:!0,depthWrite:!1}),n=[],i=A=>{let x=r[A].clone();x.setAttribute("color",new oe(new Float32Array(x.attributes.position.count*3),3));let y=new xt(x,t);return n.push(y),y},s=new Me,o=new Me;s.add(o);let a=new xt(new Pe(1.1,1.1).rotateX(-Math.PI/2),new ae({map:Il,transparent:!0,depthWrite:!1,opacity:.8}));a.position.y=.025,a.renderOrder=1,s.add(a);let c=i("pelvis");c.position.y=.93,o.add(c);let l=new Me;l.position.y=1,o.add(l);let h=i("torso");l.add(h);let u=new Me;u.position.set(0,.62,0),l.add(u);let d=i("head");u.add(d);let f=new xt(new Pe(.205,.205),e);f.position.set(0,.2,.117),d.add(f);let g=A=>{let x=i("upperArm");x.position.set(A*.33,.58,0),l.add(x);let y=i("foreArm");return y.position.y=-.3,x.add(y),[x,y]},[M,m]=g(-1),[p,b]=g(1),w=A=>{let x=i("thigh");x.position.set(A*.115,.92,0),o.add(x);let y=i("shin");return y.position.y=-.43,x.add(y),[x,y]},[v,G]=w(-1),[C,P]=w(1);return s.userData={body:o,torsoPivot:l,neck:u,head:d,armL:M,armR:p,foreL:m,foreR:b,legL:v,legR:C,shinL:G,shinR:P,mat:t,meshes:n,blob:a,flash:0,limp:0},s}function Cd(r,t){let e=r.userData,n=Math.imul(t.id+7,2654435761)>>>0,i=(n&3)===0,s=(n>>2&3)===0,o=(n>>4&1)===1,a=(n>>5&3)===0,c=Ed[t.outfit%Ed.length],l=Td[(t.outfit+(n>>8))%Td.length],h=Ad[t.skin%Ad.length],u=Rd[(n>>11)%Rd.length],d=(g,M,m=1)=>yn[g].setHex(M).multiplyScalar(m);d(_t.SKIN,h),d(_t.SHIRT,c),d(_t.PANTS,l),d(_t.DARK,1841688),d(_t.BONE,13616806),d(_t.BLOOD,5901324),d(_t.HAIR,u),d(_t.MOUTH,2754568),d(_t.SCALP,h,.75),yn[_t.SLEEVE].copy(s?yn[_t.SKIN]:yn[_t.SHIRT]),yn[_t.LOWLEG].copy(a?yn[_t.SKIN]:yn[_t.PANTS]),yn[_t.RIB].copy(o?yn[_t.BONE]:yn[_t.SHIRT]),i&&yn[_t.HAIR].copy(yn[_t.SCALP]);for(let g of e.meshes){let M=g.geometry.attributes.role,m=g.geometry.attributes.color;for(let p=0;p<M.count;p++){let b=yn[M.getX(p)];m.setXYZ(p,b.r,b.g,b.b)}m.needsUpdate=!0}e.mat.emissive.setHex(0),e.limp=(n>>14)%4===0?1:0,e.hunch=.05+(n>>16&7)*.025,e.phase=(n>>19&15)/16*6;let f=.95+t.id*37%13/100;r.scale.set(f*(.94+(n>>6&3)*.04),f,f)}function Id(r,t,e){let n=r.userData,i=t.anim,s=t.type==="walk"?.55:t.type==="run"?.85:1.1,o=0,a=-1.35,c=0,l=.12,h=0,u=0;switch(t.state){case"toWin":o=Math.sin(i)*.7,c=Math.sin(i*.5)*.15,l=.1;break;case"tear":{let w=t.swing?1:0;a=-2.2+Math.sin(i*2.6)*.9*(.4+w),o=0,l=.18+w*.15;break}case"climb":o=Math.sin(i*2)*.9,a=-1.9,l=.2;break;case"hunt":if(t.attackT>=0){let w=Math.min(1,t.attackT/.42);a=-2.3+w*2,l=.1+w*.4,o=0}else o=Math.sin(i)*(.55+s*.35),a=t.type==="sprint"?-.5+Math.sin(i)*.7:-1.3+Math.sin(i*.5)*.1,c=t.type==="walk"?Math.sin(i*.5)*.18:0,l=t.type==="walk"?.12:t.type==="run"?.28:.5;break;case"dead":{let w=Math.min(1,t.deadT/.55);h=-1.55*w*w,u=(1-.25)*w*0,o=0,a=-1.3+w*1.2,l=0;break}}let d=n.limp?.55:1,f=o,g=-o*d;n.legL.rotation.x=f,n.legR.rotation.x=g;let M=t.state==="dead"?0:1.15;n.shinL.rotation.x=Math.max(0,f)*M+(t.state==="hunt"?.12:.04),n.shinR.rotation.x=Math.max(0,g)*M+(t.state==="hunt"?.12:.04)+(n.limp?.25:0);let m=n.phase||0,p=t.state==="dead"?-.2:t.state==="tear"?-.5+Math.sin(i*2.6)*.4:t.type==="sprint"&&t.state==="hunt"?-1.2:-.35+Math.sin(i*.5+m)*.15;n.foreL.rotation.x=p,n.foreR.rotation.x=p*(n.limp?.5:1),n.foreL.rotation.z=.08,n.foreR.rotation.z=-.08,n.neck.rotation.x=t.state==="dead"?.2:(n.hunch||.1)+(t.state==="hunt"?.1:0),n.neck.rotation.y=t.state==="hunt"?Math.sin(i*.35+m)*.25:0,n.armL.rotation.x=a+c,n.armR.rotation.x=a-c,n.armL.rotation.z=.06,n.armR.rotation.z=-.06,n.torsoPivot.rotation.x=l,n.head.rotation.z=t.state==="hunt"?Math.sin(i*.7+m)*.2+(n.limp?.12:0):0,n.head.rotation.x=t.state==="dead"?.3:.05,n.torsoPivot.rotation.z=t.state==="hunt"?Math.sin(i)*.06+(n.limp?.08:0):0,n.torsoPivot.rotation.y=t.state==="hunt"?Math.sin(i)*.12:0,n.body.rotation.x=h,n.body.position.y=t.state==="dead"?Math.max(0,.9*Math.sin(Math.min(1,t.deadT/.55)*Math.PI/2))*0+h*-.05:Math.abs(Math.sin(i))*.04*(t.state==="hunt"?1:0),n.body.position.z=t.state==="dead"?h*.35:0,n.blob.visible=t.state!=="dead"||t.deadT<1.5,n.blob.material.opacity=t.state==="rise"?.2:.8;let b=t.hitFlash>0?.55:0;b!==n.flash&&(n.mat.emissive.setRGB(b,0,0),n.flash=b)}var Ii=4.5,Pl=(r,t,e)=>Math.max(t,Math.min(e,r));function Gl(r,t,e){let n=r.attributes.uv;for(let i=0;i<n.count;i++)n.setY(i,t+n.getY(i)*(e-t));return n.needsUpdate=!0,r}var Jo=class{constructor(t,e,n,i){this.max=t,this.grav=n,this.fade=i,this.next=0,this.floor=null,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.base=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.ttl=new Float32Array(t);for(let o=0;o<t;o++)this.pos[o*3+1]=-100;let s=new de;s.setAttribute("position",new oe(this.pos,3)),s.setAttribute("color",new oe(this.col,3)),this.points=new Ns(s,e),this.points.frustumCulled=!1}emit(t,e,n,i,s,o,a,c,l,h){let u=this.next;this.next=(u+1)%this.max;let d=u*3;this.pos[d]=t,this.pos[d+1]=e,this.pos[d+2]=n,this.vel[d]=i,this.vel[d+1]=s,this.vel[d+2]=o,this.life[u]=a,this.ttl[u]=a,this.base[d]=c,this.base[d+1]=l,this.base[d+2]=h,this.col[d]=c,this.col[d+1]=l,this.col[d+2]=h}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0)continue;let n=e*3;if(this.life[e]-=t,this.life[e]<=0){this.pos[n+1]=-100;continue}this.vel[n+1]-=this.grav*t,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t;let i=(this.floor?this.floor(this.pos[n],this.pos[n+2]):0)+.03;if(this.pos[n+1]<i&&(this.pos[n+1]=i,this.vel[n]*=.3,this.vel[n+1]=0,this.vel[n+2]*=.3),this.fade){let s=this.life[e]/this.ttl[e];this.col[n]=this.base[n]*s,this.col[n+1]=this.base[n+1]*s,this.col[n+2]=this.base[n+2]*s}}this.points.geometry.attributes.position.needsUpdate=!0,this.fade&&(this.points.geometry.attributes.color.needsUpdate=!0)}},Ko=class{constructor(t,e,n="medium"){this.canvas=t,this.q=Js[n]||Js.medium;let i=new Bo({canvas:t,antialias:this.q.antialias,powerPreference:"high-performance",alpha:!1});this.gl=i,i.autoClear=!1,i.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.pixelRatio)),i.outputColorSpace=nn,i.toneMapping=al,i.toneMappingExposure=1.5,this.scene=null,this.attachGame(e)}disposeAll(){let t=e=>e.traverse(n=>{n.geometry&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(i=>{i.map&&i.map.dispose(),i.dispose()})});this.scene&&t(this.scene),this.vmScene&&t(this.vmScene)}attachGame(t){this.disposeAll(),this.game=t,this.floorAt=t.map.smooth?((e,n)=>t.map.hAtF(e,n)):((e,n)=>t.map.hAt(Math.floor(e),Math.floor(n))),this.scene=new Mr,this.scene.background=new Ct(460813),this.scene.fog=new Us(1712176,.03),this.camera=new Ze(74,1,.05,90),this.camera.rotation.order="YXZ",this.time=0,this.shake=0,this.flash=0,this.tex={glow:zu(),fog:ku()},t.map.kind==="forest"?dd(this):(this.camera.far=90,this.gl.toneMappingExposure=1.65,this.scene.add(new Qi(6977184,3.4)),this.scene.add(new zs(9412812,4864558,1.4))),this.buildLights(),this.buildWorld(),this.buildProps(),t.map.kind!=="forest"&&hd(this),this.buildFx(),this.buildViewmodel(),this.rigs=new Map,this.freeRigs=[],this.zGroup=new Me,this.scene.add(this.zGroup),this.resize()}resize(){let t=window.innerWidth,e=window.innerHeight;this.gl.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.vmCam.aspect=t/e,this.vmCam.updateProjectionMatrix()}buildLights(){let t=this.game,e=this.q.lamps;this.slots=[];for(let i=0;i<e;i++){let s=new ks(16752736,0,24,1.6);this.scene.add(s),this.slots.push({light:s,lamp:null,k:0,target:0})}this.fxLight=new ks(16755285,0,14,1.5),this.scene.add(this.fxLight),this.fxLightT=0;let n=new xn(.12,8,6);this.lampMeshes=[],t.map.lamps.forEach((i,s)=>{let o=new xt(n,new ae({color:i.color}));if(o.position.set(i.x,i.y,i.z),this.scene.add(o),t.map.kind==="forest"){if(i.pole!==null){let c=new xt(new Xe(.05,.07,i.y-i.pole,5),new Ot({color:3812642}));c.position.set(i.x,i.pole+(i.y-i.pole)/2,i.z),this.scene.add(c);let l=new xt(new xe(.26,.34,.26),new ae({color:i.color,transparent:!0,opacity:.85}));l.position.copy(o.position),l.position.y-=.05,this.scene.add(l)}}else{let c=new xt(new Xe(.015,.015,Ii-i.y,4),new ae({color:1380622}));c.position.set(i.x,i.y+(Ii-i.y)/2,i.z),this.scene.add(c)}let a=new hn(new rn({map:this.tex.glow,color:i.color,transparent:!0,opacity:.7,blending:We,depthWrite:!1}));a.scale.set(2.4,2.4,1),a.position.copy(o.position),this.scene.add(a),this.lampMeshes.push({m:o,sp:a,base:.7})})}updateLights(t){let e=this.game,n=e.player,i=e.map.lamps,s=this.slots.length,o=i.map((c,l)=>({i:l,d:(c.x-n.x)**2+(c.z-n.z)**2+.6*(c.y-(n.y+1.6))**2})).sort((c,l)=>c.d-l.d).slice(0,s).map(c=>c.i);for(let c of this.slots)c.lamp!==null&&!o.includes(c.lamp)&&(c.target=0,c.k<=.02&&(c.lamp=null));for(let c of o){if(this.slots.some(u=>u.lamp===c)){this.slots.find(u=>u.lamp===c).target=1;continue}let l=this.slots.find(u=>u.lamp===null);if(!l)continue;l.lamp=c,l.target=1,l.k=0;let h=i[c];l.light.position.set(h.x,h.y-.2,h.z),l.light.color.setHex(h.color),l.light.distance=h.d*1.3}let a=this.time;for(let c of this.slots){if(c.k+=(c.target-c.k)*Math.min(1,t*4),c.lamp===null){c.light.intensity=0;continue}let l=i[c.lamp],h=.9+.1*Math.sin(a*11+c.lamp*3)*Math.sin(a*5.3+c.lamp);c.lamp%3===1&&Math.sin(a*.55+c.lamp*5)>.93&&(h*=.2),c.light.intensity=l.i*46*c.k*h}this.lampMeshes.forEach((c,l)=>{let h=1;l%3===1&&Math.sin(a*.55+l*5)>.93&&(h=.25),c.sp.material.opacity=c.base*h,c.m.material.color.setHex(e.map.lamps[l].color).multiplyScalar(.4+.6*h)}),this.fxLightT=Math.max(0,this.fxLightT-t),this.fxLight.intensity=this.fxLightT>0?this.fxLightI*(this.fxLightT/this.fxLightDur):0}fxFlash(t,e,n,i,s,o){this.fxLight.position.set(t,e,n),this.fxLight.color.setHex(i),this.fxLightI=s,this.fxLightDur=o,this.fxLightT=o}buildWorld(){if(this.game.map.kind==="forest")return fd(this);let t=this.game,e=t.map,n=e.W,i=e.H,s=(A,x,y)=>y==="T"?"stage":A>=28&&A<=31&&x>=14&&x<=32?"carpet":A>=12&&A<=47&&x>=14&&x<=32?"wood":A>=22&&A<=37&&x>=33?"tile":A>=3&&A<=22&&x>=33?"wood":A>=37&&x>=33?"concrete":A>=11&&A<=48&&x>=4&&x<=33?"carpet":"plank";this.buildFloor(s);let o=yl();o.repeat.set(n/2,i/2);let a=new xt(new Pe(n,i),new Ot({map:o}));a.rotation.x=Math.PI/2,a.position.set(n/2,Ii,i/2),this.scene.add(a);for(let A of e.ceilings){let x=A.x1-A.x0,y=A.z1-A.z0,_=yl();_.repeat.set(x/2,y/2);let E=new xt(new Pe(x,y),new Ot({map:_}));E.rotation.x=Math.PI/2,E.position.set(A.x0+x/2,A.y,A.z0+y/2),this.scene.add(E)}let c=Nu(),l=new Ot({map:c}),h={wall:[],low:[],high:[],seat:[],crate:[]},u=(A,x)=>{let y=e.at(A,x);return y!==" "&&y!=="#"};for(let A=0;A<i;A++)for(let x=0;x<n;x++){let y=e.g[A][x],_=u(x+1,A)||u(x-1,A)||u(x,A+1)||u(x,A-1);y==="#"&&_?h.wall.push([x,A]):vn(y)||y==="u"||y==="x"||y==="y"||y==="z"||y==="b"||y==="k"?vn(y)&&h.wall.push([x,A]):y==="w"?(h.low.push([x,A]),h.high.push([x,A])):y==="q"?h.seat.push([x,A]):y==="c"&&h.crate.push([x,A])}let d=(A,x,y,_,E=!1)=>{let T=new Hn(A,x,Math.max(1,y.length)),I=new jt;return y.forEach(([W,L],F)=>{I.makeTranslation(W+.5,_+(E?e.hAt(W,L):0),L+.5),T.setMatrixAt(F,I)}),T.count=y.length,T.instanceMatrix.needsUpdate=!0,this.scene.add(T),T};d(new xe(1,Ii,1),l,h.wall,Ii/2);{let A=new Map;for(let[x,y]of h.wall){let _=0;for(let[E,T]of[[1,0],[-1,0],[0,1],[0,-1]]){let I=e.at(x+E,y+T);I===" "||I==="#"||I==="w"||vn(I)||(_=Math.min(_,e.hAt(x+E,y+T)))}if(_<-.01){let E=Math.round(-_*10)/10;A.has(E)||A.set(E,[]),A.get(E).push([x,y])}}for(let[x,y]of A)d(Gl(new xe(1,x,1),.02,.2),l,y,-x/2)}d(Gl(new xe(1,.9,1),0,.2),l,h.low,.45),d(Gl(new xe(1,2.1,1),.533,1),l,h.high,3.45),e.kind!=="forest"&&(h.crate=h.crate.filter(([A,x])=>!El.some(([y,_])=>y===A&&_===x)));let f=Sn("#5b3f27",32);f.repeat.set(1,1),d(Ln(1,1.1,1,.07,2),new Ot({map:f}),h.crate,.55,!0);let g=new Ot({map:_l(),color:13404296}),M=d(cd(),g,h.seat,.25,!0),m=new Hn(ld(),g,Math.max(1,h.seat.length));{let A=new jt;h.seat.forEach(([x,y],_)=>{A.makeTranslation(x+.5,.62+e.hAt(x,y),y+.88),m.setMatrixAt(_,A)}),m.count=h.seat.length,this.scene.add(m)}let p=new Ot({map:_l(),side:$e}),b=(A,x,y,_=0)=>{let E=x-A,T=new xt(new Pe(E,Ii-.3),p.clone());T.material.map=T.material.map.clone(),T.material.map.repeat.set(E/1.2,1),T.material.map.needsUpdate=!0,T.position.set((A+x)/2,(Ii-.3)/2+.3,y),T.rotation.y=_,this.scene.add(T)};b(13,19.6,5.12),b(23.4,36.6,5.12),b(40.4,46,5.12),this.winViews=[];let w=Fu(),v=new Ot({map:w}),G=new Ot({color:1905421}),C=new ae({color:2110556,fog:!1});for(let A of e.windows){let x=new Me,y=Math.atan2(-A.t.z,A.t.x);x.rotation.y=y,x.position.set(A.cx-A.n.x*.36,A.fh,A.cz-A.n.z*.36);let _=A.width,E=(W,L,F,U,J)=>{let et=new xt(new xe(W,L,F),G);et.position.set(U,J,0),x.add(et)};E(_+.1,.1,.18,0,.9),E(_+.1,.1,.18,0,2.4),E(.1,1.6,.18,-_/2,1.65),E(.1,1.6,.18,_/2,1.65);let T=[];for(let W=0;W<6;W++){let L=new xt(new xe(_*.98+.06,.21,.06),v);L.position.set((W*37%7-3)*.02,.98+W*.25,W%2?.04:-.04),L.rotation.z=(W*53%9-4)*.018,x.add(L),T.push(L)}this.scene.add(x);let I=new xt(new Pe(_+1.5,3.2),C);I.position.set(A.cx+A.n.x*.9,1.65+A.fh,A.cz+A.n.z*.9),I.rotation.y=Math.atan2(-A.n.x,-A.n.z),this.scene.add(I),this.winViews.push({w:A,planks:T,shown:6})}this.doorViews={};let P=Ho();for(let A of Object.values(e.doors)){let x=A.rect.x1-A.rect.x0,y=A.rect.z1-A.rect.z0,_=P.clone();_.needsUpdate=!0,_.repeat.set(A.vertical?y/2:x/2,1);let E=new Ot({map:_}),T=Ii-A.base,I=A.base+T/2,W=new xt(new xe(x,T,y),E),L=new Me;L.position.set(A.cx,I,A.cz),L.add(W);let F=new ae({map:Ri([{text:A.name,size:26,color:"#e8dcc0"},{text:"ABRIR  "+A.price,size:44,color:"#ffcc33",shadow:"#000"}],{w:320,h:140,bg:"rgba(10,8,6,0.85)",border:"#a98a4a"}),transparent:!0}),U=(et,it)=>{let ht=new xt(new Pe(1.7,.75),F);ht.position.set(...et),ht.rotation.y=it,L.add(ht)},J=1.65-T/2;A.vertical?(U([x/2+.02,J,0],Math.PI/2),U([-x/2-.02,J,0],-Math.PI/2)):(U([0,J,y/2+.02],0),U([0,J,-y/2-.02],Math.PI)),this.scene.add(L),this.doorViews[A.letter]={grp:L,open:!1,t:0,d:A,cy:I,hgt:T}}}buildFloor(t){let e=this.game.map,n=e.W,i=e.H,s=f=>f===" "||f==="#"||f==="w"||vn(f),o=[],a=[],c=[],l=[],h=(f,g,M,m,p)=>{let b=f[1][0]-f[0][0],w=f[1][1]-f[0][1],v=f[1][2]-f[0][2],G=f[2][0]-f[0][0],C=f[2][1]-f[0][1],P=f[2][2]-f[0][2],x=(w*P-v*C)*M[0]+(v*G-b*P)*M[1]+(b*C-w*G)*M[2]>=0?[0,1,2,0,2,3]:[0,3,2,0,2,1];for(let y of x)m.push(...f[y]),p.push(...g[y])};for(let f=0;f<i;f++)for(let g=0;g<n;g++){let M=e.g[f][g];if(s(M))continue;let m=e.hAt(g,f),p=g/n,b=(g+1)/n,w=1-f/i,v=1-(f+1)/i;h([[g,m,f],[g+1,m,f],[g+1,m,f+1],[g,m,f+1]],[[p,w],[b,w],[b,v],[p,v]],[0,1,0],o,a);for(let[G,C]of[[1,0],[0,1]]){let P=g+G,A=f+C;if(P>=n||A>=i||s(e.g[A][P]))continue;let x=e.hAt(P,A);if(Math.abs(x-m)<.01)continue;let y=Math.min(m,x),_=Math.max(m,x),E=m>x?1:-1,T=(_-y)/1.2;G?h([[P,y,f],[P,y,f+1],[P,_,f+1],[P,_,f]],[[0,0],[1,0],[1,T],[0,T]],[E,0,0],c,l):h([[g,y,A],[g+1,y,A],[g+1,_,A],[g,_,A]],[[0,0],[1,0],[1,T],[0,T]],[0,0,E],c,l)}}let u=(f,g,M)=>{let m=new de;m.setAttribute("position",new zt(f,3)),m.setAttribute("uv",new zt(g,2)),m.computeVertexNormals(),this.scene.add(new xt(m,M))};u(o,a,new Ot({map:Hu(e,t)}));let d=Sn("#2b1b11",28);d.repeat.set(1,1),u(c,l,new Ot({map:d,color:11571320}))}buildProps(){let t=this.game,e=t.map;for(let n of e.wallbuys){let i,s=1.6,o=1;n.grenades?i=Ri([{text:"GRANADAS",size:34,color:"#e6d9b0"},{text:"250",size:38,color:"#ffd24a"}],{w:256,h:160,bg:"rgba(8,8,10,0.92)",border:"#d2be8c"}):i=Vu(Ge[n.weapon]);let a=new ae({map:i}),c=new xt(new Pe(s,o),a);c.position.set(n.x+.5+n.face.x*.505,1.55+n.fh,n.z+.5+n.face.z*.505),c.rotation.y=Math.atan2(n.face.x,n.face.z),this.scene.add(c)}for(let n of e.perks){let i=Rn[n.perk],s=new Ot({color:new Ct(i.color).multiplyScalar(.45)}),o=new ae({map:Ri([{text:"\u25AE",size:90,color:i.color},{text:i.name.toUpperCase(),size:30,color:"#f3ead2"},{text:String(i.cost),size:34,color:"#ffd24a"}],{w:256,h:384,bg:"#12100e",border:i.color})}),a=[s,s,s,s,s,s],c=n.face.x===1?0:n.face.x===-1?1:n.face.z===1?4:5;a[c]=o;let l=new xt(Ln(.92,2.1,.92,.07,2),a);l.position.set(n.cx,1.05+n.fh,n.cz),this.scene.add(l);let h=new xt(Ln(.96,.16,.96,.05,1),new ae({color:i.color}));h.position.set(n.cx,2.12+n.fh,n.cz),this.scene.add(h);let u=new hn(new rn({map:this.tex.glow,color:i.color,transparent:!0,opacity:.55,blending:We,depthWrite:!1}));u.scale.set(3,3,1),u.position.set(n.cx+n.face.x*.7,1.6+n.fh,n.cz+n.face.z*.7),this.scene.add(u)}for(let n of e.crates){let i=new Me;i.position.set(n.cx-n.face.x*.1,n.fh,n.cz-n.face.z*.1),i.rotation.y=Math.atan2(n.face.x,n.face.z);let s=new xt(Ln(.8,.6,.5,.06,2),new Ot({color:3820074}));s.position.y=.5,i.add(s);let o=new xt(new Pe(.7,.3),new ae({map:Ri([{text:"MUNI\xC7\xC3O",size:52,color:"#f1e6c0"}],{w:256,h:100,bg:"#262d1c",border:"#8f9a60"})}));o.position.set(0,.55,.255),i.add(o),this.scene.add(i)}this.boxViews=e.boxLocs.map(n=>{let i=new Me;i.position.set(n.cx-n.face.x*.18,n.fh,n.cz-n.face.z*.18),i.rotation.y=Math.atan2(n.face.x,n.face.z);let s=new Ot({map:Sn("#3a2514",40),color:11176038}),o=new Ot({color:10255410}),a=new xt(Ln(1.05,.55,.62,.05,2),s);a.position.y=.4,i.add(a);for(let w of[-.45,.45]){let v=new xt(new xe(.08,.58,.66),o);v.position.set(w,.4,0),i.add(v)}let c=new Me;c.position.set(0,.68,-.31),i.add(c);let l=new xt(Ln(1.05,.12,.62,.04,1),s);l.position.z=.31,c.add(l);let h=new xt(new Pe(.4,.4),new ae({map:Ri([{text:"?",size:120,color:"#7fd0ff",shadow:"#2090ff"}],{w:128,h:128}),transparent:!0}));h.position.set(0,.45,.32),i.add(h);let u=new xt(new Xe(.28,.42,4,12,1,!0),new ae({color:6732799,transparent:!0,opacity:.28,blending:We,depthWrite:!1,side:$e}));u.position.y=2.65,u.visible=!1,i.add(u);let d=new hn(new rn({map:this.tex.glow,color:5614335,transparent:!0,opacity:0,blending:We,depthWrite:!1}));d.scale.set(3.5,3.5,1),d.position.y=1.1,i.add(d);let f=new Me,g=new Ot({color:8014378}),M=new xt(new xn(.14,8,6),g),m=new xt(new xn(.1,8,6),g);m.position.y=.2;let p=new xt(new xn(.04,6,4),g);p.position.set(-.08,.3,0);let b=p.clone();return b.position.x=.08,f.add(M,m,p,b),f.visible=!1,i.add(f),this.scene.add(i),i.visible=!1,{grp:i,lidPivot:c,beam:u,glow:d,bear:f,display:null,displayId:null}}),this.gunCache={}}gunModel(t,e){let n=t+(e?"d":"v");return this.gunCache[n]||(this.gunCache[n]=$o(t,e)),this.gunCache[n]}buildFx(){let t=this.q;this.blood=new Jo(t.particles,new Ti({size:.09,map:this.tex.glow,vertexColors:!0,transparent:!0,depthWrite:!1}),9,!1),this.sparks=new Jo(t.particles,new Ti({size:.1,map:this.tex.glow,vertexColors:!0,transparent:!0,depthWrite:!1,blending:We}),7,!0),this.blood.floor=this.sparks.floor=this.floorAt,this.scene.add(this.blood.points,this.sparks.points),this.tracers=[];for(let e=0;e<14;e++){let n=new de;n.setAttribute("position",new oe(new Float32Array(6),3));let i=new Go(n,new _r({color:16769952,transparent:!0,opacity:.7,blending:We,depthWrite:!1}));i.visible=!1,i.frustumCulled=!1,this.scene.add(i),this.tracers.push({ln:i,t:0})}this.tracerNext=0,this.booms=[];for(let e=0;e<4;e++){let n=new xt(new xn(1,12,8),new ae({color:16751155,transparent:!0,opacity:.8,blending:We,depthWrite:!1}));n.visible=!1,this.scene.add(n),this.booms.push({mesh:n,t:0,dur:.45,r:3})}this.boomNext=0,this.projSprites=[];for(let e=0;e<8;e++){let n=new hn(new rn({map:this.tex.glow,color:6750088,transparent:!0,blending:We,depthWrite:!1}));n.scale.set(.9,.9,1),n.visible=!1,this.scene.add(n),this.projSprites.push(n)}this.nadeMeshes=[];for(let e=0;e<4;e++){let n=new xt(new xn(.07,8,6),new Ot({color:3820074}));n.visible=!1,this.scene.add(n),this.nadeMeshes.push(n)}this.fogSprites=[];for(let e=0;e<t.fogParticles;e++){let n=new hn(new rn({map:this.tex.fog,color:9082032,transparent:!0,opacity:.05+Math.random()*.05,depthWrite:!1})),i=5+Math.random()*5;n.scale.set(i,i*.6,1),n.userData={vx:(Math.random()-.5)*.4,vz:(Math.random()-.5)*.4,ox:(Math.random()-.5)*28,oz:(Math.random()-.5)*28,y:.5+Math.random()*1.6},n.position.set(0,n.userData.y,0),this.scene.add(n),this.fogSprites.push(n)}}buildViewmodel(){this.vmScene=new Mr,this.vmCam=new Ze(58,1,.02,10),this.vmAmb=new Qi(7370128,1.4),this.vmScene.add(this.vmAmb);let t=new Hs(16769216,2.2);t.position.set(-1,2,1),this.vmScene.add(t),this.vmFlashLight=new ks(16755268,0,3,1.5),this.vmScene.add(this.vmFlashLight),this.vmRoot=new Me,this.vmRoot.scale.setScalar(.78),this.vmScene.add(this.vmRoot),this.vmCurrent=null,this.vmKick=0,this.vmFlash=0,this.vmMelee=0,this.vmReload=null,this.vmBob=0,this.flashSprite=new hn(new rn({map:this.tex.glow,color:16764006,transparent:!0,blending:We,depthWrite:!1,opacity:0})),this.flashSprite.scale.set(.3,.3,1),this.vmScene.add(this.flashSprite),this.vmId=null}setViewmodel(t){if(this.vmId===t)return;this.vmId=t,this.vmCurrent&&this.vmRoot.remove(this.vmCurrent);let e=this.gunModel(t,!1);this.vmCurrent=e.group,this.vmMuzzle=e.muzzle,this.vmRoot.add(e.group);let n=t==="raygun"?11206587:16764006;this.flashSprite.material.color.setHex(n),this.vmFlashLight.color.setHex(t==="raygun"?4521847:16755268)}updateViewmodel(t){let e=this.game,n=e.player,i=e.curSlot();this.setViewmodel(i.id);let s=Ge[i.id];this.vmKick=Math.max(0,this.vmKick-t*9),this.vmFlash=Math.max(0,this.vmFlash-t),this.vmMelee=Math.max(0,this.vmMelee-t);let o=n.ads,a=[.15,-.135,-.42],c=[0,-.125,-.27],l=a[0]+(c[0]-a[0])*o,h=a[1]+(c[1]-a[1])*o,u=a[2]+(c[2]-a[2])*o,d=n.moving?n.sprinting?1.6:1:0;this.vmBob+=t*(n.sprinting?11:7.5)*d;let f=1-o*.85;l+=Math.sin(this.vmBob)*.012*d*f,h+=Math.abs(Math.cos(this.vmBob))*.01*d*f,h+=Math.sin(this.time*1.4)*.002;let g=0,M=0,m=0;if(u+=this.vmKick*.07*s.kick*12,g+=this.vmKick*.12*(s.kick*12),n.sprinting&&(M+=.55,g-=.25,l-=.05,h-=.03),n.swapT>0){let w=n.swapT/.35;h-=w*.3,g-=w*.5}if(n.reload){let w=Pl(n.reload.t/n.reload.dur,0,1),v=Math.sin(w*Math.PI);h-=v*.16,g-=v*.5,m+=v*.3,l-=v*.05}if(this.vmMelee>0){let w=1-this.vmMelee/.3,v=Math.sin(w*Math.PI);u-=v*.22,M+=v*.8,g+=v*.3}this.vmRoot.position.set(l,h,u),this.vmRoot.rotation.set(g,M,m);let p=this.vmMuzzle;if(this.vmFlash>0){let w=this.vmFlash/.06,v=new D(p.x,p.y,p.z-.02).applyMatrix4(this.vmRoot.matrixWorld.identity().compose(this.vmRoot.position,new Je().setFromEuler(this.vmRoot.rotation),new D(1,1,1)));this.flashSprite.position.copy(v);let G=.25+Math.random()*.25;this.flashSprite.scale.set(G,G,1),this.flashSprite.material.opacity=Math.min(1,w*1.3),this.vmFlashLight.position.copy(v),this.vmFlashLight.intensity=6*w}else this.flashSprite.material.opacity=0,this.vmFlashLight.intensity=0;let b=99;for(let w of e.map.lamps)b=Math.min(b,Math.hypot(w.x-n.x,w.z-n.z));this.vmAmb.intensity=.9+1.4*Pl(1-b/14,0,1),this.vmCam.fov=58-o*12,this.vmCam.updateProjectionMatrix()}handleEvent(t){let e=this.game,n=e.player;switch(t.type){case"shot":{let i=Ge[t.weapon];this.vmKick=1,this.vmFlash=.06,this.fxFlash(n.x-Math.sin(n.yaw)*.8,n.y+1.6,n.z-Math.cos(n.yaw)*.8,t.weapon==="raygun"?4521847:16755268,i.pellets>1?70:45,.07),this.shake=Math.max(this.shake,i.pellets>1?.012:.004);break}case"tracers":{let i=this.camera,s=new D;i.getWorldDirection(s);let o=new D().crossVectors(s,new D(0,1,0)).normalize(),a=i.position.x+s.x*.6+o.x*.16,c=i.position.y-.13+s.y*.6,l=i.position.z+s.z*.6+o.z*.16,h=Math.min(3,t.ends.length);for(let u=0;u<h;u++){let d=this.tracers[this.tracerNext];this.tracerNext=(this.tracerNext+1)%this.tracers.length;let f=d.ln.geometry.attributes.position;f.setXYZ(0,a,c,l),f.setXYZ(1,t.ends[u][0],t.ends[u][1],t.ends[u][2]),f.needsUpdate=!0,d.ln.visible=!0,d.t=.06}break}case"impact":for(let i=0;i<4;i++)this.sparks.emit(t.x,t.y,t.z,(Math.random()-.5)*2+t.nx*1.5,Math.random()*2+.5,(Math.random()-.5)*2+t.nz*1.5,.35,1,.8,.4);break;case"zhit":{let i=t.kind==="explosive"?3:5;for(let s=0;s<i;s++)this.blood.emit(t.x,t.y,t.z,(Math.random()-.5)*2.5,Math.random()*2.2,(Math.random()-.5)*2.5,.8+Math.random()*.6,.45+Math.random()*.2,.02,.02);break}case"kill":for(let i=0;i<14;i++)this.blood.emit(t.x,(t.y||0)+.6+Math.random()*.9,t.z,(Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4,1.2,.4+Math.random()*.2,.02,.02);break;case"rise":for(let i=0;i<14;i++)this.blood.emit(t.x+(Math.random()-.5),t.y+.1,t.z+(Math.random()-.5),(Math.random()-.5)*2,1+Math.random()*2.5,(Math.random()-.5)*2,1,.3,.22,.12);break;case"boardTear":for(let i=0;i<8;i++)this.blood.emit(t.x,1.2+Math.random()*.6,t.z,(Math.random()-.5)*3,Math.random()*2.5,(Math.random()-.5)*3,1,.42,.28,.14);break;case"explosion":{let i=this.booms[this.boomNext];this.boomNext=(this.boomNext+1)%this.booms.length,i.t=i.dur,i.r=t.kind==="ray"?t.radius*.7:t.radius*.55,i.mesh.position.set(t.x,Math.max(this.floorAt(t.x,t.z)+.4,t.y),t.z),i.mesh.material.color.setHex(t.kind==="ray"?4521847:16751155),i.mesh.visible=!0;let s=t.kind==="ray"?[.3,1,.5]:[1,.7,.3];for(let a=0;a<26;a++)this.sparks.emit(t.x,t.y,t.z,(Math.random()-.5)*12,Math.random()*8,(Math.random()-.5)*12,.7,s[0],s[1],s[2]);this.fxFlash(t.x,Math.max(this.floorAt(t.x,t.z)+1,t.y+.5),t.z,t.kind==="ray"?4521847:16746547,180,.35);let o=Math.hypot(n.x-t.x,n.z-t.z);this.shake=Math.max(this.shake,Pl(.05*(1-o/14),0,.05));break}case"hurt":this.shake=Math.max(this.shake,.03);break;case"melee":this.vmMelee=.3;break;case"revive":this.flash=1;break}}syncZombies(t){let e=this.game,n=new Set;for(let i of e.zombies){n.add(i.id);let s=this.rigs.get(i.id);s||(s=this.freeRigs.pop()||Bd(),Cd(s,i),s.visible=!0,this.zGroup.add(s),this.rigs.set(i.id,s));let o=i.state==="dead"&&i.deadT>2.3?(i.deadT-2.3)*.7:0;s.position.set(i.x,(i.y||0)+(i.yOff||0)-o,i.z),s.rotation.y=i.yaw,Id(s,i,t)}for(let[i,s]of this.rigs)n.has(i)||(this.rigs.delete(i),this.zGroup.remove(s),s.visible=!1,this.freeRigs.push(s))}syncWorld(t){let e=this.game,n=e.map;for(let s of this.winViews){let o=s.w.boards;o!==s.shown&&(s.planks.forEach((a,c)=>{a.visible=c<o}),s.shown=o)}for(let s of Object.values(this.doorViews))if(s.d.open&&!s.open&&(s.open=!0,s.t=0),s.open&&s.grp.visible){s.t+=t/.9;let o=Math.min(1,s.t);s.grp.position.y=s.cy-o*o*(s.hgt+.2),o>=1&&(s.grp.visible=!1)}let i=e.box;this.boxViews.forEach((s,o)=>{if(s.grp.visible=o===i.loc,o!==i.loc)return;let a=i.state==="spinning"||i.state==="ready"||i.state==="leaving",c=a?-1.15:0;s.lidPivot.rotation.x+=(c-s.lidPivot.rotation.x)*Math.min(1,t*8),s.beam.visible=a,s.glow.material.opacity=a?.6+.25*Math.sin(this.time*6):0;let l=null,h=1.1;if(i.state==="spinning"?(l=i.display,h=.7+Math.min(1,i.t/i.spinDur)*.6):i.state==="ready"&&(l=i.display,h=1.3+Math.sin(this.time*3)*.05),s.displayId!==l&&(s.display&&s.grp.remove(s.display),s.display=null,s.displayId=l,l)){let u=$o(l,!0);u.group.scale.setScalar(1.35),s.display=u.group,s.grp.add(u.group)}s.display&&(s.display.position.set(0,h,0),s.display.rotation.y=this.time*1.8),s.bear.visible=i.state==="leaving"||i.state==="spinning"&&i.teddy&&i.t>i.spinDur*.85,s.bear.visible&&(s.bear.position.set(0,1+Math.min(1,i.t/1.5)*.8,0),s.bear.rotation.y=this.time*3)}),this.projSprites.forEach((s,o)=>{let a=e.projectiles[o];if(a){s.visible=!0,s.position.set(a.x,a.y,a.z);let c=.8+.25*Math.sin(this.time*40+o);s.scale.set(c,c,1)}else s.visible=!1}),this.nadeMeshes.forEach((s,o)=>{let a=e.grenadesActive[o];a?(s.visible=!0,s.position.set(a.x,a.y,a.z)):s.visible=!1})}updateFx(t){this.blood.update(t),this.sparks.update(t);for(let n of this.tracers)n.t>0&&(n.t-=t,n.t<=0&&(n.ln.visible=!1));for(let n of this.booms){if(n.t<=0)continue;n.t-=t;let i=1-Math.max(0,n.t)/n.dur;n.mesh.scale.setScalar(.3+n.r*Math.sqrt(i)),n.mesh.material.opacity=.85*(1-i),n.t<=0&&(n.mesh.visible=!1)}let e=this.game.player;for(let n of this.fogSprites){let i=n.userData;i.ox+=i.vx*t,i.oz+=i.vz*t,i.ox>14&&(i.ox=-14),i.ox<-14&&(i.ox=14),i.oz>14&&(i.oz=-14),i.oz<-14&&(i.oz=14),n.position.set(e.x+i.ox,e.y+i.y,e.z+i.oz)}}adapt(t){this.adaptLow=t<38?(this.adaptLow||0)+1:0,this.adaptHigh=t>57?(this.adaptHigh||0)+1:0;let e=this.gl.getPixelRatio(),n=Math.min(window.devicePixelRatio||1,this.q.pixelRatio);this.adaptLow>=3&&e>.5?(this.gl.setPixelRatio(Math.max(.5,e-.1)),this.resize(),this.adaptLow=0):this.adaptHigh>=10&&e<n&&(this.gl.setPixelRatio(Math.min(n,e+.05)),this.resize(),this.adaptHigh=0)}frame(t){this.time+=t;let e=this.game,n=e.player,i=this.camera;this.shake=Math.max(0,this.shake-t*.12);let s=this.shake,o=n.moving?Math.sin(this.vmBob*1)*.015*(n.sprinting?1.6:1):0;i.position.set(n.x+(Math.random()-.5)*s,n.y+Ye.eyeHeight+o+(Math.random()-.5)*s,n.z+(Math.random()-.5)*s),i.rotation.y=n.yaw,i.rotation.x=n.pitch,i.rotation.z=e.state==="dead"?.25:Math.sin(this.vmBob*.5)*.004*(n.moving?1:0),e.state==="dead"?i.position.y=Math.max(n.y+.35,i.position.y-1.2*Math.min(1,(e.time-(this.deadAt??=e.time))*.7)):this.deadAt=void 0;let a=n.ads;i.fov=74-a*14+(n.sprinting?4:0),i.updateProjectionMatrix(),this.updateLights(t),e.map.kind==="forest"?pd(this,t):ud(this,this.time),this.syncZombies(t),this.syncWorld(t),this.updateFx(t),this.updateViewmodel(t);let c=this.gl;c.clear(),c.render(this.scene,i),e.state==="playing"&&(c.clearDepth(),c.render(this.vmScene,this.vmCam))}};var Qo=class{constructor(t){this.inp=oh(),this.root=t,this.sens=1,this.touchMode=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.keys=new Set,this.stick={id:null,ox:0,oy:0,x:0,y:0},this.looks=new Map,this.btnHeld={},this.aimToggle=!1,this.fireLook=!0,this.enabled=!1,this.onPause=null,this.bindTouch(),this.bindKeyboard()}setEnabled(t){this.enabled=t,t||this.release()}release(){var e;let t=this.inp;t.moveX=t.moveZ=0,t.fire=!1,t.aim=!1,t.sprint=!1,t.interactHeld=!1,this.stick.id=null,this.looks.clear(),this.keys.clear(),this.aimToggle=!1,(e=document.getElementById("stick-base"))==null||e.classList.remove("on"),document.querySelectorAll(".btn.held").forEach(n=>n.classList.remove("held"))}bindTouch(){let t=document.getElementById("touch-zone"),e=document.getElementById("stick-base"),n=document.getElementById("stick-knob"),i=62,s=this.stick,o=this.inp,a=M=>{var p;if(!this.enabled||M.target.closest(".btn"))return;M.preventDefault();let m=M.clientX<window.innerWidth*.42;m&&s.id===null?(s.id=M.pointerId,s.ox=M.clientX,s.oy=M.clientY,s.x=0,s.y=0,e.style.left=M.clientX-70+"px",e.style.top=M.clientY-70+"px",n.style.transform="translate(0px,0px)",e.classList.add("on")):m||this.looks.set(M.pointerId,{x:M.clientX,y:M.clientY});try{(p=t.setPointerCapture)==null||p.call(t,M.pointerId)}catch{}},c=M=>{if(this.enabled){if(M.pointerId===s.id){let m=M.clientX-s.ox,p=M.clientY-s.oy,b=Math.hypot(m,p);b>i&&(m=m/b*i,p=p/b*i),s.x=m/i,s.y=p/i,n.style.transform=`translate(${m}px,${p}px)`,b>i*2.2&&(s.ox+=(M.clientX-s.ox)*.08,s.oy+=(M.clientY-s.oy)*.08,e.style.left=s.ox-70+"px",e.style.top=s.oy-70+"px");let w=.12,v=Math.hypot(s.x,s.y);if(v<w)o.moveX=0,o.moveZ=0;else{let G=(v-w)/(1-w)/v;o.moveX=s.x*G,o.moveZ=-s.y*G}o.sprint=v>.93&&s.y<-.5}else if(this.looks.has(M.pointerId)){let m=this.looks.get(M.pointerId),p=M.clientX-m.x,b=M.clientY-m.y;m.x=M.clientX,m.y=M.clientY;let w=.0042*this.sens*(o.aim?.6:1);o.lookX-=p*w,o.lookY-=b*w}}},l=M=>{M.pointerId===s.id&&(s.id=null,o.moveX=0,o.moveZ=0,o.sprint=!1,e.classList.remove("on")),this.looks.delete(M.pointerId)};t.addEventListener("pointerdown",a),t.addEventListener("pointermove",c),t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),t.addEventListener("contextmenu",M=>M.preventDefault());let h=(M,m,p)=>{let b=document.getElementById(M);if(!b)return;b.addEventListener("pointerdown",v=>{var G;if(this.enabled){v.preventDefault(),v.stopPropagation();try{(G=b.setPointerCapture)==null||G.call(b,v.pointerId)}catch{}b.classList.add("held"),m&&m()}});let w=v=>{b.classList.remove("held"),p&&p()};b.addEventListener("pointerup",w),b.addEventListener("pointercancel",w),b.addEventListener("contextmenu",v=>v.preventDefault())};h("btn-fire",()=>{o.fire=!0},()=>{o.fire=!1});let u=document.getElementById("btn-fire"),d=null;u==null||u.addEventListener("pointerdown",M=>{this.enabled&&(d={id:M.pointerId,x:M.clientX,y:M.clientY})}),u==null||u.addEventListener("pointermove",M=>{if(!this.enabled||!d||M.pointerId!==d.id||!this.fireLook)return;let m=M.clientX-d.x,p=M.clientY-d.y;d.x=M.clientX,d.y=M.clientY;let b=.0042*this.sens*(o.aim?.6:1);o.lookX-=m*b,o.lookY-=p*b});let f=M=>{d&&M.pointerId===d.id&&(d=null)};u==null||u.addEventListener("pointerup",f),u==null||u.addEventListener("pointercancel",f),h("btn-aim",()=>{this.aimToggle=!this.aimToggle,o.aim=this.aimToggle,document.getElementById("btn-aim").classList.toggle("active",this.aimToggle)}),h("btn-reload",()=>{o.pressed.reload=!0}),h("btn-swap",()=>{o.pressed.swap=!0}),h("btn-grenade",()=>{o.pressed.grenade=!0}),h("btn-melee",()=>{o.pressed.melee=!0}),h("btn-use",()=>{o.pressed.interact=!0,o.interactHeld=!0},()=>{o.interactHeld=!1}),h("btn-sprint",()=>{o.sprint=!o.sprint});let g=document.getElementById("btn-pause");g==null||g.addEventListener("pointerdown",M=>{M.preventDefault(),M.stopPropagation(),this.onPause&&this.onPause()})}bindKeyboard(){let t=this.inp,e={KeyW:"f",KeyS:"b",KeyA:"l",KeyD:"r",ArrowUp:"f",ArrowDown:"b",ArrowLeft:"l",ArrowRight:"r"},n=()=>{if(this.stick.id!==null)return;let s=this.keys;t.moveZ=(s.has("f")?1:0)-(s.has("b")?1:0),t.moveX=(s.has("r")?1:0)-(s.has("l")?1:0),t.sprint=s.has("sprint")&&t.moveZ>0};window.addEventListener("keydown",s=>{if(!s.repeat){if(s.code==="Escape"){this.onPause&&this.onPause();return}this.enabled&&(e[s.code]?(this.keys.add(e[s.code]),n()):s.code==="ShiftLeft"||s.code==="ShiftRight"?(this.keys.add("sprint"),n()):s.code==="KeyR"?t.pressed.reload=!0:s.code==="KeyQ"||s.code==="Tab"||s.code==="Digit1"||s.code==="Digit2"?(t.pressed.swap=!0,s.preventDefault()):s.code==="KeyG"?t.pressed.grenade=!0:s.code==="KeyV"?t.pressed.melee=!0:s.code==="KeyE"||s.code==="KeyF"?(t.pressed.interact=!0,t.interactHeld=!0):s.code==="Space"&&(t.fire=!0))}}),window.addEventListener("keyup",s=>{e[s.code]?(this.keys.delete(e[s.code]),n()):s.code==="ShiftLeft"||s.code==="ShiftRight"?(this.keys.delete("sprint"),n()):s.code==="KeyE"||s.code==="KeyF"?t.interactHeld=!1:s.code==="Space"&&(t.fire=!1)});let i=document.getElementById("game");window.addEventListener("mousemove",s=>{if(!this.enabled||document.pointerLockElement!==i)return;let o=.0022*this.sens*(t.aim?.6:1);t.lookX-=s.movementX*o,t.lookY-=s.movementY*o}),window.addEventListener("mousedown",s=>{var o;if(!(!this.enabled||this.touchMode)){if(document.pointerLockElement!==i){(o=i.requestPointerLock)==null||o.call(i);return}s.button===0?t.fire=!0:s.button===2&&(t.aim=!0)}}),window.addEventListener("mouseup",s=>{this.touchMode||(s.button===0?t.fire=!1:s.button===2&&(t.aim=!1))}),window.addEventListener("contextmenu",s=>s.preventDefault()),window.addEventListener("blur",()=>this.release())}};var Pd=(r,t,e)=>Math.max(t,Math.min(e,r)),Gd={m1911:{crack:[4500,2e3,.035,.9],body:[1800,400,.13,.85],thump:[170,55,.13,.8],wet:.35,tail:.22,slap:.09,casing:!0,verb:.45,action:.2,act:"slide"},olympia:{crack:[3e3,900,.06,1],body:[2600,200,.42,1.15],thump:[95,30,.38,1.25],wet:.55,tail:.4,slap:.12,casing:!0,ring:0,verb:.8,action:.45,act:"break"},stakeout:{crack:[3200,1e3,.05,1],body:[2800,220,.34,1.1],thump:[105,32,.32,1.2],wet:.5,tail:.35,slap:.11,rack:!0,verb:.8},m14:{crack:[5200,1800,.05,1],body:[1500,250,.3,1],thump:[130,35,.26,1],wet:.5,tail:.32,slap:.1,casing:!0,verb:.7,action:.25,act:"bolt"},mp40:{crack:[3800,1500,.03,.8],body:[1600,500,.1,.75],thump:[150,60,.09,.6],wet:.25,tail:.14,slap:.08,ring:2300,verb:.35},ak74u:{crack:[4600,1800,.035,.9],body:[1900,450,.15,.9],thump:[140,50,.13,.8],wet:.3,tail:.18,slap:.09,verb:.5,action:.22,act:"bolt"},mp5k:{crack:[5400,2600,.025,.7],body:[2400,800,.09,.62],thump:[200,80,.07,.5],wet:.22,tail:.12,slap:.07,verb:.3},galil:{crack:[5e3,2e3,.04,.9],body:[1700,300,.2,.95],thump:[120,40,.17,.9],wet:.4,tail:.25,slap:.1,verb:.6},commando:{crack:[5400,2200,.04,.9],body:[1800,330,.19,.95],thump:[125,42,.16,.9],wet:.4,tail:.25,slap:.1,verb:.6},rpk:{crack:[4400,1500,.045,1],body:[1300,220,.27,1.05],thump:[100,32,.23,1],wet:.5,tail:.3,slap:.11,verb:.7}},jo=class{constructor(){this.ctx=null,this.on=!0,this.listener={x:0,z:0,yaw:0},this.lastGroan=0,this.voices=0,this.ambient=null,this.heart=0,this.boxLoop=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.85;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.master.connect(n),n.connect(e.destination);let i=e.sampleRate*2,s=e.createBuffer(1,i,e.sampleRate),o=s.getChannelData(0);for(let l=0;l<i;l++)o[l]=Math.random()*2-1;this.noiseBuf=s;let a=e.sampleRate*1.8,c=e.createBuffer(2,a,e.sampleRate);for(let l=0;l<2;l++){let h=c.getChannelData(l);for(let u=0;u<a;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/a,2.6)}this.reverb=e.createConvolver(),this.reverb.buffer=c,this.revGain=e.createGain(),this.revGain.gain.value=.28,this.reverb.connect(this.revGain),this.revGain.connect(this.master),this.startAmbient()}setListener(t){this.listener.x=t.x,this.listener.z=t.z,this.listener.yaw=t.yaw}setEnabled(t){this.on=t,this.master&&(this.master.gain.value=t?.85:0)}out(t,e,n=.3){let i=this.ctx,s=i.createGain(),o=s;if(t!==void 0){let a=t-this.listener.x,c=e-this.listener.z,l=Math.hypot(a,c)||.001,h=Math.cos(this.listener.yaw),u=-Math.sin(this.listener.yaw),d=Pd((a*h+c*u)/l,-1,1)*Pd(l/3,0,1);if(s.gain.value=1/(1+l*l*.03),i.createStereoPanner){let f=i.createStereoPanner();f.pan.value=d,s.connect(f),o=f}}if(o.connect(this.master),n>0){let a=i.createGain();a.gain.value=n,s.connect(a),a.connect(this.reverb)}return s}noise(t,e,n,i,s,o,a,c=1){let l=this.ctx,h=l.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0;let u=l.createBiquadFilter();u.type=i,u.Q.value=c,u.frequency.setValueAtTime(s,e),u.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+n);let d=l.createGain();d.gain.setValueAtTime(a,e),d.gain.exponentialRampToValueAtTime(8e-4,e+n),h.connect(u),u.connect(d),d.connect(t),h.start(e,Math.random()),h.stop(e+n+.05)}tone(t,e,n,i,s,o,a,c=.005){let l=this.ctx,h=l.createOscillator();h.type=i,h.frequency.setValueAtTime(s,e),h.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+n);let u=l.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(a,e+c),u.gain.exponentialRampToValueAtTime(8e-4,e+n),h.connect(u),u.connect(t),h.start(e),h.stop(e+n+.05)}shot(t,e,n,i){if(!this.ctx||!this.on)return;let s=this.ctx,o=s.currentTime;if(t==="raygun"){let f=this.out(e,n,.4);this.tone(f,o,.38,"sawtooth",1800,160,.32),this.tone(f,o,.3,"square",900,110,.18),this.tone(f,o+.02,.5,"sine",90,36,.7),this.noise(f,o,.2,"highpass",5e3,1800,.25),this.tone(f,o+.05,.25,"triangle",2600,700,.12);return}let a=Gd[i]||Gd[{pistol:"m1911",shotgun:"olympia",shotgun2:"stakeout",rifle:"m14",rifle2:"galil",smg:"mp40",smg2:"mp5k"}[t]||"m1911"],c=o-(this.lastShot||0)<.11;this.lastShot=o;let l=this.out(e,n,c?a.wet*.3:a.wet*.6);this.initGunFx();let h=s.createGain();h.gain.value=1;let u=s.createWaveShaper();if(u.curve=this.clipCurve,u.oversample="none",h.connect(u),u.connect(l),!c||Math.random()<.4){let f=s.createGain();f.gain.value=c?.35:a.verb,u.connect(f),f.connect(this.gunConv)}let d=h;if(this.noise(d,o,.012,"highpass",7e3,9e3,1.6,.5),this.noise(d,o,a.crack[2],"highpass",a.crack[0],a.crack[1],a.crack[3]*1.2,.7),this.noise(d,o,a.body[2],"bandpass",a.body[0],a.body[1],a.body[3]*1.3,.7),this.noise(d,o+.004,a.body[2]*1.4,"lowpass",a.body[0]*.7,140,a.body[3]*.9,.7),this.tone(d,o,a.thump[2],"sine",a.thump[0],a.thump[1],a.thump[3]*1.1),this.tone(d,o,a.thump[2]*.7,"triangle",a.thump[0]*1.8,a.thump[1]*1.5,a.thump[3]*.4),a.ring&&this.tone(d,o+.004,.09,"square",a.ring,a.ring*.7,.07),!c&&(this.noise(l,o+a.slap,.3,"lowpass",1600,160,a.tail,.5),this.noise(l,o+a.slap*2.3,.45,"lowpass",800,100,a.tail*.55,.5),a.casing))for(let f=0;f<3;f++)this.tone(l,o+.22+f*.075+Math.random()*.03,.1,"sine",3300+Math.random()*2800,3e3,.07/(f+1),.001);a.action&&!c&&this.action(l,o+a.action,a.act||"slide"),a.rack&&(this.action(l,o+.38,"pump"),this.action(l,o+.52,"pump2"))}action(t,e,n){n==="slide"?(this.noise(t,e,.03,"bandpass",2600,1300,.35,5),this.tone(t,e,.03,"square",900,500,.06),this.noise(t,e+.06,.025,"bandpass",1900,900,.3,6)):n==="bolt"?(this.noise(t,e,.04,"bandpass",1500,600,.45,4),this.tone(t,e,.05,"square",600,250,.09),this.noise(t,e+.09,.04,"bandpass",2300,1e3,.4,5),this.tone(t,e+.09,.05,"square",800,400,.08)):n==="break"?(this.noise(t,e,.08,"bandpass",900,350,.5,3),this.tone(t,e,.07,"square",300,140,.12),this.noise(t,e+.1,.03,"highpass",4500,6e3,.3)):n==="pump"?(this.noise(t,e,.1,"bandpass",1100,500,.6,3),this.tone(t,e,.08,"square",330,160,.14),this.noise(t,e+.04,.03,"highpass",3500,5e3,.25)):(this.noise(t,e,.09,"bandpass",1700,700,.55,3.5),this.tone(t,e,.07,"square",520,230,.14))}initGunFx(){if(this.gunConv)return;let t=this.ctx,e=t.sampleRate,n=Math.floor(e*1.4),i=t.createBuffer(2,n,e);for(let c=0;c<2;c++){let l=i.getChannelData(c);for(let u=0;u<n;u++){let d=u/e;l[u]=(Math.random()*2-1)*Math.exp(-d*4.2)*(1-Math.exp(-d*200))}[.011,.023,.041,.067,.1].forEach((u,d)=>{let f=Math.floor((u+c*.003)*e);l[f]+=(d%2?-1:1)*.9/(d+1)});let h=0;for(let u=0;u<n;u++){let d=.25+.7*Math.exp(-u/e*5);h+=(l[u]-h)*d,l[u]=h}}this.gunConv=t.createConvolver(),this.gunConv.buffer=i;let s=t.createGain();s.gain.value=.7,this.gunConv.connect(s),s.connect(this.master);let o=1024,a=new Float32Array(o);for(let c=0;c<o;c++){let l=c/(o-1)*2-1;a[c]=Math.tanh(l*2.6)/Math.tanh(2.6)}this.clipCurve=a}reload(t,e){if(!this.ctx||!this.on)return;let n=this.ctx,i=n.currentTime,s=this.out(void 0,void 0,.1),o=(a,c,l=.5)=>{this.noise(s,i+a,.05,"bandpass",c,c*.5,l,3),this.tone(s,i+a,.04,"square",c*.4,c*.2,l*.3)};o(e*.18,1800),o(e*.45,1200,.6),o(e*.78,2200,.7),o(e*.92,900,.8)}empty(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,0);this.noise(e,t,.04,"bandpass",2400,1500,.5,4)}melee(t){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.1);this.noise(n,e,.15,"bandpass",700,300,.5),t&&this.tone(n,e+.07,.12,"sine",120,50,.8)}swap(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,0);this.noise(e,t,.08,"bandpass",1e3,500,.4,2),this.noise(e,t+.12,.05,"bandpass",1600,800,.4,3)}grenadeThrow(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.1);this.noise(e,t,.2,"bandpass",600,1400,.4)}explosion(t,e,n){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime,s=this.out(t,e,.5);if(n){this.tone(s,i,.5,"sawtooth",600,60,.45),this.noise(s,i,.4,"lowpass",2500,200,.7),this.tone(s,i,.4,"sine",90,30,1);return}this.noise(s,i,1.1,"lowpass",2200,80,1.4,.6),this.tone(s,i,.9,"sine",80,24,1.3),this.noise(s,i+.08,.6,"bandpass",500,100,.6)}impact(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(t,e,.1);this.noise(i,n,.06,"bandpass",3500,1500,.2,2)}hitmarker(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(void 0,void 0,0);this.tone(i,n,.05,"square",t?1800:1200,t?1500:900,.12),e&&this.tone(i,n+.04,.09,"triangle",700,400,.18)}groan(t,e,n){if(!this.ctx||!this.on)return;let i=this.ctx,s=i.currentTime;if(!(s-this.lastGroan<.18||this.voices>6||Math.hypot(t-this.listener.x,e-this.listener.z)>26))return this.lastGroan=s,this.voices++,this.voices--,this.horror(t,e,n)}zattack(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(t,e,.25);this.noise(i,n,.22,"bandpass",1600,500,.55,2),this.hSnarl(i,n),this.noise(i,n+.1,.12,"lowpass",900,150,.7),this.tone(i,n+.1,.12,"sine",100,45,.6),this.noise(i,n+.14,.05,"bandpass",3e3,1200,.3,6)}hSnarl(t,e){let n=this.ctx,i=.45,s=120+Math.random()*50,o=n.createOscillator();o.type="sawtooth",this.wobble(o.frequency,e,i,s,.25,!0);let a=n.createOscillator();a.type="square",a.frequency.value=55;let c=n.createGain();c.gain.value=.4;let l=n.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(.5,e+.05),l.gain.linearRampToValueAtTime(1e-4,e+i),a.connect(c),c.connect(l.gain);let h=n.createBiquadFilter();h.type="bandpass",h.Q.value=3,h.frequency.value=900,o.connect(h),h.connect(l),l.connect(t),o.start(e),a.start(e),o.stop(e+i+.05),a.stop(e+i+.05)}kill(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(t,e,.3);this.noise(i,n,.25,"lowpass",1400,200,.8),this.tone(i,n,.2,"sine",90,40,.5),this.noise(i,n+.05,.12,"bandpass",500,200,.5,3),this.hGurgle(i,n+.1,.8),this.noise(i,n+.5,.25,"bandpass",1300,500,.2,2)}boardTear(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(t,e,.3);this.noise(i,n,.28,"bandpass",1800,400,.7,1.5),this.tone(i,n,.1,"square",300,120,.25)}boardRepair(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.2);this.tone(e,t,.08,"square",260,90,.35),this.noise(e,t,.1,"bandpass",1400,600,.5,2),this.tone(e,t+.1,.06,"square",300,100,.25)}step(t){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.15);if(this.mapKind==="forest"){this.noise(n,e,.1,"bandpass",1800+Math.random()*900,700,t?.28:.17,1.2),this.noise(n,e+.02,.07,"lowpass",500,150,.15),Math.random()<.05&&this.twig();return}this.noise(n,e,.09,"lowpass",500+Math.random()*200,150,t?.32:.2,1),Math.random()<(t?.1:.07)&&this.creak(void 0,void 0,.5)}hurt(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.2);this.tone(e,t,.25,"sine",90,40,1),this.noise(e,t,.2,"lowpass",900,200,.7),this.tone(e,t+.02,.5,"sine",3200,3e3,.04)}buy(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.15);this.tone(e,t,.12,"triangle",1318,1318,.25),this.tone(e,t+.09,.3,"triangle",1976,1976,.25),this.noise(e,t,.06,"highpass",6e3,6e3,.15)}denied(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,0);this.tone(e,t,.2,"sawtooth",130,110,.3),this.tone(e,t+.01,.2,"square",135,105,.15)}door(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.5);this.noise(e,t,1.1,"lowpass",400,120,.8),this.tone(e,t,1,"sawtooth",70,45,.3),this.noise(e,t+.8,.4,"bandpass",600,200,.5)}perk(t){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.4);[523,659,784,1047,1319].forEach((i,s)=>this.tone(n,e+s*.11,.35,"triangle",i,i,.22))}pickup(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.2);this.tone(e,t,.1,"triangle",600,900,.25),this.tone(e,t+.08,.2,"triangle",900,1200,.25)}boxOpen(){if(!this.ctx||!this.on)return;this.stopBoxLoop();let t=this.ctx,e=t.currentTime,n=this.out(void 0,void 0,.5),i=[392,494,587,523,659,784,698,587,523,440,494,587,659,784,880,988];this.boxLoop={stop:!1};let s=this.boxLoop;i.forEach((o,a)=>this.tone(n,e+a*.25,.3,"triangle",o,o,.18)),this.tone(n,e,4,"sine",196,196,.15)}stopBoxLoop(){this.boxLoop=null}boxReady(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.5);[880,1109,1319].forEach((n,i)=>this.tone(e,t+i*.07,.5,"sine",n,n,.22))}teddy(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.5);[659,622,587,554,523,494,466].forEach((n,i)=>this.tone(e,t+i*.18,.3,"sawtooth",n,n*.98,.15))}roundStart(t){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.7);this.tone(n,e,2.2,"sawtooth",55,40,.3),this.tone(n,e,2,"sawtooth",82.4,58,.2),this.noise(n,e,1.8,"lowpass",300,60,.6),this.thunder(.6)}roundEnd(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.8);[220,261.6,329.6,440].forEach((n,i)=>this.tone(e,t+i*.16,2.2,"sine",n,n,.14,.05)),this.tone(e,t,2.6,"triangle",110,110,.12,.05)}gameOver(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.8);this.tone(e,t,3.5,"sawtooth",130,30,.4),this.tone(e,t,3.5,"sawtooth",138,32,.3),this.noise(e,t,3,"lowpass",600,60,.7)}victory(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.6);[523,659,784,1047,784,1047,1319].forEach((n,i)=>this.tone(e,t+i*.2,.6,"triangle",n,n,.2))}thunder(t=1){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.8);this.noise(n,e,3.2,"lowpass",600,40,.9*t,.7),this.noise(n,e+.4,2.2,"lowpass",400,40,.6*t),this.tone(n,e,2.5,"sine",55,28,.5*t)}heartbeat(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,0);this.tone(e,t,.14,"sine",62,38,.9),this.tone(e,t+.2,.14,"sine",56,34,.65)}wobble(t,e,n,i,s,o){let c=new Float32Array(40),l=0;for(let h=0;h<40;h++)l+=(Math.random()-.5)*s,l*=.9,c[h]=Math.max(25,i*(1+l)*(o&&Math.random()<.06?Math.random()<.5?1.5:2:1));t.setValueCurveAtTime(c,e,n)}horror(t,e,n){let i=this.ctx,s=i.currentTime;this.voices++;let o=this.out(t,e,.45),a=Math.random(),c=n==="walk"?1:n==="run"?1.25:1.5,l;a<.28?l=this.hSpeech(o,s,c):a<.5?l=this.hGurgle(o,s,c):a<.72?l=this.hWail(o,s,c):a<.88?l=this.hRasp(o,s,c):l=this.hJaw(o,s),setTimeout(()=>{this.voices=Math.max(0,this.voices-1)},l*1e3)}hSpeech(t,e,n){let i=this.ctx,s=[[730,1090,2440],[270,2290,3010],[300,870,2240],[530,1840,2480],[570,840,2410]],o=3+(Math.random()*3|0),a=Math.random()<.25,c=(a?330:105+Math.random()*40)*(a?1:n),l=e;for(let h=0;h<o;h++){let u=.28+Math.random()*.45,d=s[Math.random()*s.length|0],f=s[Math.random()*s.length|0],g=i.createOscillator();g.type="sawtooth",this.wobble(g.frequency,l,u,c*(1-h*.05),.12,!0);let M=i.createOscillator();M.type="sawtooth",M.detune.value=35,this.wobble(M.frequency,l,u,c*1.003,.15,!1);let m=i.createGain();m.gain.setValueAtTime(1e-4,l),m.gain.linearRampToValueAtTime(.5,l+.05),m.gain.setValueAtTime(.5,l+u*.6),m.gain.linearRampToValueAtTime(1e-4,l+u);let p=i.createOscillator();p.frequency.value=40+Math.random()*30;let b=i.createGain();b.gain.value=.35,p.connect(b),b.connect(m.gain),[0,1,2].forEach(w=>{let v=i.createBiquadFilter();v.type="bandpass",v.Q.value=7,v.frequency.setValueAtTime(d[w],l),v.frequency.linearRampToValueAtTime(f[w]*.9,l+u);let G=i.createGain();G.gain.value=[1,.7,.35][w],g.connect(v),M.connect(v),v.connect(G),G.connect(m)}),m.connect(t),g.start(l),M.start(l),p.start(l),g.stop(l+u+.05),M.stop(l+u+.05),p.stop(l+u+.05),this.noise(t,l,u,"bandpass",2200,1500,.12,2),Math.random()<.6&&this.noise(t,l+u,.05,"bandpass",1500,800,.35,4),l+=u+.03+Math.random()*.2}return l-e}hGurgle(t,e,n){let i=this.ctx,s=1+Math.random()*.9,o=70*n+Math.random()*25,a=i.createOscillator();a.type="sawtooth",this.wobble(a.frequency,e,s,o,.25,!1);let c=i.createBiquadFilter();c.type="bandpass",c.Q.value=3,c.frequency.setValueAtTime(380,e),c.frequency.linearRampToValueAtTime(220,e+s);let l=i.createOscillator();l.type="sine",l.frequency.value=11+Math.random()*8;let h=i.createGain();h.gain.value=.5;let u=i.createGain();u.gain.value=.5,l.connect(h),h.connect(u.gain);let d=i.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.7,e+.15),d.gain.linearRampToValueAtTime(1e-4,e+s),a.connect(c),c.connect(u),u.connect(d),d.connect(t),a.start(e),l.start(e),a.stop(e+s+.05),l.stop(e+s+.05);for(let f=0;f<9;f++){let g=e+Math.random()*s,M=250+Math.random()*500;this.noise(t,g,.06+Math.random()*.05,"bandpass",M,M*2.2,.35,9),this.tone(t,g,.05,"sine",M*.6,M*1.4,.12)}return s}hWail(t,e,n){let i=this.ctx,s=1.3+Math.random()*1.2,o=(150+Math.random()*60)*n;return[1,1.0595+Math.random()*.03].forEach((a,c)=>{let l=i.createOscillator();l.type="sawtooth",this.wobble(l.frequency,e+c*.04,s,o*a*(.8+c*.1),.18,!0);let h=i.createOscillator();h.frequency.value=4+Math.random()*5;let u=i.createGain();u.gain.value=9,h.connect(u),u.connect(l.detune);let d=i.createBiquadFilter();d.type="bandpass",d.Q.value=6,d.frequency.setValueAtTime(600,e),d.frequency.linearRampToValueAtTime(950,e+s*.5),d.frequency.linearRampToValueAtTime(420,e+s);let f=i.createBiquadFilter();f.type="bandpass",f.Q.value=8,f.frequency.value=1500+Math.random()*700;let g=i.createGain();g.gain.setValueAtTime(1e-4,e),g.gain.linearRampToValueAtTime(.32,e+s*.3),g.gain.linearRampToValueAtTime(1e-4,e+s);let M=i.createGain();M.gain.value=.5,l.connect(d),l.connect(f),d.connect(g),f.connect(M),M.connect(g),g.connect(t),l.start(e),h.start(e),l.stop(e+s+.05),h.stop(e+s+.05)}),this.noise(t,e,s,"bandpass",3e3,1800,.07,1.5),s}hRasp(t,e,n){let i=.9+Math.random()*.8,s=3+(Math.random()*3|0);for(let o=0;o<s;o++){let a=e+o*(i/s),c=i/s*.8;this.noise(t,a,c,"bandpass",1400+Math.random()*900,700,.55,1.6),this.noise(t,a,c,"lowpass",500,200,.3,1),this.tone(t,a,c,"sawtooth",55*n,42*n,.15,.05)}return i}hJaw(t,e){let n=6+(Math.random()*6|0),i=e;for(let s=0;s<n;s++)this.noise(t,i,.025,"bandpass",2400+Math.random()*900,1500,.6,7),this.tone(t,i,.03,"square",900,400,.05),s%3===2&&this.noise(t,i+.03,.06,"bandpass",700,300,.3,4),i+=.045+Math.random()*.07;return this.tone(t,i,.7,"sawtooth",130,95,.12,.2),i-e+.7}voice(t,e,n,i,s,o,a,c=6,l=.2,h=.3){let u=this.ctx,d=u.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(i,e),d.frequency.exponentialRampToValueAtTime(Math.max(40,s),e+n);let f=u.createOscillator();f.frequency.value=c;let g=u.createGain();g.gain.value=i*.03,f.connect(g),g.connect(d.frequency);let M=u.createGain();M.gain.setValueAtTime(1e-4,e),M.gain.linearRampToValueAtTime(a,e+n*h),M.gain.linearRampToValueAtTime(1e-4,e+n),o.forEach((m,p)=>{let b=u.createBiquadFilter();b.type="bandpass",b.Q.value=6+p*2,b.frequency.value=m;let w=u.createGain();w.gain.value=p===0?1:.6/p,d.connect(b),b.connect(w),w.connect(M)}),M.connect(t),d.start(e),f.start(e),d.stop(e+n+.05),f.stop(e+n+.05),l&&this.noise(t,e,n,"bandpass",o[1]||1500,(o[1]||1500)*.8,l*a,1.5)}growl(t,e,n){return this.horror(t,e,n)}growlOld(t,e,n){let i=this.ctx,s=i.currentTime,o=this.out(t,e,.4),a=(n==="walk"?55:n==="run"?72:85)+Math.random()*25,c=.7+Math.random()*.9,l=Math.random();this.voices++;let h=i.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(a*1.3,s),h.frequency.linearRampToValueAtTime(a*.7,s+c);let u=i.createOscillator();u.type="square",u.frequency.value=l<.5?22+Math.random()*12:9+Math.random()*5;let d=i.createGain();d.gain.value=.5;let f=i.createGain();f.gain.value=.5;let g=i.createGain();g.gain.setValueAtTime(1e-4,s),g.gain.linearRampToValueAtTime(.55,s+.1),g.gain.linearRampToValueAtTime(1e-4,s+c);let M=i.createGain();M.gain.value=.5,u.connect(d),d.connect(M.gain);let m=i.createBiquadFilter();m.type="bandpass",m.Q.value=4,m.frequency.value=300+Math.random()*200;let p=i.createBiquadFilter();p.type="bandpass",p.Q.value=5,p.frequency.value=1e3+Math.random()*600,h.connect(M),M.connect(m),M.connect(p),m.connect(g);let b=i.createGain();b.gain.value=.4,p.connect(b),b.connect(g),g.connect(o),h.start(s),u.start(s),h.stop(s+c+.05),u.stop(s+c+.05),this.noise(o,s,c*.8,"bandpass",700,350,.18,1.2),setTimeout(()=>{this.voices=Math.max(0,this.voices-1)},c*1e3)}glass(t,e,n=1){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime,s=this.out(t,e,.5);this.noise(s,i,.09,"highpass",4500,7e3,.9*n,.7),this.noise(s,i,.35,"bandpass",6500,3500,.5*n,1.2),this.tone(s,i,.12,"sine",120,50,.4*n);for(let o=0;o<14;o++){let a=i+.03+Math.random()*.65*(.3+o/14),c=2500+Math.random()*5500;this.tone(s,a,.05+Math.random()*.14,"sine",c,c*(.97+Math.random()*.05),(.11+Math.random()*.12)*n,.001),o%3===0&&this.noise(s,a,.04,"highpass",6e3,8e3,.15*n)}}creak(t,e,n=1){if(!this.ctx||!this.on)return;let i=this.ctx,s=i.currentTime,o=this.out(t,e,.35),a=.35+Math.random()*.7,c=110+Math.random()*160,l=Math.random()<.5,h=i.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(c,s),h.frequency.linearRampToValueAtTime(c*(l?1.5:.7),s+a);let u=i.createOscillator();u.type="square",u.frequency.value=28+Math.random()*30;let d=i.createGain();d.gain.value=c*.12,u.connect(d),d.connect(h.frequency);let f=i.createBiquadFilter();f.type="bandpass",f.Q.value=9,f.frequency.setValueAtTime(700,s),f.frequency.linearRampToValueAtTime(380+Math.random()*500,s+a);let g=i.createGain();g.gain.setValueAtTime(1e-4,s),g.gain.linearRampToValueAtTime(.32*n,s+a*.25),g.gain.linearRampToValueAtTime(1e-4,s+a),h.connect(f),f.connect(g),g.connect(o),h.start(s),u.start(s),h.stop(s+a+.05),u.stop(s+a+.05),this.noise(o,s,a,"bandpass",1200,500,.06*n,3)}twig(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.2);this.noise(e,t,.03,"highpass",2500,4e3,.5,1),this.noise(e,t+.05,.05,"bandpass",1800,900,.3,4)}scream(t){if(!this.ctx||!this.on)return;let e=this.ctx,n=e.currentTime+.02,i=(Math.random()*2-1)*.9,s=Math.random()*Math.PI*2,o=14+Math.random()*20,a=this.out(this.listener.x+Math.cos(s)*o,this.listener.z+Math.sin(s)*o,.8),c=Math.random()<.55,l=c?520+Math.random()*180:250+Math.random()*90,h=[800,1200,2800],u=[400,2e3,2600],d=[500,900,2500],f=[300,2300,3e3];if(t=t||["help","shriek","cry","yell","wail"][Math.random()*5|0],t==="help")this.voice(a,n,.4,l,l*1.25,d,.5,6,.1,.4),this.voice(a,n+.45,.8,l*1.3,l*1.8,h,.65,7,.15,.3);else if(t==="shriek")this.voice(a,n,1.5,l*1.6,l*2.2,h,.6,8,.3,.2),this.voice(a,n,1.5,l*2.4,l*3,f,.2,9,.2,.2);else if(t==="cry")for(let g=0;g<3;g++)this.voice(a,n+g*.55,.45,l*1.1,l*.8,u,.4,5,.25,.3);else t==="yell"?(this.voice(a,n,.9,l*.9,l*1.5,h,.65,10,.35,.15),this.noise(a,n,.6,"bandpass",2e3,900,.1,1)):this.voice(a,n,2.2,l,l*.6,d,.45,4.5,.2,.5);Math.random()<.3&&this.round>4&&setTimeout(()=>this.scream("shriek"),700+Math.random()*900)}whisper(){let t=this.ctx,e=t.currentTime,n=this.out(this.listener.x+(Math.random()-.5)*12,this.listener.z+(Math.random()-.5)*12,.6);for(let i=0;i<6;i++)this.noise(n,e+i*.22+Math.random()*.1,.18,"bandpass",2500+Math.random()*1500,1800,.17,5)}scrape(){let t=this.ctx.currentTime,e=this.out(void 0,void 0,.6);this.noise(e,t,1.6,"bandpass",900,3200,.15,7),this.tone(e,t,1.6,"sawtooth",600,1500,.04,.4)}swell(){let t=this.ctx,e=t.currentTime,n=this.out(void 0,void 0,.8),i=5+Math.random()*3,s=55*Math.pow(2,(Math.random()*5|0)/12);[1,1.0595,1.4142,2,2.12].forEach((o,a)=>{let c=t.createOscillator();c.type=a%2?"sine":"triangle",c.frequency.value=s*o*(a>2?2:1);let l=t.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(.05,e+i*.6),l.gain.linearRampToValueAtTime(1e-4,e+i),c.connect(l),l.connect(n),c.start(e),c.stop(e+i+.1)}),this.tone(n,e+i*.5,i*.5,"sine",2200,1900,.025,1.5)}howl(){let t=this.ctx.currentTime,e=Math.random()*6.28,n=40,i=this.out(this.listener.x+Math.cos(e)*n,this.listener.z+Math.sin(e)*n,.9);this.voice(i,t,3.2,300,520,[600,1100,2400],.35,5,.05,.35),setTimeout(()=>this.ctx&&this.voice(i,this.ctx.currentTime,2,520,330,[600,1100,2400],.25,5,.05,.3),3e3)}owl(){let t=this.ctx.currentTime,e=this.out(this.listener.x+18,this.listener.z-14,.6);[0,.55,1.4].forEach((n,i)=>this.tone(e,t+n,.35,"sine",420-i*20,360-i*20,.18,.08))}startDirector(){let t=()=>{if(this.ambTimer=setTimeout(t,(4+Math.random()*7)*1e3*Math.max(.45,1-(this.round||1)*.04)),!this.ctx||!this.on||this.ctx.state!=="running")return;let e=this.mapKind==="forest",n=Math.random();if(n<.2)this.scream();else if(n<.3)this.swell();else if(n<.4)e?this.howl():this.creak(this.listener.x+(Math.random()-.5)*20,this.listener.z+(Math.random()-.5)*20,.9);else if(n<.48)this.thunder(.6);else if(n<.56)this.whisper();else if(n<.63)this.scrape();else if(n<.71)this.glass(this.listener.x+(Math.random()-.5)*50,this.listener.z+(Math.random()-.5)*50,.55);else if(n<.8){let i=this.out(this.listener.x+(Math.random()-.5)*16,this.listener.z+(Math.random()-.5)*16,.4);this.noise(i,this.ctx.currentTime,.14,"lowpass",300,80,.9),this.tone(i,this.ctx.currentTime,.2,"sine",100,40,.6)}else n<.88?e?this.owl():this.groan(this.listener.x+(Math.random()-.5)*40,this.listener.z+(Math.random()-.5)*40,"walk"):this.scream(Math.random()<.5?"help":void 0)};this.ambTimer=setTimeout(t,6e3)}startAmbient(){let t=this.ctx,e=t.createGain();e.gain.value=.55,e.connect(this.master);let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=160,n.connect(e),[41,41.6,61.5].forEach((u,d)=>{let f=t.createOscillator();f.type=d===2?"sine":"sawtooth",f.frequency.value=u;let g=t.createGain();g.gain.value=d===2?.1:.16;let M=t.createOscillator();M.frequency.value=.07+d*.03;let m=t.createGain();m.gain.value=.05,M.connect(m),m.connect(g.gain),f.connect(g),g.connect(n),f.start(),M.start()});let i=t.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;let s=t.createBiquadFilter();s.type="bandpass",s.Q.value=1.4,s.frequency.value=420;let o=t.createGain();o.gain.value=.09;let a=t.createOscillator();a.frequency.value=.11;let c=t.createGain();c.gain.value=.07,a.connect(c),c.connect(o.gain);let l=t.createOscillator();l.frequency.value=.07;let h=t.createGain();h.gain.value=180,l.connect(h),h.connect(s.frequency),i.connect(s),s.connect(o),o.connect(e),i.start(),a.start(),l.start(),this.startDirector()}};var ke=r=>document.getElementById(r),ta=class{constructor(){this.el={round:ke("round-num"),points:ke("points-val"),pointsBox:ke("points"),wname:ke("wname"),mag:ke("mag"),res:ke("res"),ammo:ke("ammo"),nades:ke("nades"),health:ke("health").firstElementChild,prompt:ke("prompt"),banner:ke("banner"),vignette:ke("vignette"),arcs:ke("arcs"),hit:ke("hit"),cross:ke("crosshair"),perks:ke("perks"),perkMsg:ke("perk-msg"),flash:ke("flash"),use:ke("btn-use")},this.cache={},this.hitTimer=null,this.lastPrompt=""}set(t,e,n){this.cache[t]!==e&&(this.cache[t]=e,n(e))}reset(){this.cache={},this.el.perks.innerHTML="",this.perkIcons={},this.el.banner.classList.remove("show"),this.el.arcs.innerHTML=""}update(t){let e=t.player,n=t.curSlot(),i=Ge[n.id],s=this.el;this.set("round",t.round||1,d=>{s.round.textContent=d}),this.set("points",e.points,d=>{s.points.textContent=d}),this.set("wname",i.name,d=>{s.wname.textContent=d}),this.set("mag",n.mag,d=>{s.mag.textContent=d}),this.set("res",n.reserve,d=>{s.res.textContent=d});let o=n.mag<=Math.max(1,Math.floor(i.mag*.25));this.set("low",o,d=>s.ammo.classList.toggle("low",d)),this.set("nades",e.grenades,d=>{s.nades.textContent="GRANADAS \xD7"+d+(d>=$s?" (m\xE1x.)":"")});let a=Math.max(0,Math.round(e.hp/e.maxHp*100));this.set("hp",a,d=>{s.health.style.width=d+"%",s.vignette.style.opacity=d<60?((60-d)/60*.95).toFixed(2):0}),this.set("ads",e.ads>.5,d=>s.cross.classList.toggle("ads",d));for(let d of Object.keys(Rn))if(e.perks[d]&&!(this.perkIcons&&this.perkIcons[d])){this.perkIcons=this.perkIcons||{};let f=document.createElement("div");f.className="perk",f.style.background=Rn[d].color,f.textContent=Rn[d].name[0],f.title=Rn[d].name,s.perks.appendChild(f),this.perkIcons[d]=f}else!e.perks[d]&&this.perkIcons&&this.perkIcons[d]&&(this.perkIcons[d].remove(),delete this.perkIcons[d]);let c=e.prompt,l="",h="";if(c){let d=c.disabled||!c.noCost&&c.cost>e.points;l=c.text+(c.noCost||!c.cost?"":` <span class="cost">[${c.cost}]</span>`),h=d?"no":""}let u=l+h;u!==this.lastPrompt&&(this.lastPrompt=u,s.prompt.innerHTML=l,s.prompt.className="hud"+(l?" on":"")+(h?" "+h:""),s.use.classList.toggle("ready",!!c&&!h))}onEvent(t,e){let n=this.el;switch(t.type){case"points":t.n>0&&this.pop("+"+t.n);break;case"hitmarker":n.hit.className="hud on"+(t.kill?" kill":t.head?" head":""),clearTimeout(this.hitTimer),this.hitTimer=setTimeout(()=>{n.hit.className="hud"},90);break;case"roundStart":this.banner("ROUND "+t.round,t.round===1?"Eles est\xE3o chegando...":"");break;case"roundEnd":this.banner("ROUND "+t.round+" COMPLETO","Prepare-se");break;case"perk":this.perkMsg(Rn[t.perk].name+": "+Rn[t.perk].desc);break;case"doorOpen":break;case"boxTeddy":this.perkMsg("O ba\xFA fugiu! Pontos devolvidos.");break;case"denied":this.perkMsg(t.reason||"N\xE3o foi poss\xEDvel");break;case"revive":this.perkMsg("Segunda Chance usada!"),n.flash.className="hud on",setTimeout(()=>{n.flash.className="hud"},600);break;case"hurt":{if(t.sx===void 0)break;let i=e.player,s=t.sx-i.x,o=t.sz-i.z,a=-Math.sin(i.yaw),c=-Math.cos(i.yaw),l=Math.cos(i.yaw),h=-Math.sin(i.yaw),u=Math.atan2(s*l+o*h,s*a+o*c)*180/Math.PI,d=document.createElement("div");d.className="arc",d.style.transform=`rotate(${u}deg)`,n.arcs.appendChild(d),setTimeout(()=>d.remove(),1200);break}}}pop(t){let e=document.createElement("span");for(e.className="pop",e.textContent=t,this.el.pointsBox.appendChild(e),setTimeout(()=>e.remove(),900);this.el.pointsBox.querySelectorAll(".pop").length>6;)this.el.pointsBox.querySelector(".pop").remove()}banner(t,e){let n=this.el.banner;n.innerHTML=t+(e?`<small>${e}</small>`:""),n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}perkMsg(t){let e=this.el.perkMsg;e.textContent=t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}};var Ld="tdm-layout",ea=["hud-top-left","hud-top-right","health","btn-pause","btn-fire","btn-aim","btn-use","btn-reload","btn-swap","btn-grenade","btn-melee","btn-sprint"],na=class{constructor(){this.editing=!1,this.saved=this.load(),this.drag=null;for(let t of ea)this.bindDrag(document.getElementById(t));window.addEventListener("resize",()=>this.apply()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.apply(),250)),this.apply()}load(){try{let t=JSON.parse(localStorage.getItem(Ld)||"{}");return t&&typeof t=="object"?t:{}}catch{return{}}}save(){try{localStorage.setItem(Ld,JSON.stringify(this.saved))}catch{}}place(t,e,n){let i=window.innerWidth,s=window.innerHeight,o=t.offsetWidth,a=t.offsetHeight,c=Math.min(Math.max(e*i,0),Math.max(0,i-o)),l=Math.min(Math.max(n*s,0),Math.max(0,s-a)),h=t.style;return h.left=c+"px",h.top=l+"px",h.right="auto",h.bottom="auto",t.id==="health"&&(h.transform="none"),[c/i,l/s]}apply(){for(let t of ea){let e=document.getElementById(t),n=this.saved[t];e&&n&&this.place(e,n[0],n[1])}}reset(){var t;this.saved={},this.save();for(let e of ea){let n=(t=document.getElementById(e))==null?void 0:t.style;n&&(n.left=n.top=n.right=n.bottom=n.transform="")}}setEditing(t){var e;this.editing=t,document.body.classList.toggle("editing",t);for(let n of ea)(e=document.getElementById(n))==null||e.classList.toggle("drag",t);this.apply()}bindDrag(t){if(!t)return;t.addEventListener("pointerdown",n=>{var s;if(!this.editing)return;n.preventDefault(),n.stopImmediatePropagation();let i=t.getBoundingClientRect();this.drag={el:t,id:n.pointerId,dx:n.clientX-i.left,dy:n.clientY-i.top};try{(s=t.setPointerCapture)==null||s.call(t,n.pointerId)}catch{}document.body.classList.add("dragging")},!0),t.addEventListener("pointermove",n=>{let i=this.drag;!this.editing||!i||i.el!==t||i.id!==n.pointerId||(n.preventDefault(),this.saved[t.id]=this.place(t,(n.clientX-i.dx)/window.innerWidth,(n.clientY-i.dy)/window.innerHeight))});let e=n=>{!this.drag||this.drag.id!==n.pointerId||(this.drag=null,document.body.classList.remove("dragging"),this.save())};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}};var fe=r=>document.getElementById(r),Pi=new URLSearchParams(location.search),Wd=()=>{let r=matchMedia("(pointer: coarse)").matches,t=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=3;return{quality:r?t?"low":"medium":"high",sens:1,auto:!1,fireLook:!0,sound:!0,best:0,map:"teatro"}};function px(){try{return Object.assign(Wd(),JSON.parse(localStorage.getItem("tdm-settings")||"{}"))}catch{return Wd()}}function Gi(){try{localStorage.setItem("tdm-settings",JSON.stringify(ie))}catch{}}var ie=px();Pi.get("q")&&(ie.quality=Pi.get("q"));Pi.get("map")&&(ie.map=Pi.get("map"));var mx=fe("game"),Qe=new Qo(document.body),kt=new jo,ia=new ta,Ar=new na,un=new Qs({quality:ie.quality,map:ie.map,seed:Pi.get("seed")?+Pi.get("seed"):void 0}),ci;try{ci=new Ko(mx,un,ie.quality)}catch(r){throw document.body.insertAdjacentHTML("beforeend",'<div class="screen show" style="z-index:200"><h2>WebGL indispon\xEDvel</h2><div class="sub">Este navegador/dispositivo n\xE3o conseguiu iniciar os gr\xE1ficos 3D.</div></div>'),r}var He="menu";Qe.sens=ie.sens;Qe.fireLook=ie.fireLook;Qe.touchMode?document.body.classList.add("touch"):(fe("help-touch").style.display="none",fe("help-kb").style.display="block");fe("opt-map").value=ie.map;fe("opt-map").onchange=r=>{ie.map=r.target.value,Gi(),location.reload()};fe("opt-q").value=ie.quality;fe("opt-s").value=ie.sens;fe("opt-a").checked=ie.auto;fe("opt-m").checked=ie.sound;fe("opt-f").checked=ie.fireLook;fe("opt-q").onchange=r=>{ie.quality=r.target.value,Gi(),location.reload()};fe("opt-s").oninput=r=>{ie.sens=+r.target.value,Qe.sens=ie.sens,Gi()};fe("opt-a").onchange=r=>{ie.auto=r.target.checked,Gi()};fe("opt-f").onchange=r=>{ie.fireLook=r.target.checked,Qe.fireLook=ie.fireLook,Gi()};fe("opt-m").onchange=r=>{ie.sound=r.target.checked,kt.setEnabled(ie.sound),Gi()};function Li(r){document.querySelectorAll(".screen").forEach(t=>t.classList.toggle("show",t.id===r))}async function gx(){try{let r=document.documentElement;!document.fullscreenElement&&r.requestFullscreen&&await r.requestFullscreen({navigationUI:"hide"}),screen.orientation&&screen.orientation.lock&&await screen.orientation.lock("landscape")}catch{}}var Ud="scr-start";function Nd(r){Ud=r,Li(""),Ar.setEditing(!0)}function Mx(){Ar.setEditing(!1),Li(Ud)}fe("edit-hud-1").onclick=()=>Nd("scr-start");fe("edit-hud-2").onclick=()=>Nd("scr-pause");fe("edit-done").onclick=Mx;fe("edit-reset").onclick=()=>{Ar.reset(),Ar.setEditing(!0)};function Fd(){un=new Qs({quality:ie.quality,map:ie.map}),ci.attachGame(un),ia.reset(),Qe.release(),Tr=0}function Od(){kt.init(),kt.setEnabled(ie.sound),kt.mapKind=ie.map==="floresta"?"forest":"theatre",Li(""),He="playing",Qe.setEnabled(!0),Qe.touchMode&&gx()}function Rr(){Fd(),Od()}function zl(){var r;He==="playing"?(He="paused",Qe.setEnabled(!1),Li("scr-pause"),(r=document.exitPointerLock)==null||r.call(document)):He==="paused"&&zd()}function zd(){He==="paused"&&(Li(""),He="playing",Qe.setEnabled(!0))}Qe.onPause=zl;fe("play").onclick=()=>{un.time>0&&Fd(),Od()};fe("resume").onclick=zd;fe("restart1").onclick=Rr;fe("restart2").onclick=Rr;fe("restart3").onclick=Rr;fe("keep").onclick=()=>{Li(""),He="playing",Qe.setEnabled(!0)};document.addEventListener("visibilitychange",()=>{document.hidden&&He==="playing"&&zl()});window.addEventListener("resize",()=>ci.resize());var kd=document.getElementById("game");kd.addEventListener("webglcontextlost",r=>{r.preventDefault()});kd.addEventListener("webglcontextrestored",()=>{try{ci.resize()}catch{}});window.addEventListener("orientationchange",()=>setTimeout(()=>ci.resize(),200));function Dd(r){let t=r.stats,e=t.shots?Math.round(t.hits/t.shots*100):0;return[["Round alcan\xE7ado",r.round],["Zumbis eliminados",t.kills],["Tiros na cabe\xE7a",t.headshots],["Precis\xE3o",e+"%"],["Pontos ganhos",t.pointsEarned],["Barricadas reparadas",t.repairs],["Melhor round",ie.best]].map(i=>`<span>${i[0]}</span><b>${i[1]}</b>`).join("")}function Hd(r){var t,e;switch(ci.handleEvent(r),ia.onEvent(r,un),r.type){case"shot":kt.shot(r.snd,r.x,r.z,r.weapon);break;case"reloadStart":kt.reload(r.weapon,r.dur);break;case"empty":kt.empty();break;case"melee":kt.melee(r.hit);break;case"swap":kt.swap();break;case"grenadeThrow":kt.grenadeThrow();break;case"explosion":kt.explosion(r.x,r.z,r.kind==="ray");break;case"impact":kt.impact(r.x,r.z);break;case"hitmarker":kt.hitmarker(r.head,r.kill);break;case"kill":kt.kill(r.x,r.z);break;case"zattack":kt.zattack(r.x,r.z);break;case"groan":kt.groan(r.x,r.z,r.zt||"walk");break;case"boardTear":kt.boardTear(r.x,r.z),Math.random()<.3&&kt.glass(r.x,r.z,.8);break;case"boardRepair":kt.boardRepair();break;case"step":kt.step(r.sprint);break;case"land":kt.step(!0),kt.step(!0);break;case"hurt":kt.hurt();break;case"buy":kt.buy();break;case"denied":kt.denied();break;case"doorOpen":kt.buy(),kt.door();break;case"perk":kt.perk();break;case"boxOpen":kt.boxOpen();break;case"boxReady":kt.boxReady();break;case"boxTake":kt.pickup();break;case"boxTeddy":kt.teddy();break;case"roundStart":kt.round=r.round,kt.roundStart(r.round),r.round>1&&setTimeout(()=>kt.scream(),2500);break;case"roundEnd":kt.roundEnd();break;case"revive":kt.perk();break;case"gameOver":kt.gameOver(),ie.best=Math.max(ie.best,r.round),Gi(),He="over",Qe.setEnabled(!1),(t=document.exitPointerLock)==null||t.call(document),fe("over-sub").textContent=`Voc\xEA sobreviveu at\xE9 o round ${r.round}`,fe("over-stats").innerHTML=Dd(un),setTimeout(()=>{He==="over"&&Li("scr-over")},1800);break;case"victory":kt.victory(),ie.best=Math.max(ie.best,r.round),Gi(),He="win",Qe.setEnabled(!1),(e=document.exitPointerLock)==null||e.call(document),fe("win-stats").innerHTML=Dd(un),setTimeout(()=>{He==="win"&&Li("scr-win")},1200);break}}var Ll=1/60,Tr=0,Fl=performance.now(),Wl=0,Dl=0,Ul=0,Nl=0,Ol=fe("fps");Pi.get("fps")&&(Ol.style.display="block");function Vd(r){requestAnimationFrame(Vd);let t=(r-Fl)/1e3;Fl=r,t>.1&&(t=.1);let e=He==="playing"||He==="over"||He==="win";if(e){Tr+=t;let n=0;for(;Tr>=Ll&&n++<4;){let s=Qe.inp;s.aimAssist=Qe.touchMode&&ie.auto,s.autoFire=!1;let o=s.fire;ie.auto&&He==="playing"&&!s.fire&&un.aimTarget(!0)&&(s.fire=!0,s.autoFire=!0),un.update(Ll,s),s.autoFire&&(s.fire=o),Tr-=Ll;let a=un.drainEvents();for(let c of a)Hd(c)}n>=4&&(Tr=0),kt.setListener(un.player);let i=un.player;He==="playing"&&i.hp/i.maxHp<.35&&(Wl-=t,Wl<=0&&(kt.heartbeat(),Wl=.75+i.hp/i.maxHp*1.2)),ia.update(un)}if(ci.frame(e?t:t*0+.016),Dl+=t,Ul++,Nl+=t,Nl>1){let n=Ul/Dl;Dl=0,Ul=0,Nl=0,Ol.style.display==="block"&&(Ol.textContent=n.toFixed(0)+" fps  zumbis:"+un.alive()),He==="playing"&&ci.adapt(n)}}window.__tdm={get game(){return un},get renderer(){return ci},input:Qe,audio:kt,hud:ia,get mode(){return He},layout:Ar,start:Rr,pause:zl,dispatch:Hd};requestAnimationFrame(r=>{Fl=r,Vd(r)});Pi.get("autostart")&&Rr();})();
