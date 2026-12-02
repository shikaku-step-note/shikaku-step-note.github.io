---
{
  "stableId": "bb2-evidence",
  "qualification": "boki-beginner",
  "title": "証ひょうを読み、3種類の伝票を集計する",
  "description": "請求書・領収書・納品書から取引日、内容、金額、決済方法を読みます。入金・出金・振替伝票を区別し、現金を含む複合取引、伝票集計、二重計上の防止まで練習します。",
  "order": 8,
  "minutes": 105,
  "sample": false,
  "updated": "2026-12-02",
  "unit": 2,
  "syllabus": [
    1
  ],
  "scopeLabel": "2026年度適用範囲・証ひょう、3伝票、集計・管理",
  "subject": "basics",
  "objectives": [
    "複数の証ひょうから取引の内容・金額・支払状況を読み取る",
    "現金の入出金に基づき入金・出金・振替伝票を選ぶ",
    "複数伝票を科目別に集計し重複と漏れを防ぐ"
  ],
  "prerequisite": "仕訳と転記を確認してください。「現金」と「普通預金」は別の勘定です。伝票の分類でもこの区別を使います。",
  "keywords": [
    "証ひょう",
    "領収書",
    "請求書",
    "入金伝票",
    "出金伝票",
    "振替伝票"
  ],
  "glossary": [
    {
      "term": "証ひょう",
      "definition": "領収書や請求書など、取引が起きた内容や金額を裏付ける資料"
    },
    {
      "term": "入金伝票",
      "definition": "現金の入金を記録する伝票"
    },
    {
      "term": "出金伝票",
      "definition": "現金の出金を記録する伝票"
    },
    {
      "term": "振替伝票",
      "definition": "現金の入出金を伴わない取引を記録する伝票"
    },
    {
      "term": "納品書",
      "definition": "納品に際して、商品の名称や数量などの引渡内容を相手先へ知らせる書類"
    },
    {
      "term": "請求書",
      "definition": "代金の請求内容、金額、支払条件などを示す資料"
    },
    {
      "term": "領収書",
      "definition": "代金を受け取った事実を示す資料"
    },
    {
      "term": "伝票集計",
      "definition": "複数の伝票にある借貸の金額を科目別などにまとめる作業"
    }
  ],
  "inlineGlossary": [
    {
      "id": "glossary-196a58c454",
      "term": "入金伝票"
    },
    {
      "id": "glossary-7806573239",
      "term": "出金伝票"
    },
    {
      "id": "glossary-aaeae32b10",
      "term": "振替伝票"
    },
    {
      "id": "glossary-7521a51e1f",
      "term": "証ひょう"
    },
    {
      "id": "glossary-5ef332090a",
      "term": "納品書"
    }
  ]
}
---

商品を受け取った日と代金を払った日は、同じとは限りません。<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-5ef332090a">納品書</a>は何をいつ受け渡したかを示し、領収書は相手がお金を受け取ったことを示します。このように、日付や金額、取引の内容を確かめる手掛かりになる書類を<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-7521a51e1f">証ひょう</a>と呼びます。請求書に支払期限が書いてあっても、その日までに実際に払ったかどうかは、入出金記録などで別に確かめます。

伝票は、証ひょうで確認した取引を帳簿へ移すための記録です。三伝票式では、現金勘定が増える取引に<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-196a58c454">入金伝票</a>、減る取引に<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-7806573239">出金伝票</a>を使います。現金勘定が動かないときは<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-aaeae32b10">振替伝票</a>です。口座にお金が入る場合に動くのは普通預金などの勘定なので、日常の言い方で「入金」と呼んでも入金伝票になるとは限りません。

<figure id="bb2-evidence-original-scene" class="bb-generated-illustration" data-bb-visual-type="scene"><img src="/images/boki-beginner/store-evidence-1200.webp" srcset="/images/boki-beginner/store-evidence-600.webp 600w, /images/boki-beginner/store-evidence-1200.webp 1200w" sizes="(max-width:700px) 100vw, 720px" width="1200" height="800" loading="lazy" decoding="async" alt="文具の納品を受け取り、納品書と請求書、帳簿を照合する店主"><figcaption>商品の受取りを確かめる書類と、代金の請求を示す書類は、同じ一回の納品に対応する場合があります。図は資料を照らし合わせる場面の模式画です。実際の帳票や記入内容は、本文の独自資料で確かめてください。</figcaption></figure>

<span id="objective-1"></span>

## 資料の名称に加え、内容と支払状況を読む

証ひょうの「取引先」は売買や支払いの相手、「受領」は物やお金を受け取ったことを指します。請求書は支払いを求める資料であり、それだけで支払済みとはいえません。帳簿へ入れる事実を決めるときは、書類の名称に加えて、商品の受取りや金銭の受渡しが実際に済んだかを確かめます。

