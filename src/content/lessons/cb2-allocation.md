---
{"stableId":"cb2-allocation","qualification":"cost-beginner","title":"製造間接費の配賦率と計算｜配賦基準と製品別原価","description":"製造間接費の配賦率と製品ごとの負担額を、作業時間や機械時間から求めます。直接作業の記録を訂正したとき、配賦額がどう変わるかも確かめます。","order": 11,"minutes":104,"sample":false,"updated":"2026-12-02","unit":2,"syllabus":[1,3],"scopeLabel":"原価計算初級・現行の公式出題範囲","subject":"cost","objectives":["配賦基準の総量から配賦率を求め単位を説明する","指定基準で製品別間接費を計算し直接費と合算する","基準変更や端数を含む配賦額を総額へ照合する"],"prerequisite":"直接費と間接費、労務費・経費の集計を確認してください。割り算と割合を使います。","keywords":["配賦基準","配賦率","基準総量","機械運転時間","製品別配賦額","直接労務費基準","端数調整","製造間接費","直課","製品別原価","製造間接費の配賦率","配賦率の求め方","製造間接費 配賦 計算"],"glossary":[{"term":"配賦基準","definition":"共通原価を分けるために用いる作業時間や数量などの尺度"},{"term":"配賦率","definition":"配賦する原価総額を配賦基準総量で割った1単位当たりの負担額"},{"term":"基準総量","definition":"配賦対象全体の作業時間など配賦基準の数量合計"},{"term":"機械運転時間","definition":"製造設備を運転した時間で配賦基準として用いることがある量"},{"term":"製品別配賦額","definition":"間接費総額のうち指定基準により各製品へ割り当てた金額"},{"term":"直接労務費基準","definition":"製品別の直接労務費額の割合を用いて間接費を配賦する方法"},{"term":"端数調整","definition":"丸めによる差額を指定方法に従って調整し総額を一致させる処理"}],"inlineGlossary":[{"id":"overhead","term":"製造間接費","definition":"複数の製品に共通して発生し、製品ごとの金額を直接つかめない製造費用。"},{"id":"allocation-base","term":"配賦基準","definition":"共通の原価を製品などへ分けるのに使う量や金額。問題の指定を優先します。"},{"id":"allocation-rate","term":"配賦率","definition":"配賦する金額を基準の総量で割った値。時間基準なら一時間当たりの負担額です。"}]}
---

<span id="first-reading"></span>

複数の製品が使った電力や設備の使用額を、製品ごとの記録から確かめられない場合は、<a class="lesson-term" data-lesson-term href="#lesson-term-overhead">製造間接費</a>として集めます。この共通額を各製品の負担額へ分ける手続が配賦です。何に応じて分けるかを決める物差しを<a class="lesson-term" data-lesson-term href="#lesson-term-allocation-base">配賦基準</a>と呼びます。機械時間が指定されているなら、時間の長さに応じて負担する額が決まります。

共通額を配賦の対象となる機械時間の合計で割ると、1機械時間当たりの負担額が分かります。この換算に使う値が<a class="lesson-term" data-lesson-term href="#lesson-term-allocation-rate">配賦率</a>です。製品別の負担額は、その製品の機械時間に配賦率を掛けて求めます。

配賦率を求める問題では、共通費を全対象の基準量で割ります。配賦率が与えられている問題なら、指定された基準量にその率を掛ければ配賦額が求められます。率がどの作業を測るためのものか確かめてから、式を選びます。

<span id="objective-1"></span>

## 全体の基準量で割ると、1単位の負担額になる

間接費60,000円を、製品Aの作業30時間とBの作業20時間で配賦するとします。全体は50時間なので、1時間当たりの負担額は60,000÷50＝1,200円/時間です。この1,200円/時間を配賦率と呼びます。Aへは30×1,200＝36,000円、Bへは20×1,200＝24,000円を負担させます。

配賦率の式は「配賦する原価総額÷配賦基準総量」です。総量には、今回の共通費を負担するすべての対象の基準量を含めます。Aだけの30時間で割ると2,000円/時間となり、その率をBにも掛けた場合、配賦額の合計が100,000円へ増えてしまいます。分母が全体を表しているかを必ず確認します。

