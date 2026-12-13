// CASE 110 Wow! 信号：1977.8.15 美国俄亥俄州立大学“大耳朵”射电望远镜（SETI 搜寻），收到一段约 72 秒的窄带强信号，频率接近 1420 MHz（氢原子 21 厘米线）；
// 几天后 Jerry Ehman 翻看打印纸，用红笔圈出 6EQUJ5 并写下 Wow!；此后多次在同一天区搜寻都没再出现；
// 一种解释：2024 年 Abel Méndez 等（Arecibo Wow! I, arXiv:2408.08513）认为是冷氢云被磁星耀发等突发辐射源短暂增亮；至今没有定论，外星来源未被证实。
const EP={caseNo:'110',name:'72 秒的信号',sfx:{ghost:[11.2,12.9,14.4],stings:[11.2,12.9,14.4],blips:[17.2,17.8,22.2,22.8,26,26.8,27.6,28.4,32.2,33.4,38,38.8,39.6],whisper:[9.6,16]}};
const CH='6EQUJ5';
function bigEar(x,y,s,a,c=CYAN){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  // 平面反射面 + 抛物面墙（侧视示意）
  line([[-300,0],[300,0]],c,4,true,a);for(let i=-280;i<=280;i+=40)line([[i,0],[i+20,-10]],c,1.5,false,a*0.4);
  ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=14;ctx.beginPath();ctx.moveTo(220,0);ctx.quadraticCurveTo(320,-120,300,-260);ctx.stroke();ctx.restore();
  line([[-300,0],[-300,-160]],c,4,true,a);line([[-300,-160],[-260,-170]],c,3,true,a);
  line([[-60,0],[-60,-80],[60,-80],[60,0]],c,3,true,a*0.8);txt('BIG EAR',0,-40,22,c,{f:MONO,a:a*0.8});ctx.restore();}
function printout(t,x,y,a,rows,hi=0,circle=0,wow=0){if(a<=0)return;
  rect(x-170,y-260,340,520,PAPER,3,a,'rgba(233,243,238,.05)');
  for(let i=0;i<10;i++){circ(x-150,y-235+i*52,5,DIM,1.5,a*0.6);circ(x+150,y-235+i*52,5,DIM,1.5,a*0.6);}
  const r=rng(77);const start=10-rows;
  for(let i=0;i<10;i++){if(i<start)continue;const k=i-4;const isC=k>=0&&k<6;
    for(let j=0;j<4;j++){let ch=r()<0.75?'1':(r()<0.5?' ':String(2+Math.floor(r()*3)));if(j==1&&isC)ch=CH[k];
      const col=(j==1&&isC&&hi>0)?RED:'rgba(233,243,238,.75)';txt(ch,x-90+j*60,y-235+i*52,34,col,{f:MONO,a,glow:j==1&&isC&&hi>0?'rgba(255,60,60,.7)':null});}}
  if(circle>0){ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=RED;ctx.lineWidth=4;ctx.shadowColor=RED;ctx.shadowBlur=12;ctx.beginPath();ctx.ellipse(x-30,y-235+6.5*52,34,170,0,-1.57,-1.57+6.283*circle);ctx.stroke();ctx.restore();}
  if(wow>0)txt('Wow!',x+260,y-30,70,RED,{f:SERIF,w:900,a:a*wow,rot:-0.12,glow:'rgba(255,60,60,.6)'});}
