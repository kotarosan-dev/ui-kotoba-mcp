import { extraScene } from './gallery.js';

// Illustrations are made only from constants and dictionary IDs. No request text enters SVG.
const ink = '#222a50', blue = '#4454ed', pale = '#e7ebfa', grey = '#aeb9d4';
const white = '#fff', coral = '#ff8264', mint = '#6ad3b0', yellow = '#ffd460';
const rect = (x,y,w,h,fill=white,r=10) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const path = (d,fill,stroke='none',width=2) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${width}"/>`;
const line = (d,color=ink,w=3) => path(d,'none',color,w);
const label = (x,y,str,size=16,color=ink,align='start') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="700" text-anchor="${align}">${str}</text>`;
const center = (y,str,size,color) => label(260,y,str,size,color,'middle');
const group = (x,y,content,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})">${content}</g>`;
const many = (n,render) => Array.from({length:n},(_,i)=>render(i)).join('');
const fx = (content,type,delay=0,duration=600,x=0,y=0) =>
  `<g data-fx="${type}" data-time="${delay},${duration},${x},${y}">${content}</g>`;
const move = (content,x,y,delay=150,duration=600) => fx(content,'move',delay,duration,x,y);
const show = (content,delay=250) => fx(content,'pop',delay,360);
const panel = (x,y,w,h,r=17) => rect(x+1,y+7,w,h,'#27387519',r)+rect(x,y,w,h,white,r);
const check = (x,y,c=white) => group(x,y,line('M-6 0 -1 5 7 -5',c,3));
const spark = (x,y,s,c) => group(x,y,path('M0 -14 Q1 -1 12 0 Q1 1 0 14 Q-1 1 -12 0 Q-1 -1 0 -14',c),s);
const disc = (x,y,c) => dot(x,y,14,c)+check(x,y);

function avatar(i) {
  const bg = [yellow, '#fdac99', '#90dec4', '#9bc9ff', '#cab4fe', '#ffe096'][i];
  const skin = ['#ffdaaa','#f7b887','#b97555','#ffdda7','#f5b68b','#e99a65'][i];
  const shirt = [blue,ink,'#ffe08a',coral,white,'#58c399'][i];
  const hair = [ink, '#713c38', '#28213d', ink, '#3f2958', '#79462d'][i];
  const back = [
    '', dot(-11,-17,17,hair)+dot(9,-10,14,hair)+rect(-22,-11,43,30,hair,12),
    dot(-11,-17,13,hair)+dot(0,-21,13,hair)+dot(13,-15,11,hair),
    '', dot(0,-10,23,hair)+rect(-23,-10,46,32,hair,11),
    dot(15,-22,11,hair)+dot(-2,-9,21,hair),
  ][i];
  const fringe = [
    'M-18 -6Q-24 -25 -10 -24Q-6 -34 16 -25L21 -29Q23 -12 11 -15L-7 -17L-16 -5V0Z',
    'M-19 -3Q-23 -28 -3 -27Q18 -29 19 -7Q5 -9 0 -19Q-5 -10 -17 -7V0Z',
    'M-17 -7Q-16 -25 -6 -19Q0 -26 8 -19Q17 -20 17 -7Q10 -8 6 -13Q0 -7 -6 -13Q-12 -8 -17 -7',
    'M-18 -5Q-25 -20 -12 -25Q1 -33 18 -21L20 -8L12 -13L-5 -14L-3 -20L-15 -9L-16 -2Z',
    'M-18 -7Q-18 -28 0 -28Q18 -27 18 -7L12 -10L8 -16L7 -10L-8 -10L-11 -15L-13 -10Z',
    'M-18 -4Q-23 -28 -1 -27Q18 -30 17 -7Q3 -9 -5 -19Q-8 -10 -18 -4Z',
  ][i];
  const glasses = i===0 || i===4 ? line('M-14 -3h11v4q-1 6 -6 5t-5 -5zM3 -3h11v4q-1 6 -6 5t-5 -5zM-3 -1H3',ink,1.65) : '';
  return dot(0,3,43,'#27377820')+dot(0,0,42,white)+dot(0,0,38,bg)+back+
    path('M-28 25Q-24 13 0 13T28 25A38 38 0 0 1 -28 25',shirt)+
    rect(-6,7,12,13,skin,5)+path('M-10 15Q-2 25 8 15L12 16L6 25L0 21L-6 25L-14 16Z',i===4?blue:white)+
    dot(-16,-1,4,skin)+dot(16,-1,4,skin)+rect(-16,-23,32,37,skin,15)+path(fringe,hair)+
    dot(-8,0,1.6,ink)+dot(8,0,1.6,ink)+line('M-3 6 Q0 9 4 5',ink,1.7)+glasses;
}

