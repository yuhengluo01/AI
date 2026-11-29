// CASE 065 德文郡魔鬼脚印（1855.2.8–9 夜，英国德文郡埃克斯河口一带大雪后出现蹄形脚印；约长 10 cm、宽 7.6 cm，间距 20–41 cm，多为单行；越过屋顶、高墙、草垛，进出直径约 10 cm 的排水管；总长估计约 60–160 km；
// 解释：Richard Owen 1855.3.3 致《伦敦新闻画报》称獾；Thomas Fox 提出跳跃的木鼠；Mike Dash 1994《Fortean Studies》：多来源——恶作剧、驴和小马、跳跃木鼠，"谜仍在"；Household 气球拖铁链说；至今无公认解释）
const EP={caseNo:'065',name:'魔鬼的脚印',sfx:{ghost:[11.2,12.8,14.4],stings:[12.8],blips:[22.2,25.6,26.8,28.0,32.0,34.2,37.4,38.6],whisper:[10,16]}};
const SNOW='#dfeef2';
function hoof(x,y,s,a,c=SNOW,rot=0){if(a<=0)return;ctx.save();ctx.globalAlpha*=clamp(a);ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=c;ctx.shadowColor=c;ctx.shadowBlur=10;
  for(const d of[-1,1]){ctx.beginPath();ctx.ellipse(d*6.5*s,0,5*s,12*s,d*0.18,0,6.28);ctx.fill();}ctx.restore();}
// 沿折线依次出现蹄印
function trail(pts,t,t0,t1,s,a,c=SNOW,step=46){if(a<=0)return;const seglen=[];let tot=0;for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seglen.push(l);tot+=l;}
  const n=Math.floor(tot/step);for(let k=0;k<=n;k++){const d=k*step;let acc=0,i=0;while(i<seglen.length-1&&acc+seglen[i]<d){acc+=seglen[i];i++;}
    const f=(d-acc)/seglen[i],p0=pts[i],p1=pts[i+1];const x=lerp(p0[0],p1[0],f),y=lerp(p0[1],p1[1],f);const ang=Math.atan2(p1[1]-p0[1],p1[0]-p0[0])+Math.PI/2;
    const ap=seg(t,lerp(t0,t1,k/(n+1)),lerp(t0,t1,k/(n+1))+0.15);hoof(x,y,s,a*ap,c,ang);}}
function house(x,y,w,h,a,c=CYAN){if(a<=0)return;rect(x-w/2,y-h,w,h,c,3,a);line([[x-w/2-20,y-h],[x,y-h-w*0.45],[x+w/2+20,y-h]],c,3,true,a);
  line([[x-w/2-14,y-h-6],[x,y-h-w*0.45-6],[x+w/2+14,y-h-6]],SNOW,5,true,a*0.6);rect(x-22,y-70,44,70,c,2.5,a*0.8);}
