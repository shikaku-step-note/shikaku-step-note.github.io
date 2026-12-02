---
{
  "stableId": "bb2-settlement-case",
  "qualification": "boki-beginner",
  "title": "証ひょうの照合：納品・請求・一括入金を結ぶ",
  "description": "注文・納品・請求・振込の資料を結び付け、二重計上と消込み先の誤りを防ぎます。分割納品、前受金、一括振込を、仕訳と注文別残高まで解説します。",
  "order": 18,
  "minutes": 115,
  "sample": false,
  "updated": "2026-12-02",
  "unit": 3,
  "syllabus": [
    1,
    2,
    3
  ],
  "scopeLabel": "2026年度の公式出題範囲を参照した独自教材（2027年3月31日までの適用範囲）",
  "subject": "basics",
  "objectives": [
    "納品日・請求日・入金日の違いから新しい取引事実を特定する",
    "内金・分割納品・一括入金を注文別の仕訳と残高へ対応させる",
    "総額だけでは発見できない消込み先の誤りを検算する"
  ],
  "prerequisite": "売掛金・クレジット売掛金・前受金・未収入金と、補助元帳による相手先別管理を学習してから進みます。",
  "keywords": [
    "簿記初級",
    "納品書",
    "請求書",
    "消込み",
    "一括入金",
    "二重計上"
  ],
  "glossary": [
    {
      "term": "取引番号",
      "definition": "注文や納品などを、ほかの取引と区別し、関連資料を対応させるための番号。"
    },
    {
      "term": "消込み",
      "definition": "入金などを、対象となる既存の債権・債務へ対応させて減らす作業。"
    },
    {
      "term": "請求書",
      "definition": "相手に支払いを求める金額と対象を整理した資料。発行だけで新たな販売が生じるとは限らない。"
    },
    {
      "term": "充当先",
      "definition": "受け払った金額や先払い分を、どの注文・請求の決済へ使うかという対象。"
    },
    {
      "term": "納品書",
      "definition": "届けた商品の品目や数量・金額などを示す資料。この教材では商品の引渡しが確認された条件を使う。"
    },
    {
      "term": "補助元帳",
      "definition": "総勘定元帳の勘定を、取引先などの内訳ごとに詳しく記録する帳簿。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "bb2-settlement-case-term-1",
      "term": "取引番号",
      "definition": "注文や納品などを、ほかの取引と区別し、関連資料を対応させるための番号。"
    },
    {
      "id": "bb2-settlement-case-term-2",
      "term": "消込み",
      "definition": "入金などを、対象となる既存の債権・債務へ対応させて減らす作業。"
    },
    {
      "id": "bb2-settlement-case-term-3",
      "term": "請求書",
      "definition": "相手に支払いを求める金額と対象を整理した資料。発行だけで新たな販売が生じるとは限らない。"
    },
    {
      "id": "bb2-settlement-case-term-4",
      "term": "充当先",
      "definition": "受け払った金額や先払い分を、どの注文・請求の決済へ使うかという対象。"
    },
    {
      "id": "bb2-settlement-case-term-5",
      "term": "納品書",
      "definition": "届けた商品の品目や数量・金額などを示す資料。この教材では商品の引渡しが確認された条件を使う。"
    },
    {
      "id": "bb2-settlement-case-term-6",
      "term": "補助元帳",
      "definition": "総勘定元帳の勘定を、取引先などの内訳ごとに詳しく記録する帳簿。"
    }
  ]
}
---
## 取引の事実を一度だけ記録し、資料を結び付ける

一つの商品販売について、注文書、<a class="lesson-term" data-lesson-term href="#lesson-term-bb2-settlement-case-term-5">納品書</a>、<a class="lesson-term" data-lesson-term href="#lesson-term-bb2-settlement-case-term-3">請求書</a>、振込明細が順に届くことがあります。書類が四枚あるからといって、販売を四回記録するわけではありません。各書類が示す事実を読み、すでに記録した事実と、今回初めて分かった事実を分けます。この章では、資料から取引を特定し、必要な仕訳と相手先別の残高を組み立てる手順を学びます。

