---
{
  "stableId": "bb2-electronic-records",
  "qualification": "boki-beginner",
  "title": "電子記録の読取り：発生記録から決済まで",
  "description": "電子記録債権・電子記録債務の成立と入出金を分け、複数の請求・期日を追います。資料の状態、振替、元帳残高を図と例題で確かめます。",
  "order": 23,
  "minutes": 110,
  "sample": false,
  "updated": "2026-12-02",
  "unit": 4,
  "syllabus": [
    1,
    2,
    3
  ],
  "scopeLabel": "2026年度の公式出題範囲を参照した独自教材（2027年3月31日までの適用範囲）",
  "subject": "basics",
  "objectives": [
    "電子記録の成立と口座の決済を異なる事実として読む",
    "複数の発生記録から決済済みの対象を特定し残高を求める",
    "債権と債務の振替・新しい売買・実際の入出金を分けて検算する"
  ],
  "prerequisite": "売掛金・買掛金と、手形・電子記録債権債務の基本仕訳を学んでから進みます。",
  "keywords": [
    "簿記初級",
    "電子記録債権",
    "電子記録債務",
    "発生記録",
    "決済",
    "売掛金"
  ],
  "glossary": [
    {
      "term": "電子記録債権",
      "definition": "電子債権記録機関の記録原簿に発生記録をすることで生じる金銭債権を記録する資産の勘定。"
    },
    {
      "term": "電子記録債務",
      "definition": "電子記録によって管理される金銭の支払義務を記録する負債の勘定。"
    },
    {
      "term": "振替",
      "definition": "ある勘定に記録した額を、取引の内容に従って別の勘定へ移す処理。"
    },
    {
      "term": "発生記録",
      "definition": "電子記録による債権・債務の発生に関する記録。この教材では、記録が行われ切替えが成立した事実を明示する。"
    },
    {
      "term": "決済",
      "definition": "代金の受払いなどにより、対象の債権・債務を解消すること。"
    },
    {
      "term": "支払期日",
      "definition": "代金を支払うと定めた日。予定日だけでなく、実際の決済があったかも資料から確認する。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "bb2-electronic-records-term-1",
      "term": "電子記録債権",
      "definition": "電子債権記録機関の記録原簿に発生記録をすることで生じる金銭債権を記録する資産の勘定。"
    },
    {
      "id": "bb2-electronic-records-term-2",
      "term": "電子記録債務",
      "definition": "電子記録によって管理される金銭の支払義務を記録する負債の勘定。"
    },
    {
      "id": "bb2-electronic-records-term-3",
      "term": "振替",
      "definition": "ある勘定に記録した額を、取引の内容に従って別の勘定へ移す処理。"
    },
    {
      "id": "bb2-electronic-records-term-4",
      "term": "発生記録",
      "definition": "電子記録による債権・債務の発生に関する記録。この教材では、記録が行われ切替えが成立した事実を明示する。"
    },
    {
      "id": "bb2-electronic-records-term-5",
      "term": "決済",
      "definition": "代金の受払いなどにより、対象の債権・債務を解消すること。"
    },
    {
      "id": "bb2-electronic-records-term-6",
      "term": "支払期日",
      "definition": "代金を支払うと定めた日。予定日だけでなく、実際の決済があったかも資料から確認する。"
    }
  ]
}
---
## 電子記録の成立と代金の決済は、別の事実を表す

<a class="lesson-term" data-lesson-term href="#lesson-term-bb2-electronic-records-term-1">電子記録債権</a>は、電子債権記録機関の記録原簿に発生記録をすることで生じる金銭債権です。電子債権記録機関は、こうした債権の記録を行う機関で、記録原簿は権利の内容などを記録する台帳に当たります。新しく債権を生じさせるため、この記録原簿へ必要な内容を記録することを発生記録といいます。自店の売掛金を表計算ソフトに入力するだけで、電子記録債権へ変わるわけではありません。簿記では、この仕組みで生じた受取権利を、資産の電子記録債権勘定へ記録します。支払う側では、対応する義務を電子記録債務という負債に記録します。この章では、商品代金の売掛金・買掛金を電子記録へ切り替えた場合について、発生記録が行われた事実と、後日口座で決済された事実を分けて学びます。

