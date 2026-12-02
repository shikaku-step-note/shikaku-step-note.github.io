---
{
  "stableId": "bb2-cash",
  "qualification": "boki-beginner",
  "title": "現金・小切手・預金を区別して記録する",
  "description": "現金、他人振出小切手、当店振出小切手、普通預金、当座預金、定期預金を取引から区別します。預入れ・引出し・振込・小切手の決済を、一連の仕訳と残高で確かめます。",
  "order": 10,
  "minutes": 100,
  "sample": false,
  "updated": "2026-12-02",
  "unit": 2,
  "syllabus": [
    2
  ],
  "scopeLabel": "2026年度適用範囲・現金、当座預金、その他の預貯金",
  "subject": "basics",
  "objectives": [
    "現金と他人振出小切手を、預金や当店振出小切手と区別する",
    "現金・普通預金・当座預金・定期預金の振替を仕訳する",
    "複数の入出金から科目別残高を求め、二重計上を見付ける"
  ],
  "prerequisite": "仕訳と伝票を確認してください。資産の増加は借方、減少は貸方です。紙の小切手は2026年度の現行範囲として扱います。",
  "keywords": [
    "現金",
    "他人振出小切手",
    "当店振出小切手",
    "普通預金",
    "当座預金",
    "定期預金"
  ],
  "glossary": [
    {
      "term": "現金",
      "definition": "通貨や他人振出小切手などを記録する資産の勘定"
    },
    {
      "term": "普通預金",
      "definition": "普通預金口座の入出金と残高を記録する資産の勘定"
    },
    {
      "term": "当座預金",
      "definition": "当座預金口座への預入れや小切手振出し等による増減を記録する資産の勘定"
    },
    {
      "term": "定期預金",
      "definition": "一定期間を定めて預け入れた預金を記録する資産の勘定"
    },
    {
      "term": "他人振出小切手",
      "definition": "取引先など他者が振り出し、当店が受け取った小切手"
    },
    {
      "term": "当店振出小切手",
      "definition": "当店が銀行に支払いを指図して振り出した小切手"
    },
    {
      "term": "預入れ",
      "definition": "現金などを銀行口座へ入れ、預金として記録する取引"
    },
    {
      "term": "振込",
      "definition": "銀行口座から別の口座へ資金を移す決済方法"
    }
  ],
  "inlineGlossary": [
    {
      "id": "glossary-d2f3354cb6",
      "term": "他人振出小切手"
    },
    {
      "id": "glossary-ecf87fae64",
      "term": "当店振出小切手"
    },
    {
      "id": "glossary-c86d62a856",
      "term": "定期預金"
    },
    {
      "id": "glossary-3653c3cbe6",
      "term": "当座預金"
    },
    {
      "id": "glossary-c60e8be203",
      "term": "普通預金"
    }
  ]
}
---

現金勘定に記録するのは、店が手元に持つ紙幣・硬貨などです。お金を口座へ預けたときは、銀行に対して払い戻しを受けられる権利に形を変えるので、預金の勘定に記録します。どちらも店が持つ資産ですが、現金を預けただけでは売上も利益も増えません。同じ金額が現金から<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-c60e8be203">普通預金</a>へ移っています。

現行の試験範囲でいう小切手は、振出人が銀行に対し、示した金額の支払いを指図する書類です。取引先が振り出した小切手を受け取り、まだ預けていなければ現金として扱います。一方、店が自分の口座から払うため小切手を振り出した場合、減るのは<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-3653c3cbe6">当座預金</a>です。小切手という名前だけで科目を決めず、誰の口座から払うかを先に確かめます。

<span id="objective-1"></span>

## 現金として記録するものを確かめる

小切手は、振り出した人が銀行に支払いを委託するための証券です。この章の「振出し」は自店がその小切手を作って相手に渡すこと、「受取り」は他人が振り出した小切手を自店が受け取ることです。どちらも紙を扱いますが、自店の現金と当座預金のどちらが変わるかは、誰が振り出したかで区別します。

