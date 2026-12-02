---
{
  "stableId": "cb2-target-profit",
  "qualification": "cost-beginner",
  "title": "目標利益を達成する販売数量と必要売価",
  "description": "目標利益に必要な数量・売価・費用上限を逆算します。売価に連動する手数料がある場合も、求めたい金額に合わせて式を立てます。",
  "order": 26,
  "unit": 4,
  "minutes": 109,
  "sample": false,
  "subject": "cost",
  "syllabus": [
    2
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材",
  "updated": "2026-12-02",
  "objectives": [
    "目標営業利益を達成する販売数量・売上高を求める",
    "数量を固定したときの必要売価や費用上限を逆算する",
    "切上げた数量と計画の活動範囲を検算する"
  ],
  "prerequisite": "損益分岐点、単位貢献利益、貢献利益率の求め方を復習してください。",
  "keywords": [
    "目標営業利益",
    "必要販売数量",
    "目標売上高",
    "必要売価",
    "費用上限",
    "計画条件",
    "達成可能性",
    "目標利益の求め方"
  ],
  "glossary": [
    {
      "term": "目標営業利益",
      "definition": "計画で達成しようとする営業利益の額。売上高や貢献利益とは区別する。"
    },
    {
      "term": "必要販売数量",
      "definition": "一定の単価・費用条件で、固定費と目標利益をまかなうための販売数量。"
    },
    {
      "term": "目標売上高",
      "definition": "一定の貢献利益率で、固定費と目標利益をまかなう売上高。"
    },
    {
      "term": "必要売価",
      "definition": "所定の数量・費用・目標利益から逆算した、一単位当たりの販売価格。"
    },
    {
      "term": "費用上限",
      "definition": "他の条件を固定したとき、目標利益を保つために許される費用の最大額。"
    },
    {
      "term": "計画条件",
      "definition": "数量・売価・費用など、利益予測のために置く前提。"
    },
    {
      "term": "達成可能性",
      "definition": "計算上必要な数量などが、能力・需要・価格条件の範囲に収まるかという検討事項。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "target-profit",
      "term": "目標利益",
      "definition": "計画で得ようとする営業利益の金額。"
    },
    {
      "id": "required-contribution",
      "term": "必要な貢献利益",
      "definition": "営業利益の目標を達成するために、固定費と目標利益を合わせて回収すべき額。"
    },
    {
      "id": "required-price",
      "term": "必要売価",
      "definition": "予定数量と費用の条件の下で、所定の利益を得るために必要な一個当たりの売値。"
    }
  ]
}
---

<span id="first-reading"></span>

<a class="lesson-term" data-lesson-term href="#lesson-term-target-profit">目標利益</a>を得るには、販売で得た貢献利益から固定費を負担した後も、目標の額が残っていなければなりません。そのため<a class="lesson-term" data-lesson-term href="#lesson-term-required-contribution">必要な貢献利益</a>は、固定費と目標利益を合わせた金額になります。分岐点を求める場合は目標利益が0円なので、固定費だけを回収できる数量を出します。

何を変更できるかによって、逆算の最後の段階は変わります。販売数量を増やせるなら、一個当たりの貢献利益で必要な総額を割ります。数量が決まっているなら、まず一個当たりいくらを残す必要があるかを求め、変動費もまかなえる<a class="lesson-term" data-lesson-term href="#lesson-term-required-price">必要売価</a>を決めます。以下は在庫が増減しない月の営業利益の計画です。価格に応じて手数料が変わる場合は、手数料の条件も同じ式に入れます。

<span id="objective-1"></span>

月の費用と目標利益を、販売1件が負担する金額に直してみます。どの条件が与えられているかで、最後に求める数が変わります。

<figure id="unit4-target-profit-model">
<figcaption id="unit4-target-profit-model-caption">与えられた条件から式を選ぶ順番</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit4-target-profit-model-caption">

| 分かっているもの | 求めるもの | 使う関係 |
| --- | --- | --- |
| 1件当たり貢献利益 | 必要販売数量 | 必要な貢献利益総額を1件当たりの額で割る |
| 販売数量 | 必要な1件当たり貢献利益 | 必要な貢献利益総額を予定数量で割る |
| 販売数量と単位変動費 | 必要売価 | 1件当たりに必要な貢献利益へ単位変動費を足す。売価連動費があれば条件を式にする |

</div>
</figure>

## 固定費に目標利益を足し、必要な貢献利益を求める

月の固定費が180,000円、目標営業利益が60,000円なら、必要な貢献利益は240,000円です。一個当たり貢献利益が400円なら、240,000÷400＝600個を販売する計画になります。固定費だけを400円で割る450個は、利益0円となる数量であり、目標達成には150個不足します。

営業利益の式「単位貢献利益×数量−固定費＝目標利益」を変形すると、「数量＝（固定費＋目標利益）÷単位貢献利益」です。分子は月の金額、分母は円／個なので、答えは個になります。求めた数量を元の利益の式に戻せば、式の変形を間違えていないか確認できます。

<span id="worked-1"></span>

### 例題1：必要数量を求め、分岐点との差を読む

売価1,400円、単位変動費840円、固定費224,000円、目標営業利益112,000円です。単位貢献利益は560円なので、必要数量は（224,000＋112,000）÷560＝600個です。売上高は840,000円、変動費504,000円、固定費224,000円を引くと112,000円が残ります。

損益分岐点数量は224,000÷560＝400個です。目標利益のためにさらに必要な200個は112,000÷560で求められます。分岐点の400個と上乗せ200個を足して600個と考えても同じ結果になります。目標利益を固定費から差し引くと必要数量が減ってしまうため、関係の向きでも誤りを見つけられます。

貢献利益率は560÷1,400＝40％です。売上高で直接計算すると（224,000＋112,000）÷0.4＝840,000円となり、600個×1,400円と一致します。数量が与えられず、変動費率だけがある問題では、この売上高の式を使います。

## 端数は目標を下回らないように扱う

必要数量が645.5個で、整数個でしか販売できないなら646個とします。四捨五入は目標達成の保証になりません。求めているのは「少なくとも目標利益以上」という条件を満たす最小の整数だからです。端数を切り上げた結果、利益が目標を少し上回ることは正常です。

たとえば単位貢献利益320円、固定費150,000円、目標利益50,000円なら、200,000÷320＝625個でちょうど達成します。固定費を150,100円に変えると625.3125個なので626個必要です。625個では利益49,900円、626個では50,220円です。二つの値を比較して初めて最小数量と確認できます。

目標売上高の理論値に端数があっても、金額の端数処理は問題の指示に従います。数量を整数で売る条件なら、必要個数を決めてから売価を掛けた売上高と、連続量として求めた理論売上高を区別してください。どの値を答えたかが分かるよう、単位と説明を添えます。

<span id="objective-2"></span>

## 数量が決まっているなら、必要売価を求められる

設備や予約枠の都合で数量が先に決まっている場合、必要数量を増やすだけでは計画を作れません。数量を固定して「売価−単位変動費」の必要額を求め、その後に売価を逆算します。ここでも出発点は営業利益の式です。

一個当たりに必要な貢献利益は「（固定費＋目標利益）÷数量」です。これに単位変動費を加えると必要売価になります。ただし、値上げしても数量が維持できるという条件を置いた計算です。需要の反応が不明なまま、実際にその価格で売れると断定することはできません。

<span id="worked-2"></span>

### 例題2：販売数量を変えずに価格の条件を考える

一か月の販売数量は400個、単位変動費は650円、固定費140,000円、目標営業利益60,000円です。必要な貢献利益総額は200,000円。一個当たりは200,000÷400＝500円なので、必要売価は650＋500＝1,150円です。

売上高1,150×400＝460,000円から変動費260,000円と固定費140,000円を引くと、目標の60,000円になります。もし売価1,100円なら、一個当たり貢献利益450円、営業利益40,000円です。50円の値上げ×400個＝20,000円だけ目標との差を埋めたと解釈できます。

一個当たり売価を円単位に限定する条件で、計算値が1,150.25円なら、他条件一定で少なくとも目標を満たす価格は1,151円です。ただし試験問題の価格単位が10円刻みなら1,160円になります。単位と制約を先に読み、任意の丸め方を持ち込まないようにします。

## 費用の上限を求めると、改善額が具体的になる

売価と数量が変えられない場合は、費用がどこまでなら目標を守れるかを考えます。固定費上限は「貢献利益−目標利益」です。単位変動費の上限は「売価−（固定費＋目標利益）÷数量」です。上限という答えの意味は、その値以下なら他の条件が同じとき目標以上になる、ということです。

<span id="worked-3"></span>

### 例題3：変動費をどれだけ減らす必要があるか

売価1,800円、販売数量500個、固定費240,000円、目標営業利益160,000円です。一個当たりに必要な貢献利益は（240,000＋160,000）÷500＝800円。したがって単位変動費の上限は1,800−800＝1,000円です。

現状の単位変動費が1,080円なら、一個80円、総額40,000円の削減が必要です。現状利益は（1,800−1,080）×500−240,000＝120,000円なので、目標との差40,000円と一致します。費用削減40,000円を売上増40,000円と同じ効果だと思わないでください。売上増には変動費の増加が伴う場合があります。

別の改善案として単位変動費1,080円のまま固定費を下げるなら、固定費上限は720×500−160,000＝200,000円です。現状240,000円との差40,000円を削減できれば、計算上は同じ目標を満たします。この二つはそれぞれ独立した案です。

<span id="objective-3"></span>

<span id="worked-target-profit-capacity"></span>

## 計算した必要値が、前提の範囲内かを確認する

目標利益の計算で販売数量1,400個と出ても、現在の固定費で対応できる上限が1,200個なら、そのまま採用できません。追加設備により固定費が増える条件なら、増加後の固定費で再計算します。必要数量の答えが活動範囲を越えた時点で、最初のモデルを再点検します。

固定費180,000円、単位貢献利益300円、目標利益240,000円なら必要数量は1,400個です。1,200個を超えると固定費が60,000円増える条件なら、固定費240,000円で計算し直して1,600個になります。1,400個販売では利益180,000円にしかならず、当初の目標を達成できません。

数量が増えても売価や単位変動費が同じか、販売手数料などの変動販売費を含めたかも確認します。目標を達成するために必要な額を逆算した計算は、条件の変化をすでに織り込んだ予測とは限りません。問題の条件を一つずつ式へ対応させる作業が必要です。

<span id="worked-target-profit-percentage-fee"></span>

### 例題　売価に連動する手数料を含めて必要売価を求める

月に120件の注文を受けます。1件当たりの材料などは700円、販売手数料は月の売上高の10％、固定費は月60,000円です。月の営業利益30,000円を目標にして、1円刻みで決められる最小の売価を求めます。この価格帯では販売数120件は変わらず、手数料率や他の費用にも変更はありません。

固定費と目標利益をまかなうには、60,000＋30,000＝90,000円の貢献利益が必要です。120件で割ると1件750円。売価をp円とすると、手数料を引いて残るのは売価の90％です。そこから材料700円を引き、0.9×売価−700円が750円以上になるようにします。0.9×売価は1,450円以上、売価は理論上1,611.111…円以上です。

<figure id="unit4-target-profit-comparison">
<figcaption id="unit4-target-profit-comparison-caption">1円刻みの売価の前後で目標を検算</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit4-target-profit-comparison-caption">

| 検算する売価 | 1件当たりの貢献利益 | 120件分の営業利益 |
| --- | ---: | ---: |
| 1,611円 | 749.9円 | 29,988円 |
| 1,612円 | 750.8円 | 30,096円 |

</div>
</figure>

したがって最小の売価は1,612円です。月の売上高193,440円から、月の手数料19,344円、材料84,000円、固定費60,000円を引いても30,096円になります。手数料は月の売上高に掛ける条件なので、途中の1件当たりの額は丸めません。

手数料を現在の売価で円に換算して固定したまま逆算すると、値上げ後も同じ手数料だと誤って仮定することになります。売価が変わると手数料も変わる場合、売価の何割が残るかを先に式にします。この計算はCVPの利益式を使った発展練習です。

<span id="target-profit-transfer-case"></span>

## 売価に連動する費用を引くと、整数の必要売価が変わる

月80件の販売を見込んでいます。月の固定費54,000円を負担し、営業利益18,000円を得たいとします。一件当たりの材料費は370円、販売手数料は売価の20％です。手数料と途中の計算は丸めず、売価だけを一円刻みで設定する設例です。

<figure id="target-profit-transfer-worksheet">
<figcaption id="target-profit-transfer-worksheet-caption">売価を一円上げても、固定費や利益に回せる額が一円丸ごと増えるわけではありません。</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="target-profit-transfer-worksheet-caption">
<table>
<thead><tr><th scope="col">手順</th><th scope="col">求める内容</th></tr></thead>
<tbody>
<tr><th scope="row">月の額を出す</th><td>固定費54,000円＋目標利益18,000円＝72,000円</td></tr>
<tr><th scope="row">一件当たりへ直す</th><td>72,000円÷80件＝900円</td></tr>
<tr><th scope="row">材料費と手数料を反映</th><td>売価の80％から370円を引き、900円以上にする</td></tr>
<tr><th scope="row">一円刻みの候補を確認</th><td>（900＋370）÷0.8＝1,587.5円なので、候補は1,588円</td></tr>
</tbody>
</table>
</div>
</figure>

1,588円を代入すると、一件の貢献利益は900.4円です。八十件で72,032円となり、固定費を引いても18,032円が残ります。1,587円では一件899.6円、月の営業利益17,968円となり、目標を下回ります。最後に前後の売価を代入すると、1,588円で足りることに加えて、それより安くすると足りないことも確かめられます。

手数料が売価に比例せず、一件200円で一定なら、同じ目標に必要な最小売価はいくらですか。

<details>
<summary>考え方と答えを確認する</summary>
<p>一件当たり900円を残したうえで、材料費370円と手数料200円を回収するので、必要売価は1,470円です。手数料が一件いくらかと、売価の何％かでは、売価の求め方が異なります。</p>
</details>

<section class="guided-lesson" id="guided-target-profit" aria-labelledby="guided-target-profit-title">
<h3 id="guided-target-profit-title">途中で確認　手数料率を考慮して必要売価を求める</h3>
<p id="guided-target-profit-prompt">月100件の販売を予定しています。固定費45,000円、目標営業利益15,000円。1件当たりに材料等480円と、売上高の10％の手数料がかかります。1円刻みで設定する最小売価はいくらですか。</p>
<form data-guided-practice data-expected="1200" data-guided-hint="必要な1件当たり貢献利益を求め、売価の90％から480円を引いた額と照合します。" aria-labelledby="guided-target-profit-title" aria-describedby="guided-target-profit-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-target-profit-input">答え（円）</label> <input id="guided-target-profit-input" name="answer" aria-describedby="guided-target-profit-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>必要な貢献利益は（45,000＋15,000）÷100＝600円/件です。売価の90％は600＋480＝1,080円必要なので、最小の売価は1,080÷0.9＝1,200円になります。</p>
</details>
</section>

<!-- cb-upgrade-unit34:start -->

最小の売価は、その価格で足りることと、一円安ければ足りないことの両方で確かめます。手数料が売価に連動する場合は、比較する候補ごとに手数料も求め直します。

<figure id="cb2-target-profit-fee-contract" data-cb-visual-type="artifact"><svg viewBox="0 0 440 361" role="img" aria-labelledby="cb2-target-profit-fee-contract-title cb2-target-profit-fee-contract-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-target-profit-fee-contract-title">販売契約と目標の確認</title><desc id="cb2-target-profit-fee-contract-desc">予定件数：月80件。材料費：一件370円。販売手数料：売価の20％。月固定費／目標利益：54,000円／18,000円</desc><path d="M25 15 H365 L415 65 V341 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">販売契約と目標の確認</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">予定件数</text><text x="392" y="121" font-size="20" text-anchor="end">月80件</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">材料費</text><text x="392" y="185" font-size="20" text-anchor="end">一件370円</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">販売手数料</text><text x="392" y="249" font-size="20" text-anchor="end">売価の20％</text><rect x="40" y="263" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="285" font-size="18" text-anchor="start">月固定費／目標利益</text><text x="392" y="313" font-size="20" text-anchor="end">54,000円／18,000円</text></svg><figcaption>直前の80件の設例です。20％の手数料と一件200円の手数料は、同時にかかる条件ではありません。</figcaption></figure>

<section class="cb-visual-lab" id="cb2-target-profit-visual-lab" data-cb-lab aria-labelledby="cb2-target-profit-visual-lab-heading">
<h3 id="cb2-target-profit-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-target-profit-visual-lab-intro">固定費と目標利益の合計72,000円を80件で負担する例です。売価だけを一円刻みとし、途中の金額は丸めずに比べてください。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-target-profit-cb-choice-p1587"><input type="radio" id="cb2-target-profit-cb-choice-p1587" name="cb2-target-profit-cb-cases" data-cb-lab-choice value="p1587" aria-describedby="cb2-target-profit-visual-lab-intro" checked>20％手数料・売価1,587円</label><label for="cb2-target-profit-cb-choice-p1588"><input type="radio" id="cb2-target-profit-cb-choice-p1588" name="cb2-target-profit-cb-cases" data-cb-lab-choice value="p1588" aria-describedby="cb2-target-profit-visual-lab-intro">20％手数料・売価1,588円</label><label for="cb2-target-profit-cb-choice-fixed-fee"><input type="radio" id="cb2-target-profit-cb-choice-fixed-fee" name="cb2-target-profit-cb-cases" data-cb-lab-choice value="fixed-fee" aria-describedby="cb2-target-profit-visual-lab-intro">別条件：一件200円・売価1,470円</label></fieldset>
<div data-cb-lab-state="p1587" data-cb-lab-label="20％手数料・売価1,587円" data-cb-lab-summary="一件当たりの貢献利益は899.6円、80件で71,968円です。固定費54,000円を引くと営業利益17,968円。目標18,000円を32円下回るため、この売価では足りません。"><figure id="cb2-target-profit-state-p1587" data-cb-visual-type="graph"><svg viewBox="0 0 440 208" role="img" aria-labelledby="cb2-target-profit-state-p1587-title cb2-target-profit-state-p1587-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-target-profit-state-p1587-title">必要な総額と貢献利益を比べる</title><desc id="cb2-target-profit-state-p1587-desc">固定費＋目標利益72,000円。80件の貢献利益71,968円</desc><text x="20" y="25" font-size="20" text-anchor="start">必要な総額と貢献利益を比べる</text><text x="20" y="58" font-size="18" text-anchor="start">固定費＋目標利益</text><text x="420" y="58" font-size="18" text-anchor="end">72,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="360.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">80件の貢献利益</text><text x="420" y="123" font-size="18" text-anchor="end">71,968円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="359.8400" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="196" font-size="18" text-anchor="start">同じ尺度：0〜80,000円</text></svg><figcaption>必要な貢献利益総額72,000円に届くかを共通の尺度で示します。途中の手数料を丸めない条件です。</figcaption></figure><p>一件当たりの貢献利益は899.6円、80件で71,968円です。固定費54,000円を引くと営業利益17,968円。目標18,000円を32円下回るため、この売価では足りません。</p></div>
<div data-cb-lab-state="p1588" data-cb-lab-label="20％手数料・売価1,588円" data-cb-lab-summary="一件当たりの貢献利益は900.4円、80件で72,032円です。固定費54,000円を引くと営業利益18,032円。目標18,000円を満たします。20％の条件では一円安い候補が届かないことも確かめます。" hidden><figure id="cb2-target-profit-state-p1588" data-cb-visual-type="graph"><svg viewBox="0 0 440 208" role="img" aria-labelledby="cb2-target-profit-state-p1588-title cb2-target-profit-state-p1588-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-target-profit-state-p1588-title">必要な総額と貢献利益を比べる</title><desc id="cb2-target-profit-state-p1588-desc">固定費＋目標利益72,000円。80件の貢献利益72,032円</desc><text x="20" y="25" font-size="20" text-anchor="start">必要な総額と貢献利益を比べる</text><text x="20" y="58" font-size="18" text-anchor="start">固定費＋目標利益</text><text x="420" y="58" font-size="18" text-anchor="end">72,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="360.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">80件の貢献利益</text><text x="420" y="123" font-size="18" text-anchor="end">72,032円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="360.1600" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="196" font-size="18" text-anchor="start">同じ尺度：0〜80,000円</text></svg><figcaption>必要な貢献利益総額72,000円に届くかを共通の尺度で示します。途中の手数料を丸めない条件です。</figcaption></figure><p>一件当たりの貢献利益は900.4円、80件で72,032円です。固定費54,000円を引くと営業利益18,032円。目標18,000円を満たします。20％の条件では一円安い候補が届かないことも確かめます。</p></div>
<div data-cb-lab-state="fixed-fee" data-cb-lab-label="別条件：一件200円・売価1,470円" data-cb-lab-summary="一件当たりの貢献利益は900円、80件で72,000円です。固定費54,000円を引くと営業利益18,000円。手数料が円額で一定なら、売価を変えても200円のままです。20％の式とは別の契約なので、同じ割り算を使いません。" hidden><figure id="cb2-target-profit-state-fixed-fee" data-cb-visual-type="graph"><svg viewBox="0 0 440 208" role="img" aria-labelledby="cb2-target-profit-state-fixed-fee-title cb2-target-profit-state-fixed-fee-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-target-profit-state-fixed-fee-title">必要な総額と貢献利益を比べる</title><desc id="cb2-target-profit-state-fixed-fee-desc">固定費＋目標利益72,000円。80件の貢献利益72,000円</desc><text x="20" y="25" font-size="20" text-anchor="start">必要な総額と貢献利益を比べる</text><text x="20" y="58" font-size="18" text-anchor="start">固定費＋目標利益</text><text x="420" y="58" font-size="18" text-anchor="end">72,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="360.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">80件の貢献利益</text><text x="420" y="123" font-size="18" text-anchor="end">72,000円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="360.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="196" font-size="18" text-anchor="start">同じ尺度：0〜80,000円</text></svg><figcaption>必要な貢献利益総額72,000円に届くかを共通の尺度で示します。途中の手数料を丸めない条件です。</figcaption></figure><p>一件当たりの貢献利益は900円、80件で72,000円です。固定費54,000円を引くと営業利益18,000円。手数料が円額で一定なら、売価を変えても200円のままです。20％の式とは別の契約なので、同じ割り算を使いません。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>20％手数料・売価1,587円</dt><dd>一件当たりの貢献利益は899.6円、80件で71,968円です。固定費54,000円を引くと営業利益17,968円。目標18,000円を32円下回るため、この売価では足りません。</dd><dt>20％手数料・売価1,588円</dt><dd>一件当たりの貢献利益は900.4円、80件で72,032円です。固定費54,000円を引くと営業利益18,032円。目標18,000円を満たします。20％の条件では一円安い候補が届かないことも確かめます。</dd><dt>別条件：一件200円・売価1,470円</dt><dd>一件当たりの貢献利益は900円、80件で72,000円です。固定費54,000円を引くと営業利益18,000円。手数料が円額で一定なら、売価を変えても200円のままです。20％の式とは別の契約なので、同じ割り算を使いません。</dd></dl></details></section>

<!-- cb-upgrade-unit34:end -->

## ガイドを外して計画を立てる練習

一回3,000円の講習で、変動費率は40％、月の固定費は360,000円です。目標営業利益180,000円を得る売上高と実施回数を求めます。まず変動費率から貢献利益率60％を求めます。必要売上高は540,000÷0.6＝900,000円、回数は900,000÷3,000＝300回です。

同じ講習を250回しか実施できない場合、売価に対して変動費率40％が維持される条件なら、必要売上高900,000円を250回で割り、一回3,600円と求められます。単位変動費が1,200円で固定される条件に変わるなら、必要売価は1,200＋540,000÷250＝3,360円です。率が固定か金額が固定かで価格変更後の費用が違うことを説明してください。

最後に自分の答えを売上高、変動費、固定費、営業利益の四段に戻します。目標と一致しない場合は、数量の丸め、割合の使い方、固定費と目標利益の加減を確認します。逆算した答えを元の式へ戻す習慣が、複数条件の問題を解く土台になります。

## 目標利益を増やしたときの追加数量を求める

単位貢献利益700円、固定費280,000円、当初目標利益70,000円なら必要数量500個です。目標を140,000円へ高めると、必要貢献利益420,000円となり600個が必要です。増えた100個は、目標利益の増額70,000円÷一個当たり700円で直接求めることもできます。

ここで固定費280,000円をもう一度上乗せする必要はありません。当初計画ですでに同じ固定費を回収しているからです。増分で考えた100個と、各計画を最初から計算した600−500＝100個を照合すると、変わった条件だけを取り出せたか確かめられます。

逆に、すでに実際数量500個・営業利益70,000円という資料から目標へ進む場合も、単価・固定費が同じなら同じ差を使えます。ただし、追加数量で固定費が増える、単価が下がるという条件があれば、増分式をそのまま使えないことがあります。

## 必要売価を誤読しないための確認

売価を1,200円へ変えれば目標を達成すると計算しても、問題が税込価格を要求する、10円刻みで販売するなどの指示があれば、その単位に合わせます。この教材の数値は特記のない限り税金を考えない金額です。指示されていない消費税や値引きを追加すると、元の条件と違う計画になります。

また、値上げ案に「需要は維持される」とあるなら数量をそのまま使います。「一個50円値上げすると販売が20個減る」とあるなら、新しい数量で全体の利益を計算します。必要売価を求める式に、実際に与えられた数量条件が入っているか確認してください。

たとえば単位変動費600円、固定費150,000円、目標60,000円について、数量350個なら必要売価1,200円です。しかし価格変更後の数量が300個という条件なら1,300円が必要になります。必要な貢献利益210,000円を分ける個数が違うためです。逆算した後に数量の前提を読み直すことが、計画を成立させる確認になります。

## 公式資料

日本商工会議所の[原価計算初級・出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)と[出題内容の説明](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)を2026年12月2日に確認しています。例題と練習問題の数値・文章は本教材の独自作成です。
