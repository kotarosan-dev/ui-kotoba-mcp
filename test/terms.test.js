import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog, byId } from '../src/catalog.js';
import { lookup, compare, intentKey } from '../src/search.js';
import { describe } from '../src/spec.js';

const top = query => lookup(query).candidates[0];

test('All Japanese and English entries round-trip and related terms are distinct', () => {
  assert.equal(byId.size, catalog.length);
  for (const t of catalog) {
    assert.match(t.id, /^[a-z]+(?:-[a-z]+)*$/);
    assert.equal(new Set([t.id, ...t.related]).size, 4);
    for (const id of t.related) assert.ok(byId.has(id), id);
    for (const label of [t.ja, t.en, t.id]) assert.equal(top(label)?.id, t.id, label);
    for (const option of describe(t.id).options) {
      const spec = describe(t.id, '', option);
      assert.equal(spec.selected, option);
      assert.equal(spec.question, null);
      assert.ok(spec.brief.length > 15);
    }
  }
});

const phrases = [
  ['右からスッと出るパネル', 'side-panel'],
  ['右からスッと出てきてほしい', 'side-panel'],
  ['a panel that slides in from the right', 'side-panel'],
  ['左端からメニューを引き出したい', 'navigation-drawer'],
  ['下から詳細を出したい', 'bottom-sheet'],
  ['画面下に一瞬だけ出て消えるメッセージ', 'toast'],
  ['a message that appears briefly and disappears', 'toast'],
  ['通知を出して削除を元に戻す', 'snackbar'],
  ['見出しを押すと本文を開閉', 'accordion'],
  ['画像を横にスワイプしてめくる', 'carousel'],
  ['読み込み中は灰色の箱', 'skeleton'],
  ['マウスを乗せたら補足が出る', 'tooltip'],
  ['ｱｲｺﾝがｷﾞｭｰｯと集まる', 'converge'],
  ['人物が周りからぎゅーーーってそこに集まってくる', 'converge'],
  ['中央から放射状に広がる', 'fan-out'],
  ['順番にひとつずつ出る', 'stagger'],
  ['少しだけ行き過ぎて戻る', 'spring'],
  ['画面に入ったら黄色の線をすーっと引く', 'underline'],
  ['スクロールしたら浮かび上がる', 'scroll-reveal'],
  ['関係ない人はグレーにして選んだ人を浮き出す', 'focus-dim'],
  ['会話をスクロールしても結果は下に固定', 'fixed-footer'],
  ['タイトルを上端に固定したい', 'sticky-header'],
  ['次の画面全体が右からスッと入る', 'slide-in'],
  ['一覧の行を横にずらして削除', 'swipe-action'],
  ['引っぱって更新', 'pull-refresh'],
  ['手でつかんで並べ替える', 'drag-sort'],
  ['スクロールの終わりでピタッと止める', 'scroll-snap'],
  ['項目の関係を線でつなぐ', 'node-graph'],
  ['よく出る単語ほど文字の大きさを変えたい', 'word-cloud'],
  ['エラーの時にブルブル', 'shake'],
  ['Ｃｔｒｌ＋Ｋ で検索', 'command-palette'],
  ['入力しながら候補を表示', 'autocomplete'],
  ['関係者のところもぎゅーって集まってくる', 'converge'],
  ['名刺のようなカードを横にスッと送って選びたい', 'carousel'],
  ['スクロールしても下のボタンを残したい', 'fixed-footer'],
  ['ぴょんと弾ませる', 'spring'],
];
for (const [q, id] of phrases) test(q, () => assert.equal(top(q)?.id, id));

test('Direction and interaction constraints are kept in the implementation brief', () => {
  assert.equal(top('下からではなく左からパネル').direction, 'left');
  assert.equal(top('右からスッと出て左の会話も操作したい').direction, 'right');
  assert.equal(top('左からじゃなくて右から詳細').direction, 'right');
  assert.match(top('左から詳細を出して裏も操作できる').brief, /左端/);
  assert.equal(top('右のパネルを開いたら背景を操作できない').selected, '閉じるまで待つ');
  assert.equal(top('右から出るパネル').selected, null);
  assert.ok(top('右から出るパネル').question);
  assert.equal(describe('side-panel', intentKey('右からじゃなくて左から'), '操作できる').direction, 'left');
  assert.equal(top('人物が一斉に集まる').selected, '一斉に');
  assert.equal(top('アイコンが時間差でぎゅっと集まる').selected, '時間差で');
  assert.equal(top('スクロールで下線を引く').question, null);
  assert.equal(top('クリックで下線を引く').selected, '選択したら');
});

test('No guessing when there are no matches; raw text is never interpolated', () => {
  const q = lookup('お昼の献立は何ですか');
  assert.equal(q.status, 'no_match');
  assert.deepEqual(q.candidates, []);
  assert.ok(q.question);
  assert.doesNotMatch(JSON.stringify(lookup('<img onerror=bad>右から詳細')), /onerror/);
});

test('Input length and result count at the limits', () => {
  for (const q of [null, 1, '', '　 ', 'あ'.repeat(501)]) assert.throws(() => lookup(q), RangeError);
  for (const n of [1, 500]) assert.equal(lookup('あ'.repeat(n)).status, 'no_match');
  for (const l of [0, 6, NaN, 1.5, '1']) assert.throws(() => lookup('タブ', l), RangeError);
  const long = 'トースト、タブ、アコーディオン、モーダル、ツールチップ、スピナー';
  assert.equal(lookup(long, 1).candidates.length, 1);
  assert.equal(lookup(long, 5).candidates.length, 5);
});

test('Comparison and specification choices have bounded, validated IDs', () => {
  for (const arr of [['toast'], ['toast', 'toast'], ['toast', 'x'], ['a','b','c','d','e']])
    assert.throws(() => compare(arr), RangeError);
  assert.equal(compare(['toast', 'snackbar']).length, 2);
  assert.equal(compare(['toast', 'snackbar', 'modal', 'popover']).length, 4);
  assert.throws(() => describe('__proto__'), RangeError);
  assert.throws(() => describe('toast', '', '一斉に'), RangeError);
});
