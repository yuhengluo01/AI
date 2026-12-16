// CASE 126 鼠王：多只老鼠尾巴缠黏成一团。最早记载 1564 年；最大的木乃伊化标本 32 只，1828 年在德国布赫海姆一户磨坊主的壁炉里发现，藏于阿尔滕堡 Mauritianum 博物馆。多数为黑家鼠。
// Miljutin 2007：2005 年前可信记录 58 起，只有 6 个保存在博物馆。2021 年南爱沙尼亚发现 13 只活的幼年黑家鼠，尾巴被黏土、禽粪、稻草和羽毛的黏稠混合物粘在一起，后送往塔尔图大学自然历史博物馆（据 National Geographic）。
// 解释：寒冷时挤在狭窄窝里抱团取暖，柔软的尾巴缠在一起，再被黏物粘住或冻住。成因仍有争议，部分旧标本可能是伪造。
const EP={caseNo:'126',name:'鼠王',sfx:{ghost:[11.3,12.8,14.2,15.2],stings:[12.8,15.2],blips:[17.2,17.8,18.4,19,25.8,26.4,27,32.2,32.8,33.4,38.4,39],whisper:[9.6,16.2]}};
// 一只老鼠（线稿），(x,y) 身体中心，朝向 ang（尾巴指向圆心）
function rat(x,y,ang,s,a,c=PAPER,tail=null){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);
  ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=3;ctx.shadowColor=c;ctx.shadowBlur=10;
  ctx.beginPath();ctx.ellipse(0,0,46,22,0,0,6.28);ctx.stroke();ctx.beginPath();ctx.moveTo(40,-12);ctx.lineTo(78,0);ctx.lineTo(40,12);ctx.stroke();
  ctx.beginPath();ctx.arc(46,-20,8,0,6.28);ctx.stroke();ctx.fillStyle=RED;ctx.beginPath();ctx.arc(60,-5,3,0,6.28);ctx.fill();ctx.restore();}
// 鼠王：n 只老鼠围一圈，尾巴伸进中心缠成结
function ratKing(cx,cy,n,R,s,a,t,c=PAPER,knot=1,wig=0){if(a<=0)return;
  for(let i=0;i<n;i++){const an=i/n*6.2832+0.1*Math.sin(t*3+i)*wig;const x=cx+Math.cos(an)*R,y=cy+Math.sin(an)*R*0.7;
    const tx=cx+Math.cos(an)*(R-50*s),ty=cy+Math.sin(an)*(R-50*s)*0.7;
    const k=knot;const mx=cx+Math.cos(an+1.4)*R*0.35*k,my=cy+Math.sin(an+1.4)*R*0.25*k;
    ctx.save();ctx.globalAlpha*=a*0.8;ctx.strokeStyle=CYAN;ctx.lineWidth=2;ctx.shadowColor=CYAN;ctx.shadowBlur=8;ctx.beginPath();ctx.moveTo(tx,ty);ctx.quadraticCurveTo(mx,my,cx+Math.cos(an+2.6)*18*k,cy+Math.sin(an+2.6)*14*k);ctx.stroke();ctx.restore();
    rat(x,y,an,s,a,c);}
  glowDot(cx,cy,60*knot,'rgba(127,232,255,.35)',a);}