同じ計算は、総額×各製品の基準量÷基準総量という比率式でも行えます。Aなら60,000×30÷50＝36,000円です。配賦率を先に求める方法は、複数の製品へ同じ率を繰り返し使うときに便利です。比率式は割合の関係を確かめやすいので、両方で一度計算して対応を理解しましょう。

<span id="worked-1"></span>

### 例題1：機械運転時間で配賦する

当月の共通製造間接費は84,000円、機械運転時間はA80時間、B60時間です。この間接費は両製品だけに関係し、機械運転時間で全額配賦する指定です。

基準総量は80＋60＝140時間、配賦率は84,000÷140＝600円/時間です。Aは80×600＝48,000円、Bは60×600＝36,000円となります。合計48,000＋36,000＝84,000円が元の共通費に一致することを確認します。

600円/時間は人へ払う時間当たり賃金ではありません。今回は製造間接費を機械運転時間で割った計算上の率です。同じ「円/時間」という単位でも何の率かを式の上に書くと、労務費の単価と混同せずに済みます。84,000円を140時間で割った根拠も、AとBが両方この共通費を負担するためと説明できます。

## 基準は問題の指定に従い、何を測るかを読む

作業時間、機械運転時間、使用面積、製造数量、直接労務費額など、配賦には異なる基準を使えます。機械を動かす活動に関係する共通費なら機械運転時間、建物の使用に関係する費用なら面積など、資源の使用との関係が検討されます。ただし、この学習の各設問では指定された基準を用います。

「どの製品にも関係するから半分ずつ」という決め方は、均等配賦の指定や、基準量が等しい条件がある場合に限ります。Aが80時間、Bが60時間という資料があり時間基準と指定されているなら、対象が二つという理由だけで半額にしません。基準量の違いを負担額へ反映するのが配賦の手順です。

また、生産数量を基準にする問題で販売数量を使わないようにします。売れていない製品も製造時の資源を消費しています。逆に販売活動の共通費を販売数量で配賦する指示なら、製造数量を使う必要はありません。何の費用を、何に対して、どの基準で分けるのかを一組で読みます。

<span id="objective-2"></span>

## 製品原価は、直接費と配賦された間接費を合わせる

配賦で求めた負担額は、各製品の製造原価のうち間接費の部分です。すでに製品別に把握している直接費があれば、それに加えて製造原価を求めます。間接費の配賦額だけを「製品の全原価」と答えたり、逆に直接費まで配賦対象の総額へ二度入れたりしないようにします。

<span id="worked-2"></span>

### 例題2：配賦額から製品1個当たりまで進む

Aの直接材料費96,000円、直接労務費64,000円、Bの直接材料費72,000円、直接労務費48,000円です。共通製造間接費は70,000円、指定基準の作業時間はA60時間、B40時間です。Aは100個、Bは80個を同じ条件で完成し、仕掛品はなく、他の原価もありません。

基準総量100時間で割ると配賦率700円/時間、配賦額はA42,000円、B28,000円です。Aの製造原価は96,000＋64,000＋42,000＝202,000円、Bは72,000＋48,000＋28,000＝148,000円となります。

1個当たりはA202,000÷100＝2,020円、B148,000÷80＝1,850円です。Aの方が間接費負担の総額は多いものの、生産数も違うため、総額と単位当たりを分けて比較します。A100個×2,020円＋B80個×1,850円＝350,000円は、直接費総額280,000円＋間接費70,000円と一致します。

### 金額を基準にする配賦率の単位

直接労務費基準では、配賦する間接費を直接労務費総額で割ります。間接費48,000円、直接労務費総額120,000円なら、48,000÷120,000＝0.4です。これは直接労務費1円につき間接費0.4円、割合では40％を意味します。40円/時間という時間率とは違うので、0.4と40％を混同しません。

Aの直接労務費が75,000円なら、Aの配賦額は75,000×0.4＝30,000円です。「40％」を計算機へ40として入れると100倍になってしまいます。百分率の40％は100分の40なので、小数へ直すと0.4です。配賦額が総額48,000円より大きくなったら、率や単位を戻って確かめましょう。

<span id="objective-3"></span>

## 基準が変わると負担割合は変わり、総額は保たれる

