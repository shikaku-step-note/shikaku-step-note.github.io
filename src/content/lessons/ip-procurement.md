---
{
  "stableId": "ip-procurement",
  "qualification": "it-passport",
  "title": "システム化計画・要件定義・調達",
  "description": "業務要件と非機能要件を整理する。RFIとRFPを使い分ける。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 22,
  "minutes": 115,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 7,
  "syllabus": [
    22,
    23,
    24
  ],
  "objectives": [
    "業務要件と非機能要件を整理する",
    "RFIとRFPを使い分ける"
  ],
  "prerequisite": "直前の「情報システム戦略と業務プロセス」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "RFI",
    "RFP",
    "非機能要件",
    "フィージビリティスタディ"
  ],
  "glossary": [
    {
      "term": "RFI",
      "definition": "市場や提供可能な製品・技術などの情報提供を求める依頼。"
    },
    {
      "term": "RFP",
      "definition": "要件や条件を示し、具体的な提案を求める依頼。"
    },
    {
      "term": "非機能要件",
      "definition": "性能、可用性、セキュリティなど、機能以外に求める性質や条件。"
    },
    {
      "term": "フィージビリティスタディ",
      "definition": "計画の技術面・経済面・運用面などの実現可能性を調べること。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "rfi",
      "term": "RFI"
    },
    {
      "id": "rfp",
      "term": "RFP"
    },
    {
      "id": "non-functional-requirement",
      "term": "非機能要件"
    },
    {
      "id": "feasibility-study",
      "term": "フィージビリティスタディ"
    },
    {
      "id": "functional-requirement",
      "term": "機能要件",
      "definition": "システムに何ができる必要があるかを定めた条件です。「予約を登録できる」などが当たります。"
    }
  ]
}
---

## 実現したいことを先に決める

システムを調達する前には、解決したい業務上の問題と、システム化する範囲を整理します。これが**システム化計画**の出発点です。目的に対して、対象業務、必要な費用、見込める効果、担当する体制、期間、リスクをそろえると、複数の案を同じ条件で比べられます。

その計画を実現できるかを技術・費用・運用などから調べるのが<a class="lesson-term" data-lesson-term href="#lesson-term-feasibility-study">フィージビリティスタディ</a>です。技術的に予約を受け付けられても、現場で更新できない、予算内で保守できないといった問題があれば、計画を見直す必要があります。

費用と効果を比べるときは、完成した日だけで終わらせず、利用する期間にかかる費用も含めます。効果についても「便利になる」という表現を、何の作業がどれだけ変わるかへ具体化します。測る基準と測定方法を決めておくと、候補の評価と導入後の確認を同じ目的へ結び付けられます。


















<!-- ip-upgrade-strategy-start -->

<span id="ip-procurement-upgrade-foundations"></span>

## 要件と見積りの範囲をそろえてから提案を比較する

調達の提案比較では、必要な機能や条件を満たせるかを確認してから、同じ範囲の費用や運用負担を比べます。導入価格の低さだけで選ぶと、必要な保守や移行が含まれない案を採用するおそれがあります。

情報提供依頼RFIは、考えられる技術や手段を知るための依頼です。提案依頼書RFPは、目的や条件を示して具体的な提案を求めます。提案書と見積書は、それに対して提供側が構成、実現方法、費用等を説明する資料です。誰が作り、何を回答する文書かを区別します。

受入条件は、納入後に合意した要求を満たしていると確認するための条件です。比較の時点から要件と証拠を対応させると、提案のどの主張を後で確かめるかが明らかになります。要件の読み方と、期間を含む総費用の比較は、この後の二つの独立した章でさらに練習します。

<figure id="ip-procurement-upgrade-rfp" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>三年間の調達・照合票</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-procurement-strategy-doc-rfp-caption"><table><caption id="ip-procurement-strategy-doc-rfp-caption">三年間の調達・照合票</caption><thead><tr><th scope="col">条件・費目</th><th scope="col">案A</th></tr></thead><tbody><tr><th scope="row">導入</th><td>20万円</td></tr><tr><th scope="row">移行</th><td>5万円</td></tr><tr><th scope="row">年額</th><td>10万円</td></tr><tr><th scope="row">必須の一括取得追加</th><td>8万円</td></tr><tr><th scope="row">三年合計</th><td>63万円</td></tr></tbody></table></div></div><figcaption id="ip-procurement-upgrade-rfp-caption">必要な機能を含め、同じ期間と範囲で比較します。</figcaption></figure>

