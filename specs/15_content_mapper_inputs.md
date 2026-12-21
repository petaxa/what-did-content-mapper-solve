# 15 TypeScript に mapper を渡す

- 実装: `../pages/15_content_mapper_inputs.vue`

## 目的

Content Mapper の流れの1つ目のステップとして、TypeScript に mapper を渡すことを示す。渡す mapper の正体を三つの役割として理解してもらう。パッケージや設定項目の名前ではなく、何をするものかで説明する。

## 表示する内容

- 見出し: 「TypeScript に mapper を渡す」
- 01: 対象のファイルを見分けるもの
- 02: DSL を仮想 TS に変換するもの
- 03: 仮想 TS と DSL の位置対応を渡すもの

## レイアウト

章ラベルは「Content Mapper · 1/6」とし、16〜20ページの 2/6〜6/6 と続く手順の最初に置く。見出しの下に、14ページと同じ番号付きの三行を置く。各行は一行に収め、パッケージ名、設定キー、API 名は表示しない。

## 振る舞い

なし。

## 維持すること

型判定そのものは TypeScript が行う。渡すのは型判定の前後を担う役割だけ。仮想 TS と位置対応は一つの変換応答で返るため、02 と 03 を別々の要求のようには見せない。

## 前後ページとの関係

14ページで変わる流れを示した後、Content Mapper の手順をここから始める。16ページ以降（2/6〜6/6）は、渡した mapper を TypeScript が使う手順を順に示す。

## 出典

[Content Mapper 公式ガイド](https://www.typescriptlang.org/docs/handbook/content-mappers/introduction.html)（`contentMappers` の `extensions`）、[Content Mapper 実装ガイド](https://www.typescriptlang.org/docs/handbook/content-mappers/implementation.html)（`transform` が `text` と `mappings` を返す）。
