---
{"stableId":"cb2-materials","qualification":"cost-beginner","title":"材料消費額の計算｜材料元帳・払出し・返却","description":"材料元帳と払出票を照合して、材料の消費量・消費額・月末残高を求めます。未使用返却と製品間の付け替えの違いも、数字を使って確かめます。","order": 9,"minutes":104,"sample":false,"updated":"2026-12-02","unit":2,"syllabus":[1],"scopeLabel":"原価計算初級・現行の公式出題範囲","subject":"cost","objectives":["材料の数量のつながりから消費量と月末残高を求める","指定された単価を用いて材料消費額と残存額を計算する","材料消費額を製品別の直接材料費と共通の間接材料費へ集計する"],"prerequisite":"購入と消費の違い、直接費と間接費の分類を確認してください。単価と数量の掛け算を使います。","keywords":["受入数量","払出数量","材料消費額","材料元帳","月初材料","月末材料","消費単価","払出票","材料消費額の計算","材料元帳の読み方","材料消費額 計算"],"glossary":[{"term":"受入数量","definition":"対象期間に倉庫等へ受け入れた材料の数量"},{"term":"払出数量","definition":"倉庫等から製造などへ払い出した材料の数量"},{"term":"材料消費額","definition":"製造等で消費した材料の数量を所定の単価で評価した金額"},{"term":"材料元帳","definition":"材料の種類ごとに受入れ・払出し・残高などを記録する帳簿"},{"term":"月初材料","definition":"対象月の初めに残っていた未消費の材料"},{"term":"月末材料","definition":"対象月の終わりに残っている未消費の材料"},{"term":"消費単価","definition":"材料等の消費量を金額に換算するために用いる1単位当たりの金額"}],"inlineGlossary":[{"id":"materials-ledger","term":"材料元帳","definition":"材料の種類別に受入れ、払出し、返却、残高などを記録する補助簿。"},{"id":"consumption-price","term":"消費単価","definition":"消費した量を金額に直すときに使う、一単位当たりの材料価格。"},{"id":"net-issues","term":"正味の払出量","definition":"現場へ払い出した量から、現場から倉庫に戻した量を引いたもの。"}]}
---

<span id="first-reading"></span>

材料費を計算するには、製造に使った量と、その量を金額へ換算する単価が必要です。月の初めにあった量、入荷した量、倉庫から出した量、戻った量は、材料ごとの記録である<a class="lesson-term" data-lesson-term href="#lesson-term-materials-ledger">材料元帳</a>で確かめます。

倉庫から出した量から、使わずに倉庫へ戻した量を差し引くと、<a class="lesson-term" data-lesson-term href="#lesson-term-net-issues">正味の払出量</a>になります。現場に未使用の材料が翌月へ残る場合は、その増減も消費量に反映します。次に、資料が指定する<a class="lesson-term" data-lesson-term href="#lesson-term-consumption-price">消費単価</a>を掛けて消費額を求め、製品の使用分と工場共通の使用分へ集計します。

原価の対象や直接費・間接費の判断を先に確認したい場合は、[原価の考え方](../cb2-purpose/)と[直接費・間接費の区別](../cb2-traceability/)を参照してください。

<span id="objective-1"></span>

## 月初と受入れを合わせ、払出しと月末へ分ける

材料の種類ごとに、月初数量に当月受入数量を足したものが当月利用できる数量です。これが当月の払出数量と月末数量に分かれます。紛失や他の増減がない条件なら、「月初数量＋受入数量＝払出数量＋月末数量」という関係になります。

製造への払出しがそのまま消費を表す問題では、消費量は月初数量＋受入数量−月末数量で求められます。逆に払出数量が分かれば、月末数量を差額で求められます。式の形を暗記するだけでなく、入ってきた分と残った分を数量の表へ置いて考えましょう。

材料元帳は、材料の種類ごとに受入れ、払出し、残高を記録する帳簿です。材料Aと材料Bでは数量の単位や単価が違うことがあるため、それぞれの残高を追います。木材の板10枚と鋼材20kgの数量を足して「30」とは集計できません。金額に換算すれば合計できますが、その前の数量計算は種類ごとに行います。

材料を製造現場へ渡す際の記録があれば、何の製品のために使ったかを確認できます。問題文では払出しと実際の消費が一致するのか、未使用で戻した材料があるのかも見てください。月末に工場内へ運んだだけで未使用の材料があるときは、その扱いの条件を読む必要があります。このレッスンの各例では、特に断りのない払出しは消費として扱います。

