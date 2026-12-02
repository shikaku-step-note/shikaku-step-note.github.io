---
{
  "stableId": "bb2-subsidiary-ledgers",
  "qualification": "boki-beginner",
  "title": "得意先元帳・仕入先元帳：総額と相手先別の残高を照合する",
  "description": "売掛金・買掛金を取引先別に記入し、総勘定元帳と照合します。入金先の誤り、記入漏れと重複を、原資料から切り分ける簿記初級の無料レッスンです。",
  "order": 7,
  "minutes": 110,
  "sample": false,
  "updated": "2026-12-02",
  "unit": 2,
  "syllabus": [
    1,
    2
  ],
  "scopeLabel": "2026年度適用範囲・主要簿と補助簿、売掛金と買掛金",
  "subject": "basics",
  "objectives": [
    "売掛金・買掛金の総額と取引先別の内訳を同じ取引から記入する",
    "相手先の誤記と全体の記入漏れを区別して調査する",
    "合計が一致しても残る誤りを原資料と照合して訂正する"
  ],
  "prerequisite": "前の「仕訳帳と総勘定元帳」で、転記の左右、借方・貸方合計と残高の違いを確認してください。商品の掛け売買は、この章でも必要な意味を説明します。",
  "keywords": [
    "補助簿",
    "補助元帳",
    "得意先元帳",
    "仕入先元帳",
    "売掛金 照合",
    "買掛金 残高"
  ],
  "glossary": [
    {
      "term": "得意先",
      "definition": "この章では、自店から商品を買う相手のこと。"
    },
    {
      "term": "仕入先",
      "definition": "この章では、自店が商品を買い入れる相手のこと。"
    },
    {
      "term": "得意先元帳",
      "definition": "売掛金などの動きを得意先ごとに分けて記録する補助簿。"
    },
    {
      "term": "仕入先元帳",
      "definition": "買掛金などの動きを仕入先ごとに分けて記録する補助簿。"
    },
    {
      "term": "照合",
      "definition": "対応する資料や記録を突き合わせ、内容と金額が一致するか確かめること。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "customer",
      "term": "得意先"
    },
    {
      "id": "supplier",
      "term": "仕入先"
    },
    {
      "id": "customer-ledger",
      "term": "得意先元帳"
    },
    {
      "id": "supplier-ledger",
      "term": "仕入先元帳"
    },
    {
      "id": "reconcile",
      "term": "照合"
    }
  ]
}
---

## 総勘定元帳の残高だけでは、誰にいくら請求するか分からない

総勘定元帳の売掛金勘定には、商品を売ってまだ受け取っていない代金が集まります。この残高を見れば、店全体で受け取る権利がいくら残るか分かります。ただし、二つの店に代金を請求する場合、総額だけでは相手ごとの請求額を決められません。どの店への販売で発生し、その店からいくら回収したかも分けて記録する必要があります。

自店から商品を買う相手を、この章では<a class="lesson-term" data-lesson-term href="#lesson-term-customer">得意先</a>と呼びます。売掛金の動きを得意先ごとの欄に分けた帳簿が、<a class="lesson-term" data-lesson-term href="#lesson-term-customer-ledger">得意先元帳</a>です。総勘定元帳が「売掛金という科目の合計」を示すのに対し、得意先元帳は「誰に対する売掛金か」という内訳を示します。一つの取引を二つの帳簿へ記録しても、売掛金が二倍になるわけではありません。同じ権利を総額と内訳の二通りで表しています。

一方、商品を買い入れる相手が<a class="lesson-term" data-lesson-term href="#lesson-term-supplier">仕入先</a>です。仕入代金を後日払うときに生じる買掛金を相手ごとに分ける帳簿を、<a class="lesson-term" data-lesson-term href="#lesson-term-supplier-ledger">仕入先元帳</a>といいます。得意先元帳は受け取る側、仕入先元帳は支払う側です。相手先の名前が同じでも、今回の資料が販売を示すのか仕入れを示すのかを先に読みます。

この章で使う帳簿は、原理を理解するために必要な欄をそろえた独自の様式です。実際の会社や教材によって列名や帳面の形は変わります。形を丸暗記するよりも、日付、取引の内容、増えた額、減った額、残る額を追ってください。消費税・手数料・返品は、特に示さない例では考えません。

