---
{
  "stableId": "tk-housing-finance",
  "qualification": "takken",
  "title": "住宅金融支援機構と証券化の資金の流れ",
  "description": "買取型の融資・債権・返済の流れを説明する。条件の読み方、途中の判断、比較例、入力式の練習と解説を通して学びます。",
  "order": 55,
  "minutes": 65,
  "sample": false,
  "archived": false,
  "updated": "2026-11-21",
  "unit": 7,
  "syllabus": [
    5
  ],
  "scopeLabel": "2026年度・2026年4月1日施行法令を参照／独自教材",
  "subject": "5",
  "objectives": [
    "買取型の融資・債権・返済の流れを説明する",
    "保証型と買取型の役割の違いを資料から識別する",
    "機構の業務と個別融資の条件を区別する"
  ],
  "prerequisite": "「住宅の需給・広告・統計」で住宅金融の目的を確認し、「弁済・相殺・債権譲渡」で債権の意味を学びます。",
  "glossary": [
    {
      "term": "ローン債権",
      "definition": "住宅ローン契約に基づき元金や利息の返済を受け取る権利"
    },
    {
      "term": "証券化",
      "definition": "債権等から生じる資金を裏付けとする証券で資金を調達する仕組み"
    },
    {
      "term": "管理回収",
      "definition": "債権の返済を受け取り、管理する業務"
    }
  ],
  "keywords": [
    "ローン債権",
    "証券化",
    "管理回収"
  ],
  "inlineGlossary": [
    {
      "id": "tk-e11a836b91",
      "term": "ローン債権"
    },
    {
      "id": "tk-e8846d3a6f",
      "term": "管理回収"
    },
    {
      "id": "tk-d78075b022",
      "term": "証券化"
    }
  ]
}
---

## 住宅金融支援機構は、民間の住宅ローンを支える

住宅金融支援機構は、長期固定金利の住宅ローンの供給を支える<a class="lesson-term" data-lesson-term href="#lesson-term-tk-d78075b022">証券化</a>支援業務などを行う独立行政法人です。住宅ローンとは、住宅の建設・購入等のために借り入れ、契約に従って返済するお金です。金融機関から見れば、将来の返済を受け取る権利が<a class="lesson-term" data-lesson-term href="#lesson-term-tk-e11a836b91">ローン債権</a>になります。機構がその債権を買い取る場合と、金融機関の証券化を保証等で支える場合では、関係者の役割が変わります。

証券化は、多数のローン等から生じる将来の資金を基に証券を発行し、投資家から資金を調達する仕組みです。この章では商品の金利や審査基準の暗記を先に置かず、誰が貸し、誰が債権を持ち、誰が資金を出すかを順に整理します。借り手の返済条件と、金融機関が資金を回収する仕組みを区別することが出発点です。



### 借入れの契約と、返済を受ける権利を結び付ける

<figure id="tk-housing-finance-subject-drawing" data-tk-visual-type="artifact"><svg class="tk-visual-drawing" viewBox="0 0 400 245" width="400" height="245" role="img" aria-label="借り手、金融機関、元金、返済義務の欄を示す住宅ローン契約の独自の見本"><path d="M34 25 H346 L366 45 V209 H34 Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M346 25 V45 H366" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><text x="200.0" y="59" text-anchor="middle" font-size="18" fill="var(--ink)">住宅ローンの契約</text><text x="48" y="83" text-anchor="start" font-size="16" fill="var(--ink)">借り手  A</text><text x="48" y="111" text-anchor="start" font-size="16" fill="var(--ink)">金融機関  B</text><text x="48" y="139" text-anchor="start" font-size="16" fill="var(--ink)">借入元金  2,000万円</text><rect x="42" y="148" width="316" height="25" rx="3" fill="var(--mint)" stroke="var(--teal)" stroke-width="1.6"/><text x="48" y="167" text-anchor="start" font-size="16" fill="var(--ink)">Aの返済義務</text></svg><figcaption>借り手Aの返済義務に対応して、金融機関Bには返済を受ける権利が生じます。後で売却の対象になるのは、このローン債権です。これは説明のために項目を抜き出した見本で、実際の契約条件を再現していません。</figcaption></figure>

