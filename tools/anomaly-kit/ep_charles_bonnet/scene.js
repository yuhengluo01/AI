// CASE 128 查尔斯·邦纳综合征：1760 年博物学家 Charles Bonnet 记录其 87 岁祖父 Charles Lullin——双眼白内障手术后几近失明，神志正常，
// 却看见清晰复杂的幻象：男人女人、鸟、马车、建筑、挂毯、脚手架般的花纹；他知道那不是真的。
// 现代医学：常见于视力严重下降者（如黄斑变性），认知正常、无其他精神症状；确切机制未明，视觉输入减少后视觉皮层"释放"自发活动为一种解释。
const EP={caseNo:'128',name:'失明者的访客',sfx:{ghost:[11,12.3,13.6,14.8],stings:[12.3,15.2],blips:[17.2,17.8,18.4,25.8,26.4,27,32.2,32.8,33.4,38.4,39,39.6],whisper:[9.6,16.2]}};
function oldMan(x,y,s,a,c=PAPER){personSit(x,y,s,a,c);line([[x+80*s,y-74*s],[x+96*s,y+40*s]],c,3,true,a);}
function eye(x,y,s,a,c=CYAN,cloud=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=14;
  ctx.beginPath();ctx.moveTo(-120,0);ctx.quadraticCurveTo(0,-90,120,0);ctx.quadraticCurveTo(0,90,-120,0);ctx.stroke();ctx.beginPath();ctx.arc(0,0,40,0,6.28);ctx.stroke();
  if(cloud>0){ctx.filter='blur(8px)';ctx.fillStyle=`rgba(220,230,230,${0.55*cloud})`;ctx.beginPath();ctx.arc(0,0,44,0,6.28);ctx.fill();}ctx.restore();}
