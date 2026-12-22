# Ark UI のコンポーネント一覧

新しいコンポーネントを作る前に必ずここを見る。
**この一覧にあるものは自作しない。Ark の `data-scope` / `data-part` を CSS で狙う。**

一覧に無いもの（振る舞いを持たない、純粋な見た目・レイアウトの箱）は kohaku が持つ。
例: Button, IconButton, Card, Badge, Alert, Group, Table, Breadcrumbs, Link, Spinner, VStack, HStack, Tag, VisuallyHidden, AppShell, Sidebar

取得元: `chakra-ui/ark` → `packages/react/src/components`（2026-09 時点、63 件）

```
accordion, angle-slider, avatar, carousel, checkbox, client-only, clipboard,
collapsible, collection, color-picker, combobox, date-input, date-picker,
dialog, download-trigger, drawer, editable, field, fieldset, file-upload,
floating-panel, focus-trap, format, frame, highlight, hover-card,
image-cropper, json-tree-view, listbox, marquee, menu, navigation-menu,
number-input, pagination, password-input, pin-input, popover, portal,
presence, progress, qr-code, radio-group, rating-group, scroll-area,
segment-group, select, signature-pad, slider, splitter, steps, swap, switch,
tabs, tags-input, timer, toast, toc, toggle-group, toggle, tooltip, tour,
tree-view
```

## kohaku 側の対応状況

| Ark | 状態 |
|---|---|
| field | ✅ 対応済み・実機検証済み |
| dialog | ✅ 対応済み・実機検証済み |
| select | ✅ 対応済み・実機検証済み |
| fieldset | ✅ 対応済み・実機検証済み |
| checkbox | ✅ 対応済み・実機検証済み |
| switch | ✅ 対応済み・実機検証済み |
| radio-group | ✅ 対応済み・実機検証済み |
| tabs | ✅ 対応済み・実機検証済み（React / Vue で動作一致。Vue は全 trigger に aria-disabled が付く） |
| tooltip | ✅ 対応済み・実機検証済み（React / Vue で DOM 一致） |
| popover | ✅ 対応済み・実機検証済み（React / Vue で DOM・動作一致） |
| collapsible | ✅ 対応済み・実機検証済み（React / Vue で動作一致） |
| progress | ✅ 対応済み・実機検証済み（線形だけ。React / Vue で動作一致） |
| pagination | ✅ 対応済み・実機検証済み（React / Vue で DOM・動作一致） |
| password-input | ✅ 対応済み・実機検証済み（React / Vue で DOM・動作一致。表示切り替えは Tab で止めてキーボードでも動く） |
| toast | ✅ 対応済み・実機検証済み（React / Vue で寸法・動作一致） |
| file-upload | ✅ 対応済み・実機検証済み（React / Vue で寸法一致。ドロップは手で確認） |
| menu | ✅ 対応済み・実機検証済み（React / Vue で DOM・動作一致） |
| date-picker | ✅ 対応済み・実機検証済み（React / Vue で DOM・動作一致。日・月・年の表） |
| avatar | ✅ 対応済み・実機検証済み（React / Vue で DOM 一致。画像が読めないときは 1 文字目） |
| steps | ✅ 対応済み・実機検証済み（入力を段階に分ける画面。React / Vue で DOM 一致。表示だけの経路は kohaku の Timeline） |
| combobox | ✅ 対応済み・実機検証済み（1 つ選ぶ・複数選ぶ。React / Vue で DOM・動作一致。日本語入力の変換中の動きは手で確認が要る） |
| それ以外 | ⬜ 未対応 |

これから作る順番は [`roadmap.md`](roadmap.md)。

確定したものは Storybook で見る。検証は playground で行う。

| | URL | 起動 |
|---|---|---|
| Storybook（確定したもの） | http://localhost:6006 | `pnpm storybook` |
| React playground（作業台） | http://localhost:5174 | `pnpm dev:react` |
| Vue playground（FW 非依存の確認） | http://localhost:5175 | `pnpm dev:vue` |

## 実測した anatomy

```
field  : root / label / input / textarea / select / helper-text / error-text
         / required-indicator
dialog : trigger / backdrop / positioner / content / title / description
         / close-trigger        （backdrop と content に data-state）
select : root / label / control / trigger / value-text / indicator
         / positioner / content / item / item-text / item-indicator
         （trigger・content・item に data-state、item に data-highlighted）
combobox : root / label / control / input / trigger / clear-trigger / positioner / content
         / list / item-group / item-group-label / item / item-text / item-indicator / empty
         （読み取り専用は root と label にだけ付く。control には付かない。候補から選んだときも
           onInputValueChange が呼ばれるので、reason を見ずに絞り込むと、開き直したとき 1 件しか出ない）
checkbox    : root / label / control / indicator      （+ group）
switch      : root / label / control / thumb
progress    : root / label / value-text / track / range（/ view / circle 系）
         （role="progressbar" は track。名前は値の文字列になるので label に結び付ける。
           値が無いと data-state="indeterminate"）
pagination  : root / item / ellipsis / first-trigger / prev-trigger / next-trigger / last-trigger
         （root は nav。現在のページは item に data-selected と aria-current="page"。
           端の前後ボタンに data-disabled。ラベルは既定が英語なので translations を渡す）
toast       : group / root / title / description / action-trigger / close-trigger
         （icon の part は無い。種類は root の data-type。位置は Ark が --x / --y などで入れる。
           group と閉じるボタンの名前は既定が英語なので aria-label で上書きする）
file-upload : root / label / dropzone / trigger / item-group / item / item-preview /
              item-preview-image / item-name / item-size-text / item-delete-trigger / clear-trigger
         （item-group は ul、item は li。却下されたものは data-type="rejected"（ItemGroup の type から継ぐ）。
           dropzone は既定で role="button" になり中の trigger と入れ子になる → disableClick と role="group"）
collapsible : root / trigger / content / indicator
         （content に Ark が --height を入れる。閉じると hidden）
popover     : trigger / anchor / positioner / content / title / description
         / close-trigger / indicator / arrow / arrow-tip
         （content は role="dialog"。開くとフォーカスが中に入り、閉じると trigger に戻る）
tooltip     : trigger / positioner / content / arrow / arrow-tip
         （positioner と content は Portal。content に data-state / data-placement。
           z-index は content に書く。Ark が positioner の --z-index に写す）
tabs        : root / list / trigger / content / indicator
         （trigger と content に data-selected、trigger に data-disabled。
           indicator は JS が --left / --width を計算する。kohaku は使わない）
radio-group : root / label / item / item-text / item-control / indicator
         （3 つとも data-state は checked / unchecked。checkbox だけ
           indeterminate も取る。hover / focus-visible / disabled /
           invalid / readonly / required が全 part に配られる）
```
