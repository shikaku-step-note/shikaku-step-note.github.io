---
{
  "stableId": "cb2-finished",
  "qualification": "cost-beginner",
  "title": "月末製品原価と売上原価の計算",
  "description": "完成品の原価を販売分と月末在庫に分けます。月初と当月完成で単価が違うときは、販売明細のロットを照合して売上原価を求めます。",
  "order": 16,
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
    "月初製品・当月完成原価・月末製品から売上原価を求める",
    "完成数量・販売数量・単位原価を区別して製品在庫を評価する",
    "数量と原価の未知数を逆算し、仕掛品から売上原価まで一貫して検算する"
  ],
  "prerequisite": "前の仕掛品の課で、月初＋当月追加＝完成振替＋月末の関係を復習してください。",
  "keywords": [
    "製品在庫",
    "売上原価",
    "単位原価",
    "完成数量",
    "販売数量",
    "月末製品原価",
    "月末製品原価の求め方"
  ],
  "glossary": [
    {
      "term": "月初製品原価",
      "definition": "月初時点で完成済みだがまだ販売されていない製品の原価。"
    },
    {
      "term": "完成数量",
      "definition": "対象期間に製造を終えて製品となった数量。"
    },
    {
      "term": "販売数量",
      "definition": "対象期間に販売した数量。完成した数量や材料投入量と区別する。"
    },
    {
      "term": "単位原価",
      "definition": "製品1個など、原価を集計する1単位当たりの原価。"
    },
    {
      "term": "月末製品原価",
      "definition": "月末に販売されず残っている完成製品の原価。"
    },
    {
      "term": "売上原価",
      "definition": "その期間に販売した製品やサービスへ対応させる原価。"
    },
    {
      "term": "数量の保存関係",
      "definition": "月初数量と当月増加数量の合計が、当月減少数量と月末数量の合計に一致する関係。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "opening-products",
      "term": "月初製品",
      "definition": "月初に完成済みで、まだ販売していない製品とその原価。"
    },
    {
      "id": "closing-products",
      "term": "月末製品",
      "definition": "月末に完成済みで、まだ販売していない製品とその原価。"
    },
    {
      "id": "cogs",
      "term": "売上原価",
      "definition": "当月の売上に対応して、その月に費用となった製品などの原価。"
    }
  ]
}
---

<span id="first-reading"></span>

<a class="lesson-term" data-lesson-term href="#lesson-term-cogs">売上原価</a>は、その月に売れた製品に対応する原価です。売れた品を特定するには、まず月の初めから倉庫にあった<a class="lesson-term" data-lesson-term href="#lesson-term-opening-products">月初製品</a>と、当月に製造を終えた品を合わせます。そこから売れた品を除いた残りが<a class="lesson-term" data-lesson-term href="#lesson-term-closing-products">月末製品</a>です。売れずに残った製品の原価は、その月の売上からは差し引きません。

前の章で求めた完成原価は、製造工程の側では作りかけから出ていく原価であり、製品置場の側では入ってくる原価です。製造と製品の両方の帳簿に現れても、同じ製品の原価なので二重に加えません。倉庫に残る個数と販売済みの個数を区別し、一個当たりの原価が異なるときは、どの組から売れたかまで確かめます。

<span id="objective-1"></span>

## 製品の原価は、販売した分と残った分に分かれる

月初製品原価に当月製品製造原価を加えると、その月に販売できる状態にあった製品の原価全体になります。月末製品原価を除いた残りが、販売された分の原価です。返品、廃棄、評価損などの別の動きがない例では、次の関係で表せます。

**月初製品原価＋当月製品製造原価＝売上原価＋月末製品原価**

月末に残る製品を引く理由は、売上高とそれを生んだ原価の範囲を合わせるためです。月末在庫の原価をゼロにしたり、現金へ変えたりする計算ではありません。販売前の原価を資産として残し、販売した月に売上原価へ移します。

<span id="worked-1"></span>

### 例題1：評価額が与えられた製品の売上原価

月初製品原価32,000円、当月製品製造原価208,000円、月末製品原価44,000円です。販売以外に製品が減ることはなく、在庫評価額は問題で与えられた値を使います。