const points = [[260,58],[385,114],[374,246],[260,292],[135,243],[137,107]];
function people(id,alt) {
  const focus = id==='focus-dim';
  const ring = (rx,ry) => `<ellipse cx="260" cy="174" rx="${rx}" ry="${ry}" fill="none" stroke="${blue}" stroke-width="1.3" stroke-dasharray="5 6" opacity=".4"/>`;
  const hub = dot(260,175,50,'#3445ed17')+dot(260,175,41,blue)+
    group(260,175,path('M-20 -15H20V11H-4L-13 20V11H-20Z',white)+many(3,i=>dot(-9+i*9,-2,2.6,blue)));
  const accents = spark(72,148,1.1,blue)+spark(436,69,.9,coral)+spark(447,221,1.2,yellow)+
    dot(175,291,4,blue)+dot(86,207,4,coral)+dot(335,47,4,mint);
  const faces = points.map(([x,y],i)=>{
    const face = group(x,y,avatar(i));
    if (focus) return [1,2,4,5].includes(i) ? fx(face,'dim',350,400) : face;
    const k = id==='fan-out' ? -1 : 1.32;
    return move(face, (x-260)*k,(y-175)*k,200+(alt?i*85:0),680);
  }).join('');
  return ring(149,117)+ring(95,78)+show(accents,880)+faces+hub;
}

function row(x,y,n=0,w=238) {
  return group(x,y,dot(15,15,15,[mint,yellow,coral,'#a8afff'][n%4])+
    rect(42,5,w*.45,8,'#647199',4)+rect(42,20,w*.68,6,'#d7ddef',3));
}
const lines = (x,y,w,n=3) => many(n,i=>rect(x,y+i*19,w*(i===n-1?.63:1),8,pale,4));
function windowFrame() {
  return panel(70,47,380,248,18)+rect(70,85,380,1,pale)+
    many(3,i=>dot(92+i*13,67,4,[coral,yellow,mint][i]))+rect(274,62,153,9,pale,5);
}
function sheet(id,alt,left) {
  const menu = id==='navigation-drawer', modal = alt || menu;
  const content = many(3,i=>row(95,111+i*59,i,modal?245:125));
  const column = menu ? label(18,29,'メニュー',15)+['ホーム','ライブラリ','設定'].map((s,i)=>
    dot(26,62+i*37,7,[blue,mint,yellow][i])+label(45,68+i*37,s,14)).join('') :
    label(18,29,'プロフィール',14)+group(84,83,avatar(0),.81)+rect(47,130,74,8,grey,4)+rect(30,151,107,25,blue,7)+label(84,168,'詳細を見る',12,white,'middle');
  const pane=group(left?71:281,86,rect(0,0,168,208,'#f8faff',14)+
    rect(left?167:0,0,1,195,'#dbe0ee',0)+column+line('M143 17l10 10m0 -10 -10 10',ink,2));
  return windowFrame()+(left&&!modal?group(160,0,move(content,-160,0,360,430)):content)+
    (modal?fx(rect(70,47,380,248,'#17234463',18),'fade',320,320):'')+
    move(pane,left?-200:200,0,340,540);
}

