# 07 仮想 TS を作る

- 実装: `../pages/07_virtual_ts.vue`

## 目的

DSL を TypeScript で型チェックするため、DSL の内容を仮想 TS に変換すると示す。

## 表示する内容

- Vue の例: `<script setup lang="ts">` に `const count = 1`、テンプレートに `{{ count.toUpperCase() }}`。
- 説明用に簡略化した仮想 TS: `const count = 1` と `count.toUpperCase()`。

## レイアウト

左に具体例の Vue、右に仮想 TS を置き、変換の方向を示す。見出しに「DSL 型チェック · 1/5」と明記する。

## 振る舞い

なし。

## 維持すること

仮想 TS は説明用の簡略形と明記する。追うエラーはテンプレートの `count.toUpperCase()`。Content Mapper 経由でも概念的に同じ変換を使う。

## 出典

`_prot.md`「スライド構成」2、ユーザーが選んだテンプレート側のエラー例。
