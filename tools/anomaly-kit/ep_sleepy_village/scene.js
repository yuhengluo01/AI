// CASE 068 沉睡村卡拉奇（哈萨克斯坦 Kalachi 村，邻村 Krasnogorsk 旁有苏联时期废弃铀矿；2013.3 首次报告，至 2016 年约 150 人受影响，各年龄都有；日常活动中突然睡着，一睡数天，伴幻觉、恶心、像醉酒、失忆；
// 2015 年官方：废弃铀矿进水，释放一氧化碳和碳氢化合物，空气含氧降低（Guardian 2015.7.17）；另说氡气（Rikhvanov）、地下水污染，有争议；2015 年起政府组织村民搬迁；CO 与血红蛋白结合力约为氧的 200 多倍）
const EP={caseNo:'068',name:'沉睡的村庄',sfx:{ghost:[11.2,12.8,14.4],stings:[12.8],blips:[22.2,25.6,26.8,28.0,32.0,34.4,37.4,38.6],whisper:[10,16]}};
function house(x,y,w,h,a,c=CYAN){if(a<=0)return;rect(x-w/2,y-h,w,h,c,3,a);line([[x-w/2-16,y-h],[x,y-h-w*0.4],[x+w/2+16,y-h]],c,3,true,a);rect(x-18,y-60,36,60,c,2.5,a*0.8);}
// 站着→倒下：p 0..1
function faller(x,y,s,a,p,c=PAPER){if(a<=0)return;if(p<0.5)personStand(x,y,s,a,c);else personLie(x+30*s,y-10*s,s*0.85,a,c);
  if(p>=0.5){txt('Z',x+70*s,y-90*s-((p*3)%1)*30,40*s,GREEN,{f:MONO,a:a*0.8});txt('z',x+110*s,y-130*s-((p*3+.5)%1)*30,30*s,GREEN,{f:MONO,a:a*0.6});}}
function minecross(x0,x1,ys,a,t){if(a<=0)return;line([[x0,ys],[x1,ys]],PAPER,3,true,a*0.7);
  for(let x=x0;x<x1;x+=50)line([[x,ys+40],[x+25,ys+60]],DIM,1.5,false,a*0.4);
  rect(x1-520,ys+160,420,140,WARM,3,a,'rgba(255,207,122,.05)');line([[x1-310,ys+160],[x1-310,ys]],WARM,4,true,a);
  ctx.save();ctx.globalAlpha*=a*0.5;ctx.fillStyle='rgba(127,232,255,.35)';ctx.fillRect(x1-520,ys+240,420,60);ctx.restore();}
