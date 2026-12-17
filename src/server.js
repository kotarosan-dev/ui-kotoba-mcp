import { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import { catalog } from './catalog.js';
import { lookup, compare, maxQuery, intentKey } from './search.js';
import { describe } from './spec.js';

const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const termId = z.enum(catalog.map(t => t.id));
const query = z.string().min(1).max(maxQuery).refine(s => !!s.trim(), '説明を入力してください。');

function summary(t) {
  return t.ja + ' / ' + t.en + ' [' + t.id + ']  ' + t.definition;
}

function choices(t) {
  return t.question ? t.question + '（' + t.options.join(' ／ ') + '）' : '';
}

function result(data, lines) {
  return { content: [{ type: 'text', text: lines.filter(Boolean).join('\n') }], structuredContent: data };
}

export function createServer() {
  const server = new McpServer({ name: 'ui-kotoba-mcp', version: '1.0.0' }, {
    instructions: 'UIの説明を日本語のまま検索してください。複数の解釈があるときは候補と質問を提示し、回答に合わせて仕様案を作成してください。'
  });

  server.registerTool('search_ui_terms', {
    title: 'UIの名前を探す',
    description: '日本語の擬音や素朴な説明、英語の用語から部品・動き・操作の候補を探す。例「横からスッと会話が出る」。候補の順は確率ではない。briefは選択前の提案を含む。',
    inputSchema: z.strictObject({ query, limit: z.number().int().min(1).max(5).default(3) }),
    annotations,
  }, ({ query, limit }) => {
    const data = lookup(query, limit);
    const first = data.candidates[0];
    return result(data, first ? [
      ...data.candidates.map(summary), choices(first),
      (first.question ? '仮案（' + first.options[0] + '）' : '実装案') + ' ' + first.brief,
      '動く見本  ' + first.previewUrl,
    ] : ['該当する用語がありません。', data.question]);
  });

  server.registerTool('compare_ui_terms', {
    title: '似たUIの使い分け',
    description: '検索結果の異なるIDを2〜4個渡して、使いどころの違いを比較する。',
    inputSchema: z.strictObject({
      ids: z.array(termId).min(2).max(4).refine(ids => new Set(ids).size === ids.length, '同じIDが重複しています。'),
    }),
    annotations,
  }, ({ ids }) => {
    const terms = compare(ids);
    return result({ terms }, terms.map(summary));
  });

  server.registerTool('get_ui_spec', {
    title: '実装用の依頼文を作る',
    description: '決めたIDと、任意で元のquery（左右やきっかけを維持）と候補のoptionsにあるchoiceを渡す。実装文・動作・類似語を返す。質問が残る場合は仮案。',
    inputSchema: z.strictObject({ id: termId, query: query.optional(), choice: z.string().min(1).max(40).optional() }),
    annotations,
  }, ({ id, query, choice }) => {
    try {
      const term = describe(id, intentKey(query ?? ''), choice);
      return result(term, [summary(term), choices(term),
        (term.question ? '仮案（' + term.options[0] + '）' : '実装案') + ' ' + term.brief,
        '動く見本  ' + term.previewUrl,
        '関連するID  ' + term.related.join(', ')]);
    } catch (err) {
      if (!(err instanceof RangeError)) throw err;
      return { isError: true, content: [{ type: 'text', text: err.message }] };
    }
  });

  server.registerTool('list_ui_terms', {
    title: '収録用語を一覧で見る',
    description: '分類で絞り込んで収録語の日本語名・英語名・IDを返す。',
    inputSchema: z.strictObject({ group: z.enum([...new Set(catalog.map(t => t.group))]).optional() }),
    annotations,
  }, ({ group }) => {
    const terms = catalog.filter(t => !group || t.group === group)
      .map(({ id, group, ja, en }) => ({ id, group, ja, en }));
    return result({ terms }, terms.map(t => t.ja + ' / ' + t.en + ' [' + t.id + ']'));
  });
  return server;
}
