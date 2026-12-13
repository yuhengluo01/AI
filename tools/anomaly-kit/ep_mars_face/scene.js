// CASE 111 火星人脸：1976.7.25 海盗 1 号轨道器在火星 Cydonia 地区拍到一座“人脸”山丘（照片 35A72），约 2 公里宽；NASA 发布时就说是光影造成的错觉；
// 1998、2001 年火星全球勘测者（MGS）高分辨率照片显示只是一座风化的台地（mesa）；低分辨率（约 50 米/像素）+ 低太阳角阴影 + 数据缺失黑点，被大脑补成一张脸；
// 空想性错视（pareidolia）：人脑对脸极敏感，脑电 N170 成分约 170 毫秒就对脸起反应。
const EP={caseNo:'111',name:'火星上的脸',sfx:{ghost:[11.4,13.0,14.5],stings:[11.4,13.0,14.5],blips:[17,17.7,18.4,26,26.8,27.6,28.4,32.4,33.4,38,38.8,39.6],whisper:[9.6,16]}};
// 台地：f=脸的程度(0..1)，用阴影线画五官；mesa=风化轮廓细节
function mesa(x,y,s,a,f=1,c=PAPER,det=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const r=rng(9);const pts=[];for(let i=0;i<=40;i++){const q=i/40*6.283;const rr=1+(det?(r()-.5)*0.18*det:0);pts.push([Math.sin(q)*150*rr,-Math.cos(q)*190*rr]);}
  ctx.globalAlpha*=a;ctx.fillStyle='rgba(180,150,120,.08)';ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.fill();ctx.globalAlpha/=1;
  line(pts,c,4,true,1);
  if(f>0){ctx.save();ctx.globalAlpha*=f;ctx.fillStyle='rgba(0,0,0,.75)';ctx.shadowColor=c;ctx.shadowBlur=8;
    for(const sx of[-1,1]){ctx.beginPath();ctx.ellipse(sx*55,-50,34,16,sx*0.12,0,6.28);ctx.fill();}
    ctx.beginPath();ctx.moveTo(0,-30);ctx.lineTo(-18,40);ctx.lineTo(14,44);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.ellipse(0,100,56,12,0,0,6.28);ctx.fill();ctx.restore();
    line([[-90,-50],[-20,-50]],c,2,false,f*0.6);line([[20,-50],[90,-50]],c,2,false,f*0.6);line([[-56,100],[56,100]],c,3,true,f*0.8);}
  if(det>0){for(let i=0;i<9;i++){const yy=-150+i*36;line([[-120+Math.abs(i-4)*12,yy],[120-Math.abs(i-4)*12,yy+((i%2)?8:-6)]],CYAN,1.5,false,det*0.45);}}
  ctx.restore();}
