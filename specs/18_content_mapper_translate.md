# 18 TypeScript が診断を元の位置に戻す

- 実装: `../pages/18_content_mapper_translate.vue`

## 目的

TypeScript が mapper の対応表を使って、診断の位置情報を元の DSL の位置へ書き換えることを示す。

## 表示する内容

- 同じ診断文 `Property 'toUpperCase' does not exist on type '1'.ts(2339)`。
- 旧位置 `virtual.ts:2:7` に取り消し線を引き、新位置 `Counter.vue:5:12` を入れる。
- 前半と同じ位置変換を、Content Mapper 経由では TypeScript が対応表を使って行う。
- 画面表示は前半と同じ Twoslash の HTML を使い、位置情報だけを旧位置の取り消し線と新位置へ書き換える。

## レイアウト

基本形の診断位置ページと同じ VS Code 風の `virtual.ts` エディタ画面とホバーカードを使い、位置情報を同じ旧→新の配置で示す。補足は診断文を変えず位置情報だけを変換することを示す。章ラベルは「Content Mapper · 4/5」、見出しは「TypeScript が診断を元の位置に戻す」を一行で示す。
診断文の文字サイズと一本の波線も前半と揃える。
エディタ上部は `virtual.ts` のタブだけとし、ホバーカードには独立した見出しを置かない。

## 振る舞い

なし。

## 維持すること

型エラーの内容と位置の対応は前半と同じ。違いは誰が対応表を適用するか。

## 出典

`_prot.md`「スライド構成」5、`_feedback.md`「同様の形式で」、[Content Mapper 実装ガイド](https://www.typescriptlang.org/docs/handbook/content-mappers/implementation.html)。
