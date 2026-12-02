---
{
  "stableId": "cb2-monthly-profit-statement",
  "qualification": "cost-beginner",
  "title": "製品別月次損益計算書｜在庫から営業利益まで",
  "description": "二製品の月初・月末仕掛品と製品在庫を照合し、当月の売上原価、販管費、営業利益を計算します。空欄のある月次損益計算書を完成させ、在庫を訂正した効果も確かめます。",
  "order": 20,
  "minutes": 109,
  "sample": false,
  "unit": 3,
  "subject": "cost",
  "syllabus": [
    3
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材。2026年度・2027年度とも範囲変更なし。",
  "updated": "2026-12-02",
  "objectives": [
    "二製品への製造間接費を集計し、仕掛品と製品を順に調整する",
    "別の基準で販管費を配賦し、製品別損益表と合計を照合する",
    "月末残高の訂正が完成原価・売上原価と利益にどう波及するか検算する"
  ],
  "prerequisite": "ユニット2の配賦と原価の振替、ユニット3の仕掛品・製品原価・損益計算の章を確認します。",
  "keywords": [
    "製品別月次損益計算書",
    "製品別損益計算書の作り方",
    "月次損益計算書 原価計算初級",
    "月末在庫 営業利益",
    "原価計算初級 損益計算書 例題"
  ],
  "glossary": [],
  "inlineGlossary": [
    {
      "id": "current-production",
      "term": "当月製造費用",
      "definition": "その月に製造用に消費した直接費と製造間接費の金額。"
    },
    {
      "id": "finished-cost",
      "term": "完成原価",
      "definition": "当月に完成して製品へ移る原価。月初仕掛品と月末仕掛品を考慮します。"
    },
    {
      "id": "cogs",
      "term": "売上原価",
      "definition": "当月に販売した製品などに対応する原価。"
    }
  ]
}
---

<span id="first-reading"></span>

一か月の製品別損益を出すには、まず、その月の製造に使った<a class="lesson-term" data-lesson-term href="#lesson-term-current-production">当月製造費用</a>を製品ごとに集めます。月初からの作りかけを加え、月末に作りかけで残る仕掛品を除くと、今月完成した品の<a class="lesson-term" data-lesson-term href="#lesson-term-finished-cost">完成原価</a>になります。そこへ月初の製品を加え、月末に売れずに残る製品を除けば、販売した品に対応する<a class="lesson-term" data-lesson-term href="#lesson-term-cogs">売上原価</a>を求められます。

売上高から売上原価を引いた後で、当月の販売費及び一般管理費（販管費）を差し引きます。ここでは製品AとBの原価・在庫・売上を別々に読み、行ごとの計算を組み立てます。最後に、製品別の列を足した結果を工場全体の資料から計算した金額と見比べてください。

<span id="objective-1"></span>

## 製造費に間接費を加え、仕掛品と製品を順に調整する

**製造費用**は当月の製造にかかった額、**完成原価**は当月に完成した仕事の原価です。月初に作りかけがあれば、前月から持ち越した原価もまず集め、そのうち当月に完成した分を完成原価に含めます。反対に、当月に使った原価のうち作りかけに残る分は、翌月に引き継ぎます。完成後の製品も、売らずに残れば売上原価にはなりません。[仕掛品の計算](../cb2-wip/)と[月末製品・売上原価の計算](../cb2-finished/)で使った式を、ここではA・Bそれぞれに当てます。

工房は製品AとBを製造します。当月の製造間接費16,000円は、製造部門の機械時間で全額配賦します。在庫額は製品別の評価表で確認済みです。販管費は製品に直接結び付く販売費に加え、共通の管理費12,000円を売上高の比で配賦します。他に当月の売上、費用、在庫の増減はありません。

<figure id="monthly-profit-packet">
<figcaption>製造・在庫・売上の資料を、AとBで読み合わせる</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="製品別の月次資料">

| 資料と確認する欄 | A | B |
| --- | ---: | ---: |
| 原価明細の当月直接費 | 36,000円 | 28,000円 |
| 機械台帳の当月機械時間 | 30時間 | 10時間 |
| 評価表の月初仕掛品 | 8,000円 | 5,000円 |
| 評価表の月末仕掛品 | 10,000円 | 7,000円 |
| 評価表の月初製品 | 9,000円 | 6,000円 |
| 評価表の月末製品 | 15,000円 | 8,000円 |
| 販売明細の売上高 | 75,000円 | 45,000円 |
| 製品ごとの販売費 | 4,000円 | 3,000円 |

</div>
</figure>

<span id="worked-1"></span>

### 例題1　当月製造費と、完成して販売可能になった額を分ける

機械時間は30＋10＝40時間。配賦率は16,000円÷40時間＝400円/時間です。Aへ12,000円、Bへ4,000円を配賦し、直接費を加えると当月製造費用はA48,000円、B32,000円となります。この時点では、二つの製品に集めた80,000円のうち、いくらが完成したかはまだ分かりません。

Aの完成分と月末仕掛品へ振り分ける原価は月初8,000円と当月48,000円の合計56,000円。月末の仕掛品10,000円を残すので、当月完成原価は46,000円です。Bも5,000＋32,000−7,000＝30,000円を完成品へ移します。工房全体では月初仕掛品13,000円＋当月製造費80,000円＝完成原価76,000円＋月末仕掛品17,000円。この一致を確認してから製品へ進みます。

Aの販売可能な製品原価は、月初製品9,000円＋当月完成46,000円＝55,000円です。月末製品15,000円を残すと売上原価は40,000円。Bは6,000＋30,000−8,000＝28,000円です。工房全体の販売可能な製品91,000円が、売上原価68,000円と月末製品23,000円に分かれます。月末仕掛品を製品の計算で再度引くと、すでに完成原価から外した額を二度差し引くことになります。

<span id="objective-2"></span>

## 売上高に対応する原価を引き、販管費は次の段階で引く

製品別の売上高からその製品の売上原価を引いた差額が売上総利益です。販管費のうち、販売記録から製品を特定できる費用はその製品に記入します。共通の管理費は、製造間接費で使った機械時間とは別に、指定された売上高比で配賦します。管理費の負担を決めるための配賦ですから、月末の製品原価へ残しません。

<span id="worked-2"></span>

### 例題2　穴のある表を補い、合計を独立した式で照合する

A・Bの売上高合計は120,000円です。共通管理費のAへの配賦額は12,000×75,000÷120,000＝7,500円。Bは4,500円です。表の空欄に入る金額を紙に書き、下の解答と照合してください。「イ」は売上高と売上原価から、「ロ」は直接の販売費と配賦額から、「ハ」はBの売上総利益と販管費から求めます。

<figure id="monthly-profit-worksheet">
<figcaption>月次損益計算書の記入練習。二つの列を足し、合計欄と照合する</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="製品別月次損益計算書の空欄">

| 損益計算書の行 | A | B | 合計 |
| --- | ---: | ---: | ---: |
| 売上高 | 75,000円 | 45,000円 | 120,000円 |
| 売上原価 | 40,000円 | 28,000円 | 68,000円 |
| 売上総利益 | イ | 17,000円 | 52,000円 |
| 販管費（直接販売費と共通管理費） | ロ | 7,500円 | 19,000円 |
| 営業利益 | 23,500円 | ハ | 33,000円 |

</div>
</figure>

<details id="monthly-profit-worksheet-solution">
<summary>空欄の解答と横方向の検算を読む</summary>
<p>イは75,000−40,000＝35,000円。ロは4,000＋7,500＝11,500円。ハは17,000−7,500＝9,500円です。A・Bの営業利益を足すと23,500＋9,500＝33,000円になります。別の経路で、全体の売上120,000円−売上原価68,000円−直接販売費7,000円−共通管理費12,000円としても、33,000円です。</p>
</details>

製品別に販管費を集計した後で、合計欄から共通管理費をもう一度引くと、営業利益を12,000円過小にします。製造間接費の配賦も同じです。配賦額は元の共通額に含まれるため、個別の列と合計の両方で費用を重複させないことが検算の要点です。

### 応用　機械時間で管理費まで分けた表を見抜く

配賦の計算が合っていても、使った資料を間違える場合があります。たとえば、集計係が共通管理費12,000円にも機械時間30対10を使うと、管理費の配賦はA9,000円、B3,000円です。その表は営業利益A22,000円、B11,000円となり、足すと33,000円。正しい表の合計と同じです。合計欄からは、どちらの製品にいくら負担させたかまでは確かめられません。

そこで販管費の内訳を横に見ます。Aの直接販売費4,000円と配賦額9,000円が並ぶ場合、9,000円÷12,000円＝75％で、機械時間の比率30÷40と一致します。指定された売上高比は75,000÷120,000＝62.5％です。正しくは7,500円なのでAの負担を1,500円減らし、Bを同額増やします。管理費の配賦だけを直す場合、売上原価と売上総利益の行は変わりません。先に製造原価へ配った額まで訂正する必要があるかは、製造費の配賦表を別に調べます。

同じように、Bの営業利益9,500円と売上総利益17,000円だけが示されていれば、差の7,500円がBの販管費です。記録した直接販売費3,000円を外して残る4,500円が、共通管理費から配賦した額になります。配賦表の数字を使わずに戻れるため、記録の照合に使えます。


<span id="objective-3"></span>

## 月末残高の訂正が、どの利益まで変えるかを確かめる

残高が訂正されるときは、どの原価を当月の売上原価から外すかを読みます。仕掛品の訂正は完成原価に波及し、製品残高の訂正は完成原価を変えずに売上原価を変えます。売上高と販管費に変更がなければ、売上原価が減った額だけ、売上総利益と営業利益が増えます。

<span id="worked-3"></span>

### 例題3　未完成分が2,000円多かったとき、どの行が変わるか

Aの月末仕掛品を再点検すると12,000円でした。当月製造費用、月初残高、月末製品の独立した評価額、売上・販管費、Bの数値に変更はないものとします。初めの表を直すには、Aの完成原価を46,000円から44,000円に減らし、売上原価も40,000円から38,000円に減らします。増えた2,000円は費用から消えたのではなく、月末仕掛品に残ります。

<figure id="monthly-profit-correction">
<figcaption>Aの月末仕掛品の訂正で動く行と、その向き</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="Aの月末残高と利益の訂正前後">

| 項目 | 訂正前 | 訂正後 | たどる順番 |
| --- | ---: | ---: | --- |
| 月末仕掛品 | 10,000円 | 12,000円 | 未完成に多く残る |
| 完成原価 | 46,000円 | 44,000円 | 製品へ移す額が減る |
| 売上原価 | 40,000円 | 38,000円 | 販売分から外れる |
| 売上総利益 | 35,000円 | 37,000円 | 売上原価が減る |
| 営業利益 | 23,500円 | 25,500円 | 販管費の訂正はない |

</div>
</figure>

製品Aの利益が増えて見えても、売上が増えたわけではありません。この例で変わったのは、原価のうち在庫に残す額です。逆に、月末製品の評価額も変わるという条件であれば、売上原価への影響は仕掛品の訂正だけでは決まりません。変わった残高と変わらない残高を明確にして、二本の在庫の式に戻ります。

<span id="monthly-profit-statement-transfer-case"></span>

<!-- cb-upgrade-unit34:start -->

在庫の訂正後に利益が同じだけ増えても、訂正した項目が同じとは限りません。未完成分の額なら完成原価から、完成済みで未販売の額なら売上原価から、変化が伝わります。

<figure id="cb2-monthly-profit-statement-inventory-check" data-cb-visual-type="artifact"><svg viewBox="0 0 440 361" role="img" aria-labelledby="cb2-monthly-profit-statement-inventory-check-title cb2-monthly-profit-statement-inventory-check-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-monthly-profit-statement-inventory-check-title">製品Aの在庫評価表</title><desc id="cb2-monthly-profit-statement-inventory-check-desc">月初仕掛品：8,000円。当月製造費用：48,000円。月初製品：9,000円。月末評価の元の額：仕掛品10,000円／製品15,000円</desc><path d="M25 15 H365 L415 65 V341 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">製品Aの在庫評価表</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">月初仕掛品</text><text x="392" y="121" font-size="20" text-anchor="end">8,000円</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">当月製造費用</text><text x="392" y="185" font-size="20" text-anchor="end">48,000円</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">月初製品</text><text x="392" y="249" font-size="20" text-anchor="end">9,000円</text><rect x="40" y="263" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="285" font-size="18" text-anchor="start">月末評価の元の額</text><text x="392" y="313" font-size="20" text-anchor="end">仕掛品10,000円／製品15,000円</text></svg><figcaption>例題1〜3のAの数字です。増やした残高の種類を確かめ、二段階の式のどちらから直すかを選びます。</figcaption></figure>

<section class="cb-visual-lab" id="cb2-monthly-profit-statement-visual-lab" data-cb-lab aria-labelledby="cb2-monthly-profit-statement-visual-lab-heading">
<h3 id="cb2-monthly-profit-statement-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-monthly-profit-statement-visual-lab-intro">Aの月末残高の訂正を独立した二つの条件として比べます。他の額は正しく、月末製品の評価と月末仕掛品の評価は別に確定するという設例です。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-monthly-profit-statement-cb-choice-original"><input type="radio" id="cb2-monthly-profit-statement-cb-choice-original" name="cb2-monthly-profit-statement-cb-cases" data-cb-lab-choice value="original" aria-describedby="cb2-monthly-profit-statement-visual-lab-intro" checked>Aの元の評価表</label><label for="cb2-monthly-profit-statement-cb-choice-wip"><input type="radio" id="cb2-monthly-profit-statement-cb-choice-wip" name="cb2-monthly-profit-statement-cb-cases" data-cb-lab-choice value="wip" aria-describedby="cb2-monthly-profit-statement-visual-lab-intro">Aの月末仕掛品だけ2,000円増</label><label for="cb2-monthly-profit-statement-cb-choice-fg"><input type="radio" id="cb2-monthly-profit-statement-cb-choice-fg" name="cb2-monthly-profit-statement-cb-cases" data-cb-lab-choice value="fg" aria-describedby="cb2-monthly-profit-statement-visual-lab-intro">Aの月末製品だけ2,000円増</label></fieldset>
<div data-cb-lab-state="original" data-cb-lab-label="Aの元の評価表" data-cb-lab-summary="Aの完成原価46,000円、売上原価40,000円、営業利益23,500円です。Aの月初仕掛品8,000円、当月製造費48,000円、月初製品9,000円を順に使った元の表です。"><figure id="cb2-monthly-profit-statement-state-original" data-cb-visual-type="graph"><svg viewBox="0 0 440 403" role="img" aria-labelledby="cb2-monthly-profit-statement-state-original-title cb2-monthly-profit-statement-state-original-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-monthly-profit-statement-state-original-title">Aのどの行から金額が動くか</title><desc id="cb2-monthly-profit-statement-state-original-desc">月末仕掛品10,000円。完成原価46,000円。月末製品15,000円。売上原価40,000円。営業利益23,500円</desc><text x="20" y="25" font-size="20" text-anchor="start">Aのどの行から金額が動くか</text><text x="20" y="58" font-size="18" text-anchor="start">月末仕掛品</text><text x="420" y="58" font-size="18" text-anchor="end">10,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="66.6667" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">完成原価</text><text x="420" y="123" font-size="18" text-anchor="end">46,000円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="306.6667" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="188" font-size="18" text-anchor="start">月末製品</text><text x="420" y="188" font-size="18" text-anchor="end">15,000円</text><rect x="20" y="198" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="198" width="100.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="253" font-size="18" text-anchor="start">売上原価</text><text x="420" y="253" font-size="18" text-anchor="end">40,000円</text><rect x="20" y="263" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="263" width="266.6667" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="318" font-size="18" text-anchor="start">営業利益</text><text x="420" y="318" font-size="18" text-anchor="end">23,500円</text><rect x="20" y="328" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="328" width="156.6667" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="391" font-size="18" text-anchor="start">同じ尺度：0〜60,000円</text></svg><figcaption>A売上75,000円、販管費11,500円は共通です。二つの訂正を同時に行った条件ではありません。</figcaption></figure><p>Aの完成原価46,000円、売上原価40,000円、営業利益23,500円です。Aの月初仕掛品8,000円、当月製造費48,000円、月初製品9,000円を順に使った元の表です。</p></div>
<div data-cb-lab-state="wip" data-cb-lab-label="Aの月末仕掛品だけ2,000円増" data-cb-lab-summary="Aの完成原価44,000円、売上原価38,000円、営業利益25,500円です。仕掛品を増やすと、製品へ移す完成原価から変わります。" hidden><figure id="cb2-monthly-profit-statement-state-wip" data-cb-visual-type="graph"><svg viewBox="0 0 440 403" role="img" aria-labelledby="cb2-monthly-profit-statement-state-wip-title cb2-monthly-profit-statement-state-wip-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-monthly-profit-statement-state-wip-title">Aのどの行から金額が動くか</title><desc id="cb2-monthly-profit-statement-state-wip-desc">月末仕掛品12,000円。完成原価44,000円。月末製品15,000円。売上原価38,000円。営業利益25,500円</desc><text x="20" y="25" font-size="20" text-anchor="start">Aのどの行から金額が動くか</text><text x="20" y="58" font-size="18" text-anchor="start">月末仕掛品</text><text x="420" y="58" font-size="18" text-anchor="end">12,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="80.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">完成原価</text><text x="420" y="123" font-size="18" text-anchor="end">44,000円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="293.3333" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="188" font-size="18" text-anchor="start">月末製品</text><text x="420" y="188" font-size="18" text-anchor="end">15,000円</text><rect x="20" y="198" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="198" width="100.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="253" font-size="18" text-anchor="start">売上原価</text><text x="420" y="253" font-size="18" text-anchor="end">38,000円</text><rect x="20" y="263" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="263" width="253.3333" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="318" font-size="18" text-anchor="start">営業利益</text><text x="420" y="318" font-size="18" text-anchor="end">25,500円</text><rect x="20" y="328" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="328" width="170.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="391" font-size="18" text-anchor="start">同じ尺度：0〜60,000円</text></svg><figcaption>A売上75,000円、販管費11,500円は共通です。二つの訂正を同時に行った条件ではありません。</figcaption></figure><p>Aの完成原価44,000円、売上原価38,000円、営業利益25,500円です。仕掛品を増やすと、製品へ移す完成原価から変わります。</p></div>
<div data-cb-lab-state="fg" data-cb-lab-label="Aの月末製品だけ2,000円増" data-cb-lab-summary="Aの完成原価46,000円、売上原価38,000円、営業利益25,500円です。製品残高だけの訂正では完成原価は46,000円のままです。売上原価から先の行が変わります。" hidden><figure id="cb2-monthly-profit-statement-state-fg" data-cb-visual-type="graph"><svg viewBox="0 0 440 403" role="img" aria-labelledby="cb2-monthly-profit-statement-state-fg-title cb2-monthly-profit-statement-state-fg-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-monthly-profit-statement-state-fg-title">Aのどの行から金額が動くか</title><desc id="cb2-monthly-profit-statement-state-fg-desc">月末仕掛品10,000円。完成原価46,000円。月末製品17,000円。売上原価38,000円。営業利益25,500円</desc><text x="20" y="25" font-size="20" text-anchor="start">Aのどの行から金額が動くか</text><text x="20" y="58" font-size="18" text-anchor="start">月末仕掛品</text><text x="420" y="58" font-size="18" text-anchor="end">10,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="66.6667" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">完成原価</text><text x="420" y="123" font-size="18" text-anchor="end">46,000円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="306.6667" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="188" font-size="18" text-anchor="start">月末製品</text><text x="420" y="188" font-size="18" text-anchor="end">17,000円</text><rect x="20" y="198" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="198" width="113.3333" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="253" font-size="18" text-anchor="start">売上原価</text><text x="420" y="253" font-size="18" text-anchor="end">38,000円</text><rect x="20" y="263" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="263" width="253.3333" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="318" font-size="18" text-anchor="start">営業利益</text><text x="420" y="318" font-size="18" text-anchor="end">25,500円</text><rect x="20" y="328" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="328" width="170.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="391" font-size="18" text-anchor="start">同じ尺度：0〜60,000円</text></svg><figcaption>A売上75,000円、販管費11,500円は共通です。二つの訂正を同時に行った条件ではありません。</figcaption></figure><p>Aの完成原価46,000円、売上原価38,000円、営業利益25,500円です。製品残高だけの訂正では完成原価は46,000円のままです。売上原価から先の行が変わります。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>Aの元の評価表</dt><dd>Aの完成原価46,000円、売上原価40,000円、営業利益23,500円です。Aの月初仕掛品8,000円、当月製造費48,000円、月初製品9,000円を順に使った元の表です。</dd><dt>Aの月末仕掛品だけ2,000円増</dt><dd>Aの完成原価44,000円、売上原価38,000円、営業利益25,500円です。仕掛品を増やすと、製品へ移す完成原価から変わります。</dd><dt>Aの月末製品だけ2,000円増</dt><dd>Aの完成原価46,000円、売上原価38,000円、営業利益25,500円です。製品残高だけの訂正では完成原価は46,000円のままです。売上原価から先の行が変わります。</dd></dl></details></section>

<!-- cb-upgrade-unit34:end -->

## 売上原価の計算が合っても、在庫の分類は別に照合する

当月の製造費用は80,000円、月初の仕掛品は10,000円、月初の製品は20,000円でした。月末に未完成だった原価9,000円の一組を、完成済みの製品として記録していました。まだ販売されていないため、作業票の状態に合わせて月末の在庫の区分だけを訂正します。

<figure id="monthly-profit-statement-transfer-worksheet">
<figcaption id="monthly-profit-statement-transfer-worksheet-caption">完成原価と月末製品が同額ずつ減ります。売上原価の一致だけでは、二列の分類誤りは見つかりません。</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="monthly-profit-statement-transfer-worksheet-caption">
<table>
<thead><tr><th scope="col">月次集計の行</th><th scope="col">訂正前</th><th scope="col">訂正後</th></tr></thead>
<tbody>
<tr><th scope="row">月末仕掛品</th><td>15,000円</td><td>24,000円</td></tr>
<tr><th scope="row">完成原価</th><td>75,000円</td><td>66,000円</td></tr>
<tr><th scope="row">月末製品</th><td>33,000円</td><td>24,000円</td></tr>
<tr><th scope="row">売上原価</th><td>62,000円</td><td>62,000円</td></tr>
</tbody>
</table>
</div>
</figure>

訂正後の完成原価は10,000＋80,000−24,000＝66,000円です。売上原価は20,000＋66,000−24,000＝62,000円で、訂正前と同じでした。原価9,000円は今月末も在庫に残るため、製品と仕掛品の内訳だけが変わります。売上高と販管費が同じなら営業利益も変わりません。月末在庫の合計48,000円は両方で一致するので、各製品の作業票・完了票と個別に照合する必要があります。

この9,000円を訂正の際に月末仕掛品へ足したものの、月末製品から外し忘れた場合、売上原価はどうなりますか。

<details>
<summary>考え方と答えを確認する</summary>
<p>完成原価は66,000円ですが、月末製品を33,000円のまま使うと、20,000＋66,000−33,000＝53,000円になります。販売されていない同じ一組が二つの在庫に入っているため、正しい売上原価62,000円より9,000円少なく出ます。</p>
</details>

<section class="guided-lesson" id="guided-monthly-profit-statement" aria-labelledby="guided-monthly-profit-statement-title">
<h3 id="guided-monthly-profit-statement-title">途中で確認　仕掛品と製品の訂正を別々に反映する</h3>
<p id="guided-monthly-profit-statement-prompt">別の製品について、訂正前の当月売上原価は72,000円。月末仕掛品は4,500円過小、月末製品は2,000円過大と確認しました。両者の訂正は独立しており、他の数値に変更はありません。訂正後の売上原価はいくらですか。</p>
<form data-guided-practice data-expected="69500" data-guided-hint="月末仕掛品を増やすと完成原価は減ります。一方、月末製品を減らすと、完成原価から売上原価へ移る額は増えます。" aria-labelledby="guided-monthly-profit-statement-title" aria-describedby="guided-monthly-profit-statement-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-monthly-profit-statement-input">答え（円）</label> <input id="guided-monthly-profit-statement-input" name="answer" aria-describedby="guided-monthly-profit-statement-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>月末仕掛品を4,500円増やすため完成原価は4,500円減ります。月末製品を2,000円減らす訂正では、売上原価が2,000円増えます。72,000−4,500＋2,000＝69,500円です。</p>
</details>
</section>

用語の復習では、当月製造費用、完成原価、売上原価を出来事の順に並べます。損益計算書では、売上総利益の前で売上原価を、営業利益の前で販管費を引きます。続く[ユニットの総合確認](../tests/cost-beginner-unit-3-review/)では、製品と修理サービスを扱う別の事業の資料で、同じ読み方を試します。

空欄の位置が変わった表を読むときは、[損益表から在庫・数量を逆算する章](../cb2-missing-cell-reconciliation/)で、次に求められる欄と追加で必要な資料を選びます。

作りかけや完成品を翌月へ移すときに、どの月の利益が変わるかは[月をまたぐ在庫原価](../cb2-inventory-cutoff/)で確かめます。

## 公式資料

日本商工会議所の出題範囲3(2)は月末仕掛品・月末製品の原価、3(3)は製品別・サービス別の売上原価、販管費、売上総利益と営業利益を扱います。この工房と表は学習用に作成したものです。[公式出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf) · [公式サンプル問題](https://www.kentei.ne.jp/bookkeeping/ca/sample)
