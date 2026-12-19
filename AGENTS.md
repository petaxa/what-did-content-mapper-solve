# Slide authoring instructions

このプロジェクトでスライドを作成・変更する LLM は、次のワークフローと確認待ちを守ってください。ユーザーの明示的な確認を受けるまで、次の工程へ進んではいけません。

## 作成ワークフロー

1. ユーザーが `specs/_prot.md` に発表全体のプロットを書く
2. LLM が `DESIGN-dot-md/DESIGN.slide.md`、`specs/README.md`、`specs/_prot.md` を読む。`DESIGN-dot-md/theme/` があれば、その中のデザイン資料も読み、各ページの `specs/NN_name.md` を作る
3. LLM は仕様の一覧と判断が必要な点を示し、ユーザーによる仕様確認を待つ
   - `vp run specs` で仕様をブラウザ表示でき、左右キーで前後のページへ移動できることを案内する
4. ユーザーが仕様を承認した後、LLM が `pages/NN_name.vue` を作り、`slides.md` に発表順で登録する
5. LLM はビルドと表示を確認し、ユーザーによる実装確認を待つ
6. ユーザーが `specs/_feedback.md` にフィードバックを書く
7. LLM がフィードバックの全項目を `specs/*.md` と `pages/*.vue` の両方へ反映し、必要に応じて `slides.md` も更新する
8. LLM が静的検査、ビルド、全スライドの表示を再確認して完成とする

`_prot.md` から仕様を作る工程と、承認済み仕様からページを作る工程を混ぜないでください。仕様確認前に `pages/` を実装せず、実装確認前にフィードバックを推測して修正しません。

## 作業前に読むファイル

- 仕様作成時: `DESIGN-dot-md/DESIGN.slide.md`、`specs/README.md`、`specs/_prot.md`。`DESIGN-dot-md/theme/` があれば、その中のデザイン資料も読む
- ページ実装時: 上記に加え、実装対象と同名の `specs/NN_name.md`
- フィードバック反映時: 上記に加え、`specs/_feedback.md` と対象の `pages/NN_name.vue`

## 仕様と実装の同期

`pages/NN_name.vue` と `specs/NN_name.md` は、番号と名前を一対一で対応させます。ページの目的、内容、構成、表示順を変える場合は、Vue ファイルだけでなく対応する仕様も更新してください。

新しいページを追加するときは仕様と Vue ファイルを同時に作り、`slides.md` に登録します。ページを削除または改名するときも、仕様、Vue ファイル、`slides.md` を同じ変更の中で揃えます。

ユーザーの依頼と仕様が矛盾する場合はユーザーの依頼を優先し、仕様を先に、または実装と同じ変更の中で更新します。仕様にない主張、数値、画像、構成を既存ページの見た目から推測して追加してはいけません。不明点がページの目的や内容を変える場合は、推測せずユーザーへ確認してください。

## 実装と検証

`DESIGN-dot-md/theme/` にデザイン資料がある場合は、その指示を参考にします。共通の構造、コンポーネント、スタイルは `layouts/`、`components/`、`styles/` を確認して再利用します。ページ固有の都合でデザイントークンや共通レイアウトを複製しません。

実装後は次を行います。

1. `vp check` でフォーマット、lint、型検査を行う
2. `vp run build` で Slidev をビルドする
3. 全ページを表示し、文字のはみ出し、意図しない改行、要素の重なり、画像の欠落、クリック後の崩れがないことを確認する
4. `specs/_feedback.md` の各項目が仕様と実装の両方へ反映されたことを照合する

検証で問題が見つかった場合は、対応する仕様と実装を揃えて修正し、検証をやり直してください。

<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->
