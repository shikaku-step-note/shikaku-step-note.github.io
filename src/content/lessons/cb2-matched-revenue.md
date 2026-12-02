---
{"stableId":"cb2-matched-revenue","qualification":"cost-beginner","title":"サービスの売上と原価｜完了日と案件番号で対応させる","description":"サービスの売上と原価を、完了日と案件番号で照合します。前受金がある場合や、作業票の番号が欠けて案件別の差額を確定できない場合も扱います。","order": 6,"minutes":95,"sample":false,"updated":"2026-12-02","unit":1,"syllabus":[1],"scopeLabel":"原価計算初級・現行の公式出題範囲","subject":"cost","objectives":["売上と原価を同じ期間の完了案件に対応させる","案件ごとに追跡できる原価から差額を求め、平均値の用途を判断する","共通費を引く前後で差額の意味がどう変わるかを説明する"],"prerequisite":"原価計算対象、直接費と間接費、部門共通費を学んでから進みます。","keywords":["サービス 原価","案件別原価","収益と原価","入金","直接費","共通費","サービス売上と原価","売上と原価の対応","案件別損益","完了日と入金日"],"glossary":[{"term":"案件番号","definition":"請求書や作業票を同じ依頼に結び付けるための識別番号"},{"term":"完了記録","definition":"サービスを提供し終えた時点を示す作業記録"},{"term":"売上高","definition":"製品の販売やサービスの提供によって得た収益の金額"},{"term":"直接費","definition":"対象の製品やサービスに結び付く金額を直接把握できる原価"},{"term":"原価計算対象","definition":"原価を集める製品・サービス・部門などの単位"},{"term":"共通費控除前の差額","definition":"特定の売上から対応する直接費を差し引いた、共用費用を控除する前の金額"}],"inlineGlossary":[{"id":"case-id","term":"案件番号","definition":"完了や売上、作業記録が同じ仕事を指すかを確認するための番号。"},{"id":"completion","term":"完了済みの仕事","definition":"資料の完了条件を満たした役務。設例では完了した時点を使って売上と原価を対応させます。"},{"id":"margin-rate","term":"利益率","definition":"利益が売上高に占める割合。どの段階の利益かを区別して計算します。"}]}
---

<span id="first-reading"></span>

サービス一件の売上と、その仕事に使った資源の金額を対応させると、どれだけ差額が残るかを調べられます。仕事の採算を確かめるには、この差額から、まだ含めていない共通費も負担できるかを順に確認します。修理を何件も行った月には、まず完了票で<a class="lesson-term" data-lesson-term href="#lesson-term-completion">完了済みの仕事</a>を選びます。完了日を売上に入れる時点とする設例では、同じ日に入金した二件でも、どちらもその月の売上になるとは限りません。

完了した修理の<a class="lesson-term" data-lesson-term href="#lesson-term-case-id">案件番号</a>を手掛かりに、部品の明細と作業票を結び付けます。その修理に前月から着手していたなら、当月に発生した額だけで原価を計算すると比較する範囲がずれます。対応する原価を集めてから差額を求め、差額を売上高で割った<a class="lesson-term" data-lesson-term href="#lesson-term-margin-rate">利益率</a>を使えば、売上高が違う案件も比べられます。

収益や原価の集計に使う資料が分かれていても、完了日と案件番号を手掛かりにすれば、正しい組合せを見つけられます。まず期間で完了案件を選び、次に番号で売上と作業票を結び付け、最後に入れた費用の範囲を確かめましょう。

<span id="objective-1"></span>

## 今月の入金と、今月の売上を読み分ける

ここでは、依頼された仕事を完了した時点で売上を記録するという条件を使います。支払が翌月なら、売上を記録する月と現金を受け取る月がずれます。反対に、仕事の前に受け取った代金があっても、完了前の案件を今月の完了分へ含める根拠にはなりません。実際の取引で計上時点を判断する場合は契約上の条件も確認します。問題で完了や計上の時点が指定されていれば、その条件に従います。

原価については、対象となる完了案件のために使った分を、作業票や部品の記録から探します。同じ日に工具や部品を買ったとしても、その購入額だけではどの案件でいくら使ったかは分かりません。作業票に複数の案件が並ぶなら、案件番号で分けてから金額を計算します。

