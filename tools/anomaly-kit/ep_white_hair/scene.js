// CASE 119 一夜白头：传说法国王后玛丽·安托瓦内特 1793 年上断头台前一夜白头（传说，史实存疑），医学上称 canities subita / "玛丽·安托瓦内特综合征"。
// 已长出的头发是角蛋白、没有活细胞，不会"变色"；颜色在毛囊根部由黑素细胞注入，黑素细胞来自黑素干细胞。
// 2020 年 Nature（Zhang、Hsu 等，哈佛）：小鼠受强烈压力/疼痛时交感神经释放去甲肾上腺素，使黑素干细胞过度激活、几天内耗尽，新长出的毛变白且不可逆。
// "突然变白"的一种解释：斑秃等让有色头发成片脱落，剩下的白发显露出来。2021 年 eLife（Rosenberg、Picard 等）：人类部分白发在压力减轻后恢复颜色。
const EP={caseNo:'119',name:'一夜白头',sfx:{ghost:[11.2,12.9,14.6],stings:[11.2,12.9,14.6],blips:[17.2,17.9,18.6,25.8,26.6,27.4,32.2,32.8,33.4,38,38.8,39.6],whisper:[9.6,16]}};
// 侧脸头像 + 头发 white:0..1
function headHair(x,y,s,a,white=0,c=PAPER,loss=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  headAt(0,0,110,c,a);line([[-30,110],[-40,220]],c,4,true,a);line([[30,110],[40,220]],c,4,true,a);
  const r=rng(31);for(let i=0;i<46;i++){const side=i%2?1:-1;const rr=116+r()*28;const end=-0.15+r()*0.35;const gone=r()<loss;const w=r()<white;if(gone)continue;
    const col=w?'rgb(245,248,248)':'rgb(205,160,80)';const P=[];const a0=-Math.PI/2+side*(r()*0.5);const a1=side>0?end:-Math.PI-end;
    for(let k=0;k<=12;k++){const an=a0+(a1-a0)*k/12;P.push([Math.cos(an)*rr,Math.sin(an)*rr]);}
    const lx=P[12][0];P.push([lx+side*8,P[12][1]+50+r()*70]);line(P,col,2.5,w,a*0.9);}
  ctx.restore();}
