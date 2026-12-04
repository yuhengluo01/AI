// CASE 093 爱丽丝梦游仙境综合征（AIWS / Todd 综合征）：Lippman 1952 描述，John Todd 1955《CMAJ》命名；视物变大变小（视物显大/显小）、远近错乱、身体变形、时间感加快；
// 多见于儿童；常与偏头痛、EB 病毒感染（传染性单核细胞增多症）等相关；涉及颞顶枕交界区等处理视觉与身体感知的区域；多为良性，常自行缓解；Todd 推测 Lewis Carroll 有偏头痛（推测）
const EP={caseNo:'093',name:'房间在变大',sfx:{ghost:[11.4,13.3,14.6],stings:[12.2],blips:[22.4,26,27.6,32.2,33.4,38.2,39],whisper:[10,16]}};
function hand(x,y,s,a,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4/s;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.lineCap='round';
  ctx.beginPath();ctx.ellipse(0,0,40,46,0,0,6.28);ctx.stroke();[[-30,-40,-44,-100],[-10,-46,-14,-118],[10,-46,14,-120],[30,-40,40,-104],[-40,0,-86,-30]].forEach(f=>{ctx.beginPath();ctx.moveTo(f[0],f[1]);ctx.lineTo(f[2],f[3]);ctx.stroke();});
  ctx.beginPath();ctx.moveTo(-26,40);ctx.lineTo(-22,90);ctx.moveTo(26,40);ctx.lineTo(22,90);ctx.stroke();ctx.restore();}
// 透视房间：k=0 正常，k>0 房间被拉深（门更远更小）
function room(cx,cy,a,k,c=CYAN){if(a<=0)return;const ox=400,oy=230,s=lerp(0.45,0.12,k),ix=ox*s,iy=oy*s;
  line([[cx-ox,cy-oy],[cx+ox,cy-oy],[cx+ox,cy+oy],[cx-ox,cy+oy],[cx-ox,cy-oy]],c,3,true,a);
  line([[cx-ix,cy-iy],[cx+ix,cy-iy],[cx+ix,cy+iy],[cx-ix,cy+iy],[cx-ix,cy-iy]],c,3,true,a);
  for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]])line([[cx+sx*ox,cy+sy*oy],[cx+sx*ix,cy+sy*iy]],c,2.5,true,a);
  const dw=ix*0.5,dh=iy*1.3;rect(cx-dw/2,cy+iy-dh,dw,dh,WARM,3,a);}
function bookIcon(x,y,a){if(a<=0)return;line([[x-170,y-110],[x,y-90],[x+170,y-110],[x+170,y+110],[x,y+130],[x-170,y+110],[x-170,y-110]],WARM,4,true,a);line([[x,y-90],[x,y+130]],WARM,3,true,a);
  for(let k=0;k<4;k++){line([[x-140,y-60+k*40],[x-30,y-50+k*40]],WARM,1.5,false,a*0.5);line([[x+30,y-50+k*40],[x+140,y-60+k*40]],WARM,1.5,false,a*0.5);}}
