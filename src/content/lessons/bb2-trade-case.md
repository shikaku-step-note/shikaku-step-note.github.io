---
{
  "stableId": "bb2-trade-case",
  "qualification": "boki-beginner",
  "title": "証ひょうから元帳までつなぐ売買の総合演習",
  "description": "納品書、返品連絡、入金記録から仕訳と伝票を作り、得意先元帳と仕入先元帳を照合する日商簿記初級ユニット2の総合演習です。",
  "order": 13,
  "minutes": 110,
  "sample": false,
  "updated": "2026-12-02",
  "unit": 2,
  "syllabus": [
    1,
    2
  ],
  "scopeLabel": "2026年度適用範囲・帳簿、証ひょう、商品売買、現金預金の総合演習",
  "subject": "basics",
  "objectives": [
    "資料を突き合わせて重複を除き、記録する日と伝票を決める",
    "仕入・売上・返品・決済を仕訳し、必要な勘定へ転記する",
    "取引先ごとの残高と総勘定元帳を照合し、誤りの場所を見付ける"
  ],
  "prerequisite": "仕訳帳と元帳、証ひょうと伝票、現金と預金、三分法と返品の各レッスンを確認してください。",
  "keywords": [
    "簿記初級 総合問題",
    "証ひょう 仕訳",
    "得意先元帳 売掛金",
    "仕入先元帳 買掛金",
    "仕訳帳 総勘定元帳 転記"
  ],
  "glossary": [],
  "inlineGlossary": [
    {
      "id": "glossary-7521a51e1f",
      "term": "証ひょう",
      "definition": "取引の日付・金額・内容の根拠を確かめる書類です。"
    },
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

この章では、商品を引き渡した日から代金を受け取る日まで、同じ一件を帳簿の中で追います。掛けは代金を後日決済する取引です。店が商品を渡した段階では得意先から代金を受け取る権利が残り、その額を<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-da848a2092">売掛金</a>に記録します。返送された商品があれば売上を取り消す部分を調べ、代金を受け取れば売掛金を減らします。売上そのものが生じるのは引渡しの日です。

<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-7521a51e1f">証ひょう</a>は取引を確かめる資料、伝票は取引を帳簿に移すための記録です。伝票をもとに<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-445fdce417">仕訳</a>の左右と金額を確かめたら、同じ向きで総勘定元帳の各科目へ転記します。元帳で分かる売掛金の総額と、得意先ごとの内訳を並べれば、どの請求に振込を当てたかまで確かめられます。

金額はすべて円です。消費税と手数料は考えず、商品は引渡し時に記録します。月初の現金は30,000円、普通預金は50,000円。売掛金・<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-1a072ce5bc">買掛金</a>の月初残高はありません。売買は三分法を使い、期中は仕入と売上を別々に記録します。

<span id="objective-1"></span>

## 書類を取引ごとに束ね、仕訳する日を決める

月初から届いた資料を読んでください。番号「S17」は仕入先の納品書を、「R23」は当店の納品書を表します。

| 日 | 資料 | 分かること |
| --- | --- | --- |
| 3日 | 仕入先みどり商会の納品書 S17 | 商品24,000円を受領。全額掛け |
| 6日 | 当店の納品書 R23 と現金受領控え | 得意先そら店へ商品36,000円を納品。8,000円を現金で受け、残りを掛けにした |
| 8日 | そら店の返品受入票 R23-1 | R23のうち7,000円分を返品として受け入れ、売掛金から差し引く |
| 9日 | みどり商会の返品承認票 S17-1 | S17のうち4,000円分を返品として承認、買掛金から差し引く |
| 12日 | 請求書の控え R23・R23-1 | そら店へ差引残額21,000円を請求 |
| 18日 | 普通預金への入金明細 | そら店から13,000円の入金 |
| 20日 | 普通預金からの振込明細 | みどり商会へ15,000円を振込 |

<figure id="bb2-trade-case-aid-1"><svg viewBox="0 0 338 142" width="338" height="142" role="img" aria-label="そら店の納品時に売掛金が28,000円発生し、返品で21,000円となり、振込回収で8,000円になる。途中の請求は残高を変えない。" style="display:block;width:100%;max-width:34rem;height:auto"><g fill="#e4f3f0"><rect x="5" y="4" width="328" height="37" rx="4"/><rect x="5" y="53" width="328" height="37" rx="4"/><rect x="5" y="102" width="328" height="37" rx="4"/></g><g fill="#143750" font-size="15" font-weight="700"><text x="18" y="28">6日　納品・一部入金　売掛金28,000円</text><text x="18" y="77">8日　返品の受入れ　売掛金21,000円</text><text x="18" y="126">18日　振込で回収　売掛金8,000円</text></g><path d="M169 41v12m-4-5 4 5 4-5m-4 42v12m-4-5 4 5 4-5" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>請求書は8日までに発生した残額を伝える資料です。12日の請求だけでは売掛金は動きません。</figcaption></figure>

<span id="worked-1"></span>

納品書R23と現金受領控えは、6日の同じ販売を別の面から示しています。納品書が示す販売額は36,000円、入金控えが示す回収済み額は8,000円。差額28,000円が売掛金です。12日の請求額は28,000−7,000＝21,000円。既に記録した販売と返品の差額なので、新しい売上にしません。18日には、請求した額のうち13,000円を回収しました。請求と入金を分けて読むと、どの日に売掛金を減らすかが決まります。

<figure id="bb2-trade-case-teaching-object" data-bb-visual-type="ledger"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 216" width="720" height="432" role="img" aria-label="そら店：売掛金の内訳。借方は6日 売上 28,000。貸方は8日 売上 7,000、18日 普通預金 13,000。残高 8,000円" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="180" y="27" font-size="20" text-anchor="middle" font-weight="700">そら店：売掛金の内訳</text><path d="M10 40h340M180 40v142" fill="none" stroke="currentColor" stroke-width="2"/><text x="18" y="65" font-size="17" text-anchor="start">借方</text><text x="198" y="65" font-size="17" text-anchor="start">貸方</text><text x="18" y="95" font-size="16" text-anchor="start">6日 売上 28,000</text><text x="198" y="95" font-size="16" text-anchor="start">8日 売上 7,000</text><text x="198" y="131" font-size="16"><tspan x="198">18日</tspan><tspan x="198" dy="18">普通預金 13,000</tspan></text><text x="180" y="204" font-size="16" text-anchor="middle">残高 8,000円</text></g></svg><figcaption>請求書を送った12日には、権利の増減はありません。相手先と番号を固定して、納品・返品・回収の各行をたどります。</figcaption></figure>

<section class="bb-visual-lab" id="bb2-trade-case-visual-lab" data-bb-lab aria-labelledby="bb2-trade-case-visual-lab-heading"><h3 id="bb2-trade-case-visual-lab-heading">R23の記録を、段階ごとの未回収額で追う</h3><p>本文のそら店への販売R23を使います。商品代36,000円のうち販売時に現金8,000円を受け取り、返品7,000円、後日の振込13,000円という順に進みます。</p><fieldset data-bb-lab-controls hidden><legend>条件を比べる</legend><label for="bb2-trade-case-visual-case-delivery"><input type="radio" name="bb2-trade-case-visual-case" id="bb2-trade-case-visual-case-delivery" value="delivery" data-bb-lab-choice checked>6日：商品を渡した後</label><label for="bb2-trade-case-visual-case-return"><input type="radio" name="bb2-trade-case-visual-case" id="bb2-trade-case-visual-case-return" value="return" data-bb-lab-choice>8日：返品を受けた後</label><label for="bb2-trade-case-visual-case-collect"><input type="radio" name="bb2-trade-case-visual-case" id="bb2-trade-case-visual-case-collect" value="collect" data-bb-lab-choice>18日：振込を受けた後</label></fieldset><div data-bb-lab-state="delivery" data-bb-lab-label="6日：商品を渡した後" data-bb-lab-summary="現金8,000円と売掛金28,000円を合わせると売上36,000円です。"><figure id="bb2-trade-case-visual-state-delivery" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 236" width="720" height="472" role="img" aria-label="販売時の代金の内訳。受取済み8000円、売掛金残高28000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">販売時の代金の内訳</text><text x="15" y="55" font-size="17" text-anchor="start">受取済み</text><text x="343" y="55" font-size="17" text-anchor="end">8,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="72.89" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">売掛金残高</text><text x="343" y="133" font-size="17" text-anchor="end">28,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="255.11" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="228" font-size="15" text-anchor="start">0円</text><text x="344" y="228" font-size="15" text-anchor="end">上限 36,000円</text></g></svg><figcaption>6日：商品を渡した後</figcaption></figure><p>現金8,000円と売掛金28,000円を合わせると売上36,000円です。</p></div><div data-bb-lab-state="return" data-bb-lab-label="8日：返品を受けた後" data-bb-lab-summary="売上と売掛金を7,000円ずつ減らします。差引売上29,000円は、受取済み8,000円と売掛金21,000円の合計です。" hidden><figure id="bb2-trade-case-visual-state-return" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 236" width="720" height="472" role="img" aria-label="返品後の代金の内訳。受取済み8000円、売掛金残高21000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">返品後の代金の内訳</text><text x="15" y="55" font-size="17" text-anchor="start">受取済み</text><text x="343" y="55" font-size="17" text-anchor="end">8,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="72.89" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">売掛金残高</text><text x="343" y="133" font-size="17" text-anchor="end">21,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="191.33" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="228" font-size="15" text-anchor="start">0円</text><text x="344" y="228" font-size="15" text-anchor="end">上限 36,000円</text></g></svg><figcaption>8日：返品を受けた後</figcaption></figure><p>売上と売掛金を7,000円ずつ減らします。差引売上29,000円は、受取済み8,000円と売掛金21,000円の合計です。</p></div><div data-bb-lab-state="collect" data-bb-lab-label="18日：振込を受けた後" data-bb-lab-summary="現金8,000円と普通預金13,000円で21,000円回収済みです。売掛金8,000円を足すと差引売上29,000円へ戻ります。" hidden><figure id="bb2-trade-case-visual-state-collect" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 236" width="720" height="472" role="img" aria-label="回収後の代金の内訳。受取済み合計21000円、売掛金残高8000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">回収後の代金の内訳</text><text x="15" y="55" font-size="17" text-anchor="start">受取済み合計</text><text x="343" y="55" font-size="17" text-anchor="end">21,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="191.33" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">売掛金残高</text><text x="343" y="133" font-size="17" text-anchor="end">8,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="72.89" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="228" font-size="15" text-anchor="start">0円</text><text x="344" y="228" font-size="15" text-anchor="end">上限 36,000円</text></g></svg><figcaption>18日：振込を受けた後</figcaption></figure><p>現金8,000円と普通預金13,000円で21,000円回収済みです。売掛金8,000円を足すと差引売上29,000円へ戻ります。</p></div><p data-bb-lab-status role="status"></p><details class="bb-lab-static"><summary>条件ごとの結果を読む</summary><dl><dt>6日：商品を渡した後</dt><dd>現金8,000円と売掛金28,000円を合わせると売上36,000円です。</dd><dt>8日：返品を受けた後</dt><dd>売上と売掛金を7,000円ずつ減らします。差引売上29,000円は、受取済み8,000円と売掛金21,000円の合計です。</dd><dt>18日：振込を受けた後</dt><dd>現金8,000円と普通預金13,000円で21,000円回収済みです。売掛金8,000円を足すと差引売上29,000円へ戻ります。</dd></dl></details></section>

<span id="objective-2"></span>

6日の納品書、8日の返品受入票、12日の請求書には、いずれもR23の番号が含まれます。先の二枚は商品が動いたときの記録です。12日の請求書には、その売買と返品を反映した後の残額が書かれています。伝票へ進む前に、「商品を渡した」「返品を受けた」「残額を知らせた」を日付ごとに分けると、同じ売上を記録し直さずに済みます。

<figure id="bb2-trade-case-r23-trace">
<div class="table-scroll" role="region" tabindex="0" aria-label="R23の書類と売掛金の動き">
<table>
<thead><tr><th scope="col">日にちと書類</th><th scope="col">この書類で確かめること</th><th scope="col">記入後の売掛金</th></tr></thead>
<tbody>
<tr><th scope="row">6日　納品書・現金受領控え</th><td>売上36,000円のうち8,000円を受取</td><td>28,000円</td></tr>
<tr><th scope="row">8日　返品受入票</th><td>返品の7,000円を売掛金から減額</td><td>21,000円</td></tr>
<tr><th scope="row">12日　請求書</th><td>返品後の残額21,000円を通知</td><td>21,000円</td></tr>
<tr><th scope="row">18日　銀行明細</th><td>13,000円を回収</td><td>8,000円</td></tr>
</tbody>
</table>
</div>
<figcaption>右欄を上から追うと、請求書の日に残高が変わらないことが分かります。掛けの残高が実際に変わった行だけを、次の仕訳表で確かめます。</figcaption>
</figure>

## 仕訳を作り、三伝票式で現金の動きを区別する

<span id="worked-2"></span>

| 日 | 借方 | 貸方 |
| --- | --- | --- |
| 3日 | 仕入 24,000 | 買掛金 24,000 |
| 6日 | 現金 8,000、売掛金 28,000 | 売上 36,000 |
| 8日 | 売上 7,000 | 売掛金 7,000 |
| 9日 | 買掛金 4,000 | 仕入 4,000 |
| 18日 | 普通預金 13,000 | 売掛金 13,000 |
| 20日 | 買掛金 15,000 | 普通預金 15,000 |

返品では、もとの仕訳のうち返品分を反対側で記録します。8日は売上の減少を借方、売掛金の減少を貸方に記録します。9日は買掛金の減少を借方、仕入の減少を貸方に記録します。どちらも現金を受け払っていません。

三伝票式で6日を分割記入すると、現金8,000円の部分は入金伝票（相手科目は売上）、掛け28,000円の部分は振替伝票（売掛金／売上）です。この二枚の金額を合わせると売上36,000円になります。18日の入金先は普通預金です。現金勘定が動かないため、三伝票式では振替伝票です。「入金」と書かれた銀行明細だけを見て入金伝票にすると、現金と普通預金を取り違えます。

<span id="objective-3"></span>

## 転記し、取引先別の残高と照合する

<span id="worked-3"></span>

仕訳を総勘定元帳へ転記したら、そら店の売掛金は得意先元帳、みどり商会の買掛金は仕入先元帳にも記録します。一件ごとに日付と相手先を照合してから集計します。

| 勘定 | 月初残高 | 当月に増えた額 | 当月に減った額 | 月末残高 |
| --- | ---: | ---: | ---: | ---: |
| 現金 | 30,000 | 8,000 | 0 | 38,000 |
| 普通預金 | 50,000 | 13,000 | 15,000 | 48,000 |
| 売掛金 | 0 | 28,000 | 7,000＋13,000 | 8,000 |
| 買掛金 | 0 | 24,000 | 4,000＋15,000 | 5,000 |

この例には各一社しかないため、そら店8,000円が売掛金の総額、みどり商会5,000円が買掛金の総額です。複数社なら、各社の残高を足して総勘定元帳の残高に照合します。

もし18日の入金を得意先元帳へ転記し忘れたら、得意先元帳は21,000円なのに、総勘定元帳は8,000円です。差額13,000円を手がかりに明細を探します。両方の帳簿に転記し忘れると二つの残高は一致するため、銀行明細とも照合してください。現金と普通預金の合計は、80,000＋8,000＋13,000−15,000＝86,000円。38,000＋48,000＝86,000円と一致します。

売上の差引額は36,000−7,000＝29,000円、仕入の差引額は24,000−4,000＝20,000円です。差額9,000円をそのまま利益とはみなしません。期中の差引仕入の中にはまだ売れていない商品が含まれることがあり、利益の計算には売上原価などの追加情報が必要です。

<span id="bb2-trade-case-first-use-worked"></span>

## 振込名と請求番号を両方たどる

取引先Aに17,000円、取引先Bに12,000円の請求があり、Bの振込6,000円をAに当ててしまったとします。売掛金総額はどちらに当てても23,000円になります。正しい内訳はAが17,000円、Bが6,000円です。総額で見つからない原因は、受取金額が正しく、どの相手の権利を消したかだけが違うことにあります。請求番号と銀行明細の振込人を照合し、誤った得意先別の記録を戻します。

<section class="guided-lesson" id="bb2-trade-case-first-use-practice" aria-labelledby="bb2-trade-case-first-use-practice-title">
<h3 id="bb2-trade-case-first-use-practice-title">途中で確認　振込先の請求を確かめて売掛金を減らす</h3>
<p id="bb2-trade-case-first-use-practice-prompt">得意先Aに20,000円、Bに14,000円が残っています。Bの請求に対する9,000円の振込を確認しました。正しいBの残高は何円ですか。</p>
<form data-guided-practice data-expected="5000" data-guided-hint="振込で減るのは、振込の対象となった請求先の残高です。" aria-labelledby="bb2-trade-case-first-use-practice-title" aria-describedby="bb2-trade-case-first-use-practice-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="bb2-trade-case-first-use-practice-input">答え（円）</label>
<input id="bb2-trade-case-first-use-practice-input" name="answer" type="text" inputmode="numeric" class="guided-number" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>Bの未回収分は14,000−9,000＝5,000円です。Aは20,000円のままなので、全体は25,000円になります。</p>
</details>
</section>

## 別の資料で自分で解く

月初は現金21,000円、普通預金33,000円、売掛金・買掛金はありません。2日に商品19,000円を掛けで仕入れ、5日に28,000円で販売しました。販売代金のうち4,000円は現金で受け取り、残りは掛けです。7日に得意先から3,000円分の返品を受けて売掛金を減らしました。8日に仕入先へ2,000円分を返品し買掛金を減らしました。10日に請求書を送付し、16日に普通預金へ11,000円入金され、22日に普通預金から仕入先へ6,000円を振り込みました。6件の仕訳を作り、上の四勘定の月末残高を求めてください。

<details>
<summary>解答と照合の手順を読む</summary>
<p>2日は仕入19,000／買掛金19,000。5日は現金4,000と売掛金24,000／売上28,000。7日は売上3,000／売掛金3,000。8日は買掛金2,000／仕入2,000。10日の請求では仕訳しません。16日は普通預金11,000／売掛金11,000。22日は買掛金6,000／普通預金6,000です。斜線の左が借方、右が貸方です。</p>
<p>現金は25,000円、普通預金は38,000円。売掛金は24,000−3,000−11,000＝10,000円、買掛金は19,000−2,000−6,000＝11,000円です。現金と普通預金の合計は、初めの54,000＋4,000＋11,000−6,000＝63,000円。25,000＋38,000と一致します。</p>
</details>

問題の資料を読むときは、「納品で発生」「返品で減額」「受払いで決済」の順に印を付けてください。請求のように残高を知らせる書類も挟まります。どの出来事をどの記録で確かめられるかを押さえると、合計が合っていても転記漏れを探せます。

<span id="unit2-trade-case-reconciliation"></span>

## 応用：合計が一致する得意先元帳から誤記を探す

取引先が複数あると、売掛金の総額が合っていても、請求相手を間違えることがあります。月初の売掛金は北店14,000円、南店23,000円です。3日に北店へ32,000円を掛けで販売し、7日に北店の返品5,000円を受け入れました。16日に南店から12,000円が普通預金に振り込まれます。22日に北店から8,000円を現金で受け取りました。ほかに取引はありません。

| 日 | 仕訳（借方／貸方） | 北店 | 南店 |
| --- | --- | ---: | ---: |
| 月初 | 前月からの繰越 | 14,000 | 23,000 |
| 3日 | 売掛金32,000／売上32,000 | 46,000 | 23,000 |
| 7日 | 売上5,000／売掛金5,000 | 41,000 | 23,000 |
| 16日 | 普通預金12,000／売掛金12,000 | 41,000 | 11,000 |
| 22日 | 現金8,000／売掛金8,000 | 33,000 | 11,000 |

売掛金の総勘定元帳は37,000＋32,000−5,000−12,000−8,000＝44,000円です。得意先別の残高33,000＋11,000＝44,000円とも一致します。16日の振込回収は振替伝票、22日の現金回収は入金伝票です。どちらも売掛金を減らしますが、伝票を選ぶときは相手先より先に、どの資産が増えたかを確かめます。

<figure id="bb2-trade-case-aid-2"><svg viewBox="0 0 342 122" width="342" height="122" role="img" aria-label="16日の南店からの回収を北店へ記入すると、北店は33,000円から21,000円に、南店は11,000円から23,000円に変わる。二社の合計はいずれも44,000円。" style="display:block;width:100%;max-width:34rem;height:auto"><g fill="none" stroke="currentColor"><rect x="6" y="5" width="330" height="47" rx="4"/><rect x="6" y="60" width="330" height="46" rx="4"/></g><g fill="currentColor" text-anchor="middle" font-size="14"><text x="171" y="25">正しい明細：北33,000 ＋ 南11,000</text><text x="171" y="43">合計44,000円</text><text x="171" y="80">誤った明細：北21,000 ＋ 南23,000</text><text x="171" y="98">合計44,000円</text></g></svg><figcaption>合計が同じでも、北店に12,000円少なく、南店に12,000円多く請求するおそれがあります。振込人を記録に戻って確かめます。</figcaption></figure>

<details><summary>予測して答え合わせ：南店の回収を北店へ書いたら、どこを直す？</summary><p>総勘定元帳には正しく貸方売掛金12,000円を記録済みとします。どの帳簿のどの行を直すか、先に考えてください。</p><p>得意先元帳だけを直します。北店に書いた減少12,000円を取り消し、南店の16日の欄に移します。総勘定元帳に改めて回収を起こすと、売掛金をもう一度減らしてしまいます。取引番号、振込人、入金額を順に照合すると、訂正先を絞れます。</p></details>

## 自分で解く：返品・一部決済・伝票をつなぐ

月初の売掛金は西店25,000円、東店16,000円。買掛金はこはく商会18,000円です。4日に西店へ掛けで28,000円を販売し、6日に西店から4,000円分の返品を受け入れました。8日に東店から10,000円を普通預金で回収し、10日にこはく商会へ現金7,000円を支払いました。仕訳、伝票の種類、三社の残高を紙に書き、どの組合せを一つの合計にできるか確認してください。

<details><summary>四つの仕訳と元帳の照合を見る</summary><p>4日は売掛金28,000／売上28,000で振替。6日は売上4,000／売掛金4,000で振替。8日は普通預金10,000／売掛金10,000で振替。10日は買掛金7,000／現金7,000で出金です。</p><p>西店は25,000＋28,000−4,000＝49,000円。東店は16,000−10,000＝6,000円。売掛金55,000円は、この二社の合計です。こはく商会の11,000円は支払う義務なので、別の買掛金勘定に残します。売掛金から差し引いて44,000円にまとめると、請求額と支払額を追えなくなります。</p></details>

## 出典・適用範囲

日本商工会議所の[簿記初級 出題範囲・内容](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30bokishokyu.pdf)の帳簿、証ひょうと伝票、期中取引の処理を参照。2026年11月14日確認。資料と設問は独自作成です。
