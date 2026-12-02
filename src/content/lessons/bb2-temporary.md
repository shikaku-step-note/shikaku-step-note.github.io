---
{
  "stableId": "bb2-temporary",
  "qualification": "boki-beginner",
  "title": "仮払金・仮受金の内容判明と精算",
  "description": "仮払金・仮受金の内容判明と精算を、取引の読み取り、仕訳、残高の検算から学びます。具体例と独自問題で処理の理由まで確認できます。",
  "order": 20,
  "minutes": 91,
  "sample": false,
  "updated": "2026-12-02",
  "unit": 4,
  "syllabus": [
    2
  ],
  "scopeLabel": "2026年度の公式出題範囲を参照した独自教材（2027年3月31日までの適用範囲）",
  "subject": "basics",
  "objectives": [
    "使途や内容が未確定の支払い・受取りを仮払金・仮受金に分類できる",
    "内容判明時に仮勘定を適切な費用・債権などへ振り替えられる",
    "現金の返却や追加払いを伴う精算を計算し残高を照合できる"
  ],
  "prerequisite": "資産・負債・費用・収益の増減と借方・貸方、および三分法による商品の仕入・売上を理解してから進みます。",
  "keywords": [
    "仮払金",
    "仮受金",
    "精算",
    "振替",
    "概算額",
    "返却額",
    "追加支払額"
  ],
  "glossary": [
    {
      "term": "仮払金",
      "definition": "支払った金額の使途や最終的な金額などがまだ確定していないとき、一時的に用いる資産勘定。"
    },
    {
      "term": "仮受金",
      "definition": "受け取った金額の内容などがまだ確定していないとき、一時的に用いる負債勘定。"
    },
    {
      "term": "精算",
      "definition": "仮に授受した金額と確定した内容を照合し、適切な科目へ振り替え、過不足を授受すること。"
    },
    {
      "term": "振替",
      "definition": "すでに記録した金額を、内容に合う別の勘定へ移して記録すること。"
    },
    {
      "term": "概算額",
      "definition": "確定額が分かる前に、おおよその見積りとして示した金額。"
    },
    {
      "term": "返却額",
      "definition": "仮に渡した金額などのうち、使わずに自店へ返される金額。"
    },
    {
      "term": "追加支払額",
      "definition": "仮に渡した額では足りなかったため、精算時に追加で支払う金額。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "glossary-ad7cf90527",
      "term": "追加支払額"
    },
    {
      "id": "glossary-11ae4a07fa",
      "term": "仮受金"
    },
    {
      "id": "glossary-2ec4e742ea",
      "term": "仮払金"
    },
    {
      "id": "glossary-4bcacf97bc",
      "term": "概算額"
    },
    {
      "id": "glossary-733d4cc8f4",
      "term": "返却額"
    }
  ]
}
---
支払いは済んでも、費用の内訳が後で分かることがあります。出張前に交通費の概算を渡した場合、現金は渡した日に減ります。実際に使った額が分かるまでは、精算の対象となる支払額を資産の<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-2ec4e742ea">仮払金</a>に記録しておきます。精算とは、領収書や返金の記録をもとに、何に使い、いくら残ったかを確定することです。

預金の明細に入金があっても、何の代金かが分からないことがあります。その入金を一時的に記録する負債の勘定が<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-11ae4a07fa">仮受金</a>です。相手や内容を確認したら、分かった額だけ、売掛金の回収など実際の取引に合う記録へ直します。入金は最初の日に記録しているので、預金をもう一度増やす必要はありません。

出張費の確認日と残金の返金日がずれる場合も、同じ順に考えます。領収書が届いた日に費用が確定し、お金が戻った日に現金が増えます。以下の例では消費税、源泉徴収、出張日当は扱いません。

ある勘定に仮に置いた金額を、内容が分かった後で本来の勘定へ移すことを振替といいます。仮受金を売掛金へ振り替える場合は、過去に受け取ったお金が売掛代金の回収だったと分かったため、記録の分類を確定させています。実際の入金は最初の一回なので、判明日に預金をもう一度増やしません。仮払金の精算でも、使途が確定した事実と、残金を実際に受け取った事実を別々に確かめます。

<span id="objective-1"></span>
## 「まだ分からないこと」を特定する

