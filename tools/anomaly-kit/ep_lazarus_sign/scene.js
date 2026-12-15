// CASE 120 拉撒路征（Lazarus sign）：脑死亡病人在撤除呼吸机后或做呼吸暂停测试时，双臂抬起、交叉到胸前，数秒后落下。
// Ropper 1984《Neurology》报告脑死亡病人的此类自发动作；机制：脊髓反射弧（像膝跳反射），不需要大脑参与，不代表意识恢复。
const EP={caseNo:'120',name:'脑死亡者抬手',sfx:{ghost:[11.4,13.1,14.7],stings:[13.6],blips:[1.4,2.2,17.2,17.9,18.6,26,27,28,32.4,33.2,38.4,39.4],whisper:[10,16]}};
// 平躺的病人（侧视，头在左），lift 0..1 双臂抬起并交叉到胸前
function patient(x,y,s,a,lift=0,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  headAt(-170,-14,26,c,a);line([[-144,-10],[40,-6]],c,4,true,a);line([[40,-6],[170,-2]],c,3.5,true,a);line([[40,-6],[170,4]],c,3.5,true,a*0.6);
  const L=eInOut(clamp(lift));
  const arm=(sx,e0,e1,h0,h1,al)=>line([[sx,-10],[lerp(e0[0],e1[0],L),lerp(e0[1],e1[1],L)],[lerp(h0[0],h1[0],L),lerp(h0[1],h1[1],L)]],c,3.5,true,a*al);
  arm(-110,[-40,-2],[-50,-120],[30,2],[-140,-70],1);arm(-100,[-30,6],[-30,-105],[40,8],[-160,-40],0.65);
  ctx.restore();}
// 脑电图：平线（flat=1）或有波
function eeg(x0,x1,y,t,a,flat=1,c=GREEN){if(a<=0)return;const P=[];for(let i=0;i<=200;i++){const u=i/200;const v=flat?Math.sin(u*90+t*8)*1.5:Math.sin(u*60+t*6)*18+Math.sin(u*170+t*9)*10;P.push([lerp(x0,x1,u),y+v]);}line(P,c,3,true,a);}
function screen(x,y,w,h,t,a,label,flat=1){if(a<=0)return;rect(x-w/2,y-h/2,w,h,CYAN,3,a,'rgba(0,20,15,.6)');eeg(x-w/2+20,x+w/2-20,y+14,t,a,flat,flat?RED:GREEN);txt(label,x-w/2+24,y-h/2+30,26,flat?RED:GREEN,{f:MONO,al:'left',a});}
function ward(t,a,lift){bed(800,780,600,a*0.8);patient(830,740,1.3,a,lift);screen(1400,560,440,220,t,a,'EEG  FLAT',1);
  // 呼吸机
  rect(240,520,120,200,CYAN,2.5,a*0.7,'rgba(0,20,15,.5)');txt('VENT',300,560,24,CYAN,{f:MONO,a:a*0.8});}
// 身体 + 脊髓 示意
function body(x,y,s,a,spine=0,brainX=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  headAt(0,-260,70,PAPER,a*0.8);line([[-40,-190],[-110,-150],[-120,100]],PAPER,3,true,a*0.6);line([[40,-190],[110,-150],[120,100]],PAPER,3,true,a*0.6);line([[-80,-160],[-80,220],[80,220],[80,-160]],PAPER,3,true,a*0.6);
  brain(0,-268,0.38,CYAN,a*0.9,0);
  if(brainX>0){line([[-50,-310],[50,-220]],RED,7,true,a*brainX);line([[50,-310],[-50,-220]],RED,7,true,a*brainX);}
  const g=spine;line([[0,-200],[0,200]],GREEN,6+4*g,true,a*(0.5+0.5*g));
  if(g>0){glowDot(0,-120,90,'rgba(109,255,192,.45)',a*g);line([[0,-120],[-80,-150],[-120,-40]],GREEN,4,true,a*g);line([[0,-120],[80,-150],[120,-40]],GREEN,4,true,a*g);}
  ctx.restore();}
