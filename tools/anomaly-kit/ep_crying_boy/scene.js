// CASE 080 哭泣男孩画像的诅咒（意大利画家 Bruno Amarillo，笔名 Giovanni Bragolin；英国百货商店售出约 5 万幅；
// 《太阳报》1985.9.4「Blazing Curse of the Crying Boy」：罗瑟勒姆 Ron & May Hall 家油锅起火，画完好；消防员 Alan Wilkinson 称自 1973 年记录约 50 起；
// 读者寄来约 2500 幅，万圣节在雷丁附近集体焚烧；南约克郡消防 Mick Riley：印在高密度硬质纤维板上，很难点燃；
// 2010 BBC Radio 4《Punt PI》在建筑研究院测试：清漆含阻燃成分，挂绳先烧断、画面朝下落地（一种解释）；资料：David Clarke）
const EP={caseNo:'080',name:'哭泣男孩的诅咒',sfx:{ghost:[11.4,13.2,14.7],stings:[13.2],blips:[22.2,25.8,27.2,32.2,34.6,37.4,38.6],whisper:[10,16]}};
function flame(x,y,s,t,a,seed=1){if(a<=0)return;const r=rng(seed);for(let k=0;k<5;k++){const ox=(r()-.5)*80*s,h=(90+r()*90)*s,ph=r()*6.28;const pts=[];for(let i=0;i<=10;i++){const q=i/10;pts.push([x+ox+Math.sin(q*7+t*9+ph)*14*s*(1-q)*(0.4+q),y-q*h]);}line(pts,k%2?WARM:RED,3,true,a*(0.6+0.4*Math.sin(t*13+ph)));}}
function painting(x,y,s,a,o={}){if(a<=0)return;ctx.save();ctx.translate(x,y);if(o.rot)ctx.rotate(o.rot);ctx.scale(s,s);const c=o.c||PAPER;
  rect(-130,-160,260,320,WARM,5,a,'rgba(255,207,122,.05)');rect(-112,-142,224,284,WARM,2,a*0.6);
  if(o.back){for(let i=0;i<6;i++)line([[-100,-120+i*48],[100,-120+i*48]],'rgb(160,140,110)',2,false,a*0.6);ctx.restore();return;}
  headAt(0,-30,62,c,a);line([[-60,-50],[-40,-96],[-10,-84],[10,-100],[40,-86],[60,-52]],c,3,true,a);
  const eyC=o.red?RED:c;line([[-34,-36],[-14,-30]],eyC,4,true,a);line([[14,-30],[34,-36]],eyC,4,true,a);if(o.red){glowDot(-24,-34,30,'rgba(255,40,40,.9)',a*o.red);glowDot(24,-34,30,'rgba(255,40,40,.9)',a*o.red);}
  line([[-14,6],[0,0],[14,6]],c,3,true,a);circ(-26,-4,6,CYAN,2,a,'rgba(127,232,255,.5)');circ(28,8,5,CYAN,2,a,'rgba(127,232,255,.5)');
  line([[-62,40],[-90,140]],c,3,true,a);line([[62,40],[90,140]],c,3,true,a);line([[-40,40],[0,60],[40,40]],c,3,true,a);ctx.restore();}
