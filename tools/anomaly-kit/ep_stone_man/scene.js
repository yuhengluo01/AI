// CASE 084 变成石头的人：进行性骨化性纤维发育不良 FOP（约 200 万分之一；出生即大脚趾畸形；肌肉、肌腱、韧带逐渐骨化成“第二副骨架”；受伤、手术、注射会诱发更多骨化；
// Harry Raymond Eastlack 1933 生于费城，幼年腿骨折后髋膝变硬，1973 年去世（差 6 天满 40 岁），最后只剩眼睛、嘴唇、舌头能动；遗愿捐骨架，现藏费城马特博物馆，骨骼融合到几乎能自己站立；
// Shore 等 2006《Nature Genetics》：ACVR1（BMP I 型受体）617G>A，R206H，信号持续开启；2023 年美国 FDA 批准 palovarotene（Sohonos），用于减少异常骨化）
const EP={caseNo:'084',name:'变成石头的人',sfx:{ghost:[11.6,13.4,14.8],stings:[13.4],blips:[22.2,25.8,27.2,32.2,34.6,37.4,38.6],whisper:[10,16]}};
// 发光人体轮廓 + 逐步“骨化”的骨条
function body(x,y,s,a,c=PAPER,oss=0,t=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  headAt(0,-300,40,c,a);line([[-30,-258],[-70,-240],[-80,-120],[-60,-40],[-40,60],[-50,200],[-20,200],[0,40],[20,200],[50,200],[40,60],[60,-40],[80,-120],[70,-240],[30,-258]],c,3,true,a*0.8);
  line([[-70,-240],[-110,-120],[-120,-20]],c,3,true,a*0.8);line([[70,-240],[110,-120],[120,-20]],c,3,true,a*0.8);
  const bones=[[[0,-250],[0,-40]],[[-60,-230],[60,-230]],[[-70,-235],[-108,-125]],[[70,-235],[108,-125]],[[-108,-120],[-118,-30]],[[108,-120],[118,-30]],[[-40,-40],[-30,190]],[[40,-40],[30,190]],[[-50,-200],[50,-120]],[[50,-200],[-50,-120]]];
  bones.forEach((b,i)=>{const q=clamp(oss*bones.length-i);if(q<=0)return;const p=[b[0],[lerp(b[0][0],b[1][0],q),lerp(b[0][1],b[1][1],q)]];line(p,'rgb(235,225,200)',9,true,a*0.9);});
  ctx.restore();}
function skeleton(x,y,s,a,c='rgb(235,225,200)'){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  headAt(0,-300,38,c,a);line([[0,-262],[0,-40]],c,6,true,a);for(let i=0;i<6;i++)line([[-55+i*2,-230+i*28],[0,-240+i*28],[55-i*2,-230+i*28]],c,3,true,a);
  line([[-60,-240],[-100,-130],[-60,-150],[-110,-30]],c,5,true,a);line([[60,-240],[100,-130],[60,-150],[110,-30]],c,5,true,a);
  line([[-50,-40],[50,-40]],c,6,true,a);line([[-40,-40],[-34,80],[-40,200]],c,6,true,a);line([[40,-40],[34,80],[40,200]],c,6,true,a);line([[-34,80],[34,80]],c,3,true,a*0.8);line([[0,-262],[-24,-290]],c,3,true,a*0.8);ctx.restore();}