仮払金を使うのは、支払いの事実はある一方、確定した使途や処理すべき金額がまだ分からない場合です。出張旅費の概算渡しはその一例です。会社の資金を先に渡し、従業員が領収書などで精算する予定なので、現時点では使途を確定させず、資産として一時的に記録します。

仮受金は、入金という事実を記録しつつ、その内容をまだ確定できない場合に使います。入金時に現金・預金は増えますが、売上か売掛金回収か借入れかは分かりません。判明前の便宜的な負債として仮受金を貸方へ記録します。

| 状況 | 借方 | 貸方 |
| --- | --- | --- |
| 出張旅費の概算額を現金で渡す | 仮払金 | 現金 |
| 内容不明の入金を普通預金で受ける | 普通預金 | 仮受金 |
| 仮払金が旅費だと確定する | 旅費交通費など | 仮払金 |
| 仮受金が売掛金回収だと判明する | 仮受金 | 売掛金 |

前払金は、商品の代金を先に払ったことが分かっている場合の科目です。商品注文の内金を仮払金にする必要はありません。立替金は、誰かが負担すべき金額を自店が代わりに支払ったことが分かっている場合です。「先に払った」という共通点だけで三つの科目をまとめないでください。

<figure id="bb2-temporary-receipt-packet" data-bb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 345" width="540" height="517" role="img" aria-label="出張精算票　T-11" style="max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif" font-size="18"><path d="M22 10 H308 L338 40 V333 H22 Z M308 10 V40 H338" fill="var(--surface)" stroke="currentColor" stroke-width="1.5" /><text x="38" y="48" font-size="20" text-anchor="start">出張精算票　T-11</text><text x="38" y="76" font-size="15" text-anchor="start">学習用の架空資料</text><text x="38" y="112" font-size="16" text-anchor="start">先に渡した概算額</text><text x="320" y="134" font-size="18" text-anchor="end">40,000円</text><text x="38" y="159" font-size="16" text-anchor="start">交通費の領収書</text><text x="320" y="181" font-size="18" text-anchor="end">28,400円</text><text x="38" y="206" font-size="16" text-anchor="start">通信費の領収書</text><text x="320" y="228" font-size="18" text-anchor="end">1,600円</text><text x="38" y="253" font-size="16" text-anchor="start">今回の現金返却</text><text x="320" y="275" font-size="18" text-anchor="end">3,000円</text><text x="38" y="300" font-size="16" text-anchor="start">まだ返っていない額</text><text x="320" y="322" font-size="18" text-anchor="end">7,000円</text></g></svg><figcaption>領収書の合計30,000円、返金3,000円、残り7,000円で、先に渡した40,000円へ戻ります。精算票は架空の教材用様式です。</figcaption></figure>

<span id="worked-1"></span>
### 例題1：概算旅費を渡し、残金を返してもらう

自店は出張する従業員に、旅費の概算として現金30,000円を渡しました。帰社後、旅費交通費が24,600円と確定し、残った5,400円が現金で返されました。仮払時点では費用額は未確定でした。

概算渡しの仕訳は仮払金30,000円／現金30,000円です。精算では旅費交通費24,600円、現金5,400円／仮払金30,000円とします。確定した費用と現金<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-733d4cc8f4">返却額</a>の合計24,600＋5,400＝30,000円が、もとの仮払金と対応します。

返却された現金5,400円を受取利息や売上にしてはいけません。自店が渡した資金の未使用分が戻っただけで、新たな収益ではありません。精算後の仮払金は0円、現金の純減額は30,000−5,400＝24,600円で、費用額と一致します。

旅費交通費を30,000円で記録し、さらに精算時に24,600円を費用とすると、合計54,600円になってしまいます。概算と確定の二段階を分け、最終的に費用として残るのは実際に使った額だけと確かめましょう。

### 領収書と返金の記録が、別の日に届いたときの残高

10日に、出張をする従業員へ現金26,000円を渡しました。13日に交通費18,400円と通信費1,600円の領収書を受け取り、費用が確定しました。残りの現金6,000円は14日に返してもらいます。13日に分かったのは使い道です。現金を受け取るのは、翌日の14日になります。

