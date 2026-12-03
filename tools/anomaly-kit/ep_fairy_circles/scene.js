// CASE 087 仙女圈：纳米比亚纳米布沙漠，离海岸约 80–140 公里，数以百万计的圆形秃斑，每个直径几米；辛巴人传说神灵脚印；地下龙喷毒气为民间传说
// Juergens 2013《Science》：沙白蚁 Psammotermes allocerus 啃食草根说；Getzin 等 2022《Perspectives in Plant Ecology, Evolution and Systematics》：
// 雨后约 10–20 天圈内新草死亡，根未被啃、与圈外一样长；土壤湿度每 30 分钟测一次（2020 旱季–2022 雨季）；水在土里横向移动超过 7 米；植物自组织为一种解释，争论未完全结束；2014 年澳大利亚也发现
const EP={caseNo:'087',name:'沙漠鬼圈',sfx:{ghost:[11.4,13.3,14.6],stings:[13.3],blips:[22.4,26.2,27.8,32.2,33.4,38.2,39],whisper:[10,16]}};
const CIR=[];{const r=rng(5);for(let j=0;j<7;j++)for(let i=0;i<13;i++){CIR.push({x:150+i*140+(j%2)*70+(r()-.5)*30,y:400+j*80+(r()-.5)*16,r:28+r()*12,d:r()});}}
const GR=[];{const r=rng(6);for(let i=0;i<1400;i++)GR.push([r()*W,380+r()*560,r()]);}
function field(t,a,showC=1,dark=0){if(a<=0)return;ctx.save();ctx.globalAlpha=a;
  ctx.strokeStyle=dark?'rgba(140,170,150,.6)':'rgba(170,230,160,.75)';ctx.lineWidth=1.6;
  for(const [x,y,s] of GR){let inC=false;for(const c of CIR){if((x-c.x)**2+((y-c.y)*1.6)**2<(c.r*1.15)**2){inC=true;break;}}if(inC&&showC)continue;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(s-.5)*6,y-6-s*6);ctx.stroke();}
  ctx.restore();
  if(showC)for(const c of CIR){const ca=a*clamp(showC*2-c.d);ctx.save();ctx.globalAlpha=ca;ctx.strokeStyle=dark?'rgba(190,200,190,.6)':WARM;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(c.x,c.y,c.r*1.15,c.r*0.72,0,0,6.28);ctx.stroke();ctx.restore();}}
function footprint(x,y,s,a,c='rgb(200,210,210)'){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=a;ctx.filter='blur(4px)';ctx.fillStyle=c;
  ctx.beginPath();ctx.ellipse(0,40,70,110,0,0,6.28);ctx.fill();[[-60,-90,22],[-25,-110,24],[15,-112,24],[52,-98,22],[80,-70,18]].forEach(([px,py,r])=>{ctx.beginPath();ctx.arc(px,py,r,0,6.28);ctx.fill();});ctx.filter='none';ctx.restore();}
function grass(x,y,h,a,dead=0,root=120,bit=0){const c=dead?'rgb(170,150,110)':'rgb(150,230,150)';line([[x,y],[x-10,y-h]],c,3,true,a);line([[x,y],[x+12,y-h*0.9]],c,3,true,a);line([[x,y],[x,y-h*1.05]],c,3,true,a);
  line([[x,y],[x-14,y+root*0.5],[x-6,y+root]],'rgb(220,200,160)',2,true,a*0.85);line([[x,y],[x+16,y+root*0.6],[x+10,y+root*0.95]],'rgb(220,200,160)',2,true,a*0.85);
  if(bit)line([[x-12,y+root*0.6],[x+8,y+root*0.7]],RED,3,true,a);}
