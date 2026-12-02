---
{"stableId":"cb2-cost-flow","qualification":"cost-beginner","title":"原価の流れと仕訳｜仕掛品・製品・売上原価","description":"材料を使ってから製品を販売するまでの原価の流れを、仕掛品・製品・売上原価の仕訳で追います。完成と販売の記録を照合し、月末残高を訂正します。","order": 13,"minutes":104,"sample":false,"updated":"2026-12-02","unit":2,"syllabus":[1,3],"scopeLabel":"原価計算初級・現行の公式出題範囲","subject":"cost","objectives":["製造に関する勘定と借方・貸方の基本的な動きを説明する","材料消費・製造原価投入・完成・販売に伴う原価の移動を記録する","仕掛品・製品・売上原価の金額を照合し二重費用化を避ける"],"prerequisite":"材料費・労務費・経費と直課・配賦を確認してください。簿記未経験でも読めるよう、借方・貸方から説明します。","keywords":["勘定","借方","貸方","仕訳","仕掛品","製品","売上原価","原価の流れ","売上原価 仕訳","完成振替","売上原価の仕訳","仕掛品 製品 売上原価"],"glossary":[{"term":"勘定","definition":"資産や費用などの種類ごとに金額の増減を記録する区分"},{"term":"借方","definition":"仕訳や勘定記録の左側を表す名称"},{"term":"貸方","definition":"仕訳や勘定記録の右側を表す名称"},{"term":"仕訳","definition":"取引の金額を借方と貸方の勘定に分けて記録する手続き"},{"term":"仕掛品","definition":"製造に着手しているがまだ完成していない製品に対応する原価を記録する資産"},{"term":"製品","definition":"完成しているがまだ販売していない製品に対応する原価を記録する資産"},{"term":"売上原価","definition":"販売した製品等に対応する原価を記録する費用"}],"inlineGlossary":[{"id":"debit","term":"借方","definition":"仕訳の左側。勘定の種類と、金額が増えたか減ったかで書く側を決めます。"},{"id":"credit","term":"貸方","definition":"仕訳の右側。原価が別の資産へ移る場合、移動元の減少を記録する側です。"},{"id":"transfer","term":"振替","definition":"一つの勘定で記録していた金額を、別の勘定へ移して記録すること。"}]}
---

<span id="first-reading"></span>

材料を使い始めた製品の原価は、未完成の間は仕掛品に集めます。完成した時点で製品に移し、売れたときに販売分を売上原価へ移します。このように、同じ額の記録先を移すことを<a class="lesson-term" data-lesson-term href="#lesson-term-transfer">振替</a>といいます。

振替を仕訳で表すときは、増える在庫の勘定や売上原価を左の<a class="lesson-term" data-lesson-term href="#lesson-term-debit">借方</a>に、移動元で減る在庫の勘定を右の<a class="lesson-term" data-lesson-term href="#lesson-term-credit">貸方</a>に書きます。たとえば完成原価を製品に移すと、製品が増え、仕掛品が同額だけ減ります。先に原価の移動を言葉にすれば、移動元と移動先を逆にしにくくなります。

仕訳で記録するのは、どの勘定からどの勘定へ、いくら移ったかです。製品の完成や販売の時点で原価をもう一度加えると、同じ金額を二重に集計してしまいます。この章では、先に数量や原価の記録を整理し、仕訳と残高表が同じ流れを表していることを確かめます。

<span id="objective-1"></span>

## 借方は左、貸方は右を示す記録上の名前

種類ごとに金額を記録する区分を勘定といいます。たとえば材料、仕掛品、製品、現金、売上原価などです。勘定記録や仕訳の左側を借方、右側を貸方と呼びます。日常語の「借りた」「貸した」の意味だけで読まず、まず左右の位置を表す名称として覚えます。

資産は、会社が持つ現金や、これから使ったり販売したりする材料・製造途中のもの・完成品などです。原価が未消費・未販売の在庫に残る間は資産に記録し、販売した分を費用へ移します。費用は、ここでは当月の売上などに対応させて差し引く金額です。

材料・仕掛品・製品・現金は資産の勘定です。このレッスンの基本的な記録では、資産の増加を借方へ、減少を貸方へ書きます。費用である売上原価の発生は借方です。収益である売上の発生は貸方へ記録します。仕訳では借方合計と貸方合計を同じ金額にします。

現金で材料12,000円を買った場合、材料が12,000円増え、現金が12,000円減ります。仕訳は借方「材料12,000」、貸方「現金12,000」です。現金が減ったという理由だけで直ちに費用へ入れず、材料という未消費の資産が増えたと記録します。