同じ共通費でも、基準を変えると各製品の負担額が変わることがあります。配賦は共通費を分ける計算なので、基準変更だけで会社全体の原価が減るわけではありません。製品別の利益を比較する場合も、採用された配賦基準を確認する必要があります。

<span id="worked-3"></span>

### 例題3：時間基準と面積基準を比べる

AとB共通の工場費90,000円を考えます。作業時間はA30時間、B60時間、使用面積はA80㎡、B40㎡です。時間基準と面積基準で、それぞれ全額配賦した場合の負担額を比べます。実際に採用する基準を決める問題ではなく、二つの指定計算の比較です。

時間基準では総90時間なので1,000円/時間、A30,000円、B60,000円です。面積基準では総120㎡なので750円/㎡、A60,000円、B30,000円になります。Aの負担は30,000円変わりますが、どちらも合計は90,000円です。

したがって、面積基準でAの原価が増えても、それだけでAの現場が資源を余分に使ったとは判断できません。配賦基準を変えたことによる表示額の変化です。比較結果には「時間基準でのA負担」「面積基準でのA負担」と基準を添え、どの費用の使い方を表す基準なのかを別に検討します。


### 性質の違う共通費を、指定された基準ごとに分ける

すべての共通費に一つの基準を使うとは限りません。問題が費用ごとに異なる基準を指定しているなら、配賦計算を別々に行い、最後に製品ごとの配賦額を合計します。金額の集計はできても、機械時間と面積を足して一つの分母にはできません。単位の異なる量は別の表へ置きます。

<span id="worked-4"></span>

### 例題4：電力関連費と家賃で、二つの配賦表を作る

共通の電力関連費48,000円は機械時間で、共通家賃60,000円は使用面積で配賦する指定です。Aの機械時間は30時間、Bは50時間、Aの面積は40㎡、Bは60㎡です。他の対象はありません。

電力関連費の配賦率は48,000÷80時間＝600円/時間です。A18,000円、B30,000円になります。家賃の配賦率は60,000÷100㎡＝600円/㎡で、A24,000円、B36,000円です。両方の率が数値上は600ですが、分母の単位が違います。

製品別の配賦額合計はA18,000＋24,000＝42,000円、B30,000＋36,000＝66,000円です。42,000＋66,000＝108,000円が、48,000＋60,000＝108,000円へ戻ります。時間80と面積100を足して180とし、108,000÷180と計算しても、意味のある配賦率にはなりません。分母に何の数量を使うかが計算の根拠です。

もしAの直接費が70,000円、Bの直接費が90,000円なら、配賦後原価はA112,000円、B156,000円です。配賦額の合計108,000円と製品原価の合計268,000円は別の小計です。問いがどちらの数字を求めているかを、答えを書く前に再確認しましょう。

### 配賦の計算に必要な資料を選ぶ

たとえば当月製造間接費を機械運転時間で配賦する問題に、生産数、販売数、直接材料費、機械運転時間がすべて載っている場合があります。多くの数字が載っていても、今回の分母は各製品の機械運転時間の合計です。使わなかった数字を誤りと感じて無理に式へ入れず、指定基準との対応で資料を選びます。

ただし、配賦後の単位当たり製造原価まで求めるなら、生産数は最後に必要になります。計算の段階ごとに必要な数字が違うので、「配賦率」「製品別配賦額」「製品別原価」「1個当たり原価」という欄を設け、順番に埋めていくと整理できます。途中の1時間当たり率を、1個当たり原価と取り違えないようにします。


### 基準総量がゼロなら、通常の割り算は使えない

配賦率は基準総量で割るため、総量がゼロならこの式で率を求められません。原価が発生しているのに、指定された当月作業時間が両製品ともゼロという資料なら、条件や記録を確認する必要があります。対象が二つだから半分ずつという別の基準へ、無条件に変更しません。

一方、Aの基準量だけがゼロでBが20時間、共通費が10,000円なら、基準総量は20時間なので500円/時間と計算できます。時間基準の指定に従った配賦額はA0円、B10,000円です。このAの0円は、その基準による共通費の負担額を表します。Aの直接材料費などもゼロだと判断する根拠にはなりません。配賦額の計算結果と、製品に関係する原価全体を区別してください。

<span id="allocation-source-evidence"></span>

## 原票から配賦の対象になる費用を選び出す

