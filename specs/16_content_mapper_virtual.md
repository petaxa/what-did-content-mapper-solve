# 16 TypeScript が mapper に変換を依頼する

- 実装: `../pages/16_content_mapper_virtual.vue`

## 目的

TypeScript が対象の DSL ファイルを見つけ、mapper に変換を依頼するところから手順を始める。

## 表示する内容

- TypeScript が `include` / `import` で `Counter.vue` を見つける。
- TypeScript が mapper に変換を要求する。右には、次の手順で mapper が返す仮想 TS を先に示す。
- コード例は前半と同じ `const count = 1` / `count.toUpperCase()` を使う。

## レイアウト

基本形の「仮想 TS を作る」と同じ左右のコード配置と大きさを使う。章ラベルは「Content Mapper · 2/6」、見出しは「TypeScript が mapper に変換を依頼する」を一行で示す。右のコードには「mapper が返す仮想 TS」と付ける。

## 振る舞い

なし。

## 維持すること

仮想 TS の内容は比較のため前半と同じにする。変わるのは TypeScript が mapper を呼ぶ接続経路。仮想 TS と位置対応は一つの変換応答で返るため、別々の要求があるようには見せない。

## 出典

`_prot.md`「スライド構成」5、`_feedback.md`「同様の形式で」、[TypeScript 7.1 発表](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/)、[Content Mapper 実装ガイド](https://www.typescriptlang.org/docs/handbook/content-mappers/implementation.html)。
