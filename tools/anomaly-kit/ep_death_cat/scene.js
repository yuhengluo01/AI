// CASE 069 死神猫奥斯卡（美国罗得岛普罗维登斯 Steere House 护理康复中心，41 床的失智症楼层；2005 年作为小猫被收养；平时冷淡，却会蜷在临终病人身边，几小时内病人离世；
// David Dosa 2007《NEJM》357:328「A Day in the Life of Oscar the Cat」；当时已"准确预言"约 25 次，工作人员据此通知家属；2015 年前后约 100 次；2022.2.22 去世，17 岁；
// 解释：可能闻到临终时身体释放的化学气味（Teno、Dosa，一种解释）；也可能对安静、不动、护士忙碌形成习得反应；怀疑者：确认偏误）
const EP={caseNo:'069',name:'死神猫',sfx:{ghost:[11.4,13.0,14.6],stings:[13.0],blips:[22.2,25.6,26.8,28.0,32.0,34.4,37.4,38.6],whisper:[10,16]}};
// 坐着的猫（侧影线稿），(x,y)=脚底中点
function cat(x,y,s,a,c=PAPER,o={}){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha*=clamp(a);ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=14;ctx.lineJoin='round';
  if(o.curl){ctx.beginPath();ctx.ellipse(0,-34,80,36,0,0,6.28);ctx.stroke();ctx.beginPath();ctx.arc(60,-50,26,0,6.28);ctx.stroke();
    ctx.beginPath();ctx.moveTo(48,-72);ctx.lineTo(54,-92);ctx.lineTo(66,-74);ctx.moveTo(70,-72);ctx.lineTo(82,-88);ctx.lineTo(84,-66);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-80,-30);ctx.quadraticCurveTo(-60,10,30,0);ctx.stroke();}
  else{ctx.beginPath();ctx.moveTo(-40,0);ctx.quadraticCurveTo(-60,-70,-20,-120);ctx.lineTo(20,-120);ctx.quadraticCurveTo(50,-60,40,0);ctx.closePath();ctx.stroke();
    ctx.beginPath();ctx.arc(0,-150,34,0,6.28);ctx.stroke();ctx.beginPath();ctx.moveTo(-30,-170);ctx.lineTo(-26,-200);ctx.lineTo(-8,-182);ctx.moveTo(8,-182);ctx.lineTo(26,-200);ctx.lineTo(30,-170);ctx.stroke();
    ctx.beginPath();ctx.moveTo(40,-6);ctx.quadraticCurveTo(110,-10,90,-70);ctx.stroke();
    const ec=o.eyes||0;if(ec>0){ctx.globalAlpha*=ec;ctx.fillStyle=o.ecol||GREEN;ctx.shadowColor=o.ecol||GREEN;ctx.shadowBlur=20;ctx.beginPath();ctx.ellipse(-12,-152,5,8,0,0,6.28);ctx.ellipse(12,-152,5,8,0,0,6.28);ctx.fill();}}
  ctx.restore();}
