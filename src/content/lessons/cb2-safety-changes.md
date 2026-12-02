---
{
  "stableId": "cb2-safety-changes",
  "qualification": "cost-beginner",
  "title": "安全余裕率の計算｜売上の余裕と条件の変化",
  "description": "損益分岐点から売上の余裕額と安全余裕率を求めます。売上の合計が変わらなくても変動費の条件や販売内訳で余裕が変わる場合を学びます。",
  "order": 27,
  "unit": 4,
  "minutes": 109,
  "sample": false,
  "subject": "cost",
  "syllabus": [
    2
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材",
  "updated": "2026-12-02",
  "objectives": [
    "実際売上高と損益分岐点の差から販売の余裕を説明する",
    "売価・単位変動費・固定費の変更案を独立に計算する",
    "売上変化と利益変化を区別して条件を照合する"
  ],
  "prerequisite": "損益分岐点と目標利益の計算を復習してください。",
  "keywords": [
    "安全余裕額",
    "安全余裕率",
    "条件変更",
    "増分利益",
    "追加固定費",
    "感度の比較",
    "販売構成",
    "安全余裕率の計算"
  ],
  "glossary": [
    {
      "term": "安全余裕額",
      "definition": "この課の補足指標で、実際または計画売上高から損益分岐点売上高を引いた額。"
    },
    {
      "term": "安全余裕率",
      "definition": "安全余裕額を実際または計画売上高で割った割合。この課では分母が正の場合に計算する。"
    },
    {
      "term": "条件変更",
      "definition": "売価、単位変動費、固定費、数量など、利益計算の前提を変えること。"
    },
    {
      "term": "増分利益",
      "definition": "二つの条件の営業利益を比較した増加額。"
    },
    {
      "term": "追加固定費",
      "definition": "新しい案を実施するときに、基準の固定費へ加わる金額。"
    },
    {
      "term": "感度の比較",
      "definition": "他の前提をそろえ、一つの条件変更が利益に与える影響を調べること。"
    },
    {
      "term": "販売構成",
      "definition": "複数製品の販売に占める各製品の数量や売上高の割合。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "safety-margin",
      "term": "安全余裕額",
      "definition": "見込みや実際の売上高から損益分岐点売上高を差し引いた金額。"
    },
    {
      "id": "safety-rate",
      "term": "安全余裕率",
      "definition": "安全余裕額が見込みまたは実際の売上高に占める割合。"
    },
    {
      "id": "increment",
      "term": "増分",
      "definition": "ある案に切り替えたときに、比較の出発点から動く金額。"
    }
  ]
}
---

<span id="first-reading"></span>

<a class="lesson-term" data-lesson-term href="#lesson-term-safety-margin">安全余裕額</a>は、見込んだ売上高から、営業利益が0円になる損益分岐点売上高を引いた差です。見込みどおりに売れるなら、いくら売上が減ると固定費をまかなえなくなるかを読めます。その余裕額が見込売上高の何割かを示すのが<a class="lesson-term" data-lesson-term href="#lesson-term-safety-rate">安全余裕率</a>です。

値下げや広告を考えると、売れ行きの見込みだけでなく、一件当たりに残る額や固定費も変わることがあります。前の条件から変わった額を<a class="lesson-term" data-lesson-term href="#lesson-term-increment">増分</a>として確認し、それぞれの案で分岐点と見込み売上を求め直します。安全余裕額・安全余裕率は公式出題範囲に独立した項目名として示されていません。この章では、公式範囲の損益分岐点を使って、売上の変化が利益にどう響くかを考えます。

<span id="objective-1"></span>

計画を比べるときは、利益ゼロの条件と実際の売れ行きの予測を分けます。次の表のうち、販売見込みの列だけが需要の見立てです。

<figure id="unit4-safety-changes-model">
<figcaption id="unit4-safety-changes-model-caption">損益分岐点と売上見込みを分ける</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit4-safety-changes-model-caption">

| 読む数字 | 意味 | 違いが出たときに戻る条件 |
| --- | --- | --- |
| 分岐点売上高 | 固定費を回収する売上高 | 固定費と貢献利益率 |
| 販売見込額 | 売価と見込み数量から出す売上高 | 値上げ後の予測数量や受け入れ可能な人数 |
| 安全余裕額 | 見込額から分岐点売上高を除いた差 | どちらの数字が動いたかを別々に確かめる |

</div>
</figure>

## 分岐点まで何円の売上減に耐えられるか

実際売上高が800,000円、損益分岐点売上高が600,000円なら、その差200,000円が安全余裕額です。同じ売価と費用の条件が続くなら、売上高が200,000円減ると営業利益が0になります。この差は利益額そのものではありません。減る売上高には、同時に減る変動費も含まれるからです。

貢献利益率が40％なら、200,000円の売上減による利益減は80,000円です。もともとの営業利益も80,000円になります。「営業利益＝安全余裕額×貢献利益率」という関係で、二つの金額をつなげられます。利益をまるごと売上高の余裕と取り違えないようにしましょう。

<span id="worked-1"></span>

### 例題1：余裕の金額と割合を別々に読む

売価2,000円、単位変動費1,200円、固定費240,000円、実際販売数量400個です。単位貢献利益800円、貢献利益率40％、損益分岐点数量300個、売上高600,000円です。実際売上高は800,000円なので、安全余裕額は200,000円となります。

安全余裕率は200,000÷800,000＝25％です。今の売上高から25％減ると分岐点に達する、と読みます。200,000÷600,000と計算すると分岐点を分母にした別の比率になるため、この定義では使いません。数量でも（400−300）÷400＝25％と一致します。

実際営業利益は800×400−240,000＝80,000円です。余裕額200,000円に40％を掛けても80,000円になります。売上高が10％減った場合、80,000円の減収に対して貢献利益が32,000円減り、営業利益は48,000円となります。売上高の減少率と利益の減少率が同じとは限りません。

## 赤字なら余裕額のマイナスを隠さない

実際売上高500,000円、分岐点600,000円なら、安全余裕額は−100,000円です。余裕がある状態ではなく、分岐点に達するまで100,000円不足していることを示します。貢献利益率40％なら営業損失40,000円となります。絶対値だけを取って「余裕100,000円」と書くと意味が逆になります。

実際売上高が0円なら、ここで定義した安全余裕率は分母が0で計算できません。金額の不足と割合の計算可能性を分けて説明します。また、売価の変更や商品構成の変更があれば、同じ売上高でも貢献利益率が変わるため、過去の分岐点をそのまま使えないことがあります。

<span id="objective-2"></span>

## 改善案は一つずつ基準条件へ戻して比較する

基準を「売価1,000円、単位変動費600円、固定費160,000円、数量500個」とします。基準の営業利益は40,000円です。値上げ案、原価削減案、数量増加案を比較するとき、それぞれの案で何が変わり、何が変わらないかを先に書きます。

独立した二案を、無意識に両方実施した計算へ変えてはいけません。売価を1,050円にする案と変動費を580円にする案が別々なら、前者は変動費600円、後者は売価1,000円を使います。表に基準と各案を並べると、条件の混入を防げます。

<span id="worked-2"></span>

### 例題2：値下げで数量が増えても、利益が増えるとは限らない

先ほどの基準から、売価を950円に下げると販売数量が560個になる案を考えます。単位変動費600円、固定費160,000円は維持されます。新しい単位貢献利益は350円、総額196,000円なので、営業利益は36,000円です。

売上高は基準500,000円から532,000円へ32,000円増えますが、営業利益は4,000円減ります。数量増60個による貢献利益は、旧単価基準で60×400＝24,000円。一方、実際に売る560個すべてについて50円値下げするため28,000円の減少が生じ、差引−4,000円です。

値下げの影響を増加60個だけに掛けると、もともと売れていた500個の値下げ効果を落とします。最終条件で利益を直接計算し、増分の説明でも同じ差になるかを確認します。ここで数量560個は与えられた予測です。実際の数量は、価格変更後の需要を確認する必要があります。

## 追加固定費は、増える貢献利益と比較する

広告や設備を追加すれば販売が増えるという案では、増加売上高から変動費を引いた増加貢献利益が、追加固定費をまかなえるかを調べます。売上高だけと広告費を比較すると、追加の材料費などを忘れた計画になります。

<span id="worked-3"></span>

### 例題3：広告案の増分と新しい利益を照合する

基準は売価1,500円、単位変動費900円、固定費180,000円、数量400個です。営業利益は60,000円です。月30,000円の追加広告により、単価を変えず数量が480個になる案を考えます。

増える貢献利益は80個×600円＝48,000円。広告費30,000円を引くと増分利益18,000円です。新しい営業利益は78,000円となります。全体で計算しても、600×480−（180,000＋30,000）＝78,000円です。

広告費を回収するだけなら、追加で30,000÷600＝50個の販売が必要です。予測増加80個はその水準を30個上回り、30×600＝18,000円の利益増となります。広告の効果が50個未満なら利益が減るという境目まで読めれば、計画の条件を具体的に説明できます。

<span id="objective-3"></span>

## 率が同じか、単位当たり金額が同じかを区別する

変動費率40％のサービスと、単位変動費400円のサービスでは、値上げ後の計算が異なります。前者は売価が上がれば一回当たり変動費も増える条件です。後者は一回当たり費用が一定なので、値上げ分がすべて単位貢献利益へ加わります。問題の「一定」が何に掛かるかを読みます。

売価1,000円から1,200円、数量100回、固定費30,000円とします。変動費率40％を維持するなら利益は1,200×100×0.6−30,000＝42,000円です。単位変動費400円を維持するなら（1,200−400）×100−30,000＝50,000円です。8,000円の違いは、値上げ後の変動費が480円か400円かの違いから生じます。

<span id="safety-changes-transfer-case"></span>

## 安全余裕率が同じでも、売上の減少が利益に及ぼす金額は違う

二つの案は、いずれも月400,000円の売上を見込んでいます。案Aは貢献利益率40％で固定費128,000円。案Bは設備を使うため固定費192,000円ですが、変動費を抑えられて貢献利益率60％です。以下の販売範囲では、各案の貢献利益率と固定費を一定とします。

<figure id="safety-changes-transfer-worksheet">
<figcaption id="safety-changes-transfer-worksheet-caption">売上の余裕は両案とも80,000円・20％ですが、売上が同じだけ減ったときの利益の減り方が異なります。</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="safety-changes-transfer-worksheet-caption">
<table>
<thead><tr><th scope="col">比較する金額</th><th scope="col">案A</th><th scope="col">案B</th></tr></thead>
<tbody>
<tr><th scope="row">損益分岐点売上高</th><td>320,000円</td><td>320,000円</td></tr>
<tr><th scope="row">見込売上高400,000円での営業利益</th><td>32,000円</td><td>48,000円</td></tr>
<tr><th scope="row">売上が350,000円の場合の営業利益</th><td>12,000円</td><td>18,000円</td></tr>
</tbody>
</table>
</div>
</figure>

売上が50,000円下がると、案Aの貢献利益は20,000円、案Bは30,000円減ります。固定費が変わらないので、それぞれの営業利益も同じ金額だけ減ります。売上が320,000円まで下がると利益がゼロになる点は共通です。売上がその前後で1円動くときの営業利益の増減は、案Aでは0.4円、案Bでは0.6円です。

売上が300,000円まで減った場合、営業損失が大きいのはどちらでしょうか。

<details>
<summary>考え方と答えを確認する</summary>
<p>案Aは300,000×40％−128,000＝−8,000円、案Bは300,000×60％−192,000＝−12,000円です。分岐点を下回ったため、貢献利益率が高い案Bのほうが4,000円多く損失を出します。</p>
</details>

<section class="guided-lesson" id="guided-safety-changes" aria-labelledby="guided-safety-changes-title">
<h3 id="guided-safety-changes-title">途中で確認　固定費を見直した後の安全余裕額を求める</h3>
<p id="guided-safety-changes-prompt">1件1,500円、1件当たりの変動費900円、月180件の販売見込みです。固定費は月84,000円ですが、設備を増やすと月12,000円追加されます。他の条件が同じとき、追加後の安全余裕額はいくらですか。</p>
<form data-guided-practice data-expected="30000" data-guided-hint="追加後の固定費で分岐点を求めてから、見込み売上高との差を円で出します。" aria-labelledby="guided-safety-changes-title" aria-describedby="guided-safety-changes-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-safety-changes-input">答え（円）</label> <input id="guided-safety-changes-input" name="answer" aria-describedby="guided-safety-changes-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>固定費96,000円÷貢献利益600円＝160件が分岐点。分岐点売上高240,000円を予定売上高270,000円から引くと30,000円です。</p>
</details>
</section>

<!-- cb-upgrade-unit34:start -->

安全余裕率は、同じ条件が続くときに分岐点まで売上を何％減らせるかを表します。利益の減少額を知りたいときは、減る売上高に各案の貢献利益率を掛けます。

<figure id="cb2-safety-changes-plan-evidence" data-cb-visual-type="artifact"><svg viewBox="0 0 440 361" role="img" aria-labelledby="cb2-safety-changes-plan-evidence-title cb2-safety-changes-plan-evidence-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-safety-changes-plan-evidence-title">独立した設備案の条件</title><desc id="cb2-safety-changes-plan-evidence-desc">案A：貢献利益率／固定費：40％／128,000円。案B：貢献利益率／固定費：60％／192,000円。比較の前提：それぞれの率と固定費は一定。共通の分岐点売上高：320,000円</desc><path d="M25 15 H365 L415 65 V341 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">独立した設備案の条件</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">案A：貢献利益率／固定費</text><text x="392" y="121" font-size="20" text-anchor="end">40％／128,000円</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">案B：貢献利益率／固定費</text><text x="392" y="185" font-size="20" text-anchor="end">60％／192,000円</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">比較の前提</text><text x="392" y="249" font-size="20" text-anchor="end">それぞれの率と固定費は一定</text><rect x="40" y="263" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="285" font-size="18" text-anchor="start">共通の分岐点売上高</text><text x="392" y="313" font-size="20" text-anchor="end">320,000円</text></svg><figcaption>直前の二案を比べる学習用の条件書です。二つの案を同時に実施するという意味ではありません。</figcaption></figure>

<section class="cb-visual-lab" id="cb2-safety-changes-visual-lab" data-cb-lab aria-labelledby="cb2-safety-changes-visual-lab-heading">
<h3 id="cb2-safety-changes-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-safety-changes-visual-lab-intro">直前の案Aと案Bの売上高だけを同額ずつ変えます。安全余裕はCVPの意味を確かめる補足で、実際の需要の確かさを表す指標ではありません。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-safety-changes-cb-choice-s400000"><input type="radio" id="cb2-safety-changes-cb-choice-s400000" name="cb2-safety-changes-cb-cases" data-cb-lab-choice value="s400000" aria-describedby="cb2-safety-changes-visual-lab-intro" checked>売上高400,000円</label><label for="cb2-safety-changes-cb-choice-s350000"><input type="radio" id="cb2-safety-changes-cb-choice-s350000" name="cb2-safety-changes-cb-cases" data-cb-lab-choice value="s350000" aria-describedby="cb2-safety-changes-visual-lab-intro">売上高350,000円</label><label for="cb2-safety-changes-cb-choice-s300000"><input type="radio" id="cb2-safety-changes-cb-choice-s300000" name="cb2-safety-changes-cb-cases" data-cb-lab-choice value="s300000" aria-describedby="cb2-safety-changes-visual-lab-intro">売上高300,000円</label></fieldset>
<div data-cb-lab-state="s400000" data-cb-lab-label="売上高400,000円" data-cb-lab-summary="売上高400,000円で、案Aの営業利益は32,000円、案Bは48,000円です。両案の分岐点は320,000円ですが、売上の変化に対する利益の傾きは同じではありません。安全余裕率だけで損益の変化額を決めません。"><figure id="cb2-safety-changes-state-s400000" data-cb-visual-type="graph"><svg viewBox="0 0 440 370" role="img" aria-labelledby="cb2-safety-changes-state-s400000-title cb2-safety-changes-state-s400000-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-safety-changes-state-s400000-title">同じ分岐点でも利益の増減は違う</title><desc id="cb2-safety-changes-state-s400000-desc">案A：貢献利益率40％。案B：貢献利益率60％。選んだ売上高（円）は400000。横軸は売上高（円）です。二本とも320,000円で利益0となりますが、変化する割合が異なります。</desc><text x="15" y="24" font-size="20" text-anchor="start">同じ分岐点でも利益の増減は違う</text><text x="15" y="52" font-size="18" text-anchor="start">縦：千円　横：売上高（円）</text><path d="M65 70 V262 H410" fill="none" stroke="currentColor" stroke-width="2"/><path d="M65 262.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="268.0" font-size="18" text-anchor="end">-50</text><path d="M65 188.1538 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="194.15384615384613" font-size="18" text-anchor="end">0</text><path d="M65 70.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="76.0" font-size="18" text-anchor="end">80</text><text x="65" y="289" font-size="18" text-anchor="middle">250000</text><text x="410" y="289" font-size="18" text-anchor="end">450000</text><path d="M65.0000 229.5077 L410.0000 111.3538" fill="none" stroke="var(--teal)" stroke-width="3" /><path d="M20 318 H55" stroke="var(--teal)" stroke-width="3" /><text x="65" y="324" font-size="18" text-anchor="start">案A：貢献利益率40％</text><path d="M65.0000 250.1846 L410.0000 72.9538" fill="none" stroke="var(--navy)" stroke-width="3" stroke-dasharray="8 5"/><path d="M20 346 H55" stroke="var(--navy)" stroke-width="3" stroke-dasharray="8 5"/><text x="65" y="352" font-size="18" text-anchor="start">案B：貢献利益率60％</text><path d="M323.7500 70 V262" stroke="var(--muted)" stroke-dasharray="3 4"/><circle cx="323.7500" cy="140.8923" r="6" fill="var(--paper)" stroke="var(--teal)" stroke-width="3"/><circle cx="323.7500" cy="117.2615" r="6" fill="var(--paper)" stroke="var(--navy)" stroke-width="3"/></svg><figcaption>横軸は売上高（円）です。二本とも320,000円で利益0となりますが、変化する割合が異なります。</figcaption></figure><p>売上高400,000円で、案Aの営業利益は32,000円、案Bは48,000円です。両案の分岐点は320,000円ですが、売上の変化に対する利益の傾きは同じではありません。安全余裕率だけで損益の変化額を決めません。</p></div>
<div data-cb-lab-state="s350000" data-cb-lab-label="売上高350,000円" data-cb-lab-summary="売上高350,000円で、案Aの営業利益は12,000円、案Bは18,000円です。両案の分岐点は320,000円ですが、売上の変化に対する利益の傾きは同じではありません。安全余裕率だけで損益の変化額を決めません。" hidden><figure id="cb2-safety-changes-state-s350000" data-cb-visual-type="graph"><svg viewBox="0 0 440 370" role="img" aria-labelledby="cb2-safety-changes-state-s350000-title cb2-safety-changes-state-s350000-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-safety-changes-state-s350000-title">同じ分岐点でも利益の増減は違う</title><desc id="cb2-safety-changes-state-s350000-desc">案A：貢献利益率40％。案B：貢献利益率60％。選んだ売上高（円）は350000。横軸は売上高（円）です。二本とも320,000円で利益0となりますが、変化する割合が異なります。</desc><text x="15" y="24" font-size="20" text-anchor="start">同じ分岐点でも利益の増減は違う</text><text x="15" y="52" font-size="18" text-anchor="start">縦：千円　横：売上高（円）</text><path d="M65 70 V262 H410" fill="none" stroke="currentColor" stroke-width="2"/><path d="M65 262.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="268.0" font-size="18" text-anchor="end">-50</text><path d="M65 188.1538 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="194.15384615384613" font-size="18" text-anchor="end">0</text><path d="M65 70.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="76.0" font-size="18" text-anchor="end">80</text><text x="65" y="289" font-size="18" text-anchor="middle">250000</text><text x="410" y="289" font-size="18" text-anchor="end">450000</text><path d="M65.0000 229.5077 L410.0000 111.3538" fill="none" stroke="var(--teal)" stroke-width="3" /><path d="M20 318 H55" stroke="var(--teal)" stroke-width="3" /><text x="65" y="324" font-size="18" text-anchor="start">案A：貢献利益率40％</text><path d="M65.0000 250.1846 L410.0000 72.9538" fill="none" stroke="var(--navy)" stroke-width="3" stroke-dasharray="8 5"/><path d="M20 346 H55" stroke="var(--navy)" stroke-width="3" stroke-dasharray="8 5"/><text x="65" y="352" font-size="18" text-anchor="start">案B：貢献利益率60％</text><path d="M237.5000 70 V262" stroke="var(--muted)" stroke-dasharray="3 4"/><circle cx="237.5000" cy="170.4308" r="6" fill="var(--paper)" stroke="var(--teal)" stroke-width="3"/><circle cx="237.5000" cy="161.5692" r="6" fill="var(--paper)" stroke="var(--navy)" stroke-width="3"/></svg><figcaption>横軸は売上高（円）です。二本とも320,000円で利益0となりますが、変化する割合が異なります。</figcaption></figure><p>売上高350,000円で、案Aの営業利益は12,000円、案Bは18,000円です。両案の分岐点は320,000円ですが、売上の変化に対する利益の傾きは同じではありません。安全余裕率だけで損益の変化額を決めません。</p></div>
<div data-cb-lab-state="s300000" data-cb-lab-label="売上高300,000円" data-cb-lab-summary="売上高300,000円で、案Aの営業利益は-8,000円、案Bは-12,000円です。共通の分岐点320,000円を下回るため両案とも赤字です。案Bは売上1円当たりの利益変化が大きく、損失も大きくなります。" hidden><figure id="cb2-safety-changes-state-s300000" data-cb-visual-type="graph"><svg viewBox="0 0 440 370" role="img" aria-labelledby="cb2-safety-changes-state-s300000-title cb2-safety-changes-state-s300000-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-safety-changes-state-s300000-title">同じ分岐点でも利益の増減は違う</title><desc id="cb2-safety-changes-state-s300000-desc">案A：貢献利益率40％。案B：貢献利益率60％。選んだ売上高（円）は300000。横軸は売上高（円）です。二本とも320,000円で利益0となりますが、変化する割合が異なります。</desc><text x="15" y="24" font-size="20" text-anchor="start">同じ分岐点でも利益の増減は違う</text><text x="15" y="52" font-size="18" text-anchor="start">縦：千円　横：売上高（円）</text><path d="M65 70 V262 H410" fill="none" stroke="currentColor" stroke-width="2"/><path d="M65 262.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="268.0" font-size="18" text-anchor="end">-50</text><path d="M65 188.1538 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="194.15384615384613" font-size="18" text-anchor="end">0</text><path d="M65 70.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="76.0" font-size="18" text-anchor="end">80</text><text x="65" y="289" font-size="18" text-anchor="middle">250000</text><text x="410" y="289" font-size="18" text-anchor="end">450000</text><path d="M65.0000 229.5077 L410.0000 111.3538" fill="none" stroke="var(--teal)" stroke-width="3" /><path d="M20 318 H55" stroke="var(--teal)" stroke-width="3" /><text x="65" y="324" font-size="18" text-anchor="start">案A：貢献利益率40％</text><path d="M65.0000 250.1846 L410.0000 72.9538" fill="none" stroke="var(--navy)" stroke-width="3" stroke-dasharray="8 5"/><path d="M20 346 H55" stroke="var(--navy)" stroke-width="3" stroke-dasharray="8 5"/><text x="65" y="352" font-size="18" text-anchor="start">案B：貢献利益率60％</text><path d="M151.2500 70 V262" stroke="var(--muted)" stroke-dasharray="3 4"/><circle cx="151.2500" cy="199.9692" r="6" fill="var(--paper)" stroke="var(--teal)" stroke-width="3"/><circle cx="151.2500" cy="205.8769" r="6" fill="var(--paper)" stroke="var(--navy)" stroke-width="3"/></svg><figcaption>横軸は売上高（円）です。二本とも320,000円で利益0となりますが、変化する割合が異なります。</figcaption></figure><p>売上高300,000円で、案Aの営業利益は-8,000円、案Bは-12,000円です。共通の分岐点320,000円を下回るため両案とも赤字です。案Bは売上1円当たりの利益変化が大きく、損失も大きくなります。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>売上高400,000円</dt><dd>売上高400,000円で、案Aの営業利益は32,000円、案Bは48,000円です。両案の分岐点は320,000円ですが、売上の変化に対する利益の傾きは同じではありません。安全余裕率だけで損益の変化額を決めません。</dd><dt>売上高350,000円</dt><dd>売上高350,000円で、案Aの営業利益は12,000円、案Bは18,000円です。両案の分岐点は320,000円ですが、売上の変化に対する利益の傾きは同じではありません。安全余裕率だけで損益の変化額を決めません。</dd><dt>売上高300,000円</dt><dd>売上高300,000円で、案Aの営業利益は-8,000円、案Bは-12,000円です。共通の分岐点320,000円を下回るため両案とも赤字です。案Bは売上1円当たりの利益変化が大きく、損失も大きくなります。</dd></dl></details></section>

<!-- cb-upgrade-unit34:end -->

## 自力比較：原価削減案と設備案を混ぜずに比べる

売価2,400円、単位変動費1,500円、固定費270,000円、数量400個を基準とします。基準利益は90,000円です。案Aは単位変動費を1,420円へ下げ、他条件は一定。案Bは固定費を40,000円増やして数量を460個にし、単位変動費は1,500円のままとします。

案Aの利益は980×400−270,000＝122,000円、増分32,000円です。案Bは900×460−310,000＝104,000円、増分14,000円です。両案とも基準より利益は増えますが、与えられた数量・費用の条件では案Aの利益が18,000円多くなります。

案Bに案Aの単位変動費1,420円を入れると、実施していない削減まで含めた第三の案になります。まず条件表を作り、それぞれで計算した利益と基準との差を示してください。金額で優劣を示せても、品質や納期など計算に入れていない点まで判断したことにはなりません。

## 計算結果を説明するときに残す条件

比較の説明には、対象月、販売数量の予測、売価、変動費、追加固定費を含めます。「売上が増えるのでよい案」と一文で結論にすると、利益が減る値下げ案を見逃します。どの数量なら追加費用を回収できるか、他条件が同じなら利益が何円変わるかまで示しましょう。

下の問題では、独立した案の条件を読み分け、まず新しい損益を作ってから基準との差を計算します。その後、増加数量×単位貢献利益や、単価差×対象数量で差を説明します。二通りの計算が一致すれば、変えた条件を正しく反映できているかを確認できます。

## 二案の利益が同じになる条件を考える

設備案Aは固定費150,000円・単位変動費700円、設備案Bは固定費210,000円・単位変動費500円とします。売価は共通で1,500円です。Aは固定費が低い一方、販売一個ごとの費用がBより200円高くなります。Bの追加固定費60,000円を200円の削減で回収する数量は300個です。

300個ではAの利益800×300−150,000＝90,000円、Bの利益1,000×300−210,000＝90,000円です。200個ならA10,000円、B−10,000円でAが20,000円高く、400個ならA170,000円、B190,000円でBが20,000円高くなります。数量が未指定なら、どちらが常によいとは決められません。

これは二案の利益が等しい数量です。損益分岐点で求めた利益0の数量と区別します。比較の対象を言葉にしてから式を立てると、固定費÷単位貢献利益の式を何にでも使う誤りを防げます。

<span id="worked-safety-shift-in-sales-mix"></span>

## 補足例題：同じ売上高でも、商品の内訳で安全余裕は変わる

安全余裕額を求めるときは、どの条件で損益分岐点を求めたかを確かめます。二種類の商品を扱う場合、売上高の合計が同じでも、売上高に占める貢献利益の割合が高い商品の割合が下がれば、全体の貢献利益率も下がります。この例は、基本のCVP分析を複数商品へ広げるための補足です。安全余裕や複数商品の計算を、公式資料に明記された独立の出題項目として扱うものではありません。

商品Aは売価2,000円、単位変動費800円、商品Bは売価1,000円、単位変動費800円です。月の固定費はどちらの見込みでも180,000円とします。当初の見込みではAの売上が450,000円、Bの売上が150,000円。改定後はそれぞれ300,000円です。いずれも売上高全体は600,000円で、売価と商品の単位変動費も変わっていません。各見込みの損益分岐点は、それぞれの売上高の内訳の比率が保たれると仮定して求めます。

**表：売上の内訳と、見込み別の貢献利益・安全余裕**

<figure id="unit4-safety-changes-comparison">
<figcaption id="unit4-safety-changes-comparison-caption">売上高が同じ計画の利益と安全余裕の比較</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit4-safety-changes-comparison-caption">

| 比較する項目 | 当初の見込み | 改定後の見込み |
| --- | ---: | ---: |
| 商品Aの売上高（貢献利益率60％） | 450,000円 | 300,000円 |
| 商品Bの売上高（貢献利益率20％） | 150,000円 | 300,000円 |
| 全体の売上高 | 600,000円 | 600,000円 |
| 全体の貢献利益 | 300,000円 | 240,000円 |
| 全体の貢献利益率 | 50％ | 40％ |
| 営業利益 | 120,000円 | 60,000円 |
| 損益分岐点売上高 | 360,000円 | 450,000円 |
| 安全余裕額 | 240,000円 | 150,000円 |
| 安全余裕率 | 40％ | 25％ |

</div>
</figure>

**手順1　商品ごとに貢献利益を出して合計する。** Aは売上1円当たり0.6円、Bは0.2円の貢献利益を残します。当初の貢献利益は450,000×0.6＋150,000×0.2＝300,000円で、全体の率は300,000÷600,000＝50％です。改定後は300,000×0.6＋300,000×0.2＝240,000円で、40％。商品の率を単純に平均すると常に40％になり、Aの売上が4分の3を占める当初の見込みを再現できません。

**手順2　見込みごとの率で、分岐点と余裕を出す。** 当初は180,000÷0.5＝360,000円、改定後は180,000÷0.4＝450,000円が損益分岐点売上高です。売上見込み600,000円との差を取ると、安全余裕は240,000円から150,000円へ縮小しました。改定後は150,000円の売上減に対して貢献利益が150,000×0.4＝60,000円減ると、改定後に見込んだ営業利益60,000円がちょうどなくなります。

最後に、比率が保たれるという条件を外して確かめます。改定後の見込みからAの売上だけが150,000円減る場合、減る貢献利益は150,000×0.6＝90,000円です。営業利益は60,000−90,000＝−30,000円となります。売上高全体は表の分岐点と同じ450,000円ですが、商品の構成が異なるため利益は0になりません。減収がどの商品で起きるか分かるときは、その商品の貢献利益率で減る利益を計算します。

## 売上の余裕と、数量予測の確かさを分ける

安全余裕率が高くても、数量予測が確実であるという意味ではありません。価格・変動費率・固定費が一定の範囲で、どこまで売上が減ると利益0になるかを計算したものです。需要の季節変動や契約終了を予測する指標ではないため、計算結果の意味を広げすぎないようにします。

売上が20％減るという条件を受け取ったら、現在売上に0.8を掛け、新しい貢献利益と営業利益を計算できます。一方、固定費も同時に削減する案なら、その額を新しく入れ直します。「売上減なら必ずこの率の利益減」という表現を避け、維持した条件と変えた条件を残して説明してください。

下の理解度チェックで安全余裕を扱う問題は、損益分岐点の意味を説明するための補足です。公式範囲の中心となる、売上高・変動費・固定費・貢献利益・営業利益の計算を土台に解いてください。

次の[営業計画を作る総合例題](../cb2-cvp-planning-case/)では、資料の単位を確かめて費用を分け、分岐点と値上げ後の利益を一つの資料から計算します。

## 公式資料

日本商工会議所の[原価計算初級・出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)と[出題内容の説明](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)を2026年12月2日に確認しています。例題と練習問題の数値・文章は本教材の独自作成です。
