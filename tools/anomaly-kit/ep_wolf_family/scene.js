// CASE 085 狼人家族：Petrus Gonsalvus（1537 生于特内里费；1547 年约 10 岁被送到法国亨利二世宫廷；娶 Catherine；6 个孩子中 4 个多毛；
// 安布拉斯城堡（因斯布鲁克）藏画像；1933 年“安布拉斯综合征”命名；1618 年卒于卡波迪蒙特，81 岁；美女与野兽原型之一（一种说法））
// 先天性胎毛型多毛症：DermNet NZ「中世纪以来全球报告约 50 例」；胎毛通常在妊娠约 8 个月脱落，患者的胎毛持续生长
const EP={caseNo:'085',name:'狼人家族',sfx:{ghost:[11.4,13.3,14.7],stings:[13.3],blips:[22.4,26.2,27.6,32.2,34.4,38.2,39.0],whisper:[10,16]}};
// 长毛的脸：(x,y)=脸中心，hair 0..1
function hairyFace(x,y,s,a,hair=1,c=PAPER,seed=3){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.beginPath();ctx.ellipse(0,0,110,140,0,0,6.28);ctx.stroke();
  ctx.fillStyle=c;ctx.beginPath();ctx.arc(-40,-20,7,0,6.28);ctx.arc(40,-20,7,0,6.28);ctx.fill();
  ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(-10,35);ctx.lineTo(8,38);ctx.stroke();ctx.beginPath();ctx.moveTo(-30,75);ctx.quadraticCurveTo(0,88,30,75);ctx.stroke();
  const r=rng(seed);ctx.lineWidth=2;ctx.shadowBlur=6;const n=Math.floor(260*hair);
  for(let i=0;i<n;i++){const ang=r()*6.28,rr=Math.sqrt(r())*1.0;let px=Math.cos(ang)*110*rr,py=Math.sin(ang)*140*rr;
    if(Math.abs(py+20)<16&&Math.abs(Math.abs(px)-40)<20)continue;const l=10+r()*16,d=ang+(r()-.5)*1.2;
    ctx.globalAlpha=a*(0.35+r()*0.5);ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+Math.cos(d)*l*0.6,py+Math.abs(Math.sin(d))*l);ctx.stroke();}
  ctx.restore();}
