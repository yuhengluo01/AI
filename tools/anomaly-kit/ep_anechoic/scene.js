// CASE 123 世界最安静的房间：微软雷德蒙德园区 Building 87 消声室，2015 年吉尼斯：平均本底噪声约 −20.35 dBA（两次测量 −20.6 / −20.1）。
// 墙、天花板、地板布满吸音尖劈，几乎没有回声；人在里面会听见自己的心跳、呼吸、血流、关节声；没有回声线索，有人会失去方向感。
// Heller & Bergman 1953：听力正常、无耳鸣的人在极安静环境里待几分钟，约 94% 会听到耳鸣般的声音（大脑"调高增益"，一种解释）。
const EP={caseNo:'123',name:'最安静的房间',sfx:{ghost:[11.4,13,14.6],stings:[12.2,15.2],blips:[17.2,17.9,25.8,26.6,27.4,32.2,32.8,33.4,38.6,39.4],whisper:[10,16]}};
// 消声室：墙面尖劈
function chamber(a,c=CYAN,x0=260,x1=1660,y0=330,y1=880){if(a<=0)return;rect(x0,y0,x1-x0,y1-y0,c,3,a*0.8);
  for(let x=x0;x<x1;x+=50){line([[x,y0],[x+25,y0+50],[x+50,y0]],c,2,false,a*0.5);line([[x,y1],[x+25,y1-50],[x+50,y1]],c,2,false,a*0.5);}
  for(let y=y0+50;y<y1-50;y+=50){line([[x0,y],[x0+50,y+25],[x0,y+50]],c,2,false,a*0.5);line([[x1,y],[x1-50,y+25],[x1,y+50]],c,2,false,a*0.5);}
  // 悬空钢丝网地板
  line([[x0+60,y1-90],[x1-60,y1-90]],c,2.5,true,a*0.8);for(let x=x0+80;x<x1-60;x+=40)line([[x,y1-96],[x,y1-84]],c,1.5,false,a*0.5);}
function chair(x,y,a,c=CYAN){line([[x+50,y],[x-40,y],[x-40,y+80]],c,3,true,a);line([[x+50,y],[x+50,y+80]],c,3,true,a);line([[x-40,y],[x-40,y-110]],c,3,true,a);}
function heartS(x,y,s,c,a,beat=0){if(a<=0)return;ctx.save();ctx.translate(x,y);const k=s*(1+0.12*beat);ctx.scale(k,k);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=20;
  ctx.beginPath();ctx.moveTo(0,40);ctx.bezierCurveTo(-90,-20,-50,-90,0,-45);ctx.bezierCurveTo(50,-90,90,-20,0,40);ctx.fillStyle='rgba(255,59,59,.25)';ctx.fill();ctx.stroke();ctx.restore();}
