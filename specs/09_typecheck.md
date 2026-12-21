# 09 仮想 TS を型チェックする

- 実装: `../pages/09_typecheck.vue`

## 目的

仮想コードの型を判定するのは TypeScript だと示す。

## 表示する内容

- 前ページの仮想 TS を拡大して表示: `const count = 1`、`count.toUpperCase()`。
- 実際の診断文: `Property 'toUpperCase' does not exist on type '1'.ts(2339)`。
- 診断文と赤い波線は、説明用の仮想 TS を `// @errors: 2339` 付きで Twoslash に渡して生成する。
- 診断の位置: `virtual.ts:2:7`。この段階ではまだ仮想 TS 上の位置を指す。

## レイアウト

VS Code 風の `virtual.ts` エディタ画面を大きく置く。`toUpperCase` に赤い波線を引き、その近くのホバーカードに診断文と仮想 TS 上の位置を表示する。見出しに「DSL 型チェック · 3/5」と明記する。
診断文は投影時に読める大きさを確保する。波線は文字装飾を重ねず、一続きの一本として描く。
エディタ上部には `virtual.ts` のタブだけを置く。ホバーカードは診断文から始め、独立した見出しを置かない。

## 振る舞い

なし。

## 維持すること

DSL 側のツールが型を判定するように見せない。Content Mapper 経由でも型を判定するのは TypeScript。18ページと同じ体裁を使う。

## 出典

`_prot.md`「スライド構成」2。
