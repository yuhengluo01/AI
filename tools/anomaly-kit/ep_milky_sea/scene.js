// CASE 095 牛奶海 / 幽灵白海：水手几百年来记载夜里整片海发出乳白光（凡尔纳《海底两万里》也写过）；1995.1.25 商船 S.S. Lima 在索马里外海驶入白光海，约 6 小时才驶出；
// Miller, Haddock, Elvidge & Lee 2005 PNAS 用美国军方气象卫星 DMSP 夜间数据找到光斑：约 1.5 万 km²、长超 160 km，1 月 25/26/27 连续三晚可见，保守估算约 4×10^22 个细菌；
// 一种解释：哈维氏弧菌等发光细菌随藻类大量繁殖，数量够多时（群体感应）持续发光，可亮数天到数周（NASA Earth Observatory / UCSB）
const EP={caseNo:'095',name:'幽灵白海',sfx:{ghost:[11.6,13.6,14.8],stings:[12.4],blips:[22.6,26.2,27.8,32,33.4,38,38.8,39.6],whisper:[9.6,16]}};
function ship(x,y,s,a,c=CYAN,lit=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-200,0],[-170,50],[180,50],[220,0],[-200,0]],c,4,true,a);line([[-120,0],[-120,-60],[60,-60],[60,0]],c,3.5,true,a);
  line([[-60,-60],[-60,-130],[-20,-130],[-20,-60]],c,3.5,true,a);for(let i=0;i<4;i++)rect(-105+i*40,-45,22,22,WARM,2,a,`rgba(255,207,122,${0.15+0.5*lit})`);ctx.restore();}
function sea(y0,a,t,glow=0,c=CYAN,x0=120,x1=1800){if(a<=0)return;
  if(glow>0){ctx.save();ctx.globalAlpha*=a*glow;const g=ctx.createLinearGradient(0,y0-10,0,y0+300);g.addColorStop(0,'rgba(230,250,255,.75)');g.addColorStop(1,'rgba(180,230,240,.12)');ctx.fillStyle=g;ctx.shadowColor='#e9faff';ctx.shadowBlur=60;ctx.fillRect(x0,y0,x1-x0,300);ctx.restore();}
  for(let k=0;k<6;k++){const pts=[];const yy=y0+k*48;for(let x=x0;x<=x1;x+=20)pts.push([x,yy+Math.sin(x*0.012+t*1.4+k)*6]);line(pts,glow>0.3?PAPER:c,2.5,true,a*(0.9-k*0.12));}}
function satMap(cx,cy,a,t,p=1,track=0){if(a<=0)return;
  rect(cx-420,cy-250,840,500,GREEN,2,a,'rgba(5,20,18,.6)');
  line([[cx-420,cy-120],[cx-330,cy-160],[cx-260,cy-240]],CYAN,3,true,a*0.8);txt('非洲之角',cx-340,cy-60,28,DIM,{f:SANS,w:500,a});
  ctx.save();ctx.globalAlpha*=a*p;ctx.translate(cx+60,cy+20);ctx.rotate(-0.25);const g=ctx.createRadialGradient(0,0,10,0,0,240);g.addColorStop(0,'rgba(235,255,250,.85)');g.addColorStop(1,'rgba(235,255,250,0)');
  ctx.fillStyle=g;ctx.scale(1.7,0.6);ctx.beginPath();ctx.arc(0,0,180,0,6.28);ctx.fill();ctx.restore();
  if(track>0){const P=[[cx-380,cy+180],[cx-120,cy+60],[cx+260,cy-90],[cx+400,cy-150]];const n=track*3;const pts=[P[0]];for(let i=1;i<=3;i++){if(n>=i)pts.push(P[i]);else if(n>i-1){const u=n-i+1;pts.push([lerp(P[i-1][0],P[i][0],u),lerp(P[i-1][1],P[i][1],u)]);break;}}
    line(pts,WARM,4,true,a);if(track>0.3)circ(cx-120,cy+60,12,RED,3,a);if(track>0.75)circ(cx+260,cy-90,12,RED,3,a);}}
