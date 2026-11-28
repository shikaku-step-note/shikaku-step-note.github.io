---
{
  "stableId": "ip-earned-value",
  "qualification": "it-passport",
  "title": "EVMで進捗と費用を読む：PV・EV・AC",
  "description": "PV・EV・ACを同じ評価日で比較し、SPIとCPI、差異、条件付きの完成時費用見積りを段階的に学びます。進捗と支出を棒グラフで読み分けます。",
  "unit": 10,
  "syllabus": [
    27
  ],
  "order": 32,
  "minutes": 105,
  "sample": false,
  "updated": "2026-11-28",
  "objectives": [
    "PV・EV・ACを仕事と支出の記録から求める",
    "SV・CV・SPI・CPIを計算して進捗と費用を区別する",
    "残作業の前提を付けた費用見積りと指標の限界を説明する"
  ],
  "prerequisite": "「プロジェクト管理」「工程計画」「人員配置」で、仕事の順序と基準計画を学んでから進みます。",
  "keywords": [
    "EVMで進捗と費用を読む：PV・EV・AC",
    "ITパスポート",
    "PV",
    "EV",
    "AC",
    "CPI",
    "SPI"
  ],
  "glossary": [
    {
      "term": "PV",
      "definition": "評価時点までに終える予定だった仕事の予算額。"
    },
    {
      "term": "EV",
      "definition": "評価時点で実際に完了した仕事を、当初の予算で評価した額。"
    },
    {
      "term": "AC",
      "definition": "評価時点までの対象の仕事に実際にかかった費用。"
    },
    {
      "term": "CPI",
      "definition": "EVをACで割ったコスト効率指数。"
    },
    {
      "term": "SPI",
      "definition": "EVをPVで割った進捗効率指数。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "term-1",
      "term": "PV",
      "definition": "評価時点までに終える予定だった仕事の予算額。"
    },
    {
      "id": "term-2",
      "term": "EV",
      "definition": "評価時点で実際に完了した仕事を、当初の予算で評価した額。"
    },
    {
      "id": "term-3",
      "term": "AC",
      "definition": "評価時点までの対象の仕事に実際にかかった費用。"
    },
    {
      "id": "term-4",
      "term": "CPI",
      "definition": "EVをACで割ったコスト効率指数。"
    },
    {
      "id": "term-5",
      "term": "SPI",
      "definition": "EVをPVで割った進捗効率指数。"
    }
  ]
}
---

## 進み具合と支出を、同じ物差しにそろえる

プロジェクトの進捗を知るには、使った金額だけでなく、どれだけの仕事が完了したかを確かめる必要があります。費用が少なくても、予定の仕事をほとんど終えていなければ順調とはいえません。反対に、予定以上の仕事を終えたために支出が増えた場合と、同じ仕事に余分な費用がかかった場合も区別します。

EVMは、計画していた仕事、実際に完了した仕事、実際の支出を、予算の金額という共通の物差しで比較する方法です。Earned Value Managementの略で、「完成した成果を、あらかじめ割り当てた予算で評価する」点が中心になります。作業日数や支払額を、そのまま完成度とみなす方法ではありません。

たとえば同じ難しさの点検票を10枚作り、1枚に10万円の予算を割り当てたなら、完成して確認を受けた5枚の成果は50万円分と評価できます。この50万円は、実際に50万円を使ったという意味ではありません。実支出が40万円でも70万円でも、同じ完成5枚なら成果の評価額は50万円です。

<span id="ip-earned-value-three-measures"></span>

## PV・EV・ACは、何の金額かを先に読む

<a class="lesson-term" data-lesson-term href="#lesson-term-term-1">PV</a>はPlanned Valueで、評価する時点までに終える予定だった仕事の予算額です。<a class="lesson-term" data-lesson-term href="#lesson-term-term-2">EV</a>はEarned Valueで、その時点までに実際に終えた仕事を当初の予算で評価した額です。<a class="lesson-term" data-lesson-term href="#lesson-term-term-3">AC</a>はActual Costで、その仕事に実際にかかった費用を表します。三つとも金額の単位で表せますが、表す対象はそれぞれ違います。

評価する日をそろえることも大切です。月末の計画額と、翌月の成果を比べると、同じ時点で予定からどれだけずれたか分からなくなります。また、完了をどう認定するかは、作業の開始前に決めます。「ほぼ終わった」という自己申告を、その場で都合よく100％へ読み替えてはいけません。

