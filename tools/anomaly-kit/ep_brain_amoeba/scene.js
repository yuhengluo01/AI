// CASE 113 食脑虫：福氏耐格里阿米巴（Naegleria fowleri），生活在温暖淡水（湖、河、温泉），耐热约 46°C；
// 游泳/跳水时含虫的水冲进鼻腔，沿嗅神经进入大脑，引起原发性阿米巴脑膜脑炎（PAM），CDC：致死率超过 97%，美国 1937–2025 年 180 例仅 4 人存活；
// 喝下含虫的水不会感染，也不会人传人。预防：避开温暖淡水跳水、夹鼻夹或捏鼻子、洗鼻用煮沸/无菌水。
const EP={caseNo:'113',name:'夏日湖水',sfx:{ghost:[11.2,12.9,14.4],stings:[11.2,12.9,14.4],blips:[17,17.7,18.4,22.4,26,26.8,27.6,28.4,32.4,38,38.8,39.6],whisper:[9.6,16]}};
function lake(x0,x1,y,a,t,c=CYAN){if(a<=0)return;for(let k=0;k<4;k++){const pts=[];for(let x=x0;x<=x1;x+=20)pts.push([x,y+k*40+Math.sin(x*0.02+t*2+k)*6]);line(pts,c,2.5,k==0,a*(1-k*0.2));}}
function sun(x,y,a,t){if(a<=0)return;glowDot(x,y,150,'rgba(255,207,122,.35)',a);circ(x,y,46,WARM,4,a);for(let i=0;i<10;i++){const q=i/10*6.283+t*0.2;line([[x+Math.cos(q)*64,y+Math.sin(q)*64],[x+Math.cos(q)*90,y+Math.sin(q)*90]],WARM,3,true,a);}}
function swimmer(x,y,s,a,c=PAPER){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);headAt(0,-20,22,c,a);line([[22,-10],[120,0]],c,4,true,a);line([[20,-24],[-40,-70]],c,3.5,true,a);line([[120,0],[180,-10]],c,3,true,a);ctx.restore();}
function amoeba(x,y,s,a,t,c=GREEN,seed=1){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=3/s;ctx.shadowColor=c;ctx.shadowBlur=14;
  ctx.beginPath();for(let i=0;i<=48;i++){const q=i/48*6.283;const r=40+10*Math.sin(q*3+t*2+seed)+7*Math.sin(q*5-t*3+seed*2);i?ctx.lineTo(Math.cos(q)*r,Math.sin(q)*r):ctx.moveTo(Math.cos(q)*r,Math.sin(q)*r);}ctx.closePath();
  ctx.fillStyle='rgba(109,255,192,.08)';ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(4,-2,11,0,6.283);ctx.stroke();ctx.fillStyle=c;ctx.beginPath();ctx.arc(4,-2,4,0,6.283);ctx.fill();ctx.restore();}