製造途中の物に対応する原価は仕掛品、完成したが未販売の物に対応する原価は製品です。製品という勘定は、販売するために仕入れた商品とは区別し、自社で製造した完成品に使います。ここでは未完成・完成・販売済みという段階が、別の勘定に対応することを中心に理解しましょう。

| 段階・記録先 | 増えるとき | 減るときの主な移動先 |
| --- | --- | --- |
| 材料 | 購入・受入れ | 製造で消費し仕掛品などへ |
| 仕掛品 | 製造原価の投入 | 完成して製品へ |
| 製品 | 完成品原価の受入れ | 販売され売上原価へ |
| 売上原価 | 販売した製品原価の計上 | このレッスンでは費用の発生額を求める |

<span id="worked-1"></span>

### 例題1：材料を買い、製造で使うまでを記録する

月初材料はゼロで、材料50,000円を現金で購入しました。このうち製品Aの製造に30,000円分を使い、他の消費はありません。すべてAに直接結び付く材料です。

購入時は、借方「材料50,000」、貸方「現金50,000」です。使用時は仕掛品が増え、材料が減るので、借方「仕掛品30,000」、貸方「材料30,000」です。二つの仕訳の借方・貸方は、それぞれ同額になっています。

材料残高は50,000−30,000＝20,000円です。消費した30,000円は仕掛品へ移り、まだ完成していない製品に対応します。材料残20,000円と仕掛品30,000円を合わせると50,000円で、購入した材料原価がどこにあるか説明できます。この時点で売上原価50,000円を記録すると、未使用分や未販売分まで費用へ入れてしまいます。

<span id="objective-2"></span>

## 直接費を仕掛品へ、間接費を集めて配賦する

材料費だけでなく、直接労務費と直接経費も製造に投入されると仕掛品へ集計します。原価の記録では、賃金や経費という勘定に集めた当月額を、直接分は仕掛品へ、間接分は製造間接費へ振り替える形が使われます。仕訳の前提として何の勘定へ集計済みかを読みます。

たとえば賃金勘定に当月製造分40,000円を集計済みとします。内訳が直接労務費30,000円、間接労務費10,000円という指定なら、借方「仕掛品30,000、製造間接費10,000」、貸方「賃金40,000」と振り替えます。賃金の現金支払いを同時にもう一度記録するのではなく、すでに集めた原価の行き先を分ける記録です。

共通の材料費や経費も製造間接費へ集めます。その後、製品別の配賦額を求め、借方「仕掛品」、貸方「製造間接費」で移します。このレッスンでは、実際に集めた製造間接費を全額配賦する条件で計算します。

<span id="worked-2"></span>

### 例題2：直接・間接を分けて製造へ集める

当月の材料消費は直接材料費24,000円、間接材料費4,000円です。賃金勘定に集計済みの製造分は直接労務費18,000円、間接労務費6,000円、経費勘定には共通製造経費10,000円が集計済みです。これらはすべて同じ製品群の当月製造原価で、集めた間接費を全額仕掛品へ配賦します。

材料消費の仕訳は借方「仕掛品24,000、製造間接費4,000」、貸方「材料28,000」です。賃金の振替は借方「仕掛品18,000、製造間接費6,000」、貸方「賃金24,000」。経費の振替は借方「製造間接費10,000」、貸方「経費10,000」です。

製造間接費へ集まった額は4,000＋6,000＋10,000＝20,000円です。全額配賦の仕訳は借方「仕掛品20,000」、貸方「製造間接費20,000」となります。仕掛品へ入った当月原価は直接分24,000＋18,000と配賦額20,000の合計62,000円です。材料28,000＋賃金24,000＋経費10,000＝62,000円とも一致します。

### 記録の左右を、原価の行き先から確かめる

材料から仕掛品へ移すとき、増える仕掛品が借方、減る材料が貸方です。仕掛品から製品へ移すときも、増える製品が借方、減る仕掛品が貸方です。移動先を先に決めてから左右を書くと、勘定名の丸暗記だけに頼らず確認できます。

製造間接費の配賦では、仕掛品へ原価を移し、集計用の製造間接費勘定を減らします。製造間接費20,000円を仕掛品へ移した後で、同じ20,000円を製造原価へ別に加えると二重になります。各段階に付け替えた金額と、新たに発生した原価を区別して追います。

<span id="objective-3"></span>

## 完成と販売は別の移動として記録する

