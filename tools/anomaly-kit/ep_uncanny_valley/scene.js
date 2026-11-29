// CASE 066 恐怖谷（森政弘 1970 日本《Energy》杂志第 7 卷第 4 期「不気味の谷」；横轴像人程度、纵轴亲和感：工业机器人→玩具机器人上升，逼真的假手接近谷底（握上去冰冷、无骨、软），尸体、活死人在谷底；动起来让峰谷更陡，机器人笑容放慢一半就吓人；
// 森政弘：这种不适可能是自我保护本能的一部分（一种解释）；MacDorman & Kageki 英译 IEEE Spectrum 2012.6.12）
const EP={caseNo:'066',name:'越像人越可怕',sfx:{ghost:[11.0,12.6,14.2],stings:[12.6],blips:[22.0,25.6,26.6,27.6,28.6,32.2,34.4,37.4,38.6],whisper:[10,16]}};
// 人偶脸：(x,y) 中心，eyes 眼睛跟随偏移，smile 0..1
function doll(x,y,s,a,c=PAPER,o={}){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=clamp(a);
  ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=14;ctx.beginPath();ctx.ellipse(0,0,110,145,0,0,6.28);ctx.stroke();
  ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-110,-20);ctx.quadraticCurveTo(-120,-170,0,-160);ctx.quadraticCurveTo(120,-170,110,-20);ctx.stroke();
  const ex=o.look||0;for(const d of[-1,1]){ctx.beginPath();ctx.ellipse(d*42,-10,26,14,0,0,6.28);ctx.stroke();ctx.fillStyle=o.red?RED:c;ctx.beginPath();ctx.arc(d*42+ex*12,-10,8,0,6.28);ctx.fill();}
  ctx.beginPath();ctx.moveTo(0,10);ctx.lineTo(-8,48);ctx.lineTo(8,50);ctx.stroke();
  const sm=o.smile||0;ctx.beginPath();ctx.moveTo(-40,85);ctx.quadraticCurveTo(0,85+40*sm,40,85);ctx.stroke();
  if(o.seam){ctx.globalAlpha*=0.6;ctx.setLineDash([6,8]);ctx.beginPath();ctx.moveTo(-100,-60);ctx.lineTo(100,-60);ctx.moveTo(0,-150);ctx.lineTo(0,-60);ctx.stroke();ctx.setLineDash([]);}
  ctx.restore();}
function robot(x,y,s,a,c=CYAN){if(a<=0)return;rect(x-60*s,y-220*s,120*s,100*s,c,3,a);circ(x-25*s,y-170*s,10*s,c,3,a);circ(x+25*s,y-170*s,10*s,c,3,a);
  rect(x-80*s,y-110*s,160*s,130*s,c,3,a);line([[x-80*s,y-90*s],[x-130*s,y-20*s]],c,3,true,a);line([[x+80*s,y-90*s],[x+130*s,y-20*s]],c,3,true,a);
  line([[x-40*s,y+20*s],[x-40*s,y+110*s]],c,3,true,a);line([[x+40*s,y+20*s],[x+40*s,y+110*s]],c,3,true,a);}
function hand(x,y,s,a,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-50,80],[-50,-10],[-40,-90],[-28,-10],[-20,-120],[-6,-10],[6,-125],[16,-10],[30,-105],[38,-5],[70,-55],[60,30],[40,80],[-50,80]],c,3.5,true,a);ctx.restore();}
// 恐怖谷曲线：x0..x1 宽，基线 yb，返回点
function curvePts(x0,x1,yb,h){const pts=[];for(let i=0;i<=120;i++){const u=i/120;let v;
  if(u<0.68)v=u/0.68*0.62;else if(u<0.82)v=0.62-Math.sin((u-0.68)/0.14*Math.PI/2)*1.32;else v=-0.7+Math.pow((u-0.82)/0.18,1.4)*1.7;
  pts.push([lerp(x0,x1,u),yb-v*h]);}return pts;}
