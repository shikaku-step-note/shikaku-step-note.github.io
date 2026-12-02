---
{"stableId":"cb2-cost-sheet-audit","qualification":"cost-beginner","title":"製品別原価計算表の作り方｜原票の照合と誤りの訂正","description":"材料の払出票・作業票・外注明細から製品別原価計算表を作り直す原価計算初級の例題。合計が合っていても残る配賦の誤りを見つけ、在庫と売上原価を訂正します。","order": 14,"minutes":107,"sample":false,"updated":"2026-12-02","unit":2,"syllabus":[1,3],"scopeLabel":"原価計算初級・現行の公式出題範囲","subject":"cost","objectives":["原票を読み、製品別の直接費・工場共通費・製造外の費用を整理する","製品別原価表を復元し、合計では見えない分類や配賦の誤りを説明する","訂正後の製品別原価を販売分と在庫に分け、売上原価への影響を照合する"],"prerequisite":"材料消費額、消費賃率、配賦率、仕掛品・製品・売上原価の振替を扱うユニット2の前4章を読みます。","keywords":["製品別原価計算表","原価計算表の作り方","製品別原価の例題","原価明細表","配賦の誤り","原価の検算"],"glossary":[],"inlineGlossary":[{"id":"cost-sheet","term":"製品別原価計算表","definition":"製品ごとに直接費と配賦した製造間接費を並べ、原価を集める表。"},{"id":"source-record","term":"原票","definition":"材料を使った量、担当者の作業時間など、集計前の事実を記録した資料。"},{"id":"reconciliation","term":"照合","definition":"同じ取引を表す資料を、製品名、日付、量、金額などで突き合わせること。"}]}
---

<span id="first-reading"></span>

製品別の原価は、材料の払出票や作業日報などの<a class="lesson-term" data-lesson-term href="#lesson-term-source-record">原票</a>が出発点です。明細にある製品名、使った数量、金額を見て、製品ごとの直課額と共通費に分けます。集計した結果を、製品を列に並べた<a class="lesson-term" data-lesson-term href="#lesson-term-cost-sheet">製品別原価計算表</a>に記入します。

記入後は、製品別の欄と元の原票を突き合わせて<a class="lesson-term" data-lesson-term href="#lesson-term-reconciliation">照合</a>します。Aに付けるべき原価をBの欄へ入れても、工場全体の合計は変わりません。製品ごとの金額が変われば、製品別の販売割合によって、売上原価や在庫に残る額も変わります。そこで、合計のほかに、各欄へ入れた根拠を原票までさかのぼります。

この章では、材料の払出票と返却票、作業票、外注の明細から製品別原価表を作り、金額が合っているように見える集計表を直します。先に [材料の消費額](../cb2-materials/)、[作業時間と経費](../cb2-labor-expenses/)、[配賦率](../cb2-allocation/)、[仕掛品から売上原価への振替](../cb2-cost-flow/) を学んでおくと、途中の計算を確認しながら進められます。

<span id="objective-1"></span>

## 製品別の列を作り、明細をどこへ集めるか決める

**原票**は、いつ、何を、どの製品などに使ったかを記録した資料です。金額が書かれていなくても、数量と単価がそろえば原価に換算できます。製品に直接結び付く記録は、その製品へ**直課**します。複数の製品のために使った製造費は共通費として集め、指定された基準で**配賦**します。販売のための費用は、製品別原価表の外で集計してください。

製品AとBを加工する工場の1か月を考えます。材料は月初10kgと当月受入40kgで、消費単価は500円/kg。作業の消費賃率は一律2,000円/時間です。当月の材料と作業について、下の表にある動き以外はありません。外注請求書は全額当月分で、他の当月製造費はありません。製造間接費は製品別の直接作業時間で全額配賦します。

<figure id="cost-sheet-records">
<figcaption>原票と、製品別に金額を集計する前に確かめる資料</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="材料・作業・外注の原票">