<figure id="match-evidence-table">
<figcaption>図　月の損益を読む前に、三つの欄を照合する</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="案件の完了記録、売上、原価を照合する表">
<table>
<thead><tr><th scope="col">確認する資料</th><th scope="col">照合の手掛かり</th><th scope="col">集める情報</th></tr></thead>
<tbody>
<tr><th scope="row">完了記録</th><td>完了日・案件番号</td><td>今回の期間に入る案件を選ぶ</td></tr>
<tr><th scope="row">売上資料</th><td>同じ案件番号</td><td>完了した案件の売上金額をとる</td></tr>
<tr><th scope="row">原価資料</th><td>同じ案件番号</td><td>部品の消費額と作業時間の原価を集める</td></tr>
<tr><th scope="row">入金記録</th><td>実際の入金日</td><td>現金を受け取った月を別に確認する</td></tr>
</tbody>
</table>
</div>
</figure>

<span id="worked-1"></span>

### 例題1　完了と入金が別の月になった仕事

修理番号R17の仕事が9月29日に完了し、売上10,000円を同日に記録しました。使った部品は2,200円、担当者の作業2時間の原価は1時間2,000円です。代金の入金は10月です。同じ9月に、8月に完了した別件の代金12,000円も入金されました。

R17は9月の完了分なので、9月の売上10,000円と、部品2,200円＋作業4,000円＝6,200円を比べます。追跡できる原価を引いた差額は3,800円です。8月完了分の12,000円は9月の入金には含まれますが、9月の完了分の売上には加えません。入金一覧の合計だけを使うと、対応する原価と月がずれます。

同じことを日付で検算できます。作業票と売上資料に記した番号はR17でそろい、完了日は9月29日です。10月に入ったのは現金ですから、10月のR17について売上と作業原価を再度集める必要はありません。

<span id="objective-2"></span>

## 案件ごとの明細があるときは、その金額を使う

いくつかの仕事を合計して件数で割ると、1件当たりの平均原価が求められます。仕事にかかる材料や時間が案件ごとに大きく違う場合でも、平均値は全体の傾向を把握するのに役立ちます。ただし、ある案件の費用を知りたい場合には、使った量を示す資料が優先です。費用を平均で配ってしまうと、負担の重い仕事が安く見え、軽い仕事が高く見えます。

作業や材料の単価が同じでも、使用量が異なれば案件別原価は同じになりません。金額の合計が等しいことだけでは、個々の集計先が正しいとは確かめられない点に注意しましょう。

<span id="worked-2"></span>

### 例題2　同じ日に完了した二つの修理

同じ月にRとSの修理が完了しました。部品・外注・作業時間はすべて案件別に記録され、作業1時間の原価は2,100円、金額は円です。

| 案件 | 売上 | 部品 | 作業 | 外注 |
| --- | ---: | ---: | ---: | ---: |
| R | 18,000 | 2,500 | 3時間 | 700 |
| S | 13,000 | 1,100 | 2時間 | 500 |

Rは2,500＋3×2,100＋700＝9,500円、Sは1,100＋2×2,100＋500＝5,800円です。直接費を引いた差額はRが8,500円、Sが7,200円。二件をまとめると売上31,000円、直接費15,300円、差額15,700円になります。個別に求めた二件の差額を足しても15,700円です。

平均原価は15,300÷2＝7,650円。これをRとSへ一律に当てはめると、Rの差額は10,350円と大きく見え、Sの差額は5,350円と小さく見えます。どちらも差額の合計は15,700円のままです。誤りを発見するためには、合計の一致に加え、Rの作業票の3時間が本当にRの欄へ入っているかを確かめます。

<span id="objective-3"></span>

## 共通費を集計する前後で、差額の意味が変わる

案件に直接結び付く費用だけを売上から引いた金額は、案件が共通費を負担する前の差額です。修理場の家賃が複数の案件に共通するときは、直接費から求めた差額だけで店全体の利益を判定できません。店全体の損益を求めるなら店全体の売上と直接費を集め、含めるべき共通費も一度だけ差し引きます。案件別の共通費控除後の差額まで求めるときは、各案件の負担を決めるための資料か、問題で指定された配賦が必要です。