共通費の明細に、ある製品だけに結び付く金額が含まれる場合があります。製品と金額が原票で確かめられるときは、その分を対象製品へ直課し、残りを配賦します。直課する金額を共通費の明細から除いておけば、同じ費用が直課額と配賦額の両方に入りません。

<figure id="allocation-evidence-figure">
<figcaption>図　原票で金額を切り分けてから、共通費を配賦する</figcaption>
<svg aria-hidden="true" focusable="false" viewBox="0 0 340 204" style="display:block;width:100%;max-width:31rem;height:auto;margin:auto">
  <g stroke="var(--teal)" stroke-width="2" fill="none">
    <path d="M170 55v19H85v14m-5-5 5 5 5-5M170 74h85v14m-5-5 5 5 5-5M85 141v17h85v11m-5-5 5 5 5-5M255 141v17h-85" />
  </g>
  <g fill="var(--mint)" stroke="var(--teal)">
    <rect x="73" y="4" width="194" height="51" rx="9"/><rect x="4" y="90" width="162" height="51" rx="9"/><rect x="174" y="90" width="162" height="51" rx="9"/>
  </g>
  <rect x="73" y="171" width="194" height="29" rx="8" fill="var(--blue)" stroke="var(--navy)"/>
  <g fill="var(--ink)" font-size="15" text-anchor="middle">
    <text x="170" y="27">明細 60,000円<tspan x="170" dy="18">原票と照合</tspan></text>
    <text x="85" y="113">B専用 12,000円<tspan x="85" dy="18">Bに直課</tspan></text>
    <text x="255" y="113">共通 48,000円<tspan x="255" dy="18">A・Bに配賦</tspan></text>
    <text x="170" y="191">製品ごとに合計</text>
  </g>
</svg>
<p>明細60,000円のうち、B専用と確認できる12,000円はBへ。残り48,000円だけを、指定された基準でAとBに分けます。</p>
</figure>

### 例題5　共通費の明細にB専用の費用が入っていた場合

次の資料から、製品A・Bの当月製造原価を求めます。工場の集計対象はAとBだけで、月初と月末に仕掛品はありません。材料費と直接労務費は集計済みです。

| 資料 | A | B | 集計時の注意 |
| --- | ---: | ---: | --- |
| 集計済みの直接費 | 74,000円 | 61,000円 | B専用の設備借料はまだ入っていない |
| 機械運転時間 | 24時間 | 16時間 | 設備の共通費に使う |
| 直接作業時間 | 20時間 | 30時間 | 工場監督費に使う |
| 完成数量 | 80個 | 100個 | 1個当たり原価を求めるときに使う |

設備関連費の明細は60,000円ですが、借用伝票でこのうち12,000円はBだけに使った設備の借料と確認できました。残りを機械運転時間で配賦します。これとは別に、工場監督費30,000円を直接作業時間で配賦します。

設備関連費の配賦率は、B専用分を先に除いて48,000÷（24＋16）＝1,200円/機械時間です。設備の共通分はA28,800円、B19,200円。工場監督費の配賦率は30,000÷（20＋30）＝600円/直接作業時間なので、A12,000円、B18,000円と分かれます。

| 集計欄 | A | B | 照合する元の金額 |
| --- | ---: | ---: | ---: |
| 直接費の小計 | 74,000円 | 73,000円 | 74,000＋61,000＋12,000円 |
| 設備費の配賦額 | 28,800円 | 19,200円 | 48,000円 |
| 工場監督費の配賦額 | 12,000円 | 18,000円 | 30,000円 |
| 当月製造原価 | 114,800円 | 110,200円 | 225,000円 |

1個当たりでは、Aは114,800÷80＝1,435円、Bは110,200÷100＝1,102円です。総額は225,000円で、集計済み直接費135,000円と元の明細60,000円、工場監督費30,000円の合計へ戻ります。60,000円を配賦しながらBに12,000円を直課すると、製品原価の合計が明細より12,000円多くなります。総額の検算でその二重計上を発見できます。

