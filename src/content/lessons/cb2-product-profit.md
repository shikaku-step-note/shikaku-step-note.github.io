---
{
  "stableId": "cb2-product-profit",
  "qualification": "cost-beginner",
  "title": "製品別利益の計算｜配賦と営業利益の逆算",
  "description": "製品ごとの売上、売上原価、販管費を集計します。配賦基準で利益が変わる理由と、営業利益から売上原価・在庫を逆算する方法を学びます。",
  "order": 18,
  "minutes": 119,
  "sample": false,
  "unit": 3,
  "subject": "cost",
  "syllabus": [
    3
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材。2026年度・2027年度とも範囲変更なし。",
  "updated": "2026-12-02",
  "objectives": [
    "二製品の直接費・配賦費から製造原価と単位原価を組み立てる",
    "数量と在庫条件を使い、製品別の売上原価・売上総利益・営業利益を計算する",
    "配賦基準と直接把握できる費用を区別し、全体との一致と利益比較の条件を説明する"
  ],
  "prerequisite": "直課と配賦、仕掛品・製品の原価の流れ、売上総利益と営業利益を求める課を終えてください。",
  "keywords": [
    "製品別損益",
    "原価明細",
    "共通販管費",
    "配賦基準",
    "製品別営業利益",
    "検算",
    "製品別利益の計算"
  ],
  "glossary": [
    {
      "term": "原価明細",
      "definition": "材料費・労務費・経費など、原価を構成する項目の内訳を示す表。"
    },
    {
      "term": "製品別損益",
      "definition": "製品ごとの売上高と対応する費用を集計して求める利益または損失。"
    },
    {
      "term": "共通販管費",
      "definition": "複数の製品やサービスの販売・管理に共通して発生し、対象別に直接把握していない費用。"
    },
    {
      "term": "売上高比による配賦",
      "definition": "共通費を各対象の売上高が合計売上高に占める割合で分ける方法。"
    },
    {
      "term": "配賦前利益",
      "definition": "対象別に直接把握した費用等を引いた後、指定した共通費を配る前の利益。何を控除したかの確認が必要。"
    },
    {
      "term": "製品別営業利益",
      "definition": "製品別売上総利益から、その製品の販売費及び一般管理費を差し引いた利益。"
    },
    {
      "term": "行列の検算",
      "definition": "対象別の縦合計と費目別の横合計など、異なる方向から集計して同じ全体額になるかを確かめること。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "product-profit",
      "term": "製品別営業利益",
      "definition": "製品ごとの売上総利益から、その製品に対応する販管費を差し引いた金額。"
    },
    {
      "id": "shared-sga",
      "term": "共通販管費",
      "definition": "複数の製品の販売・管理にかかり、一つの製品へ直接結び付けられない費用。"
    },
    {
      "id": "revenue-share",
      "term": "売上高比",
      "definition": "製品売上が合計売上に占める割合。問題に指定があれば配賦の基準に使います。"
    }
  ]
}
---

<span id="first-reading"></span>

<a class="lesson-term" data-lesson-term href="#lesson-term-product-profit">製品別営業利益</a>を求めるには、製品ごとの売上高と、その製品に対応する原価や販売・管理費を集めます。材料の払出額や担当者の作業時間から製品を特定できれば、その製品に直接集められます。複数製品のために使った製造費については、問題が指定する割合で配賦します。売れた品の分は売上原価、残った品の分は在庫となるので、製品原価を集め終えたら完成数と販売数を確かめます。

販売・管理の費用も、特定の製品に対応する額を先に集めます。残った<a class="lesson-term" data-lesson-term href="#lesson-term-shared-sga">共通販管費</a>を<a class="lesson-term" data-lesson-term href="#lesson-term-revenue-share">売上高比</a>で配賦するなら、製品別の売上高が全体の何割かを計算し、その割合で負担させます。配った販管費はこの章の条件では当月に全額を差し引きます。原価の一部が在庫に残る製造費との違いにも注意しましょう。

<span id="objective-1"></span>

## 直接把握できる原価と、基準で分ける原価を集める

製品別の材料や作業時間は、その製品へ直接集めます。一方、共通の製造間接費には、全体を分けるための基準が必要です。資料に基準や率が指定されていれば、その条件を使います。販売数が書いてあるからといって、作業時間の代わりに使うことはできません。

<span id="worked-1"></span>

### 例題1：製造原価から製品別利益までつなぐ

月初の仕掛品と製品はなく、当月製造したA200個、B100個はすべて完成しました。それぞれの製品の単位原価は均一です。直接費の資料と、製造間接費の配賦条件は次のとおりです。

<figure id="unit3-product-profit-model">
<figcaption id="unit3-product-profit-model-caption">製品別の売上から営業利益までの集計行</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit3-product-profit-model-caption">

| 製品 | 直接材料費 | 作業時間 | 賃率 | 直接経費 |
| --- | ---: | ---: | ---: | ---: |
| A | 72,000円 | 60時間 | 1,000円/時間 | 8,000円 |
| B | 48,000円 | 40時間 | 1,000円/時間 | 12,000円 |

</div>
</figure>

製造間接費60,000円を直接作業時間で配賦します。作業時間合計は100時間なので、率は60,000÷100＝600円/時間です。Aへ36,000円、Bへ24,000円を配ります。労務費を計算する1,000円/時間と、間接費を配る600円/時間は違う率です。

Aの原価は材料72,000＋労務60,000＋直接経費8,000＋配賦36,000＝176,000円です。Bは48,000＋40,000＋12,000＋24,000＝124,000円です。原価全体300,000円は、材料合計120,000＋労務100,000＋直接経費20,000＋間接費60,000円からも求められます。

単位原価はAが176,000÷200＝880円/個、Bが124,000÷100＝1,240円/個です。Bの方が製造原価総額は少なくても、1個当たりの原価は高いと分かります。販売価格や販売数を見る前に、総額と単位額を区別して書いておきます。

<span id="objective-2"></span>

## 完成数量と販売数量の差を在庫へ残す

同じ例題で、Aを150個、1個1,400円で販売し、Bを80個、1個2,000円で販売しました。ほかの製品増減はありません。売上高は販売数へ売価を掛けます。一方、売上原価と在庫原価では、販売数・残数へ先ほどの単位原価を掛けます。

Aは売上150×1,400＝210,000円、売上原価150×880＝132,000円、月末在庫50×880＝44,000円です。Bは売上80×2,000＝160,000円、売上原価80×1,240＝99,200円、月末在庫20×1,240＝24,800円です。

| 損益・在庫 | A | B | 合計 |
| --- | ---: | ---: | ---: |
| 売上高 | 210,000円 | 160,000円 | 370,000円 |
| 売上原価 | 132,000円 | 99,200円 | 231,200円 |
| 売上総利益 | 78,000円 | 60,800円 | 138,800円 |
| 月末製品原価 | 44,000円 | 24,800円 | 68,800円 |

原価の検算は、売上原価231,200＋在庫68,800＝製造原価300,000円です。利益の表へ製造原価300,000円を全額入れると、残った70個の原価も費用にしてしまいます。原価明細の合計と売上原価の合計は、在庫があると通常そのまま一致しません。

### 共通販管費を指定された売上高比で分ける

当月の販管費は共通の37,000円だけで、AとBの売上高比で配ると指示されています。売上比は210,000：160,000、つまり21：16です。Aは37,000×21÷37＝21,000円、Bは16,000円を負担します。

営業利益はAが78,000−21,000＝57,000円、Bが60,800−16,000＝44,800円です。合計101,800円は、全体の売上総利益138,800−共通販管費37,000円とも一致します。

製造間接費は作業時間比60：40、共通販管費は売上比21：16で配っています。二つの共通費に同じ比率を使うとは限りません。資料の指示を費用ごとに分け、配賦額の横に基準を添えておくと、条件を取り違えにくくなります。

<span id="objective-3"></span>

## 配賦後の製品別利益は、基準の影響も受ける

共通費を配る基準が変われば、対象別の負担額は変わります。ただし共通費総額が同じで、全部を配り切っていれば、全体利益は変わりません。製品の利益を比較する際は、原価の変化なのか、負担の分け方の変化なのかを区別する必要があります。

<span id="worked-2"></span>

### 例題2：共通販管費の基準だけを変えて比べる

例題1の売上総利益と販管費総額をそのまま使い、共通販管費37,000円を作業時間比60：40で分ける別条件を考えます。売上高比の場合とは基準が異なる条件を比較します。

計算する前に、配賦額が増える製品の利益はその増加分だけ減る、と予想してみてください。計算結果の増減が反対なら、費用を引く符号を確かめます。

Aの負担は37,000×60÷100＝22,200円、Bは14,800円です。営業利益はA55,800円、B46,000円で、合計101,800円は変わりません。売上高比の場合と比べて、Aの負担は1,200円増え、Bは1,200円減っています。

| 共通販管費の基準 | Aの営業利益 | Bの営業利益 | 全体 |
| --- | ---: | ---: | ---: |
| 売上高比 | 57,000円 | 44,800円 | 101,800円 |
| 作業時間比 | 55,800円 | 46,000円 | 101,800円 |

製品Bの利益が1,200円増えた理由は、売価や材料費を改善したからではありません。共通費を負担する割合が変わったためです。どちらの基準が問題で指定されているかを読み、比較表を使っているときは前提の違いを明記します。計算しやすい方を任意に選びません。

### 製品に直接結び付く販管費を先に集める

ある製品専用の広告や販売手数料など、対象が分かる販管費は、その製品へ直接集計できます。共通費の配賦対象に混ぜると、別の製品へその費用を負担させてしまいます。資料に直接費と共通費の両方があれば、直接集計した後で残る共通部分を配ります。

たとえばAの売上総利益60,000円、B30,000円、各製品に直接分かる販管費がA12,000円、B4,000円です。共通販管費30,000円を指定の比2：1で配るなら、配賦前利益はA48,000円、B26,000円、共通費の負担は20,000円と10,000円です。営業利益はA28,000円、B16,000円、合計44,000円となります。

全体でも売上総利益90,000−直接販管費16,000−共通費30,000＝44,000円です。直接販管費16,000円を共通費30,000円へさらに足して配ると、各製品と全体の利益が過小になります。どの費用をすでに引いたかを、表の行で確認しましょう。

<span id="worked-3"></span>

### 例題3：配賦後赤字という結果をどう読むか

Aの売上総利益70,000円、B25,000円、各製品に直接対応する販管費はA15,000円、B10,000円です。共通販管費60,000円を、指定された保管場所の面積比A：B＝1：2で配ります。

配賦前利益はA55,000円、B15,000円です。共通費の配賦額はA20,000円、B40,000円なので、配賦後の営業利益はA35,000円、B−25,000円、全体10,000円になります。Bの配賦後の数字だけを見ると赤字ですが、Bは共通費を配る前には15,000円を残しています。

ここで、もしBをやめても共通費60,000円が全額残り、Aの売上と費用は変わらず、Bの直接販管費10,000円だけを節約できる、と条件を置きます。Bをやめた後の全体利益は70,000−15,000−60,000＝−5,000円です。もとの10,000円から15,000円減ります。失うBの売上総利益25,000円が、節約できる10,000円を上回るためです。

この条件付きの例は、配賦後利益の意味を確かめるためのものです。実際に事業の継続可否を判断するには、費用が減る条件や他製品への影響などを調べる必要があります。それらを確認せずに、赤字製品をやめれば全体も25,000円改善すると決めつけないでください。

<!-- cb-upgrade-unit34:start -->

共通費の合計が正しいことと、各製品へ指定どおりに負担させたことは、別々に確かめます。売上高比で配る指示を読むときは、製造間接費に使った作業時間の比を持ち込まないようにします。

<figure id="cb2-product-profit-sga-order" data-cb-visual-type="artifact"><svg viewBox="0 0 440 361" role="img" aria-labelledby="cb2-product-profit-sga-order-title cb2-product-profit-sga-order-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-product-profit-sga-order-title">共通管理費の配賦指示</title><desc id="cb2-product-profit-sga-order-desc">当月の共通費：37,000円。売上高：A210,000円／B160,000円。配賦する基準：当月の売上高比。期間の扱い：当月の販管費に全額計上</desc><path d="M25 15 H365 L415 65 V341 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">共通管理費の配賦指示</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">当月の共通費</text><text x="392" y="121" font-size="20" text-anchor="end">37,000円</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">売上高</text><text x="392" y="185" font-size="20" text-anchor="end">A210,000円／B160,000円</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">配賦する基準</text><text x="392" y="249" font-size="20" text-anchor="end">当月の売上高比</text><rect x="40" y="263" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="285" font-size="18" text-anchor="start">期間の扱い</text><text x="392" y="313" font-size="20" text-anchor="end">当月の販管費に全額計上</text></svg><figcaption>例題1の学習用指示書です。金額欄と基準欄の両方を照合し、どの条件で計算したかを残します。</figcaption></figure>

<section class="cb-visual-lab" id="cb2-product-profit-visual-lab" data-cb-lab aria-labelledby="cb2-product-profit-visual-lab-heading">
<h3 id="cb2-product-profit-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-product-profit-visual-lab-intro">売上総利益A78,000円・B60,800円から共通販管費を引く例です。売上高比という元の指示と、基準を変える別条件、指示を読み落とす誤りを比較します。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-product-profit-cb-choice-sales"><input type="radio" id="cb2-product-profit-cb-choice-sales" name="cb2-product-profit-cb-cases" data-cb-lab-choice value="sales" aria-describedby="cb2-product-profit-visual-lab-intro" checked>指定された売上高比21：16</label><label for="cb2-product-profit-cb-choice-hours"><input type="radio" id="cb2-product-profit-cb-choice-hours" name="cb2-product-profit-cb-cases" data-cb-lab-choice value="hours" aria-describedby="cb2-product-profit-visual-lab-intro">別条件：作業時間比60：40</label><label for="cb2-product-profit-cb-choice-all-a"><input type="radio" id="cb2-product-profit-cb-choice-all-a" name="cb2-product-profit-cb-cases" data-cb-lab-choice value="all-a" aria-describedby="cb2-product-profit-visual-lab-intro">Aだけへ37,000円を付ける誤り</label></fieldset>
<div data-cb-lab-state="sales" data-cb-lab-label="指定された売上高比21：16" data-cb-lab-summary="Aの営業利益57,000円、B44,800円、合計101,800円です。指定する基準が変わると、製品別の負担額と利益が変わります。この共通販管費は当月全額を引く条件なので、合計利益は同じです。"><figure id="cb2-product-profit-state-sales" data-cb-visual-type="graph"><svg viewBox="0 0 440 273" role="img" aria-labelledby="cb2-product-profit-state-sales-title cb2-product-profit-state-sales-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-product-profit-state-sales-title">製品別営業利益と全体の照合</title><desc id="cb2-product-profit-state-sales-desc">製品A57,000円。製品B44,800円。全体101,800円</desc><text x="20" y="25" font-size="20" text-anchor="start">製品別営業利益と全体の照合</text><text x="20" y="58" font-size="18" text-anchor="start">製品A</text><text x="420" y="58" font-size="18" text-anchor="end">57,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="207.2727" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">製品B</text><text x="420" y="123" font-size="18" text-anchor="end">44,800円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="162.9091" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="188" font-size="18" text-anchor="start">全体</text><text x="420" y="188" font-size="18" text-anchor="end">101,800円</text><rect x="20" y="198" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="198" width="370.1818" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="261" font-size="18" text-anchor="start">同じ尺度：0〜110,000円</text></svg><figcaption>売上総利益A78,000円・B60,800円は全条件で同じです。</figcaption></figure><p>Aの営業利益57,000円、B44,800円、合計101,800円です。指定する基準が変わると、製品別の負担額と利益が変わります。この共通販管費は当月全額を引く条件なので、合計利益は同じです。</p></div>
<div data-cb-lab-state="hours" data-cb-lab-label="別条件：作業時間比60：40" data-cb-lab-summary="Aの営業利益55,800円、B46,000円、合計101,800円です。指定する基準が変わると、製品別の負担額と利益が変わります。この共通販管費は当月全額を引く条件なので、合計利益は同じです。" hidden><figure id="cb2-product-profit-state-hours" data-cb-visual-type="graph"><svg viewBox="0 0 440 273" role="img" aria-labelledby="cb2-product-profit-state-hours-title cb2-product-profit-state-hours-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-product-profit-state-hours-title">製品別営業利益と全体の照合</title><desc id="cb2-product-profit-state-hours-desc">製品A55,800円。製品B46,000円。全体101,800円</desc><text x="20" y="25" font-size="20" text-anchor="start">製品別営業利益と全体の照合</text><text x="20" y="58" font-size="18" text-anchor="start">製品A</text><text x="420" y="58" font-size="18" text-anchor="end">55,800円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="202.9091" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">製品B</text><text x="420" y="123" font-size="18" text-anchor="end">46,000円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="167.2727" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="188" font-size="18" text-anchor="start">全体</text><text x="420" y="188" font-size="18" text-anchor="end">101,800円</text><rect x="20" y="198" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="198" width="370.1818" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="261" font-size="18" text-anchor="start">同じ尺度：0〜110,000円</text></svg><figcaption>売上総利益A78,000円・B60,800円は全条件で同じです。</figcaption></figure><p>Aの営業利益55,800円、B46,000円、合計101,800円です。指定する基準が変わると、製品別の負担額と利益が変わります。この共通販管費は当月全額を引く条件なので、合計利益は同じです。</p></div>
<div data-cb-lab-state="all-a" data-cb-lab-label="Aだけへ37,000円を付ける誤り" data-cb-lab-summary="Aの営業利益41,000円、B60,800円、合計101,800円です。共通費37,000円を配り切っても、売上高比という指定に反しています。全体の利益だけでは検出できない誤りです。" hidden><figure id="cb2-product-profit-state-all-a" data-cb-visual-type="graph"><svg viewBox="0 0 440 273" role="img" aria-labelledby="cb2-product-profit-state-all-a-title cb2-product-profit-state-all-a-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-product-profit-state-all-a-title">製品別営業利益と全体の照合</title><desc id="cb2-product-profit-state-all-a-desc">製品A41,000円。製品B60,800円。全体101,800円</desc><text x="20" y="25" font-size="20" text-anchor="start">製品別営業利益と全体の照合</text><text x="20" y="58" font-size="18" text-anchor="start">製品A</text><text x="420" y="58" font-size="18" text-anchor="end">41,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="149.0909" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">製品B</text><text x="420" y="123" font-size="18" text-anchor="end">60,800円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="221.0909" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="188" font-size="18" text-anchor="start">全体</text><text x="420" y="188" font-size="18" text-anchor="end">101,800円</text><rect x="20" y="198" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="198" width="370.1818" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="261" font-size="18" text-anchor="start">同じ尺度：0〜110,000円</text></svg><figcaption>売上総利益A78,000円・B60,800円は全条件で同じです。</figcaption></figure><p>Aの営業利益41,000円、B60,800円、合計101,800円です。共通費37,000円を配り切っても、売上高比という指定に反しています。全体の利益だけでは検出できない誤りです。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>指定された売上高比21：16</dt><dd>Aの営業利益57,000円、B44,800円、合計101,800円です。指定する基準が変わると、製品別の負担額と利益が変わります。この共通販管費は当月全額を引く条件なので、合計利益は同じです。</dd><dt>別条件：作業時間比60：40</dt><dd>Aの営業利益55,800円、B46,000円、合計101,800円です。指定する基準が変わると、製品別の負担額と利益が変わります。この共通販管費は当月全額を引く条件なので、合計利益は同じです。</dd><dt>Aだけへ37,000円を付ける誤り</dt><dd>Aの営業利益41,000円、B60,800円、合計101,800円です。共通費37,000円を配り切っても、売上高比という指定に反しています。全体の利益だけでは検出できない誤りです。</dd></dl></details></section>

<!-- cb-upgrade-unit34:end -->

## 共通資料を読むときの順番と検算

複数の設問に同じ資料を使うときも、計算途中の単位と対象を残します。最初の単位原価を誤ると、在庫と売上原価の両方へ誤りが伝わります。原価明細の全体合計を先に確認し、その後に完成数で割ると、早い段階で修正できます。

製品別の表を埋めたら、製品ごとの縦計算と、各行の横合計を照合します。製造原価の合計は直接費と間接費の全体に一致するか、完成原価は売上原価と製品在庫へ分かれるか、営業利益合計は全体の売上から全体費用を引いた額に一致するかを確かめます。合計欄が一致するだけでは、配賦基準の取り違えは発見できないので、指示との照合も必要です。

<span id="worked-product-profit-inventory-backsolve"></span>

### 例題：営業利益から月末製品と販売数量を逆算する

製品CとDの損益表で、Dの売上原価と月末製品の行が空欄になっています。会社全体の営業利益と販管費が分かれば、まず全体の売上原価に戻り、そこからDの売上原価を取り出せます。次に、販売可能だった製品の原価を使ってDの月末製品を求めます。損益の計算と在庫の計算を順に逆へたどる問題です。

両製品とも仕掛品はなく、当月の製品の増減は完成と販売だけです。Cの月初製品と当月完成品はどちらも1個1,200円、Dはどちらも1個1,500円で評価します。Dの販売数量は資料に記載されていません。製品別に把握できる販管費のほかに、共通販管費20,000円があり、この問題ではC：D＝3：2で配賦します。全体の営業利益は64,000円です。

**表：損益表と製品台帳に残る当月の資料**

<figure id="unit3-product-profit-comparison">
<figcaption id="unit3-product-profit-comparison-caption">分かっている利益から在庫に戻る検算</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit3-product-profit-comparison-caption">

| 資料 | 製品C | 製品D |
| --- | ---: | ---: |
| 月初製品の数量 | 20個 | 10個 |
| 当月完成数量 | 80個 | 70個 |
| 販売数量 | 70個 | 空欄 |
| 売上高 | 140,000円 | 125,000円 |
| 製品別に把握できる販管費 | 10,000円 | 12,000円 |

</div>
</figure>

**手順1　全体の売上総利益を復元する。** 営業利益64,000円は販管費を引いた後の額です。引く前の額に戻すには、製品別に把握できる22,000円と共通の20,000円を足します。売上総利益は106,000円です。売上高は合計265,000円なので、全体の売上原価は265,000−106,000＝159,000円と分かります。

**手順2　Dの売上原価を求める。** Cの売上原価は、販売70個×1,200円＝84,000円です。したがってDの売上原価は159,000−84,000＝75,000円となります。Dの1個当たり原価は一律1,500円なので、販売数量は75,000÷1,500＝50個です。売上高125,000円を1,500円で割ると、売価で集計した金額を原価で割ることになります。数量に戻すには、分子と分母の両方を原価でそろえます。

**手順3　Dの月末製品を求める。** Dは月初の10個と当月完成の70個を合わせた80個のうち、50個を販売しました。月末は30個、原価は45,000円です。金額でも、販売可能原価120,000円から売上原価75,000円を引くと同じ45,000円になります。販売可能数量を当月完成の70個だけと読むと、月末製品を10個分少なく見積もることになります。

**表：復元した製品別の損益と月末製品**

| 項目 | 製品C | 製品D | 全体 |
| --- | ---: | ---: | ---: |
| 販売可能原価 | 120,000円 | 120,000円 | 240,000円 |
| 売上原価 | 84,000円 | 75,000円 | 159,000円 |
| 月末製品原価 | 36,000円 | 45,000円 | 81,000円 |
| 売上総利益 | 56,000円 | 50,000円 | 106,000円 |
| 共通販管費の配賦額 | 12,000円 | 8,000円 | 20,000円 |
| 販管費の合計 | 22,000円 | 20,000円 | 42,000円 |
| 営業利益 | 34,000円 | 30,000円 | 64,000円 |

製品別の販管費を出すときに初めて共通販管費の配賦比を使います。全体の売上原価を復元する段階では、共通販管費の総額が分かれば十分です。逆算後は、販売可能原価240,000円が売上原価159,000円と月末製品原価81,000円に分かれ、製品別営業利益の合計も資料の64,000円に戻ることを確かめます。

月初製品と当月完成品で単位原価が異なる問題では、販売した製品にいくらの原価を割り当てるかで数量への逆算も変わります。その場合は、指定された評価方法と追加資料を確認してから数量を求めます。

<span id="product-profit-transfer-case"></span>

## 製造間接費の配り方が、当月の全体利益にも影響する場合

製品Aは当月完成分をすべて販売し、Bは同じ単位原価の当月完成分の半分を販売しました。月初・月末仕掛品と月初製品はなく、他の金額は同じとします。共通製造費24,000円の配賦方法を比べると、製品ごとに配った額のうち当月に売上原価へ移る部分が変わります。

<figure id="product-profit-transfer-worksheet">
<figcaption id="product-profit-transfer-worksheet-caption">製造費の合計は両案で等しく、今月の販売分と翌月以降に持ち越す分の内訳が変わります。</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="product-profit-transfer-worksheet-caption">
<table>
<thead><tr><th scope="col">共通製造費の動き</th><th scope="col">配賦案1</th><th scope="col">配賦案2</th></tr></thead>
<tbody>
<tr><th scope="row">製品Aへ配賦した額（全額販売）</th><td>12,000円</td><td>18,000円</td></tr>
<tr><th scope="row">製品Bへ配賦した額（半分を販売）</th><td>12,000円</td><td>6,000円</td></tr>
<tr><th scope="row">その月の売上原価に含める額</th><td>18,000円</td><td>21,000円</td></tr>
<tr><th scope="row">月末製品に残す額</th><td>6,000円</td><td>3,000円</td></tr>
</tbody>
</table>
</div>
</figure>

案2では、全額売れたAへ移る額が6,000円増えます。Bは配賦が6,000円減りますが、売れたのは半分なので、当月の売上原価が減るのは3,000円です。差し引き、売上原価は3,000円増え、工場全体の当月営業利益も3,000円減ります。全額を当月の費用とする共通販管費を製品別に配り直した場合には、このような製品在庫への影響はありません。

Bも全量が当月に販売されていた場合、配り方を変えると工場全体の当月営業利益は変わりますか。

<details>
<summary>考え方と答えを確認する</summary>
<p>工場全体では、どちらの案でも24,000円の全額が当月の売上原価へ移ります。売上と他の費用が同じなので、工場全体の当月営業利益は変わりません。ただし、製品別の利益の内訳は変わります。</p>
</details>

<section class="guided-lesson" id="guided-product-profit" aria-labelledby="guided-product-profit-title">
<h3 id="guided-product-profit-title">途中で確認　営業利益から月末製品の額まで逆算する</h3>
<p id="guided-product-profit-prompt">製品Aの売上高68,000円、営業利益12,500円、直接販売費6,500円です。共通管理費12,000円の4分の3をAが負担します。Aの月初製品は8,000円、当月完成原価は46,000円。他の売上・費用・製品の増減はありません。Aの月末製品原価はいくらですか。</p>
<form data-guided-practice data-expected="14000" data-guided-hint="営業利益に販管費を戻して売上総利益を求め、売上高との差から売上原価へ逆算します。" aria-labelledby="guided-product-profit-title" aria-describedby="guided-product-profit-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-product-profit-input">答え（円）</label> <input id="guided-product-profit-input" name="answer" aria-describedby="guided-product-profit-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>Aの販管費は6,500＋9,000＝15,500円。売上総利益は28,000円、売上原価は68,000−28,000＝40,000円です。月末製品は8,000＋46,000−40,000＝14,000円になります。</p>
</details>
</section>

### 自力で一つの利益表を完成させる

練習A：月初在庫なし。Cの完成原価96,000円、完成120個、販売90個、売価1,300円/個です。Dは完成原価84,000円、完成70個、販売60個、売価2,000円/個です。製品ごとに均一原価、仕掛品なし。共通販管費18,000円を指定の比C：D＝1：2で配ります。

解答：Cの単位原価800円、売上117,000円、売上原価72,000円、売上総利益45,000円です。Dは単位原価1,200円、売上120,000円、売上原価72,000円、売上総利益48,000円です。販管費はC6,000円、D12,000円なので営業利益39,000円、36,000円、合計75,000円となります。在庫原価C24,000円、D12,000円を売上原価合計144,000円へ加えると、完成原価180,000円へ戻ります。

練習B：製品別営業利益の合計と全体利益が合わなかったら、すぐに利益額だけを調整せず、共通費を配り切ったか、直接集計した販管費を二重に引いていないか、在庫へ残す額を売上原価にも入れていないかを点検してください。それぞれ、どの式の一致が崩れるかまで説明できれば、計算結果を自分で検証できます。

## 公式資料

- [日本商工会議所：原価計算初級 出題範囲・内容](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)：原価集計、在庫、製品別の売上原価・販管費・利益。
- [日本商工会議所：上位級とのつながり](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)：製品・サービス別の利益計算を重視する趣旨。

資料確認日：2026年12月2日。数値例と練習問題は独自に作成しています。
