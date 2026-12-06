// CASE 101 尼斯湖水怪：传说可追溯到公元 6 世纪；1933 年起目击暴增；1934 “外科医生照片”，1994 年曝光为玩具潜艇加假脖子的骗局；
// 2018 年 6 月 Neil Gemmell（新西兰奥塔哥大学）团队采 250 多份水样做环境 DNA：约 3000 个物种，没有爬行类 DNA，鳗鱼 DNA 几乎每个取样点都有；
// Gemmell：大鳗鱼仍是可能的解释，但 4 米长的鳗鱼远超正常范围（一种解释）
const EP={caseNo:'101',name:'尼斯湖水怪',sfx:{ghost:[11.0,12.8,14.5],stings:[11.7,13.9],blips:[22.6,26.2,27.2,28.2,32.2,33.4,34.4,38,38.8,39.6],whisper:[9.4,16]}};
function water(x0,x1,y,t,a,c=CYAN){const p=[];for(let x=x0;x<=x1;x+=12)p.push([x,y+Math.sin(x*0.02+t*1.6)*6+Math.sin(x*0.051-t)*3]);line(p,c,3,true,a);}
function nessie(x,y,s,a,c='190,205,205',fill=true){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=clamp(a);
  ctx.beginPath();ctx.moveTo(-40,0);ctx.bezierCurveTo(-40,-120,-10,-210,40,-220);ctx.bezierCurveTo(70,-224,90,-206,96,-192);ctx.lineTo(60,-188);ctx.bezierCurveTo(30,-180,20,-110,30,0);ctx.closePath();
  ctx.moveTo(80,0);ctx.bezierCurveTo(100,-60,180,-60,200,0);ctx.closePath();ctx.moveTo(240,0);ctx.bezierCurveTo(256,-36,310,-36,326,0);ctx.closePath();
  if(fill){ctx.filter='blur(4px)';ctx.fillStyle=`rgba(${c},0.8)`;ctx.fill();ctx.filter='none';ctx.fillStyle='rgba(255,40,40,.85)';ctx.beginPath();ctx.arc(70,-204,4,0,6.28);ctx.fill();}
  else{ctx.strokeStyle=`rgb(${c})`;ctx.lineWidth=4;ctx.shadowColor=`rgb(${c})`;ctx.shadowBlur=14;ctx.stroke();}
  ctx.restore();}
function toySub(x,y,s,a){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-200,0],[200,0],[230,40],[200,80],[-200,80],[-230,40],[-200,0]],CYAN,4,true,a);rect(-60,-40,90,40,CYAN,3,a);circ(-150,40,14,CYAN,3,a);circ(-90,40,14,CYAN,3,a);
  line([[120,0],[100,-110],[130,-200],[180,-210],[200,-196],[160,-186],[145,-110],[160,0]],RED,4,true,a);ctx.restore();}
