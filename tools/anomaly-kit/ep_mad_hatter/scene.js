// CASE 067 疯帽匠（18–19 世纪英美制帽工人：害羞、易怒、失眠，手抖蔓延到眼皮嘴唇舌头，重者幻觉谵妄——汞中毒性神经衰弱 erethism；美国康涅狄格丹伯里「丹伯里抖」；
// 制毡「胡萝卜化 carroting」：兔/海狸毛刷橙色硝酸汞溶液，煮缩烘干时缓慢释放汞蒸气；"mad as a hatter" 1829 年已见于 Blackwood's；法国 1898 立法；美国 1941 因战时用汞自愿改用双氧水；《爱丽丝》疯帽匠是否原型于此有争议）
const EP={caseNo:'067',name:'疯掉的帽匠',sfx:{ghost:[11.3,12.9,14.5],stings:[12.9],blips:[22.2,25.6,26.6,27.6,28.6,32.0,34.4,37.4,38.6],whisper:[10,16]}};
function tophat(x,y,s,a,c=CYAN){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-110,0],[110,0]],c,4,true,a);line([[-70,0],[-62,-150],[62,-150],[70,0]],c,4,true,a);line([[-66,-40],[66,-40]],c,6,true,a*0.6);ctx.restore();}
function hatter(x,y,s,a,c=PAPER,shake=0,t=0){if(a<=0)return;const r=rng(Math.floor(t*30)+7);const dx=(r()-.5)*shake,dy=(r()-.5)*shake;
  personSit(x+dx,y+dy,s,a,c);const hx=x+80*s+(r()-.5)*shake*2.2,hy=y-74*s+(r()-.5)*shake*2.2;circ(hx,hy,7*s,c,3,a);}