注文書は、何をいくら注文したかを示す資料です。納品書は、どの商品がいくら分届けられたかを示します。請求書は、支払いを求める金額や対象を整理した資料で、振込明細は実際に口座へ入った額と日を示します。ただし、書類の名称だけで会計上の日付が決まるわけではありません。ここでは、設問で商品の引渡しが完了したと明示された日を、販売を記録する日とします。売買条件や引渡しの判定が与えられていない実際の取引まで、一律に判断する説明ではありません。

<a class="lesson-term" data-lesson-term href="#lesson-term-bb2-settlement-case-term-1">取引番号</a>は、同じ注文や納品をほかの取引と区別するための番号です。番号の付け方は店によって違います。この教材では、注文番号、納品番号、請求番号の対応が資料に明示されているものを使います。番号が違う場合も、対応表によって同じ取引かを確かめます。日付や金額が偶然同じという理由だけで、一つの取引と決めてはいけません。

前提は、[売掛金・買掛金](/qualifications/boki-beginner/bb2-receivables/)、[クレジット売掛金](/qualifications/boki-beginner/bb2-credit/)、[前払金・前受金](/qualifications/boki-beginner/bb2-prepayments/)、[未収入金・未払金](/qualifications/boki-beginner/bb2-other-claims/)です。用語に迷う場合は各章の冒頭へ戻り、どの事実から権利・義務が生じたかを確認してください。以下では三分法を使い、消費税・振込手数料・違約金は考えません。

<span id="objective-1"></span>

<span id="settlement-matching-method"></span>

## 資料から仕訳へ進む五つの確認

最初に、自店の立場を確認します。同じ請求書でも、自店が売り手なら代金を受け取る権利、買い手なら支払う義務に関係します。次に、対象となる注文・納品・請求を特定します。ここで注文総額と、すでに受け渡した商品の額を分けておくと、未納品分を売上や仕入へ含める誤りを防げます。

三つ目に、その資料が示す日を読みます。請求書の発行日は、販売の記録日と一致するとは限りません。前月の納品分を今月まとめて請求する場合もあるからです。「その日、商品が動いたのか」「お金が動いたのか」「同じ取引の資料が増えただけか」を言葉で整理してから、使う勘定を選びます。

四つ目に、元帳や仕訳帳で記録済みの内容を確かめます。すでに納品日に売上を記録していれば、その納品分の請求書を受け取っても売上を追加しません。一方、代金が入ったなら、入金に対応する売掛金などを減らします。既存の債権と入金を対応させて減らす作業を、ここでは<a class="lesson-term" data-lesson-term href="#lesson-term-bb2-settlement-case-term-2">消込み</a>と呼びます。

最後に、合計と内訳を両方検算します。振込額の合計が帳簿と合っていても、相手先や注文への割当てが違っている可能性があります。売掛金全体の残高に加え、相手先別・注文別にどれだけ未回収かを確認します。入金をどの注文や請求へ割り当てるかという<a class="lesson-term" data-lesson-term href="#lesson-term-bb2-settlement-case-term-4">充当先</a>が資料で分からない場合は、勝手に最も古い請求から引かず、取引先や担当者への確認が必要です。この章の計算問題では、その内訳が確認できている条件を使います。

<span id="worked-1"></span>

<span id="settlement-worked-1"></span>

## 例題1：請求書の発行日を、販売日と取り違えない

4月28日に商品62,000円を得意先へ引き渡し、代金を翌月受け取る約束としました。納品番号はN28です。売掛金62,000円／売上62,000円は、すでに4月28日に記帳しています。5月2日に「対象納品N28、請求額62,000円」と記載した請求書が発行され、5月12日に30,000円が普通預金へ入金されました。返品はありません。

5月2日の請求書は、4月28日の販売を請求する資料です。商品を新たに引き渡したわけではなく、同じ62,000円の権利も計上済みなので、売上をもう一度記録しません。5月12日の入金は、普通預金30,000円／売掛金30,000円です。入金後に残る売掛金は32,000円となります。