// 侧面头像：鼻腔→嗅神经→大脑 的路径
function headSide(x,y,s,a,c=PAPER,path=0,t=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.beginPath();
  ctx.moveTo(60,260);ctx.lineTo(60,180);ctx.bezierCurveTo(-120,190,-170,40,-150,-60);ctx.bezierCurveTo(-130,-200,40,-240,130,-170);ctx.bezierCurveTo(190,-120,190,-50,180,-10);
  ctx.lineTo(230,60);ctx.lineTo(185,70);ctx.lineTo(190,110);ctx.lineTo(170,130);ctx.lineTo(175,180);ctx.lineTo(120,190);ctx.stroke();ctx.restore();
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);brain(10,-80,0.85,CYAN,a,0);ctx.restore();
  if(path>0){const P=[[220,62],[170,40],[120,10],[90,-20]];const n=Math.floor(path*(P.length-1)*20);const pts=[];for(let i=0;i<=n;i++){const u=i/20,k=Math.min(P.length-2,Math.floor(u)),f=u-k;pts.push([x+s*lerp(P[k][0],P[k+1][0],f),y+s*lerp(P[k][1],P[k+1][1],f)]);}
    if(pts.length>1)line(pts,RED,5,true,a);const L=pts[pts.length-1];if(L)glowDot(L[0],L[1],50,'rgba(255,60,60,.6)',a);
    if(path>=1)glowDot(x+s*40,y-s*80,170*s,`rgba(255,60,60,${0.25+0.1*Math.sin(t*6)})`,a);}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'夏天游了个泳，大脑被"吃"了',PAPER,215,88,{pop:1});sub(t,.9,T.lab,'凶手就藏在清澈温暖的湖水里');
    lake(300,1620,700,a*seg(t,.4,.9),t);swimmer(960,690,1,a*seg(t,.6,1));amoeba(700,850,0.8,a*seg(t,1.4,2),t);amoeba(1220,880,0.6,a*seg(t,1.7,2.3),t,GREEN,3);
    ghost(1500,600,1.1,a*flashA(t,[1.9,2.7,3.5],0.14));stamp('致命怪病',1640,880,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'炎热夏天 · 温暖的湖、河、温泉',PAPER,215,62);
    sun(420,430,a*seg(t,4.9,5.3),t);lake(160,900,700,a*seg(t,5,5.4),t);swimmer(520,690,0.9,a*seg(t,5.3,5.7));
    [['水温越高越危险',WARM],['跳水、潜水最常见',CYAN],['几天后才发病',RED]].forEach(([s,c],i)=>txt(s,1460,470+i*90,46,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'一个健康的年轻人，在暖和的湖里跳水游泳');cap(t,7.5,T.night+.2,'回家后一切正常，谁也没放在心上');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    personLie(960,720,1.7,a,t>13?RED:PAPER,1);bed(960,745,640,a*0.7,'rgb(150,180,180)');{const pts=[];const sp=1+seg(t,10,16)*1.5;for(let x=360;x<=1560;x+=6){const u=((x-360)/1200*6*sp-t*2)%1;const ph=u<0?u+1:u;const v=ph<0.08?-60*Math.sin(ph/0.08*3.14):ph<0.12?30*Math.sin((ph-0.08)/0.04*3.14):0;pts.push([x,430+v]);}line(pts,t>13?RED:GREEN,3,true,a*0.8);}
    const hb=0.5+0.5*Math.sin(t*(6+seg(t,10,16)*8));glowDot(960-255,703,70+hb*30,`rgba(255,60,60,${0.2+0.2*hb})`,a*seg(t,11,12));
    if(flashA(t,[11.2,12.9,14.4],0.16)){ghost(460,600,1.8,0.95);ghost(1500,600,1.2,0.55);}
    cap(t,T.night+.3,12.4,'几天后的深夜，他开始剧烈头痛、发高烧');cap(t,12.5,14.2,'脖子僵硬、意识混乱，说话颠三倒四','#d9e6e2');
    cap(t,14.3,T.foil,'医生用了各种药，病情却一天比一天重',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'医生抽取了脑脊液',PAPER,215,70);
    const ca=a*seg(t,16.3,16.7);circ(600,600,200,CYAN,4,ca,'rgba(127,232,255,.04)');line([[740,740],[860,860]],CYAN,8,true,ca);
    [[560,560],[650,640],[600,520]].forEach(([x,y],i)=>amoeba(x+Math.sin(t+i)*10,y,0.7,a*seg(t,18.6+i*.3,19+i*.3),t,'rgb(170,190,190)',i));
    [['不是细菌',PAPER],['不是病毒',WARM],['有东西在"爬"',RED]].forEach(([s,c],i)=>{const ca=a*seg(t,17+i*.7,17.4+i*.7);txt('?',1100,450+i*130,70,c,{f:MONO,a:ca});txt(s,1180,450+i*130,48,c,{f:SANS,w:700,al:'left',a:ca});});
    cap(t,T.foil+.4,18.4,'显微镜下，不是细菌，也不是病毒');cap(t,18.5,T.hit,'有什么东西，正在里面慢慢地蠕动');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'凶手：福氏耐格里阿米巴',RED,215,90,{pop:1,fi:.02});
    amoeba(700,620,2.4,a*seg(t,21.05,21.3),t,GREEN);
    [['单细胞变形虫',PAPER],['爱温暖淡水',WARM],['俗称"食脑虫"',RED]].forEach(([s,c],i)=>txt(s,1360,470+i*110,48,c,{f:SANS,w:700,al:'left',a:a*seg(t,21.6+i*.5,22+i*.5)}));
    cap(t,T.hit+.6,23,'元凶是一种肉眼看不见的单细胞变形虫');cap(t,23.1,T.trace,'它平时在温暖的淡水和泥沙里吃细菌');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：它是怎么进到脑子里的？',PAPER,215,62);
    headSide(640,600,1.1,a*seg(t,25.3,25.7),PAPER,seg(t,26,29),t);
        [['① 水冲进鼻腔',CYAN,26],['② 沿嗅神经往上爬',WARM,27.2],['③ 穿过颅底进入大脑',RED,28.4]].forEach(([s,c,t0],i)=>txt(s,1120,460+i*110,46,c,{f:SANS,w:700,al:'left',a:a*seg(t,t0,t0+.4)}));
    cap(t,T.trace+.4,27.6,'跳水时，含虫的水被猛地冲进鼻子深处');cap(t,27.7,T.reveal,'它顺着闻气味的嗅神经，一路钻进大脑');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('> 97%',620,420,170,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('致死率（美国 CDC）',620,580,40,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    for(let i=0;i<40;i++){const x=1140+(i%10)*64,y=430+Math.floor(i/10)*100;const lit=i<1;const c=lit?GREEN:'rgba(233,243,238,.55)';const ca=a*seg(t,32+i*0.02,32.3+i*0.02);headAt(x,y,12,c,ca);line([[x,y+12],[x,y+44]],c,2.5,false,ca);}
    txt('美国 1937–2025：180 例，仅 4 人存活',1430,860,32,WARM,{f:SANS,w:700,a:a*seg(t,33,33.4)});
    cap(t,T.reveal+.6,33.9,'它引起的脑膜脑炎，致死率超过 97%');cap(t,34,T.eye,'好在极其罕见：美国近 90 年只记录到 180 例');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'喝下去会怎样？',PAPER,215,64);
    [['喝进肚子','不会感染',440,37.4,GREEN],['人传人','不会',960,38.2,GREEN],['冲进鼻子','才危险',1480,39,RED]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,44,c,{a:ca});txt(s,x,570,40,PAPER,{f:SANS,w:700,a:ca});});
    txt('早期症状像普通脑膜炎，很容易被误诊',W/2,740,32,DIM,{f:SANS,w:500,a:a*seg(t,39.6,40)});
    cap(t,T.eye+.4,39.9,'它只能从鼻子进去，喝下去会被胃酸消灭');cap(t,40,T.off,'它也不会在人与人之间传染');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'防住鼻子，就防住了它',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    [['夹鼻夹 / 捏住鼻子',540],['少在温水里跳水',960],['洗鼻用煮沸过的水',1380]].forEach(([s,x],i)=>{const ca=a*seg(t,42.3+i*.4,42.7+i*.4);circ(x,560,90,WARM,4,ca,'rgba(255,207,122,.06)');txt('✓',x,560,80,WARM,{f:SANS,w:900,a:ca});txt(s,x,720,34,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.off+.4,T.end,'夏天在温暖淡水里玩，护好鼻子就安全多了');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('最可怕的不是湖水',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是水冲进鼻子的那一秒',760,560,90,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：美国 CDC《Naegleria fowleri Infections》· 原发性阿米巴脑膜脑炎（PAM）· 病例数 1937–2025',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你夏天会去野外游泳吗？评论区报案',GREEN);}
}
function coverScene(){headSide(1420,620,1.2,1,PAPER,1,0.3);amoeba(1750,820,1,1,0.5,GREEN);
  txt('游个泳大脑被吃了',580,330,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('凶手藏在温水湖里',580,490,96,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('97%',420,740,-1,0,GREEN,80,-0.1);}