差額がどの範囲の金額かを言葉にしてください。「二件の直接費控除後」や「店の共通費を引いた後」と書くだけで、同じ表の中でも各金額の意味が伝わります。販管費を含めたかどうかも、求める利益に合わせて確認します。

<span id="worked-3"></span>

### 例題3　二件だけを扱った月の共通費

例題2の月に店が完了した仕事はR・Sだけで、店全体の共通費は6,000円、他に引くべき費用はないとします。店全体の差額は、二件の直接費控除後の差額15,700円から6,000円を引いた9,700円です。店全体を求めるために6,000円を案件ごとへ分ける必要はありません。

一方、Rの共通費控除後の金額を答えるにはRの負担額が必要です。面積で分けるか作業時間で分けるかなどの指定がなければ、Rの正確な値は決まりません。各案件に6,000円ずつ差し引くと、店全体で12,000円引くことになり、元の資料との照合で誤りが分かります。

<p>ここで、Rの作業票に記録された1時間が実はSの仕事だったと分かりました。作業単価と全体の作業時間は変わりません。差額のうち、変わる数字と変わらない数字を求めてください。</p>
<details id="try-match-record">
<summary>作業票の訂正後の解答を開く</summary>
<p>2,100円がRからSへ移ります。直接費はR7,400円、S7,900円。直接費控除後の差額はR10,600円、S5,100円となります。二件の合計15,700円と、共通費を引いた全体の9,700円は変わりません。費用を使った案件が変わっただけで、費用を新たに計上したわけではないからです。</p>
</details>

### 差額の大きさと、売上に占める割合を読み分ける

共通費控除前の差額を売上で割ると、売上のうち直接費を引いた後にどれだけが残るかを割合で表せます。売上が異なる仕事を比べるときは、差額が大きい方の割合も高いとは限りません。点検の売上20,000円・直接費9,000円では、差額11,000円、割合55％です。修理の売上50,000円・直接費34,000円では差額16,000円、割合32％になります。修理の方が多くの金額を残しますが、売上に占める割合は点検の方が高くなります。分母は売上高で、直接費ではありません。

### 同じ依頼でも、別々に完了を判定する条件

一つの注文に点検と追加加工が含まれ、両方を別の契約として各完了時に計上する問題もあります。7月に点検が完了し、売上22,000円・対応原価12,000円。追加加工は8月に完了し、7月に使った準備費3,000円はその完了まで繰り越す指定です。この場合の7月の差額は22,000−12,000＝10,000円です。準備費を7月に支払っていても、ここでは7月に完了した点検の原価ではありません。番号を照合した後、どこまでを一つの完了分とする条件かを確かめます。

<span id="worked-match-month-boundary"></span>

### 応用例題　月をまたぐ三つの案件を完了記録で仕分ける

売上や原価の集計期間を決めたら、その月の入金記録と完了記録を別々に確認します。ここでは修理店の5月分を考えます。案件は完了した月に売上と対応原価を計上し、未完了分の直接費は完了月まで繰り越す条件です。次の記録のほか、5月の共通費は3,700円で、他の売上や費用はありません。

| 案件 | 完了記録 | 契約と入金 | 作業・部品の記録 |
| --- | --- | --- | --- |
| K | 4月22日に完了 | 18,000円。5月8日に全額入金 | 原価8,400円は4月分に計上済み |
| M | 5月18日に完了 | 26,000円。4月に6,000円、6月に残り20,000円を入金 | 4月に3,200円、5月に9,600円の直接費 |
| N | 6月5日に完了 | 21,000円。5月に6,500円を前受け | 5月に4,400円の直接費 |

