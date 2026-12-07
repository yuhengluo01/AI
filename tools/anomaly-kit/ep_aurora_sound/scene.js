// CASE 106 极光会说话：北欧、加拿大等地自古有人说极光出现时听到噼啪、嘶嘶声，科学界长期认为不可能（极光约 100 公里高，声音传下来要约 5 分钟且早已衰减）；
// Unto K. Laine（阿尔托大学）2013.3.17–18 在芬兰 Fiskars（-20°C）录音，2016 年发表：声源约 70–75 米高；一种解释：晴朗无风夜形成逆温层，负电荷在其下积累，地磁暴时放电产生噼啪声与磁脉冲
const EP={caseNo:'106',name:'会说话的极光',sfx:{ghost:[11.4,13.0,14.6],stings:[12.0,14.2],blips:[22.2,22.9,26.2,27.2,28.2,32.4,33.6,38,38.8,39.6],whisper:[9.4,16]}};
function aurora(t,a,x0=200,x1=1720,y=300,h=260,col='109,255,192'){if(a<=0)return;ctx.save();ctx.globalCompositeOperation='lighter';
  for(let k=0;k<3;k++){for(let x=x0;x<x1;x+=6){const u=(x-x0)/(x1-x0);const yy=y+Math.sin(u*7+t*0.8+k*2)*40+Math.sin(u*17-t*1.3+k)*14+k*30;
    const g=ctx.createLinearGradient(0,yy,0,yy+h);g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(0.25,`rgba(${col},${0.18*a*(0.6+0.4*Math.sin(u*23+t*2+k))})`);g.addColorStop(1,`rgba(${col},0)`);
    ctx.fillStyle=g;ctx.fillRect(x,yy,6,h);}}ctx.restore();}
