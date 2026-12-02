---
{
  "stableId": "bb2-sales-returns",
  "qualification": "boki-beginner",
  "title": "仕入返品・売上返品を掛代金と現金に分ける",
  "description": "買手と売手を見分け、買掛金・売掛金の減額と現金返金の仕訳、部分決済後の残高を練習します。",
  "order": 12,
  "minutes": 80,
  "sample": false,
  "updated": "2026-12-02",
  "unit": 2,
  "syllabus": [
    2
  ],
  "scopeLabel": "2026年度適用範囲・仕入返品と売上返品",
  "subject": "basics",
  "objectives": [
    "買手と売手の現金・掛けの返品を仕訳できる",
    "一部決済後の返品を掛代金の減額と返金に分けられる",
    "返品と送料を区別して差引額と残高を検算できる"
  ],
  "prerequisite": "三分法の仕入・売上と現金・掛けの区別を確認してください。",
  "keywords": [
    "仕入返品",
    "売上返品",
    "仕入戻し",
    "売上戻り",
    "現金返金",
    "買掛金",
    "売掛金"
  ],
  "glossary": [],
  "inlineGlossary": [
    {
      "id": "glossary-da848a2092",
      "term": "売掛金",
      "definition": "商品を売った代金を後日受け取る権利を記録する資産の勘定です。"
    },
    {
      "id": "glossary-1a072ce5bc",
      "term": "買掛金",
      "definition": "仕入れた商品代金を後日支払う義務を記録する負債の勘定です。"
    },
    {
      "id": "glossary-445fdce417",
      "term": "仕訳",
      "definition": "取引の内容を借方と貸方に分けて記録することです。"
    }
  ]
}
---

返品とは、いったん売買した商品を売り手へ戻し、その商品に当たる売買の記録を取り消すことです。売り手は売上を、買い手は仕入を減らします。たとえば売り手が売上を記録したときは貸方でしたから、その売上を減らす返品の日には借方に書きます。

返品で相手に何を返すかは、代金を受け取ったかで変わります。掛けで売ってまだ回収していない場合、買い手が払う代金を減らせば現金を返す必要はありません。売り手の帳簿では、代金を受け取る権利である<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-da848a2092">売掛金</a>が減ります。すでに受け取った代金を返す場合は、その日に実際に返す現金などが減ります。

<span id="returns-four-patterns"></span>

## 買う側・売る側と、返品時の決済方法を組み合わせる

1. 自店は商品を買った側か、売った側かを読みます。
2. 仕入・売上のどちらを取り消すかを決めます。仕入の取消しは貸方、売上の取消しは借方です。
3. 返品手続きで何が戻るかを確かめます。掛代金の減額なら<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-1a072ce5bc">買掛金</a>・売掛金、現金の返金なら現金が相手勘定です。

<figure id="bb2-sales-returns-aid-1"><svg viewBox="0 0 340 176" width="340" height="176" style="display:block;max-width:100%;height:auto" role="img" aria-label="買手は仕入を貸方に取り消し、借方は掛けなら買掛金、返金なら現金。売手は売上を借方に取り消し、貸方は掛けなら売掛金、返金なら現金。"><g fill="currentColor" fill-opacity=".08" stroke="currentColor"><rect x="10" y="10" width="320" height="68" rx="8"/><rect x="10" y="92" width="320" height="68" rx="8"/></g><g fill="currentColor" font-size="14"><text x="23" y="32" font-weight="bold">買った店　貸方は仕入</text><text x="23" y="54">借方　掛代金の減額なら買掛金</text><text x="23" y="71">　　　現金で返金を受けたら現金</text><text x="23" y="114" font-weight="bold">売った店　借方は売上</text><text x="23" y="136">貸方　掛代金の減額なら売掛金</text><text x="23" y="153">　　　現金で返金したら現金</text></g></svg><figcaption>まず仕入・売上の取消しを決め、掛代金の減額か返金かを確認します。</figcaption></figure>

| 自店の立場 | 返品額の扱い | 借方 | 貸方 |
| --- | --- | --- | --- |
| 買い手 | 未払いの商品代から差し引く | 買掛金 | 仕入 |
| 買い手 | 支払済みの商品代を現金で返してもらう | 現金 | 仕入 |
| 売り手 | 未回収の商品代から差し引く | 売上 | 売掛金 |
| 売り手 | 受取済みの商品代を現金で返す | 売上 | 現金 |

