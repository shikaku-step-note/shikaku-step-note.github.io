---
{
  "stableId": "cb2-behavior",
  "qualification": "cost-beginner",
  "title": "変動費と固定費の違い｜費用の計算と条件の変化",
  "description": "費用を変動費と固定費に分け、販売数量から総額を計算します。契約の料金が変わる数量をまたぐときは、使える範囲と新しい条件を確かめます。",
  "order": 23,
  "unit": 4,
  "minutes": 94,
  "sample": false,
  "subject": "cost",
  "syllabus": [
    2
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材",
  "updated": "2026-12-02",
  "objectives": [
    "活動量と費用の関係から変動費・固定費を区別する",
    "総額と単位当たりの費用を数量に合わせて計算する",
    "直接・間接の区分との違いと計算の前提を説明する"
  ],
  "prerequisite": "原価の分類と、製品別の損益計算を学んでから進めてください。",
  "keywords": [
    "変動費",
    "固定費",
    "単位変動費",
    "単位固定費",
    "活動量",
    "関連範囲",
    "固変分解",
    "変動費と固定費の違い"
  ],
  "glossary": [
    {
      "term": "変動費",
      "definition": "この教材の一定の活動範囲で、活動量に比例して総額が変化する費用。"
    },
    {
      "term": "固定費",
      "definition": "この教材の一定期間・一定の活動範囲で、活動量が変わっても総額が変わらない費用。"
    },
    {
      "term": "単位変動費",
      "definition": "製品一個など、活動一単位当たりの変動費。比例モデルでは一定とする。"
    },
    {
      "term": "単位固定費",
      "definition": "固定費総額を活動量で割って計算した一単位当たりの負担額。"
    },
    {
      "term": "活動量",
      "definition": "費用との関係を分析する基準となる、生産数量・販売数量・提供件数など。"
    },
    {
      "term": "関連範囲",
      "definition": "費用の比例関係や固定費総額を一定とみなせる活動量の範囲。"
    },
    {
      "term": "固変分解",
      "definition": "費用を、活動量に比例する部分と、活動量によらない部分に分けること。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "variable-cost",
      "term": "変動費",
      "definition": "対象期間・範囲の中で、活動量に応じて増減すると見込む費用。"
    },
    {
      "id": "fixed-cost",
      "term": "固定費",
      "definition": "対象期間・範囲の中で、活動量が変わっても総額が変わらないと見込む費用。"
    },
    {
      "id": "activity",
      "term": "活動量",
      "definition": "費用との関係を調べるための数量。製造数・販売数・作業時間などを使います。"
    }
  ]
}
---

<span id="first-reading"></span>

販売する個数や稼働時間が変わると、費用の総額も変わります。この変化の基準にする数量や時間が<a class="lesson-term" data-lesson-term href="#lesson-term-activity">活動量</a>です。材料費のように、使う量に応じて総額が増減する部分は<a class="lesson-term" data-lesson-term href="#lesson-term-variable-cost">変動費</a>と呼びます。一定の数量の範囲で総額が変わらない部分は<a class="lesson-term" data-lesson-term href="#lesson-term-fixed-cost">固定費</a>です。たとえば月額が決まっている家賃は、その契約で場所を借りられる間は、注文数が少し変わっても同じ額を見込みます。

費用の総額を求めるときは、対象とする月を決め、数量に応じて増える金額と、その月にかかる一定額を分けます。ただし、契約で数量の上限が決まっている場合は、その上限を超えると別の月額が適用されることがあります。計算する前に、数量と料金のどの組合せが当てはまるかを読み取ってください。この章では条件として与えられた月額を使い、税金は扱いません。

<span id="objective-1"></span>

## 分類の基準は、数量が変わったときの総額の動き

焼き菓子を一袋作るたびに材料を120円分使うなら、100袋の材料費は12,000円、200袋なら24,000円です。活動量に比例して総額が動く費用を変動費とします。一袋当たりの120円は、数量を増やしても変わらない条件です。変わるのは総額であることを、名前と一緒に覚えます。

月額家賃60,000円が数量にかかわらず発生する条件なら、100袋でも200袋でも家賃総額は60,000円です。これが固定費です。ただし一袋当たりに割り付けると、100袋のとき600円、200袋なら300円になります。同じ固定費でも、総額を見るか単位当たりを見るかで動きが違います。

<figure id="unit4-behavior-model">
<figcaption id="unit4-behavior-model-caption">費用の分類と総額に使う単位</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit4-behavior-model-caption">

| 費用の区分 | 数量が2倍になったときの総額 | 単位当たりの金額 |
| --- | --- | --- |
| 比例する変動費 | 2倍 | 一定 |
| 関連範囲内の固定費 | 一定 | 2分の1 |

</div>
</figure>

「一個当たりで一定だから固定費」と判断すると、変動費と逆になります。分類するときは、最初に総額の動きを調べてください。また、支払日や現金払いかどうかは、この区分の基準にはなりません。材料を掛けで仕入れても、消費した材料費が数量に比例する条件なら変動費として扱います。

## 活動量と対象期間をそろえてから掛け算する

製造費を予測するなら生産数量、販売手数料を予測するなら販売数量が基準になることがあります。生産した数量と販売した数量に差がある場合、すべての費用を販売数量に掛ければよいわけではありません。CVP分析で一つの数量を使う場合は、在庫が変わらず、生産数量と販売数量が等しいなどの前提を置きます。

月額の固定費と、年間の販売数量をそのまま組み合わせることもできません。月額50,000円を年間の費用にするなら、毎月同額という条件で12か月分に直します。問題の表を読むとき、単価の「円／個」、数量の「個／月」、固定費の「円／月」を欄外に書くと、単位の不一致を見つけられます。

<span id="worked-1"></span>

### 例題1：数量を増やした月の総費用を予測する

弁当を月に800個販売する店を考えます。製造・販売数量は同じで在庫はなく、材料・容器などの変動費は一個当たり260円、固定費総額は月144,000円です。販売数量が1,100個になった月も、この単価と固定費が変わらないものとします。

まず800個の変動費は260×800＝208,000円です。総費用は208,000＋144,000＝352,000円になります。1,100個では変動費260×1,100＝286,000円、総費用286,000＋144,000＝430,000円です。増加額は78,000円で、増えた300個×260円と一致します。

固定費を含む352,000円全体を1,100÷800倍すると484,000円となり、家賃などまで数量に応じて増やした計算になります。費用を分けてから数量を掛ける理由は、この54,000円の過大計算を避けるためです。増加数量に単位変動費を掛ける検算なら、元の総額をもう一度計算しなくても確認できます。

<span id="objective-2"></span>

## 総額から単位当たりへ、単位当たりから総額へ戻せるようにする

比例モデルの総費用は「単位変動費×活動量＋固定費総額」です。活動量が0なら、変動費は0になりますが固定費は残ります。数量0のとき、一個当たりの費用は割り算ができないため定義しません。固定費が残ることと、一個当たりの値が求められることは別の話です。

数量が正なら、一個当たり総費用は「単位変動費＋固定費総額÷活動量」です。生産量が増えると一個当たりの固定費が小さくなるので、一個当たり総費用も下がります。ただし、この下がり方をそのまま材料の値引きと解釈してはいけません。材料単価は同じでも、固定費を分ける個数が増えたために平均額が変わるからです。

<span id="worked-2"></span>

### 例題2：平均費用の低下を内訳で確かめる

印刷物一部当たりの変動費を180円、月の固定費を90,000円とします。500部と750部の二つの数量を比較します。単価や契約の変更はありません。

500部では変動費総額90,000円、固定費90,000円、総費用180,000円です。一部当たり総費用は360円で、内訳は変動費180円と固定費180円です。750部では変動費135,000円、固定費90,000円、総費用225,000円となり、一部当たりは300円です。その内訳は180円と120円です。

一部当たり総費用は60円下がりましたが、総費用は45,000円増えています。「平均が下がったから支払う総額も減った」と読んではいけません。単位当たりの負担を比較したいのか、月の総額を予測したいのかで答える金額を選びます。最後に300×750＝225,000円と戻せることも確認します。

## 複合した契約は、基本部分と従量部分に分ける

機械利用料が「月額基本料24,000円＋運転一時間当たり300円」という契約なら、固定費24,000円と変動費300円／時間を含みます。費目が一つだから一種類に分類する、という処理では契約の構造を表せません。問題が内訳を示していれば、そのまま二つに分けます。

100時間の利用料は24,000＋300×100＝54,000円です。140時間なら66,000円となり、差12,000円は40時間×300円です。基本料は両方に共通しているので、差を計算するときには消えます。与えられた費用総額の差から単価を読む問題でも、この関係が手掛かりになります。

二つの数量と費用だけで、実際の費用構造が必ず分かるわけではありません。この教材で差から単価を求める場合には「同じ固定費・同じ比例単価で表せる」という条件を明示します。工場の増設や価格改定が混ざっていれば、同じ方法を無条件に適用できません。

<span id="objective-3"></span>

## 直接費・間接費は、別の問いに答える分類

直接費か間接費かは「対象製品に直接結び付けて測定できるか」という分類です。変動費か固定費かは「活動量に対して総額がどう動くか」です。二つの基準を同じものにすると、専用機械の月額費用などを正しく整理できません。

ある製品専用の機械を月額で借りるとします。その製品だけに直接対応させられるので直接費であり、数量によらず月額一定なら固定費でもあります。一方、複数製品に共通する電力費で、合計運転時間に比例する部分は、製品に直接測定できない条件なら間接費かつ変動費です。製品への対応と数量への反応を、一回ずつ別々に判断します。

<span id="worked-3"></span>

### 例題3：同じ費用を二つの軸で分類する

製品Aだけに使う型の月額賃借料30,000円は、Aへの対応が明らかで、月の生産が200個から300個へ増えても変わりません。したがって直接費・固定費です。共通設備の洗浄剤は一運転当たり500円で、製品別の消費量を直接測れず、共通費として処理する条件なら間接費・変動費です。

このとき、Aの型を一個当たりに配分すると200個なら150円、300個なら100円です。単位負担が変わっても、月額30,000円が固定という判定は変わりません。洗浄剤を20回使えば10,000円、30回なら15,000円となり、共通費であっても総額は変動します。問題の条件から二つの判断を説明できれば、用語の暗記を越えて分類を使えます。

## 固定とみなせる範囲を越えたら条件を読み直す

月800〜1,200個なら既存設備で製造できても、1,201個以上では追加設備の賃借料が必要になるかもしれません。その場合、固定費が永遠に一定というモデルは使えません。問題が与えた関連範囲の内側で計算し、範囲を越える数量を求めたら、追加条件を確認します。

同様に、材料を大量購入したときだけ単価が下がる契約では、すべての数量に同じ単位変動費を使うとは限りません。初級の比例モデルは、条件を整理して利益の関係を見るためのものです。計算結果を解釈するときにも「この単価と固定費が維持される範囲」という前提を添えます。

<span id="behavior-transfer-case"></span>

## 契約の境目では、増えた一個に何がかかるかを分けて読む

工房が使う加工設備は基本契約で月500個まで処理でき、基本料は月54,000円です。501個以上の月は設備の追加契約料18,000円がかかります。材料費は契約の区分にかかわらず一個140円とします。

<figure id="behavior-transfer-worksheet">
<figcaption id="behavior-transfer-worksheet-caption">500個までは一個につき140円ずつ増え、501個に達する月は材料費に加えて月額も増えます。</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="behavior-transfer-worksheet-caption">
<table>
<thead><tr><th scope="col">月の生産数</th><th scope="col">材料費</th><th scope="col">設備の固定費</th><th scope="col">総費用</th></tr></thead>
<tbody>
<tr><th scope="row">430個</th><td>60,200円</td><td>54,000円</td><td>114,200円</td></tr>
<tr><th scope="row">500個</th><td>70,000円</td><td>54,000円</td><td>124,000円</td></tr>
<tr><th scope="row">501個</th><td>70,140円</td><td>72,000円</td><td>142,140円</td></tr>
</tbody>
</table>
</div>
</figure>

500個から501個へ一個増やしたとき、材料費の増加は140円です。その月は追加設備が必要になるので、総費用の増加は140＋18,000＝18,140円となります。契約料の18,000円は、501個に掛ける単価でも、超えた部分だけに掛ける単価でもありません。どの数量の範囲に入った月が支払うのかを確かめます。

そのまま翌月が600個になった場合、前月501個と比べて総費用はいくら増えますか。

<details>
<summary>考え方と答えを確認する</summary>
<p>追加設備料は両月とも18,000円なので、変わるのは99個分の材料費だけです。140円×99個＝13,860円増え、600個の総費用は156,000円となります。</p>
</details>

<section class="guided-lesson" id="guided-behavior" aria-labelledby="guided-behavior-title">
<h3 id="guided-behavior-title">途中で確認　条件をまたぐ数量で総費用を求める</h3>
<p id="guided-behavior-prompt">月500個までは固定費65,000円、1個当たりの変動費120円です。今月は700個で、500個を超えると月35,000円の設備契約が追加されます。変動費は全数量で1個120円のままです。700個の総費用はいくらですか。</p>
<form data-guided-practice data-expected="184000" data-guided-hint="700個の変動費と、数量の範囲を超えた月の固定費を別々に計算します。" aria-labelledby="guided-behavior-title" aria-describedby="guided-behavior-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-behavior-input">答え（円）</label> <input id="guided-behavior-input" name="answer" aria-describedby="guided-behavior-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>変動費は700×120＝84,000円。固定費は65,000＋35,000＝100,000円です。合計184,000円になります。</p>
</details>
</section>

<!-- cb-upgrade-unit34:start -->

関連範囲は、同じ単価や固定費を使える数量の範囲です。月額契約が切り替わる境目では、変動費の増分だけで総費用の差を説明できません。まずその月に当てはまる契約を選びます。

<figure id="cb2-behavior-equipment-capacity" data-cb-visual-type="spatial"><svg viewBox="0 0 440 350" role="img" aria-labelledby="cb2-behavior-equipment-capacity-title cb2-behavior-equipment-capacity-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-behavior-equipment-capacity-title">数量と設備契約</title><desc id="cb2-behavior-equipment-capacity-desc">基本設備の横に追加設備を配置。月500個の範囲を超えた月に固定費の月額が増える。</desc><text x="20" y="28" font-size="20" text-anchor="start">契約の境目で設備が一台増える</text><path d="M35 115 h155 v125 h-155 Z M55 115 V82 h105 v33 M53 240 v18 M172 240 v18" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="60" y="140" width="105" height="55" fill="var(--mint)" stroke="currentColor"/><circle cx="79" cy="167" r="11" fill="var(--paper)" stroke="currentColor"/><circle cx="114" cy="167" r="11" fill="var(--paper)" stroke="currentColor"/><circle cx="149" cy="167" r="11" fill="var(--paper)" stroke="currentColor"/><text x="35" y="285" font-size="18" text-anchor="start">基本の設備</text><path d="M245 115 h155 v125 h-155 Z M265 115 V82 h105 v33 M263 240 v18 M382 240 v18" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="270" y="140" width="105" height="55" fill="var(--mint)" stroke="currentColor"/><circle cx="289" cy="167" r="11" fill="var(--paper)" stroke="currentColor"/><circle cx="324" cy="167" r="11" fill="var(--paper)" stroke="currentColor"/><circle cx="359" cy="167" r="11" fill="var(--paper)" stroke="currentColor"/><text x="245" y="285" font-size="18" text-anchor="start">追加する設備</text><text x="20" y="65" font-size="18" text-anchor="start">月500個までは基本契約だけ</text><text x="20" y="322" font-size="18" text-anchor="start">501個以上は月額18,000円を追加</text></svg><figcaption>設備の形と配置は模式図です。材料の単価140円と、月の契約額を別に読みます。</figcaption></figure>

<section class="cb-visual-lab" id="cb2-behavior-visual-lab" data-cb-lab aria-labelledby="cb2-behavior-visual-lab-heading">
<h3 id="cb2-behavior-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-behavior-visual-lab-intro">直前の基本固定費54,000円、501個以上の追加18,000円、材料140円/個の例です。500個と501個の差を、固定費と変動費に分けて読んでください。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-behavior-cb-choice-q430"><input type="radio" id="cb2-behavior-cb-choice-q430" name="cb2-behavior-cb-cases" data-cb-lab-choice value="q430" aria-describedby="cb2-behavior-visual-lab-intro" checked>430個を製造する月</label><label for="cb2-behavior-cb-choice-q500"><input type="radio" id="cb2-behavior-cb-choice-q500" name="cb2-behavior-cb-cases" data-cb-lab-choice value="q500" aria-describedby="cb2-behavior-visual-lab-intro">500個を製造する月</label><label for="cb2-behavior-cb-choice-q501"><input type="radio" id="cb2-behavior-cb-choice-q501" name="cb2-behavior-cb-cases" data-cb-lab-choice value="q501" aria-describedby="cb2-behavior-visual-lab-intro">501個を製造する月</label></fieldset>
<div data-cb-lab-state="q430" data-cb-lab-label="430個を製造する月" data-cb-lab-summary="430個の変動費は60,200円、固定費は54,000円、総費用は114,200円です。この範囲では基本固定費54,000円が同じです。数量を掛けるのは一個当たりの変動費140円です。"><figure id="cb2-behavior-state-q430" data-cb-visual-type="graph"><svg viewBox="0 0 440 233" role="img" aria-labelledby="cb2-behavior-state-q430-title cb2-behavior-state-q430-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-behavior-state-q430-title">数量と契約に対応する総費用</title><desc id="cb2-behavior-state-q430-desc">変動費60,200円。固定費54,000円</desc><text x="20" y="28" font-size="20" text-anchor="start">数量と契約に対応する総費用</text><rect x="20" y="52" width="400" height="42" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="52" width="150.5000" height="42" fill="var(--navy)" stroke="var(--paper)" stroke-width="2"/><rect x="170.5000" y="52" width="135.0000" height="42" fill="var(--teal)" stroke="var(--paper)" stroke-width="2"/><rect x="22" y="115" width="16" height="16" fill="var(--navy)"/><text x="50" y="130" font-size="18" text-anchor="start">変動費</text><text x="420" y="130" font-size="18" text-anchor="end">60,200円</text><rect x="22" y="154" width="16" height="16" fill="var(--teal)"/><text x="50" y="169" font-size="18" text-anchor="start">固定費</text><text x="420" y="169" font-size="18" text-anchor="end">54,000円</text><text x="20" y="221" font-size="18" text-anchor="start">棒の上限160,000円で比較する</text></svg><figcaption>全状態で0〜160,000円の同じ尺度です。棒の全長は総費用、色の内訳は変動費と固定費を示します。</figcaption></figure><p>430個の変動費は60,200円、固定費は54,000円、総費用は114,200円です。この範囲では基本固定費54,000円が同じです。数量を掛けるのは一個当たりの変動費140円です。</p></div>
<div data-cb-lab-state="q500" data-cb-lab-label="500個を製造する月" data-cb-lab-summary="500個の変動費は70,000円、固定費は54,000円、総費用は124,000円です。この範囲では基本固定費54,000円が同じです。数量を掛けるのは一個当たりの変動費140円です。" hidden><figure id="cb2-behavior-state-q500" data-cb-visual-type="graph"><svg viewBox="0 0 440 233" role="img" aria-labelledby="cb2-behavior-state-q500-title cb2-behavior-state-q500-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-behavior-state-q500-title">数量と契約に対応する総費用</title><desc id="cb2-behavior-state-q500-desc">変動費70,000円。固定費54,000円</desc><text x="20" y="28" font-size="20" text-anchor="start">数量と契約に対応する総費用</text><rect x="20" y="52" width="400" height="42" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="52" width="175.0000" height="42" fill="var(--navy)" stroke="var(--paper)" stroke-width="2"/><rect x="195.0000" y="52" width="135.0000" height="42" fill="var(--teal)" stroke="var(--paper)" stroke-width="2"/><rect x="22" y="115" width="16" height="16" fill="var(--navy)"/><text x="50" y="130" font-size="18" text-anchor="start">変動費</text><text x="420" y="130" font-size="18" text-anchor="end">70,000円</text><rect x="22" y="154" width="16" height="16" fill="var(--teal)"/><text x="50" y="169" font-size="18" text-anchor="start">固定費</text><text x="420" y="169" font-size="18" text-anchor="end">54,000円</text><text x="20" y="221" font-size="18" text-anchor="start">棒の上限160,000円で比較する</text></svg><figcaption>全状態で0〜160,000円の同じ尺度です。棒の全長は総費用、色の内訳は変動費と固定費を示します。</figcaption></figure><p>500個の変動費は70,000円、固定費は54,000円、総費用は124,000円です。この範囲では基本固定費54,000円が同じです。数量を掛けるのは一個当たりの変動費140円です。</p></div>
<div data-cb-lab-state="q501" data-cb-lab-label="501個を製造する月" data-cb-lab-summary="501個の変動費は70,140円、固定費は72,000円、総費用は142,140円です。501個で契約の範囲が変わるため、一個増やす影響は材料140円と追加固定費18,000円の合計18,140円です。" hidden><figure id="cb2-behavior-state-q501" data-cb-visual-type="graph"><svg viewBox="0 0 440 233" role="img" aria-labelledby="cb2-behavior-state-q501-title cb2-behavior-state-q501-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-behavior-state-q501-title">数量と契約に対応する総費用</title><desc id="cb2-behavior-state-q501-desc">変動費70,140円。固定費72,000円</desc><text x="20" y="28" font-size="20" text-anchor="start">数量と契約に対応する総費用</text><rect x="20" y="52" width="400" height="42" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="52" width="175.3500" height="42" fill="var(--navy)" stroke="var(--paper)" stroke-width="2"/><rect x="195.3500" y="52" width="180.0000" height="42" fill="var(--teal)" stroke="var(--paper)" stroke-width="2"/><rect x="22" y="115" width="16" height="16" fill="var(--navy)"/><text x="50" y="130" font-size="18" text-anchor="start">変動費</text><text x="420" y="130" font-size="18" text-anchor="end">70,140円</text><rect x="22" y="154" width="16" height="16" fill="var(--teal)"/><text x="50" y="169" font-size="18" text-anchor="start">固定費</text><text x="420" y="169" font-size="18" text-anchor="end">72,000円</text><text x="20" y="221" font-size="18" text-anchor="start">棒の上限160,000円で比較する</text></svg><figcaption>全状態で0〜160,000円の同じ尺度です。棒の全長は総費用、色の内訳は変動費と固定費を示します。</figcaption></figure><p>501個の変動費は70,140円、固定費は72,000円、総費用は142,140円です。501個で契約の範囲が変わるため、一個増やす影響は材料140円と追加固定費18,000円の合計18,140円です。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>430個を製造する月</dt><dd>430個の変動費は60,200円、固定費は54,000円、総費用は114,200円です。この範囲では基本固定費54,000円が同じです。数量を掛けるのは一個当たりの変動費140円です。</dd><dt>500個を製造する月</dt><dd>500個の変動費は70,000円、固定費は54,000円、総費用は124,000円です。この範囲では基本固定費54,000円が同じです。数量を掛けるのは一個当たりの変動費140円です。</dd><dt>501個を製造する月</dt><dd>501個の変動費は70,140円、固定費は72,000円、総費用は142,140円です。501個で契約の範囲が変わるため、一個増やす影響は材料140円と追加固定費18,000円の合計18,140円です。</dd></dl></details></section>

<!-- cb-upgrade-unit34:end -->

## 自分で計算してから、総額と単位を照合する

練習として、単位変動費150円、固定費72,000円、数量600個の総費用と一個当たり総費用を求めてください。まず変動費は90,000円、総費用は162,000円です。これを600個で割ると270円／個になります。数量900個では総費用207,000円、一個当たり230円です。固定費総額を変えなかったか、一個当たり固定費だけが120円から80円へ下がったかを確かめます。

次に数量が300個増えた影響だけを説明すると、費用増加45,000円＝300個×150円です。総額162,000円と207,000円の差とも一致します。計算の途中に円／個と個を書き、掛けた結果が円になることまで確認してから、下の理解度チェックへ進んでください。

## 二つの数量の資料から、固定部分も取り出す

同じ比例単価と固定費で表せるという条件で、400個の総費用が188,000円、700個では254,000円だったとします。数量が300個増える間の費用増66,000円は、固定費が変わらないため、変動費の増加だけです。一個当たり66,000÷300＝220円と求められます。

ここで終わらず、固定費を元の総額から取り出します。400個分の変動費は88,000円なので、固定費は188,000−88,000＝100,000円です。700個の資料でも254,000−154,000＝100,000円となります。同じ固定費に戻ることが、二つの資料を同じモデルで説明できる確認です。

この式なら600個の予測費用は220×600＋100,000＝232,000円です。400個の平均費用470円を600個へ掛けた282,000円と違う理由を説明してください。470円には、400個で割った固定費250円が入っています。それを600個へ掛けると、固定費まで150,000円に増やしたことになります。

<span id="worked-behavior-contract-ranges"></span>

### 例題　設備と材料単価が同時に変わる月を、別の条件で計算する

二つの月の費用差から単位変動費を求めるときは、両月の固定費と単位変動費がそれぞれ同じであることを確かめます。固定費が共通なら、総費用を引き算したときに固定費が消え、増えた分はすべて数量の増加で説明できます。途中で設備を増やしたり、材料単価が変わったりする場合は、条件の変わる前と後で式を分けます。

ある工房では、同じ製品を月1,000個まで作る場合、既存の設備だけを使います。この範囲では、変動費は製造した数量に比例し、固定費総額は一定です。総費用の資料では、600個の月に197,000円、900個の月に249,500円がかかりました。

1,001個から1,300個までは追加の設備が必要で、毎月の固定費が28,000円増えます。この範囲に入った月は、仕入先との契約により、変動費が当月に作った**すべての製品**について1個当たり15円下がります。1,100個を作った月の総費用は296,000円でした。1,200個を作る月の総費用を予測し、計算が成り立つ理由を確かめます。

#### 同じ条件の二つの月から、元の費用を求める

600個の月と900個の月では固定費が同じです。総費用の差は249,500−197,000＝52,500円、数量の差は300個なので、単位変動費は52,500÷300＝175円/個です。固定費は197,000−600×175＝92,000円となります。900個の月に戻して、900×175＋92,000＝249,500円になることを確かめます。

この式の条件を満たすのは1,000個以下の月です。次に1,001個以上の条件だけを更新します。固定費は92,000＋28,000＝120,000円、単位変動費は175−15＝160円/個です。新しい式へ1,100個を入れると、1,100×160＋120,000＝296,000円で、資料と一致します。同じ範囲の1,200個なら、1,200×160＋120,000＝312,000円です。

**表　数量を掛ける前に、その月に適用する条件を選ぶ**

<figure id="unit4-behavior-comparison">
<figcaption id="unit4-behavior-comparison-caption">料金の適用範囲で分けた費用と差額</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit4-behavior-comparison-caption">

| その月の条件 | 総費用の式 | 照合に使う数量と金額 |
| --- | --- | --- |
| 既存設備で月1,000個まで | 175円/個×製造数＋92,000円 | 600個で197,000円、900個で249,500円 |
| 設備を追加して月1,001〜1,300個 | 160円/個×製造数＋120,000円 | 実績1,100個で296,000円、予測1,200個で312,000円 |

</div>
</figure>

900個と1,100個の差から単価を出すと、（296,000−249,500）÷200＝232.5円/個になります。この差には設備と単価の変更が両方入っているため、1,200個の費用に使う単位変動費にはできません。900個から1,100個への増加額46,500円を分けると、元の単価で200個増やす分が35,000円、すべての1,100個にかかる値下げ分が−16,500円、設備の固定費増が28,000円です。三つを足すと46,500円になり、二つの月の差を説明できます。

この資料では値下げをその月の全製品に適用しました。資料に「1,000個を超える分だけ」とあれば、1,100個のうち1,000個には元の175円を、超えた100個にだけ160円を掛けます。その条件なら総費用は1,000×175＋100×160＋120,000＝311,000円です。同じ15円引きでも、どの数量に新単価を掛けるかで予測が変わります。

## 単位の読み違いを、式の左右から見つける

「変動費300円／個×800個」は240,000円になります。「固定費120,000円／月÷800個／月」は150円／個です。計算の結果が金額の総額か、単位当たりかは、数字を計算する前に単位からも判断できます。総費用の設問に300円や150円だけを答えていないかを点検します。

理解度チェックでは、総額の予測、平均費用、費用差からの単価、二軸の分類を別々に尋ねます。同じ式を何度も写すのでなく、問題文で何が変わらない条件なのかを一文で書いてから解いてください。

## 公式資料

日本商工会議所の[原価計算初級・出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)と[出題内容の説明](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)を2026年12月2日に確認しています。例題と練習問題の数値・文章は本教材の独自作成です。