証ひょうは、取引を裏付ける資料です。納品書は商品の引渡し、請求書は代金の請求、領収書は代金の受領を確認する資料として使います。ただし、名称だけで記録を決めず、日付、相手先、品名、数量、単価、合計、決済条件、受領の記載などを読みます。

店へ商品が届き、請求書に「翌月末払い」とあれば、まだ払っていない代金は買掛金です。その後、支払いの領収書が届いても、同じ仕入をもう一度記録するのではありません。請求と支払いが一つの取引の異なる段階を示す場合は、どの段階の記録が済んでいるかを確認します。

業務用の机の請求書なら、販売用商品なのか店で使う備品なのかを見ます。物の名称だけで費用や仕入を決めず、事業での使い方と問題の指定条件に従います。ここでは備品を資産として扱う条件なら備品を使い、通常の商品仕入に使う買掛金と、備品購入の未払金を区別します。

| 読む箇所 | 確認する内容 | 間違えやすい点 |
| --- | --- | --- |
| 日付 | 注文・引渡し・請求・支払のどの日か | 発行日だけで全段階を同日にしない |
| 品名と用途 | 販売用商品か、店で使う物か | 商品と備品を混同しない |
| 金額 | 単価、数量、送料、税額、支払合計 | 内訳と合計を両方足さない |
| 決済条件 | 現金、預金振込、掛け等 | 請求額を支払済みとみなさない |
| 記録済みの印・番号 | 既存仕訳・伝票との対応 | 同じ取引を重ねて記録しない |

<figure id="bb2-evidence-teaching-object" data-bb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 278" width="720" height="556" role="img" aria-label="納品書の見本 D-18。引渡日 3日。商品 6個 × 3,000円。合計 18,000円。決済：後日銀行振込。独自見本" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><path d="M26 10h276l30 30v223H26Z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><path d="M302 10v30h30" fill="none" stroke="currentColor"/><text x="43" y="42" font-size="18" text-anchor="start" font-weight="700">納品書の見本 D-18</text><text x="44" y="79" font-size="17" text-anchor="start">引渡日 3日</text><text x="44" y="118" font-size="17" text-anchor="start">商品 6個 × 3,000円</text><text x="44" y="157" font-size="17" text-anchor="start">合計 18,000円</text><text x="44" y="196" font-size="17" text-anchor="start">決済：後日銀行振込</text><g transform="translate(221 244) rotate(-12)"><rect x="-28" y="-24" width="112" height="34" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="28" y="0" font-size="17" text-anchor="middle">独自見本</text></g></g></svg><figcaption>品名・数量・単価・引渡日・決済条件を一つの資料で照合します。後日届く請求書と同じ取引かは番号や内容で確認します。</figcaption></figure>

