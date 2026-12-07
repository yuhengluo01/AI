// CASE 109 马顿疯狂毒气人：1944.8.31 起美国伊利诺伊州马顿，Urban Raef 家首例，9.1 Aline Kearney 母女案见报（“Mrs. Kearney and Daughter First Victims”）；两周 20 多起报案：甜味怪味、双腿麻痹、咳嗽、恶心呕吐，无人死亡；
// 警方查无毒气、无嫌犯，很多案子是指甲油、动物或工厂气味；9.12 警长 C. E. Cole 称很可能根本没有毒气袭击（或为工业污染被恐慌放大），9.13 后基本停止；Donald M. Johnson 1945《变态与社会心理学杂志》：集体癔症（一种解释），另有工业污染/真有其人等说法
const EP={caseNo:'109',name:'毒气怪人',sfx:{ghost:[11.0,12.6,14.3],stings:[11.0,12.6,14.3],blips:[22.4,23,26.0,27.0,28.0,32.4,33.6,38,38.8,39.6],whisper:[9.4,16]}};
function houseW(x,y,s,a,c=CYAN,lit=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);line([[-200,0],[-200,-220],[200,-220],[200,0],[-200,0]],c,3.5,true,a);line([[-230,-210],[0,-340],[230,-210]],c,3.5,true,a);
  rect(-150,-170,120,100,c,3,a,lit>0?`rgba(255,207,122,${0.25*lit})`:null);line([[-90,-170],[-90,-70]],c,2,false,a*0.7);rect(40,-120,70,120,c,3,a);ctx.restore();}
function gas(t,x,y,a,col='160,220,140',n=10,spread=1){if(a<=0)return;const r=rng(31);ctx.save();for(let i=0;i<n;i++){const ph=r()*6,dx=(r()-.3)*260*spread,dy=(r()-.5)*120;
  const q=(t*0.25+r())%1;glowDot(x+dx*q+Math.sin(t+ph)*20,y+dy*q,60+q*80,`rgba(${col},${0.45*(1-q)})`,a);}ctx.restore();}