| 原票 | 記録の抜粋 |
| --- | --- |
| 材料の払出票と返却票 | A向け払出18kg、未使用で2kg倉庫へ返却。B向け20kg、工場共通4kgはいずれも全量消費 |
| 作業票 | Aの加工4時間、Bの加工6時間、両製品共用設備の点検1時間 |
| 外注請求書 | 両製品の共用設備点検6,000円、Bにだけ行った外注加工3,000円、売場の作業1,000円 |

</div>
</figure>

<span id="worked-1"></span>

### 例題1　材料の帳尻を合わせてから、製品別の金額にする

Aへは18kgを運びましたが、製造で使ったのは倉庫へ戻した2kgを除く16kgです。Bは20kg、工場共通は4kg。当月消費は40kgで、利用可能量50kgのうち10kgが倉庫に残ります。Aで使った8,000円はA列、Bで使った10,000円はB列、共通材料2,000円は共通費に入ります。利用可能額25,000円が消費20,000円と残高5,000円に分かれると確認してください。Aの使った金額と倉庫に残った材料を同時に点検できる検算です。

作業票には三つの活動があります。AとBの加工に当たる4時間と6時間を金額にすると、それぞれ8,000円と12,000円。点検1時間の2,000円は工場で働いた時間に対応しますが、AとBのどちらを加工したかは示していないため、共通費です。配賦基準の「製品別の直接作業時間」には4＋6＝10時間を使います。点検まで含めた11時間は、人件費の総額を照合するときに使う数字です。

外注の明細も、請求先や勘定名だけでは分類できません。B専用加工3,000円はBの直接経費、共用設備点検6,000円は製造間接費。売場作業1,000円は販売費です。自社の点検作業2,000円と外注点検6,000円は別の記録で、どちらも共用設備のために発生しました。両方を共通費に含めます。

<span id="objective-2"></span>

## 製品別原価表を復元し、合計の一致と分類の正しさを別々に確かめる

製品別原価表では、材料費・労務費・経費を**どの資源を使ったか**で分けたうえで、直接分は製品列に記入します。共通分は配賦額として1回だけ加えます。配賦した後で共通費を再び足すと、同じ原価を二重に含めることになります。

<span id="worked-2"></span>

### 例題2　原票から表を作り直し、合計だけでは見えない誤りを見つける

製造間接費は共通材料2,000円、共通作業2,000円、共用設備の外注点検6,000円を合わせた10,000円です。10時間で割ると配賦率は1,000円/時間。配賦額はAが4,000円、Bが6,000円となります。

<figure id="cost-sheet-reconstruction">
<figcaption>原票から作り直した製品別原価表と、照合前の表</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="正しい配賦と誤った配賦の比較">

| 項目 | 製品A | 製品B | 合計 |
| --- | ---: | ---: | ---: |
| 直接材料費 | 8,000円 | 10,000円 | 18,000円 |
| 直接労務費 | 8,000円 | 12,000円 | 20,000円 |
| 直接経費 | 0円 | 3,000円 | 3,000円 |
| 製造間接費の配賦額 | 4,000円 | 6,000円 | 10,000円 |
| 復元した製品別原価 | **20,000円** | **31,000円** | **51,000円** |
| 照合前の製品別原価 | 21,200円 | 29,800円 | 51,000円 |

</div>
</figure>

作成途中の表ではBの直接経費の欄が空白で、共通費13,000円を10時間で配賦していました。計算をたどると、配賦率1,300円/時間でAに5,200円、Bに7,800円を付けています。誤りの出所は明細上のB専用加工費3,000円。共通費に入れたことで、本来Bだけが負担する金額のうち1,200円をAへ移してしまいました。

両方の表で工場全体の51,000円は一致します。「費用を一度ずつ拾ったか」は検算できますが、「正しい製品に付けたか」までは分かりません。配賦率に違和感があれば、まず分子の共通費を元の明細へ戻し、次に分母の10時間を作業票の直課行に照合します。共通費から3,000円を外すだけでは原価が不足するため、同額をBの直接経費へ入れるところまでが訂正です。

