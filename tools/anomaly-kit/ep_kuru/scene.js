// CASE 105 笑死病库鲁：巴布亚新几内亚东部高地 Fore 人（约 1.1 万人），患者发抖、站不稳、失控大笑，一年内卧床死去；高峰每年最多约 200 人，多为成年女性和 8 岁以下孩子；
// 当地丧葬习俗分食逝者（女人和孩子分到大脑等组织），朊病毒（错误折叠蛋白）经此传播；Gajdusek 1957 起调查，黑猩猩接种实验，1976 诺贝尔奖；习俗 1950 年代后停止，潜伏可达数十年，最后一例死亡 2009，2012 宣布结束（NPR 2016）
const EP={caseNo:'105',name:'笑着死去的部落',sfx:{ghost:[11.2,12.7,14.3],stings:[12.2,14.0],blips:[22.2,22.8,26.2,27.4,32.4,33.6,38,38.8,39.6],whisper:[9.6,16]}};
function hills(a,c=CYAN,y0=820){line([[100,y0],[360,y0-180],[560,y0-90],[820,y0-260],[1080,y0-120],[1320,y0-230],[1560,y0-80],[1820,y0-170]],c,3,true,a);
  for(let i=0;i<9;i++){const x=180+i*190,h=40+(i%3)*18;line([[x,y0+40],[x,y0+40-h]],GREEN,2,true,a*0.5);line([[x-18,y0+40-h*0.5],[x,y0+40-h],[x+18,y0+40-h*0.5]],GREEN,2,true,a*0.5);}}
function hut(x,y,s,a,c=CYAN){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);line([[-90,0],[-90,-90],[90,-90],[90,0],[-90,0]],c,3,true,a);line([[-120,-80],[0,-200],[120,-80]],c,3.5,true,a);rect(-22,-60,44,60,c,2.5,a);ctx.restore();}
function shaky(x,y,s,a,t,amp,c=PAPER){personStand(x+Math.sin(t*41)*amp,y+Math.sin(t*33)*amp*0.4,s,a,c);}
function ha(t,a,n,seed,area,col){if(a<=0)return;const r=rng(seed);for(let i=0;i<n;i++){const x=area[0]+r()*(area[2]-area[0]),y=area[1]+r()*(area[3]-area[1]),ph=r()*6,sz=34+r()*38;
  txt('哈',x,y+Math.sin(t*14+ph)*5,sz,col,{a:a*(0.5+0.5*Math.sin(t*9+ph)),rot:(r()-.5)*0.6,glow:'rgba(255,60,60,.6)'});}}
function prot(x,y,s,a,bad,t){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);const c=bad?RED:GREEN;const pts=[];
  for(let i=0;i<=40;i++){const u=i/40;if(!bad)pts.push([Math.sin(u*18)*26,-90+u*180]);else pts.push([-70+u*140+Math.sin(u*9)*14,Math.sin(u*14)*40*(1-Math.abs(u-.5))]);}
  line(pts,c,5,true,a);ctx.restore();}
