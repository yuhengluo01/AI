// CASE 103 录音里的鬼声 EVP：1959 年瑞典画家/电影人 Friedrich Jürgenson 录鸟叫，回放听到人声，坚信是已故亲人；Konstantin Raudive 录了十万多段，1968 年出书（英译《Breakthrough》1971）；
// Barušs 2001：把收音机调到空白频段 81 次、约 60 小时，录到一些像人声的声音，但不能证明异常；主流解释：听觉空想性错视（pareidolia）、电台串音、磁带残留、期待暗示
const EP={caseNo:'103',name:'录音里的鬼声',sfx:{ghost:[11.0,12.9,14.5],stings:[11.8,14.0],blips:[22.4,26.2,27.4,32.2,33.2,34.2,38,38.8,39.6],whisper:[4.5,21]}};
function recorder(x,y,s,a,t,c=CYAN,spin=1){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);rect(-200,-110,400,220,c,4,a,'rgba(127,232,255,.04)');
  for(const cx of [-90,90]){circ(cx,-20,60,c,3,a);for(let k=0;k<3;k++){const an=t*3*spin+k*2.094;line([[cx,-20],[cx+Math.cos(an)*50,-20+Math.sin(an)*50]],c,2.5,true,a);}}
  line([[-90,40],[90,40]],c,2,false,a*0.7);rect(-150,70,60,22,c,2,a);rect(-60,70,60,22,RED,2,a);circ(140,82,10,null,0,a*(Math.floor(t*2)%2?1:0.2),RED);ctx.restore();}
