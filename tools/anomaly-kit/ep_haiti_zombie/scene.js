// CASE 098 海地活死人 Clairvius Narcisse：1962.4.30 因发烧、乏力、咳血住进海地 Deschapelles 的 Albert Schweitzer 医院，约 3 天后被宣布死亡，5.2 下葬；
// 1980 年在家乡 L'Estère 找到妹妹 Angelina，用儿时小名和家族细节证明身份（距下葬约 18 年）；自称下葬时有意识但不能动，被挖出后被迫在甘蔗园劳作，与兄弟有土地纠纷；
// 1982 年哈佛民族植物学家 Wade Davis 赴海地调查，称「僵尸粉」含河豚等，样本检出河豚毒素（TTX），提出 TTX 致假死 + 曼陀罗致顺从（一种解释）；
// 毒理学家 Kao & Yasumoto 1986 称该说法缺乏事实依据，后续检测未找到足量毒素，至今有争议；纳西斯 1994 年去世（Wikipedia / Harvard Magazine）
const EP={caseNo:'098',name:'海地活死人',sfx:{ghost:[11.3,13.3,14.7],stings:[12.1,14.1],blips:[22.4,26,27.6,32.2,33.4,38,38.8,39.6],whisper:[9.6,16]}};
function grave(x,y,s,a,c=CYAN){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);line([[-60,0],[-60,-120],[-40,-150],[40,-150],[60,-120],[60,0]],c,4,true,a);
  line([[0,-125],[0,-60]],c,3,true,a);line([[-24,-102],[24,-102]],c,3,true,a);line([[-130,0],[130,0]],c,3,true,a);ctx.restore();}
function hospital(x,y,a,c=CYAN){if(a<=0)return;rect(x-200,y-260,400,260,c,3,a);line([[x-30,y-200],[x+30,y-200]],RED,6,true,a);line([[x,y-230],[x,y-170]],RED,6,true,a);
  for(let i=0;i<3;i++)rect(x-160+i*120,y-130,70,60,WARM,2,a,'rgba(255,207,122,.15)');}
function cane(x,y,s,a,c=GREEN){if(a<=0)return;for(let k=0;k<5;k++){const xx=x+k*40*s;line([[xx,y],[xx+6*s,y-220*s]],c,3,true,a);for(let j=1;j<5;j++)line([[xx+j*1.2*s,y-j*44*s],[xx+j*1.2*s+(k%2?24:-24)*s,y-j*44*s-26*s]],c,2,true,a*0.8);}}
function puffer(x,y,s,a,c=WARM,puff=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);const r=60+puff*30;
  ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=14;ctx.beginPath();ctx.ellipse(0,0,r*1.2,r,0,0,6.28);ctx.stroke();ctx.restore();
  line([[r*1.2,0],[r*1.2+50,-36],[r*1.2+50,36],[r*1.2,0]],c,3.5,true,a);circ(-r*0.6,-r*0.25,7,c,3,a,c);
  if(puff>0){for(let i=0;i<18;i++){const an=i/18*6.28;line([[Math.cos(an)*r*1.2,Math.sin(an)*r],[Math.cos(an)*(r*1.2+18),Math.sin(an)*(r+18)]],c,2.5,true,a*puff);}}ctx.restore();}
