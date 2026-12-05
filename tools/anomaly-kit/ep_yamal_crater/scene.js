// CASE 097 西伯利亚天坑：2014 年 7 月中旬直升机飞行员在俄罗斯亚马尔半岛（涅涅茨语意为「世界尽头」）发现巨坑，距博瓦年科沃气田约 30 公里；
// 洞口约 30 米宽，洞边土被抛到外面；7.16 Plekhanov 科考队测量：50 米绳吊相机不到底，估计到洞底积水约 70 米；洞底附近空气甲烷最高 9.6%（正常空气约 0.000179%）；
// 一种解释：2012、2013 年夏天平均偏热约 5°C，冻土融化释放甲烷，积在冰层下压力升高后喷发（Nature News 2014）；之后此坑积水成湖，亚马尔/格丹半岛又陆续发现多个类似的坑
const EP={caseNo:'097',name:'世界尽头的巨洞',sfx:{ghost:[11.4,13.4,14.8],stings:[12.2],blips:[22.4,23,26.2,27.4,32,33.4,38,38.8,39.6],whisper:[9.6,16]}};
function tundra(y,a,c=CYAN,x0=160,x1=1760){if(a<=0)return;line([[x0,y],[x1,y]],c,3,true,a);for(let x=x0+30;x<x1;x+=70)line([[x,y+18],[x+24,y+18]],c,1.5,false,a*.35);}
function crater(x,y,s,a,c=CYAN,ej=1){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.save();ctx.globalAlpha*=a;ctx.fillStyle='rgba(0,0,0,.85)';ctx.beginPath();ctx.ellipse(0,0,150,40,0,0,6.28);ctx.fill();ctx.restore();
  ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=14;ctx.beginPath();ctx.ellipse(0,0,150,40,0,0,6.28);ctx.stroke();ctx.restore();
  if(ej>0){const r=rng(5);for(let i=0;i<26;i++){const ang=r()*6.28,d=170+r()*110*ej;const px=Math.cos(ang)*d,py=Math.sin(ang)*d*0.27-6;line([[px-10,py],[px,py-12],[px+12,py]],c,2.5,true,a*0.8*ej);}
    line([[-150,0],[-200,-30],[-260,-10]],c,3,true,a*ej);line([[150,0],[200,-30],[260,-10]],c,3,true,a*ej);}
  ctx.restore();}
function heli(x,y,s,a,c=PAPER,t=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-60,0],[-40,-30],[40,-30],[60,0],[40,20],[-40,20],[-60,0]],c,3.5,true,a);line([[60,-5],[160,-15]],c,3,true,a);line([[0,-30],[0,-46]],c,3,true,a);
  const w=120*Math.cos(t*40);line([[-w,-46],[w,-46]],c,3,true,a);line([[-40,30],[40,30]],c,3,true,a);ctx.restore();}
