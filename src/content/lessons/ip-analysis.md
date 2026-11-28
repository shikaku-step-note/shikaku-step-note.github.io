---
{
  "stableId": "ip-analysis",
  "qualification": "it-passport",
  "title": "業務分析とデータの可視化",
  "description": "業務分析とは、仕事の流れや記録から改善すべき点を見つけることです。問い合わせ対応を例に、パレート図・散布図・特性要因図の使い分けと相関・因果の違いを学びます。",
  "order": 2,
  "minutes": 115,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 1,
  "syllabus": [
    2
  ],
  "objectives": [
    "分析の目的に合う図を選ぶ",
    "相関と因果を区別する"
  ],
  "prerequisite": "直前の「企業活動と組織・PDCA」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "業務分析",
    "業務分析とは",
    "業務フロー",
    "パレート図",
    "散布図",
    "特性要因図",
    "相関"
  ],
  "glossary": [
    {
      "term": "パレート図",
      "definition": "項目を大きい順に並べた棒と累積比率により重点対象を探す図。"
    },
    {
      "term": "散布図",
      "definition": "二つの数量を座標上の点として示し関係を調べる図。"
    },
    {
      "term": "特性要因図",
      "definition": "結果に影響し得る原因の候補を枝分かれで整理する図。"
    },
    {
      "term": "相関",
      "definition": "二つの量が一緒に変化する統計的な関係。因果とは区別する。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "dfd",
      "term": "DFD",
      "definition": "データフロー図（Data Flow Diagram）です。データがどこから入り、どの処理や保存先に渡るかを表します。"
    },
    {
      "id": "pareto-chart",
      "term": "パレート図"
    },
    {
      "id": "scatter-plot",
      "term": "散布図"
    },
    {
      "id": "cause-effect-diagram",
      "term": "特性要因図"
    },
    {
      "id": "abc-analysis",
      "term": "ABC分析",
      "definition": "商品や問題を、売上高や件数への寄与が大きい順に並べ、重点的に見るグループを決める方法です。"
    },
    {
      "id": "correlation",
      "term": "相関"
    },
    {
      "id": "correlation-coefficient",
      "term": "相関係数",
      "definition": "二つの量が直線的にどの向きへ、どの程度一緒に変わるかを示す値です。値の範囲は−1から＋1です。"
    },
    {
      "id": "regression",
      "term": "回帰分析",
      "definition": "観測したデータから、ある量がほかの量とどのように関係するかを式で表す方法です。"
    },
    {
      "id": "entity-resolution",
      "term": "名寄せ",
      "definition": "表記の異なる記録を照合し、同じ人や店舗などを指すものを結び付ける作業です。"
    },
    {
      "id": "metadata",
      "term": "メタデータ",
      "definition": "データを読むための付帯情報です。集計した期間、対象、単位、欠損の扱いなどが当たります。"
    }
  ]
}
---

## 問いを決めてからデータを集める

**業務分析**とは、仕事の流れや実績を調べ、どこで問題が起きているかを見つけることです。たとえば問い合わせ対応が遅いときは、受付から返信までの手順を追い、どの工程で待ち時間が長いかを作業記録で確かめます。改善後も同じ条件で測れば、待ち時間が短くなったか判断できます。

<span id="ip-scope-2-1"></span>

分析は「何を改善したいか」を明確にすることから始まります。インタビューは理由を深く聞く方法、アンケートは同じ問いを広く集める方法です。標本の偏りや質問の誘導があれば、数が多くても結論は不確かです。業務フローは作業と分岐、<a class="lesson-term" data-lesson-term href="#lesson-term-dfd">DFD</a>はデータの流れに着目します。

調査でどの人を選ぶか、測り方の違いをどう見抜くかは、次の[調査設計の章](/qualifications/it-passport/ip-source-bias-decision/)で扱います。


















<!-- ip-upgrade-strategy-start -->

<span id="ip-analysis-upgrade-foundations"></span>

## 集計する前に、比較する問いと測定の単位を定める

業務分析は、仕事の記録から問題や改善の手掛かりを探す活動です。「苦情を減らしたい」という目的があるなら、まず苦情を一件として数える条件を決めます。同じ問い合わせの再連絡を一件ずつ数えるのか、最初の案件へまとめるのかによって、件数の意味が変わるからです。

<span id="ip-scope-2-2"></span>

パレート図は、分類した件数や金額などを大きい順の棒にし、累積した割合を折れ線で表します。多くを占める分類を把握できますが、件数が多い原因が最も重大な損失を生むとは限りません。件数、損失額、対応時間など、何を改善したいかに合う尺度を選びます。

散布図は二つの量の関係を見る図です。右上がりの点の並びが見えても、一方の増加がもう一方の原因だとは、その図だけでは言えません。第三の要因、対象の選び方、時期などを確かめ、必要に応じて比較の条件を整えます。

