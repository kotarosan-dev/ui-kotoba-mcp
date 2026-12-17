# 事例の調査メモ

[ブラウザで事例を探す](https://kotarosan-dev.github.io/ui-kotoba-mcp/)

用語の意味、操作の違い、アニメーションで何を見せるかを調べた資料です。日本語の発話例・依頼文・SVG・アニメーションは本プロジェクトで作成しました。各リンク先のプログラムや画面写真は組み込んでいません。

## ナビゲーションと部品

| 動く見本 | 見分け方と参考資料 |
| --- | --- |
| [パンくず](https://kotarosan-dev.github.io/ui-kotoba-mcp/#breadcrumbs)・[メガメニュー](https://kotarosan-dev.github.io/ui-kotoba-mcp/#mega-menu) | 今いる階層をたどる場合と、広い範囲の移動先をまとめて見せる場合を分ける。[デジタル庁](https://design.digital.go.jp/dads/components/)・[NN/g](https://www.nngroup.com/articles/mega-menus-work-well/) |
| [下部ナビ](https://kotarosan-dev.github.io/ui-kotoba-mcp/#bottom-nav)・[セグメント切り替え](https://kotarosan-dev.github.io/ui-kotoba-mcp/#segmented-control) | 主な場所の移動と、同一の内容の表示方法の選択を区別する。[MUI Bottom Navigation](https://mui.com/material-ui/react-bottom-navigation/)・[Toggle Button](https://mui.com/material-ui/react-toggle-button/) |
| [右クリックのメニュー](https://kotarosan-dev.github.io/ui-kotoba-mcp/#context-menu)・[分割ペイン](https://kotarosan-dev.github.io/ui-kotoba-mcp/#split-pane) | 対象の近くに出る操作と、境界を動かす操作。[Radix Context Menu](https://www.radix-ui.com/primitives/docs/components/context-menu)・[W3C Window Splitter](https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/) |
| [丸いボタン](https://kotarosan-dev.github.io/ui-kotoba-mcp/#fab)・[展開する子ボタン](https://kotarosan-dev.github.io/ui-kotoba-mcp/#speed-dial) | 一つの主操作と、複数の操作を開く入口を分ける。[MUI FAB](https://mui.com/material-ui/react-floating-action-button/)・[Speed Dial](https://mui.com/material-ui/react-speed-dial/) |
| [バッジ](https://kotarosan-dev.github.io/ui-kotoba-mcp/#badge)・[バナー](https://kotarosan-dev.github.io/ui-kotoba-mcp/#inline-banner) | 件数の印と、読み返せる案内。[MUI Badge](https://mui.com/material-ui/react-badge/)・[Carbon Notifications](https://carbondesignsystem.com/components/notification/usage/) |
| [写真の拡大](https://kotarosan-dev.github.io/ui-kotoba-mcp/#lightbox)・[アバターの重なり](https://kotarosan-dev.github.io/ui-kotoba-mcp/#avatar-group) | 写真一枚への注目と、複数の参加者を省スペースで示す例。[PhotoSwipe](https://photoswipe.com/)・[MUI Avatar](https://mui.com/material-ui/react-avatar/) |

## 入力と一覧

| 動く見本 | 見分け方と参考資料 |
| --- | --- |
| [一つ選択](https://kotarosan-dev.github.io/ui-kotoba-mcp/#radio-group)・[複数選択](https://kotarosan-dev.github.io/ui-kotoba-mcp/#checkbox)・[一部選択](https://kotarosan-dev.github.io/ui-kotoba-mcp/#tri-state) | 選択数と親項目の状態に注目。[W3C APG](https://www.w3.org/WAI/ARIA/apg/patterns/)・[Mixed-State Checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/examples/checkbox-mixed/) |
| [範囲スライダー](https://kotarosan-dev.github.io/ui-kotoba-mcp/#range-slider)・[数値ステッパー](https://kotarosan-dev.github.io/ui-kotoba-mcp/#spinbutton)・[星評価](https://kotarosan-dev.github.io/ui-kotoba-mcp/#rating) | 範囲、一つの数量、段階のある評価。[W3C Multi-Thumb Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/)・[React Aria](https://react-aria.adobe.com/NumberField)・[MUI Rating](https://mui.com/material-ui/react-rating/) |
| [日付](https://kotarosan-dev.github.io/ui-kotoba-mcp/#date-picker)・[期間](https://kotarosan-dev.github.io/ui-kotoba-mcp/#date-range) | 一点と両端の選択を分ける。[デジタル庁](https://design.digital.go.jp/dads/components/date-picker/)・[MUI X Date Range Picker](https://mui.com/x/react-date-pickers/date-range-picker/) |
| [ファイル添付](https://kotarosan-dev.github.io/ui-kotoba-mcp/#dropzone)・[確認コード](https://kotarosan-dev.github.io/ui-kotoba-mcp/#one-time-code)・[伏せ字の切替](https://kotarosan-dev.github.io/ui-kotoba-mcp/#password-reveal) | 入力しやすさと見直し方。[Carbon File Uploader](https://carbondesignsystem.com/components/file-uploader/usage/)・[GOV.UK 電話番号確認](https://design-system.service.gov.uk/patterns/confirm-a-phone-number/)・[パスワード入力](https://design-system.service.gov.uk/components/password-input/) |
| [文字数](https://kotarosan-dev.github.io/ui-kotoba-mcp/#character-count)・[欄の近くのエラー](https://kotarosan-dev.github.io/ui-kotoba-mcp/#inline-error)・[エラー一覧](https://kotarosan-dev.github.io/ui-kotoba-mcp/#error-summary) | 入力中の案内、修正箇所、全体の把握を区別する。[GOV.UK Character count](https://design-system.service.gov.uk/components/character-count/)・[Error message](https://design-system.service.gov.uk/components/error-message/)・[Error summary](https://design-system.service.gov.uk/components/error-summary/) |
| [列で並べ替え](https://kotarosan-dev.github.io/ui-kotoba-mcp/#table-sort)・[列の固定](https://kotarosan-dev.github.io/ui-kotoba-mcp/#column-pin)・[一括操作](https://kotarosan-dev.github.io/ui-kotoba-mcp/#bulk-actions) | 何を基準にするか、どこに残すか、どこまで変更するかを確認。[Carbon Data Table](https://carbondesignsystem.com/components/data-table/usage/)・[MUI X Column Pinning](https://mui.com/x/react-data-grid/column-pinning/) |
| [ツリー](https://kotarosan-dev.github.io/ui-kotoba-mcp/#tree-view)・[楽観的更新](https://kotarosan-dev.github.io/ui-kotoba-mcp/#optimistic) | 階層の開閉と、通信中に結果を先に表示する例。[W3C Tree View](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/)・[React useOptimistic](https://react.dev/reference/react/useOptimistic) |

## 動きと図解

| 動く見本 | 見分け方と参考資料 |
| --- | --- |
| [波紋](https://kotarosan-dev.github.io/ui-kotoba-mcp/#ripple)・[紙吹雪](https://kotarosan-dev.github.io/ui-kotoba-mcp/#confetti)・[パルス](https://kotarosan-dev.github.io/ui-kotoba-mcp/#pulse) | 押した位置を伝える、達成を祝う、状態に気付いてもらう。[Material Web](https://material-web.dev/components/ripple/)・[canvas-confetti](https://github.com/catdad/canvas-confetti)・[MDN animation-direction](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-direction) |
| [タイプライター](https://kotarosan-dev.github.io/ui-kotoba-mcp/#typewriter)・[数字の増加](https://kotarosan-dev.github.io/ui-kotoba-mcp/#count-up)・[文字の入れ替わり](https://kotarosan-dev.github.io/ui-kotoba-mcp/#scramble) | 表示される文字の数・値・種類のどれが変わるか。[Motion Typewriter](https://motion.dev/docs/react-typewriter)・[AnimateNumber](https://motion.dev/docs/react-animate-number)・[ScrambleText](https://motion.dev/docs/react-scramble-text) |
| [線を描く](https://kotarosan-dev.github.io/ui-kotoba-mcp/#stroke-draw)・[経路をたどる](https://kotarosan-dev.github.io/ui-kotoba-mcp/#motion-path)・[読了位置](https://kotarosan-dev.github.io/ui-kotoba-mcp/#scroll-progress) | 線そのもの、線上の印、スクロールに連動する長さを分ける。[Motion SVG](https://motion.dev/docs/react-svg-animation)・[MDN Motion path](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Motion_path)・[Motion Scroll](https://motion.dev/docs/react-scroll-animations) |
| [ワイプ](https://kotarosan-dev.github.io/ui-kotoba-mcp/#wipe)・[クロスフェード](https://kotarosan-dev.github.io/ui-kotoba-mcp/#crossfade) | 見える領域と、画像の混合比の違い。[MDN clip-path](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/clip-path)・[cross-fade](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/cross-fade) |
| [反転](https://kotarosan-dev.github.io/ui-kotoba-mcp/#flip)・[立体チルト](https://kotarosan-dev.github.io/ui-kotoba-mcp/#tilt) | 裏面への切り替えと、表面を少し傾ける演出。[MDN backface-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backface-visibility)・[perspective](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/perspective) |
| [時系列](https://kotarosan-dev.github.io/ui-kotoba-mcp/#timeline)・[カンバン](https://kotarosan-dev.github.io/ui-kotoba-mcp/#kanban)・[ガント](https://kotarosan-dev.github.io/ui-kotoba-mcp/#gantt) | できごとの順、作業の状態、作業期間の重なりを使い分ける。[MUI Timeline](https://mui.com/material-ui/react-timeline/)・[Atlassian Kanban](https://www.atlassian.com/agile/kanban/boards)・[Gantt](https://www.atlassian.com/agile/project-management/gantt-chart) |
| [ヒートマップ](https://kotarosan-dev.github.io/ui-kotoba-mcp/#heatmap)・[ツリーマップ](https://kotarosan-dev.github.io/ui-kotoba-mcp/#treemap)・[ドーナツ](https://kotarosan-dev.github.io/ui-kotoba-mcp/#donut) | 密度を色、内訳を面積や弧の長さで見せる。[Highcharts](https://www.highcharts.com/docs/chart-and-series-types/heatmap)・[D3](https://d3js.org/d3-hierarchy/treemap)・[Chart.js](https://www.chartjs.org/docs/latest/charts/doughnut.html) |
