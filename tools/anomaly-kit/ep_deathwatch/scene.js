// CASE 078 报死虫（报死窃蠹 Xestobium rufovillosum，成虫 6–7.5 毫米；名字来自守在临终者床边的夜；迷信认为敲声是死亡预兆，Thomas Browne《Pseudodoxia Epidemica》曾试图纠正；
// 成虫用头撞木头求偶：雄虫先敲，一串 4–11 下、约 10 Hz，雌虫 2 秒内回应；英国 4–6 月羽化；幼虫在橡木里蛀食 2–10 年甚至更久）
const EP={caseNo:'078',name:'墙里的敲门声',sfx:{ghost:[11.6,13.4,14.8],stings:[13.4],blips:[22.2,25.8,26.3,27.6,28.1,32.2,32.3,32.4,37.4,38.6],whisper:[10,16]}};
function beams(a,c=CYAN){if(a<=0)return;line([[300,380],[1620,380]],c,6,true,a);line([[300,860],[1620,860]],c,3,true,a*0.7);[420,1500].forEach(x=>line([[x,380],[x,860]],c,6,true,a));line([[420,520],[560,380]],c,4,true,a*0.8);line([[1500,520],[1360,380]],c,4,true,a*0.8);}
function candle(x,y,a,t){if(a<=0)return;rect(x-14,y-80,28,80,PAPER,2.5,a);const f=Math.sin(t*13)*3;glowDot(x+f*0.5,y-100,90,'rgba(255,207,122,.5)',a);line([[x,y-80],[x-8+f,y-100],[x,y-128],[x+8+f,y-100],[x,y-80]],WARM,2.5,true,a);}
function tap(x,y,t,a,times,c=PAPER){if(a<=0)return;for(const k of times){const q=(t-k)/0.6;if(q>0&&q<1){ctx.save();ctx.globalAlpha=a*(1-q);ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,20+q*90,-1,1);ctx.stroke();ctx.beginPath();ctx.arc(x,y,20+q*90,2.14,4.14);ctx.stroke();ctx.restore();}}}
function knockTimes(t0,t1,gap=1.1,n=3,sp=0.18){const r=[];for(let s=t0;s<t1;s+=gap)for(let i=0;i<n;i++)r.push(s+i*sp);return r;}
function beetle(x,y,s,a,c=WARM,bob=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=3;ctx.shadowColor=c;ctx.shadowBlur=12;
  ctx.beginPath();ctx.ellipse(0,0,46,28,0,0,6.28);ctx.stroke();ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(40,0);ctx.stroke();
  ctx.beginPath();ctx.ellipse(56+bob,0,16,15,0,0,6.28);ctx.stroke();
  for(const k of [-1,1])for(const dx of [-24,0,24]){ctx.beginPath();ctx.moveTo(dx,k*26);ctx.lineTo(dx-10,k*44);ctx.lineTo(dx-18,k*48);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(66+bob,-8);ctx.lineTo(86+bob,-22);ctx.moveTo(66+bob,8);ctx.lineTo(86+bob,22);ctx.stroke();ctx.restore();}
function wood(x,y,w,h,a,c=CYAN){if(a<=0)return;rect(x,y,w,h,c,3,a,'rgba(127,232,255,.03)');for(let i=1;i<5;i++){const pts=[];for(let xx=x+10;xx<x+w-10;xx+=20)pts.push([xx,y+i*h/5+Math.sin(xx*0.02+i)*6]);line(pts,c,1.5,false,a*0.4);}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'墙里传来敲门声，有人就要死了',PAPER,215,80,{pop:1});sub(t,.9,T.lab,'几百年来，守夜人最怕听到的声音');
    beams(a*0.6);bed(800,780,380,a);personLie(800,760,1,a,PAPER);candle(1150,780,a,t);tap(1500,560,t,a,knockTimes(1.2,4.4));
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'英国 · 几百年的老橡木房子',PAPER,215,60);
    beams(a*seg(t,4.7,5.2));const la=a*seg(t,5.2,5.7);bed(800,780,380,la);personLie(800,760,1,la,PAPER);personSit(1080,822,0.9,la,PAPER);candle(1300,800,la,t);tap(1500,520,t,a,knockTimes(6,10));tap(420,640,t,a,knockTimes(7.7,10,1.3));
    cap(t,T.lab+.4,7.4,'老房子的橡木梁里，夜里常传出“嗒、嗒、嗒”');cap(t,7.5,T.night+.2,'守在病人床边熬夜的时候，听得最清楚');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    beams(a*0.45,'rgb(110,150,160)');bed(800,780,380,a*0.7,'rgb(110,150,160)');personLie(800,760,1,a*0.7,'rgb(200,215,210)');candle(1150,780,a*0.8,t);
    tap(1500,560,t,a,knockTimes(10.3,15.2,0.9,3,0.15),RED);
    ghost(lerp(1660,1560,seg(t,11,15)),600,0.9,a*flashA(t,[11.6,13.4,14.8],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'夜深人静，墙里一下一下地敲，像在数时辰');cap(t,13.0,15.1,'老人们说：这是死神来接人了','#d9e6e2');
    cap(t,15.2,T.foil,'敲声一响，这屋里就要有人死去',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'死神的倒计时？亡魂在敲墙？',PAPER,215,76);
    [['死神敲门','报丧的声音',640,16.4],['亡魂','被困在墙里',1280,17.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.foil+.4,18.4,'这个声音有个吓人的名字：“死亡守望”');cap(t,18.5,T.hit,'而且越是安静的夜，它敲得越清楚');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'敲墙的，是一只甲虫！',RED,215,96,{pop:1,fi:.02});
    wood(380,420,760,400,a*seg(t,21.2,21.6));const bob=Math.max(0,Math.sin(t*62))*8;beetle(760,620,2.4,a*seg(t,21.5,21.9),WARM,bob);
    txt('报死窃蠹',1460,560,64,WARM,{a:a*seg(t,22.2,22.6)});txt('身长约 6–7 毫米',1460,660,40,PAPER,{f:SANS,w:700,a:a*seg(t,22.4,22.8)});
    cap(t,T.hit+.8,23.4,'劈开木头才发现：声音来自里面的小甲虫');cap(t,23.4,T.trace,'它叫报死窃蠹，身体还没一粒米长');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：它为什么要敲？',PAPER,215,64);
    wood(260,420,1400,400,a);
    const mt=[25.8,26.3,27.6,28.1,29.4,29.9],ft=[26.8,28.6,30.4];const hit=(ts)=>{let b=0;for(const k of ts)if(t>k&&t<k+0.35)b=1;return b;};
    beetle(620,620,1.6,a,WARM,hit(mt)*Math.max(0,Math.sin(t*62))*8);beetle(1300,620,1.6,a,GREEN,hit(ft)*Math.max(0,Math.sin(t*62))*8);
    tap(740,620,t,a,mt);tap(1420,620,t,a,ft,GREEN);
    txt('雄虫：一串 4–11 下',620,470,34,WARM,{f:SANS,w:700,a});txt('雌虫：2 秒内敲回去',1300,470,34,GREEN,{f:SANS,w:700,a:a*seg(t,26.8,27.2)});
    cap(t,T.trace+.4,27.6,'雄虫用头猛撞木头，一串敲 4 到 11 下');cap(t,27.7,T.reveal,'附近的雌虫听到，会在 2 秒内敲回去');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('10 Hz',620,440,200,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    const pts=[];for(let x=1100;x<=1760;x+=4){const ph=(x-1100)/66;pts.push([x,460-(ph%1<0.15?90:0)*(Math.floor(ph)%10<8?1:0)]);}line(pts,GREEN,3,true,a*seg(t,31.4,31.8));
    txt('每秒约 10 下：这是它们的求偶暗号',W/2,760,44,PAPER,{f:SANS,w:700,a:a*seg(t,32.2,32.6)});
    cap(t,T.reveal+.6,34.2,'那不是死神的倒计时，是甲虫在谈恋爱');cap(t,34.3,T.eye,'春末夏初它们钻出木头，正是求偶的季节');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么总在病床边听到？',PAPER,215,64);
    [['夜里太静','熬夜守着才听得见',640,37.4],['只记巧合','敲了没事的全忘了',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.eye+.4,39.9,'只有守着病人熬夜，屋里才静到能听见它');cap(t,40,T.off,'有人去世就记住了，平安无事的全都忘了');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'真正该怕它的，是房梁',PAPER,215,66);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    wood(360,440,1200,300,a,WARM);const r=rng(21);for(let i=0;i<18;i++)circ(400+r()*1120,470+r()*240,5+r()*6,WARM,2,a*0.7);
    cap(t,T.off+.4,T.end,'它的幼虫在橡木里蛀食 2 到 10 年，能把老房梁掏空');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"死神敲门"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是甲虫在求偶',760,560,84,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Thomas Browne《Pseudodoxia Epidemica》· 报死窃蠹 Xestobium rufovillosum 求偶敲击研究',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你半夜听过最诡异的声音是什么？评论区报案',GREEN);}
}
function coverScene(){line([[1000,380],[1820,380]],CYAN,6,true,0.8);line([[1100,380],[1100,900]],CYAN,6,true,0.8);bed(1450,840,380,1);personLie(1450,820,1,1,PAPER);candle(1720,840,1,1);
  tap(1100,560,0.3,1,[0,0.1]);beetle(1250,560,1.4,1,WARM);
  txt('墙里敲三下',540,320,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('就要死人？',540,470,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('10 Hz',330,780,-1,0,GREEN,64,-0.1);}
