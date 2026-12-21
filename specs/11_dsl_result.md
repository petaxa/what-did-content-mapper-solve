# 11 DSL に型エラーを表示する

- 実装: `../pages/11_dsl_result.vue`

## 目的

仮想コードの型エラーが元の DSL の編集画面に表示されることを示す。

## 表示する内容

- `Counter.vue` のテンプレート中の `toUpperCase` に赤い波線を示す。
- VS Code のホバー診断を模したカードに、`Property 'toUpperCase' does not exist on type '1'.ts(2339)` を表示する。

## レイアウト

エディタ画面を模した一つのコード領域と、エラー箇所の近くのホバーカードを大きく示す。見出しに「DSL 型チェック · 5/5」と明記する。
診断文を投影時に読める大きさで表示し、赤い波線は一本に揃える。
ホバーカードは診断文から始め、独立した見出しを置かない。
エディタ上部は `Counter.vue` のタブだけを置き、フルパスを表示しない。

## 振る舞い

なし。

## 維持すること

型の判定は TypeScript。元の DSL に診断を示す結果は Content Mapper 経由でも同じ。19ページと同じ体裁を使う。

## 出典

`_prot.md`「スライド構成」2、[Content Mapper 公式ガイド](https://www.typescriptlang.org/docs/handbook/content-mappers/introduction.html)。