現金勘定には、紙幣や硬貨などの通貨に加え、受け取った<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-d2f3354cb6">他人振出小切手</a>などを記録します。たとえば得意先が振り出した小切手で売掛金を回収し、それを店で保管している場合、借方現金、貸方売掛金です。小切手を受け取る時点で当店の当座預金が増えるわけではありません。

当店が小切手を振り出して支払う場合は、当座預金が減少します。取引先へ渡す小切手に現金という勘定を使わない点が、他人振出小切手の受取りと異なります。問題で「同店振出」「当店振出」といった表現が出たら、誰の小切手かを読み直してください。

他人振出小切手を受け取り、ただちに普通預金または当座預金へ預け入れたと指定される場合は、受取りと預入れを一続きで捉えられます。受取り時に現金が増え、預入れ時に現金が減り預金が増えるため、まとめた仕訳では預金の増加として記録します。最終的に手元に残っているのか、預けたのかという条件が必要です。

| 状況 | 借方・貸方で使う資産の科目 | 読む条件 |
| --- | --- | --- |
| 他人振出小切手を受取り、手元で保管 | 現金が増加 | 振出人が取引先等である |
| 当店が小切手を振り出して支払い | 当座預金が減少 | 振出人が当店である |
| 他人振出小切手を受取り、直ちに普通預金へ預入れ | 普通預金が増加 | 受取りと預入れをまとめる条件 |
| 当座預金から現金を引出し店で保管 | 現金増加・当座預金減少 | 家計への持出しとは区別 |

「振り出す」は、銀行に支払いを指図する人が小切手を発行することです。小切手を受け取った店は、手元で保有している間は現金、銀行に預けると預金に記録します。一方、自店が小切手を発行して代金を払うときは、自店の口座から相手へ支払うよう銀行に指図しています。帳簿では、その支払原資である当座預金を減らします。

<figure id="bb2-cash-evidence-trace"><svg viewBox="0 0 354 193" width="354" height="193" role="img" aria-label="相手から8,400円の小切手を受け取る、現金が増え、売掛金が8,400円減る。。店でその小切手を保管する、保管しただけでは新しい取引は発生しない。。同じ小切手を普通預金へ預ける、現金が減って普通預金が増える。" style="display:block;width:100%;max-width:22.125rem;height:auto"><rect x="4" y="4" width="346" height="49" rx="6" fill="none" stroke="currentColor"/><text x="17" y="24" font-size="15" font-weight="600" fill="currentColor">相手から8,400円の小切手を受け取る</text><text x="17" y="43" font-size="14" fill="currentColor">現金が増え、売掛金が8,400円減る。</text><path d="M177 56v12m-5 -5 5 5 5 -5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="4" y="72" width="346" height="49" rx="6" fill="none" stroke="currentColor"/><text x="17" y="92" font-size="15" font-weight="600" fill="currentColor">店でその小切手を保管する</text><text x="17" y="111" font-size="14" fill="currentColor">保管しただけでは新しい取引は発生しない。</text><path d="M177 124v12m-5 -5 5 5 5 -5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="4" y="140" width="346" height="49" rx="6" fill="none" stroke="currentColor"/><text x="17" y="160" font-size="15" font-weight="600" fill="currentColor">同じ小切手を普通預金へ預ける</text><text x="17" y="179" font-size="14" fill="currentColor">現金が減って普通預金が増える。</text></svg><figcaption>現金に記録するのは小切手が手元にある間です。預入れは資産の内訳の移動なので、売掛金は再び動きません。</figcaption></figure>

<span id="worked-1"></span>

### 例題1：同じ小切手でも、振り出した側と受け取った側で科目が違う

得意先から売掛金32,000円を、同社振出しの小切手で回収して手元に保管しました。借方「現金32,000」、貸方「売掛金32,000」です。売掛金が現金へ変わっただけで、売上をもう一度発生させません。

