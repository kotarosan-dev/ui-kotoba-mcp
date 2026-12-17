import { byId } from './catalog.js';

// The first option is a suggestion. Only a strong cue or an explicit choice resolves a fork.
// Option 2 is also rendered in the demo; do not add a choice without a visible distinction.
const forks = new Map([
  ['side-panel', [
    '開いたまま、元の画面も操作できますか？',
    ['操作できる', '元の画面も操作できるように、横に並べて開く。', /操作できる|操作したい|触れる|触りたい|並べ|並列|併用|横に置|nonmodal/],
    ['閉じるまで待つ', '背景に重ね、閉じるまで操作とフォーカスをパネルの中に限る。Escでも閉じられるようにする。', /操作できない|触れない|触れなく|背景を暗|重ね|もーだる|遮る/],
  ]],
  ['converge', [
    '動き始めるタイミングは？',
    ['一斉に', 'すべてのアイコンを同時に動かし始める。', /同時|一斉|いっぺんに|時間差なし/],
    ['時間差で', '各アイコンの出発を約60ミリ秒ずつ遅らせる（Stagger）。', /時間差|ずら|順番|順に|次々|ずつ|すたっがー|stagger/],
  ]],
  ['underline', [
    '線を引き始めるのはいつですか？',
    ['画面に入ったら', 'スクロールで語句が読める位置に入ったときに一度だけ再生する。', /すくろーる|画面内|入った|見え|読め|一度だけ|viewport|scroll/],
    ['選択したら', '語句を選んだときに線を引き、選択を解除したら消す。', /選[択ん]|くりっく|たっぷ|押した/],
  ]],
  ['fade-in', [
    '透明度だけを変えますか？ 少し上にも動かしますか？',
    ['その場で', '位置は動かさない。', /その場で|位置は|透明度だけ/],
    ['下から浮かぶ', '同時に下から約12pxだけ浮き上がらせる。', /下から|浮[かき]|上に動/],
  ]],
  ['spring', [
    '止まるとき、少し跳ね返りますか？',
    ['少し弾む', '', /跳ね|弾[んむ]|ばうんす/],
    ['静かに止まる', '目標を越えないよう減衰を強め、弾まずに定位置で止める。', /弾ま[ずな]|跳ねな|静かに/],
  ]],
]);

export function describe(id, text = '', choice) {
  const item = byId.get(id);
  if (!item) throw new RangeError('辞書にないIDです。まず search_ui_terms で候補を探してください。');
  const { ja, en, group, definition, related, example } = item;
  const fork = forks.get(id);
  const options = fork?.slice(1) ?? [];
  const use = options.findIndex(option => option[2].test(text));
  if (choice !== undefined && !options.some(option => option[0] === choice))
    throw new RangeError('この用語の選択肢にない指定です。');
  const selected = choice ?? options[use]?.[0] ?? null;
  const variant = Math.max(0, options.findIndex(option => option[0] === selected));
  const question = !selected && fork ? fork[0] : null;
  const extra = options[variant]?.[1] ?? '';
  let brief = item.brief;
  if (id === 'spring' && variant) brief = '';
  if (id === 'fade-in') brief = brief.replace('位置を保ち、', '');
  brief += extra;

  let direction = null;
  if (['side-panel', 'navigation-drawer', 'slide-in'].includes(id)) {
    const from = text.match(/(左|右)(?:側|端)?から|from(?:the)?(left|right)/)?.[0] ?? text;
    direction = /左|left/.test(from) ? 'left' : /右|right/.test(from) ? 'right' :
      (id === 'navigation-drawer' ? 'left' : 'right');
    if (id === 'slide-in') {
      if (/下から|bottom/.test(text)) direction = 'bottom';
      else if (/上から|top/.test(text)) direction = 'top';
    }
    const edge = { right: '右', left: '左', top: '上', bottom: '下' }[direction];
    brief = brief.replace(/[右左]端から|右側から/, edge + '端から');
    if (id === 'slide-in' && /次の画面|画面遷移|画面ごと/.test(text))
      brief = brief.replace('対象を', '次の画面全体を');
  }
  const parts = [];
  if (['side-panel', 'navigation-drawer', 'bottom-sheet'].includes(id)) parts.push('スライドイン');
  if (id === 'converge' && variant) parts.push('時間差（Stagger）');
  if (id === 'underline' && !variant) parts.push('表示位置をきっかけに一度だけ再生');
  if (id === 'fade-in' && variant) parts.push('上方向の移動');
  if (group === '動き' || parts.length)
    brief += ' 動きを減らす設定では途中の動きを省き、結果をすぐ表示する。';
  // A portable deep link only contains controlled dictionary values, never the original query.
  const params = new URLSearchParams();
  if (direction) params.set('from', direction);
  if (selected) params.set('option', String(variant + 1));
  const preview = 'docs/ui-kotoba.html#' + id + (params.size ? '?' + params : '');
  const previewUrl = 'https://kotarosan-dev.github.io/ui-kotoba-mcp/' + preview.slice(preview.indexOf('#'));
  return { id, ja, en, group, definition, example, parts, direction, question, preview, previewUrl,
    options: options.map(option => option[0]), selected, brief, related };
}