この三つの日をつなぐと、4月の売上62,000円に対して、5月に回収した30,000円と、なお未回収の32,000円が対応します。5月の売上は、この資料だけなら0円です。5月に請求書を発行したことも、5月に入金があったことも、新たな商品販売を意味しません。

請求書を再発行したり、同じ資料をもう一度受け取ったりした場合も、対象の納品・請求と記帳状況を照合します。同じ番号だから必ず記録不要、という機械的な判断ではなく、既存取引の控えなのか、訂正や追加請求なのかを確かめます。この例では金額の変更も新しい納品もないため、追加の仕訳は不要です。

<span id="objective-2"></span>

<span id="worked-2"></span>

<span id="settlement-worked-2"></span>

## 例題2：分割納品と一回の振込を、注文別に結び付ける

注文Aの総額は96,000円です。今月、内金24,000円を普通預金で受け取り、その後60,000円分の商品を引き渡しました。内金は今回の引渡しに全額充当し、残りを掛けとします。注文Bには、前月から売掛金42,000円があります。月末に48,000円がまとめて入金され、送金通知には「Aへ18,000円、Bへ30,000円」と明記されています。未納品の商品は、この月には引き渡していません。

内金の受取日は、普通預金24,000円／前受金24,000円です。納品日は、今回引き渡した60,000円を売上へ記録します。借方は前受金24,000円と売掛金36,000円、貸方は売上60,000円です。注文総額96,000円を売上にすると、まだ引き渡していない36,000円分まで計上してしまいます。

月末の入金は、普通預金48,000円／売掛金48,000円です。この仕訳だけでは、得意先別や注文別の内訳までは分かりません。総勘定元帳の内訳を取引先や注文ごとに記す<a class="lesson-term" data-lesson-term href="#lesson-term-bb2-settlement-case-term-6">補助元帳</a>には、Aを18,000円、Bを30,000円減らしたと記録します。Aは36,000−18,000＝18,000円、Bは42,000−30,000＝12,000円となり、合計の売掛金残高は30,000円です。

別の検算では、入金前の債権36,000＋42,000＝78,000円から48,000円を引き、30,000円と確認できます。ただし合計が合っていても、AとBを逆に減らした場合には各注文の残高が変わります。相手に請求する額を正しく知るには、送金通知の内訳まで一致させる必要があります。

この月の売上は60,000円です。内金24,000円と入金48,000円を足した72,000円は、この資料による普通預金の増加額であり、売上高ではありません。売上を求めるときは引渡し記録、入金額を求めるときは預金記録というように、問いに応じて資料の役割を分けます。


<figure id="bb2-settlement-case-source-record" data-bb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 345" width="540" height="517" role="img" aria-label="注文Aの対応控え" style="max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif" font-size="18"><path d="M22 10 H308 L338 40 V333 H22 Z M308 10 V40 H338" fill="var(--surface)" stroke="currentColor" stroke-width="1.5" /><text x="38" y="48" font-size="20" text-anchor="start">注文Aの対応控え</text><text x="38" y="76" font-size="15" text-anchor="start">学習用の架空資料</text><text x="38" y="112" font-size="16" text-anchor="start">注文番号A／注文総額</text><text x="320" y="134" font-size="18" text-anchor="end">96,000円</text><text x="38" y="159" font-size="16" text-anchor="start">今月の引渡し分</text><text x="320" y="181" font-size="18" text-anchor="end">60,000円</text><text x="38" y="206" font-size="16" text-anchor="start">今回充当する内金</text><text x="320" y="228" font-size="18" text-anchor="end">24,000円</text><text x="38" y="253" font-size="16" text-anchor="start">引渡し直後の売掛金</text><text x="320" y="275" font-size="18" text-anchor="end">36,000円</text><text x="38" y="300" font-size="16" text-anchor="start">月末の回収対象</text><text x="320" y="322" font-size="18" text-anchor="end">Aへ18,000円</text></g></svg><figcaption>注文総額、引渡額、充当額、回収額は別の金額です。同じ注文番号を手掛かりに、各資料の額が何を意味するかを確かめます。</figcaption></figure>