教科書によって、仕入返品を「仕入戻し」、売上返品を「売上戻り」と呼ぶことがあります。この教材の三分法の例では「仕入」「売上」の勘定を使い、元の記録を反対側で取り消します。返品する商品に対して購入・販売時に使った金額を読みます。同じ商品でも、自店が仕入れた金額と得意先へ売った金額は違うため、仕入単価を売上返品の金額に使うことはできません。

返品額は取り消す商品の代金です。返金額を出すには、代金のうちまだ払っていない額を確かめます。掛けですべて残っていれば、返品額の分だけ請求を減らせます。支払済みなら減らす掛代金がないため、設問で指定された方法で返金します。一部が支払済みの場合に両方の処理が生じるのは、返品額がまだ払っていない代金を上回るときです。以下では、残っている掛代金から先に差し引くという条件で比べます。

<figure id="bb2-sales-returns-teaching-object" data-bb-visual-type="scene"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 282" width="720" height="564" role="img" aria-label="買い手が商品を売り手の店へ返品する場面。代金については、掛代金の減額と現金の返金を条件に従って分ける。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="180" y="26" font-size="20" text-anchor="middle" font-weight="700">返品では商品を売り手へ戻す</text><path d="M22 93 66 64 110 93v80H22Z" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="41" y="116" width="27" height="57" fill="var(--paper)" stroke="currentColor"/><text x="66" y="201" font-size="18" text-anchor="middle">売り手</text><circle cx="300" cy="87" r="16" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><path d="M276 151v-27q0-18 24-18t24 18v48m-24-49v75m0-47-17 47" fill="none" stroke="currentColor" stroke-width="2"/><rect x="228" y="122" width="43" height="35" fill="var(--mint)" stroke="currentColor"/><text x="298" y="222" font-size="18" text-anchor="middle">買い手</text><path d="M224 136H126m8-7-8 7 8 7" fill="none" stroke="currentColor" stroke-width="2"/><text x="180" y="112" font-size="17" text-anchor="middle">商品を戻す</text><text x="180" y="260" font-size="17" text-anchor="middle">掛代金の減額・返金は条件で分ける</text></g></svg><figcaption>返品では元の商品と販売額を特定します。掛代金から減らす部分と、受取済み代金を返す部分の合計が返品額になります。</figcaption></figure>