function sky(t,a){if(a<=0)return;const r=rng(5);for(let i=0;i<70;i++){const x=r()*W,y=150+r()*500;glowDot(x,y,4+r()*6,'rgba(233,243,238,.7)',a*(0.4+0.4*Math.sin(t*2+i)));}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);sky(t,a*0.7);
    title(t,0,T.lab,'外星人给地球发来信号？',PAPER,215,96,{pop:1});sub(t,.9,T.lab,'它响了 72 秒，然后永远消失了');
    bigEar(700,820,1,a*seg(t,.5,.9));waves(1000,420,30,RED,t,a*seg(t,1.2,1.8),5,2.2,3.0);
    ghost(1400,640,1.1,a*flashA(t,[1.9,2.7,3.5],0.14));stamp('未解之谜',1640,880,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1977 年 8 月 15 日 · 美国俄亥俄州',PAPER,215,62);
    bigEar(560,800,1,a*seg(t,4.9,5.4));
    [['"大耳朵"射电望远镜',PAPER],['正在搜寻外星文明',CYAN],['夜里没人盯着屏幕',WARM]].forEach(([s,c],i)=>txt(s,1460,470+i*90,46,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'它日夜对着天空，监听来自宇宙的无线电');cap(t,7.5,T.night+.2,'电脑把听到的强度，一格一格打印在纸上');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    printout(t,960,560,a,Math.min(10,Math.floor(seg(t,10.2,13.6)*10)+1),t>12.6?1:0);
    if(flashA(t,[11.2,12.9,14.4],0.16)){ghost(520,620,1.8,0.95);ghost(1460,620,1.2,0.55);}
    cap(t,T.night+.3,12.4,'深夜，打印机一行行吐出数字：1、1、1……');cap(t,12.5,14.2,'突然，一串字母冒了出来：6、E、Q、U、J、5','#d9e6e2');
    cap(t,14.3,T.foil,'字母越往后，代表信号越强',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'几天后，有人翻看打印纸',PAPER,215,66);
    printout(t,700,600,a,10,1,seg(t,17,18.2),seg(t,18.4,18.8));
    [['U ≈ 背景噪声 30 倍',RED],['此前从没见过',WARM]].forEach(([s,c],i)=>txt(s,1400,520+i*110,46,c,{f:SANS,w:700,a:a*seg(t,18.8+i*.6,19.2+i*.6)}));
    cap(t,T.foil+.4,18.4,'天文学家 Jerry Ehman 用红笔把它圈了起来');cap(t,18.5,T.hit,'在旁边写下一个词：Wow!');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'它真的来自太空！',RED,215,96,{pop:1,fi:.02});
    const ca=a*seg(t,21.1,21.4);line([[300,780],[1620,780]],CYAN,3,true,ca);
    const pts=[];for(let i=0;i<=120;i++){const u=i/120;if(u>seg(t,21.3,23))break;const v=Math.exp(-Math.pow((u-0.5)/0.13,2));pts.push([300+u*1320,780-v*300]);}if(pts.length>1)line(pts,RED,5,true,a);
    txt('72 秒',960,430,60,RED,{f:MONO,a:a*seg(t,22.4,22.8),glow:'rgba(255,60,60,.6)'});
    txt('先变强、再变弱：正好是地球自转把它扫过望远镜视野的样子',W/2,850,34,PAPER,{f:SANS,w:700,a:a*seg(t,23,23.4)});
    cap(t,T.hit+.6,23,'信号的起落形状，和天上的点源一模一样');cap(t,23.1,T.trace,'不像地面干扰，它来自人马座方向的天空');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：能再听到它吗？',PAPER,215,66);
    [['1977','大耳朵 连续回看'],['1980s','其他射电望远镜'],['1990s','更灵敏的阵列'],['至今','多次复查']].forEach(([y,s],i)=>{const ca=a*seg(t,25.6+i*.75,26+i*.75);const x=420+i*360;
      rect(x-150,420,300,260,CYAN,3,ca,'rgba(127,232,255,.04)');txt(y,x,480,44,CYAN,{f:MONO,a:ca});txt(s,x,560,28,PAPER,{f:SANS,w:500,a:ca});txt('0 次',x,630,40,RED,{f:MONO,a:ca});});
    cap(t,T.trace+.4,27.6,'几十年来，科学家一次次对准那片天空');cap(t,27.7,T.reveal,'它再也没有出现过，像个只敲了一次门的访客');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('1420 MHz',620,420,140,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('氢原子的"天然频道"（21 厘米线）',620,560,38,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    const ca=a*seg(t,32,32.4);glowDot(1250,560,120,'rgba(127,232,255,.35)',ca);txt('冷氢云',1250,700,32,CYAN,{f:SANS,w:700,a:ca});
    const fl=seg(t,32.6,33);circ(1650,420,18,WARM,3,a*fl,'rgba(255,207,122,.6)');txt('磁星爆发',1650,360,30,WARM,{f:SANS,w:700,a:a*fl});
    if(t>32.8){line([[1630,430],[1300,540]],WARM,3,true,a*fl);glowDot(1250,560,220,'rgba(255,90,90,.35)',a*seg(t,33.2,33.8));}
    if(t>33.6)waves(1250,560,40,RED,t,a,4,2.6,3.6);
    cap(t,T.reveal+.6,33.9,'它的频率，正好是宇宙里最常见的氢发出的频率');cap(t,34,T.eye,'2024 年有团队提出：氢云被突发强光短暂"点亮"（一种解释）');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么人人都想到外星人？',PAPER,215,64);
    [['频率太"完美"','被认为是外星人最可能用的',440,37.4,CYAN],['只出现一次','没法复查，只能想象',960,38.2,RED],['大脑爱找意义','随机的强信号也像"消息"',1480,39,WARM]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-230,380,460,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,44,c,{a:ca});txt(s,x,570,28,PAPER,{f:SANS,w:700,a:ca});});
    txt('氢云说也只是假说，至今没有定论',W/2,740,32,DIM,{f:SANS,w:500,a:a*seg(t,39.6,40)});
    cap(t,T.eye+.4,39.9,'科学家挑这个频率找外星人，恰恰因为氢最常见');cap(t,40,T.off,'所以它最像外星人，也最可能只是大自然');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'找到了相似的"小 Wow"',PAPER,215,70);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    [0,1,2].forEach(i=>{const ca=a*seg(t,42.4+i*.4,42.8+i*.4);glowDot(620+i*340,580,90,'rgba(255,207,122,.45)',ca);txt('冷氢云 '+'ABC'[i],620+i*340,720,32,WARM,{f:SANS,w:700,a:ca});});txt('2017–2020 · 阿雷西博射电望远镜存档',W/2,800,30,DIM,{f:SANS,w:500,a:a*seg(t,43.4,43.8)});
    cap(t,T.off+.4,T.end,'阿雷西博的旧数据里，冷氢云也发出过类似的弱信号');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('最像外星人的信号',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('可能只是一团氢在发光',760,560,90,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Ehman 1977 打印记录 · Méndez 等 2024 arXiv:2408.08513 · 氢云增亮为一种解释，外星来源未证实',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你觉得是外星人吗？评论区报案',GREEN);}
}
function coverScene(){sky(1,0.8);printout(0,1500,580,1,10,1,1,0);txt('Wow!',1500,240,80,RED,{f:SERIF,w:900,rot:-0.12,glow:'rgba(255,60,60,.6)'});
  txt('外星人发来72秒信号',620,330,92,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('真相可能是一团氢',620,490,96,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1977',420,740,-1,0,GREEN,80,-0.1);}