<figure id="material-movement-map">
  <figcaption>図　材料が動く向きと、集計への影響</figcaption>
  <svg aria-hidden="true" focusable="false" viewBox="0 0 380 178" width="380" height="178" style="display:block;width:100%;max-width:34rem;height:auto;margin:0 auto">
    <path d="M105 47h30m-6-5 6 5-6 5M137 70h-30m6-5-6 5 6 5M244 47h30m-6-5 6 5-6 5M276 70h-30m6-5-6 5 6 5M190 84v32m-5-6 5 6 5-6" stroke="var(--teal)" stroke-width="2" fill="none" />
    <rect x="2" y="32" width="103" height="52" rx="10" fill="var(--mint)" stroke="var(--teal)" />
    <text x="53.5" y="64" fill="var(--ink)" text-anchor="middle" font-size="17">仕入先</text>
    <rect x="137" y="32" width="107" height="52" rx="10" fill="var(--mint)" stroke="var(--teal)" />
    <text x="190.5" y="64" fill="var(--ink)" text-anchor="middle" font-size="17">倉庫</text>
    <rect x="276" y="32" width="102" height="52" rx="10" fill="var(--mint)" stroke="var(--teal)" />
    <text x="327" y="64" fill="var(--ink)" text-anchor="middle" font-size="17">製造現場</text>
    <rect x="137" y="118" width="107" height="52" rx="10" fill="var(--blue)" stroke="var(--navy)" />
    <text x="190.5" y="150" fill="var(--ink)" text-anchor="middle" font-size="17">月末残高</text>
  </svg>
  <ol>
    <li><strong>仕入先と倉庫：</strong> 受入れは倉庫の数量を増やし、仕入先への返品は正味受入量を減らします。</li>
    <li><strong>倉庫と製造現場：</strong> 製造へ払い出した量から、使わず倉庫へ戻した量を引くと、倉庫の正味払出量になります。現場の未使用分が月初と月末で変わらないとき、この量が製造の消費量に一致します。</li>
    <li><strong>月末の倉庫：</strong> 倉庫の月初数量に正味受入量を足し、正味払出量を引くと、帳簿の月末残高になります。他に数量が増減する取引があれば、その分も別に追います。</li>
  </ol>
</figure>

数量表を作るときは、倉庫に入ったか出たかに加え、相手が仕入先か製造現場かを確認します。仕入先への返品と製造現場からの返却は、どちらも「戻す」取引ですが、増減を記入する欄が異なります。

