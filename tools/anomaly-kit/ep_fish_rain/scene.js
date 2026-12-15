// CASE 122 天降鱼雨：洪都拉斯约罗（Yoro），每年约 5–6 月雨季暴雨后街上出现大量小活鱼，当地称 Lluvia de Peces，并办"鱼雨节"。
// 传说：19 世纪 60 年代西班牙传教士 Subirana 为穷人祈祷。1970 年代国家地理团队到场报道：没看到鱼从天上掉，鱼据称是瞎的、并非本地河流物种。
// 解释均未定论：一种解释=暴雨让地下河/溶洞水位暴涨，把地下鱼冲到地面；另一种说法=水龙卷把鱼吸上天（但没人看见、附近也没大水体）。
const EP={caseNo:'122',name:'天降鱼雨',sfx:{ghost:[11.2,12.8,14.5],stings:[13.5],blips:[17.2,17.9,18.6,25.8,26.6,27.4,32.2,32.8,38.4,39.2],whisper:[10,16]}};
function fish(x,y,s,a,flip=1,c=PAPER,blind=0,ph=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s*flip,s);ctx.rotate(Math.sin(ph)*0.25);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=3;ctx.shadowColor=c;ctx.shadowBlur=10;
  ctx.beginPath();ctx.moveTo(-40,0);ctx.quadraticCurveTo(0,-26,40,0);ctx.quadraticCurveTo(0,26,-40,0);ctx.moveTo(-40,0);ctx.lineTo(-62,-16);ctx.lineTo(-62,16);ctx.closePath();ctx.stroke();
  if(blind){ctx.strokeStyle=RED;ctx.shadowColor=RED;ctx.beginPath();ctx.moveTo(18,-10);ctx.lineTo(30,2);ctx.moveTo(30,-10);ctx.lineTo(18,2);ctx.stroke();}else{ctx.fillStyle=c;ctx.beginPath();ctx.arc(24,-4,3.5,0,6.28);ctx.fill();}
  ctx.restore();}
function town(a,c=CYAN){if(a<=0)return;const hs=[[260,180],[480,140],[700,210],[1220,170],[1440,220],[1660,150]];
  for(const [x,h] of hs){line([[x-90,860],[x-90,860-h],[x,860-h-60],[x+90,860-h],[x+90,860]],c,3,true,a*0.7);rect(x-20,860-70,40,70,c,2,a*0.5);}
  line([[100,860],[1820,860]],c,3,true,a*0.8);}
function cloud(x,y,s,a,c=DIM){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=3;ctx.shadowColor=c;ctx.shadowBlur=10;
  ctx.beginPath();ctx.arc(-60,0,50,Math.PI*0.5,Math.PI*1.5);ctx.arc(0,-30,60,Math.PI,0);ctx.arc(70,0,50,Math.PI*1.5,Math.PI*0.5);ctx.closePath();ctx.stroke();ctx.restore();}