const beat=t=>{const p=(t*1.3)%1;return p<0.1?1-p/0.1:0;};
function soundWord(s,x,y,t,t0,a,col=PAPER){const p=seg(t,t0,t0+0.25);const q=1-seg(t,t0+0.9,t0+1.3);txt(s,x,y,46,col,{f:SANS,w:900,a:a*Math.min(p,q),sc:lerp(1.5,1,eOut(p))});}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'在这个房间里，你会听见"它"',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'全世界最安静的房间，待久了会听见怪声');
    chamber(a*seg(t,.3,.8),CYAN,360,1560,380,900);chair(960,740,a);personSit(950,740,0.9,a*seg(t,.6,1));
    ghost(1420,640,1,a*flashA(t,[1.9,2.9,3.7],0.13));stamp('未解之谜',1650,930,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'美国 · 微软总部 · 87 号楼',PAPER,215,64);
    chamber(a,CYAN,180,980,380,880);
    [['消声室',PAPER],['墙、顶、地全是吸音尖劈',CYAN],['2015 年吉尼斯：最安静的地方',WARM]].forEach(([s,c],i)=>txt(s,1420,480+i*100,i?38:56,c,{f:SANS,w:700,a:a*seg(t,5.6+i*.6,6+i*.6)}));
    cap(t,T.lab+.4,7.4,'工程师用它测试设备有多吵，这里几乎没有任何声音');cap(t,7.5,T.night+.2,'有人关掉灯，独自在里面坐了下来');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    chamber(a*0.7);chair(960,740,a);personSit(950,740,0.9,a);
    soundWord('咚……咚……',560,470,t,10.8,a,RED);soundWord('嘶——',1380,520,t,12.2,a,CYAN);soundWord('咯吱',700,640,t,13.4,a,PAPER);soundWord('咕噜……',1300,700,t,14.4,a,WARM);
    if(flashA(t,[11.4,13,14.6],0.15)){ghost(1500,600,1.4,0.9);ghost(420,620,1.1,0.55);}
    cap(t,T.night+.3,12.1,'黑暗里，响起了"咚、咚"的闷响');cap(t,12.2,14.4,'接着是流水声、咯吱声，就贴在耳边……','#d9e6e2');
    cap(t,14.5,T.foil,'房间里，明明只有他一个人',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'声音打到墙上，不会回来',PAPER,215,70);
    chamber(a*0.6,CYAN,260,1100,380,880);const p=(t-16)%1.6/1.6;circ(680,630,20+p*300,GREEN,3,a*(1-p));
    [['回声：几乎为零',PAPER],['外面的噪声：全部隔绝',CYAN]].forEach(([s,c],i)=>txt(s,1480,520+i*110,44,c,{f:SANS,w:700,a:a*seg(t,17+i*.8,17.4+i*.8)}));
    cap(t,T.foil+.4,18.4,'外界的声音进不来，里面的声音也弹不回去');cap(t,18.5,T.hit,'那他听到的，到底是什么？');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'声音来自他自己的身体！',RED,215,96,{pop:1,fi:.02});
    personStand(820,900,2.2,a,PAPER);heartS(830,620,0.55,RED,a,beat(t));
    cap(t,T.hit+.6,23,'"咚咚"声，是他自己的心跳');cap(t,23.1,T.trace,'平时，这些声音全被环境噪声盖住了');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：那些"怪声"的真身',PAPER,215,64);
    personStand(560,900,2,a*0.8,PAPER);heartS(570,640,0.45,RED,a,beat(t));
    [['咚咚 → 心跳',RED,25.6],['嘶嘶 → 呼吸、血液流动',CYAN,26.3],['咯吱 → 关节和肌肉',PAPER,27],['咕噜 → 肠胃蠕动',WARM,27.7]].forEach(([s,c,t0],i)=>txt(s,1000,460+i*110,48,c,{f:SANS,w:700,al:'left',a:a*seg(t,t0,t0+.4)}));
    cap(t,T.trace+.4,27.6,'在这里，人能听见自己身体里的各种声音');cap(t,27.7,T.reveal,'这间屋子到底有多安静？');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('约 −20 dB',520,400,130,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('比人耳能听到的极限还低',520,540,44,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    const b=a*seg(t,31.8,32.2);const Y0=860,Y1=360,v2y=v=>lerp(Y0,Y1,(v+30)/70);line([[1250,Y0],[1250,Y1]],DIM,3,false,b);
    [[30,'30 dB 深夜卧室',PAPER],[0,'0 dB 人耳听阈',CYAN],[-20,'−20 dB 这间屋子',RED]].forEach(([v,l,c],i)=>{const ca=b*seg(t,32+i*.5,32.4+i*.5);line([[1230,v2y(v)],[1270,v2y(v)]],c,4,true,ca);txt(l,1300,v2y(v),36,c,{f:SANS,w:700,al:'left',a:ca});});
    cap(t,T.reveal+.6,33.9,'吉尼斯测得：这里的背景噪声平均约 −20 分贝');cap(t,34,T.eye,'低于 0 分贝，意味着比人耳能察觉的最小声音还要安静');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'大脑把"音量"调到了最大',PAPER,215,64);
    brain(560,620,1.3,CYAN,a,0.3+0.3*Math.sin(t*4));
    txt('约 94%',1300,520,110,RED,{f:MONO,a:a*seg(t,37.8,38.2),glow:'rgba(255,60,60,.6)',blur:30});txt('听力正常的人在极静环境里',1300,650,38,PAPER,{f:SANS,w:700,a:a*seg(t,38.4,38.8)});txt('几分钟后会听到"嗡嗡"声',1300,710,38,PAPER,{f:SANS,w:700,a:a*seg(t,38.4,38.8)});
    cap(t,T.eye+.4,39.9,'太安静时，大脑会拼命"调高音量"，甚至听出不存在的声音');cap(t,40,T.off,'没有回声帮你定位，有人还会头晕、站不稳');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'推开门，世界的噪声回来了',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    rect(820,420,280,440,WARM,3,a,'rgba(255,207,122,.08)');personStand(1260,860,1.1,a,WARM);
    cap(t,T.off+.4,T.end,'心跳声退到背景里，"鬼声"也就消失了');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"鬼声"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是你自己的身体',760,560,88,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：吉尼斯世界纪录 2015（微软 Building 87，平均约 −20.35 dBA）· Heller & Bergman 1953 · 大脑"调高增益"为一种解释',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你在安静时听到过怪声吗？评论区报案',GREEN);}
}
function coverScene(){chamber(1,CYAN,1060,1800,300,900);chair(1430,730,1);personSit(1420,730,0.9,1);ghost(1700,620,1,0.5);txt('咚…咚…',1250,450,48,RED,{f:SANS,w:900});
  txt('世界最安静的房间',540,330,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('怪声竟来自你自己',540,490,100,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('−20dB',420,740,-1,0,GREEN,76,-0.1);}
