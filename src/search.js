import { catalog, byId } from './catalog.js';
import { describe } from './spec.js';

export const maxQuery = 500;

// A kana comparison key absorbs width, script and drawn-out sound effects.
// Keep the authored term and matched cue for display; never echo a raw request into a brief.
export function normalize(text) {
  return text.normalize('NFKC').toLowerCase()
    .replace(/[ァ-ヶ]/g, ch => String.fromCodePoint(ch.codePointAt(0) - 96))
    .replace(/[ー〜～~↑↓→]+/g, 'ー')
    .replace(/ぎゅ[ーうぅ]*っ?と?/g, 'ぎゅっ')
    .replace(/きゅ[ーうぅ]+っ?と?/g, 'きゅっ')
    .replace(/(す|しゅ|さ)[ーうぅ]+っ?と/g, '$1っと')
    .replace(/ふわ[ーぁあ]+っ?と?/g, 'ふわっ')
    .replace(/っ+/g, 'っ')
    .replace(/[\s\p{P}]+/gu, '');
}

const entries = catalog.map(t => {
  const names = [t.id, t.en, t.ja].map(normalize);
  const dict = new Map();
  for (const cue of [t.ja, t.en, t.id, ...t.cues]) {
    if (!dict.has(normalize(cue))) dict.set(normalize(cue), cue);
  }
  return { id: t.id, names, cues: [...dict.entries()] };
});

// Combinations carry more information than isolated onomatopoeia.
// Each rule awards at most one bonus and only to the named pattern.
const rules = [
  ['navigation-drawer', /めにゅー|移動先|なびげーしょん|menu/, /横|右|左|端から|引き出|すっと|slide/],
  ['side-panel', /右|左|横|端から|right|left|side/, /ぱねる|詳細|情報|会話|ちゃっと|履歴|ぷろふぃーる|引き出し|drawer|panel|details/],
  ['side-panel', /右から|右側から|左から|左側から|横から/, /すっ|しゅっ|出[すてるし]|すらいど|出現/],
  ['bottom-sheet', /下から|下端から|下側から|bottom/, /しーと|一覧|詳細|めにゅー|ぱねる|選択肢|せり上が|選ぶ|sheet|panel|出て/],
  ['swipe-action', /行を|横に|すわいぷ|横すらいど/, /削除|裏から|裏に|消す|ごみ箱/],
  ['toast', /通知|お知らせ|めっせーじ|保存|完了|表示|message/, /一瞬|数秒|少しだけ|ちょっとだけ|すぐ|消え|消す|ぱっと|brief/],
  ['snackbar', /通知|表示|削除|戻す|取り消し/, /取り消|元に戻|undo/],
  ['converge', /関係者|人|あいこん|きゃら|要素|点が|周り|中心|真ん中|中央|のーど|外側|顔|avatars|icons/, /寄って|寄せ|集[まめ合]|吸い込|ぎゅっ|まとま|ぎゅう|gather|converge/],
  ['carousel', /かーど|札|写真|画像/, /横に|左右に|めく|すわいぷ|送る/],
  ['stagger', /順番に|順々|一枚ずつ|ひとりずつ|1人ずつ|一人ずつ|1個ずつ|ずら|時間差|次々/, /ずつ|出[するて]|表示|並|現れ|見せ/],
  ['focus-dim', /ほか|他の|周り|背景|無関係|関係ない|選[択ん]|それ以外/, /薄[いく]|暗|目立|浮[きか]|ぐれー|灰色|色を|彩度|ぼか/],
  ['fixed-footer', /下[側部端にでへの]|ふったー|一番下|底|下$/,/残[すしる]|固定|ずっと|常に|追従|張り付/],
  ['sticky-header', /上[部端にで]|へっだー|見出し/, /残[すしる]|固定|追従|張り付/],
  ['scroll-reveal', /すくろーる|画面[内に]|びゅーぽーと/, /見え|表示|現|入っ|出て|発火|読める/],
  ['underline', /線|らいん|まーかー|黄色|きいろ|蛍光|下せん/, /引[くかけいこ]|伸[ばび]|強調|走|すっ|注目|まーく|なぞ/],
  ['tooltip', /まうす|かーそる|ほばー|ぽいんたー/, /説明|補足|ひんと|文字|注釈/],
  ['popover', /くりっく|たっぷ|押す|押し|ぼたん/, /近く|吹き出し|そば|小さなめにゅー/],
  ['skeleton', /ろーど|読み込|待って|待ち/, /灰色|ぐれー|四角|仮|枠|骨組/],
  ['accordion', /押す|たっぷ|くりっく|質問|見出し/, /下に開|本文|開閉|回答|折りたた|開いたり/],
  ['autocomplete', /文字|入力|打つ/, /候補|補完|予測|提案|おすすめ/],
  ['press', /押す|押した|たっぷ/, /小さ|凹|縮|へこ/],
  ['shared-element', /かーど|写真|さむね/, /そのまま|拡大|大きくな|広が/],
  ['word-cloud', /単語|わーど|言葉|文字/, /頻度|回数|大きさ/],
  ['node-graph', /つなが|関係|関連|線で/, /図|結ぶ|見たい|単語|人と人|人の/],
  ['slide-in', /左|右|横|下から|上から/, /画面遷移|次の画面|画面切|画面ごと|全体が/],
  ['speed-dial', /ぷらす|丸いぼたん|右下/, /小さ[ない]ぼたん|ぼたんが並|子ぼたん|何個|複数のぼたん/],
  ['inline-banner', /お知らせ|通知|警告/, /帯|残[すしる]|消えな|常に/],
  ['lightbox', /写真|さむね|画像/, /拡大|大きく|全画面/],
  ['split-pane', /左右|境目|仕切り|境界/, /広さ|調整|幅|動か|どらっぐ/],
  ['shimmer', /光|きらっ/, /帯|走る|横切|流れ/],
  ['wipe', /写真|画像|文字|ますく/, /幕|動かさず|隠れた部分|端から見/],
  ['table-sort', /列|見出し|表の|へっだー/, /昇順|降順|順[にで]|そーと|並べ替/],
  ['column-pin', /横|表|すくろーる/, /列を?固定|列だけ|列を残|左端|名前の列/],
  ['range-slider', /つまみ|金額|価格|ねだん/, /上限|幅|2つ|二つ|下限|両端|範囲|価格帯/],
  ['date-range', /日付|かれんだー|開始日|日程を選/, /期間|終了日|までの|範囲/],
  ['gantt', /工程|作業|たすく|日程/, /期間|横棒|横軸|開始日|日付を横/],
  ['dropzone', /ふぁいる|添付|画像を/, /どらっぐ|どろっぷ|放り込|置く|入れる枠/],
  ['scroll-progress', /すくろーる|読み進|どこまで読/, /線|ばー|進捗|割合|長さ|連動/],
  ['count-up', /数字|数値|金額/, /くるくる|増え|動[いく]|回[るっ]|上が|ぴたっ/],
  ['typewriter', /文字|文章|てきすと/, /一字ずつ|1字ずつ|一文字|1文字|打ち込|打たれ|かたかた/],
];