商品を掛けで販売した場合、その未回収代金を売掛金に記録しています。受取方法を電子記録へ変更するときは、元の売掛金を減らし、新しい電子記録債権を増やします。どちらも、まだ受け取っていない代金の権利です。受取方法の変更だけでは預金は増えず、商品を再び売ったことにもなりません。

このように、ある勘定の額を別の勘定へ移す処理を<a class="lesson-term" data-lesson-term href="#lesson-term-bb2-electronic-records-term-3">振替</a>といいます。電子記録に関係する資料でも、「これから手続きをする予定」「<a class="lesson-term" data-lesson-term href="#lesson-term-bb2-electronic-records-term-4">発生記録</a>が行われた」「代金が入出金された」では、読み取れる事実が違います。以下では、発生記録が行われ、既存の掛代金からの切替えが成立したかを、問題文に明示します。実際のサービスの画面操作や法的な成立要件を、この学習用資料から推測する必要はありません。

前提は、[売掛金・買掛金](/qualifications/boki-beginner/bb2-receivables/)と、[手形・電子記録の基本](/qualifications/boki-beginner/bb2-bills/)です。2026年度の公式範囲にある電子記録債権・<a class="lesson-term" data-lesson-term href="#lesson-term-bb2-electronic-records-term-2">電子記録債務</a>を扱い、譲渡、割引、支払不能、手数料、消費税は加えません。資料の様式・番号・金額は独自に作成しています。

<span id="objective-1"></span>

<span id="electronic-reading-method"></span>

## 通知を読むときは、対象・状態・金額・日付をそろえる

まず、その資料がどの掛代金を対象としているかを確認します。同じ相手に売掛金が二件ある場合、片方だけを電子記録へ切り替えることがあります。取引先名に加え、元の請求番号と対象金額を照合すれば、切り替えた額を二度減らしたり、別の請求を消したりする誤りを防げます。

次に、資料が示す状態を確認します。この教材で「予定のみ、発生記録は未了」とあれば、まだ切替済みとして記録しません。「発生記録済み、切替成立」とあれば、その成立した金額を売掛金から電子記録債権へ振り替えます。どちらも、代金が実際に入ったと確認した資料ではありません。

<a class="lesson-term" data-lesson-term href="#lesson-term-bb2-electronic-records-term-6">支払期日</a>は、代金を支払うと定めた日です。その日が来たら、通知の予定額をそのまま入金額とせず、問題で与えられた口座の入金記録や<a class="lesson-term" data-lesson-term href="#lesson-term-bb2-electronic-records-term-5">決済</a>完了の資料を確かめます。支払う側も、予定日が来たことと、預金から実際に引き落とされたことを分けます。ここで扱う例題では、期日に予定額の全額が正常に決済されたかどうかを明示します。

最後に、元の勘定と移した先を一組で検算します。切替前の売掛金が80,000円で、50,000円を電子記録債権へ移したなら、売掛金30,000円と電子記録債権50,000円で合計80,000円です。入金前に合計が増えたなら、売掛金を減らし忘れた可能性があります。入金前に合計が減ったなら、振替を回収と取り違えた可能性があります。

<span id="worked-1"></span>

<span id="electronic-worked-1"></span>

## 例題1：一部を切り替え、残りを別の日に回収する

得意先Mへの売掛金80,000円があります。6日に、そのうち50,000円を電子記録債権へ切り替える発生記録が行われ、切替えが成立しました。18日に残りの掛代金30,000円が普通預金へ入金され、翌月10日に電子記録債権50,000円が全額、普通預金へ入金されました。新しい販売はありません。

6日は、電子記録債権50,000円／売掛金50,000円です。元の売掛金から50,000円分を移すので、売掛金は30,000円になります。この日に入金があったとは書かれていないため、普通預金を増やしません。

18日は、普通預金30,000円／売掛金30,000円です。売掛金は0円ですが、電子記録債権50,000円はまだ残ります。掛代金の元帳が0円になったことだけで、取引先から全額回収したと判断しないようにします。翌月10日は、普通預金50,000円／電子記録債権50,000円。ここで初めて、二つの債権がともに0円になります。

