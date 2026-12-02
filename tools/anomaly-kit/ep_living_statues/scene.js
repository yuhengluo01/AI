// CASE 083 活雕像瘟疫：昏睡性脑炎 encephalitis lethargica（1915–1928 流行，1917 年由维也纳医生 Constantin von Economo 描述；Britannica：估计约 100 万人患病，多达一半死亡，几十万人长期住院；
// 发烧、咽痛、头痛→复视、震颤、嗜睡，许多人昏迷；幸存者常发展为脑炎后帕金森综合征，有的僵住几十年；
// 1969 年春，Oliver Sacks 在纽约布朗克斯 Beth Abraham 医院（书中化名 Mount Carmel）用左旋多巴，许多人“苏醒”，但多数效果短暂、副作用使药量被迫减少；《Awakenings》1973，1990 年拍成电影；
// 黑质多巴胺神经元受损为机制；病因至今不明（病毒、自身免疫等假说））
const EP={caseNo:'083',name:'活雕像瘟疫',sfx:{ghost:[11.6,13.4,14.8],stings:[13.4],blips:[22.2,25.8,27.2,32.2,34.6,37.4,38.6],whisper:[10,16]}};
function chairSit(x,y,s,a,c=PAPER,frozen=1,t=0){if(a<=0)return;line([[x-40*s,y-110*s],[x-40*s,y+60*s]],CYAN,2.5,true,a*0.5);line([[x-40*s,y-30*s],[x+60*s,y-30*s],[x+60*s,y+60*s]],CYAN,2.5,true,a*0.5);personSit(x,y-0*s,s,a,c);
  if(frozen){ctx.save();ctx.globalAlpha=a*0.35;ctx.setLineDash([6,8]);rect(x-60*s,y-190*s,150*s,250*s,'rgb(160,180,190)',1.5,1);ctx.restore();}}
