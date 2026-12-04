// CASE 090 南极死亡冰柱 brinicle：2011 年 BBC《冰冻星球》(Frozen Planet) 摄影师 Hugh Miller、Doug Anderson 在南极罗斯群岛小剃刀背岛（Little Razorback Island）冰下首次拍到形成过程；
// 海冰结冰时排出盐分 → 高盐卤水更冷更重下沉 → 接触约 -1.9°C 的海水把外圈冻成空心冰管；到海底后沿地面蔓延，冻住海星海胆；整段约五六个小时
const EP={caseNo:'090',name:'南极死亡冰柱',sfx:{ghost:[11.6,13.4,14.7],stings:[12.4],blips:[22.4,26,27.6,32.2,33.4,38.2,39],whisper:[10,16]}};
function iceTop(a,c=CYAN,y=400,x0=200,x1=1720){if(a<=0)return;const pts=[];const r=rng(5);for(let x=x0;x<=x1;x+=40)pts.push([x,y+r()*26]);line(pts,c,4,true,a);line([[x0,y-60],[x1,y-60]],c,2,true,a*0.6);
  ctx.save();ctx.globalAlpha*=a*0.12;ctx.fillStyle=c;ctx.fillRect(x0,y-60,x1-x0,66);ctx.restore();}
function seaFloor(a,c=CYAN,y=840,x0=200){if(a<=0)return;const pts=[];for(let x=x0;x<=1720;x+=20)pts.push([x,y+Math.sin(x*0.013)*10]);line(pts,c,3,true,a);}
function starfish(x,y,s,a,c=WARM){if(a<=0)return;const pts=[];for(let k=0;k<=10;k++){const g=k/10*6.2832-1.57,r=(k%2?14:40)*s;pts.push([x+Math.cos(g)*r,y+Math.sin(g)*r*0.55]);}line(pts,c,3,true,a);}
function urchin(x,y,s,a,c=WARM){if(a<=0)return;circ(x,y,16*s,c,3,a);for(let k=0;k<12;k++){const g=k/12*6.2832;line([[x+Math.cos(g)*16*s,y+Math.sin(g)*16*s],[x+Math.cos(g)*34*s,y+Math.sin(g)*34*s]],c,2,true,a);}}
// 冰管：从 y0 往下长 len，hollow=剖面，flow=里面流动的卤水
function tube(x,y0,len,w,a,c=CYAN,t=0,hollow=0){if(a<=0||len<=0)return;const L=[],R=[];for(let k=0;k<=20;k++){const u=k/20,yy=y0+u*len,ww=w*(1-u*0.35)+Math.sin(u*20+x)*4;L.push([x-ww,yy]);R.push([x+ww,yy]);}
  line(L,c,4,true,a);line(R,c,4,true,a);line([[x-w*0.65,y0+len],[x+w*0.65,y0+len]],c,3,true,a*0.8);
  ctx.save();ctx.globalAlpha*=a*0.15;ctx.fillStyle=c;ctx.beginPath();L.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));R.slice().reverse().forEach(p=>ctx.lineTo(...p));ctx.fill();ctx.restore();
  if(hollow>0){for(let k=0;k<14;k++){const q=((t*0.6)+k/14)%1;const yy=y0+q*len;glowDot(x+Math.sin(k*2.3)*w*0.3,yy,10,'rgba(255,207,122,.9)',a*hollow);}}}
function iceWeb(x,y,p,a,c=CYAN){if(a<=0||p<=0)return;for(const s of [-1,1]){const pts=[];for(let k=0;k<=24;k++){const u=k/24*p;pts.push([x+s*u*620,y+Math.sin(u*30)*6]);}line(pts,c,4,true,a);
  for(let k=1;k<6;k++){const u=k/6;if(u<p)line([[x+s*u*620,y],[x+s*u*620+s*20,y-30-12*Math.sin(k)]],c,2,true,a*0.8);}}}