製品原価の全体は32,000＋208,000＝240,000円です。44,000円分が月末に残るので、売れた製品の原価は240,000−44,000＝196,000円となります。240,000円をそのまま売上原価にすると、売れていない44,000円分まで費用へ移してしまいます。

<figure id="unit3-finished-model">
<figcaption id="unit3-finished-model-caption">完成した製品の原価が売上原価へ移る条件</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit3-finished-model-caption">

| 製品原価の流れ | 金額 |
| --- | ---: |
| 月初製品 | 32,000円 |
| 当月完成して入った製品 | 208,000円 |
| 原価の合計 | 240,000円 |
| 当月販売した製品の原価 | 196,000円 |
| 月末製品 | 44,000円 |

</div>
</figure>

検算は196,000＋44,000＝240,000円です。もう一つ、月末製品が月初より12,000円増えたと読むと、売上原価は当月完成原価より12,000円少ないはずです。208,000−12,000＝196,000円となり、増減の意味とも一致します。

この結果から売上高はまだ分かりません。原価196,000円は販売した製品にかかった額であり、顧客へ請求する販売価格ではないからです。販売数量や売価が示されていない段階で、原価を売上高の欄へ書かないようにしてください。

<span id="objective-2"></span>

## 数量を先に分け、対応する単位原価を掛ける

月末製品原価を計算する問題では、数量と金額を別々に整理します。まず月初数量と当月完成数量から販売数量を引き、残った数量を確かめます。その数量へ適切な単位原価を掛けると、在庫の原価になります。

単位原価を出すために割るのは、その原価が対応する完成数量です。製造に使った材料の個数、販売した個数、売価を分母へ置かないようにします。原価が同じ単位へ均一に対応することや、どの評価額を使うかも、問題の条件として必要です。

<span id="worked-2"></span>

### 例題2：完成数と販売数が違う場合

月初の製品・仕掛品はありません。当月、同じ原価を負担する製品320個を完成させ、当月製品製造原価は288,000円でした。完成品のうち272個を販売し、48個が月末に残りました。廃棄などはなく、すべて均一な単位原価で評価します。

完成品1個の原価は288,000÷320＝900円です。この900円は、作った320個すべてに対応します。販売した272個には272×900＝244,800円の原価を負担させます。月末48個の原価は48×900＝43,200円です。

| 区分 | 数量 | 1個当たり原価 | 原価総額 |
| --- | ---: | ---: | ---: |
| 完成品全体 | 320個 | 900円 | 288,000円 |
| 販売分 | 272個 | 900円 | 244,800円 |
| 月末の製品 | 48個 | 900円 | 43,200円 |

数量は272＋48＝320個、原価は244,800＋43,200＝288,000円です。同じ分かれ方が数量と金額の両方で成り立っています。単位原価を288,000÷272で出すと、全原価を売れた272個だけに負担させ、在庫48個に残す原価がなくなります。

もし販売単価が1,400円なら、売上高は272×1,400＝380,800円、売上総利益は380,800−244,800＝136,000円です。在庫48個へ販売単価を掛けた67,200円は、ここで求める製品原価43,200円とは異なります。まだ実現していない売上や利益を在庫原価へ混ぜてはいけません。

### 月初製品があるときの評価条件

月初の製品と今月完成した製品の単位原価が違う場合、販売分と在庫分へどの原価を割り当てるかという条件が必要です。「数量が分かったから、今月の単位原価だけを全在庫へ掛ける」と即断しないでください。問題が示す月末評価額や評価条件に従います。

この課の例題1は評価額が与えられ、例題2は月初在庫がなく原価が均一です。後の逆算の例では月初分と当月分の単位原価が同じという条件を使います。これらの条件をそろえることで、在庫評価の上位の方法に立ち入らず、数量と原価の関係を確かめられます。

<span id="worked-finished-lot-reconciliation"></span>

### 例題　前月分と当月分で、製品1個当たりの原価が異なる

