// CASE 077 弗兰南群岛灯塔守卫消失（苏格兰外赫布里底 Eilean Mòr；1900.12.15 汽船 Archtor 见灯塔不亮；补给船 Hesperus 因天气延误，12.26 才到，替班守卫 Joseph Moore 上岛：
// 大门关、床未整理、钟停；一套油布雨衣留屋内；James Ducat、Thomas Marshall、Donald McArthur 失踪；Muirhead 1901.1.8 报告：西码头 33 米高处箱子损毁、铁栏弯曲、一吨多巨石移位、60 米高处草皮被撕；
// 推测三人下去固定缆绳箱被巨浪卷走（一种解释）；恐怖日志为后人虚构（Mike Dash，Fortean Times）；1971 年改为自动化）
const EP={caseNo:'077',name:'弗兰南灯塔失踪案',sfx:{ghost:[11.6,13.4,14.8],stings:[13.4],blips:[22.2,25.8,27.0,28.2,32.2,34.6,37.4,38.6],whisper:[10,16]}};
function island(a,c=CYAN){if(a<=0)return;line([[260,860],[380,730],[520,670],[760,640],[1000,650],[1180,690],[1300,780],[1360,860]],c,3,true,a);}
function lighthouse(x,y,a,on,t,c=PAPER){if(a<=0)return;line([[x-34,y],[x-22,y-200],[x+22,y-200],[x+34,y]],c,3.5,true,a);rect(x-28,y-250,56,50,c,3,a);line([[x-36,y-250],[x,y-285],[x+36,y-250]],c,3,true,a);
  if(on>0){glowDot(x,y-225,120,'rgba(255,207,122,.6)',a*on);const ang=t*1.2;ctx.save();ctx.globalAlpha=a*on*0.18;ctx.fillStyle=WARM;ctx.beginPath();ctx.moveTo(x,y-225);ctx.lineTo(x+Math.cos(ang)*900-Math.sin(ang)*60,y-225+Math.sin(ang)*120);ctx.lineTo(x+Math.cos(ang)*900+Math.sin(ang)*60,y-225+Math.sin(ang)*120+80);ctx.closePath();ctx.fill();ctx.restore();}}