製造が終わると、完成した部分の原価を仕掛品から製品へ移します。完成品原価45,000円なら、借方「製品45,000」、貸方「仕掛品45,000」です。未完成の部分は仕掛品に残ります。完成したというだけでは販売したことにならないため、この時点で売上原価へ全額移しません。

完成品を販売すると、売上を記録する側面と、売れた製品原価を費用にする側面があります。販売価格と原価は異なる金額なので、分けて記録します。代金の入金額が売上原価になるわけではありません。売上高から売上原価を引くことで、売上総利益へつながります。

<span id="worked-3"></span>

### 例題3：未完成・完成・販売済みの原価を分ける

月初仕掛品と月初製品はゼロです。当月の仕掛品投入原価は62,000円で、そのうち完成した製品の原価は50,000円です。完成品のうち原価35,000円分を現金55,000円で販売しました。他の取引はありません。

完成時の仕訳は借方「製品50,000」、貸方「仕掛品50,000」です。月末仕掛品は62,000−50,000＝12,000円となります。販売時は、売上について借方「現金55,000」、貸方「売上55,000」、原価について借方「売上原価35,000」、貸方「製品35,000」と記録します。

月末製品は50,000−35,000＝15,000円です。当月投入62,000円の行き先は、仕掛品12,000円、製品15,000円、売上原価35,000円となり、12,000＋15,000＋35,000＝62,000円で一致します。売上総利益は55,000−35,000＝20,000円です。投入原価62,000円を全額売上から引くと、残っている在庫27,000円まで費用にしてしまいます。


### 前月から引き継いだ原価も、今月の行き先へつながる

月初仕掛品は、前月までに投入した原価のうち未完成で残った部分です。今月完成すれば、前月の原価も含めた完成品原価として製品へ移ります。月初製品も、前月までに完成したが未販売だった原価で、今月売れば当月の売上原価へ移ります。前月から引き継いだ原価も含め、今月どう動いたかを追います。

<span id="worked-4"></span>

### 例題4：前月繰越を含む流れを一枚の表へする

月初材料18,000円、当月材料購入72,000円、当月材料消費64,000円です。月初仕掛品14,000円、当月の材料以外の製造原価は46,000円、当月完成原価100,000円です。月初製品20,000円、当月売上原価92,000円です。他の増減はありません。

材料は18,000＋72,000−64,000＝26,000円が月末に残ります。仕掛品への当月投入は材料64,000＋その他46,000＝110,000円です。月初14,000円と合わせた124,000円から完成原価100,000円を移すので、月末仕掛品は24,000円です。製品は月初20,000円＋完成100,000円−売上原価92,000円＝28,000円です。

全体の照合では、月初在庫18,000＋14,000＋20,000＝52,000円に、新たな購入72,000円と材料以外の投入46,000円を加え、170,000円とします。行き先は月末材料26,000円、月末仕掛品24,000円、月末製品28,000円、売上原価92,000円で、合計170,000円です。材料消費64,000円や完成原価100,000円は在庫間の移動なので、この全体計算へ新規発生分としてもう一度足しません。

### 仕訳の金額は、売価と原価を混ぜない

原価12,000円の製品を現金20,000円で売る場合、現金と売上の仕訳は20,000円、売上原価と製品の仕訳は12,000円です。借方と貸方は各仕訳の中で一致しますが、二つの仕訳が同じ金額になる必要はありません。売価と原価の差8,000円が売上総利益です。

資料に売価しかないとき、売上原価を同額とは決められません。製品の原価に関する別の資料が必要です。同様に、原価だけ分かっても売価は確定しません。二つの側面を分けて記録する意味を理解すると、「売上が増えた」「在庫が減った」という両方の動きを、違う金額のまま正しく追えるようになります。


### 左右が一致しても、勘定名は別に確かめる

借方と貸方の合計一致は基本の検算ですが、それだけで仕訳の内容すべてが正しいとは限りません。材料を使ったときに、借方「製品10,000」、貸方「材料10,000」と書けば左右は一致します。しかし、まだ製造途中という条件なら、移動先は製品でなく仕掛品です。金額の一致と、段階に合う勘定の選択を別々に確認します。

同じように、完成原価と販売価格を取り違えても左右だけを合わせることはできてしまいます。仕訳を点検するときは、最初に取引の段階を言葉で確かめ、次に増える勘定と減る勘定、最後に金額を見ます。仕訳の形を覚える練習と、何が増減したか説明する練習を一緒に進めましょう。