<span id="ip-procurement-upgrade-case-1"></span>

### 基本例：一回の費用と年額を区別する

導入20万円、移行5万円、年額10万円の案を3年利用するなら、20＋5＋10×3＝55万円です。移行は一回だけという条件なので、5万円まで3倍しません。利用年数と課金単位を確認します。

<figure id="ip-procurement-upgrade-cost" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三年間の同条件比較" viewBox="0 0 480 215" width="480" height="215" style="max-width:100%;height:auto;color:var(--ink)"><text x="10" y="66" font-size="26" text-anchor="start" fill="currentColor">案A</text><rect x="175" y="42" width="162.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="342.0" y="67" font-size="26" text-anchor="start" fill="currentColor">63万円</text><text x="10" y="141" font-size="26" text-anchor="start" fill="currentColor">案B</text><rect x="175" y="117" width="154.28571428571428" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="334.2857142857143" y="142" font-size="26" text-anchor="start" fill="currentColor">60万円</text><text x="175" y="175" font-size="26" text-anchor="start" fill="currentColor">棒の上限 70万円</text></svg><figcaption id="ip-procurement-upgrade-cost-caption">案Aから一括取得費8万円を除くと55万円ですが、必須条件を満たす範囲ではありません。</figcaption></figure>

<span id="ip-procurement-upgrade-case-2"></span>

### 標準例：必要な機能の追加費用を含める

同じ案に、必須である一括取得機能の追加費用8万円が必要なら、総費用は63万円です。別案が同じ条件を満たして60万円なら、後者が3万円安くなります。安い導入費の比較から、必要な機能を含む同条件の比較へ戻します。

<section class="ip-visual-lab" data-ip-lab id="ip-procurement-visual-lab" aria-labelledby="ip-procurement-visual-lab-title"><h3 id="ip-procurement-visual-lab-title">条件を変えて、見える資料から判断する</h3><p>初めの図と説明を読んだ後、条件を切り替えてください。どの数量・項目・関係が変わり、結論にどう影響するかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を選ぶ</legend><label for="ip-procurement-lab-choice">比較する条件</label><select id="ip-procurement-lab-choice" data-ip-lab-choice><option value="0">追加費用を含めない</option><option value="1">必要な費用を含める</option><option value="2">記載が不明な案</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-label="追加費用を含めない" data-ip-lab-summary="55万円という数字は必須の一括取得を含みません。このまま同条件の案B60万円と比べて最安と結論しないようにします。"><h4>追加費用を含めない</h4><div class="ip-worked-artifact"><p><strong>案Aの見積範囲</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-procurement-strategy-doc-state0-caption"><table><caption id="ip-procurement-strategy-doc-state0-caption">案Aの見積範囲</caption><thead><tr><th scope="col">含む費用</th><th scope="col">金額</th></tr></thead><tbody><tr><th scope="row">導入＋移行＋三年利用</th><td>55万円</td></tr><tr><th scope="row">一括取得</th><td>含まない</td></tr></tbody></table></div></div><p>55万円という数字は必須の一括取得を含みません。このまま同条件の案B60万円と比べて最安と結論しないようにします。</p></div><div data-ip-lab-state="1" data-ip-lab-label="必要な費用を含める" data-ip-lab-summary="必要な範囲へそろえると63万円です。案B60万円が同じ要件を満たすなら、Bが3万円安くなります。" hidden><h4>必要な費用を含める</h4><div class="ip-worked-artifact"><p><strong>同条件の案A</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-procurement-strategy-doc-state1-caption"><table><caption id="ip-procurement-strategy-doc-state1-caption">同条件の案A</caption><thead><tr><th scope="col">含む費用</th><th scope="col">金額</th></tr></thead><tbody><tr><th scope="row">基本の費用</th><td>55万円</td></tr><tr><th scope="row">必須機能の追加</th><td>8万円</td></tr><tr><th scope="row">合計</th><td>63万円</td></tr></tbody></table></div></div><p>必要な範囲へそろえると63万円です。案B60万円が同じ要件を満たすなら、Bが3万円安くなります。</p></div><div data-ip-lab-state="2" data-ip-lab-label="記載が不明な案" data-ip-lab-summary="不明な項目を0円、対応済みと推測しません。必要な条件と費用を確認してから比較します。" hidden><h4>記載が不明な案</h4><div class="ip-worked-artifact"><p><strong>提案Cの確認事項</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-procurement-strategy-doc-state2-caption"><table><caption id="ip-procurement-strategy-doc-state2-caption">提案Cの確認事項</caption><thead><tr><th scope="col">記載</th><th scope="col">不足する確認</th></tr></thead><tbody><tr><th scope="row">記録取得に対応</th><td>全件か・形式・方法</td></tr><tr><th scope="row">追加費用は別途</th><td>金額と条件</td></tr></tbody></table></div></div><p>不明な項目を0円、対応済みと推測しません。必要な条件と費用を確認してから比較します。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>追加費用を含めない</dt><dd>55万円という数字は必須の一括取得を含みません。このまま同条件の案B60万円と比べて最安と結論しないようにします。</dd><dt>必要な費用を含める</dt><dd>必要な範囲へそろえると63万円です。案B60万円が同じ要件を満たすなら、Bが3万円安くなります。</dd><dt>記載が不明な案</dt><dd>不明な項目を0円、対応済みと推測しません。必要な条件と費用を確認してから比較します。</dd></dl></details><p class="ip-lab-note">図の操作は、このページで理解を確かめる練習です。章末のテストとは別で、操作自体は得点に加算しません。</p></section>