<figure id="cb2-matched-revenue-completion-timeline" data-cb-visual-type="timeline"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 383" width="432" height="383" role="img" aria-labelledby="cb2-matched-revenue-completion-timeline-title cb2-matched-revenue-completion-timeline-desc"><title id="cb2-matched-revenue-completion-timeline-title">案件M：完了と入金の三か月</title><desc id="cb2-matched-revenue-completion-timeline-desc">4月、前受け6,000円、準備原価3,200円を繰越し。5月、18日に仕事が完了、売上26,000円・原価12,800円。6月、残金20,000円を受領、売上は5月の記録に残る。案件Mの同じ番号を三か月にわたって追った記録です。入金日は、完了月の売上と直接費の組合せを変えません。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="28" font-size="20" text-anchor="start" fill="currentColor">案件M：完了と入金の三か月</text><path d="M83 64V353" stroke="var(--muted)" stroke-width="3"/><circle cx="83" cy="83" r="7" fill="var(--teal)"/><text x="25" y="89" font-size="18" text-anchor="start" fill="currentColor">4月</text><text x="106" y="83" font-size="18" text-anchor="start" fill="currentColor">前受け6,000円</text><text x="106" y="112" font-size="18" text-anchor="start" fill="currentColor">準備原価3,200円を繰越し</text><circle cx="83" cy="174" r="7" fill="var(--teal)"/><text x="25" y="180" font-size="18" text-anchor="start" fill="currentColor">5月</text><text x="106" y="174" font-size="18" text-anchor="start" fill="currentColor">18日に仕事が完了</text><text x="106" y="203" font-size="18" text-anchor="start" fill="currentColor">売上26,000円・原価12,800円</text><circle cx="83" cy="265" r="7" fill="var(--teal)"/><text x="25" y="271" font-size="18" text-anchor="start" fill="currentColor">6月</text><text x="106" y="265" font-size="18" text-anchor="start" fill="currentColor">残金20,000円を受領</text><text x="106" y="294" font-size="18" text-anchor="start" fill="currentColor">売上は5月の記録に残る</text></g></svg><figcaption>案件Mの同じ番号を三か月にわたって追った記録です。入金日は、完了月の売上と直接費の組合せを変えません。</figcaption></figure>

<figure id="match-month-ledger">
<svg viewBox="0 0 360 238" width="360" height="238" style="max-width:100%;height:auto" role="img" aria-labelledby="match-month-title match-month-desc">
<title id="match-month-title">案件Mの完了と入金の流れ</title><desc id="match-month-desc">4月に前受け6,000円、準備原価3,200円。5月に完了し売上26,000円、対応原価12,800円を計上。6月に残金20,000円を受け取る。</desc>
<path d="M41 40V195" stroke="currentColor" stroke-width="2" fill="none" />
<g fill="currentColor" fill-opacity=".09" stroke="currentColor" stroke-width="1.5"><rect x="74" y="8" width="280" height="64" rx="5"/><rect x="74" y="87" width="280" height="65" rx="5" stroke-width="2.3"/><rect x="74" y="167" width="280" height="64" rx="5"/></g>
<g fill="currentColor"><circle cx="41" cy="40" r="6"/><circle cx="41" cy="119" r="6"/><circle cx="41" cy="199" r="6"/></g>
<g fill="currentColor" font-size="14" font-family="sans-serif"><text x="4" y="30">4月</text><text x="4" y="109">5月</text><text x="4" y="189">6月</text><text x="87" y="32">前受け 6,000円</text><text x="87" y="55">準備原価 3,200円を繰り越す</text><text x="87" y="111">完了日に売上 26,000円を計上</text><text x="87" y="135">対応原価 3,200＋9,600＝12,800円</text><text x="87" y="191">残金 20,000円を受け取る</text><text x="87" y="214">売上・原価は5月の記録に残る</text></g>
</svg>
<figcaption>案件Mの三か月。中央の枠で売上と対応原価を組み合わせ、上下の枠で代金の動きを追います。</figcaption>
</figure>

**完了した案件を選ぶ。** 5月の完了記録にあるのはMだけです。Kは5月に代金が入っても、売上と原価は4月分に入っています。Nの6,500円は完成前の受取りです。5月に完了した仕事の売上としてはMの26,000円を集計します。

**完了分の原価を集める。** Mの作業票は月が二つに分かれています。4月の3,200円は繰越分、5月の9,600円は当月に使った分で、Mに対応する原価は12,800円です。Nの4,400円は6月の完了分へ繰り越します。5月に作業したかどうかと、5月の売上に対応させるかどうかを分けて判定するところが、この例題の要点です。