function bottle(x,y,a,c=GREEN,fill=0){line([[x-14,y-70],[x-14,y-50],[x-26,y-30],[x-26,y+40],[x+26,y+40],[x+26,y-30],[x+14,y-50],[x+14,y-70]],c,3,true,a);if(fill>0){ctx.save();ctx.globalAlpha=a*0.35*fill;ctx.fillStyle=c;ctx.fillRect(x-24,y-10,48,48);ctx.restore();}}
function helix(x,y,h,t,a,c=GREEN){for(let i=0;i<=24;i++){const yy=y-h/2+i*h/24,ph=i*0.5+t*2;const dx=Math.sin(ph)*60;circ(x+dx,yy,4,null,0,a,c);circ(x-dx,yy,4,null,0,a,CYAN);if(i%2==0)line([[x+dx,yy],[x-dx,yy]],PAPER,1.5,false,a*0.5);}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'湖底，真的住着怪物？',PAPER,215,88,{pop:1});sub(t,.9,T.lab,'一张照片，骗了全世界 60 年');
    const rise=eOut(seg(t,1.2,2.6));ctx.save();ctx.beginPath();ctx.rect(0,0,W,760);ctx.clip();nessie(800,760+(1-rise)*260,1.5,a*0.75*(0.7+0.3*Math.sin(t*11)));ctx.restore();
    water(200,1720,760,t,a*seg(t,.2,.6));stamp('未解之谜',1600,900,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'苏格兰 · 尼斯湖',PAPER,215,68);
    const la=a*seg(t,4.7,5.2);water(200,1060,440,t,la);line([[200,440],[260,560],[420,700],[700,780],[900,700],[1060,440]],CYAN,3,true,la*0.8);
    ctx.save();ctx.globalAlpha=la*0.35;ctx.fillStyle='#160c04';ctx.beginPath();ctx.moveTo(200,446);ctx.lineTo(260,560);ctx.lineTo(420,700);ctx.lineTo(700,780);ctx.lineTo(900,700);ctx.lineTo(1060,446);ctx.fill();ctx.restore();
    line([[700,440],[700,780]],DIM,2,false,la*seg(t,5.6,6));txt('约 230 米',780,620,40,WARM,{f:MONO,al:'left',a:la*seg(t,5.8,6.2)});
    [['湖水被泥炭染得漆黑',PAPER],['传说可追溯到公元 6 世纪',WARM],['1933 年起目击暴增',RED]].forEach(([s,c],i)=>txt(s,1460,500+i*90,42,c,{f:SANS,w:700,a:a*seg(t,6.4+i*.6,6.8+i*.6)}));
    cap(t,T.lab+.4,7.3,'苏格兰的尼斯湖，深约 230 米，湖水漆黑');cap(t,7.4,T.night+.2,'水怪传说，最早能追溯到一千多年前');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    water(120,1800,700,t,a*0.7,gr);line([[120,640],[400,560],[700,620],[1000,540],[1300,600],[1800,560]],gr,2,false,a*0.3);
    const hump=Math.max(0,Math.sin((t-10.4)*1.4))*seg(t,10.4,10.8)*(1-seg(t,12.4,12.8));ctx.save();ctx.beginPath();ctx.rect(0,0,W,700);ctx.clip();nessie(1100,700+(1-hump)*80,0.9,a*hump*0.7);ctx.restore();
    if(flashA(t,[11.0,12.8,14.5],0.15)){ctx.save();ctx.beginPath();ctx.rect(0,0,W,700);ctx.clip();nessie(560,700,2.0,0.9);ctx.restore();}
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.2,'黑色的长脖子、水面上的驼峰');cap(t,12.3,14.1,'一闪而过，又悄悄沉进漆黑的湖底','#d9e6e2');
    cap(t,14.2,T.foil,'1934 年，一张照片震惊了全世界',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'「外科医生照片」· 1934',PAPER,215,68);
    const pa=a*seg(t,16.3,16.8);rect(560,360,800,500,PAPER,4,pa,'rgba(150,160,160,.35)');ctx.save();ctx.beginPath();ctx.rect(560,360,800,500);ctx.clip();water(560,1360,720,t*0.2,pa,'rgb(140,150,150)');nessie(900,720,1.2,pa*0.95,'10,12,12');ctx.restore();
    txt('最强证据',1580,520,54,WARM,{f:SANS,w:900,a:a*seg(t,18.6,19)});txt('整整 60 年',1580,610,48,RED,{f:SANS,w:900,a:a*seg(t,19.2,19.6)});
    cap(t,T.foil+.4,18.4,'一位伦敦外科医生，拍下了它的长脖子');cap(t,18.5,T.hit,'这张照片被当成水怪存在的铁证');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'照片是假的！',RED,215,110,{pop:1,fi:.02});
    toySub(700,700,1.3,a*seg(t,21.05,21.3));txt('玩具潜艇',560,880,40,CYAN,{f:SANS,w:700,a:a*seg(t,22,22.3)});txt('假脖子',960,880,40,RED,{f:SANS,w:700,a:a*seg(t,22.4,22.7)});
    txt('1994',1480,520,130,RED,{f:MONO,a:a*seg(t,22.8,23.1),glow:'rgba(255,60,60,.6)'});txt('参与者坦白骗局',1480,660,46,PAPER,{f:SANS,w:900,a:a*seg(t,23.2,23.6)});
    cap(t,T.hit+.6,23.2,'1994 年，参与者坦白了这场骗局');cap(t,23.3,T.trace,'“水怪”只是一艘玩具潜艇，装上了假脖子');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：湖里到底有什么？',PAPER,215,64);
    water(160,1000,560,t,a*seg(t,25.3,25.7));line([[380,540],[640,540],[600,580],[420,580],[380,540]],PAPER,3,true,a*seg(t,25.4,25.8));
    for(let i=0;i<5;i++){const d=seg(t,26+i*.2,26.6+i*.2);bottle(260+i*150,lerp(620,800,d),a*seg(t,26+i*.2,26.2+i*.2),GREEN,d);}
    helix(1280,620,420,t,a*seg(t,27.4,27.8));
    txt('250+',1600,520,90,GREEN,{f:MONO,a:a*seg(t,26.6,27),glow:GREEN,blur:16});txt('份湖水样本',1600,620,40,PAPER,{f:SANS,w:700,a:a*seg(t,26.8,27.2)});txt('环境 DNA',1600,720,44,WARM,{f:SANS,w:900,a:a*seg(t,28,28.4)});
    cap(t,T.trace+.4,27.3,'2018 年，遗传学家尼尔·盖梅尔带队');cap(t,27.4,T.reveal,'在湖里各处取了 250 多份水样，检测 DNA');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('0',520,450,280,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('爬行类 DNA',520,650,58,PAPER,{a:a*seg(t,31.6,32)});
    bar(1200,420,520,60,0.55,'物种','约 3000',32.2,t,CYAN);bar(1200,560,520,60,0.002,'爬行类','0',33.2,t,RED);bar(1200,700,520,60,0.6,'鳗鱼','几乎处处',34.2,t,GREEN);
    cap(t,T.reveal+.6,33.9,'结果：约 3000 个物种，爬行类 DNA 一点都没有');cap(t,34,T.eye,'但鳗鱼的 DNA 多得惊人，几乎每个取样点都有');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'那人们看见的是什么？',PAPER,215,64);
    [['大鳗鱼','（一种解释）',440,37.4,GREEN],['浪痕 · 漂木','船的尾浪',960,38.2,CYAN],['大脑补全','“想看见”的期待',1480,39,WARM]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,52,c,{a:ca});txt(s,x,570,30,PAPER,{f:SANS,w:700,a:ca});});
    txt('盖梅尔：4 米长的鳗鱼远超正常，但无法完全排除',960,730,34,DIM,{f:SANS,w:500,a:a*seg(t,39.6,40)});
    cap(t,T.eye+.4,39.9,'游过的大鳗鱼、浪痕、漂木（一种解释）');cap(t,40,T.off,'再加上“想看见”的期待，大脑就补成了怪物');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'湖面，恢复平静',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    water(200,1720,700,t,a,WARM);circ(1500,460,60,WARM,3,a,'rgba(255,207,122,.15)');
    cap(t,T.off+.4,T.end,'尼斯湖里没有恐龙，只有很多很多鳗鱼');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"水怪"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('可能只是一条大鳗鱼',760,560,90,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Gemmell 等 2018 尼斯湖环境 DNA 调查 · 奥塔哥大学 2019 · 1994 外科医生照片骗局曝光',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'还有哪个怪物该调查？评论区报案',GREEN);}
}
function coverScene(){ctx.save();ctx.beginPath();ctx.rect(0,0,W,780);ctx.clip();nessie(1240,780,1.6,0.8);ctx.restore();water(1000,1850,780,0,1);helix(1760,480,360,0,0.9);
  txt('尼斯湖水怪现身？',560,330,104,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('DNA 查出了真凶',560,490,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('DNA',420,780,-1,0,GREEN,80,-0.1);}