function ground(y,a){line([[100,y],[1820,y]],SNOW,3,true,a*0.7);for(let x=140;x<1800;x+=90)line([[x,y+16],[x+40,y+16]],SNOW,1.5,false,a*.3);}
function mouse(x,y,s,a,c=WARM){if(a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=12;
  ctx.beginPath();ctx.ellipse(0,0,60,34,0,0,6.28);ctx.stroke();ctx.beginPath();ctx.arc(58,-14,20,0,6.28);ctx.stroke();ctx.beginPath();ctx.arc(62,-38,10,0,6.28);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-60,0);ctx.quadraticCurveTo(-130,-10,-170,30);ctx.stroke();ctx.fillStyle=c;ctx.beginPath();ctx.arc(70,-16,3.5,0,6.28);ctx.fill();ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'一夜之间，雪地布满魔鬼蹄印',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'它们翻过屋顶，钻进水管，绵延上百公里');
    ground(800,a);trail([[180,760],[700,720],[1100,770],[1500,700],[1760,740]],t,.4,3.8,1.6,a,SNOW,80);
    ghost(1500,560,0.9,a*flashA(t,[2.6,3.4],0.12),'150,90,90');
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1855 年 2 月 · 英国德文郡',PAPER,215,64);
    ground(820,a);house(520,820,240,200,a*seg(t,4.7,5.1));house(900,820,200,170,a*seg(t,4.9,5.3));house(1300,820,260,210,a*seg(t,5.1,5.5));
    personStand(720,820,0.9,a*seg(t,5.5,5.9),PAPER);
    trail([[780,860],[1000,880],[1250,860],[1500,880],[1780,860]],t,6.6,9.2,1.4,a,SNOW,70);
    cap(t,T.lab+.4,7.4,'一场大雪过后的清晨，村民推开家门');cap(t,7.5,T.night+.2,'雪地上有一串分叉的蹄印，一直延伸到远方');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    ground(860,a*0.7);house(1060,860,520,300,a*0.7,'rgb(110,150,160)');rect(380,560,60,300,'rgb(110,150,160)',3,a*0.7);
    // 蹄印：走过地面→爬上高墙→越过屋顶
    trail([[160,840],[380,840],[380,560],[440,560],[440,840],[780,840],[780,560],[1060,404],[1340,560]],t,10.3,14.6,1.2,a,SNOW,58);
    circ(1500,640,26,SNOW,3,a*seg(t,13.6,14));line([[1340,560],[1340,620],[1500,620]],SNOW,3,true,a*seg(t,13.6,14));
    txt('排水管 Ø10 cm',1500,720,30,CYAN,{f:SANS,w:700,a:a*seg(t,13.8,14.2)});
    ghost(lerp(1700,600,seg(t,11,15)),620,lerp(0.7,1.1,seg(t,11,15)),a*flashA(t,[11.2,12.8,14.4],0.13),'160,90,90');
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.1,'蹄印排成单行，一步一步爬上高墙');cap(t,12.2,15.1,'越过积雪的屋顶，还钻进了 10 厘米粗的水管','#d9e6e2');
    cap(t,15.2,T.foil,'村民们说：魔鬼昨晚来过人间',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'"魔鬼"一夜走了多远？',PAPER,215,76);
    const ma=a*seg(t,16.3,16.7);rect(420,380,1080,480,CYAN,2,ma,'rgba(127,232,255,.03)');txt('德文郡 · 埃克斯河口',560,420,28,DIM,{f:SANS,w:500,a:ma,al:'left'});
    const path=[[480,780],[620,640],[760,700],[900,520],[1060,600],[1200,470],[1320,560],[1440,450]];
    line(path.slice(0,1+Math.floor(seg(t,16.6,19.6)*(path.length-1))),RED,4,true,ma);
    path.forEach((p,i)=>circ(p[0],p[1],8,PAPER,2,ma*seg(t,16.6+i*0.4,16.9+i*0.4),PAPER));
    txt('约 60–160 公里',1640,620,52,RED,{f:SANS,w:900,a:a*seg(t,19,19.4),glow:'rgba(255,60,60,.6)'});
    cap(t,T.foil+.4,18.4,'几十个村镇都发现了蹄印，一夜之间');cap(t,18.5,T.hit,'据估计连起来约 60 到 160 公里');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'一夜跑完？还要翻墙钻管？',RED,215,92,{pop:1,fi:.02});
    const ra=a*seg(t,21.4,21.8);[[560,'镇 A',1.0],[960,'镇 B',1.25],[1360,'镇 C',0.8]].forEach(([x,l,s],i)=>{const ca=a*seg(t,21.5+i*.5,21.9+i*.5);rect(x-170,420,340,340,CYAN,2.5,ca,'rgba(127,232,255,.04)');hoof(x-36,560,2.4*s,ca);hoof(x+36,660,2.4*s,ca);txt(l,x,720,30,PAPER,{f:SANS,w:700,a:ca});});
    txt('≠',760,600,70,RED,{f:MONO,a:a*seg(t,23.4,23.7)});txt('≠',1160,600,70,RED,{f:MONO,a:a*seg(t,23.4,23.7)});
    cap(t,T.hit+.8,23.4,'一只动物，一夜走完这么远还翻墙钻管？说不通');cap(t,23.4,T.trace,'而且各地记录的蹄印大小、步距并不一样');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：报纸收到了一堆猜测',PAPER,215,64);
    [['獾','解剖学家欧文',440,25.6],['驴和小马','脚印被雪改了形',960,26.8],['跳跃的木鼠','四只脚落在一起',1480,28.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-230,400,460,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,510,62,WARM,{a:ca});txt(s,x,630,34,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.trace+.4,27.6,'1855 年 3 月，读者纷纷写信给《伦敦新闻画报》');cap(t,27.7,T.reveal,'有人说是獾，有人说是驴，有人说是老鼠');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('4 → 1',560,440,180,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('四只脚落进一个坑',560,600,48,PAPER,{f:SANS,w:700,a:a*seg(t,31.5,31.9)});
    const hp=(t*1.2)%1;mouse(1380,lerp(520,440,Math.sin(hp*Math.PI)),1.1,a*seg(t,31.4,31.8));
    hoof(1200,700,2.6,a*seg(t,32.2,32.5),WARM);hoof(1360,700,2.6,a*seg(t,32.6,32.9),WARM);hoof(1520,700,2.6,a*seg(t,33,33.3),WARM);
    txt('跳跃的木鼠，印子像分叉的蹄（一种解释）',W/2,800,40,CYAN,{f:SANS,w:700,a:a*seg(t,33.2,33.6)});
    cap(t,T.reveal+.6,34.2,'木鼠在雪里一跳一跳，前后脚落进同一个坑');cap(t,34.3,T.eye,'研究者达什认为：不是一个"魔鬼"，而是好几种来源','#d9e6e2');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么人人都认定是魔鬼？',PAPER,215,64);
    [['分叉的蹄','就是魔鬼的标志',640,37.4],['传言连成线','各村的脚印被拼成一条路',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-300,400,600,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,34,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.eye+.4,39.9,'达什认为还混进了恶作剧，至今没有公认解释');cap(t,40,T.off,'可"分叉蹄"一出现，大家只想到一个名字');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'雪化了，"魔鬼"再没回来',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    ground(820,a);house(700,820,240,200,a,WARM);house(1200,820,280,220,a,WARM);
    cap(t,T.off+.4,T.end,'雪一化，蹄印消失，再也没有在德文郡出现');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"魔鬼脚印"',760,400,100,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是雪夜里许多小脚丫',760,560,78,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1600,480,46.2,t,RED,90,-0.14);
    txt('资料：Illustrated London News 1855.3 · Mike Dash, Fortean Studies 1994 · 悬案，至今无公认解释',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你在雪地里见过怪脚印吗？评论区报案',GREEN);}
}
function coverScene(){line([[1000,900],[1840,900]],SNOW,3,true,0.7);house(1420,900,420,300,1);
  trail([[1040,960],[1180,900],[1180,600],[1210,600]],0,-2,-1,2,1,SNOW,80);trail([[1210,600],[1420,411],[1630,600]],0,-2,-1,1.6,1,SNOW,66);
  glowDot(1420,500,300,'rgba(255,40,40,.12)',1);
  txt('一夜之间雪地全是',560,320,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('魔鬼的蹄印',560,470,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('160km',330,800,-1,0,GREEN,64,-0.1);}