月初から残っている製品と今月完成した製品の単位原価が異なる場合は、どの製品が売れたか、どの製品が残ったかを確かめてから金額に直します。同じ品名でも、製造したまとまりごとに識別番号があり、販売記録で番号を追える問題では、その番号と対応する原価を使います。販売数の合計だけで解くには、原価をどう割り当てるかについて、別の条件が必要です。

ある工房の製品は、製造したまとまりごとに番号を付けています。月初には前月に作ったXが30個あり、原価は1個880円です。当月に完成したYは70個で、原価は1個1,040円でした。当月に売れた76個の内訳は、販売記録でXが22個、Yが54個と分かっています。この設問では、番号ごとの数量にその単位原価を掛けます。販売以外の増減はありません。

**表　識別番号をそろえて、販売分と月末分を同じ単価で評価する**

<figure id="unit3-finished-comparison">
<figcaption id="unit3-finished-comparison-caption">販売したロットと期末に残るロットの金額</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit3-finished-comparison-caption">

| 番号・数量 | 販売分 | 月末分 |
| --- | ---: | ---: |
| X　30個（880円/個） | 22個×880円＝19,360円 | （30−22）個×880円＝7,040円 |
| Y　70個（1,040円/個） | 54個×1,040円＝56,160円 | （70−54）個×1,040円＝16,640円 |
| 合計100個 | 76個、75,520円 | 24個、23,680円 |

</div>
</figure>

表を横に読むと、Xは22個が売れて8個が残り、Yは54個が売れて16個が残ったことが分かります。次に、縦に原価を足すと、当月の売上原価は75,520円、月末製品原価は23,680円です。金額全体でも、月初製品30×880＝26,400円と当月完成70×1,040＝72,800円の合計99,200円が、75,520円と23,680円に分かれています。

月末の24個すべてに当月分の1,040円を掛けると、在庫は24,960円になります。前月分Xの8個にもYの単位原価を使うことになり、8個×（1,040−880）＝1,280円だけ多くなります。全体から差し引いて売上原価を求めると、今度は同じ1,280円だけ少なくなります。合計を合わせる検算ではこの誤りを見つけられないので、識別番号ごとに数量と単価の対応を確かめます。

#### 販売数は同じでも、番号を訂正すると原価が変わる

販売記録でYとされた54個のうち、5個は実際にはXだったとします。販売数は引き続き76個ですが、内訳はXが27個、Yが49個です。残るのはXが3個、Yが21個になります。

売上原価は27×880＋49×1,040＝74,720円、月末製品原価は3×880＋21×1,040＝24,480円です。YからXに置き換わった5個は、1個当たり160円ずつ低い原価に変わるため、売上原価は800円減ります。その分、1個当たり原価の高いYが5個多く残り、月末製品原価は800円増えます。74,720＋24,480＝99,200円となり、製品の原価全体は変わりません。

<span id="objective-3"></span>

<!-- cb-upgrade-unit34:start -->

ロットは、同じ時期などに製造し、一つの番号で管理するまとまりです。個数の合計が変わらなくても、売れたロットが変われば売上原価は変わります。出荷票の番号と単位原価を組み合わせてから集計します。

