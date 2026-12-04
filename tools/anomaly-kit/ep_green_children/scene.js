// CASE 091 伍尔皮特绿孩子：12 世纪（约斯蒂芬王在位 1135–1154）英格兰萨福克郡伍尔皮特，收割时在捕狼坑（wolf pits）边发现两个绿皮肤孩子；
// 记载：William of Newburgh（约 1189）、Ralph of Coggeshall（1220 年代）；只吃生蚕豆；男孩不久死去，女孩学会英语、后来结婚；她说家乡没有太阳、像黄昏，叫「圣马丁之地」；
// 一种解释（Paul Harris 1998）：佛兰德移民孤儿 + 营养不良的萎黄病（chlorosis, green sickness），「圣马丁之地」或指附近佛纳姆圣马丁村；至今没有公认答案
const EP={caseNo:'091',name:'伍尔皮特绿孩子',sfx:{ghost:[11.5,13.3,14.6],stings:[12.3],blips:[22.4,26,27.6,32.2,33.4,38.2,39],whisper:[10,16]}};
const GRN='#7dff6a';
function kid(x,y,s,a,c){personStand(x,y,s,a,c);}
function pit(x,y,w,a,c=CYAN){if(a<=0)return;line([[x-w,y],[x-w*0.7,y],[x-w*0.55,y+120],[x+w*0.55,y+120],[x+w*0.7,y],[x+w,y]],c,4,true,a);
  for(let k=0;k<6;k++)line([[x-w*0.75+k*w*0.3,y-6],[x-w*0.6+k*w*0.3,y+8]],WARM,3,true,a*0.6);}
