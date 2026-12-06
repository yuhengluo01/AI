// CASE 104 照片里的灵球：猎鬼人说照片中漂浮的发光圆球是亡灵；真相是摄影里的 backscatter：闪光灯照亮镜头前很近处的灰尘、水滴、花粉、雪花，
// 离镜头太近失焦成圆斑；小型数码相机闪光灯紧贴镜头，反光直射回镜头，特别常见；平方反比定律：离光源近得多的颗粒被照得亮得多（30 倍距离 → 约 900 倍，示意）；Joe Nickell 等归因于灰尘、昆虫、水滴
const EP={caseNo:'104',name:'照片里的灵球',sfx:{ghost:[11.0,12.9,14.5],stings:[11.8,14.0],blips:[22.4,26.4,27.4,32.2,33.4,38,38.8,39.6],whisper:[9.4,16]}};
function camera(x,y,s,a,c=CYAN,flash=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);rect(-120,-70,240,140,c,4,a,'rgba(127,232,255,.04)');circ(20,0,48,c,4,a);circ(20,0,24,c,2,a);
  rect(-100,-58,50,26,flash>0?PAPER:c,3,a,flash>0?`rgba(255,255,255,${flash})`:null);rect(70,-90,40,20,c,3,a);ctx.restore();
  if(flash>0)glowDot(x-75*s,y-45*s,500*s*flash,`rgba(255,255,255,${0.5*flash})`,a);}