<figure id="ip-analysis-upgrade-pareto" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="百件の問い合わせの分類" viewBox="0 0 480 290" width="480" height="290" style="max-width:100%;height:auto;color:var(--ink)"><text x="10" y="66" font-size="26" text-anchor="start" fill="currentColor">配送</text><rect x="175" y="42" width="90.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="270.0" y="67" font-size="26" text-anchor="start" fill="currentColor">50件</text><text x="10" y="141" font-size="26" text-anchor="start" fill="currentColor">請求</text><rect x="175" y="117" width="54.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="234.0" y="142" font-size="26" text-anchor="start" fill="currentColor">30件</text><text x="10" y="216" font-size="26" text-anchor="start" fill="currentColor">操作</text><rect x="175" y="192" width="36.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="216.0" y="217" font-size="26" text-anchor="start" fill="currentColor">20件</text><text x="175" y="250" font-size="26" text-anchor="start" fill="currentColor">棒の上限 100件</text></svg><figcaption id="ip-analysis-upgrade-pareto-caption">配送50件と請求30件を合わせると100件の80％です。どの分類を先に扱うかは、改善の目的も含めて考えます。</figcaption></figure>

<span id="ip-analysis-upgrade-case-1"></span>

### 基本例：同じ100件を分類して読む

問い合わせ100件を、配送50件、請求30件、操作20件へ分類しました。件数では配送が半数を占めます。パレート図で大きい順に並べると、配送だけで50％、配送と請求までで80％と読めます。この値は分類した100件についての構成であり、問い合わせをしなかった顧客まで含む不満率ではありません。

<figure id="ip-analysis-upgrade-memo" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>原因別の損失分析票</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-analysis-strategy-doc-memo-caption"><table><caption id="ip-analysis-strategy-doc-memo-caption">原因別の損失分析票</caption><thead><tr><th scope="col">分類</th><th scope="col">件数</th><th scope="col">一件損失</th><th scope="col">合計</th></tr></thead><tbody><tr><th scope="row">配送</th><td>50</td><td>200円</td><td>10,000円</td></tr><tr><th scope="row">請求</th><td>30</td><td>1,000円</td><td>30,000円</td></tr><tr><th scope="row">操作</th><td>20</td><td>100円</td><td>2,000円</td></tr></tbody></table></div></div><figcaption id="ip-analysis-upgrade-memo-caption">件数が大きい分類と、損失額が大きい分類が一致しない例です。</figcaption></figure>

<span id="ip-analysis-upgrade-case-2"></span>

### 標準例：改善する物差しを変える

一件当たりの平均損失を配送200円、請求1,000円、操作100円とする条件では、損失総額は10,000円、30,000円、2,000円です。件数は配送が最大でも、損失額は請求が最大です。改善の目的が金額の損失を減らすことなら、件数だけの順位から結論を出さず、損失額を計算して比較します。