<span id="ip-procurement-upgrade-case-3"></span>

### 条件変更例：条件が不明な提案を保留する

提案書に「記録の取得に対応」とあっても、一件ずつの画面出力なのか、全件を合意した形式で取り出せるのかは違います。一括取得が必要なら、対象、形式、件数、方法、費用などを確認します。不明な項目を、無料で対応済みという意味に読み替えてはいけません。

<span id="ip-procurement-upgrade-independent"></span>

### 新しい条件で自分で確かめる

導入12万円、年額9万円、移行6万円、終了時の記録取得4万円を含む案を4年利用します。総額は何万円ですか。ほかの案と比較する前に何をそろえますか。

<details><summary>解答と考え方を読む</summary><p>12＋9×4＋6＋4＝58万円です。必須の機能、保守、移行、終了時の取得など、比較する期間と範囲をそろえます。含まれている費用を二重に加えないことも確認します。</p></details>

<!-- ip-upgrade-strategy-end -->


## 要件を具体化する

業務要件は仕事として実現すべき内容、<a class="lesson-term" data-lesson-term href="#lesson-term-functional-requirement">機能要件</a>はシステムが行う処理です。<a class="lesson-term" data-lesson-term href="#lesson-term-non-functional-requirement">非機能要件</a>には性能、可用性、セキュリティ、運用性、移行性などがあります。「使いやすい」「速い」では判断が分かれるので、想定利用者、処理件数、応答時間の測定条件等を明らかにします。利害関係者の認識をすり合わせ、変更の承認手順も決めます。

## 調達の流れ

| 文書・工程          | 目的                                       |
| ------------------- | ------------------------------------------ |
| <a class="lesson-term" data-lesson-term href="#lesson-term-rfi">RFI</a>（情報提供依頼） | 市場や選択肢の情報を集める                 |
| <a class="lesson-term" data-lesson-term href="#lesson-term-rfp">RFP</a>（提案依頼）     | 要件・条件を示して具体的な提案を求める     |
| 見積り・提案評価    | 費用、品質、運用、支援などを比較する       |
| 契約・受入れ        | 成果物、責任、検収条件、権利等を明確にする |

<span id="ip-procurement-source-reasoning"></span>

## 要件から測定条件へ進み、提案を同じ基準で比べる

システムの受入れでは、利用者が望むことを、確かめられる条件へ直します。「検索が速い」という記述だけでは、候補を比べるときや完成を判定するときに、担当者ごとに基準が変わるためです。

