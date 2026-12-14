// CASE 117 云中出现城市：2015 年 10 月广东佛山（同期江西也有报道）多人拍到云雾中浮现高楼群，网上传成"天空之城""幽灵城市""全息投影"。
// 解释有两种：媒体（国家地理等）称为上蜃景/海市蜃楼 Fata Morgana（一种解释）；Metabunk、Snopes 等认为更可能是真实高楼下半截被低云和雾遮住（一种解释）。没有统一定论，但都不是超自然。
const EP={caseNo:'117',name:'云中之城',sfx:{ghost:[11.2,12.9,14.6],stings:[11.2,12.9,14.6],blips:[17.2,17.9,18.6,25.8,26.6,27.4,32.2,32.8,38,38.8,39.6],whisper:[9.6,16]}};
const TOW=[[-420,300,70],[-320,420,60],[-220,360,80],[-110,480,64],[0,540,72],[110,440,60],[210,500,76],[320,380,64],[420,320,70]];
function city(cx,base,s,a,c=CYAN,cut=0){if(a<=0)return;ctx.save();ctx.translate(cx,base);ctx.scale(s,s);
  TOW.forEach(([x,h,w],i)=>{const top=-h,bot=-h*cut;line([[x-w/2,bot],[x-w/2,top],[x+w/2,top],[x+w/2,bot]],c,3,true,a);if(cut<=0)line([[x-w/2,0],[x+w/2,0]],c,3,true,a);
    for(let y=top+30;y<bot-10;y+=40)line([[x-w/2+12,y],[x+w/2-12,y]],c,1.2,false,a*0.35);line([[x,top],[x,top-30]],c,2,true,a*0.7);});
  ctx.restore();}