<figure id="cb2-finished-lot-rack" data-cb-visual-type="spatial"><svg viewBox="0 0 440 353" role="img" aria-labelledby="cb2-finished-lot-rack-title cb2-finished-lot-rack-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-finished-lot-rack-title">ロットごとの販売数と残存数</title><desc id="cb2-finished-lot-rack-desc">月初Xは全30個中22個販売、8個残る。原価880円/個。当月Yは全70個中54個販売、16個残る。原価1040円/個</desc><text x="20" y="28" font-size="20" text-anchor="start">ロットごとの販売数と残存数</text><text x="20" y="55" font-size="18" text-anchor="start">月初X　原価880円/個</text><path d="M23 68 h19 v17 h-19 Z M23 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M49 68 h19 v17 h-19 Z M49 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M75 68 h19 v17 h-19 Z M75 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M101 68 h19 v17 h-19 Z M101 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M127 68 h19 v17 h-19 Z M127 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M153 68 h19 v17 h-19 Z M153 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M179 68 h19 v17 h-19 Z M179 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M205 68 h19 v17 h-19 Z M205 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M231 68 h19 v17 h-19 Z M231 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M257 68 h19 v17 h-19 Z M257 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M283 68 h19 v17 h-19 Z M283 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M309 68 h19 v17 h-19 Z M309 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M335 68 h19 v17 h-19 Z M335 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M361 68 h19 v17 h-19 Z M361 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M387 68 h19 v17 h-19 Z M387 68 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M23 92 h19 v17 h-19 Z M23 92 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M49 92 h19 v17 h-19 Z M49 92 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M75 92 h19 v17 h-19 Z M75 92 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M101 92 h19 v17 h-19 Z M101 92 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M127 92 h19 v17 h-19 Z M127 92 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M153 92 h19 v17 h-19 Z M153 92 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M179 92 h19 v17 h-19 Z M179 92 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M205 92 h19 v17 h-19 Z M205 92 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M231 92 h19 v17 h-19 Z M231 92 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M257 92 h19 v17 h-19 Z M257 92 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M283 92 h19 v17 h-19 Z M283 92 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M309 92 h19 v17 h-19 Z M309 92 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M335 92 h19 v17 h-19 Z M335 92 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M361 92 h19 v17 h-19 Z M361 92 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M387 92 h19 v17 h-19 Z M387 92 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><text x="20" y="135" font-size="18" text-anchor="start">販売22個／残り8個</text><text x="20" y="147" font-size="18" text-anchor="start">当月Y　原価1,040円/個</text><path d="M23 160 h19 v17 h-19 Z M23 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M49 160 h19 v17 h-19 Z M49 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M75 160 h19 v17 h-19 Z M75 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M101 160 h19 v17 h-19 Z M101 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M127 160 h19 v17 h-19 Z M127 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M153 160 h19 v17 h-19 Z M153 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M179 160 h19 v17 h-19 Z M179 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M205 160 h19 v17 h-19 Z M205 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M231 160 h19 v17 h-19 Z M231 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M257 160 h19 v17 h-19 Z M257 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M283 160 h19 v17 h-19 Z M283 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M309 160 h19 v17 h-19 Z M309 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M335 160 h19 v17 h-19 Z M335 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M361 160 h19 v17 h-19 Z M361 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M387 160 h19 v17 h-19 Z M387 160 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M23 184 h19 v17 h-19 Z M23 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M49 184 h19 v17 h-19 Z M49 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M75 184 h19 v17 h-19 Z M75 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M101 184 h19 v17 h-19 Z M101 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M127 184 h19 v17 h-19 Z M127 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M153 184 h19 v17 h-19 Z M153 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M179 184 h19 v17 h-19 Z M179 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M205 184 h19 v17 h-19 Z M205 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M231 184 h19 v17 h-19 Z M231 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M257 184 h19 v17 h-19 Z M257 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M283 184 h19 v17 h-19 Z M283 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M309 184 h19 v17 h-19 Z M309 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M335 184 h19 v17 h-19 Z M335 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M361 184 h19 v17 h-19 Z M361 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M387 184 h19 v17 h-19 Z M387 184 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M23 208 h19 v17 h-19 Z M23 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M49 208 h19 v17 h-19 Z M49 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M75 208 h19 v17 h-19 Z M75 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M101 208 h19 v17 h-19 Z M101 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M127 208 h19 v17 h-19 Z M127 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M153 208 h19 v17 h-19 Z M153 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M179 208 h19 v17 h-19 Z M179 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M205 208 h19 v17 h-19 Z M205 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M231 208 h19 v17 h-19 Z M231 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M257 208 h19 v17 h-19 Z M257 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M283 208 h19 v17 h-19 Z M283 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M309 208 h19 v17 h-19 Z M309 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M335 208 h19 v17 h-19 Z M335 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M361 208 h19 v17 h-19 Z M361 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M387 208 h19 v17 h-19 Z M387 208 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M23 232 h19 v17 h-19 Z M23 232 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M49 232 h19 v17 h-19 Z M49 232 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M75 232 h19 v17 h-19 Z M75 232 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M101 232 h19 v17 h-19 Z M101 232 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M127 232 h19 v17 h-19 Z M127 232 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M153 232 h19 v17 h-19 Z M153 232 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M179 232 h19 v17 h-19 Z M179 232 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M205 232 h19 v17 h-19 Z M205 232 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M231 232 h19 v17 h-19 Z M231 232 l9 -5 l10 5" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><path d="M257 232 h19 v17 h-19 Z M257 232 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M283 232 h19 v17 h-19 Z M283 232 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M309 232 h19 v17 h-19 Z M309 232 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M335 232 h19 v17 h-19 Z M335 232 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M361 232 h19 v17 h-19 Z M361 232 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M387 232 h19 v17 h-19 Z M387 232 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M23 256 h19 v17 h-19 Z M23 256 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M49 256 h19 v17 h-19 Z M49 256 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M75 256 h19 v17 h-19 Z M75 256 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M101 256 h19 v17 h-19 Z M101 256 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M127 256 h19 v17 h-19 Z M127 256 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M153 256 h19 v17 h-19 Z M153 256 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M179 256 h19 v17 h-19 Z M179 256 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M205 256 h19 v17 h-19 Z M205 256 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M231 256 h19 v17 h-19 Z M231 256 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><path d="M257 256 h19 v17 h-19 Z M257 256 l9 -5 l10 5" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><text x="20" y="299" font-size="18" text-anchor="start">販売54個／残り16個</text><text x="20" y="329" font-size="18" text-anchor="start">塗り：販売　白抜き：月末に残る</text></svg><figcaption>各図形は製品1個を表します。Xの8個とYの16個が白抜きで残り、それぞれ880円と1,040円で評価します。</figcaption></figure>