<figure id="ip-procurement-source-table">
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-procurement-source-caption">
<table>
<caption id="ip-procurement-source-caption">要件から測定条件へ進み、提案を同じ基準で比べる</caption>
<thead><tr><th scope="col">元の要望</th><th scope="col">確認できる形へ直す</th><th scope="col">判定の資料</th></tr></thead>
<tbody>
<tr><th scope="row">空きを検索したい</th><td>利用者が日付と施設を指定して空き枠を取得できる</td><td>入力例と期待する検索結果</td></tr>
<tr><th scope="row">混雑しても速く使いたい</th><td>同時100人、指定データ量で95％の応答が2秒以内</td><td>条件をそろえた負荷試験の結果</td></tr>
<tr><th scope="row">他人の予約を見せたくない</th><td>一般利用者が他者の予約詳細を取得できない</td><td>役割別の権限と試験ケース</td></tr>
<tr><th scope="row">旧システムから引き継ぎたい</th><td>対象の予約と利用者情報を、対応表に従い移す</td><td>移行対象件数と照合結果</td></tr>
</tbody>
</table>
</div>
<figcaption>元の記録と判断の根拠を、同じ行で照合します。</figcaption>
</figure>

「何の機能があるか」と「どの条件で、どれほど使えるか」を分けて書くと、提案書の根拠を確かめやすくなります。A社の2秒以内という数値が同時10人で測られ、B社が同時100人で測られているなら、数字が同じでも比較条件はそろっていません。同じ負荷条件を示して、追加の根拠を求めます。

RFIで市場の選択肢を調べる段階から、要件と評価基準を示すRFPへ進むときにも、この対応表が役立ちます。必須条件を満たさない提案を、価格が低いという理由だけで合格にしてしまうと、元の業務の目的を達成できません。

<span id="ip-procurement-source-practice"></span>

### 別の条件で判断する

候補Aは初期費用70万円、運用年額24万円、終了時のデータ出力10万円です。候補Bは初期50万円、運用年額30万円で終了時費用なし。3年間利用する費用を比べてください。両方が必須要件を満たし、ほかの費用はない条件です。

<details>
<summary>考え方と答えを確かめる</summary>
<p>Aは70＋24×3＋10＝152万円、Bは50＋30×3＝140万円です。この費用条件ならBが12万円少なくなります。計算前に対象の作業と利用期間が同じか確かめます。</p>
</details>

## 例：予約システムの要件

「予約を登録できる」は機能です。「営業時間中、同時100人の利用で検索応答2秒以内」は測定条件付きの性能要件です。候補企業の実績や標準機能をRFIで調べ、対象業務と評価基準をRFPにまとめます。最安値だけで決めず、移行、データの持出し、障害時対応も比べます。

## 要求を受入条件に変える

予約サービスで「混雑時でも快適に使える」と言われたら、誰が何をどの状態で利用するかを確認します。例えば「同時100人で、空き検索の95％が2秒以内」と定義すると測れます。検索できるという機能と、応答時間や可用性などの非機能条件を分け、測定対象、環境、合格条件を共有します。要求を決める担当と受入を行う担当が違うときも、同じ条件で判断できる形にします。

候補製品の情報を広く集める段階ではRFI、実現方法と見積りを具体的に提案してもらう段階ではRFPを使います。評価表には対象範囲、必須条件、費用、保守、データ移行などを置きます。A社に移行作業が含まれ、B社に含まれないなら、見積総額の比較前に範囲をそろえます。

初期80万円、年運用20万円と、初期30万円、年運用38万円を3年使う例では、前者140万円、後者144万円です。ここでは他費用を無視しています。解約費や職員の研修などがあれば、実際の判断では別に見積もります。

<details><summary>見積額が安ければ契約条件も有利？</summary><p>含まれる作業、利用期間、保守・移行・終了費用をそろえてから比較します。</p></details>

<span id="depth-procurement"></span>

## 三つの資料を照合し、提案の良し悪しを決める

### 現状メモを、測れる要求と制約に変える

貸出窓口の現状メモには『昼休みに行列ができる』『同じ機器を二人が予約できる』と書かれています。業務上の狙いは、窓口へ来なくても予約でき、重複を防げることです。『利用者は空いている機器を一覧から選び、同じ時間帯の重複予約を確定できない』は機能要件の一例です。一方、『平日の昼休みに100人が同時に操作しても、空き状況の表示が95％以上の操作で2秒以内』は性能要件です。機能と制約を分けると、同じ操作でも何を合格条件とするか明確にできます。