| 日と確認した資料 | 借方 | 貸方 | その日の記録後に残る仮払金 |
| --- | --- | --- | ---: |
| 10日・出金記録 | 仮払金26,000円 | 現金26,000円 | 26,000円 |
| 13日・領収書 | 旅費交通費18,400円、通信費1,600円 | 仮払金20,000円 | 6,000円 |
| 14日・返金の受取記録 | 現金6,000円 | 仮払金6,000円 | 0円 |

13日の時点では、費用に充てた20,000円だけ仮払金を減らします。残高6,000円が意味するのは、従業員からこれから返してもらう現金です。14日の受取記録を見て現金を増やし、仮払金の最後の6,000円を消します。店から出た現金は差引き20,000円で、確定した費用の合計と一致します。

13日に「領収書を確認した」と聞き、費用と同時に返金も記録した場合を考えます。現金と仮払金の残高は、実際とどのようにずれるでしょうか。

<details><summary>現金を記録する日を確かめる</summary><p>13日の現金を6,000円多く、仮払金を6,000円少なく記録したことになります。領収書は費用の根拠であり、現金が戻った証ひょうは14日の受取記録です。13日の終わりに仮払金6,000円が残るのが正しい状態です。</p></details>

<span id="objective-2"></span>
## 内容判明は過去の入出金の分類を確定させる

内容が分かった時点で、新たな入出金があるとは限りません。仮受金が売掛金回収だと分かったなら、入金は最初の日にすでに記録済みです。判明時は仮受金を借方で減らし、売掛金を貸方で減らすだけです。普通預金をもう一度増やしません。

<span id="worked-2"></span>
### 例題2：内容不明の入金が売掛金回収だと判明する

普通預金に42,000円が入金されましたが、入金の内容をすぐには確認できませんでした。後日、その全額が得意先からの売掛金回収だと判明しました。

入金時は普通預金42,000円／仮受金42,000円です。判明時は仮受金42,000円／売掛金42,000円とします。二つを合わせると、最初から内容が分かっていた場合の普通預金42,000円／売掛金42,000円に対応します。

判明時に普通預金42,000円／売掛金42,000円とすると、預金が計84,000円増え、仮受金も残ってしまいます。帳簿の預金残高が通帳より多くなる理由を、実際の入金が一回だけだったことから説明できます。

振替先の科目は、判明した入金内容に従って決めます。売掛金回収なら売掛金、金銭の借入れなら借入金など、確認できた事実に従います。科目を決めるために、送金通知や担当者の報告などの根拠を確かめる必要があります。

### 一つの入金に二つの内容が含まれる場合

仮受金50,000円の内訳が、売掛金回収35,000円と、当日の現金販売代金15,000円だと分かったなら、仮受金50,000円／売掛金35,000円、売上15,000円に振り替えます。この例では売上15,000円はまだ記帳していなかったという条件です。

すでに売上を別途記録しているなら、同じ販売の売上を重ねて計上してはいけません。内容だけでなく、それまでにどの仕訳が記録されているかも確認します。振替によって仮受金が正しく減り、各本来の科目へ必要な額だけが移ることを検算しましょう。

<span id="objective-3"></span>
## 不足分の追加払いと複数使途の精算

実際に使った額が概算渡しより多い場合は、仮払金を取り崩すだけでは費用額に足りません。会社が不足分を追加で支払うなら、差額を現金・預金の減少として貸方に加えます。費用の合計は「仮払金取崩額＋<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-ad7cf90527">追加支払額</a>」です。

