import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { catalog } from '../src/catalog.js';
import { controls, inputs, actions, effects, charts } from '../src/patterns.js';
import { lookup } from '../src/search.js';

test('Coverage of examples and categories', () => {
  assert.ok(catalog.length >= 100);
  assert.equal(new Set(catalog.map(t => t.example)).size, catalog.length);
  assert.equal(new Set(catalog.map(t => t.group)).size, 5);
});

test('Every new example has a live preview in the source notes and README links resolve', () => {
  const ids = new Set(catalog.map(term => term.id));
  const previews = path => {
    const md = readFileSync(new URL(path, import.meta.url), 'utf8');
    const links = [...md.matchAll(/https:\/\/kotarosan-dev\.github\.io\/ui-kotoba-mcp\/#([^)?\s]+)/g)];
    for (const [,id] of links) assert.ok(ids.has(id), path + ' links to ' + id);
    return new Set(links.map(([,id]) => id));
  };
  const cited = previews('../docs/sources.md');
  for (const [id] of [...controls, ...inputs, ...actions, ...effects, ...charts])
    assert.ok(cited.has(id), 'Missing source note for ' + id);
  assert.ok(previews('../README.md').size >= 6);
});

test('The Japanese requests printed next to README previews work as searches', () => {
  const md = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  const rows = [...md.matchAll(/\| ([^|\n]+) \| \[[^\]]+\]\(https:\/\/kotarosan-dev\.github\.io\/ui-kotoba-mcp\/#([a-z-]+)/g)];
  assert.ok(rows.length >= 6);
  for (const [,q,id] of rows) assert.equal(lookup(q).candidates[0]?.id, id, q);
});

for (const term of catalog) {
  test('Example — ' + term.id, () => {
    assert.ok(term.example?.length >= 8);
    const [hit] = lookup(term.example).candidates;
    assert.equal(hit?.id, term.id, term.example);
    const u = new URL(hit.previewUrl);
    assert.equal(u.origin + u.pathname,'https://kotarosan-dev.github.io/ui-kotoba-mcp/');
    assert.equal(u.hash.split('?')[0], '#' + term.id);
    assert.equal(u.search,'');
    assert.ok(!hit.previewUrl.includes(encodeURIComponent(term.example)));
    assert.equal(hit.example, term.example);
  });
}

// These phrases aren't the examples in the picker. Keep both sides of each distinction.
const pairs = [
  ['表のヘッダーを押して金額順に', 'table-sort', '行をドラッグして入れ替える', 'drag-sort'],
  ['横に動いても一列目を固定する', 'column-pin', '表の見出しを上に固定', 'sticky-header'],
  ['未読があると赤い点を表示', 'badge', '処理完了の通知が数秒で消える', 'toast'],
  ['アイコンに顔を重ねてあと何人か書く', 'avatar-group', 'みんながぎゅっと集まる', 'converge'],
  ['次々に一文字ずつ出して', 'typewriter', '一つずつ時間差でアイコンを並べる', 'stagger'],
  ['左から右へ幕が開いて写真が見える', 'wipe', '左から写真がスライドして現れる', 'slide-in'],
  ['一筆書きで線を描く', 'stroke-draw', '重要な文に黄色の線を引いて', 'underline'],
  ['画面に入ったら一度だけ文章を表示', 'scroll-reveal', 'スクロール量で記事の上のバーが伸びる', 'scroll-progress'],
  ['カレンダーから日付を入力', 'date-picker', '日付の範囲を2つ選ぶ', 'date-range'],
  ['1つだけ選べる丸', 'radio-group', '四角に複数チェックを入れる', 'checkbox'],
  ['ボタンを押したら円が広がる', 'ripple', '右下の丸いボタン', 'fab'],
  ['上限と下限を指定するつまみ', 'range-slider', '右に送ってカードを横にめくる', 'carousel'],
  ['作業期間を横棒で示す', 'gantt', 'タスクを状態ごとに列へ分ける', 'kanban'],
  ['画面の左にフォルダの子項目', 'tree-view', '面積比で売上を示す', 'treemap'],
];
for (const [a, first, b, second] of pairs) {
  test(first + ' vs ' + second, () => {
    assert.equal(lookup(a).candidates[0]?.id,first,a);
    assert.equal(lookup(b).candidates[0]?.id,second,b);
  });
}