<section class="cb-visual-lab" id="cb2-finished-visual-lab" data-cb-lab aria-labelledby="cb2-finished-visual-lab-heading">
<h3 id="cb2-finished-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-finished-visual-lab-intro">直前のX30個・Y70個、販売76個の例を、倉庫図と同じ数字で比べます。販売した番号の変更と、誤った一律評価が売上原価へどう表れるかを確かめてください。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-finished-cb-choice-original"><input type="radio" id="cb2-finished-cb-choice-original" name="cb2-finished-cb-cases" data-cb-lab-choice value="original" aria-describedby="cb2-finished-visual-lab-intro" checked>出荷票どおり：X22個・Y54個</label><label for="cb2-finished-cb-choice-corrected"><input type="radio" id="cb2-finished-cb-choice-corrected" name="cb2-finished-cb-cases" data-cb-lab-choice value="corrected" aria-describedby="cb2-finished-visual-lab-intro">5個のロットを訂正：X27個・Y49個</label><label for="cb2-finished-cb-choice-wrong-price"><input type="radio" id="cb2-finished-cb-choice-wrong-price" name="cb2-finished-cb-cases" data-cb-lab-choice value="wrong-price" aria-describedby="cb2-finished-visual-lab-intro">残る24個をすべてYの単価にする誤り</label></fieldset>
<div data-cb-lab-state="original" data-cb-lab-label="出荷票どおり：X22個・Y54個" data-cb-lab-summary="売上原価は75,520円、月末製品は23,680円です。販売は計76個で変わりません。残るX8個とY16個を、それぞれ880円と1,040円で評価し、合計99,200円を照合します。"><figure id="cb2-finished-state-original" data-cb-visual-type="graph"><svg viewBox="0 0 440 208" role="img" aria-labelledby="cb2-finished-state-original-title cb2-finished-state-original-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-finished-state-original-title">販売と残存への原価の配分</title><desc id="cb2-finished-state-original-desc">売上原価75,520円。月末製品23,680円</desc><text x="20" y="25" font-size="20" text-anchor="start">販売と残存への原価の配分</text><text x="20" y="58" font-size="18" text-anchor="start">売上原価</text><text x="420" y="58" font-size="18" text-anchor="end">75,520円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="302.0800" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">月末製品</text><text x="420" y="123" font-size="18" text-anchor="end">23,680円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="94.7200" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="196" font-size="18" text-anchor="start">同じ尺度：0〜100,000円</text></svg><figcaption>共通の原価総額99,200円の内訳です。合計だけでなく出荷票のロット番号とも照合します。</figcaption></figure><p>売上原価は75,520円、月末製品は23,680円です。販売は計76個で変わりません。残るX8個とY16個を、それぞれ880円と1,040円で評価し、合計99,200円を照合します。</p></div>
<div data-cb-lab-state="corrected" data-cb-lab-label="5個のロットを訂正：X27個・Y49個" data-cb-lab-summary="売上原価は74,720円、月末製品は24,480円です。販売は計76個で変わりません。残るX3個とY21個を、それぞれ880円と1,040円で評価し、合計99,200円を照合します。" hidden><figure id="cb2-finished-state-corrected" data-cb-visual-type="graph"><svg viewBox="0 0 440 208" role="img" aria-labelledby="cb2-finished-state-corrected-title cb2-finished-state-corrected-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-finished-state-corrected-title">販売と残存への原価の配分</title><desc id="cb2-finished-state-corrected-desc">売上原価74,720円。月末製品24,480円</desc><text x="20" y="25" font-size="20" text-anchor="start">販売と残存への原価の配分</text><text x="20" y="58" font-size="18" text-anchor="start">売上原価</text><text x="420" y="58" font-size="18" text-anchor="end">74,720円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="298.8800" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">月末製品</text><text x="420" y="123" font-size="18" text-anchor="end">24,480円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="97.9200" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="196" font-size="18" text-anchor="start">同じ尺度：0〜100,000円</text></svg><figcaption>共通の原価総額99,200円の内訳です。合計だけでなく出荷票のロット番号とも照合します。</figcaption></figure><p>売上原価は74,720円、月末製品は24,480円です。販売は計76個で変わりません。残るX3個とY21個を、それぞれ880円と1,040円で評価し、合計99,200円を照合します。</p></div>
<div data-cb-lab-state="wrong-price" data-cb-lab-label="残る24個をすべてYの単価にする誤り" data-cb-lab-summary="売上原価は74,240円、月末製品は24,960円です。24個へ一律1,040円を掛けると、Xの8個まで高い単価になります。合計99,200円に戻っても、ロット別の対応が違うため正しい評価ではありません。" hidden><figure id="cb2-finished-state-wrong-price" data-cb-visual-type="graph"><svg viewBox="0 0 440 208" role="img" aria-labelledby="cb2-finished-state-wrong-price-title cb2-finished-state-wrong-price-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-finished-state-wrong-price-title">販売と残存への原価の配分</title><desc id="cb2-finished-state-wrong-price-desc">売上原価74,240円。月末製品24,960円</desc><text x="20" y="25" font-size="20" text-anchor="start">販売と残存への原価の配分</text><text x="20" y="58" font-size="18" text-anchor="start">売上原価</text><text x="420" y="58" font-size="18" text-anchor="end">74,240円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="296.9600" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">月末製品</text><text x="420" y="123" font-size="18" text-anchor="end">24,960円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="99.8400" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="196" font-size="18" text-anchor="start">同じ尺度：0〜100,000円</text></svg><figcaption>共通の原価総額99,200円の内訳です。合計だけでなく出荷票のロット番号とも照合します。</figcaption></figure><p>売上原価は74,240円、月末製品は24,960円です。24個へ一律1,040円を掛けると、Xの8個まで高い単価になります。合計99,200円に戻っても、ロット別の対応が違うため正しい評価ではありません。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>出荷票どおり：X22個・Y54個</dt><dd>売上原価は75,520円、月末製品は23,680円です。販売は計76個で変わりません。残るX8個とY16個を、それぞれ880円と1,040円で評価し、合計99,200円を照合します。</dd><dt>5個のロットを訂正：X27個・Y49個</dt><dd>売上原価は74,720円、月末製品は24,480円です。販売は計76個で変わりません。残るX3個とY21個を、それぞれ880円と1,040円で評価し、合計99,200円を照合します。</dd><dt>残る24個をすべてYの単価にする誤り</dt><dd>売上原価は74,240円、月末製品は24,960円です。24個へ一律1,040円を掛けると、Xの8個まで高い単価になります。合計99,200円に戻っても、ロット別の対応が違うため正しい評価ではありません。</dd></dl></details></section>

