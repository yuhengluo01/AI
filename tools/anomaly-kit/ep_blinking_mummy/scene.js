// CASE 086 会眨眼的木乃伊：Rosalia Lombardo（1918.12.13 生，1920.12.6 因西班牙流感引发肺炎去世，差一周满两岁）；
// 父亲请防腐师 Alfredo Salafia 保存；巴勒莫嘉布遣会地下墓穴；Piombino-Mascali 找到 Salafia 手稿：甘油、福尔马林+硫酸锌/氯化锌、酒精+水杨酸；
// 2014 年 Piombino-Mascali：眼睛从未完全闭合，侧窗光线一天中变化造成“睁眼闭眼”的错觉；后移入充氮密封玻璃棺
const EP={caseNo:'086',name:'会眨眼的木乃伊',sfx:{ghost:[11.5,13.3,14.6],stings:[13.3],blips:[22.4,26,27.8,32.2,34.6,38.2,39],whisper:[10,16]}};
// 小女孩的脸（抽象线稿）：open 0..1 眼缝
function girlFace(x,y,s,a,open=0,c=PAPER,lit=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;
  ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.beginPath();ctx.ellipse(0,0,95,115,0,0,6.28);ctx.stroke();
  // 头发和蝴蝶结
  ctx.beginPath();ctx.moveTo(-95,-10);ctx.quadraticCurveTo(-100,-120,0,-118);ctx.quadraticCurveTo(100,-120,95,-10);ctx.stroke();
  ctx.strokeStyle=WARM;ctx.shadowColor=WARM;ctx.beginPath();ctx.moveTo(40,-110);ctx.lineTo(90,-150);ctx.lineTo(95,-95);ctx.closePath();ctx.moveTo(40,-110);ctx.lineTo(-5,-150);ctx.lineTo(-10,-95);ctx.closePath();ctx.stroke();
  ctx.strokeStyle=c;ctx.shadowColor=c;
  for(const ex of [-36,36]){ctx.beginPath();ctx.moveTo(ex-20,0);ctx.quadraticCurveTo(ex,10,ex+20,0);ctx.stroke();
    if(open>0){ctx.save();ctx.globalAlpha*=open;ctx.beginPath();ctx.moveTo(ex-20,0);ctx.quadraticCurveTo(ex,-12*open,ex+20,0);ctx.stroke();
      ctx.fillStyle=lit>0?`rgba(140,200,255,${0.5+0.5*lit})`:c;ctx.beginPath();ctx.arc(ex,1,5+3*open,0,6.28);ctx.fill();ctx.restore();}}
  ctx.beginPath();ctx.moveTo(-14,58);ctx.quadraticCurveTo(0,64,14,58);ctx.stroke();ctx.restore();}