システム化計画では、予約機能を先行し、保守契約は後で範囲を分ける、紙受付を一定期間残すなど、対象範囲、体制、費用、リスクを決めます。業務要件を定義するときは、誰が使い、どんなデータを入力し、誰が承認するかを現状調査から洗い出します。予約を取消せる期限、代理予約の扱い、通信障害時の窓口のように、通常ケース以外で運用を続けられるかも考えます。

<figure id="ip-procurement-existing-visual"><svg viewBox="0 0 400 189" width="400" height="189" style="max-width:100%;height:auto" role="img" aria-label="現状メモの問題、昼に並ぶ・予約が重なる。提案依頼書の要件、同時利用時も重複を確定できない。受入試験の観測、同じ枠へ同時に二件送る"><g fill="currentColor" text-anchor="middle" font-size="16"><rect x="13" y="4" width="374" height="49" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor"/><text x="200" y="24" font-weight="bold">現状メモの問題</text><text x="200" y="43">昼に並ぶ・予約が重なる</text><path d="M200 53v9m-4-5 4 5 4-5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="67" width="374" height="49" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor"/><text x="200" y="87" font-weight="bold">提案依頼書の要件</text><text x="200" y="106">同時利用時も重複を確定できない</text><path d="M200 116v9m-4-5 4 5 4-5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="130" width="374" height="49" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor"/><text x="200" y="150" font-weight="bold">受入試験の観測</text><text x="200" y="169">同じ枠へ同時に二件送る</text></g></svg><figcaption>現状メモを課題の記述で止めず、提案依頼と受入の判定につなげます。</figcaption></figure>

### 初期費用が安い提案をそのまま採用しない

利用可能な方式や相場が分からなければ、事業者へRFI（情報提供依頼）を出して、候補と制約を把握できます。比較できる形で提案を求めるRFP（提案依頼）では、要件、評価基準、提出内容、期限をそろえます。提案に『高速』とだけ書かれていたら、同時利用者数、操作、時間の測り方がRFPと一致しているか確認します。測定条件を各社で変えると、性能点を公平に付けられません。

方式Aは初期40万円、月3万円。方式Bは初期64万円、月1万円で、どちらも機能と性能の必須条件を満たすとします。18か月ではAは94万円、Bは82万円です。初期費用だけならAが安く、18か月ならBが安くなります。12か月で両者が76万円となるので、利用期間によって順位が変わります。さらに保存データの移行費用、障害時の支援、契約終了後の取出しなど、見積りに含まれない作業を確認します。必須条件に不足がある場合は費用比較だけで補えません。

<span id="procurement-document-case"></span>

### 総合演習：開館時の混雑対策を、要求書・見積り・試験記録から決める

市の資料室が、閲覧席の予約をオンラインで受け付けようとしています。以下は教材用の資料です。どの提案を選ぶか、単価を見る前に必須条件を照合してください。

| 資料 | 確認する内容 |
| --- | --- |
| 現状調査 | 開館直後に電話予約が集中する。同じ席と時刻を二人へ案内する事故がある。窓口予約は残す。 |
| 提案依頼 | ①同じ席と時刻は一人まで。②電話で取った予約とWebの予約は同じ台帳で管理。③初期・運用を含む24か月の費用は120万円以下。 |
| A社の提案 | 初期30万円、月2万円。電話とWebは別の台帳を使い、夕方に一日分を同期する。 |
| B社の提案 | 初期48万円、月2.5万円。電話とWebが同じ台帳に書き込み、確定時に重複を拒否する。 |
| C社の提案 | 初期20万円、月5万円。電話とWebは同じ台帳を使用し、確定時に重複を拒否する。 |

まずA社の24か月費用は30＋2×24＝78万円です。安価ですが、夕方まで二つの台帳が別々なので、昼間に電話とWebから同じ席を確定できるおそれがあります。要件①②を満たせません。B社は48＋2.5×24＝108万円で予算内です。提案の記述は必須条件を満たします。C社は20＋5×24＝140万円なので、機能が合っても③で候補から外れます。**必須条件で候補を絞り、残った候補の優劣を評価する**と、安さで欠けた機能を埋め合わせてしまうことを防げます。