function foot(x,y,s,a,bent=1,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);line([[-120,0],[-130,-60],[-60,-90],[60,-70],[120,-40],[130,0],[-120,0]],c,3.5,true,a);
  line([[110,-36],[bent?150:170,bent?-80:-36]],bent?RED:c,5,true,a);circ(bent?152:172,bent?-84:-36,10,bent?RED:c,3,a);ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'他的身体，正一块一块变成骨头',PAPER,215,82,{pop:1});sub(t,.9,T.lab,'会“石化”的人');
    body(960,760,1.0,a*seg(t,.3,.8),PAPER,seg(t,1,4));
    stamp('人体怪象',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1930 年代 · 美国 · 费城',PAPER,215,60);
    line([[100,860],[1820,860]],CYAN,2,true,a*0.6);personStand(700,860,1.1,a*seg(t,4.7,5.1));
    body(1250,680,0.8,a*seg(t,7.4,7.8),PAPER,seg(t,7.8,9.6)*0.35);
    cap(t,T.lab+.4,7.4,'男孩哈里·伊斯特拉克，小时候摔断了腿');cap(t,7.5,T.night+.2,'伤好之后，髋部和膝盖却越来越硬，弯不动了');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    body(960,700,1.1,a*0.8,'rgb(170,190,190)',lerp(0.35,1,seg(t,10,15.5)));
    skeleton(960,700,1.1,a*flashA(t,[11.6,13.4,14.8],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'肌肉、肌腱、韧带，一点一点变成坚硬的骨头');cap(t,13.0,15.1,'骨头把脊柱、肩膀、膝盖一个个焊死','#d9e6e2');
    cap(t,15.2,T.foil,'最后，他全身只剩眼睛、嘴唇和舌头能动',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'被诅咒成了石像？',PAPER,215,76);
    rect(300,380,560,500,CYAN,3,a*seg(t,16.3,16.6),'rgba(127,232,255,.04)');skeleton(580,710,0.8,a*seg(t,16.5,16.9));
    txt('第二副骨架',1340,520,72,WARM,{a:a*seg(t,17,17.4)});txt('骨头连成一片，几乎能自己站住',1340,640,36,PAPER,{f:SANS,w:700,a:a*seg(t,17.4,17.8)});
    cap(t,T.foil+.4,18.4,'1973 年他去世，遗愿是把骨架捐给医学研究');cap(t,18.5,T.hit,'这副骨架至今陈列在费城马特博物馆');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'越开刀，骨头长得越多！',RED,215,96,{pop:1,fi:.02});
    body(620,700,0.9,a*seg(t,21.2,21.6),PAPER,0.3);line([[560,520],[680,620]],RED,4,true,a*seg(t,21.8,22));
    line([[540,540],[700,600]],'rgb(235,225,200)',14,true,a*seg(t,22.6,23.2));
    txt('伤口 = 新骨头',1380,560,90,GREEN,{a:a*seg(t,22.4,22.8),glow:'rgba(109,255,192,.6)'});
    cap(t,T.hit+.8,23.4,'医生想用手术切掉多余的骨头');cap(t,23.4,T.trace,'结果切口处反而长出了更多骨头');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：一出生就有线索',PAPER,215,64);
    foot(620,700,1.6,a*seg(t,25.4,25.8),1);txt('大脚趾天生歪',620,820,40,RED,{f:SANS,w:700,a:a*seg(t,26.2,26.6)});
    txt('约 200 万分之一',1360,560,76,GREEN,{f:MONO,a:a*seg(t,27,27.4),glow:'rgba(109,255,192,.6)'});txt('进行性骨化性纤维发育不良',1360,670,38,PAPER,{f:SANS,w:700,a:a*seg(t,27.4,27.8)});
    cap(t,T.trace+.4,27.6,'这种病约 200 万人里才有 1 个，简称 FOP');cap(t,27.7,T.reveal,'患者一出生，大脚趾往往就是畸形的');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('ACVR1',520,420,170,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    const seq='ATGGCGCATGC';const k=5;seq.split('').forEach((ch,i)=>{const ca=a*seg(t,31.5+i*.06,31.8+i*.06);const isK=i==k;const sw=isK&&t>32.6;rect(960+i*76,560,64,84,isK?RED:CYAN,2,ca,isK?'rgba(255,59,59,.15)':'rgba(127,232,255,.05)');txt(sw?'A':ch,992+i*76,602,48,isK?RED:PAPER,{f:MONO,a:ca});});
    txt('只错了 1 个字母',1376,720,48,WARM,{f:SANS,w:700,a:a*seg(t,32.8,33.2)});
    cap(t,T.reveal+.6,34.2,'2006 年，科学家找到元凶：ACVR1 基因');cap(t,34.3,T.eye,'只错了一个字母，造骨头的开关就一直开着');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么一受伤就长骨头？',PAPER,215,64);
    [['受伤','身体发出修复信号',440,37.4,CYAN],['开关失灵','信号被放大、关不掉',960,38.2,RED],['骨化','软组织变成骨头',1480,39,WARM]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,420,440,280,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,510,56,c,{a:ca});txt(s,x,620,32,PAPER,{f:SANS,w:700,a:ca});if(i)line([[x-300,560],[x-232,560],[x-250,546]],c,3,true,ca);});
    cap(t,T.eye+.4,39.9,'受伤后，身体本来会发出“修复”信号');cap(t,40,T.off,'失灵的开关把它当成了“造骨头”的命令');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'2023 年，第一种治疗药获批',PAPER,215,66);glowDot(W/2,620,560,'rgba(255,200,120,.22)',a);
    personStand(960,860,1.6,a,WARM);
    cap(t,T.off+.4,T.end,'美国批准首个减少异常骨化的药物，但还不能根治');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"石化诅咒"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是一个字母的基因突变',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Shore 等 2006《Nature Genetics》· Kaplan 等 FOP 综述 · 费城马特博物馆 Harry Eastlack 骨架',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你还听过哪些不可思议的人体怪象？评论区报案',GREEN);}
}
function coverScene(){body(1400,720,1.2,0.95,PAPER,0.75);
  txt('一受伤',520,320,110,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('肌肉变成骨头？',520,470,100,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('FOP',330,780,-1,0,GREEN,64,-0.1);}