<section class="ip-visual-lab" data-ip-lab id="ip-analysis-visual-lab" aria-labelledby="ip-analysis-visual-lab-title"><h3 id="ip-analysis-visual-lab-title">条件を変えて、見える資料から判断する</h3><p>初めの図と説明を読んだ後、条件を切り替えてください。どの数量・項目・関係が変わり、結論にどう影響するかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を選ぶ</legend><label for="ip-analysis-lab-choice">比較する条件</label><select id="ip-analysis-lab-choice" data-ip-lab-choice><option value="0">件数を比較</option><option value="1">損失額を比較</option><option value="2">配送量の変化も比較</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-label="件数を比較" data-ip-lab-summary="問い合わせの件数では配送が最大です。窓口の処理負荷を見る材料になりますが、損失額まで同じ順位とは言えません。"><h4>件数を比較</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="件数の比較" viewBox="0 0 480 290" width="480" height="290" style="max-width:100%;height:auto;color:var(--ink)"><text x="10" y="66" font-size="26" text-anchor="start" fill="currentColor">配送</text><rect x="175" y="42" width="90.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="270.0" y="67" font-size="26" text-anchor="start" fill="currentColor">50件</text><text x="10" y="141" font-size="26" text-anchor="start" fill="currentColor">請求</text><rect x="175" y="117" width="54.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="234.0" y="142" font-size="26" text-anchor="start" fill="currentColor">30件</text><text x="10" y="216" font-size="26" text-anchor="start" fill="currentColor">操作</text><rect x="175" y="192" width="36.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="216.0" y="217" font-size="26" text-anchor="start" fill="currentColor">20件</text><text x="175" y="250" font-size="26" text-anchor="start" fill="currentColor">棒の上限 100件</text></svg><p>問い合わせの件数では配送が最大です。窓口の処理負荷を見る材料になりますが、損失額まで同じ順位とは言えません。</p></div><div data-ip-lab-state="1" data-ip-lab-label="損失額を比較" data-ip-lab-summary="一件当たり損失を掛けると、請求の損失が30,000円で最大です。改善する尺度によって優先候補が変わります。" hidden><h4>損失額を比較</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="損失額の比較" viewBox="0 0 480 290" width="480" height="290" style="max-width:100%;height:auto;color:var(--ink)"><text x="10" y="66" font-size="26" text-anchor="start" fill="currentColor">配送</text><rect x="175" y="42" width="45.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="225.0" y="67" font-size="26" text-anchor="start" fill="currentColor">10000円</text><text x="10" y="141" font-size="26" text-anchor="start" fill="currentColor">請求</text><rect x="175" y="117" width="135.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="315.0" y="142" font-size="26" text-anchor="start" fill="currentColor">30000円</text><text x="10" y="216" font-size="26" text-anchor="start" fill="currentColor">操作</text><rect x="175" y="192" width="9.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="189.0" y="217" font-size="26" text-anchor="start" fill="currentColor">2000円</text><text x="175" y="250" font-size="26" text-anchor="start" fill="currentColor">棒の上限 40000円</text></svg><p>一件当たり損失を掛けると、請求の損失が30,000円で最大です。改善する尺度によって優先候補が変わります。</p></div><div data-ip-lab-state="2" data-ip-lab-label="配送量の変化も比較" data-ip-lab-summary="問い合わせは50→60件へ増えても、配送件数に対する割合は5→4％へ低下しています。件数と割合を別の事実として読みます。" hidden><h4>配送量の変化も比較</h4><div class="ip-worked-artifact"><p><strong>配送の問い合わせ割合</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-analysis-strategy-doc-state2-caption"><table><caption id="ip-analysis-strategy-doc-state2-caption">配送の問い合わせ割合</caption><thead><tr><th scope="col">期間</th><th scope="col">配送件数</th><th scope="col">問合せ</th><th scope="col">割合</th></tr></thead><tbody><tr><th scope="row">前月</th><td>1,000</td><td>50</td><td>5％</td></tr><tr><th scope="row">当月</th><td>1,500</td><td>60</td><td>4％</td></tr></tbody></table></div></div><p>問い合わせは50→60件へ増えても、配送件数に対する割合は5→4％へ低下しています。件数と割合を別の事実として読みます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>件数を比較</dt><dd>問い合わせの件数では配送が最大です。窓口の処理負荷を見る材料になりますが、損失額まで同じ順位とは言えません。</dd><dt>損失額を比較</dt><dd>一件当たり損失を掛けると、請求の損失が30,000円で最大です。改善する尺度によって優先候補が変わります。</dd><dt>配送量の変化も比較</dt><dd>問い合わせは50→60件へ増えても、配送件数に対する割合は5→4％へ低下しています。件数と割合を別の事実として読みます。</dd></dl></details><p class="ip-lab-note">図の操作は、このページで理解を確かめる練習です。章末のテストとは別で、操作自体は得点に加算しません。</p></section>

<span id="ip-analysis-upgrade-case-3"></span>

### 条件変更例：件数の増加を、取扱量へ戻す

翌月に配送の問い合わせが50件から60件へ増えました。しかし配送件数も1,000件から1,500件へ増えていれば、問い合わせ割合は5％から4％へ下がっています。件数だけでは増加、割合では低下という二つの事実を区別し、業務量と対応負荷の両方から状況を判断します。

<span id="ip-analysis-upgrade-independent"></span>

### 新しい条件で自分で確かめる

返品の苦情はA店15件、B店24件。販売件数はA店300件、B店800件でした。苦情割合が高い店はどちらですか。件数と割合は何を示しますか。

<details><summary>解答と考え方を読む</summary><p>Aは15÷300＝5％、Bは24÷800＝3％なので割合はAが高い一方、対応する件数はBが多くなります。品質改善の比較と、窓口の処理負荷の比較で、見る尺度を使い分けます。</p></details>

<!-- ip-upgrade-strategy-end -->


## 図は目的に合わせて選ぶ

| 調べたいこと               | 向いている表現       | 注意点                               |
| -------------------------- | -------------------- | ------------------------------------ |
| 苦情の多い原因から改善する | <a class="lesson-term" data-lesson-term href="#lesson-term-pareto-chart">パレート図</a>・<a class="lesson-term" data-lesson-term href="#lesson-term-abc-analysis">ABC分析</a>  | 件数と影響の大きさは同じとは限らない |
| 原因の候補を整理する       | <a class="lesson-term" data-lesson-term href="#lesson-term-cause-effect-diagram">特性要因図</a>           | 図に書いただけでは因果は証明されない |
| 二つの数量の関係を見る     | <a class="lesson-term" data-lesson-term href="#lesson-term-scatter-plot">散布図</a>               | 第三の要因も調べる                   |
| 時間に沿った変化を見る     | 折れ線グラフ・管理図 | 管理限界と仕様の許容値を混同しない   |
| 作業の依存関係を整理する   | PERT図               | 合計期間は全作業の単純合計ではない   |

<span id="ip-analysis-source-reasoning"></span>

## 数が多い原因と、損失が大きい原因を比べる

パレート図の棒にする値は、調べたい目的で決まります。件数を並べれば頻繁に起きる問題が、損失額を並べれば金額への影響が大きい問題が見えます。問い合わせの分類から、次の記録が得られたとします。各種類の一件当たり損失は、この練習の見積りです。