function bird(x,y,s,a,c=PAPER){line([[x-30*s,y-10*s],[x,y+6*s],[x+30*s,y-10*s]],c,3,true,a);}
function carriage(x,y,s,a,c=PAPER){if(a<=0)return;rect(x-70*s,y-90*s,140*s,70*s,c,3,a);circ(x-45*s,y,22*s,c,3,a);circ(x+45*s,y,22*s,c,3,a);line([[x+70*s,y-40*s],[x+140*s,y-30*s]],c,3,true,a);}
function house(x,y,s,a,c=PAPER){line([[x-60*s,y],[x-60*s,y-90*s],[x,y-140*s],[x+60*s,y-90*s],[x+60*s,y],[x-60*s,y]],c,3,true,a);rect(x-15*s,y-50*s,30*s,50*s,c,2,a);}
function visions(t,a,c=PAPER){if(a<=0)return;
  ghost(520+Math.sin(t)*40,600,1,a*0.8);ghost(1420-Math.sin(t*0.7)*60,620,0.9,a*0.6);
  for(let i=0;i<4;i++)bird(400+i*90+((t*80)%300),360+i*14,1,a,c);carriage(1540,820,1,a*0.8,c);house(330,860,1,a*0.7,c);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'失明老人的「访客」',PAPER,215,100,{pop:1});sub(t,.9,T.lab,'屋里没有人，他却看见男男女女走来走去',GREEN,310);
    oldMan(960,830,1.3,a*seg(t,.3,.8));ghost(660,620,1.1,a*(0.15+0.75*flashA(t,[1.7,2.6,3.5],0.16)));ghost(1300,620,1,a*flashA(t,[2.2,3.1],0.16));stamp('未解之谜',1600,920,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'瑞士 · 日内瓦 · 18 世纪',PAPER,215,64);oldMan(560,820,1.3,a*seg(t,4.8,5.3));eye(560,420,0.8,a*seg(t,5.2,5.6),CYAN,1);
    [['87 岁的 Charles Lullin',PAPER],['双眼白内障手术后几近失明',WARM],['头脑清醒，没有精神病',CYAN]].forEach(([s,c],i)=>txt(s,1340,480+i*100,48,c,{f:SANS,w:700,a:a*seg(t,5.8+i*.6,6.2+i*.6)}));
    cap(t,T.lab+.4,7.4,'他的孙子，是博物学家 Charles Bonnet');cap(t,7.5,T.night+.2,'有一天，老人开始描述一些奇怪的"访客"');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    roomBox(160,1760,330,880,a*0.5);oldMan(960,860,1.2,a);
    visions(t,a*(0.25+0.75*flashA(t,[11,12.3,13.6,14.8],0.3)));
    cap(t,T.night+.3,12.1,'空荡荡的屋里，他看见男男女女在走动');cap(t,12.2,14.4,'还有飞鸟、马车、楼房，一闪而过……','#d9e6e2');
    cap(t,14.5,T.foil,'可他的眼睛，几乎什么都看不见',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'他知道它们不是真的',PAPER,215,76);oldMan(700,840,1.3,a);
    rect(1100,420,520,380,PAPER,2,a*seg(t,16.6,17),'rgba(233,243,238,.04)');for(let i=0;i<6;i++)line([[1140,480+i*50],[1140+lerp(0,440,seg(t,17+i*.4,17.4+i*.4)),480+i*50]],DIM,3,false,a);
    cap(t,T.foil+.4,18.4,'老人神志清醒，清楚这些都是幻象');cap(t,18.5,T.hit,'他把看见的一切，口述记录了下来');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'眼睛看不见了，大脑却在"放电影"！',RED,215,88,{pop:1,fi:.02});
    txt('1760',W/2,520,200,RED,{f:MONO,a,glow:'rgba(255,60,60,.7)',blur:40});
    txt('查尔斯·邦纳综合征',W/2,700,60,PAPER,{a:a*seg(t,21.8,22.2)});
    cap(t,T.hit+.6,23,'Bonnet 在 1760 年把祖父的经历写进了书里');cap(t,23.1,T.trace,'后来，这种现象就以他的名字命名');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：谁会遇到它？',PAPER,215,64);
    eye(560,600,1.6,a*seg(t,25.3,25.7),CYAN,seg(t,26,27.5));
    [['黄斑变性',WARM],['青光眼',WARM],['白内障',WARM],['视力严重下降',RED]].forEach(([s,c],i)=>txt(s,1360,460+i*100,50,c,{f:SANS,w:700,a:a*seg(t,25.8+i*.4,26.2+i*.4)}));
    cap(t,T.trace+.4,27.6,'它常见于视力严重下降的人');cap(t,27.7,T.reveal,'他们认知正常，没有其他精神症状');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('输入断了，大脑自己补画',W/2,330,104,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    const b=a*seg(t,31.6,32);eye(420,640,1,b,CYAN,1);
    for(let i=0;i<6;i++){const x=600+i*90;circ(x,640,6,CYAN,2,b*(1-i/6)*(0.5+0.5*Math.sin(t*6-i)));}
    brain(1360,640,1.3,CYAN,b,0.3+0.3*Math.sin(t*5)**2);ghost(1320,600,0.5,b*0.8);bird(1420,560,1,b);
    txt('（一种解释）',W/2,820,34,PAPER,{f:SANS,w:700,a:b*seg(t,32.6,33)});
    cap(t,T.reveal+.6,33.9,'眼睛送进大脑的信号越来越少');cap(t,34,T.eye,'视觉皮层"闲"了下来，开始自己放画面');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么是人、鸟和花纹？',PAPER,215,64);
    [['人脸',0],['小人',1],['花纹',2],['建筑',3]].forEach(([s,i])=>{const x=390+i*380,ca=a*seg(t,37.5+i*.4,37.9+i*.4);rect(x-150,420,300,300,CYAN,2,ca,'rgba(127,232,255,.04)');
      if(i==0)circ(x,570,70,PAPER,3,ca);if(i==1)personStand(x,680,0.7,ca);if(i==2)for(let k=0;k<5;k++)line([[x-110,470+k*45],[x-55,495+k*45],[x,470+k*45],[x+55,495+k*45],[x+110,470+k*45]],PAPER,2,true,ca);if(i==3)house(x,680,1.4,ca);
      txt(s,x,780,44,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.eye+.4,39.9,'常见的幻象有人脸、小人、花纹和建筑');cap(t,40,T.off,'都是大脑本来就存着的"素材"');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'说出来，它就没那么可怕',PAPER,215,72);glowDot(W/2,640,600,'rgba(255,200,120,.25)',a);
    oldMan(860,860,1.3,a,WARM);personStand(1160,880,1.3,a,WARM);
    cap(t,T.off+.4,T.end,'很多老人怕被当成疯子不敢说——它不是精神病');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"访客"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是大脑在黑暗里放的电影',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Charles Bonnet 1760 记录祖父 Charles Lullin · 视觉输入减少后大脑"补画"为一种解释，确切机制未明',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'家里老人说过看见"不存在的人"吗？评论区报案',GREEN);}
}
function coverScene(){oldMan(1400,880,1.4,1);ghost(1120,620,1.2,0.7);ghost(1700,600,1,0.5);for(let i=0;i<3;i++)bird(1250+i*90,380+i*12,1.2,1);
  txt('几乎失明的老人',540,330,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('总看见屋里有人',540,490,100,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1760',420,720,-1,0,GREEN,80,-0.1);}
