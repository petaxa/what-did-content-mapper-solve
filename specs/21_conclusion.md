# 21 TypeScript が DSL を取り込む

- 実装: `../pages/21_conclusion.vue`

## 目的

Content Mapper で変わった責任の所在を一文で持ち帰ってもらう。

## 表示する内容

- ContentMappersによって
  - TypeScriptを起点に型チェックができるようになった
  - 独自言語での型チェックまでの経路が標準化された
- TypeScript 側の対応に独自言語も乗っかれる！

## レイアウト

## 振る舞い

なし。

## 維持すること

「TypeScript が DSL 構文を直接理解する」とは言わない。Vue / Svelte の個別実装が完成していると断定せず、仕組みとしての到達点を述べる。

## 出典

`_prot.md`「スライド構成」6、[TypeScript 7.1 発表](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/)、[Content Mapper 公式ガイド](https://www.typescriptlang.org/docs/handbook/content-mappers/introduction.html)。