<figure id="ip-analysis-source-table">
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-analysis-source-caption">
<table>
<caption id="ip-analysis-source-caption">数が多い原因と、損失が大きい原因を比べる</caption>
<thead><tr><th scope="col">分類</th><th scope="col">件数と一件の損失</th><th scope="col">合計損失</th></tr></thead>
<tbody>
<tr><th scope="row">案内の遅れ</th><td>40件 × 500円</td><td>20,000円</td></tr>
<tr><th scope="row">品物の破損</th><td>10件 × 5,000円</td><td>50,000円</td></tr>
<tr><th scope="row">宛先の誤り</th><td>25件 × 800円</td><td>20,000円</td></tr>
</tbody>
</table>
</div>
<figcaption>元の記録と判断の根拠を、同じ行で照合します。</figcaption>
</figure>

件数で並べると、案内の遅れ、宛先の誤り、破損の順です。40件の案内遅れは全75件の約53.3％を占めます。一方、損失額を並べると破損が先頭で、全90,000円の約55.6％です。同じデータでも、何を減らすかにより重点対象が変わります。

ただし、この表から「破損対策が最も有利」とまでは決められません。対策で減る割合と実施費用がまだないからです。現状の損失が大きい項目を候補にし、その原因を特性要因図などで整理した後、効果を試行で確かめます。原因の候補と、検証によって分かった原因を混ぜないことも大切です。

<span id="ip-analysis-source-practice"></span>

### 別の条件で判断する

案内遅れは半分、破損は2割を減らせる見込みで、どちらも月額8,000円かかるとします。金額だけで比べた、費用を差し引いた効果はそれぞれ何円でしょうか。

<details>
<summary>考え方と答えを確かめる</summary>
<p>案内遅れは20,000×0.5−8,000＝2,000円、破損も50,000×0.2−8,000＝2,000円です。件数や元の損失の順位だけでは、対策後の効果の順位は決まりません。</p>
</details>

## 例：苦情100件を分類する

配送遅れ50件、破損30件、案内不足20件なら、件数の累積は50%、80%、100%です。件数を減らす目的なら配送遅れから調べる根拠になります。ただし破損の損失が特に大きい場合、金額での優先度は変わります。ABC分析の区切りは運用上決めるもので、常に特定の割合に固定されません。

## 相関をそのまま原因にしない

気温が高い日に飲料売上と熱中症搬送がともに増えても、飲料の販売が搬送の原因とはいえません。<a class="lesson-term" data-lesson-term href="#lesson-term-correlation-coefficient">相関係数</a>は直線的な関係の強さを表し、因果を保証しません。<a class="lesson-term" data-lesson-term href="#lesson-term-regression">回帰分析</a>は関係を式で近似しますが、観測範囲外への予測や、収集方法が変わったデータには注意が必要です。ORは数理的な意思決定、IEは作業や工程の改善に役立つ考え方です。

## ケース：問い合わせの増加をデータから調べる

ある通販店では「配送の問い合わせが多い」と感じています。増えた理由を探す前に、何を一件と数えるかを決めます。お客様が同じ注文についてメールと電話で連絡したとき、窓口の負荷を調べるなら二件、困っている注文の割合を調べるなら一注文として数えるのが自然です。どちらの集計も正しくなり得ますが、問いが違うので結果を混ぜないようにします。

担当者から実際の手順を聞くときは、同じ質問で担当間を比べる構造化インタビューと、追加質問で事情を聞く半構造化インタビューを使い分けます。実際の処理を観察するフィールドワークでは、手順書にはない転記や待ち時間を見つけられます。業務フローで「誰がどの順番で何をするか」を示し、DFDでは「どのデータがどの処理や保存先に渡るか」を示します。作業順序と情報の行き先は別の問いです。

### 集計の前に、データをそろえる

問い合わせログに注文番号がない行は、注文番号が0の行とは違います。欠損を0に置き換えると、存在しない注文を作るおそれがあります。注文単位の分析では結び付けられない行を別に数え、窓口単位の件数には含める、という扱いが考えられます。除外した理由と件数を記録しておけば、集計の違いを説明できます。

日付の形式や店舗名の表記もそろえます。「本店」と「本 店」が同じ店舗かは、文字の似方だけでは判断できません。店舗コードや住所などの根拠で<a class="lesson-term" data-lesson-term href="#lesson-term-entity-resolution">名寄せ</a>を行います。CSVを作るなら一行一記録、列ごとに意味と単位を固定し、注釈は別に記録します。ログの記録仕様、集計期間、欠損の定義は、値を読むための<a class="lesson-term" data-lesson-term href="#lesson-term-metadata">メタデータ</a>です。

### パレート図で調べる順番を決める

架空の問い合わせ150件を、配送の遅れ60件、商品違い45件、案内不足30件、その他15件に分けました。棒を件数の多い順に並べ、累積割合を重ねます。最初の分類は60÷150＝40％、上位二つは105÷150＝70％、上位三つは135÷150＝90％です。「原因を二種類だけ調べられる」という制約なら、件数の多い二つで全体の七割を観察できます。