<span id="ip-earned-value-starter"></span>

### 例題1　支出が少なくても、進み方は別に見る

点検票10枚に合計100万円の予算を割り当て、今日までに6枚を終える予定でした。実際には5枚が完成し、そのための費用は40万円です。1枚当たりの予算が同じ10万円なら、PVは6×10＝60万円、EVは5×10＝50万円、ACは40万円になります。

進み方は、完成した50万円分と予定の60万円分を比べます。50が60より小さいため、計画した仕事を消化できていません。費用の使い方は、完成した50万円分と実支出40万円を比べます。予算上50万円の成果を40万円で得たので、費用効率は良いと読めます。「費用効率が良いが、進捗は遅い」という二つの性質が同時に成立します。

<figure id="ip-earned-value-point-record" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="評価日をそろえた作業記録"><table><caption>評価日をそろえた作業記録</caption><thead><tr><th scope="col">物差し</th><th scope="col">算定の根拠</th><th scope="col">額</th></tr></thead><tbody><tr><th scope="row">PV</th><td>予定6枚×予算10万円</td><td>60万円</td></tr><tr><th scope="row">EV</th><td>完成5枚×予算10万円</td><td>50万円</td></tr><tr><th scope="row">AC</th><td>実際の支出</td><td>40万円</td></tr></tbody></table></div><figcaption>評価日をそろえた作業記録</figcaption></figure>

## 差で読む指標と、比で読む指標を区別する

スケジュール差異SVはEV−PV、コスト差異CVはEV−ACです。どちらも金額で表す差になります。上の例ならSVは50−60＝−10万円、CVは50−40＝10万円です。SVがマイナスでも「10日遅れ」という意味ではありません。予定した仕事のうち予算10万円分が終わっていない、と読んでから工程表で日程への影響を確かめます。

進捗効率指数<a class="lesson-term" data-lesson-term href="#lesson-term-term-5">SPI</a>はEV÷PV、コスト効率指数<a class="lesson-term" data-lesson-term href="#lesson-term-term-4">CPI</a>はEV÷ACです。比なので、同じ単位同士を割ると単位は消えます。1なら比較する額が等しく、1より小さければ、同じ基準に対する成果が不足しています。SPIは計画した仕事に対する進捗、CPIは支出に対する成果を読む指標なので、どちらを比べているかを式の前に確認します。

上のSPIは50÷60で約0.83、CPIは50÷40で1.25です。CPIが1.25だから、予定より25％早く終わるわけではありません。金額で表した成果と支出の比を、工期の比へそのまま置き換えないようにします。

<span id="ip-earned-value-exam-case"></span>

### 例題2　報告値から、遅れと費用超過を診断する

全体予算BACが240万円の案件について、評価日のPVが120万円、EVが96万円、ACが120万円でした。BACはBudget at Completionで、全体の仕事に割り当てた予算です。PVとEVの比較から、予定の120万円分に対し、完成は96万円分。SPIは96÷120＝0.8で、予定した成果に達していません。

次にEVとACを比べます。予算上96万円の成果を得るために120万円を使っているので、CPIも0.8です。SVは−24万円、CVも−24万円になります。同じマイナス24でも、前者は計画に対する仕事量、後者は成果に対する支出の差を表しています。二つの差を足して「損失48万円」と扱うものではありません。

この時点で必要なのは、単に予算の残り120万円を計算することではありません。残る仕事は予算上240−96＝144万円分あるので、今までと同じ費用効率で続けられるか、どの作業で手戻りが起きているかを調べます。進捗報告では、値の計算に加えて、原因、残作業、判断が必要な期限を伝えます。

<figure id="ip-earned-value-three-bars" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 221" width="480" height="331.5" role="img" aria-label="棒の長さは金額に比例。PV120万円,EV96万円,AC120万円" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="23" text-anchor="start" font-size="16">棒の長さは金額に比例</text><text x="12" y="69" text-anchor="start" font-size="16">PV</text><rect x="76" y="52" width="104.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="180.0" y="95" text-anchor="end" font-size="14">120万円</text><text x="12" y="121" text-anchor="start" font-size="16">EV</text><rect x="76" y="104" width="83.2" height="24" fill="var(--blue)" stroke="currentColor" /><text x="159.2" y="147" text-anchor="end" font-size="14">96万円</text><text x="12" y="173" text-anchor="start" font-size="16">AC</text><rect x="76" y="156" width="104.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="180.0" y="199" text-anchor="end" font-size="14">120万円</text></g></svg><figcaption>横軸の基準は全体予算240万円です。PVとACの額が同じでも、比べる相手がEVであることを区別します。</figcaption></figure>