<section class="bb-visual-lab" id="bb2-sales-returns-visual-lab" data-bb-lab aria-labelledby="bb2-sales-returns-visual-lab-heading"><h3 id="bb2-sales-returns-visual-lab-heading">返品額を、掛代金の減額と返金に分ける</h3><p>売り手の立場です。返品直前の売掛金は5,000円。返品額を未回収分から先に差し引き、超える分だけ現金で返す条件で比較します。</p><fieldset data-bb-lab-controls hidden><legend>条件を比べる</legend><label for="bb2-sales-returns-visual-case-small"><input type="radio" name="bb2-sales-returns-visual-case" id="bb2-sales-returns-visual-case-small" value="small" data-bb-lab-choice checked>返品額3,000円</label><label for="bb2-sales-returns-visual-case-equal"><input type="radio" name="bb2-sales-returns-visual-case" id="bb2-sales-returns-visual-case-equal" value="equal" data-bb-lab-choice>返品額5,000円</label><label for="bb2-sales-returns-visual-case-large"><input type="radio" name="bb2-sales-returns-visual-case" id="bb2-sales-returns-visual-case-large" value="large" data-bb-lab-choice>返品額8,000円</label></fieldset><div data-bb-lab-state="small" data-bb-lab-label="返品額3,000円" data-bb-lab-summary="未回収5,000円から返品3,000円を引き、売掛金が2,000円残ります。まだ受け取っていない代金の減額なので現金を返しません。"><figure id="bb2-sales-returns-visual-state-small" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 236" width="720" height="472" role="img" aria-label="返品後に残るもの。売掛金の残高2000円、現金返金0円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">返品後に残るもの</text><text x="15" y="55" font-size="17" text-anchor="start">売掛金の残高</text><text x="343" y="55" font-size="17" text-anchor="end">2,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="82.00" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">現金返金</text><text x="343" y="133" font-size="17" text-anchor="end">0円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="0.00" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="228" font-size="15" text-anchor="start">0円</text><text x="344" y="228" font-size="15" text-anchor="end">上限 8,000円</text></g></svg><figcaption>返品額3,000円</figcaption></figure><p>未回収5,000円から返品3,000円を引き、売掛金が2,000円残ります。まだ受け取っていない代金の減額なので現金を返しません。</p></div><div data-bb-lab-state="equal" data-bb-lab-label="返品額5,000円" data-bb-lab-summary="返品額が未回収額と一致するため、売掛金を全額減らします。現金の返金はありません。" hidden><figure id="bb2-sales-returns-visual-state-equal" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 236" width="720" height="472" role="img" aria-label="返品後に残るもの。売掛金の残高0円、現金返金0円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">返品後に残るもの</text><text x="15" y="55" font-size="17" text-anchor="start">売掛金の残高</text><text x="343" y="55" font-size="17" text-anchor="end">0円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="0.00" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">現金返金</text><text x="343" y="133" font-size="17" text-anchor="end">0円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="0.00" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="228" font-size="15" text-anchor="start">0円</text><text x="344" y="228" font-size="15" text-anchor="end">上限 8,000円</text></g></svg><figcaption>返品額5,000円</figcaption></figure><p>返品額が未回収額と一致するため、売掛金を全額減らします。現金の返金はありません。</p></div><div data-bb-lab-state="large" data-bb-lab-label="返品額8,000円" data-bb-lab-summary="売掛金を減らせるのは5,000円までです。超える3,000円は受取済みの代金を現金で返し、売上の取消しは合計8,000円になります。" hidden><figure id="bb2-sales-returns-visual-state-large" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 236" width="720" height="472" role="img" aria-label="返品後に残るもの。売掛金の残高0円、現金返金3000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">返品後に残るもの</text><text x="15" y="55" font-size="17" text-anchor="start">売掛金の残高</text><text x="343" y="55" font-size="17" text-anchor="end">0円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="0.00" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">現金返金</text><text x="343" y="133" font-size="17" text-anchor="end">3,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="123.00" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="228" font-size="15" text-anchor="start">0円</text><text x="344" y="228" font-size="15" text-anchor="end">上限 8,000円</text></g></svg><figcaption>返品額8,000円</figcaption></figure><p>売掛金を減らせるのは5,000円までです。超える3,000円は受取済みの代金を現金で返し、売上の取消しは合計8,000円になります。</p></div><p data-bb-lab-status role="status"></p><details class="bb-lab-static"><summary>条件ごとの結果を読む</summary><dl><dt>返品額3,000円</dt><dd>未回収5,000円から返品3,000円を引き、売掛金が2,000円残ります。まだ受け取っていない代金の減額なので現金を返しません。</dd><dt>返品額5,000円</dt><dd>返品額が未回収額と一致するため、売掛金を全額減らします。現金の返金はありません。</dd><dt>返品額8,000円</dt><dd>売掛金を減らせるのは5,000円までです。超える3,000円は受取済みの代金を現金で返し、売上の取消しは合計8,000円になります。</dd></dl></details></section>

<span id="returns-partly-settled"></span>

## 一部決済の後に返品し、掛代金の減額と返金が両方起きる

### 買い手：未払分を取り消し、残りを現金で受け取る

皿を10枚、1枚6,000円で仕入れました。すぐに現金42,000円を払い、残り18,000円は掛けです。引取り運賃2,000円は当店負担で運送会社に現金払いしました。後日、4枚を返品し、返品額のうち18,000円は買掛金から控除され、残りは現金で返金されました。運賃の返金はありません。

| 時点 | 借方 | 貸方 |
| --- | --- | --- |
| 仕入 | 仕入62,000円 | 現金44,000円、買掛金18,000円 |
| 返品 | 買掛金18,000円、現金6,000円 | 仕入24,000円 |

戻した4枚の商品代は4×6,000＝24,000円で、その全額を貸方の仕入へ置きます。まず買掛金の18,000円を減らし、差24,000−18,000＝6,000円を現金で受け取ります。仕入の差引額は62,000−24,000＝38,000円、買掛金残高は0円です。返品後に現金で負担した額44,000−6,000＝38,000円と一致します。また、残る皿6枚の代金36,000円と、返金されない運賃2,000円を足しても38,000円です。

### 売り手：未回収分を取り消し、残りを現金で返す

同じ皿を扱う店が7枚を1枚9,000円で販売し、50,000円を現金で受け取り、13,000円は掛けとしました。店負担の発送費2,400円は別に現金払いしました。客が2枚を返品し、売掛金13,000円を減額して残り5,000円を現金で返しました。

最初の売上は7×9,000＝63,000円です。返品額は2×9,000＝18,000円。借方「売上18,000円」で取り消し、貸方は「売掛金13,000円、現金5,000円」です。差引売上は45,000円、売掛金残高は0円です。発送費2,400円は客に請求せず、運送会社からも返金されない条件なので、その費用の記録はそのままです。現金で返した5,000円だけを売上から引くと、掛代金から取り消した13,000円を漏らします。差引売上は残った5枚の販売額5×9,000＝45,000円でも検算できます。この45,000円から発送費を引いただけでは、商品の原価がまだ含まれないため利益は出せません。

