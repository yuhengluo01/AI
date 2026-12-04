// CASE 094 深夜女人尖叫 / 爱尔兰报丧女妖 banshee：一种解释——赤狐冬季繁殖季（爱尔兰约 12 月–2 月）的尖叫；都柏林圣三一学院动物学家 Collie Ennis 认为传说可能源于狐狸夜叫（TheJournal.ie 2022）；
// National Geographic 2015：雄狐短促爆发式尖叫警告对手，雌雄都会（尤其雌狐）发尖啸求偶，冬夜冷空气、植被稀疏让叫声传得远；仓鸮飞行无声、叫声刺耳，Gilbert White 1780 年代写村民以为墓地「满是妖怪幽灵」
const EP={caseNo:'094',name:'深夜女人尖叫',sfx:{ghost:[11.3,13.2,14.6],stings:[12.2,14.0],blips:[22.4,26,27.6,32.2,33.4,38.2,39],whisper:[9.5,16]}};
function house(x,y,a,lit=0,c=CYAN){if(a<=0)return;line([[x-160,y],[x-160,y-180],[x,y-290],[x+160,y-180],[x+160,y],[x-160,y]],c,4,true,a);
  rect(x-110,y-150,70,70,WARM,3,a,`rgba(255,207,122,${0.1+0.4*lit})`);rect(x+40,y-150,70,70,WARM,3,a,`rgba(255,207,122,${0.1+0.4*lit})`);rect(x-30,y-100,60,100,c,3,a);}
function tree(x,y,s,a,c=CYAN){if(a<=0)return;line([[x,y],[x,y-200*s]],c,4,true,a);[[-1,0.5],[1,0.65],[-1,0.8],[1,0.9]].forEach(([d,h])=>line([[x,y-200*s*h],[x+d*70*s,y-200*s*h-50*s]],c,3,true,a));}
function fox(x,y,s,a,c=WARM,mouth=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-120,0],[-110,-50],[-60,-70],[40,-70],[80,-60]],c,4,true,a);line([[80,-60],[110,-100],[118,-140],[130,-104],[150,-120],[148,-86],[190,-70+mouth*10],[150,-56],[110,-50],[80,-60]],c,4,true,a);
  if(mouth>0)line([[190,-70],[160,-50-mouth*10]],c,3,true,a);
  line([[-80,-50],[-90,0]],c,4,true,a);line([[-50,-60],[-40,0]],c,4,true,a);line([[20,-66],[10,0]],c,4,true,a);line([[50,-64],[60,0]],c,4,true,a);
  line([[-120,-40],[-180,-30],[-230,-60],[-200,-20],[-130,-10]],c,4,true,a);ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=c;ctx.beginPath();ctx.arc(136,-84,4,0,6.28);ctx.fill();ctx.restore();ctx.restore();}
function owl(x,y,s,a,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[0,-90],[-60,-110],[-80,-40],[-50,40],[0,60],[50,40],[80,-40],[60,-110],[0,-90]],c,4,true,a);
  line([[0,-90],[-40,-60],[-50,-10],[-20,20],[0,30],[20,20],[50,-10],[40,-60],[0,-90]],c,2.5,true,a*0.8);
  ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=c;ctx.beginPath();ctx.arc(-22,-40,6,0,6.28);ctx.arc(22,-40,6,0,6.28);ctx.fill();ctx.restore();ctx.restore();}