function graph(x0,x1,yb,h,p,a,o={}){if(a<=0)return;line([[x0,yb-h*1.2],[x0,yb+h*0.95]],DIM,2,false,a);line([[x0,yb],[x1+30,yb]],DIM,2,false,a);
  txt('亲和感',x0-20,yb-h*1.2,28,DIM,{f:SANS,w:500,a,al:'right'});txt('像人程度 →',x0+20,yb+h*0.95,28,DIM,{f:SANS,w:500,a,al:'left'});
  const pts=curvePts(x0,x1,yb,h);const n=Math.max(2,Math.floor(p*pts.length));line(pts.slice(0,n),o.c||GREEN,5,true,a);
  if(o.deep){const dp=curvePts(x0,x1,yb,h*1.35).slice(70,105);line(dp,RED,4,true,a*o.deep);}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'它和人一模一样，你却浑身发毛',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'一位机器人学家，给这种恐惧画了一张图');
    doll(W/2,640,1.5,a,PAPER,{look:Math.sin(t*0.8)*0.8,smile:0.3+0.3*flashA(t,[2.4,3.4],0.3),red:flashA(t,[2.4,3.4],0.3)});
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1970 年 · 日本 · 机器人学家森政弘',PAPER,215,60);
    robot(560,780,1.2,a*seg(t,4.8,5.2));doll(1360,620,1.15,a*seg(t,5.6,6.1),PAPER,{seam:1});
    txt('机器人',400,620,34,CYAN,{f:SANS,w:700,a:a*seg(t,5,5.4)});txt('仿真人偶',1360,860,34,PAPER,{f:SANS,w:700,a:a*seg(t,5.8,6.2)});
    line([[760,620],[1140,620]],GREEN,3,true,a*seg(t,6.2,6.8));txt('越来越像人',950,580,32,GREEN,{f:SANS,w:700,a:a*seg(t,6.4,6.8)});
    cap(t,T.lab+.4,7.4,'他发现：机器人越像人，人就越觉得亲切');cap(t,7.5,T.night+.2,'可是，当它像到"几乎是真人"的时候……');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    const fl=flashA(t,[11.0,12.6,14.2],0.16);
    doll(W/2,600,1.6,a*(0.55+0.45*fl),fl?RED:'rgb(170,190,190)',{look:t<12.6?0:Math.sin(t*9)*0.9,smile:seg(t,13,15)*0.9,red:fl});
    hand(420,700,1.4,a*seg(t,10.4,10.8)*0.8,'rgb(150,170,170)');
    ghost(lerp(1640,1400,seg(t,11,15)),600,1,a*flashA(t,[11.0,14.2],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.5,'逼真的假手，握上去冰冷、没骨头、软绵绵');cap(t,12.6,15.1,'它对你笑——只是笑得比真人慢了一半','#d9e6e2');
    cap(t,15.2,T.foil,'那一刻，你分不清它是活人，还是死人',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'越像人，反而越可怕？',PAPER,215,76);
    graph(420,1500,700,220,seg(t,16.4,20.6)*0.66,a*seg(t,16.3,16.7));
    cap(t,T.foil+.4,18.4,'森政弘把"像人程度"和"亲切感"画成一条线');cap(t,18.5,T.hit,'一开始，它一路往上走……');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'好感，突然跌进深谷！',RED,215,96,{pop:1,fi:.02});
    graph(420,1500,640,200,lerp(0.66,1,seg(t,21.1,21.9)),a,{c:GREEN});
    const vx=lerp(420,1500,0.8),vy=640+0.7*200;circ(vx,vy,lerp(10,70,seg(t,21.8,22.3)),RED,5,a*seg(t,21.8,22.3));
    txt('恐怖谷',vx-190,vy+40,64,RED,{a:a*seg(t,22.2,22.6),glow:'rgba(255,60,60,.6)'});
    cap(t,T.hit+.8,23.4,'就差那么一点点像人时，亲切感直接变成恐惧');cap(t,23.4,T.trace,'他把这个坑叫作"不気味の谷"——恐怖谷');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'谷里都住着谁？',PAPER,215,64);
    graph(380,1540,620,200,1,a*0.9);
    [[0.2,'工业机器人',25.6,-1],[0.55,'玩具机器人',26.6,-1],[0.77,'逼真假手',27.6,1],[0.8,'尸体',28.6,1],[0.99,'健康的人',28.6,-1]].forEach(([u,l,t0,side],i)=>{
      const pts=curvePts(380,1540,620,200);const p=pts[Math.round(u*120)];const ca=a*seg(t,t0,t0+.3);circ(p[0],p[1],10,i==3?RED:WARM,3,ca,i==3?RED:WARM);
      txt(l,p[0]+(i==3?120:i==2?-120:0),p[1]+(side>0?60:-50)+(i==3?-30:0),32,i==3?RED:PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.trace+.4,27.5,'机器人、玩具在坡上，逼真的假手掉进谷里');cap(t,27.6,T.reveal,'谷底最深处，是尸体');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('像人 ≠ 是人',W/2,420,170,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('动起来，谷会更深',W/2,610,58,PAPER,{f:SANS,w:700,a:a*seg(t,31.5,31.9)});
    txt('森政弘：这种不适，可能是远离尸体与危险的自保本能（一种解释）',W/2,740,38,CYAN,{f:SANS,w:700,a:a*seg(t,34.3,34.7)});
    cap(t,T.reveal+.6,34.2,'会动的仿真人偶，比静止的更让人发毛');cap(t,34.3,T.eye,'他认为这份恐惧在保护我们，远离死亡和疾病');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么大脑会拉响警报？',PAPER,215,64);
    [['看上去','是一个活人',640,37.4],['摸上去 / 动起来','却像死物',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-270,400,540,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,60,WARM,{a:ca});txt(s,x,630,40,PAPER,{f:SANS,w:500,a:ca});});
    txt('≠',960,560,90,RED,{f:MONO,a:a*seg(t,39,39.3)});
    cap(t,T.eye+.4,39.9,'眼睛说"这是人"，细节却说"不对劲"');cap(t,40,T.off,'两种信号一打架，大脑就把它归进"危险"');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'退回去一点，又可爱了',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    robot(960,820,1.3,a,WARM);
    cap(t,T.off+.4,T.end,'所以设计师常常故意让机器人"不那么像人"');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"鬼"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是差一点点就像人',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1600,480,46.2,t,RED,90,-0.14);
    txt('资料：森政弘《不気味の谷》Energy 1970 · MacDorman & Kageki 英译 IEEE Spectrum 2012',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'哪个娃娃或机器人让你发毛过？评论区报案',GREEN);}
}
function coverScene(){doll(1440,620,1.9,1,PAPER,{look:0.7,smile:0.7,red:1,seam:1});glowDot(1440,600,340,'rgba(255,40,40,.12)',1);
  txt('它越像人',560,320,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('你越害怕',560,470,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1970',330,820,-1,0,GREEN,64,-0.1);}