## 完成までの費用見積りには、前提を付ける

完成までにかかる総費用の見積りをEACと呼びます。EACはEstimate at Completionの略です。将来も現在と同じCPIが続くという仮定を置くなら、全体予算BACをCPIで割って見積もれます。上の240万円、CPI0.8ならEACは240÷0.8＝300万円です。当初予算との差60万円は、この仮定の下で見込まれる超過です。

この見積りを、将来必ず300万円かかるという事実と扱ってはいけません。残作業の種類が変わる場合、一度だけの手戻り費用だった場合、対策で生産性が変わる場合には、仮定を見直します。別の見積りを選ぶときは、結果の大小ではなく、残作業をどの費用条件で実行できるかを説明します。完成時の費用見積りは、指標の意味を深めるための応用例として学びましょう。

### 例題3　一度だけの費用と、今後も続く非効率を分ける

例題2で、追加費用の原因が、最初の一度だけ必要な旧データの補正だったと分かりました。残る仕事については、当初の予算どおりに実施できると合理的に見積もれます。この前提なら、既に使ったAC120万円に、残る予算上の仕事144万円分を加え、EACは264万円です。

300万円と264万円の違いは、計算の好みではありません。300万円は残りにもCPI0.8を適用し、264万円は残りを当初の費用条件で実行するという違いです。後者を使うなら、非効率が繰り返されない根拠と、残作業の再見積りを示す必要があります。どちらの案でも、使い終えた120万円を見積りから消すことはできません。