<span id="bb2-sales-returns-first-use-worked"></span>

## 返品額が未回収額を超える場合を読む

30,000円の掛け販売のうち25,000円をすでに回収していれば、未回収額は5,000円です。8,000円の商品を返品され、未回収額を全て取り消して残りを現金で返す条件なら、売上は8,000円減ります。売掛金を減らせるのは5,000円までで、残り3,000円は現金の返金です。返品後に売掛金が負の額になったら、回収した額まで売掛金から引いていないか確認します。

<figure id="bb2-returns-remaining-invoice">
<figcaption id="bb2-returns-remaining-invoice-caption">売り手から見る、30,000円の掛売上と返品</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="bb2-returns-remaining-invoice-caption">
<table>
<thead><tr><th scope="col">出来事</th><th scope="col">売掛金の増減</th><th scope="col">残る売掛金</th><th scope="col">現金の増減</th></tr></thead>
<tbody><tr><th scope="row">商品を渡す</th><td>30,000円増</td><td>30,000円</td><td>動かない</td></tr><tr><th scope="row">先に代金を受け取る</th><td>25,000円減</td><td>5,000円</td><td>25,000円増</td></tr><tr><th scope="row">8,000円の返品を受ける</th><td>5,000円減</td><td>0円</td><td>3,000円減</td></tr></tbody>
</table>
</div>
</figure>

<section class="guided-lesson" id="bb2-sales-returns-first-use-practice" aria-labelledby="bb2-sales-returns-first-use-practice-title">
<h3 id="bb2-sales-returns-first-use-practice-title">途中で確認　売上返品で実際に返金する額を求める</h3>
<p id="bb2-sales-returns-first-use-practice-prompt">24,000円の売上のうち21,000円を回収済みです。7,800円の返品があり、未回収額から先に差し引き、残りを現金で返します。返金額は何円ですか。</p>
<form data-guided-practice data-expected="4800" data-guided-hint="まだ受け取っていない額と、返す必要がある額を分けます。" aria-labelledby="bb2-sales-returns-first-use-practice-title" aria-describedby="bb2-sales-returns-first-use-practice-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="bb2-sales-returns-first-use-practice-input">答え（円）</label>
<input id="bb2-sales-returns-first-use-practice-input" name="answer" type="text" inputmode="numeric" class="guided-number" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>未回収額は24,000−21,000＝3,000円です。その分を売掛金から減らしても、7,800−3,000＝4,800円が残るので現金で返します。</p>
</details>
</section>

<span id="returns-fresh-solution"></span>

## 返品額が同じでも、決済の状態が違う二件を解く

次の二件を独立した取引として記録します。どちらも返品額は9,600円です。

1. 全額を現金で仕入れた商品を返品し、仕入先から現金で全額の返金を受けました。
2. 販売代金はすでに一部を回収しており、返品直前の売掛金残高は6,100円です。返品額からその売掛金を差し引き、残る分を客に現金で返しました。

<details><summary>仕訳と残高を確認する</summary><p>1の借方は現金9,600円、貸方は仕入9,600円です。仕入の相手勘定となる買掛金は、この取引では最初からありません。2の借方は売上9,600円、貸方は売掛金6,100円と現金3,500円です。売掛金を減らせるのは残っている6,100円までで、差額を現金で返します。掛代金の残高は0円です。両方とも返品額と、相手勘定へ記録した合計が一致します。</p></details>

返品処理では、返品した商品の金額、決済済み部分、掛代金の残高を順に確かめます。返品や決済を区別できたら、[売掛金・買掛金のレッスン](../bb2-receivables/)で、取引先別の残高と総勘定元帳の照合を練習できます。商品の買い方・売り方を復習する場合は[三分法のレッスン](../bb2-sales/)へ戻れます。

<span id="unit2-returns-read-credit-note"></span>

## 基本から標準へ：返品の資料を元の納品と照合する

返品通知には「商品の本数」や「代金から差し引く額」が書かれます。返品の書類だけで<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-445fdce417">仕訳</a>の向きや金額を決めにくいときは、元の納品書と、その後の決済を示す資料を一枚ずつ確認します。以下は消費税を考えない設例です。

### 基本：買い手が払った代金を返してもらう

