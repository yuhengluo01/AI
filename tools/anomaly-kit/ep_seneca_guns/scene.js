// CASE 107 天空巨响 / 塞尼卡枪声：晴天无雷无爆炸却传来炮声般闷响；名字来自美国纽约塞尼卡湖，也用于北卡、南卡、弗吉尼亚沿海；世界多地有类似记录（孟加拉“巴里萨尔枪声”、比利时/荷兰 mistpouffers、意大利 brontidi）；
// USGS：小而浅的地震能把高频振动传到地表变成声音，有时没有震感；其他可能：霜冻地震、建筑热胀冷缩、雷声、风暴浪、流星、音爆、爆破；2020 AGU 北卡研究：部分与小地震对应；很多至今没有定论
const EP={caseNo:'107',name:'晴天里的炮声',sfx:{ghost:[11.2,12.9,14.4],stings:[11.0,12.7,14.2],blips:[22.4,23.2,26.0,26.8,27.6,28.4,32.4,33.6,38,38.8,39.6],whisper:[9.6,16]}};
function house(x,y,s,a,c=CYAN,shake=0,t=0){if(a<=0)return;ctx.save();ctx.translate(x+Math.sin(t*60)*shake,y);ctx.scale(s,s);
  line([[-160,0],[-160,-160],[160,-160],[160,0],[-160,0]],c,3.5,true,a);line([[-190,-150],[0,-280],[190,-150]],c,3.5,true,a);
  for(const wx of [-90,60]){rect(wx-35,-120,70,60,c,2.5,a);if(shake>0)line([[wx-35,-120],[wx+35,-60]],c,1.5,false,a*0.6*clamp(shake/6));}rect(-30,-80,50,80,c,2.5,a);ctx.restore();}
