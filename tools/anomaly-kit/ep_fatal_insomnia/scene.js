// CASE 089 致死性家族失眠症 FFI：Lugaresi 等 1986《NEJM》（博洛尼亚）报告意大利威尼托一带家族病例；Medori 等 1992《NEJM》：朊蛋白基因 PRNP 第 178 位密码子突变（D178N），与 129 位甲硫氨酸相关；
// 常染色体显性遗传，子女 50% 几率；丘脑神经元大量丢失；发病多在中年（平均约 50 岁），病程通常约 18 个月（7–36 个月）；无根治，镇静催眠药基本无效；携带者预防性药物在试验中；全球已知仅几十个家族
const EP={caseNo:'089',name:'失眠诅咒家族',sfx:{ghost:[11.5,13.3,14.6],stings:[13.3],blips:[22.4,26,27.6,32.2,33.4,38.2,39],whisper:[10,16]}};
function bigEye(x,y,s,a,open=1,c=PAPER,red=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;
  ctx.strokeStyle=c;ctx.lineWidth=5;ctx.shadowColor=c;ctx.shadowBlur=14;const h=110*open;
  ctx.beginPath();ctx.moveTo(-220,0);ctx.quadraticCurveTo(0,-h*2,220,0);ctx.quadraticCurveTo(0,h*2,-220,0);ctx.stroke();
  if(open>0.2){ctx.beginPath();ctx.arc(0,0,70*open,0,6.28);ctx.stroke();ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,0,26*open,0,6.28);ctx.fill();
    if(red){ctx.strokeStyle=`rgba(255,60,60,${red})`;ctx.shadowColor=RED;ctx.lineWidth=2;const r=rng(2);for(let i=0;i<10;i++){const sx=(r()<.5?-1:1)*(180-r()*30),sy=(r()-.5)*40;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx*0.6,sy+(r()-.5)*60);ctx.lineTo(sx*0.45,sy+(r()-.5)*80);ctx.stroke();}}}
  ctx.restore();}
function clock(x,y,r,a,t,sp=1,c=CYAN){circ(x,y,r,c,3,a);for(let k=0;k<12;k++){const g=k/12*6.28;line([[x+Math.cos(g)*r*0.85,y+Math.sin(g)*r*0.85],[x+Math.cos(g)*r*0.95,y+Math.sin(g)*r*0.95]],c,2,false,a);}
  const h=t*sp*0.5,m=t*sp*6;line([[x,y],[x+Math.cos(h-1.57)*r*0.5,y+Math.sin(h-1.57)*r*0.5]],c,4,true,a);line([[x,y],[x+Math.cos(m-1.57)*r*0.8,y+Math.sin(m-1.57)*r*0.8]],c,3,true,a);}