function graph() {
  const nodes = [[170,100],[356,130],[204,259],[373,245],[93,193],[272,56]];
  return nodes.map(([x,y])=>line('M260 173L'+x+' '+y,grey,3)).join('')+
    nodes.map(([x,y],i)=>show(dot(x,y,23+i%3*5,[yellow,mint,coral][i%3])+dot(x,y,6,white),i*80+250)).join('')+
    dot(260,173,46,blue)+center(180,'テーマ',18,white);
}
const button = (str='選択する') => rect(178,146,164,54,blue,14)+center(180,str,18,white);
const card = (x,y,w,h,c,n) => group(x,y,panel(0,0,w,h)+rect(9,9,w-18,h*.55,c,9)+
  spark(w/2,h*.31,.6+n*.15,white)+rect(12,h*.7,w*.67,7,grey,4)+rect(12,h*.83,w*.45,6,pale,3));
const list = () => panel(105,52,310,236)+many(4,i=>row(136,78+i*51,i));
const alert = (action) => rect(118,231,284,49,ink,12)+disc(147,255,mint)+
  label(174,261,action?'移動しました':'保存しました',15,white)+(action?label(318,261,'元に戻す',14,yellow):'');

function render(id,alt,dir) {
  switch(id) {
    case 'converge': case 'fan-out': case 'focus-dim': return people(id,alt);
    case 'side-panel': case 'navigation-drawer': return sheet(id,alt,dir==='left');
    case 'bottom-sheet': return list()+fx(rect(105,52,310,236,'#20243d60',17),'fade',300,270)+
      move(panel(105,154,310,134)+rect(233,164,54,5,grey,3)+center(198,'共有する',17)+
        [blue,mint,coral].map((c,i)=>dot(189+i*71,240,22,c)+spark(189+i*71,240,.84,white)).join(''),0,155,360,560);
    case 'modal': return windowFrame()+fx(rect(70,47,380,248,'#17234177',18),'fade',200,260)+
      show(panel(137,95,246,154)+center(146,'変更を保存しますか？',18)+
      rect(155,181,101,42,pale)+rect(264,181,100,42,blue)+label(173,207,'キャンセル',13)+label(296,207,'保存',15,white),300);
    case 'popover': case 'long-press': return group(0,-75,fx(button('その他  ···'),'press',90,id==='long-press'?950:290))+
      show(panel(155,135,210,130)+label(184,174,'名前を変更',16)+rect(180,196,162,1,pale)+
        label(184,234,'複製する',16),id==='long-press'?930:340);
    case 'tooltip': return button('下書きに戻す')+
      show(rect(137,76,246,47,ink,12)+path('M249 122h22l-11 11Z',ink)+center(105,'公開前の状態に戻せます',15,white),410);
    case 'toast': case 'snackbar': return list()+fx(alert(id==='snackbar'),id==='toast'?'toast':'move',420,id==='toast'?3100:400,0,54);
    case 'accordion': return panel(94,55,332,227)+label(118,98,'使い方を教えてください',18)+
      line('M373 95l7 -7 7 7',blue)+fx(lines(118,123,267),'fade',530,380)+
      move(rect(114,199,290,1,pale)+label(118,238,'更新はできますか？',17)+line('M373 230l7 7 7 -7',ink),0,-80,250,420);
    case 'tabs': return panel(82,70,356,206)+label(131,120,'概要',17,grey)+label(241,120,'詳細',17,blue)+label(351,120,'履歴',17,grey)+
      rect(95,137,330,2,pale)+move(rect(206,135,108,5,blue),-110,0,260,370)+fx(lines(124,166,265,5),'fade',440,440);
    case 'carousel': case 'scroll-snap': return move(many(3,i=>card(45+150*i,83,130,164,[mint,blue,coral][i],i)),133,0,300,id==='carousel'?680:460)+
      many(3,i=>dot(242+i*18,283,5,i===1?blue:grey));
    case 'skeleton': case 'shimmer': return panel(85,59,350,227)+
      many(3,i=>rect(112,87+i*63,48,48,pale)+lines(178,95+i*63,200,2))+
      (id==='shimmer'
        ?fx(path('M125 76h62l-48 192H77Z','#ffffffa6'),'shimmer',140,1700)
        :fx(many(3,i=>group(136,111+i*63,avatar(i),.58)+rect(178,95+i*63,200,8,grey,4)),'fade',950,410));
    case 'spinner': case 'pull-refresh': return (id==='pull-refresh'?move(panel(110,124,300,158)+row(137,154)+row(137,210,2),0,-66,100):'')+
      group(260,id==='spinner'?150:83,fx(line('M0 -35A35 35 0 1 1 -35 0',blue,10)+dot(-25,-25,5,coral),'spin',0,1950),id==='spinner'?1:.67)+
      (id==='spinner'?center(236,'読み込み中',18):'');
    case 'progress': return panel(80,105,360,130)+label(115,157,'アップロード',17)+label(350,157,'75%',17,blue)+
      rect(115,181,290,14,pale)+fx(rect(115,181,217,14,blue),'draw',200,1180);
    case 'stepper': return rect(122,164,276,7,grey)+fx(rect(122,164,138,7,blue),'draw',190,560)+
      ['入力','確認','完了'].map((s,i)=>dot(122+i*138,167,25,i===2?grey:blue)+
      (i===0?check(122,167):label(122+i*138,173,i+1,17,white,'middle'))+label(122+i*138,224,s,16,ink,'middle')).join('');
    case 'toggle': return panel(103,121,314,106)+label(128,181,'通知を受け取る',17)+rect(310,151,78,45,blue,25)+move(dot(365,173.5,17,white),-32,0,330,310);
    case 'slide-in': return move(card(187,74,146,190,blue,1),
      dir==='left'?-270:dir==='right'?270:0,dir==='top'?-206:dir==='bottom'?206:0,300,500);
    case 'fade-in': return move(card(177,70,166,195,coral,2),0,alt?34:0,260,820);
    case 'stagger': return [blue,coral,mint].map((c,i)=>move(card(62+137*i,90,120,155,c,i),0,45,180+i*175,540)).join('');
    case 'spring': case 'pop-in': return fx(dot(260,172,69,blue)+line('M231 172l20 20 38 -41',white,11)+
      spark(179,106,1.25,coral)+spark(328,238,1.1,yellow),id==='spring'?(alt?'glide':'spring'):'pop',310,id==='spring'?790:340);
    case 'underline': return move(panel(61,62,398,220)+lines(98,103,328,2)+
      fx(rect(97,180,258,10,yellow,3),'draw',640,620)+
      '<text x="98" y="184" font-size="20" font-weight="700" textLength="257" lengthAdjust="spacingAndGlyphs" fill="#222a50">大切なところを、ひと目で。</text>'+
      lines(98,213,332,2),0,alt?0:54,0,540)+
      (alt?show(path('M314 170l4 27 6 -8 9 13 5 -3 -8 -13 9 -2Z',ink,white),380):'');
    case 'scroll-reveal': return windowFrame()+lines(110,113,300,2)+move(row(113,178,1),0,85,240,680)+move(row(113,233,0),0,85,360,660);
    case 'parallax': return move(dot(340,92,38,yellow)+path('M52 227L180 78 306 227Z','#aaaefa'),0,35,200,1180)+
      move(path('M117 262L315 116 461 262Z',blue)+path('M50 262L135 182 231 262Z',mint),0,106,200,1180);
    case 'shake': return fx(rect(104,114,312,71,coral,14)+rect(107,117,306,65,white,11)+label(132,157,'mail@',17),'shake',280,500)+
      show(label(111,217,'メールアドレスを確認してください',16,'#aa391f'),590);
    case 'morph': return fx(rect(190,101,140,140,blue,24),'morph',260,920)+show(spark(260,171,2.2,white),940);
    case 'marquee': return fx(many(6,i=>rect(-260+180*i,134,163,76,[ink,blue,coral][i%3],38)+
      label(-178+180*i,182,['HELLO','UI','MOTION'][i%3],23,white,'middle')),'ticker',0,3800);
    case 'shared-element': return panel(109,42,302,250)+
      fx(rect(131,63,258,136,mint)+spark(260,131,3,white),'expand',400,780)+fx(lines(131,223,257,2),'fade',800,420);
    case 'press': return fx(button('タップする'),'press',280,640);
  }
  return renderBehavior(id);
}

