# UIことば MCP

**[ブラウザで動く辞典を試す](https://kotarosan-dev.github.io/ui-kotoba-mcp/)**　ダウンロードやMCPの設定は不要です。

「右からスッと出てほしい」「アイコンがぎゅっと集まる」。そんな日本語から、**画面の部品や動きの名前を探し、見本を見ながら実装用の依頼文を作る**ツールです。

[動く辞典をダウンロード](https://github.com/kotarosan-dev/ui-kotoba-mcp/raw/refs/heads/main/docs/ui-kotoba.html) ｜ [MCPの設定](#setup) ｜ [用語を追加する](docs/architecture.md)

![アイコンが時間差で集まり、サイドパネルが開き、文章に黄色い下線が伸びる3つの見本](docs/preview.gif)

**100の事例**を、部品・動き・操作と配置・入力と選択・図解の5分類で収録しています。全項目に日常の言い方、日本語名と英語名、動く見本、実装用の依頼文があります。ブラウザ版はHTMLファイル1つで動きます。MCPサーバーは手元のパソコンで検索し、APIキーや外部のAIサービスを必要としません。

| こんな感じにしたい | ブラウザで試す |
| --- | --- |
| 押した場所から波紋が広がる | [リップル](https://kotarosan-dev.github.io/ui-kotoba-mcp/#ripple) |
| 文字がカタカタと打ち込まれる | [タイプライター](https://kotarosan-dev.github.io/ui-kotoba-mcp/#typewriter) |
| 画面上で数字が増えてピタッと止まる | [カウントアップ](https://kotarosan-dev.github.io/ui-kotoba-mcp/#count-up) |
| 表を横に送っても先頭の列を残す | [列の固定](https://kotarosan-dev.github.io/ui-kotoba-mcp/#column-pin) |
| カレンダーで開始日と終了日を選ぶ | [期間選択](https://kotarosan-dev.github.io/ui-kotoba-mcp/#date-range) |
| 作業ごとの日程の重なりを見たい | [ガントチャート](https://kotarosan-dev.github.io/ui-kotoba-mcp/#gantt) |

[追加した50事例と参考資料を読む](docs/sources.md)

## 最初に試す

1. [UIことばを開きます](https://kotarosan-dev.github.io/ui-kotoba-mcp/)。オフラインで使いたい場合は、上のダウンロードリンクからHTMLを保存して開きます。
2. 「右からスッとパネルが出てくる」と入力して「調べる」を押します。
3. 「操作できる」と「閉じるまで待つ」を切り替えます。背景の扱いと、右側の依頼文が一緒に変わります。
4. 「コピー」で依頼文を取り出します。「リンク」なら、選んだ動きや方向を共有できます。入力した文章はリンクに含めません。
5. 「事例一覧」では、分類を選んで日本語の例文や英語名で絞り込めます。検索欄の下の入れ替えボタンで別の例も試せます。

| ふんわりした言い方 | 候補 | もう少し決めたいこと |
| --- | --- | --- |
| 右からスッと詳細が出る | サイドパネル ＋ スライドイン | 開いたまま、元の画面も操作できる？ |
| 人物がぎゅっと集まる | 集合アニメーション | 一斉に動く？ 時間差をつける？ |
| 黄色い線が伸びる | 下線アニメーション | 読める位置に来たとき？ 選んだとき？ |
| 下に結果を残したい | 下部固定バー | 最後の一行まで隠れずに読める？ |
| 通知を一瞬出す | トースト通知 | 取り消し操作も必要ならスナックバーを比較 |

<a id="setup"></a>

## MCPサーバーを使う

Node.js 22以上とnpmを使います。GitHubから取得したフォルダで実行してください。

```sh
git clone https://github.com/kotarosan-dev/ui-kotoba-mcp.git
cd ui-kotoba-mcp
npm ci --ignore-scripts
node bin/ui-kotoba.js search "ぎゅーっと人物が集まってくる"
```

最後のコマンドは、接続しなくても候補を読める単体検索です。MCPでは引数を付けず、`node` で `bin/ui-kotoba.js` を起動します。標準入出力（stdio）専用です。

### Codex CLI

上のフォルダで、使っている端末に合わせて一度登録します。

**PowerShell**

```powershell
codex mcp add ui-kotoba -- node (Resolve-Path ./bin/ui-kotoba.js).Path
```

**macOS / Linux**

```sh
codex mcp add ui-kotoba -- node "$PWD/bin/ui-kotoba.js"
```

### JSON形式の設定を使う場合

`args` をダウンロード先の絶対パスに書き換えます。Windowsの例は `C:/projects/ui-kotoba-mcp/bin/ui-kotoba.js` です。

```json
{
  "mcpServers": {
    "ui-kotoba": {
      "command": "node",
      "args": ["/absolute/path/to/ui-kotoba-mcp/bin/ui-kotoba.js"]
    }
  }
}
```

### 会話での使い方

> UIことばを使って、「一覧を残したまま、右からスッと詳細を出したい」に近い用語を探して。決める必要があることを一つだけ聞いてから、実装用の依頼文にして。

| ツール | 引数の例 | 返すもの |
| --- | --- | --- |
| `search_ui_terms` | `{"query":"右からスッと詳細が出る","limit":3}` | 日英の候補、選ぶための質問、仮の依頼文 |
| `compare_ui_terms` | `{"ids":["side-panel","bottom-sheet"]}` | 2〜4項目の使いどころ |
| `get_ui_spec` | `{"id":"side-panel","query":"右から詳細","choice":"操作できる"}` | 指定を反映した依頼文と見本の場所 |
| `list_ui_terms` | `{"group":"動き"}` | IDと用語一覧。分類を省くと全件 |

検索は1〜500文字、結果は最大5件です。見つからなければ `no_match` と追加の質問を返します。`choice` には検索結果の `options` にある文字列を使います。方向を維持するには最初の `query` も渡してください。`previewUrl` は該当する見本を直接開ける公開URLです。`preview` はオフライン版への相対パスです。リンクを開くまではMCPサーバーから外部に接続しません。

## 対応範囲

- 検索は辞書とルールで動きます。擬音の表記揺れや方向を扱いますが、自由な会話のすべてを解釈できるわけではありません。
- 用語には動きを説明するための呼び名も含みます。見本は動作を説明する短いアニメーションであり、各部品の製品用コードではありません。
- このサーバーと辞典は検索文を保存・外部送信しません。利用するAIクライアント側の会話履歴や通信の扱いは各クライアントの設定をご覧ください。

## 開発とテスト

```sh
npm run check
npm run demo:docs
```

`check` は検索・MCP接続・見本のテストを実行し、`dist/ui-kotoba.html` を作ります。変更を配布する前に `demo:docs` で配布用HTMLも再生成します。詳しくは[辞書のしくみ](docs/architecture.md)と[テストの観点](docs/testing.md)をご覧ください。

**English** — A local MCP server and a visual glossary for turning casual Japanese UI requests into design terms, motion examples and implementation briefs. [Try the live demo](https://kotarosan-dev.github.io/ui-kotoba-mcp/) or follow the [setup commands above](#setup). Search and explanations are Japanese-first.

[MIT License](LICENSE)