<section class="bb-visual-lab" id="bb2-settlement-case-visual-lab" data-bb-lab aria-labelledby="bb2-settlement-case-visual-lab-title"><h3 id="bb2-settlement-case-visual-lab-title">合計が合っていても、注文別の消込みを点検する</h3><p>Aの売掛金36,000円、Bの売掛金42,000円に対し、48,000円の入金がありました。どの資料に従ったかを切り替え、残高を比べます。3番目は、内訳を確認しなかった誤記の例です。</p><div data-bb-lab-controls hidden><fieldset><legend>比較する条件</legend><label for="bb2-settlement-case-visual-lab-choice-0"><input type="radio" name="bb2-settlement-case-visual-lab-case" id="bb2-settlement-case-visual-lab-choice-0" value="0" data-bb-lab-choice checked /> 通知：A18,000円・B30,000円</label><label for="bb2-settlement-case-visual-lab-choice-1"><input type="radio" name="bb2-settlement-case-visual-lab-case" id="bb2-settlement-case-visual-lab-choice-1" value="1" data-bb-lab-choice /> 別条件：A30,000円・B18,000円</label><label for="bb2-settlement-case-visual-lab-choice-2"><input type="radio" name="bb2-settlement-case-visual-lab-case" id="bb2-settlement-case-visual-lab-choice-2" value="2" data-bb-lab-choice /> 誤記：48,000円を全額Aへ</label></fieldset></div><div data-bb-lab-state="0" data-bb-lab-label="通知：A18,000円・B30,000円" data-bb-lab-summary="A18,000円、B12,000円が残ります。"><figure id="bb2-settlement-case-visual-lab-state-0" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 266" width="540" height="399" role="img" aria-label="注文別の売掛金残高" style="max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif" font-size="18"><text x="12" y="28" font-size="18" text-anchor="start">注文別の売掛金残高</text><path d="M172 52 V221" fill="none" stroke="currentColor" /><text x="12" y="70" font-size="17" text-anchor="start">A</text><rect x="172.00" y="82" width="62.14" height="23" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="126" font-size="16" text-anchor="end">18,000円（借方）</text><text x="12" y="148" font-size="17" text-anchor="start">B</text><rect x="172.00" y="160" width="41.43" height="23" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="204" font-size="16" text-anchor="end">12,000円（借方）</text><text x="180" y="254" font-size="16" text-anchor="middle">左：貸方残高　右：借方残高</text></g></svg><figcaption>送金通知どおりの内訳です。合計30,000円に加え、各注文も一致します。</figcaption></figure><p>Aは36,000−18,000＝18,000円、Bは42,000−30,000＝12,000円です。普通預金の増加は48,000円、売掛金合計の減少も48,000円です。</p></div><div data-bb-lab-state="1" data-bb-lab-label="別条件：A30,000円・B18,000円" data-bb-lab-summary="A6,000円、B24,000円が残ります。" hidden><figure id="bb2-settlement-case-visual-lab-state-1" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 266" width="540" height="399" role="img" aria-label="注文別の売掛金残高" style="max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif" font-size="18"><text x="12" y="28" font-size="18" text-anchor="start">注文別の売掛金残高</text><path d="M172 52 V221" fill="none" stroke="currentColor" /><text x="12" y="70" font-size="17" text-anchor="start">A</text><rect x="172.00" y="82" width="20.71" height="23" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="126" font-size="16" text-anchor="end">6,000円（借方）</text><text x="12" y="148" font-size="17" text-anchor="start">B</text><rect x="172.00" y="160" width="82.86" height="23" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="204" font-size="16" text-anchor="end">24,000円（借方）</text><text x="180" y="254" font-size="16" text-anchor="middle">左：貸方残高　右：借方残高</text></g></svg><figcaption>通知の条件を変えると、入金と残高の合計は同じでも、内訳が変わります。</figcaption></figure><p>Aは6,000円、Bは24,000円です。この配分が正しいのは、送金通知にもその内訳が書かれている場合です。元の通知がA18,000円・B30,000円なら、この記録は内訳の誤りになります。</p></div><div data-bb-lab-state="2" data-bb-lab-label="誤記：48,000円を全額Aへ" data-bb-lab-summary="Aに12,000円の貸方残高が生じ、B42,000円が残ります。" hidden><figure id="bb2-settlement-case-visual-lab-state-2" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 266" width="540" height="399" role="img" aria-label="注文別の売掛金残高" style="max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif" font-size="18"><text x="12" y="28" font-size="18" text-anchor="start">注文別の売掛金残高</text><path d="M172 52 V221" fill="none" stroke="currentColor" /><text x="12" y="70" font-size="17" text-anchor="start">A</text><rect x="130.57" y="82" width="41.43" height="23" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="126" font-size="16" text-anchor="end">12,000円（貸方）</text><text x="12" y="148" font-size="17" text-anchor="start">B</text><rect x="172.00" y="160" width="145.00" height="23" fill="var(--teal)" opacity=".55" stroke="currentColor" /><text x="342" y="204" font-size="16" text-anchor="end">42,000円（借方）</text><text x="180" y="254" font-size="16" text-anchor="middle">左：貸方残高　右：借方残高</text></g></svg><figcaption>左の棒は貸方残高を表します。Aへの回収を、もとの36,000円より多く記録しています。</figcaption></figure><p>Aは36,000−48,000＝−12,000円、Bは42,000円です。差引合計は30,000円で、正しい合計と同じです。合計の一致だけでは誤りを見つけられないため、通知の配分18,000円・30,000円へ戻して訂正します。</p></div><p data-bb-lab-status role="status" aria-atomic="true"></p><details class="bb-lab-static"><summary>全条件の比較を文章で読む</summary><p><strong>通知：A18,000円・B30,000円</strong>：Aは36,000−18,000＝18,000円、Bは42,000−30,000＝12,000円です。普通預金の増加は48,000円、売掛金合計の減少も48,000円です。</p><p><strong>別条件：A30,000円・B18,000円</strong>：Aは6,000円、Bは24,000円です。この配分が正しいのは、送金通知にもその内訳が書かれている場合です。元の通知がA18,000円・B30,000円なら、この記録は内訳の誤りになります。</p><p><strong>誤記：48,000円を全額Aへ</strong>：Aは36,000−48,000＝−12,000円、Bは42,000円です。差引合計は30,000円で、正しい合計と同じです。合計の一致だけでは誤りを見つけられないため、通知の配分18,000円・30,000円へ戻して訂正します。</p></details></section>


