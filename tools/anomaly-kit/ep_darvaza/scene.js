// CASE 118 地狱之门：土库曼斯坦卡拉库姆沙漠、Derweze 村附近的达尔瓦扎天然气坑，约 70 米宽、约 30 米深。
// 一般说法：1971 年苏联钻探时地面塌陷，为防甲烷扩散点火，本以为几周烧完；但当地地质学家称塌陷可能在 1960 年代、点火在 1980 年代，缺档案。
// 2013 年探险家 George Kourounis 首次下到坑底采样，发现耐高温细菌。2025 年起当局在周边钻井抽气，火势明显减弱。
const EP={caseNo:'118',name:'地狱之门',sfx:{ghost:[11.2,12.9,14.6],stings:[11.2,12.9,14.6],blips:[17.2,17.9,18.6,25.8,26.6,27.4,32.2,32.8,33.4,38,38.8,39.6],whisper:[9.6,16]}};
function flames(cx,cy,w,t,a,k=1,col='255,120,40'){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.globalCompositeOperation='lighter';
  const r=rng(9);for(let i=0;i<46;i++){const x=cx-w/2+r()*w;const ph=r()*6.28;const h=(40+r()*90)*k*(0.7+0.3*Math.sin(t*7+ph));
    const g=ctx.createRadialGradient(x,cy-h*0.4,0,x,cy-h*0.4,h*0.6);g.addColorStop(0,`rgba(255,220,140,.55)`);g.addColorStop(0.4,`rgba(${col},.35)`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-h,cy-h*1.1,2*h,h*1.4);}
  ctx.restore();}
function pit(cx,cy,s,t,a,fire=1,c=CYAN){if(a<=0)return;ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);
  glowDot(0,0,520,`rgba(255,110,40,${0.35*fire})`,a);
  ctx.save();ctx.globalAlpha*=a;ctx.beginPath();ctx.ellipse(0,0,420,110,0,0,6.28);ctx.fillStyle='rgba(20,6,0,.7)';ctx.fill();ctx.restore();
  flames(0,40,720,t,a*fire,1);
  ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=14;ctx.beginPath();ctx.ellipse(0,0,420,110,0,0,6.28);ctx.stroke();ctx.restore();
  line([[-420,0],[-380,140],[380,140],[420,0]],c,2,true,a*0.5);
  ctx.restore();}