次に、選んだB社の試験記録に「Web予約を一件作成し、Webの一覧に表示された」とあります。この試験で確かめたのは、一件の登録と表示です。電話窓口で席を予約するのと同時に、Webから同じ席・同じ時刻を送ります。どちらか一方だけが確定し、拒否された側に別の席を選べる案内が出て、最終的な台帳の件数も一件であることを確認します。異なる時刻や席を選んだ場合は、両方とも確定することも確かめます。過剰に拒否する設計でも利用者に影響が出るからです。

見積り期間が36か月に変わると、B社は48＋2.5×36＝138万円です。予算が据え置きなら、以前の選定結果はそのまま使えません。評価結果には金額に加えて「何か月分を含むか」「要件をどこまで固定したか」を残します。適合する案がなくなった場合は、根拠なく基準を外すのではなく、費用条件や期間の見直しを発注者の判断に戻します。

出題範囲の参照：[IPA ITパスポート試験シラバス Ver.6.5（本文25ページ）](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)。

<span id="textbook-procurement"></span>

## 導入計画から切替え、受入れ、契約終了まで考える

新しい受付システムへ300件の既存データを移す例です。まず移行対象、正本、変換規則、照合項目を決めます。件数が300件で一致しても、同じ1件を重複し別の1件を落としている可能性があります。識別番号の重複、件数、金額や日付の照合、例外の確認を組み合わせます。切替え中の新規受付は、旧環境に書き込むか別台帳に残すかを決め、復旧時の二重登録を防ぎます。

### 例題：要件を試験できる条件に変える

要望に「受付を速く」とある場合、どの操作をどんな負荷で測るかがありません。「同時利用者30人の試験で、登録操作の95％を2秒以内に終える」のように、場面、対象、測定と合格条件を示します。法令や既存契約から来る必須条件と、予算次第で後回しにできる要望を区別します。変更があれば、費用、期限、既に作った試験項目への影響を評価して、利用部門と合意します。

調達では提案価格だけでなく、運用保守、データ移行、契約終了時のデータ返却、機器の電力消費や廃棄方法も条件をそろえて比較します。データ返却に関しては、形式、移行に要する期間、返却後の削除を取り決めます。提案段階に書いた条件を受入試験と契約に反映できているか確認します。

| 検査する観点 | 件数だけで判定できるか |
| --- | --- |
| レコード全体の数 | できる |
| 同一IDの重複と別IDの欠落 | できない |
| 変換後の金額の正しさ | できない |

<span id="textbook-procurement-transfer"></span>

### 見積りの対象をそろえて費用を比較する

案Aの初期費は100万円、年間費は30万円、契約終了時のデータ抽出は別途20万円です。案Bは初期140万円、年間15万円で抽出費は年額に含みます。3年間の利用ではAが210万円、Bが185万円です。利用年数が変わると差も変わります。前提に含める作業の範囲と期間をそろえ、費用以外の必須条件も検討します。バックアップの復元試験、データを取り出すための形式、機器の廃棄方法は提案書と契約の両方に反映します。

<span id="textbook-procurement-contract"></span>

### 調達条件を、比較できる記録と契約へ落とす

機器の電力消費を選定条件にする場合、仕様書に「環境に配慮」とだけ書くと、各社が別の基準を使うため比較しにくくなります。稼働時と待機時の消費電力、測定条件、想定台数と運用時間をそろえます。例えば機器20台について消費電力が1台10 W違い、年間2,000時間使用するなら、差は20×10×2,000＝400,000 Wh＝400 kWhです。廃棄、修理部品の供給、交換頻度にも条件があれば別に評価します。

AIを使う分析サービスを調達するときは、利用者が提供するデータ、事業者が加えるデータ、出力される結果を区別します。提供データを今回の分析だけに使えるのか、別の顧客向けに学習してよいのか、契約終了時に何を返却・削除するのかを、利用目的と権限の表で確かめます。精度の評価には、試験のデータ、誤りの種類、受入れ条件も明記します。

