// CASE 076 自酿酒综合征（Malik 等 2019《BMJ Open Gastroenterology》e000325：46 岁男子 2011 年因拇指受伤服抗生素，后出现迷糊、性格改变，
// 酒驾被拦，坚称未饮酒，医院血液酒精约 0.2%（美国酒驾标准 0.08%）；粪便培养出酿酒酵母 Saccharomyces cerevisiae / boulardii；碳水激发后血液酒精上升；
// 抗真菌治疗+低碳水后好转。机制：肠道真菌把碳水发酵成乙醇）
const EP={caseNo:'076',name:'自酿酒综合征',sfx:{ghost:[11.6,13.4,14.8],stings:[13.4],blips:[22.2,25.8,27.2,32.2,34.6,37.4,38.6],whisper:[10,16]}};
function gut(x,y,s,a,c=CYAN){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=14;
  ctx.beginPath();ctx.moveTo(-60,-200);ctx.bezierCurveTo(-40,-150,-150,-120,-150,-40);ctx.bezierCurveTo(-150,60,-20,90,60,40);ctx.bezierCurveTo(120,0,140,-90,80,-130);ctx.bezierCurveTo(40,-160,20,-120,0,-190);ctx.stroke();
  ctx.beginPath();ctx.moveTo(60,40);ctx.bezierCurveTo(90,80,-120,110,-110,150);ctx.bezierCurveTo(-100,190,120,170,110,210);ctx.stroke();ctx.restore();}
