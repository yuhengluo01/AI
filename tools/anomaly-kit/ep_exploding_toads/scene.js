// CASE 073 汉堡爆炸蟾蜍（2005 年 4 月德国汉堡阿尔托纳区一处池塘，几天内超过 1000 只蟾蜍死亡；目击称蟾蜍鼓胀到约 3.5 倍后破裂，残骸溅出约 1 米；被称为"死亡池塘"；
// 病毒/真菌/水污染检测未发现原因；柏林兽医 Frank Mutschmann：尸体背部都有小圆孔，肝脏缺失——乌鸦避开有毒皮肤，从背部啄洞叼走肝脏；蟾蜍受惊鼓气防御，没了肝脏，血管和肺撑破（一种解释）；乌鸦会互相学习）
const EP={caseNo:'073',name:'死亡池塘',sfx:{ghost:[11.4,13.0,14.6],stings:[11.4,14.6],blips:[22.2,25.6,26.8,28.0,32.0,34.4,37.4,38.6],whisper:[10,16]}};
const TOAD='rgb(170,220,150)';
function toad(x,y,s,a,sw=1,c=TOAD,hole=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=clamp(a);ctx.strokeStyle=c;ctx.lineWidth=4/s*s;ctx.shadowColor=c;ctx.shadowBlur=14;
  const bw=70*sw,bh=40*sw;ctx.beginPath();ctx.ellipse(0,-bh,bw,bh,0,0,6.28);ctx.stroke();
  ctx.beginPath();ctx.arc(bw*0.75,-bh*1.6,14,0,6.28);ctx.stroke();ctx.fillStyle=c;ctx.beginPath();ctx.arc(bw*0.78,-bh*1.62,4,0,6.28);ctx.fill();
  ctx.beginPath();ctx.moveTo(-bw*0.6,-6);ctx.lineTo(-bw*0.9,0);ctx.moveTo(bw*0.5,-6);ctx.lineTo(bw*0.8,0);ctx.stroke();
  const r=rng(3);ctx.lineWidth=2;for(let i=0;i<6;i++){ctx.beginPath();ctx.arc((r()-.5)*bw*1.1,-bh-(r()-.2)*bh*0.8,4,0,6.28);ctx.stroke();}
  if(hole>0){ctx.globalAlpha*=hole;ctx.strokeStyle=RED;ctx.shadowColor=RED;ctx.lineWidth=4;ctx.beginPath();ctx.arc(-bw*0.1,-bh*1.9,10,0,6.28);ctx.stroke();}
  ctx.restore();}
