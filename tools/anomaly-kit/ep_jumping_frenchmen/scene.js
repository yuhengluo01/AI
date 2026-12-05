// CASE 096 跳跳的法国人 Jumping Frenchmen of Maine：1878 年纽约神经科医生 George Miller Beard 在缅因穆斯黑德湖一带调查法裔加拿大伐木工；
// 被突然吓到就跳起、尖叫、乱打，会照做突然下达的命令（甚至打亲人），有的会重复别人的话（echolalia）和动作（echopraxia）；记录约 50 例，其中 14 人来自 4 个家族；
// 1980 年代 Saint-Hilaire 等研究 8 名患者，认为是心理性的、由伐木营地环境触发；一种解释：封闭营地里反复被恶作剧惊吓、受关注而强化的习得行为。类似：马来 latah、西伯利亚 myriachit
const EP={caseNo:'096',name:'跳跳伐木工',sfx:{ghost:[11.2,13.2,14.7],stings:[12.0,13.9],blips:[22.4,26,26.8,27.6,32.2,33.4,38,38.8,39.6],whisper:[9.6,16]}};
function pine(x,y,s,a,c=CYAN){if(a<=0)return;line([[x,y],[x,y-40*s]],c,4,true,a);for(let k=0;k<3;k++){const yy=y-40*s-k*55*s,w=(80-k*20)*s;line([[x-w,yy],[x,yy-90*s],[x+w,yy],[x-w,yy]],c,3,true,a);}}
function cabin(x,y,a,c=CYAN,lit=0){if(a<=0)return;line([[x-150,y],[x-150,y-130],[x,y-210],[x+150,y-130],[x+150,y],[x-150,y]],c,4,true,a);
  for(let k=1;k<4;k++)line([[x-150,y-k*32],[x+150,y-k*32]],c,1.5,false,a*0.4);rect(x-100,y-110,60,50,WARM,3,a,`rgba(255,207,122,${0.1+0.5*lit})`);rect(x+20,y-90,60,90,c,3,a);}
function axe(x,y,a,c=PAPER){line([[x,y],[x+20,y-120]],c,4,true,a);line([[x+8,y-110],[x+50,y-130],[x+44,y-100],[x+14,y-96]],c,3,true,a);}
function jumper(x,y,s,a,c,jump){ // jump 0..1：跳起、手臂举高
  if(a<=0)return;const j=Math.sin(clamp(jump)*Math.PI);ctx.save();ctx.translate(x,y-j*90*s);ctx.scale(s,s);
  headAt(0,-170,26,c,a);line([[0,-144],[0,-60]],c,4,true,a);
  line([[lerp(-38,-66,j),lerp(-100,-185,j)],[0,-125],[lerp(38,66,j),lerp(-100,-185,j)]],c,3.5,true,a);line([[lerp(-26,-40,j),lerp(0,-20,j)],[0,-60],[lerp(26,40,j),lerp(0,-20,j)]],c,3.5,true,a);
  if(j>0.3){line([[-70,-200],[-90,-215]],RED,3,true,a*j);line([[70,-200],[90,-215]],RED,3,true,a*j);line([[0,-225],[0,-245]],RED,3,true,a*j);}ctx.restore();}