function yeast(x,y,r,a,c=WARM){if(a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.shadowColor=c;ctx.shadowBlur=10;ctx.fillStyle='rgba(255,207,122,.15)';
  ctx.beginPath();ctx.ellipse(x,y,r,r*0.8,0.4,0,6.28);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(x+r*0.9,y-r*0.6,r*0.45,r*0.38,0.4,0,6.28);ctx.stroke();ctx.restore();}
function bact(x,y,a,c=GREEN,rot=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.shadowColor=c;ctx.shadowBlur=8;ctx.beginPath();ctx.ellipse(0,0,18,7,0,0,6.28);ctx.stroke();ctx.restore();}
function bubbles(cx,cy,rad,t,a,n=14,c=WARM){if(a<=0)return;const r=rng(5);for(let i=0;i<n;i++){const ph=r(),sp=0.4+r()*0.5,x=cx+(r()-.5)*rad*1.6;const q=(t*sp+ph)%1;circ(x+Math.sin(t*3+i)*6,cy+rad*0.6-q*rad*1.4,4+r()*7,c,2,a*(1-q)*0.9);}}
function bottle(x,y,a,c=PAPER){if(a<=0)return;line([[x-14,y-170],[x-14,y-130],[x-40,y-90],[x-40,y],[x+40,y],[x+40,y-90],[x+14,y-130],[x+14,y-170],[x-14,y-170]],c,3.5,true,a);}
function car(x,y,a,c=CYAN){if(a<=0)return;line([[x-170,y],[x-170,y-50],[x-100,y-55],[x-60,y-110],[x+70,y-110],[x+120,y-55],[x+175,y-45],[x+175,y],[x-170,y]],c,3.5,true,a);circ(x-100,y+4,30,c,3.5,a);circ(x+105,y+4,30,c,3.5,a);}
function siren(t,a){if(a<=0)return;const k=Math.floor(t*6)%2;glowDot(1640,520,320,k?'rgba(255,40,40,.35)':'rgba(60,120,255,.35)',a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'滴酒未沾，却被抓了酒驾',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'他的肚子里，好像藏着一个“酒鬼”');
    personStand(820,820,1.2,a);gut(820,708,0.24,a*seg(t,.8,1.2),WARM);bubbles(820,700,40,t,a*seg(t,1.2,1.6),8);bottle(1150,820,a*0.5,'rgba(233,243,238,.6)');line([[1080,700],[1220,830]],RED,5,true,a*seg(t,1.6,1.9));
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'2011 · 美国 · 一名 46 岁男子',PAPER,215,60);
    personStand(760,840,1.1,a*seg(t,4.7,5.1));
    const pa=a*seg(t,5.2,5.6);rect(1060,560,120,180,CYAN,3,pa);rect(1050,520,140,40,CYAN,3,pa);txt('抗生素',1120,650,32,PAPER,{f:SANS,w:700,a:pa});
    for(let i=0;i<4;i++)circ(1260+i*50,720,12,WARM,2.5,a*seg(t,5.8+i*.2,6+i*.2));
    txt('?',840,600,70,GREEN,{f:MONO,a:a*seg(t,7.6,8)*(0.6+0.4*Math.sin(t*4))});txt('?',700,560,50,GREEN,{f:MONO,a:a*seg(t,8,8.4)*(0.6+0.4*Math.sin(t*5))});
    cap(t,T.lab+.4,7.4,'2011 年，他因为拇指受伤，吃了一个疗程抗生素');cap(t,7.5,T.night+.2,'之后，他常常迷迷糊糊、健忘，脾气也变了');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    car(760,820,a*0.7,'rgb(110,150,160)');siren(t,a*seg(t,10.4,10.8));
    const wob=Math.sin(t*2.2)*0.12;ctx.save();ctx.translate(1180,840);ctx.rotate(wob);personStand(0,0,1,a*0.85,'rgb(200,215,210)');ctx.restore();
    ghost(lerp(1500,1420,seg(t,11,15)),560,1,a*flashA(t,[11.6,13.4,14.8],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'一天开车被警察拦下，他坚称自己一滴酒都没喝');cap(t,13.0,15.1,'送到医院一测：血液酒精浓度约 0.2%','#d9e6e2');
    cap(t,15.2,T.foil,'是美国酒驾标准 0.08% 的两倍多',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'偷偷喝酒？还是被什么附了身？',PAPER,215,76);
    [['偷偷喝酒','家人、医生都不信他',640,16.4],['中了邪','没喝酒也会醉',1280,17.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.foil+.4,18.4,'没人相信他，连医生都觉得他在撒谎');cap(t,18.5,T.hit,'可他确实没喝，酒精到底是从哪来的？');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'他的肚子，在自己酿酒！',RED,215,96,{pop:1,fi:.02});
    gut(760,640,1,a*seg(t,21.2,21.6),CYAN);bubbles(760,620,150,t,a*seg(t,21.6,22),22);
    for(let i=0;i<7;i++){const r=rng(40+i);yeast(680+r()*160,560+r()*160,16,a*seg(t,22+i*.08,22.2+i*.08));}
    txt('粪便培养：酿酒酵母',1400,560,52,WARM,{f:SANS,w:700,a:a*seg(t,22.2,22.6)});txt('Saccharomyces',1400,650,44,GREEN,{f:MONO,w:700,a:a*seg(t,22.5,22.9)});
    cap(t,T.hit+.8,23.4,'医生让他吃一顿碳水，没碰酒，血液酒精却往上涨');cap(t,23.4,T.trace,'化验发现：他的肠道里长满了酿酒酵母');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：酵母为什么会疯长？',PAPER,215,64);
    rect(260,400,1400,420,CYAN,3,a,'rgba(127,232,255,.03)');const kill=seg(t,26,27.4),grow=seg(t,27.6,30.4);
    for(let i=0;i<26;i++){const r=rng(100+i);const x=320+r()*1280,y=440+r()*340;if(r()<0.85){const dead=(i/26)<kill;bact(x,y,a*(dead?0.18:1),dead?'rgb(90,110,100)':GREEN,r()*3);}}
    const ny=Math.floor(3+grow*30);for(let i=0;i<ny;i++){const r=rng(300+i);yeast(320+r()*1280,440+r()*340,14,a*0.95);}
    txt('正常细菌',420,860,30,GREEN,{f:SANS,w:500,a});txt('酵母',1500,860,30,WARM,{f:SANS,w:500,a});
    cap(t,T.trace+.4,27.6,'抗生素杀死了肠道里大量正常细菌');cap(t,27.7,T.reveal,'酵母趁机占领地盘，在肠子里越长越多');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('糖 → 酒精 + CO₂',W/2,430,150,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('C₆H₁₂O₆  →  2 C₂H₅OH  +  2 CO₂',W/2,600,58,GREEN,{f:MONO,w:700,a:a*seg(t,31.6,32)});
    txt('和酿啤酒是同一个反应',W/2,760,44,PAPER,{f:SANS,w:700,a:a*seg(t,32.2,32.6)});
    cap(t,T.reveal+.6,34.2,'吃下的米饭、面包、汽水，在肠道里变成糖');cap(t,34.3,T.eye,'酵母把糖发酵成酒精，直接吸收进血液');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么没人相信他？',PAPER,215,64);
    [['极其罕见','医学报道的病例很少',640,37.4],['酒精检测','只看数字，不问来源',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.eye+.4,39.9,'这种病叫“自酿酒综合征”，非常罕见');cap(t,40,T.off,'很多患者都被当成了偷偷喝酒的酒鬼');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'抗真菌药 + 少吃糖',PAPER,215,66);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    personStand(960,840,1.2,a,PAPER);gut(960,725,0.24,a,GREEN);
    cap(t,T.off+.4,T.end,'用抗真菌药、控制碳水后，他不再莫名其妙地“醉倒”');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"附身"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是肚子里的酵母在酿酒',760,560,72,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Malik 等 2019《BMJ Open Gastroenterology》· 自酿酒综合征病例报告',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过最离谱的“醉法”是什么？评论区报案',GREEN);}
}
function coverScene(){personStand(1400,900,1.6,1);gut(1400,745,0.32,1,WARM);bubbles(1400,735,55,2,1,10);bottle(1700,900,0.6,'rgba(233,243,238,.6)');line([[1620,740],[1780,920]],RED,6,true,1);
  txt('一滴没喝',520,320,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('却醉成酒驾',520,470,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('0.2%',330,780,-1,0,GREEN,64,-0.1);}
