# hisui の CSS（書き写し）

ashunar0/hisui の `src/components/ui/` から、契約の部品に要るものだけを、同じフォルダの形のまま写したもの。
`swap.html`（kohaku と hisui の差し替えの確認）で使う。ここでは直さない。

- 写した元: ashunar0/hisui の afff209（ブランチ worktree-hisui-finish。Alert を契約 v2 に合わせたところ。写した時点では push されていない）
- 写したファイル: `styles/` の index・tokens・part と、alert・badge・breadcrumb・card・button・spinner・actions・stack・icon・table・input・textarea・field・fieldset の CSS
  - breadcrumb・table・input・textarea・field・fieldset は手元の main（f76fd4b）から写した
  - `styles/tailwind.css` は写していない（Tailwind を使わないため）
  - spinner は契約の部品ではないが、Button の処理中のくるくるの形と動きが `spinner.css` にあるので要る（hisui の Button も読み込んでいる）

hisui 側が変わったら、同じファイルを写し直す。
