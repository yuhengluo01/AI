// CASE 112 海底麦田圈：1995 年起，潜水摄影师大方洋二在日本奄美大岛海底（约 25 米深）多次见到直径约 2 米的放射状几何圆圈；
// 2011 年拍到真相：雄性河鲀（2014 年命名为 Torquigener albomaculosus，白点河鲀/星空河鲀）体长约 12 厘米，用腹部和鳍在沙上划出沟槽，约一周完工；
// Kawase, Okata & Ito 2013（Scientific Reports）：圆圈让细沙聚到中心、减缓水流，雌鱼来中心产卵，雄鱼守卵。
const EP={caseNo:'112',name:'海底怪圈',sfx:{ghost:[11.2,12.9,14.4],stings:[11.2,12.9,14.4],blips:[17,17.7,18.4,22.4,26,26.8,27.6,28.4,32.4,33.4,38,38.8,39.6],whisper:[9.6,16]}};
function seaCircle(x,y,s,a,p=1,c=CYAN,sy=0.45){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s*sy);
  const n=28;ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.shadowColor=c;ctx.shadowBlur=10;
  ctx.lineWidth=3/s;ctx.beginPath();ctx.arc(0,0,300,0,6.283*clamp(p*1.4));ctx.stroke();
  const k=Math.floor(n*clamp(p*1.2));ctx.lineWidth=2.5/s;for(let i=0;i<k;i++){const q=i/n*6.283;ctx.beginPath();ctx.moveTo(Math.cos(q)*120,Math.sin(q)*120);ctx.lineTo(Math.cos(q+0.05)*210,Math.sin(q+0.05)*210);ctx.lineTo(Math.cos(q)*295,Math.sin(q)*295);ctx.stroke();}
  if(p>0.6){ctx.globalAlpha*=seg(p,0.6,1);ctx.lineWidth=2/s;ctx.beginPath();ctx.arc(0,0,100,0,6.283);ctx.stroke();for(let i=0;i<40;i++){const q=i*2.4,r=(i*37%90);ctx.beginPath();ctx.arc(Math.cos(q)*r,Math.sin(q)*r,3,0,6.283);ctx.stroke();}}
  ctx.restore();}
function fish(x,y,s,a,dir=1,c=WARM,t=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s*dir,s);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=3/s;ctx.shadowColor=c;ctx.shadowBlur=12;
  ctx.beginPath();ctx.ellipse(0,0,40,22,0,0,6.283);ctx.stroke();const w=Math.sin(t*14)*8;ctx.beginPath();ctx.moveTo(-38,0);ctx.lineTo(-62,-14+w);ctx.lineTo(-62,14+w);ctx.closePath();ctx.stroke();
  ctx.fillStyle=c;ctx.beginPath();ctx.arc(22,-6,3.5,0,6.283);ctx.fill();for(let i=0;i<6;i++){ctx.globalAlpha=a*0.7;ctx.beginPath();ctx.arc(-18+i*8,(i%2?6:-4),2,0,6.283);ctx.fill();}ctx.restore();}
function seaBg(t,a,dark=0){if(a<=0)return;ctx.save();ctx.globalAlpha=a;for(let i=0;i<7;i++){const x=200+i*260+Math.sin(t*0.7+i)*30;ctx.fillStyle='rgba(127,232,255,.035)';ctx.beginPath();ctx.moveTo(x,140);ctx.lineTo(x+120,140);ctx.lineTo(x+220-i*10,900);ctx.lineTo(x-60,900);ctx.fill();}
  const r=rng(21);for(let i=0;i<40;i++){const bx=r()*W,by=(r()*H-t*(20+r()*30)+H*20)%H;circ(bx,by,2+r()*3,'rgba(127,232,255,.5)',1.5,a*0.5);}ctx.restore();
  line([[0,860],[W,860]],'rgba(255,207,122,.4)',2,false,a*0.6);}