最初の80,000円に対し、18日までの入金は30,000円、未回収は50,000円です。翌月の入金を含めれば80,000円をすべて受け取っています。切替額50,000円は入金合計へ含めません。含めると、実際には80,000円しか受け取っていないのに、130,000円の回収と数えてしまいます。


<figure id="bb2-electronic-records-status-note" data-bb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 345" width="540" height="517" role="img" aria-label="電子記録の確認票　E-06" style="max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif" font-size="18"><path d="M22 10 H308 L338 40 V333 H22 Z M308 10 V40 H338" fill="var(--surface)" stroke="currentColor" stroke-width="1.5" /><text x="38" y="48" font-size="20" text-anchor="start">電子記録の確認票　E-06</text><text x="38" y="76" font-size="15" text-anchor="start">学習用の架空資料</text><text x="38" y="112" font-size="16" text-anchor="start">もとの請求番号</text><text x="320" y="134" font-size="18" text-anchor="end">M-18</text><text x="38" y="159" font-size="16" text-anchor="start">切替対象の額</text><text x="320" y="181" font-size="18" text-anchor="end">50,000円</text><text x="38" y="206" font-size="16" text-anchor="start">確認した状態</text><text x="320" y="228" font-size="18" text-anchor="end">発生記録済み・切替成立</text><text x="38" y="253" font-size="16" text-anchor="start">決済予定日</text><text x="320" y="275" font-size="18" text-anchor="end">翌月10日</text><text x="38" y="300" font-size="16" text-anchor="start">この日の入金</text><text x="320" y="322" font-size="18" text-anchor="end">なし</text></g></svg><figcaption>実際のサービスの帳票ではなく、仕訳に必要な事実を読み取るための学習用様式です。「決済予定日」の記載は、この日の入金を意味しません。</figcaption></figure>