<span id="objective-3"></span>

## 製品別原価の訂正を、販売分と残った分に反映する

製品が完成したときは仕掛品から製品へ、販売したときは販売分を製品から売上原価へ振り替えます。完成品の総額が変わらなくても、売れ方が製品ごとに異なると、売上原価と製品残高の内訳は変わります。先に製品別の単価を求め、製品ごとの売れた数と残った数に掛けてください。

<span id="worked-3"></span>

### 例題3　同じ製造合計から異なる売上原価になる理由を説明する

月初・月末に仕掛品はなく、月初に製品在庫もありません。AとBを各10個完成させ、Aを8個、Bを5個販売しました。各製品の1個当たり原価は製品内では均一です。正しい表の単価はA2,000円、B3,100円。販売分はA16,000円・B15,500円で、売上原価は31,500円です。残る製品はA2個とB5個なので、製品残高は4,000＋15,500＝19,500円。完成原価51,000円を販売分と残高に分けられています。

照合前の表を使うと、A2,120円×8個＋B2,980円×5個＝31,860円が売上原価となり、残る製品は19,140円。訂正すると売上原価は360円減り、製品残高は360円増えます。売上高や販管費に訂正がなければ、売上総利益と営業利益はともに360円増えます。

別の確かめ方もあります。誤った表では原価1,200円がBからAへ移っています。Aは80％、Bは50％を当月に売ったので、同じ1,200円でも販売分への移り方に差が出ます。1,200円×（80％−50％）＝360円が、売上原価の過大額。計算表を直してから作った答えと一致します。両製品の販売割合が同じなら、この振り分けの誤りは当月の売上原価合計に表れません。その場合も製品別の原価と利益は別々に確かめます。

### 応用　製造に着手したままの金額を完成原価から外す

同じA・Bの当月製造投入額51,000円でも、月末にBの仕掛品6,200円が残ると資料で指定されていれば、完成へ振り替えるのは44,800円です。A20,000円、B31,000−6,200＝24,800円と分けます。完成数や販売数が示されれば、この完成原価から販売分を計算できます。元の例と完成数が同じとは限らないため、そこから先は新しい設問の数量を確かめてください。[仕掛品の月末残高](../cb2-wip/)では、繰越分を含む場合も扱います。

<span id="worked-transfer"></span>

<figure id="cb2-cost-sheet-audit-original-document" data-cb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 329" width="432" height="329" role="img" aria-labelledby="cb2-cost-sheet-audit-original-document-title cb2-cost-sheet-audit-original-document-desc"><title id="cb2-cost-sheet-audit-original-document-title">加工原票 加17</title><desc id="cb2-cost-sheet-audit-original-document-desc">製品番号はA専用。当月の加工費は3,000円。A直接費18,000円の内訳はこの原票を含む。共通費一覧15,000円の内訳は同じ原票番号が再掲されている。番号が同じ明細を、二つの独立した支出として加えないための照合資料です。A専用の金額は直接費の側へ一度残します。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><path d="M16 12H386L416 42V317H16Z M386 12V42H416" fill="var(--paper)" stroke="var(--muted)" stroke-width="2"/><text x="32" y="46" font-size="21" text-anchor="start" fill="currentColor">加工原票 加17</text><text x="32" y="73" font-size="18" text-anchor="start" fill="currentColor">学習用の架空資料</text><path d="M32 84H398" stroke="var(--muted)"/><text x="32" y="110" font-size="18" text-anchor="start" fill="currentColor">製品番号</text><text x="398" y="135" font-size="19" text-anchor="end" fill="currentColor">A専用</text><text x="32" y="166" font-size="18" text-anchor="start" fill="currentColor">当月の加工費</text><text x="398" y="191" font-size="19" text-anchor="end" fill="currentColor">3,000円</text><text x="32" y="222" font-size="18" text-anchor="start" fill="currentColor">A直接費18,000円の内訳</text><text x="398" y="247" font-size="19" text-anchor="end" fill="currentColor">この原票を含む</text><text x="32" y="278" font-size="18" text-anchor="start" fill="currentColor">共通費一覧15,000円の内訳</text><text x="398" y="303" font-size="19" text-anchor="end" fill="currentColor">同じ原票番号が再掲されている</text></g></svg><figcaption>番号が同じ明細を、二つの独立した支出として加えないための照合資料です。A専用の金額は直接費の側へ一度残します。</figcaption></figure>