function screamWave(x,y,w,amp,a,t,c=RED){if(a<=0)return;const pts=[];for(let i=0;i<=120;i++){const u=i/120;const e=Math.pow(Math.sin(u*Math.PI),0.6);pts.push([x+u*w,y+Math.sin(u*90+t*30)*amp*e*(0.6+0.4*Math.sin(u*13))]);}line(pts,c,3,true,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'深夜窗外，传来女人的尖叫',PAPER,215,88,{pop:1});sub(t,.9,T.lab,'听见它的人家，就要死人？');
    house(960,820,a*seg(t,.2,.6),0.5+0.5*Math.sin(t*3));screamWave(300,520,440,60*seg(t,1,1.5),a*seg(t,1,1.4),t);screamWave(1180,520,440,60*seg(t,1.4,1.9),a*seg(t,1.4,1.8),t);
    stamp('深夜怪事',1600,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'爱尔兰 · 乡村 · 报丧女妖',PAPER,215,64);
    line([[200,820],[1720,820]],CYAN,3,true,a);house(700,820,a*seg(t,4.8,5.2),0.6);tree(1100,820,1.2,a*seg(t,5,5.4));tree(1260,820,0.9,a*seg(t,5.1,5.5));
    ghost(1500,580,1.3,a*seg(t,7.4,8)*(0.5+0.3*Math.sin(t*9)));
    cap(t,T.lab+.4,7.2,'爱尔兰传说里，有一种报丧的女妖叫“班西”');cap(t,7.3,T.night+.2,'据说谁家要死人，夜里就会传来她的哭嚎');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    line([[200,820],[1720,820]],gr,2,true,a*0.6);house(560,820,a*0.8,0,gr);tree(1300,820,1.4,a*0.7,gr);tree(1500,820,1,a*0.7,gr);
    for(const k of [10.6,11.3,12.2,13.2,14.0,14.6])if(t>=k&&t<k+0.5)screamWave(700,480,700,80*(1-(t-k)/0.5),a,t);
    const g=flashA(t,[11.3,13.2,14.6],0.15);if(g)ghost(1040,580,2.0,0.9);
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.5,'冬天深夜，田野里突然响起凄厉的尖叫');cap(t,12.6,15.1,'像女人在哭喊，忽远忽近，一声接一声','#d9e6e2');
    cap(t,15.2,T.foil,'村里人吓得不敢出门：班西又来了',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'尖叫总在同一个季节出现',PAPER,215,72);
    for(let m=0;m<12;m++){const x=330+m*115,on=(m==11||m==0||m==1);const ca=a*seg(t,16.3+m*.05,16.6+m*.05);const hl=on&&t>17.6;
      rect(x-48,480,96,120,hl?RED:CYAN,3,ca,hl?'rgba(255,59,59,.18)':'rgba(127,232,255,.04)');txt(String(m+1),x,540,44,hl?RED:PAPER,{f:MONO,a:ca});}
    txt('月',1720-40,660,36,DIM,{f:SANS,w:500,a:a*seg(t,17,17.4)});
    txt('12 月 – 2 月',960,760,64,RED,{f:MONO,a:a*seg(t,18.5,18.9),glow:'rgba(255,60,60,.6)'});
    cap(t,T.foil+.4,18.4,'奇怪的是，这种尖叫大多出现在冬天');cap(t,18.5,T.hit,'尤其是 12 月到 2 月，一年里夜最长的时候');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'尖叫的是一只狐狸！',RED,215,100,{pop:1,fi:.02});
    fox(640,700,1.6,a*seg(t,21.1,21.4),WARM,0.5+0.5*Math.sin(t*10));screamWave(980,520,0,0,0,t);
    txt('赤狐',1380,540,110,GREEN,{a:a*seg(t,22.4,22.8),glow:'rgba(109,255,192,.6)'});txt('冬天是它的繁殖季',1380,680,48,PAPER,{f:SANS,w:700,a:a*seg(t,22.8,23.2)});
    cap(t,T.hit+.6,23.3,'真相：发出这种尖叫的，是赤狐');cap(t,23.4,T.trace,'冬天正是赤狐的繁殖季，夜里叫得最凶');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：狐狸为什么要尖叫？',PAPER,215,64);
    fox(520,640,0.9,a*seg(t,25.3,25.6),WARM,1);screamWave(760,560,360,60,a*seg(t,25.6,26),t,RED);txt('求偶',940,680,44,RED,{f:SANS,w:700,a:a*seg(t,25.8,26.2)});
    fox(520,860,0.9,a*seg(t,26.6,27),CYAN,1);screamWave(760,780,360,40,a*seg(t,26.8,27.2),t*1.6,CYAN);txt('警告对手',940,880,40,CYAN,{f:SANS,w:700,a:a*seg(t,27,27.4)});
    txt('冷空气 + 树叶落光',1500,560,44,PAPER,{f:SANS,w:700,a:a*seg(t,27.8,28.2)});txt('→ 传得更远',1500,640,44,GREEN,{f:SANS,w:700,a:a*seg(t,28.1,28.5)});
    cap(t,T.trace+.4,27.5,'求偶、警告对手时，它们会发出像人一样的尖叫');cap(t,27.6,T.reveal,'冬夜空气冷、树叶落光，叫声能传得很远');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('Vulpes vulpes',560,420,110,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('赤狐 · 叫声像女人哭喊',560,560,48,PAPER,{f:SANS,w:700,a:a*seg(t,31.8,32.2)});
    owl(1400,560,1.6,a*seg(t,32.2,32.6));txt('帮凶：仓鸮',1400,780,52,WARM,{f:SANS,w:700,a:a*seg(t,32.6,33)});txt('飞行无声，叫声刺耳',1400,850,34,DIM,{f:SANS,w:500,a:a*seg(t,33,33.4)});
    cap(t,T.reveal+.6,34.2,'还有个“帮凶”：仓鸮，飞起来没声音，叫声却很刺耳');cap(t,34.3,T.eye,'18 世纪就有人写：它让村民以为墓地里闹鬼');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么会听成女妖？（一种解释）',PAPER,215,64);
    [['黑夜','看不见声源',440,37.4,CYAN],['叫声','像人在哭喊',960,38.2,RED],['大脑','脑补成女妖',1480,39,WARM]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,420,440,280,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,510,56,c,{a:ca});txt(s,x,620,32,PAPER,{f:SANS,w:700,a:ca});if(i)line([[x-300,560],[x-232,560],[x-250,546]],c,3,true,ca);});
    cap(t,T.eye+.4,39.9,'黑夜里看不见是谁在叫，声音又特别像人');cap(t,40,T.off,'加上报丧的传说，大脑就自动补出了“哭嚎的女人”');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'打开灯，只是一只狐狸',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    line([[200,820],[1720,820]],WARM,3,true,a);house(560,820,a,1,WARM);fox(1200,820,1.1,a,WARM,0);
    cap(t,T.off+.4,T.end,'有动物学家认为：班西传说很可能就来自狐狸夜叫');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"报丧女妖"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('可能只是一只求偶的狐狸',760,560,84,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Collie Ennis（都柏林圣三一学院）· National Geographic 2015 · Gilbert White《塞尔伯恩博物志》',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你半夜听到过什么怪声？评论区报案',GREEN);}
}
function coverScene(){house(1110,880,1,0.3);fox(1590,880,1.1,1,WARM,1);screamWave(960,470,700,70,1,0.3);ghost(1770,520,1.0,0.5);
  txt('深夜窗外',560,330,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('女人尖叫？',560,480,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('12–2月',420,760,-1,0,GREEN,64,-0.1);}