function arrow(x0,y0,x1,y1,c,a,w=4){line([[x0,y0],[x1,y1]],c,w,true,a);const an=Math.atan2(y1-y0,x1-x0);line([[x1-18*Math.cos(an-0.45),y1-18*Math.sin(an-0.45)],[x1,y1],[x1-18*Math.cos(an+0.45),y1-18*Math.sin(an+0.45)]],c,w,true,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'他已脑死亡，却抬起了双手',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'呼吸机撤下几分钟后，病床上的人动了');
    bed(900,780,560,a*0.8);patient(920,740,1.1,a*seg(t,.3,.8),seg(t,1.6,3.6));ghost(1560,600,1,a*flashA(t,[1.9,2.9,3.7],0.13));stamp('未解之谜',1600,920,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'深夜 · 重症监护室',PAPER,215,64);ward(t,a,0);
    [['大脑功能：永久停止',RED],['心跳：靠呼吸机维持',PAPER]].forEach(([s,c],i)=>txt(s,1400,770+i*64,38,c,{f:SANS,w:700,a:a*seg(t,5.8+i*.7,6.2+i*.7)}));
    cap(t,T.lab+.4,7.4,'医生已经判定：病人脑死亡');cap(t,7.5,T.night+.2,'家属道别后，医生开始撤下呼吸机');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    ward(t,a*0.9,seg(t,12.2,14.8));
    if(flashA(t,[11.4,13.1,14.7],0.15)){ghost(1660,560,1.5,0.9);ghost(380,560,1.1,0.55);}
    cap(t,T.night+.3,12.1,'几分钟后，他的皮肤先起了一层鸡皮疙瘩……');cap(t,12.2,14.4,'接着，两只手臂慢慢抬起，交叉在胸前','#d9e6e2');
    cap(t,14.5,T.foil,'他还"活着"？还是有什么东西在动他？',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'可监护仪显示……',PAPER,215,70);
    screen(640,600,760,300,t,a,'EEG  FLAT',1);
    [['脑电：一条直线',RED],['脑干反射：全无',PAPER],['自主呼吸：没有',CYAN]].forEach(([s,c],i)=>txt(s,1200,500+i*100,48,c,{f:SANS,w:700,al:'left',a:a*seg(t,17.2+i*.7,17.6+i*.7)}));
    cap(t,T.foil+.4,18.4,'从头到尾，他的大脑没有任何活动');cap(t,18.5,T.hit,'没有大脑，这双手是谁抬起来的？');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'不是大脑，是脊髓！',RED,215,100,{pop:1,fi:.02});
    body(700,690,1.1,a,seg(t,21.8,22.6),seg(t,21.3,21.7));
    txt('大脑：已停止',1160,480,44,RED,{f:SANS,w:700,al:'left',a:a*seg(t,21.6,22)});txt('脊髓：还在工作',1160,600,44,GREEN,{f:SANS,w:700,al:'left',a:a*seg(t,22.2,22.6)});
    cap(t,T.hit+.6,23,'这个动作根本不需要大脑参与');cap(t,23.1,T.trace,'"指令"来自脖子里的脊髓');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'1984 年，神经科医生 Ropper 记录下它',PAPER,215,58);
    [['撤呼吸机 / 呼吸暂停测试',CYAN,25.6],['皮肤起鸡皮疙瘩',WARM,26.6],['双臂抬起、交叉，几秒后落下',PAPER,27.6]].forEach(([s,c,t0],i)=>{const ca=a*seg(t,t0,t0+.4);const x=380+i*580;rect(x-250,430,500,240,c,3,ca,'rgba(127,232,255,.04)');txt(s,x,550,i==2?32:36,c,{f:SANS,w:700,a:ca});if(i<2)txt('→',x+290,550,50,DIM,{f:MONO,a:ca});});
    cap(t,T.trace+.4,27.6,'它多出现在撤掉呼吸机、或做脑死亡测试的时候');cap(t,27.7,T.reveal,'医生用复活的拉撒路，给它起名「拉撒路征」');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('脊髓反射',520,400,140,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('和膝跳反射是同一类',520,540,44,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    // 反射弧：刺激 → 脊髓 → 肌肉，绕开大脑
    const b=a*seg(t,31.8,32.2);brain(1350,440,0.5,DIM,b*0.6);txt('大脑（不经过）',1350,330,30,DIM,{f:SANS,w:500,a:b});
    line([[1350,560],[1350,840]],GREEN,8,true,b);txt('脊髓',1350,880,32,GREEN,{f:SANS,w:700,a:b});
    const q=seg(t,32.4,34.4);arrow(1060,720,1330,720,WARM,b*clamp(q*3));arrow(1370,720,1640,640,GREEN,b*clamp(q*3-1));
    txt('信号',1150,690,30,WARM,{f:SANS,w:700,a:b*clamp(q*3)});txt('手臂肌肉',1700,600,32,GREEN,{f:SANS,w:700,a:b*clamp(q*3-1)});
    line([[1350,560],[1350,520]],RED,4,true,b*0.6);txt('✕',1400,540,40,RED,{f:SANS,w:900,a:b});
    cap(t,T.reveal+.6,33.9,'信号到了脊髓就直接"掉头"，去指挥手臂肌肉');cap(t,34,T.eye,'大脑已经停止，脊髓里的回路却还能短暂运作');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么看起来像"活过来"？',PAPER,215,64);
    patient(560,660,1,a,0.5+0.5*Math.sin((t-37)*1.2)**2);brain(1350,600,0.9,CYAN,a*seg(t,37.6,38),seg(t,38.2,39)*0.6);
    txt('动作太像有意识的姿势',1350,780,40,PAPER,{f:SANS,w:700,a:a*seg(t,38.4,38.8)});
    cap(t,T.eye+.4,39.9,'双臂交叉胸前，太像一个有意识的动作');cap(t,40,T.off,'我们的大脑会本能地认为：有人在控制它');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'拉撒路征 ≠ 复活',PAPER,215,80);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    bed(960,760,520,a*0.7,WARM);patient(980,720,1.05,a,0,WARM);
    cap(t,T.off+.4,T.end,'它不代表意识恢复，医生会提前告诉家属，避免误会');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"诈尸"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是脊髓最后的反射',760,560,88,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Ropper 1984《Neurology》· 拉撒路征（Lazarus sign）为脊髓反射，不代表意识恢复',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过类似的怪事吗？评论区报案',GREEN);}
}
function coverScene(){bed(1380,760,560,0.8);patient(1400,720,1.1,1,0.85);ghost(1780,560,1,0.5);
  txt('脑死亡的人抬起了双手',600,330,90,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('下指令的不是大脑',600,490,96,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1984',420,740,-1,0,GREEN,80,-0.1);}
