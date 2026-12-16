// CASE 125 亚马孙沸腾之河：秘鲁瓦努科大区 Puerto Inca 省的 Shanay-timpishka（意为"被太阳的热煮沸"），帕奇特阿河支流。
// 全长约 9 公里，下游约 6.3 公里是热水段，最宽约 30 米；河段平均最高接近 95°C，一处热泉测到 99.1°C；源头约 27°C。
// 地热科学家 Andrés Ruzo 小时候听祖父讲过这条河，后来实地考察；附近没有已知活火山。主流解释：雨水沿深部断层下渗、被地温梯度加热，再沿断层涌出（Ruzo《The Boiling River》2016）。
const EP={caseNo:'125',name:'沸腾之河',sfx:{ghost:[11,12.5,14,15.2],stings:[12.5,15.2],blips:[17.4,18,18.6,19.2,25.8,26.4,27,32.2,32.8,33.4,38.4,39],whisper:[9.6,16.2]}};
function river(y0,a,t,hot=1,c=CYAN){if(a<=0)return;
  for(let k=0;k<5;k++){const pts=[];for(let x=100;x<=1820;x+=20)pts.push([x,y0+k*34+Math.sin(x*0.012+t*(1.4+k*0.3)+k)*6*(0.4+hot)]);line(pts,c,k==0||k==4?3:1.8,true,a*(k==0||k==4?1:0.45));}
  if(hot>0){const r=rng(5);for(let i=0;i<40;i++){const x=120+r()*1680,ph=r();const q=(t*0.8+ph)%1;const yy=y0+20+r()*100;circ(x,yy-q*8,3+q*7,c,2,a*hot*(1-q)*0.8);}}}
