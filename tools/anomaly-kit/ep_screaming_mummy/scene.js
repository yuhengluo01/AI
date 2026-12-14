// CASE 115 尖叫的木乃伊：1935 年大都会艺术博物馆考古队在埃及代尔拜赫里、哈特谢普苏特女王的建筑师 Senmut 墓下方的家族墓中发现，约 3500 年前（新王国）。
// 2024 年 Sahar Saleem & Zahi Hawass《Frontiers in Medicine》CT：约 48 岁、身高约 1.54 米、轻度关节炎；用杜松和乳香树脂防腐，假发用海枣纤维、指甲花染色；内脏未取出。
// 一种解释：尸体痉挛（死亡瞬间肌肉立刻僵硬）；也有学者认为是死后下巴松脱、未被绑紧或腐败所致，不一定代表痛苦。
const EP={caseNo:'115',name:'尖叫的木乃伊',sfx:{ghost:[11.3,12.8,14.5],stings:[11.3,12.8,14.5],blips:[25.6,26.4,27.2,28,32.2,32.8,33.4,37.6,38.4,39.2],whisper:[9.6,16]}};
// 木乃伊头部：mouth 0..1 张嘴程度
function mummyHead(x,y,s,a,mouth=1,c=PAPER,eyes=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4/s*1.2;ctx.shadowColor=c;ctx.shadowBlur=14;
  ctx.beginPath();ctx.ellipse(0,0,120,160,0,0,6.28);ctx.fillStyle='rgba(30,40,40,.35)';ctx.fill();ctx.stroke();
  ctx.lineWidth=2;ctx.globalAlpha*=0.45;for(let i=-6;i<=6;i++){ctx.beginPath();ctx.moveTo(-118,i*24-10);ctx.quadraticCurveTo(0,i*24+10*Math.sin(i),118,i*24+12);ctx.stroke();}
  ctx.restore();
  line([[-62,-40],[-26,-34]],c,4,true,a);line([[26,-34],[62,-40]],c,4,true,a);
  if(eyes>0){ctx.save();ctx.globalAlpha*=a*eyes;ctx.fillStyle=RED;ctx.shadowColor=RED;ctx.shadowBlur=16;ctx.beginPath();ctx.arc(-44,-30,6,0,6.28);ctx.arc(44,-30,6,0,6.28);ctx.fill();ctx.restore();}
  line([[0,-20],[-8,26],[8,28]],c,3,true,a*0.8);
  ctx.save();ctx.globalAlpha*=a;ctx.beginPath();ctx.ellipse(0,82,22+18*mouth,8+44*mouth,0,0,6.28);ctx.fillStyle='rgba(0,0,0,.85)';ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.stroke();ctx.restore();
  ctx.restore();}