## 買取型では、債権の移転と返済窓口を分ける

買取型では、まず民間金融機関が対象となる住宅ローンを実行します。次に、そのローン債権を機構へ売却し、機構は債権を担保とするMBS等の発行によって資金を調達します。MBSは住宅ローン債権を裏付けとする資産担保証券です。借り手が毎月支払う返済金は、管理・回収を受託した金融機関を通じて機構へ渡り、投資家への元利払いの資金になります。

債権が機構へ移ることと、利用者の返済窓口が機構へ変わることは同じではありません。金融機関は、債権を売却した後も、管理・回収の業務を受託して返済を受け取ります。契約書や業務の説明に「売却」と「回収」が同時に書かれていても、対象が権利なのか業務なのかを分ければ読み取れます。

<figure id="tk-finance-claim-flow"><figcaption id="tk-finance-claim-flow-caption">買取型では、何が誰へ移るかを矢印で読む</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-finance-claim-flow-caption"><table><thead><tr><th scope="col">順序</th><th scope="col">関係者の動き</th><th scope="col">移るもの・残る役割</th></tr></thead><tbody><tr><th scope="row">融資</th><td>金融機関 → 利用者</td><td>融資金。返済を受ける債権が成立</td></tr><tr><th scope="row">買取り</th><td>金融機関 → 機構</td><td>ローン債権。住宅そのものではない</td></tr><tr><th scope="row">調達</th><td>投資家 → 機構</td><td>証券の発行代金</td></tr><tr><th scope="row">返済</th><td>利用者 → 管理回収する金融機関 → 機構</td><td>元利金。銀行は回収業務を受託</td></tr><tr><th scope="row">支払い</th><td>機構 → 投資家</td><td>証券の元利払い</td></tr></tbody></table></div></figure>

### 基本例　同じ銀行へ返済する理由

利用者Aへ銀行Bが2,000万円を融資し、Bがその対象債権を機構へ売却したとします。Aは引き続きBの返済口座へ支払っています。Bが債権を売ったから二重に返済するという話にはなりません。Bは<a class="lesson-term" data-lesson-term href="#lesson-term-tk-e8846d3a6f">管理回収</a>の受託者として受け取り、所定の流れで機構へ渡す役割を持つためです。「債権の帰属先」と「返済を扱う窓口」を別々に答えてください。

### 標準例　発行代金と毎月の返済を混同しない

機構が住宅ローンを裏付けとする証券を発行し、投資家Cが購入した場面では、Cが支払う発行代金が機構の資金調達になります。後日、利用者の返済に基づく資金から投資家へ元利払いをする流れと、最初の調達を時間順に分けます。投資家が個々の借り手へ直接住宅ローンを申し込ませ、審査し、融資する仕組みとして読むと、金融機関の役割を取り違えます。



