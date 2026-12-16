// CASE 127 身后的影子人：Arzy, Seeck, Ortigue, Spinelli & Blanke 2006《Nature》443:287 "Induction of an illusory shadow person"。
// 22 岁癫痫女患者，无精神病史，术前评估时电刺激左侧颞顶交界区（TPJ）：躺着时感到有人在身后，"他就在我身后，几乎贴着我的身体，但我感觉不到"；
// 坐起抱膝时，影子人也坐着并从背后抱住她的手臂；做读卡任务时说"他想拿走卡片，不想让我读"。她没意识到这是自己身体的错觉。
// TPJ 参与多感官整合和自我/他人区分；作者认为可能有助理解偏执、被控制感等体验。
const EP={caseNo:'127',name:'影子人',sfx:{ghost:[11.4,13,14.6],stings:[13,15.2],blips:[17.2,17.8,18.4,25.8,26.4,27,32.2,32.8,33.4,38.4,39],whisper:[9.6,16.2]}};
function electrode(x,y,a,on){if(a<=0)return;line([[x,y],[x+120,y-160],[x+260,y-200]],PAPER,3,true,a);circ(x,y,12,on?RED:CYAN,3,a,on?'rgba(255,60,60,.6)':null);if(on)glowDot(x,y,90,'rgba(255,60,60,.5)',a);}
function bolt(x,y,a,t){if(a<=0)return;const r=rng(Math.floor(t*12));const p=[[x,y]];for(let i=1;i<6;i++)p.push([x+i*24,y+(r()-.5)*40]);line(p,WARM,3,true,a);}
function card(x,y,a,c=PAPER){rect(x-50,y-70,100,140,c,3,a,'rgba(233,243,238,.06)');txt('A',x,y,60,c,{f:MONO,a});}
const ON=t=>(t>=11&&t<16)||(t>=21&&t<25);
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'身后的「影子人」事件',PAPER,215,96,{pop:1});sub(t,.9,T.lab,'"他就贴在我背后，可我摸不到他"',GREEN,310);
    personSit(980,830,1.3,a*seg(t,.3,.8));ghost(780,640,1.3,a*(0.15+0.75*flashA(t,[1.6,2.5,3.4],0.18)));stamp('未解之谜',1600,920,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'瑞士 · 一次癫痫术前检查',PAPER,215,64);brain(560,600,1.6,CYAN,a*seg(t,4.8,5.3));electrode(420,560,a*seg(t,5.3,5.7),false);
    [['22 岁女患者',PAPER],['准备做癫痫手术',WARM],['没有任何精神病史',CYAN]].forEach(([s,c],i)=>txt(s,1380,480+i*100,50,c,{f:SANS,w:700,a:a*seg(t,5.8+i*.6,6.2+i*.6)}));
    cap(t,T.lab+.4,7.4,'医生在她大脑表面放上电极，寻找病灶');cap(t,7.5,T.night+.2,'每通一次电，就问她：现在感觉到什么？');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    bed(1050,780,560,a);personLie(1080,750,1.1,a,PAPER,1);
    const g=0.18+0.25*Math.sin(t*2)**2+0.6*flashA(t,[11.4,13,14.6],0.18);ghost(1080,560,1.2,a*seg(t,11,11.4)*g);
    if(ON(t))bolt(300,300,a,t);txt('通电',360,250,36,WARM,{f:SANS,w:700,a:a*(ON(t)?1:0)});
    cap(t,T.night+.3,12.1,'电流一通，她突然说：有人在我身后');cap(t,12.2,14.4,'"他几乎贴着我的身体，但我感觉不到他"','#d9e6e2');
    cap(t,14.5,T.foil,'一个看不清脸的年轻"影子人"',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'她坐起来，抱住膝盖……',PAPER,215,70);
    personSit(1060,840,1.4,a);const k=seg(t,17.5,18.5);ghost(lerp(700,880,k),lerp(560,600,k),1.4,a*(0.3+0.4*k));
    cap(t,T.foil+.4,18.4,'影子人也坐了下来，姿势和她一样');cap(t,18.5,T.hit,'还从背后，抱住了她的手臂');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'"他想抢走我的卡片！"',RED,215,100,{pop:1,fi:.02});
    personSit(980,860,1.2,a);card(1130,660,a*seg(t,21.5,21.8));ghost(780,620,1.3,a*(0.5+0.4*Math.sin(t*9)**2));bolt(300,460,a,t);txt('通电',360,410,36,WARM,{f:SANS,w:700,a});
    cap(t,T.hit+.6,23,'做读卡测试时她说："他不想让我读"');cap(t,23.1,T.trace,'可病房里，根本没有第二个人');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：电极碰到了哪里？',PAPER,215,64);
    brain(700,620,1.9,CYAN,a*seg(t,25.3,25.7),0.15);electrode(860,640,a*seg(t,25.8,26.2),true);
    txt('左侧颞顶交界区',1400,540,60,RED,{a:a*seg(t,26.3,26.7),glow:'rgba(255,60,60,.6)',blur:20});txt('（TPJ）',1400,630,44,PAPER,{f:MONO,a:a*seg(t,26.5,26.9)});
    cap(t,T.trace+.4,27.6,'刺激点在大脑左侧的颞顶交界区');cap(t,27.7,T.reveal,'这里负责把视觉、触觉和身体位置拼成"我"');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('影子人 = 她自己',W/2,330,120,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    const b=a*seg(t,31.6,32);personSit(1100,880,1.2,b,PAPER);const k=eInOut(seg(t,32.2,33.4));personSit(lerp(1100,800,k),lerp(880,860,k),1.2,b*0.7,CYAN);
    txt('真实的身体',1180,520,36,PAPER,{f:SANS,w:700,a:b*seg(t,33.4,33.8)});txt('大脑"复制"到身后',620,520,36,CYAN,{f:SANS,w:700,a:b*seg(t,33.6,34)});txt('（一种解释）',W/2,450,32,PAPER,{f:SANS,w:700,a:b*seg(t,33.8,34.2)});
    cap(t,T.reveal+.6,33.9,'影子人的姿势，总和她一模一样');cap(t,34,T.eye,'大脑把"自己的身体"错放到了身后');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么"自己"会变成"别人"？',PAPER,215,64);
    brain(560,620,1.3,CYAN,a,0.3);
    [['我',GREEN],['别人',RED]].forEach(([s,c],i)=>{const ca=a*seg(t,37.6+i*.5,38+i*.5);circ(1220+i*360,620,120,c,3,ca);txt(s,1220+i*360,620,70,c,{a:ca});});
    txt('分不清了',1400,820,48,WARM,{f:SANS,w:700,a:a*seg(t,38.8,39.2)});
    cap(t,T.eye+.4,39.9,'这个区域也帮我们分清"我"和"别人"');cap(t,40,T.off,'一旦受干扰，自己的身体就可能被当成"另一个人"');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'电流一停，影子人就不见了',PAPER,215,72);glowDot(W/2,640,600,'rgba(255,200,120,.25)',a);
    personSit(W/2+40,860,1.3,a,WARM);
    cap(t,T.off+.4,T.end,'这次刺激是为了定位手术区域，帮她治病');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"背后的鬼"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是被放错位置的你自己',760,560,84,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Arzy, Seeck, Ortigue, Spinelli & Blanke 2006《Nature》443:287 · 身体表征错位为一种解释',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你有过"身后有人"的感觉吗？评论区报案',GREEN);}
}
function coverScene(){personSit(1440,860,1.4,1);ghost(1180,620,1.5,0.75);
  txt('通电那一刻',540,330,100,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('她身后多了一个人',540,490,96,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('TPJ',420,720,-1,0,GREEN,80,-0.1);}
