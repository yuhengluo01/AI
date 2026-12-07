// CASE 108 通古斯大爆炸：1908.6.30 清晨，俄国西伯利亚石泉通古斯河附近上空巨爆；约 2000 平方公里森林被放射状推倒（常引约 8000 万棵树），约 800 公里外可见；欧洲、西伯利亚此后几夜夜空异常明亮；
// 1927–1930 Leonid Kulik 考察：树木放射状倒向外，中心沼泽附近树木仍直立但枝叶被扯光，没有陨石坑、没有找到碎片；主流解释：约 50–100 米小行星（或彗星）在 5–10 公里高空空爆，能量约 15 兆吨级 ≈ 广岛原子弹约 1000 倍（Britannica）
const EP={caseNo:'108',name:'西伯利亚大爆炸',sfx:{ghost:[11.6,13.2,14.7],stings:[10.9,12.6],blips:[22.2,22.8,26.0,26.8,27.6,32.4,33.6,38,38.8,39.6],whisper:[9.6,16]}};
function tree(x,y,h,ang,a,c=GREEN,bare=false){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(ang);line([[0,0],[0,-h]],c,2.5,true,a);
  if(!bare)for(let k=1;k<4;k++){const yy=-h*k/4;line([[-h*0.18*(1.2-k*0.25),yy+h*0.12],[0,yy],[h*0.18*(1.2-k*0.25),yy+h*0.12]],c,2,true,a*0.8);}ctx.restore();}