function gas(x,y,t,a,spread=300){if(a<=0)return;ctx.save();for(let k=0;k<14;k++){const q=((t*0.3)+k/14)%1;const xx=x+Math.sin(k*2.3)*spread*q,yy=y-q*260;ctx.globalAlpha=a*(1-q)*0.4;ctx.filter='blur(10px)';ctx.fillStyle='rgba(180,255,210,1)';ctx.beginPath();ctx.arc(xx,yy,20+q*40,0,6.28);ctx.fill();}ctx.filter='none';ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'村民走着走着，就睡着了',PAPER,215,86,{pop:1});sub(t,.9,T.lab,'一睡好几天，醒来什么都不记得');
    faller(700,820,1.3,a,seg(t,1.0,2.2));faller(1000,820,1.3,a,seg(t,1.8,3.0));faller(1300,820,1.3,a,seg(t,2.6,3.8));
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'2013 年 3 月 · 哈萨克斯坦 · 卡拉奇村',PAPER,215,60);
    line([[120,820],[1800,820]],CYAN,2,true,a*0.6);[[420,180,150],[720,220,170],[1080,200,160],[1420,240,180]].forEach(([x,w,h],i)=>house(x,820,w,h,a*seg(t,4.7+i*.2,5.1+i*.2)));
    cap(t,T.lab+.4,7.4,'草原上一个偏僻的小村子，生活一直平静');cap(t,7.5,T.night+.2,'有一天，村民开始一个接一个地睡过去');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    house(1500,840,300,240,a*0.6,'rgb(110,150,160)');line([[120,840],[1800,840]],'rgb(110,150,160)',2,true,a*0.5);
    faller(500,840,1.4,a,seg(t,10.4,11.5),'rgb(200,215,210)');faller(860,840,1.1,a,seg(t,12.4,13.4),'rgb(200,215,210)');
    ghost(lerp(1300,1100,seg(t,11,15)),600,1,a*flashA(t,[11.2,12.8,14.4],0.14));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.7,'有人在学校里突然倒下，有人在路边睡着');cap(t,12.8,15.1,'醒来说看见了幻觉，像喝醉了一样，什么都记不起','#d9e6e2');
    cap(t,15.2,T.foil,'前后约 150 人中招，连孩子也逃不掉',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'是瘟疫？还是诅咒？',PAPER,215,76);
    [['验血',560,16.5],['验水',960,17.2],['验土',1360,17.9]].forEach(([b,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-150,420,300,240,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,510,56,PAPER,{a:ca});txt('?',x,600,50,RED,{f:MONO,a:ca});});
    txt('村外：一座废弃的苏联铀矿',W/2,760,46,WARM,{f:SANS,w:700,a:a*seg(t,19,19.4)});
    cap(t,T.foil+.4,18.6,'医生查血、查水、查土，一开始什么都没找到');cap(t,18.7,T.hit,'而村子旁边，就是苏联时期废弃的铀矿');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'空气里的氧气，变少了！',RED,215,96,{pop:1,fi:.02});
    const g=a*seg(t,21.4,21.8);rect(610,420,700,360,RED,3,g,'rgba(255,59,59,.04)');
    bar(820,500,300,44,0.95,'正常','O₂ ✓',21.6,t,GREEN);bar(820,620,300,44,0.6,'村里','O₂ ↓',22.4,t,RED);
    cap(t,T.hit+.8,23.4,'2015 年，官方调查给出了结论');cap(t,23.4,T.trace,'村里的空气被别的气体"挤"走了氧气');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：气体从哪儿来？',PAPER,215,64);
    minecross(160,1760,470,a*seg(t,25.4,25.8),t);[[420,180,130],[760,200,140]].forEach(([x,w,h])=>house(x,470,w,h,a*seg(t,25.4,25.8)));
    txt('废弃铀矿',1450,815,36,WARM,{f:SANS,w:700,a:a*seg(t,25.8,26.2)});txt('灌满地下水',1450,862,30,CYAN,{f:SANS,w:700,a:a*seg(t,26.8,27.2)});
    gas(1450,450,t,a*seg(t,28,28.6),520);line([[1400,410],[900,380]],RED,3,true,a*seg(t,28.4,28.8));txt('←',880,380,50,RED,{f:MONO,a:a*seg(t,28.4,28.8)});
    cap(t,T.trace+.4,27.6,'废弃的矿井慢慢灌满了地下水');cap(t,27.7,T.reveal,'水把井下的气体挤出地面，飘进了村子');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('CO',W/2,420,240,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('一氧化碳 + 碳氢化合物（官方结论）',W/2,620,58,PAPER,{f:SANS,w:700,a:a*seg(t,31.5,31.9)});
    txt('另有说法：氡气、地下水污染，至今仍有争议',W/2,740,40,CYAN,{f:SANS,w:700,a:a*seg(t,34.3,34.7)});
    cap(t,T.reveal+.6,34.2,'一氧化碳无色无味，吸进去却会让人缺氧');cap(t,34.3,T.eye,'也有科学家怀疑是氡气，真相还在争论');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么缺氧会让人"睡死"？',PAPER,215,64);
    brain(560,600,1.3,CYAN,a*seg(t,37.3,37.7),0.2+0.15*Math.sin(t*3));
    txt('约 200 多倍',1300,520,80,RED,{f:SANS,w:900,a:a*seg(t,37.6,38),glow:'rgba(255,60,60,.5)'});txt('CO 抢占血红蛋白的能力，远超氧气',1300,620,34,PAPER,{f:SANS,w:500,a:a*seg(t,37.8,38.2)});
    txt('大脑缺氧 → 嗜睡、幻觉、失忆',1300,740,40,WARM,{f:SANS,w:700,a:a*seg(t,38.8,39.2)});
    cap(t,T.eye+.4,39.9,'一氧化碳会霸占血液里运氧气的位置');cap(t,40,T.off,'大脑一缺氧，就昏昏欲睡、出现幻觉、断片');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'搬离之后，人们醒了过来',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    personStand(800,840,1.2,a,WARM);personStand(960,840,1.0,a,WARM);personStand(1120,840,1.2,a,WARM);
    cap(t,T.off+.4,T.end,'2015 年起，政府组织村民陆续搬离');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"睡魔"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是闻不到的气体',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1600,480,46.2,t,RED,90,-0.14);
    txt('资料：The Guardian 2015.7.17 · 哈萨克斯坦官方调查 2015 · 病因仍有争议',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你遇到过说不清的怪病传闻吗？评论区报案',GREEN);}
}
function coverScene(){line([[1000,860],[1840,860]],CYAN,2,true,0.6);house(1640,860,260,200,1);personLie(1260,850,1.2,1,PAPER);
  txt('Z',1380,700,70,GREEN,{f:MONO});txt('z',1450,620,50,GREEN,{f:MONO,a:.7});glowDot(1400,700,320,'rgba(255,40,40,.12)',1);
  txt('村民走着走着睡着了',580,320,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('一睡就是好几天',580,470,96,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('150人',330,800,-1,0,GREEN,64,-0.1);}
