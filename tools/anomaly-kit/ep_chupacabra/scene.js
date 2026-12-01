// CASE 079 卓柏卡布拉（1995.3 波多黎各首报：8 只羊死亡、胸口各三个穿刺孔、据称血被吸干；1995.8 Canóvanas 的 Madelyne Tolentino 目击；传称多达 150 只动物被杀；
// 名字由喜剧演员 Silverio Pérez 在电台起；兽医 David Morales 检查约 300 只受害动物，无一被吸干；Radford 2011《Tracking the Chupacabra》：描述与 1995 电影《异种》Species 的怪物 Sil 相符，她目击前看过该片；
// 美国各地“卓柏卡布拉”尸体为患疥螨（Sarcoptes scabiei）的郊狼，Barry O'Connor 2010）
const EP={caseNo:'079',name:'吸血怪兽卓柏卡布拉',sfx:{ghost:[11.6,13.4,14.8],stings:[13.4],blips:[22.2,25.8,27.2,32.2,34.6,37.4,38.6],whisper:[10,16]}};
function sheep(x,y,s,a,c=PAPER,down=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(down)ctx.rotate(0);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=3;ctx.shadowColor=c;ctx.shadowBlur=10;
  if(!down){ctx.beginPath();for(let i=0;i<8;i++){const an=i/8*6.28;ctx.moveTo(Math.cos(an)*50+14,-60+Math.sin(an)*28);ctx.arc(Math.cos(an)*50,-60+Math.sin(an)*28,14,0,6.28);}ctx.stroke();
    ctx.beginPath();ctx.ellipse(70,-72,16,12,-0.3,0,6.28);ctx.stroke();for(const dx of [-34,-14,18,38]){ctx.beginPath();ctx.moveTo(dx,-36);ctx.lineTo(dx,0);ctx.stroke();}}
  else{ctx.beginPath();for(let i=0;i<8;i++){const an=i/8*6.28;ctx.moveTo(Math.cos(an)*50+14,-26+Math.sin(an)*22);ctx.arc(Math.cos(an)*50,-26+Math.sin(an)*22,13,0,6.28);}ctx.stroke();ctx.beginPath();ctx.ellipse(72,-10,15,11,0.3,0,6.28);ctx.stroke();}
  ctx.restore();}
function eyesR(x,y,a,gap=26){if(a<=0)return;glowDot(x-gap/2,y,22,'rgba(255,40,40,.9)',a);glowDot(x+gap/2,y,22,'rgba(255,40,40,.9)',a);}
function monster(x,y,s,a,c='190,205,205'){if(a<=0)return;ctx.save();ctx.globalAlpha=clamp(a);ctx.translate(x,y);ctx.scale(s,s);ctx.filter='blur(5px)';ctx.fillStyle=`rgba(${c},0.75)`;
  ctx.beginPath();ctx.ellipse(0,-150,40,50,0,0,6.28);ctx.fill();ctx.beginPath();ctx.moveTo(-36,-110);ctx.quadraticCurveTo(-60,0,-30,60);ctx.lineTo(-40,170);ctx.lineTo(-10,170);ctx.lineTo(0,70);ctx.lineTo(10,170);ctx.lineTo(40,170);ctx.lineTo(30,60);ctx.quadraticCurveTo(60,0,36,-110);ctx.fill();
  for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(30,-110+i*30);ctx.lineTo(70,-130+i*30);ctx.lineTo(36,-92+i*30);ctx.fill();}
  ctx.filter='none';ctx.fillStyle='rgba(255,40,40,.9)';ctx.beginPath();ctx.ellipse(-16,-155,9,13,0.3,0,6.28);ctx.ellipse(16,-155,9,13,-0.3,0,6.28);ctx.fill();ctx.restore();}
