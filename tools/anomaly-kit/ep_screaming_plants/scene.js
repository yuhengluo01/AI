// CASE 121 植物会尖叫：Khait 等 2023《Cell》（特拉维夫大学 Lilach Hadany 团队）：缺水或被剪断茎的番茄、烟草会发出约 40–80 kHz 的超声"咔哒"声，
// 受胁迫时每小时约 30–50 次，健康植物很少；机器学习能分辨缺水/剪断与植物种类。机制未定，一种解释：茎内导管气泡形成与破裂（空穴化）。
const EP={caseNo:'121',name:'温室里的尖叫',sfx:{ghost:[11.3,12.9,14.6],stings:[13.8],blips:[1.2,1.6,2.3,3.1,11.6,12.2,12.5,13.3,17.4,18.2,22,22.4,23,26,26.5,27.4,32.4,33,38.6,39.2],whisper:[10,16]}};
// 盆栽番茄 wilt:0..1 枯萎，cut:剪断
function plant(x,y,s,a,wilt=0,cut=0,c=GREEN){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-60,0],[60,0],[45,90],[-45,90],[-60,0]],CYAN,3,true,a);
  const w=wilt;const top=[lerp(0,60,w),lerp(-260,-170,w)];
  if(cut){line([[0,0],[0,-90]],c,4,true,a);line([[-14,-96],[14,-84]],RED,4,true,a);ctx.save();ctx.translate(90,60);ctx.rotate(1.3);line([[0,-100],[0,-260]],c,4,true,a*0.7);ctx.restore();}
  else{line([[0,0],[0,-120],[top[0]*0.5,-200+w*40],top],c,4,true,a);
    for(const [yy,sd] of [[-90,-1],[-140,1],[-190,-1],[-230,1]]){const by=yy+w*(yy<-150?40:15);const bx=(yy<-150?top[0]*0.4:0);
      line([[bx,by],[bx+sd*60,by-30+w*70],[bx+sd*100,by-10+w*110]],c,3,true,a*0.9);}
    if(w<0.5){circ(30,-130,14,RED,3,a*(1-w*2),'rgba(255,59,59,.3)');circ(-34,-170,12,RED,3,a*(1-w*2),'rgba(255,59,59,.3)');}}
  ctx.restore();}
function mic(x,y,s,a){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);rect(-16,-60,32,70,CYAN,3,a,'rgba(0,20,15,.6)');line([[0,10],[0,90]],CYAN,3,true,a);line([[-30,90],[30,90]],CYAN,3,true,a);ctx.restore();}
// 波形：clicks 时刻 列表（相对 t 滚动）
function scope(x,y,w,h,t,a,rate=1,col=GREEN,lab='ULTRASOUND'){if(a<=0)return;rect(x-w/2,y-h/2,w,h,CYAN,3,a,'rgba(0,20,15,.6)');txt(lab,x-w/2+20,y-h/2+28,24,col,{f:MONO,al:'left',a});
  const P=[];const r=rng(5);const N=260;for(let i=0;i<=N;i++){const u=i/N;const tt=t-(1-u)*3;const k=Math.floor(tt*rate*2.2);const rr=rng(k*7+3);const ph=tt*rate*2.2-k;let v=(rng(i*13+Math.floor(t*30))()-.5)*6;
    if(rate>0&&rr()<0.7&&ph<0.08)v+=Math.sin(ph*300)*(h*0.38)*(1-ph/0.08);P.push([x-w/2+20+u*(w-40),y+18+v]);}
  line(P,col,2.5,true,a);}
function ear(x,y,s,a,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=5;ctx.shadowColor=c;ctx.shadowBlur=12;
  ctx.beginPath();ctx.moveTo(-20,60);ctx.bezierCurveTo(-60,40,-60,-80,10,-80);ctx.bezierCurveTo(70,-80,70,0,30,20);ctx.bezierCurveTo(10,30,20,60,-20,60);ctx.stroke();ctx.beginPath();ctx.arc(8,-20,22,3.6,6.8);ctx.stroke();ctx.restore();}
