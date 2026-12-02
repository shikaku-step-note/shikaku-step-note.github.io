---
{
  "stableId": "cb2-contribution",
  "qualification": "cost-beginner",
  "title": "貢献利益と貢献利益率の求め方",
  "description": "売上高から変動費を引いて貢献利益を求め、売上高に占める割合を計算します。同じ売上でも販売経路で変動費が変わる場合の読み方も学びます。",
  "order": 24,
  "unit": 4,
  "minutes": 99,
  "sample": false,
  "subject": "cost",
  "syllabus": [
    2
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材",
  "updated": "2026-12-02",
  "objectives": [
    "単位貢献利益と貢献利益総額を計算する",
    "変動販売費を含む費用区分で営業利益を求める",
    "貢献利益率と追加販売による利益の変化を説明する"
  ],
  "prerequisite": "変動費・固定費、売上総利益と営業利益の違いを復習してください。",
  "keywords": [
    "貢献利益",
    "単位貢献利益",
    "貢献利益率",
    "変動費率",
    "営業利益",
    "変動販売費",
    "固定費回収",
    "貢献利益率の求め方"
  ],
  "glossary": [
    {
      "term": "貢献利益",
      "definition": "売上高から変動費を控除した額。固定費の回収と営業利益に充てられる。"
    },
    {
      "term": "単位貢献利益",
      "definition": "販売一単位当たりの売価から、その一単位に対応する変動費を引いた額。"
    },
    {
      "term": "貢献利益率",
      "definition": "貢献利益を売上高で割った割合。売上高に占める固定費回収・利益への貢献部分を示す。"
    },
    {
      "term": "変動費率",
      "definition": "変動費を売上高で割った割合。同じ区分なら貢献利益率との和は1。"
    },
    {
      "term": "営業利益",
      "definition": "本業の売上高から売上原価と販売費および一般管理費を引いた利益。CVPの同一前提では貢献利益から固定費を引いて求める。"
    },
    {
      "term": "変動販売費",
      "definition": "販売数量や売上高などに比例して発生する販売費。CVPでは変動費に含める。"
    },
    {
      "term": "固定費回収",
      "definition": "貢献利益により、その期間の固定費をまかなうこと。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "contribution",
      "term": "貢献利益",
      "definition": "売上高から、販売数量などとともに増減する変動費を差し引いた金額。"
    },
    {
      "id": "contribution-rate",
      "term": "貢献利益率",
      "definition": "売上高のうち、変動費を差し引いた後に残る貢献利益の割合。"
    },
    {
      "id": "fixed-cost",
      "term": "固定費",
      "definition": "想定した期間と活動量の範囲で一定とする費用。貢献利益から引くと営業利益になります。"
    }
  ]
}
---

<span id="first-reading"></span>

<a class="lesson-term" data-lesson-term href="#lesson-term-contribution">貢献利益</a>は、売上高から販売数量に応じて発生する変動費を引いた金額です。売るたびに生じる材料費や販売手数料をまず回収し、残った金額を、家賃などの<a class="lesson-term" data-lesson-term href="#lesson-term-fixed-cost">固定費</a>の負担に充てます。貢献利益が固定費を上回れば、その差が営業利益です。

一個当たりの額は、同じ条件で販売を一個増やすと固定費の回収にいくら回るかを示します。一方、<a class="lesson-term" data-lesson-term href="#lesson-term-contribution-rate">貢献利益率</a>は、売上高のうち貢献利益が占める割合です。売価や手数料が違う販売経路を合わせるときは、経路ごとに貢献利益を計算し、合計した貢献利益を合計売上高で割ります。この章の一種類の製品を使う設例では生産と販売の数量は同じで、在庫は増減せず、単価や固定費は指定の範囲で一定とします。

<span id="objective-1"></span>

## 売上高を、変動費と残る金額に分ける

一個の売価が1,000円、変動費が600円なら、一個売れるごとに1,000−600＝400円が残ります。この400円が単位貢献利益です。500個売れれば貢献利益総額は400×500＝200,000円となります。固定費が140,000円なら、それを差し引いた60,000円が営業利益です。

営業利益の式は「営業利益＝（売価−単位変動費）×販売数量−固定費」です。かっこの中で一個当たりの残りを作り、数量を掛けて月の総額にし、最後に月の固定費を一回だけ引きます。固定費は一個売るごとに追加で発生する費用という条件ではないため、この順序に意味があります。

<figure id="unit4-contribution-model">
<figcaption id="unit4-contribution-model-caption">売上高を変動費と貢献利益に分けて読む</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit4-contribution-model-caption">

| 月の損益 | 計算 | 金額 |
| --- | --- | ---: |
| 売上高 | 1,000×500 | 500,000円 |
| 変動費 | 600×500 | 300,000円 |
| 貢献利益 | 500,000−300,000 | 200,000円 |
| 固定費 | 月額 | 140,000円 |
| 営業利益 | 200,000−140,000 | 60,000円 |

</div>
</figure>

表の貢献利益200,000円を、そのまま最終的な利益としないようにします。固定費を回収する前の中間段階だからです。逆に赤字の月でも貢献利益が正のことがあります。固定費が250,000円なら営業損失50,000円ですが、販売によって変動費を超える200,000円は得られています。

<span id="worked-1"></span>

### 例題1：販売が増えたときの利益増加を説明する

一食900円のランチについて、変動費を一食540円、月の固定費を162,000円とします。600食を販売した月の貢献利益と営業利益を求め、さらに700食の場合と比べます。

一食当たりの貢献利益は900−540＝360円です。600食では貢献利益216,000円、営業利益54,000円です。700食なら貢献利益252,000円、営業利益90,000円となります。販売が100食増えたことで、営業利益は36,000円増えました。

売上高は90,000円増えますが、同時に変動費も54,000円増えます。差36,000円だけが営業利益の増加になります。これを100食×360円で直接確かめられます。固定費総額は両方で162,000円のため、増分の比較では相殺されます。売上増をそのまま利益増と読まないことが、この計算の目的です。

<span id="objective-2"></span>

## 費用の名称だけでなく、変動する部分を集める

CVP分析では、材料費だけを変動費とするとは限りません。販売一件ごとの配送代、販売数量に応じる手数料なども、問題の条件が比例関係なら変動費です。一方、製造部門の費用であっても、月額一定の設備賃借料は固定費になることがあります。

売上総利益は「売上高−売上原価」であり、製造・販売という役割で費用を分けた損益計算の途中の利益です。貢献利益は「売上高−変動費」で、費用の数量への反応により区分します。二つは費用の集め方が違うため、同じ金額になるとは限りません。名称が似ていても、どの費用を引いた段階かを見ます。

<span id="worked-2"></span>

### 例題2：変動販売費も差し引いてから固定費を引く

製品を一個2,000円で400個販売しました。製造・販売数量は同じで在庫はありません。製造費は一個当たり変動費900円と月の固定費120,000円、販売費は一個当たり変動費100円と月の固定費60,000円です。

CVPでは単位変動費を900＋100＝1,000円にまとめます。単位貢献利益は2,000−1,000＝1,000円、総額400,000円です。固定費総額180,000円を控除して、営業利益220,000円となります。販売費100円を見落とすと、400個×100円＝40,000円だけ利益を過大に求めます。

役割別の損益でも検算します。売上高800,000円、売上原価は900×400＋120,000＝480,000円なので、売上総利益は320,000円です。販売費および一般管理費は100×400＋60,000＝100,000円。営業利益は320,000−100,000＝220,000円で一致します。

貢献利益400,000円と売上総利益320,000円は異なりますが、同じ期間のすべての費用を一回ずつ引いた営業利益は一致します。製造固定費を先に引くか、販売変動費を先に引くかという表示の違いです。在庫が変わらない前提が、この照合を単純にしています。

## 割合は売上高を分母にして計算する

貢献利益率は「貢献利益÷売上高」です。売上高100円のうち、変動費をまかなった後に何円残るかを割合で示します。貢献利益200,000円、売上高500,000円なら率は0.4、すなわち40％です。変動費率は300,000÷500,000＝60％となり、合計100％になります。

ここで200,000÷300,000を計算すると、変動費に対する割合になってしまいます。率の名前だけで暗記せず、売上高全体を変動費と貢献利益に分けた図を思い浮かべてください。同じ単価が維持される一製品なら、単位貢献利益÷売価でも同じ率が求まります。

貢献利益率40％という結果は、売上高そのものが40％増えるという意味ではありません。同じ条件の売上高が10,000円増えれば、貢献利益は4,000円増え、固定費が同額なら営業利益も4,000円増えると読めます。割合を金額へ戻す段階まで練習しておくと、次課の損益分岐点の計算につながります。

<span id="objective-3"></span>

## 一個当たりと割合のどちらでも損益を確かめる

<span id="worked-3"></span>

### 例題3：売上高から貢献利益率を使って利益を求める

修理サービスの月の売上高は750,000円です。変動費率は売上高の48％で、固定費総額は300,000円とします。サービスの構成や価格条件が同じで、この費用率が維持される範囲の問題です。

変動費は750,000×0.48＝360,000円。貢献利益は390,000円で、率は52％です。営業利益は390,000−300,000＝90,000円となります。「1−変動費率」で先に52％を求め、750,000×0.52−300,000としても同じ答えです。

売上高が100,000円増えた場合、増える貢献利益は100,000×0.52＝52,000円です。追加の固定費がなければ営業利益は142,000円になります。確認として、850,000×0.52−300,000＝142,000円を計算します。変動費率48％をそのまま利益率として掛けると、残る側と消費する側が入れ替わるので注意します。

## 貢献利益が小さい、または負になる条件を読む

売価800円、単位変動費800円なら、一個当たりの貢献利益は0円です。何個売っても、その販売だけでは固定費の回収額が増えません。固定費がある限り、数量を増やすだけで黒字になる計画は立ちません。さらに単位変動費が850円なら貢献利益は−50円となり、追加販売のたびに損失が拡大します。

この結果から、現実の商品の取り扱いを即断することまではできません。販売を止めても固定費が残るか、他の商品の売上に影響するかなど、この課のモデルにない条件もあるためです。初級の計算では、与えられた条件で利益の変化を正しく説明するところまでを目標にします。

また、商品を二種類売る店では、商品ごとの単位貢献利益が違うことがあります。売上高が同じでも構成が変われば全体の貢献利益率は変わります。過去の全体率をそのまま将来へ使う問題では「販売構成が同じ」という条件が必要です。複数商品の計算は、各商品で求めて合計する方法を先に使うと安全です。

<span id="worked-contribution-channel-mix"></span>

### 応用例　売上高が同じとき、二つの販売経路から貢献利益を求める

売価が同じ商品でも、どの経路で売るかによって1個当たりの貢献利益は変わります。たとえば、窓口で売る分と通販サイトで売る分では、販売手数料や発送費が異なります。経路別に、売価から製造・販売の変動費を引いて単位貢献利益を求め、売れた個数を掛けて合計します。ここでは、同じ商品を二つの経路で売る場合に、一種類の商品で学んだ計算を応用します。

ある店は同じ商品を窓口と通販サイトで、どちらも1個1,000円で販売します。両方に共通する変動製造費は1個500円です。窓口では販売用の包装費が1個40円。通販では発送費が1個80円で、サイトの変動手数料が売上高の12％です。窓口の包装費40円は通販分にはかからず、両方を合わせた固定費総額は月174,000円です。製造数量と販売数量は同じで、在庫は変わりません。

#### 元の経路別集計から、単位貢献利益を求める

窓口では1,000−500−40＝460円/個が残ります。通販の手数料は1,000×0.12＝120円/個なので、通販で1個販売したときに残るのは1,000−500−80−120＝300円です。発送費と手数料は両方とも販売に応じてかかります。サイトの販売手数料も、単位貢献利益を求める段階で差し引きます。

販売数は500個です。最初の集計では窓口300個・通販200個でしたが、販売明細を照合したところ、窓口とした50個が実際には通販で売れたと分かりました。どちらも売価は1,000円なので、売上高は500,000円のままです。経路を訂正した場合の貢献利益率と営業利益を求めます。

**表　同じ売上高でも、販売経路ごとに残る金額が異なる**

<figure id="unit4-contribution-comparison">
<figcaption id="unit4-contribution-comparison-caption">売上高が同じでも貢献利益が変わる条件</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit4-contribution-comparison-caption">

| 集計欄 | 訂正前 | 訂正後 |
| --- | ---: | ---: |
| 窓口の貢献利益（460円/個） | 300個×460円＝138,000円 | 250個×460円＝115,000円 |
| 通販の貢献利益（300円/個） | 200個×300円＝60,000円 | 250個×300円＝75,000円 |
| 貢献利益 | 198,000円 | 190,000円 |
| 貢献利益率（売上高500,000円に対して） | 39.6％ | 38％ |
| 営業利益（固定費174,000円を控除） | 24,000円 | 16,000円 |

</div>
</figure>

窓口から通販に集計先が変わった50個について、1個当たり460−300＝160円ずつ貢献利益が下がります。減少額は50×160＝8,000円です。固定費総額は同じなので、営業利益も8,000円減ります。売上高だけを見て営業利益も同じと判断した場合、この費用差が抜けています。

#### 販売額と費用、二つの側から答えを確認する

訂正後の変動費を集めると、製造費は500個×500円＝250,000円、窓口の包装費は250個×40円＝10,000円、通販の発送・手数料は250個×（80＋120）円＝50,000円です。売上高から変動費310,000円と固定費174,000円を引くと、営業利益16,000円へ戻ります。

窓口は売上高の46％、通販は30％が貢献利益になります。二つの率を同じ重みで平均できるのは、二つの売上高が等しい場合です。訂正前に46％と30％を単純平均すると38％ですが、窓口だけで300,000円の売上があるため、全体の率は39.6％でした。最初に経路別の貢献利益を金額で合計し、その額を全体の売上高で割ると、経路や売価が違う資料でも分母を取り違えずに済みます。

<span id="contribution-transfer-case"></span>

## 手数料を引いた後で経路ごとの割合を計算する

ある店では、同じ商品を店頭と通販で販売しています。一個当たりの材料費は両方とも700円。店頭の売価は1,500円で手数料はなく、通販の売価は1,800円で、その10％が決済手数料になります。他に販売数に応じて増減する費用はありません。

<figure id="contribution-transfer-worksheet">
<figcaption id="contribution-transfer-worksheet-caption">同じ売上高でも、売る個数と手数料が違えば、固定費の回収に回る額は異なります。</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="contribution-transfer-worksheet-caption">
<table>
<thead><tr><th scope="col">販売経路</th><th scope="col">売上の計算</th><th scope="col">変動費の計算</th><th scope="col">貢献利益</th></tr></thead>
<tbody>
<tr><th scope="row">店頭60個</th><td>1,500円×60個＝90,000円</td><td>700円×60個＝42,000円</td><td>48,000円</td></tr>
<tr><th scope="row">通販50個</th><td>1,800円×50個＝90,000円</td><td>880円×50個＝44,000円</td><td>46,000円</td></tr>
</tbody>
</table>
</div>
</figure>

通販では、売価から手数料180円と材料費700円を引いて一個920円。店頭の一個800円より大きくなりますが、この月は店頭のほうが十個多く売れたので、経路別の貢献利益は店頭のほうが2,000円多く残りました。二経路を合わせた貢献利益率は、94,000円÷180,000円で約52.2％です。

販売予定のうち、一個分だけを店頭から通販に切り替えます。他の条件が同じなら、貢献利益はいくら増えますか。

<details>
<summary>考え方と答えを確認する</summary>
<p>通販の一個当たり貢献利益920円から、店頭の800円を引いた120円が増加額です。経路別の貢献利益総額をそのまま引き算せず、一個ずつ入れ替える条件に合わせて単位当たりで比べます。</p>
</details>

<section class="guided-lesson" id="guided-contribution" aria-labelledby="guided-contribution-title">
<h3 id="guided-contribution-title">途中で確認　販売経路ごとの貢献利益を合わせる</h3>
<p id="guided-contribution-prompt">同じ商品を2,000円で売ります。店頭の変動費は1個500円で100個販売、通販では1個500円と売価の20％の手数料がかかり50個販売。この月の貢献利益総額はいくらですか。</p>
<form data-guided-practice data-expected="205000" data-guided-hint="売価は同じでも1個当たりの変動費は異なります。店頭と通販の貢献利益を別々に計算します。" aria-labelledby="guided-contribution-title" aria-describedby="guided-contribution-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-contribution-input">答え（円）</label> <input id="guided-contribution-input" name="answer" aria-describedby="guided-contribution-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>店頭は（2,000−500）×100＝150,000円。通販は（2,000−500−400）×50＝55,000円。合計205,000円です。</p>
</details>
</section>

<!-- cb-upgrade-unit34:start -->

貢献利益は、売るために数量とともに増える費用をすべて引いた後の額です。販売手数料が売価の何％かで決まる場合は、経路ごとに円の手数料へ直してから材料費と合わせます。

<figure id="cb2-contribution-sale-statement" data-cb-visual-type="artifact"><svg viewBox="0 0 440 361" role="img" aria-labelledby="cb2-contribution-sale-statement-title cb2-contribution-sale-statement-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-contribution-sale-statement-title">通販1個の精算明細</title><desc id="cb2-contribution-sale-statement-desc">商品代金：1,800円。手数料の基準：商品代金の10％。手数料：180円。材料費は別の原価記録：700円</desc><path d="M25 15 H365 L415 65 V341 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">通販1個の精算明細</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">商品代金</text><text x="392" y="121" font-size="20" text-anchor="end">1,800円</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">手数料の基準</text><text x="392" y="185" font-size="20" text-anchor="end">商品代金の10％</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">手数料</text><text x="392" y="249" font-size="20" text-anchor="end">180円</text><rect x="40" y="263" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="285" font-size="18" text-anchor="start">材料費は別の原価記録</text><text x="392" y="313" font-size="20" text-anchor="end">700円</text></svg><figcaption>当月の別の固定費はこの1個の明細に含めていません。精算後の入金額1,620円を、そのまま貢献利益にしないようにします。</figcaption></figure>

<section class="cb-visual-lab" id="cb2-contribution-visual-lab" data-cb-lab aria-labelledby="cb2-contribution-visual-lab-heading">
<h3 id="cb2-contribution-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-contribution-visual-lab-intro">直前の店頭売価1,500円、通販売価1,800円、材料700円/個の例です。一個当たりを比べ、10％と20％は別の手数料条件として選びます。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-contribution-cb-choice-shop"><input type="radio" id="cb2-contribution-cb-choice-shop" name="cb2-contribution-cb-cases" data-cb-lab-choice value="shop" aria-describedby="cb2-contribution-visual-lab-intro" checked>店頭：手数料なし</label><label for="cb2-contribution-cb-choice-web"><input type="radio" id="cb2-contribution-cb-choice-web" name="cb2-contribution-cb-cases" data-cb-lab-choice value="web" aria-describedby="cb2-contribution-visual-lab-intro">通販：手数料10％</label><label for="cb2-contribution-cb-choice-fee20"><input type="radio" id="cb2-contribution-cb-choice-fee20" name="cb2-contribution-cb-cases" data-cb-lab-choice value="fee20" aria-describedby="cb2-contribution-visual-lab-intro">別条件：通販手数料20％</label></fieldset>
<div data-cb-lab-state="shop" data-cb-lab-label="店頭：手数料なし" data-cb-lab-summary="1個の売上1,500円から材料700円と手数料0円を引き、貢献利益は800円です。ここでは固定費をまだ引いていません。月の販売数を掛けた後で、月額の固定費を一回だけ引きます。"><figure id="cb2-contribution-state-shop" data-cb-visual-type="graph"><svg viewBox="0 0 440 272" role="img" aria-labelledby="cb2-contribution-state-shop-title cb2-contribution-state-shop-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-contribution-state-shop-title">1個の売上から残る金額</title><desc id="cb2-contribution-state-shop-desc">材料の変動費700円。手数料0円。貢献利益800円</desc><text x="20" y="28" font-size="20" text-anchor="start">1個の売上から残る金額</text><rect x="20" y="52" width="400" height="42" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="52" width="155.5556" height="42" fill="var(--navy)" stroke="var(--paper)" stroke-width="2"/><rect x="175.5556" y="52" width="0.0000" height="42" fill="var(--teal)" stroke="var(--paper)" stroke-width="2"/><rect x="175.5556" y="52" width="177.7778" height="42" fill="var(--muted)" stroke="var(--paper)" stroke-width="2"/><rect x="22" y="115" width="16" height="16" fill="var(--navy)"/><text x="50" y="130" font-size="18" text-anchor="start">材料の変動費</text><text x="420" y="130" font-size="18" text-anchor="end">700円</text><rect x="22" y="154" width="16" height="16" fill="var(--teal)"/><text x="50" y="169" font-size="18" text-anchor="start">手数料</text><text x="420" y="169" font-size="18" text-anchor="end">0円</text><rect x="22" y="193" width="16" height="16" fill="var(--muted)"/><text x="50" y="208" font-size="18" text-anchor="start">貢献利益</text><text x="420" y="208" font-size="18" text-anchor="end">800円</text><text x="20" y="260" font-size="18" text-anchor="start">棒の上限1,800円で比較する</text></svg><figcaption>全状態で0〜1,800円の同じ尺度です。売価が違う状態でも材料700円は同じ長さで、手数料と残る額を比較できます。</figcaption></figure><p>1個の売上1,500円から材料700円と手数料0円を引き、貢献利益は800円です。ここでは固定費をまだ引いていません。月の販売数を掛けた後で、月額の固定費を一回だけ引きます。</p></div>
<div data-cb-lab-state="web" data-cb-lab-label="通販：手数料10％" data-cb-lab-summary="1個の売上1,800円から材料700円と手数料180円を引き、貢献利益は920円です。ここでは固定費をまだ引いていません。月の販売数を掛けた後で、月額の固定費を一回だけ引きます。" hidden><figure id="cb2-contribution-state-web" data-cb-visual-type="graph"><svg viewBox="0 0 440 272" role="img" aria-labelledby="cb2-contribution-state-web-title cb2-contribution-state-web-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-contribution-state-web-title">1個の売上から残る金額</title><desc id="cb2-contribution-state-web-desc">材料の変動費700円。手数料180円。貢献利益920円</desc><text x="20" y="28" font-size="20" text-anchor="start">1個の売上から残る金額</text><rect x="20" y="52" width="400" height="42" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="52" width="155.5556" height="42" fill="var(--navy)" stroke="var(--paper)" stroke-width="2"/><rect x="175.5556" y="52" width="40.0000" height="42" fill="var(--teal)" stroke="var(--paper)" stroke-width="2"/><rect x="215.5556" y="52" width="204.4444" height="42" fill="var(--muted)" stroke="var(--paper)" stroke-width="2"/><rect x="22" y="115" width="16" height="16" fill="var(--navy)"/><text x="50" y="130" font-size="18" text-anchor="start">材料の変動費</text><text x="420" y="130" font-size="18" text-anchor="end">700円</text><rect x="22" y="154" width="16" height="16" fill="var(--teal)"/><text x="50" y="169" font-size="18" text-anchor="start">手数料</text><text x="420" y="169" font-size="18" text-anchor="end">180円</text><rect x="22" y="193" width="16" height="16" fill="var(--muted)"/><text x="50" y="208" font-size="18" text-anchor="start">貢献利益</text><text x="420" y="208" font-size="18" text-anchor="end">920円</text><text x="20" y="260" font-size="18" text-anchor="start">棒の上限1,800円で比較する</text></svg><figcaption>全状態で0〜1,800円の同じ尺度です。売価が違う状態でも材料700円は同じ長さで、手数料と残る額を比較できます。</figcaption></figure><p>1個の売上1,800円から材料700円と手数料180円を引き、貢献利益は920円です。ここでは固定費をまだ引いていません。月の販売数を掛けた後で、月額の固定費を一回だけ引きます。</p></div>
<div data-cb-lab-state="fee20" data-cb-lab-label="別条件：通販手数料20％" data-cb-lab-summary="1個の売上1,800円から材料700円と手数料360円を引き、貢献利益は740円です。売価が店頭より高くても、20％の手数料なら残る額は店頭800円を下回ります。経路の名前や売価だけで判断しません。" hidden><figure id="cb2-contribution-state-fee20" data-cb-visual-type="graph"><svg viewBox="0 0 440 272" role="img" aria-labelledby="cb2-contribution-state-fee20-title cb2-contribution-state-fee20-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-contribution-state-fee20-title">1個の売上から残る金額</title><desc id="cb2-contribution-state-fee20-desc">材料の変動費700円。手数料360円。貢献利益740円</desc><text x="20" y="28" font-size="20" text-anchor="start">1個の売上から残る金額</text><rect x="20" y="52" width="400" height="42" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="52" width="155.5556" height="42" fill="var(--navy)" stroke="var(--paper)" stroke-width="2"/><rect x="175.5556" y="52" width="80.0000" height="42" fill="var(--teal)" stroke="var(--paper)" stroke-width="2"/><rect x="255.5556" y="52" width="164.4444" height="42" fill="var(--muted)" stroke="var(--paper)" stroke-width="2"/><rect x="22" y="115" width="16" height="16" fill="var(--navy)"/><text x="50" y="130" font-size="18" text-anchor="start">材料の変動費</text><text x="420" y="130" font-size="18" text-anchor="end">700円</text><rect x="22" y="154" width="16" height="16" fill="var(--teal)"/><text x="50" y="169" font-size="18" text-anchor="start">手数料</text><text x="420" y="169" font-size="18" text-anchor="end">360円</text><rect x="22" y="193" width="16" height="16" fill="var(--muted)"/><text x="50" y="208" font-size="18" text-anchor="start">貢献利益</text><text x="420" y="208" font-size="18" text-anchor="end">740円</text><text x="20" y="260" font-size="18" text-anchor="start">棒の上限1,800円で比較する</text></svg><figcaption>全状態で0〜1,800円の同じ尺度です。売価が違う状態でも材料700円は同じ長さで、手数料と残る額を比較できます。</figcaption></figure><p>1個の売上1,800円から材料700円と手数料360円を引き、貢献利益は740円です。売価が店頭より高くても、20％の手数料なら残る額は店頭800円を下回ります。経路の名前や売価だけで判断しません。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>店頭：手数料なし</dt><dd>1個の売上1,500円から材料700円と手数料0円を引き、貢献利益は800円です。ここでは固定費をまだ引いていません。月の販売数を掛けた後で、月額の固定費を一回だけ引きます。</dd><dt>通販：手数料10％</dt><dd>1個の売上1,800円から材料700円と手数料180円を引き、貢献利益は920円です。ここでは固定費をまだ引いていません。月の販売数を掛けた後で、月額の固定費を一回だけ引きます。</dd><dt>別条件：通販手数料20％</dt><dd>1個の売上1,800円から材料700円と手数料360円を引き、貢献利益は740円です。売価が店頭より高くても、20％の手数料なら残る額は店頭800円を下回ります。経路の名前や売価だけで判断しません。</dd></dl></details></section>

<!-- cb-upgrade-unit34:end -->

## 手順を少しずつ自分で補う練習

一個1,500円、変動製造費700円、変動販売費200円、固定費総額210,000円、販売数量500個とします。まず単位変動費は何円かを自分でまとめます。700＋200＝900円なので、一個当たり600円が残ります。貢献利益総額は300,000円、営業利益90,000円です。

次は答えを見ず、貢献利益率と、販売が50個減った場合の営業利益を求めてください。貢献利益率は600÷1,500＝40％です。50個減ると貢献利益が30,000円減り、営業利益60,000円となります。450個で最初から計算した600×450−210,000とも一致します。

問題を解き終えたら、固定費を二重に引いていないか、変動販売費を集計したか、割合の分母が売上高かを確認してください。貢献利益が「どの費用を差し引いた後の金額か」を説明できれば、損益分岐点や目標利益も同じ関係から導けます。

## 資料に変動費総額しかないときの読み方

販売数量800個、売上高1,040,000円、変動費総額624,000円なら、売価は1,300円、単位変動費780円です。単位貢献利益520円を800個に掛けると416,000円となり、売上高−変動費総額の416,000円へ戻ります。総額から単価へ割るときも、両方の数量が同じ対象かを確認します。

たとえば製造数量1,000個、販売数量800個で、624,000円が当月の製造変動費総額なら、単純に800個で割るとは限りません。何に対応する費用かが違うためです。本課の例は在庫増減がない条件なので同じ数量を使えますが、条件が変わった問題へそのまま持ち込まないようにします。

## 固定費を回収する前後を、数量の表から読む

単位貢献利益500円、固定費200,000円の場合、200個の貢献利益100,000円では営業損失100,000円です。400個では貢献利益200,000円と固定費が同額で利益0円、600個では貢献利益300,000円から固定費を引いて100,000円の利益となります。

いずれも一個追加で売れると利益は500円ずつ増えます。赤字の期間だけ固定費を二回引いたり、黒字になった後に固定費を消したりはしません。貢献利益の総額が固定費より小さいか、等しいか、大きいかで損益を読みます。次課の分岐点は、この真ん中の数量を逆算する課題です。

自分で「変動費の回収が終わった残り」「固定費まで回収した残り」と二つの段階を説明してみてください。用語を覚えるだけより、表のどの行を求める問題かを選びやすくなります。

## 公式資料

日本商工会議所の[原価計算初級・出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)と[出題内容の説明](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)を2026年12月2日に確認しています。例題と練習問題の数値・文章は本教材の独自作成です。