function coyote(x,y,s,a,c=PAPER,bald=1){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-150,-110],[-60,-120],[60,-118],[120,-130],[150,-160],[190,-150],[215,-130],[180,-118],[150,-100],[130,-70],[100,-60],[60,-64],[-60,-60],[-120,-70],[-150,-110]],c,3.5,true,a);
  line([[150,-160],[160,-190],[172,-158]],c,3,true,a);line([[-150,-110],[-200,-60]],c,3,true,a*(bald?1:0.8));
  for(const [lx,dx] of [[-110,-10],[-80,10],[80,-6],[110,12]])line([[lx,-66],[lx+dx,0]],c,3.5,true,a);
  if(bald){for(let i=0;i<6;i++)line([[-80+i*28,-108],[-70+i*28,-94]],c,1.5,false,a*0.6);}ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'一夜之间，8 只羊被“吸干血”',PAPER,215,82,{pop:1});sub(t,.9,T.lab,'1995 年，波多黎各的吸血怪兽');
    line([[100,860],[1820,860]],CYAN,2,true,a*0.7);[[640,0],[860,1],[1080,0]].forEach(([x,d],i)=>sheep(x,860,1,a*seg(t,.4+i*.2,.8+i*.2),PAPER,d));
    eyesR(1500,560,a*(0.6+0.4*Math.sin(t*5))*seg(t,1.4,1.8));
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1995.3 · 加勒比海 · 波多黎各',PAPER,215,60);
    line([[100,860],[1820,860]],CYAN,2,true,a*0.7);for(let x=300;x<1640;x+=110)line([[x,860],[x,760]],CYAN,2,true,a*0.5*seg(t,4.7,5.1));line([[300,790],[1640,790]],CYAN,2,true,a*0.5*seg(t,4.7,5.1));
    for(let i=0;i<4;i++)sheep(560+i*260,860,0.9,a*seg(t,5.2+i*.15,5.6+i*.15),PAPER,1);
    for(let k=0;k<3;k++)circ(1340+k*16,820,4,RED,2,a*seg(t,6.6,7));
    cap(t,T.lab+.4,7.4,'农场里 8 只羊死了，胸口各有三个小孔');cap(t,7.5,T.night+.2,'人们说：它们的血，被吸得一滴不剩');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    line([[100,860],[1820,860]],'rgb(110,150,160)',2,true,a*0.6);
    for(let i=0;i<7;i++){const r=rng(70+i);const x=300+r()*1300,y=760+r()*80;line([[x-60,y+100],[x-30,y],[x,y+60],[x+30,y-20],[x+60,y+100]],'rgb(110,150,160)',2,true,a*0.6);}
    eyesR(520,620,a*flashA(t,[10.6,12.2,14.0],0.5));eyesR(1380,540,a*flashA(t,[11.0,13.8],0.4));
    monster(lerp(1560,1480,seg(t,11,15)),600,0.9,a*flashA(t,[11.6,13.4,14.8],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'8 月，卡诺瓦纳斯镇一名女子说她亲眼看见了它');cap(t,13.0,15.1,'大眼睛，背上一排尖刺，用两条腿站着','#d9e6e2');
    cap(t,15.2,T.foil,'传言说，被它弄死的家畜多达 150 只',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'外星生物？实验室逃出的怪兽？',PAPER,215,76);
    [['外星生物','乘 UFO 降落',640,16.4],['秘密实验','基因怪物出逃',1280,17.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.foil+.4,18.4,'电台主持人给它起名“卓柏卡布拉”：吸羊者');cap(t,18.5,T.hit,'恐慌从波多黎各，一路蔓延到整个美洲');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'一只都没有被吸干！',RED,215,96,{pop:1,fi:.02});
    const ca=a*seg(t,21.2,21.6);rect(480,400,520,420,CYAN,3,ca,'rgba(127,232,255,.04)');rect(640,380,200,40,CYAN,3,ca);
    for(let i=0;i<5;i++){line([[540,470+i*66],[580,500+i*66],[630,450+i*66]],GREEN,4,true,a*seg(t,21.8+i*.15,22+i*.15));line([[660,480+i*66],[940,480+i*66]],PAPER,2,false,ca*0.5);}
    txt('约 300 例',1420,540,96,GREEN,{f:MONO,a:a*seg(t,22.2,22.6),glow:'rgba(109,255,192,.6)'});txt('都是普通动物咬死的',1420,660,40,PAPER,{f:SANS,w:700,a:a*seg(t,22.5,22.9)});
    cap(t,T.hit+.8,23.4,'当地兽医检查了约 300 只“受害”动物');cap(t,23.4,T.trace,'没有一只的血被吸干，都是被普通动物咬死的');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：目击者看到的是什么？',PAPER,215,64);
    rect(300,400,620,380,CYAN,3,a,'rgba(127,232,255,.04)');txt('1995 电影《异种》',610,450,34,CYAN,{f:SANS,w:700,a});monster(610,620,0.7,a*seg(t,25.6,26),'200,215,215');
    line([[980,590],[1100,590],[1080,570]],RED,4,true,a*seg(t,26.6,27));line([[1100,590],[1080,610]],RED,4,true,a*seg(t,26.6,27));
    rect(1160,400,460,380,WARM,3,a*seg(t,26.8,27.2),'rgba(255,207,122,.04)');txt('目击描述',1390,450,34,WARM,{f:SANS,w:700,a:a*seg(t,26.8,27.2)});monster(1390,620,0.7,a*seg(t,27,27.4),'200,215,215');
    txt('几乎一模一样',W/2,840,40,RED,{f:SANS,w:700,a:a*seg(t,28,28.4)});
    cap(t,T.trace+.4,27.6,'调查者拉德福德发现：她描述的怪物');cap(t,27.7,T.reveal,'和同年电影《异种》里的外星怪物几乎一样，她看过这部片');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('疥螨',480,440,200,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    coyote(1300,640,1.6,a*seg(t,31.4,31.8),PAPER,1);
    txt('美国各地抓到的“卓柏卡布拉”：全是得了疥癣的郊狼',W/2,800,40,PAPER,{f:SANS,w:700,a:a*seg(t,32.2,32.6)});
    cap(t,T.reveal+.6,34.2,'后来美国各地抓到的“卓柏卡布拉”尸体');cap(t,34.3,T.eye,'一化验：是被疥螨啃光了毛的郊狼和野狗');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么它们像怪物？',PAPER,215,64);
    [['毛全掉光','皮肤又厚又皱，骨架凸出',640,37.4],['病得虚弱','抓不到野物，只能偷家畜',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,34,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.eye+.4,39.9,'疥螨让它们掉光毛、皮肤增厚，看着就像怪兽');cap(t,40,T.off,'病弱的郊狼抓不到野兔，只好去袭击圈里的家畜');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'没有吸血鬼，只有一只病狗',PAPER,215,66);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    coyote(960,780,1.5,a,WARM,0);
    cap(t,T.off+.4,T.end,'所谓“吸干血”：死后血液沉到身体低处，表面看不出（一种解释）');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"吸血怪兽"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是一只生病的郊狼',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Radford 2011《Tracking the Chupacabra》· 兽医 David Morales 检查记录 · O\'Connor 2010 疥螨鉴定',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你们那儿流传过什么怪兽？评论区报案',GREEN);}
}
function coverScene(){line([[1000,900],[1820,900]],CYAN,2,true,0.7);sheep(1180,900,1,1,PAPER,1);monster(1500,712,1.1,0.85);eyesR(1750,420,0.8);
  txt('一夜吸干',520,320,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('8 只羊的血？',520,470,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1995',330,780,-1,0,GREEN,64,-0.1);}
