// Some hosts still use a session-opening handshake. Exercise that wire format as well.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import test from 'node:test';

test('legacy stdio starts cleanly outside the repo, accepts Japanese and exits on EOF', { timeout: 10000 }, async t => {
  const child = spawn(process.execPath, [fileURLToPath(new URL('../bin/ui-kotoba.js', import.meta.url))],
    { cwd: fileURLToPath(new URL('./', import.meta.url)), windowsHide: true });
  t.after(() => { if (child.exitCode === null) child.kill(); });
  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  const send = message => child.stdin.write(JSON.stringify({ jsonrpc:'2.0', ...message })+'\n');
  async function reply(id) {
    const response = JSON.parse((await lines.next()).value);
    assert.equal(response.id,id);
    assert.ok(response.result);
    return response.result;
  }
  send({ method:'initialize', id:1, params:{
    protocolVersion:'2025-11-25', capabilities:{}, clientInfo:{ name:'stdio-check',version:'1' }
  }});
  const hello = await reply(1);
  assert.equal(hello.serverInfo.name,'ui-kotoba-mcp');
  assert.equal(hello.protocolVersion,'2025-11-25');
  send({ method:'notifications/initialized' });
  send({ method:'tools/call',id:2,params:{ name:'search_ui_terms',arguments:{query:'周囲からぎゅっと集まる'} } });
  const answer = await reply(2);
  assert.equal(answer.structuredContent.candidates[0].id,'converge');
  const exit = once(child,'exit');
  child.stdin.end();
  assert.equal((await exit)[0],0);
});
