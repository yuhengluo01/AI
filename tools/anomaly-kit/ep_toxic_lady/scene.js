// CASE 070 毒女人格洛丽亚·拉米雷斯（1994.2.19 晚，美国加州里弗赛德总医院急诊室；31 岁，晚期宫颈癌；皮肤油光、果味/大蒜味，血样有氨味、带淡黄色颗粒；
// 当晚 23 名医护出现症状，5 人住院（住院医 Julie Gorchynski 最重）；她抢救不到一小时后去世，死因为癌症导致肾衰竭；
// 加州卫生部门：可能是集体心因性反应（受质疑）；LLNL 1997：她可能用过 DMSO，输氧后氧化为二甲基砜，在血样中再变成硫酸二甲酯（一种解释，有争议）；至今无公认解释）
const EP={caseNo:'070',name:'急诊室毒女人',sfx:{ghost:[11.4,13.0,14.6],stings:[13.0],blips:[22.2,25.6,26.8,28.0,32.0,33.0,34.0,37.4,38.6],whisper:[10,16]}};
function gurney(x,y,a,c=CYAN){if(a<=0)return;line([[x-230,y],[x+230,y]],c,4,true,a);line([[x-200,y],[x-200,y+90]],c,3,true,a);line([[x+200,y],[x+200,y+90]],c,3,true,a);circ(x-200,y+100,10,c,2.5,a);circ(x+200,y+100,10,c,2.5,a);}
function ivStand(x,y,a,c=CYAN){if(a<=0)return;line([[x,y],[x,y-380]],c,3,true,a);line([[x-40,y-380],[x+40,y-380]],c,3,true,a);rect(x+10,y-370,40,70,c,2.5,a,'rgba(127,232,255,.08)');line([[x+30,y-300],[x+30,y-240],[x-80,y-150]],c,1.5,false,a*0.6);}
function monitor(x,y,t,a,bpm=130,col=GREEN){if(a<=0)return;rect(x-130,y-90,260,180,CYAN,3,a,'rgba(0,20,20,.6)');const pts=[];for(let i=0;i<=60;i++){const xx=x-115+i*230/60;const ph=((t*bpm/60)+i/30)%1;const v=ph<0.06?-60*Math.sin(ph/0.06*3.14):ph<0.1?25*Math.sin((ph-.06)/.04*3.14):0;pts.push([xx,y+v]);}line(pts,col,3,true,a);}
function staffFall(x,y,s,a,p,c=PAPER){if(a<=0)return;if(p<0.5)personStand(x,y,s,a,c);else personLie(x+30*s,y-10*s,s*0.85,a,c);}
function fumes(x,y,t,a,col='200,255,160'){if(a<=0)return;ctx.save();for(let k=0;k<12;k++){const q=((t*0.35)+k/12)%1;const xx=x+Math.sin(k*2.1+t)*120*q,yy=y-q*240;ctx.globalAlpha=a*(1-q)*0.35;ctx.filter='blur(12px)';ctx.fillStyle=`rgb(${col})`;ctx.beginPath();ctx.arc(xx,yy,18+q*40,0,6.28);ctx.fill();}ctx.filter='none';ctx.restore();}
function syringe(x,y,s,a,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);rect(-90,-18,160,36,c,3,a,'rgba(255,207,122,.15)');line([[70,0],[130,0]],c,2.5,true,a);line([[-90,0],[-150,0]],c,3,true,a);line([[-150,-22],[-150,22]],c,3,true,a);ctx.restore();}
function chem(s,x,y,a,col=PAPER,size=46){if(a<=0)return;rect(x-170,y-60,340,120,col,3,a,'rgba(127,232,255,.05)');txt(s,x,y,size,col,{f:SANS,w:700,a});}
function arrow(x0,x1,y,a,lab='',c=GREEN){if(a<=0)return;line([[x0,y],[x1,y]],c,3,true,a);line([[x1-18,y-14],[x1,y],[x1-18,y+14]],c,3,true,a);if(lab)txt(lab,(x0+x1)/2,y-36,28,c,{f:SANS,w:700,a});}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'她被推进急诊室，医护接连倒下',PAPER,215,82,{pop:1});sub(t,.9,T.lab,'1994 年，美国"毒女人"之谜');
    gurney(960,700,a);personLie(960,680,1,a*0.7,'rgb(200,215,210)');fumes(960,660,t,a*seg(t,1,2));
    staffFall(560,850,1.1,a,seg(t,1.4,2.4));staffFall(1360,850,1.1,a,seg(t,2.2,3.2));
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1994.2.19 夜 · 美国加州 · 里弗赛德总医院',PAPER,215,58);
    gurney(860,700,a*seg(t,4.7,5.1));personLie(860,680,1,a*seg(t,4.9,5.3),'rgb(200,215,210)');ivStand(560,800,a*seg(t,5.1,5.5));monitor(1360,520,t,a*seg(t,5.3,5.7),140);
    personStand(1140,800,1,a*seg(t,5.6,6),CYAN);
    cap(t,T.lab+.4,7.4,'31 岁的格洛丽亚被送进急诊，她身患晚期宫颈癌');cap(t,7.5,T.night+.2,'她心跳极快、意识模糊，医生立刻开始抢救');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    gurney(860,720,a*0.6,'rgb(110,150,160)');personLie(860,700,1,a*0.6,'rgb(200,215,210)');monitor(1360,520,t,a*0.7,160,flashA(t,[13.0],0.4)?RED:GREEN);
    fumes(860,690,t,a*seg(t,11,12.5));syringe(1100,860,1,a*seg(t,12.8,13.2),WARM);
    ghost(lerp(1600,1500,seg(t,11,15)),560,1,a*flashA(t,[11.4,13.0,14.6],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'护士发现她皮肤泛着油光，还有股果味和蒜味');cap(t,13.0,15.1,'针筒抽出的血里，飘出一股刺鼻的氨水味','#d9e6e2');
    cap(t,15.2,T.foil,'抽血的护士，突然一头栽倒在地',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'一个、两个、三个……',PAPER,215,76);
    [[520,16.4],[860,17.2],[1200,18.0],[1540,18.8]].forEach(([x,t0])=>staffFall(x,820,1.1,a,seg(t,t0,t0+0.8)));
    cap(t,T.foil+.4,18.4,'接着是住院医生、呼吸治疗师……');cap(t,18.5,T.hit,'急诊室紧急疏散，她在抢救不到一小时后离世');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'23 名医护中招，5 人住院！',RED,215,96,{pop:1,fi:.02});
    for(let i=0;i<23;i++){const ca=a*seg(t,21.3+i*0.08,21.45+i*0.08);const x=520+(i%12)*80,y=460+Math.floor(i/12)*130;circ(x,y,28,RED,3,ca,i<5?'rgba(255,59,59,.55)':null);}
    txt('实心 = 住院',W/2,700,32,DIM,{f:SANS,w:500,a:a*seg(t,22.6,23)});
    cap(t,T.hit+.8,23.4,'当晚 23 人出现昏厥、抽搐、呼吸困难');cap(t,23.4,T.trace,'她的血里还漂着淡黄色颗粒，媒体叫她"毒女人"');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：毒气从哪来？',PAPER,215,64);
    [['DMSO','一种民间止痛溶剂',440,25.6],['输氧','抢救时大量吸氧',960,26.8],['血样','在针筒里放置',1480,28.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-230,400,460,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,510,62,WARM,{a:ca,f:b==='DMSO'?MONO:SERIF});txt(s,x,630,34,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.trace+.4,27.6,'美国利弗莫尔国家实验室的化学家重建了现场');cap(t,27.7,T.reveal,'她可能涂过 DMSO 止痛，抢救时又大量吸氧');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('硫酸二甲酯',W/2,390,150,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    chem('DMSO',420,620,a*seg(t,32,32.3),CYAN);arrow(600,780,620,a*seg(t,32.4,32.7),'+氧');chem('二甲基砜',960,620,a*seg(t,32.8,33.1),CYAN);arrow(1140,1320,620,a*seg(t,33.2,33.5),'+氧');chem('硫酸二甲酯',1500,620,a*seg(t,33.6,33.9),RED,40);
    txt('DMSO 被一步步氧化，变成剧毒气体（一种解释）',W/2,790,40,PAPER,{f:SANS,w:700,a:a*seg(t,34.2,34.6)});
    cap(t,T.reveal+.6,34.2,'他们推测：DMSO 在体内和针筒里被层层氧化');cap(t,34.3,T.eye,'最后生成硫酸二甲酯，吸一口就能让人倒下');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'但这个答案，至今仍有争议',PAPER,215,64);
    [['化学毒气说','实验室推出的反应链',640,37.4],['集体心因说','加州卫生部门的结论',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,60,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.eye+.4,39.9,'卫生部门曾认为，这是急诊室里的集体恐慌反应');cap(t,40,T.off,'可医护症状那么重，这个说法也被很多人质疑');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'没有毒咒，只有一道没解完的化学题',PAPER,215,64);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    gurney(960,700,a,WARM);ivStand(660,800,a,WARM);
    cap(t,T.off+.4,T.end,'官方认定她死于癌症导致的肾衰竭，愿她安息');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"毒女人"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('可能只是一条化学反应链',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1600,480,46.2,t,RED,90,-0.14);
    txt('资料：里弗赛德总医院 1994 · 利弗莫尔国家实验室硫酸二甲酯假说 · 至今没有公认解释',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过哪些医院怪事？评论区报案',GREEN);}
}
function coverScene(){gurney(1400,760,1);personLie(1400,740,1.1,0.6,'rgb(200,215,210)');fumes(1400,720,3,1);staffFall(1000,980,1,1,1);staffFall(1640,980,1,1,1);monitor(1650,420,2.3,1,150,RED);
  txt('她一进急诊室',560,320,104,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('医护接连倒下',560,470,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('23人',330,800,-1,0,GREEN,64,-0.1);}