<!-- cb-upgrade-unit34:end -->

## 逆算も、数量の式と原価の式を分けて進める

<span id="worked-3"></span>

### 例題3：販売数量と売上原価を逆算する

月初製品は20個で16,000円、当月完成は100個で80,000円です。月初分も当月分も1個800円の同じ原価を負担します。月末製品15個、販売以外の減少なしという条件から、販売数量と売上原価を求めます。

まず数量です。販売に使える数は20＋100＝120個です。15個残ったので、販売数量は120−15＝105個になります。原価では、月末製品15×800＝12,000円、売上原価16,000＋80,000−12,000＝84,000円です。販売数量105×800＝84,000円からも同じ答えが出ます。

もし販売単価1,200円と売上高126,000円だけが示され、販売数量が不明なら、126,000÷1,200＝105個と逆算できます。これを数量の関係へ入れると、月末は20＋100−105＝15個です。原価1個800円と売価1個1,200円を、どちらの逆算で使うか選び分けます。

原価の不足値を逆算する場合も、完成原価＝売上原価＋月末製品−月初製品と考えられます。この資料では84,000＋12,000−16,000＝80,000円です。いきなり符号だけを移すより、売れた分と残った分の96,000円を用意するため、月初にあった16,000円以外に80,000円の完成分が必要だと読むと意味が保てます。