<section class="bb-visual-lab" id="bb2-temporary-visual-lab" data-bb-lab aria-labelledby="bb2-temporary-visual-lab-title"><h3 id="bb2-temporary-visual-lab-title">領収書の確認と、返金の受取りを分ける</h3><p>概算40,000円を先に渡し、業務費用30,000円が確定しました。未使用の10,000円について、返金の確認状況を切り替えます。どの時点で現金を増やせるかを考えてください。</p><div data-bb-lab-controls hidden><fieldset><legend>比較する条件</legend><label for="bb2-temporary-visual-lab-choice-0"><input type="radio" name="bb2-temporary-visual-lab-case" id="bb2-temporary-visual-lab-choice-0" value="0" data-bb-lab-choice checked /> 費用のみ確定・返金なし</label><label for="bb2-temporary-visual-lab-choice-1"><input type="radio" name="bb2-temporary-visual-lab-case" id="bb2-temporary-visual-lab-choice-1" value="1" data-bb-lab-choice /> 現金3,000円を返却</label><label for="bb2-temporary-visual-lab-choice-2"><input type="radio" name="bb2-temporary-visual-lab-case" id="bb2-temporary-visual-lab-choice-2" value="2" data-bb-lab-choice /> 未使用額10,000円を全額返却</label></fieldset></div><div data-bb-lab-state="0" data-bb-lab-label="費用のみ確定・返金なし" data-bb-lab-summary="仮払金10,000円が残ります。"><figure id="bb2-temporary-visual-lab-state-0" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 285" width="540" height="427" role="img" aria-label="40,000円の所在" style="max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif" font-size="18"><text x="12" y="28" font-size="18" text-anchor="start">40,000円の所在</text><text x="12" y="57" font-size="18" text-anchor="start">全体 40,000円</text><rect x="20.000" y="86" width="240.000" height="32" fill="var(--teal)" opacity=".55" stroke="currentColor" /><rect x="20" y="139" width="15" height="15" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="43" y="153" font-size="17" text-anchor="start">確定した費用 30,000円</text><rect x="260.000" y="86" width="0.000" height="32" fill="var(--navy)" opacity=".55" stroke="currentColor" /><rect x="20" y="174" width="15" height="15" fill="var(--navy)" opacity=".55" stroke="currentColor" /><text x="43" y="188" font-size="17" text-anchor="start">返金された現金 0円</text><rect x="260.000" y="86" width="80.000" height="32" fill="var(--mint)" opacity=".55" stroke="currentColor" /><rect x="20" y="209" width="15" height="15" fill="var(--mint)" opacity=".55" stroke="currentColor" /><text x="43" y="223" font-size="17" text-anchor="start">未返金の仮払金 10,000円</text></g></svg><figcaption>領収書で費用は分かっても、現金が戻った証拠はまだありません。</figcaption></figure><p>旅費交通費など30,000円／仮払金30,000円とし、残高10,000円を残します。現金を増やす事実がないので、未使用額を計算しただけで返金済みにしてはいけません。</p></div><div data-bb-lab-state="1" data-bb-lab-label="現金3,000円を返却" data-bb-lab-summary="仮払金7,000円が残ります。" hidden><figure id="bb2-temporary-visual-lab-state-1" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 285" width="540" height="427" role="img" aria-label="40,000円の所在" style="max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif" font-size="18"><text x="12" y="28" font-size="18" text-anchor="start">40,000円の所在</text><text x="12" y="57" font-size="18" text-anchor="start">全体 40,000円</text><rect x="20.000" y="86" width="240.000" height="32" fill="var(--teal)" opacity=".55" stroke="currentColor" /><rect x="20" y="139" width="15" height="15" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="43" y="153" font-size="17" text-anchor="start">確定した費用 30,000円</text><rect x="260.000" y="86" width="24.000" height="32" fill="var(--navy)" opacity=".55" stroke="currentColor" /><rect x="20" y="174" width="15" height="15" fill="var(--navy)" opacity=".55" stroke="currentColor" /><text x="43" y="188" font-size="17" text-anchor="start">返金された現金 3,000円</text><rect x="284.000" y="86" width="56.000" height="32" fill="var(--mint)" opacity=".55" stroke="currentColor" /><rect x="20" y="209" width="15" height="15" fill="var(--mint)" opacity=".55" stroke="currentColor" /><text x="43" y="223" font-size="17" text-anchor="start">未返金の仮払金 7,000円</text></g></svg><figcaption>返却された3,000円だけが現金へ移り、まだ返っていない7,000円は残ります。</figcaption></figure><p>費用30,000円と現金3,000円を借方、仮払金33,000円を貸方に記録します。40,000−30,000−3,000＝7,000円です。費用と返金を合計しても元の40,000円に届かない部分が、未精算残高です。</p></div><div data-bb-lab-state="2" data-bb-lab-label="未使用額10,000円を全額返却" data-bb-lab-summary="仮払金は0円です。" hidden><figure id="bb2-temporary-visual-lab-state-2" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 285" width="540" height="427" role="img" aria-label="40,000円の所在" style="max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif" font-size="18"><text x="12" y="28" font-size="18" text-anchor="start">40,000円の所在</text><text x="12" y="57" font-size="18" text-anchor="start">全体 40,000円</text><rect x="20.000" y="86" width="240.000" height="32" fill="var(--teal)" opacity=".55" stroke="currentColor" /><rect x="20" y="139" width="15" height="15" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="43" y="153" font-size="17" text-anchor="start">確定した費用 30,000円</text><rect x="260.000" y="86" width="80.000" height="32" fill="var(--navy)" opacity=".55" stroke="currentColor" /><rect x="20" y="174" width="15" height="15" fill="var(--navy)" opacity=".55" stroke="currentColor" /><text x="43" y="188" font-size="17" text-anchor="start">返金された現金 10,000円</text><rect x="340.000" y="86" width="0.000" height="32" fill="var(--mint)" opacity=".55" stroke="currentColor" /><rect x="20" y="209" width="15" height="15" fill="var(--mint)" opacity=".55" stroke="currentColor" /><text x="43" y="223" font-size="17" text-anchor="start">未返金の仮払金 0円</text></g></svg><figcaption>費用と返金で全額の所在が確かめられ、仮払金をすべて取り崩せます。</figcaption></figure><p>費用30,000円、現金10,000円／仮払金40,000円です。最初の支出40,000円から返金10,000円を引いた現金の純減30,000円と、費用合計が一致します。</p></div><p data-bb-lab-status role="status" aria-atomic="true"></p><details class="bb-lab-static"><summary>全条件の比較を文章で読む</summary><p><strong>費用のみ確定・返金なし</strong>：旅費交通費など30,000円／仮払金30,000円とし、残高10,000円を残します。現金を増やす事実がないので、未使用額を計算しただけで返金済みにしてはいけません。</p><p><strong>現金3,000円を返却</strong>：費用30,000円と現金3,000円を借方、仮払金33,000円を貸方に記録します。40,000−30,000−3,000＝7,000円です。費用と返金を合計しても元の40,000円に届かない部分が、未精算残高です。</p><p><strong>未使用額10,000円を全額返却</strong>：費用30,000円、現金10,000円／仮払金40,000円です。最初の支出40,000円から返金10,000円を引いた現金の純減30,000円と、費用合計が一致します。</p></details></section>

