// CASE 088 怪坡：沈阳怪坡 1990 年 4 月发现，沈阳东北约 30 公里，长约 80 米、宽约 15 米，熄火汽车往坡上溜，骑车“上坡”轻松“下坡”费力；磁场说流传
// 世界各地都有类似的“反重力坡/磁力坡”；Bressan, Garlaschelli & Barracano 2003《Psychological Science》14(5):441–449：
// 用桌面模型重现所有已知类型，怪坡是视觉错觉——周围斜坡或假地平线让人误判“水平”，实为下坡
const EP={caseNo:'088',name:'沈阳怪坡',sfx:{ghost:[11.6,13.3,14.7],stings:[13.3],blips:[22.4,26,27.8,32.2,33.2,38.2,39],whisper:[10,16]}};
function car(x,y,ang,s,a,c=CYAN){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);
  line([[-110,-20],[-100,-60],[-50,-62],[-20,-100],[50,-100],[80,-62],[110,-55],[115,-20],[-110,-20]],c,4,true,a);
  line([[-12,-92],[-40,-62],[0,-62],[0,-92]],c,2.5,true,a*0.8);line([[12,-92],[12,-62],[70,-62],[46,-92]],c,2.5,true,a*0.8);
  circ(-60,-12,22,c,4,a);circ(70,-12,22,c,4,a);ctx.restore();}
// 道路：从 (x0,y0) 到 (x1,y1)，返回 (u)->点
const roadP=(x0,y0,x1,y1)=>u=>[lerp(x0,x1,u),lerp(y0,y1,u)];
function hills(a,tilt){ // 周围斜坡
  line([[100,700+tilt*1.0],[500,520+tilt*0.6],[900,560+tilt*0.2],[1300,430-tilt*0.2],[1820,380-tilt*0.6]],'rgba(127,232,255,.7)',3,true,a);
  line([[100,760],[1820,560]],'rgba(127,232,255,.35)',2,true,a);}