<p>借用伝票がなく、設備関連費60,000円の全額を運転時間で配賦する指示だった場合を計算してください。Aの原価と全体の原価は先ほどと比べてどうなりますか。</p>
<details id="try-allocation-without-ticket">
<summary>伝票がない場合の解答を開く</summary>
<p>配賦率は60,000÷40＝1,500円/機械時間です。設備費の配賦額はA36,000円、B24,000円。工場監督費の分け方は変わりません。Aの原価は74,000＋36,000＋12,000＝122,000円、Bは61,000＋24,000＋18,000＝103,000円です。Aは7,200円増え、Bは同額減ります。合計は225,000円のままなので、総額の検算だけでは製品別の負担が正しいかまでは分かりません。原票と割当ての根拠も確認します。</p>
</details>

### 賃率と配賦率に同じ時間を使う場合

直接作業がAで18時間、Bで12時間、消費賃率が1,500円/時間、製造間接費の配賦率が900円/直接作業時間と与えられたとします。Aの直接労務費は18×1,500＝27,000円です。同じ18時間を使っても、間接費配賦額には900円を掛けるため16,200円になります。Bも直接労務費18,000円と間接費配賦額10,800円に分かれます。

二つの率はどちらも円/時間ですが、賃率は作業そのものの原価を求める率で、配賦率は共通費を各製品に配る率です。配賦総額が実際発生額と一致するかは資料の条件によります。この例から分かる配賦総額は27,000円で、工場の実際発生額は資料にありません。「実際共通費を全額配賦する」と条件にある場合に、その総額との一致を確認します。

<span id="worked-allocation-time-correction"></span>

### 例題　作業票の記入先を直し、配賦の内訳を点検する

工場共通費29,400円を、AとBの直接作業時間で配賦します。作業票は分で記録され、集計表では時間当たりの配賦率を使います。最初の記録はAが210分、Bが150分。設備点検60分は工場の共通作業です。共通作業の費用は29,400円に含まれていますが、点検時間はAにもBにも直接対応しないので、配賦基準量には入りません。

<figure id="allocation-time-correction">
<figcaption>作業票の30分をBからAへ移したときの配賦表</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="訂正前後の時間と配賦額">

| 集計する項目 | 訂正前 | 訂正後 |
| --- | ---: | ---: |
| Aの直接作業 | 210分（3.5時間） | 240分（4時間） |
| Bの直接作業 | 150分（2.5時間） | 120分（2時間） |
| 製品別の直接作業合計 | 6時間 | 6時間 |
| Aの配賦額 | 17,150円 | 19,600円 |
| Bの配賦額 | 12,250円 | 9,800円 |

</div>
</figure>

作業票の案件番号を確認すると、Bとされた30分はAの加工でした。30分はBから引いてAへ加えます。分母の6時間も、配賦率の29,400÷6＝4,900円/時間も変わりません。ただしAの負担は4,900円/時間×0.5時間＝2,450円増え、Bは同じ額だけ減ります。訂正後の合計は19,600＋9,800＝29,400円です。

共通作業60分まで分母に入れてしまうと、率は4,200円/時間。A・Bへ割り当てるのは6時間分の25,200円で、4,200円が残ります。元の29,400円を全額配賦する条件に反します。一方、製品間で30分を取り違えた場合には合計が残ることはありません。明細で検出できる誤りと、配賦合計だけで検出できる誤りを分けて確かめます。

<section class="guided-lesson" id="guided-allocation" aria-labelledby="guided-allocation-title">
<h3 id="guided-allocation-title">途中で確認　訂正した時間でBの配賦額を求める</h3>
<p id="guided-allocation-prompt">共通費36,000円を直接作業時間でA・Bに配賦します。当初の作業票はA90分・B150分でしたが、Aのうち30分はBの加工でした。ほかに工場共通の点検は60分あります。訂正したBの配賦額はいくらですか。</p>
<form data-guided-practice data-expected="27000" data-guided-hint="訂正でAとBの直接作業合計は変わりません。点検60分は分母にもBの時間にも含めません。" aria-labelledby="guided-allocation-title" aria-describedby="guided-allocation-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-allocation-input">答え（円）</label> <input id="guided-allocation-input" name="answer" aria-describedby="guided-allocation-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>訂正後はA60分、B180分です。合計240分に占めるBの割合は180÷240＝4分の3。36,000×4分の3＝27,000円です。</p>
</details>
</section>

<span id="worked-transfer"></span>

