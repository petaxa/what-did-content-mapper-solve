# 14 Content Mappers で変わる流れ

- 実装: `../pages/14_content_mappers_flow.vue`

## 目的

12ページと同じ三段階を使い、Content Mappers では TypeScript と mapper の接続と診断の位置変換の担当が変わることを示す。

## 表示する内容

- 初期表示は12ページと同じ三行: 「仮想 TS と位置対応を用意する」「TypeScript が仮想 TS を型チェックする」「診断を元の DSL の位置に戻す」。
- クリック後は1行目を「TypeScript が mapper に仮想 TS と位置対応を求める」、3行目を「TypeScript が位置対応で診断を DSL の位置に戻す」に変える。
- 2行目「TypeScript が仮想 TS を型チェックする」は変えない。

## レイアウト

独立したタイトルは置かず、章ラベル「TS 7.1 · Content Mappers」と12ページと同じ番号付きの三行を使う。クリック後の長い文も一行に収まる範囲で文字と番号を大きくし、行間を広げる。変更後の1行目と3行目をアクセント色にし、変わらない2行目は同じ位置と色を保つ。

## 振る舞い

クリック1回で1行目と3行目の旧文言をフェードアウトし、新文言を同じ位置にフェードインする。2行目と全体の配置は動かさない。

## 維持すること

型判定そのものは引き続き TypeScript が行う。mapper は仮想 TS と位置対応を用意する。

## 出典

`_prot.md`「スライド構成」3〜5、[TypeScript 7.1 発表](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/#content-mappers)、[Content Mapper 公式ガイド](https://www.typescriptlang.org/docs/handbook/content-mappers/introduction.html)。