<section class="guided-lesson" id="guided-cost-flow" aria-labelledby="guided-cost-flow-title">
<h3 id="guided-cost-flow-title">途中で確認　完成と販売を訂正し、製品残高へつなぐ</h3>
<p id="guided-cost-flow-prompt">訂正前の月末製品残高は26,000円です。その中には、実際には月末未完成だった4,800円を完成と記録した分が含まれています。また、当月販売分の原価2,300円が二重に製品残高から引かれていました。訂正後の月末製品残高はいくらですか。</p>
<form data-guided-practice data-expected="23500" data-guided-hint="未完成分は製品から仕掛品へ戻します。販売の二重記録を取り消すと、その原価は製品へ一度戻ります。" aria-labelledby="guided-cost-flow-title" aria-describedby="guided-cost-flow-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-cost-flow-input">答え（円）</label> <input id="guided-cost-flow-input" name="answer" aria-describedby="guided-cost-flow-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>26,000−4,800＋2,300＝23,500円です。仕掛品は4,800円増え、売上原価は2,300円減ります。</p>
</details>
</section>

<span id="monthly-cost-reconciliation"></span>

## 月次資料をつなぎ、原価の移動を検算する

残高のある勘定では、**月初残高＋当月増加＝当月減少＋月末残高**の関係が成り立ちます。材料の減少を調べると消費額が分かり、仕掛品の減少を調べると完成原価が分かります。製品の減少については、取り崩した理由が販売だけなら、同じ式で売上原価が求められます。

集計済みの労務費や経費も使う場合は、材料の消費額と合わせて、製品に直接集計する分と製造間接費へ集める分を区別します。当月投入には、直接費と、当月の仕掛品に配賦した間接費が入ります。仕掛品に入れた原価が完成、販売へ移る順に、残高表の行を埋めると計算の抜けを見つけやすくなります。

### 例題5　材料の入庫から、販売分の原価までを一つにつなぐ

月初材料18,000円、当月の材料購入62,000円、月末材料25,000円です。材料の減少は製造での消費だけで、払出票から直接材料費が45,000円と分かっています。当月の労務費は48,000円（直接36,000円）、経費の製造分は17,000円（直接5,000円）でした。製造間接費は全額を当月の仕掛品へ配賦します。

材料の消費額は18,000＋62,000−25,000＝55,000円です。うち直接分が45,000円なので、共通で使った材料は10,000円。直接費の計は45,000＋36,000＋5,000＝86,000円、製造間接費は10,000＋12,000＋12,000＝34,000円です。合わせた120,000円が当月の仕掛品への投入です。

ここから先は月末の現物確認に基づく資料を使います。月初仕掛品14,000円、月末仕掛品18,000円、月初製品27,000円、月末製品33,000円で、完成と販売以外に製造途中の品や完成品の減少はありません。

<figure id="monthly-cost-ledger">
<figcaption>月次の残高表。太字の金額が、次の行に引き継がれます。単位は円です。</figcaption>
<div class="table-scroll" role="region" aria-label="月次の残高表。横にスクロールできます" tabindex="0">
<table>
<thead><tr><th scope="col">勘定</th><th scope="col">月初</th><th scope="col">当月増加</th><th scope="col">当月減少</th><th scope="col">月末</th></tr></thead>
<tbody>
<tr><th scope="row">材料</th><td>18,000</td><td>購入 62,000</td><td><strong>消費 55,000</strong></td><td>25,000</td></tr>
<tr><th scope="row">仕掛品</th><td>14,000</td><td><strong>投入 120,000</strong></td><td><strong>完成 116,000</strong></td><td>18,000</td></tr>
<tr><th scope="row">製品</th><td>27,000</td><td><strong>完成 116,000</strong></td><td><strong>売上原価 110,000</strong></td><td>33,000</td></tr>
</tbody>
</table>
</div>
</figure>

材料の55,000円は労務費48,000円、経費17,000円と合わさり、仕掛品への投入120,000円になります。仕掛品は14,000＋120,000−18,000＝116,000円が完成したので、借方「製品116,000」・貸方「仕掛品116,000」です。この同じ116,000円が製品の増加に現れます。製品は27,000＋116,000−33,000＝110,000円が販売分なので、借方「売上原価110,000」・貸方「製品110,000」と記録します。

当月の売上高が154,000円、販売費及び一般管理費が19,000円なら、売上総利益は44,000円、営業利益は25,000円です。売上高154,000円は売上の記録に使う金額であり、製品の帳簿から減らす金額には売上原価110,000円を用います。

