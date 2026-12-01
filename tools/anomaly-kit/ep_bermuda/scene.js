// CASE 075 百慕大三角（1945.12.5 第 19 飞行队：5 架 TBM 复仇者鱼雷轰炸机、14 名飞行员从劳德代尔堡训练起飞后失踪；领队 Charles Taylor 误判自己在佛罗里达群岛上空；
// 搜救的 PBM 水手号水上飞机 13 人也失踪，油轮报告看到爆炸和油污；海军调查：导航失误+燃油耗尽；劳合社不加收保费、海岸警卫队不承认有特殊危险；
// Kusche 1975《The Bermuda Triangle Mystery—Solved》查原始记录；湾流最高表层流速约 2 m/s；甲烷水合物说未被证实）
const EP={caseNo:'075',name:'百慕大三角',sfx:{ghost:[11.6,13.4,14.8],stings:[13.4],blips:[22.2,25.8,27.4,32.2,34.6,37.4,38.6],whisper:[10,16]}};
function sea(a,y0=860,c=CYAN,t=0,n=3){if(a<=0)return;for(let k=0;k<n;k++){const pts=[];for(let x=100;x<=1820;x+=20)pts.push([x,y0+k*34+Math.sin(x*0.012+t*1.2+k)*8]);line(pts,c,2,k==0,a*(0.7-k*0.18));}}
function plane(x,y,s,a,c=PAPER,rot=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  line([[-40,0],[40,0]],c,4,true,a);line([[-8,-46],[6,0],[-8,46]],c,4,true,a);line([[-38,-16],[-30,0],[-38,16]],c,3,true,a);circ(42,0,5,c,2,a);ctx.restore();}
function tri(cx,cy,s,a,c=RED,lw=4){if(a<=0)return;line([[cx-260*s,cy+150*s],[cx,cy-200*s],[cx+260*s,cy+150*s],[cx-260*s,cy+150*s]],c,lw,true,a);}
function coast(a,c=CYAN){if(a<=0)return;line([[380,380],[400,470],[430,560],[470,650],[520,720],[560,780],[600,820]],c,3,true,a);
  line([[600,820],[660,840],[720,850],[790,846]],c,2,true,a*0.6);txt('佛罗里达',300,560,34,c,{f:SANS,w:500,a});}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'百慕大三角：会吞飞机的海',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'1945 年，5 架轰炸机在这里集体消失');
    sea(a,820,CYAN,t);tri(1180,600,1.1,a*seg(t,.6,1.2));
    for(let i=0;i<5;i++){const fx=lerp(520,1260,seg(t,.2,4.2)),pa=a*(1-seg(t,2.2+i*.35,2.6+i*.35));plane(fx-i*90,500+(i%2)*70+i*12,0.8,pa);}
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1945.12.5 · 美国佛罗里达外海',PAPER,215,60);
    coast(a*seg(t,4.7,5.2));sea(a*0.6,860,CYAN,t);
    for(let i=0;i<5;i++){const p=seg(t,5.4,9.6);plane(lerp(700,1400,p)+(i%2)*110,440+i*70,0.75,a*seg(t,5.2+i*.15,5.6+i*.15));}
    cap(t,T.lab+.4,7.4,'第 19 飞行队：5 架鱼雷轰炸机，14 名飞行员');cap(t,7.5,T.night+.2,'从劳德代尔堡起飞，只是一次普通的训练');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    sea(a*0.5,860,'rgb(110,150,160)',t);
    const lost=[11.4,12.2,12.9,13.5,14.1];for(let i=0;i<5;i++){const pa=a*0.8*(1-seg(t,lost[i],lost[i]+.25));plane(1100+(i%3)*80-i*20,430+i*60,0.75,pa*(0.6+0.4*Math.sin(t*20+i)),'rgb(200,215,210)');}
    // 无线电波形
    const pts=[];for(let x=240;x<=760;x+=6)pts.push([x,560+Math.sin(x*0.09+t*30)*30*Math.sin(t*3)*((x*7)%13/13)]);line(pts,GREEN,2,true,a*0.8);
    txt('RADIO · 静电干扰',500,470,26,GREEN,{f:MONO,w:700,a:a*0.8});
    ghost(lerp(1720,1640,seg(t,11,15)),560,1,a*flashA(t,[11.6,13.4,14.8],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'无线电里，领队说罗盘失灵，认不出下面的海');cap(t,13.0,15.1,'信号越来越弱，5 架飞机再也没有回来','#d9e6e2');
    cap(t,15.2,T.foil,'去搜救的水上飞机，连同机上 13 人，也消失了',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'磁场异常？外星人？海底黑洞？',PAPER,215,76);
    [['魔鬼三角','船机凭空消失',640,16.4],['超自然力量','罗盘乱转、时间错乱',1280,17.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.foil+.4,18.4,'后来几十年，书和杂志把这里写成“魔鬼三角”');cap(t,18.5,T.hit,'传说船和飞机一进来，就会凭空蒸发');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'出事率根本不比别处高！',RED,215,96,{pop:1,fi:.02});
    bar(820,450,800,60,0.5,'百慕大三角','≈ 普通',21.4,t,GREEN);bar(820,560,800,60,0.5,'其他繁忙海域','≈ 普通',21.8,t,CYAN);
    txt('劳合社：不加收保费   ·   美国海岸警卫队：不认定特殊危险',W/2,760,36,PAPER,{f:SANS,w:700,a:a*seg(t,22.2,22.6)});
    cap(t,T.hit+.8,23.4,'保险巨头查过：这里沉船并不比别处多');cap(t,23.4,T.trace,'船东路过这里，保费一分钱都不用多交');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：第 19 飞行队到底飞去了哪？',PAPER,215,64);
    coast(a);const p=seg(t,25.6,30.4);const pts=[[680,700]];for(let k=0;k<=20;k++){const q=k/20*p;pts.push([680+q*1000,700-q*360]);}line(pts,RED,4,true,a);
    plane(680+p*1000,700-p*360,0.7,a,PAPER,-0.34);txt('他以为：还在群岛上空',1040,800,30,WARM,{f:SANS,w:500,a:a*seg(t,26,26.4)});
    txt('实际越飞越远 →',1600,450,32,RED,{f:SANS,w:700,a:a*seg(t,27.6,28)});
    cap(t,T.trace+.4,27.6,'领队误以为自己在佛罗里达群岛上空');cap(t,27.7,T.reveal,'于是带队往东北飞，反而越飞离陆地越远');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('2 m/s',620,430,190,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    for(let k=0;k<6;k++){const x=1150+((t*160+k*120)%600);line([[x,380+k*60],[x+90,380+k*60],[x+70,365+k*60]],CYAN,3,true,a*seg(t,31.4,31.8)*0.8);}
    txt('墨西哥湾流最高流速约 2 米/秒，残骸很快被冲散',W/2,760,40,PAPER,{f:SANS,w:700,a:a*seg(t,32.2,32.6)});
    cap(t,T.reveal+.6,34.2,'海军调查结论：迷航，加上燃油耗尽，夜里坠海');cap(t,34.3,T.eye,'冬夜风浪大，湾流又急，残骸再也没找到');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么传说越来越吓人？',PAPER,215,64);
    [['只讲失踪','不讲当天的风暴',640,37.4],['越传越神','有的根本不在这片海',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.eye+.4,39.9,'1975 年，图书管理员库什逐条翻查原始记录');cap(t,40,T.off,'发现很多“离奇失踪”，都被故意说得更离奇');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'海还是那片海',PAPER,215,66);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    sea(a,820,WARM,t);plane(lerp(500,1400,seg(t,42,45)),520,1,a,PAPER);
    cap(t,T.off+.4,T.end,'如今每天都有大批船和飞机平安穿过这里');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"魔鬼海域"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是又忙又多风暴的海',760,560,76,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：美国海军 1946 调查 · Kusche 1975《The Bermuda Triangle Mystery—Solved》· 致敬遇难飞行员',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你还听过哪片“魔鬼海域”？评论区报案',GREEN);}
}
function coverScene(){sea(1,880,CYAN,1);tri(1400,560,1.1,1);plane(1390,560,1,1);plane(1500,660,0.7,0.5);plane(1280,670,0.6,0.3);
  txt('5 架飞机',520,320,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('凭空消失？',520,470,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1945',330,780,-1,0,GREEN,64,-0.1);}