<figure id="bb2-subsidiary-ledgers-teaching-object" data-bb-visual-type="ledger"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 216" width="720" height="432" role="img" aria-label="あおい店：売掛金の内訳。借方は月初 8,000、掛売上 18,000。貸方は回収 10,000。残高 16,000円" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="180" y="27" font-size="20" text-anchor="middle" font-weight="700">あおい店：売掛金の内訳</text><path d="M10 40h340M180 40v142" fill="none" stroke="currentColor" stroke-width="2"/><text x="18" y="65" font-size="17" text-anchor="start">借方</text><text x="198" y="65" font-size="17" text-anchor="start">貸方</text><text x="18" y="95" font-size="16" text-anchor="start">月初 8,000</text><text x="18" y="131" font-size="16" text-anchor="start">掛売上 18,000</text><text x="198" y="95" font-size="16" text-anchor="start">回収 10,000</text><text x="180" y="204" font-size="16" text-anchor="middle">残高 16,000円</text></g></svg><figcaption>得意先元帳は同じ相手の発生と回収を一つの欄で追います。総勘定元帳の売掛金には、みなと店の分も合わせて集まります。</figcaption></figure>

<span id="subsidiary-posting-rule"></span>

<span id="objective-1"></span>

## 同じ仕訳を、総額の勘定と相手先の欄へ記入する

商品18,000円をあおい店へ掛けで売ると、商品を渡した日に売掛金18,000円と売上18,000円を記録します。「掛け」は、代金を後日受け取るという約束です。仕訳は借方「売掛金18,000」、貸方「売上18,000」。売掛金は資産であり、受け取る権利の増加なので借方です。

総勘定元帳の売掛金勘定には、借方へ18,000円を転記します。同じ日に、得意先元帳の「あおい店」の欄にも、売掛金が増えた額18,000円を書きます。あとで現金を6,000円受け取ったら、仕訳は借方「現金6,000」、貸方「売掛金6,000」です。総勘定元帳では売掛金勘定の貸方へ6,000円を書き、あおい店の内訳でも回収額6,000円を引きます。あおい店から受け取る権利は12,000円残ります。

仕入先元帳では、買掛金の増加を貸方、支払いによる減少を借方へ置きます。商品の仕入15,000円を後払いにすれば、借方「仕入15,000」、貸方「買掛金15,000」です。総勘定元帳の買掛金勘定の貸方と、その仕入先の内訳の増加欄に、同じ15,000円を記入します。支払ったときは、両方の記録で同じ相手先の買掛金を減らします。

元帳の列が「借方・貸方」なら勘定記入の法則で判断し、列が「発生・回収」「仕入・支払」のような名称なら、その列の意味を読んで使います。いずれの形式でも、売掛金は「月初＋掛売上−回収など」、買掛金は「月初＋掛仕入−支払など」で月末残高を検算できます。

<span id="worked-1"></span>

### 例題1：二つの得意先を別々に記録してから総額を出す

月初に、あおい店の売掛金が8,000円、みなと店の売掛金が5,000円ありました。当月の取引は次の四件だけです。

1. あおい店へ商品18,000円を掛け販売した。
2. みなと店へ商品12,000円を掛け販売した。
3. あおい店から10,000円を普通預金で回収した。
4. みなと店から7,000円を普通預金で回収した。

あおい店の月末残高は8,000＋18,000−10,000＝16,000円です。みなと店は5,000＋12,000−7,000＝10,000円。得意先元帳の残高を合わせると26,000円になります。

総勘定元帳の売掛金では、月初残高13,000円、当月の掛売上30,000円、回収17,000円です。同じ順序で計算すると13,000＋30,000−17,000＝26,000円。総額と内訳は一致しました。回収額の17,000円を一方の得意先だけから差し引くと、総額は変わらなくても請求先を誤ります。仕訳の摘要や入金資料から、どの相手に対する売掛金が減ったかまで記録します。

<span id="subsidiary-two-level-check"></span>

<span id="objective-2"></span>

## 合計の一致と、各相手先の正しさは別々に確かめる

対応する帳簿や原資料を突き合わせ、内容や金額が一致するか調べることを<a class="lesson-term" data-lesson-term href="#lesson-term-reconcile">照合</a>といいます。得意先元帳の残高合計と、総勘定元帳の売掛金残高を比べるのが第一段階です。違いがあれば、少なくともどちらかの記録、集計、転記に問題があります。