全体では、月初の在庫59,000円に新規投入の62,000＋48,000＋17,000円を足した186,000円が出発点です。月末在庫の76,000円（25,000＋18,000＋33,000）と売上原価110,000円の合計も186,000円。行と全体を両方検算すると、完成原価を新規投入に重ねて加える誤りに気付けます。販売費や一般管理費は製造や在庫の金額と分けておきます。

<p>当月に販売した製品の原価6,000円が、月末製品33,000円に誤って含まれていました。この販売の売上は当月の売上高154,000円に計上済みです。販管費は正しいものとして、どの仕訳で在庫を直し、営業利益はいくらになるか考えてください。</p>
<details id="try-monthly-cost-correction">
<summary>販売した製品が残高に含まれた場合の解答を開く</summary>
<p>借方「売上原価6,000」・貸方「製品6,000」で、売った製品の原価を在庫から費用へ移します。月末製品は27,000円、売上原価は116,000円です。売上は計上済みなので、売上総利益は154,000−116,000＝38,000円、営業利益は38,000−19,000＝19,000円。製品の残高が6,000円減った一方で売上原価が6,000円増え、全体の合計186,000円は保たれます。</p>
</details>

<span id="worked-cost-flow-two-errors"></span>

### 例題　完成額と売上原価の両方に誤りがあるときの戻し方

工場の月初仕掛品は12,000円、当月に投入した製造費は60,000円です。完成検査の記録では、当月中に完成した製品の原価は52,000円。担当者は、翌月初めに完成した別の製品8,000円も当月に振り替えました。月初製品は9,000円です。出荷記録から当月販売分の原価は44,000円と確認できていますが、このうち5,000円の一件を重ねて記録しました。他に増減はありません。

<figure id="cb2-cost-flow-product-ledger" data-cb-visual-type="ledger"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 345" width="432" height="345" role="img" aria-labelledby="cb2-cost-flow-product-ledger-title cb2-cost-flow-product-ledger-desc"><title id="cb2-cost-flow-product-ledger-title">製品勘定の借方と貸方</title><desc id="cb2-cost-flow-product-ledger-desc">左は月初9000円と完成52000円、右は販売分44000円と月末17000円。原価52,000円が正しく完成した場合の製品勘定。左の利用可能原価61,000円を、販売分44,000円と月末残高17,000円へ分けています。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="216" y="31" font-size="20" text-anchor="middle" fill="currentColor">製品勘定：正しい残高を照合する</text><path d="M24 57H408 M216 57V285" stroke="var(--muted)" stroke-width="2"/><text x="32" y="85" font-size="18" text-anchor="start" fill="currentColor">借方：増加</text><text x="232" y="85" font-size="18" text-anchor="start" fill="currentColor">貸方：減少など</text><text x="32" y="122" font-size="18" text-anchor="start" fill="currentColor">月初残高</text><text x="199" y="150" font-size="20" text-anchor="end" fill="currentColor">9,000円</text><text x="32" y="195" font-size="18" text-anchor="start" fill="currentColor">当月完成</text><text x="199" y="223" font-size="20" text-anchor="end" fill="currentColor">52,000円</text><text x="232" y="122" font-size="18" text-anchor="start" fill="currentColor">売上原価へ</text><text x="400" y="150" font-size="20" text-anchor="end" fill="currentColor">44,000円</text><text x="232" y="195" font-size="18" text-anchor="start" fill="currentColor">月末に残る</text><text x="400" y="223" font-size="20" text-anchor="end" fill="currentColor">17,000円</text><text x="216" y="317" font-size="18" text-anchor="middle" fill="currentColor">9,000＋52,000＝44,000＋17,000</text></g></svg><figcaption>原価52,000円が正しく完成した場合の製品勘定。左の利用可能原価61,000円を、販売分44,000円と月末残高17,000円へ分けています。</figcaption></figure>

<figure id="cost-flow-two-errors">
<figcaption>二つの誤記録を別々にたどると、残高の差を説明できる</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="誤った残高と訂正後の残高">

| 月末の集計項目 | 訂正前 | 訂正後 |
| --- | ---: | ---: |
| 仕掛品 | 12,000円 | 20,000円 |
| 製品 | 20,000円 | 17,000円 |
| 当月の売上原価 | 49,000円 | 44,000円 |
| 合計 | 81,000円 | 81,000円 |

</div>
</figure>