function renderBehavior(id) {
  switch (id) {
    case 'fixed-footer': case 'sticky-header': case 'back-to-top': {
      const footer = id==='fixed-footer', y=footer?220:64;
      const items = many(3,i=>row(133,footer?78+45*i:130+48*i,i));
      return panel(105,52,310,236)+move(items,0,id==='back-to-top'?-70:72,300,850)+
        (id==='back-to-top' ? dot(375,245,24,blue)+line('M375 256v-22m-9 8 9 -9 9 9',white) :
          rect(117,y,286,55,blue,12)+center(y+34,footer?'話し合いの結果':'今週の予定',17,white));
    }
    case 'autocomplete': case 'command-palette': return panel(90,53,340,64,15)+
      label(114,92,id==='autocomplete'?'東京':'ページ',17)+rect(375,74,27,22,pale,4)+label(381,90,'↵',14)+
      move(panel(90,127,340,149,15)+rect(101,138,318,40,pale,8)+
        (id==='autocomplete'?['東京駅','東京都','東京タワー']:['ページを追加','ページを検索','ページを複製'])
        .map((s,i)=>label(119,164+42*i,s,16)).join(''),0,-15,300,280);
    case 'filter-chips': return panel(92,63,336,211)+
      ['すべて','写真','動画'].map((s,i)=>rect(115+99*i,85,90,36,i===1?blue:pale,18)+
        label(160+i*99,108,s,14,i===1?white:ink,'middle')).join('')+fx(row(120,144)+row(120,206,2),'fade',350,450);
    case 'infinite-scroll': return panel(105,48,310,245)+row(141,78)+row(141,129,1)+
      move(row(141,186,2),0,34,400,430)+move(row(141,238,3),0,34,565,430);
    case 'pagination': return panel(103,49,314,241)+fx(row(139,79,1)+row(139,145,2),'fade',450,400)+
      move(rect(240,213,40,40,blue,9),-55,0,235,305)+['‹','1','2','3','›'].map((s,i)=>label(150+i*55,239,s,18,i===2?white:ink,'middle')).join('');
    case 'swipe-action': return panel(75,122,370,95)+rect(343,122,102,95,coral,15)+label(378,176,'削除',17,ink)+
      move(rect(75,122,282,95,white,14)+row(102,155),85,0,290,550);
    case 'drag-sort': return panel(100,51,320,240)+move(row(141,82,1),0,72,390)+
      move(panel(119,132,300,62,10)+row(140,148),0,-72,235,750)+row(141,222,2);
    case 'inline-edit': return panel(81,78,358,188)+label(107,121,'表示名',15)+fx(
      rect(105,138,309,52,blue)+rect(107,140,305,48,white,8)+label(123,170,'はる',17)+rect(161,151,2,24,blue,0)+
      label(281,229,'キャンセル',14)+label(378,229,'確定',14,blue),'fade',320,480);
    case 'hover-preview': return group(-117,36,button('写真を見る'))+show(card(249,53,165,206,coral,1),300);
    case 'node-graph': return graph();
    case 'word-cloud': return [['旅',60,blue,180,182],['本',41,ink,301,235],['音楽',34,'#d25d35',279,143],
      ['カメラ',21,'#247969',122,229],['読書',27,ink,186,99],['散歩',25,blue,338,186],['海',22,ink,125,138],
      ['公園',17,'#247969',336,87],['休日',24,blue,222,263]]
      .map(([word,size,color,x,y],i)=>show(label(x,y,word,size,color),i*85)).join('');
    default: return extraScene(id, {
      ink, blue, pale, grey, white, coral, mint, yellow, rect, dot, path, line, label, center,
      group, many, fx, move, show, panel, check, spark, avatar, lines, windowFrame, row,
    });
  }
}

