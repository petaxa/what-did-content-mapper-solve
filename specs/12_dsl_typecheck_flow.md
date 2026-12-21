# 12 DSL 型チェックの基本形

- 実装: `../pages/12_dsl_typecheck_flow.vue`

## 目的

ここまでの五工程は、TS 6 までの DSL 型チェックの流れであり、Content Mapper を使う場合にも共通する基本形だとまとめる。

## 表示する内容

- 仮想 TS と位置対応を用意する。
- TypeScript が仮想 TS を型チェックする。
- 診断を元の DSL の位置に戻す。

## レイアウト

独立したタイトルは置かず、章ラベル「TS 6 まで · DSL 型チェック」と三つの工程を示す。工程の文字と番号を大きくし、行間を広げて中央の表示領域を使う。番号と文字の整列で順序を示し、行ごとの罫線は使わない。

## 振る舞い

なし。

## 維持すること

ここでは実装ごとの担当者を固定しない。型判定自体は TypeScript が行う。

## 出典

`_prot.md`「スライド構成」2、[TypeScript 7.1 発表](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/#content-mappers)。