続けて当店が買掛金18,000円の支払いに小切手を振り出しました。この取引は借方「買掛金18,000」、貸方「当座預金18,000」です。最初の回収で増えた現金32,000円を、この支払いで18,000円減らすわけではありません。違う勘定が動いています。

最初の32,000円の小切手を翌日普通預金へ預け入れた場合は、借方「普通預金32,000」、貸方「現金32,000」です。受取り、保管、預入れという順番を追えば、現金32,000円と普通預金32,000円の両方を残してしまう二重計上を防げます。

<span id="objective-2"></span>

## 預金の種類と振替の向きを区別する

普通預金、当座預金、<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-c86d62a856">定期預金</a>は、いずれも資産です。銀行という相手が共通でも、口座の種類を同じ勘定へまとめてしまうと、どこにいくらあるか分からなくなります。問題に示された口座名をそのまま確かめて使います。

現金を普通預金へ預け入れれば、借方普通預金、貸方現金です。普通預金から現金を引き出せば、その逆になります。普通預金から定期預金へ移す場合は、借方定期預金、貸方普通預金です。資産同士の入替えなので、この振替だけで収益や費用は発生しません。

普通預金から振込手数料を払う場合は、預金の減少とは別に、支払手数料という費用が生じます。「銀行口座を使った取引は全部資産間の入替え」ということにはなりません。振替本体と、手数料など別の内容が付いていないかを読みます。

<figure id="bb2-cash-teaching-object" data-bb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 278" width="720" height="556" role="img" aria-label="他人振出しの小切手。金額　10,000円。振出人：相手店。当店が売掛代金として受取。直ちに換金できる条件。換金不可の見本" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><path d="M26 10h276l30 30v223H26Z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><path d="M302 10v30h30" fill="none" stroke="currentColor"/><text x="43" y="42" font-size="18" text-anchor="start" font-weight="700">他人振出しの小切手</text><text x="44" y="79" font-size="17" text-anchor="start">金額　10,000円</text><text x="44" y="118" font-size="17" text-anchor="start">振出人：相手店</text><text x="44" y="157" font-size="17" text-anchor="start">当店が売掛代金として受取</text><text x="44" y="196" font-size="17" text-anchor="start">直ちに換金できる条件</text><g transform="translate(221 244) rotate(-12)"><rect x="-28" y="-24" width="112" height="34" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="28" y="0" font-size="17" text-anchor="middle">換金不可の見本</text></g></g></svg><figcaption>条件を比べる練習の最初の状態に対応します。2026年度の現行範囲の設例で、他人振出しの小切手を現金として受け取る場面です。学習に必要な項目だけを描き、実物の券面や取扱規則は再現していません。</figcaption></figure>