## 仕掛品と製品を二つの段階でつなぐ

一つの原価が仕掛品から製品へ移り、その一部が売上原価になります。二つの在庫を一つの箱として扱う前に、それぞれの計算を分けてください。月末仕掛品は未完成分、月末製品は完成済みで未販売の分です。同じ「月末在庫」でも、置かれている段階が違います。

### 例題4：製造費用から売上原価まで求める

月初仕掛品60,000円、当月製造費用240,000円、月末仕掛品45,000円です。月初製品35,000円、月末製品50,000円も与えられています。評価額は指定の値を使い、ほかの増減はありません。

仕掛品の段階で、当月製品製造原価は60,000＋240,000−45,000＝255,000円です。次に製品の段階で、売上原価は35,000＋255,000−50,000＝240,000円になります。最初の240,000円は当月に投入した費用、最後の240,000円は売上原価です。今回は同額になりましたが、意味が異なるため、いつも等しいと考えないでください。

なぜ一致したのかも確かめます。月初の在庫原価は仕掛品60,000＋製品35,000＝95,000円、月末は45,000＋50,000＝95,000円です。在庫全体が増減しなかったため、当月投入額と売上原価が一致しました。仕掛品と製品それぞれの内訳は変わっています。

全体では、月初在庫95,000＋当月投入240,000＝335,000円です。売上原価240,000＋月末在庫95,000＝335,000円と同額になります。二段階の表から、最後に一つの全体像へ戻す検算です。途中の完成255,000円をもう一度全体に足すと、同じ原価を二重に数えてしまいます。

計算した月末数量がマイナスになった場合は、販売数が利用できる数量を超えていないかを調べます。販売と完成の記録期間が違う、月初数量を落としているなどの原因が考えられます。資料の確認なしに、負の在庫を通常の製品残高として受け入れたり、差額を勝手に損失へ変えたりしないでください。

## 在庫と利益の関係を読むときの注意

在庫として残る原価は、その時点の売上原価から外れます。したがって製造費用をすべて当月の費用にする計算とは、利益が違うことがあります。ただし、在庫額が増えたという事実だけで、会社が豊かになった、販売が順調だったとは判断できません。

製品を多く作っても売れなければ、材料購入や賃金支払いの資金が製品の形で残ることがあります。損益の計算では適切な原価を期間へ対応させ、経営上の判断では販売状況や資金など別の情報も確認します。初級の問題でも、与えられた計算結果を超えて原因を決めつけないことが大切です。

<span id="finished-transfer-case"></span>

## 同じ個数を売っても、どの組を出したかで原価は変わる

