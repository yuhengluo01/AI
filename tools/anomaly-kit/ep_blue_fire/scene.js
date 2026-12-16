// CASE 129 伊真火山蓝火：印尼东爪哇 Kawah Ijen。含硫气体从裂缝喷出，温度可达约 600°C，遇空气燃烧，火焰可达约 5 米；部分凝成液态硫边流边烧，被误称"蓝色岩浆"。
// 蓝火昼夜都有，只是在黑暗中才看得见。火山口湖为强酸湖，pH 接近 0。矿工常在夜里采硫，每担约 80–100 公斤，很多人没有合格防毒面具。摄影师 Olivier Grunewald 多年记录（National Geographic 2014）。
const EP={caseNo:'129',name:'火山口蓝火',sfx:{ghost:[11.2,12.6,14,15.2],stings:[12.6,15.2],blips:[17.2,17.8,18.4,25.8,26.4,27,32.2,32.8,33.4,38.4,39],whisper:[9.6,16.2]}};
function flames(cx,cy,w,t,a,k=1,col='60,140,255'){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.globalCompositeOperation='lighter';
  const r=rng(9);for(let i=0;i<34;i++){const x=cx-w/2+r()*w;const ph=r()*6.28;const h=(40+r()*90)*k*(0.7+0.3*Math.sin(t*7+ph));
    const g=ctx.createRadialGradient(x,cy-h*0.4,0,x,cy-h*0.4,h*0.6);g.addColorStop(0,'rgba(190,230,255,.55)');g.addColorStop(0.4,`rgba(${col},.4)`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-h,cy-h*1.1,2*h,h*1.4);}
  ctx.restore();}