### 例題　原票番号を使って二重集計を解消する

Aの直接費18,000円、Bの直接費27,000円に対し、工場共通の一覧には15,000円が載っています。照合すると、Aの18,000円に含めたA専用加工の原票（加17、3,000円）が、共通の一覧にも一行ありました。残る共通費はA対Bを1対2で配賦する指定です。

| 集計する欄 | 集計表にある額 | 原票「加17」を確認した後 |
| --- | ---: | ---: |
| Aの直接費 | 18,000円 | 18,000円（専用なので残す） |
| Bの直接費 | 27,000円 | 27,000円 |
| 共通費 | 15,000円 | 12,000円（同じ原票の3,000円を外す） |
| 集計する原価 | 60,000円 | 57,000円 |

配賦額はA4,000円、B8,000円で、訂正後の完成原価はA22,000円、B35,000円です。訂正前の集計では、Aの欄に3,000円の一部がもう一度配賦されていただけでなく、Bにも本来は負担しない一部が入っていました。訂正後の合計57,000円は、元の原票を重複なく足し直した金額です。

月初在庫と月初・月末の仕掛品がなく、各10個を完成させ、Aを5個、Bを2個販売したとします。製品内の単価が一様なら、訂正後の売上原価はA11,000円とB7,000円の合計18,000円、残った製品は39,000円です。訂正前の売上原価18,900円との差900円だけが、当月の売上原価に表れます。

<details>
<summary>二重計上した3,000円の残りを確かめる</summary>
<p>当月の売上原価から外れた900円を3,000円から引くと、残りは2,100円です。計算表でも、訂正前は60,000−18,900＝41,100円、訂正後は39,000円で、在庫の差が2,100円になります。</p>
</details>