<section class="bb-visual-lab" id="bb2-evidence-visual-lab" data-bb-lab aria-labelledby="bb2-evidence-visual-lab-heading"><h3 id="bb2-evidence-visual-lab-heading">書類の追加だけで、新しい売上は生じるか</h3><p>同じ商品を3日に18,000円で掛け販売し、10日に全額を回収する例です。消費税は考えず、各段階までの売掛金勘定を表示します。</p><fieldset data-bb-lab-controls hidden><legend>条件を比べる</legend><label for="bb2-evidence-visual-case-delivery"><input type="radio" name="bb2-evidence-visual-case" id="bb2-evidence-visual-case-delivery" value="delivery" data-bb-lab-choice checked>3日：納品済み</label><label for="bb2-evidence-visual-case-invoice"><input type="radio" name="bb2-evidence-visual-case" id="bb2-evidence-visual-case-invoice" value="invoice" data-bb-lab-choice>5日：請求書を送る</label><label for="bb2-evidence-visual-case-payment"><input type="radio" name="bb2-evidence-visual-case" id="bb2-evidence-visual-case-payment" value="payment" data-bb-lab-choice>10日：預金で回収</label></fieldset><div data-bb-lab-state="delivery" data-bb-lab-label="3日：納品済み" data-bb-lab-summary="商品を渡したため、売上と売掛金を記録します。納品書はこの引渡しを確かめる資料です。"><figure id="bb2-evidence-visual-state-delivery" data-bb-visual-type="ledger"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 180" width="720" height="360" role="img" aria-label="売掛金勘定。借方は3日 売上 18,000。貸方は。残高 18,000円" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="180" y="27" font-size="20" text-anchor="middle" font-weight="700">売掛金勘定</text><path d="M10 40h340M180 40v106" fill="none" stroke="currentColor" stroke-width="2"/><text x="18" y="65" font-size="17" text-anchor="start">借方</text><text x="198" y="65" font-size="17" text-anchor="start">貸方</text><text x="18" y="95" font-size="16" text-anchor="start">3日 売上 18,000</text><text x="180" y="168" font-size="16" text-anchor="middle">残高 18,000円</text></g></svg><figcaption>3日：納品済み</figcaption></figure><p>商品を渡したため、売上と売掛金を記録します。納品書はこの引渡しを確かめる資料です。</p></div><div data-bb-lab-state="invoice" data-bb-lab-label="5日：請求書を送る" data-bb-lab-summary="同じ販売の請求書です。既に記録した代金を知らせるため、売掛金をさらに18,000円増やしません。" hidden><figure id="bb2-evidence-visual-state-invoice" data-bb-visual-type="ledger"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 180" width="720" height="360" role="img" aria-label="売掛金勘定。借方は3日 売上 18,000。貸方は。残高は18,000円のまま" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="180" y="27" font-size="20" text-anchor="middle" font-weight="700">売掛金勘定</text><path d="M10 40h340M180 40v106" fill="none" stroke="currentColor" stroke-width="2"/><text x="18" y="65" font-size="17" text-anchor="start">借方</text><text x="198" y="65" font-size="17" text-anchor="start">貸方</text><text x="18" y="95" font-size="16" text-anchor="start">3日 売上 18,000</text><text x="180" y="168" font-size="16" text-anchor="middle">残高は18,000円のまま</text></g></svg><figcaption>5日：請求書を送る</figcaption></figure><p>同じ販売の請求書です。既に記録した代金を知らせるため、売掛金をさらに18,000円増やしません。</p></div><div data-bb-lab-state="payment" data-bb-lab-label="10日：預金で回収" data-bb-lab-summary="入金資料から回収を確かめ、売掛金を減らします。ここで売上を再計上せず、資産を売掛金から普通預金へ替えます。" hidden><figure id="bb2-evidence-visual-state-payment" data-bb-visual-type="ledger"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 180" width="720" height="360" role="img" aria-label="売掛金勘定。借方は3日 売上 18,000。貸方は10日 普通預金 18,000。残高 0円" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="180" y="27" font-size="20" text-anchor="middle" font-weight="700">売掛金勘定</text><path d="M10 40h340M180 40v106" fill="none" stroke="currentColor" stroke-width="2"/><text x="18" y="65" font-size="17" text-anchor="start">借方</text><text x="198" y="65" font-size="17" text-anchor="start">貸方</text><text x="18" y="95" font-size="16" text-anchor="start">3日 売上 18,000</text><text x="198" y="95" font-size="16"><tspan x="198">10日</tspan><tspan x="198" dy="18">普通預金 18,000</tspan></text><text x="180" y="168" font-size="16" text-anchor="middle">残高 0円</text></g></svg><figcaption>10日：預金で回収</figcaption></figure><p>入金資料から回収を確かめ、売掛金を減らします。ここで売上を再計上せず、資産を売掛金から普通預金へ替えます。</p></div><p data-bb-lab-status role="status"></p><details class="bb-lab-static"><summary>条件ごとの結果を読む</summary><dl><dt>3日：納品済み</dt><dd>商品を渡したため、売上と売掛金を記録します。納品書はこの引渡しを確かめる資料です。</dd><dt>5日：請求書を送る</dt><dd>同じ販売の請求書です。既に記録した代金を知らせるため、売掛金をさらに18,000円増やしません。</dd><dt>10日：預金で回収</dt><dd>入金資料から回収を確かめ、売掛金を減らします。ここで売上を再計上せず、資産を売掛金から普通預金へ替えます。</dd></dl></details></section>

<span id="worked-1"></span>

### 例題1：納品・請求・支払の資料を一つの流れで読む

店に次の独自資料があるとします。6日付の納品書は販売用ファイル30冊、単価500円。請求書には商品代15,000円、支払期日翌月10日、消費税考慮なしとあります。翌月10日付の預金明細には同じ相手先への振込15,000円が載っています。返品や送料はありません。

6日の記録は借方「仕入15,000」、貸方「買掛金15,000」です。商品を受け取り、支払義務が生じた段階を記録します。翌月10日の記録は借方「買掛金15,000」、貸方「普通預金15,000」です。支払時に仕入を再記録しません。

納品書と請求書の両方を見つけたからといって、仕入15,000円を二回計上すると合計30,000円になってしまいます。両資料の相手先、内容、金額、対応する伝票番号を照合し、一つの仕入の根拠としてまとめて扱います。紙でも電子資料でも、同じ取引を示す関係を追えることが大切です。

納品書と請求書を照合するときは、合計金額のほかに取引番号、品名や数量、相手先も見ます。たとえば同じ得意先へ同じ金額の商品を二日にわたって納めると、金額が同じでも引渡しは二件です。反対に、一枚の請求書に二件の納品をまとめることもあります。先に納品ごとに記録し、後から請求の内訳と対応させると、金額の一致だけで別の取引を混ぜずに済みます。