function burst(x,y,p,a,c=TOAD){if(a<=0||p<=0||p>=1)return;const r=rng(17);for(let i=0;i<14;i++){const an=r()*6.28,d0=20+p*40,d1=d0+30+p*160*r();line([[x+Math.cos(an)*d0,y+Math.sin(an)*d0*0.7],[x+Math.cos(an)*d1,y+Math.sin(an)*d1*0.7]],c,3,true,a*(1-p));}glowDot(x,y,120,'rgba(200,255,180,.4)',a*(1-p));}
function pond(x,y,a,c=CYAN){if(a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=3;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.beginPath();ctx.ellipse(x,y,560,110,0,0,6.28);ctx.stroke();ctx.lineWidth=1.5;ctx.globalAlpha*=0.4;ctx.beginPath();ctx.ellipse(x,y,380,60,0,0,6.28);ctx.stroke();ctx.restore();
  for(const [rx,h] of [[-600,120],[-560,90],[590,110],[620,80]])line([[x+rx,y-20],[x+rx+8,y-20-h]],GREEN,2,true,a*0.6);}
function crow(x,y,s,a,c=PAPER,peck=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.lineJoin='round';
  ctx.rotate(peck*0.5);ctx.beginPath();ctx.moveTo(-90,-60);ctx.quadraticCurveTo(-40,-110,20,-100);ctx.lineTo(50,-90);ctx.lineTo(90,-80);ctx.lineTo(50,-72);ctx.quadraticCurveTo(30,-30,-10,-30);ctx.lineTo(-120,-40);ctx.closePath();ctx.stroke();
  ctx.fillStyle=RED;ctx.beginPath();ctx.arc(30,-92,4,0,6.28);ctx.fill();ctx.rotate(-peck*0.5);line([[-20,-30],[-20,0]],c,3,true,1);line([[0,-30],[4,0]],c,3,true,1);ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'池塘里的蟾蜍，一只只炸开了',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'2005 年，德国汉堡的"死亡池塘"');
    pond(960,760,a*0.7);const p1=seg(t,0.8,2.2),p2=seg(t,1.6,3.0);
    if(p1<1)toad(700,760,1.4,a,lerp(1,2,p1));burst(700,700,seg(t,2.2,3.0),a);if(p2<1)toad(1200,760,1.4,a,lerp(1,2,p2));burst(1200,700,seg(t,3.0,3.8),a);
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'2005 年 4 月 · 德国汉堡 · 阿尔托纳区',PAPER,215,60);
    pond(960,740,a*seg(t,4.7,5.2));[[560,5.3],[800,5.5],[1100,5.7],[1360,5.9]].forEach(([x,t0])=>toad(x,860,0.9,a*seg(t,t0,t0+.3)));
    cap(t,T.lab+.4,7.4,'城里一个普通池塘，春天正是蟾蜍繁殖的季节');cap(t,7.5,T.night+.2,'短短几天，超过 1000 只蟾蜍死在了岸边');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    pond(960,760,a*0.5,'rgb(110,150,160)');
    const sw=lerp(1,3.5,eInOut(seg(t,10.4,14.4)));if(t<14.6)toad(960,800,1.2,a,sw,'rgb(170,200,160)');burst(960,700,seg(t,14.6,15.6),a);
    ghost(lerp(1650,1550,seg(t,11,15)),560,1,a*flashA(t,[11.4,13.0],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'目击者说：蟾蜍先是一点点鼓起来，越来越大');cap(t,13.0,15.1,'鼓到原来的三倍多，然后"啪"地破裂','#d9e6e2');
    cap(t,15.2,T.foil,'人们叫它"死亡池塘"，谁也不敢靠近',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'病毒？毒水？还是诅咒？',PAPER,215,76);
    [['病毒','？',560,16.4],['毒水','？',960,16.9],['真菌','？',1360,17.4]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-160,420,320,260,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,510,58,WARM,{a:ca});txt('未检出',x,620,36,RED,{f:SANS,w:700,a:a*seg(t,18.6,19)});});
    cap(t,T.foil+.4,18.4,'有人怀疑病毒、真菌，或池水被污染');cap(t,18.5,T.hit,'可一项项检测下来，什么都没查到');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'每只蟾蜍都少了肝脏！',RED,215,96,{pop:1,fi:.02});
    toad(960,760,2.6,a*seg(t,21.2,21.5),1,TOAD,seg(t,21.8,22.2));
    txt('背上的小圆孔',1400,480,40,RED,{f:SANS,w:700,a:a*seg(t,22.2,22.6)});line([[1250,500],[962,558]],RED,2,true,a*seg(t,22.2,22.6));
    cap(t,T.hit+.8,23.4,'兽医穆奇曼检查残骸：背上都有一个小圆孔');cap(t,23.4,T.trace,'孔的大小，刚好和乌鸦的喙一样');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：乌鸦在偷吃什么？',PAPER,215,64);
    const pk=Math.max(0,Math.sin(t*9))*seg(t,26,30);toad(1080,820,1.6,a*seg(t,25.4,25.8),1,TOAD,1);crow(820,820,1.8,a*seg(t,25.6,26),PAPER,pk);
    txt('避开有毒的皮',1520,520,42,CYAN,{f:SANS,w:700,a:a*seg(t,26.6,27)});txt('只叼走肝脏',1520,620,42,WARM,{f:SANS,w:700,a:a*seg(t,28.0,28.4)});
    cap(t,T.trace+.4,27.6,'蟾蜍皮肤有毒，聪明的乌鸦学会了绕开');cap(t,27.7,T.reveal,'从背上啄个小洞，只把肝脏叼走');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('3.5×',600,430,200,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    toad(1350,560,1,a*seg(t,31.5,31.9),lerp(1,3,seg(t,32,34.5)),TOAD,1);
    txt('受惊鼓气吓敌人，可没了肝脏，体内撑不住就破了（一种解释）',W/2,800,40,PAPER,{f:SANS,w:700,a:a*seg(t,32.2,32.6)});
    cap(t,T.reveal+.6,34.2,'蟾蜍受到威胁时会拼命吸气，把身体鼓大');cap(t,34.3,T.eye,'被掏了肝的它再鼓气，血管和肺就撑破了');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么偏偏那几天扎堆死？',PAPER,215,64);
    [['一只学会','发现了"开肝"技巧',640,37.4],['一群跟学','乌鸦会互相模仿',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.eye+.4,39.9,'乌鸦很聪明，会观察同伴、互相学习');cap(t,40,T.off,'繁殖季蟾蜍扎堆上岸，正好成了一场盛宴');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'凶手一直在头顶盘旋',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    pond(960,780,a,WARM);toad(760,820,1.1,a,1,WARM);toad(1160,820,1.1,a,1,WARM);crow(1500,480,1.2,a,WARM);
    cap(t,T.off+.4,T.end,'没有诅咒，也没有毒水，只有一群聪明的乌鸦');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"爆炸"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是乌鸦的一顿饭',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1600,480,46.2,t,RED,90,-0.14);
    txt('资料：德国兽医 Frank Mutschmann，2005 · 乌鸦啄肝说为一种解释',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你见过动物离奇死亡吗？评论区报案',GREEN);}
}
function coverScene(){pond(1300,880,0.7);toad(1230,880,1.6,1,2.2,TOAD);burst(1680,900,0.35,1);crow(1620,460,1.4,1);
  txt('池塘里的蟾蜍',560,320,104,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('一只只炸开了',560,470,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1000只',330,800,-1,0,GREEN,60,-0.1);}