function lake(a,y=820,c=CYAN,t=0){for(let k=0;k<4;k++){const pts=[];for(let x=120;x<=1800;x+=20)pts.push([x,y+k*22+Math.sin(x*0.02+t*1.2+k)*4]);line(pts,c,2,true,a*(0.7-k*0.15));}}
function boom(x,y,t,t0,a,col=RED,R=360){const p=seg(t,t0,t0+0.8);if(p<=0||p>=1)return;for(let k=0;k<3;k++){const q=clamp(p*1.4-k*0.2);if(q<=0)continue;circ(x,y,40+q*R,col,4-k,a*(1-q));}}
function quake(x,y,a,t,k=1){const pts=[];for(let i=0;i<=60;i++){const xx=x+i*10;pts.push([xx,y+Math.sin(i*1.7+t*20)*k*(i%5==0?28:6)]);}line(pts,GREEN,2.5,true,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'晴天里的炮声',PAPER,215,100,{pop:1});sub(t,.9,T.lab,'万里无云，却传来震碎玻璃的巨响');
    lake(a*0.6,840,CYAN,t);house(960,800,1,a*seg(t,.6,1),CYAN,t>1.6&&t<2.4?6:0,t);boom(960,620,t,1.6,a,RED,240);
    txt('轰——',1320,520,70,RED,{f:SANS,w:900,a:a*win(t,1.6,2.8,.05,.4)});stamp('未解之谜',1640,920,2.7,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'美国 · 塞尼卡湖 · 东海岸',PAPER,215,64);
    lake(a*0.7,820,CYAN,t);txt('Seneca Lake',520,760,36,GREEN,{f:MONO,a:a*seg(t,5,5.4)});
    [['当地人叫它「塞尼卡枪声」',PAPER],['孟加拉 · 比利时 · 意大利…',WARM],['世界各地都有人听到',RED]].forEach(([s,c],i)=>txt(s,1400,450+i*90,44,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'美国纽约塞尼卡湖边，居民常听到闷雷般的炮声');cap(t,7.5,T.night+.2,'后来，全世界很多地方都有了同样的怪响');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    let sh=0;for(const k of [11.0,12.7,14.2])if(t>=k&&t<k+0.6)sh=8*(1-(t-k)/0.6);
    house(960,820,1.4,a*0.8,gr,sh,t);for(const k of [11.0,12.7,14.2])boom(960,580,t,k,a*0.8,RED,300);
    if(flashA(t,[11.2,12.9,14.4],0.15)){ghost(1500,620,1.9,0.9);ghost(420,620,1.2,0.6);}
    cap(t,T.night+.3,12.2,'深夜，窗户突然嗡嗡震动，墙上的画掉下来');cap(t,12.3,14.1,'没有闪电，没有爆炸，天上也没有飞机','#d9e6e2');
    cap(t,14.2,T.foil,'有人说：是幽灵战舰在海上开炮',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'声音从哪来？没人说得清',PAPER,215,70);
    [['听不出方向',PAPER],['看不到任何东西',WARM],['几百年来一直都有',RED]].forEach(([s,c],i)=>{const ca=a*seg(t,16.4+i*.7,16.8+i*.7);txt('?',420,450+i*130,70,c,{f:MONO,a:ca});txt(s,500,450+i*130,48,c,{f:SANS,w:700,al:'left',a:ca});});
    for(const k of [17.2,18.6,19.8])boom(1450,600,t,k,a*0.7,PAPER);
    cap(t,T.foil+.4,18.4,'闷响好像从四面八方传来，找不到方向');cap(t,18.5,T.hit,'它就这样在世界各地响了几百年');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'地震仪抓到了它！',RED,215,96,{pop:1,fi:.02});
    const ca=a*seg(t,21.05,21.3);rect(360,400,1200,360,CYAN,3,ca,'rgba(127,232,255,.04)');
    const pts=[];for(let x=380;x<1540;x+=4){const u=(x-380)/1160;const ev=Math.exp(-Math.pow((u-0.55)*14,2));pts.push([x,580+Math.sin(x*0.9)*(3+ev*130)*seg(t,21.2,21.6+u)]);}line(pts,GREEN,2,true,ca);
    line([[1018,410],[1018,750]],RED,3,true,a*seg(t,22.4,22.7));txt('巨响时刻',1018,800,36,RED,{f:SANS,w:900,a:a*seg(t,22.4,22.8)});
    cap(t,T.hit+.6,23,'在一些地方，巨响和微小的浅层地震同时发生');cap(t,23.1,T.trace,'震级小到几乎没人感觉到摇晃');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：嫌疑名单',PAPER,215,64);
    [['浅层小地震',GREEN,25.6],['霜冻地震',CYAN,26.3],['音爆 · 爆破',WARM,27.0],['远处雷声 · 风暴浪',PAPER,27.7],['流星空爆',RED,28.4]].forEach(([s,c,t0],i)=>{const ca=a*seg(t,t0,t0+.3);const x=i<3?560:1360,y=i<3?440+i*130:470+(i-3)*150;
      rect(x-280,y-48,560,96,c,3,ca,'rgba(127,232,255,.04)');txt(s,x,y,44,c,{f:SANS,w:700,a:ca});});
    cap(t,T.trace+.4,27.3,'科学家列出一长串嫌疑：地震、冻土、音爆…');cap(t,27.4,T.reveal,'不同地方的巨响，可能是不同的"凶手"');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('地震也会响',600,420,140,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('浅震 → 高频振动 → 钻出地面变成声音',600,580,40,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    const ca=a*seg(t,32.2,32.6);line([[1100,690],[1800,690]],CYAN,3,true,ca);txt('地表',1760,670,30,CYAN,{f:SANS,w:700,a:ca});circ(1450,800,14,RED,3,ca,'rgba(255,60,60,.6)');txt('浅源',1530,800,30,RED,{f:SANS,w:700,a:ca});
    for(let k=0;k<4;k++){const q=((t-32.4)*0.8+k/4)%1;if(t>32.4)circ(1450,800,20+q*95,GREEN,2,a*(1-q)*0.7);}
    waves(1450,700,10,WARM,t,a*seg(t,33.4,33.8),4,-2.6,-0.5);txt('轰',1450,470,60,WARM,{f:SANS,w:900,a:a*seg(t,33.6,34)});
    cap(t,T.reveal+.6,33.9,'美国地质调查局：小而浅的地震会发出巨响');cap(t,34,T.eye,'有时只听到声音，却感觉不到摇晃');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么听着像"鬼"？',PAPER,215,64);
    [['低沉的声音','很难判断方向',440,37.4,CYAN],['窗户共振','嗡嗡响、像有东西撞',960,38.2,RED],['看不见源头','大脑自己补故事',1480,39,WARM]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,44,c,{a:ca});txt(s,x,570,30,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.eye+.4,39.9,'低沉的轰响很难听出方向，窗户还会跟着共振');cap(t,40,T.off,'看不到源头，大脑就会自己补上一个鬼故事');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'找到源头，"炮声"不再可怕',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    lake(a*0.6,840,WARM,t);house(960,800,1,a,WARM,0,t);
    txt('但仍有很多巨响，至今没有公认解释',W/2,320,36,WARM,{f:SANS,w:700,a:a*seg(t,42.8,43.2)});
    cap(t,T.off+.4,T.end,'能对上地震或音爆的巨响，就不再神秘');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"天空炮声"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('来自你脚下的大地',760,560,92,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：USGS《Earthquake Booms, Seneca Guns, and Other Sounds》· 2020 AGU 北卡塞尼卡枪声研究 · 部分案例仍无定论',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过晴天里的怪响吗？评论区报案',GREEN);}
}
function coverScene(){lake(0.6,860,CYAN,0);house(1420,820,1.2,1,CYAN,4,0.3);boom(1420,560,1.5,1.2,1);boom(1420,560,1.8,1.2,0.7,WARM);ghost(1760,660,1.1,0.4);
  txt('晴天传来炮声？',560,330,100,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('凶手在你脚下',560,490,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('BOOM',420,740,-1,0,GREEN,80,-0.1);}