環境基準の参考： [環境省のグリーン購入法案内](https://www.env.go.jp/policy/hozen/green/g-law/)（2026年11月12日確認）。

<span id="textbook-procurement-requirements"></span>

### 利用者の要求と測定条件をそろえる

担当者は「月末にもスムーズに締め処理したい」と話しました。調査の結果、月末は明細が最大8万件で、集計結果を18時までに確認する必要があると分かりました。機能要件は対象月の明細を集計し、明細と合計を確認できることです。非機能要件には、例えば明細8万件の集計が所定の環境で30分以内に終わることを入れます。実データには欠損や重複があるかを調べ、エラーの扱いも合意します。

利用者が対象の部門を追加したら、明細件数、締め時刻、試験に使うデータ、移行期間に影響が出るかを比較します。追加の機能に合意しただけで、試験条件を古いままにすると、新しい負荷での性能を確かめられません。

<span id="ip-procurement-decision-section"></span>

## 要件を満たす条件を先にそろえ、提案費用を比べる

提案を比べるときは、見積りに書かれた金額の前に、すべての案が同じ要件を満たす状態になっているかを確認します。必要な機能が追加契約になっていれば、その費用も同じ期間に加えます。書類で要件と見積りをそろえたら、受入試験で提出物や動作を確認できるかも見ます。価格の安さだけで決めると、導入後に必須機能の追加や移行のやり直しが発生しやすくなります。

<figure id="ip-procurement-worked-decision">
<figcaption id="ip-procurement-worked-decision-caption">保存期間が5年という必須要件に対する提案（万円）</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-procurement-worked-decision-caption">
<table>
  <thead><tr><th scope="col">項目</th><th scope="col">提案A</th><th scope="col">提案B</th></tr></thead>
  <tbody>
    <tr><th scope="row">導入費</th><td>25</td><td>35</td></tr>
    <tr><th scope="row">1年当たりの運用費</th><td>10</td><td>9</td></tr>
    <tr><th scope="row">保存要件を満たす追加費</th><td>初年度に16</td><td>基本料金に含む</td></tr>
    <tr><th scope="row">保存期間の確認方法</th><td>追加契約の設定を受入試験で確認</td><td>標準設定を受入試験で確認</td></tr>
  </tbody>
</table>
</div>
</figure>

3年間の比較ではAが25＋10×3＋16＝71万円、Bが35＋9×3＝62万円です。保存に必要な追加費用16万円をAから外すと55万円となり、結論が逆転しますが、その場合は5年の保存という必須条件を満たしていません。要件自体を変更する場合は、依頼側で理由と影響を記録し、全ての案へ同じ変更を適用してから比較し直します。

<section class="guided-lesson" id="ip-procurement-guided-transfer" aria-labelledby="ip-procurement-guided-transfer-title">
<h3 id="ip-procurement-guided-transfer-title">条件を変えて確かめる</h3>
<p id="ip-procurement-guided-transfer-prompt">3年でなく4年の費用を比べます。ほかは同じ条件のとき、安い方の費用は何万円ですか。</p>
<form data-guided-practice data-expected="71" data-guided-hint="双方の年額を4倍します。Aの一回だけの追加費用も忘れずに加えます。" aria-labelledby="ip-procurement-guided-transfer-title" aria-describedby="ip-procurement-guided-transfer-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="ip-procurement-guided-transfer-input">答え（万円）</label> <input id="ip-procurement-guided-transfer-input" name="answer" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>Aは25＋10×4＋16＝81万円です。Bは35＋9×4＝71万円なので、Bが安くなります。</p>
</details>
</section>

<span id="ip-procurement-decision-independent"></span>

### 自分で判断する

提案Cは4年の費用が68万円ですが、受入時に検索はできても、契約終了時に記録を一括して取り出せるかの記述がありません。一括取得が必須の場合、価格比較をどう進めますか。

<details><summary>考え方と答えを確認する</summary><p>一括取得を受入条件に入れ、形式、件数、実施方法を確認します。Cに機能や作業を含む見積りを求め、取得の条件を満たせることを試験した案同士で費用を比較します。必要な費用が不明な状態では68万円から結論を出せません。</p></details>

## まとめ

目的→要件→提案比較→合意→受入れのつながりを保ちます。何をもって完成とするかを、実装前から明確にしましょう。
