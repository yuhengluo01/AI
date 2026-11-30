// CASE 072 肯塔基蓝皮肤家族（19 世纪初法国孤儿 Martin Fugate 在肯塔基 Troublesome Creek 定居，娶 Elizabeth Smith，两人都携带同一隐性基因，7 个孩子中 4 个皮肤发蓝；
// 山谷与世隔绝，族内通婚使隐性基因代代相遇；遗传性高铁血红蛋白血症（细胞色素 b5 还原酶缺乏），血呈深褐色，携氧能力下降；
// 1960 年代初，肯塔基大学血液学家 Madison Cawein III 与护士 Ruth Pendergrass 研究，注射亚甲蓝，几分钟内皮肤变粉，之后每日服药维持；Cawein 等 1964《Archives of Internal Medicine》；1975 年出生的 Benjamin Stacy 出生时发蓝，是已知较晚的一例）
const EP={caseNo:'072',name:'蓝皮肤家族',sfx:{ghost:[11.4,13.0,14.6],stings:[13.0],blips:[22.2,25.6,26.8,28.0,32.0,34.4,37.4,38.6],whisper:[10,16]}};
const BLUE='#5b8cff',PINK='#ffa3c2';
function blueMan(x,y,s,a,col=BLUE,fill=0.35){if(a<=0)return;glowDot(x,y-150*s,90*s,col.replace('#','')==='5b8cff'?'rgba(91,140,255,.5)':'rgba(255,163,194,.45)',a*fill*2);
  ctx.save();ctx.globalAlpha=a*fill;ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y-170*s,26*s,0,6.28);ctx.fill();ctx.restore();personStand(x,y,s,a,col);}
function mountains(a,c='rgb(110,150,160)'){line([[100,860],[380,520],[620,760],[900,440],[1180,740],[1460,480],[1820,860]],c,3,true,a);
  const pts=[];for(let x=100;x<=1820;x+=30)pts.push([x,880+Math.sin(x*0.02)*8]);line(pts,CYAN,2,true,a*0.6);}