<section class="bb-visual-lab" id="bb2-cash-visual-lab" data-bb-lab aria-labelledby="bb2-cash-visual-lab-heading"><h3 id="bb2-cash-visual-lab-heading">小切手の持ち方で、現金と当座預金を分ける</h3><p>2026年度の現行範囲の例です。開始時点の現金30,000円、当座預金50,000円から、それぞれ独立した10,000円の取引を比較します。</p><fieldset data-bb-lab-controls hidden><legend>条件を比べる</legend><label for="bb2-cash-visual-case-receive"><input type="radio" name="bb2-cash-visual-case" id="bb2-cash-visual-case-receive" value="receive" data-bb-lab-choice checked>他店の小切手を受取</label><label for="bb2-cash-visual-case-deposit"><input type="radio" name="bb2-cash-visual-case" id="bb2-cash-visual-case-deposit" value="deposit" data-bb-lab-choice>現金を当座預金へ預入</label><label for="bb2-cash-visual-case-issue"><input type="radio" name="bb2-cash-visual-case" id="bb2-cash-visual-case-issue" value="issue" data-bb-lab-choice>自店の小切手で支払</label></fieldset><div data-bb-lab-state="receive" data-bb-lab-label="他店の小切手を受取" data-bb-lab-summary="直ちに換金できる他人振出しの小切手を、売掛金回収として受け取った条件です。現金が10,000円増え、売掛金は同額減ります。"><figure id="bb2-cash-visual-state-receive" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 236" width="720" height="472" role="img" aria-label="受取後の資産の内訳。現金40000円、当座預金50000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">受取後の資産の内訳</text><text x="15" y="55" font-size="17" text-anchor="start">現金</text><text x="343" y="55" font-size="17" text-anchor="end">40,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="218.67" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">当座預金</text><text x="343" y="133" font-size="17" text-anchor="end">50,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="273.33" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="228" font-size="15" text-anchor="start">0円</text><text x="344" y="228" font-size="15" text-anchor="end">上限 60,000円</text></g></svg><figcaption>他店の小切手を受取</figcaption></figure><p>直ちに換金できる他人振出しの小切手を、売掛金回収として受け取った条件です。現金が10,000円増え、売掛金は同額減ります。</p></div><div data-bb-lab-state="deposit" data-bb-lab-label="現金を当座預金へ預入" data-bb-lab-summary="預けた10,000円は店頭の現金から当座預金へ移ります。資産全体が10,000円増えたわけではありません。" hidden><figure id="bb2-cash-visual-state-deposit" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 236" width="720" height="472" role="img" aria-label="預入後の資産の内訳。現金20000円、当座預金60000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">預入後の資産の内訳</text><text x="15" y="55" font-size="17" text-anchor="start">現金</text><text x="343" y="55" font-size="17" text-anchor="end">20,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="109.33" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">当座預金</text><text x="343" y="133" font-size="17" text-anchor="end">60,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="328.00" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="228" font-size="15" text-anchor="start">0円</text><text x="344" y="228" font-size="15" text-anchor="end">上限 60,000円</text></g></svg><figcaption>現金を当座預金へ預入</figcaption></figure><p>預けた10,000円は店頭の現金から当座預金へ移ります。資産全体が10,000円増えたわけではありません。</p></div><div data-bb-lab-state="issue" data-bb-lab-label="自店の小切手で支払" data-bb-lab-summary="買掛金の支払いとして自店が小切手を振り出した条件です。当座預金を減らし、現金勘定は動かしません。" hidden><figure id="bb2-cash-visual-state-issue" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 236" width="720" height="472" role="img" aria-label="振出し後の資産の内訳。現金30000円、当座預金40000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">振出し後の資産の内訳</text><text x="15" y="55" font-size="17" text-anchor="start">現金</text><text x="343" y="55" font-size="17" text-anchor="end">30,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="164.00" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">当座預金</text><text x="343" y="133" font-size="17" text-anchor="end">40,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="218.67" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="228" font-size="15" text-anchor="start">0円</text><text x="344" y="228" font-size="15" text-anchor="end">上限 60,000円</text></g></svg><figcaption>自店の小切手で支払</figcaption></figure><p>買掛金の支払いとして自店が小切手を振り出した条件です。当座預金を減らし、現金勘定は動かしません。</p></div><p data-bb-lab-status role="status"></p><details class="bb-lab-static"><summary>条件ごとの結果を読む</summary><dl><dt>他店の小切手を受取</dt><dd>直ちに換金できる他人振出しの小切手を、売掛金回収として受け取った条件です。現金が10,000円増え、売掛金は同額減ります。</dd><dt>現金を当座預金へ預入</dt><dd>預けた10,000円は店頭の現金から当座預金へ移ります。資産全体が10,000円増えたわけではありません。</dd><dt>自店の小切手で支払</dt><dd>買掛金の支払いとして自店が小切手を振り出した条件です。当座預金を減らし、現金勘定は動かしません。</dd></dl></details></section>

<span id="worked-2"></span>

### 例題2：現金、普通預金、定期預金を順に移す

現金100,000円、普通預金200,000円、定期預金0円から始めます。①現金40,000円を普通預金へ預入れ、②普通預金から現金15,000円を引出し、③普通預金から定期預金へ120,000円を振り替えました。利息や手数料はありません。