function door(x,y,a,c=CYAN,n=''){if(a<=0)return;rect(x-70,y-240,140,240,c,3,a);circ(x+46,y-120,6,c,2,a);if(n)txt(n,x,y-270,28,c,{f:MONO,a});}
function corridor(a,c='rgb(110,150,160)'){line([[100,860],[1820,860]],c,3,true,a);line([[100,300],[1820,300]],c,2,false,a*0.5);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'它跳上谁的床，谁就活不过几小时',PAPER,215,82,{pop:1});sub(t,.9,T.lab,'美国一家养老院里的"死神猫"');
    bed(1080,800,440,a);personLie(1080,780,1,a*0.8,'rgb(200,215,210)');cat(lerp(560,760,seg(t,.6,3)),800,1.2,a,PAPER,{eyes:1});
    stamp('未解之谜',1600,930,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'美国罗得岛 · 普罗维登斯 · 斯蒂尔之家',PAPER,215,58);
    corridor(a*seg(t,4.7,5.1),CYAN);[520,960,1400].forEach((x,i)=>door(x,860,a*seg(t,4.9+i*.2,5.3+i*.2),CYAN,['301','302','303'][i]));
    cat(780,860,0.9,a*seg(t,5.6,6),PAPER,{eyes:0.6});
    cap(t,T.lab+.4,7.4,'2005 年，这家养老院的失智症楼层收养了一只小猫');cap(t,7.5,T.night+.2,'它叫奥斯卡，平时很冷淡，几乎不让人抱');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    corridor(a*0.7);door(1400,860,a*0.7,'rgb(110,150,160)','303');
    const cp=seg(t,10.4,13.6);cat(lerp(300,1200,cp),860,0.9,a,'rgb(200,215,210)',{eyes:0.4+0.6*flashA(t,[11.4,13.0,14.6],0.3),ecol:flashA(t,[13.0],0.3)?RED:GREEN});
    ghost(lerp(1700,1500,seg(t,11,15)),600,1,a*flashA(t,[11.4,13.0,14.6],0.13));
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'可有些夜里，它会沿着走廊停在某一扇门前');cap(t,13.0,15.1,'走进去，跳上床，蜷在病人身边不肯走','#d9e6e2');
    cap(t,15.2,T.foil,'几个小时后，那位病人安静地走了',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'一次是巧合，那十次呢？',PAPER,215,76);
    bed(960,760,520,a*seg(t,16.3,16.7));cat(960,740,1.1,a*seg(t,16.5,16.9),PAPER,{curl:1});
    txt('通知家属',1540,560,52,WARM,{f:SANS,w:900,a:a*seg(t,18.4,18.8),glow:'rgba(255,207,122,.5)'});
    cap(t,T.foil+.4,18.4,'后来，只要它蜷上谁的床');cap(t,18.5,T.hit,'护士就会打电话，请家属尽快赶来');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'它"预言"了 25 次死亡！',RED,215,96,{pop:1,fi:.02});
    for(let i=0;i<25;i++){const ca=a*seg(t,21.3+i*0.08,21.45+i*0.08);const x=560+(i%10)*90,y=470+Math.floor(i/10)*120;circ(x,y,26,RED,3,ca);}
    txt('《新英格兰医学杂志》· 2007',W/2,860,36,PAPER,{f:SANS,w:700,a:a*seg(t,23.4,23.8)});
    cap(t,T.hit+.8,23.4,'2007 年，医生多萨把它写进了顶级医学期刊');cap(t,23.4,T.trace,'那时它已"准确预言"约 25 次，后来累计约 100 次');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：它到底感觉到了什么？',PAPER,215,64);
    [['气味','身体的化学变化',440,25.6],['安静','病人不再动',960,26.8],['人的举动','护士进进出出',1480,28.0]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-230,400,460,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,510,62,WARM,{a:ca});txt(s,x,630,34,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.trace+.4,27.6,'猫的嗅觉比人灵敏得多，还特别会察言观色');cap(t,27.7,T.reveal,'它看到、闻到的，可能比我们以为的多');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('气味',600,440,190,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    [[1200,420],[1300,360],[1400,440],[1300,520],[1500,380]].forEach(([x,y],i)=>circ(x+Math.sin(t*2+i)*10,y,22,GREEN,3,a*seg(t,31.4+i*.15,31.7+i*.15)));
    line([[1200,420],[1300,360],[1400,440],[1300,520],[1200,420]],GREEN,2,true,a*seg(t,32,32.4));line([[1400,440],[1500,380]],GREEN,2,true,a*seg(t,32,32.4));
    txt('临终时身体会释放特殊的化学物质，它可能闻到了（一种解释）',W/2,640,44,PAPER,{f:SANS,w:700,a:a*seg(t,31.8,32.2)});
    txt('也可能是"安静、不动、护士忙碌"让它学会了这个规律',W/2,750,38,CYAN,{f:SANS,w:700,a:a*seg(t,34.3,34.7)});
    cap(t,T.reveal+.6,34.2,'照顾它的医生们认为，它很可能是闻到了某种气味');cap(t,34.3,T.eye,'它也许只是喜欢待在安静、温暖的床上');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么我们觉得它"通灵"？',PAPER,215,64);
    [['猜中的','被一次次传颂',640,37.4],['没猜中的','很快被忘掉',1280,38.6]].forEach(([b,s,x,t0])=>{const ca=a*seg(t,t0,t0+.3);rect(x-290,400,580,320,CYAN,3,ca,'rgba(127,232,255,.05)');txt(b,x,500,64,WARM,{a:ca});txt(s,x,630,36,PAPER,{f:SANS,w:500,a:ca});});
    cap(t,T.eye+.4,39.9,'怀疑者指出：人总是记住"灵验"的那几次');cap(t,40,T.off,'这叫确认偏误，会让巧合看起来像预言');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'它不是死神，是最后的陪伴',PAPER,215,66);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    bed(960,780,520,a,WARM);cat(960,760,1.1,a,WARM,{curl:1});
    cap(t,T.off+.4,T.end,'很多家属感谢它，让亲人走的时候不孤单');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"死神"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('只是一只鼻子很灵的猫',760,560,80,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1600,480,46.2,t,RED,90,-0.14);
    txt('资料：Dosa, NEJM 2007;357:328 · 奥斯卡于 2022 年去世，享年 17 岁 · 机制为推测',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你家猫做过让你发毛的事吗？评论区报案',GREEN);}
}
function coverScene(){bed(1400,860,520,1);personLie(1390,830,1.1,0.6,'rgb(200,215,210)');cat(1730,930,1.2,1,PAPER,{eyes:1,ecol:RED});glowDot(1730,740,300,'rgba(255,40,40,.14)',1);
  txt('它跳上谁的床',560,320,104,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('谁就快要走了',560,470,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('25次',330,800,-1,0,GREEN,64,-0.1);}