function orb(x,y,r,a,c='220,235,235'){if(a<=0)return;ctx.save();ctx.globalAlpha=clamp(a);const g=ctx.createRadialGradient(x,y,r*0.2,x,y,r);g.addColorStop(0,`rgba(${c},.15)`);g.addColorStop(0.8,`rgba(${c},.35)`);g.addColorStop(1,`rgba(${c},0)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,6.28);ctx.fill();ctx.strokeStyle=`rgba(${c},.5)`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r*0.85,0,6.28);ctx.stroke();ctx.restore();}
const ORBS=(()=>{const r=rng(21),o=[];for(let i=0;i<14;i++)o.push([r(),r(),18+r()*46,r()]);return o;})();
function orbField(x0,y0,w,h,a,t,n=14){for(let i=0;i<n;i++){const [u,v,rr,p]=ORBS[i];orb(x0+u*w+Math.sin(t*0.6+p*6)*8,y0+v*h+Math.cos(t*0.5+p*6)*6,rr*(w/800),a*(0.6+0.4*Math.sin(t*2+p*6)));}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'照片里，飘满了“灵魂”？',PAPER,215,86,{pop:1});sub(t,.9,T.lab,'凶宅夜拍，屏幕上全是发光的球');
    rect(560,380,800,480,PAPER,4,a*seg(t,.3,.7),'rgba(10,14,14,.6)');ctx.save();ctx.beginPath();ctx.rect(560,380,800,480);ctx.clip();roomBox(600,1320,430,820,a*0.5);orbField(560,380,800,480,a*seg(t,1.4,2.2),t);ghost(1120,640,1.1,a*seg(t,2,2.6)*0.35);ctx.restore();
    stamp('灵球事件',1620,890,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'数码相机时代 · 凶宅夜拍',PAPER,215,64);
    roomBox(220,1000,400,820,a*seg(t,4.7,5.1));personStand(400,820,1.2,a*seg(t,4.9,5.3));camera(520,640,0.45,a*seg(t,5,5.4),CYAN,t>6&&t<6.2?1:0);
    [['猎鬼人深夜拍照',PAPER],['肉眼什么都没看见',WARM],['照片里却飘满光球',RED]].forEach(([s,c],i)=>txt(s,1420,520+i*90,44,c,{f:SANS,w:700,a:a*seg(t,6.2+i*.6,6.6+i*.6)}));
    cap(t,T.lab+.4,7.3,'数码相机普及后，猎鬼人开始在凶宅深夜拍照');cap(t,7.4,T.night+.2,'肉眼什么也没看到，照片里却飘满了光球');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    roomBox(300,1620,360,840,a*0.6,gr);
    const fl=[10.8,12.4,13.6,14.9];let f=0,on=0;for(const k of fl){if(t>=k&&t<k+0.15)f=1-(t-k)/0.15;if(t>=k&&t<k+1.0)on=1-seg(t,k+0.6,k+1.0);}
    if(f>0){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.35*f})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    orbField(300,360,1320,480,a*on,t);
    if(flashA(t,[11.0,12.9,14.5],0.15)){ghost(1440,600,2.0,0.9);ghost(460,620,1.4,0.6);}
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.2,'闪光灯一亮，空中浮现半透明的圆球');cap(t,12.3,14.1,'有的还拖着尾巴，像在房间里游荡','#d9e6e2');
    cap(t,14.2,T.foil,'猎鬼人说：这就是亡灵的能量',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'可它们只活在照片里',PAPER,215,70);
    [['肉眼看不见',PAPER],['只在开闪光灯时出现',WARM],['相机越小，“灵球”越多',RED]].forEach(([s,c],i)=>{const ca=a*seg(t,16.4+i*.6,16.8+i*.6);txt('?',420,450+i*130,70,c,{f:MONO,a:ca});txt(s,500,450+i*130,48,c,{f:SANS,w:700,al:'left',a:ca});});
    camera(1500,620,1.1,a*seg(t,18.4,18.8),CYAN,t>19.2&&t<19.4?1:0);
    cap(t,T.foil+.4,18.4,'奇怪的是：它们只在开闪光灯时出现');cap(t,18.5,T.hit,'而且相机越小巧，拍到的“灵球”越多');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'灵球就在镜头前几厘米！',RED,215,96,{pop:1,fi:.02});
    const da=a*seg(t,21.05,21.3);camera(300,620,0.9,da,CYAN,0);
    line([[240,580],[600,500]],PAPER,2,false,da*seg(t,21.5,21.8));line([[600,500],[330,620]],GREEN,3,true,da*seg(t,21.8,22.1));
    circ(600,500,10,null,0,da*seg(t,21.5,21.8),PAPER);glowDot(600,500,60,'rgba(255,255,255,.6)',da*seg(t,21.6,22));txt('灰尘',600,440,36,WARM,{f:SANS,w:700,a:da*seg(t,21.8,22.1)});
    personStand(1550,800,1.3,da*0.6,DIM);txt('远处的人',1550,850,32,DIM,{f:SANS,w:500,a:da});
    line([[300,800],[600,800]],RED,3,true,a*seg(t,22.6,23));txt('几厘米',450,845,36,RED,{f:SANS,w:900,a:a*seg(t,22.8,23.2)});line([[300,960],[1550,960]],DIM,2,false,0);
    cap(t,T.hit+.6,23.2,'“灵球”根本不在远处，就在镜头前几厘米');cap(t,23.3,T.trace,'是闪光灯照亮了飘在空中的灰尘');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：为什么是一个个圆？',PAPER,215,64);
    const la=a*seg(t,25.3,25.7);ctx.save();ctx.globalAlpha=la;ctx.strokeStyle=CYAN;ctx.lineWidth=4;ctx.shadowColor=CYAN;ctx.shadowBlur=14;ctx.beginPath();ctx.ellipse(760,600,30,170,0,0,6.28);ctx.stroke();ctx.restore();
    line([[1200,400],[1200,800]],PAPER,3,true,la);txt('感光元件',1200,840,30,PAPER,{f:SANS,w:700,a:la});
    const pa=a*seg(t,26.2,26.6);circ(420,600,8,null,0,pa,WARM);line([[420,600],[760,450],[1100,600]],WARM,2.5,true,pa);line([[420,600],[760,750],[1100,600]],WARM,2.5,true,pa);line([[1100,600],[1200,644]],WARM,2.5,true,pa);line([[1100,600],[1200,556]],WARM,2.5,true,pa);
    ctx.save();ctx.globalAlpha=a*seg(t,27,27.4);ctx.strokeStyle=RED;ctx.lineWidth=5;ctx.shadowColor=RED;ctx.shadowBlur=14;ctx.beginPath();ctx.moveTo(1200,556);ctx.lineTo(1200,644);ctx.stroke();ctx.restore();
    orb(1560,600,110,a*seg(t,27.6,28));txt('一粒灰尘 → 一个大光斑',1560,780,40,WARM,{f:SANS,w:700,a:a*seg(t,28,28.4)});
    cap(t,T.trace+.4,27.3,'离镜头太近的东西，根本对不上焦');cap(t,27.4,T.reveal,'一粒小小的灰尘，被放大成一个模糊的圆');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('1/r²',560,430,220,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('平方反比定律',560,610,58,PAPER,{a:a*seg(t,31.6,32)});
    bar(1240,440,480,60,0.03,'远处的人','×1',32.2,t,CYAN);bar(1240,600,480,60,0.62,'镜头前灰尘','×900',33.4,t,RED);
    txt('距离近 30 倍 → 亮约 900 倍（示意）',1380,760,34,DIM,{f:SANS,w:500,a:a*seg(t,34,34.4)});
    cap(t,T.reveal+.6,33.9,'光的亮度，和距离的平方成反比');cap(t,34,T.eye,'近 30 倍的灰尘，被照亮约 900 倍（示意）');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么小相机特别多？',PAPER,215,64);
    [['闪光灯贴着镜头','角度太近',440,37.4,CYAN],['反光直射回镜头','颗粒被照得最亮',960,38.2,RED],['灰尘 · 水汽','花粉 · 雪花 · 小虫',1480,39,WARM]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,44,c,{a:ca});txt(s,x,570,30,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.eye+.4,39.9,'小相机的闪光灯紧贴镜头，反光正好射回镜头');cap(t,40,T.off,'灰尘、水汽、花粉、雪花，都能变成“灵魂”');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'关掉闪光灯，灵魂消失',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    rect(560,380,800,480,WARM,4,a,'rgba(30,24,14,.4)');ctx.save();ctx.beginPath();ctx.rect(560,380,800,480);ctx.clip();roomBox(600,1320,430,820,a*0.6,WARM);orbField(560,380,800,480,a*(1-seg(t,42.6,43.4)),t);ctx.restore();
    cap(t,T.off+.4,T.end,'关掉闪光灯，或让闪光灯离镜头远一点，灵球就没了');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"灵魂"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是镜头前的灰尘',760,560,92,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：摄影 backscatter（背向散射）原理 · Joe Nickell 灵球调查 · 平方反比定律',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你拍到过什么怪照片？评论区报案',GREEN);}
}
function coverScene(){rect(1060,300,760,500,PAPER,4,1,'rgba(10,14,14,.6)');ctx.save();ctx.beginPath();ctx.rect(1060,300,760,500);ctx.clip();roomBox(1100,1780,350,760,0.5);orbField(1060,300,760,500,1,1.3);ghost(1560,580,1.1,0.4);ctx.restore();
  camera(1180,880,0.7,1,CYAN,0);
  txt('照片里飘满灵魂？',540,330,100,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('真相就在镜头前',540,490,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1/r²',400,780,-1,0,GREEN,80,-0.1);}