function rig(x,y,s,a,c=PAPER,tilt=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(s,s);
  line([[-80,0],[0,-320],[80,0]],c,4,true,a);for(let i=1;i<5;i++){const yy=-i*64,w=80*(1-i/5);line([[-w,yy],[w,yy]],c,2,true,a*0.7);}line([[-120,0],[120,0]],c,4,true,a);ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'沙漠里的地狱之门',PAPER,215,100,{pop:1});sub(t,.9,T.lab,'一个大坑，烧了 50 多年，从来没灭过');
    pit(960,700,1,t,a*seg(t,.3,1));ghost(1560,600,1.1,a*flashA(t,[1.8,2.8,3.6],0.14));stamp('未解之谜',1600,880,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'土库曼斯坦 · 卡拉库姆沙漠',PAPER,215,62);
    pit(560,700,0.6,t,a*seg(t,4.9,5.4));line([[100,760],[1000,760]],CYAN,2,true,a*0.4);
    [['方圆几十公里没有人烟',PAPER],['夜里却亮着一团红光',WARM],['当地人叫它「地狱之门」',RED]].forEach(([s,c],i)=>txt(s,1360,480+i*100,46,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'它在达尔瓦扎村附近的沙漠里');cap(t,7.5,T.night+.2,'约 70 米宽、约 30 米深，坑里全是火');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    pit(960,720,1.15,t,a,0.8+0.3*Math.sin(t*3));personStand(400,700,0.7,a*0.9,'rgb(200,210,210)');
    if(flashA(t,[11.2,12.9,14.6],0.16)){ghost(960,560,2,0.9,'255,170,120');ghost(1560,600,1.3,0.6);}
    cap(t,T.night+.3,12.1,'深夜走到坑边，热浪扑面……');cap(t,12.2,14.2,'火焰里像有一张张脸，在扭动、尖叫','#d9e6e2');
    cap(t,14.3,T.foil,'50 多年了，没有人添过一根柴',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'是什么在喂这团火？',PAPER,215,68);
    pit(620,720,0.7,t,a);
    [['没有木头',PAPER],['没有石油',CYAN],['火却一直不灭',RED]].forEach(([s,c],i)=>txt(s,1200,480+i*120,50,c,{f:SANS,w:700,al:'left',a:a*seg(t,17.2+i*.7,17.6+i*.7)}));
    cap(t,T.foil+.4,18.4,'坑底只有沙子和石头');cap(t,18.5,T.hit,'仔细看，火苗是从岩缝里一股股"喷"出来的');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'火是从地下冒出的气！',RED,215,96,{pop:1,fi:.02});
    line([[200,560],[1720,560]],CYAN,3,true,a);rect(200,560,1520,320,CYAN,2,a*0.5,'rgba(127,232,255,.03)');
    const r=rng(21);for(let i=0;i<26;i++){const x=260+r()*1400,ph=r();const y=860-((t*120+ph*300)%300);circ(x,y,6+r()*6,GREEN,2,a*0.8);}
    flames(960,560,1200,t,a,0.8);txt('地下天然气层',960,830,40,GREEN,{f:SANS,w:700,a});
    cap(t,T.hit+.6,23,'这片沙漠底下，是巨大的天然气田');cap(t,23.1,T.trace,'气体顺着岩缝不停往上冒，一冒出来就烧着');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：这个坑是怎么来的？',PAPER,215,62);
    const col=seg(t,26,27.2);rig(560,lerp(720,860,col),0.9,a*(1-seg(t,27,27.8)),PAPER,col*0.5);line([[300,720],[820,720]],CYAN,3,true,a*(1-col));
    if(col>0)pit(560,780,0.6,t,a*col,seg(t,27.6,28.4));
    [['一般说法：1971 年','苏联钻探，地面塌陷',PAPER],['怕毒气扩散','干脆点火，想几周烧完',WARM],['也有地质学家说','塌陷更早，缺少档案',DIM]].forEach(([k,v,c],i)=>{const ca=a*seg(t,25.6+i*.9,26+i*.9);txt(k,1080,430+i*130,40,c,{f:SANS,w:700,al:'left',a:ca});txt(v,1080,485+i*130,32,PAPER,{f:SANS,w:500,al:'left',a:ca*0.85});});
    cap(t,T.trace+.4,27.6,'传说钻机掉进了突然塌开的大洞');cap(t,27.7,T.reveal,'人们点火想烧掉漏出的气，结果一烧就是几十年');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('CH₄',560,440,200,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('甲烷 · 天然气的主要成分',560,600,40,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    [['约 70 米','坑口宽度',GREEN],['约 30 米','坑的深度',CYAN],['50 多年','一直在烧',RED]].forEach(([y,s,c],i)=>{const ca=a*seg(t,32+i*.5,32.4+i*.5);txt(y,1160,420+i*130,56,c,{f:SANS,w:900,al:'left',a:ca});txt(s,1460,420+i*130,36,PAPER,{f:SANS,w:700,al:'left',a:ca});});
    cap(t,T.reveal+.6,33.9,'只要地下还在漏甲烷，火就有"燃料"');cap(t,34,T.eye,'它不是地狱的入口，是一个漏气的天然气坑');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'2013 年，有人下到了坑底',PAPER,215,64);
    pit(620,640,0.75,t,a,0.8);const q=seg(t,37.4,39);line([[620,380],[620,lerp(380,640,q)]],PAPER,2,true,a);personStand(620,lerp(380,640,q)+60,0.35,a,WARM);
    [['探险家 George Kourounis',PAPER],['穿隔热服下到坑底',WARM],['采到耐高温的细菌',GREEN]].forEach(([s,c],i)=>txt(s,1120,470+i*110,44,c,{f:SANS,w:700,al:'left',a:a*seg(t,37.8+i*.7,38.2+i*.7)}));
    cap(t,T.eye+.4,39.9,'据报道，他是第一个踏上坑底的人');cap(t,40,T.off,'在这种地方，竟然还有生命');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'地狱之门，正在慢慢关上',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.18)',a);
    pit(960,700,1,t,a,lerp(1,0.35,seg(t,42.3,44.5)),WARM);rig(300,760,0.5,a*0.8,CYAN);rig(1620,760,0.5,a*0.8,CYAN);
    cap(t,T.off+.4,T.end,'近年当局在周围打井抽气，2025 年起火势明显变弱');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"地狱之门"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是一个漏气的坑',760,560,96,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：达尔瓦扎天然气坑（Live Science、Smithsonian 等报道）· 形成年份说法不一，1971 年为一般说法',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你见过最吓人的地方？评论区报案',GREEN);}
}
function coverScene(){pit(1380,720,0.9,0.7,1);ghost(1380,560,1.6,0.6,'255,170,120');
  txt('沙漠大坑烧了50年',560,330,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('没人添过一根柴',560,490,96,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('CH₄',420,740,-1,0,GREEN,80,-0.1);}