function startleGraph(x,y,w,h,a,t,p,amp=1,c=RED){if(a<=0)return;line([[x,y+h],[x+w,y+h]],DIM,2,false,a);line([[x,y],[x,y+h]],DIM,2,false,a);
  const pts=[];const n=Math.floor(160*p);for(let i=0;i<=n;i++){const u=i/160;let v=0.04*Math.sin(u*80);if(u>0.4){const d=u-0.4;v+=amp*Math.exp(-d*14)*Math.sin(d*60)*(d<0.02?d/0.02:1);}pts.push([x+u*w,y+h*0.6-v*h*0.55]);}
  if(pts.length>1)line(pts,c,3,true,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'一拍肩，他就跳起来尖叫',PAPER,215,88,{pop:1});sub(t,.9,T.lab,'让他打人——他真的会打');
    jumper(960,820,1.4,a*seg(t,.3,.7),PAPER,seg(t,1.6,2.2)-seg(t,2.6,3.2));personStand(700,820,1.2,a*seg(t,.4,.8),DIM);
    stamp('人体怪象',1600,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'美国缅因州 · 穆斯黑德湖 · 19 世纪',PAPER,215,64);
    line([[200,820],[1720,820]],CYAN,3,true,a);cabin(760,820,a*seg(t,4.8,5.2),CYAN,0.6);[300,420,1260,1420,1580].forEach((x,i)=>pine(x,820,1.1-i%2*0.2,a*seg(t,4.9+i*.1,5.3+i*.1)));
    personStand(1040,820,1,a*seg(t,6,6.4));axe(1080,820,a*seg(t,6.2,6.6));ghost(1680,560,1.1,a*seg(t,7.8,8.4)*(0.4+0.3*Math.sin(t*9)));
    cap(t,T.lab+.4,7.2,'19 世纪，缅因北部的原始森林里住着法裔伐木工');cap(t,7.3,T.night+.2,'营地里流传一种怪病，人们叫它“跳跳的法国人”');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    line([[200,820],[1720,820]],gr,2,true,a*0.6);cabin(420,820,a*0.7,gr,0.2);pine(1600,820,1.2,a*0.6,gr);
    const jj=Math.max(seg(t,11.2,11.5)-seg(t,11.7,12.1),seg(t,13.2,13.5)-seg(t,13.7,14.1),seg(t,14.7,15)-seg(t,15.2,15.6));
    jumper(960,820,1.3,a,PAPER,jj);if(flashA(t,[11.2,13.2,14.7],0.15))ghost(1240,600,1.9,0.9);
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.4,'深夜营地，有人在他背后突然大喊一声');cap(t,12.5,15.1,'他整个人弹起来，尖叫，手里的东西乱扔','#d9e6e2');
    cap(t,15.2,T.foil,'有人喊“打他！”——他真的一拳挥了出去',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'1878 年，一位医生赶到了营地',PAPER,215,72);
    personStand(620,820,1.3,a*seg(t,16.2,16.6),GREEN);txt('George M. Beard',620,450,44,GREEN,{f:MONO,a:a*seg(t,16.5,16.9)});txt('纽约 · 神经科医生',620,510,32,DIM,{f:SANS,w:500,a:a*seg(t,16.7,17.1)});
    jumper(1260,820,1.3,a*seg(t,16.4,16.8),PAPER,seg(t,19.6,19.9)-seg(t,20.2,20.6));
    txt('中邪？',1500,520,56,RED,{a:a*seg(t,18.4,18.7)});txt('还是病？',1500,600,56,CYAN,{a:a*seg(t,18.8,19.1)});
    cap(t,T.foil+.4,18.4,'1878 年，纽约神经科医生 George Beard 来到缅因');cap(t,18.5,T.hit,'他亲自上手测试：这到底是中邪，还是病？');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'是失控的惊跳反射！',RED,215,100,{pop:1,fi:.02});
    startleGraph(280,420,860,400,a*seg(t,21.1,21.3),t,seg(t,21.3,22.6),1.25);txt('惊吓',280+860*0.4,850,32,WARM,{f:SANS,w:700,a:a*seg(t,21.8,22.1)});
    txt('一吓就跳',1500,470,52,PAPER,{f:SANS,w:700,a:a*seg(t,22.4,22.7)});txt('跟着重复别人的话',1500,570,44,PAPER,{f:SANS,w:700,a:a*seg(t,22.8,23.1)});txt('照做突然的命令',1500,670,44,RED,{f:SANS,w:700,a:a*seg(t,23.2,23.5)});
    cap(t,T.hit+.6,23.3,'Beard 发现：他们的惊跳反应被放大到了极点');cap(t,23.4,T.trace,'一吓就跳、跟着学别人说话，还会照做命令');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：约 50 个“跳跳人”',PAPER,215,64);
    for(let i=0;i<50;i++){const r=Math.floor(i/10),c=i%10,fam=i<14;const ca=a*seg(t,25.3+i*.025,25.6+i*.025);personStand(300+c*82,470+r*95,0.42,ca,fam&&t>26.6?RED:CYAN);}
    txt('14 人',1460,500,96,RED,{f:MONO,a:a*seg(t,26.6,27),glow:'rgba(255,60,60,.6)'});txt('来自同 4 个家族',1460,610,44,PAPER,{f:SANS,w:700,a:a*seg(t,27,27.4)});
    txt('几乎都在伐木营地待过',1460,720,38,GREEN,{f:SANS,w:700,a:a*seg(t,28.2,28.6)});
    cap(t,T.trace+.4,27.6,'记录到约 50 例，其中 14 人来自 4 个家族');cap(t,27.7,T.reveal,'而且几乎都在与世隔绝的伐木营地里干过活');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('< 0.1 s',560,440,150,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('惊跳反射：不经思考',560,590,48,PAPER,{f:SANS,w:700,a:a*seg(t,31.8,32.2)});
    brain(1360,560,1.6,CYAN,a*seg(t,32,32.4));const sp=seg(t,32.6,33.4);line([[1380,640],[1380,640+sp*140],[1400,640+sp*220]],RED,6,true,a*seg(t,32.4,32.6));
    txt('脑干 → 肌肉',1600,800,40,RED,{f:SANS,w:700,a:a*seg(t,33.2,33.6)});txt('大脑皮层还没反应过来',1360,330,32,DIM,{f:SANS,w:500,a:a*seg(t,33.6,34)});
    cap(t,T.reveal+.6,34.2,'惊跳反射走脑干的“快车道”，不到 0.1 秒就动了');cap(t,34.3,T.eye,'还没来得及思考，身体已经跳起来了');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么越吓越跳？（一种解释）',PAPER,215,64);
    [['封闭营地','无聊、压抑',440,37.4,CYAN],['互相捉弄','天天被吓',960,38.2,WARM],['反复强化','变成习惯',1480,39,RED]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,420,440,280,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,510,52,c,{a:ca});txt(s,x,620,32,PAPER,{f:SANS,w:700,a:ca});if(i)line([[x-300,560],[x-232,560],[x-250,546]],c,3,true,ca);});
    txt('马来西亚 latah · 西伯利亚 myriachit 也有类似现象',960,800,32,DIM,{f:SANS,w:500,a:a*seg(t,39.6,40)});
    cap(t,T.eye+.4,39.9,'1980 年代的研究认为：它更像心理和环境造成的');cap(t,40,T.off,'在封闭营地里被反复捉弄，反应被一次次放大');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'没有附身，只有被放大的本能',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    line([[200,820],[1720,820]],WARM,3,true,a);cabin(600,820,a,WARM,1);personStand(1100,820,1.2,a,WARM);personStand(1260,820,1.2,a,WARM);
    cap(t,T.off+.4,T.end,'每个人都有惊跳反射，他们只是被“训练”过头了');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"中邪的伐木工"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是一个被放大的惊跳反射',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：George M. Beard 1878/1880 · Saint-Hilaire 等 1986 · Public Domain Review',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你被吓得最夸张的一次是什么？评论区报案',GREEN);}
}
function coverScene(){line([[1000,880],[1820,880]],CYAN,3,true,1);cabin(1640,880,1,CYAN,0.6);pine(1100,880,1.1,1);jumper(1340,880,1.3,1,PAPER,0.5);ghost(1100,560,0.9,0.4);
  txt('一拍肩',540,330,120,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('他就跳起来？',540,490,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('<0.1s',420,770,-1,0,GREEN,72,-0.1);}