| 取引 | 借方 | 貸方 |
| --- | --- | --- |
| ①預入れ | 普通預金40,000 | 現金40,000 |
| ②引出し | 現金15,000 | 普通預金15,000 |
| ③定期預金への振替 | 定期預金120,000 | 普通預金120,000 |

現金は100,000−40,000＋15,000＝75,000円です。普通預金は200,000＋40,000−15,000−120,000＝105,000円、定期預金は120,000円です。三つの合計は300,000円で、当初の現金と普通預金の合計に一致します。

普通預金の出金135,000円を全部費用とすると、預金が別の資産へ移った意味を見失います。反対に、手数料を含む取引なのに全額を他の預金へ移したとすると、費用を記録し損ねます。取引の一つひとつを仕訳へ分けてから合計することが基本です。

ここで追加条件として、定期預金への振替時に普通預金から手数料220円が引き落とされたとします。借方は定期預金120,000円と支払手数料220円、貸方は普通預金120,220円です。普通預金残高は104,780円、資産合計は299,780円となり、手数料220円分だけ減ります。

<span id="objective-3"></span>

## 勘定ごとに入出金を並べ、残高を求める

複数の現金・預金の取引が出てきたら、科目別の増加と減少を分けて集計します。現金の入金へ普通預金の入金まで加えたり、小切手の支払額を現金と当座預金の両方から引いたりしないようにします。口座ごとの表を作ると、どの数字を使ったかが分かります。

残高を求める基本式は、月初残高＋当月増加−当月減少です。当月の純増加額だけを尋ねられたときは、当月増加−当月減少です。月初残高を足すかどうかで答えが違うため、問題の言葉を確認してください。

<span id="worked-3"></span>

### 例題3：小切手と振込を含む残高を照合する

月初現金は60,000円、当座預金は160,000円、普通預金は90,000円です。当月の取引は次の五つだけです。①他人振出小切手20,000円で売掛金を回収し手元保管、②<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-ecf87fae64">当店振出小切手</a>45,000円で買掛金を支払、③現金30,000円を普通預金へ預入れ、④普通預金から通信費6,000円を支払、⑤手元の①の小切手20,000円を当座預金へ預入れました。

現金は60,000＋20,000−30,000−20,000＝30,000円です。当座預金は160,000−45,000＋20,000＝135,000円、普通預金は90,000＋30,000−6,000＝114,000円です。三科目の合計は279,000円となります。

当初合計310,000円から見ても確認できます。売掛金回収により現金・預金の合計が20,000円増え、買掛金の支払いで45,000円、通信費の支払いで6,000円減ります。預入れ同士は合計を変えないため、310,000＋20,000−45,000−6,000＝279,000円です。

現金・預金が31,000円減ったからといって、損失31,000円が生じたわけではありません。売掛金回収と買掛金支払いは、既存の資産・負債の決済です。この五取引で新たに発生した費用は通信費6,000円で、収益はありません。現金・預金の残高を求める問いと、損益を求める問いを分けましょう。

## 帳簿と預金明細の役割を区別して照合する

普通預金の帳簿と銀行の明細を照合するときは、同じ取引の日付・相手・金額を対応させます。明細に当店負担の手数料330円があり、帳簿へ未記録だった場合、この例の条件では借方支払手数料330円、貸方普通預金330円を記録します。差額があるから無条件に費用へ振り替えるのではなく、何の引落しだったかを資料で確かめます。

当座預金で小切手を振り出した場合は、当店の記録と相手が銀行へ呈示する時点が異なる場合があります。そのため、明細と帳簿に差が見つかったという事実だけで、同じ小切手の支払いを二回記録しないようにします。ここでは上位級の銀行勘定調整表の手続を網羅せず、まず振出済みの仕訳と明細の関係を確認する姿勢を学びます。

現金でも帳簿残高と実際の手元金額は別々に調べます。合わないときは計算、預入れの記録、小切手の保管状況、二重計上などを順に確認します。原因を確認せず売上や資本金を増減させると、財産の内訳だけでなく損益まで誤ります。現金過不足などの上位級の処理を初級の必須範囲へ広げず、このレッスンでは資料に指定された取引を正しく記録することに集中します。

