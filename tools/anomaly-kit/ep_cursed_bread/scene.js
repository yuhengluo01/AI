// CASE 100 被诅咒的面包：1951.8 法国庞圣埃斯普里，250 多人发病、约 50 人送精神病院、7 人死亡；都吃过 Roch Briand 面包房的面包；
// 8.24 夜有人以为自己是飞机从二楼跳下；主流解释：麦角中毒（Gabbai 等 1951 BMJ），另有汞类杀菌剂 Panogen、三氯化氮漂白剂（Kaplan 2008）等说法，至今有争议；
// LSD 由 Albert Hofmann 1938 年从麦角生物碱的麦角酸合成
const EP={caseNo:'100',name:'被诅咒的面包',sfx:{ghost:[11.0,12.9,14.5],stings:[11.8,14.0],blips:[22.4,26.4,27.6,32.2,33.2,34.2,38,38.8,39.6],whisper:[9.4,16]}};
function bread(x,y,s,a,c=WARM,cut=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;
  ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=14;ctx.beginPath();ctx.ellipse(0,0,170,70,0,0,6.28);ctx.stroke();
  ctx.lineWidth=3;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*55-20,-40);ctx.quadraticCurveTo(i*55,-10,i*55+20,-40+6);ctx.stroke();}
  if(cut>0){const r=rng(5);ctx.shadowBlur=0;for(let i=0;i<18;i++){ctx.globalAlpha=a*cut;ctx.fillStyle='rgba(30,10,30,.95)';ctx.strokeStyle=RED;ctx.lineWidth=1.5;const px=(r()-.5)*260,py=(r()-.5)*80;ctx.beginPath();ctx.ellipse(px,py+10,9,4,r()*3,0,6.28);ctx.fill();ctx.stroke();}}
  ctx.restore();}
function rye(x,y,s,a,inf=0,c=WARM){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[0,0],[0,-260]],c,3,true,a);for(let i=0;i<9;i++){const yy=-170-i*14,sd=i%2?1:-1;line([[0,yy],[sd*18,yy-16]],c,3,true,a);
    if(inf>0&&(i==3||i==6)){ctx.save();ctx.globalAlpha=a*inf;ctx.fillStyle='#1a0d1a';ctx.strokeStyle=RED;ctx.lineWidth=3;ctx.shadowColor=RED;ctx.shadowBlur=12;ctx.beginPath();ctx.ellipse(sd*22,yy-30,7,24,sd*0.5,0,6.28);ctx.fill();ctx.stroke();ctx.restore();}}
  ctx.restore();}