function cage(x,y,w,h,a,c=CYAN){rect(x-w/2,y-h,w,h,c,4,a);for(let k=1;k<8;k++)line([[x-w/2+k*w/8,y-h],[x-w/2+k*w/8,y]],c,3,true,a*0.8);}
function frame(x,y,w,h,a,c=WARM){rect(x-w/2,y-h/2,w,h,c,6,a);rect(x-w/2+18,y-h/2+18,w-36,h-36,c,2,a*0.7);}
function fetus(x,y,s,a,hair,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;
  ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.beginPath();ctx.arc(-30,-70,60,0,6.28);ctx.stroke();
  ctx.beginPath();ctx.moveTo(20,-30);ctx.bezierCurveTo(110,0,100,120,10,130);ctx.bezierCurveTo(-60,130,-90,60,-60,-15);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-20,40);ctx.quadraticCurveTo(30,60,40,20);ctx.stroke();
  const r=rng(9);ctx.lineWidth=1.5;ctx.shadowBlur=4;for(let i=0;i<120*hair;i++){const ang=r()*6.28;const px=Math.cos(ang)*(64+r()*4)-30,py=Math.sin(ang)*64-70;ctx.globalAlpha=a*hair*0.7;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+Math.cos(ang)*9,py+Math.sin(ang)*9);ctx.stroke();}
  ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'满脸长毛的“狼人”，被送进了王宫',PAPER,215,80,{pop:1});sub(t,.9,T.lab,'他的孩子，也长满了毛');
    hairyFace(960,640,1.25,a*seg(t,.3,.8),seg(t,.6,3.2));
    stamp('人体怪象',1580,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1537 年 · 加那利群岛 · 特内里费',PAPER,215,60);
    hairyFace(620,600,0.9,a*seg(t,4.7,5.1),1);
    // 船 → 宫殿
    const p=seg(t,7.3,9.6);line([[1100,760],[1500,760]],CYAN,2,true,a*0.5);
    line([[1180,640],[1180,500],[1260,440],[1340,500],[1340,640]],WARM,3,true,a*seg(t,7.4,7.9));line([[1360,640],[1360,470],[1440,400],[1520,470],[1520,640]],WARM,3,true,a*seg(t,7.6,8.1));
    line([[1150,640],[1550,640]],WARM,3,true,a*seg(t,7.4,7.9));txt('法国宫廷',1350,710,40,WARM,{f:SANS,w:700,a:a*seg(t,7.9,8.3)});
    cap(t,T.lab+.4,7.3,'男孩佩德罗·冈萨雷斯一出生，脸上身上就长满了毛');cap(t,7.4,T.night+.2,'约 10 岁那年，他被当作“野人”送给法国国王亨利二世');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    cage(960,800,520,440,a*0.85);hairyFace(960,600,0.85,a*0.75,1,'rgb(170,190,190)');
    const g=flashA(t,[11.4,13.3,14.7],0.14);if(g){hairyFace(960,560,1.9,g*0.9,1.6,'rgb(200,210,210)',21);circ(918,520,10,null,0,g,RED);circ(1002,520,10,null,0,g,RED);}
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'宫里传说：他是人和野兽生下的怪物');cap(t,13.0,15.1,'传说他刚进宫时，被关在笼子里供人围观','#d9e6e2');
    cap(t,15.2,T.foil,'更诡异的是：他的孩子，也一个个长满了毛',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'“狼人诅咒”会遗传？',PAPER,215,76);
    hairyFace(760,480,0.45,a*seg(t,16.3,16.6),1);txt('佩德罗',760,580,30,PAPER,{f:SANS,w:700,a:a*seg(t,16.3,16.6)});
    circ(1160,480,60,WARM,3,a*seg(t,16.5,16.8));txt('凯瑟琳',1160,580,30,PAPER,{f:SANS,w:700,a:a*seg(t,16.5,16.8)});
    line([[820,480],[1100,480]],CYAN,2,true,a*seg(t,16.7,17));line([[960,480],[960,640],],CYAN,2,true,a*seg(t,16.8,17.1));line([[460,640],[1460,640]],CYAN,2,true,a*seg(t,16.9,17.2));
    const hairy=[1,1,0,1,0,1];hairy.forEach((h,i)=>{const x=460+i*200,ca=a*seg(t,17.2+i*.15,17.5+i*.15);line([[x,640],[x,690]],CYAN,2,true,ca);
      if(h)hairyFace(x,760,0.42,ca,1,PAPER,30+i);else circ(x,760,46,PAPER,3,ca);});
    txt('6 个孩子 · 4 个长毛',960,880,44,RED,{f:SANS,w:700,a:a*seg(t,18.4,18.8)});
    cap(t,T.foil+.4,18.3,'他娶了法国姑娘凯瑟琳，生下 6 个孩子');cap(t,18.4,T.hit,'其中 4 个，和父亲一样满脸长毛');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'不是狼人，是一种罕见病！',RED,215,92,{pop:1,fi:.02});
    frame(620,640,420,500,a*seg(t,21.2,21.5));hairyFace(620,620,0.95,a*seg(t,21.3,21.6),1);
    txt('安布拉斯综合征',1340,560,76,GREEN,{a:a*seg(t,22.4,22.8),glow:'rgba(109,255,192,.6)'});
    txt('1933 年命名',1340,670,40,PAPER,{f:SANS,w:700,a:a*seg(t,22.8,23.2)});
    cap(t,T.hit+.6,23.3,'一家人的画像，至今收藏在奥地利安布拉斯城堡');cap(t,23.4,T.trace,'1933 年，这类多毛症因此被称为“安布拉斯综合征”');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：每个人都长过这身毛',PAPER,215,64);
    circ(600,620,230,CYAN,2,a*seg(t,25.3,25.6),'rgba(127,232,255,.04)');fetus(620,620,1.25,a*seg(t,25.4,25.8),1-seg(t,28,29.5));
    txt('胎毛',1300,520,96,WARM,{a:a*seg(t,26,26.4),glow:'rgba(255,207,122,.5)'});
    txt('怀孕约 8 个月时脱落',1300,640,44,PAPER,{f:SANS,w:700,a:a*seg(t,27.6,28)});
    cap(t,T.trace+.4,27.5,'每个胎儿在妈妈肚子里，都长着一层细细的胎毛');cap(t,27.6,T.reveal,'正常情况下，怀孕约 8 个月时它就会脱落');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('约 50 例',600,520,170,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('中世纪以来 · 全球记载',600,680,44,PAPER,{f:SANS,w:700,a:a*seg(t,31.8,32.2)});
    hairyFace(1450,600,0.9,a*seg(t,32,32.4),seg(t,32.2,35));txt('胎毛一直长',1450,820,44,WARM,{f:SANS,w:700,a:a*seg(t,33.4,33.8)});
    cap(t,T.reveal+.6,34.1,'先天性胎毛型多毛症，全球记载仅约 50 例');cap(t,34.2,T.eye,'基因出了错，本该脱落的胎毛一辈子都在长');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么会被当成“狼人”？',PAPER,215,64);
    [['长相','脸上也覆盖浓密毛发',440,37.4,CYAN],['遗传','孩子一个接一个中招',960,38.2,RED],['没有科学','只能用“怪物”解释',1480,39,WARM]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,420,440,280,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,510,56,c,{a:ca});txt(s,x,620,32,PAPER,{f:SANS,w:700,a:ca});if(i)line([[x-300,560],[x-232,560],[x-250,546]],c,3,true,ca);});
    cap(t,T.eye+.4,39.9,'16 世纪还没有遗传学，一家人长毛只能算“诅咒”');cap(t,40,T.off,'其实只是基因从父亲传给了孩子');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'他活到了 81 岁',PAPER,215,70);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    personStand(860,860,1.5,a,WARM);personStand(1060,860,1.4,a,WARM);
    cap(t,T.off+.4,T.end,'他学会拉丁文、娶妻生子，有人说他是《美女与野兽》的原型');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"狼人家族"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是一身没脱掉的胎毛',760,560,84,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Petrus Gonsalvus 生平 · 安布拉斯城堡藏画 · DermNet NZ 多毛症条目',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你还听过哪些不可思议的人体怪象？评论区报案',GREEN);}
}
function coverScene(){frame(1400,620,480,580,0.95);hairyFace(1400,600,1.15,1,1);
  txt('满脸长毛的狼人',560,330,104,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('竟是一身胎毛？',560,480,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('约 50 例',420,780,-1,0,GREEN,64,-0.1);}