function nerve(x,y,w,a,t,blocked=0){if(a<=0)return;line([[x,y-50],[x+w,y-50]],CYAN,4,true,a);line([[x,y+50],[x+w,y+50]],CYAN,4,true,a);
  const r=rng(3);for(let i=0;i<6;i++){const cx=x+80+i*(w-160)/5;rect(cx-18,y-70,36,40,GREEN,3,a);if(blocked>0)circ(cx,y-80,16,RED,3,a*blocked,'rgba(255,59,59,.5)');}
  const pos=(t*0.5)%1;const stop=blocked>0?0.12:1;const px=x+Math.min(pos,stop)*w;glowDot(px,y,50,blocked>0?'rgba(255,59,59,.8)':'rgba(109,255,192,.8)',a);
  if(blocked>0)txt('✕',x+0.12*w+50,y,60,RED,{f:SANS,a:a*blocked});}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'下葬 18 年的人，回家了',PAPER,215,88,{pop:1});sub(t,.9,T.lab,'他说：我被人做成了“僵尸”');
    grave(760,800,1.3,a*seg(t,.2,.6));personStand(1180,800,1.3,a*seg(t,1.2,1.8)*(0.6+0.4*Math.sin(t*7)),'rgb(190,205,205)');
    stamp('离奇复活',1600,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'海地 · 1962 · 克莱尔维厄斯·纳西斯',PAPER,215,64);
    line([[200,820],[1720,820]],CYAN,3,true,a);hospital(620,820,a*seg(t,4.8,5.2));
    personLie(1240,700,1,a*seg(t,5.4,5.8));bed(1240,720,380,a*seg(t,5.3,5.7));
    txt('宣布死亡',1240,560,44,RED,{f:SANS,w:700,a:a*seg(t,7.6,8)});grave(1580,820,0.8,a*seg(t,8.6,9));
    cap(t,T.lab+.4,7.4,'1962 年，海地男子纳西斯发烧、咳血，住进医院');cap(t,7.5,T.night+.2,'几天后，医生宣布他死亡，家人把他下葬');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    line([[200,820],[1720,820]],gr,2,true,a*0.6);grave(420,820,0.9,a*0.7,gr);grave(620,820,0.7,a*0.6,gr);
    personStand(lerp(1700,1150,seg(t,10,14)),820,1.3,a,'rgb(200,210,210)');personStand(820,820,1.1,a*seg(t,11,11.6),PAPER);
    if(flashA(t,[11.3,13.3,14.7],0.15))ghost(980,600,1.9,0.9);
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.4,'1980 年，一个男人走进村子，找到了他的妹妹');cap(t,12.5,15.1,'他说出了只有家里人才知道的儿时小名','#d9e6e2');
    cap(t,15.2,T.foil,'他就是 18 年前下葬的纳西斯',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'他说：下葬时，我一直醒着',PAPER,215,72);
    personLie(560,640,1.2,a*seg(t,16.2,16.6),PAPER,0.5+0.5*Math.sin(t*4));rect(330,580,460,100,CYAN,3,a*seg(t,16.3,16.7));
    txt('能听见，动不了',560,760,38,RED,{f:SANS,w:700,a:a*seg(t,17,17.4)});
    cane(1180,820,1.1,a*seg(t,18.4,18.8));personStand(1560,820,1.1,a*seg(t,18.6,19),DIM);txt('甘蔗园苦力',1400,520,40,GREEN,{f:SANS,w:700,a:a*seg(t,19,19.4)});
    cap(t,T.foil+.4,18.4,'他说下葬时自己有意识，只是全身动不了');cap(t,18.5,T.hit,'后来被人挖出来，强迫在甘蔗园里做苦力');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'“僵尸粉”里有河豚！',RED,215,100,{pop:1,fi:.02});
    puffer(640,620,1.6,a*seg(t,21.1,21.4),WARM,seg(t,21.6,22.2));
    txt('Wade Davis',1360,480,60,GREEN,{f:MONO,a:a*seg(t,22.2,22.6)});txt('哈佛 · 民族植物学家',1360,560,38,PAPER,{f:SANS,w:700,a:a*seg(t,22.5,22.9)});txt('1982 年赴海地调查',1360,640,38,DIM,{f:SANS,w:500,a:a*seg(t,22.8,23.2)});
    cap(t,T.hit+.6,23.3,'1982 年，哈佛学者 Wade Davis 来到海地调查');cap(t,23.4,T.trace,'据他报告：“僵尸粉”的配方里有河豚');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：河豚毒素有多可怕？',PAPER,215,64);
    personLie(560,620,1.2,a*seg(t,25.3,25.7),PAPER);
    const hb=t<27.4?Math.max(0,Math.sin(t*8))**12:Math.max(0,Math.sin(t*3))**30*0.4;const pts=[];for(let i=0;i<=80;i++){const u=i/80;pts.push([300+u*520,800-(Math.abs(u-((t*0.6)%1))<0.02?60*(t<27.4?1:0.25):0)]);}
    line(pts,GREEN,3,true,a*seg(t,25.6,26));txt('心跳 / 呼吸',560,870,30,DIM,{f:SANS,w:500,a:a*seg(t,25.8,26.2)});
    txt('全身瘫痪',1360,480,56,RED,{f:SANS,w:900,a:a*seg(t,26,26.4)});txt('呼吸心跳极其微弱',1360,580,44,PAPER,{f:SANS,w:700,a:a*seg(t,27.4,27.8)});txt('意识可能还清醒',1360,680,44,WARM,{f:SANS,w:700,a:a*seg(t,28.4,28.8)});
    cap(t,T.trace+.4,27.6,'河豚毒素会阻断神经信号，让人全身瘫痪');cap(t,27.7,T.reveal,'呼吸心跳弱到像死了一样，人却可能还清醒');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('TTX',560,420,180,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('河豚毒素 · 堵住钠离子通道',560,570,44,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    nerve(1060,600,700,a*seg(t,31.8,32.2),t,seg(t,32.8,33.2));txt('神经信号',1410,430,36,GREEN,{f:SANS,w:700,a:a*seg(t,32,32.4)});
    txt('剂量稍大就会致命',960,800,52,WARM,{f:SANS,w:900,a:a*seg(t,34.4,34.8)});
    cap(t,T.reveal+.6,34.2,'它堵住神经上的钠离子通道，信号传不出去');cap(t,34.3,T.eye,'可剂量稍大就会致命——这正是这个假说的难点');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'真相仍有争议（一种解释）',PAPER,215,64);
    [['河豚毒素','造成“假死”',440,37.4,RED],['曼陀罗','神志恍惚',960,38.2,WARM],['恐惧与信仰','不敢反抗',1480,39,CYAN]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,400,440,260,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,490,52,c,{a:ca});txt(s,x,590,32,PAPER,{f:SANS,w:700,a:ca});if(i)line([[x-300,530],[x-232,530],[x-250,516]],c,3,true,ca);});
    txt('毒理学家 Kao & Yasumoto（1986）质疑：证据不足',960,770,36,DIM,{f:SANS,w:700,a:a*seg(t,39.8,40.2)});
    cap(t,T.eye+.4,39.9,'一种解释：毒素造成假死，曼陀罗让人恍惚顺从');cap(t,40,T.off,'但毒理学家质疑这个说法，至今没有定论');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'没有魔法，只有毒药和人心',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    line([[200,820],[1720,820]],WARM,3,true,a);personStand(860,820,1.2,a,WARM);personStand(1060,820,1.1,a,WARM);circ(1500,440,60,WARM,3,a,'rgba(255,207,122,.25)');
    cap(t,T.off+.4,T.end,'纳西斯后来一直生活在家乡，1994 年去世');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"活死人"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('可能是一包毒药加一场阴谋',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Wade Davis《蛇与彩虹》· Kao & Yasumoto 1986 · Harvard Magazine',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你觉得他经历了什么？评论区报案',GREEN);}
}
function coverScene(){line([[1000,880],[1820,880]],CYAN,3,true,1);grave(1200,880,1.2,1);personStand(1560,880,1.4,0.85,'rgb(200,210,210)');puffer(1480,400,0.9,1,WARM,1);
  txt('下葬 18 年',560,330,116,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('他回家了？',560,490,116,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('TTX',420,770,-1,0,GREEN,80,-0.1);}