function snow(a,y=840,c=CYAN){line([[100,y],[1820,y]],c,3,true,a);for(let i=0;i<10;i++){const x=200+i*170,h=60+(i%3)*30;line([[x-30,y],[x,y-h],[x+30,y],[x-30,y]],GREEN,2,true,a*0.5);}}
function crackle(t,x,y,a,seed=1,col=WARM){if(a<=0)return;const r=rng(seed+Math.floor(t*12));for(let i=0;i<5;i++){if(r()<0.5)continue;const x0=x+(r()-.5)*300,y0=y+(r()-.5)*60;
  const pts=[[x0,y0]];for(let k=0;k<4;k++)pts.push([pts[k][0]+(r()-.5)*40,pts[k][1]+12+r()*14]);line(pts,col,2,true,a*0.9);}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'极光会说话？',PAPER,215,100,{pop:1});sub(t,.9,T.lab,'极光一亮，夜空里传来噼啪声');
    aurora(t,a*seg(t,.4,1.2),300,1620,380,300);snow(a*0.6,860);personStand(760,860,1.2,a*seg(t,1,1.4));
    txt('噼啪…',1080,620,54,WARM,{f:SANS,w:900,a:a*flashA(t,[1.8,2.4,3.1,3.6],0.25)});
    stamp('未解之谜',1640,920,2.7,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'芬兰 · 加拿大 · 北极圈',PAPER,215,64);
    aurora(t,a*0.6,140,1000,360,260);snow(a*0.5,860);personStand(500,860,1.1,a*seg(t,5,5.4));
    [['自古有人听到极光的声音',PAPER],['噼啪声 · 嘶嘶声 · 低语',WARM],['科学家：不可能',RED]].forEach(([s,c],i)=>txt(s,1440,470+i*90,44,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'北方的老人说：极光出现时，天上会有声音');cap(t,7.5,T.night+.2,'可科学家几百年来都说：这只是幻觉');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    aurora(t,a*0.9,200,1720,360,320,'150,220,200');snow(a*0.4,880,'rgb(120,150,150)');personStand(960,880,1.1,a*0.8,DIM);
    crackle(t,960,560,a*flashA(t,[10.6,11.4,12.1,12.9,13.6,14.4,15.0],0.3),3);
    if(flashA(t,[11.4,13.0,14.6],0.15)){ghost(1450,640,1.9,0.9);ghost(460,620,1.2,0.6);}
    cap(t,T.night+.3,12.2,'零下二十度的深夜，四周一片死寂');cap(t,12.3,14.1,'头顶却传来噼啪、嘶嘶，像有人在低语','#d9e6e2');
    cap(t,14.2,T.foil,'老人说：别对着极光吹口哨',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'可极光离你有 100 公里',PAPER,215,70);
    const ca=a*seg(t,16.3,16.7);aurora(t,ca*0.7,1100,1760,360,140);line([[1400,470],[1400,820]],DIM,2,false,ca);txt('约 100 公里',1530,640,36,WARM,{f:SANS,w:700,a:ca});snow(ca*0.4,840);personStand(1400,840,0.7,ca);
    [['声音要走约 5 分钟',PAPER],['高空空气太稀薄',WARM],['传下来早就听不见',RED]].forEach(([s,c],i)=>{const ca2=a*seg(t,16.6+i*.7,17+i*.7);txt('?',300,450+i*130,70,c,{f:MONO,a:ca2});txt(s,380,450+i*130,48,c,{f:SANS,w:700,al:'left',a:ca2});});
    cap(t,T.foil+.4,18.4,'极光在约 100 公里的高空');cap(t,18.5,T.hit,'就算真有声音，也该在 5 分钟后才到，而且早就消散了');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'录音里，声音真的在！',RED,215,96,{pop:1,fi:.02});
    const ca=a*seg(t,21.05,21.3);rect(360,420,1200,330,CYAN,3,ca,'rgba(127,232,255,.04)');
    const pts=[];for(let x=380;x<1540;x+=4){const u=(x-380)/1160;const sp=[0.18,0.31,0.47,0.6,0.78].some(s=>Math.abs(u-s)<0.012);pts.push([x,585+(sp?(Math.sin(x)*120):Math.sin(x*0.7)*6)*seg(t,21.2,21.8+u)]);}
    line(pts,GREEN,2,true,ca);txt('2013.3.17–18 · 芬兰 Fiskars · -20°C',960,800,34,WARM,{f:SANS,w:700,a:a*seg(t,22,22.4)});
    cap(t,T.hit+.6,23,'2013 年，芬兰声学教授 Unto Laine 在极光夜录音');cap(t,23.1,T.trace,'录到了一连串清晰的噼啪声');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：声音从多高来？',PAPER,215,64);
    snow(a*0.5,840);const M=[[600,840],[960,840],[1320,840]];M.forEach(([x,y],i)=>{const ca=a*seg(t,25.4+i*.3,25.7+i*.3);rect(x-14,y-60,28,50,CYAN,3,ca);line([[x,y-10],[x,y]],CYAN,3,true,ca);});
    const sx=1000,sy=430;const pa=a*seg(t,26.6,27);M.forEach(([x,y])=>line([[x,y-60],[sx,sy]],WARM,2,true,pa));glowDot(sx,sy,80,'rgba(255,207,122,.6)',a*seg(t,27.4,27.8));crackle(t,sx,sy,a*seg(t,27.4,27.8),9);
    txt('多个麦克风 + 磁脉冲测量',1600,560,36,GREEN,{f:SANS,w:700,a:a*seg(t,27.8,28.2)});
    cap(t,T.trace+.4,27.3,'他用多个麦克风和磁场数据定位声源');cap(t,27.4,T.reveal,'结果吓了所有人一跳');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('70m',560,440,230,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('声源只有约 70 米高',560,620,56,PAPER,{a:a*seg(t,31.6,32)});
    bar(1100,440,380,60,1,'极光','~100 km',32.2,t,CYAN);bar(1100,600,380,60,0.02,'噼啪声','~70 m',33.4,t,RED);
    txt('比极光低了一千多倍',1300,760,36,WARM,{f:SANS,w:700,a:a*seg(t,34,34.4)});
    cap(t,T.reveal+.6,33.9,'声音不是来自极光本身，而是头顶约 70 米处');cap(t,34,T.eye,'它和极光同时出现，人们就以为是极光在响');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'70 米高空发生了什么？（一种解释）',PAPER,215,60);
    const ca=a*seg(t,37.3,37.7);line([[200,520],[1720,520]],WARM,4,true,ca);txt('逆温层：上暖下冷',1460,480,36,WARM,{f:SANS,w:700,a:ca});
    for(let i=0;i<16;i++){const x=260+i*92,ca2=a*seg(t,38+i*.04,38.3+i*.04);txt('−',x,560+Math.sin(t*3+i)*4,40,CYAN,{f:MONO,a:ca2});}
    txt('负电荷在层下越积越多',600,640,36,CYAN,{f:SANS,w:700,a:a*seg(t,38.4,38.8)});
    crackle(t,1100,560,a*seg(t,39.2,39.5),5,RED);txt('地磁暴一来 → 放电噼啪',1300,700,40,RED,{f:SANS,w:900,a:a*seg(t,39.4,39.8)});
    cap(t,T.eye+.4,39.9,'晴朗无风的冷夜，空中会形成一层"暖盖子"');cap(t,40,T.off,'电荷在下面积累，地磁暴一来就放电噼啪作响');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'风一吹散逆温层，声音消失',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    aurora(t,a*0.6,300,1620,380,260,'255,207,122');snow(a*0.6,860,WARM);personStand(960,860,1.1,a,WARM);
    cap(t,T.off+.4,T.end,'没有逆温层，或地磁暴平息，噼啪声就不见了');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"极光在说话"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是头顶 70 米的放电',760,560,92,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Unto K. Laine 2016 · 阿尔托大学 · 2013 年芬兰 Fiskars 极光录音（机制为一种解释）',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过极光的声音吗？评论区报案',GREEN);}
}
function coverScene(){aurora(2,1,1000,1840,300,340);snow(0.6,880);personStand(1400,880,1.2,1);crackle(1.1,1400,560,1,4,WARM);crackle(1.6,1600,620,1,7,RED);ghost(1720,700,1.1,0.4);
  txt('极光会发出怪声？',560,330,100,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('声源只有 70 米高',560,490,100,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('70m',420,740,-1,0,GREEN,80,-0.1);}