function spongy(x,y,s,a,k){if(a<=0)return;brain(x,y,s,CYAN,a);const r=rng(5);for(let i=0;i<Math.floor(18*k);i++){const u=r(),v=r();circ(x+(u-.5)*200*s,y+(v-.6)*140*s,(6+r()*10)*s,RED,2,a*0.9);}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'笑着死去的部落',PAPER,215,96,{pop:1});sub(t,.9,T.lab,'患者先发抖，再大笑，然后死去');
    hills(a*0.5,CYAN,860);shaky(960,820,1.4,a*seg(t,1,1.5),t,4,PAPER);ha(t,a*seg(t,1.6,2.4),12,3,[560,390,1360,560],RED);
    ghost(1420,640,1.0,a*flashA(t,[2.1,3.3],0.12));stamp('未解之谜',1640,900,2.7,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1950 年代 · 巴布亚新几内亚',PAPER,215,64);
    txt('东部高地 · Fore（弗雷）人 · 约 1.1 万人',W/2,300,34,GREEN,{f:SANS,w:500,a:a*seg(t,4.9,5.3)});
    hills(a*0.7,CYAN,840);hut(500,860,0.9,a*seg(t,5,5.4));hut(760,860,0.7,a*seg(t,5.2,5.6));
    [['每年最多约 200 人死去',RED],['多是妇女和孩子',WARM],['当地人叫它「库鲁」',PAPER]].forEach(([s,c],i)=>txt(s,1400,470+i*90,44,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'新几内亚高山深处，一个部落接连有人死去');cap(t,7.5,T.night+.2,'当地话「库鲁」，意思是「发抖」');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    hut(1500,860,1.1,a*0.5,gr);const k=seg(t,10.2,15);
    shaky(700,820,1.5,a,t,2+k*10,k>0.6?RED:PAPER);
    ha(t,a*seg(t,12.4,13),Math.floor(4+k*20),9,[360,380,1180,620],RED);
    if(flashA(t,[11.2,12.7,14.3],0.15)){ghost(1240,600,1.8,0.9);ghost(420,560,1.2,0.6);}
    cap(t,T.night+.3,12.2,'先是手脚发抖，走路摇摇晃晃');cap(t,12.3,14.1,'接着控制不住地大笑，停都停不下来','#d9e6e2');
    cap(t,14.2,T.foil,'村里人说：这是巫术诅咒',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'诅咒，只挑特定的人',PAPER,215,70);
    [['专挑妇女和孩子',PAPER],['成年男人很少得病',WARM],['外来的人从不发病',RED]].forEach(([s,c],i)=>{const ca=a*seg(t,16.4+i*.7,16.8+i*.7);txt('?',420,450+i*130,70,c,{f:MONO,a:ca});txt(s,500,450+i*130,48,c,{f:SANS,w:700,al:'left',a:ca});});
    personStand(1380,800,1.1,a*seg(t,17,17.4),RED);personStand(1520,800,0.75,a*seg(t,17.2,17.6),RED);personStand(1660,800,1.2,a*seg(t,17.9,18.3),DIM);
    cap(t,T.foil+.4,18.4,'奇怪的是，发病的几乎都是妇女和孩子');cap(t,18.5,T.hit,'同一个村子的成年男人，却很少倒下');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'线索藏在葬礼上！',RED,215,96,{pop:1,fi:.02});
    const ca=a*seg(t,21.05,21.3);glowDot(960,600,130,'rgba(255,207,122,.35)',ca);circ(960,600,46,WARM,3,ca);txt('逝者',960,600,30,WARM,{f:SANS,w:700,a:ca});
    for(let i=0;i<8;i++){const an=i/8*6.283-1.57,x=960+Math.cos(an)*250,y=640+Math.sin(an)*170;const isW=i%4!==0;personStand(x,y+70,0.55,ca*seg(t,21.3+i*.08,21.6+i*.08),isW&&t>22.6?RED:PAPER);}
    txt('女人 · 孩子',1500,520,44,RED,{f:SANS,w:900,a:a*seg(t,22.6,23)});txt('分到大脑等组织',1500,590,36,PAPER,{f:SANS,w:700,a:a*seg(t,22.8,23.2)});
    cap(t,T.hit+.6,23,'当时的丧葬习俗：亲人分食逝者，表达爱与哀悼');cap(t,23.1,T.trace,'而女人和孩子分到的，往往是大脑');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：病人的大脑',PAPER,215,64);
    spongy(560,600,1.6,a*seg(t,25.3,25.7),seg(t,25.8,27.2));txt('像海绵一样布满空洞',560,820,36,RED,{f:SANS,w:700,a:a*seg(t,26.6,27)});
    const ca=a*seg(t,27.4,27.8);txt('1957 起 · Gajdusek 调查',1380,430,40,GREEN,{f:SANS,w:700,a:ca});
    line([[1180,560],[1580,560]],WARM,3,true,a*seg(t,28,28.4));txt('脑组织 → 黑猩猩',1380,520,36,PAPER,{f:SANS,w:700,a:a*seg(t,28,28.4)});txt('约 2 年后也发病',1380,620,40,RED,{f:SANS,w:900,a:a*seg(t,28.8,29.2)});
    cap(t,T.trace+.4,27.3,'美国医生 Gajdusek 从 1957 年起深入调查');cap(t,27.4,T.reveal,'他把病人脑组织注入黑猩猩，约两年后它们也病了');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('PRION',560,420,180,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('朊病毒：折错的蛋白质',560,590,54,PAPER,{a:a*seg(t,31.6,32)});txt('1976 诺贝尔生理学或医学奖',560,680,32,DIM,{f:SANS,w:500,a:a*seg(t,32,32.4)});
    prot(1180,520,1,a*seg(t,32.2,32.6),true,t);txt('→',1300,520,60,WARM,{f:MONO,a:a*seg(t,32.8,33)});
    for(let i=0;i<3;i++){const bad=t>33.4+i*0.5;prot(1420+i*130,520,0.8,a*seg(t,32.4,32.8),bad,t);}
    txt('一个折错的，带坏一串正常的',1550,700,34,WARM,{f:SANS,w:700,a:a*seg(t,34,34.4)});
    cap(t,T.reveal+.6,33.9,'凶手不是病毒，也不是诅咒，是折错的蛋白质');cap(t,34,T.eye,'它会把正常蛋白一个个"传染"成错的');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么会「笑」？',PAPER,215,64);
    [['小脑受损','发抖、站不稳',440,37.4,CYAN],['情绪失控','不由自主地大笑',960,38.2,RED],['煮不死','潜伏可达数十年',1480,39,WARM]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,48,c,{a:ca});txt(s,x,570,32,PAPER,{f:SANS,w:700,a:ca});});
    txt('笑不是开心，是大脑失去了控制',W/2,740,40,PAPER,{f:SANS,w:700,a:a*seg(t,39.6,40)});
    cap(t,T.eye+.4,39.9,'朊病毒破坏小脑和控制情绪的区域');cap(t,40,T.off,'这种"笑"，其实是大脑失控的症状');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'习俗停止，库鲁消失',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    hills(a*0.7,WARM,820);[['1950s','习俗停止'],['2009','最后一例死亡'],['2012','宣布流行结束']].forEach(([y,s],i)=>{const ca=a*seg(t,42.4+i*.5,42.8+i*.5);txt(y,560+i*400,450,56,WARM,{f:MONO,a:ca});txt(s,560+i*400,530,34,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.off+.4,T.end,'丧葬习俗停止后，病例越来越少，直至消失');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"笑死人的诅咒"',760,400,100,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是一种会传染的蛋白质',760,560,90,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Gajdusek 库鲁研究（1976 诺贝尔奖）· Alpers 长期追踪 · NPR 2016 · 谨向逝者致哀',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你还听过哪些离奇怪病？评论区报案',GREEN);}
}
function coverScene(){hills(0.6,CYAN,880);shaky(1450,820,1.6,1,0.3,3,RED);ha(0.7,1,14,3,[1150,250,1800,450],RED);ghost(1750,620,1.0,0.45);
  txt('笑着死去的部落',560,330,104,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('凶手竟是蛋白质',560,490,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('PRION',440,720,-1,0,GREEN,76,-0.1);}
