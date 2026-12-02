---
{
  "stableId": "cb2-break-even",
  "qualification": "cost-beginner",
  "title": "損益分岐点の求め方｜販売数量と売上高",
  "description": "利益ゼロになる販売数量と売上高を計算します。貢献利益の額・割合を使い分け、理論上の値と実際に売れる整数の数量を照合します。",
  "order": 25,
  "unit": 4,
  "minutes": 104,
  "sample": false,
  "subject": "cost",
  "syllabus": [
    2
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材",
  "updated": "2026-12-02",
  "objectives": [
    "貢献利益と固定費が等しくなる損益分岐点を求める",
    "数量と売上高の計算を使い分けて結果を検算する",
    "整数制約と貢献利益が正でない場合を区別する"
  ],
  "prerequisite": "単位貢献利益、貢献利益率、営業利益の計算を復習してください。",
  "keywords": [
    "損益分岐点",
    "損益分岐点数量",
    "損益分岐点売上高",
    "黒字",
    "赤字",
    "非赤字数量",
    "切上げ",
    "損益分岐点の求め方"
  ],
  "glossary": [
    {
      "term": "損益分岐点",
      "definition": "売上高と総費用が等しく、営業利益が0になる活動水準。"
    },
    {
      "term": "損益分岐点数量",
      "definition": "単位貢献利益が正のモデルで、固定費総額を単位貢献利益で割って求める理論上の数量。"
    },
    {
      "term": "損益分岐点売上高",
      "definition": "貢献利益率が正のモデルで、固定費総額を貢献利益率で割って求める売上高。"
    },
    {
      "term": "黒字",
      "definition": "この課では、営業利益が0より大きい状態。"
    },
    {
      "term": "赤字",
      "definition": "この課では、営業利益が0より小さい状態。"
    },
    {
      "term": "非赤字数量",
      "definition": "この課の整数制約の下で、営業利益が0以上になる最小の販売数量。"
    },
    {
      "term": "切上げ",
      "definition": "整数でしか販売できない条件で、計算上の必要数量の端数を上の整数に進める処理。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "break-even",
      "term": "損益分岐点",
      "definition": "想定した価格と費用の下で、売上高と総費用が等しくなる販売量・売上高。"
    },
    {
      "id": "unit-contribution",
      "term": "一個当たり貢献利益",
      "definition": "一個の売価から一個当たりの変動費を引いた金額。"
    },
    {
      "id": "minimum-units",
      "term": "最小販売数量",
      "definition": "所定の条件を満たす最も小さい整数の販売数。必要数の理論値に端数があれば切り上げます。"
    }
  ]
}
---

<span id="first-reading"></span>

<a class="lesson-term" data-lesson-term href="#lesson-term-break-even">損益分岐点</a>は、売上が変動費と固定費をちょうどまかない、営業利益が0円になる販売水準です。一個売るごとに受け取る売価から、その一個の変動費を差し引いた金額が<a class="lesson-term" data-lesson-term href="#lesson-term-unit-contribution">一個当たり貢献利益</a>です。固定費をその金額で割れば、固定費を回収するのに何個分が必要か分かります。

製品を整数の個数でしか売れないときは、計算で求めた数量と、赤字を避けられる<a class="lesson-term" data-lesson-term href="#lesson-term-minimum-units">最小販売数量</a>を分けます。分岐点が端数なら、前後の二つの整数を利益の式に入れてください。そうすると、少ないほうでは固定費が残り、多いほうでは回収できるかを確認できます。以下の基本例では単価と固定費は月内で一定、在庫の増減はなく、赤字でないとは営業利益が0円以上であることを指します。

<span id="objective-1"></span>

## 固定費を一個ずつ回収していくと考える

売価1,000円、単位変動費600円なら、一個売るごとに400円が固定費の回収と利益に使えます。固定費が120,000円なら、120,000÷400＝300個分の貢献利益でちょうど回収できます。これが損益分岐点数量です。

利益の式でたどると、400×数量−120,000＝0です。両辺に120,000を足して「400×数量＝120,000」、さらに400で割って300個となります。単位も、円を円／個で割るので個になります。売価1,000円で割ると120個ですが、それでは売るたびに必要な600円の変動費を無視するため、固定費を回収できません。

固定費120,000円を変動費600円で割る200個も誤りです。600円は売上から使ってしまう金額であり、固定費へ回せる残りではありません。どの数字で割るか迷ったら、売価から変動費を引き、一個が固定費を何円まかなうのかを先に示してください。

<span id="worked-1"></span>

### 例題1：分岐点と、その前後の損益を確かめる

一個1,200円、単位変動費750円、月の固定費180,000円です。単位貢献利益は450円なので、損益分岐点数量は180,000÷450＝400個です。損益分岐点売上高は1,200×400＝480,000円となります。

400個の変動費は750×400＝300,000円。これに固定費180,000円を足すと480,000円で、売上高と一致します。貢献利益180,000円と固定費180,000円を比べる確認でも、営業利益0円を説明できます。

390個では450×390−180,000＝−4,500円、410個では4,500円です。分岐点から10個ずれると、10個×450円だけ利益が変わります。分岐点を境に利益の符号が変わることまで確認すれば、単に割り算をしただけで終わりません。

<figure id="unit4-break-even-model">
<figcaption id="unit4-break-even-model-caption">損益分岐点と前後の数量で動く利益</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit4-break-even-model-caption">

| 販売数量 | 売上高 | 貢献利益 | 営業利益 |
| ---: | ---: | ---: | ---: |
| 390個 | 468,000円 | 175,500円 | −4,500円 |
| 400個 | 480,000円 | 180,000円 | 0円 |
| 410個 | 492,000円 | 184,500円 | 4,500円 |

</div>
</figure>

<span id="objective-2"></span>

## 売上高を求めるときは、貢献利益率で割る

販売数量ではなく、売上高と変動費率が資料にあることもあります。売上高のうち、固定費をまかなう部分が貢献利益率です。率が40％なら、売上高100円ごとに40円が残ります。固定費200,000円を回収する売上高は200,000÷0.4＝500,000円です。

「損益分岐点売上高＝固定費÷貢献利益率」となります。率を40のままで割ると5,000円という100分の1の結果になります。百分率40％は0.4として計算し、結果の売上高に0.4を掛けて固定費へ戻せるかを確かめます。

<span id="worked-2"></span>

### 例題2：売上高の式と数量の式を照合する

一回2,500円のサービスで、変動費率は売上高の60％、固定費は月300,000円です。貢献利益率は1−0.6＝0.4なので、損益分岐点売上高は750,000円です。

一回の変動費は2,500×0.6＝1,500円、単位貢献利益は1,000円です。数量で求めると300,000÷1,000＝300回。300回×2,500円は750,000円となり、売上高で直接求めた値と一致します。750,000円の変動費450,000円と固定費300,000円の合計も750,000円です。

この二重の計算は、率の取り違えを見つけるのに役立ちます。変動費率60％で割った500,000円では、貢献利益が200,000円にしかならず、固定費を100,000円回収できません。売上高に対して残る割合を使うことを、結果からも確かめてください。

## 数量が端数になるとき、何を求めているかで答えを選ぶ

理論上の損益分岐点数量は端数でも表せます。しかし、机一台、講座一件など一単位を分けて売れない条件では、損失を出さない最小数量は端数を切り上げます。これは分岐点そのものを整数へ変えたのではなく、実行できる数量の制約を加えた答えです。

一方、計算上の分岐点がちょうど整数なら、その数量で利益は0です。「赤字にしない最小数量」ならそのままですが、「利益を0より大きくする最小数量」なら、さらに一個増やす必要があります。切上げの指示だけ覚えると、この区別を落としやすくなります。

<span id="worked-3"></span>

### 例題3：理論値と実際に売れる最小個数を区別する

売価1,100円、単位変動費650円、固定費100,000円とします。単位貢献利益は450円です。理論上の分岐点数量は100,000÷450＝222.222…個です。整数個でしか売れないなら、非赤字の最小数量は223個となります。

222個の営業利益は450×222−100,000＝−100円です。223個なら350円なので、223個が最小であることを前後二つの値で確認できます。理論上の分岐点売上高は約244,444.44円、223個を売る売上高は245,300円です。この二つを同じ金額として書かないでください。

別の条件で固定費が99,900円なら、99,900÷450＝222個が理論上の分岐点です。非赤字の最小は222個ですが、正の利益を得る最小は223個です。「少なくとも目標を満たす」という不等式を考えると、丸める理由を説明できます。

<span id="objective-3"></span>

<span id="worked-break-even-nonpositive"></span>

## 貢献利益が正でなければ、同じ割り算は使わない

固定費が正で、単位貢献利益が0円なら、何個売っても固定費を回収できません。利益は常に固定費のマイナスです。0で割って数量を求めることはできないので、「この条件では有限の販売数量で損益分岐点に達しない」と説明します。

単位貢献利益がマイナスの場合には、売るほど利益が下がります。固定費が正なら、販売数量を0以上に増やしても損益は0になりません。固定費を負の貢献利益で割ると負の数量が出ますが、販売可能な数量ではありません。計算上の式の解と、事業の活動量として意味のある解を分けて考えます。

たとえば売価700円、単位変動費760円、固定費48,000円なら、100個販売時の利益は−60×100−48,000＝−54,000円です。200個なら−60,000円です。数量拡大だけで黒字化する計画は、この条件の範囲では成立しません。売価や費用条件が変わるなら、それは新しいモデルとして計算します。

## 図を使わなくても、二本の式から位置を判断できる

売上高は「売価×数量」、総費用は「単位変動費×数量＋固定費」です。数量0では売上高0円、総費用は固定費総額から始まります。売価が単位変動費より大きければ、数量を増やすほど二本の差が縮まり、交わった後は売上高が総費用を上回ります。

この関係は表でも確認できます。グラフを見たときは、横軸が数量か売上高か、縦軸が何円かを読みます。固定費を示す高さ、変動費を加える傾き、売上高の傾きを区別すれば、なぜ固定費が増えると分岐点が上がるかも説明できます。率や金額だけでなく、関係を言葉にする練習もしておきましょう。

<span id="worked-break-even-reconstruct-two-months"></span>

## 応用例題：二か月の販売記録から損益分岐点を求める

原価の明細が手元になく、販売数量と営業利益だけが分かることがあります。月が変わっても同じ固定費がかかり、売価と単位変動費が一定なら、二か月の利益の差から「一個売ると利益が何円増えるか」を求められます。その額を使って固定費を割り出せば、損益分岐点の計算に進めます。

ある店では一種類の製品を1個1,200円で販売しています。月間販売数量が200〜400個の範囲では、月の固定費と単位変動費はいずれも一定とします。以下の営業利益には、当月分の変動費と固定費がすべて反映されています。

**表：売価と費用条件が同じ二か月の販売記録**

<figure id="unit4-break-even-comparison">
<figcaption id="unit4-break-even-comparison-caption">実績から逆算した分岐点の照合</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit4-break-even-comparison-caption">

| 記録 | 販売数量 | 売上高 | 営業利益 |
| --- | ---: | ---: | ---: |
| ある月 | 240個 | 288,000円 | −24,000円 |
| 別の月 | 360個 | 432,000円 | 30,000円 |
| 二か月の差 | ＋120個 | ＋144,000円 | ＋54,000円 |

</div>
</figure>

**手順1　利益の差から単位貢献利益を求める。** 数量が120個増えると、営業利益は−24,000円から30,000円へ54,000円増えています。固定費は両月で同額なので、営業利益の差には固定費が残りません。営業利益の増加額54,000円を販売数量の増加分120個で割ると、単位貢献利益は450円です。また、売価1,200円と単位貢献利益450円の差から、単位変動費は750円と分かります。

**手順2　どちらかの月で固定費を求める。** 240個の月の貢献利益は450×240＝108,000円です。ここから固定費を引くと営業利益−24,000円になるため、固定費は108,000−（−24,000）＝132,000円となります。赤字の月は、貢献利益が固定費に24,000円届かなかったということです。360個の月でも450×360−30,000＝132,000円と確かめられます。

**手順3　答えを損益の式へ戻す。** 利益がちょうど0になる理論上の数量は132,000÷450＝293と3分の1個で、損益分岐点売上高は352,000円です。整数個でしか売れない条件では、293個の営業利益は−150円、294個では300円となり、赤字を出さない最小数量は294個です。このときの売上高352,800円は、理論上の分岐点売上高とは区別します。

二か月の差を使える根拠は、数量以外の条件がそろっていることです。途中で売価が変わったり、販売量に合わせて追加の固定費が発生したりすると、54,000円の差にはその影響も含まれます。二か月分の数字だけで単位貢献利益を割り出す前に、費用と売価の前提を読み取ります。

<span id="break-even-transfer-case"></span>

## 固定費の契約が変わる場合は、答えの数量を条件に戻す

品物を一個売ると売価1,100円から単位変動費650円を回収でき、一個450円が残ります。月500個までは固定費240,000円、501個以上の月は追加契約が必要で330,000円です。どちらでも一個当たり450円の貢献利益は同じです。

<figure id="break-even-transfer-worksheet">
<figcaption id="break-even-transfer-worksheet-caption">分岐点を出したときに使った固定費が、答えの数量でも適用されるか確認します。</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="break-even-transfer-worksheet-caption">
<table>
<thead><tr><th scope="col">条件</th><th scope="col">固定費÷450円</th><th scope="col">求めた数量を当てはめた結果</th></tr></thead>
<tbody>
<tr><th scope="row">月500個まで</th><td>約533.33個</td><td>500個を超えるので、この契約の分岐点にできない</td></tr>
<tr><th scope="row">月501個以上</th><td>約733.33個</td><td>501個以上なので、この契約で使用できる</td></tr>
</tbody>
</table>
</div>
</figure>

月500個までの範囲では、最も多い500個を売っても450円×500個−240,000円＝−15,000円です。整数の最小販売数量は、もう一つの契約を使う734個。733個なら営業損失150円、734個なら営業利益300円になります。「小さいほうの固定費で割る」と533.33個が出ますが、その数量は小さい固定費で営業できる範囲に入りません。

<figure id="break-even-capacity-graph">
<svg viewBox="0 0 440 260" width="440" height="260" style="max-width:100%;height:auto" role="img" aria-labelledby="break-even-capacity-title break-even-capacity-desc" xmlns="http://www.w3.org/2000/svg">
<title id="break-even-capacity-title">契約が切り替わるときの販売数量と営業利益</title>
<desc id="break-even-capacity-desc">500個では損失15,000円。501個で契約が切り替わると損失104,550円に増え、そこから販売数が増えるにつれ赤字が減ります。利益がゼロになる線と交わるのは733個と734個の間です。</desc>
<g fill="none" stroke="currentColor" stroke-width="1">
<path d="M62 45V226H402"/>
<path d="M62 113H402" stroke-dasharray="4 3" opacity=".62"/>
<path d="M142 55V226" stroke-dasharray="2 4" opacity=".65"/>
<path d="M142 128V218" stroke-dasharray="3 4" opacity=".55"/>
</g>
<g fill="none" stroke="var(--teal, currentColor)" stroke-width="3.5" stroke-linecap="round">
<path d="M62 173L142 128"/>
<path d="M143 218L382 83"/>
</g>
<g fill="currentColor">
<circle cx="142" cy="128" r="4"/>
<circle cx="143" cy="218" r="4"/>
<circle cx="329" cy="113" r="4"/>
</g>
<g fill="currentColor" font-size="15" font-family="sans-serif">
<text x="16" y="22">営業利益</text>
<text x="51" y="118" text-anchor="end">0円</text>
<text x="106" y="46">契約の切替</text>
<text x="158" y="144">500個の利益</text>
<text x="160" y="210">501個の利益</text>
<text x="335" y="132">分岐点</text>
<text x="57" y="246">400</text>
<text x="128" y="246">500</text>
<text x="382" y="246" text-anchor="middle">800個</text>
</g>
</svg>
<figcaption>販売数量と営業利益の関係（400〜800個）。縦の点線は契約の境目です。追加の固定費がかかると、利益の線は501個で下がります。そこから一個ずつ増やし、利益0円の線を越える最初の整数が734個です。</figcaption>
</figure>

もし設備の都合で月700個までしか売れないなら、分岐点の計算が合っていても、この条件で赤字を避けられますか。

<details>
<summary>考え方と答えを確認する</summary>
<p>避けられません。501個以上の契約となる範囲で最多の700個を売っても、450円×700個−330,000円＝−15,000円です。分岐点が求められることと、その数量を実際に売れることは別の判断です。</p>
</details>

<section class="guided-lesson" id="guided-break-even" aria-labelledby="guided-break-even-title">
<h3 id="guided-break-even-title">途中で確認　整数で赤字を避けられる数量を求める</h3>
<p id="guided-break-even-prompt">1件の売価1,800円、単位変動費700円、月固定費135,000円です。価格と費用が変わらない範囲で、月の営業利益を0円以上にできる最小の販売件数は何件ですか。</p>
<form data-guided-practice data-expected="123" data-guided-hint="分母は売価ではなく1件当たりの貢献利益です。端数が出たら前後の整数で利益を確かめます。" aria-labelledby="guided-break-even-title" aria-describedby="guided-break-even-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-break-even-input">答え（件）</label> <input id="guided-break-even-input" name="answer" aria-describedby="guided-break-even-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>1件1,100円の貢献利益で135,000円を回収します。122件だと800円の赤字、123件なら300円の黒字。最小123件です。</p>
</details>
</section>

<!-- cb-upgrade-unit34:start -->

分岐点の候補を出したら、その数量に使った固定費が適用されるかを確認します。式の計算が正しくても、契約の範囲を越えていれば、その答えは採用できません。

<figure id="cb2-break-even-contract" data-cb-visual-type="artifact"><svg viewBox="0 0 440 361" role="img" aria-labelledby="cb2-break-even-contract-title cb2-break-even-contract-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-break-even-contract-title">設備契約の適用条件</title><desc id="cb2-break-even-contract-desc">月500個まで：固定費240,000円。月501個以上：固定費330,000円。販売1個が残す額：450円。判定する条件：営業利益0円以上</desc><path d="M25 15 H365 L415 65 V341 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">設備契約の適用条件</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">月500個まで</text><text x="392" y="121" font-size="20" text-anchor="end">固定費240,000円</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">月501個以上</text><text x="392" y="185" font-size="20" text-anchor="end">固定費330,000円</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">販売1個が残す額</text><text x="392" y="249" font-size="20" text-anchor="end">450円</text><rect x="40" y="263" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="285" font-size="18" text-anchor="start">判定する条件</text><text x="392" y="313" font-size="20" text-anchor="end">営業利益0円以上</text></svg><figcaption>直前の段階固定費の例です。契約の境界と、利益をゼロ以上にする数量を同時に満たすか確かめます。</figcaption></figure>

<section class="cb-visual-lab" id="cb2-break-even-visual-lab" data-cb-lab aria-labelledby="cb2-break-even-visual-lab-heading">
<h3 id="cb2-break-even-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-break-even-visual-lab-intro">単位貢献利益450円は同じまま、500個以下と501個以上で固定費が変わる例です。グラフの点と利益の符号を比較します。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-break-even-cb-choice-q500"><input type="radio" id="cb2-break-even-cb-choice-q500" name="cb2-break-even-cb-cases" data-cb-lab-choice value="q500" aria-describedby="cb2-break-even-visual-lab-intro" checked>500個の利益を確かめる</label><label for="cb2-break-even-cb-choice-q501"><input type="radio" id="cb2-break-even-cb-choice-q501" name="cb2-break-even-cb-cases" data-cb-lab-choice value="q501" aria-describedby="cb2-break-even-visual-lab-intro">501個の利益を確かめる</label><label for="cb2-break-even-cb-choice-q734"><input type="radio" id="cb2-break-even-cb-choice-q734" name="cb2-break-even-cb-cases" data-cb-lab-choice value="q734" aria-describedby="cb2-break-even-visual-lab-intro">734個の利益を確かめる</label></fieldset>
<div data-cb-lab-state="q500" data-cb-lab-label="500個の利益を確かめる" data-cb-lab-summary="500個では固定費240,000円、営業利益-15,000円です。固定費を選ぶ根拠は販売数量です。旧契約で計算した約533.33個は500個以下の範囲に入らず、採用できません。"><figure id="cb2-break-even-state-q500" data-cb-visual-type="graph"><svg viewBox="0 0 440 370" role="img" aria-labelledby="cb2-break-even-state-q500-title cb2-break-even-state-q500-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-break-even-state-q500-title">契約の境目と利益ゼロの位置</title><desc id="cb2-break-even-state-q500-desc">営業利益（契約の範囲ごと）。選んだ個は500。横軸は400〜800個。500個以下と501個以上の線をつなげず、固定費が増える不連続を示します。</desc><text x="15" y="24" font-size="20" text-anchor="start">契約の境目と利益ゼロの位置</text><text x="15" y="52" font-size="18" text-anchor="start">縦：千円　横：個</text><path d="M65 70 V262 H410" fill="none" stroke="currentColor" stroke-width="2"/><path d="M65 262.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="268.0" font-size="18" text-anchor="end">-150</text><path d="M65 146.8000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="152.8" font-size="18" text-anchor="end">0</text><path d="M65 70.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="76.0" font-size="18" text-anchor="end">100</text><text x="65" y="289" font-size="18" text-anchor="middle">400</text><text x="410" y="289" font-size="18" text-anchor="end">800</text><path d="M65.0000 192.8800 L151.2500 158.3200" fill="none" stroke="var(--teal)" stroke-width="3" /><path d="M152.1125 227.0944 L410.0000 123.7600" fill="none" stroke="var(--teal)" stroke-width="3" /><path d="M20 318 H55" stroke="var(--teal)" stroke-width="3" /><text x="65" y="324" font-size="18" text-anchor="start">営業利益（契約の範囲ごと）</text><path d="M151.2500 70 V262" stroke="var(--muted)" stroke-dasharray="3 4"/><circle cx="151.2500" cy="158.3200" r="6" fill="var(--paper)" stroke="var(--teal)" stroke-width="3"/></svg><figcaption>横軸は400〜800個。500個以下と501個以上の線をつなげず、固定費が増える不連続を示します。</figcaption></figure><p>500個では固定費240,000円、営業利益-15,000円です。固定費を選ぶ根拠は販売数量です。旧契約で計算した約533.33個は500個以下の範囲に入らず、採用できません。</p></div>
<div data-cb-lab-state="q501" data-cb-lab-label="501個の利益を確かめる" data-cb-lab-summary="501個では固定費330,000円、営業利益-104,550円です。固定費を選ぶ根拠は販売数量です。旧契約で計算した約533.33個は500個以下の範囲に入らず、採用できません。" hidden><figure id="cb2-break-even-state-q501" data-cb-visual-type="graph"><svg viewBox="0 0 440 370" role="img" aria-labelledby="cb2-break-even-state-q501-title cb2-break-even-state-q501-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-break-even-state-q501-title">契約の境目と利益ゼロの位置</title><desc id="cb2-break-even-state-q501-desc">営業利益（契約の範囲ごと）。選んだ個は501。横軸は400〜800個。500個以下と501個以上の線をつなげず、固定費が増える不連続を示します。</desc><text x="15" y="24" font-size="20" text-anchor="start">契約の境目と利益ゼロの位置</text><text x="15" y="52" font-size="18" text-anchor="start">縦：千円　横：個</text><path d="M65 70 V262 H410" fill="none" stroke="currentColor" stroke-width="2"/><path d="M65 262.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="268.0" font-size="18" text-anchor="end">-150</text><path d="M65 146.8000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="152.8" font-size="18" text-anchor="end">0</text><path d="M65 70.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="76.0" font-size="18" text-anchor="end">100</text><text x="65" y="289" font-size="18" text-anchor="middle">400</text><text x="410" y="289" font-size="18" text-anchor="end">800</text><path d="M65.0000 192.8800 L151.2500 158.3200" fill="none" stroke="var(--teal)" stroke-width="3" /><path d="M152.1125 227.0944 L410.0000 123.7600" fill="none" stroke="var(--teal)" stroke-width="3" /><path d="M20 318 H55" stroke="var(--teal)" stroke-width="3" /><text x="65" y="324" font-size="18" text-anchor="start">営業利益（契約の範囲ごと）</text><path d="M152.1125 70 V262" stroke="var(--muted)" stroke-dasharray="3 4"/><circle cx="152.1125" cy="227.0944" r="6" fill="var(--paper)" stroke="var(--teal)" stroke-width="3"/></svg><figcaption>横軸は400〜800個。500個以下と501個以上の線をつなげず、固定費が増える不連続を示します。</figcaption></figure><p>501個では固定費330,000円、営業利益-104,550円です。固定費を選ぶ根拠は販売数量です。旧契約で計算した約533.33個は500個以下の範囲に入らず、採用できません。</p></div>
<div data-cb-lab-state="q734" data-cb-lab-label="734個の利益を確かめる" data-cb-lab-summary="734個では固定費330,000円、営業利益300円です。733個なら150円の赤字ですが、734個なら300円の黒字です。501個以上の契約範囲で赤字を避ける最小の整数になります。" hidden><figure id="cb2-break-even-state-q734" data-cb-visual-type="graph"><svg viewBox="0 0 440 370" role="img" aria-labelledby="cb2-break-even-state-q734-title cb2-break-even-state-q734-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-break-even-state-q734-title">契約の境目と利益ゼロの位置</title><desc id="cb2-break-even-state-q734-desc">営業利益（契約の範囲ごと）。選んだ個は734。横軸は400〜800個。500個以下と501個以上の線をつなげず、固定費が増える不連続を示します。</desc><text x="15" y="24" font-size="20" text-anchor="start">契約の境目と利益ゼロの位置</text><text x="15" y="52" font-size="18" text-anchor="start">縦：千円　横：個</text><path d="M65 70 V262 H410" fill="none" stroke="currentColor" stroke-width="2"/><path d="M65 262.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="268.0" font-size="18" text-anchor="end">-150</text><path d="M65 146.8000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="152.8" font-size="18" text-anchor="end">0</text><path d="M65 70.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="76.0" font-size="18" text-anchor="end">100</text><text x="65" y="289" font-size="18" text-anchor="middle">400</text><text x="410" y="289" font-size="18" text-anchor="end">800</text><path d="M65.0000 192.8800 L151.2500 158.3200" fill="none" stroke="var(--teal)" stroke-width="3" /><path d="M152.1125 227.0944 L410.0000 123.7600" fill="none" stroke="var(--teal)" stroke-width="3" /><path d="M20 318 H55" stroke="var(--teal)" stroke-width="3" /><text x="65" y="324" font-size="18" text-anchor="start">営業利益（契約の範囲ごと）</text><path d="M353.0750 70 V262" stroke="var(--muted)" stroke-dasharray="3 4"/><circle cx="353.0750" cy="146.5696" r="6" fill="var(--paper)" stroke="var(--teal)" stroke-width="3"/></svg><figcaption>横軸は400〜800個。500個以下と501個以上の線をつなげず、固定費が増える不連続を示します。</figcaption></figure><p>734個では固定費330,000円、営業利益300円です。733個なら150円の赤字ですが、734個なら300円の黒字です。501個以上の契約範囲で赤字を避ける最小の整数になります。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>500個の利益を確かめる</dt><dd>500個では固定費240,000円、営業利益-15,000円です。固定費を選ぶ根拠は販売数量です。旧契約で計算した約533.33個は500個以下の範囲に入らず、採用できません。</dd><dt>501個の利益を確かめる</dt><dd>501個では固定費330,000円、営業利益-104,550円です。固定費を選ぶ根拠は販売数量です。旧契約で計算した約533.33個は500個以下の範囲に入らず、採用できません。</dd><dt>734個の利益を確かめる</dt><dd>734個では固定費330,000円、営業利益300円です。733個なら150円の赤字ですが、734個なら300円の黒字です。501個以上の契約範囲で赤字を避ける最小の整数になります。</dd></dl></details></section>

<!-- cb-upgrade-unit34:end -->

## 自力練習：式を立ててから分岐点を検算する

売価1,600円、単位変動費960円、固定費256,000円です。まず単位貢献利益と率を求め、数量・売上高の両方の分岐点を計算してください。単位貢献利益640円、率40％なので、分岐点は400個、640,000円です。640,000円の40％が256,000円となり、固定費に一致します。

さらに販売が375個だった月の損益を求めます。分岐点から25個不足するため、25×640＝16,000円の営業損失です。直接の式640×375−256,000でも−16,000円になります。整数制約がある場合は、必要数量とその一個下の利益を比較し、求めた数量が最小であることまで確認してください。

## 固定費・変動費の変化が分岐点を動かす理由

売価1,000円、単位変動費600円、固定費160,000円なら分岐点400個です。他条件を変えず固定費だけ200,000円へ増やすと500個になります。一個当たりの回収額400円は同じで、まかなう固定費が40,000円増えたため、100個多く必要です。

逆に固定費160,000円を維持し、単位変動費を500円へ減らせた場合は、単位貢献利益500円となり分岐点320個です。ここではまかなう固定費が同じで、一個当たりの回収額が増えたため、少ない数量で達します。この二つは独立した変更例です。両方実施した計算と混ぜないようにしましょう。

分岐点が低くなったから、その案があらゆる面でよいとまでは判断できません。品質や需要の変化を含めていないためです。この課で説明できるのは、与えた売価・費用条件の下で、何個売れば利益が0になるかという関係です。

## 間違えた式を結果の損益から修正する練習

固定費120,000円、売価1,500円、単位変動費1,000円について、固定費÷売価＝80個を分岐点とした答案がありました。80個の利益を計算すると、売上高120,000円−変動費80,000円−固定費120,000円＝−80,000円です。利益0という条件を満たしていません。

正しくは単位貢献利益500円で割り240個です。売上高360,000円と、変動費240,000円＋固定費120,000円が一致します。式を間違えたときにも元の損益へ戻すと、どの費用を回収し忘れたのかが具体的に分かります。

端数処理の問題も同じです。整数数量を答えたらその数量と一個下の営業利益を計算し、非赤字または正の利益という設問の条件を満たすか調べます。丸め方だけを暗記するより、答えの最小性まで確かめられます。

## 公式資料

日本商工会議所の[原価計算初級・出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)と[出題内容の説明](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)を2026年12月2日に確認しています。例題と練習問題の数値・文章は本教材の独自作成です。
