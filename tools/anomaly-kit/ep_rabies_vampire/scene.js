// CASE 102 吸血鬼与狂犬病：1720 年代塞尔维亚（Plogojowitz 1725、Arnold Paole）等地吸血鬼恐慌，奥地利官员报告传遍欧洲；
// Gómez-Alonso 1998《Neurology》：狂犬病的失眠躁动、咬人、光/水/镜子反光引发痉挛、经咬伤传播、男性约为女性 7 倍，与吸血鬼特征吻合；1721–1728 匈牙利狂犬病大流行（一种解释）
// 发病后几乎 100% 致死；1885 年巴斯德首次给人接种狂犬病疫苗
const EP={caseNo:'102',name:'吸血鬼咬人事件',sfx:{ghost:[11.0,12.9,14.5],stings:[11.8,14.0],blips:[22.6,26.4,27.2,28,28.8,32.2,33.6,38,38.8,39.6],whisper:[9.4,16]}};
function coffin(x,y,s,a,c=CYAN,open=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);line([[-60,-170],[60,-170],[90,-100],[60,170],[-60,170],[-90,-100],[-60,-170]],c,4,true,a);
  line([[0,-120],[0,0]],c,3,true,a*(1-open));line([[-34,-80],[34,-80]],c,3,true,a*(1-open));ctx.restore();}
function bat(x,y,s,a,c='170,185,185'){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=clamp(a);ctx.fillStyle=`rgba(${c},.85)`;ctx.filter='blur(2px)';
  ctx.beginPath();ctx.moveTo(0,-10);ctx.quadraticCurveTo(-40,-50,-90,-20);ctx.quadraticCurveTo(-70,-10,-66,10);ctx.quadraticCurveTo(-46,-4,-30,14);ctx.quadraticCurveTo(-16,0,0,16);
  ctx.quadraticCurveTo(16,0,30,14);ctx.quadraticCurveTo(46,-4,66,10);ctx.quadraticCurveTo(70,-10,90,-20);ctx.quadraticCurveTo(40,-50,0,-10);ctx.fill();ctx.filter='none';
  ctx.fillStyle='rgba(255,40,40,.9)';ctx.beginPath();ctx.arc(-5,-4,2.5,0,6.28);ctx.arc(5,-4,2.5,0,6.28);ctx.fill();ctx.restore();}
function virus(x,y,s,a,c=RED,t=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(-0.3+Math.sin(t)*0.05);
  ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=16;ctx.beginPath();ctx.moveTo(-120,-40);ctx.lineTo(80,-40);ctx.arc(80,0,40,-1.5708,1.5708);ctx.lineTo(-120,40);ctx.closePath();ctx.stroke();
  ctx.lineWidth=2.5;for(let i=0;i<9;i++){const xx=-110+i*24;ctx.beginPath();ctx.moveTo(xx,-40);ctx.lineTo(xx,-58);ctx.moveTo(xx,40);ctx.lineTo(xx,58);ctx.stroke();}
  for(let k=0;k<5;k++){const an=-1.2+k*0.6;ctx.beginPath();ctx.moveTo(80+Math.cos(an)*40,Math.sin(an)*40);ctx.lineTo(80+Math.cos(an)*58,Math.sin(an)*58);ctx.stroke();}
  ctx.globalAlpha*=0.5;for(let i=0;i<6;i++){ctx.beginPath();ctx.ellipse(-100+i*32,0,10,24,0,0,6.28);ctx.stroke();}ctx.restore();}
