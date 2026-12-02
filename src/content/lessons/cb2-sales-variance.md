---
{
  "stableId": "cb2-sales-variance",
  "qualification": "cost-beginner",
  "title": "販売数量差異と販売価格差異の計算",
  "description": "売上高差異を販売数量差異と販売価格差異に分けます。比較用の売上高を復元し、合計が同じでも計算の順序が異なる報告書を見分けます。",
  "order": 31,
  "unit": 5,
  "minutes": 102,
  "sample": false,
  "subject": "cost",
  "syllabus": [
    2
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材",
  "updated": "2026-12-02",
  "objectives": [
    "販売数量差異と販売価格差異を定義に沿って計算する",
    "比較用売上高を使って二つの差異の合計を検算する",
    "基準数量・単価と符号が異なる分析方式を区別する"
  ],
  "prerequisite": "予算・実績売上高と、実際−予算の差額計算を復習してください。",
  "keywords": [
    "販売数量差異",
    "販売価格差異",
    "比較用売上高",
    "予算単価",
    "実際単価",
    "差異の照合",
    "交差項",
    "販売数量差異の求め方",
    "販売価格差異の求め方",
    "売上高差異分析"
  ],
  "glossary": [
    {
      "term": "販売数量差異",
      "definition": "この教材では、実際数量と予算数量の差に予算単価を掛けた売上高の差。"
    },
    {
      "term": "販売価格差異",
      "definition": "この教材では、実際単価と予算単価の差に実際数量を掛けた売上高の差。"
    },
    {
      "term": "比較用売上高",
      "definition": "この課では、実際数量を予算単価で評価した、予算と実際をつなぐ中間金額。"
    },
    {
      "term": "予算単価",
      "definition": "販売計画で設定した一単位当たりの売価。"
    },
    {
      "term": "実際単価",
      "definition": "対象期間に実際に販売した一単位当たりの売価。"
    },
    {
      "term": "差異の照合",
      "definition": "内訳の差異を合計し、実際売上高−予算売上高に一致するか確かめること。"
    },
    {
      "term": "交差項",
      "definition": "数量差と単価差の積。この課の方式では販売価格差異に含まれる部分。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "quantity-variance",
      "term": "販売数量差異",
      "definition": "予算単価を基準に、数量の実績と予算の差から求める売上高差異。"
    },
    {
      "id": "price-variance",
      "term": "販売価格差異",
      "definition": "実際数量を基準に、実際単価と予算単価の差から求める売上高差異。"
    },
    {
      "id": "intermediate",
      "term": "中間の売上高",
      "definition": "数量だけを実績に替え、予算単価を掛けた売上高。二つの差を分ける基準になります。"
    }
  ]
}
---
<span id="first-reading"></span>

売上高の予算と実績に差があるときは、販売数量と一個当たりの単価を分け、それぞれが差額にどう影響したかを調べます。そのために、一度に一つの条件だけを変えます。はじめに、実際に売れた数量を予算単価で売ったものとして<a class="lesson-term" data-lesson-term href="#lesson-term-intermediate">中間の売上高</a>を計算します。

予算と中間の売上高は単価が同じなので、その差は数量だけで生じた<a class="lesson-term" data-lesson-term href="#lesson-term-quantity-variance">販売数量差異</a>です。一方、中間と実際の売上高は数量が同じです。この差を<a class="lesson-term" data-lesson-term href="#lesson-term-price-variance">販売価格差異</a>と呼びます。二つの差を足せば、中間の金額が打ち消され、実際と予算を直接引き算した差に戻ります。

この教材では売上高差異を実際−予算とし、正の差異は売上高を増やす方向、負の差異は減らす方向とします。「有利・不利」という表現を使う場合も売上高に関する方向です。費用や利益まで有利になったことを意味しません。

<span id="objective-1"></span>

## 価格を予算のままにして、数量だけを動かす

最初に予算売上高を「予算数量×予算単価」で作ります。次に数量だけを実際数量へ変え、単価は予算単価を維持します。この二つの差が販売数量差異です。式では「（実際数量−予算数量）×予算単価」となります。

価格をそろえる理由は、数量差の効果だけを取り出すためです。実際数量と実際単価を同時に使うと、価格変更の影響まで混ざります。数量が増えれば正、減れば負になることを、増減の言葉と符号で確認します。

その後、実際数量を固定したまま、単価だけを予算から実際へ動かします。これが販売価格差異で、「（実際単価−予算単価）×実際数量」です。現実に売った全数量が価格変更の対象になるため、実際数量を使います。数量差だけを掛けると、もともと予定していた販売分の値上げ・値下げを取りこぼします。

<span id="worked-1"></span>

### 例題1：数量も単価も上がった場合を分解する

予算数量600個、予算単価800円、実際数量650個、実際単価820円です。予算売上高は480,000円、実際売上高は533,000円なので、全体差異は＋53,000円です。

比較用売上高は650×800＝520,000円です。予算480,000円から比較用520,000円への増加40,000円が数量差異で、（650−600）×800と同じです。比較用520,000円から実際533,000円への増加13,000円が価格差異で、（820−800）×650となります。

二つを足した40,000＋13,000＝53,000円が元の差に戻ります。「50個多く売ったことによる40,000円」と「実際650個について20円高く売った13,000円」を分けて説明できます。増加数量50個だけに20円を掛けた1,000円では、価格差異全体を表せません。

<figure id="unit5-sales-variance-model">
<figcaption id="unit5-sales-variance-model-caption">価格を固定して数量を変える計算順</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit5-sales-variance-model-caption">

| 段階 | 数量 | 単価 | 売上高 |
| --- | ---: | ---: | ---: |
| 予算 | 600個 | 800円 | 480,000円 |
| 数量だけ実際へ | 650個 | 800円 | 520,000円 |
| 単価も実際へ | 650個 | 820円 | 533,000円 |

</div>
</figure>

<figure id="cb2-sales-variance-comparison-slip" data-cb-visual-type="artifact">
<svg viewBox="0 0 400 272" role="img" aria-labelledby="cb2-sales-variance-comparison-slip-title cb2-sales-variance-comparison-slip-desc"><title id="cb2-sales-variance-comparison-slip-title">比較条件の計算票</title><desc id="cb2-sales-variance-comparison-slip-desc">出発点の予算：600個 × 800円。数量だけを変えた欄：650個 × 800円。単価も実績へ変えた欄：650個 × 820円</desc><path d="M16 12H344L384 52V260H16Z M344 12V52H384" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/><text x="34" y="46" font-size="19" text-anchor="start" fill="var(--ink)">比較条件の計算票</text><text x="34" y="73" font-size="18" text-anchor="start" fill="var(--muted)">学習用の架空資料</text><text x="34" y="103" font-size="17" text-anchor="start" fill="var(--ink)">出発点の予算</text><text x="366" y="128" font-size="19" text-anchor="end" fill="var(--ink)">600個 × 800円</text><path d="M32 137H368" stroke="var(--line)"/><text x="34" y="157" font-size="17" text-anchor="start" fill="var(--ink)">数量だけを変えた欄</text><text x="366" y="182" font-size="19" text-anchor="end" fill="var(--ink)">650個 × 800円</text><path d="M32 191H368" stroke="var(--line)"/><text x="34" y="211" font-size="17" text-anchor="start" fill="var(--ink)">単価も実績へ変えた欄</text><text x="366" y="236" font-size="19" text-anchor="end" fill="var(--ink)">650個 × 820円</text><path d="M32 245H368" stroke="var(--line)"/></svg>
<figcaption>隣り合う二つの欄で、変わらなかった条件を確かめます。先に数量を変える欄では、単価800円を動かしません。</figcaption>
</figure>

<span id="objective-2"></span>

## 二つの差を足すと、中間の金額が消える

数量差異は「比較用売上高−予算売上高」、価格差異は「実際売上高−比較用売上高」です。合計すると比較用売上高が一度足され、一度引かれるため消えます。残るのが実際売上高−予算売上高です。この関係があるので、内訳の合計は必ず全体差異と一致します。

一致しなければ、数量差の単価に実際単価を使っていないか、価格差の数量に予算数量を使っていないかを確認します。二つの式をそれぞれ別の方法から混ぜると、数量と価格が同時に変わった部分を重複させたり、落としたりします。

<span id="worked-2"></span>

### 例題2：数量が減り、単価が上がった場合を説明する

予算800個×900円＝720,000円に対し、実績760個×950円＝722,000円でした。比較用売上高は760×900＝684,000円です。数量差異は684,000−720,000＝−36,000円、価格差異は722,000−684,000＝＋38,000円です。

差引＋2,000円となり、全体の売上高増加と一致します。価格のプラス38,000円が数量のマイナス36,000円を上回った、と読むと、売上高の変化を説明できます。数量減の原因が値上げだったかどうかは、この計算だけでは分かりません。ここで扱っているのは売上高の差の分解です。

価格差異を50円×予算800個＝40,000円としながら、数量差異を−40個×予算900円＝−36,000円のままにすると、合計＋4,000円となって合いません。差の2,000円は、数量差−40個×単価差50円です。価格の影響を実際数量へそろえれば、この不一致が解消します。

## 反対方向の変化でも、符号を保って足す

値下げして数量が増えた場合は、数量差異が正、価格差異が負になります。マイナスの値を絶対値へ置き換えず、そのまま足し合わせます。プラス40,000円、マイナス55,000円なら全体はマイナス15,000円です。

計算欄に差額だけを書いた後で「どちらが不利だったか」を思い出すより、最初から符号を含めて計算するほうが確実です。問題の解答形式が「有利」「不利」を選ぶ方式なら、金額の絶対値と方向を分けて答える場合があります。入力欄の指示に合わせ、金額の定義を変えないようにします。

<span id="worked-3"></span>

### 例題3：値下げと数量増加の差を照合する

予算数量1,000個、予算単価500円、実際数量1,100個、実際単価450円です。予算売上高500,000円に対し実際は495,000円、全体差異は−5,000円です。

数量差異は100×500＝＋50,000円。価格差異は−50×1,100＝−55,000円です。合計−5,000円なので、販売個数は増えたものの、価格の減少効果がそれを5,000円上回ったことになります。実際数量が増えたという事実だけで、売上高も必ず増えるとはいえません。

比較用売上高550,000円を挟むと、500,000→550,000→495,000と読めます。式を忘れた場合でも、単価を固定して数量を実際へ、その後単価を実際へ、と二段階で表を作れば、同じ答えを導けます。公式を再現するより、段階の意味を保つことが大切です。

<figure id="sales-variance-bridge-diagram">
<figcaption>500,000円から495,000円までの計算順。売上高を二段階に分けて比べる</figcaption>
<svg viewBox="0 0 380 248" width="380" height="248" style="max-width:100%;height:auto" role="img" aria-labelledby="variance-bridge-title variance-bridge-desc">
<title id="variance-bridge-title">数量を先に変更する売上高の橋渡し</title>
<desc id="variance-bridge-desc">予算500,000円から、数量を変えて550,000円へ進み、価格を変えて実績495,000円になります。数量差異はプラス50,000円、価格差異はマイナス55,000円です。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="10" y="5" width="360" height="45" rx="8"/>
<rect x="10" y="100" width="360" height="45" rx="8"/>
<rect x="10" y="195" width="360" height="45" rx="8"/>
<path d="M32 55v35m-6-8 6 8 6-8 M32 150v35m-6-8 6 8 6-8"/>
</g>
<g fill="currentColor" font-family="sans-serif" font-size="18">
<text x="26" y="33">予算　500,000円</text>
<text x="48" y="79">数量差異　＋50,000円</text>
<text x="26" y="128">数量のみ実績　550,000円</text>
<text x="48" y="174">価格差異　−55,000円</text>
<text x="26" y="223">実績　495,000円</text>
</g>
</svg>
</figure>

<span id="objective-3"></span>

<span id="worked-sales-variance-alternate-order"></span>

## 別の順序の分析と、途中で混ぜない

先に価格を動かし、その後数量を動かす分析方法もあります。その場合、価格差異は（実際単価−予算単価）×予算数量、数量差異は（実際数量−予算数量）×実際単価です。両者を一組で使えば、全体差異へ戻ります。ただし、各内訳はこの教材の方式と異なります。

例題1を別の順序で計算すると価格差異12,000円、数量差異41,000円、合計53,000円です。この教材の13,000円と40,000円との差1,000円は、数量差50個×単価差20円の交差部分の割り当て先が異なるためです。どちらの式でもよいから一つずつ選ぶ、という使い方はできません。

試験問題が計算式や比較の基準を指定している場合は、その指示を優先します。この教材の練習では、特記しない限り数量差異を予算単価、価格差異を実際数量で計算する方式です。符号と基準を冒頭で確かめる習慣を付けてください。

<span id="worked-sales-variance-recover-record"></span>

### 例題　比較記録を手掛かりに、実際数量と単価を復元する

数量差異と価格差異は、予算売上高から実際売上高へ進む途中の金額を挟んだ差です。その途中の金額を作った条件が記録に残っていれば、表の一部が欠けていても元の数量や単価を復元できることがあります。まず、どの単価とどの数量を組み合わせた金額かを言葉で確認し、金額を数量へ直すときは、その金額を作るのに使った単価で割ります。

ある商品の予算売上高は780,000円、予算単価は1,300円です。実際売上高は806,400円ですが、当月の資料のうち、実際数量と実際単価の欄だけが欠けています。同じ商品をその月に一律の実際単価で販売しており、予算と実績の対象期間と単位は同じです。別の照合票には「実際数量を予算単価で評価すると、予算売上高より52,000円多い」と残っていました。

**表　欠けた値を復元するために、照合票の条件を各段階に配置する**

<figure id="unit5-sales-variance-comparison">
<figcaption id="unit5-sales-variance-comparison-caption">資料から比較用売上高を復元し、別方式と照合</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit5-sales-variance-comparison-caption">

| 段階 | 根拠となる資料 | 復元した数量と単価 |
| --- | --- | --- |
| 予算売上高780,000円 | 予算単価が1,300円と分かる | 780,000円÷1,300円/個＝600個 |
| 比較用売上高832,000円 | 予算に52,000円を加える。ここで使うのも予算単価 | 832,000円÷1,300円/個＝640個 |
| 実際売上高806,400円 | 比較用から数量を動かさず、単価を実際へ変える | 806,400円÷640個＝1,260円/個 |

</div>
</figure>

予算数量は600個、実際数量は640個です。実際単価を求めるときには、実際売上高806,400円を、実際に売った640個で割ります。求めた1,260円は、予算単価より40円低い金額です。実際売上高を予算単価で割ると、値下げ後の売上高を値下げ前の条件で評価してしまい、実際に売った数量を復元できません。

照合票の52,000円は、600個から640個へ数量だけを動かした差です。予算単価1,300円を使って（640−600）×1,300＝＋52,000円となり、照合票と一致します。価格差異は、実際に売った640個について（1,260−1,300）×640＝−25,600円です。合計＋26,400円は、実際売上高806,400円と予算売上高780,000円の差へ戻ります。

#### 合計が合っていても、途中で何を変えたかを確認する

別の計算表に、数量差異＋50,400円、価格差異−24,000円と書かれていました。これも合計は＋26,400円です。この表では先に価格を1,260円へ変え、予算数量600個を掛けた756,000円を途中に置いています。そこまでの差が756,000−780,000＝−24,000円、その後に数量を変えた差が806,400−756,000＝＋50,400円です。

当初の照合票に対応するのは、予算単価1,300円を据え置いて先に数量を変えた最初の表です。別の計算表は、先に価格を変えた場合の内訳として説明できます。合計の照合に加えて、途中の金額が指定された比較条件を満たすかを点検すると、二つの方法の数字を混ぜずに済みます。

## 数量と価格を、どちらから変えた表なのか確かめる

予算は80個を1個500円、実績は90個を1個460円です。数量を先に変える場合、価格は500円のまま80個から90個へ増やします。その後、90個を動かさずに単価だけを変えます。

| 動かす条件 | 数量と単価 | 売上高（円） | 直前との差（円） |
| --- | --- | ---: | ---: |
| 予算 | 80個×500円 | 40,000 | — |
| 数量だけ実績へ | 90個×500円 | 45,000 | ＋5,000 |
| 単価も実績へ | 90個×460円 | 41,400 | −3,600 |

値下げ40円の影響を考えるときには、実際に売れた90個を使うので、販売価格差異は3,600円の減少です。増えた10個にも値下げが適用されたため、当初の80個だけで見た値下げ3,200円より400円大きくなります。数量差異と価格差異を足すと、最終的な売上高差異1,400円の増加と一致します。

価格を先に動かすという指定なら、中間は80個×460円＝36,800円です。この順では価格差異が−3,200円、数量差異が＋4,600円になります。総額はどちらも＋1,400円ですが、両方の条件が変わった10個×40円の影響を入れる箇所が違います。表を点検するときは、合計に加えて中間欄の数量と単価を見ます。

### 中間欄から計算順を判断する

別の報告に、80個×460円で36,800円とあります。この中間欄から実績41,400円までの4,600円は、どの条件による差でしょうか。

<details>
<summary>解答と考え方を読む</summary>
<p>単価を460円に固定して80個から90個へ動かした差なので、数量の影響です。この章の指定順で報告する場合は、中間を90個×500円に作り直し、数量差異を＋5,000円とします。</p>
</details>

<section class="guided-lesson" id="guided-sales-variance" aria-labelledby="guided-sales-variance-title">
<h3 id="guided-sales-variance-title">中間の売上高から値下げ分を求める</h3>
<p id="guided-sales-variance-prompt">予算は100件、単価1,800円。数量を先に実績へ変えた比較用売上高は216,000円で、実績売上高は205,200円です。販売価格差異は不利です。符号を付けず、不利差異の金額を入力してください。</p>
<form data-guided-practice data-expected="10800" data-guided-hint="比較用売上高と実績売上高はどちらも同じ実績数量です。二つの売上高の差をとります。" aria-labelledby="guided-sales-variance-title" aria-describedby="guided-sales-variance-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-sales-variance-input">答え（円）</label> <input id="guided-sales-variance-input" name="answer" aria-describedby="guided-sales-variance-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>比較用216,000円に対し実績205,200円なので、販売価格差異は−10,800円で、入力する不利差異の金額は10,800円です。実績120件では単価が1,800円から1,710円へ下がったことも照合できます。</p>
</details>
</section>

## 自分で橋渡しの表を作る練習

予算は900回を1,600円、実績は840回を1,700円で販売したサービスです。まず予算売上高1,440,000円、実際売上高1,428,000円、全体差異−12,000円を求めます。その間に置く比較用売上高は840×1,600＝1,344,000円です。

数量差異は−60×1,600＝−96,000円、価格差異は100×840＝＋84,000円です。合計−12,000円と照合してから、「値上げのプラスだけでは数量減のマイナスを補えなかった」と説明します。価格差異84,000円は、実際数量を固定して単価だけを変えた場合の売上への影響です。期間全体の利益の増減には、数量の影響を含む売上高差異と、費用の変化を確かめます。

解いた後は、四つの元データ、三つの売上高、二つの差異を一枚に並べます。式だけの答案と違い、どこで数量を変え、どこで単価を変えたかが見えます。下の問題でも、最初は表を作ってから計算し、慣れたら式で短く求めて表で検算してください。

## 交差部分がどこへ入るかを小さな例で追う

予算10個×100円、実績12個×110円を考えます。全体差は1,320−1,000＝320円です。この教材の方式では数量差異200円、価格差異120円となります。価格差異120円のうち100円は予算の10個に対する10円の増加、20円は追加2個に対する10円の増加です。この20円が数量差と価格差の交差部分です。

先に価格を動かす別方式なら、価格差異100円、数量差異220円です。数量差異220円の中に追加2個×10円の20円が入っています。全体差320円は同じでも内訳の配分が違う理由を、小さな表で確認できます。交差部分をさらに三つ目の差異として足すと二重になります。

本教材の方式で数量差異200円を求めながら、別方式の価格差異100円を選ぶと合計300円で、20円が抜けます。逆に220円と120円を混ぜれば340円で二重になります。式が一組であることを理解すると、合計が合わない場合にどこを点検すべきか分かります。

<section class="cb-visual-lab" id="cb2-sales-variance-visual-lab" data-cb-lab aria-labelledby="cb2-sales-variance-visual-title">
<h3 id="cb2-sales-variance-visual-title">長方形のどの部分が変わったかを確かめる</h3>
<p>上の小さな例と同じ予算10個・単価100円を基準にします。数量と単価の組合せを切り替え、全体差異が0円でも形が変わる場合まで確認します。</p>
<fieldset data-cb-lab-controls hidden><legend>条件を比べる</legend><label for="cb2-sales-variance-choice">実際の数量と単価の組合せ</label><input id="cb2-sales-variance-choice" data-cb-lab-choice type="range" min="0" max="2" step="1" value="0"><output data-cb-lab-value for="cb2-sales-variance-choice">12個・110円</output></fieldset>
<div data-cb-lab-state="0" data-cb-lab-label="12個・110円" data-cb-lab-summary="数量差異は（12−10）×100＝+200円、価格差異は（110−100）×12＝+120円です。合計+320円が、実際売上高1,320円と予算1,000円との差に戻ります。" >
<figure id="cb2-sales-variance-area-0" data-cb-visual-type="graph">
<svg viewBox="0 0 400 395" role="img" aria-labelledby="cb2-sales-variance-area-0-title cb2-sales-variance-area-0-desc"><title id="cb2-sales-variance-area-0-title">数量と価格が作る売上高の面積</title><desc id="cb2-sales-variance-area-0-desc">点線が予算10個100円、実線が実際12個110円。数量差異200円、価格差異120円。</desc><path d="M54 35V225H330" fill="none" stroke="var(--ink)"/><text x="54" y="22" font-size="18" text-anchor="start" fill="var(--ink)">単価（円/個）</text><text x="330" y="260" font-size="18" text-anchor="end" fill="var(--ink)">販売数量（個）</text><rect x="54" y="90" width="200" height="135" fill="var(--mint)" stroke="var(--ink)" stroke-dasharray="5 3"/><rect x="254" y="90" width="40" height="135" fill="var(--amber-tint)" stroke="var(--ink)" stroke-dasharray="2 3"/><rect x="54" y="76.5" width="240" height="13.5" fill="var(--blue-tint)" stroke="var(--ink)"/><rect x="54" y="76.5" width="240" height="148.5" fill="none" stroke="var(--teal)" stroke-width="3"/><text x="44" y="95" font-size="18" text-anchor="end" fill="var(--ink)">100</text><text x="44" y="225" font-size="18" text-anchor="end" fill="var(--ink)">0</text><text x="254" y="245" font-size="18" text-anchor="middle" fill="var(--ink)">10</text><text x="294" y="245" font-size="18" text-anchor="middle" fill="var(--ink)">12</text><text x="54" y="290" font-size="17" text-anchor="start" fill="var(--ink)">予算 10個×100円＝1,000円</text><text x="54" y="317" font-size="17" text-anchor="start" fill="var(--ink)">実際 12個×110円＝1,320円</text><text x="54" y="347" font-size="17" text-anchor="start" fill="var(--ink)">数量 +200円／価格 +120円</text><text x="54" y="374" font-size="18" text-anchor="start" fill="var(--ink)">全体差異 +320円</text></svg>
<figcaption>横の長さは個数、縦の長さは一個当たり単価です。大きな破線の枠は予算、太い実線の枠は実績です。横に増減する部分が数量差、上下の帯が価格差を表し、長方形の面積が売上高になります。色だけでなく線と数値でも比較します。</figcaption>
</figure>
<p>数量差異は（12−10）×100＝+200円、価格差異は（110−100）×12＝+120円です。合計+320円が、実際売上高1,320円と予算1,000円との差に戻ります。</p>
</div>
<div data-cb-lab-state="1" data-cb-lab-label="12個・90円" data-cb-lab-summary="数量差異は（12−10）×100＝+200円、価格差異は（90−100）×12＝-120円です。合計+80円が、実際売上高1,080円と予算1,000円との差に戻ります。" hidden>
<figure id="cb2-sales-variance-area-1" data-cb-visual-type="graph">
<svg viewBox="0 0 400 395" role="img" aria-labelledby="cb2-sales-variance-area-1-title cb2-sales-variance-area-1-desc"><title id="cb2-sales-variance-area-1-title">数量と価格が作る売上高の面積</title><desc id="cb2-sales-variance-area-1-desc">点線が予算10個100円、実線が実際12個90円。数量差異200円、価格差異-120円。</desc><path d="M54 35V225H330" fill="none" stroke="var(--ink)"/><text x="54" y="22" font-size="18" text-anchor="start" fill="var(--ink)">単価（円/個）</text><text x="330" y="260" font-size="18" text-anchor="end" fill="var(--ink)">販売数量（個）</text><rect x="54" y="90" width="200" height="135" fill="var(--mint)" stroke="var(--ink)" stroke-dasharray="5 3"/><rect x="254" y="90" width="40" height="135" fill="var(--amber-tint)" stroke="var(--ink)" stroke-dasharray="2 3"/><rect x="54" y="90" width="240" height="13.499999999999986" fill="var(--blue-tint)" stroke="var(--ink)"/><rect x="54" y="103.49999999999999" width="240" height="121.50000000000001" fill="none" stroke="var(--teal)" stroke-width="3"/><text x="44" y="95" font-size="18" text-anchor="end" fill="var(--ink)">100</text><text x="44" y="225" font-size="18" text-anchor="end" fill="var(--ink)">0</text><text x="254" y="245" font-size="18" text-anchor="middle" fill="var(--ink)">10</text><text x="294" y="245" font-size="18" text-anchor="middle" fill="var(--ink)">12</text><text x="54" y="290" font-size="17" text-anchor="start" fill="var(--ink)">予算 10個×100円＝1,000円</text><text x="54" y="317" font-size="17" text-anchor="start" fill="var(--ink)">実際 12個×90円＝1,080円</text><text x="54" y="347" font-size="17" text-anchor="start" fill="var(--ink)">数量 +200円／価格 -120円</text><text x="54" y="374" font-size="18" text-anchor="start" fill="var(--ink)">全体差異 +80円</text></svg>
<figcaption>横の長さは個数、縦の長さは一個当たり単価です。大きな破線の枠は予算、太い実線の枠は実績です。横に増減する部分が数量差、上下の帯が価格差を表し、長方形の面積が売上高になります。色だけでなく線と数値でも比較します。</figcaption>
</figure>
<p>数量差異は（12−10）×100＝+200円、価格差異は（90−100）×12＝-120円です。合計+80円が、実際売上高1,080円と予算1,000円との差に戻ります。</p>
</div>
<div data-cb-lab-state="2" data-cb-lab-label="8個・125円" data-cb-lab-summary="数量差異は（8−10）×100＝-200円、価格差異は（125−100）×8＝+200円です。合計+0円が、実際売上高1,000円と予算1,000円との差に戻ります。" hidden>
<figure id="cb2-sales-variance-area-2" data-cb-visual-type="graph">
<svg viewBox="0 0 400 395" role="img" aria-labelledby="cb2-sales-variance-area-2-title cb2-sales-variance-area-2-desc"><title id="cb2-sales-variance-area-2-title">数量と価格が作る売上高の面積</title><desc id="cb2-sales-variance-area-2-desc">点線が予算10個100円、実線が実際8個125円。数量差異-200円、価格差異200円。</desc><path d="M54 35V225H330" fill="none" stroke="var(--ink)"/><text x="54" y="22" font-size="18" text-anchor="start" fill="var(--ink)">単価（円/個）</text><text x="330" y="260" font-size="18" text-anchor="end" fill="var(--ink)">販売数量（個）</text><rect x="54" y="90" width="200" height="135" fill="var(--mint)" stroke="var(--ink)" stroke-dasharray="5 3"/><rect x="214" y="90" width="40" height="135" fill="var(--amber-tint)" stroke="var(--ink)" stroke-dasharray="2 3"/><rect x="54" y="56.25" width="160" height="33.75" fill="var(--blue-tint)" stroke="var(--ink)"/><rect x="54" y="56.25" width="160" height="168.75" fill="none" stroke="var(--teal)" stroke-width="3"/><text x="44" y="95" font-size="18" text-anchor="end" fill="var(--ink)">100</text><text x="44" y="225" font-size="18" text-anchor="end" fill="var(--ink)">0</text><text x="254" y="245" font-size="18" text-anchor="middle" fill="var(--ink)">10</text><text x="214" y="245" font-size="18" text-anchor="middle" fill="var(--ink)">8</text><text x="54" y="290" font-size="17" text-anchor="start" fill="var(--ink)">予算 10個×100円＝1,000円</text><text x="54" y="317" font-size="17" text-anchor="start" fill="var(--ink)">実際 8個×125円＝1,000円</text><text x="54" y="347" font-size="17" text-anchor="start" fill="var(--ink)">数量 -200円／価格 +200円</text><text x="54" y="374" font-size="18" text-anchor="start" fill="var(--ink)">全体差異 +0円</text></svg>
<figcaption>横の長さは個数、縦の長さは一個当たり単価です。大きな破線の枠は予算、太い実線の枠は実績です。横に増減する部分が数量差、上下の帯が価格差を表し、長方形の面積が売上高になります。色だけでなく線と数値でも比較します。</figcaption>
</figure>
<p>数量差異は（8−10）×100＝-200円、価格差異は（125−100）×8＝+200円です。合計+0円が、実際売上高1,000円と予算1,000円との差に戻ります。</p>
</div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算と理由を読む</summary><dl><dt>12個・110円</dt><dd>数量差異は（12−10）×100＝+200円、価格差異は（110−100）×12＝+120円です。合計+320円が、実際売上高1,320円と予算1,000円との差に戻ります。</dd><dt>12個・90円</dt><dd>数量差異は（12−10）×100＝+200円、価格差異は（90−100）×12＝-120円です。合計+80円が、実際売上高1,080円と予算1,000円との差に戻ります。</dd><dt>8個・125円</dt><dd>数量差異は（8−10）×100＝-200円、価格差異は（125−100）×8＝+200円です。合計+0円が、実際売上高1,000円と予算1,000円との差に戻ります。</dd></dl></details></section>

## 変化しなかった条件を使って検算する

予算と実際で数量が同じなら数量差は0なので数量差異0円、全体差異は価格差異だけになります。単価が同じなら価格差異0円で、全体差異は数量差異だけです。片方が0になる例は式の意味を確かめる簡単な検算になります。

予算200個×700円、実際200個×680円なら全体差−4,000円です。数量差異0円、価格差異−20×200＝−4,000円となります。予算200個×700円、実際230個×700円なら価格差異0円、数量差異30×700＝21,000円です。

実際販売数量0個のときは、実際売上高も0円という条件なら、売らなかったため価格効果が実際に生じていないので、この方式の価格差異は0円です。ただし実際単価を売上高÷0で求めることはできません。単価が与えられている場合と、数量0で平均単価が定義できない場合を混ぜず、利用できる資料から説明します。

## 答案で基準を短く明示する

「数量差異は予算単価基準で−30,000円、価格差異は実際数量基準で＋18,000円、合計−12,000円」と書けば、定義と符号が読み手に伝わります。問題が有利・不利の欄を使う場合は、売上高を増やす正の影響を有利、減らす負の影響を不利として、金額と方向を対応させてください。

## 公式資料

日本商工会議所の[原価計算初級・出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)と[出題内容の説明](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)を2026年12月2日に再確認しています。例題と練習問題の数値・文章は本教材の独自作成です。