function follicle(x,y,s,a,t,mode=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  line([[-260,-200],[260,-200]],CYAN,3,true,a);txt('皮肤',-300,-200,38,DIM,{f:SANS,w:500,al:'right',a});
  line([[-60,-200],[-60,160],[-100,220],[0,260],[100,220],[60,160],[60,-200]],CYAN,3,true,a);
  const shaft=mode==2?'rgb(235,240,240)':'rgb(110,90,70)';line([[0,200],[0,-330]],shaft,12,false,a);line([[0,200],[0,-330]],PAPER,2,true,a*0.5);
  txt('头发（已死的角蛋白）',40,-300,38,PAPER,{f:SANS,w:700,al:'left',a});
  for(let i=0;i<6;i++){const an=i/6*6.28+t*0.5;circ(Math.cos(an)*70,220+Math.sin(an)*26,12,mode==2?DIM:WARM,2,a,mode==2?null:'rgba(255,207,122,.3)');}
  txt('黑素细胞：在根部上色',130,250,38,WARM,{f:SANS,w:700,al:'left',a});
  const st=mode>=1?Math.max(0,1-(t%3)):1;for(let i=0;i<3;i++)circ(-140+i*34,120,14,GREEN,3,a*(mode>=1?st:1),'rgba(109,255,192,.25)');
  txt('黑素干细胞',-250,70,38,GREEN,{f:SANS,w:700,a});
  ctx.restore();}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'一夜之间，满头白发',PAPER,215,100,{pop:1});sub(t,.9,T.lab,'传说她一夜之间，头发全白了');
    headHair(960,620,1.1,a*seg(t,.3,.9),seg(t,1.5,3.6));ghost(1500,620,1.1,a*flashA(t,[1.9,2.8,3.6],0.14));stamp('未解之谜',1600,880,2.8,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'1793 年 · 巴黎 · 革命监狱',PAPER,215,62);
    headHair(560,620,0.95,a*seg(t,4.9,5.4),0.1);
    [['法国王后',PAPER],['玛丽·安托瓦内特',WARM],['等待上断头台',RED]].forEach(([s,c],i)=>txt(s,1360,480+i*100,48,c,{f:SANS,w:700,a:a*seg(t,6+i*.6,6.4+i*.6)}));
    cap(t,T.lab+.4,7.4,'传说她在被处决前，头发一夜变白');cap(t,7.5,T.night+.2,'后来，"一夜白头"就有了个名字：玛丽·安托瓦内特综合征');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    rect(560,360,800,520,CYAN,3,a*0.6,'rgba(0,0,0,.3)');for(let x=600;x<1360;x+=60)line([[x,360],[x,880]],CYAN,3,true,a*0.5);
    headHair(960,620,0.95,a,seg(t,10.6,15),'rgb(200,205,205)');
    if(flashA(t,[11.2,12.9,14.6],0.16)){ghost(380,600,1.8,0.95);ghost(1560,600,1.3,0.6);}
    cap(t,T.night+.3,12.1,'牢房里，一根根头发从发根开始发白……');cap(t,12.2,14.2,'像有什么东西，一夜之间抽走了她的颜色','#d9e6e2');
    cap(t,14.3,T.foil,'恐惧，真能让人一夜白头？',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'剪下一根头发，放大看',PAPER,215,66);
    line([[300,600],[900,600]],'rgb(110,90,70)',14,false,a);line([[300,600],[900,600]],PAPER,2,true,a*0.5);circ(600,600,180,GREEN,3,a*seg(t,16.6,17));
    [['没有血管',PAPER],['没有神经',CYAN],['没有活细胞',RED]].forEach(([s,c],i)=>txt(s,1200,480+i*120,50,c,{f:SANS,w:700,al:'left',a:a*seg(t,17.2+i*.7,17.6+i*.7)}));
    cap(t,T.foil+.4,18.4,'露在头皮外的头发，其实是一根"死"的角蛋白');cap(t,18.5,T.hit,'它根本没法自己改变颜色');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'长出来的头发，不会变白！',RED,215,92,{pop:1,fi:.02});
    follicle(900,640,0.85,a,t,0);
    cap(t,T.hit+.6,23,'颜色是在头皮下的毛囊根部"染"上去的');cap(t,23.1,T.trace,'已经长出来的部分，颜色早就定死了');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'2020 年，哈佛团队用小鼠做实验',PAPER,215,60);
    [['黑毛小鼠',CYAN,25.6],['施加强烈疼痛压力',WARM,26.4],['新长出的毛全变白',PAPER,27.2]].forEach(([s,c,t0],i)=>{const ca=a*seg(t,t0,t0+.4);const x=380+i*580;rect(x-220,420,440,260,c,3,ca,'rgba(127,232,255,.04)');txt(s,x,550,40,c,{f:SANS,w:700,a:ca});if(i<2)txt('→',x+290,550,50,DIM,{f:MONO,a:ca});});
    cap(t,T.trace+.4,27.6,'研究者发现：压力确实能让毛变白');cap(t,27.7,T.reveal,'但凶手不是"吓"，而是一条神经');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('交感神经',520,400,140,RED,{a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('释放去甲肾上腺素',520,540,44,PAPER,{f:SANS,w:700,a:a*seg(t,31.6,32)});
    follicle(1300,660,0.72,a*seg(t,31.8,32.2),t,seg(t,33,34)>0.5?2:1);
    cap(t,T.reveal+.6,33.9,'压力让交感神经狂放去甲肾上腺素，干细胞被一次性"催"光');cap(t,34,T.eye,'几天内耗尽，之后长出来的毛，就再也没有颜色');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'那"一夜之间"怎么解释？',PAPER,215,64);
    headHair(520,640,0.8,a,0.35,PAPER,0);txt('→',960,640,80,DIM,{f:MONO,a:a*seg(t,38,38.4)});headHair(1400,640,0.8,a*seg(t,38.2,38.6),1,PAPER,0.5);
    txt('（一种解释）',W/2,800,34,PAPER,{f:SANS,w:700,a:a*seg(t,38.6,39)});
    cap(t,T.eye+.4,39.9,'斑秃等疾病可能专挑有颜色的头发掉，白发留了下来');cap(t,40,T.off,'看起来，就像一夜之间全白了');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'压力退去，有的白发会变回来',PAPER,215,68);glowDot(W/2,640,560,'rgba(255,200,120,.22)',a);
    headHair(960,640,0.95,a,lerp(0.6,0.15,seg(t,42.3,44.5)),WARM);
    cap(t,T.off+.4,T.end,'2021 年的研究发现：人在压力减轻后，部分白发恢复了颜色');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('有些"一夜白头"',760,400,110,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('是神经替你扛下了压力',760,560,88,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1660,480,46.2,t,RED,86,-0.14);
    txt('资料：Zhang et al. 2020《Nature》· Rosenberg et al. 2021《eLife》· 王后一夜白头为传说 · 斑秃说为一种解释',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你身边有人一夜白头吗？评论区报案',GREEN);}
}
function coverScene(){headHair(1400,620,1.2,1,0.75,'rgb(220,225,225)');ghost(1800,600,1,0.5);
  txt('一夜之间满头白发',580,330,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('凶手竟是一条神经',580,490,96,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('1793',420,740,-1,0,GREEN,80,-0.1);}