<span id="worked-3"></span>
### 例題3：旅費と通信費を確定し、不足額を支払う

出張前に現金20,000円を概算で渡しました。帰社後、実際の旅費交通費21,500円と通信費1,000円が確定しました。会社は不足額を直ちに現金で支払います。会社が負担する正当な業務費用で、他の使途はありません。

確定した費用合計は21,500＋1,000＝22,500円です。先に渡した20,000円との差2,500円が追加支払額となります。精算仕訳は旅費交通費21,500円、通信費1,000円／仮払金20,000円、現金2,500円です。

借方合計22,500円と貸方合計22,500円を確かめます。仮払金の残高は0円、現金の支出合計は20,000＋2,500＝22,500円で、費用合計と一致します。通信費1,000円も出張中に支払っていますが、使途が通信なので旅費交通費へ一括せず、指定の費用科目に分けます。

差額2,500円を借方現金にすると、会社が返金を受けたことになってしまいます。「従業員へ追加で支払った」のか「従業員から返してもらった」のかを、仕訳の前に自店の現金が増える・減るという言葉で確認してください。

### 残額を返していない場合は仮払金が残る

概算30,000円を渡し、そのうち18,000円分の使途だけが旅費と判明し、残る12,000円は未精算という条件なら、旅費交通費18,000円／仮払金18,000円だけを記録します。未精算残高は12,000円です。現金返却の事実が書かれていないのに、現金12,000円を増やしてはいけません。

月末の仮払金残高には、未精算の内容が対応します。未精算という理由があれば残ります。ただし、残高の相手先、渡した日、未確定の内容を確認し、内容が判明したら振り替えます。仮勘定の残高と、その残高が必要な理由を一組として確認しましょう。

