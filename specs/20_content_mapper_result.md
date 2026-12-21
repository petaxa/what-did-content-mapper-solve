# 20 エディタが DSL に型エラーを表示する

- 実装: `../pages/20_content_mapper_result.vue`

## 目的

TypeScript が元の DSL の位置へ戻した診断を、エディタが元ファイルに表示することを示す。

## 表示する内容

- `Counter.vue` の `toUpperCase` に赤い波線。
- VS Code のホバー診断を模したカードに `Property 'toUpperCase' does not exist on type '1'.ts(2339)`。

## レイアウト

基本形の結果ページと同じエディタ画面・同じホバーカード・同じ位置を使う。章ラベルは「Content Mapper · 6/6」、見出しは「エディタが DSL に型エラーを表示する」を一行で示す。
診断文の文字サイズと一本の波線も前半と揃える。
ホバーカードは診断文から始め、独立した見出しを置かない。
エディタ上部は `Counter.vue` のタブだけを置き、フルパスを表示しない。

## 振る舞い

なし。ホバーカードは投影時に見える状態で固定する。

## 維持すること

エラーの見え方は前半と同じ。追加の説明文は置かず、結果の一致を見せる。

## 出典

`_prot.md`「スライド構成」5、`_feedback.md`「同様の形式で」、[Content Mapper 公式ガイド](https://www.typescriptlang.org/docs/handbook/content-mappers/introduction.html)。