<span id="objective-3"></span>

<span id="worked-3"></span>

<span id="settlement-worked-3"></span>

## 例題3：同じ相手からの入金を、商品代と土地代へ分ける

同じ相手に対して、商品を掛けで売った代金28,000円と、自店用の土地を売却した未収入金95,000円があります。土地の売却と損益の記録は済んでいます。相手から60,000円が振り込まれ、送金通知には「商品請求S-12へ20,000円、土地契約L-03へ40,000円」とあります。

普通預金は60,000円増えます。相手科目は、商品代の売掛金20,000円と、土地代の未収入金40,000円です。仕訳は、普通預金60,000円／売掛金20,000円、未収入金40,000円。商品を売った日と土地を売った日に収益や損益を記録しているので、振込日に売上や固定資産売却益を追加しません。

振込後の売掛金は8,000円、未収入金は55,000円で、合計63,000円です。最初の権利合計123,000円から60,000円を引いても一致します。仮に全額を売掛金から引くと、売掛金に32,000円の貸方残高が生じ、未収入金95,000円は残ったままになります。両勘定の純額だけは63,000円になるため、商品・土地の資料を個別に照合して誤りを見つけます。

送金通知の番号は、どの勘定を減らすかを知る手掛かりです。相手名が同じであっても、請求の原因が違えば科目を分けます。反対に、商品代の複数請求を一回にまとめて受け取る場合は、総勘定元帳では売掛金の合計を減らし、補助元帳では各請求の内訳を残せます。

<span id="settlement-guided"></span>

## 途中まで自分で解く：どの資料が新しい事実か