<section id="tk-housing-finance-visual-lab" class="tk-visual-lab" data-tk-lab data-tk-lab-family="relationship" aria-labelledby="tk-housing-finance-lab-title">
<h3 id="tk-housing-finance-lab-title">矢印で動くものを、資金・債権・証券へ分ける</h3><p>買取型の仕組みから、見る取引を一つずつ選びます。緑系の矢印は資金、もう一方の矢印はローン債権又は証券で、図中の名前でも区別しています。信託などの手続は本文の説明と合わせて読み、ここでは移るものと方向に注目します。選択肢の順だけで全手続の厳密な実行順を示すものではありません。</p>
<fieldset data-tk-lab-controls hidden><legend>図で確認する取引</legend><label for="tk-housing-finance-lab-0"><input id="tk-housing-finance-lab-0" name="tk-housing-finance-condition" type="radio" data-tk-lab-choice value="0" checked> 金融機関から利用者への融資</label><label for="tk-housing-finance-lab-1"><input id="tk-housing-finance-lab-1" name="tk-housing-finance-condition" type="radio" data-tk-lab-choice value="1"> 金融機関と機構の債権買取り</label><label for="tk-housing-finance-lab-2"><input id="tk-housing-finance-lab-2" name="tk-housing-finance-condition" type="radio" data-tk-lab-choice value="2"> 機構の証券発行と資金調達</label></fieldset>
<div data-tk-lab-state="0" data-tk-lab-summary="金融機関Bが借り手Aへ融資金を交付し、Bに返済を受けるローン債権が生じます。機構や投資家が、通常の買取型の最初の融資を直接実行する図ではありません。"><figure id="tk-housing-finance-lab-case-0" data-tk-visual-type="relationship"><svg class="tk-visual-drawing" viewBox="0 0 400 265" width="400" height="265" role="img" aria-label="買取型の関係者を、資金とローン債権又は証券の移る方向を区別して描いた独自の模式図"><path d="M243 65 L301.0 40 L359 65" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><rect x="251" y="65" width="100" height="61" rx="0" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/><rect x="293.0" y="97" width="18.0" height="29" rx="0" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6"/><rect x="263.0" y="77" width="17.0" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><rect x="321.0" y="77" width="17.0" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><text x="301.0" y="151" text-anchor="middle" font-size="18" fill="var(--ink)">借り手A</text><path d="M23 65 L81.0 40 L139 65" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><rect x="31" y="65" width="100" height="61" rx="0" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/><rect x="73.0" y="97" width="18.0" height="29" rx="0" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6"/><rect x="43.0" y="77" width="17.0" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><rect x="101.0" y="77" width="17.0" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><text x="81.0" y="151" text-anchor="middle" font-size="18" fill="var(--ink)">金融機関B</text><line x1="146" y1="85" x2="238" y2="85" stroke="var(--teal)" stroke-width="1.6"/><path d="M231.0 88.8 L238 85 L231.0 81.2" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-linejoin="round"/><text x="191" y="65" text-anchor="middle" font-size="19" fill="var(--ink)">融資金</text><path d="M146 150 H257 L277 170 V223 H146 Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M257 150 V170 H277" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><text x="211.5" y="184" text-anchor="middle" font-size="18" fill="var(--ink)">ローン債権</text><rect x="154" y="189" width="115" height="25" rx="3" fill="var(--mint)" stroke="var(--teal)" stroke-width="1.6"/><text x="160" y="208" text-anchor="start" font-size="16" fill="var(--ink)">Bのローン債権</text></svg><figcaption>金融機関から利用者への融資</figcaption></figure><p>金融機関Bが借り手Aへ融資金を交付し、Bに返済を受けるローン債権が生じます。機構や投資家が、通常の買取型の最初の融資を直接実行する図ではありません。</p></div><div data-tk-lab-state="1" data-tk-lab-summary="金融機関から機構へ移るのはローン債権で、対価の買取代金は逆向きです。住宅そのものを機構へ売る取引ではありません。金融機関は債権の売却後も管理・回収業務を受託します。" hidden><figure id="tk-housing-finance-lab-case-1" data-tk-visual-type="relationship"><svg class="tk-visual-drawing" viewBox="0 0 400 265" width="400" height="265" role="img" aria-label="買取型の関係者を、資金とローン債権又は証券の移る方向を区別して描いた独自の模式図"><path d="M23 65 L81.0 40 L139 65" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><rect x="31" y="65" width="100" height="61" rx="0" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/><rect x="73.0" y="97" width="18.0" height="29" rx="0" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6"/><rect x="43.0" y="77" width="17.0" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><rect x="101.0" y="77" width="17.0" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><text x="81.0" y="151" text-anchor="middle" font-size="18" fill="var(--ink)">金融機関B</text><path d="M243 65 L301.0 40 L359 65" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><rect x="251" y="65" width="100" height="61" rx="0" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/><rect x="293.0" y="97" width="18.0" height="29" rx="0" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6"/><rect x="263.0" y="77" width="17.0" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><rect x="321.0" y="77" width="17.0" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><text x="301.0" y="151" text-anchor="middle" font-size="18" fill="var(--ink)">機構</text><line x1="147" y1="65" x2="237" y2="65" stroke="var(--amber)" stroke-width="1.6"/><path d="M230.0 68.8 L237 65 L230.0 61.2" fill="none" stroke="var(--amber)" stroke-width="1.6" stroke-linejoin="round"/><text x="193" y="45" text-anchor="middle" font-size="19" fill="var(--ink)">債権</text><line x1="237" y1="104" x2="147" y2="104" stroke="var(--teal)" stroke-width="1.6"/><path d="M154.0 100.2 L147 104 L154.0 107.8" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-linejoin="round"/><text x="193" y="133" text-anchor="middle" font-size="19" fill="var(--ink)">買取代金</text><path d="M122 164 H259 L279 184 V242 H122 Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M259 164 V184 H279" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><text x="200.5" y="198" text-anchor="middle" font-size="18" fill="var(--ink)">移るもの</text><rect x="130" y="203" width="141" height="25" rx="3" fill="var(--mint)" stroke="var(--teal)" stroke-width="1.6"/><text x="136" y="222" text-anchor="start" font-size="16" fill="var(--ink)">住宅ではなく債権</text></svg><figcaption>金融機関と機構の債権買取り</figcaption></figure><p>金融機関から機構へ移るのはローン債権で、対価の買取代金は逆向きです。住宅そのものを機構へ売る取引ではありません。金融機関は債権の売却後も管理・回収業務を受託します。</p></div><div data-tk-lab-state="2" data-tk-lab-summary="機構はローン債権を担保目的で信託する等の手続を経てMBSを発行し、投資家から発行代金を受け取ります。その資金を債権の買取代金へ充てるため、発行する証券と受け取る資金は逆向きです。" hidden><figure id="tk-housing-finance-lab-case-2" data-tk-visual-type="relationship"><svg class="tk-visual-drawing" viewBox="0 0 400 265" width="400" height="265" role="img" aria-label="買取型の関係者を、資金とローン債権又は証券の移る方向を区別して描いた独自の模式図"><path d="M23 65 L81.0 40 L139 65" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><rect x="31" y="65" width="100" height="61" rx="0" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/><rect x="73.0" y="97" width="18.0" height="29" rx="0" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6"/><rect x="43.0" y="77" width="17.0" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><rect x="101.0" y="77" width="17.0" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><text x="81.0" y="151" text-anchor="middle" font-size="18" fill="var(--ink)">機構</text><g transform="translate(303 78) scale(0.9)"><circle cx="0" cy="-25" r="10" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/><path d="M-18 25 V3 Q-18 -10 0 -10 Q18 -10 18 3 V25 Z" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><line x1="-8" y1="25" x2="-8" y2="46" stroke="var(--ink)" stroke-width="1.6"/><line x1="8" y1="25" x2="8" y2="46" stroke="var(--ink)" stroke-width="1.6"/><line x1="-18" y1="3" x2="-28" y2="20" stroke="var(--ink)" stroke-width="1.6"/><line x1="18" y1="3" x2="28" y2="20" stroke="var(--ink)" stroke-width="1.6"/></g><text x="303" y="137.4" text-anchor="middle" font-size="18" fill="var(--ink)">投資家</text><line x1="147" y1="65" x2="260" y2="65" stroke="var(--amber)" stroke-width="1.6"/><path d="M253.0 68.8 L260 65 L253.0 61.2" fill="none" stroke="var(--amber)" stroke-width="1.6" stroke-linejoin="round"/><text x="203" y="43" text-anchor="middle" font-size="19" fill="var(--ink)">MBS</text><line x1="260" y1="103" x2="147" y2="103" stroke="var(--teal)" stroke-width="1.6"/><path d="M154.0 99.2 L147 103 L154.0 106.8" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-linejoin="round"/><text x="203" y="133" text-anchor="middle" font-size="19" fill="var(--ink)">発行代金</text><path d="M126 166 H264 L284 186 V244 H126 Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><path d="M264 166 V186 H284" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><text x="205.0" y="200" text-anchor="middle" font-size="18" fill="var(--ink)">証券</text><rect x="134" y="205" width="142" height="25" rx="3" fill="var(--mint)" stroke="var(--teal)" stroke-width="1.6"/><text x="140" y="224" text-anchor="start" font-size="16" fill="var(--ink)">ローン債権が担保</text></svg><figcaption>機構の証券発行と資金調達</figcaption></figure><p>機構はローン債権を担保目的で信託する等の手続を経てMBSを発行し、投資家から発行代金を受け取ります。その資金を債権の買取代金へ充てるため、発行する証券と受け取る資金は逆向きです。</p></div><p data-tk-lab-status role="status" aria-live="polite"></p>
<details class="tk-lab-static"><summary>各条件の図と解説をまとめて読む</summary><dl><dt>金融機関から利用者への融資</dt><dd>金融機関Bが借り手Aへ融資金を交付し、Bに返済を受けるローン債権が生じます。機構や投資家が、通常の買取型の最初の融資を直接実行する図ではありません。</dd><dt>金融機関と機構の債権買取り</dt><dd>金融機関から機構へ移るのはローン債権で、対価の買取代金は逆向きです。住宅そのものを機構へ売る取引ではありません。金融機関は債権の売却後も管理・回収業務を受託します。</dd><dt>機構の証券発行と資金調達</dt><dd>機構はローン債権を担保目的で信託する等の手続を経てMBSを発行し、投資家から発行代金を受け取ります。その資金を債権の買取代金へ充てるため、発行する証券と受け取る資金は逆向きです。</dd></dl></details>
<p class="tk-lab-note">条件を変える図解は理解のための練習です。ここでの操作は学習記録の得点には含めません。</p></section>