ただし、合計が合っただけで一件ずつ正しいとはいえません。あおい店からの入金をみなと店の欄に書いても、売掛金全体の減少額は同じです。漏れと重複が同額なら、誤り同士が打ち消し合う場合もあります。そこで第二段階では、納品番号や振込人名、日付などを使い、一件の取引を原資料から両方の帳簿へたどります。

<span id="worked-2"></span>

### 例題2：総額は正しいのに、請求する相手を取り違えている

例題1の回収記録を点検したところ、みなと店からの7,000円を、得意先元帳の「あおい店」の回収欄に記入していました。総勘定元帳の売掛金は17,000円減っており、入金額そのものの記録は正しいものとします。

この誤記がある内訳は、あおい店9,000円、みなと店17,000円です。合計26,000円は正しいため、総額の照合だけでは発見できません。振込人名と対象請求書を照らし、7,000円を減らすべき相手を確定します。

訂正後は、あおい店の誤った回収7,000円を取り消し、みなと店の回収7,000円として記入します。あおい店は9,000＋7,000＝16,000円、みなと店は17,000−7,000＝10,000円へ戻ります。現金や売掛金の総勘定元帳はすでに正しいので、この内訳だけの訂正を理由に、総勘定元帳で売上や入金をもう一度記録しません。

「帳簿を直す」といっても、直す場所は誤りの生じた範囲によって違います。総勘定元帳の仕訳まで誤っている場合と、補助簿の相手先だけを誤った場合を分けます。問題が訂正仕訳を求めているのか、補助簿の訂正後残高を求めているのかも確かめてください。

