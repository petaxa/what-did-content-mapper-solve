# 10 診断の位置を書き換える

- 実装: `../pages/10_translate_diagnostic.vue`

## 目的

対応表を使い、診断の位置情報を仮想 TS から元の DSL の位置へ戻すと示す。

## 表示する内容

- 前ページと同じ診断文 `Property 'toUpperCase' does not exist on type '1'.ts(2339)`。
- 旧位置 `virtual.ts:2:7` に取り消し線を引き、対応表から得た新位置 `Counter.vue:5:12` を入れる。
- 書き換えるのは位置情報で、診断文は変えない。
- 前ページで生成した Twoslash の HTML に対し、表示する位置情報だけを旧位置の取り消し線と新位置へ書き換える。

## レイアウト

前ページと同じ VS Code 風の `virtual.ts` エディタ画面とホバーカードを使う。カード内の位置情報だけを旧→新に変え、旧位置に取り消し線を引く。見出しに「DSL 型チェック · 4/5」と明記する。
診断文の文字サイズと一本の波線を前ページと揃える。
エディタ上部は `virtual.ts` のタブだけとし、ホバーカードには独立した見出しを置かない。

## 振る舞い

なし。

## 維持すること

単なる行数変換ではなく、対応するコード範囲の変換として説明する。18ページと同じ体裁を使う。

## 出典

`_prot.md`「スライド構成」2、[Content Mapper 実装ガイド](https://www.typescriptlang.org/docs/handbook/content-mappers/implementation.html)。