同じ品物を生産時期の組ごとに管理しています。次の倉庫記録では、月初から持っていた品と当月完成の品で一個当たりの原価が違います。販売した組と個数は出荷票で特定でき、他に製品の増減はありません。

<figure id="finished-transfer-worksheet">
<figcaption id="finished-transfer-worksheet-caption">出荷票の番号から、売れた品の単位原価と倉庫に残る品の単位原価を照合します。</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="finished-transfer-worksheet-caption">
<table>
<thead><tr><th scope="col">製品の組</th><th scope="col">販売可能数・単価</th><th scope="col">出荷票の数量</th><th scope="col">月末の数量</th></tr></thead>
<tbody>
<tr><th scope="row">前月完成</th><td>12個・700円/個</td><td>10個</td><td>2個</td></tr>
<tr><th scope="row">当月完成</th><td>24個・900円/個</td><td>15個</td><td>9個</td></tr>
</tbody>
</table>
</div>
</figure>

販売したのは計25個で、売上原価は700円×10個＋900円×15個＝20,500円です。倉庫に残る11個は700円×2個＋900円×9個＝9,500円。両者の合計30,000円は、用意した36個の原価と一致します。この検算は、単位原価が異なる二組を別々に扱ったときに意味があります。

後日、出荷票に前月完成と書かれた10個のうち一個が、当月完成の組だったと判明しました。25個という販売数量が同じでも、売上原価はどう変わりますか。

<details>
<summary>考え方と答えを確認する</summary>
<p>売れた組は前月完成9個、当月完成16個になります。700円の品を一個減らし、900円の品を一個増やすので、売上原価は200円増えて20,700円です。用意した原価総額30,000円に変化はなく、月末製品は9,300円に減ります。</p>
</details>

<section class="guided-lesson" id="guided-finished" aria-labelledby="guided-finished-title">
<h3 id="guided-finished-title">途中で確認　販売明細からロット別の売上原価を求める</h3>
<p id="guided-finished-prompt">月初製品は20個で1個当たり700円。当月完成は40個で1個当たり850円です。確認した出荷票に、月初のロットから14個、当月完成ロットから24個を販売したとあります。他の増減はありません。売上原価はいくらですか。</p>
<form data-guided-practice data-expected="30200" data-guided-hint="各ロットの販売数にそれぞれの単価を掛けます。38個に同じ単価は使いません。" aria-labelledby="guided-finished-title" aria-describedby="guided-finished-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-finished-input">答え（円）</label> <input id="guided-finished-input" name="answer" aria-describedby="guided-finished-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>月初ロット14×700＝9,800円と当月完成ロット24×850＝20,400円の合計30,200円です。残る額17,800円と足すと、販売可能原価48,000円に戻ります。</p>
</details>
</section>

### 自力で数量と金額を照合する

練習A：月初製品24,000円、当月完成156,000円、月末製品36,000円です。売上原価を求めてください。解答は24,000＋156,000−36,000＝144,000円です。144,000＋36,000＝180,000円と戻して確認します。

練習B：月初在庫なし、均一な製品240個の完成原価168,000円、販売210個です。月末数量は30個、単位原価は700円です。月末原価は21,000円、売上原価は147,000円になります。販売単価が示されていなくても、この二つの原価は求められます。

練習C：月初製品28,000円、売上原価182,000円、月末製品46,000円なら、当月完成原価は200,000円です。182,000＋46,000で製品原価全体228,000円を作り、そのうち月初からある28,000円を除きます。求めるものを「完成」と「販売」のどちらかで言い直してから式を書きましょう。

製品の段階を説明できたら、売上高と売上原価の差へ進めます。次の課では、製造に使った費用と販売・管理の費用をどの行へ置くかを確かめながら、損益計算書を組み立てます。

## 公式資料

- [日本商工会議所：原価計算初級 出題範囲・内容](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)：在庫の原価、売上原価の計算。
- [日本商工会議所：上位級とのつながり](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)：製品・サービス別の利益を学ぶ位置付け。

資料確認日：2026年12月2日。数値例と練習問題は独自に作成しています。