<figure id="cb2-allocation-time-evidence" data-cb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 273" width="432" height="273" role="img" aria-labelledby="cb2-allocation-time-evidence-title cb2-allocation-time-evidence-desc"><title id="cb2-allocation-time-evidence-title">直接作業の集計照合票</title><desc id="cb2-allocation-time-evidence-desc">Aの加工は20時間。Bとして集計した時間は30時間（うち点検10時間）。全体の製造費明細は30,000円。配賦基準は直接作業時間です。点検費用を含むことと、点検時間を分母へ入れることは別に確認します。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><path d="M16 12H386L416 42V261H16Z M386 12V42H416" fill="var(--paper)" stroke="var(--muted)" stroke-width="2"/><text x="32" y="46" font-size="21" text-anchor="start" fill="currentColor">直接作業の集計照合票</text><text x="32" y="73" font-size="18" text-anchor="start" fill="currentColor">学習用の架空資料</text><path d="M32 84H398" stroke="var(--muted)"/><text x="32" y="110" font-size="18" text-anchor="start" fill="currentColor">Aの加工</text><text x="398" y="135" font-size="19" text-anchor="end" fill="currentColor">20時間</text><text x="32" y="166" font-size="18" text-anchor="start" fill="currentColor">Bとして集計した時間</text><text x="398" y="191" font-size="19" text-anchor="end" fill="currentColor">30時間（うち点検10時間）</text><text x="32" y="222" font-size="18" text-anchor="start" fill="currentColor">全体の製造費明細</text><text x="398" y="247" font-size="19" text-anchor="end" fill="currentColor">30,000円</text></g></svg><figcaption>配賦基準は直接作業時間です。点検費用を含むことと、点検時間を分母へ入れることは別に確認します。</figcaption></figure>

### 例題　別の製品の時間を直すと、自分の配賦額も変わる

工場の共通費30,000円を、Aの直接作業20時間とBの直接作業30時間で配賦しました。その後、日報を確認すると、Bの30時間には工場共通の点検10時間が含まれていました。配賦基準は直接作業時間なので、点検をBの時間と全体の時間の両方から外します。

| 集計 | 配賦に使う時間 | 配賦率 | Aの負担 | Bの負担 |
| --- | ---: | ---: | ---: | ---: |
| 訂正前 | 20＋30＝50時間 | 600円/時間 | 12,000円 | 18,000円 |
| 訂正後 | 20＋20＝40時間 | 750円/時間 | 15,000円 | 15,000円 |

Aの直接作業は20時間のままです。それでも、同じ共通費を前より短い時間で分けるため、1時間当たりの負担が上がり、Aの負担も3,000円増えます。Bの時間だけを訂正し、前の率600円を使うと、二製品に配賦する額は合計24,000円にしかなりません。共通費に戻して6,000円不足するところまで調べると、直すべき値が分かります。

<details>
<summary>共通費の中にA専用の6,000円も含まれていた場合</summary>
<p>共通費は30,000−6,000＝24,000円で、訂正した40時間で割ると600円/時間です。A・Bに12,000円ずつ配賦し、Aには専用分6,000円を直課します。A18,000円とB12,000円の合計は元の30,000円です。</p>
</details>