function wave(x0,x1,y,t,a,amp,c=GREEN,spike=null,seed=3){const p=[];const r=rng(seed+Math.floor(t*20));for(let x=x0;x<=x1;x+=6){let v=(r()-.5)*amp;if(spike&&x>spike[0]&&x<spike[1])v*=3.2*Math.abs(Math.sin((x-spike[0])*0.05));p.push([x,y+v]);}line(p,c,2,true,a);}
function bird(x,y,s,a,c=PAPER){line([[x-20*s,y-8*s],[x,y],[x+20*s,y-8*s]],c,3,true,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'录音里，有死人在说话？',PAPER,215,86,{pop:1});sub(t,.9,T.lab,'空无一人的房间，回放时多了一个声音');
    recorder(700,640,1.2,a*seg(t,.3,.8),t);wave(1000,1700,640,t,a*seg(t,.6,1),40,GREEN,t>2?[1300,1460]:null);
    ghost(1380,600,1.4,a*seg(t,2,2.6)*0.45*(0.6+0.4*Math.sin(t*13)));stamp('鬼声事件',1600,890,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'瑞典 · 1959',PAPER,215,72);
    const la=a*seg(t,4.7,5.2);line([[200,820],[1000,820]],CYAN,2,false,la*0.5);line([[820,820],[820,520]],CYAN,4,true,la);circ(820,470,110,CYAN,3,la);
    personStand(460,820,1.3,la);line([[500,690],[580,640]],PAPER,3,true,la);circ(592,632,14,PAPER,3,la);
    for(let i=0;i<3;i++)bird(760+i*70+Math.sin(t*2+i)*10,380+Math.cos(t*2.6+i)*12,1.2,la*seg(t,5.4,5.8));
    [['画家于尔根松在录鸟叫',PAPER],['回放时，多了一个人声',WARM],['他坚信：是死去的亲人',RED]].forEach(([s,c],i)=>txt(s,1420,520+i*90,44,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.3,'1959 年，瑞典画家于尔根松在野外录鸟叫');cap(t,7.4,T.night+.2,'回放时，他听到了一个不该存在的人声');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);const gr='rgb(150,180,180)';
    recorder(960,560,1.1,a*0.85,t,gr);wave(300,1620,800,t,a*0.7,30,gr,(t>12&&t<13)||(t>14.2&&t<15)?[700,1200]:null);
    const words=['……听……','……见……','……吗……'];words.forEach((s,i)=>{const ca=a*win(t,11.6+i*.9,12.6+i*.9,.1,.3);txt(s,500+i*460,380+(i%2)*40,52,RED,{f:SERIF,a:ca*(0.6+0.4*Math.sin(t*30)),glow:'rgba(255,60,60,.6)'});});
    if(flashA(t,[11.0,12.9,14.5],0.15)){ghost(1440,600,2.0,0.9);ghost(460,620,1.4,0.6);}
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.2,'深夜回放，沙沙声里有人在低语');cap(t,12.3,14.1,'他坚信，那是死去的亲人在呼唤他','#d9e6e2');
    cap(t,14.2,T.foil,'这被称为 EVP：电子语音现象',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'越来越多人听见了“亡灵”',PAPER,215,68);
    txt('100000+',600,520,120,RED,{f:MONO,a:a*seg(t,16.4,16.8),glow:'rgba(255,60,60,.6)'});txt('段“鬼声”录音 · 劳迪夫',600,640,40,PAPER,{f:SANS,w:700,a:a*seg(t,16.7,17.1)});
    recorder(1400,560,0.8,a*seg(t,18.4,18.8),t);personStand(1680,760,1,a*seg(t,18.6,19));txt('今天的猎鬼人',1460,780,38,WARM,{f:SANS,w:700,a:a*seg(t,18.8,19.2)});
    cap(t,T.foil+.4,18.4,'学者劳迪夫录了十万多段，1968 年出书');cap(t,18.5,T.hit,'直到今天，猎鬼人还拿着录音机在凶宅“问话”');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'录不到亡灵，只有噪声！',RED,215,100,{pop:1,fi:.02});
    rect(240,420,820,360,GREEN,3,a*seg(t,21.05,21.3),'rgba(0,0,0,.3)');wave(260,1040,600,t,a*seg(t,21.1,21.4),120,GREEN);txt('空白无线电频段',650,830,36,GREEN,{f:SANS,w:700,a:a*seg(t,21.6,22)});
    txt('81 次',1440,480,90,PAPER,{f:MONO,a:a*seg(t,22.4,22.8)});txt('约 60 小时',1440,600,64,WARM,{f:MONO,a:a*seg(t,22.8,23.2)});txt('无法证明来自亡灵',1440,720,46,RED,{f:SANS,w:900,a:a*seg(t,23.4,23.8)});
    cap(t,T.hit+.6,23.2,'心理学家把收音机调到空白频段，录了约 60 小时');cap(t,23.3,T.trace,'录到一些像人声的声音，但没有一段能证明是亡灵');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：声音是谁“说”的？',PAPER,215,64);
    [['白噪声',GREEN],['电台串音',CYAN],['磁带残留',WARM]].forEach(([s,c],i)=>{const ca=a*seg(t,25.4+i*.5,25.8+i*.5);rect(220,390+i*150,300,100,c,3,ca);txt(s,370,440+i*150,40,c,{f:SANS,w:700,a:ca});line([[540,440+i*150],[780,600]],c,2.5,true,ca*0.7);});
    brain(980,600,1.3,CYAN,a*seg(t,26.8,27.2),seg(t,27.6,28.4)*0.7);
    line([[1180,600],[1320,600]],RED,4,true,a*seg(t,28,28.3));txt('“救我”',1560,600,90,RED,{a:a*seg(t,28.3,28.7),glow:'rgba(255,60,60,.6)'});
    cap(t,T.trace+.4,27.3,'噪声里混着电台串音、磁带没擦干净的残留');cap(t,27.4,T.reveal,'真正“说话”的，是听的人自己的大脑');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('PAREIDOLIA',W/2,400,140,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('听觉空想性错视',W/2,540,60,PAPER,{a:a*seg(t,31.6,32)});
    wave(260,820,720,t,a*seg(t,32.2,32.5),70,GREEN);line([[860,720],[1000,720]],CYAN,4,true,a*seg(t,32.6,32.9));line([[980,705],[1000,720],[980,735]],CYAN,4,true,a*seg(t,32.6,32.9));
    txt('“有人在说话”',1340,720,60,WARM,{a:a*seg(t,33.2,33.6)});circ(1700,720,50,CYAN,3,a*seg(t,34.2,34.6));circ(1683,710,6,null,0,a*seg(t,34.2,34.6),CYAN);circ(1717,710,6,null,0,a*seg(t,34.2,34.6),CYAN);line([[1680,740],[1720,740]],CYAN,3,true,a*seg(t,34.2,34.6));
    cap(t,T.reveal+.6,33.9,'大脑会主动在杂音里“找”人说话的声音');cap(t,34,T.eye,'就像在云朵、墙皮上看见人脸一样');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么“越听越像”？',PAPER,215,64);
    [['天生找人声','听漏了危险更致命',440,37.4,CYAN],['先给你字幕','你就会听成那句话',960,38.2,RED],['思念与恐惧','急着把杂音补成句子',1480,39,WARM]].forEach(([b,s,x,t0,c])=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,380,440,250,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,470,50,c,{a:ca});txt(s,x,570,30,PAPER,{f:SANS,w:700,a:ca});});
    cap(t,T.eye+.4,39.9,'先告诉你“他在说救命”，你就真的会听成救命');cap(t,40,T.off,'思念和恐惧，让大脑更急着把杂音补成句子');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'不带期待去听，只剩沙沙声',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    recorder(760,620,1.1,a,t,WARM);wave(1060,1720,620,t,a,24,WARM);
    cap(t,T.off+.4,T.end,'不看字幕、不带期待地听，大多数“鬼声”就消失了');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"鬼声"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是大脑在噪声里造句',760,560,90,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Jürgenson 1959 · Raudive 1968《Breakthrough》· Barušs 2001《Journal of Scientific Exploration》',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你听过最吓人的录音是什么？评论区报案',GREEN);}
}
function coverScene(){recorder(1360,620,1.1,1,0.3);wave(1100,1820,860,0.5,1,40,GREEN,[1350,1560]);ghost(1600,560,1.3,0.45);txt('……救……我……',1360,380,54,RED,{glow:'rgba(255,60,60,.6)'});
  txt('录音里有鬼说话？',560,330,100,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('是你的大脑在造句',560,490,100,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('EVP',400,780,-1,0,GREEN,80,-0.1);}
