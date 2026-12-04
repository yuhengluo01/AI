// CASE 092 镭女孩：1917 年起美国镭公司（U.S. Radium Corporation，新泽西）招年轻女工涂夜光表盘（Undark 夜光漆）；被鼓励用嘴抿尖笔刷（lip, dip, paint）；
// 头发、脸、衣服在暗处发光，被称作 ghost girls；镭与钙同族，被身体当钙沉积进骨头，从内部照射 → 下颌骨坏死（radium jaw）、贫血、骨癌；镭-226 半衰期约 1600 年；
// Grace Fryer 等五名女工起诉，1928 年和解（每人 1 万美元 + 每年 600 美元）；推动职业病赔偿与辐射安全标准
const EP={caseNo:'092',name:'夜光镭女孩',sfx:{ghost:[11.6,13.4,14.7],stings:[12.5],blips:[22.4,26,27.6,32.2,33.4,38.2,39],whisper:[10,16]}};
const GLO='#b6ff7a';
function dial(x,y,r,a,glow=1,c=CYAN){if(a<=0)return;circ(x,y,r,c,4,a,'rgba(127,232,255,.04)');
  for(let k=1;k<=12;k++){const g=k/12*6.2832-1.57;txt(String(k),x+Math.cos(g)*r*0.78,y+Math.sin(g)*r*0.78,r*0.16,GLO,{f:MONO,a:a*glow,glow:'rgba(182,255,122,.9)',blur:20});}
  line([[x,y],[x+r*0.35,y-r*0.3]],GLO,4,true,a*glow);line([[x,y],[x-r*0.1,y-r*0.6]],GLO,3,true,a*glow);}