function diver(x,y,s,a,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);headAt(0,0,22,c,a);rect(-30,-14,16,40,c,2,a);line([[0,22],[90,30],[170,20]],c,4,true,a);line([[40,30],[20,70]],c,3,true,a);line([[170,20],[210,0]],c,3,true,a);line([[170,20],[210,40]],c,3,true,a);ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);seaBg(t,a);
    title(t,0,T.lab,'海底出现神秘"麦田圈"',PAPER,215,96,{pop:1});sub(t,.9,T.lab,'25 米深的海底，是谁画的？');
    seaCircle(960,700,1.3,a*seg(t,.4,.8),seg(t,.4,2.4));
    ghost(1500,640,1.1,a*flashA(t,[1.9,2.7,3.5],0.14),'150,200,210');stamp('未解之谜',1640,880,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);seaBg(t,a*0.7);
    title(t,T.lab,T.night+.4,'1995 年起 · 日本 · 奄美大岛海底',PAPER,215,62);
    diver(400+seg(t,4.5,10)*200,480,1.3,a*seg(t,4.9,5.4));seaCircle(620,760,0.7,a*seg(t,5.6,6),1);
    [['直径约 2 米',PAPER],['几十条放射状沟槽',CYAN],['过几天就消失了',WARM]].forEach(([s,c],i)=>txt(s,1460,470+i*90,46,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'潜水摄影师大方洋二在海底撞见一个巨大圆圈');cap(t,7.5,T.night+.2,'它规整得像用圆规画出来的，又会突然消失');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);seaBg(t,a*0.5);
    const lx=760+Math.sin(t*0.9)*260;ctx.save();ctx.beginPath();ctx.arc(lx,700,260,0,6.283);ctx.clip();seaCircle(960,720,1.4,a,1,'rgb(170,200,200)');ctx.restore();glowDot(lx,700,280,'rgba(200,240,255,.12)',a);
    if(flashA(t,[11.2,12.9,14.4],0.16)){ghost(400,600,1.8,0.95,'150,200,210');ghost(1560,600,1.2,0.55,'150,200,210');}
    cap(t,T.night+.3,12.4,'手电光扫过黑暗的海底……');cap(t,12.5,14.2,'圆圈一圈套一圈，中心铺满细沙，没有一个脚印','#d9e6e2');
    cap(t,14.3,T.foil,'有人说：这是外星人留下的记号',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);seaBg(t,a*0.5);
    title(t,T.foil,T.hit,'是谁？潜水员守了很久',PAPER,215,66);
    seaCircle(600,720,0.9,a,1);
    [['不是潜水员画的',PAPER],['不是水流冲的',WARM],['每次位置都不同',RED]].forEach(([s,c],i)=>{const ca=a*seg(t,17+i*.7,17.4+i*.7);txt('?',1100,450+i*130,70,c,{f:MONO,a:ca});txt(s,1180,450+i*130,48,c,{f:SANS,w:700,al:'left',a:ca});});
    const fa=seg(t,19.6,20.6);fish(600+Math.sin(t*3)*60,690,0.6,a*fa*0.6,1,'rgb(180,180,180)',t);
    cap(t,T.foil+.4,18.4,'太规整了，不像水流；太巨大，又没有人痕迹');cap(t,18.5,T.hit,'直到 2011 年，摄像机终于拍到了"画师"');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);seaBg(t,a*0.5);
    title(t,T.hit,T.trace+.2,'凶手抓到了：一条小鱼！',RED,215,96,{pop:1,fi:.02});
    seaCircle(960,740,1.2,a,1,'rgba(127,232,255,.6)');const q=t*1.2;fish(960+Math.cos(q)*240,740+Math.sin(q)*100,1.6,a*seg(t,21.1,21.4),Math.sin(q)>0?-1:1,WARM,t);
    txt('雄性河鲀 · 体长约 12 厘米',W/2,460,44,WARM,{f:SANS,w:700,a:a*seg(t,22.2,22.6)});
    cap(t,T.hit+.6,23,'画圈的，是一条只有巴掌大的雄性河鲀');cap(t,23.1,T.trace,'它后来被命名为"星空河鲀"');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：一条鱼怎么画出 2 米的圆？',PAPER,215,62);
    [['第 1 天','绕圈游，划出外圈',seg(t,25.4,25.8)*0.3],['第 3 天','用鳍和肚子挖沟槽',0.7],['约 1 周','中心铺满细沙',1]].forEach(([d,s,p],i)=>{const ca=a*seg(t,25.6+i*.9,26+i*.9);const x=460+i*500;seaCircle(x,600,0.55,ca,p);txt(d,x,450,40,CYAN,{f:SANS,w:700,a:ca});txt(s,x,780,30,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.trace+.4,27.6,'它不停地绕圈游动，用鳍和肚子在沙上犁出沟槽');cap(t,27.7,T.reveal,'日夜不休，大约一周才能完工');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('12cm → 2m',600,420,130,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('画的圆，比自己长十几倍',600,570,40,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    const ca=a*seg(t,32,32.4);seaCircle(1440,620,0.85,ca,1);fish(1440,620,0.5,ca,1,WARM,t);
    txt('它是一个求偶巢',1440,840,40,GREEN,{f:SANS,w:700,a:a*seg(t,33,33.4)});
    cap(t,T.reveal+.6,33.9,'这根本不是记号，而是一份求偶的礼物');cap(t,34,T.eye,'雌鱼会游过来"验收"，满意了才在中心产卵');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么要画得这么精美？',PAPER,215,64);
    [['沟槽挡水流','中心更平静',440,37.4,CYAN],['细沙聚中心','卵更安全',960,38.2,WARM],['越精致','越吸引雌鱼',1480,39,RED]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,44,c,{a:ca});txt(s,x,570,32,PAPER,{f:SANS,w:700,a:ca});});
    txt('2013 年 · Kawase 等 · Scientific Reports',W/2,740,32,DIM,{f:SANS,w:500,a:a*seg(t,39.6,40)});
    cap(t,T.eye+.4,39.9,'放射状沟槽能减缓水流，把细沙送到中心');cap(t,40,T.off,'每一道花纹都有用途，是演化出来的"建筑学"');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);seaBg(t,a*0.4);
    title(t,T.off,T.end+.2,'婚礼完成，圆圈被丢弃',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    seaCircle(960,720,1.2,a*(1-seg(t,43.4,44.8)*0.7),1,WARM);fish(900,700,0.9,a,1,WARM,t);fish(1030,730,0.8,a*seg(t,42.3,42.8),-1,'#ffb0c0',t);
    cap(t,T.off+.4,T.end,'产卵后雄鱼守着卵，圆圈慢慢被海水抹平');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('海底的"外星麦田圈"',760,400,100,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是一条小鱼的求婚礼物',760,560,90,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Kawase, Okata & Ito 2013《Scientific Reports》· Matsuura 2014 命名 Torquigener albomaculosus',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你见过最离谱的动物操作？评论区报案',GREEN);}
}
function coverScene(){seaBg(2,0.8);seaCircle(1400,720,1.2,1,1);fish(1400,720,1.1,1,1,WARM,0.3);
  txt('海底惊现外星怪圈',580,330,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('凶手竟是一条小鱼',580,490,96,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('2 米',420,740,-1,0,GREEN,80,-0.1);}