### 店の現金に注目する理由

三伝票制では、入金伝票と出金伝票に書く時点で、現金をどちら側に書くか決まっています。たとえば売掛金を紙幣で回収した場合、入金伝票が借方の現金を示すので、伝票には相手となる貸方の売掛金と金額を記入します。相手科目が売掛金でも、普通預金へ振り込まれた場合は現金勘定が動きません。その場合は振替伝票を使い、借方の普通預金と貸方の売掛金の両方を記入します。まず決済方法を読み、次に書く欄を決めます。

<figure id="bb2-evidence-aid-1"><svg viewBox="0 0 330 172" width="330" height="172" role="img" aria-label="同じ売掛金6,000円の回収。紙幣なら入金伝票で記入欄は売掛金6,000円。振込なら振替伝票で借方普通預金、貸方売掛金、各6,000円。" style="display:block;max-width:100%;height:auto"><g fill="none" stroke="currentColor"><rect x="4" y="5" width="322" height="75" rx="5"/><rect x="4" y="89" width="322" height="75" rx="5"/></g><g fill="currentColor" font-size="14"><text x="15" y="25" font-weight="700">紙幣で回収　入金伝票</text><text x="15" y="47">相手科目：売掛金　6,000円</text><text x="15" y="67">伝票の種類から借方の現金が決まる</text><text x="15" y="109" font-weight="700">銀行振込で回収　振替伝票</text><text x="15" y="131">借方：普通預金　6,000円</text><text x="15" y="151">貸方：売掛金　　6,000円</text></g></svg><figcaption>同じ額の売掛金回収でも、受け取ったものによって伝票の種類と記入欄が変わります。</figcaption></figure>

<span id="bb2-evidence-first-use-worked"></span>

<figure id="bb2-evidence-evidence-trace"><svg viewBox="0 0 354 193" width="354" height="193" role="img" aria-label="納品書　8日に商品を引き渡した、販売が成立し、12,000円の売上を記録。。請求書　10日に同じ取引を請求した、納品書の番号と12,000円の内訳を確認。。銀行明細　12日に代金が入った、普通預金が増え、売掛金が12,000円減る。" style="display:block;width:100%;max-width:22.125rem;height:auto"><rect x="4" y="4" width="346" height="49" rx="6" fill="none" stroke="currentColor"/><text x="17" y="24" font-size="15" font-weight="600" fill="currentColor">納品書　8日に商品を引き渡した</text><text x="17" y="43" font-size="14" fill="currentColor">販売が成立し、12,000円の売上を記録。</text><path d="M177 56v12m-5 -5 5 5 5 -5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="4" y="72" width="346" height="49" rx="6" fill="none" stroke="currentColor"/><text x="17" y="92" font-size="15" font-weight="600" fill="currentColor">請求書　10日に同じ取引を請求した</text><text x="17" y="111" font-size="14" fill="currentColor">納品書の番号と12,000円の内訳を確認。</text><path d="M177 124v12m-5 -5 5 5 5 -5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="4" y="140" width="346" height="49" rx="6" fill="none" stroke="currentColor"/><text x="17" y="160" font-size="15" font-weight="600" fill="currentColor">銀行明細　12日に代金が入った</text><text x="17" y="179" font-size="14" fill="currentColor">普通預金が増え、売掛金が12,000円減る。</text></svg><figcaption>8日の販売と12日の回収では、変わるものが違います。10日の請求書を8日の取引に対応付けます。</figcaption></figure>

## 書類が三枚あっても、記録する売上は一回

納品書と請求書に同じ取引番号があり、どちらも8日に引き渡した12,000円の商品を示しているとします。請求書が10日に作られても、販売を示す二枚の資料なので、売上は8日の一回です。12日に銀行明細で振込を確認したら、その日に預金が増え、受け取る権利が減ります。販売と回収は内容が異なるため、日付を分けて記録します。

<section class="guided-lesson" id="bb2-evidence-first-use-practice" aria-labelledby="bb2-evidence-first-use-practice-title">
<h3 id="bb2-evidence-first-use-practice-title">途中で確認　同じ売上を示す二枚の書類を見分ける</h3>
<p id="bb2-evidence-first-use-practice-prompt">納品書と請求書がいずれも同じ15,500円の販売を示し、翌日に全額が普通預金へ入金されました。売上に記録する額は合計何円ですか。</p>
<form data-guided-practice data-expected="15500" data-guided-hint="書類の数と、販売が成立した回数を分けます。" aria-labelledby="bb2-evidence-first-use-practice-title" aria-describedby="bb2-evidence-first-use-practice-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="bb2-evidence-first-use-practice-input">答え（円）</label>
<input id="bb2-evidence-first-use-practice-input" name="answer" type="text" inputmode="numeric" class="guided-number" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>販売は一回なので売上は15,500円です。二枚の書類を別々の販売として数えず、翌日の15,500円の入金は売掛金の回収として扱います。</p>
</details>
</section>