function bact(x,y,s,a,c=GREEN,lit=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;
  if(lit>0){ctx.save();ctx.globalAlpha*=lit;glowDot(0,0,60,'rgba(150,255,220,.6)');ctx.restore();}
  ctx.strokeStyle=c;ctx.lineWidth=3;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.beginPath();ctx.moveTo(-26,-10);ctx.quadraticCurveTo(0,-26,26,-10);ctx.arc(26,0,10,-1.57,1.57);ctx.quadraticCurveTo(0,26,-26,10);ctx.arc(-26,0,10,1.57,4.71);ctx.stroke();
  ctx.beginPath();ctx.moveTo(36,0);ctx.bezierCurveTo(50,-12,60,12,74,0);ctx.stroke();ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'深夜的海，突然变成一片白',PAPER,215,88,{pop:1});sub(t,.9,T.lab,'水手说：像开进了一片雪原');
    sea(600,a*seg(t,.3,.8),t,seg(t,1.2,2.6));ship(960,560,1,a*seg(t,.4,.8),CYAN,1);
    stamp('深夜怪事',1600,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'印度洋 · 索马里外海 · 1995',PAPER,215,64);
    sea(660,a,t,0);ship(760,620,1.1,a*seg(t,4.8,5.3),CYAN,0.6);
    txt('《海底两万里》',1420,470,40,WARM,{f:SANS,w:700,a:a*seg(t,6,6.4)});txt('也写过“牛奶海”',1420,530,34,DIM,{f:SANS,w:500,a:a*seg(t,6.2,6.6)});
    cap(t,T.lab+.4,7.2,'几百年来，水手之间一直流传一种怪事');cap(t,7.3,T.night+.2,'夜里整片海会发出乳白色的光，一直铺到天边');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    const gl=seg(t,11,13.5)*(0.85+0.15*Math.sin(t*2));sea(640,a,t,gl,gr);ship(lerp(500,1300,seg(t,10,16)),600,1,a,gr,0.3);
    if(flashA(t,[11.6,13.6,14.8],0.15))ghost(lerp(1500,600,seg(t,11,15)),500,1.8,0.85);
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.4,'1995 年 1 月 25 日夜，商船 Lima 号正在航行');cap(t,12.5,15.1,'海面突然亮了，四面八方都是白光','#d9e6e2');
    cap(t,15.2,T.foil,'船开了约 6 个小时，才驶出这片光海',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'这光，有点不对劲',PAPER,215,72);
    rect(240,400,640,460,CYAN,3,a*seg(t,16.2,16.5),'rgba(127,232,255,.04)');txt('普通海洋荧光',560,450,44,CYAN,{f:SANS,w:700,a:a*seg(t,16.3,16.6)});
    sea(510,a*seg(t,16.3,16.6),t,0,CYAN,280,840);const fl=Math.max(0,Math.sin(t*9))**8;glowDot(560,620,120,'rgba(127,232,255,.6)',a*fl);txt('被搅动才闪一下',560,825,32,DIM,{f:SANS,w:500,a:a*seg(t,16.6,17)});
    rect(1040,400,640,460,RED,3,a*seg(t,17.8,18.1),'rgba(255,59,59,.05)');txt('这片白光',1360,450,44,RED,{f:SANS,w:700,a:a*seg(t,17.9,18.2)});
    sea(510,a*seg(t,17.9,18.2),t,0.9,CYAN,1080,1640);txt('稳稳亮着，整夜不灭',1360,825,32,PAPER,{f:SANS,w:700,a:a*seg(t,18.3,18.7)});
    cap(t,T.foil+.4,18.4,'普通的海洋荧光，船一搅才闪一下');cap(t,18.5,T.hit,'可这片光，不闪、不动，一整夜都不灭');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'卫星从太空拍到了它！',RED,215,100,{pop:1,fi:.02});
    satMap(960,600,a*seg(t,21.1,21.4),t,seg(t,21.8,22.6));txt('DMSP 气象卫星 · 夜间数据',960,380,30,GREEN,{f:SANS,w:500,a:a*seg(t,22.4,22.8)});
    cap(t,T.hit+.6,23.3,'多年后，科学家翻出那几晚的军方气象卫星数据');cap(t,23.4,T.trace,'那片白光，真的被卫星从太空拍到了');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：对上船长的航海日志',PAPER,215,64);
    satMap(800,600,a,t,1,seg(t,25.4,27.4));txt('驶入',650,690,30,RED,{f:SANS,w:700,a:a*seg(t,26.2,26.5)});txt('驶出',1030,480,30,RED,{f:SANS,w:700,a:a*seg(t,26.9,27.2)});
    ['1 月 25 日','1 月 26 日','1 月 27 日'].forEach((d,i)=>{const ca=a*seg(t,27.8+i*.4,28.1+i*.4);txt(d,1500,470+i*110,44,GREEN,{f:SANS,w:700,a:ca});glowDot(1680,470+i*110,30,'rgba(235,255,250,.8)',ca);});
    cap(t,T.trace+.4,27.6,'船长记下的进出位置，正好对上光斑的边缘');cap(t,27.7,T.reveal,'而且连续三个晚上，它都在原地发光');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('≈15,000 km²',960,420,140,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('长超过 160 公里',960,560,52,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    txt('≈ 4×10²² 个发光细菌',960,720,72,GREEN,{f:MONO,a:a*seg(t,33.2,33.6),glow:'rgba(109,255,192,.6)',blur:30});
    for(let i=0;i<9;i++)bact(380+i*145,850,0.8,a*seg(t,33.6+i*.05,33.9+i*.05),GREEN,1);
    cap(t,T.reveal+.6,33.1,'面积约 1.5 万平方公里，长度超过 160 公里');cap(t,33.2,T.eye,'估算约有 4×10²² 个细菌，在同时发光');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么会一起亮？（一种解释）',PAPER,215,64);
    [['藻类爆发','海水变“肥”',440,37.4,CYAN],['细菌疯长','哈维氏弧菌',960,38.2,GREEN],['数量够多','集体持续发光',1480,39,RED]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,420,440,280,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,510,52,c,{a:ca});txt(s,x,620,32,PAPER,{f:SANS,w:700,a:ca});if(i)line([[x-300,560],[x-232,560],[x-250,546]],c,3,true,ca);});
    for(let i=0;i<5;i++)bact(1360+i*60,780,0.5,a*seg(t,39.2,39.5),GREEN,0.6+0.4*Math.sin(t*3+i));
    cap(t,T.eye+.4,39.9,'一种解释：发光细菌跟着藻类大爆发，越长越多');cap(t,40,T.off,'数量多到一定程度，它们会“约好”一起持续发光');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'天亮了，只是一片海',PAPER,215,70);glowDot(W/2,560,600,'rgba(255,200,120,.22)',a);
    sea(680,a,t,0,WARM);ship(960,640,1,a,WARM,0);circ(1500,460,60,WARM,3,a,'rgba(255,207,122,.25)');
    cap(t,T.off+.4,T.end,'白天看，它只是普通的海水');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"幽灵白海"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是几万亿亿个细菌在发光',760,560,84,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Miller 等 2005《PNAS》· NASA Earth Observatory · UCSB 生物发光网站',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你见过会发光的海吗？评论区报案',GREEN);}
}
function coverScene(){sea(700,1,0.4,0.55);ship(1400,660,1.2,1,CYAN,1);ghost(1750,520,1.0,0.5);
  txt('深夜的海',560,330,120,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('突然变白？',560,490,120,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('15000km²',1380,300,-1,0,GREEN,60,-0.1);}
