---
{
  "stableId": "cb2-pnl",
  "qualification": "cost-beginner",
  "title": "損益計算書の作り方｜売上総利益と営業利益",
  "description": "売上原価と販管費をどの行で引くかを学びます。費用の集計先と期間を訂正し、売上総利益・営業利益がどう変わるかを確かめます。",
  "order": 17,
  "minutes": 104,
  "sample": false,
  "unit": 3,
  "subject": "cost",
  "syllabus": [
    3
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材。2026年度・2027年度とも範囲変更なし。",
  "updated": "2026-12-02",
  "objectives": [
    "製造原価・売上原価・販売費及び一般管理費を活動と期間から区別する",
    "売上高から売上総利益と営業利益の表を順に完成し、逆算する",
    "利益の額と利益率、営業損失の意味を読み、二重控除や集計漏れを検算する"
  ],
  "prerequisite": "仕掛品・製品の原価計算、材料費・労務費・経費の分類、割合の小数と百分率を確認してください。",
  "keywords": [
    "損益計算書",
    "売上総利益",
    "営業利益",
    "販売費及び一般管理費",
    "売上総利益率",
    "営業損失",
    "損益計算書の作り方"
  ],
  "glossary": [
    {
      "term": "損益計算書",
      "definition": "対象期間の収益と、それに対応する費用を並べて利益または損失を示す表。"
    },
    {
      "term": "売上高",
      "definition": "対象期間に製品やサービスを販売して得た収益の金額。"
    },
    {
      "term": "売上総利益",
      "definition": "売上高から売上原価を差し引いた利益。販売費及び一般管理費を引く前の額。"
    },
    {
      "term": "販売費及び一般管理費",
      "definition": "販売活動と会社全体の管理活動のために発生した、その期間の費用。"
    },
    {
      "term": "営業利益",
      "definition": "売上総利益から販売費及び一般管理費を差し引いた利益。"
    },
    {
      "term": "売上総利益率",
      "definition": "売上高に対して売上総利益が占める割合。"
    },
    {
      "term": "営業損失",
      "definition": "売上総利益より販売費及び一般管理費が大きい場合の不足額。営業利益を符号付きで表すとマイナスになる。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "pnl",
      "term": "損益計算書",
      "definition": "ある期間の収益と費用をまとめ、利益または損失を示す表。"
    },
    {
      "id": "gross-profit",
      "term": "売上総利益",
      "definition": "売上高から、売れたものの売上原価を引いた金額。"
    },
    {
      "id": "operating-profit",
      "term": "営業利益",
      "definition": "本業の利益。売上総利益から販売費及び一般管理費を引いた金額。"
    }
  ]
}
---

<span id="first-reading"></span>

<a class="lesson-term" data-lesson-term href="#lesson-term-pnl">損益計算書</a>は、ある期間の売上に対して、何の費用を負担し、いくら残ったかを示す表です。まず売れた製品に対応する売上原価を引いて、<a class="lesson-term" data-lesson-term href="#lesson-term-gross-profit">売上総利益</a>を求めます。この段階では、販売や会社の管理にかかった費用はまだ引いていません。さらに当月の販売費及び一般管理費を引くと、本業の成績を示す<a class="lesson-term" data-lesson-term href="#lesson-term-operating-profit">営業利益</a>が分かります。

同じ月に計上する費用の集計先だけを直すと、売上総利益は変わっても営業利益は変わらないことがあります。反対に、翌月の費用を今月から外したときは、今月が負担する額自体が変わります。費用の内容と、どの期間がその費用を負担するかを順に確かめると、どの利益を計算し直すべきか判断できます。

<span id="objective-1"></span>

## 製造に使った原価と、販売・管理の費用を分ける

製造原価は、製品を作るために消費した資源の金額です。工場の材料、組立作業の賃金、工場建物の家賃や機械の減価償却などが、条件に応じて集まります。製造原価のうち、まだ作りかけの分は仕掛品、完成しても未販売の分は製品として残り、売れた分が売上原価になります。

一方、販売担当者の給料、広告費、販売した製品の配送費、本社の管理部門の給料などは、製造原価に集める費用とは役割が異なります。この課では販売活動・一般管理活動の費用を販売費及び一般管理費、略して販管費と呼び、対象期間の営業利益を求める段階で引きます。

費目名だけで判断せず、どの活動で使われたかを読みます。同じ給料でも、工場で製品を作る担当者と本社で管理する担当者では集計先が違います。同じ減価償却費でも、工場機械か本社備品かによって区別します。直接費・間接費という分類だけでも、販管費かどうかは決まりません。

<figure id="unit3-pnl-model">
<figcaption id="unit3-pnl-model-caption">費用を原価にするか、販管費にするかの判断</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit3-pnl-model-caption">

| 内容の例 | この課での集計先 | 利益へ反映する道筋 |
| --- | --- | --- |
| 製品に使った主要材料 | 製造原価 | 仕掛品・製品を経て販売分が売上原価になる |
| 工場の共通の電力費 | 製造原価 | 製品へ配賦し、在庫と販売分へ分かれる |
| 販売の広告費 | 販売費 | その期間の販管費として引く |
| 本社管理担当者の給料 | 一般管理費 | その期間の販管費として引く |

</div>
</figure>

製造原価へ含めた額を、販管費でもう一度引いてはいけません。たとえば工場の減価償却費が製品原価と売上原価へすでに含まれているなら、営業利益の計算で同じ費用をもう一度追加控除すると、二重になります。

<span id="objective-2"></span>

## 売上高から二段階で利益を求める

売上高から売上原価を引いた額が売上総利益です。さらに販管費を引くと営業利益になります。売上総利益は、販売・管理の費用をこれから賄う余地を示す途中の利益です。営業利益まで出すには、そこで計算を止めず、対象期間の販管費を反映します。

<span id="worked-1"></span>

### 例題1：費用の役割を表の行へ置く

当月売上高650,000円、売上原価390,000円です。販売担当者給料45,000円、本社事務所家賃35,000円、本社管理担当者給料30,000円が発生しました。これらは当月の販売・管理の費用で、売上原価へは含まれていません。ほかの販管費はありません。

売上総利益は650,000−390,000＝260,000円です。販管費は45,000＋35,000＋30,000＝110,000円です。この110,000円を260,000円から引き、営業利益150,000円となります。

| 損益計算の項目 | 金額 |
| --- | ---: |
| 売上高 | 650,000円 |
| 売上原価 | 390,000円 |
| 売上総利益 | 260,000円 |
| 販売費及び一般管理費 | 110,000円 |
| 営業利益 | 150,000円 |

一行ずつ確かめた後に、390,000＋110,000＋150,000＝650,000円とも検算します。売上高が売上原価、販管費、残った営業利益に分かれています。途中の売上総利益260,000円まで費用として引いてしまうと、同じ差額を二重に扱うため、表の意味が崩れます。

### 「費用」という名前と期間の確認

資料が支払額を示しているのか、当月分の費用額を示しているのかも確認します。翌月分を含む家賃の前払いなどが示される場合、支払額の全額が当月の費用とは限りません。この課の例題は、当月の費用額を明示しています。必要な期間情報がないときに、独自に月割りなどの条件を作らないでください。

<span id="worked-2"></span>

### 例題2：在庫の計算を済ませてから損益へつなぐ

当月製造費用は材料費160,000円、労務費120,000円、製造経費80,000円です。月初仕掛品20,000円、月末仕掛品30,000円、月初製品40,000円、月末製品50,000円が与えられています。売上高600,000円、販管費80,000円で、ほかの増減はありません。

当月製造費用は360,000円です。仕掛品の段階で20,000＋360,000−30,000＝350,000円が完成原価になります。次に製品の段階で40,000＋350,000−50,000＝340,000円が売上原価になります。

損益へ移ると、売上総利益600,000−340,000＝260,000円、営業利益260,000−80,000＝180,000円です。工場の経費80,000円と販管費80,000円は、たまたま同額ですが、別の内容です。工場経費は製造費用へすでに含めており、販管費だけを営業利益の段階で追加して引きます。

当月製造費用360,000円を直接売上高から引く誤りも検討します。その方法では営業利益が160,000円になり、正しい180,000円より20,000円少なくなります。月初の二つの在庫合計60,000円に対し、月末は80,000円へ20,000円増えたため、当月投入原価のうち20,000円分が販売原価へ移らず残っているのです。

この20,000円は売上を増やした利益ではありません。製造費用をどの期間の販売へ対応させるかによる差です。損益計算の数字と、現金の増減や製品の売れ行きを区別して読みましょう。

売上代金が翌月入金となる場合でも、問題が当月売上として示す額は当月の損益へ使います。反対に、前月売上の代金を今月回収しただけなら、今月の売上へ重ねて加えません。利益表の収益と費用を、入出金の一覧へ置き換えないようにします。

<span id="objective-3"></span>

## 利益の額・割合・符号を読み分ける

利益額が大きいことと、売上に対する利益の割合が高いことは別です。割合を計算するときは、比較の基準となる売上高を分母に置きます。売上総利益率なら売上総利益÷売上高、営業利益率なら営業利益÷売上高です。結果を百分率で示す際は100を掛けます。

<span id="worked-3"></span>

### 例題3：逆算と利益率を同じ表で確かめる

売上高800,000円、売上原価500,000円、営業利益120,000円です。販管費は不明です。まず売上総利益を800,000−500,000＝300,000円とします。300,000円のうち120,000円が営業利益として残るので、販管費は300,000−120,000＝180,000円です。

売上総利益率は300,000÷800,000＝0.375、つまり37.5％です。営業利益率は120,000÷800,000＝0.15、15％です。売上100円当たりで考えると、売上原価62.5円、販管費22.5円を負担し、15円が営業利益として残る関係になります。

300,000円の売上総利益を500,000円の売上原価で割ると60％になりますが、それは原価に対する割合です。売上総利益率37.5％とは分母が違います。割合の名前が似ていても、何に対する割合かを言葉で確かめてください。

逆算した販管費180,000円を使い、500,000＋180,000＋120,000＝800,000円と戻します。分母を間違えた割合が偶然きれいな数字になる場合もあるため、数字の見た目ではなく定義へ戻ることが必要です。

### 売上総利益があっても営業損失になる

別の資料で、売上高420,000円、売上原価290,000円、販管費155,000円とします。売上総利益は130,000円ありますが、販管費155,000円を引くと営業利益は−25,000円です。この不足を営業損失25,000円と表します。

「営業利益を符号付きで答える」なら−25,000円、「営業損失の額」なら25,000円です。設問の指定に合わせて答えます。損失をゼロに置き換えると、費用を賄えなかった25,000円が表から消えてしまいます。売上原価290,000＋販管費155,000−損失25,000＝売上420,000円と、符号を含めれば全体の関係を保てます。

## 売上の大きさだけで成果を決めない

店Aの売上500,000円、売上原価300,000円、販管費150,000円なら営業利益は50,000円です。店Bが売上400,000円、売上原価220,000円、販管費100,000円なら営業利益は80,000円です。売上の大きいAより、営業利益はBの方が30,000円多くなります。

Aの売上総利益率は40％、営業利益率10％です。Bは45％、20％です。ただし、これだけでAの責任者の働きが悪いとは断定できません。店舗の規模、立地による家賃、販売する内容など、利益へ影響する条件が異なる可能性があります。表から確実に読める差と、その原因についての推測を分けます。

製品別や部門別の表では共通費の配賦条件も比較へ影響します。次の課で、その条件を明示したうえで二製品の原価から利益まで計算します。ここでは、異なる段階の利益を同じ名前で比べないことを押さえてください。

<span id="worked-profit-statement-two-adjustments"></span>

### 例題　費用の組替えと期間の訂正を一つずつ反映する

ある工房の当月の売上高は100,000円。集計途中の損益計算書では売上原価55,000円、販管費20,000円でした。販管費の明細には当月に完成・販売した製品だけに使った外注加工費5,000円と、翌月だけの広告費2,500円が含まれています。外注分は他の費用に二重に入っていません。広告費はこの練習では翌月の費用として扱い、他の修正はないものとします。

<figure id="unit3-pnl-comparison">
<figcaption id="unit3-pnl-comparison-caption">組替えと期間訂正が利益へ及ぼす違い</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit3-pnl-comparison-caption">

| 確認する項目 | 集計途中 | 外注加工費の組替え後 | 広告費の期間も直した後 |
| --- | ---: | ---: | ---: |
| 売上原価 | 55,000円 | 60,000円 | 60,000円 |
| 売上総利益 | 45,000円 | 40,000円 | 40,000円 |
| 販管費 | 20,000円 | 15,000円 | 12,500円 |
| 営業利益 | 25,000円 | 25,000円 | 27,500円 |

</div>
</figure>

最初に、当月に売った製品に含めるべき外注加工費を販管費から売上原価へ移します。売上総利益は5,000円減りますが、差し引く費用の合計は55,000＋20,000＝75,000円から変わりません。したがって、この組替えだけなら営業利益は25,000円のままです。外注を使って作った製品の一部が残る条件なら、在庫への配分も確かめる必要があります。

次に翌月の広告費2,500円を当月の販管費から外します。今度は当月に差し引く費用の合計が減り、営業利益が2,500円増えます。訂正前後の営業利益だけを見ると、外注加工費をどの行へ移したかは見えません。売上総利益の行と営業利益の行をそれぞれ確かめます。

<span id="pnl-transfer-case"></span>

<!-- cb-upgrade-unit34:start -->

訂正には、同じ月の費用の集計先を変えるものと、当月が負担する費用額を変えるものがあります。原価と販管費の欄を直した後、費用合計と営業利益のどちらが変わったかを確かめます。

<figure id="cb2-pnl-expense-slip" data-cb-visual-type="artifact"><svg viewBox="0 0 440 297" role="img" aria-labelledby="cb2-pnl-expense-slip-title cb2-pnl-expense-slip-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-pnl-expense-slip-title">販管費明細の確認票</title><desc id="cb2-pnl-expense-slip-desc">外注加工費5,000円：対象品は当月に全量販売。広告費2,500円：翌月分として計上する条件。その他の訂正：なし</desc><path d="M25 15 H365 L415 65 V277 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">販管費明細の確認票</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">外注加工費5,000円</text><text x="392" y="121" font-size="20" text-anchor="end">対象品は当月に全量販売</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">広告費2,500円</text><text x="392" y="185" font-size="20" text-anchor="end">翌月分として計上する条件</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">その他の訂正</text><text x="392" y="249" font-size="20" text-anchor="end">なし</text></svg><figcaption>直前の売上100,000円の例の学習用見本です。同額を二つの費用へ重ねず、使った活動と対象月を別々に確認します。</figcaption></figure>

<section class="cb-visual-lab" id="cb2-pnl-visual-lab" data-cb-lab aria-labelledby="cb2-pnl-visual-lab-heading">
<h3 id="cb2-pnl-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-pnl-visual-lab-intro">直前の売上100,000円・原価55,000円・販管費20,000円の例です。外注分は当月に全量販売した製品の原価、広告分は翌月費用という条件を使います。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-pnl-cb-choice-draft"><input type="radio" id="cb2-pnl-cb-choice-draft" name="cb2-pnl-cb-cases" data-cb-lab-choice value="draft" aria-describedby="cb2-pnl-visual-lab-intro" checked>集計途中</label><label for="cb2-pnl-cb-choice-reclass"><input type="radio" id="cb2-pnl-cb-choice-reclass" name="cb2-pnl-cb-cases" data-cb-lab-choice value="reclass" aria-describedby="cb2-pnl-visual-lab-intro">外注加工費5,000円の組替え</label><label for="cb2-pnl-cb-choice-period"><input type="radio" id="cb2-pnl-cb-choice-period" name="cb2-pnl-cb-cases" data-cb-lab-choice value="period" aria-describedby="cb2-pnl-visual-lab-intro">翌月広告費2,500円も外す</label></fieldset>
<div data-cb-lab-state="draft" data-cb-lab-label="集計途中" data-cb-lab-summary="売上総利益は45,000円、販管費は20,000円、営業利益は25,000円です。売上原価55,000円と販管費20,000円を引いた状態です。明細の内容と対象月をまだ直していません。"><figure id="cb2-pnl-state-draft" data-cb-visual-type="graph"><svg viewBox="0 0 440 272" role="img" aria-labelledby="cb2-pnl-state-draft-title cb2-pnl-state-draft-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-pnl-state-draft-title">売上100,000円の内訳</title><desc id="cb2-pnl-state-draft-desc">売上原価55,000円。販管費20,000円。営業利益25,000円</desc><text x="20" y="28" font-size="20" text-anchor="start">売上100,000円の内訳</text><rect x="20.0000" y="52" width="220.0000" height="42" fill="var(--navy)" stroke="var(--paper)" stroke-width="2"/><rect x="240.0000" y="52" width="80.0000" height="42" fill="var(--teal)" stroke="var(--paper)" stroke-width="2"/><rect x="320.0000" y="52" width="100.0000" height="42" fill="var(--muted)" stroke="var(--paper)" stroke-width="2"/><rect x="22" y="115" width="16" height="16" fill="var(--navy)"/><text x="50" y="130" font-size="18" text-anchor="start">売上原価</text><text x="420" y="130" font-size="18" text-anchor="end">55,000円</text><rect x="22" y="154" width="16" height="16" fill="var(--teal)"/><text x="50" y="169" font-size="18" text-anchor="start">販管費</text><text x="420" y="169" font-size="18" text-anchor="end">20,000円</text><rect x="22" y="193" width="16" height="16" fill="var(--muted)"/><text x="50" y="208" font-size="18" text-anchor="start">営業利益</text><text x="420" y="208" font-size="18" text-anchor="end">25,000円</text><text x="20" y="260" font-size="18" text-anchor="start">全体 100,000円を同じ尺度で分ける</text></svg><figcaption>中間の売上総利益を、費用としてもう一度引かないようにします。</figcaption></figure><p>売上総利益は45,000円、販管費は20,000円、営業利益は25,000円です。売上原価55,000円と販管費20,000円を引いた状態です。明細の内容と対象月をまだ直していません。</p></div>
<div data-cb-lab-state="reclass" data-cb-lab-label="外注加工費5,000円の組替え" data-cb-lab-summary="売上総利益は40,000円、販管費は15,000円、営業利益は25,000円です。組替えだけでは同じ月の総費用は変わらず、営業利益25,000円を保ちます。" hidden><figure id="cb2-pnl-state-reclass" data-cb-visual-type="graph"><svg viewBox="0 0 440 272" role="img" aria-labelledby="cb2-pnl-state-reclass-title cb2-pnl-state-reclass-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-pnl-state-reclass-title">売上100,000円の内訳</title><desc id="cb2-pnl-state-reclass-desc">売上原価60,000円。販管費15,000円。営業利益25,000円</desc><text x="20" y="28" font-size="20" text-anchor="start">売上100,000円の内訳</text><rect x="20.0000" y="52" width="240.0000" height="42" fill="var(--navy)" stroke="var(--paper)" stroke-width="2"/><rect x="260.0000" y="52" width="60.0000" height="42" fill="var(--teal)" stroke="var(--paper)" stroke-width="2"/><rect x="320.0000" y="52" width="100.0000" height="42" fill="var(--muted)" stroke="var(--paper)" stroke-width="2"/><rect x="22" y="115" width="16" height="16" fill="var(--navy)"/><text x="50" y="130" font-size="18" text-anchor="start">売上原価</text><text x="420" y="130" font-size="18" text-anchor="end">60,000円</text><rect x="22" y="154" width="16" height="16" fill="var(--teal)"/><text x="50" y="169" font-size="18" text-anchor="start">販管費</text><text x="420" y="169" font-size="18" text-anchor="end">15,000円</text><rect x="22" y="193" width="16" height="16" fill="var(--muted)"/><text x="50" y="208" font-size="18" text-anchor="start">営業利益</text><text x="420" y="208" font-size="18" text-anchor="end">25,000円</text><text x="20" y="260" font-size="18" text-anchor="start">全体 100,000円を同じ尺度で分ける</text></svg><figcaption>中間の売上総利益を、費用としてもう一度引かないようにします。</figcaption></figure><p>売上総利益は40,000円、販管費は15,000円、営業利益は25,000円です。組替えだけでは同じ月の総費用は変わらず、営業利益25,000円を保ちます。</p></div>
<div data-cb-lab-state="period" data-cb-lab-label="翌月広告費2,500円も外す" data-cb-lab-summary="売上総利益は40,000円、販管費は12,500円、営業利益は27,500円です。翌月広告費を当月から外すため、当月の総費用が2,500円減り、営業利益が同額増えます。" hidden><figure id="cb2-pnl-state-period" data-cb-visual-type="graph"><svg viewBox="0 0 440 272" role="img" aria-labelledby="cb2-pnl-state-period-title cb2-pnl-state-period-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-pnl-state-period-title">売上100,000円の内訳</title><desc id="cb2-pnl-state-period-desc">売上原価60,000円。販管費12,500円。営業利益27,500円</desc><text x="20" y="28" font-size="20" text-anchor="start">売上100,000円の内訳</text><rect x="20.0000" y="52" width="240.0000" height="42" fill="var(--navy)" stroke="var(--paper)" stroke-width="2"/><rect x="260.0000" y="52" width="50.0000" height="42" fill="var(--teal)" stroke="var(--paper)" stroke-width="2"/><rect x="310.0000" y="52" width="110.0000" height="42" fill="var(--muted)" stroke="var(--paper)" stroke-width="2"/><rect x="22" y="115" width="16" height="16" fill="var(--navy)"/><text x="50" y="130" font-size="18" text-anchor="start">売上原価</text><text x="420" y="130" font-size="18" text-anchor="end">60,000円</text><rect x="22" y="154" width="16" height="16" fill="var(--teal)"/><text x="50" y="169" font-size="18" text-anchor="start">販管費</text><text x="420" y="169" font-size="18" text-anchor="end">12,500円</text><rect x="22" y="193" width="16" height="16" fill="var(--muted)"/><text x="50" y="208" font-size="18" text-anchor="start">営業利益</text><text x="420" y="208" font-size="18" text-anchor="end">27,500円</text><text x="20" y="260" font-size="18" text-anchor="start">全体 100,000円を同じ尺度で分ける</text></svg><figcaption>中間の売上総利益を、費用としてもう一度引かないようにします。</figcaption></figure><p>売上総利益は40,000円、販管費は12,500円、営業利益は27,500円です。翌月広告費を当月から外すため、当月の総費用が2,500円減り、営業利益が同額増えます。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>集計途中</dt><dd>売上総利益は45,000円、販管費は20,000円、営業利益は25,000円です。売上原価55,000円と販管費20,000円を引いた状態です。明細の内容と対象月をまだ直していません。</dd><dt>外注加工費5,000円の組替え</dt><dd>売上総利益は40,000円、販管費は15,000円、営業利益は25,000円です。組替えだけでは同じ月の総費用は変わらず、営業利益25,000円を保ちます。</dd><dt>翌月広告費2,500円も外す</dt><dd>売上総利益は40,000円、販管費は12,500円、営業利益は27,500円です。翌月広告費を当月から外すため、当月の総費用が2,500円減り、営業利益が同額増えます。</dd></dl></details></section>

<!-- cb-upgrade-unit34:end -->

## 費用の集計先と、費用を負担する月を別々に直す

月の売上高は150,000円、訂正前の売上原価は89,000円、販管費は30,000円でした。販管費に集まった明細から、同じ月に売れた製品の検査に要した外注費6,000円と、翌月実施分として計上する広告費4,000円が見つかりました。ほかに訂正はなく、外注費の対象品はすべて当月に販売しています。

<figure id="pnl-transfer-worksheet">
<figcaption id="pnl-transfer-worksheet-caption">外注費の訂正は同じ月の内訳を変え、広告費の訂正は当月が負担する費用を変えます。</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="pnl-transfer-worksheet-caption">
<table>
<thead><tr><th scope="col">訂正</th><th scope="col">売上原価への影響</th><th scope="col">販管費への影響</th></tr></thead>
<tbody>
<tr><th scope="row">当月販売した製品の外注検査費</th><td>6,000円増</td><td>6,000円減</td></tr>
<tr><th scope="row">翌月の広告費</th><td>変化なし</td><td>4,000円減</td></tr>
</tbody>
</table>
</div>
</figure>

まず売上原価は95,000円、売上総利益は150,000−95,000＝55,000円になります。販管費は30,000−6,000−4,000＝20,000円なので、営業利益は35,000円です。訂正前の営業利益31,000円との差は4,000円。売上総利益が6,000円減っても、販管費が10,000円減るため、営業利益は増えます。

広告費の計上月はもともと正しく、外注検査費の集計先だけを直す場合、営業利益はいくらでしょうか。

<details>
<summary>考え方と答えを確認する</summary>
<p>販管費は24,000円です。売上総利益55,000円から引くと、営業利益31,000円で訂正前と同じです。6,000円を当月の販管費から当月の売上原価へ移しても、当月に負担する費用の合計は変わりません。</p>
</details>

<section class="guided-lesson" id="guided-pnl" aria-labelledby="guided-pnl-title">
<h3 id="guided-pnl-title">途中で確認　組替えと当月費用の訂正後の営業利益を出す</h3>
<p id="guided-pnl-prompt">売上高100,000円、訂正前の売上原価60,000円、販管費18,000円です。販管費には、すべて当月に販売した製品の外注加工費3,000円と、翌月分の広告費2,000円が含まれていました。広告費は翌月に計上する条件で、他の訂正はありません。当月営業利益はいくらですか。</p>
<form data-guided-practice data-expected="24000" data-guided-hint="外注加工費は売上原価に移すだけです。当月の費用合計を減らすのは翌月の広告費です。" aria-labelledby="guided-pnl-title" aria-describedby="guided-pnl-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-pnl-input">答え（円）</label> <input id="guided-pnl-input" name="answer" aria-describedby="guided-pnl-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>訂正後の売上原価は63,000円。販管費は18,000−3,000−2,000＝13,000円です。売上総利益37,000円から13,000円を引くと、営業利益は24,000円です。</p>
</details>
</section>

### 計算の前に費用の行を決める練習

練習A：売上高540,000円、売上原価324,000円、販売費48,000円、一般管理費72,000円です。売上総利益は216,000円、販管費120,000円、営業利益96,000円です。324,000＋120,000＋96,000＝540,000円と検算してください。

練習B：売上高480,000円、売上総利益168,000円、販管費108,000円です。売上原価は312,000円、営業利益60,000円です。売上総利益率は35％、営業利益率12.5％になります。売上総利益を売上原価から逆算する式は、売上高−売上原価＝売上総利益という元の関係から説明できます。

練習C：売上高360,000円、売上原価252,000円、販管費126,000円なら、営業利益は−18,000円です。売上総利益108,000円が販管費を18,000円分賄えなかったと読みます。答えを「赤字」とだけ書かず、どの利益段階で、いくら不足したのかを示しましょう。

最後に自分の表で、製造原価に含まれる費用を販管費でも引いていないか、完成原価をそのまま売上原価へ置いていないか、利益率の分母が売上高になっているかを点検します。数値を再入力する前に、行の役割を読むと原因を見つけやすくなります。

## 公式資料

- [日本商工会議所：原価計算初級 出題範囲・内容](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)：製造原価、販管費、売上総利益・営業利益、損益計算書。
- [日本商工会議所：上位級とのつながり](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)：原価と収益を対応させ、製品・サービス別の利益を明らかにする目的。

資料確認日：2026年12月2日。数値例と練習問題は独自に作成しています。