<span id="objective-2"></span>

## 伝票は「現金勘定が動くか」で分ける

三つの伝票を使う方法では、現金が入る取引は入金伝票、現金が出る取引は出金伝票、現金が動かない取引は振替伝票へ記録します。ここでいう現金は現金勘定です。普通預金への入金を、名前に「入金」があるという理由だけで入金伝票にしてはいけません。

入金伝票は借方の現金を前提にするので、相手科目と金額を記します。出金伝票は貸方の現金を前提にして借方科目を記します。振替伝票は現金を使わない取引の借方と貸方を示します。帳票の印刷形式が違っても、仕訳に戻したときにどの勘定が動くかを確かめれば判断できます。

他人振出しの小切手を受け取って手元に保管する場合は、このコースでは現金として扱います。店が小切手を振り出した場合は当座預金が減り、現金勘定は動きません。したがって、当店振出小切手による備品購入は振替伝票となります。小切手という物の見た目ではなく、使用する勘定を見て分類します。

| 取引 | 仕訳の要点 | 伝票 |
| --- | --- | --- |
| 売掛金を現金回収 | 現金／売掛金 | 入金 |
| 当月家賃を現金支払 | 支払家賃／現金 | 出金 |
| 掛けで商品購入 | 仕入／買掛金 | 振替 |
| 売掛金が普通預金へ振込入金 | 普通預金／売掛金 | 振替 |
| 備品代を当店振出小切手で支払 | 備品／当座預金 | 振替 |

<span id="worked-2"></span>

### 例題2：一部現金、一部掛けの販売を伝票へ分ける

商品を50,000円で販売し、20,000円を現金で受け取り、残額を掛けとしました。ここでは取引を現金売上と掛売上に分けて伝票へ記録する方法を指定します。消費税は考慮しません。

入金伝票には、現金20,000円の入金に対応する相手科目「売上20,000円」を記録します。振替伝票には借方「売掛金30,000」、貸方「売上30,000」を記録します。二つの伝票を合わせると、借方「現金20,000・売掛金30,000」、貸方「売上50,000」です。

別の記録方法として、いったん全額を掛売上とみなし、そのうち現金分を即時回収した形に分ける場合もあります。その方法なら、振替伝票は売掛金50,000／売上50,000、入金伝票は現金20,000／売掛金20,000です。最終的な売掛金増加は30,000円となり、二方法の結果は一致します。

方法を混ぜ、振替伝票で売掛金30,000／売上30,000としたうえで、入金伝票の相手を売掛金20,000とすると、売上は30,000円しか計上されず、売掛金増加は10,000円になってしまいます。問題が指定する分割方法を読み、二枚の合算が元の一取引に一致するか確認しましょう。

<span id="objective-3"></span>

## 伝票を集計した後も、元の取引へ戻れるようにする

伝票を科目別に集計すると、元帳への転記や日次・月次の確認に役立ちます。入金伝票の合計は現金の借方増加、出金伝票の合計は現金の貸方減少に対応します。振替伝票は現金以外の科目を借貸それぞれへ集計します。

ただし、入金合計から出金合計を引いた額はその期間の現金の純増加額です。月末現金残高を求めるには月初残高を加える必要があります。さらに、預金間の振替は現金勘定を動かさないので、伝票総額を全部現金増減に含めてはいけません。

<span id="worked-3"></span>

### 例題3：五枚の伝票から現金と売掛金を集計する

月初現金は40,000円、月初売掛金は30,000円です。次の伝票だけが当月に発生しました。①入金・売掛金20,000、②出金・支払家賃12,000、③振替・売掛金35,000／売上35,000、④入金・売上8,000、⑤振替・普通預金10,000／売掛金10,000です。

現金の入金は①20,000＋④8,000＝28,000円、出金は②12,000円です。月末現金は40,000＋28,000−12,000＝56,000円です。⑤の普通預金10,000円への入金は現金勘定の入金ではないため、現金へ加えません。

売掛金は、月初30,000円に③の掛売上35,000円を加え、①の現金回収20,000円と⑤の預金回収10,000円を引きます。月末残高は35,000円です。売上は③35,000円と④8,000円の合計43,000円となります。現金入金合計28,000円をそのまま売上にすると、既存売掛金の回収を含み、掛売上を落とす二つの誤りが同時に起きます。

集計後は、各伝票の元資料と記録済みの対応を確認します。後日同じ領収書が再提示された場合でも、伝票番号や日付で以前の記録へ戻れれば、二重計上を防ぎやすくなります。差額を埋めるためだけの仮の伝票を追加せず、何が記録されていないかを確かめます。