**共通費を一度引き、入金の合計も別に確かめる。** Mの売上26,000円から直接費12,800円を引くと13,200円です。店の5月分の差額は、共通費3,700円を引いた9,500円になります。一方、5月の入金はKの18,000円とNの6,500円で、合計24,500円です。入金を売上欄へ転記すると完了案件との対応が崩れます。集計後は「5月の売上の案件番号」「差し引いた直接費の案件番号」の両方がMでそろっているかを確認してください。

もしNも5月中に完了し、追加の直接費がなく、共通費も同額だとします。この条件なら、5月にはNの売上21,000円と原価4,400円がともに加わります。増える差額は16,600円で、店全体の差額は9,500＋16,600＝26,100円です。Nの入金6,500円が変わらなくても、完了日が変わると損益の集計結果は変わります。


<section class="cb-visual-lab" id="cb2-matched-revenue-visual-lab" data-cb-lab aria-labelledby="cb2-matched-revenue-lab-title"><h3 id="cb2-matched-revenue-lab-title">入金を変えず、完了日を変えてみる</h3><p>月をまたぐ案件M・Nの例題を使います。比較では完了日の条件だけを変え、直接費は完了月まで繰り越し、5月共通費は3,700円のままとします。</p><fieldset data-cb-lab-controls hidden><legend>条件を比べる</legend><label for="cb2-matched-revenue-control-m"><input id="cb2-matched-revenue-control-m" type="radio" name="cb2-matched-revenue-case" value="m" data-cb-lab-choice checked> Mだけ5月に完了</label><label for="cb2-matched-revenue-control-both"><input id="cb2-matched-revenue-control-both" type="radio" name="cb2-matched-revenue-case" value="both" data-cb-lab-choice> M・Nとも5月に完了</label><label for="cb2-matched-revenue-control-none"><input id="cb2-matched-revenue-control-none" type="radio" name="cb2-matched-revenue-case" value="none" data-cb-lab-choice> MもNも6月に完了</label></fieldset><div data-cb-lab-state="m" data-cb-lab-label="Mだけ5月に完了" data-cb-lab-summary="5月完了はMだけです。売上26,000−Mの直接費12,800−共通費3,700＝差額9,500円。Nの原価4,400円は完了まで繰り越します。"><figure id="cb2-matched-revenue-case-m" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 332" width="432" height="332" role="img" aria-labelledby="cb2-matched-revenue-case-m-title cb2-matched-revenue-case-m-desc"><title id="cb2-matched-revenue-case-m-title">5月の完了分と共通費</title><desc id="cb2-matched-revenue-case-m-desc">売上高26000円、売上原価12800円、販管費3700円、営業利益9500円。5月完了はMだけです。売上26,000−Mの直接費12,800−共通費3,700＝差額9,500円。Nの原価4,400円は完了まで繰り越します。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="27" font-size="20" text-anchor="start" fill="currentColor">5月の完了分と共通費</text><path d="M18 230.0H416" stroke="var(--muted)"/><text x="18" y="248.0" font-size="18" text-anchor="start" fill="currentColor">0円</text><rect x="27" y="50.0000" width="64" height="180.0000" fill="var(--teal)" stroke="var(--muted)"/><text x="59" y="41.0" font-size="18" text-anchor="middle" fill="currentColor">26,000</text><text x="59" y="283" font-size="18" text-anchor="middle" fill="currentColor">売上高</text><rect x="127" y="50.0000" width="64" height="88.6154" fill="var(--amber)" stroke="var(--muted)"/><text x="159" y="41.0" font-size="18" text-anchor="middle" fill="currentColor">−12,800</text><text x="159" y="283" font-size="18" text-anchor="middle" fill="currentColor">売上原価</text><rect x="227" y="138.6154" width="64" height="25.6154" fill="var(--amber)" stroke="var(--muted)"/><text x="259" y="129.6153846153846" font-size="18" text-anchor="middle" fill="currentColor">−3,700</text><text x="259" y="283" font-size="18" text-anchor="middle" fill="currentColor">販管費</text><rect x="327" y="164.2308" width="64" height="65.7692" fill="var(--teal)" stroke="var(--muted)"/><text x="359" y="155.23076923076923" font-size="18" text-anchor="middle" fill="currentColor">9,500</text><text x="359" y="283" font-size="18" text-anchor="middle" fill="currentColor">営業利益</text><text x="16" y="313" font-size="18" text-anchor="start" fill="currentColor">費用は前の残額から差し引く（円）</text></g></svg><figcaption>5月完了はMだけです。売上26,000−Mの直接費12,800−共通費3,700＝差額9,500円。Nの原価4,400円は完了まで繰り越します。</figcaption></figure></div><div data-cb-lab-state="both" data-cb-lab-label="M・Nとも5月に完了" data-cb-lab-summary="Nも5月に完了し追加原価がない比較です。Nの売上21,000円と原価4,400円が両方加わり、差額は47,000−17,200−3,700＝26,100円です。" hidden><figure id="cb2-matched-revenue-case-both" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 332" width="432" height="332" role="img" aria-labelledby="cb2-matched-revenue-case-both-title cb2-matched-revenue-case-both-desc"><title id="cb2-matched-revenue-case-both-title">5月の完了分と共通費</title><desc id="cb2-matched-revenue-case-both-desc">売上高47000円、売上原価17200円、販管費3700円、営業利益26100円。Nも5月に完了し追加原価がない比較です。Nの売上21,000円と原価4,400円が両方加わり、差額は47,000−17,200−3,700＝26,100円です。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="27" font-size="20" text-anchor="start" fill="currentColor">5月の完了分と共通費</text><path d="M18 230.0H416" stroke="var(--muted)"/><text x="18" y="248.0" font-size="18" text-anchor="start" fill="currentColor">0円</text><rect x="27" y="50.0000" width="64" height="180.0000" fill="var(--teal)" stroke="var(--muted)"/><text x="59" y="41.0" font-size="18" text-anchor="middle" fill="currentColor">47,000</text><text x="59" y="283" font-size="18" text-anchor="middle" fill="currentColor">売上高</text><rect x="127" y="50.0000" width="64" height="65.8723" fill="var(--amber)" stroke="var(--muted)"/><text x="159" y="41.0" font-size="18" text-anchor="middle" fill="currentColor">−17,200</text><text x="159" y="283" font-size="18" text-anchor="middle" fill="currentColor">売上原価</text><rect x="227" y="115.8723" width="64" height="14.1702" fill="var(--amber)" stroke="var(--muted)"/><text x="259" y="106.87234042553192" font-size="18" text-anchor="middle" fill="currentColor">−3,700</text><text x="259" y="283" font-size="18" text-anchor="middle" fill="currentColor">販管費</text><rect x="327" y="130.0426" width="64" height="99.9574" fill="var(--teal)" stroke="var(--muted)"/><text x="359" y="121.04255319148936" font-size="18" text-anchor="middle" fill="currentColor">26,100</text><text x="359" y="283" font-size="18" text-anchor="middle" fill="currentColor">営業利益</text><text x="16" y="313" font-size="18" text-anchor="start" fill="currentColor">費用は前の残額から差し引く（円）</text></g></svg><figcaption>Nも5月に完了し追加原価がない比較です。Nの売上21,000円と原価4,400円が両方加わり、差額は47,000−17,200−3,700＝26,100円です。</figcaption></figure></div><div data-cb-lab-state="none" data-cb-lab-label="MもNも6月に完了" data-cb-lab-summary="両方とも5月末には未完了とする比較です。完了まで直接費を繰り越す指定なので、5月は当月共通費3,700円だけを負担し、差額は−3,700円です。" hidden><figure id="cb2-matched-revenue-case-none" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 332" width="432" height="332" role="img" aria-labelledby="cb2-matched-revenue-case-none-title cb2-matched-revenue-case-none-desc"><title id="cb2-matched-revenue-case-none-title">5月の完了分と共通費</title><desc id="cb2-matched-revenue-case-none-desc">売上高0円、売上原価0円、販管費3700円、営業利益-3700円。両方とも5月末には未完了とする比較です。完了まで直接費を繰り越す指定なので、5月は当月共通費3,700円だけを負担し、差額は−3,700円です。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="27" font-size="20" text-anchor="start" fill="currentColor">5月の完了分と共通費</text><path d="M18 50.0H416" stroke="var(--muted)"/><text x="18" y="68.0" font-size="18" text-anchor="start" fill="currentColor">0円</text><rect x="27" y="50.0000" width="64" height="1.0000" fill="var(--teal)" stroke="var(--muted)"/><text x="59" y="41.0" font-size="18" text-anchor="middle" fill="currentColor">0</text><text x="59" y="283" font-size="18" text-anchor="middle" fill="currentColor">売上高</text><rect x="127" y="50.0000" width="64" height="1.0000" fill="var(--amber)" stroke="var(--muted)"/><text x="159" y="41.0" font-size="18" text-anchor="middle" fill="currentColor">−0</text><text x="159" y="283" font-size="18" text-anchor="middle" fill="currentColor">売上原価</text><rect x="227" y="50.0000" width="64" height="180.0000" fill="var(--amber)" stroke="var(--muted)"/><text x="259" y="41.0" font-size="18" text-anchor="middle" fill="currentColor">−3,700</text><text x="259" y="283" font-size="18" text-anchor="middle" fill="currentColor">販管費</text><rect x="327" y="50.0000" width="64" height="180.0000" fill="var(--teal)" stroke="var(--muted)"/><text x="359" y="41.0" font-size="18" text-anchor="middle" fill="currentColor">-3,700</text><text x="359" y="283" font-size="18" text-anchor="middle" fill="currentColor">営業利益</text><text x="16" y="313" font-size="18" text-anchor="start" fill="currentColor">費用は前の残額から差し引く（円）</text></g></svg><figcaption>両方とも5月末には未完了とする比較です。完了まで直接費を繰り越す指定なので、5月は当月共通費3,700円だけを負担し、差額は−3,700円です。</figcaption></figure></div><p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>三つの条件と理由を読む</summary><dl><dt>Mだけ5月に完了</dt><dd>5月完了はMだけです。売上26,000−Mの直接費12,800−共通費3,700＝差額9,500円。Nの原価4,400円は完了まで繰り越します。</dd><dt>M・Nとも5月に完了</dt><dd>Nも5月に完了し追加原価がない比較です。Nの売上21,000円と原価4,400円が両方加わり、差額は47,000−17,200−3,700＝26,100円です。</dd><dt>MもNも6月に完了</dt><dd>両方とも5月末には未完了とする比較です。完了まで直接費を繰り越す指定なので、5月は当月共通費3,700円だけを負担し、差額は−3,700円です。</dd></dl></details></section>