まず、完成とされた8,000円を製品から仕掛品へ戻します。製品が減り仕掛品が増えるので、借方は仕掛品、貸方は製品です。次に、販売分として二度動かした5,000円を売上原価から製品へ戻します。この訂正は借方が製品、貸方が売上原価です。完成済みかどうかは完成検査の書類、販売済みかどうかは出荷記録から判定します。

訂正後の仕掛品は12,000＋60,000−52,000＝20,000円。製品は9,000＋52,000−44,000＝17,000円です。製品は訂正前20,000円から8,000円減り、別の訂正で5,000円増えるため、差し引き3,000円減ります。二つの誤りが一部相殺されるため、3,000円だけの振替では仕掛品と売上原価を同時に直せません。売上の記録が正しければ、売上原価が5,000円減る分、売上総利益は5,000円増えます。

どちらの表でも、月初仕掛品12,000円、月初製品9,000円、当月製造費60,000円の合計81,000円は保たれます。合計検算を終えたら、完成・販売の記録を順に点検し、原価が当月のどこに残るかを決めます。


<section class="cb-visual-lab" id="cb2-cost-flow-visual-lab" data-cb-lab aria-labelledby="cb2-cost-flow-lab-title"><h3 id="cb2-cost-flow-lab-title">合計が一致した記録を、段階ごとに訂正する</h3><p>月初仕掛品12,000円、月初製品9,000円、当月製造費60,000円の例題です。原価が新たに増える処理と、記録先を移す処理を区別します。</p><fieldset data-cb-lab-controls hidden><legend>条件を比べる</legend><label for="cb2-cost-flow-control-wrong"><input id="cb2-cost-flow-control-wrong" type="radio" name="cb2-cost-flow-case" value="wrong" data-cb-lab-choice checked> 二つの誤記録が残る</label><label for="cb2-cost-flow-control-completion"><input id="cb2-cost-flow-control-completion" type="radio" name="cb2-cost-flow-case" value="completion" data-cb-lab-choice> 未完成8,000円を戻す</label><label for="cb2-cost-flow-control-correct"><input id="cb2-cost-flow-control-correct" type="radio" name="cb2-cost-flow-case" value="correct" data-cb-lab-choice> 販売の重複5,000円も直す</label></fieldset><div data-cb-lab-state="wrong" data-cb-lab-label="二つの誤記録が残る" data-cb-lab-summary="未完成8,000円を完成扱いし、販売原価5,000円も二重に引いた記録です。合計81,000円は合いますが、三つの行き先が誤っています。"><figure id="cb2-cost-flow-case-wrong" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 276" width="432" height="276" role="img" aria-labelledby="cb2-cost-flow-case-wrong-title cb2-cost-flow-case-wrong-desc"><title id="cb2-cost-flow-case-wrong-title">同じ原価81,000円の行き先</title><desc id="cb2-cost-flow-case-wrong-desc">仕掛品12,000円、製品20,000円、売上原価49,000円。未完成8,000円を完成扱いし、販売原価5,000円も二重に引いた記録です。合計81,000円は合いますが、三つの行き先が誤っています。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="28" font-size="20" text-anchor="start" fill="currentColor">同じ原価81,000円の行き先</text><rect x="24.0000" y="52" width="56.8889" height="40" fill="var(--teal)" stroke="var(--paper)"/><rect x="80.8889" y="52" width="94.8148" height="40" fill="var(--blue-accent)" stroke="var(--paper)"/><rect x="175.7037" y="52" width="232.2963" height="40" fill="var(--amber)" stroke="var(--paper)"/><text x="24" y="118" font-size="18" text-anchor="start" fill="currentColor">合計 81,000円</text><rect x="24" y="139" width="16" height="16" fill="var(--teal)"/><text x="50" y="153" font-size="18" text-anchor="start" fill="currentColor">仕掛品</text><text x="410" y="153" font-size="18" text-anchor="end" fill="currentColor">12,000円</text><rect x="24" y="171" width="16" height="16" fill="var(--blue-accent)"/><text x="50" y="185" font-size="18" text-anchor="start" fill="currentColor">製品</text><text x="410" y="185" font-size="18" text-anchor="end" fill="currentColor">20,000円</text><rect x="24" y="203" width="16" height="16" fill="var(--amber)"/><text x="50" y="217" font-size="18" text-anchor="start" fill="currentColor">売上原価</text><text x="410" y="217" font-size="18" text-anchor="end" fill="currentColor">49,000円</text></g></svg><figcaption>未完成8,000円を完成扱いし、販売原価5,000円も二重に引いた記録です。合計81,000円は合いますが、三つの行き先が誤っています。</figcaption></figure></div><div data-cb-lab-state="completion" data-cb-lab-label="未完成8,000円を戻す" data-cb-lab-summary="製品から仕掛品へ8,000円を戻すと、仕掛品20,000円、製品12,000円です。売上原価の重複はまだ49,000円に残っています。" hidden><figure id="cb2-cost-flow-case-completion" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 276" width="432" height="276" role="img" aria-labelledby="cb2-cost-flow-case-completion-title cb2-cost-flow-case-completion-desc"><title id="cb2-cost-flow-case-completion-title">同じ原価81,000円の行き先</title><desc id="cb2-cost-flow-case-completion-desc">仕掛品20,000円、製品12,000円、売上原価49,000円。製品から仕掛品へ8,000円を戻すと、仕掛品20,000円、製品12,000円です。売上原価の重複はまだ49,000円に残っています。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="28" font-size="20" text-anchor="start" fill="currentColor">同じ原価81,000円の行き先</text><rect x="24.0000" y="52" width="94.8148" height="40" fill="var(--teal)" stroke="var(--paper)"/><rect x="118.8148" y="52" width="56.8889" height="40" fill="var(--blue-accent)" stroke="var(--paper)"/><rect x="175.7037" y="52" width="232.2963" height="40" fill="var(--amber)" stroke="var(--paper)"/><text x="24" y="118" font-size="18" text-anchor="start" fill="currentColor">合計 81,000円</text><rect x="24" y="139" width="16" height="16" fill="var(--teal)"/><text x="50" y="153" font-size="18" text-anchor="start" fill="currentColor">仕掛品</text><text x="410" y="153" font-size="18" text-anchor="end" fill="currentColor">20,000円</text><rect x="24" y="171" width="16" height="16" fill="var(--blue-accent)"/><text x="50" y="185" font-size="18" text-anchor="start" fill="currentColor">製品</text><text x="410" y="185" font-size="18" text-anchor="end" fill="currentColor">12,000円</text><rect x="24" y="203" width="16" height="16" fill="var(--amber)"/><text x="50" y="217" font-size="18" text-anchor="start" fill="currentColor">売上原価</text><text x="410" y="217" font-size="18" text-anchor="end" fill="currentColor">49,000円</text></g></svg><figcaption>製品から仕掛品へ8,000円を戻すと、仕掛品20,000円、製品12,000円です。売上原価の重複はまだ49,000円に残っています。</figcaption></figure></div><div data-cb-lab-state="correct" data-cb-lab-label="販売の重複5,000円も直す" data-cb-lab-summary="売上原価から製品へ5,000円を戻すと、製品17,000円、売上原価44,000円です。完成記録と販売記録の両方へ照合して訂正を終えます。" hidden><figure id="cb2-cost-flow-case-correct" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 276" width="432" height="276" role="img" aria-labelledby="cb2-cost-flow-case-correct-title cb2-cost-flow-case-correct-desc"><title id="cb2-cost-flow-case-correct-title">同じ原価81,000円の行き先</title><desc id="cb2-cost-flow-case-correct-desc">仕掛品20,000円、製品17,000円、売上原価44,000円。売上原価から製品へ5,000円を戻すと、製品17,000円、売上原価44,000円です。完成記録と販売記録の両方へ照合して訂正を終えます。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="28" font-size="20" text-anchor="start" fill="currentColor">同じ原価81,000円の行き先</text><rect x="24.0000" y="52" width="94.8148" height="40" fill="var(--teal)" stroke="var(--paper)"/><rect x="118.8148" y="52" width="80.5926" height="40" fill="var(--blue-accent)" stroke="var(--paper)"/><rect x="199.4074" y="52" width="208.5926" height="40" fill="var(--amber)" stroke="var(--paper)"/><text x="24" y="118" font-size="18" text-anchor="start" fill="currentColor">合計 81,000円</text><rect x="24" y="139" width="16" height="16" fill="var(--teal)"/><text x="50" y="153" font-size="18" text-anchor="start" fill="currentColor">仕掛品</text><text x="410" y="153" font-size="18" text-anchor="end" fill="currentColor">20,000円</text><rect x="24" y="171" width="16" height="16" fill="var(--blue-accent)"/><text x="50" y="185" font-size="18" text-anchor="start" fill="currentColor">製品</text><text x="410" y="185" font-size="18" text-anchor="end" fill="currentColor">17,000円</text><rect x="24" y="203" width="16" height="16" fill="var(--amber)"/><text x="50" y="217" font-size="18" text-anchor="start" fill="currentColor">売上原価</text><text x="410" y="217" font-size="18" text-anchor="end" fill="currentColor">44,000円</text></g></svg><figcaption>売上原価から製品へ5,000円を戻すと、製品17,000円、売上原価44,000円です。完成記録と販売記録の両方へ照合して訂正を終えます。</figcaption></figure></div><p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>三つの条件と理由を読む</summary><dl><dt>二つの誤記録が残る</dt><dd>未完成8,000円を完成扱いし、販売原価5,000円も二重に引いた記録です。合計81,000円は合いますが、三つの行き先が誤っています。</dd><dt>未完成8,000円を戻す</dt><dd>製品から仕掛品へ8,000円を戻すと、仕掛品20,000円、製品12,000円です。売上原価の重複はまだ49,000円に残っています。</dd><dt>販売の重複5,000円も直す</dt><dd>売上原価から製品へ5,000円を戻すと、製品17,000円、売上原価44,000円です。完成記録と販売記録の両方へ照合して訂正を終えます。</dd></dl></details></section>

