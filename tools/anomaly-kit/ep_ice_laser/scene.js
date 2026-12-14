// CASE 116 冰湖里的外星激光声：湖面结冰后，石头砸到冰面或冰层开裂/膨胀时，会传来"piu piu"的科幻激光声（2026.2 美国怀俄明一座水库的视频走红）。
// 原理：薄冰层像一块大板，振动以弯曲波在冰里传播，弯曲波有频散——高频跑得比低频快，远处的人先听到高音、再听到低音，形成下滑的"piu"。
// 《星球大战》爆能枪音效：音效师 Ben Burtt 用锤子敲无线电塔的拉索钢缆录下，同样是频散。
const EP={caseNo:'116',name:'冰湖激光声',sfx:{ghost:[11.2,12.9,14.6],stings:[11.2,12.9,14.6],blips:[17.2,17.9,18.6,26,26.8,27.6,32.2,32.8,33.4,38,38.8],whisper:[9.6,16]}};
// 冰湖：俯视透视（梯形）
function lake(cx,cy,s,a,c=CYAN,crack=0){if(a<=0)return;ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);
  line([[-520,120],[520,120],[360,-120],[-360,-120],[-520,120]],c,4,true,a);ctx.save();ctx.globalAlpha*=a*0.12;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-520,120);ctx.lineTo(520,120);ctx.lineTo(360,-120);ctx.lineTo(-360,-120);ctx.fill();ctx.restore();
  for(let i=1;i<4;i++)line([[-520+i*40,120-i*60],[520-i*40,120-i*60]],c,1,false,a*0.15);
  if(crack>0){const r=rng(5);let x=-200,y=60;const P=[[x,y]];for(let i=0;i<10*crack;i++){x+=40+r()*30;y+=(r()-.5)*40;P.push([x,y]);}line(P,PAPER,2.5,true,a);}
  // 远山与树
  line([[-700,-120],[-500,-260],[-300,-160],[-100,-300],[150,-170],[380,-280],[700,-120]],'rgba(127,232,255,.3)',2,false,a);
  ctx.restore();}
function chirp(x,y,w,h,t,a,c=GREEN,prog=1){if(a<=0)return; // 下滑的频谱线
  const P=[];for(let i=0;i<=40*prog;i++){const q=i/40;P.push([x+q*w,y-h*Math.exp(-q*3.2)+h*0.05]);}line(P,c,6,true,a);}