function thermo(x,y,a,lvl,label,c=CYAN){if(a<=0)return;rect(x-16,y-160,32,220,c,3,a);circ(x,y+90,30,c,3,a,'rgba(127,232,255,.15)');ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=c;ctx.fillRect(x-8,y+60-200*lvl,16,200*lvl);ctx.restore();
  txt(label,x+60,y-40,52,c,{f:MONO,al:'left',a,glow:'rgba(127,232,255,.5)'});}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'海底伸出一根"死亡手指"',PAPER,215,90,{pop:1});sub(t,.9,T.lab,'它碰到的一切，都会被冻死');
    iceTop(a*seg(t,.2,.6));tube(960,400,380*eOut(seg(t,.4,3.2)),36,a,CYAN);seaFloor(a*seg(t,.3,.7));
    [[620,820,0],[760,826,1],[1180,822,0],[1340,826,1]].forEach(([x,y,u])=>u?urchin(x,y,0.9,a*0.8):starfish(x,y,1,a*0.8));
    stamp('未解之谜',1600,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'南极 · 罗斯海 · 海冰之下',PAPER,215,64);
    iceTop(a);seaFloor(a);personStand(560,600,0.6,a*seg(t,4.9,5.3),PAPER);line([[540,520],[500,500]],CYAN,3,true,a*seg(t,5,5.4));
    txt('-40°C',1560,330,40,CYAN,{f:MONO,a:a*seg(t,5.6,6),al:'center'});
    tube(1100,400,260*eOut(seg(t,7.2,10)),34,a,CYAN);
    [[820,820,0],[1300,826,1],[1460,822,0]].forEach(([x,y,u])=>u?urchin(x,y,0.9,a*0.8):starfish(x,y,1,a*0.8));
    cap(t,T.lab+.4,7.2,'2011 年，BBC 摄影师潜到南极海冰下面拍摄');cap(t,7.3,T.night+.2,'他们看到一根冰柱，正一点点往海底伸下来');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(160,190,195)';
    iceTop(a*0.8,gr);seaFloor(a*0.8,gr);const L=260+180*eOut(seg(t,10,12.6));tube(1000,400,Math.min(L,440),34,a*0.9,gr);
    iceWeb(1000,840,seg(t,12.6,15.6),a*0.9,gr);
    [[820,820,0],[700,826,1],[1240,822,0],[1420,826,1]].forEach(([x,y,u],i)=>{const hit=Math.abs(x-1000)/620<seg(t,12.6,15.6);const c=hit?'rgb(150,220,255)':WARM;u?urchin(x,y,0.9,a*0.8,c):starfish(x,y,1,a*0.8,c);});
    const g=flashA(t,[11.6,13.4,14.7],0.15);if(g)ghost(1000,600,1.6,0.85);
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.5,'冰柱一路往下爬，像一根伸向海底的手指');cap(t,12.6,15.1,'碰到海底后，它开始沿着地面四处蔓延','#d9e6e2');
    cap(t,15.2,T.foil,'被它扫过的海星、海胆，全被冻在原地',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'海水明明没结冰，它从哪来的严寒？',PAPER,215,68);
    iceTop(a*0.7);seaFloor(a*0.7);tube(760,400,440,34,a*0.8);
    thermo(1300,620,a*seg(t,16.4,16.8),0.5,'海水 约 -1.9°C');
    cap(t,T.foil+.4,18.4,'可周围的海水是液体，温度只有约 -1.9°C');cap(t,18.5,T.hit,'这根冰柱，到底从哪带来了更低的温度？');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'冰柱是空心的！',RED,215,100,{pop:1,fi:.02});
    tube(640,400,440,70,a*seg(t,21.1,21.4),CYAN,t,seg(t,21.6,22.2));
    txt('里面在流',1300,520,96,GREEN,{a:a*seg(t,22.4,22.8),glow:'rgba(109,255,192,.6)'});txt('一股更冷、更咸的水',1300,660,48,WARM,{f:SANS,w:700,a:a*seg(t,22.8,23.2)});
    cap(t,T.hit+.6,23.3,'剖开一看：这根冰柱是一根空心冰管');cap(t,23.4,T.trace,'管子里，有一股又冷又咸的水在往下流');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：海水结冰时，盐去哪了？',PAPER,215,64);
    rect(360,400,1200,140,CYAN,3,a*seg(t,25.3,25.6),'rgba(127,232,255,.08)');txt('海冰',460,470,44,CYAN,{f:SANS,w:700,a:a*seg(t,25.4,25.8)});
    const r=rng(9);for(let k=0;k<26;k++){const x=600+r()*900,y0=430+r()*90,q=seg(t,26+k*0.04,27.6+k*0.04);glowDot(x,y0+q*(560-y0)+eOut(seg(t,27.6,29.5))*r()*280,12,'rgba(255,207,122,.95)',a*seg(t,25.8,26.2));}
    txt('盐被挤出来',1120,620,44,WARM,{f:SANS,w:700,a:a*seg(t,26.4,26.8)});
    line([[1560,640],[1560,820]],WARM,4,true,a*seg(t,27.6,28));line([[1540,795],[1560,820],[1580,795]],WARM,4,true,a*seg(t,27.6,28));txt('又冷又重 → 下沉',1560,860,40,WARM,{f:SANS,w:700,a:a*seg(t,27.8,28.2)});
    cap(t,T.trace+.4,27.5,'海水结冰时，会把盐分从冰里挤出去');cap(t,27.6,T.reveal,'剩下的高盐卤水又冷又重，从冰缝里往下沉');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('盐越多',560,420,120,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('冰点越低',560,570,120,RED,{a:a*seg(t,31.3,31.6),glow:'rgba(255,60,60,.8)',blur:50});
    txt('卤水 ＜ -1.9°C 还不结冰',560,720,44,PAPER,{f:SANS,w:700,a:a*seg(t,32,32.4)});
    tube(1400,380,420,60,a*seg(t,32.2,32.6),CYAN,t,1);
    for(const s of [-1,1])for(let k=0;k<5;k++){const y=440+k*80;line([[1400+s*110,y],[1400+s*72,y]],CYAN,3,true,a*seg(t,33.2+k*.1,33.5+k*.1));}
    txt('碰到就冻成冰壁',1400,860,40,CYAN,{f:SANS,w:700,a:a*seg(t,33.4,33.8)});
    cap(t,T.reveal+.6,34.2,'卤水比海水的冰点还冷，一碰到海水就把它冻住');cap(t,34.3,T.eye,'冰壁围着下沉的卤水长，就成了一根往下长的冰管');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么海星逃不掉？',PAPER,215,64);
    seaFloor(a);tube(960,380,460,34,a);iceWeb(960,840,seg(t,37.3,40.5),a);
    [[620,820,0],[1300,826,1]].forEach(([x,y,u])=>{const hit=Math.abs(x-960)/620<seg(t,37.3,40.5);const c=hit?'rgb(150,220,255)':WARM;u?urchin(x,y,0.9,a,c):starfish(x,y,1,a,c);});
    txt('约 5–6 小时',1500,480,64,GREEN,{f:MONO,a:a*seg(t,38.2,38.6),glow:'rgba(109,255,192,.6)'});
    cap(t,T.eye+.4,39.9,'卤水到海底后沿着地面流开，冰网跟着蔓延');cap(t,40,T.off,'海星、海胆爬得太慢，来不及逃就被冻住');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'卤水一停，冰柱就停',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    seaFloor(a,WARM);tube(960,400,300,34,a*0.6,CYAN);starfish(760,820,1.2,a,WARM);urchin(1160,820,1,a,WARM);
    cap(t,T.off+.4,T.end,'它只在海面持续结冰、卤水不断下沉时才会出现');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"死亡手指"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是一股往下沉的咸冷水',760,560,84,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：BBC《冰冻星球》2011 · 摄影 Hugh Miller / Doug Anderson · 南极小剃刀背岛',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你还见过哪些诡异的自然现象？评论区报案',GREEN);}
}
function coverScene(){iceTop(1,CYAN,320,1060,1780);tube(1400,320,500,50,1,CYAN,3,1);seaFloor(1,CYAN,840,1000);iceWeb(1400,840,0.5,1);starfish(1100,820,1.3,1,'rgb(150,220,255)');urchin(1700,820,1.1,1,WARM);
  txt('海底伸出',560,330,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('死亡手指？',560,480,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('-1.9°C',440,720,-1,0,GREEN,64,-0.1);}