<section class="bb-visual-lab" id="bb2-electronic-records-visual-lab" data-bb-lab aria-labelledby="bb2-electronic-records-visual-lab-title"><h3 id="bb2-electronic-records-visual-lab-title">記録の成立から入金まで、権利の置き場所を追う</h3><p>売掛金80,000円のうち50,000円を電子記録へ切り替える取引です。先に、各段階で普通預金が増えるかを予想してください。掛けの残り30,000円は、この比較では未回収のままとします。</p><div data-bb-lab-controls hidden><fieldset><legend>比較する条件</legend><label for="bb2-electronic-records-visual-lab-choice-0"><input type="radio" name="bb2-electronic-records-visual-lab-case" id="bb2-electronic-records-visual-lab-choice-0" value="0" data-bb-lab-choice checked /> 予定のみ・切替は未成立</label><label for="bb2-electronic-records-visual-lab-choice-1"><input type="radio" name="bb2-electronic-records-visual-lab-case" id="bb2-electronic-records-visual-lab-choice-1" value="1" data-bb-lab-choice /> 50,000円の発生記録が成立</label><label for="bb2-electronic-records-visual-lab-choice-2"><input type="radio" name="bb2-electronic-records-visual-lab-case" id="bb2-electronic-records-visual-lab-choice-2" value="2" data-bb-lab-choice /> 電子記録分50,000円が入金</label></fieldset></div><div data-bb-lab-state="0" data-bb-lab-label="予定のみ・切替は未成立" data-bb-lab-summary="売掛金80,000円、電子記録債権0円です。"><figure id="bb2-electronic-records-visual-lab-state-0" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 276" width="540" height="414" role="img" aria-label="まだ受け取っていない権利" style="max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif" font-size="18"><text x="12" y="28" font-size="18" text-anchor="start">まだ受け取っていない権利</text><text x="342" y="54" font-size="16" text-anchor="end">単位：円</text><text x="12" y="80" font-size="17" text-anchor="start">売掛金</text><rect x="90" y="88" width="240.000" height="18" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="104" font-size="17" text-anchor="end">80,000</text><text x="12" y="142" font-size="17" text-anchor="start">電子債権</text><rect x="90" y="150" width="0.000" height="18" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="166" font-size="17" text-anchor="end">0</text><text x="12" y="204" font-size="17" text-anchor="start">今回の入金</text><rect x="90" y="212" width="0.000" height="18" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="228" font-size="17" text-anchor="end">0</text></g></svg><figcaption>予定だけで、まだ発生記録は行われていないという条件です。</figcaption></figure><p>もとの売掛金80,000円を維持します。予定の資料が増えただけで、資産の内訳が変わったとは記録しません。</p></div><div data-bb-lab-state="1" data-bb-lab-label="50,000円の発生記録が成立" data-bb-lab-summary="売掛金30,000円、電子記録債権50,000円です。" hidden><figure id="bb2-electronic-records-visual-lab-state-1" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 276" width="540" height="414" role="img" aria-label="まだ受け取っていない権利" style="max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif" font-size="18"><text x="12" y="28" font-size="18" text-anchor="start">まだ受け取っていない権利</text><text x="342" y="54" font-size="16" text-anchor="end">単位：円</text><text x="12" y="80" font-size="17" text-anchor="start">売掛金</text><rect x="90" y="88" width="90.000" height="18" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="104" font-size="17" text-anchor="end">30,000</text><text x="12" y="142" font-size="17" text-anchor="start">電子債権</text><rect x="90" y="150" width="150.000" height="18" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="166" font-size="17" text-anchor="end">50,000</text><text x="12" y="204" font-size="17" text-anchor="start">今回の入金</text><rect x="90" y="212" width="0.000" height="18" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="228" font-size="17" text-anchor="end">0</text></g></svg><figcaption>権利の内訳だけが変わり、未回収合計80,000円は同じです。</figcaption></figure><p>電子記録債権50,000円／売掛金50,000円と振り替えます。普通預金を増やすと、入金を早く記録し、実際に持っている電子記録債権を帳簿から落とすことになります。</p></div><div data-bb-lab-state="2" data-bb-lab-label="電子記録分50,000円が入金" data-bb-lab-summary="売掛金30,000円、電子記録債権0円です。" hidden><figure id="bb2-electronic-records-visual-lab-state-2" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 276" width="540" height="414" role="img" aria-label="権利が預金に置き換わる" style="max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif" font-size="18"><text x="12" y="28" font-size="18" text-anchor="start">権利が預金に置き換わる</text><text x="342" y="54" font-size="16" text-anchor="end">単位：円</text><text x="12" y="80" font-size="17" text-anchor="start">売掛金</text><rect x="90" y="88" width="90.000" height="18" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="104" font-size="17" text-anchor="end">30,000</text><text x="12" y="142" font-size="17" text-anchor="start">電子債権</text><rect x="90" y="150" width="0.000" height="18" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="166" font-size="17" text-anchor="end">0</text><text x="12" y="204" font-size="17" text-anchor="start">今回の入金</text><rect x="90" y="212" width="150.000" height="18" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="228" font-size="17" text-anchor="end">50,000</text></g></svg><figcaption>回収した分だけ未回収額が減り、普通預金が増えます。</figcaption></figure><p>普通預金50,000円／電子記録債権50,000円です。売掛金30,000円は、この入金の対象外なので減らしません。最初の80,000円は、入金50,000円と残る売掛金30,000円へ分かれています。</p></div><p data-bb-lab-status role="status" aria-atomic="true"></p><details class="bb-lab-static"><summary>全条件の比較を文章で読む</summary><p><strong>予定のみ・切替は未成立</strong>：もとの売掛金80,000円を維持します。予定の資料が増えただけで、資産の内訳が変わったとは記録しません。</p><p><strong>50,000円の発生記録が成立</strong>：電子記録債権50,000円／売掛金50,000円と振り替えます。普通預金を増やすと、入金を早く記録し、実際に持っている電子記録債権を帳簿から落とすことになります。</p><p><strong>電子記録分50,000円が入金</strong>：普通預金50,000円／電子記録債権50,000円です。売掛金30,000円は、この入金の対象外なので減らしません。最初の80,000円は、入金50,000円と残る売掛金30,000円へ分かれています。</p></details></section>


