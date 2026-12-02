// CASE 082 天蛾人（1966.11.15 夜，美国西弗吉尼亚快乐角 Point Pleasant，Roger & Linda Scarberry、Steve & Mary Mallette 两对夫妇在二战废弃军火厂 TNT 区附近看到约 7 英尺高、红眼、白色翅膀的生物；
// 称以约 100 mph（约 160 km/h）逃跑，它尖叫着追到镇边，翼展约 10 英尺（约 3 米）；此后传出大量目击，民俗学者 Brunvand 认为很多被夸大或无记录；
// 1967.12.15 银桥坍塌 46 人遇难，传说将二者相连；西弗吉尼亚大学野生动物学家 Robert L. Smith：沙丘鹤（近人高、眼周红色，可能迁徙迷路）；Joe Nickell：横斑林鸮，红眼为车灯眼反光（一种解释））
const EP={caseNo:'082',name:'天蛾人',sfx:{ghost:[11.4,12.9,14.6],stings:[12.9],blips:[22.2,25.8,27.2,32.2,34.6,37.4,38.6],whisper:[10,16]}};
function moth(x,y,s,a,spread=1,c='150,160,165'){if(a<=0)return;ctx.save();ctx.globalAlpha=clamp(a);ctx.translate(x,y);ctx.scale(s,s);ctx.filter='blur(5px)';ctx.fillStyle=`rgba(${c},0.8)`;
  ctx.beginPath();ctx.ellipse(0,-120,34,42,0,0,6.28);ctx.fill();ctx.beginPath();ctx.moveTo(-34,-90);ctx.quadraticCurveTo(-50,40,-24,170);ctx.lineTo(24,170);ctx.quadraticCurveTo(50,40,34,-90);ctx.fill();
  for(const sd of [-1,1]){ctx.beginPath();ctx.moveTo(sd*30,-80);ctx.quadraticCurveTo(sd*200*spread,-200*spread,sd*300*spread,-60);ctx.lineTo(sd*240*spread,-10);ctx.lineTo(sd*200*spread,40);ctx.lineTo(sd*120*spread,20);ctx.quadraticCurveTo(sd*60,40,sd*30,40);ctx.fill();}
  ctx.filter='none';glowDot(-15,-125,26,'rgba(255,30,30,.95)',1);glowDot(15,-125,26,'rgba(255,30,30,.95)',1);ctx.fillStyle='rgba(255,60,60,1)';ctx.beginPath();ctx.arc(-15,-125,6,0,6.28);ctx.arc(15,-125,6,0,6.28);ctx.fill();ctx.restore();}
function car(x,y,s,a,c=PAPER,beam=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-200,0],[-200,-60],[-120,-70],[-70,-120],[80,-120],[130,-70],[200,-60],[200,0],[-200,0]],c,3.5,true,a);circ(-120,0,32,c,3.5,a);circ(120,0,32,c,3.5,a);line([[-60,-110],[-60,-72],[60,-72],[60,-110]],c,2,true,a*0.6);
  if(beam>0){ctx.globalAlpha=a*beam*0.22;const g=ctx.createLinearGradient(200,-40,900,-40);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(1,'rgba(255,240,200,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(200,-50);ctx.lineTo(900,-180);ctx.lineTo(900,80);ctx.closePath();ctx.fill();}
  ctx.restore();}
function crane(x,y,s,a,c=PAPER,red=1){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-30,0],[-20,-140]],c,3,true,a);line([[30,0],[10,-140]],c,3,true,a);
  line([[-90,-170],[-40,-210],[40,-200],[70,-160],[20,-130],[-50,-135],[-90,-170],[-130,-150]],c,3.5,true,a);
  line([[60,-180],[90,-260],[100,-330]],c,3.5,true,a);circ(108,-340,16,c,3,a);line([[122,-340],[180,-330]],c,3,true,a);
  if(red){circ(110,-348,8,RED,2,a,'rgba(255,59,59,.8)');glowDot(110,-348,24,'rgba(255,60,60,.7)',a*red);}ctx.restore();}