function fog(cx,y,w,h,t,a,col='200,220,220'){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.filter='blur(18px)';
  for(let i=0;i<14;i++){const x=cx-w/2+i*w/13+Math.sin(t*0.4+i)*30;const g=ctx.createRadialGradient(x,y,0,x,y,h);g.addColorStop(0,`rgba(${col},.55)`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.fillRect(x-h,y-h,2*h,2*h);}
  ctx.filter='none';ctx.restore();}
function ground(a,y=860){line([[120,y],[1800,y]],CYAN,3,true,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'天上浮现一座幽灵城',PAPER,215,100,{pop:1});sub(t,.9,T.lab,'几十栋高楼，悬在云里，没有地基');
    const fl=1-0.6*flashA(t,[1.8,2.6,3.4],0.12);city(960,900+Math.sin(t*1.2)*8,0.82,a*seg(t,.4,1.2)*fl,'rgb(190,210,215)',0.35);fog(960,860,1500,190,t,a*0.9);
    ghost(1600,560,1,a*flashA(t,[1.9,3.1],0.14));stamp('未解之谜',1600,880,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'2015 年 10 月 · 广东佛山',PAPER,215,62);
    ground(a*seg(t,4.9,5.4)*0.5,860);for(let i=0;i<5;i++)personStand(220+i*120,860,0.5,a*seg(t,5.2+i*.1,5.6+i*.1));
    [['雨后的傍晚',PAPER],['天边云雾里',CYAN],['出现了一片高楼',WARM]].forEach(([s,c],i)=>txt(s,1340,480+i*100,46,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'很多市民抬头，拍下了同一幕');cap(t,7.5,T.night+.2,'视频疯传：有人说是"天空之城"，有人说是全息投影');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    const fl=flashA(t,[11.2,12.9,14.6],0.16);city(960,860+Math.sin(t)*10,0.9,a*(0.7+0.3*Math.sin(t*9))*(1-fl*0.7),'rgb(170,190,195)',0.4);fog(960,830,1600,210,t,a);
    if(fl){ghost(380,600,1.8,0.95);ghost(1560,600,1.3,0.6);}
    cap(t,T.night+.3,12.1,'楼群一动不动地浮在半空……');cap(t,12.2,14.2,'几分钟后，它在云里一点点消失了','#d9e6e2');
    cap(t,14.3,T.foil,'像一座从别的世界投过来的城市',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'放大视频，仔细看那些楼',PAPER,215,66);
    city(620,780,0.85,a,CYAN,0.4);fog(620,760,900,180,t,a*0.8);rect(380,380,480,300,GREEN,3,a*seg(t,17,17.4));
    [['窗户一格一格',PAPER],['楼顶还有天线',CYAN],['像真的楼',RED]].forEach(([s,c],i)=>txt(s,1200,480+i*120,50,c,{f:SANS,w:700,al:'left',a:a*seg(t,17.4+i*.7,17.8+i*.7)}));
    cap(t,T.foil+.4,18.4,'楼的细节清清楚楚，不像投影');cap(t,18.5,T.hit,'那它们的下半截去哪了？');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'楼是真的！地上就有！',RED,215,96,{pop:1,fi:.02});
    city(960,860,1,a,CYAN,0);ground(a,860);fog(960,720,1600,160,t,a*0.9*(1-seg(t,22,23.5)*0.6));
    cap(t,T.hit+.6,23,'网友把画面和远处的天际线对比');cap(t,23.1,T.trace,'这些"浮在天上"的楼，很可能就站在地上');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：中间夹着一层雾',PAPER,215,62);
    city(1300,860,0.7,a,CYAN,0);ground(a,860);fog(1300,700,900,130,t,a);
    personStand(300,860,0.6,a);const q=seg(t,25.6,26.6);line([[330,770],[lerp(330,1060,q),lerp(770,520,q)]],GREEN,3,true,a);line([[330,770],[lerp(330,1060,q),lerp(770,700,q)]],RED,3,true,a*seg(t,26.6,27));
    txt('看得到楼顶',760,560,32,GREEN,{f:SANS,w:700,a:a*seg(t,26.4,26.8)});txt('楼脚被雾挡住',760,800,32,RED,{f:SANS,w:700,a:a*seg(t,26.9,27.3)});
    cap(t,T.trace+.4,27.6,'远处的高楼，下半截正好埋在低云和雾里');cap(t,27.7,T.reveal,'你只能看到楼顶，像漂在云上');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('雾吃掉了下半截',W/2,330,120,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('（一种解释）',W/2,440,38,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    city(560,860,0.55,a*seg(t,31.8,32.2),CYAN,0);ground(a*seg(t,31.8,32.2)*0.6,860);txt('实际',560,920,34,CYAN,{f:SANS,w:700,a:a*seg(t,31.8,32.2)});
    txt('→',W/2,700,80,DIM,{f:MONO,a:a*seg(t,32.4,32.8)});
    city(1360,860,0.55,a*seg(t,32.6,33),PAPER,0.45);fog(1360,780,700,110,t,a*seg(t,32.6,33));txt('你看到的',1360,920,34,PAPER,{f:SANS,w:700,a:a*seg(t,32.6,33)});
    cap(t,T.reveal+.6,33.9,'Metabunk 等调查者认为：多半是真实高楼被雾遮住了下半截',PAPER,1010,40);cap(t,34,T.eye,'没有地面参照，大脑就以为它在"飘"',PAPER,1010,40);}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'另一种解释：海市蜃楼',PAPER,215,64);
    rect(300,420,1320,140,WARM,2,a,'rgba(255,207,122,.05)');txt('上层暖空气',960,490,36,WARM,{f:SANS,w:700,a});
    rect(300,560,1320,180,CYAN,2,a,'rgba(127,232,255,.05)');txt('下层冷空气',960,650,36,CYAN,{f:SANS,w:700,a});
    const q=seg(t,37.6,38.8);const P=[];for(let i=0;i<=30*q;i++){const u=i/30;P.push([360+u*1200,760-Math.sin(u*3.14)*300]);}line(P,GREEN,4,true,a);
    cap(t,T.eye+.4,39.9,'冷暖空气分层时，光线会被弯折，把远处的景物"抬"上天');cap(t,40,T.off,'两种解释都有人支持，但都不需要鬼');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'雾一散，城市就落回地面',PAPER,215,70);glowDot(W/2,700,560,'rgba(255,200,120,.22)',a);
    city(960,860,1,a,WARM,0);ground(a,860);fog(960,720,1600,160,t,a*(1-seg(t,42.4,44)));
    cap(t,T.off+.4,T.end,'它一直都在那里，只是那天被云雾藏起了地基');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"天空之城"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是被雾藏起了脚',760,560,92,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：National Geographic 2015 · Metabunk / Snopes 分析 · 雾中真实高楼与海市蜃楼均为一种解释',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你在天上见过什么怪东西？评论区报案',GREEN);}
}
function coverScene(){city(1380,780,0.8,1,'rgb(200,220,225)',0.4);fog(1380,760,1000,180,20,1);ghost(1800,560,1,0.45);
  txt('云里浮出一座城',580,330,100,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('楼却没有地基？',580,490,100,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('2015',420,740,-1,0,GREEN,80,-0.1);}