<figure id="ip-analysis-existing-visual"><svg viewBox="0 0 360 155" width="360" height="155" role="img" aria-label="問い合わせ150件のパレート図。配送60件、商品違い45件、案内不足30件、その他15件。累積は40、70、90、100パーセント。" style="max-width:100%;height:auto">
<g fill="currentColor" fill-opacity=".22"><rect x="42" y="43" width="40" height="72"/><rect x="118" y="61" width="40" height="54"/><rect x="194" y="79" width="40" height="36"/><rect x="270" y="97" width="40" height="18"/></g>
<path d="M34 22V115H323" fill="none" stroke="currentColor"/><path d="M62 79L138 52L214 34L290 25" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 2"/>
<g fill="currentColor" text-anchor="middle" font-size="12"><text x="62" y="132">配送</text><text x="138" y="132">商品</text><text x="214" y="132">案内</text><text x="290" y="132">その他</text><text x="62" y="72">40%</text><text x="138" y="46">70%</text><text x="214" y="28">90%</text><text x="290" y="19">100%</text><text x="62" y="109">60</text><text x="138" y="109">45</text><text x="214" y="109">30</text><text x="290" y="109">15</text></g></svg><figcaption>架空の問い合わせ。棒内の数値は件数、破線のラベルは累積割合です。</figcaption></figure>

棒の高さが示す件数と、線が示す累積割合は単位が違います。線が70％を通る位置で、二番目の分類だけが70％だと読まないでください。件数の多い問題と、一件当たりの影響が大きい問題も区別します。たとえば返品の件数が少なくても、一件の交換費用が大きければ、金額で描き直した順位は変わり得ます。

### 見せ方と比較条件を疑う

売上が100から105に増えたとき、棒グラフの縦軸が95から始まると、見えている棒は5と10になり、実際より差が大きく見えます。棒の長さで量を比較する図では、基準と目盛りを確かめます。時系列の変化を見る折れ線では軸を拡大することもありますが、範囲を明示し、変化を誇張しないことが大切です。分布の形を見るならヒストグラム、ばらつきや中央値を比較するなら箱ひげ図、二つの数量の関係を見るなら散布図が候補です。

売上と配送相談件数がともに増えていても、一注文当たりの相談率は下がっているかもしれません。前月が1,000注文で60件、今月が2,000注文で80件なら、件数は増えていますが割合は6％から4％です。比較する母集団、分母、期間をそろえてから結論を出します。アンケートも、苦情を送った人だけに聞いた結果から、購入者全体の満足度を直接推定できません。

### 数理モデルは条件を明示して使う

一日に箱詰めに使える時間は60分、標準品は一件3分、特注品は一件8分とします。特注品を3件受けると24分使うので、残り36分では標準品を12件まで処理できます。このように、作業時間の制約と目的を数式で表し、複数案を比較するのがORの使い方です。実際に標準品が3分かは観察で調べ、台車の移動などを減らして工程を改善するならIEの視点が役立ちます。モデルが正しく計算できても、作業時間の前提が誤っていれば結論は変わります。

### 原因候補を分け、次に確かめることを決める

「遅配」を結果として特性要因図を描くと、住所の不備、倉庫の混雑、荷物の引渡し時刻など、原因の候補を整理できます。図が示すのは仮説です。たとえば曜日ごとに出荷量と遅配率を比べ、混雑の大きい日ほど遅れやすいかを調べます。曜日が集荷回数と出荷量の両方に影響している可能性もあるので、<a class="lesson-term" data-lesson-term href="#lesson-term-correlation">相関</a>を原因と断定しません。意見を集める段階と、親和図などで似た意見をまとめる段階を分けると、初めから特定の原因に議論が偏ることを抑えられます。

### 自分で考える

全200件の障害で上位三分類が75件、55件、30件なら、累積は37.5％、65％、80％です。累積70％以上を見るには三分類が必要です。ただし30件の分類を含めるかどうかは、影響や調査コストも見て判断します。

<span id="depth-analysis"></span>

## ばらつき、標本の偏り、改善効果を切り分ける

### 管理限界を越えたとき、製品の合否と工程の異常を分ける

飲料を詰める工場では、2時間ごとに抜き取った小グループの平均を管理図に記録します。過去の安定時に基づく中心線は500 mL、上方管理限界は502 mL、下方管理限界は498 mLとします。図の5回目は503 mLです。過去と同じばらつきでは起きにくい変化なので、機械調整や測定器の変更を調べます。個々の製品の仕様が495〜505 mLでも、工程に変化が起きた可能性は残ります。抜き取り平均の管理限界と、製品一個に適用する仕様を入れ替えると、答えを誤ります。

