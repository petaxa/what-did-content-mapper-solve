# 18 TypeScript が仮想 TS を型チェックする

- 実装: `../pages/18_content_mapper_typecheck.vue`

## 目的

Content Mapper 経由でも型を判定するのは TypeScript だと示す。

## 表示する内容

- 前半と同じ仮想 TS と診断文 `Property 'toUpperCase' does not exist on type '1'.ts(2339)`。
- 前半と同じ Twoslash の生成結果を使う。
- 診断の元位置は `virtual.ts:2:7`。
- mapper 自身は型判定をしない。

## レイアウト

基本形の型チェックページと同じ VS Code 風の `virtual.ts` エディタ画面、赤い波線、ホバーカードを使う。章ラベルは「Content Mapper · 4/6」、見出しは「TypeScript が仮想 TS を型チェックする」を一行で示す。
診断文の文字サイズと一本の波線も前半と揃える。
エディタ上部は `virtual.ts` のタブだけとし、ホバーカードには独立した見出しを置かない。

## 振る舞い

なし。

## 維持すること

前半と同じ診断文を使い、型判定の責任が変わらないことを見せる。

## 出典

`_prot.md`「スライド構成」5、`_feedback.md`「同様の形式で」、[TypeScript 7.1 発表](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/)。