function eyes(a,t){if(a<=0)return;const r=rng(21);for(let i=0;i<26;i++){const x=150+r()*1620,y=300+r()*520;const bl=Math.sin(t*2+i*1.7)>-0.7?1:0;ctx.save();ctx.globalAlpha=a*bl*(0.5+0.5*r());ctx.fillStyle=RED;ctx.shadowColor=RED;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(x,y,4,0,6.28);ctx.arc(x+16,y,4,0,6.28);ctx.fill();ctx.restore();}}
function fireplace(x,y,a,c=CYAN){line([[x-260,y],[x-260,y-360],[x+260,y-360],[x+260,y]],c,4,true,a);line([[x-320,y-360],[x+320,y-360]],c,5,true,a);line([[x-180,y],[x-180,y-220],[x+180,y-220],[x+180,y]],c,3,true,a*0.7);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'壁炉里的「鼠王」',PAPER,215,100,{pop:1});sub(t,.9,T.lab,'32 只老鼠，尾巴死死缠在一起，谁也逃不掉',GREEN,310);
    ratKing(W/2,660,12,230,1,a*seg(t,.3,.9),t,PAPER,1,1);ghost(1560,620,1.1,a*flashA(t,[1.8,2.7,3.6],0.15));stamp('未解之谜',1600,920,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'德国 · 1828 年',PAPER,215,64);fireplace(560,840,a*seg(t,4.8,5.3));ratKing(560,740,8,110,0.55,a*seg(t,5.3,5.8),t);
    [['一户磨坊主拆开壁炉',PAPER],['里面是 32 只老鼠',WARM],['尾巴全缠在一起',RED]].forEach(([s,c],i)=>txt(s,1360,480+i*100,48,c,{f:SANS,w:700,a:a*seg(t,5.8+i*.6,6.2+i*.6)}));
    cap(t,T.lab+.4,7.4,'它如今是阿尔滕堡博物馆里最出名的标本');cap(t,7.5,T.night+.2,'欧洲人叫它「鼠王」，把它当作瘟疫的凶兆');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    roomBox(160,1760,330,860,a*0.6);eyes(a*seg(t,10.4,11),t);
    if(flashA(t,[11.3,12.8,14.2,15.2],0.16)){ratKing(W/2,620,12,230,1,0.9,t,RED,1,3);ghost(1450,600,1.3,0.7);}
    cap(t,T.night+.3,12.1,'深夜，墙里传来密密麻麻的抓挠声');cap(t,12.2,14.4,'黑暗里，一双双红眼睛亮了起来……','#d9e6e2');
    cap(t,14.5,T.foil,'传说鼠王坐在尾巴织成的"王座"上，号令群鼠',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'它真的存在吗？',PAPER,215,76);
    [['1564','最早的记载'],['58','2005 年前的可信记录（Miljutin 2007）'],['6','保存在博物馆里的标本']].forEach(([n,s],i)=>{const ca=a*seg(t,16.5+i*.6,16.9+i*.6);txt(n,620,450+i*130,84,GREEN,{f:MONO,a:ca,al:'right'});txt(s,680,450+i*130,44,PAPER,{f:SANS,w:700,a:ca,al:'left'});});
    cap(t,T.foil+.4,18.4,'几百年来，记录少得可怜');cap(t,18.5,T.hit,'很多人怀疑：它们是不是人为伪造的？');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'2021 年，抓到一个活的！',RED,215,100,{pop:1,fi:.02});
    ratKing(760,620,13,220,0.9,a,t,PAPER,1,4);txt('13 只',1420,560,150,RED,{f:MONO,a,glow:'rgba(255,60,60,.7)',blur:40});txt('全都还活着',1420,700,52,PAPER,{f:SANS,w:700,a:a*seg(t,21.8,22.2)});
    cap(t,T.hit+.6,23,'爱沙尼亚南部，13 只年幼的黑家鼠尾巴连在一起');cap(t,23.1,T.trace,'科学家赶到时，它们还活着');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：尾巴为什么分不开？',PAPER,215,64);
    circ(700,620,230,GREEN,3,a*seg(t,25.4,25.8));line([[862,782],[980,900]],GREEN,8,true,a*seg(t,25.4,25.8));
    for(let i=0;i<6;i++){const y=520+i*40;line([[520,y],[620,y+20*Math.sin(i)],[780,y-10],[880,y+15]],CYAN,3,true,a*seg(t,25.8,26.3));}
    for(let i=0;i<9;i++)circ(560+(i*53)%300,560+(i*37)%140,10+(i%3)*5,WARM,2,a*seg(t,26.6,27),'rgba(255,207,122,.35)');
    [['黏土',WARM],['禽粪',WARM],['稻草',WARM],['羽毛',WARM]].forEach(([s,c],i)=>txt(s,1300+(i%2)*240,520+Math.floor(i/2)*110,56,c,{f:SANS,w:700,a:a*seg(t,26.8+i*.3,27.1+i*.3)}));
    cap(t,T.trace+.4,27.6,'放大一看，尾巴上糊满了黏糊糊的东西');cap(t,27.7,T.reveal,'它们不是打了结，而是被"粘"住了');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('抱团 + 黏住',W/2,330,130,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    const b=a*seg(t,31.6,32);
    [['① 天冷','挤进狭窄的窝取暖'],['② 尾巴','又长又软，互相缠绕'],['③ 黏物/冰冻','把尾巴固定住']].forEach(([h,s],i)=>{const x=420+i*540,ca=b*seg(t,31.8+i*.5,32.1+i*.5);rect(x-230,480,460,240,i==2?RED:CYAN,3,ca,'rgba(127,232,255,.04)');txt(h,x,550,50,i==2?RED:CYAN,{f:SANS,w:900,a:ca});txt(s,x,640,36,PAPER,{f:SANS,w:500,a:ca});});
    txt('（一种解释）',W/2,790,34,PAPER,{f:SANS,w:700,a:b*seg(t,33,33.4)});
    cap(t,T.reveal+.6,33.9,'天冷时，老鼠挤成一团，尾巴绕来绕去');cap(t,34,T.eye,'一旦被黏物粘住或冻住，就再也挣不开');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么几乎都是黑家鼠？',PAPER,215,64);
    rat(620,620,0,2.4,a);line([[510,620],[420,600],[330,650],[240,610],[160,640]],CYAN,4,true,a*seg(t,37.5,38));
    txt('尾巴比身体还长',1360,520,52,CYAN,{f:SANS,w:700,a:a*seg(t,37.8,38.2)});txt('又细又柔软',1360,620,52,CYAN,{f:SANS,w:700,a:a*seg(t,38.3,38.7)});txt('常出现在寒冷的冬天',1360,720,52,WARM,{f:SANS,w:700,a:a*seg(t,38.8,39.2)});
    cap(t,T.eye+.4,39.9,'记录大多出现在黑家鼠分布、冬天又冷的地区');cap(t,40,T.off,'越挣扎，缠得越紧');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'没有魔王，只有一窝倒霉的老鼠',PAPER,215,68);glowDot(W/2,640,600,'rgba(255,200,120,.25)',a);
    for(let i=0;i<5;i++){const an=i*1.26;rat(W/2+Math.cos(an)*(220+seg(t,42.3,43.5)*260),640+Math.sin(an)*160,an+3.14,1,a,WARM);}
    cap(t,T.off+.4,T.end,'鼠王极其罕见，成因仍有争议，旧标本也可能有伪造');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"魔王"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是一窝被粘住的老鼠',760,560,88,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Miljutin 2007 · National Geographic 2021 · 阿尔滕堡 Mauritianum 博物馆 · 成因仍有争议',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你家墙里听到过怪声吗？评论区报案',GREEN);}
}
function coverScene(){ratKing(1380,640,12,250,1,1,2,PAPER,1,1);
  txt('32只老鼠',540,330,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('尾巴缠成一个"王"',540,490,92,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1828',420,720,-1,0,GREEN,80,-0.1);}