## 伝票の科目別集計を仕訳として検算する

出金伝票が二枚あり、商品仕入9,000円、通信費4,000円と記載されていたとします。集計した仕訳は、借方「仕入9,000・通信費4,000」、貸方「現金13,000」です。現金の出金合計だけを集計しても、どの費用や仕入に対応したかという借方の内訳は必要です。すべてを雑費13,000円へまとめると取引の内容が失われます。

入金伝票が売上7,000円と売掛金回収11,000円の二枚なら、借方は現金18,000円、貸方は売上7,000円と売掛金11,000円です。現金の入金合計18,000円が、売上高18,000円という意味にはなりません。貸方の内訳を見ることで、当日の販売と以前の販売代金の回収を区別できます。

集計表に貸借差額が出た場合は、まず伝票枚数と一枚ごとの金額、次に集計した科目と側を確認します。現金を前提にした入金・出金伝票では、その現金側を集計時に落としやすい点にも注意します。振替伝票は両側を確認します。伝票番号の連番だけで完全性を判断せず、取消しや未記録資料がある場合には理由も確認できるようにします。

伝票がそろっているかを確かめる際は、支払期日が到来した請求書と、実際の支払いを示す明細を別々に扱います。期日が来ただけでは支払済みになりません。記録日と決済日を確認することで、買掛金を早く減らしてしまう誤りも防げます。

## 独立練習

1. 普通預金から現金18,000円を引き出し、店のレジに入れました。使う伝票と相手科目を答えます。
2. 当座預金の小切手を振り出し、広告代22,000円を払いました。現金が減るか、使う伝票を答えます。
3. 月初現金25,000円、入金伝票合計76,000円、出金伝票合計49,000円です。月末残高と当月純増加額を求めます。
4. 商品12,000円の納品書と請求書が各一枚あります。同じ商品の取引と確認済みなら、仕入計上は何回か答えます。

## 解答と復習の目印

1は現金が増えるので入金伝票、相手科目は普通預金です。2は当座預金が減り、現金勘定は動かないため振替伝票です。借方広告宣伝費22,000、貸方当座預金22,000となります。3は純増加27,000円、月末52,000円です。4は一回です。複数資料を一取引の裏付けとして照合します。

預金への入金を入金伝票にした場合は、伝票名ではなく現金勘定へ戻って確かめます。複合取引で売上や掛残高が違った場合は、分割した各伝票を一つの仕訳へ合算し、元の取引へ一致するかを調べましょう。

<span id="textbook-evidence-crosscheck"></span>

## 証ひょうから伝票を起こし、同じ取引を一度だけ集計する

伝票の種類は、請求書や領収書の名前からは決まりません。証ひょうで取引の内容と金額を確かめ、店の現金が増えたか、減ったか、動かなかったかを判断します。三伝票制では、現金が増えれば入金伝票、減れば出金伝票、現金が動かない取引は振替伝票に記録します。銀行振込を現金と同じように扱うと、金庫の残高と帳簿が合わなくなります。

### 例題：同じ仕入先の三枚の資料を日付順に読む

2日に販売用の商品40,000円を受け取り、請求書を受領しました。5日にそのうち14,000円を現金で払い、領収書を受け取りました。9日に普通預金から8,000円を振り込み、振込明細が残りました。消費税と振込手数料は考えない条件です。

| 証ひょう | 店の現金 | 記入する伝票 | 記録する取引 |
| --- | --- | --- | --- |
| 2日・商品代の請求書 | 動かない | 振替 | 仕入40,000円／買掛金40,000円 |
| 5日・領収書 | 14,000円減る | 出金 | 買掛金14,000円／現金14,000円 |
| 9日・振込明細 | 動かない | 振替 | 買掛金8,000円／普通預金8,000円 |

<figure id="bb2-evidence-aid-2"><svg viewBox="0 0 344 175" width="344" height="175" role="img" aria-label="2日は請求書から振替伝票、5日は現金の領収書から出金伝票、9日は預金の振込明細から振替伝票を起こす。" style="display:block;width:100%;max-width:34rem;height:auto"><g font-size="15"><rect x="10" y="6" width="324" height="42" rx="3" fill="#e4f3f0"/><text x="22" y="23" fill="#143750" font-weight="700">2日　商品と請求書</text><text x="22" y="40" fill="#143750" font-size="12">現金は動かない → 振替伝票</text><path d="M172 49v17m-5-5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="69" width="324" height="42" rx="3" fill="#e4f3f0"/><text x="22" y="86" fill="#143750" font-weight="700">5日　現金支払の領収書</text><text x="22" y="103" fill="#143750" font-size="12">現金が減る → 出金伝票</text><path d="M172 112v17m-5-5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="132" width="324" height="42" rx="3" fill="#e4f3f0"/><text x="22" y="149" fill="#143750" font-weight="700">9日　普通預金の振込明細</text><text x="22" y="166" fill="#143750" font-size="12">現金は動かない → 振替伝票</text></g></svg><figcaption>2日と9日で、買掛金が増えるか減るかは異なります。どちらも現金が動かないため、同じ種類の伝票を選びます。</figcaption></figure>

