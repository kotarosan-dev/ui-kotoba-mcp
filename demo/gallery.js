// Short scenes, not working form controls. Keep the static pose meaningful without animation.
export function extraScene(id, draw) {
  const { ink, blue, pale, grey, white, coral, mint, yellow, rect, dot, path, line, label, center,
    group, many, fx, move, show, panel, check, spark, avatar, lines, windowFrame, row } = draw;
  const tint = '#edf0ff', dark = '#526183', danger = '#aa3929', green = '#197554';
  const colors = [blue, mint, coral, yellow];
  const text = (x,y,s,size=15,color=ink) => label(x,y,s,size,color,'middle');
  const tile = (x,y,w,title,color=blue,fg=white) =>
    rect(x,y,w,36,color,9)+text(x+w/2,y+23,title,14,fg);
  const tick = (x,y,mixed=false) => rect(x-10,y-10,20,20,blue,5)+
    (mixed?line(`M${x-5} ${y}h10`,white,2.6):check(x,y));
  const box = (x,y) => rect(x-10,y-10,20,20,grey,5)+rect(x-8,y-8,16,16,white,3);
  const field = (x,y,w,stroke=grey) => rect(x,y,w,48,stroke,10)+rect(x+2,y+2,w-4,44,white,8);
  const fade = (s,t=300,d=480) => fx(s,'fade',t,d);
  // Keep the starting state visible when explaining a change of position.
  const pan = (s,x,y,t,d) => fx(s,'pan',t,d,x,y);
  const early = (s,t=400,d=260) => once(s,'hide',t,d);
  const plus = (x,y) => dot(x,y,24,blue)+group(x,y,line('M-9 0h18M0 -9v18',white,3));
  const photo = (x,y,k) => group(x,y,rect(0,0,236,144,'#a3d9ff',13)+dot(174,40,22,yellow)+
    path('M0 114L85 38L192 144H13Q0 144 0 131Z',blue)+path('M74 144L165 75 236 122V131Q236 144 223 144Z',mint),k);
  const popup = (x,y) => group(x,y,panel(0,0,157,126,12)+
    ['名前を変更','複製','移動'].map((s,i)=>label(19,31+i*38,s,14,i===1?blue:ink)).join(''));
  const cursor=group(0,0,path('M0 0l3 28 6 -7 8 11 6 -4 -8 -11 10 -2Z',ink,white));
  switch(id) {
    case 'breadcrumbs':
      return windowFrame()+label(96,123,'ホーム',15,blue)+label(163,123,'›',22,dark)+
        fade(label(189,123,'商品',15,blue)+label(234,123,'›',22,dark),200)+
        fade(label(262,123,'本',15)+label(96,178,'本を探す',24)+lines(96,202,285),530);
    case 'mega-menu':
      return windowFrame()+label(94,119,'商品 ▴',16,blue)+label(196,119,'店舗',16)+label(275,119,'ご案内',16)+
        move(rect(80,135,360,146,tint,10)+many(3,i=>group(100+i*114,161,
          label(0,0,['衣類','雑貨','家具'][i],16)+many(3,j=>rect(0,18+j*27,70-j*9,7,grey,3)))),0,-28);
    case 'bottom-nav':
      return panel(121,36,278,272)+lines(147,71,208)+row(144,147,2,203)+
        rect(122,228,276,1,pale)+move(rect(219,239,82,56,tint,12),-85,0,350,460)+
        ['ホーム','探す','設定'].map((s,i)=>group(174+i*86,259,
          [line('M-11 1 0 -10 11 1M-8 -1v11H8V-1',dark,2.3),
            line('M6 -1a8 8 0 1 1-16 0a8 8 0 1 1 16 0M4 5l6 6',blue),
            line('M-11 -5h22M-11 5h22',dark,2)+dot(-4,-5,4,dark)+dot(4,5,4,dark)][i]+
          text(0,27,s,13,i===1?blue:dark))).join('');
    case 'context-menu':
      return windowFrame()+rect(93,127,185,50,pale)+label(111,158,'資料.pdf',17)+
        show(popup(237,144),460)+move(group(218,150,cursor),-40,45,0,420);
    case 'fab': case 'speed-dial': {
      const spread=id==='speed-dial';
      return panel(111,39,298,268)+lines(139,74,180,2)+many(3,i=>row(137,130+48*i,i,141))+
        (spread ? ['撮影','添付','メモ'].map((s,i)=>move(rect(276,193-i*51,62,30,ink,7)+
          text(307,213-i*51,s,13,white)+dot(364,208-i*51,18,blue)+spark(364,208-i*51,.67,white),0,54+i*51,330+i*65,410)).join('')
          : '')+show(plus(364,262),135);
    }
    case 'badge':
      return panel(164,90,192,162,26)+path('M216 195Q229 181 229 159Q229 132 260 132Q291 132 291 159Q291 181 304 195Z',blue)+
        dot(260,130,6,blue)+line('M250 204Q260 216 270 204',blue,6)+
        fx(dot(295,132,24,white)+dot(295,132,20,'#d53751')+text(295,139,'3',19,white),'spring',470,630);
    case 'inline-banner':
      return windowFrame()+move(lines(99,196,295,4),0,-72,240,360)+
        move(rect(89,105,342,64,'#fff0cd',10)+dot(117,137,13,yellow)+text(117,142,'!',16)+
          label(139,143,'接続が切れました',16)+label(353,143,'再試行',14,blue),0,-42,225,385);
    case 'segmented-control':
      return panel(104,52,312,243)+rect(136,75,248,42,pale,10)+move(rect(261,78,120,36,white,8),-122,0,235,440)+
        text(197,102,'一覧',15,dark)+text(322,102,'地図',15,blue)+
        fade(rect(136,135,248,135,'#c7eddb')+line('M159 135l104 135 M224 135l105 135 M136 220l248 -46',white,7)+
          dot(258,194,15,blue)+dot(258,194,5,white),420);
    case 'lightbox':
      return windowFrame()+photo(96,113,.48)+fade(rect(70,47,380,248,'#202744b8',16),220)+
        show(photo(119,85,1.2),405)+fade(text(421,81,'×',26,white),500);
    case 'avatar-group':
      return panel(84,111,352,130)+many(4,i=>move(group(146+i*55,175,avatar(i),.89),26,0,160+i*94,430))+
        show(dot(368,175,38,white)+dot(368,175,34,blue)+text(368,181,'+3',19,white),690);
    case 'split-pane':
      return windowFrame()+many(3,i=>row(92,115+i*54,i,99))+pan(
        rect(231,87,3,207,blue)+rect(226,162,13,44,blue,5)+
        text(232,189,'↔',15,white)+lines(254,126,115,6),60,0,430,990);
  }

  const form = title => panel(86,69,348,210)+label(116,115,title,17);
  const arrow = (x,y) => group(x,y,line('M-4 -5 2 0 -4 5',dark,2));
  const once = (s,type,start,time,x,y) => fx(s,type,start,time,x,y).replace('<g ','<g opacity="0" ');
  switch(id) {
    case 'radio-group': case 'checkbox': {
      const single=id==='radio-group';
      return form(single?'配送方法':'希望の時間帯')+
        (single?['通常便','速達便','店頭受け取り']:['午前','午後','指定なし']).map((s,i)=>{
          const y=151+i*44;
          const base=single?dot(132,y,11,grey)+dot(132,y,9,white):box(132,y);
          const highlight=single?dot(132,y,7,blue):tick(132,y);
          return base+label(164,y+6,s,16)+((i===1||(!single&&i===0))?show(highlight,210+i*400):'');
        }).join('');
    }
    case 'tri-state':
      return panel(97,45,326,256)+box(143,86)+show(tick(143,86,true),330)+label(171,92,'すべて選択',17)+
        rect(120,115,275,2,pale)+many(3,i=>group(176,152+52*i,box(0,0)+(i<2?show(tick(0,0),280+i*350):'')+
          label(26,5,['写真','動画','書類'][i],16)));
    case 'range-slider':
      return form('価格帯')+fade(center(166,'¥ 2,000   –   ¥ 6,000',23,blue),540)+rect(129,210,262,6,pale)+
        fx(rect(178,210,148,6,blue),'draw',215,560)+move(dot(178,213,14,blue)+dot(178,213,6,white),-48,0,160)+
        move(dot(326,213,14,blue)+dot(326,213,6,white),61,0,280);
    case 'spinbutton':
      return form('数量')+tile(132,163,54,'−',pale,ink)+fx(tile(334,163,54,'＋'),'press',150,300)+
        early(center(192,'1',29),250,120)+move(center(192,'2',29),0,22,365,250);
    case 'date-picker': case 'date-range': {
      const range = id==='date-range';
      const selectedDay = (x,day,delay) => show(dot(x,180,16,blue)+text(x,185,day,14,white),delay);
      return panel(94,36,332,276)+center(78,'2026年  6月',18)+arrow(390,73)+line('M136 68l-6 5 6 5',dark,2)+
        many(7,i=>text(134+42*i,115,'月火水木金土日'[i],13,dark))+
        (range ? fx(rect(176,164,168,32,'#dbe1ff',0),'draw',470,550) : '')+
        many(30,i=>text(134+i%7*42,152+Math.floor(i/7)*33,i+1,14))+
        selectedDay(176,9,260)+(range ? selectedDay(344,13,890) : '');
    }
    case 'dropzone':
      return panel(83,67,354,217)+
        '<rect x="102" y="85" width="316" height="180" rx="15" fill="#edf0ff" stroke="#4454ed" stroke-width="2" stroke-dasharray="7 5"/>'+
        move(path('M234 111h36l16 16v49h-52Z',blue)+line('M270 111v16h16M247 142h25M247 153h16',white),-138,-68,130,680)+
        early(center(220,'ここにファイルをドロップ',16,dark),720,190)+fade(center(220,'資料.pdf を追加しました',16,green),910);
    case 'one-time-code':
      return form('確認コード')+many(6,i=>field(111+i*51,153,43,i===5?blue:grey)+
        show(text(132+i*51,185,'027516'[i],23),170+i*155));
    case 'password-reveal':
      return form('パスワード')+field(113,141,294)+
        early(label(133,173,'••••••••',24)+label(350,172,'表示',15,blue),540,210)+
        fade(label(133,172,'サンプル文字列',16)+label(350,172,'隠す',15,blue),760,270)+center(230,'入力した内容を見直す',14,dark);
    case 'character-count':
      return form('紹介文')+field(111,135,298)+many(8,i=>fade(label(128+i*19,166,'旅と本が好きです'[i],17),160+i*92,90))+
        fade(label(367,227,'8 / 30',15,dark,'end'),860,220);
    case 'inline-error':
      return form('メールアドレス')+field(111,136,298,danger)+label(129,167,'mail@',17)+
        move(label(114,218,'@ の後にドメイン名を入力してください',14,danger),0,-12,275,395);
    case 'error-summary':
      return panel(72,45,376,256)+move(row(109,207,1,293),0,-85,175,450)+
        move(rect(96,71,328,110,'#fff0eb')+rect(96,71,5,110,danger,2)+
          label(119,101,'2か所を確認してください',17,danger)+label(119,132,'氏名を入力してください',14,blue)+
          label(119,157,'日付を選んでください',14,blue),0,-28,270,420);
    case 'rating':
      return form('使い心地はいかがでしたか？')+many(5,i=>{
        const star=c=>group(150+i*55,169,path('M0 -22 7 -7 23 -6 11 6 14 22 0 14 -14 22 -11 6 -23 -6 -7 -7Z',c));
        return star(pale)+(i<4?show(star('#ffb733'),200+i*130):'');
      })+fade(center(235,'4 / 5',18),790);
    case 'table-sort': case 'column-pin': case 'bulk-actions': {
      const pinned=id==='column-pin', bulk=id==='bulk-actions';
      const data=[['Café','¥ 300','4点'],['Milk','¥ 240','6点'],['Tea','¥ 180','3点']];
      const columns = s=>pinned ? pan(s,46,0,510,1060) : s;
      const head=rect(95,87,330,40,tint,6)+label(146,113,'品名',14,dark)+
        columns(label(241,113,'金額',14,dark)+label(341,113,'在庫',14,dark));
      return panel(78,66,364,226)+head+
        (pinned?rect(210,87,2,180,blue,0)+rect(221,271,199,5,pale)+pan(rect(277,271,142,5,grey),-56,0,510,1060):
          bulk?move(tile(106,41,307,'2件を選択　／　一括変更'),0,-24):show(label(279,114,'↓',18,blue),400))+
        data.map(([s,n,a],i)=>{
          const y=162+i*46;
          const values=label(238,y,n,16)+label(341,y,a,16);
          const name=label(146,y,s,15);
          if(pinned)return name+columns(values);
          if(bulk)return name+values+box(120,y-5)+(i<2?show(tick(120,y-5),60+i*200):'');
          const highlight=i===2?rect(95,y-24,330,36,'#e4f9f3',6):'';
          return pan(highlight+name+values,0,i===2?-92:46,500,890);
        }).join('');
    }
    case 'tree-view':
      return panel(101,51,318,245)+label(140,101,'▾　作品集',19)+
        fade(line('M154 120v93h25M154 157h25',grey,2)+label(196,163,'春の写真',16)+label(196,219,'夏の写真',16),290)+
        move(label(140,268,'▸　下書き',18),0,-117,175);
    case 'optimistic':
      return panel(115,66,290,208)+lines(149,101,212)+
        fx(group(176,218,path('M0 16C-48 -11 -12 -31 0 -13C12 -31 48 -11 0 16Z','#ee5876')),'spring',120,600)+
        early(label(214,223,'24',20),110,80)+fade(label(214,223,'25',20),200,120)+
        early(label(299,222,'通信中…',14,dark),1210,140)+fade(label(300,222,'保存済み',14,green),1355);
  }

  const card = (title,subtitle,color,fg=white) => rect(115,79,290,192,color,24)+
    center(146,subtitle,15,fg)+center(204,title,33,fg);
  const glyphs = 'こんにちは。';
  const sequence = (drawItem,values,ms) => values.map((v,i)=>{
    const shape=drawItem(v);
    return i===values.length-1 ? fade(shape,ms*i,60) : once(shape,'flash',ms*i,ms);
  }).join('');
  switch(id) {
    case 'ripple':
      return rect(117,127,286,95,blue,48)+once(dot(252,175,46,white),'ripple',270,710)+
        center(184,'タップ',22,white)+move(group(279,187,cursor),41,40,0,300);
    case 'confetti':
      return show(rect(145,128,230,94,blue,20)+center(182,'目標達成！',27,white),220)+
        many(36,i=>group(260+(i%3-1)*82,170,
          once(rect(-4,-8,8,15,colors[i%4],1),'fall',230+i%6*32,920+i%7*50,
            (i%2?-1:1)*(56+i*47%125),-95-i*21%81)))+
        show(spark(110,134,1.26,coral)+spark(400,207,1.05,blue),600);
    case 'typewriter':
      return panel(87,107,346,134)+many(glyphs.length,i=>
        fade(text(161+i*39,188,glyphs[i],34),200+i*165,62))+
        sequence(x=>rect(x,149,3,49,blue,1),[139,177,216,255,294,333,372],168);
    case 'count-up':
      return panel(101,69,318,211)+center(123,'今月の来店者数',16,dark)+
        sequence(s=>center(197,s,48,blue),['0','45','141','312','528','715','855','980','1,090','1,160','1,213','1,248'],100)+
        center(240,'人',16,dark);
    case 'stroke-draw':
      return dot(260,175,80,white)+
        fx('<path d="M214 175L248 208L309 142" fill="none" stroke="#276f60" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1"/>','stroke',250,980);
    case 'wipe': return panel(101,73,318,203)+fx(photo(111,83,1.26),'wipe',240,1270);
    case 'flip':
      return once(card('問題','表',blue),'flipOut',240,480)+fx(card('答え','裏',yellow,ink),'flipIn',720,520);
    case 'crossfade':
      return photo(118,88,1.2)+fade(rect(118,88,284,173,ink,15)+dot(323,135,28,'#ffeaaa')+
        spark(164,129,.65,white)+spark(228,170,.95,white)+path('M119 227L222 145L356 261H136Q119 261 119 244Z',blue),340,1480);
    case 'pulse':
      return panel(111,107,298,136)+fx(dot(191,175,35,'#c0f2df')+dot(191,175,19,green),'pulse',170,1880)+
        label(247,183,'稼働中',23);
    case 'scramble':
      return panel(80,107,360,136)+sequence(s=>center(190,s,37,ink),
        ['#X/938','C7+1!P','K4X89K','K8=K%Q','KO7#38','KOT7F6','KOTO/7','KOTOB?','KOTOBA'],145);
    case 'tilt':
      return fx(card('KOTOBA','MEMBER CARD',ink)+spark(159,126,1.2,yellow)+spark(365,220,.77,mint),'tilt',160,1750)+
        move(group(313,231,cursor),-163,-59,210,1610);
    case 'scroll-progress':
      return windowFrame()+fx(rect(71,84,301,6,blue,1),'draw',235,1520)+
        move(lines(102,119,302,5)+lines(102,230,293,3),0,45,235,1520);
    case 'motion-path':
      return line('M110 226Q260 36 410 226',grey,5)+dot(110,226,10,white)+dot(410,226,10,white)+
        fx(dot(410,226,23,blue)+spark(410,226,.8,white),'path',190,1580);
    case 'timeline':
      return panel(98,43,324,264)+rect(145,92,3,164,grey,1)+['相談','試作','公開'].map((s,i)=>
        move(dot(146,93+i*81,10,colors[i])+label(180,99+i*81,'6月'+[3,12,25][i]+'日',14,dark)+
        label(276,99+i*81,s,18),32,0,170+i*210,435)).join('');
    case 'kanban':
      return ['未着手','進行中','完了'].map((s,i)=>rect(48+i*145,70,134,212,'#f9faff',14)+
        text(115+i*145,104,s,16)+rect(63+i*145,118,104,4,colors[i])).join('')+
        panel(64,204,102,53,8)+text(115,236,'公開準備',14)+
        pan(panel(209,137,102,53,8)+text(260,169,'動作確認',14),-145,0,500,1120);
    case 'gantt':
      return panel(47,56,426,231)+many(5,i=>text(190+57*i,93,6+i+'月',13,dark)+rect(160+57*i,109,1,158,pale))+
        ['設計','開発','試験','公開'].map((s,i)=>label(78,136+i*38,s,15)+
          fx(rect(162+[0,46,170,228][i],122+i*38,[65,151,75,48][i],18,colors[i],5),'draw',180+i*138,720)).join('')+
        fade(rect(310,100,2,170,ink,1),1050);
    case 'heatmap': {
      const shades=['#ecf1ff','#c7d0ff','#929ef6','#515fda','#233091'];
      const values=[[0,2,3,2,1,0,0],[1,3,4,3,3,1,1],[2,2,3,3,4,3,1],[0,1,2,2,3,2,0]];
      return panel(67,36,386,277)+many(7,i=>text(152+i*43,75,'月火水木金土日'[i],14))+
        values.map((a,i)=>text(103,110+i*40,9+i*3+'時',13,dark)+a.map((n,j)=>
          fade(rect(134+j*43,87+i*40,37,34,shades[n],5)+text(152+j*43,109+i*40,n,13,n>2?white:ink),j*53+i*72,370)).join('')).join('')+
        text(166,283,'少',13)+many(5,i=>rect(190+i*30,267,27,21,shades[i],4))+text(358,283,'多',13);
    }
    case 'treemap':
      return panel(64,59,392,232)+[[76,71,184,208],[264,71,180,123],[264,198,108,81],[376,198,68,81]]
        .map(([x,y,w,h],i)=>show(rect(x,y,w,h,colors[i],7)+text(x+w/2,y+h/2+6,['50%','30%','12%','8%'][i],i===0?28:17,i===0?white:ink),180+i*173)).join('');
    case 'donut':
      return panel(56,45,408,260)+group(202,174,
        fx('<g transform="rotate(-90)">'+[50,30,20].map((value,i)=>
          `<circle fill="none" r="84" pathLength="100" stroke="${colors[i]}" stroke-width="33" stroke-dasharray="${value-.6} ${100-value+.6}" stroke-dashoffset="${[0,-50,-80][i]}"/>`).join('')+'</g>','pop',250,590)
        +text(0,-6,'合計',14,dark)+text(0,24,'100件',23))+
        ['本  50%','服  30%','他  20%'].map((s,i)=>fade(dot(339,128+47*i,8,colors[i])+label(357,134+i*47,s,15),250+i*120)).join('');
    default: throw new RangeError('Missing scene: '+id);
  }
}