function mars(x,y,R,a){if(a<=0)return;ctx.save();ctx.globalAlpha*=a;const g=ctx.createRadialGradient(x-R*0.3,y-R*0.3,10,x,y,R);g.addColorStop(0,'rgba(200,90,60,.35)');g.addColorStop(1,'rgba(80,20,10,.15)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R,0,6.28);ctx.fill();ctx.restore();circ(x,y,R,'#ff8a5c',3,a);}
function orbiter(x,y,s,a){if(a<=0)return;rect(x-20*s,y-14*s,40*s,28*s,CYAN,3,a);line([[x-80*s,y],[x-20*s,y]],CYAN,3,true,a);line([[x+20*s,y],[x+80*s,y]],CYAN,3,true,a);rect(x-110*s,y-16*s,30*s,32*s,CYAN,2,a);rect(x+80*s,y-16*s,30*s,32*s,CYAN,2,a);}
function pix(x,y,a,n,f){if(a<=0)return;const sz=360/n;const r=rng(3);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const u=(i+.5)/n*2-1,v=(j+.5)/n*2-1;let d=Math.hypot(u*1.25,v)<0.95?0.35:0.06;
  if(f){if(Math.hypot((u+0.37)*2,(v+0.27)*4)<1||Math.hypot((u-0.37)*2,(v+0.27)*4)<1||Math.hypot(u*1.6,(v-0.52)*6)<1)d=0.02;}d+=(r()-.5)*0.08;
  ctx.save();ctx.globalAlpha=a;ctx.fillStyle=`rgba(233,210,190,${clamp(d)})`;ctx.fillRect(x-180+i*sz,y-180+j*sz,sz-1,sz-1);ctx.restore();}rect(x-180,y-180,360,360,CYAN,2,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'火星上有张巨脸在盯着我们',PAPER,215,92,{pop:1});sub(t,.9,T.lab,'1976 年，NASA 亲手拍下了它');
    mars(960,640,260,a*seg(t,.4,.9));mesa(960,640,0.9,a*seg(t,1,1.6),seg(t,1.4,2.2));
    ghost(1460,640,1.1,a*flashA(t,[1.9,2.7,3.5],0.14));stamp('未解之谜',1640,880,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1976 年 7 月 · 海盗 1 号 · 火星 Cydonia',PAPER,215,60);
    mars(560,900,360,a*seg(t,4.9,5.4));orbiter(560+Math.sin(t*0.6)*40,440,1.2,a*seg(t,5.2,5.6));
    for(let k=0;k<3;k++)line([[560,470],[480+k*80,620]],'rgba(127,232,255,.5)',2,false,a*seg(t,5.8,6.2)*(0.5+0.5*Math.sin(t*4+k)));
    [['为着陆器找落脚点',PAPER],['给一片平原拍照',CYAN],['照片编号 35A72',WARM]].forEach(([s,c],i)=>txt(s,1460,470+i*90,46,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'NASA 的海盗 1 号，正在火星轨道上侦察');cap(t,7.5,T.night+.2,'它要为着陆器寻找一块安全的平地');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    const rv=seg(t,10.4,13.2);ctx.save();ctx.beginPath();ctx.rect(600,330,720,560*rv+10);ctx.clip();mesa(960,610,1.25,a,1,'rgb(200,190,180)');ctx.restore();
    if(rv<1)line([[600,330+560*rv],[1320,330+560*rv]],GREEN,3,true,a);
    if(flashA(t,[11.4,13.0,14.5],0.16)){ghost(420,620,1.8,0.95);ghost(1520,620,1.2,0.55);}
    if(t>14.3)glowDot(960-69,548,40,'rgba(255,40,40,.5)',a),glowDot(960+69,548,40,'rgba(255,40,40,.5)',a);
    cap(t,T.night+.3,12.6,'照片一行一行传回地球……');cap(t,12.7,14.2,'一张约 2 公里宽的人脸，正仰面望着天空','#d9e6e2');
    cap(t,14.3,T.foil,'眼睛、鼻子、嘴巴，一样不少',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'传言越传越离谱',PAPER,215,70);
    [['外星文明的雕像',400,16.5],['旁边还有"金字塔"',960,17.2],['NASA 在隐瞒真相',1520,17.9]].forEach(([s,x,t0],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-230,420,460,260,i==2?RED:PAPER,3,ca,'rgba(233,243,238,.04)');txt('号外',x,480,34,RED,{f:SERIF,w:900,a:ca});txt(s,x,580,40,i==2?RED:PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.foil+.4,18.4,'书、电影、小报，把它炒成了外星人遗迹');cap(t,18.5,T.hit,'几十年里，人们一直等着看它的真面目');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'高清照片：脸不见了！',RED,215,96,{pop:1,fi:.02});
    mesa(560,600,1,a,1,'rgb(200,190,180)');txt('1976 · 海盗 1 号',560,850,34,DIM,{f:SANS,w:700,a});
    const ca=a*seg(t,21.4,21.8);mesa(1360,600,1,ca,0,'rgb(200,190,180)',1);txt('2001 · 火星全球勘测者',1360,850,34,GREEN,{f:SANS,w:700,a:ca});
    txt('→',960,600,90,RED,{f:MONO,a:ca});
    cap(t,T.hit+.6,23,'2001 年，火星全球勘测者拍下高清照片');cap(t,23.1,T.trace,'那只是一座被风化的平顶山丘');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：脸是怎么"拼"出来的？',PAPER,215,64);
    pix(560,580,a*seg(t,25.3,25.7),12,1);txt('约 50 米 / 像素',560,820,36,RED,{f:MONO,a:a*seg(t,25.6,26)});
    [['低清：细节全糊成色块',CYAN],['斜阳：阴影像眼窝和嘴',WARM],['传输缺失：黑点像鼻孔',RED]].forEach(([s,c],i)=>txt(s,1060,460+i*110,44,c,{f:SANS,w:700,al:'left',a:a*seg(t,26.2+i*.8,26.6+i*.8)}));
    cap(t,T.trace+.4,27.6,'当年的照片一个像素约 50 米，细节全糊在一起');cap(t,27.7,T.reveal,'傍晚斜照的阴影，刚好落在"眼睛"和"嘴"的位置');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('空想性错视',620,420,130,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('Pareidolia：把随机图案看成脸',620,570,38,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    const ca=a*seg(t,32,32.4);[[1260,470],[1460,470]].forEach(([x,y])=>circ(x,y,30,CYAN,4,ca));line([[1290,640],[1430,640]],CYAN,5,true,a*seg(t,32.5,32.9));
    txt('≈ 0.17 秒',1360,780,60,GREEN,{f:MONO,a:a*seg(t,33.2,33.6),glow:'rgba(109,255,192,.6)'});
    cap(t,T.reveal+.6,33.9,'两个点加一条线，大脑就会立刻认成一张脸');cap(t,34,T.eye,'脑电显示：看到"脸"约 0.17 秒，专门的反应就出现了');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么到处都能看到脸？',PAPER,215,64);
    [['宁可认错','漏看一张脸，代价更大',440,37.4,CYAN],['自动补全','缺的细节由大脑脑补',960,38.2,RED],['越暗越模糊','越容易"看见"',1480,39,WARM]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-230,380,460,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,44,c,{a:ca});txt(s,x,570,30,PAPER,{f:SANS,w:700,a:ca});});
    txt('插座、云朵、墙上的霉斑……都是同一个原理',W/2,740,32,DIM,{f:SANS,w:500,a:a*seg(t,39.6,40)});
    cap(t,T.eye+.4,39.9,'对祖先来说，把影子当成人，远比漏掉真人安全');cap(t,40,T.off,'所以我们的大脑，天生就爱在混乱里找脸');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'看清了，脸就散了',PAPER,215,70);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    mesa(960,620,1.1,a,1-seg(t,42.3,43.6),WARM,seg(t,42.3,43.6));
    cap(t,T.off+.4,T.end,'光线一变、分辨率一高，那张脸就只剩下石头');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('火星上的"人脸"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('其实长在你的大脑里',760,560,92,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：NASA 海盗 1 号照片 35A72（1976）· NASA/JPL 火星全球勘测者 2001 高清图 PIA03225',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你在哪儿见过"脸"？评论区报案',GREEN);}
}
function coverScene(){mars(1420,620,300,1);mesa(1420,620,1.1,1,1,'rgb(210,195,185)');glowDot(1420-76,565,40,'rgba(255,40,40,.5)');glowDot(1420+76,565,40,'rgba(255,40,40,.5)');
  txt('火星巨脸盯着地球',580,330,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('高清照一拍全露馅',580,490,96,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1976',420,740,-1,0,GREEN,80,-0.1);}
