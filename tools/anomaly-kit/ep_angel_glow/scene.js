// CASE 071 天使之光（1862.4.6–7 美国田纳西夏伊洛战役，两天伤亡超过 2.3 万；伤兵在泥地冷雨中躺了两天两夜，部分伤口夜里发出蓝绿微光，据说这些人存活率更高；
// 2001 年马里兰高中生 Bill Martin（17）与 Jon Curtis（18），Bill 的母亲 Phyllis Martin 为美国农业部 ARS 微生物学家，研究发光光杆菌 Photorhabdus luminescens；
// 该菌共生于土壤线虫，进入昆虫后发光并分泌抗生素杀灭竞争菌；正常 37℃ 体温下难以存活，伤兵失温为其创造条件（一种解释）；两人获 2001 Intel ISEF 团队一等奖）
const EP={caseNo:'071',name:'天使之光',sfx:{ghost:[11.6,13.0,14.6],stings:[13.0],blips:[22.2,25.6,26.8,28.0,32.0,34.4,37.4,38.6],whisper:[10,16]}};
const GLOW='rgba(120,255,220,1)';
function rain(t,a,n=80){if(a<=0)return;const r=rng(21);ctx.save();ctx.globalAlpha=a*0.35;ctx.strokeStyle='rgb(150,190,200)';ctx.lineWidth=1.5;for(let i=0;i<n;i++){const x=r()*W,sp=600+r()*300,y=((r()*H+t*sp)%(H+100))-50;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-8,y+34);ctx.stroke();}ctx.restore();}
function ground(a,y=860,c='rgb(110,150,160)'){if(a<=0)return;const pts=[];for(let x=100;x<=1820;x+=40)pts.push([x,y+Math.sin(x*0.013)*10]);line(pts,c,3,true,a);}
function soldier(x,y,s,a,c,gl=0,t=0){personLie(x,y,s,a,c);if(gl>0){const f=0.75+0.25*Math.sin(t*3+x);glowDot(x+10*s,y-6*s,150*s,'rgba(120,255,220,.75)',a*gl*f);circ(x+10*s,y-6*s,10*s,null,0,a*gl*f,GLOW);}}
function cap_(x,y,s,a,c=PAPER){line([[x-28*s,y],[x+28*s,y],[x+20*s,y-22*s],[x-20*s,y-22*s],[x-28*s,y]],c,3,true,a);}
function bacteria(x,y,t,a,n=14,R=200){if(a<=0)return;const r=rng(5);for(let i=0;i<n;i++){const ang=r()*6.28,d=r()*R,xx=x+Math.cos(ang)*d+Math.sin(t+i)*8,yy=y+Math.sin(ang)*d*0.7;const rot=r()*3.14;ctx.save();ctx.translate(xx,yy);ctx.rotate(rot);ctx.globalAlpha=a;ctx.shadowColor=GLOW;ctx.shadowBlur=20;ctx.strokeStyle=GLOW;ctx.lineWidth=3;ctx.fillStyle='rgba(120,255,220,.25)';ctx.beginPath();ctx.ellipse(0,0,26,10,0,0,6.28);ctx.fill();ctx.stroke();ctx.restore();}}
function worm(x,y,t,a,s=1,c=PAPER){if(a<=0)return;const pts=[];for(let i=0;i<=30;i++){pts.push([x+(i-15)*8*s,y+Math.sin(i*0.5+t*4)*12*s]);}line(pts,c,5*s,true,a);}
function thermo(x,y,a,lvl,col=CYAN){if(a<=0)return;rect(x-18,y-300,36,300,col,3,a);circ(x,y+24,30,col,3,a);ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=14;ctx.fillRect(x-9,y-lvl*290,18,lvl*290+10);ctx.beginPath();ctx.arc(x,y+24,20,0,6.28);ctx.fill();ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'伤兵的伤口，在黑夜里发光',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'而伤口发光的人，活下来的更多');
    ground(a,820);soldier(700,800,1.2,a,'rgb(200,215,210)',seg(t,1.2,2),t);soldier(1250,800,1.2,a,'rgb(200,215,210)',seg(t,2,2.8),t);
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1862 年 4 月 · 美国田纳西 · 夏伊洛战役',PAPER,215,60);
    rain(t,a);ground(a*seg(t,4.7,5.1),820,CYAN);[[480,4.9],[860,5.1],[1240,5.3],[1560,5.5]].forEach(([x,t0],i)=>{soldier(x,800,0.95,a*seg(t,t0,t0+.4),'rgb(200,215,210)');cap_(x+170,812,0.9,a*seg(t,t0,t0+.4),DIM);});
    cap(t,T.lab+.4,7.4,'美国内战最惨烈的战役之一，两天伤亡超过 2.3 万');cap(t,7.5,T.night+.2,'无数伤兵在泥地和冷雨里，躺了两天两夜');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    rain(t,a*0.8);ground(a*0.6,840);
    [[520,10.8],[960,12.2],[1400,13.4]].forEach(([x,t0])=>soldier(x,820,1.05,a*0.8,'rgb(150,170,170)',seg(t,t0,t0+.8),t));
    ghost(lerp(1650,1550,seg(t,11,15)),560,1,a*flashA(t,[11.6,13.0,14.6],0.13),'200,255,235');
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'夜里，有人发现战友的伤口在发出幽幽的蓝绿光');cap(t,13.0,15.1,'人们低声说：那是天使降临，在为他们疗伤','#d9e6e2');
    cap(t,15.2,T.foil,'更诡异的是，伤口发光的人好得更快',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'"天使之光"传了 139 年',PAPER,215,76);
    line([[360,620],[1560,620]],CYAN,3,true,a*seg(t,16.3,16.8));
    txt('1862',360,540,64,WARM,{f:MONO,a:a*seg(t,16.4,16.8)});txt('2001',1560,540,64,GREEN,{f:MONO,a:a*seg(t,18.4,18.8)});circ(360,620,12,WARM,3,a*seg(t,16.4,16.8),WARM);circ(1560,620,12,GREEN,3,a*seg(t,18.4,18.8),GREEN);
    txt('？',960,560,90,DIM,{a:a*seg(t,17.2,17.6)});
    cap(t,T.foil+.4,18.4,'没人说得清它是什么，只能当成战场传说');cap(t,18.5,T.hit,'直到 2001 年，两个高中生去参观了这片战场');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'"天使"是一种发光细菌！',RED,215,96,{pop:1,fi:.02});
    bacteria(960,560,t,a*seg(t,21.3,21.8),16,260);
    txt('发光光杆菌',W/2,820,48,GREEN,{f:SANS,w:700,a:a*seg(t,22.6,23),glow:'rgba(109,255,192,.5)'});
    cap(t,T.hit+.8,23.4,'17 岁的比尔·马丁，妈妈正好在研究一种发光细菌');cap(t,23.4,T.trace,'他和同学柯蒂斯发现：战场的条件刚好适合它');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：细菌怎么进入伤口？',PAPER,215,64);
    [['土里的线虫','细菌住在它肚子里',440,25.6],['钻进伤口','随泥土带进去',960,26.8],['发光 + 杀菌','放出抗生素',1480,28.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-230,400,460,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,54,WARM,{a:ca});txt(s,x,640,34,PAPER,{f:SANS,w:500,a:ca});});
    worm(440,575,t,a*seg(t,25.8,26.1),0.8);
    cap(t,T.trace+.4,27.6,'这种细菌跟着线虫钻进猎物，一边发光一边放毒');cap(t,27.7,T.reveal,'它分泌的抗生素，会干掉跟它抢地盘的其他细菌');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('低于 37℃',720,430,150,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    thermo(1450,640,a*seg(t,31.5,31.9),lerp(0.85,0.45,seg(t,32,34)),seg(t,32,34)>0.5?CYAN:RED);
    txt('正常体温下它活不成，冷雨让伤兵失温，给了它机会（一种解释）',W/2,830,40,PAPER,{f:SANS,w:700,a:a*seg(t,32.2,32.6)});
    cap(t,T.reveal+.6,34.2,'发光光杆菌在 37℃ 的人体里很难存活');cap(t,34.3,T.eye,'可伤兵在冷雨泥地里躺了两天，体温掉了下来');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么发光的人好得更快？',PAPER,215,64);
    [['抗生素','可能挡住了致病菌',640,37.4],['体温回升','细菌自己就消失了',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.eye+.4,39.9,'它放出的抗生素，可能帮伤口压住了感染');cap(t,40,T.off,'等伤兵被救回、身体回暖，它也就不在了');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'"天使"其实是一群细菌',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    soldier(960,760,1.3,a,WARM);
    cap(t,T.off+.4,T.end,'这项研究让两人拿下 2001 年国际科学工程大奖赛团队一等奖');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"天使"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是一群会发光的细菌',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1600,480,46.2,t,RED,90,-0.14);
    txt('资料：Martin & Curtis，2001 Intel ISEF · 美国农业部 ARS 2001 · 机制为推测，向牺牲者致敬',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你见过会发光的怪东西吗？评论区报案',GREEN);}
}
function coverScene(){rain(4,1,60);ground(1,900);soldier(1300,870,1.5,1,'rgb(200,215,210)',1,2);soldier(1700,880,1.0,0.7,'rgb(170,190,190)',1,4);ghost(1450,560,1,0.45,'200,255,235');
  txt('伤兵的伤口',560,320,104,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('在黑夜里发光',560,470,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1862',330,800,-1,0,GREEN,64,-0.1);}