<span id="objective-2"></span>

<span id="worked-2"></span>

<span id="electronic-worked-2"></span>

## 例題2：二件の発生記録を、別の期日ごとに管理する

売掛金合計150,000円のうち、請求Aの60,000円を記録番号E-A、請求Bの40,000円をE-Bとして電子記録債権へ切り替えました。いずれも発生記録が行われ、成立済みです。E-Aの期日は当月20日、E-Bは翌月15日です。当月20日にはE-Aだけが正常に決済され、60,000円が普通預金へ入金されました。ほかの回収はありません。

切替日の仕訳は、電子記録債権100,000円／売掛金100,000円です。電子記録債権の内訳として、E-A60,000円とE-B40,000円を区別して管理します。売掛金は150,000−100,000＝50,000円。振替後の未回収合計は50,000＋100,000＝150,000円です。

20日の入金は、普通預金60,000円／電子記録債権60,000円です。E-Aの残高は0円、E-Bは40,000円です。月末の電子記録債権は40,000円、売掛金は50,000円で、未回収合計は90,000円。150,000−60,000＝90,000円という別の計算でも確認できます。

この入金で電子記録債権100,000円を全額消すと、翌月決済のE-B40,000円まで消してしまいます。逆に、貸方を売掛金60,000円にすると、すでに切り替えた分とは別の権利を減らし、電子記録債権100,000円が残ります。取引先名だけでなく、決済された記録番号・金額を確認する理由はここにあります。

資料の読み取りを検算するときは、期日が近い順に並べるだけでは足りません。決済完了の資料と、帳簿で減らした記録が一致しているかを確認します。この例ではE-Bの入金がまだ与えられていないため、期日が将来であることと、40,000円が未決済であることの両方を残します。


### 商品の引渡しと同時に電子記録が成立する場合

すでにある売掛金の切替えと、新しく商品の代金を記録する場合は、出発点が違います。商品35,000円を初めて引き渡し、その代金の全額について同時に発生記録が行われたという条件なら、電子記録債権35,000円／売上35,000円です。もとの売掛金がまだ記録されていないため、売掛金を減らす仕訳にはしません。

一方、先に売掛金35,000円／売上35,000円を記録済みで、後から切替えが成立したなら、電子記録債権35,000円／売掛金35,000円です。「発生記録」という語だけで反対科目を決めず、今回が新しい商品の引渡しなのか、既存の権利の変更なのかを、納品記録と記帳状況から読みます。

<span id="objective-3"></span>

<span id="worked-3"></span>

<span id="electronic-worked-3"></span>

## 例題3：買掛金の切替えと、新しい仕入れを分ける

月初に買掛金94,000円がありました。4日に、そのうち61,000円を電子記録債務へ切り替える発生記録が行われ、切替えが成立しました。12日に別の商品26,000円を掛けで仕入れました。25日に電子記録債務61,000円が普通預金から全額引き落とされ、元の買掛金からも20,000円を同じ口座から支払いました。消費税・手数料はありません。

4日は、買掛金61,000円／電子記録債務61,000円です。月初からの買掛金は33,000円になります。12日は新しく商品を受け取ったので、仕入26,000円／買掛金26,000円です。4日の切替えと違い、この日は仕入が新たに発生しています。

25日の電子記録分は、電子記録債務61,000円／普通預金61,000円。買掛分は買掛金20,000円／普通預金20,000円です。月末の電子記録債務は0円、買掛金は94,000−61,000＋26,000−20,000＝39,000円です。切替時にも決済時にも、仕入を追加しません。当月の仕入は、12日に受け取った26,000円だけです。

負債の合計から検算すると、月初94,000円に新規仕入26,000円を加え、支払合計81,000円を引いて39,000円になります。切替額61,000円がこの式に入らないのは、負債の内訳を移しただけで、合計は増減していないからです。個別勘定の計算と、全体の計算を両方行うと、振替を仕入や支払いへ混ぜていないかを確認できます。

<span id="electronic-guided"></span>

## 途中まで自分で解く：預金明細にない金額は何か