function village(x0,y,a,c){for(let i=0;i<4;i++){const x=x0+i*170,h=110+(i%2)*40;line([[x,y],[x,y-h],[x+60,y-h-60],[x+120,y-h],[x+120,y],[x,y]],c,3,true,a);rect(x+40,y-h+30,40,40,c,2,a,t_lit(i));}}
function t_lit(i){return null;}
function syringe(x,y,s,a,c=WARM){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);rect(-120,-30,220,60,c,4,a,'rgba(255,207,122,.12)');line([[100,0],[200,0]],c,3,true,a);line([[-120,0],[-190,0]],c,4,true,a);line([[-190,-34],[-190,34]],c,4,true,a);for(let i=0;i<4;i++)line([[-80+i*45,-30],[-80+i*45,-12]],c,2,false,a);ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'吸血鬼，真的咬过人？',PAPER,215,88,{pop:1});sub(t,.9,T.lab,'1720 年代，东欧村庄陷入恐慌');
    coffin(960,660,1.3,a*seg(t,.3,.8),CYAN,seg(t,1.6,2));ghost(960+Math.sin(t*9)*5,640,1.5,a*seg(t,1.8,2.4)*0.5*(0.6+0.4*Math.sin(t*13)));
    for(let i=0;i<3;i++)bat(560+i*400+Math.sin(t*3+i)*30,440+Math.cos(t*2.4+i)*20,0.8,a*seg(t,2.2+i*.2,2.6+i*.2));
    stamp('吸血鬼',1600,880,2.8,t,RED,62,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'东欧 · 塞尔维亚 · 1720 年代',PAPER,215,64);
    village(240,800,a*seg(t,4.7,5.2),CYAN);line([[200,800],[960,800]],CYAN,2,false,a*0.5);
    [['村里接连有人死去',PAPER],['村民说：死人回来了',WARM],['奥地利官员亲自调查',RED]].forEach(([s,c],i)=>txt(s,1420,500+i*90,44,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.3,'1720 年代，塞尔维亚一带接连传出“吸血鬼”');cap(t,7.4,T.night+.2,'官方调查报告一出，“吸血鬼”传遍了欧洲');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    rect(760,360,400,460,gr,4,a*0.8);line([[960,360],[960,820]],gr,3,true,a*0.8);line([[760,590],[1160,590]],gr,3,true,a*0.8);
    const sil=seg(t,12.2,13.4)*(1-seg(t,14.8,15.2));ghost(1000,620,1.4,a*sil*0.55*(0.6+0.4*Math.sin(t*17)));
    for(let i=0;i<5;i++)bat(300+i*330+Math.sin(t*4+i)*40,380+Math.sin(t*3.3+i*2)*60,0.7,a*0.6*seg(t,10.6,11.2));
    if(flashA(t,[11.0,12.9,14.5],0.15)){ghost(1440,600,2.0,0.9);ghost(460,620,1.4,0.6);}
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.2,'传说它们夜里游荡，彻夜不睡');cap(t,12.3,14.1,'怕光、怕镜子，还会扑上来咬人','#d9e6e2');
    cap(t,14.2,T.foil,'被咬的人，很快也会变成它们',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'吸血鬼特征清单',PAPER,215,72);
    ['夜里游荡、不睡觉','怕光、怕镜子','发狂、咬人','被咬就会被“传染”'].forEach((s,i)=>{const ca=a*seg(t,16.3+i*.45,16.7+i*.45);rect(620,370+i*110,46,46,GREEN,3,ca);if(t>16.6+i*.45)line([[630,395+i*110],[642,408+i*110],[660,380+i*110]],GREEN,4,true,ca);txt(s,700,393+i*110,46,PAPER,{f:SANS,w:700,al:'left',a:ca});});
    cap(t,T.foil+.4,18.4,'这份清单，几百年来一直让人发毛');cap(t,18.5,T.hit,'直到一位神经科医生发现：它像极了一种病');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'这是狂犬病！',RED,215,110,{pop:1,fi:.02});
    virus(640,620,1.6,a*seg(t,21.05,21.3),RED,t);txt('RABIES',640,820,64,RED,{f:MONO,a:a*seg(t,21.8,22.1),glow:'rgba(255,60,60,.6)'});
    txt('1998《Neurology》',1420,520,48,GREEN,{f:MONO,a:a*seg(t,22.4,22.8)});txt('戈麦斯-阿隆索',1420,610,48,PAPER,{f:SANS,w:900,a:a*seg(t,22.8,23.2)});txt('（一种解释）',1420,690,34,DIM,{f:SANS,w:500,a:a*seg(t,23.4,23.8)});
    cap(t,T.hit+.6,23.2,'1998 年，西班牙神经科医生在《神经病学》发文');cap(t,23.3,T.trace,'吸血鬼传说，很可能源自狂犬病（一种解释）');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'对照：症状一一吻合',PAPER,215,64);
    txt('吸血鬼',560,350,48,DIM,{a:a*seg(t,25.3,25.6)});txt('狂犬病',1360,350,48,RED,{a:a*seg(t,25.3,25.6)});
    [['夜里游荡','失眠、极度躁动'],['怕光、怕镜子','光、水、反光引发痉挛'],['咬人','狂躁型患者会攻击、咬人'],['被咬会传染','病毒在唾液里，靠咬伤传播']].forEach(([l,r],i)=>{const ca=a*seg(t,26.2+i*.8,26.5+i*.8);const y=450+i*100;
      txt(l,560,y,42,PAPER,{f:SANS,w:700,a:ca});line([[790,y],[1060,y]],GREEN,3,true,ca);line([[1040,y-12],[1060,y],[1040,y+12]],GREEN,3,true,ca);txt(r,1360,y,40,WARM,{f:SANS,w:700,a:ca});});
    cap(t,T.trace+.4,27.4,'失眠躁动，光线和水甚至会引发喉咙痉挛');cap(t,27.5,T.reveal,'而病毒藏在唾液里，正是靠咬伤传播');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('7×',540,430,230,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('男性患者约是女性的 7 倍',540,610,46,PAPER,{a:a*seg(t,31.6,32)});txt('传说里的吸血鬼也多是男人',540,690,36,DIM,{f:SANS,w:500,a:a*seg(t,32,32.4)});
    const ta=a*seg(t,32.6,33);line([[1100,620],[1800,620]],CYAN,3,true,ta);for(const [yr,x] of [[1720,1100],[1730,1450],[1740,1800]]){line([[x,605],[x,635]],CYAN,3,true,ta);txt(String(yr),x,670,30,CYAN,{f:MONO,a:ta});}
    rect(1135,560,245,40,RED,3,a*seg(t,33.4,33.8),'rgba(255,59,59,.3)');txt('匈牙利狂犬病大流行',1258,520,32,RED,{f:SANS,w:700,a:a*seg(t,33.6,34)});
    rect(1170,710,500,34,WARM,3,a*seg(t,34.2,34.6),'rgba(255,207,122,.25)');txt('吸血鬼恐慌',1420,780,32,WARM,{f:SANS,w:700,a:a*seg(t,34.4,34.8)});
    cap(t,T.reveal+.6,33.9,'狂犬病男性患者约是女性的 7 倍');cap(t,34,T.eye,'而 1721–1728 年，匈牙利正闹狂犬病大流行');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么像“不死的怪物”？',PAPER,215,64);
    [['蝙蝠 · 狼 · 狗','吸血鬼会变的动物',440,37.4,CYAN],['都能传狂犬病','正是传播者',960,38.2,RED],['发病几乎必死','只能归咎于怪物',1480,39,WARM]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,48,c,{a:ca});txt(s,x,570,30,PAPER,{f:SANS,w:700,a:ca});});
    bat(960,760,0.9,a*seg(t,39.4,39.8));
    cap(t,T.eye+.4,39.9,'传说里吸血鬼会变的动物，恰好都能传狂犬病');cap(t,40,T.off,'一旦发病几乎必死，人们只能怪罪于怪物');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'疫苗，打败了“吸血鬼”',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    syringe(760,620,1.5,a);txt('1885',1380,580,110,WARM,{f:MONO,a,glow:'rgba(255,207,122,.6)'});txt('巴斯德',1380,700,46,PAPER,{f:SANS,w:700,a});
    cap(t,T.off+.4,T.end,'1885 年巴斯德首次用疫苗救人；被咬后及时打针就能预防');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"吸血鬼"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('可能是一种病毒',760,560,96,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Gómez-Alonso 1998《Neurology》· 1720 年代塞尔维亚吸血鬼调查报告 · 巴斯德 1885',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'被动物咬伤记得打疫苗！你最怕哪种怪物？评论区报案',GREEN);}
}
function coverScene(){coffin(1280,620,1.2,1,CYAN,1);ghost(1290,600,1.4,0.45);virus(1600,800,0.9,1,RED,0);bat(1560,380,1,1);bat(1100,330,0.7,0.8);
  txt('吸血鬼真的咬过人？',580,330,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('真凶是一种病毒',580,490,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('7×',400,780,-1,0,GREEN,90,-0.1);}