function paper(x,y,s,a,head,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);rect(-200,-130,400,260,c,3,a,'rgba(233,243,238,.05)');txt(head,0,-70,40,RED,{f:SERIF,w:900,a});
  for(let i=0;i<5;i++)line([[-170,-10+i*26],[170-(i%2)*80,-10+i*26]],DIM,3,false,a);ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'毒气怪人夜袭小镇',PAPER,215,96,{pop:1});sub(t,.9,T.lab,'他从窗口喷毒气，却没人能抓到他');
    houseW(960,860,1,a*seg(t,.5,.9),CYAN,1);gas(t,830,640,a*seg(t,1.2,2),'160,220,140',10);
    ghost(560,700,1.2,a*flashA(t,[1.9,2.6,3.5],0.14));stamp('未解之谜',1640,920,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1944 年 · 美国伊利诺伊州 · 马顿',PAPER,215,62);
    houseW(420,860,0.6,a*seg(t,5,5.4));houseW(760,860,0.75,a*seg(t,5.2,5.6));houseW(1080,860,0.55,a*seg(t,5.4,5.8));
    [['8 月 31 日起，接连出事',PAPER],['两周 20 多起报案',WARM],['全镇人锁门、守夜',RED]].forEach(([s,c],i)=>txt(s,1520,470+i*90,44,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'二战末期，美国中部一个宁静的小镇');cap(t,7.5,T.night+.2,'突然流传：有个怪人专挑夜里放毒气');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    houseW(1100,880,1.5,a*0.8,gr,0.5);gas(t,980,690,a*seg(t,10.4,11.6),'170,200,150',14,1.4);
    personLie(990,845,0.8,a*seg(t,10.6,11),t>12.4?RED:PAPER);
    if(flashA(t,[11.0,12.6,14.3],0.16)){ghost(640,640,1.9,0.95);ghost(1680,640,1.1,0.5);}
    cap(t,T.night+.3,12.2,'深夜，卧室里飘进一股甜甜的怪味');cap(t,12.3,14.1,'接着双腿麻痹、恶心、呕吐，动都动不了','#d9e6e2');
    cap(t,14.2,T.foil,'有人说：窗外站着一个黑衣人',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'越报道，"受害者"越多',PAPER,215,70);
    paper(560,600,1,a*seg(t,16.3,16.7),'毒气怪人又出手！');
    [['警察连夜巡逻',PAPER],['没抓到任何嫌犯',WARM],['也没找到毒气',RED]].forEach(([s,c],i)=>{const ca=a*seg(t,17+i*.7,17.4+i*.7);txt('?',1100,450+i*130,70,c,{f:MONO,a:ca});txt(s,1180,450+i*130,48,c,{f:SANS,w:700,al:'left',a:ca});});
    cap(t,T.foil+.4,18.4,'报纸头条一登，报案电话一个接一个');cap(t,18.5,T.hit,'可警察查遍全镇，什么证据都没有');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'毒气，可能根本不存在！',RED,215,92,{pop:1,fi:.02});
    const ca=a*seg(t,21.05,21.3);[['指甲油',520],['工厂气味',960],['动物气味',1400]].forEach(([s,x],i)=>{const c2=a*seg(t,21.3+i*.3,21.6+i*.3);rect(x-180,430,360,180,CYAN,3,c2,'rgba(127,232,255,.04)');txt(s,x,520,46,PAPER,{f:SANS,w:700,a:c2});});
    txt('9 月 12 日 · 警长：很可能没有任何毒气袭击',W/2,720,40,RED,{f:SANS,w:900,a:a*seg(t,22.6,23)});
    cap(t,T.hit+.6,23,'很多"毒气"，查出来是指甲油、工厂和动物的气味');cap(t,23.1,T.trace,'警长公开说：很可能根本没有毒气袭击');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：报案数跟着什么走？',PAPER,215,64);
    const ca=a*seg(t,25.3,25.7);line([[300,820],[1620,820]],CYAN,3,true,ca);line([[300,820],[300,400]],CYAN,3,true,ca);txt('报案数（示意）',300,370,30,CYAN,{f:SANS,w:700,a:ca,al:'left'});
    const pts=[];const pr=seg(t,25.8,28.4);for(let i=0;i<=60;i++){const u=i/60;if(u>pr)break;const v=u<0.15?0.05:u<0.75?Math.min(1,(u-0.15)*2.2)*(0.8+0.2*Math.sin(u*30)):Math.max(0.02,1-(u-0.75)*8);pts.push([300+u*1320,820-v*380]);}
    if(pts.length>1)line(pts,RED,4,true,a);
    txt('报纸大肆渲染 ↑',600,470,34,WARM,{f:SANS,w:700,a:a*seg(t,26.4,26.8)});txt('警方澄清 → 归零',1560,470,34,GREEN,{f:SANS,w:700,a:a*seg(t,28,28.4)});
    cap(t,T.trace+.4,27.3,'报纸越渲染，报案越多');cap(t,27.4,T.reveal,'警方一澄清，第二天"毒气人"就消失了');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('恐慌会传染',600,420,140,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('1945 · Johnson 论文：集体癔症（一种解释）',600,580,36,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    for(let i=0;i<7;i++){const x=1150+(i%4)*180,y=470+Math.floor(i/4)*220;const lit=t>32.2+i*0.35;personStand(x,y+90,0.7,a*seg(t,32,32.4),lit?RED:PAPER);if(lit)glowDot(x,y-30,70,'rgba(255,60,60,.25)',a);}
    cap(t,T.reveal+.6,33.9,'心理学家 Johnson 调查后认为：这是一场集体癔症');cap(t,34,T.eye,'真正在镇上蔓延的，是恐惧本身');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'可那些症状是真的啊？',PAPER,215,64);
    [['极度紧张','过度换气',440,37.4,CYAN],['手脚发麻','头晕、恶心、腿软',960,38.2,RED],['任何怪味','都被当成毒气',1480,39,WARM]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,44,c,{a:ca});txt(s,x,570,30,PAPER,{f:SANS,w:700,a:ca});});
    txt('也有人认为是工厂污染，或真有其人，至今有争议',W/2,740,32,DIM,{f:SANS,w:500,a:a*seg(t,39.6,40)});
    cap(t,T.eye+.4,39.9,'人在极度恐惧时会过度换气，手脚发麻、头晕想吐');cap(t,40,T.off,'身体的不适是真的，只是元凶不一定是毒气');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'恐慌退去，毒气人消失',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    houseW(620,860,0.75,a,WARM,1);houseW(1300,860,0.75,a,WARM,1);gas(t,960,560,a*(1-seg(t,42.4,43.4)),'170,200,150',8);
    cap(t,T.off+.4,T.end,'警方澄清后一两天，报案几乎全部停止');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('最可怕的毒气',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是会传染的恐慌',760,560,96,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Johnson 1945《Journal of Abnormal and Social Psychology》· 马顿警方 1944.9.12 声明 · 集体癔症为一种解释',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你经历过集体恐慌吗？评论区报案',GREEN);}
}
function coverScene(){houseW(1420,880,1.2,1,CYAN,1);gas(1.3,1280,600,1,'160,220,140',12,1.2);ghost(1760,660,1.3,0.75);
  txt('毒气怪人夜袭小镇',560,330,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('可毒气根本不存在',560,490,96,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1944',420,740,-1,0,GREEN,80,-0.1);}