function cabin(x,y,a,c=CYAN){if(a<=0)return;rect(x-90,y-120,180,120,c,3,a);line([[x-110,y-120],[x,y-190],[x+110,y-120]],c,3,true,a);rect(x-20,y-60,40,60,c,2,a*0.8);}
function tube(x,y,a,col,lab=''){if(a<=0)return;rect(x-30,y-220,60,240,PAPER,3,a);ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=20;ctx.fillRect(x-24,y-140,48,154);ctx.restore();if(lab)txt(lab,x,y+70,34,PAPER,{f:SANS,w:700,a});}
function punnett(x,y,a,t){if(a<=0)return;const s=150;txt('爸爸 Aa',x+s,y-60,34,CYAN,{f:SANS,w:700,a});txt('妈妈 Aa',x-80,y+s,34,CYAN,{f:SANS,w:700,a,al:'right'});
  const cells=[['AA',PAPER],['Aa',PAPER],['Aa',PAPER],['aa',BLUE]];cells.forEach(([g,c],i)=>{const cx=x+(i%2)*s,cy=y+Math.floor(i/2)*s;const ca=a*seg(t,26.0+i*.3,26.3+i*.3);rect(cx,cy,s,s,c,3,ca,i==3?'rgba(91,140,255,.25)':'rgba(127,232,255,.04)');txt(g,cx+s/2,cy+s/2,52,c,{f:MONO,a:ca});});}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'深山里的一家人，皮肤是蓝色的',PAPER,215,82,{pop:1});sub(t,.9,T.lab,'一代又一代，蓝了一百多年');
    [[660,1.0],[960,1.5],[1260,2.0]].forEach(([x,t0],i)=>blueMan(x,820,i==1?1.4:1.2,a*seg(t,t0,t0+.4)));
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'美国肯塔基 · 阿巴拉契亚深山 · 麻烦溪',PAPER,215,60);
    mountains(a*seg(t,4.7,5.2),CYAN);cabin(960,860,a*seg(t,5.2,5.6));personStand(760,860,0.8,a*seg(t,5.6,6));blueMan(1160,860,0.8,a*seg(t,6.6,7));
    cap(t,T.lab+.4,7.4,'19 世纪初，法国孤儿马丁·富盖特在这里安了家');cap(t,7.5,T.night+.2,'他娶妻生下 7 个孩子，其中 4 个是蓝色的');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    mountains(a*0.5);cabin(1500,860,a*0.6,'rgb(110,150,160)');
    blueMan(560,860,1.1,a*seg(t,10.4,11),BLUE,0.25+0.5*flashA(t,[11.4,13.0,14.6],0.3));blueMan(860,860,0.9,a*seg(t,12.4,13),BLUE,0.25+0.5*flashA(t,[13.0,14.6],0.3));
    ghost(lerp(1300,1180,seg(t,11,15)),600,1,a*flashA(t,[11.4,13.0,14.6],0.13),'130,160,255');
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'他们的嘴唇发紫，皮肤蓝得像一块块淤青');cap(t,13.0,15.1,'山里人私下议论：这一家，被诅咒了','#d9e6e2');
    cap(t,15.2,T.foil,'蓝色就这样在山谷里，传了一代又一代',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'他们羞于下山见人',PAPER,215,76);
    blueMan(760,820,1.2,a*seg(t,16.4,16.8));blueMan(980,820,1.0,a*seg(t,16.7,17.1));
    rect(1300,460,300,400,CYAN,3,a*seg(t,18.4,18.8),'rgba(127,232,255,.05)');line([[1450,500],[1450,580]],RED,8,true,a*seg(t,18.4,18.8));line([[1410,540],[1490,540]],RED,8,true,a*seg(t,18.4,18.8));txt('医院',1450,700,50,PAPER,{a:a*seg(t,18.6,19)});
    cap(t,T.foil+.4,18.4,'蓝皮肤的族人很少走出山谷');cap(t,18.5,T.hit,'1960 年代，一对蓝色的兄妹走进了医院');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'他们的血，是巧克力色的！',RED,215,96,{pop:1,fi:.02});
    tube(760,700,a*seg(t,21.3,21.7),'rgb(200,30,40)','正常的血');tube(1160,700,a*seg(t,21.8,22.2),'rgb(92,52,30)','他们的血');
    cap(t,T.hit+.8,23.4,'血液学家卡温抽血一看：血是深褐色的');cap(t,23.4,T.trace,'里面挤满了"高铁血红蛋白"，它根本运不了氧气');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：为什么一家人都这样？',PAPER,215,64);
    punnett(780,420,a*seg(t,25.6,25.9),t);txt('1/4',1400,570,120,BLUE,{f:MONO,a:a*seg(t,27.4,27.8),glow:'rgba(91,140,255,.7)'});txt('的孩子会发蓝',1400,690,40,PAPER,{f:SANS,w:700,a:a*seg(t,27.6,28)});
    cap(t,T.trace+.4,27.6,'他们天生缺一种酶，没法把血红蛋白"修"回来');cap(t,27.7,T.reveal,'父母都带这个隐性基因，孩子约四分之一会发病');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('亚甲蓝',600,430,170,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    const k=seg(t,32.4,34.4);blueMan(1420,800,1.5,a,k<0.5?BLUE:PINK,0.4);
    txt(k<0.5?'蓝':'粉',1620,520,70,k<0.5?BLUE:PINK,{a:a*seg(t,32,32.3)});
    txt('一针蓝色药水，几分钟后皮肤变成粉红色',700,640,42,PAPER,{f:SANS,w:700,a:a*seg(t,32.2,32.6)});
    cap(t,T.reveal+.6,34.2,'卡温给他们注射了一种蓝色染料：亚甲蓝');cap(t,34.3,T.eye,'它能帮身体把血红蛋白还原，几分钟内蓝色就褪了');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么蓝色能传上百年？',PAPER,215,64);
    [['与世隔绝','山谷几乎不通外路',640,37.4],['族内通婚','隐性基因一次次相遇',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.eye+.4,39.9,'这种基因很罕见，但马丁夫妇偏偏都带着它');cap(t,40,T.off,'山谷封闭，家族间常常通婚，蓝色就一直延续');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'诅咒解除',PAPER,215,72);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    blueMan(860,820,1.3,a,PINK,0.4);blueMan(1060,820,1.1,a,PINK,0.4);
    cap(t,T.off+.4,T.end,'坚持吃药就能维持；后来山路通了，蓝色也渐渐淡出');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"诅咒"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是一个隐性基因',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1600,480,46.2,t,RED,90,-0.14);
    txt('资料：Cawein 等 1964《Archives of Internal Medicine》· 遗传性高铁血红蛋白血症',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过哪些怪异的家族遗传？评论区报案',GREEN);}
}
function coverScene(){mountains(0.22);cabin(1720,880,0.6,'rgb(110,150,160)');blueMan(1240,880,1.7,1);blueMan(1480,880,1.3,0.9);ghost(1010,600,0.9,0.35,'130,160,255');
  txt('深山里的一家人',560,320,100,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('皮肤全是蓝色',560,470,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1/4',330,800,-1,0,GREEN,64,-0.1);}