function seaL(a,y0,t,c=CYAN){if(a<=0)return;for(let k=0;k<3;k++){const pts=[];for(let x=100;x<=1820;x+=20)pts.push([x,y0+k*30+Math.sin(x*0.014+t*1.5+k)*9]);line(pts,c,2,k==0,a*(0.7-k*0.18));}}
function boat(x,y,a,c=CYAN){if(a<=0)return;line([[x-110,y-30],[x+120,y-30],[x+80,y+10],[x-80,y+10],[x-110,y-30]],c,3,true,a);line([[x,y-30],[x,y-150]],c,3,true,a);line([[x-60,y-70],[x,y-150],[x+10,y-60]],c,2,true,a*0.8);}
function clock(x,y,a,c=PAPER){if(a<=0)return;circ(x,y,60,c,3,a);line([[x,y],[x,y-40]],c,3,true,a);line([[x,y],[x+28,y+12]],c,3,true,a);}
function book(x,y,a,c=PAPER){if(a<=0)return;line([[x-170,y-110],[x,y-90],[x+170,y-110],[x+170,y+110],[x,y+130],[x-170,y+110],[x-170,y-110]],c,3,true,a);line([[x,y-90],[x,y+130]],c,2,true,a);for(let i=0;i<5;i++){line([[x-140,y-60+i*35],[x-30,y-50+i*35]],c,1.5,false,a*0.6);line([[x+30,y-50+i*35],[x+140,y-60+i*35]],c,1.5,false,a*0.6);}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'孤岛灯塔里，三个人一夜消失',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'1900 年冬，苏格兰外海');
    seaL(a,860,t);island(a);lighthouse(820,650,a,1-seg(t,2.0,2.3),t);
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1900.12 · 苏格兰 · 弗兰南群岛',PAPER,215,60);
    seaL(a,860,t);island(a*seg(t,4.7,5.1));const on=t<7.6?1:1-seg(t,8.2,8.5);lighthouse(820,650,a,on,t);
    [1000,1070,1140].forEach((x,i)=>personStand(x,648,0.55,a*seg(t,5.4+i*.2,5.8+i*.2)));
    boat(1600,880,a*seg(t,7.6,8),'rgb(127,232,255)');
    cap(t,T.lab+.4,7.4,'这座新灯塔，由三名守塔人轮班看守');cap(t,7.5,T.night+.2,'12 月 15 日夜里，过路的船发现：灯塔没亮');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    roomBox(360,1560,400,840,a*0.6,'rgb(110,150,160)');bed(620,780,320,a*0.7,'rgb(110,150,160)');line([[520,760],[700,770]],'rgb(200,215,210)',3,true,a*0.6);
    clock(1000,560,a*0.8,'rgb(200,215,210)');
    // 挂着的外套
    line([[1300,460],[1300,480],[1250,520],[1260,680],[1340,680],[1350,520],[1300,480]],'rgb(200,215,210)',3,true,a*seg(t,13,13.4)*0.8);
    ghost(lerp(1450,1400,seg(t,11,15)),620,0.9,a*flashA(t,[11.6,13.4,14.8],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'风暴拖延，补给船 12 月 26 日才靠岸');cap(t,13.0,15.1,'大门紧闭，床没收拾，钟停了，一件外套还挂在屋里','#d9e6e2');
    cap(t,15.2,T.foil,'三个守塔人，一个都不见了',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'被海怪拖走？被幽灵带走？',PAPER,215,76);
    [['诡异日志','写满哭泣和祈祷',640,16.4],['幽灵船','把他们接走了',1280,17.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.foil+.4,18.4,'后来流传出一本日志：守塔人在哭，在祈祷');cap(t,18.5,T.hit,'最后一句写着：“上帝在看着一切”');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'那本日志，是后人编的！',RED,215,96,{pop:1,fi:.02});
    book(760,600,a*seg(t,21.2,21.6));line([[560,430],[960,780]],RED,8,true,a*seg(t,21.7,21.9));line([[960,430],[560,780]],RED,8,true,a*seg(t,21.8,22));
    txt('查无此页',1400,560,64,RED,{a:a*seg(t,22.2,22.6)});txt('档案里找不到这些记录',1400,660,38,PAPER,{f:SANS,w:700,a:a*seg(t,22.4,22.8)});
    cap(t,T.hit+.8,23.4,'研究者翻查原始档案：恐怖日志是后来虚构的');cap(t,23.4,T.trace,'真正的线索，在岛西边的码头上');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：西码头发生了什么？',PAPER,215,64);
    line([[300,860],[620,860],[680,720],[760,700],[820,560],[900,420],[1100,400]],CYAN,3,true,a);seaL(a,880,t);
    // 刻度
    line([[1240,860],[1240,420]],GREEN,2,true,a);[[860,'0 米'],[700,'33 米'],[420,'60 米']].forEach(([y,s])=>{line([[1225,y],[1255,y]],GREEN,2,true,a);txt(s,1280,y,30,GREEN,{f:MONO,al:'left',a});});
    rect(720,650,60,50,WARM,3,a*seg(t,25.6,26)*(t>26.6?0.4:1));if(t>26.6)txt('✕',750,640,50,RED,{f:SANS,a});
    txt('箱子被砸烂、铁栏扭弯',1620,640,34,WARM,{f:SANS,w:700,a:a*seg(t,26.6,27)});txt('一吨多的巨石被挪动',1620,720,34,WARM,{f:SANS,w:700,a:a*seg(t,27.8,28.2)});
    txt('60 米高处草皮被撕开',1620,450,34,WARM,{f:SANS,w:700,a:a*seg(t,28.6,29)});
    cap(t,T.trace+.4,27.6,'海拔 33 米的码头上，铁栏杆被扭弯');cap(t,27.7,T.reveal,'一块一吨多重的大石头，被硬生生挪了位置');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    seaL(a,880,t);txt('33 米',560,520,200,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    line([[1000,860],[1300,860],[1360,720],[1440,700],[1500,560],[1580,420],[1780,400]],CYAN,3,true,a);
    const w=eOut(seg(t,31.4,33));const pts=[];for(let x=820;x<=1400;x+=10){const q=(x-820)/580;const f=q<0.85?Math.pow(q/0.85,2):1-(q-0.85)/0.15*0.35;pts.push([x,860-w*f*330]);}line(pts,PAPER,5,true,a);for(let i=0;i<10;i++){const r=rng(60+i);circ(1330+r()*120,540-w*r()*120,3+r()*5,PAPER,2,a*w*0.8);}
    txt('一道巨浪打上码头，把人卷进海里（一种解释）',W/2,300,40,PAPER,{f:SANS,w:700,a:a*seg(t,32.2,32.6)});
    cap(t,T.reveal+.6,34.2,'调查官推测：他们下去固定一箱缆绳');cap(t,34.3,T.eye,'一道异常巨大的浪扑上来，三人被卷入大海');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么有一件外套没穿走？',PAPER,215,64);
    [['冲出去','有人可能匆忙去帮忙',640,37.4],['看不出','远处的浪有多大',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.eye+.4,39.9,'留下的外套说明，有人很可能是匆忙冲出去的');cap(t,40,T.off,'孤岛悬崖上，巨浪扑来时几乎无处可躲');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'灯塔，后来再也不需要人守',PAPER,215,66);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    seaL(a,860,t,WARM);island(a,WARM);lighthouse(820,650,a,1,t);
    cap(t,T.off+.4,T.end,'1971 年起，这座灯塔改为自动运行');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"幽灵带走"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是一道吞人的巨浪',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Muirhead 1901 北方灯塔委员会报告 · Mike Dash《Fortean Times》· 遗体从未找到 · 纪念三位守塔人',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你还知道哪些“人间蒸发”的悬案？评论区报案',GREEN);}
}
function coverScene(){seaL(1,900,1);line([[1000,900],[1120,740],[1260,660],[1500,620],[1700,640],[1820,760]],CYAN,3,true,1);lighthouse(1420,640,1,0,0);
  [1560,1610,1660].forEach((x,i)=>ghost(x,520,0.45,0.5-i*0.12));
  txt('灯塔三个人',540,320,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('一夜全消失',540,470,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1900',330,780,-1,0,GREEN,64,-0.1);}