function rank(text) {
  const scores = new Map();
  for (const { id, names, cues } of entries) {
    let best = 0;
    let reason;
    for (const [key, cue] of cues) {
      if (!text.includes(key)) continue;
      const score = (key === text ? 100 : 0) + (names.includes(key) ? 12 : 0) + Math.min(12, key.length);
      if (score > best) { best = score; reason = cue; }
    }
    if (best) scores.set(id, { id, score: best, reason });
  }
  for (const [id, first, second] of rules) {
    const a = text.match(first);
    const b = text.match(second);
    if (!a || !b) continue;
    const item = scores.get(id) ?? { id, score: 0 };
    item.score += 32;
    item.reason = [a[0], b[0]].join(' ＋ ');
    scores.set(id, item);
  }
  // A task-specific target outranks a possible way to animate it.
  if (/めにゅー|次の画面|画面遷移|画面ごと|通知|お知らせ/.test(text) && !/詳細|ぱねる/.test(text)) scores.delete('side-panel');
  if (/写真|画像|てきすと|文字が|ろご/.test(text) && !/詳細|ぱねる|会話|ちゃっと|履歴|情報|どろわー/.test(text))
    scores.delete('side-panel');
  if (/消えな|消さな|消えず/.test(text)) scores.delete('toast');
  if (scores.has('speed-dial') && /ぷらす/.test(text)) scores.delete('press');
  if (scores.has('split-pane') && /境目|仕切り|幅を変/.test(text)) scores.delete('side-panel');
  if (scores.has('lightbox') && /写真|画像/.test(text) && !/ほばー|まうす/.test(text)) scores.get('lightbox').score += 25;
  if (scores.has('shimmer') && /光/.test(text)) scores.get('shimmer').score += 16;
  if (scores.has('scroll-progress') && /読ん|読み進|読了/.test(text)) scores.get('scroll-progress').score += 40;
  if (/かーど|写真|画像/.test(text) && !/削除|裏[にか]/.test(text)) scores.delete('swipe-action');
  if (/削除/.test(text) && !/時間差|順番/.test(text)) scores.delete('stagger');
  if (scores.has('underline') && /線|まーかー/.test(text)) scores.get('underline').score += 34;
  if (scores.has('snackbar') && /取り消|元に戻/.test(text)) scores.get('snackbar').score += 32;
  if (scores.has('swipe-action') && /削除/.test(text)) scores.get('swipe-action').score += 32;
  if (/同時に|時間差なし|一斉に/.test(text)) scores.delete('stagger');
  return [...scores.values()].sort((a, b) => b.score - a.score);
}

export function intentKey(query) {
  return normalize(query.split(/ではなく(?:て)?|じゃなくって|じゃなく(?:て)?|でなく(?:て)?/).at(-1));
}

export function lookup(query, limit = 3) {
  if (typeof query !== 'string' || !query.trim() || query.length > maxQuery)
    throw new RangeError('1〜500文字の説明を入力してください。');
  if (!Number.isInteger(limit) || limit < 1 || limit > 5)
    throw new RangeError('候補数は1〜5の整数を指定してください。');

  // A correction like 「下からじゃなくて右から」 should not vote for both.
  const text = intentKey(query);
  const matches = rank(text);
  const candidates = matches.slice(0, limit).map(({ id, reason }) =>
    ({ ...describe(id, text), reason }));
  const first = candidates[0];
  const question = first?.question ??
    (first ? null : 'どの部分が、何をしたときに、どう変わりますか？ 例「ボタンを押すと右から詳細が出る」');
  return { status: first ? 'matched' : 'no_match', candidates, question };
}

export function compare(ids) {
  if (!Array.isArray(ids) || ids.length < 2 || ids.length > 4 || new Set(ids).size !== ids.length)
    throw new RangeError('異なるIDを2〜4件指定してください。');
  return ids.map(id => {
    if (!byId.has(id)) throw new RangeError('辞書にないIDです。');
    const { ja, en, definition, group } = byId.get(id);
    return { id, ja, en, definition, group };
  });
}