## 保証型では、機構がすべての債権を買うとは限らない

保証型では、対象ローンについて機構が住宅融資保険を引き受け、また金融機関が当該ローン等を担保として発行する債券等の元利払いを保証する仕組みを使います。機構がローン債権を買い取る買取型と、保証・保険で民間側の資金調達を支える保証型を、同じ動きとして覚えないようにします。

金融機関、機構、投資家の間に保証があることだけから、借り手の返済義務が消えたり、どの申込者も融資を受けられたりするとは判断できません。対象となる貸付けや技術基準、審査等は制度と個別契約に従います。試験の選択肢で「すべて」「必ず」と条件が広がっているときは、どの事実まで公式の仕組みから説明できるかを確かめます。

<figure id="tk-finance-two-models"><figcaption id="tk-finance-two-models-caption">方式を見分けるのは、機構が行う取引</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-finance-two-models-caption"><table><thead><tr><th scope="col">比較する点</th><th scope="col">買取型</th><th scope="col">保証型</th></tr></thead><tbody><tr><th scope="row">機構の働き</th><td>対象ローン債権を買い取る</td><td>住宅融資保険と元利払い保証等</td></tr><tr><th scope="row">資金調達の説明</th><td>機構のMBS発行を読む</td><td>金融機関の債券等と機構の保証を読む</td></tr><tr><th scope="row">共通して守る区別</th><td>債権の売買と返済窓口は別</td><td>保証があっても借り手の返済義務を別に確認</td></tr></tbody></table></div></figure>