振込明細には支払先と口座が示されます。店主個人の家計へ送金したのか、商品代金を取引先へ払ったのかによって相手勘定が違うため、出金額だけで科目を決めないようにします。

<span id="bb2-cash-first-use-worked"></span>

## 現金を預ける日は、もう一度受け取った日ではない

掛代金8,400円を取引先の振出小切手で回収した日には、現金が8,400円増え、売掛金が同額減ります。翌日にその小切手を普通預金に預け入れたら、普通預金が増え、現金が減ります。初日で売掛金はなくなっているので、翌日にもう一度減らすと回収額が二重になります。月末が初日と翌日の間なら、まだ普通預金には入っていません。

<section class="guided-lesson" id="bb2-cash-first-use-practice" aria-labelledby="bb2-cash-first-use-practice-title">
<h3 id="bb2-cash-first-use-practice-title">途中で確認　手元の小切手を含む現金残高を求める</h3>
<p id="bb2-cash-first-use-practice-prompt">手元現金が19,000円ある店が、取引先の小切手7,800円を受け取りました。手元の紙幣・硬貨から5,000円を普通預金へ預け、小切手は保管しています。現金残高は何円ですか。</p>
<form data-guided-practice data-expected="21800" data-guided-hint="どの金額を預け、どの金額がまだ手元にあるか確かめます。" aria-labelledby="bb2-cash-first-use-practice-title" aria-describedby="bb2-cash-first-use-practice-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="bb2-cash-first-use-practice-input">答え（円）</label>
<input id="bb2-cash-first-use-practice-input" name="answer" type="text" inputmode="numeric" class="guided-number" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>19,000＋7,800−5,000＝21,800円です。受け取った小切手は現金に含まれ、口座へ移した5,000円は現金残高から外します。</p>
</details>
</section>

## 独立練習

1. 他人振出小切手27,000円を受け取り、売掛金を回収してそのまま保管しました。仕訳を書きます。
2. 当店振出小切手で備品50,000円を購入しました。資産として計上する条件で、借方・貸方を答えます。
3. 普通預金80,000円から定期預金へ30,000円を振り替え、別途普通預金から支払手数料110円を払いました。二科目の預金残高と費用を求めます。
4. 月初現金38,000円、当月入金64,000円、当月出金59,000円です。月末現金と純増加額を答えます。

## 解答と条件の確認

1は現金27,000／売掛金27,000です。2は備品50,000／当座預金50,000です。3は普通預金49,890円、定期預金30,000円、費用110円です。預金合計79,890円が当初80,000円より110円減ったことを確認します。4は月末43,000円、純増加5,000円です。

小切手の問題では振出人と預入れの有無、預金の問題では口座種類と手数料、残高の問題では月初繰越の扱いを読みます。実務で使う電子マネーなどを、名称が似ているという理由だけで現金勘定に含める判断はしません。クレジット売掛金等は別のレッスンで、問題の指定に沿って扱います。

<span id="textbook-cash-reconcile"></span>

## 小切手がどこにあるかを追って、現金と預金を照合する

2026年度の現行範囲で紙の小切手を扱うときは、振出人と現在の処理を確認します。他人が振り出した小切手を受け取った時点では、店が持つ現金として扱います。それを店の口座へ預ければ現金から預金へ移ります。当店が振り出して代金を支払う小切手は、店の当座預金の減少です。三つの出来事を同じ「小切手の出入り」としてまとめると、科目を取り違えます。

### 例題：受取り、預入れ、振出しを別々に記録する

月初の現金は70,000円、当座預金90,000円、普通預金40,000円です。4日に得意先の売掛金22,000円を他人振出小切手で回収し、6日にこの小切手を当座預金へ預けました。8日には買掛金30,000円を当店振出小切手で払い、11日に普通預金から現金10,000円を引き出しました。