function house(x,y,a,c=CYAN){if(a<=0)return;line([[x-220,y],[x-220,y-220],[x,y-360],[x+220,y-220],[x+220,y],[x-220,y]],c,3,true,a);rect(x-160,y-180,100,90,c,2,a*0.7);rect(x+60,y-180,100,90,c,2,a*0.7);rect(x-40,y-130,80,130,c,2,a*0.7);}
function board(x,y,a){if(a<=0)return;for(let i=0;i<4;i++){ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=`rgba(${180-i*20},${150-i*15},${110-i*10},.5)`;ctx.fillRect(x-220+i*14,y-140+i*14,440,60);ctx.restore();rect(x-220+i*14,y-140+i*14,440,60,WARM,2,a*0.8);}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'房子烧成灰，只有这幅画完好无损',PAPER,215,80,{pop:1});sub(t,.9,T.lab,'1985 年，英国的“诅咒之画”');
    line([[100,860],[1820,860]],CYAN,2,true,a*0.6);for(let i=0;i<7;i++)flame(360+i*200+(i>2?240:0),860,1.3,t,a*seg(t,.3+i*.1,.7+i*.1),i+3);
    painting(960,620,1,a*seg(t,1,1.5),{red:seg(t,2.2,2.6)*(0.6+0.4*Math.sin(t*6))});
    stamp('诅咒档案',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1985.9 · 英国 · 罗瑟勒姆',PAPER,215,60);
    line([[100,860],[1820,860]],CYAN,2,true,a*0.6);house(700,860,a*seg(t,4.7,5.1));
    for(let i=0;i<4;i++)flame(560+i*90,860-i%2*120,1.2,t,a*seg(t,5.6,6.2),i+20);
    painting(1380,600,0.85,a*seg(t,7.4,7.9));
    cap(t,T.lab+.4,7.4,'一户人家的厨房油锅起火，房子被烧毁');cap(t,7.5,T.night+.2,'废墟里，墙上那幅《哭泣的男孩》一点没烧着');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gc='rgb(110,150,160)';
    line([[100,860],[1820,860]],gc,2,true,a*0.6);[[420,0.7],[960,0.8],[1500,0.7]].forEach(([x,s],i)=>{ctx.save();ctx.translate(x,860);ctx.scale(s,s);house(0,0,a*0.6,gc);ctx.restore();flame(x,860,1,t,a*0.5,i+40);});
    [[420,560],[960,520],[1500,560]].forEach(([x,y],i)=>painting(x,y,0.55,a*flashA(t,[[11.4,13.2,14.7][i],[12.2,13.9,10.6][i]],0.3),{red:1}));
    painting(960,560,1.3,a*flashA(t,[13.2],0.16),{red:1});
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'一名消防员说：这种怪事他记了大约 50 起');cap(t,13.0,15.1,'每一次，废墟里都挂着同一个哭泣的男孩','#d9e6e2');
    cap(t,15.2,T.foil,'报纸头条：《哭泣男孩的燃烧诅咒》',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'男孩的鬼魂？画家下的诅咒？',PAPER,215,76);
    [['鬼魂纵火','画中男孩带来火灾',640,16.4],['画家诅咒','谁挂它谁家着火',1280,17.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.foil+.4,18.4,'惊恐的读者寄来了约 2500 幅画');cap(t,18.5,T.hit,'报纸在万圣节把它们堆起来，一把火烧掉');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'这画根本很难点着！',RED,215,96,{pop:1,fi:.02});
    board(620,600,a*seg(t,21.2,21.6));txt('高密度硬质纤维板',620,780,40,WARM,{f:SANS,w:700,a:a*seg(t,21.8,22.2)});
    flame(620,520,0.6,t,a*seg(t,22,22.3)*(1-seg(t,22.8,23.4)),77);
    txt('很难点燃',1380,560,110,GREEN,{a:a*seg(t,22.4,22.8),glow:'rgba(109,255,192,.6)'});
    cap(t,T.hit+.8,23.4,'消防官员说：这批画印在高密度硬质纤维板上');cap(t,23.4,T.trace,'这种板子非常难烧，火场里留下它并不奇怪');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：为什么偏偏都是它？',PAPER,215,64);
    for(let r=0;r<3;r++)for(let c=0;c<8;c++){const k=r*8+c;painting(260+c*125,450+r*160,0.34,a*seg(t,25.4+k*.06,25.7+k*.06));}
    txt('约 50,000 幅',1500,560,72,GREEN,{f:MONO,a:a*seg(t,26.8,27.2),glow:'rgba(109,255,192,.6)'});txt('在英国百货商店售出',1500,660,36,PAPER,{f:SANS,w:700,a:a*seg(t,27,27.4)});
    cap(t,T.trace+.4,27.6,'这幅画在英国百货商店卖出了约 5 万幅');cap(t,27.7,T.reveal,'挂的人家太多，火灾现场自然常常碰到它');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('挂绳先断',520,420,150,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    // 示意：挂绳烧断 → 画面朝下落地
    line([[1060,380],[1820,380]],CYAN,2,true,a*0.6);line([[1060,860],[1820,860]],CYAN,2,true,a*0.6);
    const q=seg(t,32.4,33.4);const ok=1-seg(t,32.2,32.4);
    line([[1300,400],[1240,470]],PAPER,2,true,a*ok);line([[1300,400],[1360,470]],PAPER,2,true,a*ok);circ(1300,400,6,PAPER,2,a);
    painting(1300,lerp(620,800,eInOut(q)),0.55,a,{rot:q*1.57,back:q>0.5});flame(1240,470,0.35,t,a*seg(t,31.6,31.9)*ok,88);
    txt('正面贴地，被保护住',1440,320,38,WARM,{f:SANS,w:700,a:a*seg(t,33.4,33.8)});
    cap(t,T.reveal+.6,34.2,'2010 年 BBC 节目把它送去建筑研究院测试');cap(t,34.3,T.eye,'挂绳先被烧断，画面朝下落地，正面被护住（一种解释）');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么大家都信了诅咒？',PAPER,215,64);
    [['幸存者偏差','烧没了的画，没人去报道',640,37.4],['确认偏误','只记得吻合诅咒的那几次',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,34,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.eye+.4,39.9,'被烧成灰的那些画，根本不会出现在新闻里');cap(t,40,T.off,'人们只记住了“画没事”的那几次');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'起火的真凶：油锅、烟头、电暖器',PAPER,215,64);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    painting(960,620,0.9,a,{c:WARM});
    cap(t,T.off+.4,T.end,'消防员查明的起火原因，全都普普通通');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"诅咒之画"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是一块难烧的纤维板',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：《太阳报》1985.9.4 · David Clarke《The Curse of the Crying Boy》· BBC Radio 4《Punt PI》2010',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你家有没有“邪门”的画？评论区报案',GREEN);}
}
function coverScene(){line([[1000,900],[1820,900]],CYAN,2,true,0.6);for(let i=0;i<6;i++)flame(1060+i*140,900,1.4,0.6+i*.3,0.9,i+3);painting(1410,560,1.15,1,{red:0.9});
  txt('全屋烧成灰',520,320,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('只有它没事？',520,470,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1985',330,780,-1,0,GREEN,64,-0.1);}