### 応用例　資料の言葉から方式を識別する

資料Xには「民間金融機関が融資後にローン債権を機構へ売却する」、資料Yには「ローンに保険を付し、そのローン等を担保とする債券等の支払いを機構が保証する」とあります。Xは債権の買取りが決め手なので買取型、Yは保険と元利払い保証が決め手なので保証型として読みます。両方に長期固定金利という言葉が出ていても、そこだけでは方式を区別できません。共通の目的と、異なる取引の動きを分けることが判断の理由です。

<section class="guided-lesson" id="guided-tk-finance" aria-labelledby="guided-tk-finance-title">
<h3 id="guided-tk-finance-title">途中で確認　債権の管理と金額を分ける</h3>
<p id="guided-tk-finance-prompt">買取型の対象債権2,000万円について、元金部分を120万円返済した直後とします。繰上返済・新たな借入れなしの場合の元金残高を、万円で求めます。債権の買取り自体で元金が増減するとは考えません。</p>
<form data-guided-practice data-expected="1880" data-guided-hint="条件と単位を表に戻して、計算の順序を確かめてください。" aria-labelledby="guided-tk-finance-title" aria-describedby="guided-tk-finance-prompt" data-lesson-screen-only>
<fieldset hidden><legend>練習の答え</legend><label for="guided-tk-finance-input">答え（万円）</label><input id="guided-tk-finance-input" name="answer" class="guided-number" type="text" inputmode="numeric" autocomplete="off" maxlength="20"><div class="guided-buttons"><button class="button primary" type="submit">答えを確かめる</button><button class="button secondary" type="reset">やり直す</button></div></fieldset><p role="status" data-guided-feedback></p>
</form><details><summary>解答と考え方を読む</summary><p data-guided-solution>2,000－120＝1,880万円です。利息と元金を分け、指定された元金返済額だけを差し引きます。金融機関から機構への債権の移転それ自体は、借り手が同じ元金をもう一度返す理由にはなりません。</p></details></section>

