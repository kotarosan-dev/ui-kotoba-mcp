#!/usr/bin/env node
import { lookup } from '../src/search.js';

const args = process.argv.slice(2);
if (!args.length) {
  // Reserve stdout exclusively for MCP when no CLI subcommand was specified.
  const { serveStdio } = await import('@modelcontextprotocol/server/stdio');
  const { createServer } = await import('../src/server.js');
  await serveStdio(createServer);
} else if (args[0] === 'search') {
  try {
    console.log(JSON.stringify(lookup(args.slice(1).join(' ')), null, 2));
  } catch (err) {
    console.error(err.message);
    process.exitCode = 2;
  }
} else {
  console.log('ui-kotoba-mcp                 MCP server (stdio)\nui-kotoba-mcp search "右からスッと出るパネル"');
  if (!['--help', '-h'].includes(args[0])) process.exitCode = 2;
}
