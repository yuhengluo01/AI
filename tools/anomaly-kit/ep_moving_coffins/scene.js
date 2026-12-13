// CASE 114 巴巴多斯会移动的棺材：Chase 家族墓室（巴巴多斯 Christ Church 教区教堂墓地，Oistins）；1807–1812 年先后安葬多人，传说 1812 年起每次开墓，沉重的铅棺都被挪乱；
// 1819 年总督 Combermere 勋爵在场，据说用水泥封门、地上撒沙留印；1820 年 4 月再开，棺材又乱了（Nathan Lucas 未出版记述），之后遗体迁葬，墓室空置。
// 最早出版记录是 1833 年 Alexander《Transatlantic Sketches》；1907 年 Andrew Lang 查教区登记和当时报纸，没找到任何佐证；水淹、地震、恶作剧等说法都缺证据，Nickell 认为可能是编造，Radford 2011 实地看砖墙完好。至今没有公认解释。
const EP={caseNo:'114',name:'会动的棺材',sfx:{ghost:[11.2,12.9,14.4],stings:[11.2,12.9,14.4],blips:[17,17.7,18.4,22.4,26,26.8,27.6,28.4,32.4,38,38.8,39.6],whisper:[9.6,16]}};
function vault(x,y,s,a,c=CYAN,open=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-360,0],[-360,-300],[360,-300],[360,0],[-360,0]],c,4,true,a);for(let i=0;i<6;i++)line([[-360,-300+i*50],[360,-300+i*50]],c,1,false,a*0.18);
  line([[-200,-300],[-200,-360],[200,-360],[200,-300]],c,3,true,a);line([[-120,-360],[0,-420],[120,-360]],c,3,true,a*0.8);
  rect(-60,-120,120,120,c,3,a,open>0?`rgba(255,207,122,${0.2*open})`:'rgba(0,0,0,.4)');ctx.restore();}
// 棺材（俯视/侧视简化为六边形条），ang 旋转
function coffin(x,y,s,a,ang=0,c=PAPER,lead=1){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4/s;ctx.shadowColor=c;ctx.shadowBlur=12;
  ctx.beginPath();ctx.moveTo(-130,-22);ctx.lineTo(-90,-40);ctx.lineTo(130,-28);ctx.lineTo(130,28);ctx.lineTo(-90,40);ctx.lineTo(-130,22);ctx.closePath();ctx.fillStyle=lead?'rgba(140,150,160,.12)':'rgba(0,0,0,.2)';ctx.fill();ctx.stroke();
  ctx.lineWidth=2/s;ctx.globalAlpha*=0.6;ctx.beginPath();ctx.moveTo(-40,-34);ctx.lineTo(-40,34);ctx.stroke();ctx.restore();}
// 墓室内部：order 0..1 从整齐到凌乱
function inside(t,cx,cy,s,a,mess=0,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);
  rect(-420,-260,840,480,CYAN,3,a,'rgba(0,0,0,.3)');for(let x=-400;x<400;x+=60)line([[x,220],[x+30,220]],CYAN,1.5,false,a*0.3);
  const P=[[-200,150,0,-160,40,0.9],[0,150,0,90,-90,-0.6],[200,150,0,230,120,0.25],[0,80,0,-60,-150,1.4]];
  P.forEach(([x0,y0,a0,x1,y1,a1],i)=>{const m=clamp(mess);coffin(lerp(x0,x1,m),lerp(y0,y1,m),i==3?0.7:0.75,a,lerp(a0,a1,m)+(m>0&&m<1?Math.sin(t*20+i)*0.02:0),c);});
  ctx.restore();}
