// CASE 099 被“附身”的女记者：2009 年《纽约邮报》24 岁记者 Susannah Cahalan 先是手臂麻木、怕光、多疑，后出现幻觉、癫痫、精神病性症状和紧张症，住院约一个月；
// 神经科医生 Souhel Najjar 让她画钟，她把 1–12 全挤在右半边 → 左侧空间忽视，提示右脑发炎；确诊抗 NMDA 受体脑炎（Dalmau 等 2007 年描述，约 80% 患者为女性，部分与卵巢畸胎瘤有关）；
// 一线免疫治疗，约 75% 患者明显康复或仅轻微后遗症（Dalmau 等 2011 Lancet Neurol）；医生认为它可能解释历史上部分「恶魔附身」案例（一种解释，NPR 2012）
const EP={caseNo:'099',name:'被附身的女记者',sfx:{ghost:[11.2,13.1,14.6],stings:[12.0,13.9],blips:[22.4,26,27.4,32.2,33.4,38,38.8,39.6],whisper:[9.4,16]}};
function clock(x,y,r,a,t,mode=0,p=1){ // mode0 正常，mode1 数字全挤右边
  if(a<=0)return;circ(x,y,r,PAPER,4,a);const n=Math.floor(12*p);
  for(let i=1;i<=n;i++){let an;if(mode==0)an=(i/12)*6.2832-1.5708;else an=-1.5708+0.12+(i-1)/11*(3.1416-0.24);
    txt(String(i),x+Math.cos(an)*r*0.8,y+Math.sin(an)*r*0.8,mode?r*0.15:r*0.17,mode?RED:PAPER,{f:MONO,a});}
  if(mode==0){line([[x,y],[x+r*0.5*Math.cos(t*0.5),y+r*0.5*Math.sin(t*0.5)]],PAPER,4,true,a);line([[x,y],[x,y-r*0.65]],PAPER,3,true,a);}}