| 取引後 | 現金 | 当座預金 | 普通預金 | 三科目の合計 |
| --- | ---: | ---: | ---: | ---: |
| 月初 | 70,000 | 90,000 | 40,000 | 200,000 |
| 4日：回収 | 92,000 | 90,000 | 40,000 | 222,000 |
| 6日：預入れ | 70,000 | 112,000 | 40,000 | 222,000 |
| 8日：支払い | 70,000 | 82,000 | 40,000 | 192,000 |
| 11日：引出し | 80,000 | 82,000 | 30,000 | 192,000 |

<figure id="bb2-cash-aid-1"><svg viewBox="0 0 344 175" width="344" height="175" role="img" aria-label="他人振出小切手は受取時に現金、預入れ時に現金を当座預金へ移す。当店振出小切手で支払うと当座預金が減る。" style="display:block;width:100%;max-width:34rem;height:auto"><g font-size="15"><rect x="10" y="6" width="324" height="42" rx="3" fill="#e4f3f0"/><text x="22" y="23" fill="#143750" font-weight="700">4日　他人振出小切手を受け取る</text><text x="22" y="40" fill="#143750" font-size="12">売掛金22,000円が現金へ</text><path d="M172 49v17m-5-5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="69" width="324" height="42" rx="3" fill="#e4f3f0"/><text x="22" y="86" fill="#143750" font-weight="700">6日　受け取った小切手を預ける</text><text x="22" y="103" fill="#143750" font-size="12">現金22,000円が当座預金へ</text><path d="M172 112v17m-5-5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="132" width="324" height="42" rx="3" fill="#e4f3f0"/><text x="22" y="149" fill="#143750" font-weight="700">8日　当店振出小切手で支払う</text><text x="22" y="166" fill="#143750" font-size="12">当座預金30,000円で買掛金を決済</text></g></svg><figcaption>同じ小切手の受取りと預入れを二度の売掛金回収として数えると、金額が重複します。22,000円が移る経路をたどります。</figcaption></figure>

4日の借方は現金22,000円、貸方は売掛金22,000円です。6日は借方が当座預金、貸方が現金で、売掛金は動きません。8日の借方は買掛金30,000円、貸方は当座預金30,000円です。11日は現金が増える分だけ普通預金が減ります。合計は200,000＋回収22,000−支払30,000＝192,000円と、口座別の計算を使わずに照合できます。

### 例題：合計が合っても預入れ漏れは見付かるか

6日の預入れだけを記録し忘れると、最終残高は現金102,000円、当座預金60,000円、普通預金30,000円になります。合計は192,000円のままです。預入れは二つの資産の振替なので、合計だけでは漏れを発見できません。小切手が手元にあるか、預入れ控えがあるかを確認し、現金と当座預金の科目ごとに記録を突き合わせます。

<details><summary>練習：回収と振替をそれぞれ合計に反映する</summary><p>月初は現金18,000円、当座預金50,000円、普通預金80,000円です。売掛金12,000円を他人振出小切手で受け取り、その日のうちに普通預金へ預けました。次に当店振出小切手で買掛金9,000円を支払いました。三科目の残高を求めてください。</p><p>受取直後の現金は30,000円。預入れで現金は18,000円に戻り、普通預金は92,000円です。当座預金は50,000−9,000＝41,000円。合計151,000円は、月初148,000円に回収12,000円を足し、支払9,000円を引いた額と一致します。</p></details>

<span id="unit2-cash-month-boundary"></span>

## 応用：小切手を月末に持っていると、翌月の預金にどうつながる？

月末の残高を求める問題では、同じ小切手でも、受け取った日と預け入れた日が別の月に分かれることがあります。仕訳を作る前に「誰が振り出したか」「この日までに預けたか」「どの口座で決済したか」を読みます。銀行明細に数字が載った日だけを追うと、手元で保管している期間を見落とします。