function scroll(x,y,s,a,head,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);rect(-160,-200,320,400,c,3,a,'rgba(233,243,238,.05)');txt(head,0,-150,34,WARM,{f:SERIF,w:900,a});
  for(let i=0;i<8;i++)line([[-130,-90+i*34],[130-(i%3)*50,-90+i*34]],DIM,3,false,a);ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'密封墓室里，棺材自己在动',PAPER,215,92,{pop:1});sub(t,.9,T.lab,'每次开门，沉重的铅棺都被挪乱');
    inside(t,960,640,0.85,a*seg(t,.4,.9),seg(t,1.4,3.2));
    ghost(1560,620,1.1,a*flashA(t,[1.9,2.7,3.5],0.14));stamp('未解之谜',1640,880,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'19 世纪初 · 加勒比海 · 巴巴多斯',PAPER,215,62);
    vault(600,840,1,a*seg(t,4.9,5.4));
    [['Chase 家族墓室',PAPER],['半埋在地下的石室',CYAN],['入口用巨石封死',WARM]].forEach(([s,c],i)=>txt(s,1460,470+i*90,46,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'岛上一座教堂墓地里，有一间家族墓室');cap(t,7.5,T.night+.2,'1807 到 1812 年，家族成员先后被安葬在这里');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    const op=seg(t,10.4,11.4);inside(t,960,620,1,a*op,t<12.2?0:seg(t,12.2,12.5),'rgb(190,200,200)');glowDot(960,620,420,'rgba(255,207,122,.08)',a*op);
    if(flashA(t,[11.2,12.9,14.4],0.16)){ghost(400,600,1.8,0.95);ghost(1560,600,1.2,0.55);}
    cap(t,T.night+.3,12.1,'据说再次开墓时，人们举着火把走进去……');cap(t,12.2,14.2,'棺材东倒西歪，有的竟然立了起来','#d9e6e2');
    cap(t,14.3,T.foil,'可门是封死的，地上没有任何脚印',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'1819 年，总督亲自来查',PAPER,215,68);
    vault(560,820,0.85,a,CYAN,0);
    const r=rng(4);for(let i=0;i<40;i++)circ(380+r()*360,790-r()*40,2,WARM,1.5,a*seg(t,16.8,17.4)*0.6);
    [['水泥封死大门',PAPER],['地上撒细沙留脚印',WARM],['门上盖了私人印章',RED]].forEach(([s,c],i)=>txt(s,1060,460+i*120,46,c,{f:SANS,w:700,al:'left',a:a*seg(t,17+i*.7,17.4+i*.7)}));
    cap(t,T.foil+.4,18.4,'传说总督 Combermere 勋爵用水泥封门、地上撒沙');cap(t,18.5,T.hit,'1820 年再开：印章完好，棺材却又乱了');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'可是，当年根本没有记录！',RED,215,92,{pop:1,fi:.02});
    [['教区登记簿',560],['当地报纸',1360]].forEach(([s,x],i)=>{const ca=a*seg(t,21.2+i*.4,21.6+i*.4);scroll(x,620,1,ca,s);line([[x-140,480],[x+140,760]],RED,6,true,ca*seg(t,22+i*.4,22.3+i*.4));line([[x+140,480],[x-140,760]],RED,6,true,ca*seg(t,22+i*.4,22.3+i*.4));});
    cap(t,T.hit+.6,23,'1907 年，学者 Andrew Lang 翻遍了教区登记和当年报纸');cap(t,23.1,T.trace,'关于"棺材移动"，一个字都没找到');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：这个故事是从哪来的？',PAPER,215,62);
    const N=[['牧师口述','说法前后矛盾',CYAN],['1833 年','第一次出书',WARM],['1844、1860','越传越详细',PAPER],['后来','名人也来"解读"',RED]];
    N.forEach(([y,s,c],i)=>{const ca=a*seg(t,25.5+i*.8,25.9+i*.8);const x=360+i*400;rect(x-160,420,320,240,c,3,ca,'rgba(127,232,255,.04)');txt(y,x,490,40,c,{f:SANS,w:700,a:ca});txt(s,x,580,30,PAPER,{f:SANS,w:500,a:ca});if(i<3)txt('→',x+200,540,50,DIM,{f:MONO,a:ca});});
    cap(t,T.trace+.4,27.6,'最早的版本，来自当地牧师，他自己就讲过好几个版本');cap(t,27.7,T.reveal,'第一次写进书里，已经是事发二十多年后');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('0 条',600,420,170,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('当时留下的原始记录',600,580,40,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    const L=[['1812','传说首次"移动"',RED],['1833','第一次出书',WARM],['21 年','中间的空白',CYAN]];L.forEach(([y,s,c],i)=>{const ca=a*seg(t,32+i*.5,32.4+i*.5);txt(y,1240,440+i*130,56,c,{f:MONO,al:'left',a:ca});txt(s,1460,440+i*130,36,PAPER,{f:SANS,w:700,al:'left',a:ca});});
    cap(t,T.reveal+.6,33.9,'整个故事，没有一份当年留下的原始记录');cap(t,34,T.eye,'它是在二十多年的口耳相传里，慢慢"长"出来的');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'那各种解释呢？',PAPER,215,64);
    [['积水漂浮','（一种说法）',440,37.4,CYAN],['地震震动','（一种说法）',960,38.2,WARM],['有人恶作剧','（一种说法）',1480,39,RED]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,44,c,{a:ca});txt(s,x,570,32,PAPER,{f:SANS,w:700,a:ca});});
    txt('都缺少证据——连"棺材真的动过"都无法证实',W/2,740,32,DIM,{f:SANS,w:500,a:a*seg(t,39.6,40)});
    cap(t,T.eye+.4,39.9,'积水、地震、恶作剧，各种解释都被提过');cap(t,40,T.off,'但都找不到证据，至今没有公认的答案');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'如今，墓室早已空置',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    vault(960,800,1,a,WARM,1);
    txt('2011 年有人实地查看：砖墙完好',W/2,870,32,DIM,{f:SANS,w:500,a:a*seg(t,43,43.4)});
    cap(t,T.off+.4,T.end,'遗体后来都已迁葬，这间墓室一直空着，安安静静');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('会移动的棺材',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('可能只在故事里动过',760,560,92,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Alexander 1833《Transatlantic Sketches》· Andrew Lang 1907 考证 · Radford 2011 实地调查 · 至今没有公认解释',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过最邪门的传说？评论区报案',GREEN);}
}
function coverScene(){inside(0,1400,640,0.9,1,1,'rgb(210,215,215)');ghost(1780,640,1.1,0.6);
  txt('密封墓里棺材在动',580,330,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('当年竟没一条记录',580,490,96,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1812',420,740,-1,0,GREEN,80,-0.1);}