function forest(x0,x1,y,a,t,fall=0,c=GREEN,cx=960){const r=rng(4);for(let x=x0;x<x1;x+=46){const h=60+r()*50;const dir=x<cx?-1:1;tree(x,y,h,dir*1.45*eOut(clamp(fall*1.6-Math.abs(x-cx)/1200)),a,c);}}
function fireball(x,y,r,a){if(a<=0)return;glowDot(x,y,r*3,'rgba(255,200,120,.5)',a);circ(x,y,r,WARM,3,a,'rgba(255,230,180,.8)');}
function radial(cx,cy,a,t,p,R=300){const r=rng(8);for(let i=0;i<72;i++){const an=i/72*6.283+r()*0.05;const d=R*(0.35+r()*0.65);const x=cx+Math.cos(an)*d,y=cy+Math.sin(an)*d*0.62;
  const l=26*p;line([[x,y],[x+Math.cos(an)*l,y+Math.sin(an)*l*0.62]],GREEN,2.5,true,a);}
  for(let i=0;i<8;i++){const an=i/8*6.283;const x=cx+Math.cos(an)*40,y=cy+Math.sin(an)*25;line([[x,y],[x,y-34]],WARM,3,true,a*seg(t,27.4,27.8));}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'西伯利亚大爆炸',PAPER,215,100,{pop:1});sub(t,.9,T.lab,'一夜之间，几千万棵树齐齐倒下');
    const fp=seg(t,0.6,1.8);fireball(lerp(1700,980,fp),lerp(330,560,fp),26,a*win(t,0.6,2.2,.1,.3));
    if(t>1.8&&t<2.1){ctx.save();ctx.fillStyle=`rgba(255,240,210,${0.6*(1-(t-1.8)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    forest(200,1720,840,a*0.8,t,seg(t,1.9,3.2));stamp('未解之谜',1640,920,2.9,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1908 年 6 月 30 日 · 西伯利亚',PAPER,215,64);
    txt('石泉通古斯河 · 原始森林',W/2,300,34,GREEN,{f:SANS,w:500,a:a*seg(t,4.9,5.3)});
    forest(160,980,820,a*seg(t,5,5.4),t,0);
    [['外星飞船坠毁？',PAPER],['反物质？小黑洞？',WARM],['猜测吵了一百多年',RED]].forEach(([s,c],i)=>txt(s,1440,450+i*90,44,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'1908 年夏天的清晨，西伯利亚密林上空');cap(t,7.5,T.night+.2,'发生了人类有记录以来最大的一次爆炸之一');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    const fp=seg(t,10.3,12.4);fireball(lerp(1750,960,fp),lerp(300,520,fp),lerp(10,40,fp),a*(t<12.5?1:0));line([[1750,300],[lerp(1750,960,fp),lerp(300,520,fp)]],WARM,4,true,a*(t<12.5?0.6:0));
    if(t>12.5&&t<13){ctx.save();ctx.fillStyle=`rgba(255,240,210,${0.7*(1-(t-12.5)/0.5)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    forest(140,1780,860,a*0.8,t,seg(t,12.6,13.8),'rgb(130,170,160)');
    if(flashA(t,[11.6,13.2,14.7],0.15)){ghost(1500,640,1.8,0.9);ghost(440,640,1.2,0.6);}
    cap(t,T.night+.3,12.4,'一个火球划破天空，比太阳还亮');cap(t,12.5,14.2,'一声巨响，几百公里外的窗户都被震碎','#d9e6e2');
    cap(t,14.3,T.foil,'之后几夜，欧洲夜空亮得反常',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'19 年后，考察队终于赶到',PAPER,215,70);
    [['1927 · 库利克考察队',PAPER],['满山大树全部倒地',WARM],['却找不到陨石坑！',RED]].forEach(([s,c],i)=>{const ca=a*seg(t,16.4+i*.8,16.8+i*.8);txt('?',360,450+i*130,70,c,{f:MONO,a:ca});txt(s,440,450+i*130,48,c,{f:SANS,w:700,al:'left',a:ca});});
    const ca=a*seg(t,18.4,18.8);ctx.save();ctx.globalAlpha=ca;ctx.strokeStyle=RED;ctx.setLineDash([12,10]);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(1440,680,220,80,0,0,6.28);ctx.stroke();ctx.restore();txt('坑呢？',1440,680,56,RED,{f:SANS,w:900,a:ca});
    cap(t,T.foil+.4,18.4,'1927 年，科学家库利克带队深入现场');cap(t,18.5,T.hit,'森林被推平，可正中心没有坑，也没有陨石');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'它根本没落地！',RED,215,100,{pop:1,fi:.02});
    const ca=a*seg(t,21.05,21.3);line([[200,820],[1720,820]],CYAN,3,true,ca);txt('地面',260,860,30,CYAN,{f:SANS,w:700,a:ca});
    fireball(960,520,40,ca);txt('在空中爆炸',1300,500,44,WARM,{f:SANS,w:900,a:a*seg(t,21.6,22)});
    const p=seg(t,22,23.4);for(let k=0;k<3;k++){const q=clamp(p-k*0.15);circ(960,520,60+q*230,WARM,3,a*(1-q)*0.8);}
    line([[960,570],[960,800]],RED,3,true,a*seg(t,22.4,22.8));txt('冲击波向下砸',1150,700,36,RED,{f:SANS,w:700,a:a*seg(t,22.6,23)});
    cap(t,T.hit+.6,23,'没有坑，是因为它在半空中就炸开了');cap(t,23.1,T.trace,'冲击波从天而降，把整片森林压倒');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：倒树地图',PAPER,215,64);
    radial(700,610,a*seg(t,25.3,25.7),t,seg(t,25.6,26.8));circ(700,610,10,RED,3,a*seg(t,26.8,27.1),'rgba(255,60,60,.8)');
    [['倒向外：放射状',GREEN,26.2],['正中心：树还站着',WARM,27.4],['枝叶全被扯光',RED,28.2]].forEach(([s,c,t0],i)=>txt(s,1400,470+i*100,44,c,{f:SANS,w:700,a:a*seg(t,t0,t0+.3)}));
    cap(t,T.trace+.4,27.3,'树木全部向外倒，像蝴蝶翅膀一样摊开');cap(t,27.4,T.reveal,'正下方的树却还站着，只剩光秃秃的树干');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('5–10km',500,430,150,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('爆炸高度（估算）',500,600,54,PAPER,{a:a*seg(t,31.6,32)});
    bar(1100,440,380,60,0.02,'广岛原子弹','×1',32.2,t,CYAN);bar(1100,600,380,60,1,'通古斯','×1000',33.4,t,RED);
    txt('约 2000 平方公里森林被推平',1300,760,34,WARM,{f:SANS,w:700,a:a*seg(t,34,34.4)});
    cap(t,T.reveal+.6,33.9,'它在离地约 5 到 10 公里的高空爆炸');cap(t,34,T.eye,'能量约等于 1000 颗广岛原子弹（估算）');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'天上掉下来的是什么？（主流解释）',PAPER,215,60);
    [['小行星或彗星','约 50–100 米',440,37.4,CYAN],['高速冲进大气','前方空气被压缩加热',960,38.2,RED],['空中解体爆炸','碎片几乎全被汽化',1480,39,WARM]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,44,c,{a:ca});txt(s,x,570,30,PAPER,{f:SANS,w:700,a:ca});});
    txt('→',700,505,60,DIM,{f:MONO,a:a*seg(t,38,38.2)});txt('→',1220,505,60,DIM,{f:MONO,a:a*seg(t,38.8,39)});
    cap(t,T.eye+.4,39.9,'一块几十米大的太空岩石，以极高速冲进大气');cap(t,40,T.off,'还没落地就被撕碎、爆炸，所以没留下坑');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'一百多年后，森林又长了回来',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    forest(160,1760,840,a,t,0,WARM);
    cap(t,T.off+.4,T.end,'如今这里重新长满树，但倒下的痕迹还在');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"神秘大爆炸"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是一块天外来石',760,560,92,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Britannica「Tunguska event」· Kulik 1927–1930 考察 · 天体空爆为主流解释，至今未找到碎片',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'换你会怎么解释？评论区报案',GREEN);}
}
function coverScene(){forest(1060,1800,860,1,0,0.6,GREEN,1440);fireball(1440,420,44,1);for(let k=0;k<3;k++)circ(1440,420,100+k*90,WARM,3,0.6-k*0.15);line([[1840,200],[1480,400]],WARM,5,true,0.6);
  txt('一夜倒下几千万棵树',560,330,90,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('却找不到陨石坑',560,490,100,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1908',420,740,-1,0,GREEN,80,-0.1);}
