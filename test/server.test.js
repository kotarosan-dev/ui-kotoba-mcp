import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { catalog } from '../src/catalog.js';

test('stdio discovery → search → compare → choose → invalid calls → recovery', { timeout: 15000 }, async t => {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL('../bin/ui-kotoba.js', import.meta.url))],
    stderr: 'pipe',
  });
  const client = new Client({ name: 'integration', version: '1' });
  t.after(() => client.close());
  await client.connect(transport);
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(tool => tool.name).sort(),
    ['compare_ui_terms','get_ui_spec','list_ui_terms','search_ui_terms']);
  for (const tool of tools) assert.equal(tool.annotations.readOnlyHint, true);

  const call = (name, args) => client.callTool({ name, arguments: args });
  const search = await call('search_ui_terms', { query: '右から詳細が出てくる' });
  const first = search.structuredContent.candidates[0];
  assert.equal(first.id, 'side-panel');
  assert.match(search.content[0].text, /操作でき/);
  const comparison = await call('compare_ui_terms', { ids: [first.id, 'bottom-sheet'] });
  assert.equal(comparison.structuredContent.terms[1].ja, 'ボトムシート');
  const spec = await call('get_ui_spec', { id: first.id, query: '左から出す', choice: first.options[1] });
  assert.match(spec.structuredContent.brief, /左端.*重ね/);
  assert.equal(spec.structuredContent.question, null);
  assert.equal(spec.structuredContent.preview, 'docs/ui-kotoba.html#side-panel?from=left&option=2');
  assert.equal(spec.structuredContent.previewUrl, 'https://kotarosan-dev.github.io/ui-kotoba-mcp/#side-panel?from=left&option=2');

  for (const [name, args] of [
    ['search_ui_terms', { query: '   ' }], ['search_ui_terms', { query: '字'.repeat(501) }],
    ['search_ui_terms', { query: 123 }], ['search_ui_terms', { query: '通知', limit: 6 }],
    ['compare_ui_terms', { ids: ['toast', 'toast'] }], ['get_ui_spec', { id: 'toString' }],
    ['get_ui_spec', { id: 'toast', choice: '時間差で' }], ['list_ui_terms', { group: 'bogus' }],
  ]) {
    const r = await call(name, args);
    assert.equal(r.isError, true, name);
  }
  assert.equal((await call('list_ui_terms', {})).structuredContent.terms.length, catalog.length);
  assert.equal((await call('list_ui_terms', {group:'図解'})).structuredContent.terms.length, 8);
  assert.equal((await call('list_ui_terms', {group:'入力・選択'})).structuredContent.terms.length, 14);
  assert.equal((await call('search_ui_terms', {query:'おにぎり'})).structuredContent.status, 'no_match');
  assert.equal((await call('get_ui_spec', {id:first.id})).structuredContent.selected, null);
});