## 直接融資などの業務も、対象を確かめて整理する

機構は証券化支援だけでなく、災害復興住宅融資、マンション管理組合向けの支援、賃貸住宅の建設等に関する業務も行います。そのため、通常の住宅購入の支援方式を理解した後は、資料がどの対象・業務を述べているかを確認します。証券化支援が中心であるという説明を、機構が直接貸す業務は一切ないという選択肢へ広げないでください。

条件が付く業務を比較するときは、対象者、資金の使途、機構が行う行為を三つに分けます。商品名の数字や過去の金利を先に暗記しても、貸付けと債権買取りの違いは説明できません。公式の業務案内へ戻り、対象を読み取って学習用の表へ整理する方法が役立ちます。

## 自分で解く　役割の誤りを直す

「買取型では機構が銀行から住宅を買い、その住宅を投資家へ販売するため、利用者が支払うのは賃料である」という説明を、制度の流れに沿って直してください。

<details><summary>解答と根拠を読む</summary><p>機構が買い取る対象は、対象となる住宅ローン債権です。機構はこれを裏付けとする証券等で資金を調達し、借り手は住宅ローン契約に基づく元金と利息を返済します。住宅そのものの売買、ローン債権の売買、証券の購入を別の取引として読みます。誤りの原因は、取引の対象をすべて「住宅」に置き換えたことです。</p></details>

## この章のまとめ

借り手から見た融資と返済を起点に、金融機関、機構、投資家へ関係を広げます。説明する際は、移るものが資金か債権か、請け負う役割が回収か保証かを明示してください。図の矢印一つずつを言葉で説明できれば、方式を取り違えにくくなります。

出典は住宅金融支援機構[買取型の概要](https://www.jhf.go.jp/about/financial/join/outline_kaitori.html)、[保証型の概要](https://www.jhf.go.jp/about/financial/join/outline_hosyo.html)、[災害復興・宅地防災](https://www.jhf.go.jp/)。2026年11月21日確認。商品の金利・融資可否を判断する教材ではなく、業務の基本的な構造を扱います。