function steam(x,y,a,t,s=1){if(a<=0)return;for(let i=0;i<5;i++){const q=((t*0.25)+i/5)%1;ctx.save();ctx.globalAlpha=a*(1-q)*0.4;ctx.filter='blur(14px)';ctx.fillStyle='rgb(200,220,220)';ctx.beginPath();ctx.ellipse(x+Math.sin(t+i)*30*s,y-q*260*s,(40+q*70)*s,(26+q*40)*s,0,0,6.28);ctx.fill();ctx.restore();}}
function jungle(a){if(a<=0)return;const r=rng(3);for(let i=0;i<14;i++){const x=110+i*130+r()*40,h=70+r()*80;line([[x,610],[x,610-h]],GREEN,3,true,a*0.6);circ(x,610-h,30+r()*30,GREEN,2,a*0.5);}}
function thermo(x,y,a,v,c=CYAN){if(a<=0)return;rect(x-16,y-260,32,260,c,3,a);circ(x,y+20,28,c,3,a,'rgba(255,80,60,.35)');ctx.save();ctx.globalAlpha=a;ctx.fillStyle=v>0.7?RED:c;ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=16;ctx.fillRect(x-9,y-260*v,18,260*v);ctx.restore();}
function volcano(x,y,a,s=1){line([[x-150*s,y],[x-30*s,y-170*s],[x+30*s,y-170*s],[x+150*s,y]],WARM,3,true,a);glowDot(x,y-180*s,60*s,'rgba(255,120,60,.4)',a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'亚马孙沸腾之河事件',PAPER,215,96,{pop:1});sub(t,.9,T.lab,'传说：掉进这条河的东西，会被活活煮熟');
    river(640,a*seg(t,.3,.8),t,1);for(let i=0;i<5;i++)steam(300+i*330,640,a,t+i);ghost(1300,560,1.1,a*(0.2+0.7*flashA(t,[1.8,2.7,3.6],0.15)));stamp('未解之谜',1600,900,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'秘鲁 · 亚马孙雨林深处',PAPER,215,64);jungle(a*0.8);river(650,a,t,0.6);
    [['当地名字：Shanay-timpishka',PAPER],['意为"被太阳的热煮沸"',WARM]].forEach(([s,c],i)=>txt(s,W/2,320+i*70,42,c,{f:SANS,w:700,a:a*seg(t,5.4+i*.6,5.8+i*.6)}));
    cap(t,T.lab+.4,7.4,'地热学家 Andrés Ruzo 小时候听祖父讲过它');cap(t,7.5,T.night+.2,'所有人都说，那只是个传说');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    river(700,a,t,1.3);for(let i=0;i<6;i++)steam(240+i*290,700,a*1.3,t*1.3+i,1.2);
    const fall=seg(t,12.3,12.9);if(fall>0&&fall<1)circ(980,400+fall*300,10,PAPER,3,a);if(t>12.9&&t<13.8)waves(980,720,10,CYAN,t*2,a*(1-seg(t,12.9,13.8)),3,Math.PI,2*Math.PI);
    if(flashA(t,[11,12.5,14,15.2],0.16)){ghost(560,560,1.3,0.85);ghost(1400,540,1.1,0.6);}
    cap(t,T.night+.3,12.1,'雨林深夜，河面雾气翻滚，咕嘟作响');cap(t,12.2,14.4,'有个小东西掉进了河里……','#d9e6e2');
    cap(t,14.5,T.foil,'它再也没有游上来',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'Ruzo 把温度计伸进河里',PAPER,215,70);river(760,a,t,0.8);thermo(W/2,660,a,lerp(0.15,0.85,eInOut(seg(t,17,20.5))));
    txt(Math.round(lerp(27,95,eInOut(seg(t,17,20.5))))+'°C',1220,520,90,PAPER,{f:MONO,a:a*seg(t,16.8,17.2)});
    cap(t,T.foil+.4,18.4,'长大后，他真的找到了这条河');cap(t,18.5,T.hit,'读数一路往上冲……');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'这条河真的在"沸腾"！',RED,215,100,{pop:1,fi:.02});
    txt('约 95°C',W/2,540,200,RED,{f:MONO,a,glow:'rgba(255,60,60,.7)',blur:40});
    txt('一处热泉测到 99.1°C · 热水段长约 6.3 公里',W/2,710,44,PAPER,{f:SANS,w:700,a:a*seg(t,21.8,22.2)});
    cap(t,T.hit+.6,23,'这样的水温，掉进去的小动物很快就会被烫死');cap(t,23.1,T.trace,'可这里是雨林，哪来这么多热水？');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：热量从哪来？',PAPER,215,64);
    volcano(420,680,a*seg(t,25.5,26));txt('活火山？',420,740,40,WARM,{f:SANS,w:700,a:a*seg(t,25.8,26.2)});
    line([[600,560],[1300,560]],DIM,3,false,a*seg(t,26.2,26.8));txt('✕ 附近没有已知活火山',950,510,40,RED,{f:SANS,w:700,a:a*seg(t,26.8,27.2)});
    river(790,a*0.8,t,0.6);thermo(1560,700,a*seg(t,25.6,26),0.85);
    cap(t,T.trace+.4,27.6,'Ruzo 沿河测温、取水样、查地质图');cap(t,27.7,T.reveal,'热源不在天上，也不在火山里');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('地热 + 断层',W/2,330,120,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    const b=a*seg(t,31.6,32);line([[200,480],[1720,480]],CYAN,3,true,b);
    line([[760,480],[820,620],[800,760],[860,880]],PAPER,3,true,b);line([[1120,480],[1080,620],[1130,760],[1080,880]],PAPER,3,true,b);
    for(let i=0;i<5;i++){const q=((t*0.6)+i/5)%1;circ(lerp(780,840,q),lerp(500,860,q),7,CYAN,2,b);circ(lerp(1080,1110,q),lerp(860,500,q),7,RED,2,b);}
    glowDot(960,900,320,'rgba(255,90,50,.45)',b);txt('深处更热',960,860,36,WARM,{f:SANS,w:700,a:b});
    txt('雨水下渗 ↓',560,600,38,CYAN,{f:SANS,w:700,a:b});txt('↑ 热水涌出',1380,600,38,RED,{f:SANS,w:700,a:b});txt('（主流解释）',1600,420,32,PAPER,{f:SANS,w:700,a:b});
    cap(t,T.reveal+.6,33.9,'雨水顺着深深的断层渗到地下');cap(t,34,T.eye,'被地热加热后，再沿断层涌回地表，汇进河里');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么不靠火山也能这么烫？',PAPER,215,64);
    for(let i=0;i<5;i++){const y=420+i*95;const ca=a*seg(t,37.4+i*.3,37.8+i*.3);rect(560,y,800,80,i>2?RED:CYAN,2,ca,`rgba(255,${200-i*40},${200-i*40},${0.04+i*0.05})`);txt('深 '+i*1+' 公里',700,y+40,34,PAPER,{f:SANS,w:700,a:ca});}
    txt('越往下越热',1640,600,48,WARM,{f:SANS,w:700,a:a*seg(t,38.6,39)});
    cap(t,T.eye+.4,39.9,'地球内部本来就热，越往深处温度越高');cap(t,40,T.off,'断层把深处的热水直接"抽"了上来');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'往上游走，河水就凉了',PAPER,215,72);glowDot(W/2,640,600,'rgba(255,200,120,.25)',a);jungle(a);river(650,a,t,0,WARM);
    txt('源头约 27°C',W/2,860,56,WARM,{f:MONO,a});
    cap(t,T.off+.4,T.end,'离开热水段，它就是一条普通的雨林小河');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"地狱之河"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是地球在下面烧水',760,560,88,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Andrés Ruzo《The Boiling River》2016 · 秘鲁 Shanay-timpishka · 断层地热为主流解释',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你见过最离谱的自然奇观吗？评论区报案',GREEN);}
}
function coverScene(){river(820,1,2,1.3);for(let i=0;i<5;i++)steam(1080+i*170,820,1,2+i,1.1);ghost(1450,600,1,0.6);
  txt('雨林里有条河',560,330,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('能把动物煮熟',560,490,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('95°C',420,670,-1,0,GREEN,80,-0.1);}