<section class="cb-visual-lab" id="cb2-cost-sheet-audit-visual-lab" data-cb-lab aria-labelledby="cb2-cost-sheet-audit-lab-title"><h3 id="cb2-cost-sheet-audit-lab-title">同じ番号と製品名の両方で、原価表を点検する</h3><p>直接費A18,000円・B27,000円と共通一覧15,000円の例を使います。後半の比較は、原票の製品名自体が違っていた場合です。</p><fieldset data-cb-lab-controls hidden><legend>条件を比べる</legend><label for="cb2-cost-sheet-audit-control-duplicate"><input id="cb2-cost-sheet-audit-control-duplicate" type="radio" name="cb2-cost-sheet-audit-case" value="duplicate" data-cb-lab-choice checked> 同じ原票が共通にも残る</label><label for="cb2-cost-sheet-audit-control-correct"><input id="cb2-cost-sheet-audit-control-correct" type="radio" name="cb2-cost-sheet-audit-case" value="correct" data-cb-lab-choice> 共通一覧から重複を除く</label><label for="cb2-cost-sheet-audit-control-b"><input id="cb2-cost-sheet-audit-control-b" type="radio" name="cb2-cost-sheet-audit-case" value="b" data-cb-lab-choice> 原票がB専用だった比較</label></fieldset><div data-cb-lab-state="duplicate" data-cb-lab-label="同じ原票が共通にも残る" data-cb-lab-summary="共通費15,000円を1対2で分けた誤った表では、A23,000円・B37,000円、合計60,000円です。A専用3,000円を直接費にも共通費にも含めています。"><figure id="cb2-cost-sheet-audit-case-duplicate" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 295" width="432" height="295" role="img" aria-labelledby="cb2-cost-sheet-audit-case-duplicate-title cb2-cost-sheet-audit-case-duplicate-desc"><title id="cb2-cost-sheet-audit-case-duplicate-title">製品別原価表を原票へ戻す</title><desc id="cb2-cost-sheet-audit-case-duplicate-desc">製品A23,000円、製品B37,000円。共通費15,000円を1対2で分けた誤った表では、A23,000円・B37,000円、合計60,000円です。A専用3,000円を直接費にも共通費にも含めています。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="27" font-size="20" text-anchor="start" fill="currentColor">製品別原価表を原票へ戻す</text><path d="M24 226H414" stroke="var(--muted)"/><rect x="86.00" y="128.25" width="68.00" height="97.75" fill="var(--teal)" stroke="var(--muted)"/><text x="120.0" y="118.25" font-size="18" text-anchor="middle" fill="currentColor">23,000円</text><text x="120.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">製品A</text><rect x="278.00" y="68.75" width="68.00" height="157.25" fill="var(--teal)" stroke="var(--muted)"/><text x="312.0" y="58.75" font-size="18" text-anchor="middle" fill="currentColor">37,000円</text><text x="312.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">製品B</text><text x="24" y="282" font-size="18" text-anchor="start" fill="currentColor">0〜40,000円（共通の尺度）</text></g></svg><figcaption>共通費15,000円を1対2で分けた誤った表では、A23,000円・B37,000円、合計60,000円です。A専用3,000円を直接費にも共通費にも含めています。</figcaption></figure></div><div data-cb-lab-state="correct" data-cb-lab-label="共通一覧から重複を除く" data-cb-lab-summary="共通費を12,000円へ直すと、配賦A4,000円・B8,000円です。A22,000円・B35,000円、合計57,000円が重複を除いた原票総額へ戻ります。" hidden><figure id="cb2-cost-sheet-audit-case-correct" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 295" width="432" height="295" role="img" aria-labelledby="cb2-cost-sheet-audit-case-correct-title cb2-cost-sheet-audit-case-correct-desc"><title id="cb2-cost-sheet-audit-case-correct-title">製品別原価表を原票へ戻す</title><desc id="cb2-cost-sheet-audit-case-correct-desc">製品A22,000円、製品B35,000円。共通費を12,000円へ直すと、配賦A4,000円・B8,000円です。A22,000円・B35,000円、合計57,000円が重複を除いた原票総額へ戻ります。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="27" font-size="20" text-anchor="start" fill="currentColor">製品別原価表を原票へ戻す</text><path d="M24 226H414" stroke="var(--muted)"/><rect x="86.00" y="132.50" width="68.00" height="93.50" fill="var(--teal)" stroke="var(--muted)"/><text x="120.0" y="122.5" font-size="18" text-anchor="middle" fill="currentColor">22,000円</text><text x="120.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">製品A</text><rect x="278.00" y="77.25" width="68.00" height="148.75" fill="var(--teal)" stroke="var(--muted)"/><text x="312.0" y="67.25" font-size="18" text-anchor="middle" fill="currentColor">35,000円</text><text x="312.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">製品B</text><text x="24" y="282" font-size="18" text-anchor="start" fill="currentColor">0〜40,000円（共通の尺度）</text></g></svg><figcaption>共通費を12,000円へ直すと、配賦A4,000円・B8,000円です。A22,000円・B35,000円、合計57,000円が重複を除いた原票総額へ戻ります。</figcaption></figure></div><div data-cb-lab-state="b" data-cb-lab-label="原票がB専用だった比較" data-cb-lab-summary="加17が実はB専用という比較です。A直接費から3,000円を外しBへ移すと直接費A15,000円・B30,000円。共通12,000円を同じ比率で分け、完成原価A19,000円・B38,000円となります。" hidden><figure id="cb2-cost-sheet-audit-case-b" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 295" width="432" height="295" role="img" aria-labelledby="cb2-cost-sheet-audit-case-b-title cb2-cost-sheet-audit-case-b-desc"><title id="cb2-cost-sheet-audit-case-b-title">製品別原価表を原票へ戻す</title><desc id="cb2-cost-sheet-audit-case-b-desc">製品A19,000円、製品B38,000円。加17が実はB専用という比較です。A直接費から3,000円を外しBへ移すと直接費A15,000円・B30,000円。共通12,000円を同じ比率で分け、完成原価A19,000円・B38,000円となります。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="27" font-size="20" text-anchor="start" fill="currentColor">製品別原価表を原票へ戻す</text><path d="M24 226H414" stroke="var(--muted)"/><rect x="86.00" y="145.25" width="68.00" height="80.75" fill="var(--teal)" stroke="var(--muted)"/><text x="120.0" y="135.25" font-size="18" text-anchor="middle" fill="currentColor">19,000円</text><text x="120.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">製品A</text><rect x="278.00" y="64.50" width="68.00" height="161.50" fill="var(--teal)" stroke="var(--muted)"/><text x="312.0" y="54.5" font-size="18" text-anchor="middle" fill="currentColor">38,000円</text><text x="312.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">製品B</text><text x="24" y="282" font-size="18" text-anchor="start" fill="currentColor">0〜40,000円（共通の尺度）</text></g></svg><figcaption>加17が実はB専用という比較です。A直接費から3,000円を外しBへ移すと直接費A15,000円・B30,000円。共通12,000円を同じ比率で分け、完成原価A19,000円・B38,000円となります。</figcaption></figure></div><p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>三つの条件と理由を読む</summary><dl><dt>同じ原票が共通にも残る</dt><dd>共通費15,000円を1対2で分けた誤った表では、A23,000円・B37,000円、合計60,000円です。A専用3,000円を直接費にも共通費にも含めています。</dd><dt>共通一覧から重複を除く</dt><dd>共通費を12,000円へ直すと、配賦A4,000円・B8,000円です。A22,000円・B35,000円、合計57,000円が重複を除いた原票総額へ戻ります。</dd><dt>原票がB専用だった比較</dt><dd>加17が実はB専用という比較です。A直接費から3,000円を外しBへ移すと直接費A15,000円・B30,000円。共通12,000円を同じ比率で分け、完成原価A19,000円・B38,000円となります。</dd></dl></details></section>