export function scene(id,alternative=false,direction='right') {
  const content = render(id,alternative,direction);
  if (!content) throw new Error('Empty scene: '+id);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 350" overflow="hidden" focusable="false">${content}</svg>`;
}

export function animateScene(root,reduce) {
  for (const el of root.querySelectorAll('[data-fx]')) {
    const [delay,duration,x,y] = el.dataset.time.split(',').map(Number);
    const transform = (...values) => values.map(transform=>({transform}));
    const scale = (...values) => transform(...values.map(n=>'scale('+n+')'));
    const effects = {
      pan: transform(`translate(${x}px,${y}px)`, 'translate(0,0)'),
      move: [{ transform:`translate(${x}px,${y}px)`,opacity:0 }, { transform:'translate(0,0)',opacity:1 }],
      fade: [{opacity:0},{opacity:1}],
      hide: [{opacity:1},{opacity:0}],
      flash: [{opacity:1},{opacity:1}],
      pulse: scale(1,1.14,1,1.14,1),
      ripple: [{transform:'scale(.01)',opacity:.8},{transform:'scale(1)',opacity:0}],
      stroke: [{strokeDashoffset:1},{strokeDashoffset:0}],
      wipe: [{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],
      flipIn: transform('perspective(640px) rotateY(-90deg)','perspective(640px) rotateY(0deg)'),
      flipOut: [{opacity:1,transform:'perspective(640px) rotateY(0deg)'},{opacity:1,transform:'perspective(640px) rotateY(90deg)'}],
      tilt: transform('perspective(640px) rotateY(0)','perspective(640px) rotateY(23deg) rotateX(10deg)',
        'perspective(640px) rotateY(-20deg) rotateX(10deg)','perspective(640px) rotateY(0)'),
      fall: [{transform:'translate(0,0)',opacity:0},
        {transform:`translate(${x*.58}px,${y}px) rotate(140deg)`,opacity:1,offset:.37},
        {transform:`translate(${x}px,100px) rotate(375deg)`,opacity:0}],
      path: Array.from({length:41},(_,i)=>{
        const t=i/40;
        return { transform:`translate(${300*t-300}px,${-380*t*(1-t)}px)` };
      }),
      pop: [{transform:'scale(.79)',opacity:0},{transform:'scale(1)',opacity:1}],
      spring: scale(.57,1.12,.965,1.01,1),
      glide: scale(.57,.88,.98,1),
      press: scale(1,.92,.92,1),
      draw: transform('scaleX(0)','scaleX(1)'),
      spin: transform('rotate(0deg)','rotate(720deg)'),
      shake: transform(...[0,-10,9,-6,5,0].map(v=>'translateX('+v+'px)')),
      dim: [{opacity:1,filter:'grayscale(0)'},{opacity:.4,filter:'grayscale(1)'}],
      morph: [{rx:'70px',transform:'rotate(-60deg)'},{rx:'24px',transform:'rotate(0deg)'}],
      ticker: transform('translateX(200px)','translateX(-160px)'),
      shimmer: transform('translateX(10px)','translateX(230px)'),
      expand: transform('translate(-80px,60px) scale(.3)','translate(0,0) scale(1)'),
      toast: [{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none',offset:.12},
        {opacity:1,offset:.85},{opacity:0}],
    };
    const kind = el.dataset.fx;
    const frames = effects[kind];
    if (reduce) {
      if (kind==='dim') Object.assign(el.style,frames.at(-1));
      continue;
    }
    el.style.transformBox='fill-box';
    el.style.transformOrigin=kind==='draw'?'left center':'center';
    const continuous=['ticker','spin','shimmer','shake','toast','fall','path','tilt','pulse','flipOut'].includes(kind);
    // Release the animated layer after landing, so small illustrations stay crisp.
    const hold = ['hide','flipOut','dim','ticker','shimmer','toast'].includes(kind);
    const fill=kind==='flash'?'none':hold?'both':'backwards';
    el.animate(frames,{ delay,duration,fill,easing:continuous?'linear':'cubic-bezier(.21,.78,.28,1)' });
  }
}