売掛金73,000円のうち45,000円を電子記録債権へ切り替えました。成立の通知はありますが、普通預金の明細にその45,000円の入金はありません。後日、残りの掛代金28,000円だけが入金されました。電子記録分の期日は翌月です。この時点で、①売掛金、②電子記録債権、③預金の増加額を求めてください。

<details><summary>三つの金額と、それぞれの根拠</summary>

売掛金は73,000−45,000−28,000＝0円です。電子記録債権は45,000円、預金の増加は実際の入金28,000円だけです。売掛金が0円でも、45,000円はまだ回収していません。切替えによって消えた売掛金と、入金によって消えた売掛金を区別して計算すると、0円の意味を正しく説明できます。

</details>

<span id="electronic-independent"></span>

## 自力演習：受取側と支払側の記録を、別々に完成する

次の二つは別の相手との取引です。資産と負債を差し引かず、それぞれの元帳を作ってください。消費税・手数料・新しい売買はありません。

1. 売掛金128,000円のうち、E-14の48,000円、E-20の35,000円を電子記録債権へ切替済みです。E-14だけが普通預金へ入金されました。E-20は未決済です。
2. 買掛金97,000円のうち、D-08の62,000円を電子記録債務へ切替済みです。その後、電子記録債務62,000円と、残る買掛金のうち15,000円が、それぞれ普通預金から支払われました。

各勘定の最後の残高と、預金の増減を求めます。さらに「電子記録債権35,000円と買掛金20,000円が残ったので、差引15,000円だけを資産に表示する」という考え方を、この問題の条件から点検してください。

<details><summary>仕訳と二方向の検算</summary>

受取側の切替えは電子記録債権83,000円／売掛金83,000円です。E-14の入金は普通預金48,000円／電子記録債権48,000円。最後は売掛金45,000円、電子記録債権35,000円で、未回収合計80,000円です。128,000−48,000＝80,000円でも一致します。

支払側の切替えは買掛金62,000円／電子記録債務62,000円。その後は電子記録債務62,000円／普通預金62,000円と、買掛金15,000円／普通預金15,000円です。買掛金は97,000−62,000−15,000＝20,000円、電子記録債務は0円。97,000−77,000＝20,000円でも検算できます。

預金は48,000円増え、77,000円減るため、純減29,000円です。受取権利の資産と、別の相手へ支払う負債は、それぞれ残っています。この問題には相殺の合意や条件がないため、35,000円と20,000円を差し引いて一つの勘定にまとめません。売掛金45,000円も別に残るので、資産と負債の各内訳を省かずに示します。

</details>

## よくある誤りは、資料の状態へ戻して直す

発生記録の日に普通預金を増やしたら、入金明細があるかを確認します。入金がない条件なら、普通預金を使わず電子記録債権へ振り替えるのが正しい記録です。売掛金を減らさず電子記録債権だけ増やした場合は、切替後の権利合計が元の額を超えていないかを確認します。

決済日に売掛金や買掛金を再び減らした場合は、発生記録の日にどの科目へ移したかをたどります。すでに電子記録へ移した部分の決済なら、その電子記録債権・電子記録債務を減らします。科目の名前を覚えるだけでなく、現在その代金がどの勘定に残っているかを追うと、三つの段階をつなげられます。

取引を読み終えたら、成立・未決済・決済済みのどの段階かを説明し、それに対応する仕訳と残高を確認します。切替えでは内訳が変わり、実際の決済では未回収額や未払額が減る、という違いを自分の言葉で説明できたら、ユニットの総合確認へ進みます。

## 参照した公式範囲

[日本商工会議所「簿記初級 出題範囲・内容」](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30bokishokyu.pdf)の2(4)手形に示された電子記録債権・電子記録債務と、3.月次の集計を参照しています。対象は2026年度、確認日：2026年12月2日。教材の取引・資料は独自作成で、特定サービスの操作画面や公式問題の転載ではありません。


電子記録の仕組みの説明は、[でんさいネット「電子記録債権とは」](https://www.densai.net/about/academy/origin/)の発生記録と電子債権記録機関の説明を参照しました。確認日：2026年12月2日。