<section class="guided-lesson" id="guided-matched-revenue" aria-labelledby="guided-matched-revenue-title">
<h3 id="guided-matched-revenue-title">途中で確認　完了月に回す直接費を選ぶ</h3>
<p id="guided-matched-revenue-prompt">7月に修理Rが完了し、売上24,000円を計上しました。Rの直接費は6月3,000円と7月7,000円です。別の修理Sは8月に完了し、7月の作業4,000円は8月まで繰り越します。Sの前受金5,000円は7月に入金。7月の共通費は2,000円で、他に売上や費用はありません。7月の共通費控除後の差額を求めてください。</p>
<form data-guided-practice data-expected="12000" data-guided-hint="まず7月に完了した案件を選び、その案件の6月分と7月分の直接費を合わせます。前受金と未完了の案件の原価は今回の差額に入れません。" aria-describedby="guided-matched-revenue-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-matched-revenue-input">答え（円）</label> <input id="guided-matched-revenue-input" class="guided-number" type="text" inputmode="numeric" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>Rに対応する直接費は3,000＋7,000＝10,000円。売上24,000円から直接費10,000円と7月の共通費2,000円を引き、12,000円です。</p>
</details>
</section>

<span id="worked-match-missing-job"></span>

### 資料がそろわないときは、判明した範囲で損益を求める

