// CASE 074 肯塔基肉雨（1876.3.3 美国肯塔基巴斯县 Rankin 附近，Allen Crouch 太太在院子里做肥皂，晴空万里，肉片从天而降，约 5–10 厘米见方，落满约 100×50 码；
// 两名男子尝过，说像羊肉或鹿肉；Brandeis 称是念珠藻 Nostoc，后被否；Allan McLane Hamilton 等显微镜鉴定为肺组织、肌肉、软骨；
// L. D. Kastle（Louisville Medical News 1876）：秃鹫集体呕吐（一种解释）——秃鹫受惊会吐出胃中腐肉减重逃跑；一块样本保存在肯塔基特兰西瓦尼亚大学博物馆）
const EP={caseNo:'074',name:'肯塔基肉雨',sfx:{ghost:[11.4,13.0,14.6],stings:[13.0],blips:[22.2,25.6,26.8,28.0,32.0,34.4,37.4,38.6],whisper:[10,16]}};
const MEAT='rgb(230,140,150)';
function chunks(t,t0,a,x0=300,x1=1620,n=26,yg=860,seed=9,y0=170){if(a<=0||t<t0)return;const r=rng(seed);for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),d=r()*2.5,sp=500+r()*300,s=10+r()*16,rot=r()*6;const tt=t-t0-d;if(tt<0)continue;const y=Math.min(yg-s,y0+tt*sp);
  ctx.save();ctx.translate(x,y);ctx.rotate(rot+(y<yg-s?tt*3:0));ctx.globalAlpha=a;ctx.strokeStyle=MEAT;ctx.fillStyle='rgba(230,140,150,.25)';ctx.lineWidth=2.5;ctx.shadowColor=MEAT;ctx.shadowBlur=10;ctx.beginPath();ctx.moveTo(-s,-s*0.6);ctx.lineTo(s*0.8,-s*0.8);ctx.lineTo(s,s*0.5);ctx.lineTo(-s*0.6,s*0.8);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}}
function farm(a,c=CYAN){if(a<=0)return;line([[100,860],[1820,860]],c,2,true,a*0.7);rect(1340,640,300,220,c,3,a);line([[1310,640],[1490,520],[1670,640]],c,3,true,a);rect(1460,770,50,90,c,2,a*0.8);
  line([[300,860],[300,780]],c,2,true,a*0.5);for(let x=300;x<1200;x+=60)line([[x,800],[x+60,800]],c,1.5,false,a*0.4);}