<section class="ip-visual-lab" id="ip-earned-value-visual-lab" data-ip-lab aria-labelledby="ip-earned-value-visual-title"><h3 id="ip-earned-value-visual-title">棒の組合せから、二つの効率を読み分ける</h3><p>PVは120万円のままです。成果EVと支出ACの組合せを変え、進捗と費用のどちらが変わるかを比較してください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label><input type="radio" name="ip-earned-value-case" data-ip-lab-choice value="0" checked> 成果が不足・支出は120</label><label><input type="radio" name="ip-earned-value-case" data-ip-lab-choice value="1"> 成果144・支出120</label><label><input type="radio" name="ip-earned-value-case" data-ip-lab-choice value="2"> 成果120・支出144</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="SPI＝96÷120＝0.8、CPI＝96÷120＝0.8です。予定した仕事に達せず、その成果に対する支出も多い状態です。"><figure id="ip-earned-value-case-0" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 221" width="480" height="331.5" role="img" aria-label="同じ評価日・全体予算240万円。PV120万円,EV96万円,AC120万円" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="23" text-anchor="start" font-size="16">同じ評価日・全体予算240万円</text><text x="12" y="69" text-anchor="start" font-size="16">PV</text><rect x="76" y="52" width="104.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="180.0" y="95" text-anchor="end" font-size="14">120万円</text><text x="12" y="121" text-anchor="start" font-size="16">EV</text><rect x="76" y="104" width="83.2" height="24" fill="var(--blue)" stroke="currentColor" /><text x="159.2" y="147" text-anchor="end" font-size="14">96万円</text><text x="12" y="173" text-anchor="start" font-size="16">AC</text><rect x="76" y="156" width="104.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="180.0" y="199" text-anchor="end" font-size="14">120万円</text></g></svg><figcaption>遅れ・費用超過</figcaption></figure><p>SPI＝96÷120＝0.8、CPI＝96÷120＝0.8です。予定した仕事に達せず、その成果に対する支出も多い状態です。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="SPI＝144÷120＝1.2、CPI＝144÷120＝1.2です。予定以上の成果を、予算評価額より少ない費用で得ています。" hidden><figure id="ip-earned-value-case-1" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 221" width="480" height="331.5" role="img" aria-label="同じ評価日・全体予算240万円。PV120万円,EV144万円,AC120万円" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="23" text-anchor="start" font-size="16">同じ評価日・全体予算240万円</text><text x="12" y="69" text-anchor="start" font-size="16">PV</text><rect x="76" y="52" width="104.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="180.0" y="95" text-anchor="end" font-size="14">120万円</text><text x="12" y="121" text-anchor="start" font-size="16">EV</text><rect x="76" y="104" width="124.8" height="24" fill="var(--blue)" stroke="currentColor" /><text x="200.8" y="147" text-anchor="end" font-size="14">144万円</text><text x="12" y="173" text-anchor="start" font-size="16">AC</text><rect x="76" y="156" width="104.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="180.0" y="199" text-anchor="end" font-size="14">120万円</text></g></svg><figcaption>進捗先行・費用効率良好</figcaption></figure><p>SPI＝144÷120＝1.2、CPI＝144÷120＝1.2です。予定以上の成果を、予算評価額より少ない費用で得ています。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="SPI＝120÷120＝1、CPI＝120÷144で約0.83です。進捗が計画どおりでも、費用の超過は別に調べます。" hidden><figure id="ip-earned-value-case-2" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 221" width="480" height="331.5" role="img" aria-label="同じ評価日・全体予算240万円。PV120万円,EV120万円,AC144万円" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="23" text-anchor="start" font-size="16">同じ評価日・全体予算240万円</text><text x="12" y="69" text-anchor="start" font-size="16">PV</text><rect x="76" y="52" width="104.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="180.0" y="95" text-anchor="end" font-size="14">120万円</text><text x="12" y="121" text-anchor="start" font-size="16">EV</text><rect x="76" y="104" width="104.0" height="24" fill="var(--blue)" stroke="currentColor" /><text x="180.0" y="147" text-anchor="end" font-size="14">120万円</text><text x="12" y="173" text-anchor="start" font-size="16">AC</text><rect x="76" y="156" width="124.8" height="24" fill="var(--mint)" stroke="currentColor" /><text x="200.8" y="199" text-anchor="end" font-size="14">144万円</text></g></svg><figcaption>進捗どおり・費用超過</figcaption></figure><p>SPI＝120÷120＝1、CPI＝120÷144で約0.83です。進捗が計画どおりでも、費用の超過は別に調べます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>成果が不足・支出は120</dt><dd>SPI＝96÷120＝0.8、CPI＝96÷120＝0.8です。予定した仕事に達せず、その成果に対する支出も多い状態です。</dd><dt>成果144・支出120</dt><dd>SPI＝144÷120＝1.2、CPI＝144÷120＝1.2です。予定以上の成果を、予算評価額より少ない費用で得ています。</dd><dt>成果120・支出144</dt><dd>SPI＝120÷120＝1、CPI＝120÷144で約0.83です。進捗が計画どおりでも、費用の超過は別に調べます。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## 数字を改善する前に、仕事の完了条件を確認する

EVは、認められた成果に対応する予算額です。テストが終わっていない設計書を100％完成と数えるなど、完了の基準を途中で緩めると、SPIもCPIも見かけだけ良くなります。指標を比較する前に、成果の範囲、完了の判定、評価日、費用の集計対象がそろっているかを確かめます。

工程上の重要な作業が遅れていても、ほかの小さな作業を先に進めれば全体のEVは増えることがあります。それだけで公開日を守れるとは限りません。納期を判断するときは、クリティカルパスや担当者の制約も合わせて調べます。EVMと工程表は、同じ状況を別の面から見る道具として使います。

<span id="ip-earned-value-independent"></span>

## 自分で解く　何が良く、何が悪いかを説明する

全体予算360万円、評価日のPV180万円、EV144万円、AC120万円です。SPI、CPI、SV、CVを求め、費用の少なさだけで順調と報告できない理由を説明してください。さらに、現在と同じ費用効率が残りも続くという条件で、完成時の費用を見積もります。

<details><summary>解答と指標の読み方を確認する</summary>
<p>SPIは144÷180＝0.8、CPIは144÷120＝1.2。SVは144−180＝−36万円、CVは144−120＝24万円です。費用効率は良くても、計画した仕事量には達していません。残りもCPI1.2ならEACは360÷1.2＝300万円です。この見積りは同じ効率が続くという条件付きで、完成日を示す値ではありません。納期には工程上のどの仕事が遅れているかを確認します。</p>
</details>

## 出典と次の学習

[IPAシラバスVer.6.5・項目27](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf#page=34)の進捗・コスト管理に関する範囲を参照しています。金額、作業表、比較例は独自作成です。次は、完成後のサービスを継続して届ける管理へ進みます。