<section class="bb-visual-lab" id="bb2-subsidiary-ledgers-visual-lab" data-bb-lab aria-labelledby="bb2-subsidiary-ledgers-visual-lab-heading"><h3 id="bb2-subsidiary-ledgers-visual-lab-heading">合計が同じでも、請求する相手は変わる</h3><p>例題1の正しい残高を基準とします。あおい店16,000円、みなと店10,000円です。原資料に戻る必要がある誤りを比べます。</p><fieldset data-bb-lab-controls hidden><legend>条件を比べる</legend><label for="bb2-subsidiary-ledgers-visual-case-correct"><input type="radio" name="bb2-subsidiary-ledgers-visual-case" id="bb2-subsidiary-ledgers-visual-case-correct" value="correct" data-bb-lab-choice checked>正しい相手先へ記入</label><label for="bb2-subsidiary-ledgers-visual-case-wrong-customer"><input type="radio" name="bb2-subsidiary-ledgers-visual-case" id="bb2-subsidiary-ledgers-visual-case-wrong-customer" value="wrong-customer" data-bb-lab-choice>7,000円の回収先を誤記</label><label for="bb2-subsidiary-ledgers-visual-case-missing"><input type="radio" name="bb2-subsidiary-ledgers-visual-case" id="bb2-subsidiary-ledgers-visual-case-missing" value="missing" data-bb-lab-choice>補助簿だけ回収が未記入</label></fieldset><div data-bb-lab-state="correct" data-bb-lab-label="正しい相手先へ記入" data-bb-lab-summary="合計26,000円です。販売・回収をそれぞれ正しい相手先へ記入した状態です。"><figure id="bb2-subsidiary-ledgers-visual-state-correct" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 236" width="720" height="472" role="img" aria-label="相手先別の残高。あおい店16000円、みなと店10000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">相手先別の残高</text><text x="15" y="55" font-size="17" text-anchor="start">あおい店</text><text x="343" y="55" font-size="17" text-anchor="end">16,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="201.85" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">みなと店</text><text x="343" y="133" font-size="17" text-anchor="end">10,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="126.15" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="228" font-size="15" text-anchor="start">0円</text><text x="344" y="228" font-size="15" text-anchor="end">上限 26,000円</text></g></svg><figcaption>正しい相手先へ記入</figcaption></figure><p>合計26,000円です。販売・回収をそれぞれ正しい相手先へ記入した状態です。</p></div><div data-bb-lab-state="wrong-customer" data-bb-lab-label="7,000円の回収先を誤記" data-bb-lab-summary="みなと店の回収7,000円をあおい店から減らすと、合計26,000円は変わりません。振込人名と対象請求書で内訳を直します。" hidden><figure id="bb2-subsidiary-ledgers-visual-state-wrong-customer" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 236" width="720" height="472" role="img" aria-label="相手先を誤った残高。あおい店9000円、みなと店17000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">相手先を誤った残高</text><text x="15" y="55" font-size="17" text-anchor="start">あおい店</text><text x="343" y="55" font-size="17" text-anchor="end">9,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="113.54" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">みなと店</text><text x="343" y="133" font-size="17" text-anchor="end">17,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="214.46" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="228" font-size="15" text-anchor="start">0円</text><text x="344" y="228" font-size="15" text-anchor="end">上限 26,000円</text></g></svg><figcaption>7,000円の回収先を誤記</figcaption></figure><p>みなと店の回収7,000円をあおい店から減らすと、合計26,000円は変わりません。振込人名と対象請求書で内訳を直します。</p></div><div data-bb-lab-state="missing" data-bb-lab-label="補助簿だけ回収が未記入" data-bb-lab-summary="補助簿でみなと店の回収7,000円を記入し忘れた条件です。合計33,000円となり、総勘定元帳26,000円とも差が出ます。" hidden><figure id="bb2-subsidiary-ledgers-visual-state-missing" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 236" width="720" height="472" role="img" aria-label="みなと店の回収を未記入。あおい店16000円、みなと店17000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">みなと店の回収を未記入</text><text x="15" y="55" font-size="17" text-anchor="start">あおい店</text><text x="343" y="55" font-size="17" text-anchor="end">16,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="201.85" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">みなと店</text><text x="343" y="133" font-size="17" text-anchor="end">17,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="214.46" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="228" font-size="15" text-anchor="start">0円</text><text x="344" y="228" font-size="15" text-anchor="end">上限 26,000円</text></g></svg><figcaption>補助簿だけ回収が未記入</figcaption></figure><p>補助簿でみなと店の回収7,000円を記入し忘れた条件です。合計33,000円となり、総勘定元帳26,000円とも差が出ます。</p></div><p data-bb-lab-status role="status"></p><details class="bb-lab-static"><summary>条件ごとの結果を読む</summary><dl><dt>正しい相手先へ記入</dt><dd>合計26,000円です。販売・回収をそれぞれ正しい相手先へ記入した状態です。</dd><dt>7,000円の回収先を誤記</dt><dd>みなと店の回収7,000円をあおい店から減らすと、合計26,000円は変わりません。振込人名と対象請求書で内訳を直します。</dd><dt>補助簿だけ回収が未記入</dt><dd>補助簿でみなと店の回収7,000円を記入し忘れた条件です。合計33,000円となり、総勘定元帳26,000円とも差が出ます。</dd></dl></details></section>

<span id="subsidiary-trace-evidence"></span>

<span id="objective-3"></span>

## 差額から候補を絞り、原資料で原因を確定する

売掛金の総額が補助簿の合計より4,000円多ければ、4,000円の販売を補助簿だけに書き忘れた可能性があります。しかし、それだけが原因とは限りません。補助簿で4,000円の回収を二重に引いた場合や、総勘定元帳に4,000円を多く記録した場合にも、同じ差額が生じます。差額は探す手掛かりであり、誤りの種類を一つに決める証拠ではありません。

調べるときは、まず比較している時点をそろえます。月末の売掛金総額と、月の途中で作った得意先一覧では、正しく記録していても一致しない場合があります。次に、月初残高、当月に増えた額、減った額を分けて照合し、どの区分で差が出たかを絞ります。その区分の伝票番号や日付をたどって、一件ごとの原資料と記入を確かめます。

<span id="worked-3"></span>

### 例題3：買掛金の支払いを、一方の帳簿だけに二重記入した

仕入先のかえで商会への買掛金は月初22,000円です。当月は掛け仕入14,000円、普通預金からの支払い9,000円が一件ずつありました。総勘定元帳では買掛金の月末残高27,000円となっていますが、仕入先元帳では18,000円です。

原資料の振込控えは番号P17の9,000円一枚だけです。総勘定元帳にはP17が一回、仕入先元帳には同じ日付・同じ番号の支払いが二回ありました。正しい残高は22,000＋14,000−9,000＝27,000円。補助簿だけで余分に減らした9,000円を取り消せば、18,000＋9,000＝27,000円へ戻ります。

