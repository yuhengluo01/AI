// CASE 081 北极幽灵船贝奇莫号（1914 瑞典哥德堡造，原名 Ångermanelfven；1921 归哈得孙湾公司，改名 Baychimo，运补给、收毛皮；
// 1931.10.1 在阿拉斯加巴罗附近被浮冰困住，10.8 再困；10.15 公司飞机运走 22 名船员，15 人留守搭木屋；11.24 暴风雪后船不见，后在约 45 英里外被发现，取走值钱毛皮后弃船；
// 此后多次目击：1932–1935、1933.3 因纽特人登船遇风暴被困 10 天、1939 Hugh Polson 打捞未果、1962、1969 最后一次（冻在浮冰中，弃船 38 年后）；
// 2006 年阿拉斯加启动寻找，至今未找到；波弗特环流（顺时针）带动海冰为背景解释）
const EP={caseNo:'081',name:'北极幽灵船',sfx:{ghost:[11.6,13.4,14.8],stings:[13.4],blips:[17.0,17.6,18.2,18.8,19.4,22.2,25.8,27.2,32.2,34.6,37.4,38.6],whisper:[10,16]}};
function ship(x,y,s,a,c=PAPER,tilt=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(s,s);
  line([[-260,-40],[240,-40],[200,30],[-220,30],[-260,-40]],c,3.5,true,a);line([[-200,-40],[-200,-90],[60,-90],[60,-40]],c,3,true,a);
  rect(-60,-150,50,60,c,3,a);line([[-150,-90],[-150,-260]],c,3,true,a);line([[140,-40],[140,-240]],c,3,true,a);line([[-150,-240],[140,-220]],c,1.5,false,a*0.6);
  for(let i=0;i<5;i++)circ(-170+i*50,-65,7,c,2,a*0.7);ctx.restore();}