<section class="cb-visual-lab" id="cb2-allocation-visual-lab" data-cb-lab aria-labelledby="cb2-allocation-lab-title"><h3 id="cb2-allocation-lab-title">同じ合計額でも、基準と専用額の確認が必要になる</h3><p>製造費30,000円の例を使います。円グラフは、この明細から各製品へ集まる額を表し、専用分がある場合は直課額も含めます。</p><fieldset data-cb-lab-controls hidden><legend>条件を比べる</legend><label for="cb2-allocation-control-wrong"><input id="cb2-allocation-control-wrong" type="radio" name="cb2-allocation-case" value="wrong" data-cb-lab-choice checked> 点検10時間をBに含めた表</label><label for="cb2-allocation-control-correct"><input id="cb2-allocation-control-correct" type="radio" name="cb2-allocation-case" value="correct" data-cb-lab-choice> 点検を直接作業から外す</label><label for="cb2-allocation-control-dedicated"><input id="cb2-allocation-control-dedicated" type="radio" name="cb2-allocation-case" value="dedicated" data-cb-lab-choice> A専用6,000円も判明</label></fieldset><div data-cb-lab-state="wrong" data-cb-lab-label="点検10時間をBに含めた表" data-cb-lab-summary="誤った基準A20・B30時間では、A12,000円・B18,000円と計算されます。合計30,000円は合いますが、Bの加工ではない10時間を分母へ含んでいます。"><figure id="cb2-allocation-case-wrong" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 321" width="432" height="321" role="img" aria-labelledby="cb2-allocation-case-wrong-title cb2-allocation-case-wrong-desc"><title id="cb2-allocation-case-wrong-title">同じ明細30,000円の負担</title><desc id="cb2-allocation-case-wrong-desc">A12000円、B18000円、合計30000円。面積の比を金額の比に合わせています。誤った基準A20・B30時間では、A12,000円・B18,000円と計算されます。合計30,000円は合いますが、Bの加工ではない10時間を分母へ含んでいます。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="27" font-size="20" text-anchor="start" fill="currentColor">同じ明細30,000円の負担</text><circle cx="216" cy="120" r="74" fill="var(--amber)" stroke="var(--muted)"/><path d="M216 120L216 46A74 74 0 0 1 259.49611 179.86726Z" fill="var(--teal)" stroke="var(--paper)"/><text x="249" y="119" font-size="20" text-anchor="middle" fill="var(--paper)">A</text><text x="181" y="119" font-size="20" text-anchor="middle" fill="var(--paper)">B</text><text x="24" y="229" font-size="18" text-anchor="start" fill="currentColor">Aの負担 12,000円</text><text x="24" y="263" font-size="18" text-anchor="start" fill="currentColor">Bの負担 18,000円</text><text x="24" y="297" font-size="18" text-anchor="start" fill="currentColor">合計 30,000円</text></g></svg><figcaption>誤った基準A20・B30時間では、A12,000円・B18,000円と計算されます。合計30,000円は合いますが、Bの加工ではない10時間を分母へ含んでいます。</figcaption></figure></div><div data-cb-lab-state="correct" data-cb-lab-label="点検を直接作業から外す" data-cb-lab-summary="A20・B20時間へ直すと率は750円/時間で、両製品15,000円ずつです。費用総額は変わらず、分ける割合だけを訂正します。" hidden><figure id="cb2-allocation-case-correct" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 321" width="432" height="321" role="img" aria-labelledby="cb2-allocation-case-correct-title cb2-allocation-case-correct-desc"><title id="cb2-allocation-case-correct-title">同じ明細30,000円の負担</title><desc id="cb2-allocation-case-correct-desc">A15000円、B15000円、合計30000円。面積の比を金額の比に合わせています。A20・B20時間へ直すと率は750円/時間で、両製品15,000円ずつです。費用総額は変わらず、分ける割合だけを訂正します。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="27" font-size="20" text-anchor="start" fill="currentColor">同じ明細30,000円の負担</text><circle cx="216" cy="120" r="74" fill="var(--amber)" stroke="var(--muted)"/><path d="M216 120L216 46A74 74 0 0 1 216.00000 194.00000Z" fill="var(--teal)" stroke="var(--paper)"/><text x="249" y="119" font-size="20" text-anchor="middle" fill="var(--paper)">A</text><text x="181" y="119" font-size="20" text-anchor="middle" fill="var(--paper)">B</text><text x="24" y="229" font-size="18" text-anchor="start" fill="currentColor">Aの負担 15,000円</text><text x="24" y="263" font-size="18" text-anchor="start" fill="currentColor">Bの負担 15,000円</text><text x="24" y="297" font-size="18" text-anchor="start" fill="currentColor">合計 30,000円</text></g></svg><figcaption>A20・B20時間へ直すと率は750円/時間で、両製品15,000円ずつです。費用総額は変わらず、分ける割合だけを訂正します。</figcaption></figure></div><div data-cb-lab-state="dedicated" data-cb-lab-label="A専用6,000円も判明" data-cb-lab-summary="明細30,000円のうちA専用6,000円を直課し、共通24,000円を訂正後の40時間で配ります。Aは直課6,000円と配賦12,000円の計18,000円、Bは12,000円です。" hidden><figure id="cb2-allocation-case-dedicated" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 321" width="432" height="321" role="img" aria-labelledby="cb2-allocation-case-dedicated-title cb2-allocation-case-dedicated-desc"><title id="cb2-allocation-case-dedicated-title">同じ明細30,000円の負担</title><desc id="cb2-allocation-case-dedicated-desc">A18000円、B12000円、合計30000円。面積の比を金額の比に合わせています。明細30,000円のうちA専用6,000円を直課し、共通24,000円を訂正後の40時間で配ります。Aは直課6,000円と配賦12,000円の計18,000円、Bは12,000円です。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="27" font-size="20" text-anchor="start" fill="currentColor">同じ明細30,000円の負担</text><circle cx="216" cy="120" r="74" fill="var(--amber)" stroke="var(--muted)"/><path d="M216 120L216 46A74 74 0 1 1 172.50389 179.86726Z" fill="var(--teal)" stroke="var(--paper)"/><text x="249" y="119" font-size="20" text-anchor="middle" fill="var(--paper)">A</text><text x="181" y="119" font-size="20" text-anchor="middle" fill="var(--paper)">B</text><text x="24" y="229" font-size="18" text-anchor="start" fill="currentColor">Aの負担 18,000円</text><text x="24" y="263" font-size="18" text-anchor="start" fill="currentColor">Bの負担 12,000円</text><text x="24" y="297" font-size="18" text-anchor="start" fill="currentColor">合計 30,000円</text></g></svg><figcaption>明細30,000円のうちA専用6,000円を直課し、共通24,000円を訂正後の40時間で配ります。Aは直課6,000円と配賦12,000円の計18,000円、Bは12,000円です。</figcaption></figure></div><p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>三つの条件と理由を読む</summary><dl><dt>点検10時間をBに含めた表</dt><dd>誤った基準A20・B30時間では、A12,000円・B18,000円と計算されます。合計30,000円は合いますが、Bの加工ではない10時間を分母へ含んでいます。</dd><dt>点検を直接作業から外す</dt><dd>A20・B20時間へ直すと率は750円/時間で、両製品15,000円ずつです。費用総額は変わらず、分ける割合だけを訂正します。</dd><dt>A専用6,000円も判明</dt><dd>明細30,000円のうちA専用6,000円を直課し、共通24,000円を訂正後の40時間で配ります。Aは直課6,000円と配賦12,000円の計18,000円、Bは12,000円です。</dd></dl></details></section>