<figure id="ip-analysis-figure-2"><svg viewBox="0 0 422 190" width="422" height="190" style="max-width:100%;height:auto" role="img" aria-label="1から5回の平均は500、501、499、500、503ミリリットル。5回目だけ上方管理限界502を越える"><g fill="currentColor" font-size="13"><text x="6" y="47">502</text><text x="6" y="87">500</text><text x="6" y="127">498</text><text x="24" y="18">mL</text><text x="310" y="47">上方管理限界</text><text x="310" y="87">中心線</text><text x="310" y="127">下方管理限界</text><text x="64" y="155">1</text><text x="118" y="155">2</text><text x="172" y="155">3</text><text x="226" y="155">4</text><text x="280" y="155">5</text><text x="160" y="180">抜取の回</text></g><path d="M36 42h270m-270 40h270m-270 40h270" stroke="currentColor" stroke-dasharray="4 4" opacity=".65"/><path d="M68 82L122 62L176 102L230 82L284 22" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor"><circle cx="68" cy="82" r="4"/><circle cx="122" cy="62" r="4"/><circle cx="176" cy="102" r="4"/><circle cx="230" cy="82" r="4"/><circle cx="284" cy="22" r="6"/></g></svg><figcaption>抜取の平均を時系列で見る管理図。5回目の平均が過去の工程変動から設定した上方管理限界を超えています。</figcaption></figure>

調査では原料切替時刻と機械の設定を確認します。限界内でも同じ側に連続して偏るなど、ランダムな変動として説明しにくい並びは調べる価値があります。管理図は「いつ工程の変化を調べるか」に向きます。どの量の製品が最も多いかを一時点で知りたいなら、測定値を区間に分けて頻度を数えるヒストグラムを使います。

### 前後比較と比較実験では、答えられる問いが違う

申請フォームを変更したところ、完了率が60％から66％に上がりました。変更前は新規の利用者が中心で、変更後は再申請の利用者が中心なら、増加は画面の改善と経験者の割合の両方から生じ得ます。新旧の画面を同じ期間に出し、対象となる申請者を無作為に割り当てれば、曜日や経験の違いが一方に偏りにくくなります。母集団全体を調査する必要はありませんが、実験参加者が特定部署だけなら、結果を全利用者にそのまま当てはめるのは難しくなります。

比較結果に見える差が、仮に効果がなかったときにも標本の偶然から起こり得るかを考えるのが検定の発想です。帰無仮説を『完了率に差がない』と置くなら、得られた差の大きさを偶然のばらつきと照らします。有意差を見つけられなかった場合、同じ効果であることが証明されたわけではありません。観測数が少ないと差を捉えにくくなります。一方、大きな標本でごく小さい差が検出されたときは、実務上の改善に見合うかを別に判断します。

<span id="hypothesis-experiment"></span>

### 手で確かめる検定の考え方

二つの受付画面を、同じ時期の利用者8人で試したとします。無作為に4人ずつ割り当て、旧画面では1人、新画面では4人が完了しました。差は4÷4−1÷4＝75ポイントです。人数が少ないので、差が大きいという印象だけで結論を出しません。

画面の割当てが誰の完了結果も変えないと仮定し、完了した5人と未完了の3人のうち、誰が新画面の4人になるかを考えます。割当ては全部で70通りです。新画面の4人が全員完了者となる選び方は、完了者5人から1人を外す5通りです。結果として、仮定の下でもこれほど新画面に有利な結果が5÷70、約7.1％の割合で起こります。ここでは、あらかじめ「新画面のほうが高い方向」だけを見ると決めています。逆方向も同時に調べる設定なら、どの結果を数えるかが変わります。

判定の基準を事前に5％と定めていたなら、7.1％はその基準を下回りません。「画面に効果がなかった」と証明したことにはならないので、より大きな標本で追試したり、入力のどこで中断したかを観察したりします。7.1％は仮定の下でこのような結果が起こる割合であり、「画面に効果がない確率」ではありません。

<span id="process-variation-case"></span>

### 件数の違う工程を比較する

異なる出荷拠点を比べます。A拠点では1,000件中20件、B拠点では100件中8件で誤配送がありました。件数だけを見るとAが多く、割合ではAが2％、Bが8％です。全社で誤配送件数を減らしたいなら拠点の規模も含めて考えます。作業の手順に不具合が多い拠点を探すなら、同じ定義で求めた率を使い、商品構成などの条件も確認します。両拠点を合わせた率は28÷1,100で約2.5％です。2％と8％の平均の5％ではありません。

ある日、A拠点の誤配送が100件中1件、翌日は10件中1件でした。同じ1件でも率は1％と10％です。少ない出荷数では、1件増えるだけで率が大きく動きます。管理図を作るときは、工程を同じ条件で比較できる測定方法を選びます。例えば不良の割合を追う管理図では、調べた個数に応じて管理限界を考えます。別の拠点や測定方法を混ぜた値から限界を引くと、工程が変わったのか、比較の仕方が変わったのかを区別しにくくなります。