function coffinV(x,y,s,a,c=CYAN){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-150,-300],[150,-300],[190,-120],[150,320],[-150,320],[-190,-120],[-150,-300]],c,4,true,a);line([[-150,-300],[0,-340],[150,-300]],c,2,true,a*0.5);ctx.restore();}
function ct(x,y,r,t,a,c=GREEN){if(a<=0)return;circ(x,y,r,c,6,a,'rgba(109,255,192,.04)');circ(x,y,r*0.62,c,2,a*0.6);
  const yy=y-r*0.5+((t*0.7)%1)*r;line([[x-r*0.6,yy],[x+r*0.6,yy]],GREEN,3,true,a*0.8);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'木乃伊在尖叫',PAPER,215,104,{pop:1});sub(t,.9,T.lab,'3500 年来，她的嘴一直张着');
    mummyHead(960,640,1.15,a*seg(t,.3,.9),lerp(0.3,1,seg(t,1.2,2.4)),PAPER,flashA(t,[2,2.9,3.6],0.12));
    ghost(1500,640,1.1,a*flashA(t,[1.7,3.1],0.14));stamp('未解之谜',1600,880,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1935 年 · 埃及 · 代尔拜赫里',PAPER,215,62);
    coffinV(560,640,0.85,a*seg(t,4.9,5.4));mummyHead(560,540,0.55,a*seg(t,5.4,6)*0.6,0.9,'rgb(170,180,175)');
    [['考古队打开一座家族墓',PAPER],['墓主人：女王建筑师的家人',CYAN],['棺里是一位女性',WARM]].forEach(([s,c],i)=>txt(s,1340,480+i*100,46,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'美国大都会博物馆的考古队，在一座古墓下面发现了她');cap(t,7.5,T.night+.2,'墓旁就是哈特谢普苏特女王的建筑师 Senmut 的墓');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    const op=seg(t,10.4,11.6);coffinV(960,640,1,a*(1-op*0.7));mummyHead(960,600,lerp(0.6,1.25,op),a*op,1,'rgb(200,205,200)',flashA(t,[11.3,12.8,14.5],0.16));
    glowDot(960,600,380,'rgba(255,207,122,.07)',a*op);
    if(flashA(t,[11.3,12.8,14.5],0.16)){ghost(380,600,1.8,0.95);ghost(1560,620,1.3,0.6);}
    cap(t,T.night+.3,12.1,'棺盖掀开的那一刻……');cap(t,12.2,14.2,'她的嘴张得极大，仿佛死前在拼命尖叫','#d9e6e2');
    cap(t,14.3,T.foil,'人们从此叫她：「尖叫的女人」',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'2024 年，她被送进了 CT',PAPER,215,68);
    ct(620,620,300,t,a);mummyHead(620,620,0.9,a,1,PAPER);
    [['数字化"解剖"',PAPER],['不用拆开裹布',CYAN],['一层层看清身体',WARM]].forEach(([s,c],i)=>txt(s,1180,480+i*120,46,c,{f:SANS,w:700,al:'left',a:a*seg(t,17+i*.7,17.4+i*.7)}));
    cap(t,T.foil+.4,18.4,'开罗大学的放射科医生 Sahar Saleem 给她做了 CT');cap(t,18.5,T.hit,'扫描结果，让人更想不通了');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'她被精心防腐过！',RED,215,96,{pop:1,fi:.02});
    [['杜松树脂',560],['乳香树脂',1360]].forEach(([s,x],i)=>{const ca=a*seg(t,21.2+i*.4,21.6+i*.4);circ(x,580,130,i?WARM:GREEN,4,ca,'rgba(109,255,192,.05)');txt(s,x,580,48,i?WARM:GREEN,{f:SANS,w:700,a:ca});txt('昂贵的进口香料',x,760,32,DIM,{f:SANS,w:500,a:ca});});
    cap(t,T.hit+.6,23,'防腐用的是从远方进口的昂贵树脂');cap(t,23.1,T.trace,'这么讲究的防腐，为什么没人把她的嘴合上？',RED);}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'CT 档案',PAPER,215,64);
    mummyHead(520,620,0.95,a,1,CYAN);
    [['年龄','约 48 岁',GREEN],['身高','约 1.54 米',CYAN],['骨骼','轻度关节炎',WARM],['假发','指甲花染色',PAPER]].forEach(([k,v,c],i)=>{const ca=a*seg(t,25.5+i*.8,25.9+i*.8);txt(k,1000,420+i*110,40,DIM,{f:SANS,w:500,al:'left',a:ca});txt(v,1180,420+i*110,50,c,{f:SANS,w:700,al:'left',a:ca});line([[860,420+i*110],[980,420+i*110]],c,2,true,ca*0.6);});
    cap(t,T.trace+.4,27.6,'她死时约 48 岁，身高约 1.54 米，有轻度关节炎');cap(t,27.7,T.reveal,'奇怪的是，她的内脏也没有被取出');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('尸体痉挛',560,420,150,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('（一种解释）',560,560,40,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    const R=[['正常死亡','肌肉先松弛 → 数小时后僵硬',CYAN,440],['尸体痉挛','死亡瞬间 → 立刻僵住',RED,620]];
    R.forEach(([k,v,c,y],i)=>{const ca=a*seg(t,32+i*.8,32.4+i*.8);txt(k,1100,y,48,c,{f:SANS,w:900,al:'left',a:ca});txt(v,1100,y+70,34,PAPER,{f:SANS,w:500,al:'left',a:ca});});
    cap(t,T.reveal+.6,33.9,'Saleem 认为：她可能死于剧痛，肌肉在死亡瞬间就僵住了');cap(t,34,T.eye,'表情被"冻"在最后一刻，3500 年都没变');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'也有学者不同意',PAPER,215,64);
    [['下巴自然松脱','（一种说法）',440,37.4,CYAN],['没被绷带绑紧','（一种说法）',960,38.2,WARM],['腐败让脸变形','（一种说法）',1480,39,PAPER]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,42,c,{a:ca});txt(s,x,570,32,PAPER,{f:SANS,w:700,a:ca});});
    txt('张嘴不一定等于"死前在尖叫"',W/2,740,34,DIM,{f:SANS,w:500,a:a*seg(t,39.6,40)});
    cap(t,T.eye+.4,39.9,'人死后下巴会自然垂下，没绑紧就会一直张着');cap(t,40,T.off,'她真正的死因，CT 也没能确定');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'她只是一位 3500 年前的女性',PAPER,215,70);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    mummyHead(960,620,0.9,a,0.8,WARM);
    cap(t,T.off+.4,T.end,'如今她安静地躺在开罗的埃及博物馆里');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"尖叫"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是肌肉的最后一刻',760,560,92,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Saleem & Hawass 2024《Frontiers in Medicine》· 尸体痉挛为一种解释，死因至今未定',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你见过最邪门的文物？评论区报案',GREEN);}
}
function coverScene(){coffinV(1420,620,0.95,0.5);mummyHead(1420,600,1.25,1,1,'rgb(215,220,215)',1);ghost(1800,640,1,0.5);
  txt('木乃伊张嘴尖叫',560,330,100,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('3500 年没合上',560,490,100,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('CT',420,740,-1,0,GREEN,90,-0.1);}