function owl(x,y,s,a,c=PAPER,eye=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-60,0],[-70,-120],[-40,-190],[40,-190],[70,-120],[60,0],[-60,0]],c,3.5,true,a);circ(-24,-140,20,c,3,a);circ(24,-140,20,c,3,a);line([[-6,-120],[0,-108],[6,-120]],c,3,true,a);
  if(eye>0){glowDot(-24,-140,40,'rgba(255,60,40,.9)',a*eye);glowDot(24,-140,40,'rgba(255,60,40,.9)',a*eye);}ctx.restore();}
function trees(a,c,seed=3){const r=rng(seed);for(let i=0;i<9;i++){const x=150+i*200+r()*60,h=180+r()*140;line([[x-60,860],[x,860-h],[x+60,860]],c,2,true,a);}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'深夜，一个红眼怪物追着汽车飞',PAPER,215,82,{pop:1});sub(t,.9,T.lab,'1966 年，美国西弗吉尼亚 · 天蛾人');
    line([[100,860],[1820,860]],CYAN,2,true,a*0.6);car(lerp(700,820,seg(t,0,4.5)),860,1,a*seg(t,.3,.8),PAPER,1);
    moth(1450,560,0.9,a*seg(t,1.4,1.8)*(0.75+0.25*Math.sin(t*6)));
    stamp('未知生物',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1966.11.15 · 西弗吉尼亚 · 快乐角',PAPER,215,60);
    line([[100,860],[1820,860]],CYAN,2,true,a*0.6);trees(a*0.5*seg(t,4.7,5.1),CYAN);
    [[1250,0],[1420,1],[1590,0]].forEach(([x],i)=>{rect(x-60,700,120,160,CYAN,2,a*0.6*seg(t,5.2+i*.15,5.6+i*.15));});txt('废弃的二战军火厂',1420,660,34,CYAN,{f:SANS,w:700,a:a*seg(t,5.8,6.2)});
    car(560,860,0.9,a*seg(t,4.9,5.3),PAPER,seg(t,7.6,8));
    cap(t,T.lab+.4,7.4,'两对年轻夫妇深夜开车，经过一座废弃的军火厂');cap(t,7.5,T.night+.2,'车灯照到一个约 2 米高的东西，眼睛通红');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gc='rgb(110,150,160)';
    line([[100,860],[1820,860]],gc,2,true,a*0.6);trees(a*0.6,gc,7);
    car(lerp(300,700,seg(t,10,16)),860,0.9,a,'rgb(190,205,205)',0.8);
    for(const [x,y,k] of [[1500,520,10.6],[1100,420,12.2],[1700,640,13.8]]){const e=a*flashA(t,[k],0.5);glowDot(x-14,y,22,'rgba(255,40,40,.9)',e);glowDot(x+14,y,22,'rgba(255,40,40,.9)',e);}
    moth(lerp(1400,1100,seg(t,11,15)),560,1,a*flashA(t,[11.4,12.9,14.6],0.14),1.1);
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'他们踩死油门，时速约 160 公里逃命');cap(t,13.0,15.1,'它一路尖叫着，紧跟在车后，追到了镇边','#d9e6e2');
    cap(t,15.2,T.foil,'翅膀展开，约有 3 米宽',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'外星来客？变异怪物？',PAPER,215,76);
    [['外星生物','UFO 带来的怪物',640,16.4],['变异怪物','军火厂毒物造就',1280,17.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.foil+.4,18.4,'报纸起名“天蛾人”，镇上不断有人说看见了它');cap(t,18.5,T.hit,'恐慌蔓延：没人敢在夜里经过那片荒地');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'这根本是一只鸟！',RED,215,96,{pop:1,fi:.02});
    crane(620,860,1.3,a*seg(t,21.2,21.6));line([[300,860],[960,860]],CYAN,2,true,a*0.5);
    txt('沙丘鹤',1380,460,96,GREEN,{a:a*seg(t,22.2,22.6),glow:'rgba(109,255,192,.6)'});
    txt('站起来将近一人高',1380,590,40,PAPER,{f:SANS,w:700,a:a*seg(t,22.5,22.9)});txt('眼睛周围一圈红',1380,660,40,RED,{f:SANS,w:700,a:a*seg(t,22.8,23.2)});txt('翅膀展开约 2 米',1380,730,40,PAPER,{f:SANS,w:700,a:a*seg(t,23.1,23.5)});
    cap(t,T.hit+.8,23.4,'西弗吉尼亚大学的野生动物学家指出：');cap(t,23.4,T.trace,'目击描述和一种大鸟“沙丘鹤”几乎完全吻合');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：会不会是别的鸟？',PAPER,215,64);
    rect(300,400,620,420,CYAN,3,a,'rgba(127,232,255,.04)');txt('沙丘鹤',610,450,36,CYAN,{f:SANS,w:700,a});crane(560,800,0.85,a*seg(t,25.4,25.8));
    rect(1000,400,620,420,WARM,3,a*seg(t,26.6,27),'rgba(255,207,122,.04)');txt('猫头鹰',1310,450,36,WARM,{f:SANS,w:700,a:a*seg(t,26.6,27)});owl(1310,760,1.2,a*seg(t,26.8,27.2),PAPER,seg(t,28,28.4));
    cap(t,T.trace+.4,27.6,'也有调查者认为，是体型很大的林鸮');cap(t,27.7,T.reveal,'车灯一照，它的眼睛同样会亮起红光');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('眼反光',460,420,170,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    car(1000,800,0.6,a*seg(t,31.3,31.6),PAPER,0);
    const q=seg(t,31.8,32.6),q2=seg(t,32.6,33.4);line([[1120,776],[lerp(1120,1600,q),lerp(776,560,q)]],WARM,4,true,a*q);
    owl(1660,680,0.8,a*seg(t,31.5,31.9),PAPER,q2);line([[1630,570],[lerp(1630,1140,q2),lerp(570,770,q2)]],RED,4,true,a*q2);
    txt('车灯射入 → 眼底反射回来',1300,420,38,PAPER,{f:SANS,w:700,a:a*seg(t,33.2,33.6)});
    cap(t,T.reveal+.6,34.2,'车灯射进动物的眼睛，又被眼底反射回来');cap(t,34.3,T.eye,'黑夜里，就成了两只发光的红眼（一种解释）');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么越传越像怪物？',PAPER,215,64);
    [['惊吓放大','黑夜里会高估大小和速度',640,37.4],['越传越多','报道一出，人人都“看见”了',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,34,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.eye+.4,39.9,'受到惊吓时，人会把大小和速度想得更夸张');cap(t,40,T.off,'后来的很多“目击”，都没有可靠记录');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'没有天蛾人，只有一只迷路的大鸟',PAPER,215,64);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    line([[300,860],[1620,860]],WARM,2,true,a*0.5);crane(900,860,1.1,a,WARM,0.6);
    cap(t,T.off+.4,T.end,'沙丘鹤可能在迁徙中迷路，误闯了这里（一种解释）');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"红眼怪物"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是一只被车灯照到的鸟',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：1966.11 快乐角目击报告 · 西弗吉尼亚大学 Robert L. Smith 沙丘鹤说 · Joe Nickell 林鸮说',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你见过夜里发光的眼睛吗？评论区报案',GREEN);}
}
function coverScene(){line([[1000,900],[1820,900]],CYAN,2,true,0.6);car(1150,900,0.7,0.9,PAPER,1);moth(1520,560,0.95,0.95,1);
  txt('红眼怪物',520,320,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('追着飞车跑？',520,470,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1966',330,780,-1,0,GREEN,64,-0.1);}