目標が「誤配送率を3％以下にする」なら、3％は改善目標です。過去のばらつきから決める上方管理限界とは目的が違います。管理限界の内側で誤配送率4％前後が続けば、工程は安定していても目標に届いていません。逆に、平時の率が1％前後で、限界を超える2.8％が一度観測された場合、3％の目標を満たしたという理由で調査を省くべきとは言えません。工程が落ち着いているかと、仕事が目標に届いているかを順番に判定します。

出題範囲の参照：[IPA ITパスポート試験シラバス Ver.6.5（本文5〜7ページ）](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)。

<span id="textbook-analysis"></span>

## 調査の対象を決め、データの偏りを見つける

全店舗の受付時間を短くしたいとします。電話利用者の不満を知りたいのに、アンケートをWeb申込者だけに配れば電話利用者が調査に入りません。まず調べたい集団と観測単位を決めます。利用者ごとの満足を調べる場合は同じ人の複数回答に注意し、受付1件ごとの所要時間を調べる場合は、同じ人の複数件も件数として扱えます。

### 例題：全体の割合を計算する

平日の苦情率は100件中4件で4％、休日は20件中3件で15％でした。全期間の苦情率は（4＋3）÷（100＋20）×100≒5.83％です。4％と15％を単純平均すると9.5％になり、件数が少ない休日と件数が多い平日を同じ重みで扱ってしまいます。ただし、曜日別の原因を調べるときは合計値だけにせず、休日の件数と率を別に示します。

分析を始めるときは、受付から完了までの工程を図にして、時間の記録箇所を決めます。受付時刻、審査開始、審査完了を区別すれば、待ち時間は「審査開始－受付」、作業時間は「審査完了－審査開始」です。記録時刻のない行は件数と理由を残します。休日だけ記録が欠ける場合は、欠測した行を消すだけでは比較の偏りが残ります。

**よくある誤り。** 管理図の上下限を顧客との約束と読み替えると、工程が安定していても品質目標を満たさない場合を見落とします。管理限界と仕様値は別々に確認します。

| 時間帯 | 苦情件数 | 受付件数 | 苦情率 |
| --- | ---: | ---: | ---: |
| 平日 | 4 | 100 | 4％ |
| 休日 | 3 | 20 | 15％ |
| 全期間 | 7 | 120 | 約5.83％ |

<span id="textbook-analysis-transfer"></span>

### 割合と工程図を合わせて調べる

改善前は全体の差戻しが30件、改善後は28件でした。件数が減っていても、受付が600件から400件に減っていれば率は5％から7％へ悪化しています。次に受付、書類の分類、審査、通知を図にして、どの工程の差戻しが増えたかを調べます。時間帯や店舗ごとの構成が変わるなら、比較対象をそろえて計算します。毎回の標本数が同じか、割合を用いるのか平均値を用いるのかによって管理図の選び方も変わります。

<figure id="ip-analysis-figure-3"><svg viewBox="0 0 328 160" width="328" height="160" style="max-width:100%;height:auto" role="img" aria-label="差戻し率は改善前5パーセント、改善後7パーセント。差戻し件数は30件から28件に減った。"><g fill="none" stroke="currentColor"><path d="M44 10v111h262"/><path d="M44 23h262m-262 49h262" stroke-dasharray="4 3" opacity=".5"/></g><g fill="currentColor" fill-opacity=".25" stroke="currentColor"><rect x="91" y="60" width="50" height="61"/><rect x="207" y="35" width="50" height="86"/></g><g fill="currentColor" font-size="13"><text x="12" y="28">8％</text><text x="12" y="76">4％</text><text x="14" y="125">0</text><text x="105" y="53">5％</text><text x="220" y="28">7％</text><text x="92" y="144">改善前</text><text x="207" y="144">改善後</text></g></svg><figcaption>件数が30件から28件に減っても、分母を使って比較すると差戻し率は上がっています。</figcaption></figure>

<span id="ip-analysis-decision-section"></span>

## 割合の変化を、各種類の変化と構成の変化に分ける

前後の集計で全体の率が変わったら、まず測定期間、分母、欠測の扱いをそろえます。条件をそろえても、全体に占める仕事の種類が変わると、各種類の率が動いた向きと全体の率が動いた向きが異なる場合があります。種類ごとの率を求めた後、同じ種類構成にそろえた集計を補助的に行うと、現場の改善と仕事構成の変化を区別できます。実際の全体の率は負荷の把握に、同じ構成での率は前後比較に使うので、資料には両方の意味を明記します。

<figure id="ip-analysis-worked-decision">
<figcaption id="ip-analysis-worked-decision-caption">処理した注文と誤りの数</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-analysis-worked-decision-caption">
<table>
  <thead><tr><th scope="col">注文の種類</th><th scope="col">前月</th><th scope="col">今月</th></tr></thead>
  <tbody>
    <tr><th scope="row">通常</th><td>300件のうち6件</td><td>100件のうち1件</td></tr>
    <tr><th scope="row">特注</th><td>100件のうち10件</td><td>300件のうち24件</td></tr>
    <tr><th scope="row">全体</th><td>400件のうち16件</td><td>400件のうち25件</td></tr>
  </tbody>