function coffin(x,y,w,h,a,c=CYAN){rect(x-w/2,y-h/2,w,h,c,3,a,'rgba(127,232,255,.05)');line([[x-w/2+12,y-h/2+12],[x-w/2+60,y-h/2+12]],c,2,true,a*0.6);}
function arches(a){for(let k=0;k<5;k++){const x=200+k*380;line([[x,880],[x,520],[x+40,440],[x+150,400],[x+260,440],[x+300,520],[x+300,880]],CYAN,2,true,a*0.35);}}
function windowLight(t,a,ang){ // 侧窗+光束
  rect(1560,300,120,180,WARM,3,a,'rgba(255,207,122,.08)');
  ctx.save();ctx.globalAlpha=a*0.22;ctx.fillStyle=WARM;ctx.beginPath();ctx.moveTo(1560,300);ctx.lineTo(1560,480);
  ctx.lineTo(lerp(700,1100,ang),900);ctx.lineTo(lerp(400,800,ang),900);ctx.closePath();ctx.fill();ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'死去百年的小女孩，每天都会睁眼',PAPER,215,80,{pop:1});sub(t,.9,T.lab,'世界上最美的木乃伊');
    coffin(960,650,560,420,a*seg(t,.3,.7));girlFace(960,650,1.3,a*seg(t,.4,.9),seg(t,2.6,3.0)*(1-seg(t,3.8,4.1)));
    stamp('深夜怪事',1590,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1920 年 · 意大利 · 巴勒莫',PAPER,215,60);
    girlFace(620,620,1.0,a*seg(t,4.7,5.1),0);
    personStand(1300,860,1.3,a*seg(t,7.4,7.8),WARM);rect(1420,640,120,220,CYAN,2,a*seg(t,7.6,8),'rgba(127,232,255,.05)');txt('防腐液',1480,600,32,CYAN,{f:SANS,w:700,a:a*seg(t,7.8,8.2)});
    cap(t,T.lab+.4,7.3,'不到两岁的罗莎莉娅，死于西班牙流感引起的肺炎');cap(t,7.4,T.night+.2,'伤心的父亲，请防腐师萨拉菲亚把她保存下来');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    arches(a);[260,640,1280,1660].forEach((x,i)=>ghost(x,640,0.9,a*0.22*(0.7+0.3*Math.sin(t*2+i))));
    coffin(960,700,420,300,a*0.8);girlFace(960,700,0.95,a*0.8,0,'rgb(180,195,195)');
    const g=flashA(t,[11.5,13.3,14.6],0.15);if(g)girlFace(960,600,2.4,g,1,'rgb(210,220,220)',1);
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'她躺在地下墓穴的玻璃棺里，四周是成千上万具遗体');cap(t,13.0,15.1,'游客说：她的眼睛，一天会睁开好几次','#d9e6e2');
    cap(t,15.2,T.foil,'照片里，那双眼睛真的在变',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'她其实还“活着”？',PAPER,215,76);
    rect(330,380,560,460,CYAN,3,a*seg(t,16.3,16.6));rect(1030,380,560,460,CYAN,3,a*seg(t,16.5,16.8));
    girlFace(610,610,1.1,a*seg(t,16.4,16.8),0);girlFace(1310,610,1.1,a*seg(t,16.6,17),0.8);
    txt('上午',610,890,40,PAPER,{f:SANS,w:700,a:a*seg(t,16.8,17.1)});txt('下午',1310,890,40,RED,{f:SANS,w:700,a:a*seg(t,17,17.3)});
    cap(t,T.foil+.4,18.4,'一百年过去，她的脸几乎没有腐烂');cap(t,18.5,T.hit,'人们叫她“睡美人”，说她只是睡着了');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'眼皮从来没闭上！',RED,215,100,{pop:1,fi:.02});
    // 眼部特写
    ctx.save();ctx.globalAlpha=a*seg(t,21.2,21.5);ctx.strokeStyle=PAPER;ctx.lineWidth=6;ctx.shadowColor=PAPER;ctx.shadowBlur=14;
    ctx.beginPath();ctx.moveTo(380,620);ctx.quadraticCurveTo(620,480,860,620);ctx.stroke();ctx.beginPath();ctx.moveTo(380,620);ctx.quadraticCurveTo(620,700,860,620);ctx.stroke();
    ctx.beginPath();ctx.ellipse(620,628,110,22,0,0,6.28);ctx.fillStyle='rgba(140,200,255,.35)';ctx.fill();ctx.restore();
    line([[620,700],[620,800]],RED,4,true,a*seg(t,22.2,22.5));txt('一道缝',620,840,44,RED,{f:SANS,w:700,a:a*seg(t,22.3,22.6)});
    txt('从未完全闭合',1380,580,80,GREEN,{a:a*seg(t,22.6,23),glow:'rgba(109,255,192,.6)'});
    cap(t,T.hit+.6,23.3,'2014 年，研究她的人类学家揭开谜底');cap(t,23.4,T.trace,'她的眼睛从来就没有完全闭上过');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：光从哪里来？',PAPER,215,64);
    const ang=0.5+0.5*Math.sin((t-25)*0.9);windowLight(t,a*seg(t,25.3,25.7),ang);
    coffin(800,760,520,220,a*seg(t,25.4,25.8));girlFace(800,760,0.7,a*seg(t,25.5,25.9),0.6,PAPER,ang);
    txt('侧窗',1620,520,36,WARM,{f:SANS,w:700,a:a*seg(t,26,26.3)});
    cap(t,T.trace+.4,27.6,'墓室里有侧窗，阳光一天里不断换角度');cap(t,27.7,T.reveal,'光扫过半开的眼缝，看起来就像睁眼又闭眼');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('100 年',560,460,190,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('不腐的秘方，写在手稿里',560,620,44,PAPER,{f:SANS,w:700,a:a*seg(t,31.8,32.2)});
    [['甘油','防止干瘪',32.2],['福尔马林','杀菌',32.6],['锌盐','让身体变硬',33],['水杨酸','防霉',33.4]].forEach(([n,d,t0],i)=>{const ca=a*seg(t,t0,t0+.3);
      rect(1100,330+i*130,620,100,CYAN,2,ca,'rgba(127,232,255,.05)');txt(n,1240,380+i*130,44,GREEN,{a:ca});txt(d,1560,380+i*130,36,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.reveal+.6,34.2,'她不腐烂的秘密，写在防腐师的手稿里');cap(t,34.3,T.eye,'甘油、福尔马林、锌盐和水杨酸，把她“定格”了');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么人会“看见”她眨眼？',PAPER,215,64);
    [['光线变化','眼缝里明暗交替',440,37.4,CYAN],['大脑盯眼睛','对眼神极度敏感',960,38.2,RED],['脑补','把亮光当成睁眼',1480,39,WARM]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,420,440,280,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,510,56,c,{a:ca});txt(s,x,620,32,PAPER,{f:SANS,w:700,a:ca});if(i)line([[x-300,560],[x-232,560],[x-250,546]],c,3,true,ca);});
    cap(t,T.eye+.4,39.9,'人脑天生对眼睛特别敏感，一点明暗变化都会注意到');cap(t,40,T.off,'再加上“她还活着”的传说，大脑就自动补成了眨眼');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'如今她睡在充氮的玻璃棺里',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    coffin(960,700,560,300,a,WARM);girlFace(960,700,1.0,a,0.35,WARM);
    cap(t,T.off+.4,T.end,'为了防止腐坏，她被移进了密封的玻璃棺，安静地睡着');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"木乃伊眨眼"',760,400,100,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是光在她眼缝里移动',760,560,84,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Dario Piombino-Mascali 2014 访谈 · Salafia 防腐手稿 · 巴勒莫嘉布遣会地下墓穴',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你还听过哪些让人后背发凉的怪事？评论区报案',GREEN);}
}
function coverScene(){coffin(1400,640,560,460,0.95);girlFace(1400,640,1.45,1,0.8,PAPER,1);
  txt('死去百年的女孩',560,330,104,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('每天都会睁眼？',560,480,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('100 年',420,780,-1,0,GREEN,64,-0.1);}