完了日で対象月を選んだら、案件番号で作業票を照合します。金額と対象月が確かな費用でも、どの案件で使ったか未確認なら、店全体と案件別とで計算できる範囲が異なります。まず部品や作業の記録が重なっていないかを確かめ、確定した費用を一度ずつ集計しましょう。

6月に完了した修理UとVの売上は、それぞれ19,000円と14,000円です。案件番号が確認できる直接費は、Uが6,200円、Vが6,800円。これらとは別に、この二件のうち片方だけに使った部品の払出票が1枚あり、金額は2,100円です。6月に使ったことは確認済みですが、案件番号が欠けています。二件共通の6月分の費用は5,000円で、その他の売上や費用はありません。

店全体では、UとVのどちらが部品を使っていても、直接費は6,200＋6,800＋2,100＝15,100円です。売上33,000円から直接費と共通費を引くと、店全体の差額は12,900円になります。案件別では、払出票の2,100円がUならUの直接費控除後の差額は10,700円、Vは7,200円。VならUは12,800円、Vは5,100円です。

| 払出票の使用先 | Uの差額 | Vの差額 | 直接費控除後の合計 |
| --- | ---: | ---: | ---: |
| Uと確認できた場合 | 10,700円 | 7,200円 | 17,900円 |
| Vと確認できた場合 | 12,800円 | 5,100円 | 17,900円 |