function greenhouse(t,a){line([[200,860],[200,440],[960,280],[1720,440],[1720,860]],CYAN,3,true,a*0.6);line([[200,860],[1720,860]],CYAN,3,true,a*0.6);
  for(let x=360;x<1720;x+=160)line([[x,860],[x,x<960?440-(x-200)*0.21:280+(x-960)*0.21]],CYAN,1.5,false,a*0.25);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'深夜的温室里，有东西在尖叫',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'人耳一片死寂，录音仪却在疯狂跳动');
    [560,960,1360].forEach((x,i)=>plant(x,840,0.95,a*seg(t,.3+i*.2,.8+i*.2),0.3));scope(W/2,450,900,150,t,a*seg(t,1,1.4),2);
    ghost(1700,620,1,a*flashA(t,[1.9,2.9,3.7],0.13));stamp('未解之谜',1620,920,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'以色列 · 特拉维夫大学',PAPER,215,64);
    plant(560,780,1.1,a*seg(t,4.9,5.4),0);mic(820,770,1,a*seg(t,5.4,5.8));
    [['一盆盆番茄和烟草',PAPER],['旁边放上超声波麦克风',CYAN],['一整夜，没人说话',DIM]].forEach(([s,c],i)=>txt(s,1300,480+i*100,46,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'研究者把植物和麦克风关进隔音箱');cap(t,7.5,T.night+.2,'想听听：植物在没人的时候，会不会发出声音');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    greenhouse(t,a);[520,820,1120,1420].forEach((x,i)=>plant(x,800,0.9,a,0.2+i*0.1));
    scope(W/2,420,900,150,t,a*seg(t,11.2,11.6),seg(t,11,15)*4,RED);
    if(flashA(t,[11.3,12.9,14.6],0.15)){ghost(1700,600,1.5,0.9);ghost(300,620,1.1,0.55);}
    cap(t,T.night+.3,12.1,'温室里一片寂静，什么也听不见……');cap(t,12.2,14.4,'可录音仪上，跳出一串又一串尖峰','#d9e6e2');
    cap(t,14.5,T.foil,'声音来自……那些植物',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'只有"受了罪"的植物在响',PAPER,215,70);
    plant(420,800,1.05,a,0);plant(860,800,1.05,a*seg(t,16.6,17),0.85);plant(1300,800,1.05,a*seg(t,17.4,17.8),0,1);
    txt('健康',420,470,40,GREEN,{f:SANS,w:700,a});txt('5 天没浇水',860,470,40,WARM,{f:SANS,w:700,a:a*seg(t,16.6,17)});txt('茎被剪断',1300,470,40,RED,{f:SANS,w:700,a:a*seg(t,17.4,17.8)});
    cap(t,T.foil+.4,18.4,'健康的植物几乎安静，缺水、被剪的却"叫"个不停');cap(t,18.5,T.hit,'越难受，声音越多');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'植物真的会"叫"！',RED,215,100,{pop:1,fi:.02});
    scope(W/2,560,1300,260,t,a,4,RED,'TOMATO · DROUGHT');
    cap(t,T.hit+.6,23,'2023 年，这项研究发表在顶级期刊《Cell》上');cap(t,23.1,T.trace,'声音像一声声"咔哒"，在 1 米多外都能录到');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：一株植物，一小时"叫"几次？',PAPER,215,62);
    bar(640,460,900,70,0.03,'健康','≈ 0–1 次',25.6,t,GREEN);bar(640,600,900,70,0.7,'缺水 / 剪断','约 30–50 次',26.4,t,RED);
    cap(t,T.trace+.4,27.6,'受胁迫的植物，每小时能发出约 30–50 次声音');cap(t,27.7,T.reveal,'电脑甚至能听出：它是渴了，还是被剪了');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('40–80 kHz',600,400,140,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('超声波，人耳听不到',600,540,46,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    const b=a*seg(t,31.8,32.2);const X0=1120,X1=1800;line([[X0,760],[X1,760]],DIM,3,false,b);
    for(const [f,l] of [[0,'0'],[20,'20k'],[40,'40k'],[80,'80k']]){const x=X0+(X1-X0)*f/90;line([[x,750],[x,770]],DIM,2,false,b);txt(l,x,800,26,DIM,{f:MONO,a:b});}
    rect(X0,640,(X1-X0)*20/90,90,CYAN,2,b,'rgba(127,232,255,.18)');txt('人耳',X0+(X1-X0)*10/90,600,32,CYAN,{f:SANS,w:700,a:b});
    rect(X0+(X1-X0)*40/90,640,(X1-X0)*40/90,90,RED,2,b*seg(t,32.6,33),'rgba(255,59,59,.25)');txt('植物',X0+(X1-X0)*60/90,600,32,RED,{f:SANS,w:700,a:b*seg(t,32.6,33)});
    cap(t,T.reveal+.6,33.9,'它们的"尖叫"远高于人耳上限 20 kHz');cap(t,34,T.eye,'所以几千年来，我们一直以为植物是安静的');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'声音是怎么发出来的？',PAPER,215,64);
    // 茎内导管：水柱 + 气泡破裂
    rect(360,400,160,460,GREEN,3,a,'rgba(109,255,192,.05)');for(let i=0;i<5;i++){const yy=860-((t*120+i*92)%460);circ(440,yy,10,CYAN,2,a*0.8);}
    const k=(t*2)%1;circ(440,600,10+k*60,RED,3,a*(1-k));txt('咔！',560,600,48,RED,{f:SANS,w:900,al:'left',a:a*(1-k)});
    txt('茎里的输水管',440,360,34,PAPER,{f:SANS,w:700,a});
    txt('缺水时，水柱被拉断',1200,500,46,PAPER,{f:SANS,w:700,a:a*seg(t,37.8,38.2)});txt('气泡产生、破裂 → 咔哒声',1200,600,46,WARM,{f:SANS,w:700,a:a*seg(t,38.6,39)});
    txt('（一种解释：空穴化）',1200,700,38,DIM,{f:SANS,w:700,a:a*seg(t,39.2,39.6)});
    cap(t,T.eye+.4,39.9,'科学家推测：缺水时，茎里输水管中的水柱被拉断');cap(t,40,T.off,'气泡突然形成、破裂，就发出"咔"的一声');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'浇上水，尖叫就停了',PAPER,215,72);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    plant(860,800,1.2,a,lerp(0.8,0,seg(t,42.3,44.2)),0,WARM);for(let i=0;i<8;i++){const yy=420+((t*300+i*60)%200);line([[1040+i*10,yy],[1040+i*10,yy+20]],CYAN,3,true,a*0.8);}
    scope(1450,560,520,150,t,a,0,GREEN,'QUIET');
    cap(t,T.off+.4,T.end,'有人推测，飞蛾、老鼠这些动物可能听得见');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"尖叫"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是植物在喊渴',760,560,88,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Khait et al. 2023《Cell》· 特拉维夫大学 · 空穴化为一种解释，动物能否听见尚待研究',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你家的植物"叫"过吗？评论区报案',GREEN);}
}
function coverScene(){plant(1380,820,1.4,1,0.6);scope(1380,380,700,140,8,1,4,RED);ghost(1800,620,1,0.45);
  txt('深夜温室里传来尖叫',580,330,92,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('叫的竟是番茄',580,490,100,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('80kHz',420,740,-1,0,GREEN,76,-0.1);}