function ward(a,c=CYAN){if(a<=0)return;roomBox(200,1720,380,860,a*0.6,c);for(let i=0;i<4;i++){line([[300+i*360,420],[300+i*360,470],[360+i*360,470]],c,1.5,false,a*0.3);}rect(820,440,280,150,c,2,a*0.5);line([[960,440],[960,590]],c,1.5,false,a*0.4);line([[820,515],[1100,515]],c,1.5,false,a*0.4);}
function pill(x,y,a,s=1){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(-0.5);ctx.scale(s,s);rect(-70,-28,70,56,WARM,3,a,'rgba(255,207,122,.15)');rect(0,-28,70,56,GREEN,3,a,'rgba(109,255,192,.15)');ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'他们醒着，却像雕像一样僵了几十年',PAPER,215,78,{pop:1});sub(t,.9,T.lab,'1915–1928，一场席卷世界的怪病');
    ward(a*0.8);[560,960,1360].forEach((x,i)=>chairSit(x,800,1.1,a*seg(t,.4+i*.25,.8+i*.25),'rgb(200,215,210)',1));
    stamp('怪病档案',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1915–1928 · 欧洲 → 全世界',PAPER,215,60);
    for(let i=0;i<60;i++){const r=rng(300+i);const x=260+r()*1400,y=420+r()*380;circ(x,y,6+r()*8,RED,2,a*seg(t,4.7+i*0.04,5+i*0.04),'rgba(255,59,59,.3)');}
    txt('约 100 万人',W/2,620,110,PAPER,{f:MONO,a:a*seg(t,6.6,7),glow:'rgba(127,232,255,.6)'});
    cap(t,T.lab+.4,7.4,'一种怪病在全世界蔓延，估计约 100 万人发病');cap(t,7.5,T.night+.2,'先是发烧、头痛、看东西重影，然后昏睡不醒');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gc='rgb(110,150,160)';
    ward(a*0.6,gc);[460,820,1180,1540].forEach((x,i)=>chairSit(x,800,1,a*0.8,'rgb(170,190,190)',1));
    // 一动不动的眼睛
    for(const [x,k] of [[460,10.6],[820,12.2],[1180,13.6],[1540,11.2]]){const e=a*flashA(t,[k],0.6);glowDot(x-8,650,16,'rgba(255,60,60,.9)',e);glowDot(x+16,650,16,'rgba(255,60,60,.9)',e);}
    ghost(lerp(1000,960,seg(t,11,15)),620,1,a*flashA(t,[11.6,13.4,14.8],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'活下来的人，有的变成了“活雕像”');cap(t,13.0,15.1,'坐在椅子上不动、不说话，一僵就是几十年','#d9e6e2');
    cap(t,15.2,T.foil,'据估计，多达一半的患者死去',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'灵魂被抽走了？还是被下了咒？',PAPER,215,76);
    [['灵魂出窍','身体还在，人已不在',640,16.4],['沉睡诅咒','永远醒不过来',1280,17.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.foil+.4,18.4,'1917 年，维也纳医生埃科诺莫首次描述了它');cap(t,18.5,T.hit,'几十年里，没有任何办法能让他们动起来');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'他们的意识，一直都在！',RED,215,96,{pop:1,fi:.02});
    pill(560,600,a*seg(t,21.2,21.6),1.4);txt('左旋多巴',560,760,48,WARM,{f:SANS,w:700,a:a*seg(t,21.6,22)});
    personStand(1300,820,1.4,a*seg(t,22.2,22.6),GREEN);txt('1969',1300,460,80,GREEN,{f:MONO,a:a*seg(t,22.4,22.8),glow:'rgba(109,255,192,.6)'});
    cap(t,T.hit+.8,23.4,'1969 年，纽约医生奥利弗·萨克斯给他们用了新药');cap(t,23.4,T.trace,'僵了几十年的病人，站了起来、开口说话');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：大脑哪里坏了？',PAPER,215,64);
    brain(760,620,1.9,CYAN,a);glowDot(780,640,90,'rgba(255,60,60,.9)',a*seg(t,26.2,26.6)*(0.7+0.3*Math.sin(t*8)));
    line([[800,650],[1200,700]],RED,3,true,a*seg(t,26.6,27));txt('黑质',1330,700,64,RED,{a:a*seg(t,26.8,27.2),glow:'rgba(255,60,60,.6)'});
    txt('制造多巴胺',1330,790,40,PAPER,{f:SANS,w:700,a:a*seg(t,27.4,27.8)});
    cap(t,T.trace+.4,27.6,'病毁掉了大脑深处一块叫“黑质”的区域');cap(t,27.7,T.reveal,'黑质负责制造多巴胺，启动身体的每一个动作');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('多巴胺',480,440,180,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    // 示意：药 → 多巴胺 → 动作
    const steps=[['左旋多巴',1000,WARM,31.6],['多巴胺',1340,GREEN,32.2],['动作',1680,CYAN,32.8]];
    steps.forEach(([s,x,c,t0],i)=>{const ca=a*seg(t,t0,t0+.3);circ(x,620,110,c,3,ca,'rgba(0,0,0,.2)');txt(s,x,620,i==0?40:48,c,{f:SANS,w:700,a:ca});if(i)line([[x-230,620],[x-120,620],[x-140,604]],c,3,true,ca);});
    txt('像给熄火的车，重新踩下油门',1340,830,40,PAPER,{f:SANS,w:700,a:a*seg(t,33.4,33.8)});
    cap(t,T.reveal+.6,34.2,'他们并不缺意识，缺的是启动动作的“油门”');cap(t,34.3,T.eye,'新药在脑中变成多巴胺，油门暂时回来了');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'可惜，奇迹没能持续',PAPER,215,64);
    [['效果短暂','几天或几周后又僵住',640,37.4],['副作用','抽动、情绪剧烈起伏',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,34,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.eye+.4,39.9,'很多病人只“醒来”了几天或几周，又重新僵住');cap(t,40,T.off,'副作用太强，医生不得不减少药量');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'病因至今没有公认解释',PAPER,215,66);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    personStand(860,820,1.3,a,WARM);personStand(1060,820,1.3,a,WARM);
    cap(t,T.off+.4,T.end,'病毒感染、自身免疫……几种假说至今仍在争论');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('那些"活雕像"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是大脑失去了多巴胺',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：von Economo 1917 · Oliver Sacks《Awakenings》1973 · 大英百科「昏睡性脑炎」',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过哪些离奇的怪病？评论区报案',GREEN);}
}
function coverScene(){roomBox(980,1800,380,860,0.6,CYAN);[1200,1520].forEach(x=>chairSit(x,820,1.2,0.95,'rgb(200,215,210)',1));glowDot(1192,642,18,'rgba(255,60,60,.9)',1);glowDot(1216,642,18,'rgba(255,60,60,.9)',1);
  txt('醒着不能动',520,320,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('一僵几十年？',520,470,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1917',330,780,-1,0,GREEN,64,-0.1);}
