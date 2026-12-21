# 08 位置の対応表を作る

- 実装: `../pages/08_position_map.vue`

## 目的

元ファイルと仮想 TS の位置を結び付ける対応表が必要だと理解してもらう。

## 表示する内容

- 仮想 TS のコードを二行とも表示する: 1行目 `const count = 1`、2行目 `count.toUpperCase()`。
- 各行の右に、対応する元ファイルの位置を付ける: 仮想 TS 1行目 → `Counter.vue` 2行目、仮想 TS 2行目 → `Counter.vue` 5行目。
- `Counter.vue` 側のコードは表示しない。対応は説明用に行番号で示すが、実際にはコードの範囲を扱う。

## レイアウト

仮想 TS のコードは7ページと同じエディタ枠・行番号で左に置き、対応する `Counter.vue` の行番号を右に置く。各コード行と対応位置を横一列ずつ揃え、二つの対応は同じ強さで表示する。対応先には行ごとの囲い・罫線を使わない。対応表のまとまりを画面中央寄りに置き、コードは投影時に読める大きさにする。見出しに「DSL 型チェック · 2/5」と明記する。

## 振る舞い

なし。

## 維持すること

Content Mapper 経由でも仮想 TS と位置対応を用意する点は同じ。16ページと同じ体裁を使う。

## 出典

`_prot.md`「スライド構成」2、[Content Mapper 公式ガイド](https://www.typescriptlang.org/docs/handbook/content-mappers/introduction.html)。