function packet(x,y,len,freq,amp,c,a){if(a<=0)return;const P=[];for(let i=0;i<=120;i++){const q=i/120;const e=Math.sin(Math.PI*q);P.push([x+q*len,y+Math.sin(q*len/freq*6.28)*amp*e]);}line(P,c,3,true,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'冰湖下的外星枪战',PAPER,215,100,{pop:1});sub(t,.9,T.lab,'深夜，结冰的湖面下传来"piu——piu——"');
    lake(960,700,1,a*seg(t,.3,.9));
    for(const k of [1.4,2.3,3.2])if(t>k&&t<k+.7)waves(960,700,10,GREEN,(t-k)*1.4,a,4,-3.14,0);
    ghost(1500,600,1.1,a*flashA(t,[1.9,2.9,3.7],0.14));stamp('未解之谜',1600,880,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'北美 · 北欧 · 冬天的冰湖',PAPER,215,62);
    lake(560,700,0.72,a*seg(t,4.9,5.4));
    [['湖面刚冻上一层冰',PAPER],['四周一片死寂',CYAN],['冰面下却有"枪声"',RED]].forEach(([s,c],i)=>txt(s,1400,480+i*100,46,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'每到冬天，总有人在结冰的湖边听到这种声音');cap(t,7.5,T.night+.2,'2026 年 2 月，美国怀俄明一座水库的录像就火了');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    lake(960,720,1.1,a,'rgb(150,190,200)',seg(t,12.6,13.4));personStand(960,620,0.8,a*0.9,'rgb(200,210,210)');
    for(const k of [10.6,11.2,12.9,14.6])if(t>k&&t<k+.8)waves(960,700,10,RED,(t-k)*1.4,a,4,-3.14,0);
    if(flashA(t,[11.2,12.9,14.6],0.16)){ghost(380,600,1.8,0.95);ghost(1560,600,1.3,0.6);}
    cap(t,T.night+.3,12.1,'一个人独自走在冰面上……');cap(t,12.2,14.2,'脚下突然传来"piu——"，像有东西在冰下开枪','#d9e6e2');
    cap(t,14.3,T.foil,'声音从四面八方来，却看不到任何人',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'有人往冰面上扔了一块石头',PAPER,215,64);
    lake(560,720,0.7,a);const q=seg(t,16.6,17.4);circ(lerp(200,560,q),lerp(420,700,q)-Math.sin(q*3.14)*120,12,PAPER,3,a,'rgba(233,243,238,.4)');
    if(t>17.4)waves(560,700,10,GREEN,(t-17.4)*0.8,a,4,-3.14,0);
    [['石头一落地',PAPER],['"piu——piu——"',GREEN],['又响了！',RED]].forEach(([s,c],i)=>txt(s,1200,480+i*120,50,c,{f:SANS,w:700,al:'left',a:a*seg(t,17.4+i*.7,17.8+i*.7)}));
    cap(t,T.foil+.4,18.4,'怪声每次都跟着石头落地出现');cap(t,18.5,T.hit,'把它录下来，放进频谱仪……');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'声音是从冰里跑出来的！',RED,215,92,{pop:1,fi:.02});
    rect(360,380,1200,460,CYAN,3,a,'rgba(127,232,255,.03)');txt('频率',330,400,30,DIM,{f:SANS,w:500,al:'right',a});txt('时间 →',1560,880,30,DIM,{f:SANS,w:500,al:'right',a});
    chirp(400,820,1100,420,t,a,GREEN,seg(t,21.3,22.6));
    cap(t,T.hit+.6,23,'频谱上是一条从高往低滑下去的线');cap(t,23.1,T.trace,'高音先到，低音后到——这就是"piu"');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：冰层像一块巨大的鼓皮',PAPER,215,62);
    lake(960,640,0.9,a);const r=(t-25.3)*260;if(t>25.3)for(let k=0;k<3;k++){const rr=r-k*90;if(rr>0)circ(700,660,rr,[RED,WARM,CYAN][k],3,a*clamp(1-rr/900));}
    personStand(1250,700,0.6,a,PAPER);
    cap(t,T.trace+.4,27.6,'石头砸下，整块薄冰像鼓皮一样弯曲、振动');cap(t,27.7,T.reveal,'振动沿着冰面传到远处的人耳朵里');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('高音跑得更快',W/2,330,130,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    const run=seg(t,31.8,35.5);
    packet(240+run*900,560,360,22,40,GREEN,a*seg(t,31.6,32));txt('高频',240+run*900+180,490,34,GREEN,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    packet(240+run*520,740,360,70,50,CYAN,a*seg(t,32,32.4));txt('低频',240+run*520+180,660,34,CYAN,{f:SANS,w:700,a:a*seg(t,32,32.4)});
    line([[1680,480],[1680,820]],PAPER,3,true,a*0.6);txt('耳朵',1680,450,30,PAPER,{f:SANS,w:700,a});
    cap(t,T.reveal+.6,33.9,'在冰里，高频振动比低频振动传得快，这叫"频散"');cap(t,34,T.eye,'一声"砰"被拉开成一串从高到低的"piu——"');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么像科幻电影？',PAPER,215,64);
    line([[300,820],[620,380]],CYAN,4,true,a);line([[620,380],[620,820]],CYAN,3,true,a*0.6);line([[620,380],[940,820]],CYAN,3,true,a*seg(t,37.6,38));
    txt('无线电塔的钢缆',620,870,34,PAPER,{f:SANS,w:700,a});
    [['《星球大战》爆能枪',GREEN],['音效师用锤子敲钢缆',PAPER],['同一个物理原理',RED]].forEach(([s,c],i)=>txt(s,1100,470+i*110,46,c,{f:SANS,w:700,al:'left',a:a*seg(t,37.8+i*.7,38.2+i*.7)}));
    cap(t,T.eye+.4,39.9,'电影里的激光枪声，就是敲钢缆录下来的');cap(t,40,T.off,'我们早就把"频散"当成了外星武器的声音');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'冰冻厚了，枪声就停了',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    lake(960,720,1,a,WARM);
    cap(t,T.off+.4,T.end,'薄而平整的新冰最容易"唱歌"，冰厚了、有雪就安静了');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"外星枪声"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是冰在说话',760,560,100,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：冰层弯曲波频散（Live Science、NPR 科普报道）· 爆能枪音效来自 Ben Burtt 敲击塔架钢缆',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过最诡异的声音？评论区报案',GREEN);}
}
function coverScene(){lake(1380,760,0.85,1);waves(1380,740,10,GREEN,0.4,1,4,-3.14,0);personStand(1380,690,0.6,0.9);ghost(1780,600,1,0.5);
  txt('冰湖下传来激光枪声',600,330,92,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('是谁在冰下开枪？',600,490,92,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('piu~',420,740,-1,0,GREEN,80,-0.1);}