function sack(x,y,a,c=PAPER){line([[x-70,y],[x-80,y-150],[x-50,y-180],[x+50,y-180],[x+80,y-150],[x+70,y],[x-70,y]],c,4,true,a);txt('FARINE',x,y-80,30,c,{f:MONO,a});}
function house(x,y,a,c,lit=0){line([[x-260,y],[x-260,y-300],[x,y-430],[x+260,y-300],[x+260,y],[x-260,y]],c,3,true,a);
  for(const [wx,wy] of [[-130,-220],[130,-220],[-130,-90],[130,-90]]){rect(x+wx-45,y+wy-50,90,100,c,3,a,lit?`rgba(255,200,120,${lit*0.25})`:null);}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'一口面包，全镇发疯',PAPER,215,90,{pop:1});sub(t,.9,T.lab,'1951 年，法国小镇的「末日之夜」');
    bread(960,640,1.5,a*seg(t,.3,.8),WARM,seg(t,1.8,2.6));ghost(960+Math.sin(t*9)*6,610,1.6,a*seg(t,1.6,2.2)*0.45*(0.6+0.4*Math.sin(t*13)));
    stamp('诅咒事件',1600,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'法国 · 庞圣埃斯普里 · 1951.8',PAPER,215,64);
    roomBox(240,900,420,820,a*seg(t,4.7,5.1));txt('BOULANGERIE',570,470,34,CYAN,{f:MONO,a:a*seg(t,4.9,5.3)});
    circ(400,690,70,WARM,3,a*seg(t,5,5.4));bread(700,760,0.6,a*seg(t,5.2,5.6));personStand(820,820,1.1,a*seg(t,5.3,5.7));
    [['同一家面包店',WARM],['全镇几百人都吃过',PAPER],['几天后…',RED]].forEach(([s,c],i)=>txt(s,1400,520+i*90,46,c,{f:SANS,w:700,a:a*seg(t,6.2+i*.6,6.6+i*.6)}));
    cap(t,T.lab+.4,7.3,'1951 年 8 月，法国南部小镇庞圣埃斯普里');cap(t,7.4,T.night+.2,'镇上很多人都在同一家面包店买面包');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    house(960,840,a*0.8,gr,t>12.4&&Math.floor(t*8)%3==0?1:0);
    if(t>13.6){const p=seg(t,14.2,15.1);personStand(1090,lerp(580,840,eInOut(p)),0.55,a*(1-seg(t,15.1,15.3)),PAPER);}
    if(flashA(t,[11.0,12.9,14.5],0.15)){ghost(1420,600,2.0,0.9);ghost(520,620,1.4,0.6);}
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.2,'人们开始呕吐、失眠、浑身发烫');cap(t,12.3,14.1,'接着是幻觉：火焰、怪物、追着自己的东西','#d9e6e2');
    cap(t,14.2,T.foil,'8 月 24 日夜里，有人以为自己是飞机，从二楼跳下',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'镇医生称之为「末日之夜」',PAPER,215,68);
    [['250+','人发病',PAPER],['约 50','人送进精神病院',WARM],['7','人死亡',RED]].forEach(([n,s,c],i)=>{const ca=a*seg(t,16.4+i*.6,16.8+i*.6);txt(n,560+i*400,560,110,c,{f:MONO,a:ca,glow:c,blur:20});txt(s,560+i*400,680,36,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.foil+.4,18.3,'250 多人发病，约 50 人被送进精神病院，7 人死亡');cap(t,18.4,T.hit,'人们说：这座小镇被诅咒了');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'所有病人，都吃过这家的面包！',RED,215,92,{pop:1,fi:.02});
    bread(600,600,1.3,a*seg(t,21.05,21.3),WARM,seg(t,21.6,22.4));circ(700,600,120,GREEN,4,a*seg(t,22.2,22.5));line([[785,685],[880,780]],GREEN,6,true,a*seg(t,22.2,22.5));
    sack(1420,760,a*seg(t,22.8,23.2));txt('同一批面粉',1420,480,52,PAPER,{f:SANS,w:900,a:a*seg(t,23.2,23.6)});txt('→ 同一个磨坊',1420,560,40,WARM,{f:SANS,w:700,a:a*seg(t,23.5,23.9)});
    cap(t,T.hit+.6,23.2,'病人全都吃过布里昂面包房的面包');cap(t,23.3,T.trace,'而那批面粉，来自同一个磨坊');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：面粉里藏着什么？',PAPER,215,64);
    for(let i=0;i<5;i++)rye(380+i*110,830,1.3,a*seg(t,25.3+i*.1,25.7+i*.1),seg(t,26.4,27.4));
    circ(1000,560,0,null);txt('黑色的“角”',600,350,40,RED,{f:SANS,w:900,a:a*seg(t,27.2,27.6)});
    txt('黑麦感染真菌',1420,520,56,PAPER,{f:SANS,w:900,a:a*seg(t,26.2,26.6)});txt('麦穗上长出黑色菌核',1420,610,40,WARM,{f:SANS,w:700,a:a*seg(t,27.6,28)});txt('被一起磨进面粉',1420,690,40,RED,{f:SANS,w:700,a:a*seg(t,28.2,28.6)});
    cap(t,T.trace+.4,27.4,'医生在《英国医学杂志》发文指出一种真菌');cap(t,27.5,T.reveal,'被感染的黑麦，会长出黑色的“角”');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('ERGOT',560,420,180,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('麦角菌',560,580,64,PAPER,{a:a*seg(t,31.6,32)});txt('（一种解释）',560,660,34,DIM,{f:SANS,w:500,a:a*seg(t,31.8,32.2)});
    [['麦角',WARM,32.2],['麦角酸',CYAN,33.2],['LSD · 1938',RED,34.2]].forEach(([s,c,t0],i)=>{const ca=a*seg(t,t0,t0+.3);rect(1180,380+i*170,480,110,c,3,ca,'rgba(0,0,0,.3)');txt(s,1420,435+i*170,i==2?50:52,c,{f:i==2?MONO:SERIF,a:ca});
      if(i<2)line([[1420,495+i*170],[1420,545+i*170]],c,3,true,ca);});
    cap(t,T.reveal+.6,33.9,'真凶可能是麦角菌（一种解释）');cap(t,34,T.eye,'1938 年，致幻剂 LSD 正是用麦角里的成分合成的');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么像“集体中邪”？',PAPER,215,64);
    [['幻觉','看见火焰与怪物',440,37.4,RED],['抽搐','肌肉不受控制',960,38.2,WARM],['灼烧感','血管收缩，像被火烧',1480,39,CYAN]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,56,c,{a:ca});txt(s,x,570,30,PAPER,{f:SANS,w:700,a:ca});});
    txt('中世纪称它「圣安东尼之火」，以为是天罚',960,720,38,WARM,{f:SANS,w:700,a:a*seg(t,39.6,40)});
    txt('另有汞类杀菌剂、面粉漂白剂等说法，至今仍有争议',960,800,30,DIM,{f:SANS,w:500,a:a*seg(t,40,40.4)});
    cap(t,T.eye+.4,39.9,'麦角毒素会干扰神经，带来幻觉、抽搐和灼烧感');cap(t,40,T.off,'几百年来，人们一直把它当成诅咒');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'面包，又只是面包了',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    bread(760,680,1.1,a,WARM,0);for(let i=0;i<4;i++)rye(1180+i*90,820,1.1,a,0,WARM);line([[200,820],[1720,820]],WARM,3,true,a*0.6);
    cap(t,T.off+.4,T.end,'如今谷物会清选和检测，麦角中毒已经非常罕见');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"诅咒"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('可能只是一粒病麦',760,560,92,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Gabbai 等 1951《BMJ》· Steven Kaplan 2008 · 庞圣埃斯普里中毒事件档案',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过哪些“集体中邪”？评论区报案',GREEN);}
}
function coverScene(){bread(1300,640,1.25,1,WARM,1);for(let i=0;i<3;i++)rye(1620+i*90,920,1.2,1,1);ghost(1300,520,1.2,0.4);
  txt('一口面包全镇发疯',600,330,100,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('凶手藏在麦子里',600,490,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1951',400,780,-1,0,GREEN,80,-0.1);}