function rain(t,a,n=80,x0=100,x1=1820){const r=rng(9);for(let i=0;i<n;i++){const x=x0+r()*(x1-x0);const sp=900+r()*500;const y=((r()*800+t*sp)%720)+140;line([[x,y],[x-10,y+36]],CYAN,2,false,a*0.5);}}
function streetFish(t,a,n=14,y=880,blind=0){const r=rng(21);for(let i=0;i<n;i++){const x=180+r()*1560;fish(x,y+r()*30,0.7+r()*0.4,a,r()<.5?1:-1,PAPER,blind,t*8+i);}}
function bolt(x,y,a){line([[x,y],[x-30,y+120],[x+10,y+120],[x-40,y+260]],WARM,5,true,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'一夜暴雨后，满街都是活鱼',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'这个小镇，几乎每年都会"下鱼"');
    town(a*seg(t,.3,.8));rain(t,a*0.7);for(let i=0;i<6;i++){const x=400+i*230;const y=lerp(300,860,((t*0.7+i*0.17)%1));fish(x,y,0.8,a*seg(t,1,1.4),1,PAPER,0,t*9+i);}
    ghost(1720,640,1,a*flashA(t,[1.9,2.9,3.7],0.13));stamp('未解之谜',1600,940,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'洪都拉斯 · 约罗（Yoro）',PAPER,215,64);
    town(a*0.8);
    [['每年 5–6 月雨季',PAPER],['当地人叫它「鱼雨」',WARM],['还专门办「鱼雨节」',CYAN]].forEach(([s,c],i)=>txt(s,960,420+i*80,46,c,{f:SANS,w:700,a:a*seg(t,5.6+i*.6,6+i*.6)}));
    cap(t,T.lab+.4,7.4,'传说 19 世纪，一位西班牙传教士为穷人祈祷');cap(t,7.5,T.night+.2,'从那以后，天上就开始给这里"下鱼"');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    town(a*0.7);cloud(600,240,1.6,a);cloud(1300,230,1.9,a);rain(t,a,140);
    if(flashA(t,[11.2,12.8,14.5],0.16)){bolt(900,280,1);bolt(1450,300,0.8);ghost(1700,640,1.5,0.85);}
    cap(t,T.night+.3,12.1,'深夜，黑云压城，雷暴整整下了几个小时');cap(t,12.2,14.4,'屋顶上传来"啪嗒、啪嗒"的怪声……','#d9e6e2');
    cap(t,14.5,T.foil,'天亮时，街上躺满了活蹦乱跳的鱼',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'可这里是内陆山区',PAPER,215,70);
    town(a*0.6);streetFish(t,a,12);
    [['离海很远',PAPER],['附近河里，没有这种鱼',WARM]].forEach(([s,c],i)=>txt(s,960,440+i*90,50,c,{f:SANS,w:700,a:a*seg(t,17.2+i*.8,17.6+i*.8)}));
    cap(t,T.foil+.4,18.4,'这些鱼，到底从哪来？');cap(t,18.5,T.hit,'有人决定，凑近看看它们的眼睛');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'这些鱼，是瞎的！',RED,215,100,{pop:1,fi:.02});
    fish(W/2,600,5,a,1,PAPER,1,t*2);
    cap(t,T.hit+.6,23,'据 1970 年代到场的国家地理团队报道');cap(t,23.1,T.trace,'这些小鱼几乎都看不见东西');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：谁看见鱼从天上掉下来？',PAPER,215,64);
    [['暴雨之夜',CYAN,25.6],['没人亲眼看见"下鱼"',WARM,26.4],['只看到满地瞎鱼',PAPER,27.2]].forEach(([s,c,t0],i)=>{const ca=a*seg(t,t0,t0+.4);const x=380+i*580;rect(x-240,430,480,240,c,3,ca,'rgba(127,232,255,.04)');txt(s,x,550,38,c,{f:SANS,w:700,a:ca});if(i<2)txt('→',x+290,550,50,DIM,{f:MONO,a:ca});});
    cap(t,T.trace+.4,27.6,'调查者发现：没有人真正看见鱼从天而降');cap(t,27.7,T.reveal,'而瞎眼的鱼，通常只生活在一个地方……');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('地下河',440,380,140,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('（一种解释）',440,510,40,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    const b=a*seg(t,31.8,32.2);const G=560;line([[860,G],[1840,G]],CYAN,3,true,b);txt('地面',1800,G-30,30,CYAN,{f:SANS,w:700,al:'right',a:b});
    ctx.save();ctx.globalAlpha=b;ctx.strokeStyle=CYAN;ctx.lineWidth=3;ctx.shadowColor=CYAN;ctx.shadowBlur=10;ctx.beginPath();ctx.ellipse(1350,780,420,90,0,0,6.28);ctx.stroke();ctx.restore();
    const lv=seg(t,32.2,35);ctx.save();ctx.globalAlpha=b*0.35;ctx.fillStyle=CYAN;ctx.beginPath();ctx.ellipse(1350,780,410,80,0,0,6.28);ctx.fill();ctx.restore();
    txt('溶洞里的地下水',1350,900,32,CYAN,{f:SANS,w:700,a:b});
    for(const x of [1150,1500]){line([[x,G],[x+20,G+60],[x-10,G+120],[x+10,700]],DIM,2.5,false,b);}
    for(let i=0;i<4;i++)fish(1200+i*100,780,0.6,b,1,PAPER,1,t*6+i);
    for(let i=0;i<3;i++){const x=1150+i*175;const y=lerp(700,G-20,clamp(lv*1.5-i*0.2));fish(x,y,0.6,b*clamp(lv*3-i*0.5),1,WARM,1,t*8);}
    rain(t,b*0.6,30,880,1820);
    cap(t,T.reveal+.6,33.9,'暴雨灌进地下，溶洞里的水位猛涨');cap(t,34,T.eye,'把住在黑暗地下河里的盲鱼，顺着裂缝冲上地面');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么人人都说"天上掉的"？',PAPER,215,64);
    cloud(480,480,1.2,a);txt('昨夜暴雨',480,640,40,CYAN,{f:SANS,w:700,a});txt('+',820,560,70,DIM,{f:MONO,a:a*seg(t,37.6,38)});
    for(let i=0;i<4;i++)fish(1080+i*80,570+(i%2)*24,0.7,a*seg(t,37.8,38.2),i%2?1:-1,PAPER,0,t*8+i);txt('今早满街鱼',1200,660,40,PAPER,{f:SANS,w:700,a:a*seg(t,37.8,38.2)});
    txt('= 天上掉鱼',1620,560,52,RED,{f:SANS,w:900,a:a*seg(t,38.6,39)});
    cap(t,T.eye+.4,39.9,'夜里谁都没看见，大脑就自动把两件事连在一起');cap(t,40,T.off,'也有人认为是水龙卷把鱼卷上天，但至今没有公认答案');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'雨停了，鱼成了节日',PAPER,215,72);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    town(a,WARM);streetFish(t,a,10);personStand(760,860,0.9,a,WARM);personStand(1180,860,0.9,a,WARM);rect(800,780,50,60,WARM,3,a);
    cap(t,T.off+.4,T.end,'当地人提着桶上街捡鱼，把"怪事"过成了节日');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"天降神迹"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('可能是从地下冒出来的',760,560,88,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Live Science · 1970 年代国家地理团队报道 · 地下河说、水龙卷说均为一种解释，至今无定论',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你见过天上掉下奇怪的东西吗？评论区报案',GREEN);}
}
function coverScene(){ctx.save();ctx.beginPath();ctx.rect(1000,0,920,H);ctx.clip();town(0.7);ctx.restore();line([[100,860],[1820,860]],CYAN,3,true,0.8);cloud(1350,300,1.5,1);for(let i=0;i<6;i++)fish(1100+i*120,420+((i*137)%300),1,1,1,PAPER,i%2,i);ghost(1800,640,1,0.45);
  txt('暴雨过后满街活鱼',580,330,94,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('这些鱼竟是瞎的',580,490,100,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('YORO',420,740,-1,0,GREEN,80,-0.1);}
