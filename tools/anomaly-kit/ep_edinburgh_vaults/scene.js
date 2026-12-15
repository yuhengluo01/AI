// CASE 124 爱丁堡地下拱室闹鬼：South Bridge（1788 年建成）桥拱下的一串地下室，曾是作坊、酒馆和穷人聚居地，后被封闭，1980 年代重新发现，被称为闹鬼圣地。
// Wiseman 等 2003《British Journal of Psychology》：218 名参与者各自独处 10 个拱室之一约 10 分钟，95 人（43.6%）报告至少一次怪事，共 172 次，最多的是突然变冷，其次有人影、被注视感、怪声怪味等。
// "闹鬼"名声高的拱室怪事更多，且与是否事先知道无关；它们和入口光线、地面面积、层高相关，磁场、温度、气流无显著关系。环境诱发为一种解释。
const EP={caseNo:'124',name:'地下拱室',sfx:{ghost:[11,12.4,13.8,15],stings:[12.4,15],blips:[17.2,17.9,18.6,25.8,26.4,27,27.6,32.2,32.8,33.4,38.6],whisper:[9.6,16.2]}};
// 地下拱室（正视）：拱门
function vault(x,y,w,h,a,c=CYAN,lit=0){if(a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=3;ctx.shadowColor=c;ctx.shadowBlur=12;
  ctx.beginPath();ctx.moveTo(x-w/2,y+h/2);ctx.lineTo(x-w/2,y-h/2+w/2);ctx.arc(x,y-h/2+w/2,w/2,Math.PI,0);ctx.lineTo(x+w/2,y+h/2);ctx.stroke();
  if(lit>0){const g=ctx.createRadialGradient(x,y,0,x,y,w);g.addColorStop(0,`rgba(255,207,122,${0.25*lit})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-w,y-h,2*w,2*h);}
  ctx.lineWidth=1.5;ctx.globalAlpha*=0.35;const r=rng(Math.round(x));for(let i=0;i<10;i++){const bx=x-w/2+10+r()*(w-60),by=y-h/4+r()*h*0.65;ctx.strokeRect(bx,by,40,20);}ctx.restore();}
function bridge(a){line([[100,600],[1820,600]],CYAN,4,true,a);for(let i=0;i<7;i++)vault(260+i*233,740,190,280,a*0.8);line([[100,880],[1820,880]],CYAN,3,true,a);}
function candle(x,y,a,t){if(a<=0)return;line([[x,y],[x,y-40]],WARM,6,true,a);glowDot(x,y-54,60+6*Math.sin(t*9),'rgba(255,200,120,.6)',a);}
function thermo(x,y,a,v){if(a<=0)return;rect(x-14,y-180,28,180,CYAN,3,a);circ(x,y+16,24,CYAN,3,a,'rgba(127,232,255,.3)');ctx.save();ctx.globalAlpha=a;ctx.fillStyle=CYAN;ctx.fillRect(x-8,y-180*v,16,180*v);ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'爱丁堡地下拱室闹鬼事件',PAPER,215,88,{pop:1});sub(t,.9,T.lab,'有人说，在黑暗里被看不见的东西碰了一下');
    vault(W/2,680,520,500,a*seg(t,.3,.8));ghost(W/2,700,1.1,a*(0.25+0.6*flashA(t,[1.8,2.7,3.6],0.15)));stamp('未解之谜',1600,930,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'苏格兰 · 爱丁堡 · 南桥下',PAPER,215,64);bridge(a);
    [['1788 年，桥拱下的地下室',PAPER],['作坊、酒馆、穷人挤住',WARM],['后被封闭，1980 年代重见天日',CYAN]].forEach(([s,c],i)=>txt(s,W/2,340+i*80,42,c,{f:SANS,w:700,a:a*seg(t,5.6+i*.6,6+i*.6)}));
    cap(t,T.lab+.4,7.4,'这里阴暗潮湿，挤满了城市最底层的人');cap(t,7.5,T.night+.2,'如今，它被称为闹鬼最凶的地方之一');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    vault(W/2,660,700,560,a,CYAN);candle(760,860,a*(t<12.4||t>12.7?1:0.1),t);personStand(1000,880,1,a);
    const k=flashA(t,[11,12.4,13.8,15],0.16);if(k){ghost(1300,640,1.4,0.9);ghost(620,620,1.1,0.6);}
    thermo(1560,780,a*seg(t,13,13.4),lerp(0.7,0.2,seg(t,13.2,15)));
    cap(t,T.night+.3,12.1,'志愿者被一个个带进黑暗的拱室，独自待着');cap(t,12.2,14.4,'烛光一晃，有人觉得背后有人在盯着自己……','#d9e6e2');
    cap(t,14.5,T.foil,'一股寒意，突然从脚底爬上来',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'这是一场心理学实验',PAPER,215,70);
    for(let i=0;i<10;i++){const x=330+(i%5)*315,y=i<5?470:700;vault(x,y,130,180,a*seg(t,16.4+i*.1,16.7+i*.1),CYAN);personStand(x,y+70,0.4,a*seg(t,16.8+i*.1,17.1+i*.1));}
    cap(t,T.foil+.4,18.4,'心理学家 Wiseman 团队，把 218 个人分进 10 个拱室');cap(t,18.5,T.hit,'每人独处约 10 分钟，记下任何"怪事"');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'近一半的人"撞鬼"了！',RED,215,100,{pop:1,fi:.02});
    txt('43.6%',W/2,560,200,RED,{f:MONO,a,glow:'rgba(255,60,60,.7)',blur:40});
    txt('95 人报告怪事，共 172 次',W/2,720,48,PAPER,{f:SANS,w:700,a:a*seg(t,21.8,22.2)});
    cap(t,T.hit+.6,23,'最多的是突然变冷，还有人影、被注视、怪声和怪味');cap(t,23.1,T.trace,'而且怪事总扎堆出现在那几间"闹鬼"的拱室');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：每间拱室都测一遍',PAPER,215,64);
    [['温度',CYAN],['气流',CYAN],['磁场',CYAN],['光线',WARM],['面积',WARM],['层高',WARM]].forEach(([s,c],i)=>{const x=360+i*240;const ca=a*seg(t,25.6+i*.35,26+i*.35);rect(x-90,480,180,140,c,3,ca,'rgba(127,232,255,.04)');txt(s,x,550,44,c,{f:SANS,w:700,a:ca});});
    cap(t,T.trace+.4,27.6,'就算事先不知道哪间"闹鬼"，人们还是在那几间里撞见怪事');cap(t,27.7,T.reveal,'问题出在房间本身');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('光线·面积·层高',W/2,380,120,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    const b=a*seg(t,31.8,32.2);
    [['温度',0],['气流',0],['磁场',0],['入口光线',1],['地面面积',1],['天花板高度',1]].forEach(([s,ok],i)=>{const x=i<3?560:1360,y=560+(i%3)*90;const ca=b*seg(t,32+i*.25,32.3+i*.25);txt(s+(ok?'  ✔ 有关':'  ✕ 无显著关系'),x,y,42,ok?GREEN:DIM,{f:SANS,w:700,a:ca});});
    cap(t,T.reveal+.6,33.9,'"闹鬼"程度和入口光线、面积、层高有关');cap(t,34,T.eye,'反倒是温度、气流、磁场，没有显著关系');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么环境能"造鬼"？',PAPER,215,64);
    vault(560,660,420,440,a,CYAN);ghost(560,680,1,a*(0.3+0.2*Math.sin(t*3)));brain(1360,600,0.9,CYAN,a*seg(t,37.6,38),0.4);
    txt('（一种解释）',1360,780,36,PAPER,{f:SANS,w:700,a:a*seg(t,38.6,39)});
    cap(t,T.eye+.4,39.9,'看不清的大空间里，大脑会把模糊的东西当成威胁');cap(t,40,T.off,'再加上"这里闹鬼"的心理暗示，感觉就被放大了');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'灯一亮，只剩一间旧地下室',PAPER,215,72);glowDot(W/2,640,600,'rgba(255,200,120,.28)',a);
    vault(W/2,680,600,480,a,WARM,1);personStand(W/2,900,1,a,WARM);
    cap(t,T.off+.4,T.end,'研究者认为：所谓闹鬼，部分是人对环境的正常反应');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"鬼屋"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是房间在骗你的大脑',760,560,88,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Wiseman et al. 2003《British Journal of Psychology》· 爱丁堡 South Bridge Vaults · 环境诱发为一种解释',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你去过让人发毛的地方吗？评论区报案',GREEN);}
}
function coverScene(){vault(1400,640,560,560,1);ghost(1400,680,1.2,0.7);candle(1240,900,1,1);
  txt('218人走进闹鬼地下室',560,330,88,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('近一半撞见怪事',560,490,100,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('43.6%',420,740,-1,0,GREEN,80,-0.1);}