function section(x,y,a,t,p){ // 地下剖面：冻土 + 冰层 + 甲烷气泡
  if(a<=0)return;rect(x-420,y-40,840,420,CYAN,2,a,'rgba(5,20,18,.5)');line([[x-420,y-40],[x+420,y-40]],PAPER,4,true,a);
  txt('永久冻土',x-300,y+40,30,CYAN,{f:SANS,w:700,a});line([[x-420,y+180],[x+420,y+180]],CYAN,3,true,a*0.8);txt('冰层',x-330,y+150,28,CYAN,{f:SANS,w:500,a});
  const r=rng(9);for(let i=0;i<22;i++){const bx=x-300+r()*600,by=y+300+r()*60-p*(70+r()*40);circ(bx,by,8+r()*10,GREEN,2.5,a*seg(p,0,0.2));}
  if(p>0.75){const q=seg(p,0.75,1);line([[x-40,y+180],[x-80,y-40-q*50]],RED,6,true,a*q);line([[x+40,y+180],[x+80,y-40-q*50]],RED,6,true,a*q);txt('砰！',x+170,y-75,50,RED,{a:a*q,glow:'rgba(255,60,60,.6)'});}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'冻土上，凭空炸出一个巨洞',PAPER,215,88,{pop:1});sub(t,.9,T.lab,'这里的名字，意思是“世界的尽头”');
    tundra(700,a*seg(t,.2,.6));crater(960,700,1.6,a*seg(t,1,1.4),CYAN,seg(t,1.2,1.8));
    stamp('未解之谜',1600,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'俄罗斯 · 亚马尔半岛 · 2014',PAPER,215,64);
    tundra(800,a);line([[1180,800],[1180,640],[1260,640],[1260,800]],CYAN,3,true,a*seg(t,5,5.4));line([[1300,800],[1300,600],[1340,600],[1340,800]],CYAN,3,true,a*seg(t,5.2,5.6));txt('气田',1260,560,32,DIM,{f:SANS,w:500,a:a*seg(t,5.4,5.8)});
    txt('Ямал',560,560,110,GREEN,{f:MONO,a:a*seg(t,5,5.4),glow:'rgba(109,255,192,.5)'});txt('= 世界的尽头',560,680,44,PAPER,{f:SANS,w:700,a:a*seg(t,5.6,6)});
    ghost(1640,600,1.1,a*seg(t,7.8,8.4)*(0.4+0.3*Math.sin(t*9)));
    cap(t,T.lab+.4,7.2,'亚马尔半岛，在当地语言里意思是“世界的尽头”');cap(t,7.3,T.night+.2,'常年冻土，荒无人烟，只有驯鹿和天然气田');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    tundra(760,a*0.7,gr);heli(lerp(300,1300,seg(t,10,13)),420,1,a,gr,t);crater(960,760,1.8,a*seg(t,11.2,11.6),gr,1);
    if(flashA(t,[11.4,13.4,14.8],0.15))ghost(960,560,1.8,0.9);
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.4,'2014 年 7 月，直升机飞行员在苔原上看到一个巨洞');cap(t,12.5,15.1,'洞口约 30 米宽，黑得看不见底','#d9e6e2');
    cap(t,15.2,T.foil,'传言四起：陨石？导弹？还是 UFO？',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'洞边的土，是往外翻的',PAPER,215,72);
    tundra(700,a);crater(960,700,2,a,CYAN,1);
    const q=seg(t,17.6,19);[[-1,0],[1,0],[-0.6,-1],[0.6,-1]].forEach(([dx,dy],i)=>{const sx=960+dx*120,sy=690+dy*30;line([[sx,sy],[sx+dx*260*q,sy-60*q+dy*40*q]],RED,4,true,a*seg(t,17.6,17.8));});
    txt('从里往外喷',960,460,52,RED,{f:SANS,w:700,a:a*seg(t,18.6,19)});
    cap(t,T.foil+.4,18.4,'奇怪的是，洞边的土全被抛到了外面');cap(t,18.5,T.hit,'不像被砸出来的，更像是从地下喷出来的');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'洞底测出大量甲烷！',RED,215,100,{pop:1,fi:.02});
    crater(700,640,1.6,a*seg(t,21.1,21.4),CYAN,1);personStand(380,660,0.8,a*seg(t,21.4,21.7),GREEN);
    rect(1240,420,440,300,GREEN,3,a*seg(t,22.2,22.5),'rgba(5,20,18,.7)');txt('CH₄',1460,500,80,GREEN,{f:MONO,a:a*seg(t,22.3,22.6),glow:'rgba(109,255,192,.6)'});
    txt('甲烷',1460,610,44,PAPER,{f:SANS,w:700,a:a*seg(t,22.6,22.9)});const bl=Math.floor(t*4)%2==0;txt('⚠ 超标',1460,680,36,RED,{f:SANS,w:700,a:a*seg(t,23,23.3)*(bl?1:0.5)});
    cap(t,T.hit+.6,23.3,'俄罗斯科考队赶到洞边，测量空气成分');cap(t,23.4,T.trace,'洞底附近，检测到大量甲烷');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：50 米的绳子，放不到底',PAPER,215,64);
    line([[500,360],[1000,360]],PAPER,3,true,a);line([[560,360],[600,880]],CYAN,3,true,a);line([[940,360],[900,880]],CYAN,3,true,a);line([[600,880],[900,880]],CYAN,2,false,a*0.5);
    const d=seg(t,25.4,27.4);line([[750,360],[750,360+d*330]],WARM,3,true,a);rect(730,360+d*330,40,30,WARM,3,a);
    txt('50 m',820,360+d*330,36,WARM,{f:MONO,al:'left',a:a*seg(t,26,26.4)});
    ctx.save();ctx.globalAlpha=a*seg(t,27.6,28)*0.5;ctx.fillStyle='rgba(127,232,255,.4)';ctx.fillRect(605,820,290,58);ctx.restore();
    txt('≈70 m',1300,820,90,RED,{f:MONO,a:a*seg(t,27.8,28.2),glow:'rgba(255,60,60,.6)'});txt('估计到洞底积水',1300,720,38,PAPER,{f:SANS,w:700,a:a*seg(t,28,28.4)});
    cap(t,T.trace+.4,27.6,'他们用 50 米的绳子吊下摄像机，还没到底');cap(t,27.7,T.reveal,'估计到洞底的积水，大约有 70 米深');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('9.6%',960,420,180,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('洞底附近空气里的甲烷',960,570,48,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    bar(700,680,900,46,1,'洞底',' ',32.4,t,RED);bar(700,770,900,46,0.004,'正常空气','≈0.0002%',33,t,CYAN);
    txt('高出 5 万多倍',1300,860,52,GREEN,{f:SANS,w:900,a:a*seg(t,33.6,34),glow:'rgba(109,255,192,.5)'});
    cap(t,T.reveal+.6,33.1,'洞底附近的空气里，甲烷高达 9.6%');cap(t,33.2,T.eye,'正常空气里只有约 0.0002%，高出了 5 万多倍');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'地下发生了什么？（一种解释）',PAPER,215,64);
    section(760,460,a,t,seg(t,37.4,40.6));
    txt('2012–2013',1500,460,56,WARM,{f:MONO,a:a*seg(t,37.4,37.8)});txt('夏天偏热约 5°C',1500,540,40,PAPER,{f:SANS,w:700,a:a*seg(t,37.7,38.1)});
    txt('冻土融化 → 放出甲烷',1500,650,36,GREEN,{f:SANS,w:700,a:a*seg(t,38.4,38.8)});txt('憋在冰层下 → 顶穿地面',1500,730,36,RED,{f:SANS,w:700,a:a*seg(t,39.4,39.8)});
    cap(t,T.eye+.4,39.9,'一种解释：2012、2013 年夏天比往常热约 5°C');cap(t,40,T.off,'冻土融化放出甲烷，憋在冰层下，最后把地面顶穿');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'几年后，巨洞变成了一个湖',PAPER,215,70);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    tundra(720,a,WARM);ctx.save();ctx.globalAlpha=a*0.5;ctx.fillStyle='rgba(127,232,255,.35)';ctx.beginPath();ctx.ellipse(960,720,300,70,0,0,6.28);ctx.fill();ctx.restore();
    ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=WARM;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(960,720,300,70,0,0,6.28);ctx.stroke();ctx.restore();circ(1500,440,60,WARM,3,a,'rgba(255,207,122,.25)');
    cap(t,T.off+.4,T.end,'坑里慢慢积满了水；后来，附近又发现了好几个类似的坑');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"世界尽头的入口"',760,400,100,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是冻土憋爆的一个"气泡"',760,560,84,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Nature News 2014（Plekhanov 科考队）· Hubberten · National Geographic',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'冻土下面还藏着什么？评论区报案',GREEN);}
}
function coverScene(){tundra(820,1,CYAN,1000,1820);crater(1400,820,1.8,1,CYAN,1);heli(1600,430,1,1,PAPER,0.2);ghost(1400,620,0.9,0.35);
  txt('冻土上',540,330,120,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('炸出巨洞？',540,490,120,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('CH₄ 9.6%',440,780,-1,0,GREEN,64,-0.1);}