function clock(x,y,r,a,t,sp=1,c=CYAN){circ(x,y,r,c,3,a);for(let k=0;k<12;k++){const g=k/12*6.28;line([[x+Math.cos(g)*r*0.85,y+Math.sin(g)*r*0.85],[x+Math.cos(g)*r*0.95,y+Math.sin(g)*r*0.95]],c,2,false,a);}
  const h=t*sp*0.5,m=t*sp*6;line([[x,y],[x+Math.cos(h-1.57)*r*0.5,y+Math.sin(h-1.57)*r*0.5]],c,4,true,a);line([[x,y],[x+Math.cos(m-1.57)*r*0.8,y+Math.sin(m-1.57)*r*0.8]],c,3,true,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'半夜醒来，整个房间在变大',PAPER,215,88,{pop:1});sub(t,.9,T.lab,'自己的手，却越变越小');
    room(960,630,a*seg(t,.2,.6),0.5+0.5*Math.sin(t*1.6));hand(960,700,lerp(1.4,0.5,seg(t,1,4)),a*seg(t,.6,1));
    stamp('人体怪象',1600,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'世界各地 · 很多是孩子',PAPER,215,64);
    [[560,1],[760,0.8],[960,1],[1160,0.8],[1360,1]].forEach(([x,s],i)=>personStand(x,820,s,a*seg(t,4.8+i*.15,5.1+i*.15)));
    txt('?',1600,560,140,RED,{f:SANS,a:a*seg(t,7.4,7.8),glow:'rgba(255,60,60,.6)'});
    cap(t,T.lab+.4,7.2,'世界各地都有人描述过同一种怪事，很多是孩子');cap(t,7.3,T.night+.2,'它往往毫无预兆，说来就来');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(160,185,185)';
    const k=eInOut(seg(t,10,15));room(960,620,a,k,gr);hand(960,700,lerp(1.2,0.25,eInOut(seg(t,12.6,15))),a,PAPER);
    const g=flashA(t,[11.4,13.3,14.6],0.15);if(g)ghost(960,600,2.0,0.85);
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.5,'门越退越远，房间像一条看不到头的走廊');cap(t,12.6,15.1,'低头一看，自己的手缩得像蚂蚁一样小','#d9e6e2');
    cap(t,15.2,T.foil,'有人以为：自己被什么东西附身了',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'连时间也被快进了',PAPER,215,76);
    clock(700,600,170,a*seg(t,16.3,16.6),t,lerp(1,30,seg(t,16.5,20)),RED);
    [0,1,2].forEach(i=>{const x=1200+((t*lerp(60,420,seg(t,17,20))+i*180)%500);personStand(x,820,0.8,a*seg(t,18.4,18.8));});
    cap(t,T.foil+.4,18.4,'更怪的是，时间好像也被按了快进键');cap(t,18.5,T.hit,'身边的人走路，像快放的录像');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'是大脑把尺寸"算错了"！',RED,215,96,{pop:1,fi:.02});
    brain(620,640,1.6,CYAN,a*seg(t,21.1,21.4));glowDot(780,600,110,'rgba(255,59,59,.6)',a*(0.6+0.4*Math.sin(t*6)));circ(780,600,50,RED,3,a);
    txt('房间没变',1360,540,80,GREEN,{a:a*seg(t,22.4,22.8),glow:'rgba(109,255,192,.6)'});txt('眼睛也没坏',1360,670,56,PAPER,{f:SANS,w:700,a:a*seg(t,22.8,23.2)});
    cap(t,T.hit+.6,23.3,'房间没变，眼睛也没坏：出错的是大脑');cap(t,23.4,T.trace,'负责计算大小和距离的区域，暂时乱了套');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：这个病名从哪来？',PAPER,215,64);
    bookIcon(620,600,a*seg(t,25.3,25.7));txt('1865',620,800,48,WARM,{f:MONO,a:a*seg(t,25.6,26)});
    txt('1955',1320,520,120,GREEN,{f:MONO,a:a*seg(t,26,26.4),glow:'rgba(109,255,192,.6)'});txt('John Todd 命名',1320,650,48,PAPER,{f:SANS,w:700,a:a*seg(t,26.4,26.8)});
    txt('作者有偏头痛？（推测）',1320,750,40,WARM,{f:SANS,w:700,a:a*seg(t,27.8,28.2)});
    cap(t,T.trace+.4,27.5,'1955 年，英国精神科医生 John Todd 给它起了名字');cap(t,27.6,T.reveal,'他怀疑《爱丽丝梦游仙境》的作者就有偏头痛');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('偏头痛',560,420,160,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('EB 病毒感染 · 头部外伤 …',560,580,44,PAPER,{f:SANS,w:700,a:a*seg(t,31.8,32.2)});
    brain(1360,560,1.5,CYAN,a*seg(t,32.2,32.6));glowDot(1500,540,120,'rgba(255,59,59,.6)',a*seg(t,32.8,33.2));circ(1500,540,56,RED,3,a*seg(t,32.8,33.2));
    txt('颞-顶-枕交界区',1360,800,44,RED,{f:SANS,w:700,a:a*seg(t,33.2,33.6)});
    cap(t,T.reveal+.6,34.2,'常见诱因：偏头痛，还有 EB 病毒感染等');cap(t,34.3,T.eye,'它们会干扰大脑后部整合视觉和身体感觉的区域');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么会"看到"世界变形？',PAPER,215,64);
    [['眼睛','信号正常',440,37.4,CYAN],['大脑','算错比例',960,38.2,RED],['你看到','世界变形',1480,39,WARM]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,420,440,280,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,510,56,c,{a:ca});txt(s,x,620,32,PAPER,{f:SANS,w:700,a:ca});if(i)line([[x-300,560],[x-232,560],[x-250,546]],c,3,true,ca);});
    cap(t,T.eye+.4,39.9,'眼睛传来的信号是对的，大脑却算错了比例');cap(t,40,T.off,'很多人心里知道是假的，可还是会被吓到');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'房间，慢慢变回了原样',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    room(960,640,a,lerp(0.6,0,eOut(seg(t,42,43.5))),WARM);hand(960,700,lerp(0.4,1,eOut(seg(t,42,43.5))),a,WARM);
    cap(t,T.off+.4,T.end,'它通常是良性的，诱因消除后大多会自己消失');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"房间活了"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是大脑的尺子暂时失灵',760,560,84,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Todd 1955《CMAJ》· Lippman 1952 · Mastria 等 2016 爱丽丝梦游仙境综合征综述',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你也遇到过东西突然变大变小吗？评论区报案',GREEN);}
}
function coverScene(){room(1380,640,1,0.75);hand(1380,720,0.45,1,PAPER);glowDot(1380,640,300,'rgba(255,59,59,.12)',1);
  txt('半夜房间',560,330,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('越变越大？',560,480,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1955',420,760,-1,0,GREEN,64,-0.1);}