## 自分で組み立てる順番を確かめる

上の解答を見ずに、紙に製品A、製品B、工場共通、製造外の四つの欄を作ってください。原票の三つの行を一件ずつ入れ、材料・作業・外注の小計を出します。材料は数量と金額、作業は時間と金額の両方で照合し、最後に製品別の販売分と残高を確認します。

<details id="try-cost-sheet-blank">
<summary>途中の照合に使う金額を見る</summary>
<p>材料の消費は20,000円、労務費は22,000円、当月の製造に対応する外注経費は9,000円です。製造費計は51,000円、製造外の販売作業1,000円を含めた金額は52,000円になります。製品表には直接費41,000円と配賦した10,000円が一度ずつ入ります。51,000円を販売分31,500円と製品残高19,500円に分けられれば、最後の照合も完了です。</p>
</details>

<section class="guided-lesson" id="guided-cost-sheet-audit" aria-labelledby="guided-cost-sheet-audit-title">
<h3 id="guided-cost-sheet-audit-title">途中で確認　別の製品別原価表で販売分を求める</h3>
<p id="guided-cost-sheet-audit-prompt">原票から求めた直接費はCが18,000円、Dが30,000円。Dの直接費にはD専用の加工費4,000円を含みます。製品共通の12,000円は折半します。専用の加工費を誤って共通費にもとづいて振り分けた表には、C26,000円・D34,000円とあります。月初在庫と月末仕掛品はなく、各10個を完成させてCを5個、Dを7個販売しました。製品内の単価は一様です。訂正後の売上原価の合計はいくらですか。</p>
<form data-guided-practice data-expected="37200" data-guided-hint="完成品の原価を製品ごとに1個分に直し、それぞれの販売数を掛けます。表の額をそのまま使う前に、D専用費をDへ直課し、本来の共通費12,000円を折半します。" aria-labelledby="guided-cost-sheet-audit-title" aria-describedby="guided-cost-sheet-audit-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-cost-sheet-audit-input">答え（円）</label> <input id="guided-cost-sheet-audit-input" name="answer" aria-describedby="guided-cost-sheet-audit-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>共通費は各6,000円。正しい完成原価はC24,000円、D36,000円です。Cは2,400円×5個＝12,000円、Dは3,600円×7個＝25,200円。売上原価は37,200円です。誤った表から出した36,800円より400円増えます。</p>
</details>
</section>