<span id="worked-allocation-rounding"></span>

## 端数と逆算を含む練習

端数処理は問題の指示に従います。共通費10,000円をA1単位、B2単位で分ける例を考えます。指定は「Aを円未満で四捨五入し、Bを残額とする」です。Aは10,000×1÷3＝3,333.33…円から3,333円、Bは10,000−3,333＝6,667円となります。両方を同じように切り捨てて9,999円にし、残る1円を放置しないようにします。端数の処理方法を勝手に選びません。

案内付きで逆算します。配賦率が500円/時間、A配賦額15,000円なら、Aの基準時間は15,000÷500＝30時間です。全体の間接費40,000円なら基準総量は40,000÷500＝80時間で、Bだけが他の対象ならB50時間です。数量×率＝金額の関係を逆へたどっています。

自分で計算してください。共通費72,000円、A作業20時間、B作業40時間、A直接費50,000円、B直接費80,000円です。配賦率、A・B配賦額、製品別製造原価を求めます。端数は生じません。

配賦率は72,000÷60＝1,200円/時間、配賦額はA24,000円、B48,000円です。製品別原価はA74,000円、B128,000円、合計202,000円です。50,000＋80,000＋72,000＝202,000円とも一致します。答えを出したら、「分母へ全対象を含めたか」「直接費を二度入れていないか」「配賦額が総額へ戻るか」の順で自分の式を点検してみましょう。

建物の家賃を製造と販売の用途に分けてから、製品別の原価を求める例は[共通費を部門から製品へ配賦する](../cb2-department-cost-route/)で扱います。

## 公式資料で確かめる

- [日本商工会議所・原価計算初級の出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)
- [日本商工会議所・上位級とのつながり](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)

出題範囲の確認日：2026年12月2日。数値・企業例・練習問題は当サイトで作成しています。