買掛金は40,000−14,000−8,000＝18,000円です。9日の支払いを出金伝票にして現金を8,000円減らすと、買掛金の合計は正しくても金庫の現金と普通預金の内訳がずれます。

### 例題：伝票を集計するときの二重計上を発見する

担当者が2日の掛仕入40,000円をすでに振替伝票で記録したのに、5日の領収書を見て出金伝票の相手科目を「仕入」にしたとします。そのまま集計すると仕入54,000円、買掛金32,000円になります。5日の資料には「2日の請求分」と書かれているため、この日は仕入を増やす日ではなく、以前の買掛金を減らす日です。出金伝票の相手科目を買掛金へ直せば、仕入40,000円と買掛金18,000円に戻ります。

現金と掛けが混じる一つの取引を二枚に分けるときも、資料の取引番号と合計額を照合します。分割した取引の元の金額を、まとめてもう一度集計すると二重になります。問題が記入方法を指定したら、その指定に沿って分けます。

<details><summary>練習：三枚のうち入金伝票になるのはどれか</summary><p>掛売りの請求書28,000円、前月の売掛金10,000円を現金で回収した領収書、今月の売掛金7,000円が普通預金へ入った明細があります。入金伝票の対象と、新たな売上の額を答えてください。</p><p>入金伝票は現金を受け取った10,000円だけです。7,000円は普通預金への入金なので振替伝票です。どちらの回収も売掛金を減らし、新たな売上は掛売りの28,000円だけです。</p></details>

<span id="unit2-evidence-documents"></span>

## 請求書・受領記録・振込明細から、取引を組み立てる

6月の文具店で、次の記録が保管されています。すべて架空の資料です。税額と手数料は考えません。

| 資料の種類 | 日付と番号 | 読み取れる事実 |
| --- | --- | --- |
| 検収記録 | 6月8日、S-34 | 販売用の用紙を受け取り、数量を確認した |
| 請求書 | 6月10日、S-34に対応 | 40箱×600円＝24,000円。翌月払い |
| 返品の控え | 6月18日、S-34に対応 | 5箱を返品し、請求額を3,000円減額 |
| 振込明細 | 7月12日、S-34の決済 | 普通預金から21,000円を振り込んだ |

最初に商品を受け取った日を探します。8日が引渡しの記録なので、この例では8日に借方「仕入24,000円」、貸方「買掛金24,000円」と記録します。10日付の請求書は額と支払条件を確認する資料です。8日と別の仕入ではないため、同じ注文番号の記録に関連付けます。18日の返品は買掛金と仕入を3,000円ずつ減らします。7月12日に減るのは現金ではなく普通預金ですから、支払いの伝票も振替伝票です。

| 記録日 | 伝票の種類 | 借方 | 貸方 |
| --- | --- | --- | --- |
| 6月8日 | 振替 | 仕入24,000円 | 買掛金24,000円 |
| 6月18日 | 振替 | 買掛金3,000円 | 仕入3,000円 |
| 7月12日 | 振替 | 買掛金21,000円 | 普通預金21,000円 |

6月末は24,000−3,000＝21,000円の買掛金が残ります。支払いが7月にあるので、6月の普通預金はこの取引では動きません。翌月の支払い記録を6月へ混ぜると、月末の買掛金と預金の両方を誤ります。

### 現金と掛けが混じった仕入を、指定された方法で記録する

商品30,000円を仕入れ、現金8,000円をその場で払い、残り22,000円を掛けとしました。科目ごとに合算した結果は、借方「仕入30,000円」、貸方「現金8,000円・買掛金22,000円」です。三伝票制では現金支払いと掛けの部分を伝票に分けます。二つの方法を見比べ、設問でどちらを指定するかを確かめます。