<span id="worked-transfer"></span>

### 例題　仕掛品と製品の合計は同じなのに、完成への振替が足りない

月初の仕掛品は15,000円、当月に製造へ投入した額は70,000円です。月末の仕掛品は現場の記録で21,000円と確認できたので、完成した分は15,000＋70,000−21,000＝64,000円です。ところが帳簿では59,000円だけ仕掛品から製品へ移していました。月初製品は8,000円、販売済みの原価56,000円は正しく振り替えてあるとします。

| 月末の勘定 | 帳簿にある額 | 正しい額 | 確かめること |
| --- | ---: | ---: | --- |
| 仕掛品 | 26,000円 | 21,000円 | すでに完成した5,000円が残っている |
| 製品 | 11,000円 | 16,000円 | 受け取るべき5,000円が足りない |
| 合計 | 37,000円 | 37,000円 | 合計だけでは振替の漏れは分からない |

訂正の仕訳は借方「製品」5,000円、貸方「仕掛品」5,000円です。工場が使った原価を増やす処理ではなく、完成した分の記録先を直す処理です。続けて製品の欄を8,000＋64,000−56,000＝16,000円と確かめれば、完成記録と販売記録を別々に照合できます。

<details>
<summary>完成への振替が5,000円多すぎた場合</summary>
<p>製品に過大計上された5,000円を仕掛品へ戻します。借方は「仕掛品」、貸方は「製品」です。原価の移動元が逆なので、仕訳の左右も逆になります。</p>
</details>