月初の現金は28,000円、普通預金は70,000円、当座預金は48,000円です。29日に得意先の売掛金18,000円を同店振出小切手で回収し、翌月2日に普通預金へ預けます。30日に当店振出小切手12,000円で買掛金を支払い、月末に普通預金から定期預金へ20,000円を振り替えました。定期預金の月初残高は0円。手数料はありません。

| 記録日 | 借方 | 貸方 | 残高を動かす理由 |
| --- | --- | --- | --- |
| 29日 | 現金18,000 | 売掛金18,000 | 他人振出小切手を手元で受け取り、債権を回収 |
| 30日 | 買掛金12,000 | 当座預金12,000 | 当店振出小切手を渡して債務を決済 |
| 月末 | 定期預金20,000 | 普通預金20,000 | 同じ店の口座間で資金を移動 |
| 翌月2日 | 普通預金18,000 | 現金18,000 | 手元の小切手を銀行口座へ移動 |

<figure id="bb2-cash-aid-2"><svg viewBox="0 0 342 118" width="342" height="118" role="img" aria-label="回収した小切手18,000円は29日から当月末まで現金勘定にあり、翌月2日に普通預金へ移る。" style="display:block;width:100%;max-width:34rem;height:auto"><g fill="none" stroke="currentColor"><rect x="5" y="6" width="332" height="36" rx="4"/><path d="M171 43v20m-5-5 5 5 5-5"/><rect x="5" y="65" width="332" height="44" rx="4"/></g><g fill="currentColor" text-anchor="middle" font-size="14"><text x="171" y="29">当月末：小切手18,000円は現金に含む</text><text x="171" y="85">翌月2日：普通預金へ18,000円</text><text x="171" y="103">その分を現金から減らす</text></g></svg><figcaption>月末で帳簿を区切ります。当月と翌月を合計した結果が同じでも、各月の科目別残高は違います。</figcaption></figure>

当月末の現金は46,000円、普通預金は50,000円、当座預金は36,000円、定期預金は20,000円です。合計は152,000円。月初合計146,000円から、店の外との受払いで18,000円増え、12,000円減りました。口座間の振替20,000円は資金の置き場を変えるだけです。

<details><summary>予測して答え合わせ：預入れが当月29日だったら？</summary><p>振込先や支払いは同じです。小切手だけを受取り当日に預けた場合の当月末の現金・普通預金を紙に書き、4科目の合計がどうなるか予想してください。</p><p>現金は46,000−18,000＝28,000円。普通預金は50,000＋18,000＝68,000円です。当座と定期は同じで、合計は152,000円のまま。合計だけをチェックすると、18,000円を違う月に預け入れた誤りを見逃します。小切手の保管記録と受入明細の日付を突き合わせます。</p></details>

### 自分で解く：記帳漏れと処理日のずれを区別する

月初の現金19,000円、普通預金42,000円。27日に他人振出小切手9,000円を売掛金の回収で受け取り、30日に普通預金へ預けました。記録係が30日の預入れを翌月に記録した場合、当月末の正しい残高と帳簿の残高はどう違うでしょうか。

<details><summary>現金と預金を別々に照合する</summary><p>正しくは現金19,000＋9,000−9,000＝19,000円、普通預金42,000＋9,000＝51,000円です。誤った当月帳簿は現金28,000円、普通預金42,000円。どちらも合計70,000円です。30日付の預入れ資料を確認し、当月に普通預金9,000／現金9,000を記録します。翌月に記録した同じ預入れを確認し、二重計上を防ぎます。</p></details>

## 出典・適用範囲

[簿記初級の現行出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30bokishokyu.pdf)の現金預金と使用勘定を参照。2026年11月14日確認。紙の小切手は2027年3月31日までの現行範囲で学びます。[2027年度の確定版改定説明書](https://www.kentei.ne.jp/wp/wp-content/uploads/2014/10/2027_kaitei_shushi_fixed.pdf#page=8)では、紙の小切手と手形に関する出題を削除します。当座預金は[2027年度の出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2014/10/2027shokyu_fixed.pdf)にも記載されています。記載した例題は独自作成です。