function thal(x,y,s,a,lit){brain(x,y,s,CYAN,a);ctx.save();ctx.globalAlpha=a;glowDot(x+10*s,y-10*s,70*s,`rgba(255,59,59,${0.3+0.5*lit})`);ctx.restore();circ(x+10*s,y-10*s,28*s,RED,3,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'一旦开始失眠，就再也睡不着',PAPER,215,84,{pop:1});sub(t,.9,T.lab,'一个家族，几代人的噩梦');
    bigEye(960,620,1.3,a*seg(t,.3,.8),1,PAPER,seg(t,1.5,3.5));
    stamp('人体怪象',1600,900,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'意大利 · 威尼托 · 一个家族',PAPER,215,60);
    [[560,0],[760,1],[960,0],[1160,1],[1360,0]].forEach(([x,s],i)=>personStand(x,820,1.0,a*seg(t,4.8+i*.15,5.1+i*.15),s&&t>7.4?RED:PAPER));
    clock(1640,500,90,a*seg(t,7.4,7.8),t,8,RED);
    cap(t,T.lab+.4,7.3,'这个家族几代人里，总有人在中年突然失眠');cap(t,7.4,T.night+.2,'几个月后完全睡不着觉，身体一天天垮掉');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    bed(960,760,520,a*0.8);personLie(980,740,1.3,a*0.8,'rgb(170,190,190)',1);clock(1500,460,80,a*0.7,t,20,'rgb(150,180,180)');
    const g=flashA(t,[11.5,13.3,14.6],0.15);if(g){bigEye(960,520,2.6,g,1,'rgb(215,220,220)',1);}
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'安眠药完全没用，人越来越虚弱');cap(t,13.0,15.1,'他们大汗淋漓、心跳飞快，分不清梦和现实','#d9e6e2');
    cap(t,15.2,T.foil,'家族里流传：这是代代相传的诅咒',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'诅咒会代代相传？',PAPER,215,76);
    personStand(800,560,0.8,a*seg(t,16.3,16.6),RED);personStand(1120,560,0.8,a*seg(t,16.4,16.7));line([[840,500],[1080,500]],CYAN,2,true,a*seg(t,16.6,16.9));
    line([[960,500],[960,620],[560,620]],CYAN,2,true,a*seg(t,16.8,17.1));line([[960,620],[1360,620]],CYAN,2,true,a*seg(t,16.8,17.1));
    [0,1,0,1].forEach((s,i)=>{const x=560+i*266,ca=a*seg(t,17.1+i*.15,17.4+i*.15);line([[x,620],[x,650]],CYAN,2,true,ca);personStand(x,850,0.8,ca,s?RED:PAPER);});
    txt('50%',1600,620,100,RED,{f:MONO,a:a*seg(t,18.5,18.9),glow:'rgba(255,60,60,.7)'});
    cap(t,T.foil+.4,18.4,'更可怕的是，它好像专挑这个家族的人');cap(t,18.5,T.hit,'父母一方发病，孩子就有一半的几率中招');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'凶手藏在大脑正中央！',RED,215,96,{pop:1,fi:.02});
    thal(620,640,1.6,a*seg(t,21.2,21.5),0.5+0.5*Math.sin(t*6));
    txt('丘脑',1360,560,110,GREEN,{a:a*seg(t,22.4,22.8),glow:'rgba(109,255,192,.6)'});txt('神经细胞大量死亡',1360,690,44,PAPER,{f:SANS,w:700,a:a*seg(t,22.8,23.2)});
    cap(t,T.hit+.6,23.3,'1986 年，意大利博洛尼亚的医生公开了这个病例');cap(t,23.4,T.trace,'检查发现：大脑深处的丘脑，神经细胞大量死亡');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：一个折错的蛋白质',PAPER,215,64);
    const p=seg(t,25.5,26.5);const pts=[];for(let i=0;i<=40;i++){const u=i/40;pts.push([380+u*600,620+Math.sin(u*18)*60*p+(1-p)*0]);}line(pts,CYAN,5,true,a*seg(t,25.3,25.6));
    txt('正常',680,500,40,CYAN,{f:SANS,w:700,a:a*seg(t,25.6,26)});
    const q=seg(t,26.6,27.6);const p2=[];for(let i=0;i<=40;i++){const u=i/40;p2.push([1160+u*500-Math.sin(u*14)*60*q,620+Math.cos(u*14)*120*q]);}line(p2,RED,5,true,a*seg(t,26.4,26.8));
    txt('折错 → 传染给邻居',1410,830,40,RED,{f:SANS,w:700,a:a*seg(t,27.6,28)});
    cap(t,T.trace+.4,27.5,'元凶是一种折叠出错的蛋白质，叫“朊病毒”');cap(t,27.6,T.reveal,'它会让周围正常的蛋白，也一个个跟着折错');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('D178N',560,440,180,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('PRNP 基因 · 第 178 位',560,600,44,PAPER,{f:SANS,w:700,a:a*seg(t,31.8,32.2)});
    const seq='GTCGACGTGC';seq.split('').forEach((ch,i)=>{const ca=a*seg(t,32+i*.05,32.3+i*.05);const k=i==4,sw=k&&t>33.2;rect(1060+i*72,560,60,80,k?RED:CYAN,2,ca,k?'rgba(255,59,59,.15)':'rgba(127,232,255,.05)');txt(sw?'A':ch,1090+i*72,600,44,k?RED:PAPER,{f:MONO,a:ca});});
    txt('一个字母之差',1420,720,48,WARM,{f:SANS,w:700,a:a*seg(t,33.3,33.7)});
    cap(t,T.reveal+.6,34.2,'1992 年找到病根：PRNP 基因上的一个突变');cap(t,34.3,T.eye,'它让朊蛋白容易折错，专门破坏丘脑');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么会睡不着？',PAPER,215,64);
    [['丘脑','睡眠的“总闸”之一',440,37.4,CYAN],['被破坏','进不了深度睡眠',960,38.2,RED],['全身失控','出汗、心跳、血压乱',1480,39,WARM]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,420,440,280,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,510,56,c,{a:ca});txt(s,x,620,32,PAPER,{f:SANS,w:700,a:ca});if(i)line([[x-300,560],[x-232,560],[x-250,546]],c,3,true,ca);});
    cap(t,T.eye+.4,39.9,'丘脑是调控睡眠的关键部位，坏了就进不了深睡');cap(t,40,T.off,'从发病到去世通常约 18 个月，目前还没有根治办法');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'今天，它不再是“诅咒”',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    bigEye(960,640,1.0,a,0.15,WARM);
    cap(t,T.off+.4,T.end,'基因检测能找出携带者，科学家正在测试预防性药物');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"失眠诅咒"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是一个写错的基因字母',760,560,84,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Lugaresi 等 1986《NEJM》· Medori 等 1992《NEJM》· StatPearls 致死性家族失眠症',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你还听过哪些不可思议的人体怪象？评论区报案',GREEN);}
}
function coverScene(){bigEye(1400,600,1.3,1,1,PAPER,1);clock(1720,880,70,0.8,3.2,1,RED);
  txt('一旦失眠',560,330,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('再也睡不着？',560,480,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('D178N',420,790,-1,0,GREEN,64,-0.1);}
