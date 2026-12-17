import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../src/catalog.js';
import { describe } from '../src/spec.js';
import { scene } from '../demo/scenes.js';

test('Every term and option has a self-contained illustration and safe preview fragment', () => {
  for (const {id} of catalog) {
    for (const option of [undefined,...describe(id).options]) {
      const detail = describe(id,'',option);
      assert.match(detail.preview,/^docs\/ui-kotoba\.html#[a-z-]+(?:\?(?:from=(?:right|left|top|bottom)&?)?(?:option=[12])?)?$/);
      const svg = scene(id,detail.options.indexOf(option)===1,detail.direction);
      assert.match(svg,/^<svg.*data-fx=.*<\/svg>$/);
      assert.doesNotMatch(svg,/NaN|undefined|<script|href=|onload=/);
    }
  }
  assert.throws(() => scene('missing'), RangeError);
});

test('The unselected calendar already includes every day before the markers appear', () => {
  for (const id of ['date-picker', 'date-range']) {
    const base = scene(id).split('<g data-fx="pop"')[0];
    const days = [...base.matchAll(/<text [^>]*fill="(#[a-f0-9]+)"[^>]*>(\d+)<\/text>/g)];
    assert.deepEqual(days.map(([, ,n]) => Number(n)), Array.from({length:30}, (_,i) => i+1));
    assert.equal(new Set(days.map(([,color]) => color)).size, 1);
    assert.doesNotMatch(days[0][1], /^#(?:fff|ffffff)$/);
  }
});