function wheat(x,y,a){if(a<=0)return;for(let k=0;k<7;k++){const xx=x+k*34;line([[xx,y],[xx+6,y-90]],WARM,2.5,true,a);for(let j=0;j<4;j++){line([[xx+5,y-88+j*14],[xx-6,y-96+j*14]],WARM,2,true,a);line([[xx+6,y-88+j*14],[xx+16,y-96+j*14]],WARM,2,true,a);}}}
function bean(x,y,s,a,c=GREEN){if(a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=c;ctx.lineWidth=3;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.beginPath();ctx.ellipse(0,0,30,18,0.3,0,6.28);ctx.stroke();ctx.beginPath();ctx.moveTo(-6,-14);ctx.quadraticCurveTo(2,0,-6,14);ctx.stroke();ctx.restore();}
function scroll(x,y,a,t1,t2,c=WARM){if(a<=0)return;rect(x-200,y-130,400,260,c,3,a,'rgba(255,207,122,.05)');circ(x-200,y,12,c,3,a);circ(x+200,y,12,c,3,a);
  for(let k=0;k<4;k++)line([[x-150,y+40+k*18],[x+150-k*30,y+40+k*18]],c,1.5,false,a*0.5);
  txt(t1,x,y-70,40,PAPER,{f:SANS,w:700,a});txt(t2,x,y-10,34,c,{f:MONO,a});}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'两个绿皮肤的孩子，从地洞里爬出来',PAPER,215,80,{pop:1});sub(t,.9,T.lab,'说着一种没人听得懂的话');
    pit(960,720,320,a*seg(t,.2,.6));kid(900,700,0.8,a*seg(t,.8,1.4),GRN);kid(1020,700,0.65,a*seg(t,1,1.6),GRN);glowDot(960,600,260,'rgba(125,255,106,.18)',a*seg(t,1,2));
    stamp('未解之谜',1600,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'12 世纪 · 英格兰 · 伍尔皮特',PAPER,215,64);
    wheat(300,740,a*seg(t,4.8,5.2));wheat(1440,740,a*seg(t,4.9,5.3));line([[200,740],[1720,740]],CYAN,3,true,a);
    pit(960,740,260,a*seg(t,5.2,5.6));txt('捕狼坑',960,800,36,WARM,{f:SANS,w:700,a:a*seg(t,5.6,6)});
    personStand(560,740,0.9,a*seg(t,7.4,7.8));personStand(1340,740,0.9,a*seg(t,7.5,7.9));
    kid(910,740,0.6,a*seg(t,7.8,8.3),GRN);kid(1010,740,0.5,a*seg(t,7.9,8.4),GRN);
    cap(t,T.lab+.4,7.2,'英格兰萨福克郡的伍尔皮特村，正值收割季节');cap(t,7.3,T.night+.2,'村民在捕狼用的深坑边，发现了两个孩子');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    pit(960,780,300,a*0.6,'rgb(150,180,180)');
    kid(890,780,1.1,a,GRN);kid(1040,780,0.9,a,GRN);glowDot(960,620,300,'rgba(125,255,106,.16)',a*(0.6+0.4*Math.sin(t*5)));
    const g=flashA(t,[11.5,13.3,14.6],0.15);if(g){ghost(600,560,1.5,0.85);ghost(1320,560,1.5,0.85);}
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.5,'他们皮肤是绿色的，穿着从没见过的衣服');cap(t,12.6,15.1,'说着没人懂的语言，给什么吃的都不碰','#d9e6e2');
    cap(t,15.2,T.foil,'村里传言：他们来自地底下的另一个世界',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'他们只吃一样东西',PAPER,215,76);
    [[700,560],[800,620],[640,660],[760,700],[880,560]].forEach(([x,y],i)=>bean(x,y,1.2,a*seg(t,16.3+i*.12,16.6+i*.12)));
    txt('生蚕豆',760,820,54,GREEN,{f:SANS,w:700,a:a*seg(t,17,17.4)});
    circ(1320,580,90,'rgb(160,170,170)',3,a*seg(t,18.5,18.9));line([[1180,700],[1460,700]],'rgb(160,170,170)',3,true,a*seg(t,18.5,18.9));
    txt('没有太阳',1320,800,44,PAPER,{f:SANS,w:700,a:a*seg(t,18.7,19.1)});
    cap(t,T.foil+.4,18.4,'饿了好多天后，他们只肯吃生的蚕豆');cap(t,18.5,T.hit,'女孩后来说：她的家乡没有太阳，永远像黄昏');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'绿色，在慢慢褪掉！',RED,215,96,{pop:1,fi:.02});
    const p=seg(t,21.6,24.6);const mix=(u)=>`rgb(${lerp(125,233,u)|0},${lerp(255,225,u)|0},${lerp(106,210,u)|0})`;
    kid(620,780,1.3,a*seg(t,21.1,21.4),mix(p));
    const x0=1000,x1=1700;for(let k=0;k<30;k++){const u=k/29;ctx.save();ctx.globalAlpha=a*seg(t,22.2,22.6);ctx.fillStyle=mix(u);ctx.fillRect(x0+u*(x1-x0),560,(x1-x0)/29+1,60);ctx.restore();}
    line([[x0+p*(x1-x0),540],[x0+p*(x1-x0),640]],RED,5,true,a*seg(t,22.2,22.6));
    txt('吃上正常食物',1350,700,44,PAPER,{f:SANS,w:700,a:a*seg(t,22.6,23)});
    cap(t,T.hit+.6,23.3,'诡异的是：吃上正常食物后，绿色慢慢消失了');cap(t,23.4,T.trace,'男孩没能活下来，女孩学会了英语，后来嫁了人');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：谁记下了这件事？',PAPER,215,64);
    scroll(620,580,a*seg(t,25.3,25.7),'纽堡的威廉','约 1189 年');scroll(1300,580,a*seg(t,25.8,26.2),'科吉舍尔的拉尔夫','1220 年代');
    txt('颜色随饮食改变',960,820,52,GREEN,{f:SANS,w:700,a:a*seg(t,27.8,28.2),glow:'rgba(109,255,192,.5)'});
    cap(t,T.trace+.4,27.6,'两位中世纪编年史家，都把这件事写进了史书');cap(t,27.7,T.reveal,'“颜色随饮食改变”，成了破案的关键线索');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('萎黄病',560,440,170,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('Chlorosis · 俗称“绿色病”',560,600,44,PAPER,{f:SANS,w:700,a:a*seg(t,31.8,32.2)});
    txt('（一种解释）',560,680,36,WARM,{f:SANS,w:500,a:a*seg(t,32,32.4)});
    for(let k=0;k<7;k++){const ca=a*seg(t,32.2+k*.08,32.5+k*.08);const full=k<2;circ(1180+k*90,560,34,full?RED:'rgb(150,170,160)',3,ca,full?'rgba(255,59,59,.25)':'rgba(150,170,160,.06)');}
    txt('红细胞里的血红蛋白不够',1450,680,40,PAPER,{f:SANS,w:700,a:a*seg(t,33,33.4)});
    cap(t,T.reveal+.6,34.2,'一种解释：长期营养不良引起的贫血，古称萎黄病');cap(t,34.3,T.eye,'严重时皮肤发青发绿，吃饱吃好就能慢慢恢复');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'"圣马丁之地"在哪？',PAPER,215,64);
    circ(620,620,16,GREEN,3,a*seg(t,37.3,37.6),GREEN);txt('伍尔皮特',620,700,40,PAPER,{f:SANS,w:700,a:a*seg(t,37.4,37.8)});
    circ(1300,560,16,WARM,3,a*seg(t,38.2,38.5),WARM);txt('佛纳姆圣马丁村',1300,640,40,WARM,{f:SANS,w:700,a:a*seg(t,38.3,38.7)});
    const q=seg(t,38.6,39.6);line([[620,620],[lerp(620,1300,q),lerp(620,560,q)]],CYAN,3,true,a);
    txt('佛兰德移民聚居过的地方',1300,720,34,DIM,{f:SANS,w:500,a:a*seg(t,39,39.4)});
    cap(t,T.eye+.4,39.9,'学者 Paul Harris 推测：他们可能是佛兰德移民的孤儿');cap(t,40,T.off,'“圣马丁之地”，或许就是附近的佛纳姆圣马丁村');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'吃饱了，"外星人"就变回了孩子',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    kid(900,820,1.0,a,PAPER);kid(1020,820,0.85,a,PAPER);wheat(380,840,a);wheat(1340,840,a);
    cap(t,T.off+.4,T.end,'不过史料太少，这个故事至今没有公认的答案');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"地底来的绿孩子"',760,400,96,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('可能只是饿坏了的迷路孩子',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：纽堡的威廉《英格兰史》· 科吉舍尔的拉尔夫《英格兰编年史》· Paul Harris 1998（一种解释）',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你还听过哪些离奇的历史悬案？评论区报案',GREEN);}
}
function coverScene(){pit(1380,860,300,1);kid(1320,840,1.3,1,GRN);kid(1480,840,1.05,1,GRN);glowDot(1400,640,340,'rgba(125,255,106,.2)',1);
  txt('地洞里爬出',560,330,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('绿皮肤孩子',560,480,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('12世纪',420,760,-1,0,GREEN,64,-0.1);}