function ice(a,y0=860,c=CYAN,seed=5){if(a<=0)return;const r=rng(seed);let x=100;while(x<1820){const w=120+r()*200;const h=14+r()*26;line([[x,y0],[x+12,y0-h],[x+w-16,y0-h-r()*10],[x+w,y0]],c,2.5,true,a*0.8);x+=w+10;}line([[100,y0],[1820,y0]],c,2,true,a*0.6);}
function snow(t,a,n=140,sp=1){if(a<=0)return;const r=rng(9);ctx.save();ctx.fillStyle=PAPER;for(let i=0;i<n;i++){const x=(r()*W+t*420*sp*(0.6+r()))%W,y=(r()*H+t*160*sp*(0.5+r()))%H;ctx.globalAlpha=a*(0.25+r()*0.5);ctx.fillRect(x,y,2+r()*3,2);}ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'没有一个人的货船，在北极漂了 38 年',PAPER,215,78,{pop:1});sub(t,.9,T.lab,'1931 年被抛弃的幽灵船');
    ice(a,860);ship(lerp(1100,980,seg(t,0,4.5)),820,1.1,a*seg(t,.5,1.2),'rgb(200,215,210)');
    stamp('幽灵船',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1931.10 · 北冰洋 · 阿拉斯加巴罗附近',PAPER,215,60);
    ice(a,860);ship(760,820,1,a*seg(t,4.7,5.1));
    line([[1180,860],[1180,780],[1260,740],[1340,780],[1340,860]],WARM,3,true,a*seg(t,7.5,7.9));
    [1400,1460,1520].forEach((x,i)=>personStand(x,860,0.5,a*seg(t,7.7+i*.15,8+i*.15)));
    cap(t,T.lab+.4,7.4,'哈得孙湾公司的货船“贝奇莫号”，满载毛皮');cap(t,7.5,T.night+.2,'它被浮冰困住，留守船员在岸边搭木屋等待');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    ice(a*0.6,860,'rgb(110,150,160)');snow(t,a,220,1.6);
    line([[1180,860],[1180,780],[1260,740],[1340,780],[1340,860]],'rgb(110,150,160)',3,true,a*0.6);
    ship(760,820,1,a*(t<11?1-seg(t,10.4,11):0),'rgb(150,180,180)');
    ship(lerp(1500,1440,seg(t,11,15)),760,0.8,a*flashA(t,[11.6,13.4,14.8],0.14),'rgb(190,205,205)');
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'11 月 24 日，一场暴风雪过后，船不见了');cap(t,13.0,15.1,'几天后，它却出现在约 45 英里外的冰上','#d9e6e2');
    cap(t,15.2,T.foil,'船员搬走毛皮，把它永远丢在了北极',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'可它，一次又一次回来了',PAPER,215,76);
    line([[260,560],[1660,560]],CYAN,2,true,a*0.6);
    [['1932',300],['1933',520],['1934',740],['1939',960],['1962',1240],['1969',1560]].forEach(([y,x],i)=>{const ca=a*seg(t,16.4+i*.6,16.7+i*.6);circ(x,560,14,i==5?RED:CYAN,3,ca,i==5?'rgba(255,59,59,.5)':'rgba(127,232,255,.3)');txt(y,x,500,44,i==5?RED:WARM,{f:MONO,a:ca});ship(x,700,0.22,ca,'rgb(200,215,210)');});
    cap(t,T.foil+.4,18.4,'1933 年，一群因纽特人上船躲风暴，被困了 10 天');cap(t,18.5,T.hit,'最后一次目击是 1969 年：离弃船已经 38 年');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'它一直被冻在冰里！',RED,215,96,{pop:1,fi:.02});
    const ca=a*seg(t,21.2,21.6);ice(ca,800,CYAN,12);ship(700,760,0.8,ca);
    ctx.save();ctx.globalAlpha=ca*0.25;ctx.fillStyle=CYAN;ctx.fillRect(420,700,560,100);ctx.restore();rect(420,700,560,100,CYAN,3,ca);
    txt('不是在开',1400,500,80,PAPER,{a:a*seg(t,22.2,22.6)});txt('是被冰带着走',1400,640,80,GREEN,{a:a*seg(t,22.6,23),glow:'rgba(109,255,192,.6)'});
    cap(t,T.hit+.8,23.4,'记录显示：很多次被看见时，它都卡在浮冰里');cap(t,23.4,T.trace,'它不是自己在“航行”，而是跟着冰一起漂');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：冰要把它带去哪？',PAPER,215,64);
    // 简图：阿拉斯加海岸 + 波弗特环流
    line([[200,820],[420,760],[600,640],[760,600],[900,640],[1000,700]],WARM,3,true,a);txt('阿拉斯加',520,860,36,WARM,{f:SANS,w:700,a});
    ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=CYAN;ctx.lineWidth=4;ctx.shadowColor=CYAN;ctx.shadowBlur=14;ctx.setLineDash([24,16]);ctx.lineDashOffset=-t*60;ctx.beginPath();ctx.ellipse(1050,480,300,150,0,0,6.28);ctx.stroke();ctx.restore();
    const an=t*0.8;ship(1050+Math.cos(an)*300,480+Math.sin(an)*150,0.18,a,PAPER);
    txt('波弗特环流',1050,480,44,CYAN,{f:SANS,w:700,a:a*seg(t,26,26.4)});
    txt('顺时针',1520,420,40,GREEN,{f:SANS,w:700,a:a*seg(t,27,27.4)});txt('冬冻夏散',1520,500,40,GREEN,{f:SANS,w:700,a:a*seg(t,27.8,28.2)});
    cap(t,T.trace+.4,27.6,'阿拉斯加北边的海冰，被一个巨大的环流推着转');cap(t,27.7,T.reveal,'冬天冰把船冻住，夏天松开，再随风和洋流漂走');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('海冰+洋流',540,440,150,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    ice(a*seg(t,31.4,31.8),820,CYAN,21);ship(1400,780,0.7,a*seg(t,31.6,32));
    for(let i=0;i<3;i++)line([[1080+i*80,600+i*30],[1180+i*80,600+i*30],[1160+i*80,585+i*30]],GREEN,3,true,a*seg(t,32.2+i*.2,32.5+i*.2));
    txt('结实的钢壳 · 被冰托住 · 极地低温',540,600,38,PAPER,{f:SANS,w:700,a:a*seg(t,33,33.4)});
    cap(t,T.reveal+.6,34.2,'钢制船壳结实，又常被浮冰托着、夹着');cap(t,34.3,T.eye,'所以它迟迟没沉，空船漂了几十年（一种解释）');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么人们说它是“幽灵”？',PAPER,215,64);
    [['时隐时现','雾和暴风雪里忽然出现',640,37.4],['空无一人','远远看见一艘无人的船',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,34,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.eye+.4,39.9,'北极的雾和暴风雪，让它总是时隐时现');cap(t,40,T.off,'一艘没人的船突然出现，就成了“幽灵船”');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'2006 年起寻找它，至今没找到',PAPER,215,66);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    line([[200,640],[1720,640]],CYAN,2,true,a*0.6);ship(960,820,0.8,a,WARM,0.06);
    cap(t,T.off+.4,T.end,'它很可能早已沉入海底，残骸还没被找到');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"幽灵船"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是被冰带着走的空船',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：哈得孙湾公司 SS Baychimo 船史 · 1931–1969 目击记录 · 阿拉斯加 2006 年搜寻项目',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你还听过哪些幽灵船？评论区报案',GREEN);}
}
function coverScene(){ice(1,900,CYAN,5);ship(1380,860,1.15,0.95,'rgb(200,215,210)');snow(3,0.6,120);
  txt('无人货船',520,320,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('漂了 38 年？',520,470,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1931',330,780,-1,0,GREEN,64,-0.1);}