function antibody(x,y,s,a,c=RED){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);line([[0,30],[0,0],[-20,-26]],c,4,true,a);line([[0,0],[20,-26]],c,4,true,a);ctx.restore();}
function receptor(x,y,a,hit=0){rect(x-20,y-30,40,60,hit>0.5?RED:GREEN,3,a,hit>0.5?'rgba(255,59,59,.25)':'rgba(109,255,192,.1)');}
function hospBed(x,y,a,c=CYAN,eyes=0){bed(x,y+20,420,a,c);personLie(x,y,1.1,a,c===CYAN?PAPER:c,eyes);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'她突然像变了一个人',PAPER,215,88,{pop:1});sub(t,.9,T.lab,'幻觉、抽搐、胡言乱语——是中邪吗？');
    const j=Math.sin(t*40)*seg(t,1.4,1.8)*(1-seg(t,3,3.4))*6;personStand(960+j,820,1.4,a*seg(t,.3,.7),PAPER);ghost(960+j*2,620,1.6,a*seg(t,1.6,2.2)*0.5*(0.6+0.4*Math.sin(t*13)));
    stamp('附身事件',1600,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'纽约 · 2009 · 24 岁女记者',PAPER,215,64);
    personSit(640,780,1.3,a*seg(t,4.8,5.2));rect(700,640,220,20,CYAN,3,a*seg(t,4.9,5.3));line([[720,660],[720,780]],CYAN,3,true,a*seg(t,4.9,5.3));line([[900,660],[900,780]],CYAN,3,true,a*seg(t,4.9,5.3));
    rect(740,560,140,80,CYAN,3,a*seg(t,5,5.4));txt('NEW YORK POST',1400,520,48,PAPER,{f:MONO,a:a*seg(t,5.4,5.8)});
    ['手臂发麻','怕光','变得多疑'].forEach((s,i)=>txt(s,1400,620+i*70,40,i==2?RED:WARM,{f:SANS,w:700,a:a*seg(t,7.6+i*.4,8+i*.4)}));
    cap(t,T.lab+.4,7.4,'2009 年，纽约邮报 24 岁的记者苏珊娜·卡哈兰');cap(t,7.5,T.night+.2,'先是手臂发麻、怕光，接着变得疑神疑鬼');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    const sh=(t>12.4&&t<14.4)?Math.sin(t*50)*5:0;ctx.save();ctx.translate(sh,0);hospBed(960,700,a,gr,t>14.6?1:0);ctx.restore();
    roomBox(400,1520,360,820,a*0.5,gr);
    if(flashA(t,[11.2,13.1,14.6],0.15)){ghost(1260,560,1.9,0.9);ghost(660,560,1.4,0.6);}
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.3,'她开始出现幻觉，坚信有人在监视她');cap(t,12.4,15.1,'全身抽搐、胡言乱语，最后几乎不动也不说话','#d9e6e2');
    cap(t,15.2,T.foil,'放在几百年前，她会被当成“被附身”',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'医生说：画一个钟',PAPER,215,72);
    ['化验 ?','扫描 ?','会诊 ?'].forEach((s,i)=>txt(s,560,460+i*90,44,DIM,{f:SANS,w:700,a:a*seg(t,16.3+i*.3,16.6+i*.3)}));txt('查不出病因',560,760,48,RED,{f:SANS,w:900,a:a*seg(t,17.4,17.8)});
    clock(1340,620,200,a*seg(t,18.4,18.8),t,0,seg(t,18.6,19.8));txt('Dr. Souhel Najjar',1340,370,36,GREEN,{f:MONO,a:a*seg(t,18.6,19)});
    cap(t,T.foil+.4,18.4,'住院快一个月，各种检查都查不出问题');cap(t,18.5,T.hit,'神经科医生 Souhel Najjar 让她画一个钟');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'12 个数字，全挤在右边！',RED,215,100,{pop:1,fi:.02});
    clock(700,620,230,a*seg(t,21.05,21.3),t,1,seg(t,21.2,22));line([[655,410],[655,830]],DIM,2,false,a*seg(t,22.2,22.5));txt('空的',590,620,44,DIM,{f:SANS,w:700,a:a*seg(t,22.3,22.6)});
    brain(1440,600,1.5,CYAN,a*seg(t,22.6,23),0);ctx.save();ctx.globalAlpha=a*seg(t,23.2,23.6)*(0.6+0.4*Math.sin(t*6));glowDot(1520,560,140,'rgba(255,60,60,.7)');ctx.restore();
    txt('右脑在发炎',1440,820,48,RED,{f:SANS,w:900,a:a*seg(t,23.4,23.8)});
    cap(t,T.hit+.6,23.3,'她把 1 到 12 全挤在了钟面的右半边');cap(t,23.4,T.trace,'左边一片空白——说明她的右脑出了问题');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：是谁在攻击她的大脑？',PAPER,215,64);
    brain(620,620,1.8,CYAN,a*seg(t,25.3,25.7),seg(t,26,27)*0.6);
    for(let i=0;i<8;i++){const an=i/8*6.28,d=lerp(380,240,seg(t,27.2,28.6));antibody(620+Math.cos(an)*d,600+Math.sin(an)*d*0.75,1,a*seg(t,26.8,27.2));}
    txt('脑活检：炎症',1420,480,52,PAPER,{f:SANS,w:700,a:a*seg(t,25.8,26.2)});txt('凶手：她自己的',1420,600,48,WARM,{f:SANS,w:700,a:a*seg(t,27.6,28)});txt('免疫系统',1420,680,72,RED,{a:a*seg(t,28,28.4),glow:'rgba(255,60,60,.6)'});
    cap(t,T.trace+.4,27.4,'脑活检证实：她的大脑正在发炎');cap(t,27.5,T.reveal,'而攻击她大脑的，是她自己的免疫系统');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('NMDA',560,420,170,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('抗 NMDA 受体脑炎',560,570,52,PAPER,{a:a*seg(t,31.6,32)});txt('2007 年才被正式描述',560,650,36,DIM,{f:SANS,w:500,a:a*seg(t,32,32.4)});
    line([[1060,700],[1780,700]],CYAN,4,true,a*seg(t,32,32.4));txt('神经细胞',1420,780,32,CYAN,{f:SANS,w:700,a:a*seg(t,32.2,32.6)});
    for(let i=0;i<5;i++){const x=1140+i*140;const hit=seg(t,33.2+i*.15,33.5+i*.15);receptor(x,670,a*seg(t,32.2,32.6),hit);antibody(x,lerp(480,610,hit),1.1,a*seg(t,32.8,33.1));}
    txt('记忆 · 思考 · 情绪',1420,860,36,GREEN,{f:SANS,w:700,a:a*seg(t,34.2,34.6)});
    cap(t,T.reveal+.6,34.1,'病名：抗 NMDA 受体脑炎，2007 年才被正式描述');cap(t,34.2,T.eye,'抗体攻击大脑里管记忆和思考的 NMDA 受体');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么像“中邪”？',PAPER,215,64);
    [['幻觉妄想','看见、听见不存在的',440,37.4,RED],['抽搐怪动作','面部、四肢不自主',960,38.2,WARM],['突然僵住','不说话、不动',1480,39,CYAN]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,400,440,260,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,490,52,c,{a:ca});txt(s,x,590,30,PAPER,{f:SANS,w:700,a:ca});});
    txt('约 80% 患者是女性 · 多为年轻人',960,770,36,DIM,{f:SANS,w:700,a:a*seg(t,39.6,40)});
    cap(t,T.eye+.4,39.9,'幻觉、抽搐、怪异的面部动作、突然僵住不动');cap(t,40,T.off,'有医生认为：历史上部分“附身”可能就是它（一种解释）');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'治疗后，她回来了',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    personStand(800,820,1.3,a,WARM);clock(1240,620,170,a,t,0,1);line([[200,820],[1000,820]],WARM,3,true,a);
    cap(t,T.off+.4,T.end,'免疫治疗后她逐渐康复；约 75% 的患者能明显好转');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"恶魔附身"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('可能是大脑在发炎',760,560,90,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Susannah Cahalan《燃烧的大脑》· Dalmau 等 2007/2011 · NPR 2012',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过哪些“中邪”的故事？评论区报案',GREEN);}
}
function coverScene(){clock(1180,560,190,1,0,1,1);brain(1580,500,1.2,CYAN,1,0);glowDot(1630,470,110,'rgba(255,60,60,.6)');ghost(1500,760,0.9,0.4);
  txt('她被附身了？',560,330,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('画个钟就知道',560,490,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('NMDA',420,780,-1,0,GREEN,80,-0.1);}