function level(x,y,w,a,bub){rect(x-w/2,y-30,w,60,WARM,3,a,'rgba(255,207,122,.06)');line([[x-40,y-30],[x-40,y+30]],WARM,2,true,a*0.6);line([[x+40,y-30],[x+40,y+30]],WARM,2,true,a*0.6);
  circ(x+bub,y,20,null,0,a,'rgba(109,255,192,.85)');}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'熄火的汽车，自己往山上爬',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'没有人推，也没有踩油门');
    const R=roadP(300,860,1620,560);line([R(0),R(1)],PAPER,4,true,a*seg(t,.2,.6));
    const u=0.15+0.5*eInOut(seg(t,1,4.2));const p=R(u);car(p[0],p[1],-0.222,1.1,a*seg(t,.4,.8));
    stamp('深夜怪事',1600,900,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1990 年 · 辽宁 · 沈阳',PAPER,215,60);
    hills(a*0.6,0);const R=roadP(400,820,1520,600);line([R(0),R(1)],PAPER,4,true,a);
    txt('约 80 米',960,640,44,GREEN,{f:MONO,a:a*seg(t,5,5.4)});
    const p=R(0.2+0.4*seg(t,7.4,9.8));car(p[0],p[1],-0.194,0.9,a);
    cap(t,T.lab+.4,7.3,'沈阳城外，一段约 80 米长的坡被人发现不对劲');cap(t,7.4,T.night+.2,'汽车熄火、挂空挡，竟然慢慢往坡上溜');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    hills(a*0.4,0);const R=roadP(300,880,1620,560);line([R(0),R(1)],'rgb(170,190,190)',4,true,a*0.8);
    const u=0.2+0.6*seg(t,10,16);const p=R(u);car(p[0],p[1],-0.237,1.0,a*0.85,'rgb(170,200,200)');
    const g=flashA(t,[11.6,13.3,14.7],0.15);if(g)ghost(p[0]-200,p[1]-120,1.5,g*0.9);
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'骑自行车“上坡”不用蹬，“下坡”反而要使劲');cap(t,13.0,15.1,'有人说是磁场，有人说是地底有东西在拉','#d9e6e2');
    cap(t,15.2,T.foil,'还有人说：是看不见的手在后面推车',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'引力在这里失灵了？',PAPER,215,76);
    const R=roadP(500,820,1420,600);line([R(0),R(1)],PAPER,4,true,a*seg(t,16.3,16.6));
    const p=R(0.1+0.7*seg(t,16.8,20.6));circ(p[0],p[1]-30,30,GREEN,4,a*seg(t,16.6,16.9),'rgba(109,255,192,.15)');
    line([[p[0]+60,p[1]-80],[p[0]+150,p[1]-100]],GREEN,3,true,a*seg(t,17,17.3));line([[p[0]+130,p[1]-112],[p[0]+150,p[1]-100],[p[0]+128,p[1]-86]],GREEN,3,true,a*seg(t,17,17.3));
    cap(t,T.foil+.4,18.4,'这样的“怪坡”不止一处，美国、意大利、苏格兰都有');cap(t,18.5,T.hit,'每个地方，都流传着“鬼在推车”的故事');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'水平仪一放：是下坡！',RED,215,100,{pop:1,fi:.02});
    const k=seg(t,21.4,22.6);// 画面“扶正”
    ctx.save();ctx.translate(960,640);ctx.rotate(lerp(-0.18,0.05,eInOut(k)));ctx.translate(-960,-640);
    line([[360,640],[1560,640]],PAPER,5,true,a);level(960,580,360,a,lerp(-120,120,eInOut(k)));ctx.restore();
    txt('“上坡” 其实是 缓下坡',960,820,64,GREEN,{a:a*seg(t,22.6,23),glow:'rgba(109,255,192,.6)'});
    cap(t,T.hit+.6,23.3,'研究者在怪坡上放水平仪、做测量');cap(t,23.4,T.trace,'所谓的“上坡”，其实是一段平缓的下坡');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：真正的地平线被藏起来了',PAPER,215,62);
    hills(a*seg(t,25.3,25.7),60);const R=roadP(500,800,1420,760);line([R(0),R(1)],PAPER,4,true,a*seg(t,25.4,25.8));
    line([[100,600],[1820,600]],RED,2,false,a*seg(t,26.2,26.5)*0.8);txt('真正的水平线（看不见）',1780,630,30,RED,{f:SANS,w:700,al:'right',a:a*seg(t,26.2,26.5)});
    txt('周围的山坡全是斜的',600,470,36,CYAN,{f:SANS,w:700,a:a*seg(t,27.6,28)});
    cap(t,T.trace+.4,27.6,'怪坡四周都是斜坡，看不到真正的地平线');cap(t,27.7,T.reveal,'大脑只好拿倾斜的山坡，当作“水平”的参照');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('假地平线',560,460,170,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('FALSE HORIZON',560,610,54,PAPER,{f:MONO,a:a*seg(t,31.8,32.2)});
    // 桌面模型
    rect(1080,380,700,460,CYAN,2,a*seg(t,32,32.3),'rgba(127,232,255,.04)');
    line([[1100,520],[1760,700]],'rgba(127,232,255,.7)',3,true,a*seg(t,32.2,32.5));line([[1140,760],[1740,730]],PAPER,4,true,a*seg(t,32.4,32.7));
    circ(lerp(1200,1680,0.5+0.5*Math.sin((t-31)*1.2)),lerp(757,733,0.5+0.5*Math.sin((t-31)*1.2))-22,20,GREEN,3,a*seg(t,32.6,32.9));
    txt('桌面模型',1430,420,32,CYAN,{f:SANS,w:700,a:a*seg(t,32.2,32.5)});
    cap(t,T.reveal+.6,34.2,'2003 年，意大利研究者用桌面模型重现了各种怪坡');cap(t,34.3,T.eye,'只要参照物是斜的，下坡看起来就像上坡');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么人这么容易被骗？',PAPER,215,64);
    [['身体','很难察觉很缓的坡',440,37.4,CYAN],['眼睛','拿周围的山当水平',960,38.2,RED],['大脑','相信眼睛，判断反了',1480,39,WARM]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,420,440,280,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,510,56,c,{a:ca});txt(s,x,620,32,PAPER,{f:SANS,w:700,a:ca});if(i)line([[x-300,560],[x-232,560],[x-250,546]],c,3,true,ca);});
    cap(t,T.eye+.4,39.9,'坡度很缓时，身体的平衡感几乎察觉不到');cap(t,40,T.off,'大脑只好全听眼睛的，而眼睛被假地平线骗了');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'挂一根铅垂线，怪坡就失灵',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    line([[960,330],[960,640]],WARM,2,true,a);circ(960,660,20,WARM,3,a,'rgba(255,207,122,.3)');
    line([[400,860],[1520,900]],WARM,4,true,a);const u=seg(t,42.6,44.8);car(lerp(1300,700,u),lerp(892,870,u)-4,0.036,0.8,a,WARM);
    cap(t,T.off+.4,T.end,'用铅垂线一比，车其实一直在往低处滑');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"鬼推车"',760,400,108,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是眼睛找错了地平线',760,560,84,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Bressan, Garlaschelli & Barracano 2003《Psychological Science》· 沈阳怪坡景区资料',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你去过哪些邪门的地方？评论区报案',GREEN);}
}
function coverScene(){line([[1000,900],[1840,620]],PAPER,5,true,1);car(1480,728,-0.32,1.2,1);ghost(1250,700,1.2,0.6);
  txt('熄火的汽车',560,330,108,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('自己往山上爬？',560,480,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('假地平线',430,790,-1,0,GREEN,60,-0.1);}