現場に未使用の材料を置く場合には、倉庫の正味払出量を求めた後、現場に残った数量を別に調べます。たとえば、現場に月初2kgあり、倉庫から正味10kgが届き、月末に現場へ5kg残ったなら、実際の消費は2＋10−5＝7kgです。倉庫の残高には正味払出量10kg、製造原価には実際の消費量7kgを使います。数量の式と例題は[材料を渡す時と使う時の区別](../cb2-material-use/#worked-material-in-staging)でも確認できます。

<span id="worked-1"></span>

### 例題1：材料元帳の空欄を数量で埋める

同じ材料について、月初40kg、当月受入180kg、製品Aへの払出90kg、製品Bへの払出70kgという記録があります。他の増減はありません。月末数量と当月消費量を求めます。

使える数量は40＋180＝220kgです。払出合計は90＋70＝160kgなので、月末数量は220−160＝60kgとなります。220kgが消費160kgと残高60kgへ分かれたと説明できます。受入180kgを消費量と取り違えると、20kg多く計算してしまいます。

| 区分 | 数量 |
| --- | ---: |
| 月初 | 40kg |
| 当月受入 | 180kg |
| 利用可能合計 | 220kg |
| Aへ払出し | 90kg |
| Bへ払出し | 70kg |
| 月末 | 60kg |

倉庫で実際に数えた月末数量も60kgなら、記録上の数量と一致します。仮に現物が55kgなら、差の5kgの原因を追加確認する必要があります。問題が減耗や紛失の条件を示していないのに、差額を勝手に製品Aだけの消費へは足せません。数量記録がつながるかという確認が、金額計算より先です。

<span id="objective-2"></span>

## 指定された消費単価で金額へ換算する

消費単価が1kg当たり500円なら、160kgの消費額は160×500＝80,000円です。単価の単位は円/kgなので、消費したkg数を掛けると金額の単位は円になります。材料が「1袋10kg、1袋5,000円」と示されていれば、5,000÷10＝500円/kgと換算できます。式に単位を添えると、袋数にkg単価を掛ける間違いに気付きやすくなります。

材料単価がすべて同じなら、数量のつながりをそのまま金額にも使えます。月初額＋当月受入額−月末額＝当月消費額です。ただし、材料の購入価格が途中で変わると、使った分へ付ける単価の指定が必要です。このコースでは問題が示す条件を用い、価格の違う材料へ理由なく最後の購入単価を当てはめません。

平均単価を使うように指示された場合は、利用できる材料の総額を総数量で割ります。各購入単価を単純に足して件数で割るのは、購入量が違う場合には正しくありません。数量の多い購入分が、総額と総数量の中でその量に応じて反映される仕組みを式で確かめます。これは条件付きの基礎計算であり、上位の原価計算方式を別に持ち込む必要はありません。

<span id="worked-2"></span>

### 例題2：価格が違う材料を指定の平均単価で評価する

同じ材料が月初に20kg、単価400円で残っています。当月は80kgを単価500円で受け入れました。当月の消費量は70kgです。この問題では、利用できる全数量の金額を平均した単価を、消費分と月末分の両方に用いるものとします。

利用可能数量は20＋80＝100kg、総額は20×400＋80×500＝48,000円です。平均単価は48,000÷100＝480円/kgとなります。400円と500円を単純平均した450円では、20kgと80kgという量の違いが無視されます。

消費額は70×480＝33,600円です。月末数量は100−70＝30kg、月末額は30×480＝14,400円です。33,600＋14,400＝48,000円となり、利用可能な総額と一致します。計算を終えたら、数量70＋30＝100kgと金額33,600＋14,400＝48,000円の両方を確かめてください。

### 材料を返したときは、その向きを読む

購入した材料の一部を仕入先へ返すと、倉庫へ受け入れた材料が外へ出るため、正味の受入数量が減ります。製造へ払い出した材料の未使用分を倉庫へ戻すと、製造での正味の消費量が減ります。同じ「返品・返却」でも、相手が仕入先か製造現場かで数量表の置き方が違います。

月初10kg、購入50kg、仕入先へ返品5kg、月末15kgなら、利用可能量は10＋50−5＝55kg、消費量は55−15＝40kgです。別の例で、製造へ45kg払い出して5kg戻したなら、正味消費量は45−5＝40kgです。どちらも40kgになりますが、途中の事実は異なります。記録の向きを言葉で説明してから足し引きを決めます。

<span id="worked-material-ledger"></span>

### 例題　材料元帳と二種類の返却記録を突き合わせる

家具工場で、同じ品種の木材を製品A・Bの加工と、両製品に共通する治具の製作に使います。治具は、加工する材料を所定の位置で支えたり固定したりする道具です。月初は20kg（400円/kg）。当月は90kg（500円/kg）を受け入れ、このうち不良品10kgを受入単価で仕入先へ返品しました。返品後に利用できる材料の総額を総数量で割った平均単価を、当月の消費分と月末分の両方に用います。製造現場で使わずに戻した木材は、払い出したときと同じ平均単価で倉庫へ戻します。

| 記録 | 数量 | 数量表での扱い |
| --- | ---: | --- |
| 月初残高 | 20kg | 月初に利用できた材料 |
| 仕入先からの受入票 | 90kg | 受入れを増やす |
| 仕入先への返品票 | 10kg | 正味受入量を減らす |
| 製品Aの払出票 | 45kg | Aへの払出しを増やす |
| 製品Aの未使用分の返却票 | 5kg | Aの消費量を減らす |
| 製品Bの払出票 | 30kg | Bへの払出しを増やす |
| 共通の治具作りの払出票 | 10kg | 共通の消費量を増やす |

最初に単価の計算範囲を確定します。仕入先へ返した10kgは500円/kgで受け入れた分なので、受入額45,000円から5,000円を引きます。月初分を合わせると、利用可能な数量は20＋90−10＝100kg、金額は8,000＋45,000−5,000＝48,000円です。指定された平均単価は48,000円÷100kg＝480円/kgとなります。

製品Aへの払出しは45kgですが、5kgを使わずに戻したため、Aの消費は40kgです。Bの30kgと共通の10kgを合わせた正味消費量は80kgで、月末には20kg残ります。製造現場からの返却を仕入先への返品と一緒にして平均単価を求めると、いったん出した材料が倉庫へ戻っただけなのに、利用できる材料の全体量まで減ってしまいます。

製品Aには40kg×480円/kg＝19,200円、製品Bには30kg×480円/kg＝14,400円を直課します。共通の治具に使った10kgは、製品別に直接把握していないため、4,800円を間接材料費に集めます。消費額38,400円と月末額9,600円の合計は48,000円です。分類の結果から逆向きに足し戻すと、受け入れられた材料がすべて消費分か残存分へつながったことを確認できます。

<details id="try-material-count">
  <summary>棚卸しの記録を読む　現物が18kgしかないとき、Aの消費量を2kg増やしてよいでしょうか。</summary>
  <p>帳簿の月末残高20kgと現物18kgには2kgの差があります。資料の単価なら2kg×480円/kg＝960円です。ただし、現物が不足したという情報だけでは、Aの製造で使ったとは判断できません。まず未記入の払出しや返却、数え間違いなどの資料を確認します。この設問では差の原因も処理方法も指定されていないため、Aの消費量40kgに2kgを足す根拠はありません。</p>
</details>

<span id="objective-3"></span>

## 製品別の消費記録を直課し、共通分を分けておく

材料費の総額が求まった後は、どの製品へ集計するかを確認します。製品別に使用量が記録されている主材料は、その消費額を各製品へ直課できます。全製品に共通して使い、製品別には直接把握しない補助材料は、間接材料費として別に集計し、後で指定基準により配賦します。

材料の受入れから月末までの表と、製品別の消費額の表はつながります。消費総額のうち一部をAへ、別の一部をBへ、残りを共通分へ集計するので、それらの合計は材料消費総額へ戻るはずです。材料費総額を製品ごとへそのまま記入して二重に計上しないよう、集計先を一つずつ決めます。

<span id="worked-3"></span>

### 例題3：二種類の材料から直接・間接を集計する

主材料の月初は30kg、当月受入は170kg、月末は40kg、単価はすべて600円/kgです。消費160kgの内訳はA用90kg、B用70kgと記録されています。別の共通補助材料は月初5,000円、当月受入12,000円、月末3,000円です。補助材料は全額を間接材料費とし、他の増減はありません。

まず主材料160kgの消費額を、160×600＝96,000円と求めます。Aへ90×600＝54,000円、Bへ70×600＝42,000円を直課します。補助材料の消費額は5,000＋12,000−3,000＝14,000円で、製造間接費の材料分として集めます。

材料消費総額は54,000＋42,000＋14,000＝110,000円です。主材料の月末24,000円と補助材料の月末3,000円は未消費なので、この110,000円へ加えません。材料全体の利用可能額137,000円が、消費110,000円と月末27,000円に分かれることも確認できます。


<span id="worked-material-record-control"></span>

### 例題　倉庫の数量と、製品別の負担額を別々に訂正する

材料元帳の月末残高と現物の数量を照合すると、出入りの記録に漏れがないかを確認できます。製品別の集計を確かめるには、さらに払出票の製品番号や、実際の使用先を示す作業記録を見ます。材料を使った製品を取り違えても、倉庫から出た数量は変わらないためです。現物と一致した段階で確認を終えると、製品Aが負担すべき原価を、製品Bなどへ残したままにするおそれがあります。

同じ材料について、月初残高は20kg、390円/kgです。当月に60kgを470円/kgで受け入れました。仕入先への返品はなく、数量と金額は受入票と一致しています。設問の指定により、利用可能な材料の総額を総数量で割った単価を使い、消費と月末残高の両方を評価します。

訂正前の集計では、製品Aに26kg、製品Bに34kg、共通作業に8kgを消費したと記録されていました。元帳の月末残高は12kgですが、倉庫の現物は16kgです。照合の結果、次の3件が分かりました。これ以外に記録漏れはなく、製造現場に未使用の材料は残っていません。

- Aへ払い出した26kgのうち、4kgは未使用で倉庫へ返却済みでした。返却票はありましたが、元帳とAの消費集計には未記入です。
- Bへ直課した34kgのうち、6kgは両製品に共通する治具の整備に使用していました。設問では、この6kgを製品別に割り振らず、間接材料費に集めます。
- Aへ直課した量のうち、返却した4kgとは別の3kgは、払出票の製品番号を取り違えたものです。実際にはBの製造に使用していました。

#### 訂正のたびに、変わった欄だけを追う

最初の4kgは倉庫に戻っているので、Aの消費を4kg減らし、倉庫の残高を4kg増やします。続く2件では材料をすでに使っています。Bから共通へ6kg、AからBへ3kgを移すと、材料の使用先は変わりますが、倉庫へ戻った材料はありません。

**表　訂正ごとに動いた数量を追う**

<figure id="cb2-materials-return-ticket" data-cb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 329" width="432" height="329" role="img" aria-labelledby="cb2-materials-return-ticket-title cb2-materials-return-ticket-desc"><title id="cb2-materials-return-ticket-title">材料照合の控え</title><desc id="cb2-materials-return-ticket-desc">利用可能量・指定平均単価は80kg・450円/kg。未記入の倉庫への返却はAから4kg。Bに入れたが共通作業に使用は6kg。Aの番号だがBが使用は3kg。物が倉庫へ戻った4kgと、使用先だけを訂正する6kg・3kgを、別の原票として区別します。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><path d="M16 12H386L416 42V317H16Z M386 12V42H416" fill="var(--paper)" stroke="var(--muted)" stroke-width="2"/><text x="32" y="46" font-size="21" text-anchor="start" fill="currentColor">材料照合の控え</text><text x="32" y="73" font-size="18" text-anchor="start" fill="currentColor">学習用の架空資料</text><path d="M32 84H398" stroke="var(--muted)"/><text x="32" y="110" font-size="18" text-anchor="start" fill="currentColor">利用可能量・指定平均単価</text><text x="398" y="135" font-size="19" text-anchor="end" fill="currentColor">80kg・450円/kg</text><text x="32" y="166" font-size="18" text-anchor="start" fill="currentColor">未記入の倉庫への返却</text><text x="398" y="191" font-size="19" text-anchor="end" fill="currentColor">Aから4kg</text><text x="32" y="222" font-size="18" text-anchor="start" fill="currentColor">Bに入れたが共通作業に使用</text><text x="398" y="247" font-size="19" text-anchor="end" fill="currentColor">6kg</text><text x="32" y="278" font-size="18" text-anchor="start" fill="currentColor">Aの番号だがBが使用</text><text x="398" y="303" font-size="19" text-anchor="end" fill="currentColor">3kg</text></g></svg><figcaption>物が倉庫へ戻った4kgと、使用先だけを訂正する6kg・3kgを、別の原票として区別します。</figcaption></figure>

<figure id="material-record-reconciliation">
<figcaption>記録を直したときに動く残高と製品別消費量</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="記録を直したときに動く残高と製品別消費量">

| 照合の順 | 消費の内訳 | 検算と着眼点 |
| --- | --- | --- |
| 訂正前 | A 26kg、B 34kg、共通8kg | 消費68kg＋倉庫12kg＝80kg。現物は16kg |
| 返却を反映 | A 22kg、B 34kg、共通8kg | 消費64kg＋倉庫16kg＝80kg。Aから倉庫へ4kgが戻った |
| 共通分を移す | A 22kg、B 28kg、共通14kg | 消費64kg＋倉庫16kg＝80kg。Bから共通へ6kgを移した |
| 製品番号を直す | A 19kg、B 31kg、共通14kg | 消費64kg＋倉庫16kg＝80kg。AからBへ3kgを移した |

</div>
</figure>

右の列で、倉庫の残高が変わるのは、返却を反映した行だけです。真ん中の製品別の欄は、その後も使用先の証拠に応じて変わります。たとえば共通作業の6kgを間接材料費へ加えたまま、Bから減らすのを忘れると、消費合計が70kgになり、月末残高16kgと合わせて86kgになります。利用可能な80kgを超えた6kgが、二重集計の手掛かりです。AからBへの3kgは両製品の差し引きが同額なので、振替をすべて忘れた場合は総額の検算では見つかりません。元の払出票と実際の製品番号を照合する必要があります。

#### 訂正した数量を金額に直し、二方向から照合する

利用可能額は20×390＋60×470＝36,000円、数量は20＋60＝80kgです。指定の平均単価は36,000円÷80kg＝450円/kgとなります。Aの直接材料費は19×450＝8,550円、Bは31×450＝13,950円です。共通作業の14kgは、14×450＝6,300円を間接材料費に集めます。実際に使った64kg×450＝28,800円と、A・B・共通の合計は一致します。

倉庫の月末残高は現物と同じ16kgで、16×450＝7,200円です。利用可能額36,000円は、消費28,800円と月末残高7,200円に分かれます。倉庫の数量が一致したかと、使用先ごとの金額を証拠から説明できるかの両方を確かめて、照合を終えます。


<section class="cb-visual-lab" id="cb2-materials-visual-lab" data-cb-lab aria-labelledby="cb2-materials-lab-title"><h3 id="cb2-materials-lab-title">倉庫の照合が済んだ後も、使用先を追う</h3><p>同じ80kg・36,000円の資料を、返却、共通作業、製品番号の順に直します。どの訂正で倉庫の金額が動くかを観察してください。</p><fieldset data-cb-lab-controls hidden><legend>条件を比べる</legend><label for="cb2-materials-control-before"><input id="cb2-materials-control-before" type="radio" name="cb2-materials-case" value="before" data-cb-lab-choice checked> 訂正前の記録</label><label for="cb2-materials-control-returned"><input id="cb2-materials-control-returned" type="radio" name="cb2-materials-case" value="returned" data-cb-lab-choice> 未使用4kgの返却を反映</label><label for="cb2-materials-control-correct"><input id="cb2-materials-control-correct" type="radio" name="cb2-materials-case" value="correct" data-cb-lab-choice> 使用先も原票で訂正</label></fieldset><div data-cb-lab-state="before" data-cb-lab-label="訂正前の記録" data-cb-lab-summary="記録上はA26kg・B34kg・共通8kg・倉庫12kgです。各量に450円/kgを掛けると合計36,000円ですが、倉庫の現物16kgと合いません。"><figure id="cb2-materials-case-before" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 295" width="432" height="295" role="img" aria-labelledby="cb2-materials-case-before-title cb2-materials-case-before-desc"><title id="cb2-materials-case-before-title">36,000円の内訳を照合する</title><desc id="cb2-materials-case-before-desc">A11,700円、B15,300円、共通3,600円、倉庫5,400円。記録上はA26kg・B34kg・共通8kg・倉庫12kgです。各量に450円/kgを掛けると合計36,000円ですが、倉庫の現物16kgと合いません。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="27" font-size="20" text-anchor="start" fill="currentColor">36,000円の内訳を照合する</text><path d="M24 226H414" stroke="var(--muted)"/><rect x="40.80" y="115.50" width="62.40" height="110.50" fill="var(--teal)" stroke="var(--muted)"/><text x="72.0" y="105.5" font-size="18" text-anchor="middle" fill="currentColor">11,700円</text><text x="72.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">A</text><rect x="136.80" y="81.50" width="62.40" height="144.50" fill="var(--teal)" stroke="var(--muted)"/><text x="168.0" y="71.5" font-size="18" text-anchor="middle" fill="currentColor">15,300円</text><text x="168.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">B</text><rect x="232.80" y="192.00" width="62.40" height="34.00" fill="var(--teal)" stroke="var(--muted)"/><text x="264.0" y="182.0" font-size="18" text-anchor="middle" fill="currentColor">3,600円</text><text x="264.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">共通</text><rect x="328.80" y="175.00" width="62.40" height="51.00" fill="var(--teal)" stroke="var(--muted)"/><text x="360.0" y="165.0" font-size="18" text-anchor="middle" fill="currentColor">5,400円</text><text x="360.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">倉庫</text><text x="24" y="282" font-size="18" text-anchor="start" fill="currentColor">0〜18,000円（共通の尺度）</text></g></svg><figcaption>記録上はA26kg・B34kg・共通8kg・倉庫12kgです。各量に450円/kgを掛けると合計36,000円ですが、倉庫の現物16kgと合いません。</figcaption></figure></div><div data-cb-lab-state="returned" data-cb-lab-label="未使用4kgの返却を反映" data-cb-lab-summary="返却によりAは22kg、倉庫は16kgへ直します。消費合計は64kgになり、倉庫との照合は取れましたが、使用先の誤りはまだ残っています。" hidden><figure id="cb2-materials-case-returned" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 295" width="432" height="295" role="img" aria-labelledby="cb2-materials-case-returned-title cb2-materials-case-returned-desc"><title id="cb2-materials-case-returned-title">36,000円の内訳を照合する</title><desc id="cb2-materials-case-returned-desc">A9,900円、B15,300円、共通3,600円、倉庫7,200円。返却によりAは22kg、倉庫は16kgへ直します。消費合計は64kgになり、倉庫との照合は取れましたが、使用先の誤りはまだ残っています。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="27" font-size="20" text-anchor="start" fill="currentColor">36,000円の内訳を照合する</text><path d="M24 226H414" stroke="var(--muted)"/><rect x="40.80" y="132.50" width="62.40" height="93.50" fill="var(--teal)" stroke="var(--muted)"/><text x="72.0" y="122.5" font-size="18" text-anchor="middle" fill="currentColor">9,900円</text><text x="72.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">A</text><rect x="136.80" y="81.50" width="62.40" height="144.50" fill="var(--teal)" stroke="var(--muted)"/><text x="168.0" y="71.5" font-size="18" text-anchor="middle" fill="currentColor">15,300円</text><text x="168.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">B</text><rect x="232.80" y="192.00" width="62.40" height="34.00" fill="var(--teal)" stroke="var(--muted)"/><text x="264.0" y="182.0" font-size="18" text-anchor="middle" fill="currentColor">3,600円</text><text x="264.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">共通</text><rect x="328.80" y="158.00" width="62.40" height="68.00" fill="var(--teal)" stroke="var(--muted)"/><text x="360.0" y="148.0" font-size="18" text-anchor="middle" fill="currentColor">7,200円</text><text x="360.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">倉庫</text><text x="24" y="282" font-size="18" text-anchor="start" fill="currentColor">0〜18,000円（共通の尺度）</text></g></svg><figcaption>返却によりAは22kg、倉庫は16kgへ直します。消費合計は64kgになり、倉庫との照合は取れましたが、使用先の誤りはまだ残っています。</figcaption></figure></div><div data-cb-lab-state="correct" data-cb-lab-label="使用先も原票で訂正" data-cb-lab-summary="Bから共通へ6kg、AからBへ3kgを付け替えるとA19kg・B31kg・共通14kgです。倉庫16kgは変わらず、消費28,800円と倉庫7,200円に分かれます。" hidden><figure id="cb2-materials-case-correct" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 295" width="432" height="295" role="img" aria-labelledby="cb2-materials-case-correct-title cb2-materials-case-correct-desc"><title id="cb2-materials-case-correct-title">36,000円の内訳を照合する</title><desc id="cb2-materials-case-correct-desc">A8,550円、B13,950円、共通6,300円、倉庫7,200円。Bから共通へ6kg、AからBへ3kgを付け替えるとA19kg・B31kg・共通14kgです。倉庫16kgは変わらず、消費28,800円と倉庫7,200円に分かれます。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="27" font-size="20" text-anchor="start" fill="currentColor">36,000円の内訳を照合する</text><path d="M24 226H414" stroke="var(--muted)"/><rect x="40.80" y="145.25" width="62.40" height="80.75" fill="var(--teal)" stroke="var(--muted)"/><text x="72.0" y="135.25" font-size="18" text-anchor="middle" fill="currentColor">8,550円</text><text x="72.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">A</text><rect x="136.80" y="94.25" width="62.40" height="131.75" fill="var(--teal)" stroke="var(--muted)"/><text x="168.0" y="84.25" font-size="18" text-anchor="middle" fill="currentColor">13,950円</text><text x="168.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">B</text><rect x="232.80" y="166.50" width="62.40" height="59.50" fill="var(--teal)" stroke="var(--muted)"/><text x="264.0" y="156.5" font-size="18" text-anchor="middle" fill="currentColor">6,300円</text><text x="264.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">共通</text><rect x="328.80" y="158.00" width="62.40" height="68.00" fill="var(--teal)" stroke="var(--muted)"/><text x="360.0" y="148.0" font-size="18" text-anchor="middle" fill="currentColor">7,200円</text><text x="360.0" y="253" font-size="18" text-anchor="middle" fill="currentColor">倉庫</text><text x="24" y="282" font-size="18" text-anchor="start" fill="currentColor">0〜18,000円（共通の尺度）</text></g></svg><figcaption>Bから共通へ6kg、AからBへ3kgを付け替えるとA19kg・B31kg・共通14kgです。倉庫16kgは変わらず、消費28,800円と倉庫7,200円に分かれます。</figcaption></figure></div><p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>三つの条件と理由を読む</summary><dl><dt>訂正前の記録</dt><dd>記録上はA26kg・B34kg・共通8kg・倉庫12kgです。各量に450円/kgを掛けると合計36,000円ですが、倉庫の現物16kgと合いません。</dd><dt>未使用4kgの返却を反映</dt><dd>返却によりAは22kg、倉庫は16kgへ直します。消費合計は64kgになり、倉庫との照合は取れましたが、使用先の誤りはまだ残っています。</dd><dt>使用先も原票で訂正</dt><dd>Bから共通へ6kg、AからBへ3kgを付け替えるとA19kg・B31kg・共通14kgです。倉庫16kgは変わらず、消費28,800円と倉庫7,200円に分かれます。</dd></dl></details></section>

<section class="guided-lesson" id="guided-materials" aria-labelledby="guided-materials-title">
<h3 id="guided-materials-title">途中で確認　返却と付け替えを区別する</h3>
<p id="guided-materials-prompt">月初12kg、当月入庫48kgです。Aに22kgを出し、未使用の4kgが倉庫に戻りました。Bへ出した30kgのうち2kgは工場共通の使用に付け替えます。Bと共通への払出分はすべて使用済みです。ほかに出入りはありません。倉庫の月末残高は何kgですか。</p>
<form data-guided-practice data-expected="12" data-guided-hint="共通への付け替えでは材料が倉庫へ戻りません。在庫に戻るのは未使用で返却した分です。" aria-labelledby="guided-materials-title" aria-describedby="guided-materials-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-materials-input">答え（kg）</label> <input id="guided-materials-input" name="answer" aria-describedby="guided-materials-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>在庫は12＋48−22＋4−30＝12kg。Bから共通への付け替えは、倉庫を出た30kgの使い道を変更するだけです。</p>
</details>
</section>

### 不明なのが購入量のときも、同じ関係式を使う

月初、受入れ、消費、月末の四つの関係を理解すると、どこが空欄でも逆に求められます。式を新しく覚えるより、「入ってきた総量と行き先の総量が等しい」と考えてください。特に購入量を問う問題では、消費量と月末残高の合計から、月初にすでにあった分を引きます。

<span id="worked-4"></span>

### 例題4：必要な受入量と返品の影響を逆算する

材料が月初に35kgあり、当月はAへ90kg、Bへ65kgを消費し、月末には25kgを残しました。紛失や返品はありません。当月の受入数量は、消費155kg＋月末25kg−月初35kg＝145kgです。月初35kg＋受入145kg＝消費155kg＋月末25kg＝180kgで一致します。

今度は、当月購入分のうち仕入先への返品が10kgあったとします。他の条件が同じなら、正味受入145kgを確保するため、返品前に購入した数量は145＋10＝155kgです。受入と返品を合わせた145kgを「返品前の購入量」と答えないようにします。155kg買い、10kg戻し、正味145kgが加わったという順で読みます。

単価がすべて500円/kgなら、月初17,500円、返品前購入77,500円、返品5,000円、消費77,500円、月末12,500円です。17,500＋77,500−5,000＝90,000円が、77,500＋12,500＝90,000円に分かれます。購入額と消費額がこの例では偶然どちらも77,500円ですが、計算の意味は別です。同額になったことを理由に、購入額を常に消費額とみなさないようにします。

### 数字を表へ写す前に条件を短くメモする

材料の問題では「月末残高は帳簿額」「単価はすべて同じ」「払出しはそのまま製造で消費」「返品以外の増減なし」などが計算を決めます。条件が付いた単価や数量を省略すると、後からどの数字を使ったか追えなくなります。最初は計算用紙に「kg」「円/kg」「A用」「共通」と書き添えてください。途中式を丁寧に残すことは、理解のためだけでなく、答えの単位や集計先を確認する手段にもなります。


### 受入れの時点と、支払いの時点を読み分ける

月末までに倉庫へ届いて受け入れた材料が、代金の支払いだけ翌月という条件なら、その数量は当月の受入記録へ含めます。逆に、来月届く材料の予約代を当月払っただけでは、当月の倉庫にその材料が増えたとは限りません。数量表の受入れを現金の動きだけから作らないようにしてください。

たとえば、当月受入済みの材料が100kg、来月受入予定が20kgで、予定分の代金も当月払いという資料なら、当月の受入数量は100kgです。120kgへ足すと、まだない材料を当月使えることにしてしまいます。資料が「当月購入」とだけ書くときは、各設問の受入条件に従います。このコースの例では数量の関係を明確にするため、受入れと他の増減の有無を示しています。

<span id="worked-transfer"></span>

### 例題　仕入先に返品した後の平均単価で、消費額を確かめる

月初に15kgを1kg当たり200円で持っていました。当月は同じ材料を25kg、1kg当たり340円で仕入れ、そのうち5kgを仕入先へ返品しました。返品分の取得額は仕入時の単価で取り消し、残った材料の金額の合計を数量の合計で割った平均単価を使うとします。

| 平均単価を出すための資料 | 数量 | 金額 |
| --- | ---: | ---: |
| 月初の残り | 15kg | 3,000円 |
| 仕入先に戻さなかった当月分 | 20kg | 6,800円 |
| 合計 | 35kg | 9,800円 |

平均単価は9,800円÷35kg＝280円/kgです。現場へ20kg出し、使わなかった3kgが倉庫へ戻ったとき、現場の月初・月末に未使用分がなければ消費量は17kgです。倉庫への返却は現場への払出しを取り消すので、仕入単価340円で改めて購入したことにはなりません。消費額は17kg×280円＝4,760円、月末の残り18kgは5,040円で、二つの合計は9,800円に戻ります。

仕入先へ返品した量が10kgだった場合、平均単価はいくらになりますか。17kgを消費したときの金額も求めてください。

<details>
<summary>平均単価と消費額の計算を読む</summary>
<p>仕入分は15kg×340円＝5,100円、月初と合わせて30kgで8,100円です。平均単価は270円になり、同じ17kgを消費した場合の消費額は4,590円、残る13kgの金額は3,510円です。</p>
</details>

## 数量の式から、自分で金額へ進む

袋とkgが混じるときは、単価と同じ単位で数量をそろえます。1袋8kgの材料を月初2袋、当月に10袋を受け入れ、月末3袋残っています。1袋2,400円で価格差はありません。使ったのは2＋10−3＝9袋、重さは9×8＝72kg、消費額は9×2,400＝21,600円です。1kg当たり300円に直して72×300と計算しても同じです。袋数9へkg単価300円を直接掛けると、単位が一致しません。

次は自力で解きましょう。月初材料25kg、当月受入125kg、月末30kg、すべて単価400円/kgです。製品Aへ80kg、Bへ40kgを消費しました。他に共通の補助材料を6,000円分消費しています。主材料消費量、A・Bの直接材料費、間接材料費、材料消費総額、主材料月末額を求めてください。

主材料消費量は25＋125−30＝120kg、A32,000円、B16,000円です。間接材料費6,000円を加えた消費総額は54,000円、主材料月末額は30×400＝12,000円です。金額に直した主材料は、月初10,000円＋受入50,000円＝消費48,000円＋月末12,000円で照合できます。補助材料の消費6,000円は、この主材料数量表へ混ぜず、金額段階で合計します。

### 応用　正味消費から払出量を逆算する

材料の月初は30kg、受入れは75kgです。仕入先へ当月受入分のうち5kgを返品した後、月末に24kg残りました。製品Aの消費は42kg、共通の補助作業には6kg使用しました。製品Bへ払い出した材料のうち、Bの作業で使わなかった4kgは倉庫に戻しました。これら以外に材料の動きはなく、単価は同じで600円/kgです。Bへの払出量、Bの直接材料費、共通の間接材料費を求めてください。

<details id="try-material-reverse">
  <summary>解答と逆算の順序を確認する</summary>
  <p>利用可能量は30＋75−5＝100kg、正味消費量は100−24＝76kgです。Aの42kgと共通の6kgを除くと、Bの消費は28kg。倉庫へ戻した4kgも、当初はBへ払い出していたので、Bへの払出量は28＋4＝32kgとなります。Bの直接材料費は消費した28kg×600円/kg＝16,800円、間接材料費は6kg×600円/kg＝3,600円です。数量を確かめると、42＋32＋6−4＋24＝100kgとなり、利用可能量に戻ります。</p>
</details>

## 公式資料で確かめる

- [日本商工会議所・原価計算初級の出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)
- [日本商工会議所・試験年度別の適用範囲](https://www.kentei.ne.jp/bookkeeping/exam-list)
- [日本商工会議所・原価計算初級のサンプル問題案内](https://www.kentei.ne.jp/bookkeeping/ca/sample)
- [日本商工会議所・上位級とのつながり](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)

出題範囲の確認日：2026年12月2日。数値・企業例・練習問題は当サイトで作成しています。