function crater(a,c=CYAN){line([[100,520],[420,440],[700,820],[1220,820],[1500,440],[1820,520]],c,4,true,a);}
function lake(a){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.beginPath();ctx.ellipse(1060,800,180,26,0,0,6.28);ctx.fillStyle='rgba(109,255,192,.25)';ctx.fill();ctx.strokeStyle=GREEN;ctx.lineWidth=3;ctx.shadowColor=GREEN;ctx.shadowBlur=12;ctx.stroke();ctx.restore();}
function stream(t,a){if(a<=0)return;for(let i=0;i<8;i++){const q=((t*0.3)+i/8)%1;const x=lerp(560,760,q),y=lerp(640,810,q);flames(x,y,50,t+i,a*0.8,0.45);}}
function miner(x,y,s,a,c=PAPER){personStand(x,y,s,a,c);line([[x-60*s,y-140*s],[x+60*s,y-140*s]],c,3,true,a);rect(x-80*s,y-130*s,40*s,40*s,WARM,2,a);rect(x+40*s,y-130*s,40*s,40*s,WARM,2,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'火山口里的蓝色鬼火',PAPER,215,100,{pop:1});sub(t,.9,T.lab,'每到深夜，坑底燃起幽蓝的火焰',GREEN,310);
    crater(a*seg(t,.3,.8));flames(820,800,260,t,a*seg(t,.6,1.2),1.2);ghost(1360,600,1.1,a*flashA(t,[1.8,2.7,3.6],0.15),'150,190,255');stamp('未解之谜',1600,920,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'印度尼西亚 · 东爪哇 · 伊真火山',PAPER,215,64);crater(a*0.9);lake(a*seg(t,5,5.5));
    [['火山口里有个强酸湖',PAPER],['pH 接近 0',GREEN]].forEach(([s,c],i)=>txt(s,W/2,340+i*80,46,c,{f:SANS,w:700,a:a*seg(t,5.6+i*.6,6+i*.6)}));
    miner(270,500,0.6,a*seg(t,6.8,7.2));
    cap(t,T.lab+.4,7.4,'这里的矿工，常在半夜下到火山口里');cap(t,7.5,T.night+.2,'一担硫磺，有 80 到 100 公斤重');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    crater(a*0.6);flames(820,800,240,t,a*(0.7+0.3*Math.sin(t*4)),1.3);stream(t,a*seg(t,12.4,13));
    glowDot(900,700,400,'rgba(60,140,255,.18)',a);
    if(flashA(t,[11.2,12.6,14,15.2],0.16)){ghost(980,560,1.8,0.85,'150,190,255');ghost(1500,560,1.1,0.6);}
    cap(t,T.night+.3,12.1,'深夜，坑底亮起一片幽蓝的光');cap(t,12.2,14.4,'火焰像活物一样，顺着山坡往下"流"……','#d9e6e2');
    cap(t,14.5,T.foil,'可到了白天，它就"消失"了',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'是罕见的"蓝色岩浆"吗？',PAPER,215,70);crater(a*0.6);flames(820,800,240,t,a,1.1);stream(t,a);
    rect(1300,460,300,200,PAPER,3,a*seg(t,16.5,16.9));circ(1450,560,60,PAPER,3,a*seg(t,16.7,17.1));if(flashA(t,[17.6,18.9,19.8],0.1))glowDot(1450,560,300,'rgba(255,255,255,.6)',a);
    cap(t,T.foil+.4,18.4,'摄影师 Olivier Grunewald 多次深夜下坑拍摄');cap(t,18.5,T.hit,'照片传遍网络：火山在喷"蓝色岩浆"？');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'不是岩浆，是硫在燃烧！',RED,215,100,{pop:1,fi:.02});
    flames(W/2,760,300,t,a,1.4);txt('S',W/2,500,240,RED,{f:MONO,a,glow:'rgba(255,60,60,.7)',blur:40});
    txt('硫',W/2,860,60,PAPER,{a:a*seg(t,21.8,22.2)});
    cap(t,T.hit+.6,23,'岩浆是红的，这片蓝光来自燃烧的硫');cap(t,23.1,T.trace,'它白天也在烧，只是太阳一照就看不见');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：蓝火从哪来？',PAPER,215,64);
    line([[200,820],[1720,820]],CYAN,3,true,a);
    for(const x of [600,960,1320]){line([[x,820],[x+20,900],[x-10,980]],PAPER,3,true,a*seg(t,25.4,25.8));for(let i=0;i<4;i++){const q=((t*0.7)+i/4)%1;glowDot(x+Math.sin(t+i)*20,820-q*360,40,`rgba(220,230,180,${0.4*(1-q)})`,a*seg(t,25.8,26.3));}}
    txt('含硫气体',1600,560,48,WARM,{f:SANS,w:700,a:a*seg(t,26.2,26.6)});txt('约 600°C',1600,660,64,RED,{f:MONO,a:a*seg(t,26.8,27.2)});
    cap(t,T.trace+.4,27.6,'火山裂缝里，不断喷出含硫的气体');cap(t,27.7,T.reveal,'温度可达约 600°C');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('600°C + 空气 = 蓝火',W/2,330,112,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    const b=a*seg(t,31.6,32);line([[200,820],[1720,820]],CYAN,3,true,b);
    flames(600,820,200,t,b,2);line([[820,820],[820,520]],PAPER,2,true,b);txt('火焰可达约 5 米',980,520,36,PAPER,{f:SANS,w:700,al:'left',a:b});
    for(let i=0;i<6;i++){const q=((t*0.35)+i/6)%1;flames(lerp(1150,1700,q),820,40,t+i,b*0.9,0.4);}
    txt('液态硫边流边烧 →',1420,720,36,CYAN,{f:SANS,w:700,a:b*seg(t,32.8,33.2)});
    cap(t,T.reveal+.6,33.9,'高温含硫气体一碰到空气就烧了起来');cap(t,34,T.eye,'一部分凝成液态硫，边流边烧，像"蓝色熔岩"');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么是蓝色？',PAPER,215,64);
    flames(560,760,220,t,a,1.3);txt('硫燃烧 = 蓝光',560,860,44,CYAN,{f:SANS,w:700,a});
    miner(1360,820,1,a*seg(t,38.6,39));for(let i=0;i<4;i++){const q=((t*0.3)+i/4)%1;glowDot(1200+i*80,700-q*200,90,`rgba(220,230,180,${0.35*(1-q)})`,a*seg(t,38.6,39));}
    txt('看不见的毒气',1360,480,44,RED,{f:SANS,w:700,a:a*seg(t,39.4,39.8)});
    cap(t,T.eye+.4,39.9,'硫燃烧发出的光本来就是蓝色，只有黑夜里看得清');cap(t,40,T.off,'真正危险的，是那些看不见的刺鼻毒气');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'天一亮，蓝火就"隐身"了',PAPER,215,72);glowDot(W/2,500,700,'rgba(255,200,120,.28)',a);crater(a,WARM);lake(a);
    cap(t,T.off+.4,T.end,'它一直在烧，只是阳光太亮，盖住了蓝光');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"鬼火"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是硫在黑夜里燃烧',760,560,88,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：National Geographic 2014 · 印尼伊真火山 Kawah Ijen · 摄影 Olivier Grunewald',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你见过最诡异的火是什么颜色？评论区报案',GREEN);}
}
function coverScene(){line([[1000,520],[1200,460],[1400,820],[1820,820]],CYAN,4,true,1);flames(1440,820,300,2,1,1.6);ghost(1440,600,1.3,0.55,'150,190,255');
  txt('火山口深夜',540,330,104,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('燃起幽蓝鬼火',540,490,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('600°C',420,720,-1,0,GREEN,80,-0.1);}