function scene(t){
  if(t<T.lab){const a=win(t,0,T.lab,.2,.4);
    title(t,0,T.lab,'沙漠里，冒出了几百万个“鬼圈”',PAPER,215,80,{pop:1});sub(t,.9,T.lab,'圈里寸草不生');
    field(t,a*seg(t,.3,.8),seg(t,.8,3.4));
    stamp('未解之谜',1600,920,2.6,t,RED,58,-0.12);}
  if(t>=T.lab&&t<T.night+.4){const a=win(t,T.lab,T.night+.4,.35,.6);
    title(t,T.lab,T.night+.4,'纳米布沙漠 · 纳米比亚',PAPER,215,60);
    field(t,a*0.85,1);
    cap(t,T.lab+.4,7.3,'离海岸约 80 到 140 公里，草原上布满圆形秃斑');cap(t,7.4,T.night+.2,'每个直径好几米，间距均匀，从空中看像一张网');}
  if(t>=T.night&&t<T.foil+.2){const a=win(t,T.night,T.foil+.2,.3,.4);
    field(t,a*0.6,1,1);
    const g=flashA(t,[11.4,13.3,14.6],0.16);if(g){footprint(700,620,1.5,g*0.75);footprint(1250,560,1.5,g*0.75);}
    if(t>15.2&&t<15.5){ctx.save();ctx.fillStyle=`rgba(255,255,255,${0.45*(1-(t-15.2)/0.3)})`;ctx.fillRect(0,0,W,H);ctx.restore();}
    cap(t,T.night+.3,12.9,'当地传说：这是神灵留下的脚印');cap(t,13.0,15.1,'也有人说，是地底的龙喷出毒气，烧死了草','#d9e6e2');
    cap(t,15.2,T.foil,'更怪的是：雨后长出的新草，在圈里很快死光',RED);}
  if(t>=T.foil&&t<T.hit){const a=win(t,T.foil,T.hit,.35,.05);
    title(t,T.foil,T.hit,'地下有东西在吃草？',PAPER,215,76);
    line([[200,600],[1720,600]],'rgb(220,200,160)',2,true,a*0.6);
    [500,640,780].forEach((x,i)=>grass(x,600,90,a*seg(t,16.3+i*.1,16.6+i*.1),1,140,1));
    const r=rng(4);for(let i=0;i<18;i++){const x=420+r()*480,y=680+r()*80;const ca=a*seg(t,17,17.4);ctx.save();ctx.globalAlpha=ca;ctx.fillStyle=WARM;ctx.beginPath();ctx.ellipse(x+Math.sin(t*3+i)*6,y,8,4,0,0,6.28);ctx.fill();ctx.restore();}
    txt('沙白蚁？',1330,560,96,WARM,{a:a*seg(t,17.2,17.6),glow:'rgba(255,207,122,.5)'});
    cap(t,T.foil+.4,18.4,'2013 年，有科学家在圈里找到了沙白蚁');cap(t,18.5,T.hit,'他认为：是白蚁啃光了草根，留下圆圈');}
  if(t>=T.hit&&t<T.trace+.2){const a=win(t,T.hit,T.trace+.2,.02,.4);
    title(t,T.hit,T.trace+.2,'草根根本没被咬过！',RED,215,100,{pop:1,fi:.02});
    line([[200,580],[1720,580]],'rgb(220,200,160)',2,true,a*0.6);
    [420,560].forEach((x,i)=>grass(x,580,80,a*seg(t,21.2,21.5),1,200,0));[1360,1500].forEach(x=>grass(x,580,110,a*seg(t,21.3,21.6),0,200,0));
    txt('圈内',490,860,40,PAPER,{f:SANS,w:700,a:a*seg(t,21.5,21.8)});txt('圈外',1430,860,40,PAPER,{f:SANS,w:700,a:a*seg(t,21.5,21.8)});
    txt('根一样长',960,700,70,GREEN,{a:a*seg(t,22.4,22.8),glow:'rgba(109,255,192,.6)'});
    cap(t,T.hit+.6,23.3,'2022 年，哥廷根大学团队把草挖出来一根根检查');cap(t,23.4,T.trace,'圈里的新草死时，根完好无损，没有白蚁啃过');}
  if(t>=T.trace&&t<T.reveal+.1){const a=win(t,T.trace,T.reveal+.1,.35,.25);
    title(t,T.trace,T.reveal+.1,'追查：每 30 分钟测一次土壤水分',PAPER,215,62);
    const p=seg(t,25.5,29.5);rect(260,380,1400,460,CYAN,2,a*seg(t,25.3,25.6),'rgba(127,232,255,.03)');
    txt('土壤水分',230,360,30,PAPER,{f:SANS,w:700,al:'left',a:a*seg(t,25.5,25.8)});
    const pts=[];for(let i=0;i<=60;i++){const x=i/60;if(x>p)break;let v=x<0.15?0.2:x<0.3?0.2+0.7*(x-0.15)/0.15:0.9-0.75*Math.pow((x-0.3)/0.7,0.6);pts.push([260+x*1400,840-v*420]);}
    if(pts.length>1)line(pts,GREEN,4,true,a);txt('下雨',260+0.22*1400,420,32,CYAN,{f:SANS,w:700,a:a*seg(t,26,26.3)});
    txt('被圈外的草抽走',1260,560,40,RED,{f:SANS,w:700,a:a*seg(t,28,28.4)});
    cap(t,T.trace+.4,27.6,'他们在土里埋传感器，连续测了两年多');cap(t,27.7,T.reveal,'雨后，圈外的草拼命吸水，把圈里的水也抽走了');}
  if(t>=T.reveal&&t<T.eye+.2){const a=win(t,T.reveal,T.eye+.2,.02,.35);const p=seg(t,T.reveal,T.reveal+.45);
    txt('> 7 米',520,460,180,RED,{f:MONO,a,sc:lerp(1.35,1,eOut(p)),glow:'rgba(255,60,60,.8)',blur:50});
    txt('水在土里横向流动的距离',520,620,42,PAPER,{f:SANS,w:700,a:a*seg(t,31.8,32.2)});
    const cx=1400,cy=640;ctx.save();ctx.globalAlpha=a*seg(t,32,32.3);ctx.strokeStyle=WARM;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(cx,cy,180,110,0,0,6.28);ctx.stroke();ctx.restore();
    for(let k=0;k<8;k++){const ang=k/8*6.28,ca=a*seg(t,32.4,32.8);const q=((t*0.6)+k*0.13)%1;
      const x0=cx+Math.cos(ang)*60,y0=cy+Math.sin(ang)*36,x1=cx+Math.cos(ang)*290,y1=cy+Math.sin(ang)*190;
      line([[x0,y0],[lerp(x0,x1,q),lerp(y0,y1,q)]],CYAN,3,true,ca);grass(x1,y1+10,40,ca,0,0,0);}
    cap(t,T.reveal+.6,34.2,'土壤里的水能横向流动超过 7 米');cap(t,34.3,T.eye,'圈外的草把水吸走，圈中心就成了“储水池”（一种解释）');}
  if(t>=T.eye&&t<T.off+.2){const a=win(t,T.eye,T.off+.2,.35,.35);
    title(t,T.eye,T.off+.2,'为什么排得这么整齐？',PAPER,215,64);
    [['抢水','每丛草都在抢水',440,37.4,CYAN],['平分','每个圈抢到的差不多',960,38.2,RED],['自组织','间距自动变均匀',1480,39,WARM]].forEach(([b,s,x,t0,c],i)=>{const ca=a*seg(t,t0,t0+.3);rect(x-220,420,440,280,c,3,ca,'rgba(127,232,255,.04)');txt(b,x,510,56,c,{a:ca});txt(s,x,620,32,PAPER,{f:SANS,w:700,a:ca});if(i)line([[x-300,560],[x-232,560],[x-250,546]],c,3,true,ca);});
    cap(t,T.eye+.4,39.9,'草在缺水的沙漠里抢水，谁也不多拿');cap(t,40,T.off,'抢着抢着，就排成了均匀的圆圈阵列（一种解释）');}
  if(t>=T.off&&t<T.end+.2){const a=win(t,T.off,T.end+.2,.35,.35);
    title(t,T.off,T.end+.2,'争论还没结束',PAPER,215,70);glowDot(W/2,640,640,'rgba(255,200,120,.2)',a);
    field(t,a*0.8,1);
    cap(t,T.off+.4,T.end,'白蚁派和植物派至今仍在争论，2014 年澳大利亚也发现了仙女圈');}
  if(t>=T.end){const a=seg(t,T.end,T.end+.3);const p=seg(t,T.end,T.end+.5);
    txt('所谓"神的脚印"',760,400,104,PAPER,{a,sc:lerp(1.3,1,eOut(p)),glow:'rgba(127,232,255,.6)',blur:34});
    txt('可能只是草在抢水喝',760,560,84,RED,{a:a*seg(t,45.5,46),glow:'rgba(255,60,60,.6)',blur:30});
    stamp('已结案',1640,480,46.2,t,RED,90,-0.14);
    txt('资料：Juergens 2013《Science》· Getzin 等 2022《Perspectives in Plant Ecology, Evolution and Systematics》',W/2,760,26,DIM,{f:SANS,w:400,a:a*seg(t,46.6,47)});
    cap(t,47,T.fin,'你还见过哪些说不清的自然怪象？评论区报案',GREEN);}
}
function coverScene(){ctx.save();ctx.beginPath();ctx.rect(1080,300,800,700);ctx.clip();ctx.translate(1000,-120);ctx.scale(0.5,1.25);field(20,1,1);ctx.restore();
  rect(1080,300,800,700,CYAN,2,0.6);
  txt('沙漠几百万个鬼圈',560,330,96,PAPER,{glow:'rgba(127,232,255,.7)',blur:40});txt('是神的脚印？',560,480,104,RED,{glow:'rgba(255,60,60,.7)',blur:30});
  stamp('> 7 米',420,820,-1,0,GREEN,64,-0.1);}