用語を確認するときは、原票で裏付けて製品へ直接集める**直課**と、共通額を基準で分ける**配賦**から復習しましょう。仕掛品は製造途中の在庫、製品は完成して保有する在庫、売上原価は販売したものに対応する原価です。配賦率に掛ける**配賦基準量**は、完成数や販売数と区別して読みます。

<span id="try-cost-sheet-new-records"></span>

## 総合演習　別の月の資料から原価表と利益を作る

ここでは数値だけでなく、配賦基準も先の例題から変えます。計算の途中で答えを開かず、原票を整理した表を自分で作ってみてください。材料の数量、作業時間、機械運転時間は、それぞれ何を計算する資料なのかを分けて読みます。

当月はAとBを各10個完成させました。月初の製品と月初・月末の仕掛品はなく、当月の製造費は全額がこの完成品に対応します。製品内の単位原価は一様です。材料は同じ品種で、月初の12kgと当月受入38kgはいずれも600円/kg。作業の消費賃率は一律1,800円/時間です。下の資料以外に材料の移動、作業、当月の費用はありません。

<figure id="cost-sheet-independent-records">
<figcaption>新しい月の原票。製造間接費の配賦基準は機械運転時間</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="自力で製品別原価表を作るための原票">

| 原票・資料 | 当月の記録 |
| --- | --- |
| 材料払出票・返却票 | Aへ16kg払い出し、そのうち未使用2kgを倉庫へ返却。Bへ20kg、工場共通作業へ6kg払い出し、この二つは全量消費 |
| 作業票 | Aの加工90分、Bの加工150分、共用設備の点検60分、販売作業30分 |
| 経費の明細 | 工場共通の当月家賃10,000円、B専用の当月外注加工7,000円、販売のための当月費用2,000円 |
| 機械運転記録 | Aの加工8時間、Bの加工6時間。製造間接費はこの機械運転時間で全額配賦 |
| 完成・販売記録 | A10個・B10個が完成。A6個を1個3,500円、B8個を1個5,000円で販売 |

</div>
</figure>

次の順で求め、各段階で原票の合計へ戻るかを確かめてください。

1. A・B・工場共通に使った材料の金額と、倉庫に残る材料の金額。
2. A・B・工場共通・販売の作業に対応する労務費。
3. 製造間接費の総額、配賦率、A・Bへの配賦額。
4. A・Bそれぞれの完成原価と単位原価。
5. 売上原価、月末製品、営業利益。最後に、原票の金額全体がどこへ分かれたかを説明する。

<details id="solution-cost-sheet-new-records">
<summary>解答と、原票へ戻って照合する手順を読む</summary>

### 材料は、返却を引いた使用量と残量に分ける

Aは16−2＝14kgを消費しているので、直接材料費は14kg×600円/kg＝8,400円です。Bは20kgで12,000円、共通作業は6kgで3,600円。消費量は40kgとなり、利用可能な50kgのうち10kgが倉庫に残ります。金額でも8,400＋12,000＋3,600＋6,000＝30,000円となり、月初と受入の合計へ戻ります。Aへ運んだ16kgを全て消費したとすると、この照合が崩れます。