</table>
</div>
</figure>

通常注文は2％から1％、特注は10％から8％に下がっています。一方、全体は4％から6.25％に上昇しました。率の高い特注が4分の1から4分の3へ増えたためです。前月と同じ構成にそろえると、今月の率は通常1％×0.75＋特注8％×0.25＝2.75％。前月の4％より低くなります。ただし、この計算だけで施策による改善と断定するには、担当や設備など他の条件が変わっていないかの確認が残ります。

<section class="guided-lesson" id="ip-analysis-guided-transfer" aria-labelledby="ip-analysis-guided-transfer-title">
<h3 id="ip-analysis-guided-transfer-title">条件を変えて確かめる</h3>
<p id="ip-analysis-guided-transfer-prompt">今月の通常1％、特注8％が続くとします。通常と特注が同じ件数なら、率はどれですか。</p>
<form data-guided-practice data-expected="2" data-guided-hint="今回は二種類の件数が同じです。前月や今月の実際の件数で重みを付けません。" aria-labelledby="ip-analysis-guided-transfer-title" aria-describedby="ip-analysis-guided-transfer-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="ip-analysis-guided-transfer-1"><input type="radio" id="ip-analysis-guided-transfer-1" name="answer" value="1"> 2.75％</label><br>
<label for="ip-analysis-guided-transfer-2"><input type="radio" id="ip-analysis-guided-transfer-2" name="answer" value="2"> 4.5％</label><br>
<label for="ip-analysis-guided-transfer-3"><input type="radio" id="ip-analysis-guided-transfer-3" name="answer" value="3"> 6.25％</label><br>
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>1％と8％を半分ずつ加えるので4.5％です。2.75％は前月の構成、6.25％は今月の実績の構成で計算した値です。</p>
</details>
</section>

<span id="ip-analysis-decision-independent"></span>

### 自分で判断する

A窓口は受付100件中5件の苦情、B窓口は受付200件中6件の苦情でした。Bの受付件数に取下げになった70件が含まれ、Aの受付件数では同じ扱いの件を初めから除いています。どちらの数字を直し、何を比較すべきでしょうか。

<details><summary>考え方と答えを確認する</summary><p>両窓口の分母を取下げを除いた対象に合わせます。取下げ案件の苦情が分子に含まれないと確認できれば、Bの率は6÷130≒4.62％、Aは5％です。苦情が取下げ案件にもあるなら、分子を先に照合してから計算します。集計対象が違うままの6÷200は揃えた比較に使えません。</p></details>










<!-- ip-strategy-scope-bridge-start -->

<span id="ip-analysis-scope-bridge"></span>

## 集めた値を、そのまま分析へ入れる前に整える

<span id="ip-scope-2-3"></span>

データの前処理は、分析へ使えるように表記や構造、欠けや異常などを整理する作業です。たとえば同じ顧客が氏名の表記違いで二件登録されていれば、人数を数えたときに重複します。名寄せでは、どの情報から同じ対象だと判断するかを決め、別人を誤って一人へまとめないように確認します。

基本例では、店舗の販売数が「0」と記録された日と、集計できず空欄となった日を分けます。0は販売がなかったという測定結果ですが、空欄は分からない状態かもしれません。どちらも0として平均すると、未集計の日を販売なしとみなし、平均を低くすることがあります。欠損の意味と処理方法を確認し、処理した内容を残します。

機械判読可能なデータは、コンピュータで項目や値を読み取りやすい形のデータです。標準例として、同じ表の金額欄へ数値、円の文字、注記が混在している場合と、金額・単位・注記を別項目へ分けた場合を比べます。人の見た目だけを整えるより、項目の意味と形式をそろえる方が、集計や交換の誤りを見つけやすくなります。

量的データは、数量や測定値などの量を表します。質的データは、商品区分や回答の種類などを表します。番号のように数字で書かれていても、商品コードを足した平均には通常意味がありません。見た目が数字かどうかでなく、その値が量なのか分類や識別なのかを確かめてから、使う分析方法を選びます。

条件変更の例として、周囲の値から大きく離れた観測がある場合を考えます。入力ミスかもしれませんが、実際に起きた重要な事象かもしれません。外れ値だから自動的に削除するのではなく、発生現場や単位、記録方法を確認し、何を知りたい分析かに合わせて扱います。

<span id="ip-scope-2-5"></span>

問題の案を出す段階では、ブレーンストーミングのように判断を急がず意見を出す方法があります。出た意見を意味の近いまとまりへ整理する親和図法なども利用できます。ただし、案が多いことと、原因が証明されたことは違います。新しい練習として、顧客の年齢が一件だけ300歳だったらどうしますか。まず入力元や単位、記録の誤りを確認し、修正や除外の根拠を残します。都合のよい結果を作るために値を変えてはいけません。

<!-- ip-strategy-scope-bridge-end -->


## まとめ

図を描く前に問いと単位を決め、結果を見た後に別の説明がないか確認します。
