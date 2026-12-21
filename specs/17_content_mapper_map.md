# 17 mapper が仮想 TS と位置対応を返す

- 実装: `../pages/17_content_mapper_map.vue`

## 目的

mapper が仮想 TS と元の DSL への位置対応を、同じ変換応答で TypeScript に返すことを示す。

## 表示する内容

- 前半と同じ仮想 TS のコード二行を表示し、各行の右に `Counter.vue` の対応位置（2行目、5行目）を付ける。`Counter.vue` 側のコードは表示しない。
- mapper が仮想 TS と対応表を作り、一つの応答として TypeScript へ返す。
- 実際の対応はコードの範囲を扱う。

## レイアウト

基本形の対応表ページと同じ、7ページのエディタ枠を使ったコード行と対応位置の横並びにする。各コード行と対応位置を揃え、二つの対応は同じ強さで表示する。対応先には行ごとの囲い・罫線を使わず、対応表のまとまりを画面中央寄りに置く。章ラベルは「Content Mapper · 3/6」、見出しは「mapper が仮想 TS と位置対応を返す」を一行で示す。

## 振る舞い

なし。

## 維持すること

対応関係の内容は前半と同じ。仮想 TS と位置対応を別々に返す手順として見せない。

## 出典

`_prot.md`「スライド構成」5、`_feedback.md`「同様の形式で」、[Content Mapper 実装ガイド](https://www.typescriptlang.org/docs/handbook/content-mappers/implementation.html)。