function sun(x,y,a){if(a<=0)return;glowDot(x,y,160,'rgba(255,207,122,.35)',a);circ(x,y,50,WARM,3,a);}
function pot(x,y,a,c=PAPER){if(a<=0)return;line([[x-70,y-90],[x-60,y],[x+60,y],[x+70,y-90]],c,3.5,true,a);line([[x-80,y-90],[x+80,y-90]],c,3.5,true,a);line([[x-50,y],[x-70,y+40]],c,3,true,a*0.7);line([[x+50,y],[x+70,y+40]],c,3,true,a*0.7);}
function vulture(x,y,s,a,t,c=PAPER){if(a<=0)return;const f=Math.sin(t*5+x)*0.25;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-90,-20+f*60],[-40,-4],[0,0],[40,-4],[90,-20+f*60]],c,4,true,a);circ(0,-4,9,c,3,a);line([[-6,8],[6,8],[0,24],[-6,8]],c,2.5,true,a*0.8);ctx.restore();}
function scope(x,y,a,c=CYAN){if(a<=0)return;line([[x-90,y],[x+90,y]],c,4,true,a);line([[x-30,y],[x-30,y-60],[x+30,y-60]],c,3,true,a);line([[x+10,y-60],[x+50,y-240]],c,8,true,a);line([[x-20,y-110],[x+60,y-110]],c,3,true,a);line([[x+30,y-60],[x+50,y-130]],c,3,true,a*0.7);}
function jar(x,y,a,c=WARM){if(a<=0)return;rect(x-90,y-240,180,240,c,3,a,'rgba(255,207,122,.06)');rect(x-100,y-270,200,30,c,3,a);ctx.save();ctx.globalAlpha=a*0.5;ctx.fillStyle='rgba(255,207,122,.18)';ctx.fillRect(x-86,y-180,172,176);ctx.restore();
  ctx.save();ctx.translate(x,y-100);ctx.globalAlpha=a;ctx.strokeStyle=MEAT;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-40,-20);ctx.lineTo(30,-30);ctx.lineTo(40,20);ctx.lineTo(-30,30);ctx.closePath();ctx.stroke();ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'晴空万里，天上下起了肉',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'1876 年，美国肯塔基"肉雨"事件');
    sun(1560,420,a);line([[100,860],[1820,860]],CYAN,2,true,a*0.7);chunks(t,0.6,a,400,1500,22,860,3,360);personStand(760,860,1.1,a,PAPER);
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1876.3.3 · 美国肯塔基 · 巴斯县',PAPER,215,60);
    farm(a*seg(t,4.7,5.2));sun(480,420,a*seg(t,5,5.4));personStand(900,860,1,a*seg(t,5.4,5.8));pot(1100,860,a*seg(t,5.6,6));
    cap(t,T.lab+.4,7.4,'克劳奇太太正在自家院子里熬肥皂');cap(t,7.5,T.night+.2,'那天天气晴朗，天上几乎没有一片云');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    farm(a*0.5,'rgb(110,150,160)');personStand(900,860,1,a*0.7,'rgb(200,215,210)');pot(1100,860,a*0.6,'rgb(200,215,210)');
    chunks(t,10.4,a,200,1720,40,860,9);
    ghost(lerp(1700,1600,seg(t,11,15)),520,1,a*flashA(t,[11.4,13.0,14.6],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'突然，一片片像生牛肉的东西从天上落下');cap(t,13.0,15.1,'大的约 10 厘米见方，落满了院子边一大片地','#d9e6e2');
    cap(t,15.2,T.foil,'有两个胆大的男人尝了一口：像羊肉，又像鹿肉',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'是神的警告？还是天降异兆？',PAPER,215,76);
    [['天降异兆','报纸争相报道',640,16.4],['念珠藻','一种会泡胀的藻类',1280,17.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.foil+.4,18.4,'消息传遍全国，有人说这是上天的警告');cap(t,18.5,T.hit,'也有人说，那只是一种泡了水会膨胀的藻类');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'显微镜下：是肺组织！',RED,215,96,{pop:1,fi:.02});
    scope(700,820,a*seg(t,21.2,21.6));circ(1300,560,190,CYAN,3,a*seg(t,21.6,22));
    for(let i=0;i<9;i++){const an=i*0.7,d=40+((i*53)%110);circ(1300+Math.cos(an)*d,560+Math.sin(an)*d,24+(i%3)*8,MEAT,2.5,a*seg(t,21.9+i*.06,22.1+i*.06));}
    cap(t,T.hit+.8,23.4,'医生们拿样本上显微镜，看到了肺、肌肉和软骨');cap(t,23.4,T.trace,'它是真正的动物组织，根本不是藻类');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：谁能从天上扔下肉？',PAPER,215,64);
    sun(1600,400,a*0.6);[[700,420,1],[1000,470,1.2],[1300,410,0.9],[860,560,0.8],[1180,600,1]].forEach(([x,y,s],i)=>{const ang=t*0.6+i*1.3;vulture(x+Math.cos(ang)*60,y+Math.sin(ang)*25,s,a*seg(t,25.4+i*.25,25.7+i*.25),t);});
    line([[100,860],[1820,860]],CYAN,2,true,a*0.6);
    cap(t,T.trace+.4,27.6,'当地医生卡斯尔把目光投向了天上');cap(t,27.7,T.reveal,'嫌疑犯：一群在高空盘旋的秃鹫');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('集体呕吐',620,420,170,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    vulture(1350,380,1.4,a*seg(t,31.4,31.7),t);vulture(1580,450,1.1,a*seg(t,31.6,31.9),t);chunks(t,32.0,a,1250,1700,12,700,4);
    txt('秃鹫受惊时会吐出胃里的腐肉，减轻体重好逃跑（一种解释）',W/2,800,40,PAPER,{f:SANS,w:700,a:a*seg(t,32.2,32.6)});
    cap(t,T.reveal+.6,34.2,'秃鹫遇到威胁，会把刚吃下的腐肉吐出来');cap(t,34.3,T.eye,'一只吐了，旁边的跟着吐，就成了一场"肉雨"');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么人们没看见鸟？',PAPER,215,64);
    [['飞得很高','在强光里几乎看不见',640,37.4],['晴空万里','"肉"像是凭空落下',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.eye+.4,39.9,'秃鹫盘旋得很高，抬头对着阳光根本看不清');cap(t,40,T.off,'地上的人只看到：晴天里，肉从天而降');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'天上没有神迹，只有秃鹫',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    jar(960,840,a);
    cap(t,T.off+.4,T.end,'当年的一块样本，至今还泡在肯塔基一所大学的罐子里');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"天降异象"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是秃鹫吐了',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1600,480,46.2,t,RED,90,-0.14);
    txt('资料：Kastle 1876《Louisville Medical News》· 秃鹫呕吐说为一种解释',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你遇到过天上掉怪东西吗？评论区报案',GREEN);}
}
function coverScene(){sun(1700,330,0.8);vulture(1250,300,1.2,1,1);vulture(1480,380,0.9,1,2);line([[100,900],[1820,900]],CYAN,2,true,0.7);chunks(3,0.3,1,1050,1800,26,900,7);personStand(1150,900,1.3,1);
  txt('晴空万里',560,320,104,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('天上下起了肉',560,470,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1876',330,800,-1,0,GREEN,64,-0.1);}
