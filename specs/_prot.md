# プロット

## 発表情報

- タイトル: TypeScript はどうやって Vue と Svelte のテンプレートを型チェックするのか
- 対象者: [TSKaigi Mashup × 五反田.ts](https://tskaigi.connpass.com/event/414192/) の参加者
- ゴール: テンプレートの型チェックに必要な仮想コードと、TypeScript 6 まで・Go 版への移行期・Content Mapper での接続方法の変化を理解してもらう
- 発表時間: 8min
- 前提・制約: `count.toUpperCase()` の例を発表全体で使う

## スライド構成

1. タイトル: Vue と Svelte のテンプレートを TypeScript がどう型チェックするかを追う。
2. テンプレートの型エラー: 型の手掛かりはスクリプトに、誤った呼び出しはテンプレートにある。
   1. Vue と Svelte の `count.toUpperCase()` を並べて見せる。
3. 仮想コードと位置の対応表: フレームワーク側がテンプレートを TypeScript に検査できるコードへ変換する。
   1. 型を判定するのは TypeScript で、診断は対応表で元の位置に戻す。
4. TypeScript 6 までの接続経路: 仮想コードを TypeScript に渡す方法はツールごとに異なる。
   1. `vue-tsc`、Vue のエディタ統合、`svelte2tsx` を例にする。
5. Go 版への移行期: 型チェッカーは共通でも、そこにつなぐ経路はツールごとに用意していた。
   1. Vize と `svelte-check` の TS 7 対応を例にする。
6. 呼び出す向きの転換: TypeScript の側からフレームワークに変換を頼めないか、という問いを立てる。
7. Content Mapper: TypeScript が対象ファイルの変換を mapper に依頼し、仮想コードを同じプロジェクトで型チェックする。
   1. `tsconfig.json` への登録から、元ファイルへの診断までをたどる。
8. Corsa API との違い: ツールから TypeScript を呼ぶ API と、TypeScript から mapper を呼ぶ仕組みを区別する。
9. CLI とエディタ: Content Mapper の拡張点を CLI とエディタで共有できる。
10. 結論: フレームワークが仮想コードを作り、TypeScript がプロジェクトに組み込んで型を判定する。
    1. 冒頭の `count.toUpperCase()` に戻って締める。

## 補足・使用する素材

- 導入の Vue / Svelte のコード例と参考文献は、依頼時の構成メモを使用する。