どちらの行からも共通費5,000円を引くと12,900円です。合計が合うだけでは案件別の記録を確定できません。作業票の部品欄や払出時の記録を見て、どちらの案件番号に結び付くかを確認します。資料が足りない設問では、どの金額が確定し、どの金額に追加の根拠が必要かを分けて答えます。

<span id="worked-transfer"></span>

### 例題　入金票と作業票の月が違うときも、完了した案件の欄をそろえる

依頼を完了した日に売上を記録し、案件の直接費は完了まで繰り越す設例です。10月の集計に、次の二枚の完了票と入金票が届きました。案件P・Q以外の売上・費用はなく、10月に発生した共通費は2,400円とします。

| 案件 | 完了票 | 入金票 | 作業票の直接費 |
| --- | --- | --- | ---: |
| P | 10月28日・売上18,000円 | 11月4日に18,000円 | 9月2,000円、10月7,000円 |
| Q | 11月2日・売上13,000円 | 10月25日に前受けで5,000円 | 10月4,800円、11月1,200円 |

10月の売上欄に入るのは、完了日のあるPの18,000円です。Pに対応する直接費は2,000＋7,000＝9,000円なので、10月の直接費を引いた差額は9,000円。共通費2,400円を引くと6,600円残ります。Qの10月の入金は完了前の受取りで、10月に使ったQの直接費も、この設例では11月へ繰り越します。番号の異なるPの売上とQの費用を一つにしないよう、月を確かめた後で番号を合わせます。

<details>
<summary>完了票の訂正でQも10月完了になった場合</summary>
<p>Qの作業もすべて10月末までに終わり、直接費6,000円の発生が10月末までと確認された場合は、Qの売上13,000円と直接費6,000円をともに10月へ加えます。共通費が同じなら、10月の差額は6,600＋13,000−6,000＝13,600円です。</p>
</details>

## 自力演習　完了分だけで差額を組み直す

3月には点検Pと修繕Qが完了し、売上はそれぞれ9,000円と14,000円です。Pには部品1,000円と作業1時間、Qには部品4,400円と作業3時間を使いました。作業原価は1時間1,800円です。Pの代金は4月に入金されます。3月中に入金された他の7,000円は2月に完了した案件の代金です。この二件だけが3月の完了分で、対象期間の共通費は5,000円、他の費用はありません。案件別の直接費控除後の差額と、3月全体の共通費控除後の差額を求めてください。

<details id="try-matched-month">
<summary>3月の解答を開く</summary>
<p>Pの直接費は1,000＋1,800＝2,800円で差額6,200円。Qの直接費は4,400＋3×1,800＝9,800円で差額4,200円です。合計10,400円から共通費5,000円を一度だけ引き、3月全体は5,400円となります。Pの4月入金も、2月分の3月入金も、集計する3月の案件を変えません。23,000−12,600−5,000＝5,400円でも確かめられます。</p>
</details>

案件・期間・共通費の範囲を順に確かめると、売上と原価の差額に何が含まれるかを説明できます。次の章ではこの考え方を製品に広げ、売れ残った製品の原価と、販売・管理のために使った費用を区別します。

## 公式資料で確かめる

- [日本商工会議所・原価計算初級の出題範囲（1(2) 原価の計算）](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)
- [日本商工会議所・上位級とのつながり](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)

出題範囲は2026年12月2日に確認しました。事例と練習問題は当サイトの独自教材です。