function brush(x,y,a,rot=-0.6){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(rot);line([[0,0],[0,-160]],WARM,4,true,a);line([[-6,0],[0,22],[6,0]],GLO,3,true,a);ctx.restore();}
function glowGirl(x,y,s,a,g){if(a<=0)return;glowDot(x,y-90*s,180*s,`rgba(182,255,122,${0.35*g})`,a);personStand(x,y,s,a,g>0.5?GLO:PAPER);}
function bone(x,y,w,a,c=PAPER){if(a<=0)return;line([[x-w/2+16,y-8],[x+w/2-16,y-8]],c,4,true,a);line([[x-w/2+16,y+8],[x+w/2-16,y+8]],c,4,true,a);
  for(const s of [-1,1]){circ(x+s*(w/2-14),y-12,13,c,4,a);circ(x+s*(w/2-14),y+12,13,c,4,a);}}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'她们的身体，在黑暗里发光',PAPER,215,88,{pop:1});sub(t,.9,T.lab,'一群年轻女工，一个接一个倒下');
    glowGirl(760,820,1.4,a*seg(t,.3,.8),0.5+0.5*Math.sin(t*4));glowGirl(1160,820,1.4,a*seg(t,.6,1.1),0.5+0.5*Math.sin(t*4+1));
    stamp('离奇死亡',1600,880,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1917 · 美国新泽西 · 表盘工厂',PAPER,215,64);
    line([[300,720],[1000,720]],CYAN,3,true,a*seg(t,4.8,5.2));personSit(560,760,1.1,a*seg(t,5,5.4));brush(640,690,a*seg(t,5.3,5.6));
    dial(1380,560,220,a*seg(t,7.3,7.8),seg(t,7.8,8.6));
    cap(t,T.lab+.4,7.2,'1917 年，美国新泽西一家工厂招来大批年轻女工');cap(t,7.3,T.night+.2,'她们的工作：给手表表盘涂上会发光的夜光漆');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    line([[200,840],[1720,840]],'rgb(120,150,150)',2,true,a*0.6);
    const wx=lerp(600,1300,seg(t,10,16));glowGirl(wx,840,1.3,a,1);
    const g=flashA(t,[11.6,13.4,14.7],0.15);if(g){ghost(wx+260,620,1.6,0.85);}
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.5,'下班走在夜路上，她们的头发和衣服都在发光');cap(t,12.6,15.1,'镇上的人叫她们“幽灵女孩”','#d9e6e2');
    cap(t,15.2,T.foil,'几年后，她们牙齿松动，下巴骨头开始坏死',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'一个每天重复几百次的小动作',PAPER,215,70);
    const k=Math.floor((t-16)*1.5)%3;
    ['抿','蘸','涂'].forEach((s,i)=>{const ca=a*seg(t,16.3+i*.3,16.6+i*.3);rect(420+i*400-120,420,240,240,i==k?GREEN:CYAN,3,ca,'rgba(127,232,255,.04)');txt(s,420+i*400,540,120,i==k?GREEN:PAPER,{a:ca,glow:i==k?'rgba(109,255,192,.6)':null});});
    txt('Lip · Dip · Paint',820,760,48,WARM,{f:MONO,a:a*seg(t,17.4,17.8)});
    cap(t,T.foil+.4,18.4,'为了让笔尖够细，她们用嘴唇把笔刷抿尖');cap(t,18.5,T.hit,'抿一下，蘸漆，涂一笔，一遍又一遍');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'夜光漆里掺了镭！',RED,215,100,{pop:1,fi:.02});
    const ca=a*seg(t,21.1,21.4);rect(480,420,280,280,GLO,4,ca,'rgba(182,255,122,.08)');txt('88',510,460,36,GLO,{f:MONO,al:'left',a:ca});txt('Ra',620,580,130,GLO,{f:MONO,a:ca,glow:'rgba(182,255,122,.9)',blur:40});
    for(let k=0;k<3;k++){const g=k*2.094+t*0.8;ctx.save();ctx.globalAlpha=ca*0.8;ctx.fillStyle=WARM;ctx.beginPath();ctx.moveTo(620,560);ctx.arc(620,560,200,g,g+0.6);ctx.closePath();ctx.globalAlpha=ca*0.12;ctx.fill();ctx.restore();}
    txt('放射性元素',1320,520,80,GREEN,{a:a*seg(t,22.4,22.8),glow:'rgba(109,255,192,.6)'});txt('每抿一次，吞下一点',1320,650,48,PAPER,{f:SANS,w:700,a:a*seg(t,22.8,23.2)});
    cap(t,T.hit+.6,23.3,'那种夜光漆里，掺的是放射性元素：镭');cap(t,23.4,T.trace,'每抿一次笔尖，她们就吞下一点点镭');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：吞下去的镭去了哪？',PAPER,215,64);
    personStand(560,860,2.2,a*seg(t,25.3,25.6),'rgb(170,190,190)');
    const q=seg(t,26,27.5);glowDot(560,lerp(480,700,q),40,'rgba(182,255,122,.95)',a*seg(t,25.8,26));
    bone(1300,560,360,a*seg(t,27.4,27.8));glowDot(1300,560,160,'rgba(182,255,122,.5)',a*seg(t,28,28.6));
    line([[700,620],[1080,560]],GREEN,3,true,a*seg(t,27.3,27.7));line([[1050,540],[1080,560],[1054,586]],GREEN,3,true,a*seg(t,27.3,27.7));
    txt('骨头',1300,700,52,GREEN,{f:SANS,w:700,a:a*seg(t,27.8,28.2)});
    cap(t,T.trace+.4,27.5,'吞下去的镭，并没有被排出体外');cap(t,27.6,T.reveal,'它跑进了骨头里，在里面一待就是一辈子');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('Ra ≈ Ca',560,440,170,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('镭 和 钙 是同一族元素',560,600,48,PAPER,{f:SANS,w:700,a:a*seg(t,31.8,32.2)});
    bone(1380,520,420,a*seg(t,32.2,32.6),GLO);for(let k=0;k<8;k++){const g=k/8*6.2832+t*0.5;line([[1380+Math.cos(g)*240,520+Math.sin(g)*130],[1380+Math.cos(g)*300,520+Math.sin(g)*165]],WARM,3,true,a*seg(t,33,33.4)*(0.5+0.5*Math.sin(t*8+k)));}
    txt('半衰期 约 1600 年',1380,740,52,WARM,{f:SANS,w:700,a:a*seg(t,33.4,33.8)});
    cap(t,T.reveal+.6,34.2,'镭和钙是同一族元素，身体把镭当成了钙');cap(t,34.3,T.eye,'镭被砌进骨头，从里面不停地放出辐射');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么最先坏的是下巴？',PAPER,215,64);
    [['抿笔刷','镭从嘴进入',440,37.4,CYAN],['沉进骨头','下颌骨首当其冲',960,38.2,RED],['镭下颌','骨头坏死、贫血',1480,39,WARM]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,420,440,280,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,510,56,c,{a:ca});txt(s,x,620,32,PAPER,{f:SANS,w:700,a:ca});if(i)line([[x-300,560],[x-232,560],[x-250,546]],c,3,true,ca);});
    cap(t,T.eye+.4,39.9,'辐射从骨头内部一点点破坏，下巴最先出问题');cap(t,40,T.off,'这就是“镭下颌”，许多女工因此早早离世');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'她们没有沉默',PAPER,215,76);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    [700,830,960,1090,1220].forEach((x,i)=>personStand(x,820,1.0,a*seg(t,42.2+i*.12,42.5+i*.12),WARM));
    cap(t,T.off+.4,T.end,'1928 年，Grace Fryer 等五名女工起诉公司并获得和解');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"发光的幽灵女孩"',760,400,96,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是被镭夺走健康的普通女工',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Atomic Heritage Foundation「Radium Girls」· Kate Moore《The Radium Girls》· 美国国家档案馆',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'她们的抗争推动了职业安全保护。还想查哪桩旧案？评论区报案',GREEN,975,42);}
}
function coverScene(){glowGirl(1360,880,2.0,1,1);dial(1700,400,140,1,1);
  txt('她们在黑暗里',560,330,104,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('浑身发光',560,480,110,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('Ra 88',420,760,-1,0,GREEN,64,-0.1);}