差額9,000円を見て、掛け仕入の記入漏れだと決めつけると、実際にはない仕入れを足すことになります。必要なのは、P17を何回反映したかという証拠です。この例では銀行への支払いも総勘定元帳も正しいため、追加の現金支出や買掛金の支払いを作りません。

### 途中で確認：合計が合う誤りか、合計にも出る誤りか

売掛金総額が50,000円、得意先元帳の残高合計も50,000円です。次の二つは、それぞれ独立した仮定です。どちらなら、この一致した総額だけで誤りを見つけられないでしょうか。

1. A店からの回収3,000円を、B店の欄で減らしている。
2. 総勘定元帳には記録した掛売上3,000円を、補助簿には記録していない。他の誤りはない。

<details><summary>考え方を確かめる</summary><p>1は、どちらの相手を減らしても売掛金全体の減少3,000円は変わりません。相手先別の誤りは、合計が合っても残ります。2では補助簿の合計が3,000円少なくなるため、同じ時点で比較すれば総額にも差が出ます。設問の50,000円同士の一致とは両立しません。差の有無だけでなく、仮定を入れた後の数値がどう変わるかまで追います。</p></details>

<span id="subsidiary-independent"></span>

## 自力演習：三つの資料から、請求先の残高を確かめる

月初の売掛金は、はる店12,000円、なぎ店8,000円です。当月、はる店へ25,000円、なぎ店へ16,000円を掛け販売しました。その後、はる店から19,000円、なぎ店から9,000円を普通預金で回収しています。他の取引はありません。

総勘定元帳の売掛金残高は33,000円でした。補助簿には「はる店9,000円、なぎ店24,000円」とあります。販売の記録は正しく、二件の入金のうち一件だけ、減額する相手先を誤ったことが分かっています。正しい相手先別残高、誤って記入された回収、訂正する場所を求めてください。

<details><summary>解答と、総額を変えない訂正を読む</summary><p>はる店は12,000＋25,000−19,000＝18,000円、なぎ店は8,000＋16,000−9,000＝15,000円です。合計33,000円は、総勘定元帳の20,000＋41,000−28,000＝33,000円と一致します。</p><p>誤った補助簿では、はる店が9,000円少なく、なぎ店が9,000円多くなっています。なぎ店からの回収9,000円を、はる店の欄で減らしたと分かります。はる店でその誤記を取り消し、なぎ店の回収欄へ9,000円を記入します。総勘定元帳の回収合計28,000円は正しいので、売掛金や普通預金をもう一度動かす仕訳は不要です。</p><p>別の検算として、正しい残高へ当月回収額を戻します。はる店18,000＋19,000＝37,000円は月初12,000＋販売25,000円、なぎ店15,000＋9,000＝24,000円は月初8,000＋販売16,000円と一致します。帳簿を直した後も、元の取引に戻ってこの関係を確かめます。</p></details>

## 仕入先の残高でも同じ手順を使う

買掛金は負債なので、売掛金と増減の左右が反対です。ただし、総額と内訳を照合する考え方は共通しています。月初の支払義務に掛け仕入を足し、支払いと返品による減少を引きます。最後に仕入先ごとの残高を合計し、総勘定元帳の買掛金残高と比較します。

仕入先からの請求書は、相手が計算した請求額を知る資料になります。自店の帳簿と違えば、請求書を正解と決めて写すのではなく、対象の納品、返品、振込の各資料を調べます。相手側と自店側で入金確認の時点が異なる場合もあるため、何日までの資料を含むかもそろえます。この章で扱うのは、資料から記録の有無と相手先を確かめる基本的な照合です。

総額、内訳、一件の原資料は、それぞれ確認できる範囲が異なります。総額を合わせた後に相手先と取引番号をたどる習慣が、月次集計の根拠を読み直すときにも役立ちます。次の「証ひょうと伝票」では、元になる書類をどう整理して仕訳へつなぐかを学びます。

## 出典・適用範囲

[日本商工会議所「簿記初級 出題範囲・内容」](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30bokishokyu.pdf)の「簿記の基本原理・帳簿」「期中取引の処理・売掛金と買掛金」を2026年12月2日に確認しました。現行の2026年度範囲を扱い、2027年度からの改定とは区別しています。帳票、金額、練習問題は当サイトの独自作成です。
