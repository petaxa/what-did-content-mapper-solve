# プロット

## 発表情報

- タイトル: Content Mappers にワクワクしたい（固定）
- 対象者: [TSKaigi Mashup × 五反田.ts](https://tskaigi.connpass.com/event/414192/) の参加者
- ゴール: Vue や Svelte のテンプレートを TypeScript がどう検査してきたかを、仮想コードと型チェッカーの接続経路の変遷から理解してもらう。Content Mapper が何を解決したかを持ち帰ってもらう
- 発表時間: 8min
- 前提・制約: Vue と Svelte を主な例とし、`count.toUpperCase()` を発表全体で使う

## スライド構成

1. タイトル: Content Mappers にワクワクしたい
2. DSLでの型チェックの仕組み
   1. 仮想tsを作る
   2. 仮想tsの位置と実際のコードの位置とで対応表を作る
   3. 仮想tsを型チェッカーが解析する
   4. 型チェッカーの返してきた位置情報を対応表通りに変換する
   5. DSL上の型チェック結果として表示する
3. ContentMapperは仮想tsを型チェッカーが解析する新しい経路
4. ts6以前
   1. DSL側のツールが型チェック対象のファイルを見つけ、型チェッカーへ仮想tsを渡していた
5. ContentMapper登場！
   1. ts側に仮想tsを作る処理と行数の変換処理を行う処理を渡しておく
   2. ts側が必要なタイミングで渡された処理たちを使ってDSLの型情報を返してくれる
6. TypeScriptがDSLを迎え入れてくれるようになった！

## 補足・使用する素材

- 導入の Vue / Svelte のコード例と参考文献は、依頼時の構成メモを使用する。
- 過渡期の実例: [Vize CLI](https://vizejs.dev/guide/cli/index.html)、[Svelte の TS 7 対応](https://github.com/sveltejs/language-tools/issues/3063)。
- Content Mapper の仕組み: [TypeScript 7.1 の発表](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/)、[公式ガイド](https://www.typescriptlang.org/docs/handbook/content-mappers/introduction.html)。