## 原価の移動を、自分の言葉と仕訳で確認する

案内付きで一問解きます。月初仕掛品10,000円、当月投入80,000円、完成原価70,000円なら、月末仕掛品は10,000＋80,000−70,000＝20,000円です。完成の仕訳は借方「製品70,000」、貸方「仕掛品70,000」。これは70,000円の新しい現金支払いではなく、完成した原価の移動を示します。

自力で次を計算し、移動の仕訳を書いてください。月初仕掛品8,000円、当月投入92,000円、月末仕掛品15,000円です。月初製品12,000円、月末製品17,000円で、当月販売分の売上は120,000円です。他の増減や原価はありません。

完成原価は8,000＋92,000−15,000＝85,000円です。借方「製品85,000」、貸方「仕掛品85,000」と記録します。売上原価は12,000＋85,000−17,000＝80,000円で、借方「売上原価80,000」、貸方「製品80,000」となります。売上総利益は120,000−80,000＝40,000円です。月初在庫20,000円と当月投入92,000円の合計112,000円が、月末在庫32,000円と売上原価80,000円へ分かれるところまで照合しましょう。

次は[原票から製品別原価表を作り直す章](../cb2-cost-sheet-audit/)で、材料・作業・請求書を一緒に読みます。製造の合計が一致している表を点検し、製品別の在庫と売上原価を訂正します。

末尾の入力式練習では、借方と貸方にそれぞれ勘定名と金額を記入します。両側の合計を同額にそろえ、使わない行は空欄のままにします。これは原価の動きを自分で組み立てるための学習用練習です。本番形式の模試は、公式の選択式に合わせて別に用意しています。

## 公式資料で確かめる

- [日本商工会議所・原価計算初級の出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)
- [日本商工会議所・上位級とのつながり](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)

出題範囲の確認日：2026年12月2日。数値・企業例・練習問題は当サイトで作成しています。