商品54,000円を掛けで引き渡し、納品番号N-41として記帳済みです。翌日、同じN-41に対する請求書を発行し、3日後に普通預金へ22,000円が入金されました。入金通知にはN-41の一部決済とあります。まず、①請求書を発行した日に新しい売上があるか、②入金日の貸方科目、③最後の未回収額を、答えを開かずに書いてください。

<details><summary>判断の理由を確認する</summary>

請求書の対象は記帳済みのN-41なので、新しい売上はありません。入金日は、普通預金22,000円／売掛金22,000円です。残る権利は54,000−22,000＝32,000円。商品を引き渡した54,000円が、入金22,000円と未回収32,000円へ分かれています。請求書を売上へ追加すると、権利と売上が54,000円ずつ過大になります。

</details>

<span id="settlement-independent"></span>

## 自力演習：別々の資料から月末の数字を組み立てる

月初に、注文Bに対する売掛金24,000円がありました。当月の資料は次のとおりです。ほかの増減はなく、手数料は販売時に費用処理します。

| 日 | 資料に書かれた事実 |
| --- | --- |
| 3日 | 注文U-77、総額120,000円のうち内金18,000円を普通預金で受取。未引渡し |
| 12日 | U-77の商品75,000円分を引渡し。内金全額を充当し、残りは掛け |
| 15日 | 12日の納品分75,000円について請求書を発行。追加納品・金額訂正なし |
| 18日 | カードで商品40,000円を販売。手数料は3％で、代金は翌月振込 |
| 26日 | 普通預金へ42,000円の入金。U-77へ30,000円、Bへ12,000円を充当する通知あり |

当月売上、月末売掛金の注文別内訳、月末クレジット売掛金、前受金残高を求めてください。当月の普通預金の増加額も求め、売上高との違いを説明します。U-77の未引渡し分について、何を記録するかも確認してください。

<details><summary>仕訳、残高、資料の対応を見る</summary>

3日は普通預金18,000円／前受金18,000円です。12日は前受金18,000円、売掛金57,000円／売上75,000円。15日の請求書は同じ納品の確認資料なので、追加仕訳はありません。

18日はクレジット売掛金38,800円、支払手数料1,200円／売上40,000円です。40,000×0.03＝1,200円を販売時に費用として分けています。翌月振込なので、この月末には38,800円の債権が残ります。

26日は普通預金42,000円／売掛金42,000円。補助元帳でU-77を30,000円、Bを12,000円減らします。U-77は27,000円、Bは12,000円となり、売掛金合計は39,000円です。24,000＋57,000−42,000＝39,000円でも検算できます。

当月売上は75,000＋40,000＝115,000円。前受金は全額充当したため0円です。預金の増加は18,000＋42,000＝60,000円で、前月分の回収12,000円を含み、未入金のカード代金を含まないため、当月売上と一致しません。U-77の未引渡し45,000円分は、この条件ではまだ売上や売掛金へ記録しません。

</details>

## 解き終わったら、金額と意味を別々に確かめる

まず、記録した売上や仕入が実際の受渡し額と一致するかを確認します。次に、現金・預金の増減が入出金の記録と一致するかを確認します。最後に、相手先や注文ごとの未決済額を元の資料へ戻し、総勘定元帳の合計と照合します。この三つは違う検算であり、一つだけ合っても残りの正しさは保証されません。

請求書の発行で販売を重ねていないか、内金を受け取った日に売上を立てていないか、回収時に別の債権を減らしていないかを点検します。違いを説明できないときは、金額を合わせるために雑費などを追加せず、どの日のどの事実を読み違えたかへ戻ります。

次は[貸付金・借入金](/qualifications/boki-beginner/bb2-loans/)です。商品代金を待つ権利と、実際にお金を貸した元金を、発生した原因から区別して学びます。

## 参照した公式範囲

[日本商工会議所「簿記初級 出題範囲・内容」](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30bokishokyu.pdf)の1(4)帳簿、1(5)証ひょうと伝票、2(2)売掛金と買掛金、2(3)その他の債権と債務、3.月次の集計をつなぐ独自の総合練習です。公式にこの章名や取引番号の様式が定められているわけではありません。対象は2026年度、確認日：2026年12月2日。2027年度の改定とは区別します。