<figure id="bb2-evidence-aid-3"><svg viewBox="0 0 350 156" width="350" height="156" role="img" aria-label="実際の決済別に分けると出金伝票は仕入8,000円で振替伝票は仕入と買掛金各22,000円。全額を掛けと仮定する方法では振替伝票で両科目30,000円、その後に出金伝票で買掛金8,000円を減らす。" style="display:block;max-width:100%;height:auto"><g fill="none" stroke="currentColor"><rect x="5" y="5" width="340" height="66" rx="5"/><rect x="5" y="82" width="340" height="66" rx="5"/></g><g fill="currentColor" font-size="14"><text x="15" y="26" font-weight="700">決済別に分ける方法</text><text x="15" y="46">出金：仕入 8,000円</text><text x="15" y="63">振替：仕入／買掛金 22,000円</text><text x="15" y="103" font-weight="700">全額を掛けとみなす方法</text><text x="15" y="123">振替：仕入／買掛金 30,000円</text><text x="15" y="140">出金：買掛金 8,000円</text></g></svg><figcaption>どちらも集計後の仕入は30,000円、現金の減少は8,000円、買掛金の増加は22,000円です。買掛金の純増は同じでも、決済別では貸方22,000円、全額を掛けとみなす方法では貸方30,000円・借方8,000円です。合計欄と残高欄を区別して、問題の指定どおりに集計します。</figcaption></figure>

決済別に分ける方法の振替22,000円と、全額掛け方式の出金「買掛金8,000円」を組み合わせると、仕入は22,000円しか記録されず、買掛金も14,000円しか増えません。現金8,000円だけは正しいので、現金実査だけではこの誤りを見落とします。仕入の合計が請求額、買掛金の増加が未払いの金額とそれぞれ一致するかまで確かめます。

<details><summary>手順付き練習：同じ請求書に支払控えが付いていたら</summary><p>月初の買掛金は9,000円。今月13,000円を掛けで仕入れ、その請求書に7,000円の現金払いの控えが付いています。仕入を増やす資料と、買掛金を減らす資料を分けてください。月末の買掛金と、出金伝票の相手科目も答えます。</p><p>13,000円は新しい仕入と買掛金の増加。7,000円は買掛金と現金の減少です。買掛金は9,000＋13,000−7,000＝15,000円。出金伝票に記す借方の相手科目は買掛金です。</p></details>

### 初めて見る資料で、伝票から二つの残高を求める

月初現金28,000円、月初買掛金19,000円です。①出金伝票：買掛金8,000円、②振替伝票：仕入16,000円／買掛金16,000円、③入金伝票：売上11,000円、④振替伝票：買掛金5,000円／普通預金5,000円。この四枚だけを集計します。現金と買掛金の月末残高、そして買掛金の支払額を求めてください。

<details><summary>解き方と検算を見る</summary><p>現金が動くのは①と③だけです。月末現金は28,000−8,000＋11,000＝31,000円。買掛金は②で16,000円増え、①と④で合わせて13,000円減り、19,000＋16,000−13,000＝22,000円です。支払額13,000円と現金支払額8,000円が違うのは、普通預金からの支払い5,000円もあるからです。</p></details>

<span id="unit2-evidence-canceled-slip"></span>

## 取消しの記録を見て、重複のない集計にする

店の現金は朝の時点で23,000円、売掛金は18,000円です。閉店時に次の伝票一覧を確認しました。この事例では、取消しの理由を書いた行は集計から外し、差替え後に有効となった行を集計します。銀行振込と現金の記録は分けます。

| 番号 | 伝票の内容 | 状態と、確認できる資料 |
| --- | --- | --- |
| 入-21 | 売掛金6,000円を現金で回収 | 有効。レジの受入記録と一致 |
| 入-22 | 売掛金5,000円を現金で回収 | 取消し。銀行振込を現金と誤記 |
| 振-09 | 普通預金5,000円／売掛金5,000円 | 有効。入-22の差替えで、振込明細と一致 |
| 出-10 | 通信費4,000円を現金で支払 | 有効。支払控えと一致 |
| 振-10 | 売掛金9,000円／売上9,000円 | 有効。引渡記録と請求書に対応 |

入-22と振-09を両方集計すると何が多くなるかを予想してください。その後、有効な行だけで金庫の現金と売掛金の残高を求めます。金庫の現金が実際に25,000円だったとき、どこから調べ直すかも考えます。

<details><summary>集計と、誤った集計との違いを見る</summary><p>有効な現金入金は6,000円、出金は4,000円です。金庫の現金は23,000＋6,000−4,000＝25,000円となり、実際の金額と一致します。売掛金の回収は現金6,000円と普通預金5,000円の計11,000円、掛売上は9,000円です。売掛金残高は18,000＋9,000−11,000＝16,000円です。</p><p>取消し済みの入-22も数えると、現金は30,000円に増え、売掛金残高は11,000円に減ります。5,000円の差が両方に出るので、入-22の状態と差替え先の振-09を照合します。今回の5,000円は回収であり、売上に含めません。</p></details>

## 出典・適用範囲

[日本商工会議所・簿記初級の現行出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30bokishokyu.pdf)の証ひょう、入金・出金・振替伝票、集計・管理を参照。2026年11月14日確認。資料の設定・表・伝票例は独自作成です。