function bench(x,y,w,a,c=CYAN){line([[x-w/2,y],[x+w/2,y]],c,4,true,a);line([[x-w/2+20,y],[x-w/2+20,y+110]],c,3,true,a);line([[x+w/2-20,y],[x+w/2-20,y+110]],c,3,true,a);}
function vapor(x,y,t,a,c='rgba(200,220,210,'){if(a<=0)return;ctx.save();for(let k=0;k<7;k++){const q=((t*0.35)+k/7)%1;const xx=x+Math.sin(q*9+k)*40,yy=y-q*320;ctx.globalAlpha=a*(1-q)*0.45;ctx.filter='blur(8px)';ctx.fillStyle=c+'1)';ctx.beginPath();ctx.arc(xx,yy,22+q*40,0,6.28);ctx.fill();}ctx.filter='none';ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'整条街的帽匠，一个接一个疯了',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'手抖、害羞、暴躁，最后看见幻觉');
    tophat(W/2,840,1.6,a);vapor(W/2,580,t,a*0.6);ghost(1400,600,0.9,a*flashA(t,[2.4,3.3],0.12));
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'18–19 世纪 · 英国与美国的制帽作坊',PAPER,215,60);
    bench(960,760,900,a*seg(t,4.7,5.1));[640,960,1280].forEach((x,i)=>tophat(x,760,0.7,a*seg(t,5+i*.25,5.4+i*.25)));
    hatter(380,860,1,a*seg(t,5.4,5.8),PAPER,0,t);hatter(1560,860,1,a*seg(t,5.6,6),PAPER,0,t);
    cap(t,T.lab+.4,7.4,'那时最时髦的毛毡礼帽，都出自这样的作坊');cap(t,7.5,T.night+.2,'可做帽子的工人，常常干着干着就变了个人');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    bench(1000,780,760,a*0.6,'rgb(110,150,160)');tophat(1000,780,0.8,a*0.6,'rgb(110,150,160)');
    hatter(700,880,1.4,a,'rgb(200,215,210)',lerp(0,26,seg(t,10.5,15)),t);vapor(1000,760,t,a);
    ghost(lerp(1700,1350,seg(t,11,15)),560,1,a*flashA(t,[11.3,12.9,14.5],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.8,'先是变得害羞、易怒、整夜睡不着');cap(t,12.9,15.1,'接着手开始抖，抖到眼皮、嘴唇和舌头','#d9e6e2');
    cap(t,15.2,T.foil,'有人开始看见不存在的东西',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'"疯得像个帽匠"',PAPER,215,84);
    txt('MAD AS A HATTER',W/2,520,90,WARM,{f:MONO,a:a*seg(t,16.5,17),glow:'rgba(255,207,122,.5)'});
    txt('1829 年已见于英国杂志',W/2,660,44,PAPER,{f:SANS,w:700,a:a*seg(t,18.6,19)});
    cap(t,T.foil+.4,18.5,'英语里甚至多了一句俗语');cap(t,18.6,T.hit,'人们说，这门手艺被诅咒了');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'毛毡里，藏着汞！',RED,215,100,{pop:1,fi:.02});
    tophat(760,760,1.3,a);const zp=seg(t,21.6,22.2);circ(760,700,lerp(20,150,zp),RED,5,a*zp);line([[900,640],[1200,560]],RED,4,true,a*zp);
    txt('硝酸汞',1420,540,84,RED,{a:a*seg(t,22.2,22.6),glow:'rgba(255,60,60,.6)'});txt('一种橙色的药水',1420,650,38,PAPER,{f:SANS,w:700,a:a*seg(t,23.4,23.8)});
    cap(t,T.hit+.8,23.4,'罪魁祸首，就是制毡用的一瓶橙色药水');cap(t,23.4,T.trace,'它的主要成分是硝酸汞');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：一顶帽子是怎么"下毒"的',PAPER,215,64);
    [['兔毛','原料',330,25.6,CYAN],['刷硝酸汞','毛变橙色',750,26.6,WARM],['煮缩烘干','加热',1170,27.6,CYAN],['汞蒸气','吸进肺里',1590,28.6,RED]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);
      rect(x-170,420,340,280,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,520,50,c,{a:ca});txt(s,x,620,32,PAPER,{f:SANS,w:500,a:ca});if(i<3)txt('→',x+210,560,50,DIM,{f:MONO,a:a*seg(t,t0+.4,t0+.7)});});
    cap(t,T.trace+.4,27.5,'兔毛刷上硝酸汞会变橙，这一步叫"胡萝卜化"');cap(t,27.6,T.reveal,'再煮、再烘，汞就一点点变成蒸气飘进车间');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('Hg',W/2,420,240,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('天天吸汞蒸气 = 慢性汞中毒',W/2,620,58,PAPER,{f:SANS,w:700,a:a*seg(t,31.5,31.9)});
    txt('医学名：汞中毒性神经衰弱（erethism）· 美国丹伯里叫它"丹伯里抖"',W/2,740,38,CYAN,{f:SANS,w:700,a:a*seg(t,34.3,34.7)});
    cap(t,T.reveal+.6,34.2,'汞蒸气无色无味，工人一吸就是好多年');cap(t,34.3,T.eye,'在美国制帽小镇丹伯里，手抖多到有了专门的名字');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么看起来像"发疯"？',PAPER,215,64);
    brain(560,600,1.3,RED,a*seg(t,37.3,37.7),0.5+0.3*Math.sin(t*6));
    [['性格改变','害羞、暴躁、失眠',1300,520,37.6],['神经受损','颤抖、口齿不清、幻觉',1300,700,38.6]].forEach(([b,s,x,y,t0])=>{const ca=a*seg(t,t0,t0+.3);txt(b,x,y-30,60,WARM,{a:ca});txt(s,x,y+40,36,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.eye+.4,39.9,'汞会损伤大脑和神经，先改性格，再夺走控制');cap(t,40,T.off,'在旁人眼里，就是一个人慢慢"疯了"');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'1941 年，美国帽厂停用汞',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    tophat(960,780,1.4,a,WARM);
    cap(t,T.off+.4,T.end,'改用双氧水后，帽匠的"诅咒"渐渐消失');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"诅咒"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是车间里看不见的毒',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1600,480,46.2,t,RED,90,-0.14);
    txt('资料：Waldron, BMJ 1983 · 汞中毒性神经衰弱 · 注：《爱丽丝》疯帽匠是否以此为原型仍有争议',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过哪个"被诅咒的职业"？评论区报案',GREEN);}
}
function coverScene(){tophat(1420,820,2.2,1,CYAN);vapor(1420,470,2.0,0.8);glowDot(1420,600,320,'rgba(255,40,40,.12)',1);
  txt('帽匠为什么都疯了',580,320,100,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('凶手就在帽子里',580,470,96,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('Hg',330,800,-1,0,GREEN,72,-0.1);}