<section class="guided-lesson" id="bb2-temporary-first-use-practice" aria-labelledby="bb2-temporary-first-use-practice-title">
<h3 id="bb2-temporary-first-use-practice-title">旅費が判明した後に残る仮払金を求める</h3>
<p id="bb2-temporary-first-use-practice-prompt">仮払金19,000円のうち、旅費12,400円であったことが分かりました。この日はまだ余りの返金がありません。残る仮払金は何円ですか。</p>
<form data-guided-practice data-expected="6600" data-guided-hint="理由が分かった分と、まだ現金を受け取っていない分を分けます。" aria-labelledby="bb2-temporary-first-use-practice-title" aria-describedby="bb2-temporary-first-use-practice-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="bb2-temporary-first-use-practice-input">答え（円）</label>
<input id="bb2-temporary-first-use-practice-input" name="answer" type="text" inputmode="numeric" class="guided-number" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>19,000−12,400＝6,600円です。旅費に移した分だけ仮払金が減り、返金を受けるまでは残りを仮払金に置きます。</p>
</details>
</section>

## 自力演習：二つの仮勘定を別々に追う

月初仮払金は10,000円です。その全額が消耗品費だったと判明しました。当月新たに出張概算25,000円を現金で渡し、帰社後に旅費交通費22,000円と確定、残額3,000円を現金で受け取りました。一方、内容不明の入金18,000円は、まだ理由が分かっていません。

最初の振替は消耗品費10,000円／仮払金10,000円です。新しい概算は仮払金25,000円／現金25,000円、精算は旅費交通費22,000円、現金3,000円／仮払金25,000円となります。仮払金の月末残高は10,000−10,000＋25,000−25,000＝0円です。

理由不明の入金18,000円は現金または預金／仮受金18,000円として残ります。仮払金と仮受金は名前が似ていても、別の事実から生じた資産と負債です。両方を差し引いて一つの「仮残高」にまとめてはいけません。


### 追加演習：返金額と費用の内訳を同時に求める

従業員へ概算40,000円を現金で渡していました。精算資料で旅費交通費28,000円、通信費2,000円、消耗品費3,000円が確定し、未使用額は全額現金で返されました。この三つはいずれも店の業務費用で、消耗品は支払時に消耗品費として処理する方法です。

実際の費用合計は28,000＋2,000＋3,000＝33,000円、返金額は40,000−33,000＝7,000円です。精算仕訳は旅費交通費28,000円、通信費2,000円、消耗品費3,000円、現金7,000円／仮払金40,000円となります。借方は費用三つと現金に分かれますが、合計40,000円で貸方に一致します。

仮払金残高は0円です。今回戻った7,000円を費用から控除して26,000円とするのではありません。確定費用33,000円はすでに未使用分を除いた金額なので、返金を再度引くと二重控除になります。先の支出40,000円から返金7,000円を引いた現金純減額33,000円が、費用と一致することを別方向から検算します。

内訳が確認できるときは、すべてを旅費交通費へまとめません。出張中に使ったという共通点と、何のための費用かという勘定区分を分けます。理解度チェックでも、合計金額が合うだけでなく、各費用科目と現金の向きを説明できるか確認してください。


### 仮受金の一部だけが判明したとき

仮受金60,000円のうち40,000円が売掛金回収と分かり、20,000円は未確認であれば、仮受金40,000円／売掛金40,000円だけを振り替えます。内容未確認の20,000円は仮受金として残します。確認できた部分を手掛かりに、残りも同じ売掛金回収だと推定して取り崩してはいけません。

このときの預金増加は、最初の入金60,000円の一回だけです。判明済み40,000円と未確認20,000円を足すと元の入金60,000円に一致し、預金残高を変更せずに内容の区分だけが進みます。帳簿の仮受金残高が20,000円である理由を、未確認分という事実に結び付けて説明しましょう。


仮勘定の精算を終えたら、仮に授受した金額の全体が「確定した使途」「返却・追加支払い」「未精算残高」のいずれかに対応するかを確認します。残る仮払金5,000円があれば、その金額は誰が保有し、何の報告が未提出かを説明できる状態が必要です。残高があるという理由だけで費用に振り替えると、費用の使途や負担者が確認されないままになります。取引の確認と金額の検算を別々に行いましょう。


## 復習するときの確認点

