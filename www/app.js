(()=>{var Ze={radius:.34,eyeHeight:1.62,walk:3.4,sprint:5.4,adsMul:.62,maxHp:100,regenDelay:4.5,regenRate:38},Xn=.46,Hc=15,We={m1911:{id:"m1911",name:"M1911",cls:"pistol",auto:!1,dmg:36,interval:.16,mag:8,reserve:80,reload:1.6,pellets:1,spread:.012,ads:.004,kick:.018,range:90,falloff:[40,90],price:0,ammoPrice:200,snd:"pistol",headMul:2},olympia:{id:"olympia",name:"Cano Duplo",cls:"shotgun",auto:!1,dmg:26,interval:.2,mag:2,reserve:38,reload:2.4,pellets:8,spread:.055,ads:.04,kick:.07,range:30,falloff:[5,15],price:500,ammoPrice:250,snd:"shotgun",headMul:1.5},m14:{id:"m14",name:"M14",cls:"rifle",auto:!1,dmg:125,interval:.22,mag:8,reserve:96,reload:2.1,pellets:1,spread:.006,ads:.0012,kick:.03,range:120,falloff:[60,120],price:500,ammoPrice:250,snd:"rifle",headMul:2.2},mp40:{id:"mp40",name:"MP40",cls:"smg",auto:!0,dmg:40,interval:.085,mag:32,reserve:192,reload:2,pellets:1,spread:.022,ads:.009,kick:.012,range:70,falloff:[20,60],price:1e3,ammoPrice:500,snd:"smg",headMul:2},ak74u:{id:"ak74u",name:"AK-74u",cls:"smg",auto:!0,dmg:46,interval:.078,mag:30,reserve:270,reload:2.1,pellets:1,spread:.024,ads:.009,kick:.016,range:80,falloff:[25,70],price:1200,ammoPrice:600,snd:"smg2",headMul:2},mp5k:{id:"mp5k",name:"MP5K",cls:"smg",auto:!0,dmg:40,interval:.068,mag:30,reserve:240,reload:1.9,pellets:1,spread:.02,ads:.008,kick:.011,range:70,falloff:[20,60],price:1e3,ammoPrice:500,snd:"smg",headMul:2},stakeout:{id:"stakeout",name:"Pump 12",cls:"shotgun",auto:!1,dmg:34,interval:.85,mag:6,reserve:54,reload:3.2,pellets:8,spread:.048,ads:.032,kick:.09,range:35,falloff:[6,18],price:1500,ammoPrice:750,snd:"shotgun2",headMul:1.5},galil:{id:"galil",name:"Galil",cls:"rifle",auto:!0,dmg:64,interval:.095,mag:35,reserve:315,reload:2.4,pellets:1,spread:.018,ads:.006,kick:.02,range:110,falloff:[50,110],price:2e3,ammoPrice:1e3,snd:"rifle2",headMul:2},commando:{id:"commando",name:"Fuzil C-33",cls:"rifle",auto:!0,dmg:74,interval:.1,mag:30,reserve:270,reload:2.3,pellets:1,spread:.016,ads:.005,kick:.021,range:110,falloff:[50,110],price:1200,ammoPrice:600,snd:"rifle2",headMul:2},rpk:{id:"rpk",name:"RPK",cls:"lmg",auto:!0,dmg:68,interval:.085,mag:100,reserve:400,reload:4.6,pellets:1,spread:.024,ads:.009,kick:.017,range:110,falloff:[50,110],price:0,ammoPrice:1200,snd:"rifle2",headMul:2},raygun:{id:"raygun",name:"Desintegrador",cls:"raygun",auto:!1,dmg:1e3,interval:.28,mag:20,reserve:160,reload:3,pellets:1,spread:.004,ads:0,kick:.03,range:100,falloff:[100,100],price:0,ammoPrice:4500,snd:"raygun",headMul:1,projectile:!0,speed:62,splash:2.6}},Vc=[["olympia",10],["m14",10],["mp40",10],["ak74u",9],["mp5k",9],["stakeout",8],["galil",7],["commando",7],["rpk",6],["raygun",3]],Rn={jug:{id:"jug",name:"T\xF4nico Vital",cost:2500,color:"#c4121a",desc:"Vida m\xE1xima 250"},speed:{id:"speed",name:"Elixir \xC1gil",cost:3e3,color:"#1f9d55",desc:"Recarga 2x mais r\xE1pida"},dtap:{id:"dtap",name:"Dedo Nervoso",cost:2e3,color:"#d99a1a",desc:"Cad\xEAncia de tiro +50%"},qr:{id:"qr",name:"Segunda Chance",cost:1500,color:"#2b7bd6",desc:"Reanima voc\xEA uma vez"}},Xc={A:750,B:750,C:1e3,D:1250,E:1250,F:1e3,G:1e3},qc={A:"Bar do Teatro",B:"Sala de Proje\xE7\xE3o",C:"Plateia",D:"Bastidores (esq.)",E:"Bastidores (dir.)",F:"Corredor dos Camarins",G:"Corredor dos Camarins"},ea=950,Yc=250,qs=4,hi={hit:10,kill:60,head:100,melee:130,explosive:50,repair:10};function na(r){if(r<10)return 150+100*(r-1);let t=950;for(let e=10;e<=r;e++)t*=1.08;return Math.round(t)}function Zc(r){let t=[6,8,12,16,22];if(r<=5)return t[r-1];let e=r-5;return Math.round(22+e*5.5+e*e*.15)}var Ys={low:{maxAlive:14,pixelRatio:.75,fogParticles:0,lamps:2,antialias:!1,particles:80},medium:{maxAlive:18,pixelRatio:1,fogParticles:12,lamps:3,antialias:!0,particles:160},high:{maxAlive:24,pixelRatio:1.4,fogParticles:22,lamps:4,antialias:!0,particles:260}};var Id=60,Pd=46,Gd={1:{weapon:"olympia"},2:{weapon:"m14"},3:{weapon:"mp40"},4:{weapon:"mp5k"},5:{weapon:"ak74u"},6:{weapon:"stakeout"},7:{weapon:"galil"},8:{weapon:"commando"},9:{grenades:!0}},$c={u:"jug",x:"speed",y:"dtap",z:"qr"},Zs=[[1,0],[-1,0],[0,1],[0,-1]];function es(r){return r>="A"&&r<="G"}function _n(r){return r>="1"&&r<="9"}function Ar(r){return!(r==="."||r==="T"||r==="S")}function Jc(r){switch(r){case"#":return 4.5;case"q":return 1;case"c":return 1.1;case"b":return .9;case"k":return 1;case"u":case"x":case"y":case"z":return 2.1;case" ":return 0;default:return es(r)||_n(r)?4.5:0}}function Kc(){let r=Id,t=Pd,e=Array.from({length:t},()=>Array(r).fill(" ")),n=(a,l,c)=>{a>=0&&a<r&&l>=0&&l<t&&(e[l][a]=c)},i=(a,l,c,h,u)=>{for(let d=l;d<=h;d++)for(let f=a;f<=c;f++)n(f,d,u)},s=[[22,33,37,44],[3,33,22,44],[37,33,56,44],[11,4,48,33],[2,4,11,24],[48,4,57,24],[4,24,9,33],[50,24,55,33]];s.forEach(a=>i(a[0],a[1],a[2],a[3],"#")),s.forEach(a=>i(a[0]+1,a[1]+1,a[2]-1,a[3]-1,".")),i(5,33,8,33,"."),i(51,33,54,33,"."),i(22,38,22,40,"A"),i(37,38,37,40,"B"),i(28,33,31,33,"C"),i(11,14,11,16,"D"),i(48,7,48,9,"E"),i(5,24,8,24,"F"),i(51,24,54,24,"G"),i(12,5,47,13,"T");for(let a=17;a<=31;a+=2)i(14,a,26,a,"q"),i(33,a,45,a,"q");return i(19,15,20,16,"#"),i(39,15,40,16,"#"),i(26,37,33,37,"c"),i(7,39,15,39,"c"),i(44,38,46,39,"c"),i(50,41,51,42,"c"),i(14,6,15,6,"c"),i(44,6,45,6,"c"),i(33,9,34,9,"c"),i(3,11,10,11,"#"),i(3,19,10,19,"#"),i(11,6,11,8,"."),i(50,11,54,11,"#"),i(49,19,53,19,"#"),[[26,44],[27,44],[32,44],[33,44],[3,37],[3,38],[8,44],[9,44],[15,44],[16,44],[56,37],[56,38],[42,44],[43,44],[49,44],[50,44],[20,4],[21,4],[22,4],[37,4],[38,4],[39,4],[2,8],[2,9],[2,22],[2,23],[5,4],[6,4],[57,8],[57,9],[57,18],[57,19],[51,4],[52,4],[4,28],[4,29],[55,28],[55,29]].forEach(([a,l])=>n(a,l,"w")),n(24,44,"1"),n(35,44,"2"),n(12,44,"3"),n(46,44,"4"),n(29,4,"5"),n(57,13,"6"),n(2,13,"7"),n(56,41,"8"),n(30,44,"9"),n(23,36,"z"),n(12,9,"u"),n(3,21,"x"),n(56,21,"y"),n(36,35,"k"),n(47,28,"k"),n(4,35,"b"),n(54,35,"b"),n(10,6,"b"),n(46,20,"b"),n(30,40,"S"),ia(e,r,t)}function ia(r,t,e,n={}){let i=(M,y)=>M<0||M>=t||y<0||y>=e?" ":r[y][M],s=M=>!(M===" "||M==="#"||M==="w"||es(M)||_n(M)),o=new Int8Array(t*e).fill(-1),a=0;for(let M=0;M<e;M++)for(let y=0;y<t;y++){if(!s(r[M][y])||o[M*t+y]>=0)continue;let _=a++,S=[[y,M]];for(o[M*t+y]=_;S.length;){let[T,I]=S.pop();for(let[W,G]of Zs){let O=T+W,N=I+G;O<0||O>=t||N<0||N>=e||o[N*t+O]>=0||!s(r[N][O])||(o[N*t+O]=_,S.push([O,N]))}}}let l=(M,y)=>M<0||M>=t||y<0||y>=e?-1:o[y*t+M],c=(M,y)=>M>=3&&M<=11&&y>=12&&y<=18?M===11?-1.6:Math.max(-2.8,-1.9-(10-M)*.3):M>=28&&M<=31&&y>=10&&y<=13?-.45*(y-10):M>=12&&M<=47&&y>=14&&y<=32?-.2*Math.floor((32-y)/2):0,h=n.h||new Float32Array(t*e);if(!n.h)for(let M=0;M<e;M++)for(let y=0;y<t;y++){let _=r[M][y];h[M*t+y]=_===" "||_==="#"||_==="w"||_n(_)?0:c(y,M)||0}let u=(M,y)=>M<0||M>=t||y<0||y>=e?0:h[y*t+M],d={};for(let M=0;M<e;M++)for(let y=0;y<t;y++){let _=r[M][y];if(!es(_))continue;let S=d[_]||(d[_]={letter:_,cells:[],price:Xc[_],name:qc[_],open:!1,zones:new Set});S.cells.push({x:y,z:M});for(let[T,I]of Zs){let W=l(y+T,M+I);W>=0&&S.zones.add(W)}}for(let M of Object.values(d)){M.zones=[...M.zones];let y=M.cells.map(S=>S.x),_=M.cells.map(S=>S.z);M.rect={x0:Math.min(...y),x1:Math.max(...y)+1,z0:Math.min(..._),z1:Math.max(..._)+1},M.cx=(M.rect.x0+M.rect.x1)/2,M.cz=(M.rect.z0+M.rect.z1)/2,M.vertical=M.rect.z1-M.rect.z0>M.rect.x1-M.rect.x0,M.base=u(M.cells[0].x,M.cells[0].z)}let f=[];for(let M=0;M<e;M++)for(let y=0;y<t;y++){if(r[M][y]!=="w")continue;let _=null;for(let[S,T]of Zs)if(i(y+S,M+T)===" "&&s(i(y-S,M-T))){_={x:S,z:T};break}_&&f.push({x:y,z:M,n:_})}let g=[],x=new Set;for(let M of f){let y=M.x+","+M.z;if(x.has(y))continue;let _=[M];x.add(y);let S=Math.abs(M.n.z),T=Math.abs(M.n.x);for(let O of[1,-1]){let N=M.x+O*S,Z=M.z+O*T;for(;;){let j=N+","+Z,it=f.find(gt=>gt.x===N&&gt.z===Z&&gt.n.x===M.n.x&&gt.n.z===M.n.z);if(!it||x.has(j))break;x.add(j),_.push(it),N+=O*S,Z+=O*T}}let I=_.reduce((O,N)=>O+N.x+.5,0)/_.length,W=_.reduce((O,N)=>O+N.z+.5,0)/_.length,G={x:M.x-M.n.x,z:M.z-M.n.z};g.push({id:g.length,cells:_,n:M.n,t:{x:-M.n.z,z:M.n.x},cx:I,cz:W,width:_.length,zone:l(G.x,G.z),boards:6,attackers:0,fh:u(G.x,G.z)})}let m=[],p=[],w=[],b=[],v={x:30.5,z:40.5},L=(M,y)=>{for(let[_,S]of Zs)if(s(i(M+_,y+S)))return{x:_,z:S};return{x:0,z:1}},C=(M,y)=>{for(let[_,S]of Zs)if(i(M+_,y+S)==="#")return{x:-_,z:-S};return{x:0,z:1}};for(let M=0;M<e;M++)for(let y=0;y<t;y++){let _=r[M][y];if(_n(_)){let S=Gd[_],T=L(y,M);m.push({id:m.length,ch:_,x:y,z:M,face:T,weapon:S.weapon||null,grenades:!!S.grenades,px:y+.5+T.x*.62,pz:M+.5+T.z*.62,zone:l(y+T.x,M+T.z),fh:u(y+T.x,M+T.z)})}else if($c[_]){let S=C(y,M);p.push({perk:$c[_],x:y,z:M,face:S,cx:y+.5,cz:M+.5,zone:l(y+S.x,M+S.z),fh:u(y,M)})}else if(_==="b"){let S=C(y,M);w.push({x:y,z:M,face:S,cx:y+.5,cz:M+.5,zone:l(y+S.x,M+S.z),fh:u(y,M)})}else if(_==="k"){let S=C(y,M);b.push({x:y,z:M,face:S,cx:y+.5,cz:M+.5,zone:l(y+S.x,M+S.z),fh:u(y,M)})}else _==="S"&&(v={x:y+.5,z:M+.5})}let P=n.lamps||[{x:30,y:3.4,z:39,color:16756838,i:1.5,d:20},{x:12,y:3.2,z:39,color:16752720,i:1.3,d:18},{x:47,y:3.2,z:39,color:11585791,i:1.2,d:18},{x:20,y:3,z:27,color:16754784,i:1.6,d:22},{x:30,y:2,z:21,color:16747600,i:1.6,d:22},{x:40,y:3,z:27,color:16754784,i:1.6,d:22},{x:30,y:.9,z:15.5,color:16751200,i:1.5,d:18},{x:18,y:3.8,z:9,color:16738890,i:1.7,d:22},{x:41,y:3.8,z:9,color:16738890,i:1.7,d:22},{x:6.5,y:.2,z:15,color:10145952,i:1.5,d:14},{x:53,y:3,z:15,color:13672560,i:1.3,d:16},{x:6.5,y:3,z:29,color:16752720,i:1.2,d:14},{x:52.5,y:3,z:29,color:10137855,i:1.2,d:14},{x:6,y:3,z:5.5,color:16740416,i:1,d:12},{x:53,y:3,z:6,color:16740416,i:1,d:12}],R=l(Math.floor(v.x),Math.floor(v.z));return{g:r,W:t,H:e,h,hAt:u,zoneId:o,zoneCount:a,zoneAt:l,doors:d,windows:g,wallbuys:m,perks:p,boxLocs:w,crates:b,lamps:P,ceilings:n.h?[]:[{x0:3,z0:12,x1:11,z1:19,y:1}],start:v,startZone:R,isZoneCell:s,at:i}}var Rr=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Br=class{constructor(t){this.map=t,this.W=t.W,this.H=t.H,this.h=t.h,this.walk=new Uint8Array(this.W*this.H),this.dist=new Int16Array(this.W*this.H),this.queue=new Int32Array(this.W*this.H),this.lastCell=-1,this.dirty=!0,this.refresh()}refresh(){let{W:t,H:e,map:n}=this;for(let i=0;i<e;i++)for(let s=0;s<t;s++)this.walk[i*t+s]=Ar(n.g[i][s])?0:1;this.dirty=!0}linked(t,e){return Math.abs(this.h[t]-this.h[e])<=Xn}canStep(t,e,n,i){let{W:s}=this,o=e*s+t,a=i*s+n;if(!this.walk[a]||!this.linked(o,a))return!1;if(n!==t&&i!==e){let l=e*s+n,c=i*s+t;if(!this.walk[l]||!this.walk[c]||!this.linked(o,l)||!this.linked(l,a)||!this.linked(o,c)||!this.linked(c,a))return!1}return!0}isWalk(t,e){return t<0||t>=this.W||e<0||e>=this.H?!1:this.walk[e*this.W+t]===1}update(t,e){let n=Math.floor(t),i=Math.floor(e);if(!this.isWalk(n,i)){let o=!1;for(let a=1;a<3&&!o;a++)for(let l=-a;l<=a&&!o;l++)for(let c=-a;c<=a;c++)if(this.isWalk(n+c,i+l)){n+=c,i+=l,o=!0;break}if(!o)return}let s=i*this.W+n;!this.dirty&&s===this.lastCell||(this.lastCell=s,this.dirty=!1,this.compute(n,i))}compute(t,e){let{W:n,H:i,dist:s,queue:o,walk:a}=this;s.fill(32767);let l=0,c=0,h=e*n+t;for(s[h]=0,o[c++]=h;l<c;){let u=o[l++],d=u%n,f=u/n|0,g=s[u]+1;for(let x=0;x<8;x++){let m=d+Rr[x][0],p=f+Rr[x][1];if(m<0||m>=n||p<0||p>=i)continue;let w=p*n+m;s[w]<=g||!this.canStep(d,f,m,p)||(s[w]=g,o[c++]=w)}}}next(t,e){let{W:n,H:i,dist:s,walk:o}=this,a=Math.floor(t),l=Math.floor(e);if(a<0||a>=n||l<0||l>=i)return null;let c=s[l*n+a],h=-1,u=-1;for(let d=0;d<8;d++){let f=a+Rr[d][0],g=l+Rr[d][1];if(f<0||f>=n||g<0||g>=i)continue;let x=g*n+f;this.canStep(a,l,f,g)&&s[x]<c&&(c=s[x],h=f,u=g)}return h<0?null:{x:h+.5,z:u+.5}}lineClear(t,e,n,i,s=.3){let o=n-t,a=i-e,l=Math.hypot(o,a);if(l<1e-4)return!0;let c=o/l,h=a/l,u=-h*s,d=c*s,{W:f}=this,g=this.h[Math.floor(e)*f+Math.floor(t)];for(let x=0;x<=l;x+=.3){let m=t+c*x,p=e+h*x,w=Math.floor(m),b=Math.floor(p);if(!this.isWalk(w,b))return!1;let v=this.h[b*f+w];if(Math.abs(v-g)>Xn)return!1;g=v;for(let L of[1,-1]){let C=Math.floor(m+u*L),P=Math.floor(p+d*L);if(!this.isWalk(C,P)||Math.abs(this.h[P*f+C]-v)>Xn)return!1}}return!0}};var Ld=["MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWW","MMMMMMMMMGGGMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWWW","MMMMMMMMGGGGGMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWWWWW","MMMMMMMGGGGGGGMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWWWWWWWW","MMMMMMMGGGGGGGGGMMRRMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMWWWWWWWWWWWRRRRRWWWW","MMMMMMGGGGGGGGGGGRRRRMMMMMMMMMMMMMGGGGGGMMMMMMMMMMMMMMWWWWWWWWWWWWWWWWWRRRRWWWWW","MMMMMRGGGGGGGGGGGGRRRRMMMMMMMMMMMGGGGGGGGGMMMMMMMMMMMWWWWWWWWWWWWWWWWBBBBBBBWWWW","MMMMRRGGGGGGGGGGGGGRRRMMMMMMMMMMMGGGGGGGGGGMMMMMMMMMWWWWWWWWWWWWWWBBBBBBBBBBWWWW","MMMRRRGGGGGGGGGGGGGGRRGGMMMMMMMMGGGGGGGGGGGGMMMMMMWWWWWWWWWWWWWBBBBBBBBBBBBBWWWW","MMMRRGGGGGGGGGGGGGGGGGGGGGMMMMMMGGGGMMMGGGGGGGMMWWWWRRRRRWWWWBBBBBBBBBBBBBBBWWWW","MMRRRGGGGGGGGGGGGGGGGGGGGGGMMMMGGGGMMMMMMGGGGGGWWWWRRRRRBBBBBBBBBBBBBBBBBBBBWWWW","MMMMMGGGGGGGGGGGGGGGGGGGGGGGMMMGGGGMMMMMMGGGGGGGWBBRRBBBBBBBBBBBBBBBBBBBBBBBWWWW","MMMMMMGGGGGGGGGGGGGGGMMGGGGGGMMGGGGMMMMMMMGGGBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBWWWW","MMMMMMGGGGGGGGGGGGGGMMMMGGGGGMMGGGMMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWBBWWWWW","MMMMMMGGGGGGGGGGGGGMMMMMGGGGGGGGGGMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBWWWWWWWBBBWWWWW","MMMMMMGGGGGGGGGGGGMMMMMMGGGGGGGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWWWBBBWWWWW","MMMMMMGGGGGGGGGGGGMMMMMGGGGGMMGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBRRWWWBBBWWWWW","MMMMMMGGGGGGGGGGGMMMMMGGGGGGMMGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBRRWWWBBBWWWWW","MMMMMGGGMMGGGGGGMMMMMGGGGGGMMGGGGMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRWWWBBWWWWWW","MMMMMGGMMMGGGGGMMMMMGGGGGGMMMGGGGMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRWWBBWWWWWW","MMMMGGGMMGGGGGMMMMMMGGGGGGGMGGGGMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRWWBBBWWWWW","MMMMGGGMMGGGMMMMMMMMGGGGGGGGGGGGMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRWWBBBBWWWWW","MMMGGGGMGGGMMMMMMMMMGGGGGGGGGGGMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWBBBBBWWWWW","MMGGGGGGGGGMMMMMMMMMMGGGGGGGGMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBWWWWW","MMGGGGGGGGGMMMMMMMMMMMGGGGGMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMGGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMGGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMMGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMMRRBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMMMGGGGGGGGGMMMMMMMMMMMMMMMMMMMMMWBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBBWWWW","MMMMMGGGGGGGGMMMMMMMMMMMMMMMMMMMMWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBBWWWWW","MMMMMMGGGGGGGMMMMMMMMMMMMMMMMMMMWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBBBBWWWWW","MMMMMMMGGGGGGGMMMMMMMMMMMMMMMMMWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWBBGGGMMMMM","MMMMMMMMGGGGGGMMMMMMMMMMMMMMMMMWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWWMGGGGMMMMM","MMMMMMMMGGGGGGMMMMMMMMMMMMMMMMWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBWWWWMMGGGGMMMMM","MMMMMMMMGGGGGGMMMMMMMMMMMMMMMMWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBWWWMMMGGGGGGMMMM","MMMMMMMMMGGGGGMMMMMMMMMMMMMBBBBBWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBWWWWMMMGGGGGGGMMMM","MMMMMMMMMGGGGGMMMMMMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRRRWWWWMMMGGGGGGGGGMMM","MMMMMMMMMGGGGGMMMMMMMMMMMBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBRRRRRWWWWMMMGGGGGGGGGGGMM","MMMMMMMMMGGGGGMMMMMMMMMMBBBBBBBWWWWWWWWWWWWWWWWWWBBBBBBRRWWWWWWMMMGGGGGGGGGGGGRR","MMMMMMMMMGGGGGMMMMMMMMMBBBBBWWWWWWWWWWWWWWWWWWWWWWBBBBBWWWWWWWWMMGGGGGGGGGGGGGRR","MMMMMMMMMGGGGGMMMMMMWWWBBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBWWWWWWWMMMGGGGGGGGGGGGGRR","WWWMMMMMMGGGGGMMMWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWWMMMMGGGGGGGGGGGGGR","WWWWWWMBBBBBBBBWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWMMMMMMMMMGGGGGGGGGG","WWWWWWBBBBBBBBBWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWMMMMMMMMMMGGGGGGGGG","WWWWWBBBBBBBBBBBWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWWMMMMMMMMMMGGGGGGMMM","WWWWBBBBBBBBBBBBWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWMMMMMMMMMMGGGGGGMMMM","WWRRBBBBBBBBBBBBWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWMMMMMMMMMMGGGGGGMMMM","WRRRBBBBBBBBBBBBWWWWWWBBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBWWWWWMMMMMMMMMGGGGGGMMMMM","WRRRBBBBBBBBBBBBBWWWWBBBBBWWWWWWWWWWWWWWWWWWWWWWWBBBBBBBWWWWMMGGGGGGGGGGGGGMMMMM","WRRRBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWWWWWWWWWWWWWWBBBBBBBBBWGGGGGGGGGGGGGGGGGGMMMM","WWWBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGMMMM","WWWBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGGMMM","WWWBBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGGMMM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGMMM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBGGGGGGGGGGGGGGGGGGGGMM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBMMMMGGGGGGGGGGGGGGGMM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBMMMMMMGGGGGGGGGGGGGGMM","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBBWWWWWWWWWWWWWWWMMMMMMMMMMMMGGGGGMMGGGGGGGGM","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWWBBBBBWWWWWWWWWWWWWWWMMMMMMMMMMMMMGGGGMMMMMGGGGGGG","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBBWWWWWWWWWWWWWMMMMMMMMMMMMMMMGGGMMMMMMMGGGGGG","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBWWWWWWWWWWWWWMMMMMMMMMMMMMMMGGGGMMMMMMMGGGGGG","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBBWWWWWWWWWWWMMMMMMMMMMMMMMMMMGGGGMMMMMMGGGGGGG","WWBBBBBBBBBBBBWWWWWWWWWWWWWWWWBBBBWWWWWWWWWWWMMMMMMMMMMMMMMMMMMGGGMMMMMMMGGGGGGM","WWWBBBBBBBBBBBBWWWWWWWWWWWWWWBBBBBWWWWWWWWWWMMMMMMMMMGGGMMMMMMMGGGMMMMMMMGGGGGMM","WWWWRRRRBBBBBBBBBBBBWWWWWWWWBBBBBWWWWWWWWWWMMMMMMMMMGGGGGGMMMMMGGGGMMMMMGGGGGGMM","WWWWRRRRWBBBBBBBBBBBBBBBBBBBBBBBBWWWWWWWWWMMMMMMMMMGGGGGGGGGMMMGGGGMMMMGGGGGGRRM","WWWWWWWWWBBBBBBBBBBBBBBBBBBBBBBBMMMMMMMMMMMMMMMMMMGGGGGGGGGGGMGGGGGGMMGGGGGGRRRM","WWWWWWWWWBBBBBBBBBBBBBBBBBBGGGGGMMMMMMMMMMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGGGGGGRRRM","WWWWWWWWWWBBBBBBWWWWWWWWWMGGGGGGMMMMMMMMMMMMMMMMGGGGGGMMMGGGGGGGGGGGGGGGGGGGRRRM","WWWWWWWWWWWWWWWWWWWWWWWWMMMGGGGGGMMMMMMMMMMMMMMGGGGGGMMMMMGGGGGGGGGGGGGGGGGGGRMM","WWWWWWWWWWWWWWWWWWWWWWMMMMMMGGGGGGGGGGGGGGGGGGGGGGGGMMMMMMMGGGGGGGGGGGGGGGGGGMMM","WWWWWWWWWWWWWWWWWWWWMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGGGMMMMMMMGGGGGGGGGGGGGGGGGMMMM","WWWWWWWWWWWWWWWWWWWMMMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGGMMMMMMMMGGGGGGGGGGGGGGGMMMMM","WWWWWWWWWWWWWWWWWWMMMMMMMMMMMMGGGGGGGGGGGGGGGGGGGGGGMMMMMMMMGGGGGGGGGGGGGGMMMMMM","WWWWWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMGGGGGGGGGGGGMMMMMMMMMGGGGGGGGGGGMMMMMMMM","WWWWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGGGGGGMMMMMMMMMMGRRRRRGMMMMMMMMMMM","WWWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGGGGRMMMMMMMMMMMRRRRRMMMMMMMMMMMM","WWWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGGGRRRMMMMMMMMMMMRRRMMMMMMMMMMMMM","WWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGGGRRRRMMMMMMMMMMMMMMMMMMMMMMMMMMM","WWWWWWWWWWWWWMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMGGRRRMMMMMMMMMMMMMMMMMMMMMMMMMMMMM"],ee={OPEN:1,TUNNEL:2,MOUNT:3,TREE:4},Li=1.5,Kt=Math.round(80*Li),fe=Math.round(80*Li),Ft=r=>Math.round(r*Li),ui=[[1,0],[-1,0],[0,1],[0,-1]],Wd={A:[23,43,25,44],B:[30,60,34,61],C:[9,38,13,39],D:[41,10,47,11],E:[58,49,59,54],F:[71,32,74,33],G:[26,68,32,69]},Dd={A:"Trilha do Riacho",B:"Clareira Sul",C:"Caverna Oeste",D:"Boca da Gruta",E:"T\xFAnel Leste",F:"Passagem do Oval",G:"T\xFAnel Profundo"};function Ud(r,t){let e=r*374761393+t*668265263|0;return e=(e^e>>13)*1274126177,((e^e>>16)>>>0)%1e4/1e4}function Nd(r,t){return 1*Math.sin(r*.11+.6)*Math.cos(t*.085)+.55*Math.sin((r+t)*.13+1.3)+.35*Math.cos(r*.2-t*.17)+1.7*Math.exp(-((r-52)**2+(t-24)**2)/90)+1.3*Math.exp(-((r-9)**2+(t-56)**2)/70)-1.1*Math.exp(-((r-72)**2+(t-20)**2)/120)+1.2*Math.exp(-((r-40)**2+(t-53)**2)/60)}function Qc(){let r=new Uint8Array(Kt*fe),t=(_,S)=>S*Kt+_,e=_=>_==="B"?ee.OPEN:_==="G"?ee.TUNNEL:_==="M"?ee.MOUNT:ee.TREE,n=new Uint8Array(Kt*fe);for(let _=0;_<fe;_++)for(let S=0;S<Kt;S++){let T=Ld[Math.min(79,Math.floor(_/Li))][Math.min(79,Math.floor(S/Li))];if(T==="R"){n[t(S,_)]=1;continue}r[t(S,_)]=e(T)}for(let _=0;_<fe;_++)for(let S=0;S<Kt;S++){if(!n[t(S,_)])continue;let T=[0,0,0,0,0];for(let I=-2;I<=2;I++)for(let W=-2;W<=2;W++){let G=S+W,O=_+I;G<0||O<0||G>=Kt||O>=fe||n[t(G,O)]||T[r[t(G,O)]]++}r[t(S,_)]=T[ee.TUNNEL]>T[ee.OPEN]?ee.TUNNEL:T[ee.OPEN]+T[ee.TUNNEL]>0?ee.OPEN:ee.TREE}{let _=r.slice();for(let S=1;S<fe-1;S++)for(let T=1;T<Kt-1;T++){if(_[t(T,S)]<=ee.TUNNEL)continue;let I=0,W=0;for(let[G,O]of ui){let N=_[t(T+G,S+O)];N===ee.OPEN?I++:N===ee.TUNNEL&&W++}I+W>0&&(r[t(T,S)]=W>I?ee.TUNNEL:ee.OPEN)}}for(let _=0;_<Kt;_++)for(let[S,T]of[[_,0],[_,fe-1],[0,_],[Kt-1,_]])r[t(S,T)]<=ee.TUNNEL&&(r[t(S,T)]=ee.MOUNT);let i=(_,S)=>_>=0&&S>=0&&_<Kt&&S<fe&&r[t(_,S)]<=ee.TUNNEL,s=new Float32Array(Kt*fe);for(let _=0;_<fe;_++)for(let S=0;S<Kt;S++)s[t(S,_)]=Nd((S+.5)/Li,(_+.5)/Li)*1.3;for(let _=0;_<40;_++){let S=!1;for(let T=0;T<fe;T++)for(let I=0;I<Kt;I++)for(let[W,G]of[[1,0],[0,1]]){let O=I+W,N=T+G;if(O>=Kt||N>=fe)continue;let Z=t(I,T),j=t(O,N),it=s[j]-s[Z],gt=.22;if(Math.abs(it)>gt){let Wt=(Math.abs(it)-gt)/2*Math.sign(it);s[Z]+=Wt,s[j]-=Wt,S=!0}}if(!S)break}let o=[];for(let _=0;_<fe;_++){let S=[];for(let T=0;T<Kt;T++)S.push(i(T,_)?".":"#");o.push(S)}for(let[_,[S,T,I,W]]of Object.entries(Wd)){let G=Ft(S)-1,O=Ft(T)-1,N=Ft(I+1)+0,Z=Ft(W+1)+0;for(let j=O;j<=Z;j++)for(let it=G;it<=N;it++)i(it,j)&&(o[j][it]=_)}let a=new Uint8Array(Kt*fe),l=[];for(let _=0;_<fe;_++)for(let S=0;S<Kt;S++){if(!n[t(S,_)]||a[t(S,_)])continue;let T=[[S,_]],I=[];for(a[t(S,_)]=1;T.length;){let[Z,j]=T.pop();I.push([Z,j]);for(let it=-1;it<=1;it++)for(let gt=-1;gt<=1;gt++){let Wt=Z+gt,J=j+it;Wt<0||J<0||Wt>=Kt||J>=fe||!n[t(Wt,J)]||a[t(Wt,J)]||(a[t(Wt,J)]=1,T.push([Wt,J]))}}let W=0,G=0;for(let[Z,j]of I)W+=Z,G+=j;W/=I.length,G/=I.length;let O=null,N=1e9;for(let[Z,j]of I){if(!i(Z,j)||o[j][Z]!=="."||Z<2||j<2||Z>Kt-3||j>fe-3)continue;let it=(Z-W)**2+(j-G)**2;it<N&&(N=it,O=[Z,j])}O&&l.push({x:O[0]+.5,z:O[1]+.5,size:I.length})}let c=new Set,h=(_,S)=>{for(let T=-2;T<=2;T++)for(let I=-2;I<=2;I++)if(c.has(_+I+","+(S+T)))return!0;return!1},u=(_,S)=>l.some(T=>Math.hypot(T.x-_-.5,T.z-S-.5)<5),d=_=>_>="A"&&_<="G",f=(_,S)=>{var T;for(let I=-2;I<=2;I++)for(let W=-2;W<=2;W++){let G=(T=o[S+I])==null?void 0:T[_+W];if(G&&d(G))return!0}return!1},g=(_,S,T)=>{for(let I=0;I<14;I++)for(let W=-I;W<=I;W++)for(let G=-I;G<=I;G++){if(Math.max(Math.abs(G),Math.abs(W))!==I)continue;let O=_+G,N=S+W;if(!(O<3||N<3||O>Kt-4||N>fe-4)&&T(O,N))return[O,N]}throw new Error("sem lugar para "+_+","+S)},x=(_,S)=>ui.reduce((T,[I,W])=>T+(o[S+W][_+I]==="."?1:0),0),m=(_,S)=>ui.reduce((T,[I,W])=>T+(o[S+W][_+I]==="#"?1:0),0),p=(_,S,T)=>{let[I,W]=g(S,T,(G,O)=>o[O][G]==="#"&&x(G,O)===1&&!h(G,O)&&!u(G,O)&&!f(G,O)&&ui.every(([N,Z])=>!(o[O+Z][G+N]==="."&&ui.every(([it,gt])=>{var Wt;return((Wt=o[O+Z+gt])==null?void 0:Wt[G+N+it])!=="#"||!0})&&x(G+N,O+Z)<3)));o[W][I]=_,c.add(I+","+W)},w=(_,S,T)=>{let[I,W]=g(S,T,(G,O)=>o[O][G]==="."&&m(G,O)>=1&&x(G,O)>=2&&!h(G,O)&&!u(G,O)&&!f(G,O)&&ui.every(([N,Z])=>o[O+Z][G+N]!=="."||x(G+N,O+Z)>=2));o[W][I]=_,c.add(I+","+W)};p("1",Ft(3),Ft(56)),p("2",Ft(16),Ft(54)),p("9",Ft(15),Ft(60)),w("z",Ft(5),Ft(60)),w("b",Ft(14),Ft(50)),p("3",Ft(30),Ft(36)),p("4",Ft(48),Ft(13)),p("5",Ft(63),Ft(36)),w("u",Ft(40),Ft(31)),w("b",Ft(60),Ft(26)),w("k",Ft(52),Ft(44)),w("k",Ft(70),Ft(12)),p("6",Ft(10),Ft(15)),w("x",Ft(37),Ft(8)),w("b",Ft(28),Ft(15)),p("7",Ft(70),Ft(60)),p("8",Ft(73),Ft(70)),w("y",Ft(55),Ft(72)),w("b",Ft(66),Ft(52)),w("k",Ft(62),Ft(70)),o[Ft(56)][Ft(8)]="S";let b=ia(o,Kt,fe,{h:s,lamps:[]});b.kind="forest",b.name="Floresta Sombria",b.smooth=!0,b.cellKind=r;for(let _ of Object.values(b.doors)){_.name=Dd[_.letter];let S=99,T=-99;for(let I of _.cells)S=Math.min(S,s[t(I.x,I.z)]),T=Math.max(T,s[t(I.x,I.z)]);_.base=S-.4,_.top=T+4.2}let v=new Int16Array(Kt*fe).fill(-1),L=new Int16Array(Kt*fe).fill(-1),C=(_,S,T)=>{let I=[];for(let W=0;W<Kt*fe;W++)_(W)&&(S[W]=0,I.push(W));for(let W=0;W<I.length;W++){let G=I[W],O=G%Kt,N=G/Kt|0;for(let[Z,j]of ui){let it=O+Z,gt=N+j;if(it<0||gt<0||it>=Kt||gt>=fe)continue;let Wt=t(it,gt);S[Wt]>=0||!T(Wt)||(S[Wt]=S[G]+1,I.push(Wt))}}};C(_=>r[_]<=ee.TUNNEL,v,()=>!0),C(_=>r[_]===ee.OPEN,L,_=>r[_]!==ee.OPEN),b.depthWalk=v,b.depthSky=L;let P=new Float32Array(Kt*fe),R=new Float32Array(Kt*fe),M=new Float32Array(Kt*fe);for(let _=0;_<Kt*fe;_++){let S=_%Kt,T=_/Kt|0,I=Ud(S,T),W=Math.max(0,L[_]);M[_]=s[_]+5.5+Math.min(W,8)*1.15+Math.round(I*3)*.5,r[_]===ee.TUNNEL&&(R[_]=s[_]+4.4);let G=o[T][S];r[_]===ee.MOUNT?P[_]=M[_]:r[_]===ee.TREE&&(P[_]=s[_]+4.6),G>="A"&&G<="G"&&(P[_]=s[_]+4.2),G>="1"&&G<="9"&&(P[_]=s[_]+3.4)}b.wt=P,b.roof=R,b.mtop=M,b.hAtF=(_,S)=>{let T=Math.max(0,Math.min(Kt-1.001,_-.5)),I=Math.max(0,Math.min(fe-1.001,S-.5)),W=Math.floor(T),G=Math.floor(I),O=T-W,N=I-G,Z=s[G*Kt+W],j=s[G*Kt+W+1],it=s[(G+1)*Kt+W],gt=s[(G+1)*Kt+W+1];return Z+(j-Z)*O+(it-Z)*N+(Z-j-it+gt)*O*N};for(let _ of l){let S=b.zoneAt(Math.floor(_.x),Math.floor(_.z));b.windows.push({id:b.windows.length,kind:"spawn",cells:[],n:{x:0,z:1},t:{x:-1,z:0},cx:_.x,cz:_.z,width:3,zone:S,boards:6,attackers:0,fh:b.hAtF(_.x,_.z)})}b.spawns=l;let y=[];for(let _=6;_<fe-4;_+=4)for(let S=6;S<Kt-4;S+=4){if(!i(S,_)||o[_][S]!=="."||m(S,_)<0||!ui.some(([W,G])=>o[_+G][S+W]==="#")||y.some(W=>Math.hypot(W.x-S,W.z-_)<12))continue;let T=r[t(S,_)]===ee.TUNNEL,I=s[t(S,_)];y.push({x:S+.5,y:I+(T?3:3.1),z:_+.5,color:T?16753752:11127039,i:T?1.5:1.35,d:26,pole:I,tunnel:T})}for(let _ of l)y.push({x:_.x,y:b.hAtF(_.x,_.z)+.6,z:_.z,color:8257434,i:.8,d:11,pole:null,tunnel:!1});return b.lamps=y,b}function Fd(r){return function(){r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var qn=(r,t,e)=>Math.max(t,Math.min(e,r));function jc(){return{moveX:0,moveZ:0,lookX:0,lookY:0,fire:!1,aim:!1,sprint:!1,interactHeld:!1,autoFire:!1,aimAssist:!1,pressed:{reload:!1,swap:!1,grenade:!1,melee:!1,interact:!1}}}var $s=class{constructor(t={}){this.rand=Fd(t.seed??Date.now()&2147483647),this.quality=t.quality||"medium",this.maxAlive=Ys[this.quality].maxAlive,this.map=t.map==="floresta"?Qc():Kc(),this.events=[],this.time=0,this.round=0,this.state="playing",this.zombies=[],this.nextZid=1,this.grenadesActive=[],this.projectiles=[],this.victoryReached=!1,this.stats={kills:0,headshots:0,shots:0,hits:0,pointsEarned:0,repairs:0},this.spawn={total:0,spawned:0,killed:0,timer:0,inter:3,active:!1};let e=this.map;for(let o of e.boxLocs)e.g[o.z][o.x]=".";let n=e.boxLocs.filter(o=>e.zoneAt(o.x,o.z)!==void 0),i=e.boxLocs.filter(o=>Math.hypot(o.cx-e.start.x,o.cz-e.start.z)<40),s=i[Math.floor(this.rand()*i.length)]||n[0];this.box={loc:e.boxLocs.indexOf(s),state:"closed",t:0,weapon:null,display:null,uses:0,teddy:!1,spinDur:4,readyDur:9,cycleT:0},e.g[s.z][s.x]="b",this.nav=new Br(e),this.zoneActive=new Uint8Array(e.zoneCount),this.recomputeZones(),this.player={x:e.start.x,z:e.start.z,y:0,vy:0,yaw:Math.PI,pitch:0,hp:Ze.maxHp,maxHp:Ze.maxHp,points:500,weapons:[{id:"m1911",mag:We.m1911.mag,reserve:We.m1911.reserve,nextShot:0},null],cur:0,grenades:2,perks:{jug:!1,speed:!1,dtap:!1,qr:!1},qrUsed:0,reload:null,triggerHeld:!1,lastHurt:-99,ads:0,sprinting:!1,moving:!1,invuln:0,meleeCool:0,grenadeCool:0,stepDist:0,repairT:0,prompt:null,emptyClicked:!1,swapT:0},e.smooth&&(this.player.y=e.hAtF(e.start.x,e.start.z)),this.nav.update(this.player.x,this.player.z)}emit(t,e={}){e.type=t,this.events.push(e)}drainEvents(){let t=this.events;return this.events=[],t}cellChar(t,e){let n=this.map;return t<0||t>=n.W||e<0||e>=n.H?" ":n.g[e][t]}solidAt(t,e){return Ar(this.cellChar(t,e))}topOf(t,e,n){return t==="#"||es(t)||_n(t)?this.map.wt&&n!==void 0?this.map.wt[n]:4.5:t===" "?0:e+Jc(t)}blocksAt(t,e,n){let i=this.map;if(t<0||t>=i.W||e<0||e>=i.H)return n<0;let s=i.g[e][t],o=i.h[e*i.W+t];return s==="w"?n<o+.9||n>o+2.4:n<this.topOf(s,o,e*i.W+t)}ceilAt(t,e){let n=this.map;if(n.roof){let i=Math.floor(t),s=Math.floor(e);if(i<0||s<0||i>=n.W||s>=n.H)return 60;let o=n.roof[s*n.W+i];return o>0?o:60}for(let i of this.map.ceilings)if(t>=i.x0&&t<i.x1&&e>=i.z0&&e<i.z1)return i.y;return 4.6}groundAt(t,e,n,i=.2){let s=this.map,o=s.W;if(s.smooth)return s.hAtF(t,e);let a=-1/0,l=Math.floor(t-i),c=Math.floor(t+i),h=Math.floor(e-i),u=Math.floor(e+i);for(let d=h;d<=u;d++)for(let f=l;f<=c;f++){if(f<0||f>=o||d<0||d>=s.H||this.solidAt(f,d))continue;let g=s.h[d*o+f];g>n+Xn+.01||g>a&&(a=g)}return a===-1/0?n:a}updateVertical(t,e){let n=this.groundAt(t.x,t.z,t.y);t.y<n?(t.y=Math.min(n,t.y+14*e),t.vy=0):t.y>n+1e-4?t.vy===0&&t.y-n<=.5?t.y=Math.max(n,t.y-8*e):(t.vy-=22*e,t.y+=t.vy*e,t.y<=n&&(t.vy<-5&&this.emit("land"),t.y=n,t.vy=0)):(t.y=n,t.vy=0)}followGround(t,e){let n=this.groundAt(t.x,t.z,t.y,.2),i=n-t.y;Math.abs(i)>.7?t.y=n:t.y+=qn(i,-9*e,9*e)}resolveWalls(t,e,n=1/0){let i=this.map,s=i.W,o=t.y||0;for(let a=0;a<3;a++){let l=Math.floor(t.x-e),c=Math.floor(t.x+e),h=Math.floor(t.z-e),u=Math.floor(t.z+e);for(let d=h;d<=u;d++)for(let f=l;f<=c;f++){let g=this.solidAt(f,d);if(!g){let v=i.h[d*s+f];g=v>o+Xn+.01||v<o-n-.01}if(!g)continue;let x=qn(t.x,f,f+1),m=qn(t.z,d,d+1),p=t.x-x,w=t.z-m,b=p*p+w*w;if(!(b>=e*e))if(b>1e-8){let v=Math.sqrt(b),L=e-v;t.x+=p/v*L,t.z+=w/v*L}else{let v=t.x-f,L=f+1-t.x,C=t.z-d,P=d+1-t.z,R=Math.min(v,L,C,P);R===v?t.x=f-e:R===L?t.x=f+1+e:R===C?t.z=d-e:t.z=d+1+e}}}}recomputeZones(){let t=this.map;this.zoneActive.fill(0);let e=[t.startZone];for(this.zoneActive[t.startZone]=1;e.length;){let n=e.pop();for(let i of Object.values(t.doors))if(i.open&&i.zones.includes(n))for(let s of i.zones)this.zoneActive[s]||(this.zoneActive[s]=1,e.push(s))}}curSlot(){return this.player.weapons[this.player.cur]}curDef(){return We[this.curSlot().id]}forward(){let t=this.player,e=Math.cos(t.pitch);return{x:-Math.sin(t.yaw)*e,y:Math.sin(t.pitch),z:-Math.cos(t.yaw)*e}}rayWall(t,e,n,i,s,o,a){for(let c=.12;c<=a;c+=.12){let h=t+i*c,u=e+s*c,d=n+o*c;if(u>this.ceilAt(h,d)||this.blocksAt(Math.floor(h),Math.floor(d),u))return c}return 1/0}rayZombies(t,e,n,i,s,o,a,l){let c=null,h=.38+(l?.12:0),u=.22+(l?.08:0);for(let d of this.zombies){if(d.state==="dead"||d.state==="rise")continue;let f=d.x-t,g=d.z-n;if(f*f+g*g>(a+2)*(a+2))continue;let x=d.y+1.62+(d.yOff||0),m=t-d.x,p=e-x,w=n-d.z,b=m*i+p*s+w*o,v=m*m+p*p+w*w-u*u,L=b*b-v,C=1/0;if(L>=0){let _=-b-Math.sqrt(L);_>0&&_<=a&&(C=_)}let P=i*i+o*o,R=1/0;if(P>1e-6){let _=(t-d.x)*i+(n-d.z)*o,S=(t-d.x)*(t-d.x)+(n-d.z)*(n-d.z)-h*h,T=_*_-P*S;if(T>=0){let I=(-_-Math.sqrt(T))/P;if(I>0&&I<=a){let W=e+s*I-(d.yOff||0)-d.y;W>=0&&W<=1.85&&(R=I)}}}let M=Math.min(C,R);if(M===1/0)continue;let y=C<=R+.25;(!c||M<c.t)&&(c={z:d,t:y?C:R,head:y})}return c}aimTarget(t=!0){let e=this.player,n=this.forward(),i=e.y+Ze.eyeHeight,s=this.rayWall(e.x,i,e.z,n.x,n.y,n.z,60);return!!this.rayZombies(e.x,i,e.z,n.x,n.y,n.z,Math.min(s,60),t)}startReload(){let t=this.player,e=this.curSlot(),n=We[e.id];if(t.reload||e.mag>=n.mag||e.reserve<=0)return!1;let i=n.reload*(t.perks.speed?.5:1);return t.reload={t:0,dur:i},this.emit("reloadStart",{weapon:e.id,dur:i}),!0}finishReload(){let t=this.player,e=this.curSlot(),i=We[e.id].mag-e.mag,s=Math.min(i,e.reserve);e.mag+=s,e.reserve-=s,t.reload=null,this.emit("reloadEnd",{weapon:e.id})}shoot(){let t=this.player,e=this.curSlot(),n=We[e.id];e.mag--,e.nextShot=this.time+n.interval*(t.perks.dtap?.66:1),this.stats.shots++;let i=t.x,s=t.y+Ze.eyeHeight,o=t.z,a=this.forward(),l=Math.cos(t.yaw),c=-Math.sin(t.yaw),h=-c*a.y,u=c*a.x-l*a.z,d=l*a.y,f=t.moving?1.6:1,g=(n.spread+(n.ads-n.spread)*t.ads)*f;if(this.emit("shot",{weapon:e.id,snd:n.snd,kick:n.kick*(1-t.ads*.5),pellets:n.pellets,x:i,z:o}),t.pitch=qn(t.pitch+n.kick*.22*(1-t.ads*.4),-1.45,1.45),n.projectile){let w=this.spreadDir(a,l,c,h,u,d,g);this.projectiles.push({x:i+w.x*.6+l*.2,y:s-.15+w.y*.6,z:o+w.z*.6+c*.2,vx:w.x*n.speed,vy:w.y*n.speed,vz:w.z*n.speed,life:2.2,def:n});return}let x=new Map,m=[],p=!!this.assistActive;for(let w=0;w<n.pellets;w++){let b=this.spreadDir(a,l,c,h,u,d,g),v=this.rayWall(i,s,o,b.x,b.y,b.z,n.range),L=this.rayZombies(i,s,o,b.x,b.y,b.z,Math.min(v,n.range),p),C=Math.min(v,n.range);if(L){C=L.t;let P=L.t,R=n.falloff,M=P<=R[0]?1:P>=R[1]?.4:1-.6*(P-R[0])/(R[1]-R[0]),y=n.dmg*M*(L.head?n.headMul:1),_=i+b.x*L.t,S=s+b.y*L.t,T=o+b.z*L.t,I=this.damageZombie(L.z,y,"bullet",L.head,{x:_,y:S,z:T});I||x.set(L.z.id,!0),this.stats.hits++,this.emit("hitmarker",{head:L.head,kill:I})}else v!==1/0&&v<=n.range&&this.emit("impact",{x:i+b.x*v,y:s+b.y*v,z:o+b.z*v,nx:-b.x,ny:-b.y,nz:-b.z});m.push([i+b.x*C,s+b.y*C,o+b.z*C])}x.size&&this.addPoints(hi.hit*x.size),this.emit("tracers",{from:[i,s,o],ends:m})}spreadDir(t,e,n,i,s,o,a){let l=this.rand()*Math.PI*2,c=a*Math.sqrt(this.rand()),h=Math.cos(l)*c,u=Math.sin(l)*c,d=t.x+e*h+i*u,f=t.y+s*u,g=t.z+n*h+o*u,x=Math.hypot(d,f,g);return{x:d/x,y:f/x,z:g/x}}addPoints(t){this.player.points+=t,t>0&&(this.stats.pointsEarned+=t),this.emit("points",{n:t})}damageZombie(t,e,n,i,s){return t.state==="dead"?!1:(t.hp-=e,t.hitFlash=.1,this.emit("zhit",{id:t.id,x:s?s.x:t.x,y:s?s.y:t.y+1.2,z:s?s.z:t.z,head:i,kind:n}),t.hp<=0?(this.killZombie(t,n,i),!0):(n!=="explosive"&&(t.stagger=.2),!1))}killZombie(t,e,n){t.win&&(t.state==="toWin"||t.state==="tear"||t.state==="climb")&&(t.win.attackers=Math.max(0,t.win.attackers-1)),t.state="dead",t.deadT=0,t.deathDir=e==="explosive"?1:0,this.spawn.killed++,this.stats.kills++;let i=hi.kill;e==="melee"?i=hi.melee:e==="explosive"?i=hi.explosive:n&&(i=hi.head,this.stats.headshots++),this.addPoints(i),this.emit("kill",{id:t.id,x:t.x,y:t.y,z:t.z,head:n,kind:e,pts:i})}hurt(t,e,n){let i=this.player;if(!(i.invuln>0||this.state!=="playing")&&(i.hp-=t,i.lastHurt=this.time,this.emit("hurt",{dmg:t,sx:e,sz:n}),i.hp<=0))if(i.perks.qr){i.perks.qr=!1,i.qrUsed++,i.hp=i.maxHp*.6,i.invuln=2.5;for(let s of this.zombies){if(s.state==="dead")continue;let o=s.x-i.x,a=s.z-i.z,l=Math.hypot(o,a)||1;l<6&&(s.x+=o/l*3,s.z+=a/l*3,this.resolveWalls(s,.3,Xn),s.stagger=1.2)}this.emit("revive")}else i.hp=0,this.state="dead",this.emit("gameOver",{round:this.round})}updatePlayer(t,e){let n=this.player;n.yaw+=e.lookX,n.pitch=qn(n.pitch+e.lookY,-1.45,1.45),e.lookX=0,e.lookY=0,n.invuln=Math.max(0,n.invuln-t),n.meleeCool=Math.max(0,n.meleeCool-t),n.grenadeCool=Math.max(0,n.grenadeCool-t);let i=e.moveX,s=e.moveZ,o=Math.hypot(i,s);o>1&&(i/=o,s/=o),n.moving=o>.15;let a=this.curSlot();n.sprinting=e.sprint&&s>.3&&!e.aim&&!n.reload&&!(e.fire&&a.mag>0);let l=e.aim&&!n.sprinting&&!n.reload?1:0;n.ads+=(l-n.ads)*Math.min(1,t*12);let c=n.sprinting?Ze.sprint:Ze.walk;c*=1-n.ads*(1-Ze.adsMul);let h=-Math.sin(n.yaw),u=-Math.cos(n.yaw),d=Math.cos(n.yaw),f=-Math.sin(n.yaw),g=(h*s+d*i)*c,x=(u*s+f*i)*c,m=2;for(let v=0;v<m;v++)n.x+=g*t/m,n.z+=x*t/m,this.resolveWalls(n,Ze.radius),this.pushOutOfZombies(n),this.updateVertical(n,t/m);let p=Math.hypot(g,x)*t;n.stepDist+=p;let w=n.sprinting?1.9:1.3;n.stepDist>w&&(n.stepDist=0,this.emit("step",{sprint:n.sprinting}));let b=n.perks.qr?Ze.regenDelay*.5:Ze.regenDelay;this.time-n.lastHurt>b&&n.hp<n.maxHp&&(n.hp=Math.min(n.maxHp,n.hp+Ze.regenRate*t)),this.nav.update(n.x,n.z)}pushOutOfZombies(t){for(let e of this.zombies){if(e.state==="dead"||e.state==="toWin"||e.state==="tear"||e.state==="rise"||Math.abs(e.y-t.y)>1)continue;let n=t.x-e.x,i=t.z-e.z,s=Math.hypot(n,i),o=Ze.radius+.3;s<o&&s>1e-4&&(t.x+=n/s*(o-s),t.z+=i/s*(o-s),this.resolveWalls(t,Ze.radius))}}updateWeapon(t,e){let n=this.player,i=this.curSlot(),s=We[i.id];n.swapT=Math.max(0,n.swapT-t),e.pressed.swap&&n.weapons[1]&&!n.reload?(n.cur=1-n.cur,n.swapT=.35,i=this.curSlot(),s=We[i.id],i.nextShot=Math.max(i.nextShot,this.time+.3),this.emit("swap",{weapon:i.id})):e.pressed.swap&&n.weapons[1]&&n.reload&&(n.reload=null,n.cur=1-n.cur,n.swapT=.35,i=this.curSlot(),s=We[i.id],this.emit("swap",{weapon:i.id})),e.pressed.reload&&this.startReload(),n.reload&&(n.reload.t+=t,n.reload.t>=n.reload.dur&&this.finishReload());let o=e.fire&&!n.sprinting;this.assistActive=!!e.aimAssist,o&&!n.reload&&this.time>=i.nextShot&&n.swapT<=0&&(i.mag>0?(this.shoot(),n.emptyClicked=!1):i.reserve>0?this.startReload():n.emptyClicked||(this.emit("empty"),n.emptyClicked=!0)),e.fire||(n.emptyClicked=!1),n.triggerHeld=e.fire,i.mag===0&&i.reserve>0&&!n.reload&&!e.fire&&this.startReload()}melee(){let t=this.player;if(t.meleeCool>0||t.reload)return;t.meleeCool=.55;let e=-Math.sin(t.yaw),n=-Math.cos(t.yaw),i=null,s=1.9;for(let o of this.zombies){if(o.state==="dead")continue;let a=o.x-t.x,l=o.z-t.z,c=Math.hypot(a,l);c>s||Math.abs(o.y-t.y)>1.2||(a*e+l*n)/(c||1)<.45||(i=o,s=c)}if(this.emit("melee",{hit:!!i}),i){let o=this.damageZombie(i,150,"melee",!1,{x:i.x,y:i.y+1.2,z:i.z});o||(this.addPoints(hi.hit),i.stagger=.5),this.emit("hitmarker",{head:!1,kill:o})}}throwGrenade(){let t=this.player;if(t.grenades<=0||t.grenadeCool>0)return;t.grenades--,t.grenadeCool=.9;let e=this.forward();this.grenadesActive.push({x:t.x+e.x*.5,y:t.y+Ze.eyeHeight-.15,z:t.z+e.z*.5,vx:e.x*13,vy:e.y*13+3.2,vz:e.z*13,t:0}),this.emit("grenadeThrow")}updateGrenades(t){for(let n of this.grenadesActive){n.t+=t,n.vy-=15*t;let i=n.x+n.vx*t,s=n.z+n.vz*t;this.blocksAt(Math.floor(i),Math.floor(n.z),n.y)?n.vx*=-.4:n.x=i,this.blocksAt(Math.floor(n.x),Math.floor(s),n.y)?n.vz*=-.4:n.z=s,n.y+=n.vy*t;let o=Math.floor(n.x),a=Math.floor(n.z),l=this.map,c=0;if(o>=0&&o<l.W&&a>=0&&a<l.H){let u=l.g[a][o],d=l.h[a*l.W+o];c=u==="#"||u==="w"||es(u)||_n(u)?d:this.topOf(u,d),l.smooth&&c===d&&(c=l.hAtF(n.x,n.z))}n.y<c+.1&&(n.y=c+.1,n.vy=-n.vy*.35,n.vx*=.72,n.vz*=.72,Math.abs(n.vy)<.6&&(n.vy=0));let h=this.ceilAt(n.x,n.z)-.4;n.y>h&&(n.y=h,n.vy=-Math.abs(n.vy)*.3)}let e=[];for(let n of this.grenadesActive){if(n.t<2.3){e.push(n);continue}this.explode(n.x,n.y,n.z,6.5,1400,"explosive",!0)}this.grenadesActive=e}explode(t,e,n,i,s,o,a){this.emit("explosion",{x:t,y:e,z:n,radius:i,kind:o});for(let l of this.zombies){if(l.state==="dead")continue;let c=Math.hypot(l.x-t,l.z-n);if(c>i||Math.abs(l.y+1-e)>2.6)continue;let h=s*(1-c/i*.75);this.damageZombie(l,h,o==="ray"?"bullet":"explosive",!1,{x:l.x,y:l.y+1.2,z:l.z})}if(a){let l=this.player,c=Math.hypot(l.x-t,l.z-n);c<i*.7&&Math.abs(l.y+1-e)<2.6&&this.hurt(Math.round(70*(1-c/(i*.7)))+10,t,n)}}updateProjectiles(t){let e=[];for(let n of this.projectiles){n.life-=t;let i=3,s=n.life<=0;for(let o=0;o<i&&!s;o++)if(n.x+=n.vx*t/i,n.y+=n.vy*t/i,n.z+=n.vz*t/i,(n.y>this.ceilAt(n.x,n.z)||this.blocksAt(Math.floor(n.x),Math.floor(n.z),n.y))&&(s=!0),!s)for(let a of this.zombies){if(a.state==="dead")continue;let l=a.x-n.x,c=a.z-n.z;if(l*l+c*c<.5*.5&&n.y>a.y&&n.y<a.y+1.9){s=!0;break}}s?this.explode(n.x,n.y,n.z,n.def.splash,n.def.dmg,"ray",!1):e.push(n)}this.projectiles=e}hasWeapon(t){return this.player.weapons.some(e=>e&&e.id===t)}weaponSlotOf(t){return this.player.weapons.findIndex(e=>e&&e.id===t)}sideOk(t,e,n,i,s){return(t-n)*s.x+(e-i)*s.z>0}computePrompt(){let t=this.player,e=this.map,n=null,i=1/0,s=(a,l)=>{a<i&&(i=a,n=l)};for(let a of Object.values(e.doors)){if(a.open)continue;let l=a.rect,c=Math.max(l.x0-t.x,0,t.x-l.x1),h=Math.max(l.z0-t.z,0,t.z-l.z1),u=Math.hypot(c,h);u<1.7&&Math.abs(t.y-a.base)<1.3&&s(u,{type:"door",door:a,cost:a.price,text:`Abrir porta: ${a.name}`,hold:!1})}for(let a of e.wallbuys){let l=Math.hypot(t.x-a.px,t.z-a.pz);if(!(l>1.7||Math.abs(t.y-a.fh)>1.3||!this.sideOk(t.x,t.z,a.x+.5,a.z+.5,a.face)))if(a.grenades){let c=t.grenades>=qs;s(l,{type:"grenades",cost:Yc,text:c?"Granadas cheias":"Comprar granada",disabled:c})}else{let c=We[a.weapon];if(this.hasWeapon(a.weapon)){let h=t.weapons[this.weaponSlotOf(a.weapon)],u=h.reserve>=c.reserve&&h.mag>=c.mag;s(l,{type:"ammo",weapon:a.weapon,cost:c.ammoPrice,text:u?`${c.name}: muni\xE7\xE3o cheia`:`Comprar muni\xE7\xE3o: ${c.name}`,disabled:u})}else s(l,{type:"weapon",weapon:a.weapon,cost:c.price,text:`Comprar ${c.name}`})}}for(let a of e.perks){let l=Math.hypot(t.x-a.cx,t.z-a.cz);if(l>1.9||Math.abs(t.y-a.fh)>1.3||!this.sideOk(t.x,t.z,a.cx,a.cz,a.face))continue;let c=Rn[a.perk];t.perks[a.perk]?s(l,{type:"perk",perk:a.perk,cost:0,text:`${c.name} ativo`,disabled:!0,noCost:!0}):s(l,{type:"perk",perk:a.perk,cost:c.cost,text:`Comprar ${c.name}`})}for(let a of e.crates){let l=Math.hypot(t.x-a.cx,t.z-a.cz);if(l>1.9||Math.abs(t.y-a.fh)>1.3||!this.sideOk(t.x,t.z,a.cx,a.cz,a.face))continue;let c=this.curDef(),h=this.curSlot(),u=h.reserve>=c.reserve&&h.mag>=c.mag;s(l,{type:"crate",cost:c.ammoPrice,text:u?`${c.name}: muni\xE7\xE3o cheia`:`Caixa de muni\xE7\xE3o: ${c.name}`,disabled:u})}let o=e.boxLocs[this.box.loc];{let a=Math.hypot(t.x-o.cx,t.z-o.cz);a<2.1&&Math.abs(t.y-o.fh)<1.3&&this.sideOk(t.x,t.z,o.cx,o.cz,o.face)&&(this.box.state==="closed"&&this.zoneActive[o.zone]?s(a,{type:"box",cost:ea,text:"Ba\xFA Sinistro"}):this.box.state==="ready"&&s(a,{type:"boxTake",cost:0,noCost:!0,text:`Pegar ${We[this.box.weapon].name}`}))}for(let a of e.windows){if(a.boards>=6||a.attackers>0)continue;let l=a.cx-a.n.x*1,c=a.cz-a.n.z*1,h=Math.hypot(t.x-l,t.z-c);h<1.4+a.width*.4&&Math.abs(t.y-a.fh)<1.3&&this.sideOk(t.x,t.z,a.cx,a.cz,{x:-a.n.x,z:-a.n.z})&&s(h-.5,{type:"repair",win:a,cost:0,noCost:!0,text:"Segure para reparar a barricada",hold:!0})}return n}buy(t){let e=this.player;if(!t||t.disabled){t&&t.disabled&&this.emit("denied",{reason:t.text});return}if(t.cost>e.points){this.emit("denied",{reason:"Pontos insuficientes"});return}switch(t.type){case"door":{e.points-=t.cost,this.openDoor(t.door);break}case"weapon":{e.points-=t.cost,this.giveWeapon(t.weapon,!1),this.emit("buy",{what:"weapon",weapon:t.weapon});break}case"ammo":case"crate":{e.points-=t.cost;let n=t.type==="ammo"?e.weapons[this.weaponSlotOf(t.weapon)]:this.curSlot(),i=We[n.id];n.reserve=i.reserve,n.mag=i.mag,e.reload&&this.curSlot()===n&&(e.reload=null),this.emit("buy",{what:"ammo"});break}case"grenades":{e.points-=t.cost,e.grenades=Math.min(qs,e.grenades+2),this.emit("buy",{what:"grenades"});break}case"perk":{e.points-=t.cost,this.givePerk(t.perk),this.emit("perk",{perk:t.perk});break}case"box":{e.points-=t.cost,this.startBox();break}case"boxTake":{this.takeBoxWeapon();break}}this.emit("pointsChanged")}giveWeapon(t,e){let n=this.player,i=We[t],s={id:t,mag:i.mag,reserve:i.reserve,nextShot:this.time+.4};n.reload=null,!n.weapons[1]&&n.cur===0?(n.weapons[1]=s,n.cur=1):n.weapons[1]?n.weapons[n.cur]=s:(n.weapons[1]=s,n.cur=1),n.swapT=.4,this.emit("swap",{weapon:t})}givePerk(t){let e=this.player;e.perks[t]=!0,t==="jug"&&(e.maxHp=250,e.hp=250)}openDoor(t){t.open=!0;for(let e of t.cells)this.map.g[e.z][e.x]=".";this.nav.refresh(),this.recomputeZones(),this.emit("doorOpen",{letter:t.letter})}pickBoxWeapon(){let t=Vc.filter(([i])=>!this.hasWeapon(i)),e=t.reduce((i,[,s])=>i+s,0),n=this.rand()*e;for(let[i,s]of t)if(n-=s,n<=0)return i;return t[0][0]}startBox(){let t=this.box;t.state="spinning",t.t=0,t.uses++;let e=t.uses>=3?Math.min(.55,.15+(t.uses-3)*.1):0;t.teddy=this.rand()<e,t.weapon=this.pickBoxWeapon(),t.cycleT=0,t.display=t.weapon,this.emit("boxOpen")}takeBoxWeapon(){let t=this.box;t.state==="ready"&&(this.giveWeapon(t.weapon,!0),t.state="closed",t.weapon=null,this.emit("boxTake"))}updateBox(t){let e=this.box,n=this.map;if(e.state!=="closed"){if(e.t+=t,e.state==="spinning"){if(e.cycleT-=t,e.cycleT<=0){e.cycleT=.11+e.t/e.spinDur*.18;let i=Object.keys(We).filter(s=>s!=="m1911");e.display=i[Math.floor(this.rand()*i.length)]}e.t>=e.spinDur&&(e.teddy?(e.state="leaving",e.t=0,this.player.points+=ea,this.emit("boxTeddy")):(e.state="ready",e.t=0,e.display=e.weapon,this.emit("boxReady",{weapon:e.weapon})))}else if(e.state==="ready")e.t>=e.readyDur&&(e.state="closed",e.weapon=null,this.emit("boxClose"));else if(e.state==="leaving"&&e.t>=3.2){let i=n.boxLocs[e.loc];n.g[i.z][i.x]=".";let s=n.boxLocs.map((a,l)=>l).filter(a=>a!==e.loc);e.loc=s[Math.floor(this.rand()*s.length)];let o=n.boxLocs[e.loc];n.g[o.z][o.x]="b",this.nav.refresh(),e.state="closed",e.t=0,e.uses=0,e.weapon=null,this.emit("boxMoved")}}}updateInteraction(t,e){let n=this.player,i=this.computePrompt();n.prompt=i,e.pressed.interact&&i&&!i.hold&&this.buy(i),e.interactHeld&&i&&i.type==="repair"?(n.repairT+=t,n.repairT>=.75&&(n.repairT=0,i.win.boards=Math.min(6,i.win.boards+1),this.stats.repairs++,this.addPoints(hi.repair),this.emit("boardRepair",{win:i.win.id}))):n.repairT=0}startRound(t){this.round=t;let e=this.spawn;e.total=Zc(t),e.spawned=0,e.killed=0,e.timer=1.5,e.inter=0,e.active=!0,this.emit("roundStart",{round:t,total:e.total})}pickWindow(){let t=this.player,n=this.map.windows.filter(o=>o.zone>=0&&this.zoneActive[o.zone]);if(!n.length)return null;let i=n.map(o=>({w:o,d:Math.hypot(o.cx-t.x,o.cz-t.z)})).sort((o,a)=>o.d-a.d),s=i.filter(o=>o.d>4);return s.length||(s=i),s=s.slice(0,5),s[Math.floor(this.rand()*s.length)].w}spawnZombie(){let t=this.pickWindow();if(!t)return!1;if(t.kind==="spawn")return this.spawnRising(t);let e=this.round,n=this.rand(),i="walk",s=qn((e-5)*.12,0,.65),o=qn((e-1)*.22,0,.75);n<s?i="sprint":n<s+o*(1-s)&&(i="run");let a=i==="walk"?1.35:i==="run"?2.7:4.3,l=(this.rand()-.5)*Math.max(.4,t.width-1.1),c=t.cx+t.n.x*1.05+t.t.x*l,h=t.cz+t.n.z*1.05+t.t.z*l,u=na(e),d={id:this.nextZid++,x:c+t.n.x*3.2,z:h+t.n.z*3.2,y:t.fh,yaw:Math.atan2(-t.n.x,-t.n.z),hp:u,maxHp:u,speed:a*(.9+this.rand()*.2),type:i,state:"toWin",win:t,off:l,tear:{x:c,z:h},tearTimer:.5,attackCool:.5,attackT:-1,stagger:0,hitFlash:0,anim:this.rand()*10,climbT:0,deadT:0,yOff:0,groanT:2+this.rand()*5,swing:0,skin:Math.floor(this.rand()*4),outfit:Math.floor(this.rand()*6),deathDir:0};return t.attackers++,this.zombies.push(d),this.spawn.spawned++,this.emit("spawn",{id:d.id}),!0}spawnRising(t){let e=this.round,n=this.rand(),i="walk",s=qn((e-5)*.12,0,.65),o=qn((e-1)*.22,0,.75);n<s?i="sprint":n<s+o*(1-s)&&(i="run");let a=i==="walk"?1.35:i==="run"?2.7:4.3,l=this.map,c=t.cx,h=t.cz;for(let f=0;f<6;f++){let g=t.cx+(this.rand()-.5)*2.6,x=t.cz+(this.rand()-.5)*2.6;if(!this.solidAt(Math.floor(g),Math.floor(x))){c=g,h=x;break}}let u=na(e),d={id:this.nextZid++,x:c,z:h,y:l.hAtF(c,h),yaw:this.rand()*6.28,hp:u,maxHp:u,speed:a*(.9+this.rand()*.2),type:i,state:"rise",win:t,off:0,tear:{x:c,z:h},tearTimer:0,attackCool:.5,attackT:-1,stagger:0,hitFlash:0,anim:this.rand()*10,climbT:0,deadT:0,yOff:-2.2,groanT:2+this.rand()*5,swing:0,skin:Math.floor(this.rand()*4),outfit:Math.floor(this.rand()*6),deathDir:0};return this.zombies.push(d),this.spawn.spawned++,this.emit("spawn",{id:d.id}),this.emit("rise",{x:c,y:d.y,z:h}),!0}alive(){let t=0;for(let e of this.zombies)e.state!=="dead"&&t++;return t}updateRounds(t){let e=this.spawn;if(!e.active){e.inter-=t,e.inter<=0&&this.startRound(this.round+1);return}e.timer-=t,e.spawned<e.total&&e.timer<=0&&this.alive()<this.maxAlive&&(this.spawnZombie()?e.timer=Math.max(.45,2-this.round*.12):e.timer=1),e.spawned>=e.total&&this.alive()===0&&(e.active=!1,e.inter=8,this.emit("roundEnd",{round:this.round}),this.round>=Hc&&!this.victoryReached&&(this.victoryReached=!0,this.emit("victory",{round:this.round})))}updateZombies(t){let e=this.player,n=this.nav;for(let s of this.zombies){if(s.hitFlash=Math.max(0,s.hitFlash-t),s.anim+=t*(s.type==="walk"?3.2:s.type==="run"?5.5:8),s.state==="dead"){s.deadT+=t;continue}switch(s.stagger=Math.max(0,s.stagger-t),s.attackCool-=t,s.groanT-=t,s.groanT<=0&&this.state==="playing"&&(s.groanT=3+this.rand()*6,this.emit("groan",{x:s.x,y:s.y,z:s.z,zt:s.type})),s.state){case"toWin":{let o=s.tear.x-s.x,a=s.tear.z-s.z,l=Math.hypot(o,a);if(l<.12){s.state="tear",s.tearTimer=.4+this.rand()*.5;break}let c=Math.min(l,2.2*t);s.x+=o/l*c,s.z+=a/l*c,s.yaw=Math.atan2(o,a);break}case"tear":{s.yaw=Math.atan2(-s.win.n.x,-s.win.n.z),s.win.boards>0?(s.tearTimer-=t,s.swing=Math.max(0,s.tearTimer)<.35?1:0,s.tearTimer<=0&&(s.win.boards--,s.tearTimer=1.1+this.rand()*.9,this.emit("boardTear",{win:s.win.id,x:s.x,z:s.z}))):(s.state="climb",s.climbT=0,s.swing=0,s.from={x:s.x,z:s.z},s.to={x:s.win.cx-s.win.n.x*1.5+s.win.t.x*s.off,z:s.win.cz-s.win.n.z*1.5+s.win.t.z*s.off});break}case"climb":{s.climbT+=t/1.5;let o=Math.min(1,s.climbT);s.x=s.from.x+(s.to.x-s.from.x)*o,s.z=s.from.z+(s.to.z-s.from.z)*o,s.yOff=Math.sin(Math.PI*o)*.3,o>=1&&(s.state="hunt",s.yOff=0,s.win.attackers=Math.max(0,s.win.attackers-1));break}case"rise":{s.climbT+=t/1.7;let o=Math.min(1,s.climbT);s.yOff=-2.2*(1-o)*(1-o*.3),s.y=this.groundAt(s.x,s.z,s.y),o>=1&&(s.state="hunt",s.yOff=0);break}case"hunt":this.huntPlayer(s,t);break}}let i=this.zombies.filter(s=>s.state==="hunt");for(let s=0;s<i.length;s++)for(let o=s+1;o<i.length;o++){let a=i[s],l=i[o],c=l.x-a.x,h=l.z-a.z,u=c*c+h*h;if(u<.5*.5&&u>1e-6){let d=Math.sqrt(u),f=(.5-d)*.5;a.x-=c/d*f,a.z-=h/d*f,l.x+=c/d*f,l.z+=h/d*f}}for(let s of i)this.resolveWalls(s,.28,Xn),this.followGround(s,t);this.zombies=this.zombies.filter(s=>s.state!=="dead"||s.deadT<3.2)}huntPlayer(t,e){let n=this.player,i=n.x-t.x,s=n.z-t.z,o=Math.hypot(i,s);if(t.attackT>=0){t.attackT+=e,t.attackT>=.42&&(t.attackT=-1,t.attackCool=1.05,o<1.55&&Math.abs(n.y-t.y)<1.1&&(this.hurt(50,t.x,t.z),this.emit("zattack",{x:t.x,z:t.z}))),t.yaw=Math.atan2(i,s);return}if(o<1.1&&Math.abs(n.y-t.y)<1.1&&t.attackCool<=0&&this.state==="playing"){t.attackT=0;return}let a,l;if(o<7&&this.nav.lineClear(t.x,t.z,n.x,n.z,.3))a=n.x,l=n.z;else{let g=this.nav.next(t.x,t.z);g?(a=g.x,l=g.z):(a=n.x,l=n.z)}let c=a-t.x,h=l-t.z,u=Math.hypot(c,h)||1,f=Math.atan2(c,h)-t.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;if(t.yaw+=f*Math.min(1,e*9),o>.85||this.state!=="playing"){let g=t.speed*(t.stagger>0?.25:1)*e;t.x+=c/u*g,t.z+=h/u*g}}update(t,e){if(this.state!=="playing"){this.time+=t,this.updateZombies(t),e.pressed.reload=e.pressed.swap=e.pressed.grenade=e.pressed.melee=e.pressed.interact=!1;return}this.time+=t,this.updatePlayer(t,e),this.updateWeapon(t,e),e.pressed.melee&&this.melee(),e.pressed.grenade&&this.throwGrenade(),this.updateInteraction(t,e),this.updateGrenades(t),this.updateProjectiles(t),this.updateBox(t),this.updateRounds(t),this.updateZombies(t),e.pressed.reload=e.pressed.swap=e.pressed.grenade=e.pressed.melee=e.pressed.interact=!1}};var Od=0,th=1,zd=2;var cu=1,kd=2,Qn=3,wi=0,sn=1,Je=2,_i=0,bs=1,Ue=2,eh=3,nh=4,Hd=5,ki=100,Vd=101,Xd=102,qd=103,Yd=104,Zd=200,$d=201,Jd=202,Kd=203,Na=204,Fa=205,Qd=206,jd=207,tf=208,ef=209,nf=210,sf=211,rf=212,of=213,af=214,Oa=0,za=1,ka=2,Ts=3,Ha=4,Va=5,Xa=6,qa=7,ec=0,lf=1,cf=2,vi=0,hf=1,uf=2,df=3,nc=4,ff=5,pf=6,mf=7;var hu=300,As=301,Rs=302,Ya=303,Za=304,No=306,hr=1e3,Vi=1001,$a=1002,Mn=1003,gf=1004;var Cr=1005;var Nn=1006,sa=1007;var Xi=1008;var ni=1009,uu=1010,du=1011,ur=1012,ic=1013,qi=1014,Fn=1015,yr=1016,sc=1017,rc=1018,Bs=1020,fu=35902,pu=1021,mu=1022,Pn=1023,gu=1024,Mu=1025,ws=1026,Cs=1027,oc=1028,ac=1029,xu=1030,lc=1031;var cc=1033,oo=33776,ao=33777,lo=33778,co=33779,Ja=35840,Ka=35841,Qa=35842,ja=35843,tl=36196,el=37492,nl=37496,il=37808,sl=37809,rl=37810,ol=37811,al=37812,ll=37813,cl=37814,hl=37815,ul=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,ho=36492,Ml=36494,xl=36495,yu=36283,yl=36284,_l=36285,vl=36286;var uo=2300,bl=2301,ra=2302,ih=2400,sh=2401,rh=2402;var Mf=3200,xf=3201;var _u=0,yf=1,xi="",nn="srgb",Os="srgb-linear",Fo="linear",me="srgb";var ns=7680;var oh=519,_f=512,vf=513,bf=514,vu=515,wf=516,Sf=517,Ef=518,Tf=519,wl=35044;var ah="300 es",ti=2e3,fo=2001,Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oa=Math.PI/180,Sl=180/Math.PI;function bi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function dn(r,t,e){return Math.max(t,Math.min(e,r))}function Af(r,t){return(r%t+t)%t}function aa(r,t,e){return(1-e)*r+e*t}function Un(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ge(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var kt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],w=i[1],b=i[4],v=i[7],L=i[2],C=i[5],P=i[8];return s[0]=o*x+a*w+l*L,s[3]=o*m+a*b+l*C,s[6]=o*p+a*v+l*P,s[1]=c*x+h*w+u*L,s[4]=c*m+h*b+u*C,s[7]=c*p+h*v+u*P,s[2]=d*x+f*w+g*L,s[5]=d*m+f*b+g*C,s[8]=d*p+f*v+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(la.makeScale(t,e)),this}rotate(t){return this.premultiply(la.makeRotation(-t)),this}translate(t,e){return this.premultiply(la.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},la=new Yt;function bu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function po(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Rf(){let r=po("canvas");return r.style.display="block",r}var lh={};function ar(r){r in lh||(lh[r]=!0,console.warn(r))}function Bf(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Cf(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function If(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(r.r=ei(r.r),r.g=ei(r.g),r.b=ei(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(r.r=Ss(r.r),r.g=Ss(r.g),r.b=Ss(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xi?Fo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ei(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ss(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ch=[.64,.33,.3,.6,.15,.06],hh=[.2126,.7152,.0722],uh=[.3127,.329],dh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[Os]:{primaries:ch,whitePoint:uh,transfer:Fo,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:hh,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:ch,whitePoint:uh,transfer:me,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:hh,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var is,El=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{is===void 0&&(is=po("canvas")),is.width=t.width,is.height=t.height;let n=is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=po("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ei(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pf=0,mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ca(i[o].image)):s.push(ca(i[o]))}else s=ca(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ca(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?El.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gf=0,fn=class r extends Si{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Vi,i=Vi,s=Nn,o=Xi,a=Pn,l=ni,c=r.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=bi(),this.name="",this.source=new mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=hu;fn.DEFAULT_ANISOTROPY=1;var Me=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(f+1)/2,L=(p+1)/2,C=(h+d)/4,P=(u+x)/4,R=(g+m)/4;return b>v&&b>L?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=C/n,s=P/n):v>L?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=C/i,s=R/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=P/s,i=R/s),this.set(n,i,s,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends Si{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new fn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new mo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},go=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let L=Math.sqrt(b),C=Math.atan2(L,p*w);m=Math.sin(m*C)/L,a=Math.sin(a*C)/L}let v=a*w;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ph.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ph.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ha.copy(this).projectOnVector(t),this.sub(ha)}reflect(t){return this.sub(ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ha=new U,ph=new ln,si=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(s,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(t.matrixWorld),this.union(Ir)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),Pr.subVectors(this.max,Js),ss.subVectors(t.a,Js),rs.subVectors(t.b,Js),os.subVectors(t.c,Js),di.subVectors(rs,ss),fi.subVectors(os,rs),Wi.subVectors(ss,os);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Wi.z,Wi.y,di.z,0,-di.x,fi.z,0,-fi.x,Wi.z,0,-Wi.x,-di.y,di.x,0,-fi.y,fi.x,0,-Wi.y,Wi.x,0];return!ua(e,ss,rs,os,Pr)||(e=[1,0,0,0,1,0,0,0,1],!ua(e,ss,rs,os,Pr))?!1:(Gr.crossVectors(di,fi),e=[Gr.x,Gr.y,Gr.z],ua(e,ss,rs,os,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Yn=[new U,new U,new U,new U,new U,new U,new U,new U],Bn=new U,Ir=new si,ss=new U,rs=new U,os=new U,di=new U,fi=new U,Wi=new U,Js=new U,Pr=new U,Gr=new U,Di=new U;function ua(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Di.fromArray(r,s);let a=i.x*Math.abs(Di.x)+i.y*Math.abs(Di.y)+i.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Lf=new si,Ks=new U,da=new U,ri=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ks,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(da)),this.expandByPoint(Ks.copy(t.center).sub(da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new U,fa=new U,Lr=new U,pi=new U,pa=new U,Wr=new U,ma=new U,dr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){fa.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(fa);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Lr),a=pi.dot(this.direction),l=-pi.dot(Lr),c=pi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fa).addScaledVector(Lr,d),f}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);let n=Zn.dot(this.direction),i=Zn.dot(Zn)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,i,s){pa.subVectors(e,t),Wr.subVectors(n,t),ma.crossVectors(pa,Wr);let o=this.direction.dot(ma),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,t);let l=a*this.direction.dot(Wr.crossVectors(pi,Wr));if(l<0)return null;let c=a*this.direction.dot(pa.cross(pi));if(c<0||l+c>o)return null;let h=-a*pi.dot(ma);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/as.setFromMatrixColumn(t,0).length(),s=1/as.setFromMatrixColumn(t,1).length(),o=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wf,t,Df)}lookAt(t,e,n){let i=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),mi.crossVectors(n,mn),mi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),mi.crossVectors(n,mn)),mi.normalize(),Dr.crossVectors(mn,mi),i[0]=mi.x,i[4]=Dr.x,i[8]=mn.x,i[1]=mi.y,i[5]=Dr.y,i[9]=mn.y,i[2]=mi.z,i[6]=Dr.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],w=n[3],b=n[7],v=n[11],L=n[15],C=i[0],P=i[4],R=i[8],M=i[12],y=i[1],_=i[5],S=i[9],T=i[13],I=i[2],W=i[6],G=i[10],O=i[14],N=i[3],Z=i[7],j=i[11],it=i[15];return s[0]=o*C+a*y+l*I+c*N,s[4]=o*P+a*_+l*W+c*Z,s[8]=o*R+a*S+l*G+c*j,s[12]=o*M+a*T+l*O+c*it,s[1]=h*C+u*y+d*I+f*N,s[5]=h*P+u*_+d*W+f*Z,s[9]=h*R+u*S+d*G+f*j,s[13]=h*M+u*T+d*O+f*it,s[2]=g*C+x*y+m*I+p*N,s[6]=g*P+x*_+m*W+p*Z,s[10]=g*R+x*S+m*G+p*j,s[14]=g*M+x*T+m*O+p*it,s[3]=w*C+b*y+v*I+L*N,s[7]=w*P+b*_+v*W+L*Z,s[11]=w*R+b*S+v*G+L*j,s[15]=w*M+b*T+v*O+L*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],w=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,b=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,L=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,C=e*w+n*b+i*v+s*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=w*P,t[1]=(x*d*s-u*m*s-x*i*f+n*m*f+u*i*p-n*d*p)*P,t[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*p+n*l*p)*P,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*P,t[4]=b*P,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*P,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*P,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*P,t[8]=v*P,t[9]=(g*u*s-h*x*s-g*n*f+e*x*f+h*n*p-e*u*p)*P,t[10]=(o*x*s-g*a*s+g*n*c-e*x*c-o*n*p+e*a*p)*P,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*P,t[12]=L*P,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*m+e*u*m)*P,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*P,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*P,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,w=l*c,b=l*h,v=l*u,L=n.x,C=n.y,P=n.z;return i[0]=(1-(x+p))*L,i[1]=(f+v)*L,i[2]=(g-b)*L,i[3]=0,i[4]=(f-v)*C,i[5]=(1-(d+p))*C,i[6]=(m+w)*C,i[7]=0,i[8]=(g+b)*P,i[9]=(m-w)*P,i[10]=(1-(d+x))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=as.set(i[0],i[1],i[2]).length(),o=as.set(i[4],i[5],i[6]).length(),a=as.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Cn.copy(this);let c=1/s,h=1/o,u=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=ti){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(a===ti)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===fo)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=ti){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*c,f=(n+i)*h,g,x;if(a===ti)g=(o+s)*u,x=-2*u;else if(a===fo)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},as=new U,Cn=new te,Wf=new U(0,0,0),Df=new U(1,1,1),mi=new U,Dr=new U,mn=new U,mh=new te,gh=new ln,bn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uf=0,Mh=new U,ls=new ln,$n=new te,Ur=new U,Qs=new U,Nf=new U,Ff=new ln,xh=new U(1,0,0),yh=new U(0,1,0),_h=new U(0,0,1),vh={type:"added"},Of={type:"removed"},cs={type:"childadded",child:null},ga={type:"childremoved",child:null},Ne=class r extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new U,e=new bn,n=new ln,i=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Yt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return Mh.copy(t).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Qs,Ur,this.up):$n.lookAt(Ur,Qs,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),ls.setFromRotationMatrix($n),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vh),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Of),ga.child=t,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vh),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ne.DEFAULT_UP=new U(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new U,Jn=new U,Ma=new U,Kn=new U,hs=new U,us=new U,bh=new U,xa=new U,ya=new U,_a=new U,va=new Me,ba=new Me,wa=new Me,yi=class r{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),In.subVectors(t,e),i.cross(In);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){In.subVectors(i,e),Jn.subVectors(n,e),Ma.subVectors(t,e);let o=In.dot(In),a=In.dot(Jn),l=In.dot(Ma),c=Jn.dot(Jn),h=Jn.dot(Ma),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return va.setScalar(0),ba.setScalar(0),wa.setScalar(0),va.fromBufferAttribute(t,e),ba.fromBufferAttribute(t,n),wa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(va,s.x),o.addScaledVector(ba,s.y),o.addScaledVector(wa,s.z),o}static isFrontFacing(t,e,n,i){return In.subVectors(n,e),Jn.subVectors(t,e),In.cross(Jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),In.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;hs.subVectors(i,n),us.subVectors(s,n),xa.subVectors(t,n);let l=hs.dot(xa),c=us.dot(xa);if(l<=0&&c<=0)return e.copy(n);ya.subVectors(t,i);let h=hs.dot(ya),u=us.dot(ya);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(hs,o);_a.subVectors(t,s);let f=hs.dot(_a),g=us.dot(_a);if(g>=0&&f<=g)return e.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(us,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return bh.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(bh,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Sa(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Af(t,1),e=dn(e,0,1),n=dn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Sa(o,s,t+1/3),this.g=Sa(o,s,t),this.b=Sa(o,s,t-1/3)}return ae.toWorkingColorSpace(this,i),this}setStyle(t,e=nn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ae.fromWorkingColorSpace(en.copy(this),t),Math.round(dn(en.r*255,0,255))*65536+Math.round(dn(en.g*255,0,255))*256+Math.round(dn(en.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(en.copy(this),e);let n=en.r,i=en.g,s=en.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=nn){ae.fromWorkingColorSpace(en.copy(this),t);let e=en.r,n=en.g,i=en.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Nr);let n=aa(gi.h,Nr.h,e),i=aa(gi.s,Nr.s,e),s=aa(gi.l,Nr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new It;It.NAMES=wu;var zf=0,On=class extends Si{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=bi(),this.name="",this.blending=bs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Fa,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Na&&(n.blendSrc=this.blendSrc),this.blendDst!==Fa&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ce=class extends On{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new U,Fr=new kt,ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Un(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Un(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Un(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wl&&(t.usage=this.usage),t}};var xo=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yo=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},kf=0,vn=new te,Ea=new Ne,ds=new U,gn=new si,js=new si,qe=new U,Te=class r extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?yo:xo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];js.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(gn.min,js.min),gn.expandByPoint(qe),qe.addVectors(gn.max,js.max),gn.expandByPoint(qe)):(gn.expandByPoint(js.min),gn.expandByPoint(js.max))}gn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)qe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(qe));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(ds.fromBufferAttribute(t,c),qe.add(ds)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new U,l[R]=new U;let c=new U,h=new U,u=new U,d=new kt,f=new kt,g=new kt,x=new U,m=new U;function p(R,M,y){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let _=1/(f.x*g.y-g.x*f.y);isFinite(_)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(_),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(_),a[R].add(x),a[M].add(x),a[y].add(x),l[R].add(m),l[M].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,M=w.length;R<M;++R){let y=w[R],_=y.start,S=y.count;for(let T=_,I=_+S;T<I;T+=3)p(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let b=new U,v=new U,L=new U,C=new U;function P(R){L.fromBufferAttribute(i,R),C.copy(L);let M=a[R];b.copy(M),b.sub(L.multiplyScalar(L.dot(M))).normalize(),v.crossVectors(C,M);let _=v.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,_)}for(let R=0,M=w.length;R<M;++R){let y=w[R],_=y.start,S=y.count;for(let T=_,I=_+S;T<I;T+=3)P(t.getX(T+0)),P(t.getX(T+1)),P(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new U,s=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ye(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wh=new te,Ui=new dr,Or=new ri,Sh=new U,zr=new U,kr=new U,Hr=new U,Ta=new U,Vr=new U,Eh=new U,Xr=new U,mt=class extends Ne{constructor(t=new Te,e=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Vr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Ta.fromBufferAttribute(u,t),o?Vr.addScaledVector(Ta,h):Vr.addScaledVector(Ta.sub(e),h))}e.add(Vr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(s),Ui.copy(t.ray).recast(t.near),!(Or.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Or,Sh)===null||Ui.origin.distanceToSquared(Sh)>(t.far-t.near)**2))&&(wh.copy(s).invert(),Ui.copy(t.ray).applyMatrix4(wh),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,L=b;v<L;v+=3){let C=a.getX(v),P=a.getX(v+1),R=a.getX(v+2);i=qr(this,p,t,n,c,h,u,C,P,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let w=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);i=qr(this,o,t,n,c,h,u,w,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,L=b;v<L;v+=3){let C=v,P=v+1,R=v+2;i=qr(this,p,t,n,c,h,u,C,P,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let w=m,b=m+1,v=m+2;i=qr(this,o,t,n,c,h,u,w,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Hf(r,t,e,n,i,s,o,a){let l;if(t.side===sn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===wi,a),l===null)return null;Xr.copy(a),Xr.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Xr);return c<e.near||c>e.far?null:{distance:c,point:Xr.clone(),object:r}}function qr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,zr),r.getVertexPosition(l,kr),r.getVertexPosition(c,Hr);let h=Hf(r,t,e,n,zr,kr,Hr,Eh);if(h){let u=new U;yi.getBarycoord(Eh,zr,kr,Hr,u),i&&(h.uv=yi.getInterpolatedAttribute(i,a,l,c,u,new kt)),s&&(h.uv1=yi.getInterpolatedAttribute(s,a,l,c,u,new kt)),o&&(h.normal=yi.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};yi.getNormal(zr,kr,Hr,d.normal),h.face=d,h.barycoord=u}return h}var se=class r extends Te{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(x,m,p,w,b,v,L,C,P,R,M){let y=v/P,_=L/R,S=v/2,T=L/2,I=C/2,W=P+1,G=R+1,O=0,N=0,Z=new U;for(let j=0;j<G;j++){let it=j*_-T;for(let gt=0;gt<W;gt++){let Wt=gt*y-S;Z[x]=Wt*w,Z[m]=it*b,Z[p]=I,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[p]=C>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(gt/P),u.push(1-j/R),O+=1}}for(let j=0;j<R;j++)for(let it=0;it<P;it++){let gt=d+it+W*j,Wt=d+it+W*(j+1),J=d+(it+1)+W*(j+1),rt=d+(it+1)+W*j;l.push(gt,Wt,rt),l.push(Wt,J,rt),N+=6}a.addGroup(f,N,M),f+=N,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Is(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function an(r){let t={};for(let e=0;e<r.length;e++){let n=Is(r[e]);for(let i in n)t[i]=n[i]}return t}function Vf(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Su(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Xf={clone:Is,merge:an},qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends On{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},_o=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new U,Th=new kt,Ah=new kt,$e=class extends _o{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sl*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Ah),e.subVectors(Ah,Th)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fs=-90,ps=1,Rl=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new $e(fs,ps,t,e);i.layers=this.layers,this.add(i);let s=new $e(fs,ps,t,e);s.layers=this.layers,this.add(s);let o=new $e(fs,ps,t,e);o.layers=this.layers,this.add(o);let a=new $e(fs,ps,t,e);a.layers=this.layers,this.add(a);let l=new $e(fs,ps,t,e);l.layers=this.layers,this.add(l);let c=new $e(fs,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vo=class extends fn{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:As,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bl=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new vo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new se(5,5,5),s=new zn({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:_i});s.uniforms.tEquirect.value=e;let o=new mt(i,s),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Nn),new Rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Aa=new U,Zf=new U,$f=new Yt,jn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Aa.subVectors(n,e).cross(Zf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Aa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$f.getNormalMatrix(t),i=this.coplanarPoint(Aa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new ri,Yr=new U,fr=class{constructor(t=new jn,e=new jn,n=new jn,i=new jn,s=new jn,o=new jn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],w=i[13],b=i[14],v=i[15];if(n[0].setComponents(l-s,d-c,m-f,v-p).normalize(),n[1].setComponents(l+s,d+c,m+f,v+p).normalize(),n[2].setComponents(l+o,d+h,m+g,v+w).normalize(),n[3].setComponents(l-o,d-h,m-g,v-w).normalize(),n[4].setComponents(l-a,d-u,m-x,v-b).normalize(),e===ti)n[5].setComponents(l+a,d+u,m+x,v+b).normalize();else if(e===fo)n[5].setComponents(a,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Yr.x=i.normal.x>0?t.max.x:t.min.x,Yr.y=i.normal.y>0?t.max.y:t.min.y,Yr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Eu(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Jf(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Le=class r extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let w=p*d-o;for(let b=0;b<c;b++){let v=b*u-s;g.push(v,-w,0),x.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let b=w+c*p,v=w+c*(p+1),L=w+1+c*(p+1),C=w+1+c*p;f.push(b,v,C),f.push(v,L,C)}this.setIndex(f),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_0=`#define PI 3.141592653589793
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
} // validated`,v0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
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
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,$0=`struct PhysicalMaterial {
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
}`,J0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`#ifdef USE_MORPHTARGETS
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
#endif`,fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yp=`#ifdef USE_NORMALMAP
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
#endif`,_p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,Dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kp=`uniform sampler2D t2D;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`#include <common>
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
}`,im=`#if DEPTH_PACKING == 3200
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
}`,sm=`#define DISTANCE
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
}`,rm=`#define DISTANCE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`uniform float scale;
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#define LAMBERT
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
}`,fm=`#define LAMBERT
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
}`,pm=`#define MATCAP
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
}`,mm=`#define MATCAP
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
}`,gm=`#define NORMAL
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
}`,Mm=`#define NORMAL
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
}`,xm=`#define PHONG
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
}`,ym=`#define PHONG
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
}`,_m=`#define STANDARD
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
}`,vm=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,wm=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Am=`uniform vec3 color;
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
}`,Rm=`uniform float rotation;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Kf,alphahash_pars_fragment:Qf,alphamap_fragment:jf,alphamap_pars_fragment:t0,alphatest_fragment:e0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:o0,begin_vertex:a0,beginnormal_vertex:l0,bsdfs:c0,iridescence_fragment:h0,bumpmap_pars_fragment:u0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:M0,color_pars_vertex:x0,color_vertex:y0,common:_0,cube_uv_reflection_fragment:v0,defaultnormal_vertex:b0,displacementmap_pars_vertex:w0,displacementmap_vertex:S0,emissivemap_fragment:E0,emissivemap_pars_fragment:T0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:B0,envmap_common_pars_fragment:C0,envmap_pars_fragment:I0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:H0,envmap_vertex:G0,fog_vertex:L0,fog_pars_vertex:W0,fog_fragment:D0,fog_pars_fragment:U0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:F0,lights_lambert_fragment:O0,lights_lambert_pars_fragment:z0,lights_pars_begin:k0,lights_toon_fragment:V0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:Z0,lights_physical_pars_fragment:$0,lights_fragment_begin:J0,lights_fragment_maps:K0,lights_fragment_end:Q0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:tp,logdepthbuf_pars_vertex:ep,logdepthbuf_vertex:np,map_fragment:ip,map_pars_fragment:sp,map_particle_fragment:rp,map_particle_pars_fragment:op,metalnessmap_fragment:ap,metalnessmap_pars_fragment:lp,morphinstance_vertex:cp,morphcolor_vertex:hp,morphnormal_vertex:up,morphtarget_pars_vertex:dp,morphtarget_vertex:fp,normal_fragment_begin:pp,normal_fragment_maps:mp,normal_pars_fragment:gp,normal_pars_vertex:Mp,normal_vertex:xp,normalmap_pars_fragment:yp,clearcoat_normal_fragment_begin:_p,clearcoat_normal_fragment_maps:vp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:wp,opaque_fragment:Sp,packing:Ep,premultiplied_alpha_fragment:Tp,project_vertex:Ap,dithering_fragment:Rp,dithering_pars_fragment:Bp,roughnessmap_fragment:Cp,roughnessmap_pars_fragment:Ip,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Gp,shadowmap_vertex:Lp,shadowmask_pars_fragment:Wp,skinbase_vertex:Dp,skinning_pars_vertex:Up,skinning_vertex:Np,skinnormal_vertex:Fp,specularmap_fragment:Op,specularmap_pars_fragment:zp,tonemapping_fragment:kp,tonemapping_pars_fragment:Hp,transmission_fragment:Vp,transmission_pars_fragment:Xp,uv_pars_fragment:qp,uv_pars_vertex:Yp,uv_vertex:Zp,worldpos_vertex:$p,background_vert:Jp,background_frag:Kp,backgroundCube_vert:Qp,backgroundCube_frag:jp,cube_vert:tm,cube_frag:em,depth_vert:nm,depth_frag:im,distanceRGBA_vert:sm,distanceRGBA_frag:rm,equirect_vert:om,equirect_frag:am,linedashed_vert:lm,linedashed_frag:cm,meshbasic_vert:hm,meshbasic_frag:um,meshlambert_vert:dm,meshlambert_frag:fm,meshmatcap_vert:pm,meshmatcap_frag:mm,meshnormal_vert:gm,meshnormal_frag:Mm,meshphong_vert:xm,meshphong_frag:ym,meshphysical_vert:_m,meshphysical_frag:vm,meshtoon_vert:bm,meshtoon_frag:wm,points_vert:Sm,points_frag:Em,shadow_vert:Tm,shadow_frag:Am,sprite_vert:Rm,sprite_frag:Bm},lt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Dn={basic:{uniforms:an([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:an([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new It(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:an([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:an([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:an([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new It(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:an([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:an([lt.points,lt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:an([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:an([lt.common,lt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:an([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:an([lt.sprite,lt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:an([lt.common,lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:an([lt.lights,lt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Dn.physical={uniforms:an([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Zr={r:0,b:0,g:0},Fi=new bn,Cm=new te;function Im(r,t,e,n,i,s,o){let a=new It(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function x(w){let b=!1,v=g(w);v===null?p(a,l):v&&v.isColor&&(p(v,1),b=!0);let L=r.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(w,b){let v=g(b);v&&(v.isCubeTexture||v.mapping===No)?(h===void 0&&(h=new mt(new se(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Is(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Fi.copy(b.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(Fi)),h.material.toneMapped=ae.getTransfer(v.colorSpace)!==me,(u!==v||d!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new mt(new Le(2,2),new zn({name:"BackgroundMaterial",uniforms:Is(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ae.getTransfer(v.colorSpace)!==me,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,b){w.getRGB(Zr,Su(r)),n.buffers.color.setClear(Zr.r,Zr.g,Zr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:x,addToRenderList:m}}function Pm(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(y,_,S,T,I){let W=!1,G=u(T,S,_);s!==G&&(s=G,c(s.object)),W=f(y,T,S,I),W&&g(y,T,S,I),I!==null&&t.update(I,r.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(y,_,S,T),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,_,S){let T=S.wireframe===!0,I=n[y.id];I===void 0&&(I={},n[y.id]=I);let W=I[_.id];W===void 0&&(W={},I[_.id]=W);let G=W[T];return G===void 0&&(G=d(l()),W[T]=G),G}function d(y){let _=[],S=[],T=[];for(let I=0;I<e;I++)_[I]=0,S[I]=0,T[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:S,attributeDivisors:T,object:y,attributes:{},index:null}}function f(y,_,S,T){let I=s.attributes,W=_.attributes,G=0,O=S.getAttributes();for(let N in O)if(O[N].location>=0){let j=I[N],it=W[N];if(it===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),j===void 0||j.attribute!==it||it&&j.data!==it.data)return!0;G++}return s.attributesNum!==G||s.index!==T}function g(y,_,S,T){let I={},W=_.attributes,G=0,O=S.getAttributes();for(let N in O)if(O[N].location>=0){let j=W[N];j===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(j=y.instanceColor));let it={};it.attribute=j,j&&j.data&&(it.data=j.data),I[N]=it,G++}s.attributes=I,s.attributesNum=G,s.index=T}function x(){let y=s.newAttributes;for(let _=0,S=y.length;_<S;_++)y[_]=0}function m(y){p(y,0)}function p(y,_){let S=s.newAttributes,T=s.enabledAttributes,I=s.attributeDivisors;S[y]=1,T[y]===0&&(r.enableVertexAttribArray(y),T[y]=1),I[y]!==_&&(r.vertexAttribDivisor(y,_),I[y]=_)}function w(){let y=s.newAttributes,_=s.enabledAttributes;for(let S=0,T=_.length;S<T;S++)_[S]!==y[S]&&(r.disableVertexAttribArray(S),_[S]=0)}function b(y,_,S,T,I,W,G){G===!0?r.vertexAttribIPointer(y,_,S,I,W):r.vertexAttribPointer(y,_,S,T,I,W)}function v(y,_,S,T){x();let I=T.attributes,W=S.getAttributes(),G=_.defaultAttributeValues;for(let O in W){let N=W[O];if(N.location>=0){let Z=I[O];if(Z===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),Z!==void 0){let j=Z.normalized,it=Z.itemSize,gt=t.get(Z);if(gt===void 0)continue;let Wt=gt.buffer,J=gt.type,rt=gt.bytesPerElement,Et=J===r.INT||J===r.UNSIGNED_INT||Z.gpuType===ic;if(Z.isInterleavedBufferAttribute){let ct=Z.data,Gt=ct.stride,Nt=Z.offset;if(ct.isInstancedInterleavedBuffer){for(let Zt=0;Zt<N.locationSize;Zt++)p(N.location+Zt,ct.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Zt=0;Zt<N.locationSize;Zt++)m(N.location+Zt);r.bindBuffer(r.ARRAY_BUFFER,Wt);for(let Zt=0;Zt<N.locationSize;Zt++)b(N.location+Zt,it/N.locationSize,J,j,Gt*rt,(Nt+it/N.locationSize*Zt)*rt,Et)}else{if(Z.isInstancedBufferAttribute){for(let ct=0;ct<N.locationSize;ct++)p(N.location+ct,Z.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ct=0;ct<N.locationSize;ct++)m(N.location+ct);r.bindBuffer(r.ARRAY_BUFFER,Wt);for(let ct=0;ct<N.locationSize;ct++)b(N.location+ct,it/N.locationSize,J,j,it*rt,it/N.locationSize*ct*rt,Et)}}else if(G!==void 0){let j=G[O];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(N.location,j);break;case 3:r.vertexAttrib3fv(N.location,j);break;case 4:r.vertexAttrib4fv(N.location,j);break;default:r.vertexAttrib1fv(N.location,j)}}}}w()}function L(){R();for(let y in n){let _=n[y];for(let S in _){let T=_[S];for(let I in T)h(T[I].object),delete T[I];delete _[S]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let _=n[y.id];for(let S in _){let T=_[S];for(let I in T)h(T[I].object),delete T[I];delete _[S]}delete n[y.id]}function P(y){for(let _ in n){let S=n[_];if(S[y.id]===void 0)continue;let T=S[y.id];for(let I in T)h(T[I].object),delete T[I];delete S[y.id]}}function R(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Gm(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lm(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){return!(P!==Pn&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let R=P===yr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ni&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Fn&&!R)}function l(P){if(P==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:L,maxSamples:C}}function Wm(r){let t=this,e=null,n=0,i=!1,s=!1,o=new jn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let w=s?0:n,b=w*4,v=p.clippingState||null;l.value=v,v=h(g,d,b,f);for(let L=0;L!==b;++L)v[L]=e[L];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==x;++b,v+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Dm(r){let t=new WeakMap;function e(o,a){return a===Ya?o.mapping=As:a===Za&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ya||a===Za)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Bl(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var bo=class extends _o{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vs=4,Rh=[.125,.215,.35,.446,.526,.582],Hi=20,Ra=new bo,Bh=new It,Ba=null,Ca=0,Ia=0,Pa=!1,zi=(1+Math.sqrt(5))/2,ms=1/zi,Ch=[new U(-zi,ms,0),new U(zi,ms,0),new U(-ms,0,zi),new U(ms,0,zi),new U(0,zi,-ms),new U(0,zi,ms),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],wo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ba=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,Ca,Ia),this._renderer.xr.enabled=Pa,t.scissorTest=!1,$r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:yr,format:Pn,colorSpace:Os,depthBuffer:!1},i=Ih(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ih(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Um(s)),this._blurMaterial=Nm(s,t,e)}return i}_compileMaterial(t){let e=new mt(this._lodPlanes[0],t);this._renderer.compile(e,Ra)}_sceneToCubeUV(t,e,n,i){let a=new $e(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Bh),h.toneMapping=vi,h.autoClear=!1;let f=new ce({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new mt(new se,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Bh),x=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let b=this._cubeSize;$r(i,w*b,p>2?b:0,b,b),h.setRenderTarget(i),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===As||t.mapping===Rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;$r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ra)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ch[(i-s-1)%Ch.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new mt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Hi-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Hi;m>Hi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);let p=[],w=0;for(let P=0;P<Hi;++P){let R=P/x,M=Math.exp(-R*R/2);p.push(M),P===0?w+=M:P<m&&(w+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let v=this._sizeLods[i],L=3*v*(i>b-vs?i-b+vs:0),C=4*(this._cubeSize-v);$r(e,L,C,3*v,2*v),l.setRenderTarget(e),l.render(u,Ra)}};function Um(r){let t=[],e=[],n=[],i=r,s=r-vs+1+Rh.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-vs?l=Rh[o-r+vs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*f),b=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let C=0;C<f;C++){let P=C%3*2/3-1,R=C>2?0:-1,M=[P,R,0,P+2/3,R,0,P+2/3,R+1,0,P,R,0,P+2/3,R+1,0,P,R+1,0];w.set(M,x*g*C),b.set(d,m*g*C);let y=[C,C,C,C,C,C];v.set(y,p*g*C)}let L=new Te;L.setAttribute("position",new ye(w,x)),L.setAttribute("uv",new ye(b,m)),L.setAttribute("faceIndex",new ye(v,p)),t.push(L),i>vs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ih(r,t,e){let n=new ii(r,t,e);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $r(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Nm(r,t,e){let n=new Float32Array(Hi),i=new U(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:hc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Ph(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Gh(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function Fm(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ya||l===Za,h=l===As||l===Rs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new wo(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new wo(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Om(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ar("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function zm(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],r.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let w=f.array;x=f.version;for(let b=0,v=w.length;b<v;b+=3){let L=w[b+0],C=w[b+1],P=w[b+2];d.push(L,C,C,P,P,L)}}else if(g!==void 0){let w=g.array;x=g.version;for(let b=0,v=w.length/3-1;b<v;b+=3){let L=b+0,C=b+1,P=b+2;d.push(L,C,C,P,P,L)}}else return;let m=new(bu(d)?yo:xo)(d,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function km(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*x[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hm(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Vm(r,t,e){let n=new WeakMap,i=new Me;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,L=1;v>t.maxTextureSize&&(L=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let C=new Float32Array(v*L*4*u),P=new go(C,v,L,u);P.type=Fn,P.needsUpdate=!0;let R=b*4;for(let y=0;y<u;y++){let _=m[y],S=p[y],T=w[y],I=v*L*4*y;for(let W=0;W<_.count;W++){let G=W*R;f===!0&&(i.fromBufferAttribute(_,W),C[I+G+0]=i.x,C[I+G+1]=i.y,C[I+G+2]=i.z,C[I+G+3]=0),g===!0&&(i.fromBufferAttribute(S,W),C[I+G+4]=i.x,C[I+G+5]=i.y,C[I+G+6]=i.z,C[I+G+7]=0),x===!0&&(i.fromBufferAttribute(T,W),C[I+G+8]=i.x,C[I+G+9]=i.y,C[I+G+10]=i.z,C[I+G+11]=T.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new kt(v,L)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Xm(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var So=class extends fn{constructor(t,e,n,i,s,o,a,l,c,h=ws){if(h!==ws&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ws&&(n=qi),n===void 0&&h===Cs&&(n=Bs),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Tu=new fn,Lh=new So(1,1),Au=new go,Ru=new Al,Bu=new vo,Wh=[],Dh=[],Uh=new Float32Array(16),Nh=new Float32Array(9),Fh=new Float32Array(4);function zs(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Wh[i];if(s===void 0&&(s=new Float32Array(i),Wh[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function ke(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function He(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Oo(r,t){let e=Dh[t];e===void 0&&(e=new Int32Array(t),Dh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function qm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Ym(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;r.uniform2fv(this.addr,t),He(e,t)}}function Zm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;r.uniform3fv(this.addr,t),He(e,t)}}function $m(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;r.uniform4fv(this.addr,t),He(e,t)}}function Jm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Fh.set(n),r.uniformMatrix2fv(this.addr,!1,Fh),He(e,n)}}function Km(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Nh.set(n),r.uniformMatrix3fv(this.addr,!1,Nh),He(e,n)}}function Qm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Uh.set(n),r.uniformMatrix4fv(this.addr,!1,Uh),He(e,n)}}function jm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function tg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;r.uniform2iv(this.addr,t),He(e,t)}}function eg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;r.uniform3iv(this.addr,t),He(e,t)}}function ng(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;r.uniform4iv(this.addr,t),He(e,t)}}function ig(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function sg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;r.uniform2uiv(this.addr,t),He(e,t)}}function rg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;r.uniform3uiv(this.addr,t),He(e,t)}}function og(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;r.uniform4uiv(this.addr,t),He(e,t)}}function ag(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Lh.compareFunction=vu,s=Lh):s=Tu,e.setTexture2D(t||s,i)}function lg(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ru,i)}function cg(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Bu,i)}function hg(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Au,i)}function ug(r){switch(r){case 5126:return qm;case 35664:return Ym;case 35665:return Zm;case 35666:return $m;case 35674:return Jm;case 35675:return Km;case 35676:return Qm;case 5124:case 35670:return jm;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}function dg(r,t){r.uniform1fv(this.addr,t)}function fg(r,t){let e=zs(t,this.size,2);r.uniform2fv(this.addr,e)}function pg(r,t){let e=zs(t,this.size,3);r.uniform3fv(this.addr,e)}function mg(r,t){let e=zs(t,this.size,4);r.uniform4fv(this.addr,e)}function gg(r,t){let e=zs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Mg(r,t){let e=zs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function xg(r,t){let e=zs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function yg(r,t){r.uniform1iv(this.addr,t)}function _g(r,t){r.uniform2iv(this.addr,t)}function vg(r,t){r.uniform3iv(this.addr,t)}function bg(r,t){r.uniform4iv(this.addr,t)}function wg(r,t){r.uniform1uiv(this.addr,t)}function Sg(r,t){r.uniform2uiv(this.addr,t)}function Eg(r,t){r.uniform3uiv(this.addr,t)}function Tg(r,t){r.uniform4uiv(this.addr,t)}function Ag(r,t,e){let n=this.cache,i=t.length,s=Oo(e,i);ke(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Tu,s[o])}function Rg(r,t,e){let n=this.cache,i=t.length,s=Oo(e,i);ke(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ru,s[o])}function Bg(r,t,e){let n=this.cache,i=t.length,s=Oo(e,i);ke(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Bu,s[o])}function Cg(r,t,e){let n=this.cache,i=t.length,s=Oo(e,i);ke(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Au,s[o])}function Ig(r){switch(r){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return Mg;case 35676:return xg;case 5124:case 35670:return yg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return bg;case 5125:return wg;case 36294:return Sg;case 36295:return Eg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Cg}}var Cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ug(e.type)}},Il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ig(e.type)}},Pl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Ga=/(\w+)(\])?(\[|\.)?/g;function Oh(r,t){r.seq.push(t),r.map[t.id]=t}function Pg(r,t,e){let n=r.name,i=n.length;for(Ga.lastIndex=0;;){let s=Ga.exec(n),o=Ga.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Oh(e,c===void 0?new Cl(a,r,t):new Il(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Pl(a),Oh(e,u)),e=u}}}var Es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Pg(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function zh(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Gg=37297,Lg=0;function Wg(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kh=new Yt;function Dg(r){ae._getMatrix(kh,ae.workingColorSpace,r);let t=`mat3( ${kh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(r)){case Fo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Hh(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Wg(r.getShaderSource(t),o)}else return i}function Ug(r,t){let e=Dg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ng(r,t){let e;switch(t){case hf:e="Linear";break;case uf:e="Reinhard";break;case df:e="Cineon";break;case nc:e="ACESFilmic";break;case pf:e="AgX";break;case mf:e="Neutral";break;case ff:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jr=new U;function Fg(){ae.getLuminanceCoefficients(Jr);let r=Jr.x.toFixed(4),t=Jr.y.toFixed(4),e=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function zg(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kg(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function lr(r){return r!==""}function Vh(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(r){return r.replace(Hg,Xg)}var Vg=new Map;function Xg(r,t){let e=Jt[t];if(e===void 0){let n=Vg.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gl(e)}var qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(r){return r.replace(qg,Yg)}function Yg(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Yh(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Zg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===cu?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===kd?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function $g(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case As:case Rs:t="ENVMAP_TYPE_CUBE";break;case No:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jg(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function Kg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ec:t="ENVMAP_BLENDING_MULTIPLY";break;case lf:t="ENVMAP_BLENDING_MIX";break;case cf:t="ENVMAP_BLENDING_ADD";break}return t}function Qg(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jg(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Zg(e),c=$g(e),h=Jg(e),u=Kg(e),d=Qg(e),f=Og(e),g=zg(s),x=i.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lr).join(`
`),p.length>0&&(p+=`
`)):(m=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),p=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==vi?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),o=Gl(o),o=Vh(o,e),o=Xh(o,e),a=Gl(a),a=Vh(a,e),a=Xh(a,e),o=qh(o),a=qh(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+m+o,v=w+p+a,L=zh(i,i.VERTEX_SHADER,b),C=zh(i,i.FRAGMENT_SHADER,v);i.attachShader(x,L),i.attachShader(x,C),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function P(_){if(r.debug.checkShaderErrors){let S=i.getProgramInfoLog(x).trim(),T=i.getShaderInfoLog(L).trim(),I=i.getShaderInfoLog(C).trim(),W=!0,G=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,L,C);else{let O=Hh(i,L,"vertex"),N=Hh(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+S+`
`+O+`
`+N)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(T===""||I==="")&&(G=!1);G&&(_.diagnostics={runnable:W,programLog:S,vertexShader:{log:T,prefix:m},fragmentShader:{log:I,prefix:p}})}i.deleteShader(L),i.deleteShader(C),R=new Es(i,x),M=kg(i,x)}let R;this.getUniforms=function(){return R===void 0&&P(this),R};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,Gg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=C,this}var tM=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wl(t),e.set(t,n)),n}},Wl=class{constructor(t){this.id=tM++,this.code=t,this.usedTimes=0}};function eM(r,t,e,n,i,s,o){let a=new Mo,l=new Ll,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,_,S,T){let I=S.fog,W=T.geometry,G=M.isMeshStandardMaterial?S.environment:null,O=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),N=O&&O.mapping===No?O.image.height:null,Z=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let j=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,it=j!==void 0?j.length:0,gt=0;W.morphAttributes.position!==void 0&&(gt=1),W.morphAttributes.normal!==void 0&&(gt=2),W.morphAttributes.color!==void 0&&(gt=3);let Wt,J,rt,Et;if(Z){let de=Dn[Z];Wt=de.vertexShader,J=de.fragmentShader}else Wt=M.vertexShader,J=M.fragmentShader,l.update(M),rt=l.getVertexShaderID(M),Et=l.getFragmentShaderID(M);let ct=r.getRenderTarget(),Gt=r.state.buffers.depth.getReversed(),Nt=T.isInstancedMesh===!0,Zt=T.isBatchedMesh===!0,_e=!!M.map,X=!!M.matcap,nt=!!O,D=!!M.aoMap,Lt=!!M.lightMap,vt=!!M.bumpMap,Mt=!!M.normalMap,at=!!M.displacementMap,Pt=!!M.emissiveMap,dt=!!M.metalnessMap,B=!!M.roughnessMap,E=M.anisotropy>0,H=M.clearcoat>0,Q=M.dispersion>0,tt=M.iridescence>0,K=M.sheen>0,Bt=M.transmission>0,ut=E&&!!M.anisotropyMap,bt=H&&!!M.clearcoatMap,oe=H&&!!M.clearcoatNormalMap,st=H&&!!M.clearcoatRoughnessMap,wt=tt&&!!M.iridescenceMap,Dt=tt&&!!M.iridescenceThicknessMap,Ot=K&&!!M.sheenColorMap,St=K&&!!M.sheenRoughnessMap,ne=!!M.specularMap,$t=!!M.specularColorMap,ve=!!M.specularIntensityMap,F=Bt&&!!M.transmissionMap,ht=Bt&&!!M.thicknessMap,$=!!M.gradientMap,et=!!M.alphaMap,xt=M.alphaTest>0,ft=!!M.alphaHash,Xt=!!M.extensions,Ge=vi;M.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ge=r.toneMapping);let je={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:Wt,fragmentShader:J,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:Et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Zt,batchingColor:Zt&&T._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&T.instanceColor!==null,instancingMorph:Nt&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Os,alphaToCoverage:!!M.alphaToCoverage,map:_e,matcap:X,envMap:nt,envMapMode:nt&&O.mapping,envMapCubeUVHeight:N,aoMap:D,lightMap:Lt,bumpMap:vt,normalMap:Mt,displacementMap:d&&at,emissiveMap:Pt,normalMapObjectSpace:Mt&&M.normalMapType===yf,normalMapTangentSpace:Mt&&M.normalMapType===_u,metalnessMap:dt,roughnessMap:B,anisotropy:E,anisotropyMap:ut,clearcoat:H,clearcoatMap:bt,clearcoatNormalMap:oe,clearcoatRoughnessMap:st,dispersion:Q,iridescence:tt,iridescenceMap:wt,iridescenceThicknessMap:Dt,sheen:K,sheenColorMap:Ot,sheenRoughnessMap:St,specularMap:ne,specularColorMap:$t,specularIntensityMap:ve,transmission:Bt,transmissionMap:F,thicknessMap:ht,gradientMap:$,opaque:M.transparent===!1&&M.blending===bs&&M.alphaToCoverage===!1,alphaMap:et,alphaTest:xt,alphaHash:ft,combine:M.combine,mapUv:_e&&x(M.map.channel),aoMapUv:D&&x(M.aoMap.channel),lightMapUv:Lt&&x(M.lightMap.channel),bumpMapUv:vt&&x(M.bumpMap.channel),normalMapUv:Mt&&x(M.normalMap.channel),displacementMapUv:at&&x(M.displacementMap.channel),emissiveMapUv:Pt&&x(M.emissiveMap.channel),metalnessMapUv:dt&&x(M.metalnessMap.channel),roughnessMapUv:B&&x(M.roughnessMap.channel),anisotropyMapUv:ut&&x(M.anisotropyMap.channel),clearcoatMapUv:bt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:St&&x(M.sheenRoughnessMap.channel),specularMapUv:ne&&x(M.specularMap.channel),specularColorMapUv:$t&&x(M.specularColorMap.channel),specularIntensityMapUv:ve&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:ht&&x(M.thicknessMap.channel),alphaMapUv:et&&x(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Mt||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!W.attributes.uv&&(_e||et),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Gt,skinning:T.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:gt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ge,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&ae.getTransfer(M.map.colorSpace)===me,decodeVideoTextureEmissive:Pt&&M.emissiveMap.isVideoTexture===!0&&ae.getTransfer(M.emissiveMap.colorSpace)===me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Je,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Xt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&M.extensions.multiDraw===!0||Zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let _ in M.defines)y.push(_),y.push(M.defines[_]);return M.isRawShaderMaterial===!1&&(w(y,M),b(y,M),y.push(r.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let y=g[M.type],_;if(y){let S=Dn[y];_=Xf.clone(S.uniforms)}else _=M.uniforms;return _}function L(M,y){let _;for(let S=0,T=h.length;S<T;S++){let I=h[S];if(I.cacheKey===y){_=I,++_.usedTimes;break}}return _===void 0&&(_=new jg(r,y,M,s),h.push(_)),_}function C(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function P(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:R}}function nM(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function iM(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Zh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function $h(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||iM),n.length>1&&n.sort(d||Zh),i.length>1&&i.sort(d||Zh)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function sM(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new $h,r.set(n,[o])):i>=s.length?(o=new $h,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function rM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new It};break;case"SpotLight":e={position:new U,direction:new U,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function oM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var aM=0;function lM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function cM(r){let t=new rM,e=oM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,s=new te,o=new te;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,w=0,b=0,v=0,L=0,C=0,P=0;c.sort(lM);for(let M=0,y=c.length;M<y;M++){let _=c[M],S=_.color,T=_.intensity,I=_.distance,W=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)h+=S.r*T,u+=S.g*T,d+=S.b*T;else if(_.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(_.sh.coefficients[G],T);P++}else if(_.isDirectionalLight){let G=t.get(_);if(G.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let O=_.shadow,N=e.get(_);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=_.shadow.matrix,w++}n.directional[f]=G,f++}else if(_.isSpotLight){let G=t.get(_);G.position.setFromMatrixPosition(_.matrixWorld),G.color.copy(S).multiplyScalar(T),G.distance=I,G.coneCos=Math.cos(_.angle),G.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),G.decay=_.decay,n.spot[x]=G;let O=_.shadow;if(_.map&&(n.spotLightMap[L]=_.map,L++,O.updateMatrices(_),_.castShadow&&C++),n.spotLightMatrix[x]=O.matrix,_.castShadow){let N=e.get(_);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=W,v++}x++}else if(_.isRectAreaLight){let G=t.get(_);G.color.copy(S).multiplyScalar(T),G.halfWidth.set(_.width*.5,0,0),G.halfHeight.set(0,_.height*.5,0),n.rectArea[m]=G,m++}else if(_.isPointLight){let G=t.get(_);if(G.color.copy(_.color).multiplyScalar(_.intensity),G.distance=_.distance,G.decay=_.decay,_.castShadow){let O=_.shadow,N=e.get(_);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,N.shadowCameraNear=O.camera.near,N.shadowCameraFar=O.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=_.shadow.matrix,b++}n.point[g]=G,g++}else if(_.isHemisphereLight){let G=t.get(_);G.skyColor.copy(_.color).multiplyScalar(T),G.groundColor.copy(_.groundColor).multiplyScalar(T),n.hemi[p]=G,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==v||R.numSpotMaps!==L||R.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=v,R.numSpotMaps=L,R.numLightProbes=P,n.version=aM++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let b=c[p];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Jh(r){let t=new cM(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function hM(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Jh(r),t.set(i,[a])):s>=o.length?(a=new Jh(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dl=class extends On{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends On{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},uM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dM=`uniform sampler2D shadow_pass;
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
}`;function fM(r,t,e){let n=new fr,i=new kt,s=new kt,o=new Me,a=new Dl({depthPacking:xf}),l=new Ul,c={},h=e.maxTextureSize,u={[wi]:sn,[sn]:wi,[Je]:Je},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:uM,fragmentShader:dM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Te;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new mt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let p=this.type;this.render=function(C,P,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let M=r.getRenderTarget(),y=r.getActiveCubeFace(),_=r.getActiveMipmapLevel(),S=r.state;S.setBlending(_i),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let T=p!==Qn&&this.type===Qn,I=p===Qn&&this.type!==Qn;for(let W=0,G=C.length;W<G;W++){let O=C[W],N=O.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let Z=N.getFrameExtents();if(i.multiply(Z),s.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,N.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,N.mapSize.y=s.y)),N.map===null||T===!0||I===!0){let it=this.type!==Qn?{minFilter:Mn,magFilter:Mn}:{};N.map!==null&&N.map.dispose(),N.map=new ii(i.x,i.y,it),N.map.texture.name=O.name+".shadowMap",N.camera.updateProjectionMatrix()}r.setRenderTarget(N.map),r.clear();let j=N.getViewportCount();for(let it=0;it<j;it++){let gt=N.getViewport(it);o.set(s.x*gt.x,s.y*gt.y,s.x*gt.z,s.y*gt.w),S.viewport(o),N.updateMatrices(O,it),n=N.getFrustum(),v(P,R,N.camera,O,this.type)}N.isPointLightShadow!==!0&&this.type===Qn&&w(N,R),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,y,_)};function w(C,P){let R=t.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ii(i.x,i.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,r.setRenderTarget(C.mapPass),r.clear(),r.renderBufferDirect(P,null,R,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,r.setRenderTarget(C.map),r.clear(),r.renderBufferDirect(P,null,R,f,x,null)}function b(C,P,R,M){let y=null,_=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(_!==void 0)y=_;else if(y=R.isPointLight===!0?l:a,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let S=y.uuid,T=P.uuid,I=c[S];I===void 0&&(I={},c[S]=I);let W=I[T];W===void 0&&(W=y.clone(),I[T]=W,P.addEventListener("dispose",L)),y=W}if(y.visible=P.visible,y.wireframe=P.wireframe,M===Qn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let S=r.properties.get(y);S.light=R}return y}function v(C,P,R,M,y){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Qn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let T=t.update(C),I=C.material;if(Array.isArray(I)){let W=T.groups;for(let G=0,O=W.length;G<O;G++){let N=W[G],Z=I[N.materialIndex];if(Z&&Z.visible){let j=b(C,Z,M,y);C.onBeforeShadow(r,C,P,R,T,j,N),r.renderBufferDirect(R,null,T,j,C,N),C.onAfterShadow(r,C,P,R,T,j,N)}}}else if(I.visible){let W=b(C,I,M,y);C.onBeforeShadow(r,C,P,R,T,W,null),r.renderBufferDirect(R,null,T,W,C,null),C.onAfterShadow(r,C,P,R,T,W,null)}}let S=C.children;for(let T=0,I=S.length;T<I;T++)v(S[T],P,R,M,y)}function L(C){C.target.removeEventListener("dispose",L);for(let R in c){let M=c[R],y=C.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var pM={[Oa]:za,[ka]:Xa,[Ha]:qa,[Ts]:Va,[za]:Oa,[Xa]:ka,[qa]:Ha,[Va]:Ts};function mM(r,t){function e(){let F=!1,ht=new Me,$=null,et=new Me(0,0,0,0);return{setMask:function(xt){$!==xt&&!F&&(r.colorMask(xt,xt,xt,xt),$=xt)},setLocked:function(xt){F=xt},setClear:function(xt,ft,Xt,Ge,je){je===!0&&(xt*=Ge,ft*=Ge,Xt*=Ge),ht.set(xt,ft,Xt,Ge),et.equals(ht)===!1&&(r.clearColor(xt,ft,Xt,Ge),et.copy(ht))},reset:function(){F=!1,$=null,et.set(-1,0,0,0)}}}function n(){let F=!1,ht=!1,$=null,et=null,xt=null;return{setReversed:function(ft){if(ht!==ft){let Xt=t.get("EXT_clip_control");ht?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Ge=xt;xt=null,this.setClear(Ge)}ht=ft},getReversed:function(){return ht},setTest:function(ft){ft?ct(r.DEPTH_TEST):Gt(r.DEPTH_TEST)},setMask:function(ft){$!==ft&&!F&&(r.depthMask(ft),$=ft)},setFunc:function(ft){if(ht&&(ft=pM[ft]),et!==ft){switch(ft){case Oa:r.depthFunc(r.NEVER);break;case za:r.depthFunc(r.ALWAYS);break;case ka:r.depthFunc(r.LESS);break;case Ts:r.depthFunc(r.LEQUAL);break;case Ha:r.depthFunc(r.EQUAL);break;case Va:r.depthFunc(r.GEQUAL);break;case Xa:r.depthFunc(r.GREATER);break;case qa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}et=ft}},setLocked:function(ft){F=ft},setClear:function(ft){xt!==ft&&(ht&&(ft=1-ft),r.clearDepth(ft),xt=ft)},reset:function(){F=!1,$=null,et=null,xt=null,ht=!1}}}function i(){let F=!1,ht=null,$=null,et=null,xt=null,ft=null,Xt=null,Ge=null,je=null;return{setTest:function(de){F||(de?ct(r.STENCIL_TEST):Gt(r.STENCIL_TEST))},setMask:function(de){ht!==de&&!F&&(r.stencilMask(de),ht=de)},setFunc:function(de,Tn,Hn){($!==de||et!==Tn||xt!==Hn)&&(r.stencilFunc(de,Tn,Hn),$=de,et=Tn,xt=Hn)},setOp:function(de,Tn,Hn){(ft!==de||Xt!==Tn||Ge!==Hn)&&(r.stencilOp(de,Tn,Hn),ft=de,Xt=Tn,Ge=Hn)},setLocked:function(de){F=de},setClear:function(de){je!==de&&(r.clearStencil(de),je=de)},reset:function(){F=!1,ht=null,$=null,et=null,xt=null,ft=null,Xt=null,Ge=null,je=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,b=null,v=null,L=null,C=null,P=new It(0,0,0),R=0,M=!1,y=null,_=null,S=null,T=null,I=null,W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,O=0,N=r.getParameter(r.VERSION);N.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(N)[1]),G=O>=1):N.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),G=O>=2);let Z=null,j={},it=r.getParameter(r.SCISSOR_BOX),gt=r.getParameter(r.VIEWPORT),Wt=new Me().fromArray(it),J=new Me().fromArray(gt);function rt(F,ht,$,et){let xt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(F,ft),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Xt=0;Xt<$;Xt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ht,0,r.RGBA,1,1,et,0,r.RGBA,r.UNSIGNED_BYTE,xt):r.texImage2D(ht+Xt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xt);return ft}let Et={};Et[r.TEXTURE_2D]=rt(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=rt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=rt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=rt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(r.DEPTH_TEST),o.setFunc(Ts),vt(!1),Mt(th),ct(r.CULL_FACE),D(_i);function ct(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Gt(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function Nt(F,ht){return u[F]!==ht?(r.bindFramebuffer(F,ht),u[F]=ht,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ht),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ht),!0):!1}function Zt(F,ht){let $=f,et=!1;if(F){$=d.get(ht),$===void 0&&($=[],d.set(ht,$));let xt=F.textures;if($.length!==xt.length||$[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,Xt=xt.length;ft<Xt;ft++)$[ft]=r.COLOR_ATTACHMENT0+ft;$.length=xt.length,et=!0}}else $[0]!==r.BACK&&($[0]=r.BACK,et=!0);et&&r.drawBuffers($)}function _e(F){return g!==F?(r.useProgram(F),g=F,!0):!1}let X={[ki]:r.FUNC_ADD,[Vd]:r.FUNC_SUBTRACT,[Xd]:r.FUNC_REVERSE_SUBTRACT};X[qd]=r.MIN,X[Yd]=r.MAX;let nt={[Zd]:r.ZERO,[$d]:r.ONE,[Jd]:r.SRC_COLOR,[Na]:r.SRC_ALPHA,[nf]:r.SRC_ALPHA_SATURATE,[tf]:r.DST_COLOR,[Qd]:r.DST_ALPHA,[Kd]:r.ONE_MINUS_SRC_COLOR,[Fa]:r.ONE_MINUS_SRC_ALPHA,[ef]:r.ONE_MINUS_DST_COLOR,[jd]:r.ONE_MINUS_DST_ALPHA,[sf]:r.CONSTANT_COLOR,[rf]:r.ONE_MINUS_CONSTANT_COLOR,[of]:r.CONSTANT_ALPHA,[af]:r.ONE_MINUS_CONSTANT_ALPHA};function D(F,ht,$,et,xt,ft,Xt,Ge,je,de){if(F===_i){x===!0&&(Gt(r.BLEND),x=!1);return}if(x===!1&&(ct(r.BLEND),x=!0),F!==Hd){if(F!==m||de!==M){if((p!==ki||v!==ki)&&(r.blendEquation(r.FUNC_ADD),p=ki,v=ki),de)switch(F){case bs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ue:r.blendFunc(r.ONE,r.ONE);break;case eh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case nh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case bs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ue:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case eh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case nh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,b=null,L=null,C=null,P.set(0,0,0),R=0,m=F,M=de}return}xt=xt||ht,ft=ft||$,Xt=Xt||et,(ht!==p||xt!==v)&&(r.blendEquationSeparate(X[ht],X[xt]),p=ht,v=xt),($!==w||et!==b||ft!==L||Xt!==C)&&(r.blendFuncSeparate(nt[$],nt[et],nt[ft],nt[Xt]),w=$,b=et,L=ft,C=Xt),(Ge.equals(P)===!1||je!==R)&&(r.blendColor(Ge.r,Ge.g,Ge.b,je),P.copy(Ge),R=je),m=F,M=!1}function Lt(F,ht){F.side===Je?Gt(r.CULL_FACE):ct(r.CULL_FACE);let $=F.side===sn;ht&&($=!$),vt($),F.blending===bs&&F.transparent===!1?D(_i):D(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):Gt(r.SAMPLE_ALPHA_TO_COVERAGE)}function vt(F){y!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),y=F)}function Mt(F){F!==Od?(ct(r.CULL_FACE),F!==_&&(F===th?r.cullFace(r.BACK):F===zd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Gt(r.CULL_FACE),_=F}function at(F){F!==S&&(G&&r.lineWidth(F),S=F)}function Pt(F,ht,$){F?(ct(r.POLYGON_OFFSET_FILL),(T!==ht||I!==$)&&(r.polygonOffset(ht,$),T=ht,I=$)):Gt(r.POLYGON_OFFSET_FILL)}function dt(F){F?ct(r.SCISSOR_TEST):Gt(r.SCISSOR_TEST)}function B(F){F===void 0&&(F=r.TEXTURE0+W-1),Z!==F&&(r.activeTexture(F),Z=F)}function E(F,ht,$){$===void 0&&(Z===null?$=r.TEXTURE0+W-1:$=Z);let et=j[$];et===void 0&&(et={type:void 0,texture:void 0},j[$]=et),(et.type!==F||et.texture!==ht)&&(Z!==$&&(r.activeTexture($),Z=$),r.bindTexture(F,ht||Et[F]),et.type=F,et.texture=ht)}function H(){let F=j[Z];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(){try{r.texSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{r.texStorage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{r.texStorage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(F){Wt.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Wt.copy(F))}function St(F){J.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),J.copy(F))}function ne(F,ht){let $=c.get(ht);$===void 0&&($=new WeakMap,c.set(ht,$));let et=$.get(F);et===void 0&&(et=r.getUniformBlockIndex(ht,F.name),$.set(F,et))}function $t(F,ht){let et=c.get(ht).get(F);l.get(ht)!==et&&(r.uniformBlockBinding(ht,et,F.__bindingPointIndex),l.set(ht,et))}function ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Z=null,j={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,b=null,v=null,L=null,C=null,P=new It(0,0,0),R=0,M=!1,y=null,_=null,S=null,T=null,I=null,Wt.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ct,disable:Gt,bindFramebuffer:Nt,drawBuffers:Zt,useProgram:_e,setBlending:D,setMaterial:Lt,setFlipSided:vt,setCullFace:Mt,setLineWidth:at,setPolygonOffset:Pt,setScissorTest:dt,activeTexture:B,bindTexture:E,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:tt,texImage2D:wt,texImage3D:Dt,updateUBOMapping:ne,uniformBlockBinding:$t,texStorage2D:oe,texStorage3D:st,texSubImage2D:K,texSubImage3D:Bt,compressedTexSubImage2D:ut,compressedTexSubImage3D:bt,scissor:Ot,viewport:St,reset:ve}}function Kh(r,t,e,n){let i=gM(n);switch(e){case pu:return r*t;case gu:return r*t;case Mu:return r*t*2;case oc:return r*t/i.components*i.byteLength;case ac:return r*t/i.components*i.byteLength;case xu:return r*t*2/i.components*i.byteLength;case lc:return r*t*2/i.components*i.byteLength;case mu:return r*t*3/i.components*i.byteLength;case Pn:return r*t*4/i.components*i.byteLength;case cc:return r*t*4/i.components*i.byteLength;case oo:case ao:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case lo:case co:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ka:case ja:return Math.max(r,16)*Math.max(t,8)/4;case Ja:case Qa:return Math.max(r,8)*Math.max(t,8)/2;case tl:case el:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case nl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ho:case Ml:case xl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case yu:case yl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case _l:case vl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gM(r){switch(r){case ni:case uu:return{byteLength:1,components:1};case ur:case du:case yr:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case qi:case ic:case Fn:return{byteLength:4,components:1};case fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function MM(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,E){return f?new OffscreenCanvas(B,E):po("canvas")}function x(B,E,H){let Q=1,tt=dt(B);if((tt.width>H||tt.height>H)&&(Q=H/Math.max(tt.width,tt.height)),Q<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let K=Math.floor(Q*tt.width),Bt=Math.floor(Q*tt.height);u===void 0&&(u=g(K,Bt));let ut=E?g(K,Bt):u;return ut.width=K,ut.height=Bt,ut.getContext("2d").drawImage(B,0,0,K,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Bt+")."),ut}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),B;return B}function m(B){return B.generateMipmaps}function p(B){r.generateMipmap(B)}function w(B){return B.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?r.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(B,E,H,Q,tt=!1){if(B!==null){if(r[B]!==void 0)return r[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let K=E;if(E===r.RED&&(H===r.FLOAT&&(K=r.R32F),H===r.HALF_FLOAT&&(K=r.R16F),H===r.UNSIGNED_BYTE&&(K=r.R8)),E===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.R8UI),H===r.UNSIGNED_SHORT&&(K=r.R16UI),H===r.UNSIGNED_INT&&(K=r.R32UI),H===r.BYTE&&(K=r.R8I),H===r.SHORT&&(K=r.R16I),H===r.INT&&(K=r.R32I)),E===r.RG&&(H===r.FLOAT&&(K=r.RG32F),H===r.HALF_FLOAT&&(K=r.RG16F),H===r.UNSIGNED_BYTE&&(K=r.RG8)),E===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.RG8UI),H===r.UNSIGNED_SHORT&&(K=r.RG16UI),H===r.UNSIGNED_INT&&(K=r.RG32UI),H===r.BYTE&&(K=r.RG8I),H===r.SHORT&&(K=r.RG16I),H===r.INT&&(K=r.RG32I)),E===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.RGB8UI),H===r.UNSIGNED_SHORT&&(K=r.RGB16UI),H===r.UNSIGNED_INT&&(K=r.RGB32UI),H===r.BYTE&&(K=r.RGB8I),H===r.SHORT&&(K=r.RGB16I),H===r.INT&&(K=r.RGB32I)),E===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),H===r.UNSIGNED_INT&&(K=r.RGBA32UI),H===r.BYTE&&(K=r.RGBA8I),H===r.SHORT&&(K=r.RGBA16I),H===r.INT&&(K=r.RGBA32I)),E===r.RGB&&H===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),E===r.RGBA){let Bt=tt?Fo:ae.getTransfer(Q);H===r.FLOAT&&(K=r.RGBA32F),H===r.HALF_FLOAT&&(K=r.RGBA16F),H===r.UNSIGNED_BYTE&&(K=Bt===me?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(B,E){let H;return B?E===null||E===qi||E===Bs?H=r.DEPTH24_STENCIL8:E===Fn?H=r.DEPTH32F_STENCIL8:E===ur&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qi||E===Bs?H=r.DEPTH_COMPONENT24:E===Fn?H=r.DEPTH_COMPONENT32F:E===ur&&(H=r.DEPTH_COMPONENT16),H}function L(B,E){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==Mn&&B.minFilter!==Nn?Math.log2(Math.max(E.width,E.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?E.mipmaps.length:1}function C(B){let E=B.target;E.removeEventListener("dispose",C),R(E),E.isVideoTexture&&h.delete(E)}function P(B){let E=B.target;E.removeEventListener("dispose",P),y(E)}function R(B){let E=n.get(B);if(E.__webglInit===void 0)return;let H=B.source,Q=d.get(H);if(Q){let tt=Q[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(B),Object.keys(Q).length===0&&d.delete(H)}n.remove(B)}function M(B){let E=n.get(B);r.deleteTexture(E.__webglTexture);let H=B.source,Q=d.get(H);delete Q[E.__cacheKey],o.memory.textures--}function y(B){let E=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let tt=0;tt<E.__webglFramebuffer[Q].length;tt++)r.deleteFramebuffer(E.__webglFramebuffer[Q][tt]);else r.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)r.deleteFramebuffer(E.__webglFramebuffer[Q]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let H=B.textures;for(let Q=0,tt=H.length;Q<tt;Q++){let K=n.get(H[Q]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(H[Q])}n.remove(B)}let _=0;function S(){_=0}function T(){let B=_;return B>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),_+=1,B}function I(B){let E=[];return E.push(B.wrapS),E.push(B.wrapT),E.push(B.wrapR||0),E.push(B.magFilter),E.push(B.minFilter),E.push(B.anisotropy),E.push(B.internalFormat),E.push(B.format),E.push(B.type),E.push(B.generateMipmaps),E.push(B.premultiplyAlpha),E.push(B.flipY),E.push(B.unpackAlignment),E.push(B.colorSpace),E.join()}function W(B,E){let H=n.get(B);if(B.isVideoTexture&&at(B),B.isRenderTargetTexture===!1&&B.version>0&&H.__version!==B.version){let Q=B.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,B,E);return}}e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+E)}function G(B,E){let H=n.get(B);if(B.version>0&&H.__version!==B.version){J(H,B,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+E)}function O(B,E){let H=n.get(B);if(B.version>0&&H.__version!==B.version){J(H,B,E);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+E)}function N(B,E){let H=n.get(B);if(B.version>0&&H.__version!==B.version){rt(H,B,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+E)}let Z={[hr]:r.REPEAT,[Vi]:r.CLAMP_TO_EDGE,[$a]:r.MIRRORED_REPEAT},j={[Mn]:r.NEAREST,[gf]:r.NEAREST_MIPMAP_NEAREST,[Cr]:r.NEAREST_MIPMAP_LINEAR,[Nn]:r.LINEAR,[sa]:r.LINEAR_MIPMAP_NEAREST,[Xi]:r.LINEAR_MIPMAP_LINEAR},it={[_f]:r.NEVER,[Tf]:r.ALWAYS,[vf]:r.LESS,[vu]:r.LEQUAL,[bf]:r.EQUAL,[Ef]:r.GEQUAL,[wf]:r.GREATER,[Sf]:r.NOTEQUAL};function gt(B,E){if(E.type===Fn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Nn||E.magFilter===sa||E.magFilter===Cr||E.magFilter===Xi||E.minFilter===Nn||E.minFilter===sa||E.minFilter===Cr||E.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(B,r.TEXTURE_WRAP_S,Z[E.wrapS]),r.texParameteri(B,r.TEXTURE_WRAP_T,Z[E.wrapT]),(B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY)&&r.texParameteri(B,r.TEXTURE_WRAP_R,Z[E.wrapR]),r.texParameteri(B,r.TEXTURE_MAG_FILTER,j[E.magFilter]),r.texParameteri(B,r.TEXTURE_MIN_FILTER,j[E.minFilter]),E.compareFunction&&(r.texParameteri(B,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(B,r.TEXTURE_COMPARE_FUNC,it[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mn||E.minFilter!==Cr&&E.minFilter!==Xi||E.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");r.texParameterf(B,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Wt(B,E){let H=!1;B.__webglInit===void 0&&(B.__webglInit=!0,E.addEventListener("dispose",C));let Q=E.source,tt=d.get(Q);tt===void 0&&(tt={},d.set(Q,tt));let K=I(E);if(K!==B.__cacheKey){tt[K]===void 0&&(tt[K]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,H=!0),tt[K].usedTimes++;let Bt=tt[B.__cacheKey];Bt!==void 0&&(tt[B.__cacheKey].usedTimes--,Bt.usedTimes===0&&M(E)),B.__cacheKey=K,B.__webglTexture=tt[K].texture}return H}function J(B,E,H){let Q=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=r.TEXTURE_3D);let tt=Wt(B,E),K=E.source;e.bindTexture(Q,B.__webglTexture,r.TEXTURE0+H);let Bt=n.get(K);if(K.version!==Bt.__version||tt===!0){e.activeTexture(r.TEXTURE0+H);let ut=ae.getPrimaries(ae.workingColorSpace),bt=E.colorSpace===xi?null:ae.getPrimaries(E.colorSpace),oe=E.colorSpace===xi||ut===bt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let st=x(E.image,!1,i.maxTextureSize);st=Pt(E,st);let wt=s.convert(E.format,E.colorSpace),Dt=s.convert(E.type),Ot=b(E.internalFormat,wt,Dt,E.colorSpace,E.isVideoTexture);gt(Q,E);let St,ne=E.mipmaps,$t=E.isVideoTexture!==!0,ve=Bt.__version===void 0||tt===!0,F=K.dataReady,ht=L(E,st);if(E.isDepthTexture)Ot=v(E.format===Cs,E.type),ve&&($t?e.texStorage2D(r.TEXTURE_2D,1,Ot,st.width,st.height):e.texImage2D(r.TEXTURE_2D,0,Ot,st.width,st.height,0,wt,Dt,null));else if(E.isDataTexture)if(ne.length>0){$t&&ve&&e.texStorage2D(r.TEXTURE_2D,ht,Ot,ne[0].width,ne[0].height);for(let $=0,et=ne.length;$<et;$++)St=ne[$],$t?F&&e.texSubImage2D(r.TEXTURE_2D,$,0,0,St.width,St.height,wt,Dt,St.data):e.texImage2D(r.TEXTURE_2D,$,Ot,St.width,St.height,0,wt,Dt,St.data);E.generateMipmaps=!1}else $t?(ve&&e.texStorage2D(r.TEXTURE_2D,ht,Ot,st.width,st.height),F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,st.width,st.height,wt,Dt,st.data)):e.texImage2D(r.TEXTURE_2D,0,Ot,st.width,st.height,0,wt,Dt,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$t&&ve&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,Ot,ne[0].width,ne[0].height,st.depth);for(let $=0,et=ne.length;$<et;$++)if(St=ne[$],E.format!==Pn)if(wt!==null)if($t){if(F)if(E.layerUpdates.size>0){let xt=Kh(St.width,St.height,E.format,E.type);for(let ft of E.layerUpdates){let Xt=St.data.subarray(ft*xt/St.data.BYTES_PER_ELEMENT,(ft+1)*xt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,ft,St.width,St.height,1,wt,Xt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,0,St.width,St.height,st.depth,wt,St.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,$,Ot,St.width,St.height,st.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?F&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,0,St.width,St.height,st.depth,wt,Dt,St.data):e.texImage3D(r.TEXTURE_2D_ARRAY,$,Ot,St.width,St.height,st.depth,0,wt,Dt,St.data)}else{$t&&ve&&e.texStorage2D(r.TEXTURE_2D,ht,Ot,ne[0].width,ne[0].height);for(let $=0,et=ne.length;$<et;$++)St=ne[$],E.format!==Pn?wt!==null?$t?F&&e.compressedTexSubImage2D(r.TEXTURE_2D,$,0,0,St.width,St.height,wt,St.data):e.compressedTexImage2D(r.TEXTURE_2D,$,Ot,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?F&&e.texSubImage2D(r.TEXTURE_2D,$,0,0,St.width,St.height,wt,Dt,St.data):e.texImage2D(r.TEXTURE_2D,$,Ot,St.width,St.height,0,wt,Dt,St.data)}else if(E.isDataArrayTexture)if($t){if(ve&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,Ot,st.width,st.height,st.depth),F)if(E.layerUpdates.size>0){let $=Kh(st.width,st.height,E.format,E.type);for(let et of E.layerUpdates){let xt=st.data.subarray(et*$/st.data.BYTES_PER_ELEMENT,(et+1)*$/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,st.width,st.height,1,wt,Dt,xt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,wt,Dt,st.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ot,st.width,st.height,st.depth,0,wt,Dt,st.data);else if(E.isData3DTexture)$t?(ve&&e.texStorage3D(r.TEXTURE_3D,ht,Ot,st.width,st.height,st.depth),F&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,wt,Dt,st.data)):e.texImage3D(r.TEXTURE_3D,0,Ot,st.width,st.height,st.depth,0,wt,Dt,st.data);else if(E.isFramebufferTexture){if(ve)if($t)e.texStorage2D(r.TEXTURE_2D,ht,Ot,st.width,st.height);else{let $=st.width,et=st.height;for(let xt=0;xt<ht;xt++)e.texImage2D(r.TEXTURE_2D,xt,Ot,$,et,0,wt,Dt,null),$>>=1,et>>=1}}else if(ne.length>0){if($t&&ve){let $=dt(ne[0]);e.texStorage2D(r.TEXTURE_2D,ht,Ot,$.width,$.height)}for(let $=0,et=ne.length;$<et;$++)St=ne[$],$t?F&&e.texSubImage2D(r.TEXTURE_2D,$,0,0,wt,Dt,St):e.texImage2D(r.TEXTURE_2D,$,Ot,wt,Dt,St);E.generateMipmaps=!1}else if($t){if(ve){let $=dt(st);e.texStorage2D(r.TEXTURE_2D,ht,Ot,$.width,$.height)}F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,wt,Dt,st)}else e.texImage2D(r.TEXTURE_2D,0,Ot,wt,Dt,st);m(E)&&p(Q),Bt.__version=K.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function rt(B,E,H){if(E.image.length!==6)return;let Q=Wt(B,E),tt=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+H);let K=n.get(tt);if(tt.version!==K.__version||Q===!0){e.activeTexture(r.TEXTURE0+H);let Bt=ae.getPrimaries(ae.workingColorSpace),ut=E.colorSpace===xi?null:ae.getPrimaries(E.colorSpace),bt=E.colorSpace===xi||Bt===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let oe=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,wt=[];for(let et=0;et<6;et++)!oe&&!st?wt[et]=x(E.image[et],!0,i.maxCubemapSize):wt[et]=st?E.image[et].image:E.image[et],wt[et]=Pt(E,wt[et]);let Dt=wt[0],Ot=s.convert(E.format,E.colorSpace),St=s.convert(E.type),ne=b(E.internalFormat,Ot,St,E.colorSpace),$t=E.isVideoTexture!==!0,ve=K.__version===void 0||Q===!0,F=tt.dataReady,ht=L(E,Dt);gt(r.TEXTURE_CUBE_MAP,E);let $;if(oe){$t&&ve&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,ne,Dt.width,Dt.height);for(let et=0;et<6;et++){$=wt[et].mipmaps;for(let xt=0;xt<$.length;xt++){let ft=$[xt];E.format!==Pn?Ot!==null?$t?F&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,ft.width,ft.height,Ot,ft.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,ne,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,ft.width,ft.height,Ot,St,ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,ne,ft.width,ft.height,0,Ot,St,ft.data)}}}else{if($=E.mipmaps,$t&&ve){$.length>0&&ht++;let et=dt(wt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,ne,et.width,et.height)}for(let et=0;et<6;et++)if(st){$t?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,wt[et].width,wt[et].height,Ot,St,wt[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ne,wt[et].width,wt[et].height,0,Ot,St,wt[et].data);for(let xt=0;xt<$.length;xt++){let Xt=$[xt].image[et].image;$t?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,Xt.width,Xt.height,Ot,St,Xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,ne,Xt.width,Xt.height,0,Ot,St,Xt.data)}}else{$t?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ot,St,wt[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ne,Ot,St,wt[et]);for(let xt=0;xt<$.length;xt++){let ft=$[xt];$t?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,Ot,St,ft.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,ne,Ot,St,ft.image[et])}}}m(E)&&p(r.TEXTURE_CUBE_MAP),K.__version=tt.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function Et(B,E,H,Q,tt,K){let Bt=s.convert(H.format,H.colorSpace),ut=s.convert(H.type),bt=b(H.internalFormat,Bt,ut,H.colorSpace),oe=n.get(E),st=n.get(H);if(st.__renderTarget=E,!oe.__hasExternalTextures){let wt=Math.max(1,E.width>>K),Dt=Math.max(1,E.height>>K);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,bt,wt,Dt,E.depth,0,Bt,ut,null):e.texImage2D(tt,K,bt,wt,Dt,0,Bt,ut,null)}e.bindFramebuffer(r.FRAMEBUFFER,B),Mt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,tt,st.__webglTexture,0,vt(E)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,tt,st.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(B,E,H){if(r.bindRenderbuffer(r.RENDERBUFFER,B),E.depthBuffer){let Q=E.depthTexture,tt=Q&&Q.isDepthTexture?Q.type:null,K=v(E.stencilBuffer,tt),Bt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=vt(E);Mt(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut,K,E.width,E.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,K,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,K,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Bt,r.RENDERBUFFER,B)}else{let Q=E.textures;for(let tt=0;tt<Q.length;tt++){let K=Q[tt],Bt=s.convert(K.format,K.colorSpace),ut=s.convert(K.type),bt=b(K.internalFormat,Bt,ut,K.colorSpace),oe=vt(E);H&&Mt(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,oe,bt,E.width,E.height):Mt(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,oe,bt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,bt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Gt(B,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,B),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);let tt=Q.__webglTexture,K=vt(E);if(E.depthTexture.format===ws)Mt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(E.depthTexture.format===Cs)Mt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Nt(B){let E=n.get(B),H=B.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==B.depthTexture){let Q=B.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",tt)};Q.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=Q}if(B.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Gt(E.__webglFramebuffer,B)}else if(H){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=r.createRenderbuffer(),ct(E.__webglDepthbuffer[Q],B,!1);else{let tt=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),ct(E.__webglDepthbuffer,B,!1);else{let Q=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Zt(B,E,H){let Q=n.get(B);E!==void 0&&Et(Q.__webglFramebuffer,B,B.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Nt(B)}function _e(B){let E=B.texture,H=n.get(B),Q=n.get(E);B.addEventListener("dispose",P);let tt=B.textures,K=B.isWebGLCubeRenderTarget===!0,Bt=tt.length>1;if(Bt||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=E.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let bt=0;bt<E.mipmaps.length;bt++)H.__webglFramebuffer[ut][bt]=r.createFramebuffer()}else H.__webglFramebuffer[ut]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<E.mipmaps.length;ut++)H.__webglFramebuffer[ut]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(Bt)for(let ut=0,bt=tt.length;ut<bt;ut++){let oe=n.get(tt[ut]);oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture(),o.memory.textures++)}if(B.samples>0&&Mt(B)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ut=0;ut<tt.length;ut++){let bt=tt[ut];H.__webglColorRenderbuffer[ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[ut]);let oe=s.convert(bt.format,bt.colorSpace),st=s.convert(bt.type),wt=b(bt.internalFormat,oe,st,bt.colorSpace,B.isXRRenderTarget===!0),Dt=vt(B);r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,wt,B.width,B.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,H.__webglColorRenderbuffer[ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),B.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(H.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),gt(r.TEXTURE_CUBE_MAP,E);for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0)for(let bt=0;bt<E.mipmaps.length;bt++)Et(H.__webglFramebuffer[ut][bt],B,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,bt);else Et(H.__webglFramebuffer[ut],B,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(E)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let ut=0,bt=tt.length;ut<bt;ut++){let oe=tt[ut],st=n.get(oe);e.bindTexture(r.TEXTURE_2D,st.__webglTexture),gt(r.TEXTURE_2D,oe),Et(H.__webglFramebuffer,B,oe,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,0),m(oe)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ut=r.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ut=B.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,Q.__webglTexture),gt(ut,E),E.mipmaps&&E.mipmaps.length>0)for(let bt=0;bt<E.mipmaps.length;bt++)Et(H.__webglFramebuffer[bt],B,E,r.COLOR_ATTACHMENT0,ut,bt);else Et(H.__webglFramebuffer,B,E,r.COLOR_ATTACHMENT0,ut,0);m(E)&&p(ut),e.unbindTexture()}B.depthBuffer&&Nt(B)}function X(B){let E=B.textures;for(let H=0,Q=E.length;H<Q;H++){let tt=E[H];if(m(tt)){let K=w(B),Bt=n.get(tt).__webglTexture;e.bindTexture(K,Bt),p(K),e.unbindTexture()}}}let nt=[],D=[];function Lt(B){if(B.samples>0){if(Mt(B)===!1){let E=B.textures,H=B.width,Q=B.height,tt=r.COLOR_BUFFER_BIT,K=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Bt=n.get(B),ut=E.length>1;if(ut)for(let bt=0;bt<E.length;bt++)e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let bt=0;bt<E.length;bt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Bt.__webglColorRenderbuffer[bt]);let oe=n.get(E[bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,oe,0)}r.blitFramebuffer(0,0,H,Q,0,0,H,Q,tt,r.NEAREST),l===!0&&(nt.length=0,D.length=0,nt.push(r.COLOR_ATTACHMENT0+bt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(nt.push(K),D.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ut)for(let bt=0;bt<E.length;bt++){e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,Bt.__webglColorRenderbuffer[bt]);let oe=n.get(E[bt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,oe,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let E=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function vt(B){return Math.min(i.maxSamples,B.samples)}function Mt(B){let E=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function at(B){let E=o.render.frame;h.get(B)!==E&&(h.set(B,E),B.update())}function Pt(B,E){let H=B.colorSpace,Q=B.format,tt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||H!==Os&&H!==xi&&(ae.getTransfer(H)===me?(Q!==Pn||tt!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function dt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=S,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=O,this.setTextureCube=N,this.rebindTextures=Zt,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Mt}function xM(r,t){function e(n,i=xi){let s,o=ae.getTransfer(i);if(n===ni)return r.UNSIGNED_BYTE;if(n===sc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===fu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return r.BYTE;if(n===du)return r.SHORT;if(n===ur)return r.UNSIGNED_SHORT;if(n===ic)return r.INT;if(n===qi)return r.UNSIGNED_INT;if(n===Fn)return r.FLOAT;if(n===yr)return r.HALF_FLOAT;if(n===pu)return r.ALPHA;if(n===mu)return r.RGB;if(n===Pn)return r.RGBA;if(n===gu)return r.LUMINANCE;if(n===Mu)return r.LUMINANCE_ALPHA;if(n===ws)return r.DEPTH_COMPONENT;if(n===Cs)return r.DEPTH_STENCIL;if(n===oc)return r.RED;if(n===ac)return r.RED_INTEGER;if(n===xu)return r.RG;if(n===lc)return r.RG_INTEGER;if(n===cc)return r.RGBA_INTEGER;if(n===oo||n===ao||n===lo||n===co)if(o===me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Ka||n===Qa||n===ja)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ja)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===tl||n===el)return o===me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===il)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===Ml||n===xl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ho)return o===me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yu||n===yl||n===_l||n===vl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ho)return s.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Nl=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xe=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},yM={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yM)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_M=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vM=`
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

}`,Fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new fn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:_M,fragmentShader:vM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mt(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Si{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new Fl,m=e.getContextAttributes(),p=null,w=null,b=[],v=[],L=new kt,C=null,P=new $e;P.viewport=new Me;let R=new $e;R.viewport=new Me;let M=[P,R],y=new Nl,_=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let rt=b[J];return rt===void 0&&(rt=new cr,b[J]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(J){let rt=b[J];return rt===void 0&&(rt=new cr,b[J]=rt),rt.getGripSpace()},this.getHand=function(J){let rt=b[J];return rt===void 0&&(rt=new cr,b[J]=rt),rt.getHandSpace()};function T(J){let rt=v.indexOf(J.inputSource);if(rt===-1)return;let Et=b[rt];Et!==void 0&&(Et.update(J.inputSource,J.frame,c||o),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function I(){i.removeEventListener("select",T),i.removeEventListener("selectstart",T),i.removeEventListener("selectend",T),i.removeEventListener("squeeze",T),i.removeEventListener("squeezestart",T),i.removeEventListener("squeezeend",T),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",W);for(let J=0;J<b.length;J++){let rt=v[J];rt!==null&&(v[J]=null,b[J].disconnect(rt))}_=null,S=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,w=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",T),i.addEventListener("selectstart",T),i.addEventListener("selectend",T),i.addEventListener("squeeze",T),i.addEventListener("squeezestart",T),i.addEventListener("squeezeend",T),i.addEventListener("end",I),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){let rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new ii(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,Et=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?Cs:ws,Et=m.stencil?Bs:qi);let Gt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Gt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new ii(d.textureWidth,d.textureHeight,{format:Pn,type:ni,depthTexture:new So(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Wt.setContext(i),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(J){for(let rt=0;rt<J.removed.length;rt++){let Et=J.removed[rt],ct=v.indexOf(Et);ct>=0&&(v[ct]=null,b[ct].disconnect(Et))}for(let rt=0;rt<J.added.length;rt++){let Et=J.added[rt],ct=v.indexOf(Et);if(ct===-1){for(let Nt=0;Nt<b.length;Nt++)if(Nt>=v.length){v.push(Et),ct=Nt;break}else if(v[Nt]===null){v[Nt]=Et,ct=Nt;break}if(ct===-1)break}let Gt=b[ct];Gt&&Gt.connect(Et)}}let G=new U,O=new U;function N(J,rt,Et){G.setFromMatrixPosition(rt.matrixWorld),O.setFromMatrixPosition(Et.matrixWorld);let ct=G.distanceTo(O),Gt=rt.projectionMatrix.elements,Nt=Et.projectionMatrix.elements,Zt=Gt[14]/(Gt[10]-1),_e=Gt[14]/(Gt[10]+1),X=(Gt[9]+1)/Gt[5],nt=(Gt[9]-1)/Gt[5],D=(Gt[8]-1)/Gt[0],Lt=(Nt[8]+1)/Nt[0],vt=Zt*D,Mt=Zt*Lt,at=ct/(-D+Lt),Pt=at*-D;if(rt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Pt),J.translateZ(at),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Gt[10]===-1)J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let dt=Zt+at,B=_e+at,E=vt-Pt,H=Mt+(ct-Pt),Q=X*_e/B*dt,tt=nt*_e/B*dt;J.projectionMatrix.makePerspective(E,H,Q,tt,dt,B),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Z(J,rt){rt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(rt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let rt=J.near,Et=J.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(Et=x.depthFar)),y.near=R.near=P.near=rt,y.far=R.far=P.far=Et,(_!==y.near||S!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),_=y.near,S=y.far),P.layers.mask=J.layers.mask|2,R.layers.mask=J.layers.mask|4,y.layers.mask=P.layers.mask|R.layers.mask;let ct=J.parent,Gt=y.cameras;Z(y,ct);for(let Nt=0;Nt<Gt.length;Nt++)Z(Gt[Nt],ct);Gt.length===2?N(y,P,R):y.projectionMatrix.copy(P.projectionMatrix),j(J,y,ct)};function j(J,rt,Et){Et===null?J.matrix.copy(rt.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(rt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Sl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let it=null;function gt(J,rt){if(h=rt.getViewerPose(c||o),g=rt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let ct=!1;Et.length!==y.cameras.length&&(y.cameras.length=0,ct=!0);for(let Nt=0;Nt<Et.length;Nt++){let Zt=Et[Nt],_e=null;if(f!==null)_e=f.getViewport(Zt);else{let nt=u.getViewSubImage(d,Zt);_e=nt.viewport,Nt===0&&(t.setRenderTargetTextures(w,nt.colorTexture,d.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(w))}let X=M[Nt];X===void 0&&(X=new $e,X.layers.enable(Nt),X.viewport=new Me,M[Nt]=X),X.matrix.fromArray(Zt.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Zt.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(_e.x,_e.y,_e.width,_e.height),Nt===0&&(y.matrix.copy(X.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ct===!0&&y.cameras.push(X)}let Gt=i.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")){let Nt=u.getDepthInformation(Et[0]);Nt&&Nt.isValid&&Nt.texture&&x.init(t,Nt,i.renderState)}}for(let Et=0;Et<b.length;Et++){let ct=v[Et],Gt=b[Et];ct!==null&&Gt!==void 0&&Gt.update(ct,rt,c||o)}it&&it(J,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let Wt=new Eu;Wt.setAnimationLoop(gt),this.setAnimationLoop=function(J){it=J},this.dispose=function(){}}},Oi=new bn,bM=new te;function wM(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Su(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),b=w.envMap,v=w.envMapRotation;b&&(m.envMap.value=b,Oi.copy(v),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler(Oi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function SM(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let v=b.program;n.uniformBlockBinding(w,v)}function c(w,b){let v=i[w.id];v===void 0&&(g(w),v=h(w),i[w.id]=v,w.addEventListener("dispose",m));let L=b.program;n.updateUBOMapping(w,L);let C=t.render.frame;s[w.id]!==C&&(d(w),s[w.id]=C)}function h(w){let b=u();w.__bindingPointIndex=b;let v=r.createBuffer(),L=w.__size,C=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,L,C),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let b=i[w.id],v=w.uniforms,L=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let C=0,P=v.length;C<P;C++){let R=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,y=R.length;M<y;M++){let _=R[M];if(f(_,C,M,L)===!0){let S=_.__offset,T=Array.isArray(_.value)?_.value:[_.value],I=0;for(let W=0;W<T.length;W++){let G=T[W],O=x(G);typeof G=="number"||typeof G=="boolean"?(_.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,S+I,_.__data)):G.isMatrix3?(_.__data[0]=G.elements[0],_.__data[1]=G.elements[1],_.__data[2]=G.elements[2],_.__data[3]=0,_.__data[4]=G.elements[3],_.__data[5]=G.elements[4],_.__data[6]=G.elements[5],_.__data[7]=0,_.__data[8]=G.elements[6],_.__data[9]=G.elements[7],_.__data[10]=G.elements[8],_.__data[11]=0):(G.toArray(_.__data,I),I+=O.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,S,_.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(w,b,v,L){let C=w.value,P=b+"_"+v;if(L[P]===void 0)return typeof C=="number"||typeof C=="boolean"?L[P]=C:L[P]=C.clone(),!0;{let R=L[P];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return L[P]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function g(w){let b=w.uniforms,v=0,L=16;for(let P=0,R=b.length;P<R;P++){let M=Array.isArray(b[P])?b[P]:[b[P]];for(let y=0,_=M.length;y<_;y++){let S=M[y],T=Array.isArray(S.value)?S.value:[S.value];for(let I=0,W=T.length;I<W;I++){let G=T[I],O=x(G),N=v%L,Z=N%O.boundary,j=N+Z;v+=Z,j!==0&&L-j<O.storage&&(v+=L-j),S.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=v,v+=O.storage}}}let C=v%L;return C>0&&(v+=L-C),w.__size=v,w.__cache={},this}function x(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function p(){for(let w in i)r.deleteBuffer(i[w]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var Eo=class{constructor(t={}){let{canvas:e=Rf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=vi,this.toneMappingExposure=1;let v=this,L=!1,C=0,P=0,R=null,M=-1,y=null,_=new Me,S=new Me,T=null,I=new It(0),W=0,G=e.width,O=e.height,N=1,Z=null,j=null,it=new Me(0,0,G,O),gt=new Me(0,0,G,O),Wt=!1,J=new fr,rt=!1,Et=!1,ct=new te,Gt=new te,Nt=new U,Zt=new Me,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X=!1;function nt(){return R===null?N:1}let D=n;function Lt(A,z){return e.getContext(A,z)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),D===null){let z="webgl2";if(D=Lt(z,A),D===null)throw Lt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let vt,Mt,at,Pt,dt,B,E,H,Q,tt,K,Bt,ut,bt,oe,st,wt,Dt,Ot,St,ne,$t,ve,F;function ht(){vt=new Om(D),vt.init(),$t=new xM(D,vt),Mt=new Lm(D,vt,t,$t),at=new mM(D,vt),Mt.reverseDepthBuffer&&d&&at.buffers.depth.setReversed(!0),Pt=new Hm(D),dt=new nM,B=new MM(D,vt,at,dt,Mt,$t,Pt),E=new Dm(v),H=new Fm(v),Q=new Jf(D),ve=new Pm(D,Q),tt=new zm(D,Q,Pt,ve),K=new Xm(D,tt,Q,Pt),Ot=new Vm(D,Mt,B),st=new Wm(dt),Bt=new eM(v,E,H,vt,Mt,ve,st),ut=new wM(v,dt),bt=new sM,oe=new hM(vt),Dt=new Im(v,E,H,at,K,f,l),wt=new fM(v,K,Mt),F=new SM(D,Pt,Mt,at),St=new Gm(D,vt,Pt),ne=new km(D,vt,Pt),Pt.programs=Bt.programs,v.capabilities=Mt,v.extensions=vt,v.properties=dt,v.renderLists=bt,v.shadowMap=wt,v.state=at,v.info=Pt}ht();let $=new Ol(v,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(G,O,!1))},this.getSize=function(A){return A.set(G,O)},this.setSize=function(A,z,q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,O=z,e.width=Math.floor(A*N),e.height=Math.floor(z*N),q===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(G*N,O*N).floor()},this.setDrawingBufferSize=function(A,z,q){G=A,O=z,N=q,e.width=Math.floor(A*q),e.height=Math.floor(z*q),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(_)},this.getViewport=function(A){return A.copy(it)},this.setViewport=function(A,z,q,Y){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,z,q,Y),at.viewport(_.copy(it).multiplyScalar(N).round())},this.getScissor=function(A){return A.copy(gt)},this.setScissor=function(A,z,q,Y){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,z,q,Y),at.scissor(S.copy(gt).multiplyScalar(N).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(A){at.setScissorTest(Wt=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){j=A},this.getClearColor=function(A){return A.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(A=!0,z=!0,q=!0){let Y=0;if(A){let k=!1;if(R!==null){let ot=R.texture.format;k=ot===cc||ot===lc||ot===ac}if(k){let ot=R.texture.type,pt=ot===ni||ot===qi||ot===ur||ot===Bs||ot===sc||ot===rc,Tt=Dt.getClearColor(),At=Dt.getClearAlpha(),zt=Tt.r,qt=Tt.g,Rt=Tt.b;pt?(g[0]=zt,g[1]=qt,g[2]=Rt,g[3]=At,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=zt,x[1]=qt,x[2]=Rt,x[3]=At,D.clearBufferiv(D.COLOR,0,x))}else Y|=D.COLOR_BUFFER_BIT}z&&(Y|=D.DEPTH_BUFFER_BIT),q&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),bt.dispose(),oe.dispose(),dt.dispose(),E.dispose(),H.dispose(),K.dispose(),ve.dispose(),F.dispose(),Bt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Wc),$.removeEventListener("sessionend",Dc),Gi.stop()};function et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let A=Pt.autoReset,z=wt.enabled,q=wt.autoUpdate,Y=wt.needsUpdate,k=wt.type;ht(),Pt.autoReset=A,wt.enabled=z,wt.autoUpdate=q,wt.needsUpdate=Y,wt.type=k}function ft(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xt(A){let z=A.target;z.removeEventListener("dispose",Xt),Ge(z)}function Ge(A){je(A),dt.remove(A)}function je(A){let z=dt.get(A).programs;z!==void 0&&(z.forEach(function(q){Bt.releaseProgram(q)}),A.isShaderMaterial&&Bt.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,q,Y,k,ot){z===null&&(z=_e);let pt=k.isMesh&&k.matrixWorld.determinant()<0,Tt=Rd(A,z,q,Y,k);at.setMaterial(Y,pt);let At=q.index,zt=1;if(Y.wireframe===!0){if(At=tt.getWireframeAttribute(q),At===void 0)return;zt=2}let qt=q.drawRange,Rt=q.attributes.position,le=qt.start*zt,be=(qt.start+qt.count)*zt;ot!==null&&(le=Math.max(le,ot.start*zt),be=Math.min(be,(ot.start+ot.count)*zt)),At!==null?(le=Math.max(le,0),be=Math.min(be,At.count)):Rt!=null&&(le=Math.max(le,0),be=Math.min(be,Rt.count));let Se=be-le;if(Se<0||Se===1/0)return;ve.setup(k,Y,Tt,q,At);let un,he=St;if(At!==null&&(un=Q.get(At),he=ne,he.setIndex(un)),k.isMesh)Y.wireframe===!0?(at.setLineWidth(Y.wireframeLinewidth*nt()),he.setMode(D.LINES)):he.setMode(D.TRIANGLES);else if(k.isLine){let Ct=Y.linewidth;Ct===void 0&&(Ct=1),at.setLineWidth(Ct*nt()),k.isLineSegments?he.setMode(D.LINES):k.isLineLoop?he.setMode(D.LINE_LOOP):he.setMode(D.LINE_STRIP)}else k.isPoints?he.setMode(D.POINTS):k.isSprite&&he.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)he.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))he.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ct=k._multiDrawStarts,Vn=k._multiDrawCounts,ue=k._multiDrawCount,An=At?Q.get(At).bytesPerElement:1,ts=dt.get(Y).currentProgram.getUniforms();for(let pn=0;pn<ue;pn++)ts.setValue(D,"_gl_DrawID",pn),he.render(Ct[pn]/An,Vn[pn])}else if(k.isInstancedMesh)he.renderInstances(le,Se,k.count);else if(q.isInstancedBufferGeometry){let Ct=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Vn=Math.min(q.instanceCount,Ct);he.renderInstances(le,Se,Vn)}else he.render(le,Se)};function de(A,z,q){A.transparent===!0&&A.side===Je&&A.forceSinglePass===!1?(A.side=sn,A.needsUpdate=!0,Tr(A,z,q),A.side=wi,A.needsUpdate=!0,Tr(A,z,q),A.side=Je):Tr(A,z,q)}this.compile=function(A,z,q=null){q===null&&(q=A),p=oe.get(q),p.init(z),b.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),A!==q&&A.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Y=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ot=k.material;if(ot)if(Array.isArray(ot))for(let pt=0;pt<ot.length;pt++){let Tt=ot[pt];de(Tt,q,k),Y.add(Tt)}else de(ot,q,k),Y.add(ot)}),b.pop(),p=null,Y},this.compileAsync=function(A,z,q=null){let Y=this.compile(A,z,q);return new Promise(k=>{function ot(){if(Y.forEach(function(pt){dt.get(pt).currentProgram.isReady()&&Y.delete(pt)}),Y.size===0){k(A);return}setTimeout(ot,10)}vt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Tn=null;function Hn(A){Tn&&Tn(A)}function Wc(){Gi.stop()}function Dc(){Gi.start()}let Gi=new Eu;Gi.setAnimationLoop(Hn),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(A){Tn=A,$.setAnimationLoop(A),A===null?Gi.stop():Gi.start()},$.addEventListener("sessionstart",Wc),$.addEventListener("sessionend",Dc),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(z),z=$.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,z,R),p=oe.get(A,b.length),p.init(z),b.push(p),Gt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),J.setFromProjectionMatrix(Gt),Et=this.localClippingEnabled,rt=st.init(this.clippingPlanes,Et),m=bt.get(A,w.length),m.init(),w.push(m),$.enabled===!0&&$.isPresenting===!0){let ot=v.xr.getDepthSensingMesh();ot!==null&&ta(ot,z,-1/0,v.sortObjects)}ta(A,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Z,j),X=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,X&&Dt.addToRenderList(m,A),this.info.render.frame++,rt===!0&&st.beginShadows();let q=p.state.shadowsArray;wt.render(q,A,z),rt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){let ot=z.cameras;if(k.length>0)for(let pt=0,Tt=ot.length;pt<Tt;pt++){let At=ot[pt];Nc(Y,k,A,At)}X&&Dt.render(A);for(let pt=0,Tt=ot.length;pt<Tt;pt++){let At=ot[pt];Uc(m,A,At,At.viewport)}}else k.length>0&&Nc(Y,k,A,z),X&&Dt.render(A),Uc(m,A,z);R!==null&&(B.updateMultisampleRenderTarget(R),B.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,z),ve.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],rt===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ta(A,z,q,Y){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||J.intersectsSprite(A)){Y&&Zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Gt);let pt=K.update(A),Tt=A.material;Tt.visible&&m.push(A,pt,Tt,q,Zt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||J.intersectsObject(A))){let pt=K.update(A),Tt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Zt.copy(A.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Zt.copy(pt.boundingSphere.center)),Zt.applyMatrix4(A.matrixWorld).applyMatrix4(Gt)),Array.isArray(Tt)){let At=pt.groups;for(let zt=0,qt=At.length;zt<qt;zt++){let Rt=At[zt],le=Tt[Rt.materialIndex];le&&le.visible&&m.push(A,pt,le,q,Zt.z,Rt)}}else Tt.visible&&m.push(A,pt,Tt,q,Zt.z,null)}}let ot=A.children;for(let pt=0,Tt=ot.length;pt<Tt;pt++)ta(ot[pt],z,q,Y)}function Uc(A,z,q,Y){let k=A.opaque,ot=A.transmissive,pt=A.transparent;p.setupLightsView(q),rt===!0&&st.setGlobalState(v.clippingPlanes,q),Y&&at.viewport(_.copy(Y)),k.length>0&&Er(k,z,q),ot.length>0&&Er(ot,z,q),pt.length>0&&Er(pt,z,q),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Nc(A,z,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new ii(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?yr:ni,minFilter:Xi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ot=p.state.transmissionRenderTarget[Y.id],pt=Y.viewport||_;ot.setSize(pt.z,pt.w);let Tt=v.getRenderTarget();v.setRenderTarget(ot),v.getClearColor(I),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),X&&Dt.render(q);let At=v.toneMapping;v.toneMapping=vi;let zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),rt===!0&&st.setGlobalState(v.clippingPlanes,Y),Er(A,q,Y),B.updateMultisampleRenderTarget(ot),B.updateRenderTargetMipmap(ot),vt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Rt=0,le=z.length;Rt<le;Rt++){let be=z[Rt],Se=be.object,un=be.geometry,he=be.material,Ct=be.group;if(he.side===Je&&Se.layers.test(Y.layers)){let Vn=he.side;he.side=sn,he.needsUpdate=!0,Fc(Se,q,Y,un,he,Ct),he.side=Vn,he.needsUpdate=!0,qt=!0}}qt===!0&&(B.updateMultisampleRenderTarget(ot),B.updateRenderTargetMipmap(ot))}v.setRenderTarget(Tt),v.setClearColor(I,W),zt!==void 0&&(Y.viewport=zt),v.toneMapping=At}function Er(A,z,q){let Y=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ot=A.length;k<ot;k++){let pt=A[k],Tt=pt.object,At=pt.geometry,zt=Y===null?pt.material:Y,qt=pt.group;Tt.layers.test(q.layers)&&Fc(Tt,z,q,At,zt,qt)}}function Fc(A,z,q,Y,k,ot){A.onBeforeRender(v,z,q,Y,k,ot),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(v,z,q,Y,A,ot),k.transparent===!0&&k.side===Je&&k.forceSinglePass===!1?(k.side=sn,k.needsUpdate=!0,v.renderBufferDirect(q,z,Y,k,A,ot),k.side=wi,k.needsUpdate=!0,v.renderBufferDirect(q,z,Y,k,A,ot),k.side=Je):v.renderBufferDirect(q,z,Y,k,A,ot),A.onAfterRender(v,z,q,Y,k,ot)}function Tr(A,z,q){z.isScene!==!0&&(z=_e);let Y=dt.get(A),k=p.state.lights,ot=p.state.shadowsArray,pt=k.state.version,Tt=Bt.getParameters(A,k.state,ot,z,q),At=Bt.getProgramCacheKey(Tt),zt=Y.programs;Y.environment=A.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(A.isMeshStandardMaterial?H:E).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,zt===void 0&&(A.addEventListener("dispose",Xt),zt=new Map,Y.programs=zt);let qt=zt.get(At);if(qt!==void 0){if(Y.currentProgram===qt&&Y.lightsStateVersion===pt)return zc(A,Tt),qt}else Tt.uniforms=Bt.getUniforms(A),A.onBeforeCompile(Tt,v),qt=Bt.acquireProgram(Tt,At),zt.set(At,qt),Y.uniforms=Tt.uniforms;let Rt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Rt.clippingPlanes=st.uniform),zc(A,Tt),Y.needsLights=Cd(A),Y.lightsStateVersion=pt,Y.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.lightProbe.value=k.state.probe,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.directionalShadowMap.value=k.state.directionalShadowMap,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotShadowMap.value=k.state.spotShadowMap,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMap.value=k.state.pointShadowMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=qt,Y.uniformsList=null,qt}function Oc(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Es.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function zc(A,z){let q=dt.get(A);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Rd(A,z,q,Y,k){z.isScene!==!0&&(z=_e),B.resetTextureUnits();let ot=z.fog,pt=Y.isMeshStandardMaterial?z.environment:null,Tt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Os,At=(Y.isMeshStandardMaterial?H:E).get(Y.envMap||pt),zt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!q.morphAttributes.position,le=!!q.morphAttributes.normal,be=!!q.morphAttributes.color,Se=vi;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Se=v.toneMapping);let un=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,he=un!==void 0?un.length:0,Ct=dt.get(Y),Vn=p.state.lights;if(rt===!0&&(Et===!0||A!==y)){let yn=A===y&&Y.id===M;st.setState(Y,A,yn)}let ue=!1;Y.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Vn.state.version||Ct.outputColorSpace!==Tt||k.isBatchedMesh&&Ct.batching===!1||!k.isBatchedMesh&&Ct.batching===!0||k.isBatchedMesh&&Ct.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ct.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ct.instancing===!1||!k.isInstancedMesh&&Ct.instancing===!0||k.isSkinnedMesh&&Ct.skinning===!1||!k.isSkinnedMesh&&Ct.skinning===!0||k.isInstancedMesh&&Ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ct.instancingMorph===!1&&k.morphTexture!==null||Ct.envMap!==At||Y.fog===!0&&Ct.fog!==ot||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==zt||Ct.vertexTangents!==qt||Ct.morphTargets!==Rt||Ct.morphNormals!==le||Ct.morphColors!==be||Ct.toneMapping!==Se||Ct.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Ct.__version=Y.version);let An=Ct.currentProgram;ue===!0&&(An=Tr(Y,z,k));let ts=!1,pn=!1,Vs=!1,Ee=An.getUniforms(),Wn=Ct.uniforms;if(at.useProgram(An.program)&&(ts=!0,pn=!0,Vs=!0),Y.id!==M&&(M=Y.id,pn=!0),ts||y!==A){at.buffers.depth.getReversed()?(ct.copy(A.projectionMatrix),Cf(ct),If(ct),Ee.setValue(D,"projectionMatrix",ct)):Ee.setValue(D,"projectionMatrix",A.projectionMatrix),Ee.setValue(D,"viewMatrix",A.matrixWorldInverse);let li=Ee.map.cameraPosition;li!==void 0&&li.setValue(D,Nt.setFromMatrixPosition(A.matrixWorld)),Mt.logarithmicDepthBuffer&&Ee.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ee.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,pn=!0,Vs=!0)}if(k.isSkinnedMesh){Ee.setOptional(D,k,"bindMatrix"),Ee.setOptional(D,k,"bindMatrixInverse");let yn=k.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ee.setValue(D,"boneTexture",yn.boneTexture,B))}k.isBatchedMesh&&(Ee.setOptional(D,k,"batchingTexture"),Ee.setValue(D,"batchingTexture",k._matricesTexture,B),Ee.setOptional(D,k,"batchingIdTexture"),Ee.setValue(D,"batchingIdTexture",k._indirectTexture,B),Ee.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Ee.setValue(D,"batchingColorTexture",k._colorsTexture,B));let Xs=q.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0)&&Ot.update(k,q,An),(pn||Ct.receiveShadow!==k.receiveShadow)&&(Ct.receiveShadow=k.receiveShadow,Ee.setValue(D,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Wn.envMap.value=At,Wn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Wn.envMapIntensity.value=z.environmentIntensity),pn&&(Ee.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ct.needsLights&&Bd(Wn,Vs),ot&&Y.fog===!0&&ut.refreshFogUniforms(Wn,ot),ut.refreshMaterialUniforms(Wn,Y,N,O,p.state.transmissionRenderTarget[A.id]),Es.upload(D,Oc(Ct),Wn,B)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Es.upload(D,Oc(Ct),Wn,B),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ee.setValue(D,"center",k.center),Ee.setValue(D,"modelViewMatrix",k.modelViewMatrix),Ee.setValue(D,"normalMatrix",k.normalMatrix),Ee.setValue(D,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let yn=Y.uniformsGroups;for(let li=0,ci=yn.length;li<ci;li++){let kc=yn[li];F.update(kc,An),F.bind(kc,An)}}return An}function Bd(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Cd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,z,q){dt.get(A.texture).__webglTexture=z,dt.get(A.depthTexture).__webglTexture=q;let Y=dt.get(A);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,z){let q=dt.get(A);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,q=0){R=A,C=z,P=q;let Y=!0,k=null,ot=!1,pt=!1;if(A){let At=dt.get(A);if(At.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(At.__webglFramebuffer===void 0)B.setupRenderTarget(A);else if(At.__hasExternalTextures)B.rebindTextures(A,dt.get(A.texture).__webglTexture,dt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Rt=A.depthTexture;if(At.__boundDepthTexture!==Rt){if(Rt!==null&&dt.has(Rt)&&(A.width!==Rt.image.width||A.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(A)}}let zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(pt=!0);let qt=dt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[z])?k=qt[z][q]:k=qt[z],ot=!0):A.samples>0&&B.useMultisampledRTT(A)===!1?k=dt.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?k=qt[q]:k=qt,_.copy(A.viewport),S.copy(A.scissor),T=A.scissorTest}else _.copy(it).multiplyScalar(N).floor(),S.copy(gt).multiplyScalar(N).floor(),T=Wt;if(at.bindFramebuffer(D.FRAMEBUFFER,k)&&Y&&at.drawBuffers(A,k),at.viewport(_),at.scissor(S),at.setScissorTest(T),ot){let At=dt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,q)}else if(pt){let At=dt.get(A.texture),zt=z||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.__webglTexture,q||0,zt)}M=-1},this.readRenderTargetPixels=function(A,z,q,Y,k,ot,pt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&pt!==void 0&&(Tt=Tt[pt]),Tt){at.bindFramebuffer(D.FRAMEBUFFER,Tt);try{let At=A.texture,zt=At.format,qt=At.type;if(!Mt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-Y&&q>=0&&q<=A.height-k&&D.readPixels(z,q,Y,k,$t.convert(zt),$t.convert(qt),ot)}finally{let At=R!==null?dt.get(R).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(A,z,q,Y,k,ot,pt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&pt!==void 0&&(Tt=Tt[pt]),Tt){let At=A.texture,zt=At.format,qt=At.type;if(!Mt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=A.width-Y&&q>=0&&q<=A.height-k){at.bindFramebuffer(D.FRAMEBUFFER,Tt);let Rt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.bufferData(D.PIXEL_PACK_BUFFER,ot.byteLength,D.STREAM_READ),D.readPixels(z,q,Y,k,$t.convert(zt),$t.convert(qt),0);let le=R!==null?dt.get(R).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,le);let be=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Bf(D,be,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ot),D.deleteBuffer(Rt),D.deleteSync(be),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,z=null,q=0){A.isTexture!==!0&&(ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,A=arguments[1]);let Y=Math.pow(2,-q),k=Math.floor(A.image.width*Y),ot=Math.floor(A.image.height*Y),pt=z!==null?z.x:0,Tt=z!==null?z.y:0;B.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,pt,Tt,k,ot),at.unbindTexture()},this.copyTextureToTexture=function(A,z,q=null,Y=null,k=0){A.isTexture!==!0&&(ar("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1],z=arguments[2],k=arguments[3]||0,q=null);let ot,pt,Tt,At,zt,qt,Rt,le,be,Se=A.isCompressedTexture?A.mipmaps[k]:A.image;q!==null?(ot=q.max.x-q.min.x,pt=q.max.y-q.min.y,Tt=q.isBox3?q.max.z-q.min.z:1,At=q.min.x,zt=q.min.y,qt=q.isBox3?q.min.z:0):(ot=Se.width,pt=Se.height,Tt=Se.depth||1,At=0,zt=0,qt=0),Y!==null?(Rt=Y.x,le=Y.y,be=Y.z):(Rt=0,le=0,be=0);let un=$t.convert(z.format),he=$t.convert(z.type),Ct;z.isData3DTexture?(B.setTexture3D(z,0),Ct=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(B.setTexture2DArray(z,0),Ct=D.TEXTURE_2D_ARRAY):(B.setTexture2D(z,0),Ct=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);let Vn=D.getParameter(D.UNPACK_ROW_LENGTH),ue=D.getParameter(D.UNPACK_IMAGE_HEIGHT),An=D.getParameter(D.UNPACK_SKIP_PIXELS),ts=D.getParameter(D.UNPACK_SKIP_ROWS),pn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Se.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Se.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,At),D.pixelStorei(D.UNPACK_SKIP_ROWS,zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qt);let Vs=A.isDataArrayTexture||A.isData3DTexture,Ee=z.isDataArrayTexture||z.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Wn=dt.get(A),Xs=dt.get(z),yn=dt.get(Wn.__renderTarget),li=dt.get(Xs.__renderTarget);at.bindFramebuffer(D.READ_FRAMEBUFFER,yn.__webglFramebuffer),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let ci=0;ci<Tt;ci++)Vs&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.get(A).__webglTexture,k,qt+ci),A.isDepthTexture?(Ee&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.get(z).__webglTexture,k,be+ci),D.blitFramebuffer(At,zt,ot,pt,Rt,le,ot,pt,D.DEPTH_BUFFER_BIT,D.NEAREST)):Ee?D.copyTexSubImage3D(Ct,k,Rt,le,be+ci,At,zt,ot,pt):D.copyTexSubImage2D(Ct,k,Rt,le,be+ci,At,zt,ot,pt);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ee?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ct,k,Rt,le,be,ot,pt,Tt,un,he,Se.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(Ct,k,Rt,le,be,ot,pt,Tt,un,Se.data):D.texSubImage3D(Ct,k,Rt,le,be,ot,pt,Tt,un,he,Se):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,k,Rt,le,ot,pt,un,he,Se.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,k,Rt,le,Se.width,Se.height,un,Se.data):D.texSubImage2D(D.TEXTURE_2D,k,Rt,le,ot,pt,un,he,Se);D.pixelStorei(D.UNPACK_ROW_LENGTH,Vn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ue),D.pixelStorei(D.UNPACK_SKIP_PIXELS,An),D.pixelStorei(D.UNPACK_SKIP_ROWS,ts),D.pixelStorei(D.UNPACK_SKIP_IMAGES,pn),k===0&&z.generateMipmaps&&D.generateMipmap(Ct),at.unbindTexture()},this.copyTextureToTexture3D=function(A,z,q=null,Y=null,k=0){return A.isTexture!==!0&&(ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,A=arguments[2],z=arguments[3],k=arguments[4]||0),ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,z,q,Y,k)},this.initRenderTarget=function(A){dt.get(A).__webglFramebuffer===void 0&&B.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?B.setTextureCube(A,0):A.isData3DTexture?B.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?B.setTexture2DArray(A,0):B.setTexture2D(A,0),at.unbindTexture()},this.resetState=function(){C=0,P=0,R=null,at.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}},Ps=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var pr=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},To=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wl,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new U,mr=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rn=class extends On{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gs,tr=new U,Ms=new U,xs=new U,ys=new kt,er=new kt,Cu=new te,Kr=new U,nr=new U,Qr=new U,Qh=new kt,La=new kt,jh=new kt,cn=class extends Ne{constructor(t=new rn){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new To(e,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new mr(n,3,0,!1)),gs.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=gs,this.material=t,this.center=new kt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),Cu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-xs.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;jr(Kr.set(-.5,-.5,0),xs,o,Ms,i,s),jr(nr.set(.5,-.5,0),xs,o,Ms,i,s),jr(Qr.set(.5,.5,0),xs,o,Ms,i,s),Qh.set(0,0),La.set(1,0),jh.set(1,1);let a=t.ray.intersectTriangle(Kr,nr,Qr,!1,tr);if(a===null&&(jr(nr.set(-.5,.5,0),xs,o,Ms,i,s),La.set(0,1),a=t.ray.intersectTriangle(Kr,Qr,nr,!1,tr),a===null))return;let l=t.ray.origin.distanceTo(tr);l<t.near||l>t.far||e.push({distance:l,point:tr.clone(),uv:yi.getInterpolation(tr,Kr,nr,Qr,Qh,La,jh,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function jr(r,t,e,n,i,s){ys.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(er.x=s*ys.x-i*ys.y,er.y=i*ys.x+s*ys.y):er.copy(ys),r.copy(t),r.x+=er.x,r.y+=er.y,r.applyMatrix4(Cu)}var zl=class extends fn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Mn,h=Mn,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new te,tu=new te,to=[],eu=new si,EM=new te,ir=new mt,sr=new ri,kn=class extends mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,EM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),eu.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),sr.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),t.ray.intersectsSphere(sr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,_s),tu.multiplyMatrices(n,_s),ir.matrixWorld=tu,ir.raycast(t,to);for(let o=0,a=to.length;o<a;o++){let l=to[o];l.instanceId=s,l.object=this,e.push(l)}to.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zl(new Float32Array(i*this.count),i,this.count,oc,Fn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Mr=class extends On{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ao=new U,Ro=new U,nu=new te,rr=new dr,eo=new ri,Wa=new U,iu=new U,Bo=class extends Ne{constructor(t=new Te,e=new Mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ao.fromBufferAttribute(e,i-1),Ro.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ao.distanceTo(Ro);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(i),eo.radius+=s,t.ray.intersectsSphere(eo)===!1)return;nu.copy(i).invert(),rr.copy(t.ray).applyMatrix4(nu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),w=h.getX(x+1),b=no(this,t,rr,l,p,w);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=no(this,t,rr,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=no(this,t,rr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=no(this,t,rr,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function no(r,t,e,n,i,s){let o=r.geometry.attributes.position;if(Ao.fromBufferAttribute(o,i),Ro.fromBufferAttribute(o,s),e.distanceSqToSegment(Ao,Ro,Wa,iu)>n)return;Wa.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Wa);if(!(l<t.near||l>t.far))return{distance:l,point:iu.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var Ei=class extends On{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},su=new te,kl=new dr,io=new ri,so=new U,Gs=class extends Ne{constructor(t=new Te,e=new Ei){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(i),io.radius+=s,t.ray.intersectsSphere(io)===!1)return;su.copy(i).invert(),kl.copy(t.ray).applyMatrix4(su);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);so.fromBufferAttribute(u,m),ru(so,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)so.fromBufferAttribute(u,g),ru(so,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ru(r,t,e,n,i,s,o){let a=kl.distanceSqToPoint(r);if(a<e){let l=new U;kl.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Co=class extends fn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Io=class r extends Te{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new U,h=new kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pe=class r extends Te{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;w(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(f,2));function w(){let v=new U,L=new U,C=0,P=(e-t)/n;for(let R=0;R<=s;R++){let M=[],y=R/s,_=y*(e-t)+t;for(let S=0;S<=i;S++){let T=S/i,I=T*l+a,W=Math.sin(I),G=Math.cos(I);L.x=_*W,L.y=-y*n+m,L.z=_*G,u.push(L.x,L.y,L.z),v.set(W,P,G).normalize(),d.push(v.x,v.y,v.z),f.push(T,1-y),M.push(g++)}x.push(M)}for(let R=0;R<i;R++)for(let M=0;M<s;M++){let y=x[M][R],_=x[M+1][R],S=x[M+1][R+1],T=x[M][R+1];(t>0||M!==0)&&(h.push(y,_,T),C+=3),(e>0||M!==s-1)&&(h.push(_,S,T),C+=3)}c.addGroup(p,C,0),p+=C}function b(v){let L=g,C=new kt,P=new U,R=0,M=v===!0?t:e,y=v===!0?1:-1;for(let S=1;S<=i;S++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let _=g;for(let S=0;S<=i;S++){let I=S/i*l+a,W=Math.cos(I),G=Math.sin(I);P.x=M*G,P.y=m*y,P.z=M*W,u.push(P.x,P.y,P.z),d.push(0,y,0),C.x=W*.5+.5,C.y=G*.5*y+.5,f.push(C.x,C.y),g++}for(let S=0;S<i;S++){let T=L+S,I=_+S;v===!0?h.push(I,I+1,T):h.push(I+1,I,T),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xr=class r extends Pe{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Po=class r extends Te{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(s.slice(),3)),this.setAttribute("uv",new ie(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let b=new U,v=new U,L=new U;for(let C=0;C<e.length;C+=3)f(e[C+0],b),f(e[C+1],v),f(e[C+2],L),l(b,v,L,w)}function l(w,b,v,L){let C=L+1,P=[];for(let R=0;R<=C;R++){P[R]=[];let M=w.clone().lerp(v,R/C),y=b.clone().lerp(v,R/C),_=C-R;for(let S=0;S<=_;S++)S===0&&R===C?P[R][S]=M:P[R][S]=M.clone().lerp(y,S/_)}for(let R=0;R<C;R++)for(let M=0;M<2*(C-R)-1;M++){let y=Math.floor(M/2);M%2===0?(d(P[R][y+1]),d(P[R+1][y]),d(P[R][y])):(d(P[R][y+1]),d(P[R+1][y+1]),d(P[R+1][y]))}}function c(w){let b=new U;for(let v=0;v<s.length;v+=3)b.x=s[v+0],b.y=s[v+1],b.z=s[v+2],b.normalize().multiplyScalar(w),s[v+0]=b.x,s[v+1]=b.y,s[v+2]=b.z}function h(){let w=new U;for(let b=0;b<s.length;b+=3){w.x=s[b+0],w.y=s[b+1],w.z=s[b+2];let v=m(w)/2/Math.PI+.5,L=p(w)/Math.PI+.5;o.push(v,1-L)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){let b=o[w+0],v=o[w+2],L=o[w+4],C=Math.max(b,v,L),P=Math.min(b,v,L);C>.9&&P<.1&&(b<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),L<.2&&(o[w+4]+=1))}}function d(w){s.push(w.x,w.y,w.z)}function f(w,b){let v=w*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function g(){let w=new U,b=new U,v=new U,L=new U,C=new kt,P=new kt,R=new kt;for(let M=0,y=0;M<s.length;M+=9,y+=6){w.set(s[M+0],s[M+1],s[M+2]),b.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),C.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),R.set(o[y+4],o[y+5]),L.copy(w).add(b).add(v).divideScalar(3);let _=m(L);x(C,y+0,w,_),x(P,y+2,b,_),x(R,y+4,v,_)}}function x(w,b,v,L){L<0&&w.x===1&&(o[b]=w.x-1),v.x===0&&v.z===0&&(o[b]=L/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},Go=class r extends Po{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Lo=class r extends Po{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Wo=class r extends Te{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new U,g=new kt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let w=p+m,b=w,v=w+n+1,L=w+n+2,C=w+1;a.push(b,v,C),a.push(v,L,C)}}this.setIndex(a),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var wn=class r extends Te{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let w=[],b=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){let C=L/e;u.x=-t*Math.cos(i+C*s)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(i+C*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+v,1-b),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let b=h[p][w+1],v=h[p][w],L=h[p+1][w],C=h[p+1][w+1];(p!==0||o>0)&&f.push(b,v,C),(p!==n-1||l<Math.PI)&&f.push(v,L,C)}this.setIndex(f),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ls=class r extends Te{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let x=g/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,w=(i+1)*f+g;o.push(x,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ht=class extends On{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_u,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ro(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function TM(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Ws=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hl=class extends Ws{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:s=t,a=2*e-n;break;case rh:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=t,l=2*n-e;break;case rh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let L=0;L!==a;++L)s[L]=p*o[h+L]+w*o[c+L]+b*o[l+L]+v*o[u+L];return s}},Vl=class extends Ws{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Xl=class extends Ws{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ro(e,this.TimeBufferType),this.values=ro(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ro(t.times,Array),values:ro(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case uo:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&TM(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ra,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=bl;var Yi=class extends Gn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=uo;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Gn{};ql.prototype.ValueTypeName="color";var Yl=class extends Gn{};Yl.prototype.ValueTypeName="number";var Zl=class extends Ws{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(s,0,o,c-a,o,c,l);return s}},Do=class extends Gn{InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Gn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=uo;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Gn{};$l.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},AM=new Jl,Kl=class{constructor(t){this.manager=t!==void 0?t:AM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Us=class extends Ds{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Da=new te,ou=new U,au=new U,Uo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(ou),au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(au),e.updateMatrixWorld(),Da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var lu=new te,or=new U,Ua=new U,Ql=class extends Uo{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),or.setFromMatrixPosition(t.matrixWorld),n.position.copy(or),Ua.copy(n.position),Ua.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ua),n.updateMatrixWorld(),i.makeTranslation(-or.x,-or.y,-or.z),lu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lu)}},Ns=class extends Ds{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ql}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},jl=class extends Uo{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends Ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new jl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},$i=class extends Ds{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var uc="\\[\\]\\.:\\/",RM=new RegExp("["+uc+"]","g"),dc="[^"+uc+"]",BM="[^"+uc.replace("\\.","")+"]",CM=/((?:WC+[\/:])*)/.source.replace("WC",dc),IM=/(WCOD+)?/.source.replace("WCOD",BM),PM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),GM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),LM=new RegExp("^"+CM+IM+PM+GM+"$"),WM=["material","materials","bones","map"],tc=class{constructor(t,e,n){let i=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(RM,"")}static parseTrackName(t){let e=LM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);WM.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=tc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var fc=987654;function V(){return fc=fc*1664525+1013904223>>>0,fc/4294967296}function Be(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function Ce(r,t=!0){let e=new Co(r);return e.colorSpace=nn,t&&(e.wrapS=e.wrapT=hr),e.anisotropy=4,e}function Fe(r,t,e,n,i,s=!0){for(let o=0;o<n;o++){let a=s?0:255;r.fillStyle=`rgba(${a},${a},${a},${V()*i})`,r.fillRect(V()*t,V()*e,1+V()*2,1+V()*2)}}function Ae(r,t,e,n,i,s,o,a){for(let l=0;l<n;l++){let c=V()*t,h=V()*e,u=o+V()*(a-o),d=r.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,`rgba(${i},${s*(.4+V()*.6)})`),d.addColorStop(1,`rgba(${i},0)`),r.fillStyle=d,r.fillRect(c-u,h-u,u*2,u*2)}}function Ti(r,t="wall",e=1){let n=r.width,i=r.height,s=r.getContext("2d"),o=c=>Math.max(1,Math.round(c*e));for(let c=0;c<o(t==="wood"?4:7);c++){let h=V()*n,u=i*(.25+V()*.6),d=3+V()*10,f=s.createLinearGradient(0,0,0,u);f.addColorStop(0,"rgba(20,14,8,0.32)"),f.addColorStop(1,"rgba(20,14,8,0)"),s.fillStyle=f,s.fillRect(h,0,d,u)}let a=s.createLinearGradient(0,i*.65,0,i);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.28)"),s.fillStyle=a,s.fillRect(0,i*.65,n,i*.35),Ae(s,n,i,o(6),t==="wood"?"30,48,30":"36,52,34",.22,4,18);let l=t==="concrete"?5:t==="metal"?22:3;for(let c=0;c<o(l);c++){let h=V()*n,u=V()*i*.7,d=12+V()*i*.4,f=s.createLinearGradient(0,u,0,u+d);f.addColorStop(0,"rgba(140,62,18,0.5)"),f.addColorStop(1,"rgba(110,44,12,0)"),s.fillStyle=f,s.fillRect(h,u,2+V()*5,d),s.fillStyle="rgba(150,70,20,0.45)",s.beginPath(),s.arc(h+1,u,2+V()*3,0,7),s.fill()}t==="metal"&&Ae(s,n,i,o(14),"130,60,20",.4,4,14);for(let c=0;c<o(t==="concrete"?8:4);c++){s.strokeStyle=`rgba(8,6,4,${.4+V()*.3})`,s.lineWidth=1,s.beginPath();let h=V()*n,u=V()*i;s.moveTo(h,u);for(let d=0;d<6;d++)h+=(V()-.5)*16,u+=5+V()*14,s.lineTo(h,u),V()<.2&&(s.moveTo(h,u),s.lineTo(h+(V()-.5)*18,u+V()*10),s.moveTo(h,u));s.stroke()}if(t==="wall")for(let c=0;c<o(5);c++){let h=V()*n,u=V()*i;s.fillStyle=`rgba(${150+V()*50},${135+V()*40},${110+V()*40},0.14)`,s.beginPath(),s.moveTo(h,u);for(let d=0;d<6;d++)s.lineTo(h+Math.cos(d)*(4+V()*9),u+Math.sin(d)*(4+V()*9));s.fill()}if(t!=="wood"&&V()<.35)for(let c=0;c<1;c++){let h=V()*n,u=V()*i*.8,d=3+V()*7;s.fillStyle=`rgba(${70+V()*30},4,6,0.5)`,s.beginPath(),s.ellipse(h,u,d,d*.7,V()*3,0,7),s.fill(),s.fillRect(h-1,u,1.5+V(),8+V()*22);for(let f=0;f<5;f++)s.beginPath(),s.arc(h+(V()-.5)*d*4,u+(V()-.5)*d*3,.7+V()*1.4,0,7),s.fill()}return Fe(s,n,i,Math.round(n*i/22),.22,!0),r}function Iu(){let e=Be(128,512),n=e.getContext("2d");n.fillStyle="#5a3a32",n.fillRect(0,0,128,512);for(let s=0;s<128;s+=16)n.fillStyle=s%32===0?"rgba(150,110,70,0.22)":"rgba(20,8,8,0.12)",n.fillRect(s,0,8,512);for(let s=0;s<24;s++)for(let o=0;o<4;o++)n.fillStyle="rgba(170,130,70,0.18)",n.beginPath(),n.arc(8+o*32,40+s*14,2.5,0,7),n.fill();let i=512*.76;n.fillStyle="#2a1a12",n.fillRect(0,i,128,512-i);for(let s=0;s<128;s+=32)n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(s,i,2,512-i);n.fillStyle="#3d2a1c",n.fillRect(0,i-6,128,8),n.fillStyle="#1a0f0a",n.fillRect(0,i+2,128,2),n.fillStyle="#2d1f18",n.fillRect(0,0,128,22),n.fillStyle="#4b372a",n.fillRect(0,20,128,4),Ae(n,128,512,14,"10,6,4",.55,14,60),Ae(n,128,512,5,"40,70,40",.25,10,30);for(let s=0;s<2;s++){n.fillStyle="rgba(190,170,140,0.25)";let o=V()*128,a=40+V()*250;n.beginPath(),n.moveTo(o,a),n.lineTo(o+10+V()*16,a+6),n.lineTo(o+4,a+22+V()*16),n.closePath(),n.fill()}return Fe(n,128,512,900,.3),Ce(Ti(e,"wall",1))}function Sn(r="#4b3322",t=32){let i=Be(128,128),s=i.getContext("2d");s.fillStyle=r,s.fillRect(0,0,128,128);for(let o=0;o<128;o+=t){s.fillStyle=`rgba(0,0,0,${.18+V()*.18})`,s.fillRect(0,o,128,2),s.fillStyle=`rgba(255,220,170,${.02+V()*.06})`,s.fillRect(0,o+3,128,t-4);for(let a=0;a<6;a++){s.strokeStyle=`rgba(0,0,0,${.1+V()*.15})`,s.lineWidth=1;let l=o+4+V()*(t-8);s.beginPath(),s.moveTo(0,l),s.bezierCurveTo(128*.3,l+V()*3,128*.6,l-V()*3,128,l),s.stroke()}s.fillStyle="rgba(0,0,0,0.3)",s.fillRect(V()*128,o,1.5,t)}return Fe(s,128,128,400,.25),Ce(Ti(i,"wood",1))}function Pu(){let e=Be(128,32),n=e.getContext("2d");n.fillStyle="#6b4a2b",n.fillRect(0,0,128,32);for(let i=0;i<10;i++){n.strokeStyle=`rgba(30,15,5,${.25+V()*.3})`,n.lineWidth=1;let s=3+V()*26;n.beginPath(),n.moveTo(0,s),n.bezierCurveTo(128*.3,s+V()*4-2,128*.6,s+V()*4-2,128,s),n.stroke()}return n.fillStyle="rgba(0,0,0,0.5)",n.fillRect(0,0,128,2),n.fillRect(0,30,128,2),n.fillStyle="#222",n.beginPath(),n.arc(10,16,2,0,7),n.arc(118,16,2,0,7),n.fill(),Fe(n,128,32,120,.35),Ce(Ti(e,"wood",1))}function DM(){let e=Be(128,128),n=e.getContext("2d");n.fillStyle="#5a1018",n.fillRect(0,0,128,128),n.strokeStyle="rgba(190,140,60,0.35)",n.lineWidth=2;for(let i=0;i<2;i++)for(let s=0;s<2;s++){let o=32+i*64,a=32+s*64;n.beginPath(),n.moveTo(o,a-22),n.lineTo(o+22,a),n.lineTo(o,a+22),n.lineTo(o-22,a),n.closePath(),n.stroke(),n.beginPath(),n.arc(o,a,8,0,7),n.stroke()}return Fe(n,128,128,1500,.22),Fe(n,128,128,500,.08,!1),Ae(n,128,128,5,"10,0,0",.45,10,30),Ce(Ti(e,"wall",.8))}function UM(){let e=Be(128,128),n=e.getContext("2d");for(let i=0;i<2;i++)for(let s=0;s<2;s++)n.fillStyle=(i+s)%2?"#1c1815":"#b8ab92",n.fillRect(i*64,s*64,64,64);return n.strokeStyle="rgba(0,0,0,0.5)",n.lineWidth=2,n.strokeRect(1,1,62,62),n.strokeRect(65,1,62,62),n.strokeRect(1,65,62,62),n.strokeRect(65,65,62,62),Ae(n,128,128,8,"30,20,10",.5,10,40),Fe(n,128,128,900,.3),Ce(Ti(e,"concrete",.8))}function NM(){let e=Be(128,128),n=e.getContext("2d");return n.fillStyle="#4a4a48",n.fillRect(0,0,128,128),Ae(n,128,128,18,"15,15,15",.4,8,40),Ae(n,128,128,6,"90,90,86",.3,8,30),n.strokeStyle="rgba(0,0,0,0.5)",n.beginPath(),n.moveTo(0,20),n.lineTo(40,30),n.lineTo(70,22),n.lineTo(128,50),n.stroke(),Fe(n,128,128,1300,.3),Ce(Ti(e,"concrete",1.3))}function pc(){let e=Be(128,128),n=e.getContext("2d");n.fillStyle="#2a2420",n.fillRect(0,0,128,128),n.strokeStyle="rgba(0,0,0,0.5)",n.lineWidth=2;for(let i=0;i<128;i+=64)n.strokeRect(i,0,64,64),n.strokeRect(i,64,64,64);return Ae(n,128,128,12,"8,6,4",.55,10,45),Ae(n,128,128,4,"70,60,40",.25,10,25),Fe(n,128,128,600,.3),Ce(Ti(e,"wall",1.2))}function zo(){let e=Be(128,256),n=e.getContext("2d");n.fillStyle="#3b2a1c",n.fillRect(0,0,128,256);for(let i=0;i<128;i+=21)n.fillStyle=`rgba(0,0,0,${.3+V()*.2})`,n.fillRect(i,0,2,256),n.fillStyle=`rgba(255,210,150,${.04+V()*.05})`,n.fillRect(i+2,0,18,256);n.fillStyle="#1b1b1d",n.fillRect(0,28,128,16),n.fillRect(0,212,128,16),n.fillStyle="#5b5b60";for(let i=8;i<128;i+=24)n.beginPath(),n.arc(i,36,2.5,0,7),n.arc(i,220,2.5,0,7),n.fill();return n.save(),n.translate(128/2,256/2),n.rotate(-.55),n.fillStyle="#6d4c2d",n.fillRect(-120,-9,240,18),n.fillStyle="rgba(0,0,0,0.4)",n.fillRect(-120,-9,240,2),n.restore(),n.save(),n.translate(128/2,256/2),n.rotate(.55),n.fillStyle="#5e4125",n.fillRect(-120,-9,240,18),n.fillStyle="rgba(0,0,0,0.4)",n.fillRect(-120,-9,240,2),n.restore(),Ae(n,128,256,8,"10,5,0",.5,10,40),Fe(n,128,256,700,.3),Ce(Ti(e,"wood",1.2))}function mc(){let e=Be(128,128),n=e.getContext("2d");for(let i=0;i<128;i+=8){let s=n.createLinearGradient(i,0,i+8,0);s.addColorStop(0,"#2a0409"),s.addColorStop(.5,"#7a0f1c"),s.addColorStop(1,"#2a0409"),n.fillStyle=s,n.fillRect(i,0,8,128)}return Ae(n,128,128,8,"0,0,0",.5,10,40),Fe(n,128,128,500,.3),Ce(e)}function Gu(){let t=Be(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128);for(let n of[26,76]){let i=e.createRadialGradient(n+13,50,2,n+13,50,20);i.addColorStop(0,"rgba(8,2,2,0.95)"),i.addColorStop(1,"rgba(8,2,2,0)"),e.fillStyle=i,e.fillRect(n-8,28,42,44)}e.shadowColor="#ff9a00",e.shadowBlur=10,e.fillStyle="#e8d890",e.beginPath(),e.ellipse(39,50,8,5,0,0,7),e.ellipse(89,50,8,5,0,0,7),e.fill(),e.shadowBlur=0,e.fillStyle="#4a1a08",e.beginPath(),e.arc(40,50,2.6,0,7),e.arc(88,50,2.6,0,7),e.fill(),e.fillStyle="rgba(120,0,0,0.6)",e.fillRect(30,55,18,2),e.fillRect(80,55,18,2),e.fillStyle="rgba(20,6,6,0.6)",e.fillRect(60,70,3,6),e.fillRect(66,70,3,6),e.fillStyle="rgba(25,2,2,0.95)",e.beginPath(),e.moveTo(40,92),e.quadraticCurveTo(64,108,88,92),e.quadraticCurveTo(64,120,40,92),e.fill(),e.fillStyle="rgba(214,204,172,0.95)";for(let n=0;n<6;n++)e.fillRect(45+n*6.5,93+n%2*1,4,5+n%3);for(let n=0;n<5;n++)e.fillRect(48+n*7,106-Math.abs(n-2)*2,3,4);e.fillStyle="rgba(110,5,8,0.85)",e.fillRect(58,108,6,16),e.fillRect(72,106,3,10),e.strokeStyle="rgba(70,10,10,0.8)",e.lineWidth=2,e.beginPath(),e.moveTo(98,34),e.lineTo(104,74),e.stroke(),e.strokeStyle="rgba(40,10,10,0.7)",e.lineWidth=1;for(let n=0;n<6;n++)e.beginPath(),e.moveTo(98+n%2*6-3,40+n*6),e.lineTo(106-n%2*6,42+n*6),e.stroke();return Ce(t,!1)}function Lu(){let r=Be(64,64),t=r.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ce(r,!1)}function Wu(){let r=Be(128,128),t=r.getContext("2d");for(let n=0;n<9;n++){let i=30+V()*68,s=30+V()*68,o=26+V()*34,a=t.createRadialGradient(i,s,0,i,s,o);a.addColorStop(0,"rgba(255,255,255,0.3)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,0,128,128)}let e=t.createRadialGradient(64,64,20,64,64,64);return e.addColorStop(0,"rgba(0,0,0,0)"),e.addColorStop(1,"rgba(0,0,0,1)"),t.globalCompositeOperation="destination-out",t.fillStyle=e,t.fillRect(0,0,128,128),Ce(r,!1)}function Du(r,t){let n=r.W*16,i=r.H*16,s=Be(n,i),o=s.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,n,i);let a=Sn("#4a3220",32).image,l=DM().image,c=UM().image,h=NM().image,u=Sn("#6a4a2a",40).image,d=Sn("#3b2a1e",24).image,f={wood:a,carpet:l,tile:c,concrete:h,stage:u,plank:d};for(let x=0;x<r.H;x++)for(let m=0;m<r.W;m++){let p=r.g[x][m];if(p==="#"||p===" ")continue;let w=t(m,x,p),b=f[w]||d,v=(m*37+x*11)%7*16,L=(x*29+m*5)%7*16;o.drawImage(b,v,L,16,16,m*16,x*16,16,16)}Ae(o,n,i,140,"8,4,2",.5,12,60),Ae(o,n,i,26,"70,0,0",.4,6,22),Ae(o,n,i,20,"20,40,20",.25,8,30),Fe(o,n,i,12e3,.25);let g=Ce(s,!1);return g.anisotropy=4,g}function Ai(r,t={}){let e=t.w||256,n=t.h||128,i=Be(e,n),s=i.getContext("2d");t.bg&&(s.fillStyle=t.bg,s.fillRect(0,0,e,n)),t.border&&(s.strokeStyle=t.border,s.lineWidth=4,s.strokeRect(4,4,e-8,n-8)),s.textAlign="center",s.textBaseline="middle";let o=r.length;return r.forEach((l,c)=>{let h=l.size||36;s.font=`${l.weight||"bold"} ${h}px ${l.font||"sans-serif"}`,s.fillStyle=l.color||"#fff",l.shadow&&(s.shadowColor=l.shadow,s.shadowBlur=10),s.fillText(l.text,e/2,n*(c+1)/(o+1)),s.shadowBlur=0}),Ce(i,!1)}function Uu(r){let n=Be(256,160),i=n.getContext("2d");i.fillStyle="rgba(8,8,10,0.92)",i.fillRect(0,0,256,160),i.strokeStyle="rgba(210,190,140,0.8)",i.lineWidth=3,i.strokeRect(5,5,246,150),i.fillStyle="#e8e2d0",i.save(),i.translate(128,66);let s=(o,a,l,c)=>i.fillRect(o,a,l,c);switch(r.cls){case"shotgun":s(-100,-6,130,7),s(-100,3,130,7),s(30,-8,40,22),s(70,4,30,12);break;case"rifle":s(-105,-6,150,8),s(-30,2,40,10),s(45,-8,60,20),s(-10,12,10,18);break;case"lmg":s(-105,-6,150,9),s(-30,3,55,22),s(45,-8,60,20),s(-60,3,8,20);break;case"smg":s(-80,-7,110,10),s(-20,3,14,30),s(30,-8,50,18),s(-80,-9,24,4);break;case"pistol":s(-30,-8,70,12),s(10,4,20,28);break;default:s(-80,-8,140,14),s(10,4,20,24)}return i.restore(),i.textAlign="center",i.fillStyle="#e6d9b0",i.font="bold 26px sans-serif",i.fillText(r.name.toUpperCase(),128,112),i.fillStyle="#ffd24a",i.font="bold 22px sans-serif",i.fillText(`${r.price}`,128,140),Ce(n,!1)}function Nu(){let t=Be(256,256),e=t.getContext("2d");e.fillStyle="#b4b4b4",e.fillRect(0,0,256,256),Ae(e,256,256,40,"60,60,60",.45,10,40),Ae(e,256,256,30,"200,200,200",.3,8,30),Fe(e,256,256,900,.25,!0),Fe(e,256,256,500,.2,!1);for(let n=0;n<70;n++){let i=V()*256,s=V()*256,o=1.5+V()*3;e.fillStyle=`rgba(${90+V()*80},${90+V()*80},${90+V()*80},0.9)`,e.beginPath(),e.ellipse(i,s,o,o*.7,V()*3,0,7),e.fill()}for(let n=0;n<90;n++){let i=V()*256,s=V()*256;e.strokeStyle=V()<.5?"rgba(40,40,30,0.6)":"rgba(210,210,190,0.5)",e.lineWidth=1,e.beginPath(),e.moveTo(i,s),e.lineTo(i+(V()-.5)*7,s-3-V()*6),e.stroke()}return Ce(t)}function Fu(){let t=Be(128,128),e=t.getContext("2d");e.fillStyle="#6d6f78",e.fillRect(0,0,128,128);for(let n=0;n<9;n++){let i=n*15+V()*6;e.fillStyle=`rgba(${V()<.5?"30,32,40":"150,155,170"},${.12+V()*.18})`,e.fillRect(0,i,128,6+V()*9)}Ae(e,128,128,22,"20,24,30",.5,8,28),Ae(e,128,128,8,"70,100,60",.32,8,22);for(let n=0;n<24;n++){e.strokeStyle="rgba(10,12,16,0.55)",e.lineWidth=1,e.beginPath();let i=V()*128,s=V()*128;e.moveTo(i,s);for(let o=0;o<4;o++)i+=(V()-.5)*18,s+=4+V()*10,e.lineTo(i,s);e.stroke()}return Fe(e,128,128,900,.4,!0),Fe(e,128,128,500,.3,!1),Ce(t)}function Ou(){let e=Be(512,256),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"#050a1c"),i.addColorStop(.55,"#10234a"),i.addColorStop(1,"#2b4676"),n.fillStyle=i,n.fillRect(0,0,512,256);for(let s=0;s<260;s++){let o=.35+V()*.65,a=V()*256*.8;n.fillStyle=`rgba(255,255,${220+V()*35},${o*(1-a/256)})`;let l=V()<.08?2:1;n.fillRect(V()*512,a,l,l)}return Ae(n,512,256,7,"120,150,220",.1,40,90),Ce(e,!1)}function zu(){let t=Be(128,128),e=t.getContext("2d"),n=e.createRadialGradient(64,64,8,64,64,64);return n.addColorStop(0,"rgba(210,225,255,0.9)"),n.addColorStop(.3,"rgba(150,185,255,0.25)"),n.addColorStop(1,"rgba(120,160,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),e.fillStyle="#eef3ff",e.beginPath(),e.arc(64,64,17,0,7),e.fill(),e.fillStyle="rgba(150,165,200,0.5)",e.beginPath(),e.arc(58,60,4,0,7),e.arc(70,69,3,0,7),e.fill(),Ce(t,!1)}function gc(){let t=Be(64,64),e=t.getContext("2d");e.fillStyle="#4a3526",e.fillRect(0,0,64,64);for(let n=0;n<64;n+=4)e.fillStyle=`rgba(0,0,0,${.15+V()*.3})`,e.fillRect(n,0,2,64);return Fe(e,64,64,200,.4,!0),Ce(t)}function ku(){let t=Be(128,128),e=t.getContext("2d");e.fillStyle="#c4c0b8",e.fillRect(0,0,128,128),Ae(e,128,128,26,"60,52,44",.4,4,18),Ae(e,128,128,12,"90,70,50",.3,6,20);for(let n=0;n<9;n++){let i=V()*128,s=V()*128,o=3+V()*9;e.fillStyle=`rgba(${90+V()*40},6,8,${.45+V()*.35})`,e.beginPath(),e.ellipse(i,s,o,o*(.5+V()*.6),V()*3,0,7),e.fill();for(let a=0;a<4;a++)e.beginPath(),e.arc(i+(V()-.5)*o*3,s+(V()-.5)*o*3,.8+V()*1.6,0,7),e.fill()}for(let n=0;n<6;n++){let i=V()*128;e.fillStyle="rgba(80,4,6,0.5)",e.fillRect(i,V()*128*.5,1.5+V(),10+V()*26)}for(let n=0;n<14;n++){e.strokeStyle=n<8?"rgba(60,100,80,0.35)":"rgba(20,10,8,0.55)",e.lineWidth=1,e.beginPath();let i=V()*128,s=V()*128;e.moveTo(i,s);for(let o=0;o<4;o++)i+=(V()-.5)*22,s+=(V()-.5)*22,e.lineTo(i,s);e.stroke()}return Fe(e,128,128,1400,.35,!0),Fe(e,128,128,500,.25,!1),Ce(t)}function Hu(){let t=Be(64,64),e=t.getContext("2d"),n=e.createRadialGradient(32,32,2,32,32,32);return n.addColorStop(0,"rgba(0,0,0,0.75)"),n.addColorStop(.55,"rgba(0,0,0,0.4)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),Ce(t,!1)}function _r(r){let e=Be(128,128),n=e.getContext("2d");n.clearRect(0,0,128,128);let i=(s,o,a,l=.8)=>{n.fillStyle=`rgba(${85+V()*35},5,7,${l})`,n.beginPath();for(let c=0;c<12;c++){let h=c/12*6.283,u=a*(.65+V()*.55);n.lineTo(s+Math.cos(h)*u,o+Math.sin(h)*u*.8)}n.fill();for(let c=0;c<9;c++)n.beginPath(),n.arc(s+(V()-.5)*a*3.2,o+(V()-.5)*a*2.6,.8+V()*2.2,0,7),n.fill()};if(r==="blood")i(64,64,26,.85),i(40,80,12,.7),i(92,50,9,.7);else if(r==="drip"){i(64,30,14,.85);for(let s=0;s<6;s++){let o=40+V()*48;n.fillStyle="rgba(90,4,6,0.85)",n.fillRect(o,30,2+V()*2,20+V()*70),n.beginPath(),n.arc(o+1.5,52+V()*70,2.5,0,7),n.fill()}}else if(r==="hand"){n.fillStyle="rgba(95,5,8,0.85)",n.fillRect(46,60,34,38);for(let s=0;s<4;s++)n.fillRect(46+s*9,28+(s===1||s===2?-6:4),7,36);n.save(),n.translate(40,78),n.rotate(-.8),n.fillRect(0,0,8,24),n.restore();for(let s=0;s<5;s++)n.fillRect(50+s*7,98,2,10+V()*18)}else if(r==="help"){n.font="bold 30px Impact, Arial Black, sans-serif",n.textAlign="center",n.fillStyle="rgba(120,6,10,0.92)",n.fillText("SOCORRO",64,62);for(let s=0;s<8;s++){let o=16+s*14+V()*6;n.fillRect(o,62,2.2,8+V()*40),n.beginPath(),n.arc(o+1,72+V()*40,2.2,0,7),n.fill()}}else if(r==="bullets")for(let s=0;s<9;s++){let o=30+V()*68,a=30+V()*68,l=n.createRadialGradient(o,a,0,o,a,7);l.addColorStop(0,"rgba(0,0,0,0.95)"),l.addColorStop(.5,"rgba(30,24,20,0.6)"),l.addColorStop(1,"rgba(30,24,20,0)"),n.fillStyle=l,n.fillRect(o-8,a-8,16,16),n.strokeStyle="rgba(20,14,10,0.5)",n.lineWidth=1;for(let c=0;c<4;c++)n.beginPath(),n.moveTo(o,a),n.lineTo(o+(V()-.5)*22,a+(V()-.5)*22),n.stroke()}else if(r==="crack"){n.strokeStyle="rgba(8,6,4,0.8)",n.lineWidth=1.6,n.beginPath();let s=60,o=6;n.moveTo(s,o);for(let a=0;a<12;a++)s+=(V()-.5)*18,o+=9+V()*6,n.lineTo(s,o),V()<.35&&(n.moveTo(s,o),n.lineTo(s+(V()-.5)*36,o+10+V()*10),n.moveTo(s,o));n.stroke()}else if(r==="poster"){n.fillStyle="rgba(205,190,150,0.95)",n.beginPath(),n.moveTo(24,10),n.lineTo(100,14),n.lineTo(96,60),n.lineTo(104,112),n.lineTo(28,118),n.lineTo(34,70),n.closePath(),n.fill(),n.fillStyle="rgba(70,20,16,0.9)",n.fillRect(38,24,52,14),n.fillStyle="rgba(40,30,24,0.7)";for(let s=0;s<6;s++)n.fillRect(38,50+s*9,40+V()*14,3);Ae(n,128,128,5,"90,70,40",.3,4,12),i(86,100,8,.6)}else if(r==="debris"){for(let s=0;s<6;s++)n.save(),n.translate(20+V()*90,20+V()*90),n.rotate(V()*3.14),n.fillStyle=`rgb(${70+V()*40},${48+V()*24},${28+V()*14})`,n.fillRect(-26,-3,52+V()*20,5+V()*3),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(-26,1,70,2),n.restore();for(let s=0;s<7;s++)n.save(),n.translate(V()*128,V()*128),n.rotate(V()*3),n.fillStyle=`rgba(${210+V()*30},${205+V()*30},${180+V()*30},0.9)`,n.fillRect(-8,-6,14,11),n.restore();n.fillStyle="rgba(160,200,210,0.6)";for(let s=0;s<10;s++)n.beginPath(),n.moveTo(V()*128,V()*128),n.lineTo(V()*128,V()*128),n.lineTo(V()*128,V()*128),n.fill()}else if(r==="web"){n.strokeStyle="rgba(225,225,230,0.55)",n.lineWidth=1;for(let s=0;s<=6;s++){let o=s/6*Math.PI/2;n.beginPath(),n.moveTo(0,0),n.lineTo(Math.cos(o)*126,Math.sin(o)*126),n.stroke()}for(let s=20;s<126;s+=17){n.beginPath();for(let o=0;o<=6;o++){let a=o/6*Math.PI/2,l=s-o%2*5*0-3,c=Math.cos(a)*l,h=Math.sin(a)*l;o?n.quadraticCurveTo((c+Math.cos(a-.13)*l)/2*.92,(h+Math.sin(a-.13)*l)/2*.92,c,h):n.moveTo(c,h)}n.stroke()}}else if(r==="shaft"){let s=n.createLinearGradient(0,0,0,128);s.addColorStop(0,"rgba(160,190,255,0.5)"),s.addColorStop(1,"rgba(160,190,255,0)"),n.fillStyle=s,n.fillRect(0,0,128,128);let o=n.createLinearGradient(0,0,128,0);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.5,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(0,0,0,1)"),n.globalCompositeOperation="destination-out",n.fillStyle=o,n.fillRect(0,0,128,128)}else if(r==="fire")for(let[s,o]of[[56,"rgba(255,90,10,0.35)"],[36,"rgba(255,150,30,0.6)"],[18,"rgba(255,230,120,0.9)"]]){let a=n.createRadialGradient(64,78,2,64,78,s);a.addColorStop(0,o),a.addColorStop(1,"rgba(255,60,0,0)"),n.fillStyle=a,n.beginPath(),n.moveTo(64-s*.5,100),n.quadraticCurveTo(64-s*.7,54,64,128-s*1.8-30+30),n.quadraticCurveTo(64+s*.7,54,64+s*.5,100),n.closePath(),n.fill()}return Ce(e,!1)}function Vu(){let e=Be(128,128),n=e.getContext("2d");n.fillStyle="#7a3a22",n.fillRect(0,0,128,128),Ae(n,128,128,26,"110,50,20",.5,6,22),Ae(n,128,128,18,"40,20,14",.5,5,18),n.fillStyle="rgba(25,14,10,0.7)";for(let i of[14,54,94])n.fillRect(0,i,128,6);n.fillStyle="rgba(220,200,60,0.55)",n.fillRect(0,28,128,14),n.fillStyle="rgba(20,20,20,0.6)";for(let i=0;i<12;i++)n.beginPath(),n.moveTo(i*12,28),n.lineTo(i*12+6,28),n.lineTo(i*12-2,42),n.lineTo(i*12-8,42),n.fill();for(let i=0;i<30;i++)n.fillStyle=`rgba(${150+V()*50},${70+V()*30},20,0.55)`,n.fillRect(V()*128,V()*128,1+V()*3,6+V()*28);return Fe(n,128,128,900,.35,!0),Ce(e)}var ko=4.5;function FM(r){let t=r>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var xc=[[13,6],[43,6],[31,9],[48,41],[41,38],[26,37]];function Xu(r){let t=r.game.map,e=FM(1337),n=r.q,i=S=>S==="#"||S===" ",s=(S,T)=>{var I,W;return((I=t.g[T])==null?void 0:I[S])==="."||((W=t.g[T])==null?void 0:W[S])==="T"},o={},a=S=>o[S]||(o[S]=new Ht({map:_r(S),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),l=new Le(1,1),c={},h=(S,T,I,W,G,O)=>{let N=new Ne;N.position.copy(T),O?N.rotation.set(-Math.PI/2,0,I):N.rotation.y=I,N.scale.set(W,G,1),N.updateMatrix(),(c[S]||(c[S]=[])).push(N.matrix.clone())},u=[[1,0],[-1,0],[0,1],[0,-1]],d=[];for(let S=1;S<t.H-1;S++)for(let T=1;T<t.W-1;T++)if(t.g[S][T]==="#")for(let[I,W]of u)s(T+I,S+W)&&t.g[S+W][T+I]==="."&&d.push([T,S,I,W]);let f=(S,T,I,W,G)=>{let[O,N,Z,j]=T,it=t.hAt(O+Z,N+j);h(S,new U(O+.5+Z*.508,I+it,N+.5+j*.508),Math.atan2(Z,j),W,G,!1)},g=()=>d[Math.floor(e()*d.length)],x=Math.round(46*(n.maxAlive>=18?1:.6)),m=["blood","drip","hand","bullets","crack","poster","crack","drip","bullets","poster"];for(let S=0;S<x;S++){let T=g(),I=m[S%m.length],W=.8+e()*.9;f(I,T,1.2+e()*1.7,W,W*(I==="crack"?2.2:1))}let p=d.filter(S=>S[3]===1||S[3]===-1).filter((S,T)=>T%11===0).slice(0,3);for(let S of p)f("help",S,2,2.6,2.6);let w=[];for(let S=1;S<t.H-1;S++)for(let T=1;T<t.W-1;T++)(t.g[S][T]==="."||t.g[S][T]==="T")&&w.push([T,S]);let b=Math.round(50*(n.maxAlive>=18?1:.6));for(let S=0;S<b;S++){let[T,I]=w[Math.floor(e()*w.length)],W=t.hAt(T,I),G=S%3===0?"blood":S%3===1?"debris":"drip";h(G,new U(T+.5+(e()-.5)*.6,W+.012+S*3e-5,I+.5+(e()-.5)*.6),e()*6.28,1.2+e()*1.3,1.2+e()*1.3,!0)}for(let[S,T]of Object.entries(c)){let I=new kn(l,a(S),T.length);T.forEach((W,G)=>I.setMatrixAt(G,W)),I.instanceMatrix.needsUpdate=!0,I.renderOrder=1,r.scene.add(I)}let v=new ce({map:_r("web"),transparent:!0,depthWrite:!1,side:Je,opacity:.8}),L=0;for(let[S,T]of w){if(L>=26)break;let I=[1,-1].find(O=>i(t.g[T][S+O])&&t.g[T][S+O]!==" "),W=[1,-1].find(O=>{var N,Z;return i((N=t.g[T+O])==null?void 0:N[S])&&((Z=t.g[T+O])==null?void 0:Z[S])!==" "});if(!I||!W||e()<.5)continue;let G=new mt(new Le(1.5,1.5),v);G.position.set(S+.5+I*.42,ko-.6,T+.5+W*.42),G.rotation.set(0,Math.atan2(-I,-W)+Math.PI/2*0,0),G.rotation.y=Math.atan2(I,W)+Math.PI,G.rotation.x=.15,G.scale.set(1,1,1),r.scene.add(G),L++}let C=new Ht({map:Sn("#2c1d12",24),color:10520688}),P=new Ht({color:3813162});for(let[S,T,I,W]of[[10,46,14,32],[4,38,34,43]]){for(let G=I+2;G<W;G+=4){let O=new mt(new se(T-S,.28,.3),C);O.position.set((S+T)/2,ko-.14,G),r.scene.add(O)}for(let G=0;G<2;G++){let O=new mt(new Pe(.07,.07,W-I,6).rotateX(Math.PI/2),P);O.position.set(S+4+G*20+e()*4,ko-.45,(I+W)/2),r.scene.add(O)}}let R=new ce({color:789001});for(let S=0;S<18;S++){let[T,I]=w[Math.floor(e()*w.length)],W=.8+e()*1.6,G=new mt(new Pe(.012,.012,W,4),R);G.position.set(T+e(),ko-W/2,I+e()),G.rotation.z=(e()-.5)*.2,r.scene.add(G)}let M=Vu(),y=new Ht({map:M}),_=_r("fire");if(r.fires=[],xc.forEach(([S,T],I)=>{var Z;if(((Z=t.g[T])==null?void 0:Z[S])!=="c")return;let W=t.hAt(S,T),G=new xe;G.position.set(S+.5,W,T+.5);let O=new mt(new Pe(.4,.37,1.05,12),y);O.position.y=.52,G.add(O);for(let j of[.15,.55,.92]){let it=new mt(new Pe(.415,.415,.035,12),P);it.position.y=j,G.add(it)}let N=new mt(new Ls(.4,.03,5,14).rotateX(Math.PI/2),P);if(N.position.y=1.05,G.add(N),I%2===0){let j=new mt(new Io(.36,10).rotateX(-Math.PI/2),new ce({color:16742946}));j.position.y=1.02,G.add(j);let it=new cn(new rn({map:_,transparent:!0,depthWrite:!1,blending:Ue,fog:!1}));it.scale.set(1.2,1.5,1),it.position.y=1.55,G.add(it);let gt=new cn(new rn({map:r.tex.glow,color:16747056,transparent:!0,depthWrite:!1,blending:Ue,opacity:.55}));gt.scale.set(5,4,1),gt.position.y=1.5,G.add(gt),r.fires.push({fire:it,glow:gt,ph:e()*6,x:S+.5,y:W+1.6,z:T+.5})}r.scene.add(G)}),n.fogParticles>=12){let S=new ce({map:_r("shaft"),transparent:!0,depthWrite:!1,blending:Ue,side:Je,opacity:.55,fog:!1});for(let T of t.windows){if(T.kind==="spawn")continue;let I=3.6,W=T.width||1.6,G=new Le(W,I);G.translate(0,-I/2,0);let O=new mt(G,S);O.position.set(T.cx+T.n.x*.2,2.5+(T.fh||0),T.cz+T.n.z*.2),O.rotation.order="YXZ",O.rotation.y=Math.atan2(T.n.x,T.n.z),O.rotation.x=.55,r.scene.add(O)}}}function qu(r,t){if(r.fires)for(let e of r.fires){let n=.85+.15*Math.sin(t*11+e.ph)*Math.sin(t*7.3+e.ph*2);e.fire.scale.set(1.1*n,1.5*(.9+.2*Math.sin(t*9+e.ph)),1),e.glow.material.opacity=.45*n}}function Ie(r,t,e=0){let n=r*374761393+t*668265263+e*982451653|0;return n=(n^n>>13)*1274126177,((n^n>>16)>>>0)%1e4/1e4}function Yu(r){r.scene.background=new It(924730),r.scene.fog=new Ps(1452365,.017),r.camera.far=140,r.camera.updateProjectionMatrix(),r.gl.toneMappingExposure=1.35,r.ambient=new $i(8229839,2),r.scene.add(r.ambient),r.hemi=new Us(10468607,2832938,1.3),r.scene.add(r.hemi),r.moonLight=new Fs(12177151,2.1),r.moonLight.position.set(-30,50,-20),r.scene.add(r.moonLight);let t=new mt(new wn(120,24,12),new ce({map:Ou(),side:sn,fog:!1,depthWrite:!1}));t.renderOrder=-10,r.sky=t,r.scene.add(t);let e=new cn(new rn({map:zu(),fog:!1,depthWrite:!1,transparent:!0}));e.scale.set(34,34,1),e.position.set(-60,70,-70),r.moon=e,r.scene.add(e)}function Zu(r){let t=r.game,e=t.map,n=e.W,i=e.H,s=e.cellKind,o=e.h,a=(X,nt)=>nt*n+X,l=(X,nt)=>o[a(Math.max(0,Math.min(n-1,X)),Math.max(0,Math.min(i-1,nt)))],c=[0];for(let X=0;X<n;X++)c.push(X+.5);c.push(n);let h=[0];for(let X=0;X<i;X++)h.push(X+.5);h.push(i);let u=c.length,d=h.length,f=new Float32Array(u*d*3),g=new Float32Array(u*d*3),x=new Float32Array(u*d*2),m=new It(12166270),p=new It(10129544),w=new It(5797951),b=new It(8748404),v=new It;for(let X=0;X<d;X++)for(let nt=0;nt<u;nt++){let D=Math.max(0,Math.min(n-1,Math.round(c[nt]-.5))),Lt=Math.max(0,Math.min(i-1,Math.round(h[X]-.5))),vt=0,Mt=0,at=0,Pt=0;for(let E=-1;E<=0;E++)for(let H=-1;H<=0;H++){let Q=Math.max(0,Math.min(n-1,Math.floor(c[nt])+H+(c[nt]%1,0))),tt=Math.max(0,Math.min(i-1,Math.floor(h[X])+E)),K=s[a(Q,tt)];v.copy(K===ee.OPEN?m:K===ee.TUNNEL?p:K===ee.MOUNT?b:w),vt+=v.r,Mt+=v.g,at+=v.b,Pt++}let dt=.82+Ie(nt,X,3)*.3,B=X*u+nt;g[B*3]=vt/Pt*dt,g[B*3+1]=Mt/Pt*dt,g[B*3+2]=at/Pt*dt,f[B*3]=c[nt],f[B*3+1]=e.hAtF(c[nt],h[X]),f[B*3+2]=h[X],x[B*2]=c[nt]/5,x[B*2+1]=h[X]/5}let L=[];for(let X=0;X<d-1;X++)for(let nt=0;nt<u-1;nt++){let D=X*u+nt,Lt=D+1,vt=D+u,Mt=vt+1;L.push(D,vt,Lt,Lt,vt,Mt)}let C=new Te;C.setAttribute("position",new ye(f,3)),C.setAttribute("color",new ye(g,3)),C.setAttribute("uv",new ye(x,2)),C.setIndex(L),C.computeVertexNormals(),r.scene.add(new mt(C,new Ht({map:Nu(),vertexColors:!0})));let P=Fu(),R=new Ht({map:P,color:13814724}),M=new se(1,1,1),y=[],_=[];for(let X=0;X<i;X++)for(let nt=0;nt<n;nt++){let D=a(nt,X),Lt=s[D],vt=e.depthWalk[D],Mt=e.g[X][nt];Lt===ee.MOUNT&&vt<=9?y.push(D):Lt===ee.TUNNEL?_.push(D):Lt===ee.OPEN&&Mt>="A"&&Mt<="G"}let S=(X,nt,D)=>{let Lt=new kn(M,R,Math.max(1,X.length)),vt=new te,Mt=new It;return X.forEach((at,Pt)=>{let dt=at%n,B=at/n|0,E=nt(at),H=D(at);vt.compose(new U(dt+.5,(E+H)/2,B+.5),new ln,new U(1,H-E,1)),Lt.setMatrixAt(Pt,vt);let Q=.75+Ie(dt,B,9)*.45;Mt.setRGB(Q,Q*.97,Q*.94),Lt.setColorAt(Pt,Mt)}),Lt.count=X.length,Lt.instanceMatrix.needsUpdate=!0,Lt.instanceColor&&(Lt.instanceColor.needsUpdate=!0),r.scene.add(Lt),Lt};S(y,X=>o[X]-2.5,X=>e.mtop[X]),S(_,X=>e.roof[X],X=>Math.max(e.roof[X]+1.5,e.mtop[X]));let T=[],I=[],W=[],G=[],O=[];for(let X=1;X<i-1;X++)for(let nt=1;nt<n-1;nt++){let D=a(nt,X);if(s[D]!==ee.TREE||e.depthWalk[D]>7)continue;let Lt=e.depthWalk[D],vt=Ie(nt,X,1),Mt=Lt<=1?1:Lt<=3?.8:.5;if(vt>Mt)continue;let at=nt+.15+Ie(nt,X,2)*.7,Pt=X+.15+Ie(nt,X,4)*.7,dt=e.hAtF(at,Pt),B=.85+Ie(nt,X,5)*.7;Ie(nt,X,6)<.09&&Lt<=4?G.push([at,dt,Pt,B]):(T.push([at,dt,Pt,B]),I.push([at,dt,Pt,B]),W.push([at,dt,Pt,B])),Lt<=2&&Ie(nt,X,7)<.55&&O.push([nt+.5+(Ie(nt,X,8)-.5)*.4,e.hAtF(nt+.5,X+.5),X+.5,.8+Ie(nt,X,10)*.6])}let N=(X,nt,D,Lt,vt=1)=>{let Mt=new kn(X,nt,Math.max(1,D.length)),at=new te,Pt=new It,dt=new ln;return D.forEach(([B,E,H,Q],tt)=>{dt.setFromAxisAngle(new U(0,1,0),Ie(tt,3)*6.28),at.compose(new U(B,E+Lt*Q,H),dt,new U(Q*vt,Q*vt,Q*vt)),Mt.setMatrixAt(tt,at);let K=.8+Ie(tt,11)*.4;Pt.setRGB(K*.8,K,K*.85),Mt.setColorAt(tt,Pt)}),Mt.count=D.length,Mt.instanceMatrix.needsUpdate=!0,Mt.instanceColor&&(Mt.instanceColor.needsUpdate=!0),r.scene.add(Mt),Mt},Z=new Ht({map:gc(),color:11573894}),j=new Ht({color:3107651}),it=new Ht({color:3832397});N(new Pe(.18,.3,2.6,6),Z,T,1.3),N(new xr(1.6,3.2,7),j,I,3.6),N(new xr(1.15,2.9,7),it,W,5.6);{let X=new Ht({map:gc(),color:8022626});N(new Pe(.08,.28,5.2,5),X,G,2.6);let nt=G.map(([D,Lt,vt,Mt])=>[D,Lt+0*Mt,vt,Mt*.8]);N(new Pe(.03,.09,2.2,4).rotateZ(1),X,nt,3.8)}N(new Lo(.75,0),new Ht({color:3498035,flatShading:!0}),O,.35);let gt=[],Wt=[],J=[];for(let X=2;X<i-2;X++)for(let nt=2;nt<n-2;nt++){let D=a(nt,X);if(s[D]>ee.TUNNEL||e.g[X][nt]!==".")continue;let Lt=Ie(nt,X,20);kM.some(([vt,Mt])=>e.g[X+Mt][nt+vt]==="#")&&(Lt<.12?gt.push([nt+.5+(Ie(nt,X,21)-.5)*.6,e.hAtF(nt+.5,X+.5),X+.5,.45+Ie(nt,X,22)*.7]):Lt<.19?Wt.push([nt+.5,e.hAtF(nt+.5,X+.5),X+.5,.7+Ie(nt,X,23)*.6]):Lt<.22&&J.push([nt+.5,e.hAtF(nt+.5,X+.5),X+.5,1]))}N(new Go(.6,0),new Ht({map:P,color:10132648,flatShading:!0}),gt,.25),N(new wn(.16,6,4).scale(1,.6,1),new ce({color:8060864}),Wt,.1),N(new Pe(.22,.22,2.2,6).rotateZ(Math.PI/2),Z,J,.22);let rt=new Ht({color:3877922}),Et=new Ht({color:6969414});r.spawnGlows=[];for(let X of e.spawns){let nt=e.hAtF(X.x,X.z),D=new xe;D.position.set(X.x,nt,X.z);let Lt=new mt(new Pe(1.5,2.1,.35,10),rt);Lt.position.y=.05,D.add(Lt);for(let at=0;at<4;at++){let Pt=at*1.7+Ie(at,1,30)*2,dt=1.2+Ie(at,2,31)*1.2,B=new xe;B.position.set(Math.cos(Pt)*dt,.1,Math.sin(Pt)*dt),B.rotation.set((Ie(at,3,32)-.5)*.4,Pt,(Ie(at,4,33)-.5)*.4);let E=new mt(new se(.1,1.1+Ie(at,5,34)*.4,.1),Et);E.position.y=.55,B.add(E);let H=new mt(new se(.55,.1,.1),Et);H.position.y=.85,B.add(H),D.add(B)}let vt=new mt(new Wo(.9,2.3,24),new ce({color:6750105,transparent:!0,opacity:.32,blending:Ue,depthWrite:!1,side:Je}));vt.rotation.x=-Math.PI/2,vt.position.y=.28,D.add(vt);let Mt=new cn(new rn({map:r.tex.glow,color:5635976,transparent:!0,opacity:.5,blending:Ue,depthWrite:!1}));Mt.scale.set(5,3.2,1),Mt.position.y=1.2,D.add(Mt),r.scene.add(D),r.spawnGlows.push({ring:vt,sp:Mt})}let ct=[];for(let X=0;X<i;X++)for(let nt=0;nt<n;nt++){let D=e.g[X][nt];D>="1"&&D<="9"&&ct.push(a(nt,X))}S(ct,X=>o[X]-1,X=>o[X]+3.4),r.winViews=[],r.doorViews={};let Gt=zo();for(let X of Object.values(e.doors)){let nt=X.rect.x1-X.rect.x0,D=X.rect.z1-X.rect.z0,Lt=Gt.clone();Lt.needsUpdate=!0,Lt.repeat.set(X.vertical?D/2:nt/2,1);let vt=X.top-X.base,Mt=X.base+vt/2,at=new mt(new se(nt,vt,D),new Ht({map:Lt,color:11901568})),Pt=new xe;Pt.position.set(X.cx,Mt,X.cz),Pt.add(at);let dt=new ce({map:Ai([{text:X.name,size:26,color:"#e8dcc0"},{text:"ABRIR  "+X.price,size:44,color:"#ffcc33",shadow:"#000"}],{w:320,h:140,bg:"rgba(10,8,6,0.85)",border:"#a98a4a"}),transparent:!0}),B=(H,Q)=>{let tt=new mt(new Le(1.9,.85),dt);tt.position.set(...H),tt.rotation.y=Q,Pt.add(tt)},E=1.7-vt/2-(X.base+.4-(X.base+.4));X.vertical?(B([nt/2+.02,E,0],Math.PI/2),B([-nt/2-.02,E,0],-Math.PI/2)):(B([0,E,D/2+.02],0),B([0,E,-D/2-.02],Math.PI)),r.scene.add(Pt),r.doorViews[X.letter]={grp:Pt,open:!1,t:0,d:X,cy:Mt,hgt:vt}}let Nt=r.q.fogParticles?90:40,Zt=new Float32Array(Nt*3);r.fireflies={N:Nt,pos:Zt,seed:Array.from({length:Nt},(X,nt)=>[Ie(nt,1,50)*6.28,Ie(nt,2,51)*6.28,.3+Ie(nt,3,52)])};let _e=new Te;_e.setAttribute("position",new ye(Zt,3)),r.fireflies.pts=new Gs(_e,new Ei({size:.16,color:14221178,map:r.tex.glow,transparent:!0,blending:Ue,depthWrite:!1})),r.fireflies.pts.frustumCulled=!1,r.scene.add(r.fireflies.pts)}var OM=new It(11710648),zM=new It(8229839),kM=[[1,0],[-1,0],[0,1],[0,-1]];function $u(r,t){let e=r.game,n=e.player,i=e.map,s=r.time;r.sky.position.set(r.camera.position.x,0,r.camera.position.z),r.moon.position.set(r.camera.position.x-60,70,r.camera.position.z-70);let o=Math.floor(n.x),a=Math.floor(n.z),l=o>=0&&a>=0&&o<i.W&&a<i.H&&i.roof[a*i.W+o]>0,c=Math.min(1,t*4);r.ambient.intensity+=((l?1.7:2)-r.ambient.intensity)*c,r.ambient.color.lerp(l?OM:zM,c),r.hemi.intensity+=((l?.7:1.3)-r.hemi.intensity)*c,r.moonLight.intensity+=((l?0:2.1)-r.moonLight.intensity)*c;for(let u of r.spawnGlows){let d=.75+.25*Math.sin(s*2.2);u.ring.material.opacity=.3*d,u.sp.material.opacity=.45*d}let h=r.fireflies;for(let u=0;u<h.N;u++){let[d,f,g]=h.seed[u];h.pos[u*3]=n.x+Math.sin(d+s*.2*g)*(4+u%9),h.pos[u*3+2]=n.z+Math.cos(f+s*.17*g)*(4+u*7%9),h.pos[u*3+1]=i.hAtF(h.pos[u*3],h.pos[u*3+2])+.8+Math.sin(s*g+u)*.5+u%3*.4}h.pts.geometry.attributes.position.needsUpdate=!0}function Ku(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Te,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Ju(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=Ju(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ju(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new ye(o,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var ze=(r,t={})=>new Ht({color:r,...t}),Qt=ze(2763825),Oe=ze(4935253),_t=ze(1711136),Ji=ze(3553846),Ke=ze(1447706),Ki=ze(2434603),we=ze(9277590),Qu=ze(11569722),Ye=ze(921104),Ho=ze(8010266),yc=new ce({color:6750071}),vr=ze(3397210,{emissive:1018410}),ju=null,td=null,En=()=>ju||(ju=ze(9067060,{map:Sn("#8a5a34",16)})),Ri=()=>td||(td=ze(5913122,{map:Sn("#5a3a22",16)})),Qi=ze(2828324),Hs=ze(1841687),rd=ze(1118481),Vo=ze(3820090),od=ze(2898476),bx=ze(13213820);function _c(r){return{box(e,n,i,s,o,a,l,c=0,h=0,u=0){let d=new mt(new se(e,n,i),s);return d.position.set(o,a,l),d.rotation.set(c,h,u),r.add(d),d},cyl(e,n,i,s,o,a,l,c=8){let h=new mt(new Pe(n,e,i,c).rotateX(Math.PI/2),s);return h.position.set(o,a,l),r.add(h),h},cylY(e,n,i,s,o,a,l=8){let c=new mt(new Pe(e,e,n,l),i);return c.position.set(s,o,a),r.add(c),c}}}function HM(r,t,e,n,i=!0){let s=_c(r);s.box(.075,.07,.085,Qi,t,e,n+.03),s.box(.06,.012,.07,rd,t,e+.04,n+.03),s.box(.026,.026,.07,Qi,t-.05,e+.012,n-.005,0,.35,0),s.box(.022,.022,.04,Hs,t-.058,e+.012,n-.04,0,.5,0);for(let o=0;o<3;o++)s.box(.022,.024,.06,Qi,t+.042,e-.012-o*.026,n-0),s.box(.022,.024,.03,Hs,t+.036,e-.012-o*.026,n-.04);i&&(s.box(.02,.02,.06,Qi,t+.03,e+.03,n-.04),s.box(.018,.018,.03,Hs,t+.03,e+.028,n-.085)),s.box(.07,.065,.07,Hs,t,e+.015,n+.1),s.box(.095,.09,.24,Vo,t+.005,e+0,n+.26,.28,0,0),s.box(.1,.095,.05,od,t+.005,e+.01,n+.15,.28,0,0),s.box(.105,.1,.3,Vo,t+.01,e-.02,n+.5,.42,0,0)}function ed(r,t,e,n,i=!0){let s=_c(r);s.box(.085,.045,.085,Qi,t-.005,e-.045,n),s.box(.07,.012,.06,rd,t-.005,e-.072,n);for(let o=0;o<4;o++)s.box(.022,.05,.02,Qi,t+.047,e-.015,n-.032+o*.022),s.box(.02,.018,.02,Hs,t+.035,e+.018,n-.032+o*.022);s.box(.026,.026,.065,Qi,t-.052,e-.01,n-.012,0,-.3,.3),s.box(.07,.06,.07,Hs,t-.01,e-.05,n+.08),s.box(.09,.085,.32,Vo,t-.03,e-.075,n+.28,0,.1,0),s.box(.095,.09,.05,od,t-.025,e-.07,n+.14,0,.1,0),s.box(.1,.095,.3,Vo,t-.07,e-.1,n+.55,.12,.2,0)}function VM(r,t,e,n=.06){r.box(.01,.028,.012,_t,0,n+.014,t),r.box(.004,.012,.004,we,0,n+.034,t),r.box(.03,.016,.014,_t,0,n,e),r.box(.006,.014,.01,_t,-.011,n+.014,e),r.box(.006,.014,.01,_t,.011,n+.014,e)}function Ln(r,t,e,n=.09){r.box(.012,.01,n,Qt,0,t-.03,e),r.box(.012,.035,.01,Qt,0,t-.012,e-n/2),r.box(.012,.035,.01,Qt,0,t-.012,e+n/2),r.box(.008,.026,.008,_t,0,t-.01,e+n*.15,.3,0,0)}function XM(r,t,e,n,i,s,o,a,l,c){for(let h=0;h<e;h++)r.box(a,l,c,t,n,i,s+h*o)}var nd={m1911:{muzzle:-.31,grip:[-.08,.02],fore:null},olympia:{muzzle:-.64,grip:[-.06,.12],fore:[-.03,-.2]},stakeout:{muzzle:-.58,grip:[-.1,.12],fore:[-.04,-.3]},m14:{muzzle:-.66,grip:[-.07,.12],fore:[-.05,-.28]},mp40:{muzzle:-.56,grip:[-.08,.04],fore:[-.17,-.14]},ak74u:{muzzle:-.58,grip:[-.1,.07],fore:[-.045,-.3]},mp5k:{muzzle:-.5,grip:[-.1,.06],fore:[-.14,-.14]},galil:{muzzle:-.76,grip:[-.1,.08],fore:[-.04,-.34]},commando:{muzzle:-.7,grip:[-.1,.07],fore:[-.05,-.3]},rpk:{muzzle:-.88,grip:[-.1,.09],fore:[-.05,-.34]},raygun:{muzzle:-.56,grip:[-.1,.04],fore:[-.05,-.2]}};function Xo(r,t=!1){let e=new xe,n=_c(e),i=nd[r]||nd.m1911;switch(r){case"m1911":{n.box(.032,.048,.27,Oe,0,0,-.13),n.box(.034,.012,.26,_t,0,.03,-.13),XM(n,_t,6,0,0,0,0,0,0,0);for(let s=0;s<6;s++)n.box(.036,.04,.006,_t,0,.003,-.01+s*.012-0);for(let s=0;s<4;s++)n.box(.036,.04,.006,_t,0,.003,-.205+s*.011);n.box(.002,.018,.05,Ye,.017,.012,-.1),n.box(.026,.03,.24,Qt,0,-.034,-.1),n.box(.024,.012,.06,Qt,0,-.045,-.235),n.cyl(.011,.011,.03,we,0,-.005,-.27),n.cyl(.006,.006,.02,_t,0,-.005,-.295),VM(n,-.255,-0,.026),n.box(.026,.05,.05,Qt,0,-.045,.06,-.25,0,0),n.box(.008,.026,.04,Qt,0,-.01,.03),n.box(.01,.02,.012,_t,0,.024,.012,.4,0,0),n.box(.006,.014,.03,we,-.018,-.016,-.03);for(let s of[-1,1])n.box(.006,.085,.066,En(),s*.019,-.095,.04,-.22,0,0);for(let s=0;s<4;s++)for(let o of[-1,1])n.box(.007,.005,.06,Ri(),o*.02,-.07-s*.017,.045-s*.014,-.22,0,0);n.box(.024,.014,.05,Oe,0,-.145,.057,-.22,0,0),n.box(.02,.02,.012,_t,0,-.018,-.145),Ln(n,0,-.01,.075);break}case"olympia":{for(let s of[-1,1])n.cyl(.0175,.0175,.58,Qt,s*.0185,.012,-.34,10),n.cyl(.0125,.0125,.012,Ye,s*.0185,.012,-.636,10),n.box(.009,.012,.09,_t,s*.0185,-.01,-.07);n.box(.016,.01,.56,we,0,.034,-.34),n.cyl(.005,.005,.012,Qu,0,.044,-.62),n.box(.07,.056,.16,Oe,0,-.005,-.01),n.box(.074,.06,.012,we,0,-.005,-.09);for(let s of[-1,1])n.box(.014,.03,.016,Qt,s*.022,.04,.05,-.5,0,0),n.box(.01,.014,.012,_t,s*.022,.056,.062);n.box(.03,.008,.012,we,0,.026,.07),n.box(.048,.046,.26,En(),0,-.045,-.2),n.box(.054,.012,.26,Ri(),0,-.07,-.2),n.box(.01,.03,.01,we,0,-.075,-.075),n.box(.05,.06,.1,En(),0,-.02,.12,0,0,0),n.box(.05,.085,.2,En(),0,-.045,.27,-.16,0,0),n.box(.052,.1,.014,Ye,0,-.06,.38,-.16,0,0);for(let s=0;s<5;s++)n.box(.051,.004,.14,Ri(),0,-.035-s*.012,.25,-.16,0,0);Ln(n,-.01,.07,.1),n.box(.006,.02,.008,_t,.01,-.02,.05,.3,0,0);break}case"stakeout":{n.cyl(.0185,.0185,.5,_t,0,.018,-.32,10),n.cyl(.015,.015,.01,Ye,0,.018,-.572,10),n.cyl(.015,.015,.42,Oe,0,-.025,-.28,8),n.cyl(.02,.02,.016,we,0,-.025,-.495,8),n.box(.032,.012,.4,we,0,.038,-.3);for(let s=0;s<14;s++)n.box(.034,.003,.008,_t,0,.0445,-.12-s*.026);n.cyl(.005,.005,.014,Qu,0,.043,-.545,6),n.box(.062,.066,.24,Qt,0,-0,.03),n.box(.002,.016,.06,Ye,.032,.012,.02),n.box(.066,.02,.05,Oe,0,-.03,.15),n.box(.058,.052,.19,En(),0,-.032,-.31);for(let s=0;s<6;s++)n.box(.06,.054,.006,Ri(),0,-.032,-.4+s*.03);n.box(.012,.012,.012,_t,0,-.03,-.17),n.box(.048,.08,.1,En(),0,-.07,.15,.55,0,0);for(let s=0;s<3;s++)n.box(.05,.003,.085,Ri(),0,-.06-s*.015,.145+s*.008,.55,0,0);n.box(.05,.062,.1,Ye,0,-.025,.35,-.12,0,0),Ln(n,-.01,.1,.09);break}case"m14":{n.cyl(.0105,.0105,.5,_t,0,.022,-.36,8),n.cyl(.015,.012,.06,_t,0,.022,-.64,8);for(let s=0;s<3;s++)n.box(.007,.034,.012,Ye,0,.022,-.625-s*.015);n.cyl(.012,.012,.15,Oe,0,-.005,-.5,8),n.box(.006,.05,.012,_t,0,.055,-.6),n.box(.032,.012,.012,_t,0,.082,-.6),n.box(.034,.045,.3,Qt,0,.01,-.13),n.box(.034,.006,.1,we,0,.037,-.17),n.cyl(.011,.011,.018,_t,-.001,.045,.02,8),n.box(.002,.014,.06,Ye,.018,.015,-.1),n.box(.007,.007,.07,we,.02,0,-.05),n.box(.014,.02,.014,we,.025,0,-.01),n.box(.05,.05,.5,En(),0,-.032,-.2),n.box(.044,.01,.16,Ri(),0,.014,-.4),n.box(.046,.026,.2,En(),0,-.018,-.46),n.box(.05,.08,.28,En(),0,-.05,.17,-.1,0,0),n.box(.052,.095,.014,Ye,0,-.06,.315,-.1,0,0),n.box(.034,.1,.04,Oe,0,-.1,-.12),n.box(.036,.012,.045,we,0,-.152,-.12),n.box(.01,.01,.01,we,.027,-.04,-.36),Ln(n,-.02,.05,.1);break}case"mp40":{n.cyl(.0205,.0205,.3,Ji,0,.005,-.1,10),n.cyl(.0205,.0205,.012,Oe,0,.005,.054,10),n.cyl(.0185,.0185,.2,Ji,0,.012,-.36,10);for(let s=0;s<6;s++)n.box(.042,.011,.012,Ye,0,.012,-.28-s*.026);n.cyl(.0085,.0085,.05,_t,0,.012,-.5,8),n.box(.034,.02,.02,_t,0,.04,-.5),n.box(.005,.02,.008,we,0,.056,-.5),n.box(.01,.014,.012,_t,0,.045,-.03),n.box(.026,.008,.012,_t,0,.037,-.03),n.box(.01,.01,.07,we,.024,.014,-.1),n.box(.016,.016,.016,_t,.03,.014,-.04),n.box(.038,.07,.15,Ki,0,-.045,.01);for(let s=0;s<6;s++)n.box(.04,.062,.005,Ke,0,-.045,-.055+s*.022);n.box(.034,.075,.05,Ki,0,-.1,.06,-.22,0,0),n.box(.026,.28,.04,Oe,0,-.18,-.12);for(let s=0;s<7;s++)n.box(.028,.004,.042,_t,0,-.07-s*.034,-.12);n.box(.034,.014,.05,Qt,0,-.325,-.12),n.box(.01,.012,.16,Qt,.017,-.04,.18),n.box(.01,.012,.16,Qt,-.017,-.04,.18),n.box(.044,.05,.016,Qt,0,-.04,.27),Ln(n,-.01,.03,.07);break}case"ak74u":{n.box(.044,.06,.26,Ji,0,0,-.06),n.box(.046,.016,.26,Oe,0,.035,-.06);for(let s=0;s<4;s++)n.box(.048,.01,.006,_t,0,.037,-.14+s*.05);n.cyl(.0105,.0105,.2,_t,0,.02,-.35,8),n.cyl(.0125,.0125,.026,_t,0,.02,-.28,8),n.cyl(.011,.011,.14,Qt,0,.044,-.3,8),n.cyl(.012,.016,.07,_t,0,.02,-.5,8);for(let s=0;s<2;s++)n.box(.036,.007,.012,Ye,0,.02,-.51-s*.02);n.box(.006,.04,.008,_t,0,.06,-.47),n.box(.026,.01,.01,_t,0,.082,-.47),n.box(.022,.012,.028,_t,0,.049,-.17),n.box(.042,.042,.13,Ki,0,-.014,-.32);for(let s=0;s<5;s++)n.box(.044,.044,.005,Ke,0,-.014,-.37+s*.022);n.box(.008,.008,.05,we,.027,.02,-.05),n.box(.012,.016,.014,we,.03,.016,-.02),n.box(.032,.09,.05,Ho,0,-.085,-.075,.12,0,0),n.box(.032,.08,.05,Ho,0,-.165,-.04,.3,0,0),n.box(.034,.012,.052,_t,0,-.21,-.02,.3,0,0);for(let s=0;s<4;s++)n.box(.034,.003,.05,Ke,0,-.06-s*.03,-.07+s*.012,.2,0,0);n.box(.034,.075,.046,Ke,0,-.065,.075,-.3,0,0),n.box(.011,.011,.17,Qt,.021,0,.2),n.box(.011,.011,.17,Qt,-.021,0,.2),n.box(.05,.075,.014,Oe,0,0,.29),n.box(.011,.06,.011,Qt,0,-0,.12),Ln(n,-.01,.03,.08);break}case"mp5k":{n.box(.044,.062,.22,Ke,0,0,-.05),n.cyl(.0095,.0095,.18,_t,0,.012,-.28,8),n.cyl(.0125,.0125,.03,_t,0,.012,-.4,8);for(let s=0;s<3;s++)n.box(.028,.006,.01,Ye,0,.012,-.4-s*.012);n.box(.046,.05,.16,Ke,0,-.008,-.24);for(let s=0;s<5;s++)n.box(.048,.003,.14,Ki,0,.012-s*.012,-.24);n.box(.032,.05,.03,Ke,0,-.07,-.3);for(let s=0;s<4;s++)n.box(.034,.004,.032,Ye,0,-.05-s*.012,-.3);n.cylY(.014,.022,_t,0,.046,-.01,8),n.box(.008,.028,.01,_t,0,.044,-.36),n.cylY(.01,.01,_t,0,.048,-.37,8),n.box(.036,.04,.07,Ke,0,-.03,.08),n.box(.034,.075,.046,Ke,0,-.075,.09,-.3,0,0),n.box(.008,.018,.012,we,-.024,-.02,.07),n.box(.028,.1,.045,Ke,0,-.08,-.07,.07,0,0),n.box(.028,.08,.045,Ke,0,-.17,-.052,.17,0,0),n.box(.03,.012,.048,Qt,0,-.215,-.04,.17,0,0),n.box(.012,.016,.07,Qt,0,0,.14),n.box(.04,.05,.018,Ki,0,0,.18),n.cyl(.011,.011,.03,Qt,0,0,.205,8),n.box(.008,.008,.05,we,.026,.018,-.07),Ln(n,-.01,.06,.07);break}case"galil":{n.box(.042,.062,.34,Ji,0,0,-.08),n.box(.044,.014,.34,Oe,0,.037,-.08),n.cyl(.0115,.0115,.3,_t,0,.02,-.44,8),n.cyl(.015,.015,.07,_t,0,.02,-.74,8);for(let s=0;s<3;s++)n.box(.006,.036,.01,Ye,0,.02,-.73+s*.018);n.cyl(.014,.014,.03,Qt,0,.026,-.56,8),n.cyl(.008,.008,.2,Qt,0,.046,-.48,6),n.box(.054,.046,.22,Ke,0,-.005,-.36);for(let s=0;s<8;s++)n.box(.056,.048,.005,Ki,0,-.005,-.455+s*.026);n.box(.022,.04,.012,_t,0,.065,-.62),n.box(.004,.026,.004,we,0,.09,-.62),n.box(.008,.044,.01,_t,-.011,.066,-.62),n.box(.008,.044,.01,_t,.011,.066,-.62),n.box(.044,.01,.012,_t,0,.056,-.05),n.box(.01,.03,.012,_t,.014,.07,-.05),n.box(.01,.03,.012,_t,-.014,.07,-.05),n.box(.012,.012,.012,Qt,.032,.02,-.07),n.box(.008,.008,.07,we,.026,.022,-.1),n.box(.034,.095,.05,Oe,0,-.08,-.08,.1,0,0),n.box(.034,.085,.05,Oe,0,-.16,-.055,.25,0,0);for(let s=0;s<4;s++)n.box(.036,.003,.05,_t,0,-.06-s*.03,-.075+s*.012,.18,0,0);n.box(.034,.075,.046,Ke,0,-.075,.085,-.3,0,0),n.box(.01,.012,.22,Qt,.02,.012,.28),n.box(.01,.012,.22,Qt,-.02,.012,.28),n.box(.01,.07,.012,Qt,.02,-.02,.2),n.box(.01,.06,.012,Qt,-.02,-.02,.2),n.box(.054,.08,.016,Ye,0,-.01,.395),Ln(n,-.01,.045,.08);break}case"commando":{n.box(.04,.052,.2,Ji,0,0,-.01),n.box(.038,.04,.14,Ji,0,-.045,.01),n.box(.01,.026,.05,_t,0,.048,0),n.box(.01,.008,.14,Oe,0,.066,-.02),n.box(.01,.018,.012,_t,0,.058,.04),n.cylY(.01,.02,_t,0,.03,.06,8),n.box(.024,.012,.05,_t,0,.027,.08),n.cyl(.0105,.0105,.34,_t,0,.012,-.32,8),n.box(.048,.056,.15,Ke,0,-.006,-.19);for(let s=0;s<6;s++)n.box(.05,.003,.14,Ki,0,.018-s*.012,-.19);n.cyl(.0165,.0165,.17,Qt,0,.012,-.6,10);for(let s=0;s<4;s++)n.box(.036,.003,.008,_t,0,.012,-.55-s*.03);n.box(.012,.05,.02,_t,0,.044,-.38),n.box(.004,.02,.004,we,0,.07,-.38),n.box(.032,.1,.05,Oe,0,-.1,-.03,.08,0,0),n.box(.032,.012,.052,_t,0,-.155,-.02,.08,0,0);for(let s=0;s<4;s++)n.box(.034,.003,.05,_t,0,-.07-s*.025,-.03,.08,0,0);n.box(.034,.075,.046,Ke,0,-.092,.09,-.3,0,0),n.box(.014,.014,.1,Oe,0,-.018,.2),n.box(.04,.052,.2,Ke,0,-.03,.27,.05,0,0),n.box(.042,.06,.014,Ye,0,-.03,.375,.05,0,0),n.box(.01,.014,.02,we,.021,-.016,0),Ln(n,-.02,.04,.08);break}case"rpk":{n.box(.044,.064,.3,Ji,0,0,-.1),n.box(.046,.014,.3,Oe,0,.038,-.1),n.cyl(.0125,.0125,.52,_t,0,.02,-.52,8),n.cyl(.0145,.0145,.05,_t,0,.02,-.82,8);for(let s=0;s<3;s++)n.box(.034,.006,.01,Ye,0,.02,-.82-s*.012);n.cyl(.01,.01,.34,Qt,0,.048,-.52,6),n.box(.05,.05,.24,En(),0,-.008,-.44),n.box(.044,.014,.18,Ri(),0,.032,-.45),n.box(.012,.036,.012,_t,0,.06,-.78),n.box(.03,.01,.014,_t,0,.086,-.78),n.box(.024,.018,.026,_t,0,.052,-.14),n.cyl(.004,.004,.18,Qt,-.016,-.04,-.68,5),n.cyl(.004,.004,.18,Qt,.016,-.04,-.68,5),n.box(.044,.016,.02,Qt,0,-.03,-.6),n.box(.034,.1,.06,Ho,0,-.1,-.1,.06,0,0),n.box(.034,.1,.06,Ho,0,-.2,-.085,.14,0,0),n.box(.036,.014,.064,_t,0,-.255,-.07,.14,0,0);for(let s=0;s<6;s++)n.box(.036,.003,.06,Ke,0,-.06-s*.034,-.1+s*.01,.1,0,0);n.box(.034,.075,.046,Ri(),0,-.075,.08,-.3,0,0),n.box(.048,.074,.3,En(),0,-.01,.31,0,0,0),n.box(.044,.05,.12,En(),0,0,.14),n.box(.05,.084,.014,Ye,0,-.02,.465),n.box(.008,.008,.05,we,.028,.02,-.05),n.box(.012,.016,.014,we,.03,.02,-.02),Ln(n,-.01,.045,.08);break}case"raygun":{n.cyl(.04,.04,.26,Oe,0,0,-.03,14),n.cyl(.03,.025,.2,Qt,0,0,-.27,12);for(let s=0;s<4;s++){let o=new mt(new Ls(.036-s*.003,.008,6,14),yc);o.position.set(0,0,-.14-s*.05),e.add(o)}n.cyl(.02,.012,.1,vr,0,0,-.43,10),n.cyl(.014,.014,.012,yc,0,0,-.485,10),n.box(.012,.13,.16,vr,0,.09,-.1),n.box(.012,.1,.12,sd(),0,-.07,-.13),n.box(.1,.012,.12,sd(),0,.01,-.12),n.cyl(.018,.018,.1,vr,.052,.012,0,8),n.cyl(.018,.018,.1,vr,-.052,.012,0,8),n.cyl(.022,.022,.014,Qt,.052,.012,.055,8),n.cyl(.022,.022,.014,Qt,-.052,.012,.055,8),n.box(.05,.1,.06,Qt,0,-.08,.05,-.3,0,0);for(let s=0;s<3;s++)n.box(.052,.006,.062,_t,0,-.06-s*.02,.05-s*.006,-.3,0,0);n.box(.06,.07,.16,Oe,0,-.01,.17),n.cyl(.03,.03,.012,yc,0,-.01,.255,10),n.box(.012,.04,.1,vr,0,.055,.1),Ln(n,-0,0,.08);break}default:n.box(.05,.07,.4,Qt,0,0,-.2)}if(!t){let[s,o]=i.grip;HM(e,0,s+.006,o),i.fore?ed(e,0,i.fore[0],i.fore[1]):ed(e,-.012,-.075,.035,!1)}return{group:e,muzzle:new U(0,0,i.muzzle)}}var id=null,sd=()=>id||(id=ze(5922406));var yt={SKIN:0,SHIRT:1,PANTS:2,DARK:3,BONE:4,BLOOD:5,HAIR:6,SLEEVE:7,MOUTH:8,LOWLEG:9,RIB:10,SCALP:11},ad=new te,qM=new ln,YM=new bn,oi=(r,t,e,n=7)=>new Pe(r,t,e,n,1),jt=(r,t,e)=>new se(r,t,e);function Ut(r,t,e,n,i,s=0,o=0,a=0,l=1,c=1,h=1){let u=r.clone();return ad.compose(new U(e,n,i),qM.setFromEuler(YM.set(s,o,a)),new U(l,c,h)),u.applyMatrix4(ad),u.setAttribute("role",new ie(new Float32Array(u.attributes.position.count).fill(t),1)),u}var ji=r=>Ku(r,!1),vc=null;function ZM(){if(vc)return vc;let r={};r.pelvis=ji([Ut(oi(.2,.18,.26,8),yt.PANTS,0,0,0,0,0,0,1.2,1,.78),Ut(jt(.46,.05,.22),yt.DARK,0,.12,0),Ut(jt(.06,.05,.02),yt.BONE,0,.12,.115)]);let t=[];for(let e=0;e<6;e++){let n=e/6*Math.PI*2;t.push(Ut(jt(.1+e%2*.03,.13+e%3*.05,.012),yt.SHIRT,Math.sin(n)*.255,0-e%3*.015,Math.cos(n)*.16,.12,n,0))}return r.torso=ji([Ut(oi(.21,.17,.58,8),yt.SHIRT,0,.31,0,0,0,0,1.3,1,.78),Ut(jt(.58,.11,.23),yt.SHIRT,0,.58,0),Ut(jt(.5,.05,.2),yt.SHIRT,0,.03,0),Ut(jt(.14,.03,.05),yt.SHIRT,-.09,.64,.1,.2,0,-.5),Ut(jt(.14,.03,.05),yt.SHIRT,.09,.64,.1,.2,0,.5),Ut(jt(.1,.17,.012),yt.BLOOD,.1,.35,.168),Ut(jt(.018,.012,.1),yt.RIB,.07,.4,.17,0,0,0),Ut(jt(.018,.012,.1),yt.RIB,.07,.36,.17),Ut(jt(.018,.012,.1),yt.RIB,.07,.32,.17),Ut(jt(.018,.012,.1),yt.RIB,.07,.28,.17),Ut(jt(.1,.012,.22),yt.DARK,0,.02,0),...t]),r.head=ji([Ut(oi(.05,.055,.12,6),yt.SKIN,0,.05,0),Ut(oi(.112,.092,.24,8),yt.SKIN,0,.22,0,0,0,0,1,1,1.04),Ut(jt(.13,.06,.15),yt.SKIN,0,.11,.025),Ut(jt(.085,.03,.02),yt.MOUTH,0,.115,.106),Ut(jt(.03,.05,.04),yt.SKIN,0,.17,.118,.2),Ut(jt(.18,.025,.03),yt.SKIN,0,.255,.105),Ut(jt(.02,.05,.04),yt.SKIN,-.115,.2,0),Ut(jt(.02,.05,.04),yt.SKIN,.115,.2,0),Ut(jt(.2,.05,.23),yt.HAIR,0,.325,-.005,0,0,0,1,1,1),Ut(jt(.04,.12,.2),yt.HAIR,-.1,.27,-.02),Ut(jt(.04,.12,.2),yt.HAIR,.1,.27,-.02),Ut(jt(.2,.14,.04),yt.HAIR,0,.26,-.115),Ut(jt(.05,.03,.01),yt.BLOOD,.06,.3,.118,0,0,.5),Ut(jt(.012,.09,.012),yt.BLOOD,.045,.07,.115)]),r.upperArm=ji([Ut(oi(.062,.05,.31,7),yt.SLEEVE,0,-.155,0),Ut(jt(.045,.1,.012),yt.SLEEVE,.03,-.3,.04,0,0,.15),Ut(jt(.04,.12,.012),yt.SLEEVE,-.025,-.3,-.04,0,0,-.1)]),r.foreArm=ji([Ut(oi(.047,.036,.26,7),yt.SKIN,0,-.13,0),Ut(oi(.05,.047,.08,7),yt.SLEEVE,0,-.04,0),Ut(jt(.07,.085,.032),yt.SKIN,0,-.3,0),Ut(jt(.014,.06,.014),yt.SKIN,-.026,-.37,.006,-.25),Ut(jt(.014,.065,.014),yt.SKIN,-.009,-.375,.008,-.3),Ut(jt(.014,.065,.014),yt.SKIN,.009,-.375,.008,-.3),Ut(jt(.014,.055,.014),yt.SKIN,.026,-.365,.006,-.25),Ut(jt(.012,.04,.014),yt.SKIN,.045,-.3,.02,0,0,-.5),Ut(jt(.03,.02,.012),yt.BLOOD,.01,-.12,.04)]),r.thigh=ji([Ut(oi(.105,.078,.43,7),yt.PANTS,0,-.215,0),Ut(jt(.06,.07,.012),yt.PANTS,.06,-.38,.07,0,0,.2)]),r.shin=ji([Ut(oi(.075,.052,.4,7),yt.LOWLEG,0,-.2,0),Ut(jt(.1,.07,.24),yt.DARK,0,-.43,.045),Ut(jt(.09,.03,.08),yt.DARK,0,-.455,.12),Ut(jt(.05,.1,.012),yt.PANTS,.03,-.32,.06,0,0,-.2),Ut(jt(.04,.03,.012),yt.BLOOD,-.02,-.12,.06)]),vc=r,r}var ld=[8026752,5913396,4016728,6971464,4860730,9079418,3095855,6961706],cd=[3882826,4866100,3095098,5260858,2763312,5917515],hd=[8359800,9279368,7637616,10132104,6716008],ud=[1709072,3811866,6974054,2759184,4864544],xn=Array.from({length:12},()=>new It),bc=null,wc=null,Sc=null;function dd(){bc=bc||ku(),wc=wc||Gu(),Sc=Sc||Hu();let r=ZM(),t=new Ht({map:bc,vertexColors:!0,color:16777215}),e=new ce({map:wc,transparent:!0,depthWrite:!1}),n=[],i=R=>{let M=r[R].clone();M.setAttribute("color",new ye(new Float32Array(M.attributes.position.count*3),3));let y=new mt(M,t);return n.push(y),y},s=new xe,o=new xe;s.add(o);let a=new mt(new Le(1.1,1.1).rotateX(-Math.PI/2),new ce({map:Sc,transparent:!0,depthWrite:!1,opacity:.8}));a.position.y=.025,a.renderOrder=1,s.add(a);let l=i("pelvis");l.position.y=.93,o.add(l);let c=new xe;c.position.y=1,o.add(c);let h=i("torso");c.add(h);let u=new xe;u.position.set(0,.62,0),c.add(u);let d=i("head");u.add(d);let f=new mt(new Le(.205,.205),e);f.position.set(0,.2,.117),d.add(f);let g=R=>{let M=i("upperArm");M.position.set(R*.33,.58,0),c.add(M);let y=i("foreArm");return y.position.y=-.3,M.add(y),[M,y]},[x,m]=g(-1),[p,w]=g(1),b=R=>{let M=i("thigh");M.position.set(R*.115,.92,0),o.add(M);let y=i("shin");return y.position.y=-.43,M.add(y),[M,y]},[v,L]=b(-1),[C,P]=b(1);return s.userData={body:o,torsoPivot:c,neck:u,head:d,armL:x,armR:p,foreL:m,foreR:w,legL:v,legR:C,shinL:L,shinR:P,mat:t,meshes:n,blob:a,flash:0,limp:0},s}function fd(r,t){let e=r.userData,n=Math.imul(t.id+7,2654435761)>>>0,i=(n&3)===0,s=(n>>2&3)===0,o=(n>>4&1)===1,a=(n>>5&3)===0,l=ld[t.outfit%ld.length],c=cd[(t.outfit+(n>>8))%cd.length],h=hd[t.skin%hd.length],u=ud[(n>>11)%ud.length],d=(g,x,m=1)=>xn[g].setHex(x).multiplyScalar(m);d(yt.SKIN,h),d(yt.SHIRT,l),d(yt.PANTS,c),d(yt.DARK,1841688),d(yt.BONE,13616806),d(yt.BLOOD,5901324),d(yt.HAIR,u),d(yt.MOUTH,2754568),d(yt.SCALP,h,.75),xn[yt.SLEEVE].copy(s?xn[yt.SKIN]:xn[yt.SHIRT]),xn[yt.LOWLEG].copy(a?xn[yt.SKIN]:xn[yt.PANTS]),xn[yt.RIB].copy(o?xn[yt.BONE]:xn[yt.SHIRT]),i&&xn[yt.HAIR].copy(xn[yt.SCALP]);for(let g of e.meshes){let x=g.geometry.attributes.role,m=g.geometry.attributes.color;for(let p=0;p<x.count;p++){let w=xn[x.getX(p)];m.setXYZ(p,w.r,w.g,w.b)}m.needsUpdate=!0}e.mat.emissive.setHex(0),e.limp=(n>>14)%4===0?1:0,e.hunch=.05+(n>>16&7)*.025,e.phase=(n>>19&15)/16*6;let f=.95+t.id*37%13/100;r.scale.set(f*(.94+(n>>6&3)*.04),f,f)}function pd(r,t,e){let n=r.userData,i=t.anim,s=t.type==="walk"?.55:t.type==="run"?.85:1.1,o=0,a=-1.35,l=0,c=.12,h=0,u=0;switch(t.state){case"toWin":o=Math.sin(i)*.7,l=Math.sin(i*.5)*.15,c=.1;break;case"tear":{let b=t.swing?1:0;a=-2.2+Math.sin(i*2.6)*.9*(.4+b),o=0,c=.18+b*.15;break}case"climb":o=Math.sin(i*2)*.9,a=-1.9,c=.2;break;case"hunt":if(t.attackT>=0){let b=Math.min(1,t.attackT/.42);a=-2.3+b*2,c=.1+b*.4,o=0}else o=Math.sin(i)*(.55+s*.35),a=t.type==="sprint"?-.5+Math.sin(i)*.7:-1.3+Math.sin(i*.5)*.1,l=t.type==="walk"?Math.sin(i*.5)*.18:0,c=t.type==="walk"?.12:t.type==="run"?.28:.5;break;case"dead":{let b=Math.min(1,t.deadT/.55);h=-1.55*b*b,u=(1-.25)*b*0,o=0,a=-1.3+b*1.2,c=0;break}}let d=n.limp?.55:1,f=o,g=-o*d;n.legL.rotation.x=f,n.legR.rotation.x=g;let x=t.state==="dead"?0:1.15;n.shinL.rotation.x=Math.max(0,f)*x+(t.state==="hunt"?.12:.04),n.shinR.rotation.x=Math.max(0,g)*x+(t.state==="hunt"?.12:.04)+(n.limp?.25:0);let m=n.phase||0,p=t.state==="dead"?-.2:t.state==="tear"?-.5+Math.sin(i*2.6)*.4:t.type==="sprint"&&t.state==="hunt"?-1.2:-.35+Math.sin(i*.5+m)*.15;n.foreL.rotation.x=p,n.foreR.rotation.x=p*(n.limp?.5:1),n.foreL.rotation.z=.08,n.foreR.rotation.z=-.08,n.neck.rotation.x=t.state==="dead"?.2:(n.hunch||.1)+(t.state==="hunt"?.1:0),n.neck.rotation.y=t.state==="hunt"?Math.sin(i*.35+m)*.25:0,n.armL.rotation.x=a+l,n.armR.rotation.x=a-l,n.armL.rotation.z=.06,n.armR.rotation.z=-.06,n.torsoPivot.rotation.x=c,n.head.rotation.z=t.state==="hunt"?Math.sin(i*.7+m)*.2+(n.limp?.12:0):0,n.head.rotation.x=t.state==="dead"?.3:.05,n.torsoPivot.rotation.z=t.state==="hunt"?Math.sin(i)*.06+(n.limp?.08:0):0,n.torsoPivot.rotation.y=t.state==="hunt"?Math.sin(i)*.12:0,n.body.rotation.x=h,n.body.position.y=t.state==="dead"?Math.max(0,.9*Math.sin(Math.min(1,t.deadT/.55)*Math.PI/2))*0+h*-.05:Math.abs(Math.sin(i))*.04*(t.state==="hunt"?1:0),n.body.position.z=t.state==="dead"?h*.35:0,n.blob.visible=t.state!=="dead"||t.deadT<1.5,n.blob.material.opacity=t.state==="rise"?.2:.8;let w=t.hitFlash>0?.55:0;w!==n.flash&&(n.mat.emissive.setRGB(w,0,0),n.flash=w)}var Bi=4.5,Ec=(r,t,e)=>Math.max(t,Math.min(e,r));function Tc(r,t,e){let n=r.attributes.uv;for(let i=0;i<n.count;i++)n.setY(i,t+n.getY(i)*(e-t));return n.needsUpdate=!0,r}var qo=class{constructor(t,e,n,i){this.max=t,this.grav=n,this.fade=i,this.next=0,this.floor=null,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.base=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.ttl=new Float32Array(t);for(let o=0;o<t;o++)this.pos[o*3+1]=-100;let s=new Te;s.setAttribute("position",new ye(this.pos,3)),s.setAttribute("color",new ye(this.col,3)),this.points=new Gs(s,e),this.points.frustumCulled=!1}emit(t,e,n,i,s,o,a,l,c,h){let u=this.next;this.next=(u+1)%this.max;let d=u*3;this.pos[d]=t,this.pos[d+1]=e,this.pos[d+2]=n,this.vel[d]=i,this.vel[d+1]=s,this.vel[d+2]=o,this.life[u]=a,this.ttl[u]=a,this.base[d]=l,this.base[d+1]=c,this.base[d+2]=h,this.col[d]=l,this.col[d+1]=c,this.col[d+2]=h}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0)continue;let n=e*3;if(this.life[e]-=t,this.life[e]<=0){this.pos[n+1]=-100;continue}this.vel[n+1]-=this.grav*t,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t;let i=(this.floor?this.floor(this.pos[n],this.pos[n+2]):0)+.03;if(this.pos[n+1]<i&&(this.pos[n+1]=i,this.vel[n]*=.3,this.vel[n+1]=0,this.vel[n+2]*=.3),this.fade){let s=this.life[e]/this.ttl[e];this.col[n]=this.base[n]*s,this.col[n+1]=this.base[n+1]*s,this.col[n+2]=this.base[n+2]*s}}this.points.geometry.attributes.position.needsUpdate=!0,this.fade&&(this.points.geometry.attributes.color.needsUpdate=!0)}},Yo=class{constructor(t,e,n="medium"){this.canvas=t,this.q=Ys[n]||Ys.medium;let i=new Eo({canvas:t,antialias:this.q.antialias,powerPreference:"high-performance",alpha:!1});this.gl=i,i.autoClear=!1,i.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.pixelRatio)),i.outputColorSpace=nn,i.toneMapping=nc,i.toneMappingExposure=1.5,this.scene=null,this.attachGame(e)}disposeAll(){let t=e=>e.traverse(n=>{n.geometry&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(i=>{i.map&&i.map.dispose(),i.dispose()})});this.scene&&t(this.scene),this.vmScene&&t(this.vmScene)}attachGame(t){this.disposeAll(),this.game=t,this.floorAt=t.map.smooth?((e,n)=>t.map.hAtF(e,n)):((e,n)=>t.map.hAt(Math.floor(e),Math.floor(n))),this.scene=new pr,this.scene.background=new It(460813),this.scene.fog=new Ps(1712176,.03),this.camera=new $e(74,1,.05,90),this.camera.rotation.order="YXZ",this.time=0,this.shake=0,this.flash=0,this.tex={glow:Lu(),fog:Wu()},t.map.kind==="forest"?Yu(this):(this.camera.far=90,this.gl.toneMappingExposure=1.65,this.scene.add(new $i(6977184,3.4)),this.scene.add(new Us(9412812,4864558,1.4))),this.buildLights(),this.buildWorld(),this.buildProps(),t.map.kind!=="forest"&&Xu(this),this.buildFx(),this.buildViewmodel(),this.rigs=new Map,this.freeRigs=[],this.zGroup=new xe,this.scene.add(this.zGroup),this.resize()}resize(){let t=window.innerWidth,e=window.innerHeight;this.gl.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.vmCam.aspect=t/e,this.vmCam.updateProjectionMatrix()}buildLights(){let t=this.game,e=this.q.lamps;this.slots=[];for(let i=0;i<e;i++){let s=new Ns(16752736,0,24,1.6);this.scene.add(s),this.slots.push({light:s,lamp:null,k:0,target:0})}this.fxLight=new Ns(16755285,0,14,1.5),this.scene.add(this.fxLight),this.fxLightT=0;let n=new wn(.12,8,6);this.lampMeshes=[],t.map.lamps.forEach((i,s)=>{let o=new mt(n,new ce({color:i.color}));if(o.position.set(i.x,i.y,i.z),this.scene.add(o),t.map.kind==="forest"){if(i.pole!==null){let l=new mt(new Pe(.05,.07,i.y-i.pole,5),new Ht({color:3812642}));l.position.set(i.x,i.pole+(i.y-i.pole)/2,i.z),this.scene.add(l);let c=new mt(new se(.26,.34,.26),new ce({color:i.color,transparent:!0,opacity:.85}));c.position.copy(o.position),c.position.y-=.05,this.scene.add(c)}}else{let l=new mt(new Pe(.015,.015,Bi-i.y,4),new ce({color:1380622}));l.position.set(i.x,i.y+(Bi-i.y)/2,i.z),this.scene.add(l)}let a=new cn(new rn({map:this.tex.glow,color:i.color,transparent:!0,opacity:.7,blending:Ue,depthWrite:!1}));a.scale.set(2.4,2.4,1),a.position.copy(o.position),this.scene.add(a),this.lampMeshes.push({m:o,sp:a,base:.7})})}updateLights(t){let e=this.game,n=e.player,i=e.map.lamps,s=this.slots.length,o=i.map((l,c)=>({i:c,d:(l.x-n.x)**2+(l.z-n.z)**2+.6*(l.y-(n.y+1.6))**2})).sort((l,c)=>l.d-c.d).slice(0,s).map(l=>l.i);for(let l of this.slots)l.lamp!==null&&!o.includes(l.lamp)&&(l.target=0,l.k<=.02&&(l.lamp=null));for(let l of o){if(this.slots.some(u=>u.lamp===l)){this.slots.find(u=>u.lamp===l).target=1;continue}let c=this.slots.find(u=>u.lamp===null);if(!c)continue;c.lamp=l,c.target=1,c.k=0;let h=i[l];c.light.position.set(h.x,h.y-.2,h.z),c.light.color.setHex(h.color),c.light.distance=h.d*1.3}let a=this.time;for(let l of this.slots){if(l.k+=(l.target-l.k)*Math.min(1,t*4),l.lamp===null){l.light.intensity=0;continue}let c=i[l.lamp],h=.9+.1*Math.sin(a*11+l.lamp*3)*Math.sin(a*5.3+l.lamp);l.lamp%3===1&&Math.sin(a*.55+l.lamp*5)>.93&&(h*=.2),l.light.intensity=c.i*46*l.k*h}this.lampMeshes.forEach((l,c)=>{let h=1;c%3===1&&Math.sin(a*.55+c*5)>.93&&(h=.25),l.sp.material.opacity=l.base*h,l.m.material.color.setHex(e.map.lamps[c].color).multiplyScalar(.4+.6*h)}),this.fxLightT=Math.max(0,this.fxLightT-t),this.fxLight.intensity=this.fxLightT>0?this.fxLightI*(this.fxLightT/this.fxLightDur):0}fxFlash(t,e,n,i,s,o){this.fxLight.position.set(t,e,n),this.fxLight.color.setHex(i),this.fxLightI=s,this.fxLightDur=o,this.fxLightT=o}buildWorld(){if(this.game.map.kind==="forest")return Zu(this);let t=this.game,e=t.map,n=e.W,i=e.H,s=(R,M,y)=>y==="T"?"stage":R>=28&&R<=31&&M>=14&&M<=32?"carpet":R>=12&&R<=47&&M>=14&&M<=32?"wood":R>=22&&R<=37&&M>=33?"tile":R>=3&&R<=22&&M>=33?"wood":R>=37&&M>=33?"concrete":R>=11&&R<=48&&M>=4&&M<=33?"carpet":"plank";this.buildFloor(s);let o=pc();o.repeat.set(n/2,i/2);let a=new mt(new Le(n,i),new Ht({map:o}));a.rotation.x=Math.PI/2,a.position.set(n/2,Bi,i/2),this.scene.add(a);for(let R of e.ceilings){let M=R.x1-R.x0,y=R.z1-R.z0,_=pc();_.repeat.set(M/2,y/2);let S=new mt(new Le(M,y),new Ht({map:_}));S.rotation.x=Math.PI/2,S.position.set(R.x0+M/2,R.y,R.z0+y/2),this.scene.add(S)}let l=Iu(),c=new Ht({map:l}),h={wall:[],low:[],high:[],seat:[],crate:[]},u=(R,M)=>{let y=e.at(R,M);return y!==" "&&y!=="#"};for(let R=0;R<i;R++)for(let M=0;M<n;M++){let y=e.g[R][M],_=u(M+1,R)||u(M-1,R)||u(M,R+1)||u(M,R-1);y==="#"&&_?h.wall.push([M,R]):_n(y)||y==="u"||y==="x"||y==="y"||y==="z"||y==="b"||y==="k"?_n(y)&&h.wall.push([M,R]):y==="w"?(h.low.push([M,R]),h.high.push([M,R])):y==="q"?h.seat.push([M,R]):y==="c"&&h.crate.push([M,R])}let d=(R,M,y,_,S=!1)=>{let T=new kn(R,M,Math.max(1,y.length)),I=new te;return y.forEach(([W,G],O)=>{I.makeTranslation(W+.5,_+(S?e.hAt(W,G):0),G+.5),T.setMatrixAt(O,I)}),T.count=y.length,T.instanceMatrix.needsUpdate=!0,this.scene.add(T),T};d(new se(1,Bi,1),c,h.wall,Bi/2);{let R=new Map;for(let[M,y]of h.wall){let _=0;for(let[S,T]of[[1,0],[-1,0],[0,1],[0,-1]]){let I=e.at(M+S,y+T);I===" "||I==="#"||I==="w"||_n(I)||(_=Math.min(_,e.hAt(M+S,y+T)))}if(_<-.01){let S=Math.round(-_*10)/10;R.has(S)||R.set(S,[]),R.get(S).push([M,y])}}for(let[M,y]of R)d(Tc(new se(1,M,1),.02,.2),c,y,-M/2)}d(Tc(new se(1,.9,1),0,.2),c,h.low,.45),d(Tc(new se(1,2.1,1),.533,1),c,h.high,3.45),e.kind!=="forest"&&(h.crate=h.crate.filter(([R,M])=>!xc.some(([y,_])=>y===R&&_===M)));let f=Sn("#5b3f27",32);f.repeat.set(1,1),d(new se(1,1.1,1),new Ht({map:f}),h.crate,.55,!0);let g=new Ht({map:mc(),color:13404296}),x=d(new se(.82,.42,.72),g,h.seat,.25,!0),m=new kn(new se(.82,.78,.12),g,Math.max(1,h.seat.length));{let R=new te;h.seat.forEach(([M,y],_)=>{R.makeTranslation(M+.5,.62+e.hAt(M,y),y+.88),m.setMatrixAt(_,R)}),m.count=h.seat.length,this.scene.add(m)}let p=new Ht({map:mc(),side:Je}),w=(R,M,y,_=0)=>{let S=M-R,T=new mt(new Le(S,Bi-.3),p.clone());T.material.map=T.material.map.clone(),T.material.map.repeat.set(S/1.2,1),T.material.map.needsUpdate=!0,T.position.set((R+M)/2,(Bi-.3)/2+.3,y),T.rotation.y=_,this.scene.add(T)};w(13,19.6,5.12),w(23.4,36.6,5.12),w(40.4,46,5.12),this.winViews=[];let b=Pu(),v=new Ht({map:b}),L=new Ht({color:1905421}),C=new ce({color:2110556,fog:!1});for(let R of e.windows){let M=new xe,y=Math.atan2(-R.t.z,R.t.x);M.rotation.y=y,M.position.set(R.cx-R.n.x*.36,R.fh,R.cz-R.n.z*.36);let _=R.width,S=(W,G,O,N,Z)=>{let j=new mt(new se(W,G,O),L);j.position.set(N,Z,0),M.add(j)};S(_+.1,.1,.18,0,.9),S(_+.1,.1,.18,0,2.4),S(.1,1.6,.18,-_/2,1.65),S(.1,1.6,.18,_/2,1.65);let T=[];for(let W=0;W<6;W++){let G=new mt(new se(_*.98+.06,.21,.06),v);G.position.set((W*37%7-3)*.02,.98+W*.25,W%2?.04:-.04),G.rotation.z=(W*53%9-4)*.018,M.add(G),T.push(G)}this.scene.add(M);let I=new mt(new Le(_+1.5,3.2),C);I.position.set(R.cx+R.n.x*.9,1.65+R.fh,R.cz+R.n.z*.9),I.rotation.y=Math.atan2(-R.n.x,-R.n.z),this.scene.add(I),this.winViews.push({w:R,planks:T,shown:6})}this.doorViews={};let P=zo();for(let R of Object.values(e.doors)){let M=R.rect.x1-R.rect.x0,y=R.rect.z1-R.rect.z0,_=P.clone();_.needsUpdate=!0,_.repeat.set(R.vertical?y/2:M/2,1);let S=new Ht({map:_}),T=Bi-R.base,I=R.base+T/2,W=new mt(new se(M,T,y),S),G=new xe;G.position.set(R.cx,I,R.cz),G.add(W);let O=new ce({map:Ai([{text:R.name,size:26,color:"#e8dcc0"},{text:"ABRIR  "+R.price,size:44,color:"#ffcc33",shadow:"#000"}],{w:320,h:140,bg:"rgba(10,8,6,0.85)",border:"#a98a4a"}),transparent:!0}),N=(j,it)=>{let gt=new mt(new Le(1.7,.75),O);gt.position.set(...j),gt.rotation.y=it,G.add(gt)},Z=1.65-T/2;R.vertical?(N([M/2+.02,Z,0],Math.PI/2),N([-M/2-.02,Z,0],-Math.PI/2)):(N([0,Z,y/2+.02],0),N([0,Z,-y/2-.02],Math.PI)),this.scene.add(G),this.doorViews[R.letter]={grp:G,open:!1,t:0,d:R,cy:I,hgt:T}}}buildFloor(t){let e=this.game.map,n=e.W,i=e.H,s=f=>f===" "||f==="#"||f==="w"||_n(f),o=[],a=[],l=[],c=[],h=(f,g,x,m,p)=>{let w=f[1][0]-f[0][0],b=f[1][1]-f[0][1],v=f[1][2]-f[0][2],L=f[2][0]-f[0][0],C=f[2][1]-f[0][1],P=f[2][2]-f[0][2],M=(b*P-v*C)*x[0]+(v*L-w*P)*x[1]+(w*C-b*L)*x[2]>=0?[0,1,2,0,2,3]:[0,3,2,0,2,1];for(let y of M)m.push(...f[y]),p.push(...g[y])};for(let f=0;f<i;f++)for(let g=0;g<n;g++){let x=e.g[f][g];if(s(x))continue;let m=e.hAt(g,f),p=g/n,w=(g+1)/n,b=1-f/i,v=1-(f+1)/i;h([[g,m,f],[g+1,m,f],[g+1,m,f+1],[g,m,f+1]],[[p,b],[w,b],[w,v],[p,v]],[0,1,0],o,a);for(let[L,C]of[[1,0],[0,1]]){let P=g+L,R=f+C;if(P>=n||R>=i||s(e.g[R][P]))continue;let M=e.hAt(P,R);if(Math.abs(M-m)<.01)continue;let y=Math.min(m,M),_=Math.max(m,M),S=m>M?1:-1,T=(_-y)/1.2;L?h([[P,y,f],[P,y,f+1],[P,_,f+1],[P,_,f]],[[0,0],[1,0],[1,T],[0,T]],[S,0,0],l,c):h([[g,y,R],[g+1,y,R],[g+1,_,R],[g,_,R]],[[0,0],[1,0],[1,T],[0,T]],[0,0,S],l,c)}}let u=(f,g,x)=>{let m=new Te;m.setAttribute("position",new ie(f,3)),m.setAttribute("uv",new ie(g,2)),m.computeVertexNormals(),this.scene.add(new mt(m,x))};u(o,a,new Ht({map:Du(e,t)}));let d=Sn("#2b1b11",28);d.repeat.set(1,1),u(l,c,new Ht({map:d,color:11571320}))}buildProps(){let t=this.game,e=t.map;for(let n of e.wallbuys){let i,s=1.6,o=1;n.grenades?i=Ai([{text:"GRANADAS",size:34,color:"#e6d9b0"},{text:"250",size:38,color:"#ffd24a"}],{w:256,h:160,bg:"rgba(8,8,10,0.92)",border:"#d2be8c"}):i=Uu(We[n.weapon]);let a=new ce({map:i}),l=new mt(new Le(s,o),a);l.position.set(n.x+.5+n.face.x*.505,1.55+n.fh,n.z+.5+n.face.z*.505),l.rotation.y=Math.atan2(n.face.x,n.face.z),this.scene.add(l)}for(let n of e.perks){let i=Rn[n.perk],s=new Ht({color:new It(i.color).multiplyScalar(.45)}),o=new ce({map:Ai([{text:"\u25AE",size:90,color:i.color},{text:i.name.toUpperCase(),size:30,color:"#f3ead2"},{text:String(i.cost),size:34,color:"#ffd24a"}],{w:256,h:384,bg:"#12100e",border:i.color})}),a=[s,s,s,s,s,s],l=n.face.x===1?0:n.face.x===-1?1:n.face.z===1?4:5;a[l]=o;let c=new mt(new se(.92,2.1,.92),a);c.position.set(n.cx,1.05+n.fh,n.cz),this.scene.add(c);let h=new mt(new se(.96,.16,.96),new ce({color:i.color}));h.position.set(n.cx,2.12+n.fh,n.cz),this.scene.add(h);let u=new cn(new rn({map:this.tex.glow,color:i.color,transparent:!0,opacity:.55,blending:Ue,depthWrite:!1}));u.scale.set(3,3,1),u.position.set(n.cx+n.face.x*.7,1.6+n.fh,n.cz+n.face.z*.7),this.scene.add(u)}for(let n of e.crates){let i=new xe;i.position.set(n.cx-n.face.x*.1,n.fh,n.cz-n.face.z*.1),i.rotation.y=Math.atan2(n.face.x,n.face.z);let s=new mt(new se(.8,.6,.5),new Ht({color:3820074}));s.position.y=.5,i.add(s);let o=new mt(new Le(.7,.3),new ce({map:Ai([{text:"MUNI\xC7\xC3O",size:52,color:"#f1e6c0"}],{w:256,h:100,bg:"#262d1c",border:"#8f9a60"})}));o.position.set(0,.55,.255),i.add(o),this.scene.add(i)}this.boxViews=e.boxLocs.map(n=>{let i=new xe;i.position.set(n.cx-n.face.x*.18,n.fh,n.cz-n.face.z*.18),i.rotation.y=Math.atan2(n.face.x,n.face.z);let s=new Ht({map:Sn("#3a2514",40),color:11176038}),o=new Ht({color:10255410}),a=new mt(new se(1.05,.55,.62),s);a.position.y=.4,i.add(a);for(let b of[-.45,.45]){let v=new mt(new se(.08,.58,.66),o);v.position.set(b,.4,0),i.add(v)}let l=new xe;l.position.set(0,.68,-.31),i.add(l);let c=new mt(new se(1.05,.12,.62),s);c.position.z=.31,l.add(c);let h=new mt(new Le(.4,.4),new ce({map:Ai([{text:"?",size:120,color:"#7fd0ff",shadow:"#2090ff"}],{w:128,h:128}),transparent:!0}));h.position.set(0,.45,.32),i.add(h);let u=new mt(new Pe(.28,.42,4,12,1,!0),new ce({color:6732799,transparent:!0,opacity:.28,blending:Ue,depthWrite:!1,side:Je}));u.position.y=2.65,u.visible=!1,i.add(u);let d=new cn(new rn({map:this.tex.glow,color:5614335,transparent:!0,opacity:0,blending:Ue,depthWrite:!1}));d.scale.set(3.5,3.5,1),d.position.y=1.1,i.add(d);let f=new xe,g=new Ht({color:8014378}),x=new mt(new wn(.14,8,6),g),m=new mt(new wn(.1,8,6),g);m.position.y=.2;let p=new mt(new wn(.04,6,4),g);p.position.set(-.08,.3,0);let w=p.clone();return w.position.x=.08,f.add(x,m,p,w),f.visible=!1,i.add(f),this.scene.add(i),i.visible=!1,{grp:i,lidPivot:l,beam:u,glow:d,bear:f,display:null,displayId:null}}),this.gunCache={}}gunModel(t,e){let n=t+(e?"d":"v");return this.gunCache[n]||(this.gunCache[n]=Xo(t,e)),this.gunCache[n]}buildFx(){let t=this.q;this.blood=new qo(t.particles,new Ei({size:.09,map:this.tex.glow,vertexColors:!0,transparent:!0,depthWrite:!1}),9,!1),this.sparks=new qo(t.particles,new Ei({size:.1,map:this.tex.glow,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ue}),7,!0),this.blood.floor=this.sparks.floor=this.floorAt,this.scene.add(this.blood.points,this.sparks.points),this.tracers=[];for(let e=0;e<14;e++){let n=new Te;n.setAttribute("position",new ye(new Float32Array(6),3));let i=new Bo(n,new Mr({color:16769952,transparent:!0,opacity:.7,blending:Ue,depthWrite:!1}));i.visible=!1,i.frustumCulled=!1,this.scene.add(i),this.tracers.push({ln:i,t:0})}this.tracerNext=0,this.booms=[];for(let e=0;e<4;e++){let n=new mt(new wn(1,12,8),new ce({color:16751155,transparent:!0,opacity:.8,blending:Ue,depthWrite:!1}));n.visible=!1,this.scene.add(n),this.booms.push({mesh:n,t:0,dur:.45,r:3})}this.boomNext=0,this.projSprites=[];for(let e=0;e<8;e++){let n=new cn(new rn({map:this.tex.glow,color:6750088,transparent:!0,blending:Ue,depthWrite:!1}));n.scale.set(.9,.9,1),n.visible=!1,this.scene.add(n),this.projSprites.push(n)}this.nadeMeshes=[];for(let e=0;e<4;e++){let n=new mt(new wn(.07,8,6),new Ht({color:3820074}));n.visible=!1,this.scene.add(n),this.nadeMeshes.push(n)}this.fogSprites=[];for(let e=0;e<t.fogParticles;e++){let n=new cn(new rn({map:this.tex.fog,color:9082032,transparent:!0,opacity:.05+Math.random()*.05,depthWrite:!1})),i=5+Math.random()*5;n.scale.set(i,i*.6,1),n.userData={vx:(Math.random()-.5)*.4,vz:(Math.random()-.5)*.4,ox:(Math.random()-.5)*28,oz:(Math.random()-.5)*28,y:.5+Math.random()*1.6},n.position.set(0,n.userData.y,0),this.scene.add(n),this.fogSprites.push(n)}}buildViewmodel(){this.vmScene=new pr,this.vmCam=new $e(58,1,.02,10),this.vmAmb=new $i(7370128,1.4),this.vmScene.add(this.vmAmb);let t=new Fs(16769216,2.2);t.position.set(-1,2,1),this.vmScene.add(t),this.vmFlashLight=new Ns(16755268,0,3,1.5),this.vmScene.add(this.vmFlashLight),this.vmRoot=new xe,this.vmRoot.scale.setScalar(.78),this.vmScene.add(this.vmRoot),this.vmCurrent=null,this.vmKick=0,this.vmFlash=0,this.vmMelee=0,this.vmReload=null,this.vmBob=0,this.flashSprite=new cn(new rn({map:this.tex.glow,color:16764006,transparent:!0,blending:Ue,depthWrite:!1,opacity:0})),this.flashSprite.scale.set(.3,.3,1),this.vmScene.add(this.flashSprite),this.vmId=null}setViewmodel(t){if(this.vmId===t)return;this.vmId=t,this.vmCurrent&&this.vmRoot.remove(this.vmCurrent);let e=this.gunModel(t,!1);this.vmCurrent=e.group,this.vmMuzzle=e.muzzle,this.vmRoot.add(e.group);let n=t==="raygun"?11206587:16764006;this.flashSprite.material.color.setHex(n),this.vmFlashLight.color.setHex(t==="raygun"?4521847:16755268)}updateViewmodel(t){let e=this.game,n=e.player,i=e.curSlot();this.setViewmodel(i.id);let s=We[i.id];this.vmKick=Math.max(0,this.vmKick-t*9),this.vmFlash=Math.max(0,this.vmFlash-t),this.vmMelee=Math.max(0,this.vmMelee-t);let o=n.ads,a=[.15,-.135,-.42],l=[0,-.125,-.27],c=a[0]+(l[0]-a[0])*o,h=a[1]+(l[1]-a[1])*o,u=a[2]+(l[2]-a[2])*o,d=n.moving?n.sprinting?1.6:1:0;this.vmBob+=t*(n.sprinting?11:7.5)*d;let f=1-o*.85;c+=Math.sin(this.vmBob)*.012*d*f,h+=Math.abs(Math.cos(this.vmBob))*.01*d*f,h+=Math.sin(this.time*1.4)*.002;let g=0,x=0,m=0;if(u+=this.vmKick*.07*s.kick*12,g+=this.vmKick*.12*(s.kick*12),n.sprinting&&(x+=.55,g-=.25,c-=.05,h-=.03),n.swapT>0){let b=n.swapT/.35;h-=b*.3,g-=b*.5}if(n.reload){let b=Ec(n.reload.t/n.reload.dur,0,1),v=Math.sin(b*Math.PI);h-=v*.16,g-=v*.5,m+=v*.3,c-=v*.05}if(this.vmMelee>0){let b=1-this.vmMelee/.3,v=Math.sin(b*Math.PI);u-=v*.22,x+=v*.8,g+=v*.3}this.vmRoot.position.set(c,h,u),this.vmRoot.rotation.set(g,x,m);let p=this.vmMuzzle;if(this.vmFlash>0){let b=this.vmFlash/.06,v=new U(p.x,p.y,p.z-.02).applyMatrix4(this.vmRoot.matrixWorld.identity().compose(this.vmRoot.position,new ln().setFromEuler(this.vmRoot.rotation),new U(1,1,1)));this.flashSprite.position.copy(v);let L=.25+Math.random()*.25;this.flashSprite.scale.set(L,L,1),this.flashSprite.material.opacity=Math.min(1,b*1.3),this.vmFlashLight.position.copy(v),this.vmFlashLight.intensity=6*b}else this.flashSprite.material.opacity=0,this.vmFlashLight.intensity=0;let w=99;for(let b of e.map.lamps)w=Math.min(w,Math.hypot(b.x-n.x,b.z-n.z));this.vmAmb.intensity=.9+1.4*Ec(1-w/14,0,1),this.vmCam.fov=58-o*12,this.vmCam.updateProjectionMatrix()}handleEvent(t){let e=this.game,n=e.player;switch(t.type){case"shot":{let i=We[t.weapon];this.vmKick=1,this.vmFlash=.06,this.fxFlash(n.x-Math.sin(n.yaw)*.8,n.y+1.6,n.z-Math.cos(n.yaw)*.8,t.weapon==="raygun"?4521847:16755268,i.pellets>1?70:45,.07),this.shake=Math.max(this.shake,i.pellets>1?.012:.004);break}case"tracers":{let i=this.camera,s=new U;i.getWorldDirection(s);let o=new U().crossVectors(s,new U(0,1,0)).normalize(),a=i.position.x+s.x*.6+o.x*.16,l=i.position.y-.13+s.y*.6,c=i.position.z+s.z*.6+o.z*.16,h=Math.min(3,t.ends.length);for(let u=0;u<h;u++){let d=this.tracers[this.tracerNext];this.tracerNext=(this.tracerNext+1)%this.tracers.length;let f=d.ln.geometry.attributes.position;f.setXYZ(0,a,l,c),f.setXYZ(1,t.ends[u][0],t.ends[u][1],t.ends[u][2]),f.needsUpdate=!0,d.ln.visible=!0,d.t=.06}break}case"impact":for(let i=0;i<4;i++)this.sparks.emit(t.x,t.y,t.z,(Math.random()-.5)*2+t.nx*1.5,Math.random()*2+.5,(Math.random()-.5)*2+t.nz*1.5,.35,1,.8,.4);break;case"zhit":{let i=t.kind==="explosive"?3:5;for(let s=0;s<i;s++)this.blood.emit(t.x,t.y,t.z,(Math.random()-.5)*2.5,Math.random()*2.2,(Math.random()-.5)*2.5,.8+Math.random()*.6,.45+Math.random()*.2,.02,.02);break}case"kill":for(let i=0;i<14;i++)this.blood.emit(t.x,(t.y||0)+.6+Math.random()*.9,t.z,(Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4,1.2,.4+Math.random()*.2,.02,.02);break;case"rise":for(let i=0;i<14;i++)this.blood.emit(t.x+(Math.random()-.5),t.y+.1,t.z+(Math.random()-.5),(Math.random()-.5)*2,1+Math.random()*2.5,(Math.random()-.5)*2,1,.3,.22,.12);break;case"boardTear":for(let i=0;i<8;i++)this.blood.emit(t.x,1.2+Math.random()*.6,t.z,(Math.random()-.5)*3,Math.random()*2.5,(Math.random()-.5)*3,1,.42,.28,.14);break;case"explosion":{let i=this.booms[this.boomNext];this.boomNext=(this.boomNext+1)%this.booms.length,i.t=i.dur,i.r=t.kind==="ray"?t.radius*.7:t.radius*.55,i.mesh.position.set(t.x,Math.max(this.floorAt(t.x,t.z)+.4,t.y),t.z),i.mesh.material.color.setHex(t.kind==="ray"?4521847:16751155),i.mesh.visible=!0;let s=t.kind==="ray"?[.3,1,.5]:[1,.7,.3];for(let a=0;a<26;a++)this.sparks.emit(t.x,t.y,t.z,(Math.random()-.5)*12,Math.random()*8,(Math.random()-.5)*12,.7,s[0],s[1],s[2]);this.fxFlash(t.x,Math.max(this.floorAt(t.x,t.z)+1,t.y+.5),t.z,t.kind==="ray"?4521847:16746547,180,.35);let o=Math.hypot(n.x-t.x,n.z-t.z);this.shake=Math.max(this.shake,Ec(.05*(1-o/14),0,.05));break}case"hurt":this.shake=Math.max(this.shake,.03);break;case"melee":this.vmMelee=.3;break;case"revive":this.flash=1;break}}syncZombies(t){let e=this.game,n=new Set;for(let i of e.zombies){n.add(i.id);let s=this.rigs.get(i.id);s||(s=this.freeRigs.pop()||dd(),fd(s,i),s.visible=!0,this.zGroup.add(s),this.rigs.set(i.id,s));let o=i.state==="dead"&&i.deadT>2.3?(i.deadT-2.3)*.7:0;s.position.set(i.x,(i.y||0)+(i.yOff||0)-o,i.z),s.rotation.y=i.yaw,pd(s,i,t)}for(let[i,s]of this.rigs)n.has(i)||(this.rigs.delete(i),this.zGroup.remove(s),s.visible=!1,this.freeRigs.push(s))}syncWorld(t){let e=this.game,n=e.map;for(let s of this.winViews){let o=s.w.boards;o!==s.shown&&(s.planks.forEach((a,l)=>{a.visible=l<o}),s.shown=o)}for(let s of Object.values(this.doorViews))if(s.d.open&&!s.open&&(s.open=!0,s.t=0),s.open&&s.grp.visible){s.t+=t/.9;let o=Math.min(1,s.t);s.grp.position.y=s.cy-o*o*(s.hgt+.2),o>=1&&(s.grp.visible=!1)}let i=e.box;this.boxViews.forEach((s,o)=>{if(s.grp.visible=o===i.loc,o!==i.loc)return;let a=i.state==="spinning"||i.state==="ready"||i.state==="leaving",l=a?-1.15:0;s.lidPivot.rotation.x+=(l-s.lidPivot.rotation.x)*Math.min(1,t*8),s.beam.visible=a,s.glow.material.opacity=a?.6+.25*Math.sin(this.time*6):0;let c=null,h=1.1;if(i.state==="spinning"?(c=i.display,h=.7+Math.min(1,i.t/i.spinDur)*.6):i.state==="ready"&&(c=i.display,h=1.3+Math.sin(this.time*3)*.05),s.displayId!==c&&(s.display&&s.grp.remove(s.display),s.display=null,s.displayId=c,c)){let u=Xo(c,!0);u.group.scale.setScalar(1.35),s.display=u.group,s.grp.add(u.group)}s.display&&(s.display.position.set(0,h,0),s.display.rotation.y=this.time*1.8),s.bear.visible=i.state==="leaving"||i.state==="spinning"&&i.teddy&&i.t>i.spinDur*.85,s.bear.visible&&(s.bear.position.set(0,1+Math.min(1,i.t/1.5)*.8,0),s.bear.rotation.y=this.time*3)}),this.projSprites.forEach((s,o)=>{let a=e.projectiles[o];if(a){s.visible=!0,s.position.set(a.x,a.y,a.z);let l=.8+.25*Math.sin(this.time*40+o);s.scale.set(l,l,1)}else s.visible=!1}),this.nadeMeshes.forEach((s,o)=>{let a=e.grenadesActive[o];a?(s.visible=!0,s.position.set(a.x,a.y,a.z)):s.visible=!1})}updateFx(t){this.blood.update(t),this.sparks.update(t);for(let n of this.tracers)n.t>0&&(n.t-=t,n.t<=0&&(n.ln.visible=!1));for(let n of this.booms){if(n.t<=0)continue;n.t-=t;let i=1-Math.max(0,n.t)/n.dur;n.mesh.scale.setScalar(.3+n.r*Math.sqrt(i)),n.mesh.material.opacity=.85*(1-i),n.t<=0&&(n.mesh.visible=!1)}let e=this.game.player;for(let n of this.fogSprites){let i=n.userData;i.ox+=i.vx*t,i.oz+=i.vz*t,i.ox>14&&(i.ox=-14),i.ox<-14&&(i.ox=14),i.oz>14&&(i.oz=-14),i.oz<-14&&(i.oz=14),n.position.set(e.x+i.ox,e.y+i.y,e.z+i.oz)}}adapt(t){this.adaptLow=t<38?(this.adaptLow||0)+1:0,this.adaptHigh=t>57?(this.adaptHigh||0)+1:0;let e=this.gl.getPixelRatio(),n=Math.min(window.devicePixelRatio||1,this.q.pixelRatio);this.adaptLow>=3&&e>.5?(this.gl.setPixelRatio(Math.max(.5,e-.1)),this.resize(),this.adaptLow=0):this.adaptHigh>=10&&e<n&&(this.gl.setPixelRatio(Math.min(n,e+.05)),this.resize(),this.adaptHigh=0)}frame(t){this.time+=t;let e=this.game,n=e.player,i=this.camera;this.shake=Math.max(0,this.shake-t*.12);let s=this.shake,o=n.moving?Math.sin(this.vmBob*1)*.015*(n.sprinting?1.6:1):0;i.position.set(n.x+(Math.random()-.5)*s,n.y+Ze.eyeHeight+o+(Math.random()-.5)*s,n.z+(Math.random()-.5)*s),i.rotation.y=n.yaw,i.rotation.x=n.pitch,i.rotation.z=e.state==="dead"?.25:Math.sin(this.vmBob*.5)*.004*(n.moving?1:0),e.state==="dead"?i.position.y=Math.max(n.y+.35,i.position.y-1.2*Math.min(1,(e.time-(this.deadAt??=e.time))*.7)):this.deadAt=void 0;let a=n.ads;i.fov=74-a*14+(n.sprinting?4:0),i.updateProjectionMatrix(),this.updateLights(t),e.map.kind==="forest"?$u(this,t):qu(this,this.time),this.syncZombies(t),this.syncWorld(t),this.updateFx(t),this.updateViewmodel(t);let l=this.gl;l.clear(),l.render(this.scene,i),e.state==="playing"&&(l.clearDepth(),l.render(this.vmScene,this.vmCam))}};var Zo=class{constructor(t){this.inp=jc(),this.root=t,this.sens=1,this.touchMode=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.keys=new Set,this.stick={id:null,ox:0,oy:0,x:0,y:0},this.looks=new Map,this.btnHeld={},this.aimToggle=!1,this.fireLook=!0,this.enabled=!1,this.onPause=null,this.bindTouch(),this.bindKeyboard()}setEnabled(t){this.enabled=t,t||this.release()}release(){var e;let t=this.inp;t.moveX=t.moveZ=0,t.fire=!1,t.aim=!1,t.sprint=!1,t.interactHeld=!1,this.stick.id=null,this.looks.clear(),this.keys.clear(),this.aimToggle=!1,(e=document.getElementById("stick-base"))==null||e.classList.remove("on"),document.querySelectorAll(".btn.held").forEach(n=>n.classList.remove("held"))}bindTouch(){let t=document.getElementById("touch-zone"),e=document.getElementById("stick-base"),n=document.getElementById("stick-knob"),i=62,s=this.stick,o=this.inp,a=x=>{var p;if(!this.enabled||x.target.closest(".btn"))return;x.preventDefault();let m=x.clientX<window.innerWidth*.42;m&&s.id===null?(s.id=x.pointerId,s.ox=x.clientX,s.oy=x.clientY,s.x=0,s.y=0,e.style.left=x.clientX-70+"px",e.style.top=x.clientY-70+"px",n.style.transform="translate(0px,0px)",e.classList.add("on")):m||this.looks.set(x.pointerId,{x:x.clientX,y:x.clientY});try{(p=t.setPointerCapture)==null||p.call(t,x.pointerId)}catch{}},l=x=>{if(this.enabled){if(x.pointerId===s.id){let m=x.clientX-s.ox,p=x.clientY-s.oy,w=Math.hypot(m,p);w>i&&(m=m/w*i,p=p/w*i),s.x=m/i,s.y=p/i,n.style.transform=`translate(${m}px,${p}px)`,w>i*2.2&&(s.ox+=(x.clientX-s.ox)*.08,s.oy+=(x.clientY-s.oy)*.08,e.style.left=s.ox-70+"px",e.style.top=s.oy-70+"px");let b=.12,v=Math.hypot(s.x,s.y);if(v<b)o.moveX=0,o.moveZ=0;else{let L=(v-b)/(1-b)/v;o.moveX=s.x*L,o.moveZ=-s.y*L}o.sprint=v>.93&&s.y<-.5}else if(this.looks.has(x.pointerId)){let m=this.looks.get(x.pointerId),p=x.clientX-m.x,w=x.clientY-m.y;m.x=x.clientX,m.y=x.clientY;let b=.0042*this.sens*(o.aim?.6:1);o.lookX-=p*b,o.lookY-=w*b}}},c=x=>{x.pointerId===s.id&&(s.id=null,o.moveX=0,o.moveZ=0,o.sprint=!1,e.classList.remove("on")),this.looks.delete(x.pointerId)};t.addEventListener("pointerdown",a),t.addEventListener("pointermove",l),t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("contextmenu",x=>x.preventDefault());let h=(x,m,p)=>{let w=document.getElementById(x);if(!w)return;w.addEventListener("pointerdown",v=>{var L;if(this.enabled){v.preventDefault(),v.stopPropagation();try{(L=w.setPointerCapture)==null||L.call(w,v.pointerId)}catch{}w.classList.add("held"),m&&m()}});let b=v=>{w.classList.remove("held"),p&&p()};w.addEventListener("pointerup",b),w.addEventListener("pointercancel",b),w.addEventListener("contextmenu",v=>v.preventDefault())};h("btn-fire",()=>{o.fire=!0},()=>{o.fire=!1});let u=document.getElementById("btn-fire"),d=null;u==null||u.addEventListener("pointerdown",x=>{this.enabled&&(d={id:x.pointerId,x:x.clientX,y:x.clientY})}),u==null||u.addEventListener("pointermove",x=>{if(!this.enabled||!d||x.pointerId!==d.id||!this.fireLook)return;let m=x.clientX-d.x,p=x.clientY-d.y;d.x=x.clientX,d.y=x.clientY;let w=.0042*this.sens*(o.aim?.6:1);o.lookX-=m*w,o.lookY-=p*w});let f=x=>{d&&x.pointerId===d.id&&(d=null)};u==null||u.addEventListener("pointerup",f),u==null||u.addEventListener("pointercancel",f),h("btn-aim",()=>{this.aimToggle=!this.aimToggle,o.aim=this.aimToggle,document.getElementById("btn-aim").classList.toggle("active",this.aimToggle)}),h("btn-reload",()=>{o.pressed.reload=!0}),h("btn-swap",()=>{o.pressed.swap=!0}),h("btn-grenade",()=>{o.pressed.grenade=!0}),h("btn-melee",()=>{o.pressed.melee=!0}),h("btn-use",()=>{o.pressed.interact=!0,o.interactHeld=!0},()=>{o.interactHeld=!1}),h("btn-sprint",()=>{o.sprint=!o.sprint});let g=document.getElementById("btn-pause");g==null||g.addEventListener("pointerdown",x=>{x.preventDefault(),x.stopPropagation(),this.onPause&&this.onPause()})}bindKeyboard(){let t=this.inp,e={KeyW:"f",KeyS:"b",KeyA:"l",KeyD:"r",ArrowUp:"f",ArrowDown:"b",ArrowLeft:"l",ArrowRight:"r"},n=()=>{if(this.stick.id!==null)return;let s=this.keys;t.moveZ=(s.has("f")?1:0)-(s.has("b")?1:0),t.moveX=(s.has("r")?1:0)-(s.has("l")?1:0),t.sprint=s.has("sprint")&&t.moveZ>0};window.addEventListener("keydown",s=>{if(!s.repeat){if(s.code==="Escape"){this.onPause&&this.onPause();return}this.enabled&&(e[s.code]?(this.keys.add(e[s.code]),n()):s.code==="ShiftLeft"||s.code==="ShiftRight"?(this.keys.add("sprint"),n()):s.code==="KeyR"?t.pressed.reload=!0:s.code==="KeyQ"||s.code==="Tab"||s.code==="Digit1"||s.code==="Digit2"?(t.pressed.swap=!0,s.preventDefault()):s.code==="KeyG"?t.pressed.grenade=!0:s.code==="KeyV"?t.pressed.melee=!0:s.code==="KeyE"||s.code==="KeyF"?(t.pressed.interact=!0,t.interactHeld=!0):s.code==="Space"&&(t.fire=!0))}}),window.addEventListener("keyup",s=>{e[s.code]?(this.keys.delete(e[s.code]),n()):s.code==="ShiftLeft"||s.code==="ShiftRight"?(this.keys.delete("sprint"),n()):s.code==="KeyE"||s.code==="KeyF"?t.interactHeld=!1:s.code==="Space"&&(t.fire=!1)});let i=document.getElementById("game");window.addEventListener("mousemove",s=>{if(!this.enabled||document.pointerLockElement!==i)return;let o=.0022*this.sens*(t.aim?.6:1);t.lookX-=s.movementX*o,t.lookY-=s.movementY*o}),window.addEventListener("mousedown",s=>{var o;if(!(!this.enabled||this.touchMode)){if(document.pointerLockElement!==i){(o=i.requestPointerLock)==null||o.call(i);return}s.button===0?t.fire=!0:s.button===2&&(t.aim=!0)}}),window.addEventListener("mouseup",s=>{this.touchMode||(s.button===0?t.fire=!1:s.button===2&&(t.aim=!1))}),window.addEventListener("contextmenu",s=>s.preventDefault()),window.addEventListener("blur",()=>this.release())}};var md=(r,t,e)=>Math.max(t,Math.min(e,r)),gd={m1911:{crack:[4500,2e3,.035,.9],body:[1800,400,.13,.85],thump:[170,55,.13,.8],wet:.35,tail:.22,slap:.09,casing:!0,verb:.45,action:.2,act:"slide"},olympia:{crack:[3e3,900,.06,1],body:[2600,200,.42,1.15],thump:[95,30,.38,1.25],wet:.55,tail:.4,slap:.12,casing:!0,ring:0,verb:.8,action:.45,act:"break"},stakeout:{crack:[3200,1e3,.05,1],body:[2800,220,.34,1.1],thump:[105,32,.32,1.2],wet:.5,tail:.35,slap:.11,rack:!0,verb:.8},m14:{crack:[5200,1800,.05,1],body:[1500,250,.3,1],thump:[130,35,.26,1],wet:.5,tail:.32,slap:.1,casing:!0,verb:.7,action:.25,act:"bolt"},mp40:{crack:[3800,1500,.03,.8],body:[1600,500,.1,.75],thump:[150,60,.09,.6],wet:.25,tail:.14,slap:.08,ring:2300,verb:.35},ak74u:{crack:[4600,1800,.035,.9],body:[1900,450,.15,.9],thump:[140,50,.13,.8],wet:.3,tail:.18,slap:.09,verb:.5,action:.22,act:"bolt"},mp5k:{crack:[5400,2600,.025,.7],body:[2400,800,.09,.62],thump:[200,80,.07,.5],wet:.22,tail:.12,slap:.07,verb:.3},galil:{crack:[5e3,2e3,.04,.9],body:[1700,300,.2,.95],thump:[120,40,.17,.9],wet:.4,tail:.25,slap:.1,verb:.6},commando:{crack:[5400,2200,.04,.9],body:[1800,330,.19,.95],thump:[125,42,.16,.9],wet:.4,tail:.25,slap:.1,verb:.6},rpk:{crack:[4400,1500,.045,1],body:[1300,220,.27,1.05],thump:[100,32,.23,1],wet:.5,tail:.3,slap:.11,verb:.7}},$o=class{constructor(){this.ctx=null,this.on=!0,this.listener={x:0,z:0,yaw:0},this.lastGroan=0,this.voices=0,this.ambient=null,this.heart=0,this.boxLoop=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.85;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.master.connect(n),n.connect(e.destination);let i=e.sampleRate*2,s=e.createBuffer(1,i,e.sampleRate),o=s.getChannelData(0);for(let c=0;c<i;c++)o[c]=Math.random()*2-1;this.noiseBuf=s;let a=e.sampleRate*1.8,l=e.createBuffer(2,a,e.sampleRate);for(let c=0;c<2;c++){let h=l.getChannelData(c);for(let u=0;u<a;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/a,2.6)}this.reverb=e.createConvolver(),this.reverb.buffer=l,this.revGain=e.createGain(),this.revGain.gain.value=.28,this.reverb.connect(this.revGain),this.revGain.connect(this.master),this.startAmbient()}setListener(t){this.listener.x=t.x,this.listener.z=t.z,this.listener.yaw=t.yaw}setEnabled(t){this.on=t,this.master&&(this.master.gain.value=t?.85:0)}out(t,e,n=.3){let i=this.ctx,s=i.createGain(),o=s;if(t!==void 0){let a=t-this.listener.x,l=e-this.listener.z,c=Math.hypot(a,l)||.001,h=Math.cos(this.listener.yaw),u=-Math.sin(this.listener.yaw),d=md((a*h+l*u)/c,-1,1)*md(c/3,0,1);if(s.gain.value=1/(1+c*c*.03),i.createStereoPanner){let f=i.createStereoPanner();f.pan.value=d,s.connect(f),o=f}}if(o.connect(this.master),n>0){let a=i.createGain();a.gain.value=n,s.connect(a),a.connect(this.reverb)}return s}noise(t,e,n,i,s,o,a,l=1){let c=this.ctx,h=c.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0;let u=c.createBiquadFilter();u.type=i,u.Q.value=l,u.frequency.setValueAtTime(s,e),u.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+n);let d=c.createGain();d.gain.setValueAtTime(a,e),d.gain.exponentialRampToValueAtTime(8e-4,e+n),h.connect(u),u.connect(d),d.connect(t),h.start(e,Math.random()),h.stop(e+n+.05)}tone(t,e,n,i,s,o,a,l=.005){let c=this.ctx,h=c.createOscillator();h.type=i,h.frequency.setValueAtTime(s,e),h.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+n);let u=c.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(a,e+l),u.gain.exponentialRampToValueAtTime(8e-4,e+n),h.connect(u),u.connect(t),h.start(e),h.stop(e+n+.05)}shot(t,e,n,i){if(!this.ctx||!this.on)return;let s=this.ctx,o=s.currentTime;if(t==="raygun"){let f=this.out(e,n,.4);this.tone(f,o,.38,"sawtooth",1800,160,.32),this.tone(f,o,.3,"square",900,110,.18),this.tone(f,o+.02,.5,"sine",90,36,.7),this.noise(f,o,.2,"highpass",5e3,1800,.25),this.tone(f,o+.05,.25,"triangle",2600,700,.12);return}let a=gd[i]||gd[{pistol:"m1911",shotgun:"olympia",shotgun2:"stakeout",rifle:"m14",rifle2:"galil",smg:"mp40",smg2:"mp5k"}[t]||"m1911"],l=o-(this.lastShot||0)<.11;this.lastShot=o;let c=this.out(e,n,l?a.wet*.3:a.wet*.6);this.initGunFx();let h=s.createGain();h.gain.value=1;let u=s.createWaveShaper();if(u.curve=this.clipCurve,u.oversample="none",h.connect(u),u.connect(c),!l||Math.random()<.4){let f=s.createGain();f.gain.value=l?.35:a.verb,u.connect(f),f.connect(this.gunConv)}let d=h;if(this.noise(d,o,.012,"highpass",7e3,9e3,1.6,.5),this.noise(d,o,a.crack[2],"highpass",a.crack[0],a.crack[1],a.crack[3]*1.2,.7),this.noise(d,o,a.body[2],"bandpass",a.body[0],a.body[1],a.body[3]*1.3,.7),this.noise(d,o+.004,a.body[2]*1.4,"lowpass",a.body[0]*.7,140,a.body[3]*.9,.7),this.tone(d,o,a.thump[2],"sine",a.thump[0],a.thump[1],a.thump[3]*1.1),this.tone(d,o,a.thump[2]*.7,"triangle",a.thump[0]*1.8,a.thump[1]*1.5,a.thump[3]*.4),a.ring&&this.tone(d,o+.004,.09,"square",a.ring,a.ring*.7,.07),!l&&(this.noise(c,o+a.slap,.3,"lowpass",1600,160,a.tail,.5),this.noise(c,o+a.slap*2.3,.45,"lowpass",800,100,a.tail*.55,.5),a.casing))for(let f=0;f<3;f++)this.tone(c,o+.22+f*.075+Math.random()*.03,.1,"sine",3300+Math.random()*2800,3e3,.07/(f+1),.001);a.action&&!l&&this.action(c,o+a.action,a.act||"slide"),a.rack&&(this.action(c,o+.38,"pump"),this.action(c,o+.52,"pump2"))}action(t,e,n){n==="slide"?(this.noise(t,e,.03,"bandpass",2600,1300,.35,5),this.tone(t,e,.03,"square",900,500,.06),this.noise(t,e+.06,.025,"bandpass",1900,900,.3,6)):n==="bolt"?(this.noise(t,e,.04,"bandpass",1500,600,.45,4),this.tone(t,e,.05,"square",600,250,.09),this.noise(t,e+.09,.04,"bandpass",2300,1e3,.4,5),this.tone(t,e+.09,.05,"square",800,400,.08)):n==="break"?(this.noise(t,e,.08,"bandpass",900,350,.5,3),this.tone(t,e,.07,"square",300,140,.12),this.noise(t,e+.1,.03,"highpass",4500,6e3,.3)):n==="pump"?(this.noise(t,e,.1,"bandpass",1100,500,.6,3),this.tone(t,e,.08,"square",330,160,.14),this.noise(t,e+.04,.03,"highpass",3500,5e3,.25)):(this.noise(t,e,.09,"bandpass",1700,700,.55,3.5),this.tone(t,e,.07,"square",520,230,.14))}initGunFx(){if(this.gunConv)return;let t=this.ctx,e=t.sampleRate,n=Math.floor(e*1.4),i=t.createBuffer(2,n,e);for(let l=0;l<2;l++){let c=i.getChannelData(l);for(let u=0;u<n;u++){let d=u/e;c[u]=(Math.random()*2-1)*Math.exp(-d*4.2)*(1-Math.exp(-d*200))}[.011,.023,.041,.067,.1].forEach((u,d)=>{let f=Math.floor((u+l*.003)*e);c[f]+=(d%2?-1:1)*.9/(d+1)});let h=0;for(let u=0;u<n;u++){let d=.25+.7*Math.exp(-u/e*5);h+=(c[u]-h)*d,c[u]=h}}this.gunConv=t.createConvolver(),this.gunConv.buffer=i;let s=t.createGain();s.gain.value=.7,this.gunConv.connect(s),s.connect(this.master);let o=1024,a=new Float32Array(o);for(let l=0;l<o;l++){let c=l/(o-1)*2-1;a[l]=Math.tanh(c*2.6)/Math.tanh(2.6)}this.clipCurve=a}reload(t,e){if(!this.ctx||!this.on)return;let n=this.ctx,i=n.currentTime,s=this.out(void 0,void 0,.1),o=(a,l,c=.5)=>{this.noise(s,i+a,.05,"bandpass",l,l*.5,c,3),this.tone(s,i+a,.04,"square",l*.4,l*.2,c*.3)};o(e*.18,1800),o(e*.45,1200,.6),o(e*.78,2200,.7),o(e*.92,900,.8)}empty(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,0);this.noise(e,t,.04,"bandpass",2400,1500,.5,4)}melee(t){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.1);this.noise(n,e,.15,"bandpass",700,300,.5),t&&this.tone(n,e+.07,.12,"sine",120,50,.8)}swap(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,0);this.noise(e,t,.08,"bandpass",1e3,500,.4,2),this.noise(e,t+.12,.05,"bandpass",1600,800,.4,3)}grenadeThrow(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.1);this.noise(e,t,.2,"bandpass",600,1400,.4)}explosion(t,e,n){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime,s=this.out(t,e,.5);if(n){this.tone(s,i,.5,"sawtooth",600,60,.45),this.noise(s,i,.4,"lowpass",2500,200,.7),this.tone(s,i,.4,"sine",90,30,1);return}this.noise(s,i,1.1,"lowpass",2200,80,1.4,.6),this.tone(s,i,.9,"sine",80,24,1.3),this.noise(s,i+.08,.6,"bandpass",500,100,.6)}impact(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(t,e,.1);this.noise(i,n,.06,"bandpass",3500,1500,.2,2)}hitmarker(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(void 0,void 0,0);this.tone(i,n,.05,"square",t?1800:1200,t?1500:900,.12),e&&this.tone(i,n+.04,.09,"triangle",700,400,.18)}groan(t,e,n){if(!this.ctx||!this.on)return;let i=this.ctx,s=i.currentTime;if(!(s-this.lastGroan<.18||this.voices>6||Math.hypot(t-this.listener.x,e-this.listener.z)>26))return this.lastGroan=s,this.voices++,this.voices--,this.horror(t,e,n)}zattack(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(t,e,.25);this.noise(i,n,.22,"bandpass",1600,500,.55,2),this.hSnarl(i,n),this.noise(i,n+.1,.12,"lowpass",900,150,.7),this.tone(i,n+.1,.12,"sine",100,45,.6),this.noise(i,n+.14,.05,"bandpass",3e3,1200,.3,6)}hSnarl(t,e){let n=this.ctx,i=.45,s=120+Math.random()*50,o=n.createOscillator();o.type="sawtooth",this.wobble(o.frequency,e,i,s,.25,!0);let a=n.createOscillator();a.type="square",a.frequency.value=55;let l=n.createGain();l.gain.value=.4;let c=n.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(.5,e+.05),c.gain.linearRampToValueAtTime(1e-4,e+i),a.connect(l),l.connect(c.gain);let h=n.createBiquadFilter();h.type="bandpass",h.Q.value=3,h.frequency.value=900,o.connect(h),h.connect(c),c.connect(t),o.start(e),a.start(e),o.stop(e+i+.05),a.stop(e+i+.05)}kill(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(t,e,.3);this.noise(i,n,.25,"lowpass",1400,200,.8),this.tone(i,n,.2,"sine",90,40,.5),this.noise(i,n+.05,.12,"bandpass",500,200,.5,3),this.hGurgle(i,n+.1,.8),this.noise(i,n+.5,.25,"bandpass",1300,500,.2,2)}boardTear(t,e){if(!this.ctx||!this.on)return;let n=this.ctx.currentTime,i=this.out(t,e,.3);this.noise(i,n,.28,"bandpass",1800,400,.7,1.5),this.tone(i,n,.1,"square",300,120,.25)}boardRepair(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.2);this.tone(e,t,.08,"square",260,90,.35),this.noise(e,t,.1,"bandpass",1400,600,.5,2),this.tone(e,t+.1,.06,"square",300,100,.25)}step(t){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.15);if(this.mapKind==="forest"){this.noise(n,e,.1,"bandpass",1800+Math.random()*900,700,t?.28:.17,1.2),this.noise(n,e+.02,.07,"lowpass",500,150,.15),Math.random()<.05&&this.twig();return}this.noise(n,e,.09,"lowpass",500+Math.random()*200,150,t?.32:.2,1),Math.random()<(t?.1:.07)&&this.creak(void 0,void 0,.5)}hurt(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.2);this.tone(e,t,.25,"sine",90,40,1),this.noise(e,t,.2,"lowpass",900,200,.7),this.tone(e,t+.02,.5,"sine",3200,3e3,.04)}buy(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.15);this.tone(e,t,.12,"triangle",1318,1318,.25),this.tone(e,t+.09,.3,"triangle",1976,1976,.25),this.noise(e,t,.06,"highpass",6e3,6e3,.15)}denied(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,0);this.tone(e,t,.2,"sawtooth",130,110,.3),this.tone(e,t+.01,.2,"square",135,105,.15)}door(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.5);this.noise(e,t,1.1,"lowpass",400,120,.8),this.tone(e,t,1,"sawtooth",70,45,.3),this.noise(e,t+.8,.4,"bandpass",600,200,.5)}perk(t){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.4);[523,659,784,1047,1319].forEach((i,s)=>this.tone(n,e+s*.11,.35,"triangle",i,i,.22))}pickup(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.2);this.tone(e,t,.1,"triangle",600,900,.25),this.tone(e,t+.08,.2,"triangle",900,1200,.25)}boxOpen(){if(!this.ctx||!this.on)return;this.stopBoxLoop();let t=this.ctx,e=t.currentTime,n=this.out(void 0,void 0,.5),i=[392,494,587,523,659,784,698,587,523,440,494,587,659,784,880,988];this.boxLoop={stop:!1};let s=this.boxLoop;i.forEach((o,a)=>this.tone(n,e+a*.25,.3,"triangle",o,o,.18)),this.tone(n,e,4,"sine",196,196,.15)}stopBoxLoop(){this.boxLoop=null}boxReady(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.5);[880,1109,1319].forEach((n,i)=>this.tone(e,t+i*.07,.5,"sine",n,n,.22))}teddy(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.5);[659,622,587,554,523,494,466].forEach((n,i)=>this.tone(e,t+i*.18,.3,"sawtooth",n,n*.98,.15))}roundStart(t){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.7);this.tone(n,e,2.2,"sawtooth",55,40,.3),this.tone(n,e,2,"sawtooth",82.4,58,.2),this.noise(n,e,1.8,"lowpass",300,60,.6),this.thunder(.6)}roundEnd(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.8);[220,261.6,329.6,440].forEach((n,i)=>this.tone(e,t+i*.16,2.2,"sine",n,n,.14,.05)),this.tone(e,t,2.6,"triangle",110,110,.12,.05)}gameOver(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.8);this.tone(e,t,3.5,"sawtooth",130,30,.4),this.tone(e,t,3.5,"sawtooth",138,32,.3),this.noise(e,t,3,"lowpass",600,60,.7)}victory(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.6);[523,659,784,1047,784,1047,1319].forEach((n,i)=>this.tone(e,t+i*.2,.6,"triangle",n,n,.2))}thunder(t=1){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,n=this.out(void 0,void 0,.8);this.noise(n,e,3.2,"lowpass",600,40,.9*t,.7),this.noise(n,e+.4,2.2,"lowpass",400,40,.6*t),this.tone(n,e,2.5,"sine",55,28,.5*t)}heartbeat(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,0);this.tone(e,t,.14,"sine",62,38,.9),this.tone(e,t+.2,.14,"sine",56,34,.65)}wobble(t,e,n,i,s,o){let l=new Float32Array(40),c=0;for(let h=0;h<40;h++)c+=(Math.random()-.5)*s,c*=.9,l[h]=Math.max(25,i*(1+c)*(o&&Math.random()<.06?Math.random()<.5?1.5:2:1));t.setValueCurveAtTime(l,e,n)}horror(t,e,n){let i=this.ctx,s=i.currentTime;this.voices++;let o=this.out(t,e,.45),a=Math.random(),l=n==="walk"?1:n==="run"?1.25:1.5,c;a<.28?c=this.hSpeech(o,s,l):a<.5?c=this.hGurgle(o,s,l):a<.72?c=this.hWail(o,s,l):a<.88?c=this.hRasp(o,s,l):c=this.hJaw(o,s),setTimeout(()=>{this.voices=Math.max(0,this.voices-1)},c*1e3)}hSpeech(t,e,n){let i=this.ctx,s=[[730,1090,2440],[270,2290,3010],[300,870,2240],[530,1840,2480],[570,840,2410]],o=3+(Math.random()*3|0),a=Math.random()<.25,l=(a?330:105+Math.random()*40)*(a?1:n),c=e;for(let h=0;h<o;h++){let u=.28+Math.random()*.45,d=s[Math.random()*s.length|0],f=s[Math.random()*s.length|0],g=i.createOscillator();g.type="sawtooth",this.wobble(g.frequency,c,u,l*(1-h*.05),.12,!0);let x=i.createOscillator();x.type="sawtooth",x.detune.value=35,this.wobble(x.frequency,c,u,l*1.003,.15,!1);let m=i.createGain();m.gain.setValueAtTime(1e-4,c),m.gain.linearRampToValueAtTime(.5,c+.05),m.gain.setValueAtTime(.5,c+u*.6),m.gain.linearRampToValueAtTime(1e-4,c+u);let p=i.createOscillator();p.frequency.value=40+Math.random()*30;let w=i.createGain();w.gain.value=.35,p.connect(w),w.connect(m.gain),[0,1,2].forEach(b=>{let v=i.createBiquadFilter();v.type="bandpass",v.Q.value=7,v.frequency.setValueAtTime(d[b],c),v.frequency.linearRampToValueAtTime(f[b]*.9,c+u);let L=i.createGain();L.gain.value=[1,.7,.35][b],g.connect(v),x.connect(v),v.connect(L),L.connect(m)}),m.connect(t),g.start(c),x.start(c),p.start(c),g.stop(c+u+.05),x.stop(c+u+.05),p.stop(c+u+.05),this.noise(t,c,u,"bandpass",2200,1500,.12,2),Math.random()<.6&&this.noise(t,c+u,.05,"bandpass",1500,800,.35,4),c+=u+.03+Math.random()*.2}return c-e}hGurgle(t,e,n){let i=this.ctx,s=1+Math.random()*.9,o=70*n+Math.random()*25,a=i.createOscillator();a.type="sawtooth",this.wobble(a.frequency,e,s,o,.25,!1);let l=i.createBiquadFilter();l.type="bandpass",l.Q.value=3,l.frequency.setValueAtTime(380,e),l.frequency.linearRampToValueAtTime(220,e+s);let c=i.createOscillator();c.type="sine",c.frequency.value=11+Math.random()*8;let h=i.createGain();h.gain.value=.5;let u=i.createGain();u.gain.value=.5,c.connect(h),h.connect(u.gain);let d=i.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.7,e+.15),d.gain.linearRampToValueAtTime(1e-4,e+s),a.connect(l),l.connect(u),u.connect(d),d.connect(t),a.start(e),c.start(e),a.stop(e+s+.05),c.stop(e+s+.05);for(let f=0;f<9;f++){let g=e+Math.random()*s,x=250+Math.random()*500;this.noise(t,g,.06+Math.random()*.05,"bandpass",x,x*2.2,.35,9),this.tone(t,g,.05,"sine",x*.6,x*1.4,.12)}return s}hWail(t,e,n){let i=this.ctx,s=1.3+Math.random()*1.2,o=(150+Math.random()*60)*n;return[1,1.0595+Math.random()*.03].forEach((a,l)=>{let c=i.createOscillator();c.type="sawtooth",this.wobble(c.frequency,e+l*.04,s,o*a*(.8+l*.1),.18,!0);let h=i.createOscillator();h.frequency.value=4+Math.random()*5;let u=i.createGain();u.gain.value=9,h.connect(u),u.connect(c.detune);let d=i.createBiquadFilter();d.type="bandpass",d.Q.value=6,d.frequency.setValueAtTime(600,e),d.frequency.linearRampToValueAtTime(950,e+s*.5),d.frequency.linearRampToValueAtTime(420,e+s);let f=i.createBiquadFilter();f.type="bandpass",f.Q.value=8,f.frequency.value=1500+Math.random()*700;let g=i.createGain();g.gain.setValueAtTime(1e-4,e),g.gain.linearRampToValueAtTime(.32,e+s*.3),g.gain.linearRampToValueAtTime(1e-4,e+s);let x=i.createGain();x.gain.value=.5,c.connect(d),c.connect(f),d.connect(g),f.connect(x),x.connect(g),g.connect(t),c.start(e),h.start(e),c.stop(e+s+.05),h.stop(e+s+.05)}),this.noise(t,e,s,"bandpass",3e3,1800,.07,1.5),s}hRasp(t,e,n){let i=.9+Math.random()*.8,s=3+(Math.random()*3|0);for(let o=0;o<s;o++){let a=e+o*(i/s),l=i/s*.8;this.noise(t,a,l,"bandpass",1400+Math.random()*900,700,.55,1.6),this.noise(t,a,l,"lowpass",500,200,.3,1),this.tone(t,a,l,"sawtooth",55*n,42*n,.15,.05)}return i}hJaw(t,e){let n=6+(Math.random()*6|0),i=e;for(let s=0;s<n;s++)this.noise(t,i,.025,"bandpass",2400+Math.random()*900,1500,.6,7),this.tone(t,i,.03,"square",900,400,.05),s%3===2&&this.noise(t,i+.03,.06,"bandpass",700,300,.3,4),i+=.045+Math.random()*.07;return this.tone(t,i,.7,"sawtooth",130,95,.12,.2),i-e+.7}voice(t,e,n,i,s,o,a,l=6,c=.2,h=.3){let u=this.ctx,d=u.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(i,e),d.frequency.exponentialRampToValueAtTime(Math.max(40,s),e+n);let f=u.createOscillator();f.frequency.value=l;let g=u.createGain();g.gain.value=i*.03,f.connect(g),g.connect(d.frequency);let x=u.createGain();x.gain.setValueAtTime(1e-4,e),x.gain.linearRampToValueAtTime(a,e+n*h),x.gain.linearRampToValueAtTime(1e-4,e+n),o.forEach((m,p)=>{let w=u.createBiquadFilter();w.type="bandpass",w.Q.value=6+p*2,w.frequency.value=m;let b=u.createGain();b.gain.value=p===0?1:.6/p,d.connect(w),w.connect(b),b.connect(x)}),x.connect(t),d.start(e),f.start(e),d.stop(e+n+.05),f.stop(e+n+.05),c&&this.noise(t,e,n,"bandpass",o[1]||1500,(o[1]||1500)*.8,c*a,1.5)}growl(t,e,n){return this.horror(t,e,n)}growlOld(t,e,n){let i=this.ctx,s=i.currentTime,o=this.out(t,e,.4),a=(n==="walk"?55:n==="run"?72:85)+Math.random()*25,l=.7+Math.random()*.9,c=Math.random();this.voices++;let h=i.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(a*1.3,s),h.frequency.linearRampToValueAtTime(a*.7,s+l);let u=i.createOscillator();u.type="square",u.frequency.value=c<.5?22+Math.random()*12:9+Math.random()*5;let d=i.createGain();d.gain.value=.5;let f=i.createGain();f.gain.value=.5;let g=i.createGain();g.gain.setValueAtTime(1e-4,s),g.gain.linearRampToValueAtTime(.55,s+.1),g.gain.linearRampToValueAtTime(1e-4,s+l);let x=i.createGain();x.gain.value=.5,u.connect(d),d.connect(x.gain);let m=i.createBiquadFilter();m.type="bandpass",m.Q.value=4,m.frequency.value=300+Math.random()*200;let p=i.createBiquadFilter();p.type="bandpass",p.Q.value=5,p.frequency.value=1e3+Math.random()*600,h.connect(x),x.connect(m),x.connect(p),m.connect(g);let w=i.createGain();w.gain.value=.4,p.connect(w),w.connect(g),g.connect(o),h.start(s),u.start(s),h.stop(s+l+.05),u.stop(s+l+.05),this.noise(o,s,l*.8,"bandpass",700,350,.18,1.2),setTimeout(()=>{this.voices=Math.max(0,this.voices-1)},l*1e3)}glass(t,e,n=1){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime,s=this.out(t,e,.5);this.noise(s,i,.09,"highpass",4500,7e3,.9*n,.7),this.noise(s,i,.35,"bandpass",6500,3500,.5*n,1.2),this.tone(s,i,.12,"sine",120,50,.4*n);for(let o=0;o<14;o++){let a=i+.03+Math.random()*.65*(.3+o/14),l=2500+Math.random()*5500;this.tone(s,a,.05+Math.random()*.14,"sine",l,l*(.97+Math.random()*.05),(.11+Math.random()*.12)*n,.001),o%3===0&&this.noise(s,a,.04,"highpass",6e3,8e3,.15*n)}}creak(t,e,n=1){if(!this.ctx||!this.on)return;let i=this.ctx,s=i.currentTime,o=this.out(t,e,.35),a=.35+Math.random()*.7,l=110+Math.random()*160,c=Math.random()<.5,h=i.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(l,s),h.frequency.linearRampToValueAtTime(l*(c?1.5:.7),s+a);let u=i.createOscillator();u.type="square",u.frequency.value=28+Math.random()*30;let d=i.createGain();d.gain.value=l*.12,u.connect(d),d.connect(h.frequency);let f=i.createBiquadFilter();f.type="bandpass",f.Q.value=9,f.frequency.setValueAtTime(700,s),f.frequency.linearRampToValueAtTime(380+Math.random()*500,s+a);let g=i.createGain();g.gain.setValueAtTime(1e-4,s),g.gain.linearRampToValueAtTime(.32*n,s+a*.25),g.gain.linearRampToValueAtTime(1e-4,s+a),h.connect(f),f.connect(g),g.connect(o),h.start(s),u.start(s),h.stop(s+a+.05),u.stop(s+a+.05),this.noise(o,s,a,"bandpass",1200,500,.06*n,3)}twig(){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.out(void 0,void 0,.2);this.noise(e,t,.03,"highpass",2500,4e3,.5,1),this.noise(e,t+.05,.05,"bandpass",1800,900,.3,4)}scream(t){if(!this.ctx||!this.on)return;let e=this.ctx,n=e.currentTime+.02,i=(Math.random()*2-1)*.9,s=Math.random()*Math.PI*2,o=14+Math.random()*20,a=this.out(this.listener.x+Math.cos(s)*o,this.listener.z+Math.sin(s)*o,.8),l=Math.random()<.55,c=l?520+Math.random()*180:250+Math.random()*90,h=[800,1200,2800],u=[400,2e3,2600],d=[500,900,2500],f=[300,2300,3e3];if(t=t||["help","shriek","cry","yell","wail"][Math.random()*5|0],t==="help")this.voice(a,n,.4,c,c*1.25,d,.5,6,.1,.4),this.voice(a,n+.45,.8,c*1.3,c*1.8,h,.65,7,.15,.3);else if(t==="shriek")this.voice(a,n,1.5,c*1.6,c*2.2,h,.6,8,.3,.2),this.voice(a,n,1.5,c*2.4,c*3,f,.2,9,.2,.2);else if(t==="cry")for(let g=0;g<3;g++)this.voice(a,n+g*.55,.45,c*1.1,c*.8,u,.4,5,.25,.3);else t==="yell"?(this.voice(a,n,.9,c*.9,c*1.5,h,.65,10,.35,.15),this.noise(a,n,.6,"bandpass",2e3,900,.1,1)):this.voice(a,n,2.2,c,c*.6,d,.45,4.5,.2,.5);Math.random()<.3&&this.round>4&&setTimeout(()=>this.scream("shriek"),700+Math.random()*900)}whisper(){let t=this.ctx,e=t.currentTime,n=this.out(this.listener.x+(Math.random()-.5)*12,this.listener.z+(Math.random()-.5)*12,.6);for(let i=0;i<6;i++)this.noise(n,e+i*.22+Math.random()*.1,.18,"bandpass",2500+Math.random()*1500,1800,.17,5)}scrape(){let t=this.ctx.currentTime,e=this.out(void 0,void 0,.6);this.noise(e,t,1.6,"bandpass",900,3200,.15,7),this.tone(e,t,1.6,"sawtooth",600,1500,.04,.4)}swell(){let t=this.ctx,e=t.currentTime,n=this.out(void 0,void 0,.8),i=5+Math.random()*3,s=55*Math.pow(2,(Math.random()*5|0)/12);[1,1.0595,1.4142,2,2.12].forEach((o,a)=>{let l=t.createOscillator();l.type=a%2?"sine":"triangle",l.frequency.value=s*o*(a>2?2:1);let c=t.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(.05,e+i*.6),c.gain.linearRampToValueAtTime(1e-4,e+i),l.connect(c),c.connect(n),l.start(e),l.stop(e+i+.1)}),this.tone(n,e+i*.5,i*.5,"sine",2200,1900,.025,1.5)}howl(){let t=this.ctx.currentTime,e=Math.random()*6.28,n=40,i=this.out(this.listener.x+Math.cos(e)*n,this.listener.z+Math.sin(e)*n,.9);this.voice(i,t,3.2,300,520,[600,1100,2400],.35,5,.05,.35),setTimeout(()=>this.ctx&&this.voice(i,this.ctx.currentTime,2,520,330,[600,1100,2400],.25,5,.05,.3),3e3)}owl(){let t=this.ctx.currentTime,e=this.out(this.listener.x+18,this.listener.z-14,.6);[0,.55,1.4].forEach((n,i)=>this.tone(e,t+n,.35,"sine",420-i*20,360-i*20,.18,.08))}startDirector(){let t=()=>{if(this.ambTimer=setTimeout(t,(4+Math.random()*7)*1e3*Math.max(.45,1-(this.round||1)*.04)),!this.ctx||!this.on||this.ctx.state!=="running")return;let e=this.mapKind==="forest",n=Math.random();if(n<.2)this.scream();else if(n<.3)this.swell();else if(n<.4)e?this.howl():this.creak(this.listener.x+(Math.random()-.5)*20,this.listener.z+(Math.random()-.5)*20,.9);else if(n<.48)this.thunder(.6);else if(n<.56)this.whisper();else if(n<.63)this.scrape();else if(n<.71)this.glass(this.listener.x+(Math.random()-.5)*50,this.listener.z+(Math.random()-.5)*50,.55);else if(n<.8){let i=this.out(this.listener.x+(Math.random()-.5)*16,this.listener.z+(Math.random()-.5)*16,.4);this.noise(i,this.ctx.currentTime,.14,"lowpass",300,80,.9),this.tone(i,this.ctx.currentTime,.2,"sine",100,40,.6)}else n<.88?e?this.owl():this.groan(this.listener.x+(Math.random()-.5)*40,this.listener.z+(Math.random()-.5)*40,"walk"):this.scream(Math.random()<.5?"help":void 0)};this.ambTimer=setTimeout(t,6e3)}startAmbient(){let t=this.ctx,e=t.createGain();e.gain.value=.55,e.connect(this.master);let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=160,n.connect(e),[41,41.6,61.5].forEach((u,d)=>{let f=t.createOscillator();f.type=d===2?"sine":"sawtooth",f.frequency.value=u;let g=t.createGain();g.gain.value=d===2?.1:.16;let x=t.createOscillator();x.frequency.value=.07+d*.03;let m=t.createGain();m.gain.value=.05,x.connect(m),m.connect(g.gain),f.connect(g),g.connect(n),f.start(),x.start()});let i=t.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;let s=t.createBiquadFilter();s.type="bandpass",s.Q.value=1.4,s.frequency.value=420;let o=t.createGain();o.gain.value=.09;let a=t.createOscillator();a.frequency.value=.11;let l=t.createGain();l.gain.value=.07,a.connect(l),l.connect(o.gain);let c=t.createOscillator();c.frequency.value=.07;let h=t.createGain();h.gain.value=180,c.connect(h),h.connect(s.frequency),i.connect(s),s.connect(o),o.connect(e),i.start(),a.start(),c.start(),this.startDirector()}};var Ve=r=>document.getElementById(r),Jo=class{constructor(){this.el={round:Ve("round-num"),points:Ve("points-val"),pointsBox:Ve("points"),wname:Ve("wname"),mag:Ve("mag"),res:Ve("res"),ammo:Ve("ammo"),nades:Ve("nades"),health:Ve("health").firstElementChild,prompt:Ve("prompt"),banner:Ve("banner"),vignette:Ve("vignette"),arcs:Ve("arcs"),hit:Ve("hit"),cross:Ve("crosshair"),perks:Ve("perks"),perkMsg:Ve("perk-msg"),flash:Ve("flash"),use:Ve("btn-use")},this.cache={},this.hitTimer=null,this.lastPrompt=""}set(t,e,n){this.cache[t]!==e&&(this.cache[t]=e,n(e))}reset(){this.cache={},this.el.perks.innerHTML="",this.perkIcons={},this.el.banner.classList.remove("show"),this.el.arcs.innerHTML=""}update(t){let e=t.player,n=t.curSlot(),i=We[n.id],s=this.el;this.set("round",t.round||1,d=>{s.round.textContent=d}),this.set("points",e.points,d=>{s.points.textContent=d}),this.set("wname",i.name,d=>{s.wname.textContent=d}),this.set("mag",n.mag,d=>{s.mag.textContent=d}),this.set("res",n.reserve,d=>{s.res.textContent=d});let o=n.mag<=Math.max(1,Math.floor(i.mag*.25));this.set("low",o,d=>s.ammo.classList.toggle("low",d)),this.set("nades",e.grenades,d=>{s.nades.textContent="GRANADAS \xD7"+d+(d>=qs?" (m\xE1x.)":"")});let a=Math.max(0,Math.round(e.hp/e.maxHp*100));this.set("hp",a,d=>{s.health.style.width=d+"%",s.vignette.style.opacity=d<60?((60-d)/60*.95).toFixed(2):0}),this.set("ads",e.ads>.5,d=>s.cross.classList.toggle("ads",d));for(let d of Object.keys(Rn))if(e.perks[d]&&!(this.perkIcons&&this.perkIcons[d])){this.perkIcons=this.perkIcons||{};let f=document.createElement("div");f.className="perk",f.style.background=Rn[d].color,f.textContent=Rn[d].name[0],f.title=Rn[d].name,s.perks.appendChild(f),this.perkIcons[d]=f}else!e.perks[d]&&this.perkIcons&&this.perkIcons[d]&&(this.perkIcons[d].remove(),delete this.perkIcons[d]);let l=e.prompt,c="",h="";if(l){let d=l.disabled||!l.noCost&&l.cost>e.points;c=l.text+(l.noCost||!l.cost?"":` <span class="cost">[${l.cost}]</span>`),h=d?"no":""}let u=c+h;u!==this.lastPrompt&&(this.lastPrompt=u,s.prompt.innerHTML=c,s.prompt.className="hud"+(c?" on":"")+(h?" "+h:""),s.use.classList.toggle("ready",!!l&&!h))}onEvent(t,e){let n=this.el;switch(t.type){case"points":t.n>0&&this.pop("+"+t.n);break;case"hitmarker":n.hit.className="hud on"+(t.kill?" kill":t.head?" head":""),clearTimeout(this.hitTimer),this.hitTimer=setTimeout(()=>{n.hit.className="hud"},90);break;case"roundStart":this.banner("ROUND "+t.round,t.round===1?"Eles est\xE3o chegando...":"");break;case"roundEnd":this.banner("ROUND "+t.round+" COMPLETO","Prepare-se");break;case"perk":this.perkMsg(Rn[t.perk].name+": "+Rn[t.perk].desc);break;case"doorOpen":break;case"boxTeddy":this.perkMsg("O ba\xFA fugiu! Pontos devolvidos.");break;case"denied":this.perkMsg(t.reason||"N\xE3o foi poss\xEDvel");break;case"revive":this.perkMsg("Segunda Chance usada!"),n.flash.className="hud on",setTimeout(()=>{n.flash.className="hud"},600);break;case"hurt":{if(t.sx===void 0)break;let i=e.player,s=t.sx-i.x,o=t.sz-i.z,a=-Math.sin(i.yaw),l=-Math.cos(i.yaw),c=Math.cos(i.yaw),h=-Math.sin(i.yaw),u=Math.atan2(s*c+o*h,s*a+o*l)*180/Math.PI,d=document.createElement("div");d.className="arc",d.style.transform=`rotate(${u}deg)`,n.arcs.appendChild(d),setTimeout(()=>d.remove(),1200);break}}}pop(t){let e=document.createElement("span");for(e.className="pop",e.textContent=t,this.el.pointsBox.appendChild(e),setTimeout(()=>e.remove(),900);this.el.pointsBox.querySelectorAll(".pop").length>6;)this.el.pointsBox.querySelector(".pop").remove()}banner(t,e){let n=this.el.banner;n.innerHTML=t+(e?`<small>${e}</small>`:""),n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}perkMsg(t){let e=this.el.perkMsg;e.textContent=t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}};var Md="tdm-layout",Ko=["hud-top-left","hud-top-right","health","btn-pause","btn-fire","btn-aim","btn-use","btn-reload","btn-swap","btn-grenade","btn-melee","btn-sprint"],Qo=class{constructor(){this.editing=!1,this.saved=this.load(),this.drag=null;for(let t of Ko)this.bindDrag(document.getElementById(t));window.addEventListener("resize",()=>this.apply()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.apply(),250)),this.apply()}load(){try{let t=JSON.parse(localStorage.getItem(Md)||"{}");return t&&typeof t=="object"?t:{}}catch{return{}}}save(){try{localStorage.setItem(Md,JSON.stringify(this.saved))}catch{}}place(t,e,n){let i=window.innerWidth,s=window.innerHeight,o=t.offsetWidth,a=t.offsetHeight,l=Math.min(Math.max(e*i,0),Math.max(0,i-o)),c=Math.min(Math.max(n*s,0),Math.max(0,s-a)),h=t.style;return h.left=l+"px",h.top=c+"px",h.right="auto",h.bottom="auto",t.id==="health"&&(h.transform="none"),[l/i,c/s]}apply(){for(let t of Ko){let e=document.getElementById(t),n=this.saved[t];e&&n&&this.place(e,n[0],n[1])}}reset(){var t;this.saved={},this.save();for(let e of Ko){let n=(t=document.getElementById(e))==null?void 0:t.style;n&&(n.left=n.top=n.right=n.bottom=n.transform="")}}setEditing(t){var e;this.editing=t,document.body.classList.toggle("editing",t);for(let n of Ko)(e=document.getElementById(n))==null||e.classList.toggle("drag",t);this.apply()}bindDrag(t){if(!t)return;t.addEventListener("pointerdown",n=>{var s;if(!this.editing)return;n.preventDefault(),n.stopImmediatePropagation();let i=t.getBoundingClientRect();this.drag={el:t,id:n.pointerId,dx:n.clientX-i.left,dy:n.clientY-i.top};try{(s=t.setPointerCapture)==null||s.call(t,n.pointerId)}catch{}document.body.classList.add("dragging")},!0),t.addEventListener("pointermove",n=>{let i=this.drag;!this.editing||!i||i.el!==t||i.id!==n.pointerId||(n.preventDefault(),this.saved[t.id]=this.place(t,(n.clientX-i.dx)/window.innerWidth,(n.clientY-i.dy)/window.innerHeight))});let e=n=>{!this.drag||this.drag.id!==n.pointerId||(this.drag=null,document.body.classList.remove("dragging"),this.save())};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}};var pe=r=>document.getElementById(r),Ci=new URLSearchParams(location.search),xd=()=>{let r=matchMedia("(pointer: coarse)").matches,t=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=3;return{quality:r?t?"low":"medium":"high",sens:1,auto:!1,fireLook:!0,sound:!0,best:0,map:"teatro"}};function $M(){try{return Object.assign(xd(),JSON.parse(localStorage.getItem("tdm-settings")||"{}"))}catch{return xd()}}function Ii(){try{localStorage.setItem("tdm-settings",JSON.stringify(re))}catch{}}var re=$M();Ci.get("q")&&(re.quality=Ci.get("q"));Ci.get("map")&&(re.map=Ci.get("map"));var JM=pe("game"),Qe=new Zo(document.body),Vt=new $o,jo=new Jo,wr=new Qo,hn=new $s({quality:re.quality,map:re.map,seed:Ci.get("seed")?+Ci.get("seed"):void 0}),ai;try{ai=new Yo(JM,hn,re.quality)}catch(r){throw document.body.insertAdjacentHTML("beforeend",'<div class="screen show" style="z-index:200"><h2>WebGL indispon\xEDvel</h2><div class="sub">Este navegador/dispositivo n\xE3o conseguiu iniciar os gr\xE1ficos 3D.</div></div>'),r}var Xe="menu";Qe.sens=re.sens;Qe.fireLook=re.fireLook;Qe.touchMode?document.body.classList.add("touch"):(pe("help-touch").style.display="none",pe("help-kb").style.display="block");pe("opt-map").value=re.map;pe("opt-map").onchange=r=>{re.map=r.target.value,Ii(),location.reload()};pe("opt-q").value=re.quality;pe("opt-s").value=re.sens;pe("opt-a").checked=re.auto;pe("opt-m").checked=re.sound;pe("opt-f").checked=re.fireLook;pe("opt-q").onchange=r=>{re.quality=r.target.value,Ii(),location.reload()};pe("opt-s").oninput=r=>{re.sens=+r.target.value,Qe.sens=re.sens,Ii()};pe("opt-a").onchange=r=>{re.auto=r.target.checked,Ii()};pe("opt-f").onchange=r=>{re.fireLook=r.target.checked,Qe.fireLook=re.fireLook,Ii()};pe("opt-m").onchange=r=>{re.sound=r.target.checked,Vt.setEnabled(re.sound),Ii()};function Pi(r){document.querySelectorAll(".screen").forEach(t=>t.classList.toggle("show",t.id===r))}async function KM(){try{let r=document.documentElement;!document.fullscreenElement&&r.requestFullscreen&&await r.requestFullscreen({navigationUI:"hide"}),screen.orientation&&screen.orientation.lock&&await screen.orientation.lock("landscape")}catch{}}var _d="scr-start";function vd(r){_d=r,Pi(""),wr.setEditing(!0)}function QM(){wr.setEditing(!1),Pi(_d)}pe("edit-hud-1").onclick=()=>vd("scr-start");pe("edit-hud-2").onclick=()=>vd("scr-pause");pe("edit-done").onclick=QM;pe("edit-reset").onclick=()=>{wr.reset(),wr.setEditing(!0)};function bd(){hn=new $s({quality:re.quality,map:re.map}),ai.attachGame(hn),jo.reset(),Qe.release(),br=0}function wd(){Vt.init(),Vt.setEnabled(re.sound),Vt.mapKind=re.map==="floresta"?"forest":"theatre",Pi(""),Xe="playing",Qe.setEnabled(!0),Qe.touchMode&&KM()}function Sr(){bd(),wd()}function Lc(){var r;Xe==="playing"?(Xe="paused",Qe.setEnabled(!1),Pi("scr-pause"),(r=document.exitPointerLock)==null||r.call(document)):Xe==="paused"&&Sd()}function Sd(){Xe==="paused"&&(Pi(""),Xe="playing",Qe.setEnabled(!0))}Qe.onPause=Lc;pe("play").onclick=()=>{hn.time>0&&bd(),wd()};pe("resume").onclick=Sd;pe("restart1").onclick=Sr;pe("restart2").onclick=Sr;pe("restart3").onclick=Sr;pe("keep").onclick=()=>{Pi(""),Xe="playing",Qe.setEnabled(!0)};document.addEventListener("visibilitychange",()=>{document.hidden&&Xe==="playing"&&Lc()});window.addEventListener("resize",()=>ai.resize());var Ed=document.getElementById("game");Ed.addEventListener("webglcontextlost",r=>{r.preventDefault()});Ed.addEventListener("webglcontextrestored",()=>{try{ai.resize()}catch{}});window.addEventListener("orientationchange",()=>setTimeout(()=>ai.resize(),200));function yd(r){let t=r.stats,e=t.shots?Math.round(t.hits/t.shots*100):0;return[["Round alcan\xE7ado",r.round],["Zumbis eliminados",t.kills],["Tiros na cabe\xE7a",t.headshots],["Precis\xE3o",e+"%"],["Pontos ganhos",t.pointsEarned],["Barricadas reparadas",t.repairs],["Melhor round",re.best]].map(i=>`<span>${i[0]}</span><b>${i[1]}</b>`).join("")}function Td(r){var t,e;switch(ai.handleEvent(r),jo.onEvent(r,hn),r.type){case"shot":Vt.shot(r.snd,r.x,r.z,r.weapon);break;case"reloadStart":Vt.reload(r.weapon,r.dur);break;case"empty":Vt.empty();break;case"melee":Vt.melee(r.hit);break;case"swap":Vt.swap();break;case"grenadeThrow":Vt.grenadeThrow();break;case"explosion":Vt.explosion(r.x,r.z,r.kind==="ray");break;case"impact":Vt.impact(r.x,r.z);break;case"hitmarker":Vt.hitmarker(r.head,r.kill);break;case"kill":Vt.kill(r.x,r.z);break;case"zattack":Vt.zattack(r.x,r.z);break;case"groan":Vt.groan(r.x,r.z,r.zt||"walk");break;case"boardTear":Vt.boardTear(r.x,r.z),Math.random()<.3&&Vt.glass(r.x,r.z,.8);break;case"boardRepair":Vt.boardRepair();break;case"step":Vt.step(r.sprint);break;case"land":Vt.step(!0),Vt.step(!0);break;case"hurt":Vt.hurt();break;case"buy":Vt.buy();break;case"denied":Vt.denied();break;case"doorOpen":Vt.buy(),Vt.door();break;case"perk":Vt.perk();break;case"boxOpen":Vt.boxOpen();break;case"boxReady":Vt.boxReady();break;case"boxTake":Vt.pickup();break;case"boxTeddy":Vt.teddy();break;case"roundStart":Vt.round=r.round,Vt.roundStart(r.round),r.round>1&&setTimeout(()=>Vt.scream(),2500);break;case"roundEnd":Vt.roundEnd();break;case"revive":Vt.perk();break;case"gameOver":Vt.gameOver(),re.best=Math.max(re.best,r.round),Ii(),Xe="over",Qe.setEnabled(!1),(t=document.exitPointerLock)==null||t.call(document),pe("over-sub").textContent=`Voc\xEA sobreviveu at\xE9 o round ${r.round}`,pe("over-stats").innerHTML=yd(hn),setTimeout(()=>{Xe==="over"&&Pi("scr-over")},1800);break;case"victory":Vt.victory(),re.best=Math.max(re.best,r.round),Ii(),Xe="win",Qe.setEnabled(!1),(e=document.exitPointerLock)==null||e.call(document),pe("win-stats").innerHTML=yd(hn),setTimeout(()=>{Xe==="win"&&Pi("scr-win")},1200);break}}var Ac=1/60,br=0,Pc=performance.now(),Rc=0,Bc=0,Cc=0,Ic=0,Gc=pe("fps");Ci.get("fps")&&(Gc.style.display="block");function Ad(r){requestAnimationFrame(Ad);let t=(r-Pc)/1e3;Pc=r,t>.1&&(t=.1);let e=Xe==="playing"||Xe==="over"||Xe==="win";if(e){br+=t;let n=0;for(;br>=Ac&&n++<4;){let s=Qe.inp;s.aimAssist=Qe.touchMode&&re.auto,s.autoFire=!1;let o=s.fire;re.auto&&Xe==="playing"&&!s.fire&&hn.aimTarget(!0)&&(s.fire=!0,s.autoFire=!0),hn.update(Ac,s),s.autoFire&&(s.fire=o),br-=Ac;let a=hn.drainEvents();for(let l of a)Td(l)}n>=4&&(br=0),Vt.setListener(hn.player);let i=hn.player;Xe==="playing"&&i.hp/i.maxHp<.35&&(Rc-=t,Rc<=0&&(Vt.heartbeat(),Rc=.75+i.hp/i.maxHp*1.2)),jo.update(hn)}if(ai.frame(e?t:t*0+.016),Bc+=t,Cc++,Ic+=t,Ic>1){let n=Cc/Bc;Bc=0,Cc=0,Ic=0,Gc.style.display==="block"&&(Gc.textContent=n.toFixed(0)+" fps  zumbis:"+hn.alive()),Xe==="playing"&&ai.adapt(n)}}window.__tdm={get game(){return hn},get renderer(){return ai},input:Qe,audio:Vt,hud:jo,get mode(){return Xe},layout:wr,start:Sr,pause:Lc,dispatch:Td};requestAnimationFrame(r=>{Pc=r,Ad(r)});Ci.get("autostart")&&Sr();})();