### 人の作業時間を賃率に掛け、機械運転時間とは混ぜない

消費賃率は1時間当たりなので、分を60で割ってから掛けます。Aは90÷60×1,800＝2,700円、Bは150÷60×1,800＝4,500円。点検は1,800円を工場共通費に、販売作業は900円を販売費に入れます。330分の作業を金額にした9,900円が、この四つへ一度ずつ入ったかを確かめてください。

製造間接費は、共通材料3,600円、点検作業1,800円、工場家賃10,000円の合計15,400円です。B専用の外注加工7,000円は、製品番号を確認できるためBへ直課します。販売作業900円と販売費2,000円は製造費に含めません。

配賦基準の指定は、製品別の機械運転時間です。分母は8＋6＝14時間、配賦率は15,400÷14＝1,100円/時間。Aへ8,800円、Bへ6,600円を配賦します。賃率に掛けた90分・150分は人の作業の記録であり、この分母には使いません。

<figure id="cost-sheet-independent-solution">
<figcaption>新しい原票から復元した製品別原価表</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="総合演習の製品別原価表の解答">

| 項目 | A | B | 合計 |
| --- | ---: | ---: | ---: |
| 直接材料費 | 8,400円 | 12,000円 | 20,400円 |
| 直接労務費 | 2,700円 | 4,500円 | 7,200円 |
| 直接経費 | 0円 | 7,000円 | 7,000円 |
| 製造間接費の配賦額 | 8,800円 | 6,600円 | 15,400円 |
| 完成原価 | **19,900円** | **30,100円** | **50,000円** |
| 10個で割った単位原価 | 1,990円/個 | 3,010円/個 | — |

</div>
</figure>

### 販売記録を使い、完成原価を費用と在庫に分ける

売上原価はAが1,990円×6個＝11,940円、Bが3,010円×8個＝24,080円で、計36,020円です。残るA4個は7,960円、B2個は6,020円なので、月末製品は13,980円。36,020＋13,980＝50,000円となり、完成原価を過不足なく分けています。

売上高はA21,000円とB40,000円の計61,000円です。売上総利益は61,000−36,020＝24,980円。販売作業900円と販売費2,000円を引いた営業利益は**22,080円**となります。ここでも、製造費50,000円をそのまま全額差し引かないことが大切です。まだ販売していない分は、月末の製品に残っています。

最後に、資源の金額全体から照合します。利用可能な材料30,000円、作業9,900円、経費19,000円は、合計58,900円。この金額が材料残高6,000円、完成原価50,000円、販売費2,900円へ分かれています。さらに完成原価は売上原価36,020円と製品13,980円へ分かれます。材料・作業・経費の段階と、販売・在庫の段階をつないで確かめられました。

</details>

<details id="try-cost-sheet-wrong-basis">
<summary>合計50,000円なのに答えが違ったときの点検例を読む</summary>

<p>人の直接作業時間1.5時間と2.5時間を配賦基準にすると、配賦率は15,400÷4＝3,850円/時間、配賦額はA5,775円・B9,625円になります。この表の完成原価はA16,875円・B33,125円で、合計50,000円は正しい表と同じです。</p>
<p>ただし、売上原価はA10,125円・B26,500円の計36,625円、営業利益は21,475円となり、正しい利益より605円少なくなります。合計が一致しても、指定された機械運転時間で分けたことの証明にはなりません。配賦率の分母を機械運転記録へ戻して照合すると、原因を見つけられます。</p>

</details>

## 公式資料で確かめる

日本商工会議所の出題範囲3(1)は、直課と配賦による原価の集計を扱います。3(2)・3(3)では在庫と製品・サービス別の売上原価などにつながります。この例の原票と数値は当サイトの練習用です。[公式出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf) · [公式サンプル問題](https://www.kentei.ne.jp/bookkeeping/ca/sample)