1本1,800円の器具を4本購入し、7,200円をすべて現金で払いました。そのうち1本を返品し、現金で1,800円が戻りました。元の記録のうち、返品分は「仕入1,800円／現金1,800円」です。今回その反対の「現金1,800円／仕入1,800円」を記録します。仕入の差引額は5,400円で、手元に残る3本×1,800円と一致します。

### 標準：返品した商品を二枚の納品書から特定する

当店は同じ客に、A便で商品3個を1個7,000円、B便で別の商品4個を1個8,500円で掛け販売しました。返品通知には「B便の品2個を返品し、B便の未回収代金と相殺」とあります。どちらの便も未回収です。

| 照合する資料 | 結び付ける事実 | 戻す額への影響 |
| --- | --- | --- |
| 返品通知 | B便、2個 | 対象と数量がわかる |
| B便の納品書 | 商品の売価は1個8,500円 | 返品額は2×8,500＝17,000円 |
| 得意先元帳 | B便の34,000円は未回収 | 17,000円を売掛金から減らせる |

借方は売上17,000円、貸方は売掛金17,000円です。A便の代金21,000円はそのままです。得意先元帳全体では、21,000＋34,000−17,000＝38,000円が残ります。返品した2個をA便の単価で計算すると14,000円となり、返品通知が示すB便の代金を3,000円多く残してしまいます。

<span id="unit2-returns-reconciliation-lab"></span>

## 応用：返品を記帳したのに売掛金が減っていない

7日に商品67,000円を掛けで販売しました。12日に31,000円が普通預金に入金され、その後9,000円分の返品があり、残る掛代金から減額すると合意しました。帳簿では、返品を「売上9,000円／現金9,000円」と記録していました。現金の返金は実際にはありません。

| 確認項目 | 誤った記録を含む帳簿 | 資料から求めた正しい額 |
| --- | ---: | ---: |
| この販売分の差引売上 | 58,000円 | 58,000円 |
| この販売分の売掛金 | 36,000円 | 27,000円 |
| 返品で生じた現金の減少 | 9,000円 | 0円 |

まず、売上9,000円の取消しはすでに正しく記録されています。誤りは貸方にあります。現金の減少9,000円を取り消し、まだ減らしていない売掛金を9,000円減らすには、どんな仕訳を追加するか、予想してください。

<details><summary>差額だけを直す仕訳を確かめる</summary><p>借方は現金9,000円、貸方は売掛金9,000円です。すでに記録した現金の減少を打ち消し、売掛金の減額を追加します。ここで売上も取り消すと、9,000円の返品を二度記録します。訂正後は入金済み31,000円と売掛金27,000円を合計すると58,000円になり、差引売上と一致します。</p></details>

書類を開き直して「9,000円は店頭で全額返金した。未回収代金とは相殺しない」という記載を見つけた場合、どの残高を見直すか考えてください。

<details><summary>現金で返した場合と比べる</summary><p>事実が全額現金返金なら、元の「売上9,000円／現金9,000円」が正しく、訂正は不要です。売掛金は67,000−31,000＝36,000円。受け取った31,000円から返した9,000円を差し引くと22,000円で、これに売掛金36,000円を足せば差引売上58,000円になります。減額・返金の条件を先に確定して、動かす残高を選びます。</p></details>

### 自力演習：仕入先からの通知と返金記録を突き合わせる

1個4,500円の商品を12個仕入れ、代金のうち42,000円を現金で払い、残額は掛けとしました。引取り運賃3,000円は当店負担で現金払い済みです。商品4個を返品し、仕入先は残っていた買掛金をすべて減額したうえで、残りを普通預金に返しました。引取り運賃は返りません。返品時の仕訳、仕入の差引額、買掛金残高を求めてください。

<details><summary>解き方と二通りの検算を見る</summary><p>商品代は12×4,500＝54,000円で、未払いは54,000−42,000＝12,000円です。返品額は4×4,500＝18,000円、買掛金の減額は12,000円、返金は6,000円です。借方は買掛金12,000円と普通預金6,000円、貸方は仕入18,000円。仕入の差引額は54,000＋3,000−18,000＝39,000円、買掛金は0円です。残った8個の商品代36,000円に運賃3,000円を足す方法でも、現金支出42,000＋3,000から返金6,000円を引く方法でも39,000円へ戻ります。</p></details>

## 出典・適用範囲

[日本商工会議所・簿記初級の出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30bokishokyu.pdf)の「期中取引の処理」「商品」（三分法、仕入・売上の返品）を2026年11月14日に確認しました。代金の値引・割引の個別処理や、上位級で扱う決算整理はこのレッスンには含めません。設例・図・確認問題は独自作成です。