最初に記録した現金・預金の移動、後から判明した使途、精算時に追加で動く現金を分けます。返却額の計算は[例題1](#worked-1)、新たな入金を伴わない振替は[例題2](#worked-2)、不足額と複数費用の処理は[例題3](#worked-3)で確認できます。

次は[立替金・預り金・給与支給](/qualifications/boki-beginner/bb2-custody/)です。使途が未確定の仮勘定と、負担者や返還先が分かっている立替金・預り金の違いを説明してから進みましょう。

<span id="textbook-temporary"></span>

## 領収書と返金日が異なる精算を記録する

出張前に従業員へ現金40,000円を概算で渡しました。月末に領収書を確認し、旅費交通費28,400円、通信費1,600円と確定しました。従業員は同日に残金のうち3,000円を返し、残額は翌月に現金で返すことになりました。未返金分は返金まで仮払金で追うものとします。

<figure id="bb2-temporary-aid-1"><svg viewBox="0 0 336 68" width="336" height="68" role="img" aria-label="概算渡し、使途確定、返金の順に処理する図" style="display:block;max-width:100%;height:auto"><g fill="currentColor" fill-opacity=".08" stroke="currentColor"><rect x="2" y="8" width="98" height="52" rx="7"/><rect x="119" y="8" width="98" height="52" rx="7"/><rect x="236" y="8" width="98" height="52" rx="7"/></g><g fill="currentColor" text-anchor="middle" font-size="13"><text x="51" y="39">概算渡し</text><text x="168" y="39">使途確定</text><text x="285" y="39">返金</text></g><path d="M102 34h14m-5-4 5 4-5 4m108-4h14m-5-4 5 4-5 4" stroke="currentColor" stroke-width="2" fill="none"/></svg><figcaption>精算の対象が分かる日と、残金が戻る日を読み分けます。</figcaption></figure>

### 証ひょうから仕訳へ

概算渡しでは借方 仮払金40,000円、貸方 現金40,000円です。月末の費用30,000円は領収書で裏づけが取れたので、借方を旅費交通費28,400円、通信費1,600円、現金3,000円とし、貸方 仮払金33,000円で取り崩します。40,000円全部を消すと、まだ返っていない7,000円の行方を帳簿で追えません。

### 帳簿で残高を検算する

金額の単位は円です。

| 時点 | 仮払金残高 | 費用累計 | 当日の返金 |
| --- | ---: | ---: | ---: |
| 概算を渡す | 40,000 | 0 | 0 |
| 使途確定・一部返金 | 7,000 | 30,000 | 3,000 |
| 翌月の残額返金 | 0 | 30,000 | 7,000 |

翌月に借方 現金7,000円、貸方 仮払金7,000円とします。費用は前月の領収書確認日に記帳済みです。仮払金40,000円が費用30,000円、返金3,000円、残額7,000円に分かれたと確認できます。

<span id="textbook-temporary-practice"></span>

### 条件を変えて解く

入金の方で、使途不明の普通預金28,000円のうち、18,000円が売掛金の回収と判明しました。残りは未確認です。預金と仮受金はどうなりますか。

<details><summary>解き方を確かめる</summary><p>最初に普通預金28,000円と仮受金28,000円を計上済みです。判明日に借方 仮受金18,000円、貸方 売掛金18,000円を記録し、仮受金10,000円が残ります。預金への振込は最初の日だけです。</p></details>

<span id="unit4-temporary-transfer"></span>

## 不明入金の一部が分かっても、未確認分を残す

銀行の明細で分かるのは、主にお金が動いた日と額です。請求書や担当者の確認によって初めてその理由が分かる場合があります。内容を確定した日に、新しい入出金があったかを確認します。入出金がなければ、預金を再び動かさず仮勘定を減らします。

### 例題：資料を処理した順に残高を求める

口座に94,000円が入り、入金時には理由が分かりませんでした。翌日に42,000円が以前の売掛金の回収、28,000円がまだ商品を渡していない注文の手付金と判明しました。残りは確認できていません。

| 時点 | 普通預金の増加 | 確定した額 | 仮受金残高 |
| --- | ---: | ---: | ---: |
| 入金日 | 94,000円 | 0円 | 94,000円 |
| 内容判明日 | 0円 | 70,000円 | 24,000円 |

最初は借方 普通預金94,000円、貸方 仮受金94,000円です。翌日は借方 仮受金70,000円、貸方 売掛金42,000円と前受金28,000円です。42,000円は回収した権利の減少、28,000円は引渡義務の増加です。未確定の24,000円を仮受金に残します。

<figure id="bb2-temporary-aid-2"><svg viewBox="0 0 340 144" width="340" height="144" role="img" aria-label="仮受金94,000円、24,000円、10,000円。内容が分かった額と返金した額だけ仮受金を減らし、未確定分を残します。" style="display:block;max-width:100%;height:auto"><g fill="currentColor"><text x="14" y="17" font-size="13">仮受金94,000円</text><text x="319" y="17" font-size="11" text-anchor="end">入金時</text><rect x="14" y="24" width="240.0" height="10" rx="2" fill-opacity="0.37" stroke="currentColor"/><text x="14" y="64" font-size="13">24,000円</text><text x="319" y="64" font-size="11" text-anchor="end">70,000円の内容が判明</text><rect x="14" y="71" width="61.3" height="10" rx="2" fill-opacity="0.24" stroke="currentColor"/><text x="14" y="111" font-size="13">10,000円</text><text x="319" y="111" font-size="11" text-anchor="end">誤送金14,000円を返金</text><rect x="14" y="118" width="25.5" height="10" rx="2" fill-opacity="0.12" stroke="currentColor"/></g></svg><figcaption>内容が分かった額と返金した額だけ仮受金を減らし、未確定分を残します。</figcaption></figure>

### 条件を読み直し、結果を予想する

その翌日、未確認分のうち14,000円が誤送金だと分かり、普通預金からその日のうちに返しました。仮受金のうちどこまで減らすか決めてください。

<details><summary>どの残高を直すか確かめる</summary><p>返金した14,000円だけを借方 仮受金、貸方 普通預金に記録します。残り10,000円の内容はまだ分かりません。口座への最初の入金94,000円から返金14,000円を引いた純増80,000円は、回収42,000円、手付金28,000円、未確認10,000円の合計と一致します。</p></details>

### 自力演習

出張の<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-4bcacf97bc">概算額</a>35,000円を従業員に現金で渡しました。帰着後、交通費26,500円と通信費2,300円の領収書を受け取り、残金のうち4,000円が現金で返りました。未返金分は後日返す取り決めです。精算の仕訳と仮払金残高を求めてください。

<details><summary>仕訳と検算を確かめる</summary><p>使途が確定した28,800円と返金4,000円、計32,800円の仮払金を減らします。借方は旅費交通費26,500円、通信費2,300円、現金4,000円。貸方は仮払金32,800円です。35,000−32,800＝2,200円を返金まで仮払金に残します。</p></details>

<span id="bb2-temporary-first-use-worked"></span>

## 判明した額が一部なら、残りを仮勘定に残す

明細で不明入金25,000円を見つけ、そのうち18,000円が売掛金の回収だったと確認しました。普通預金は入金日に既に増えています。判明日には仮受金を18,000円減らし、売掛金を同額減らします。残り7,000円は理由が分かるまで仮受金です。全額を売掛金と結び付けると、未確認の入金で別の債権を消すおそれがあります。



<span id="bb2-temporary-transfer-check"></span>

### 自力演習：全額が分かったのか、一部だけなのか

普通預金へ65,000円の入金があり、内容不明のため仮受金へ記録済みです。後日、36,000円が売掛金の回収、17,000円が未引渡し商品の内金と分かりました。残りは未確認です。判明日の仕訳と仮受金残高、判明日に増える預金額を答えてください。

<details><summary>解答と検算</summary>

判明した額は53,000円なので、仮受金53,000円／売掛金36,000円、前受金17,000円です。仮受金は65,000−53,000＝12,000円残り、判明日の預金増加は0円です。最初の入金65,000円が、回収36,000円・内金17,000円・未確認12,000円へ分かれた、と検算できます。

</details>

## 参照した公式範囲

[日本商工会議所「簿記初級 出題範囲・内容」](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30bokishokyu.pdf)の「2．期中取引の処理」と使用勘定科目を参照しています。確認日：2026年12月2日。説明、金額、会社名、設問は当サイトの独自教材で、公式問題の転載ではありません。2027年度以降の改定とは区別して学習してください。
