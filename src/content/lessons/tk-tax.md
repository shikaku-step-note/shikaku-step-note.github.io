---
{
  "stableId": "tk-tax",
  "qualification": "takken",
  "title": "不動産の取得・保有・契約にかかる税",
  "description": "不動産取得税・固定資産税・登録免許税・印紙税の違いを、課税標準と税率から解説。住宅用地300㎡の分割計算、売買と相続、税額表の境界を図表と入力式練習で確かめます。",
  "order": 47,
  "minutes": 80,
  "sample": false,
  "archived": false,
  "updated": "2026-11-21",
  "unit": 6,
  "syllabus": [
    4
  ],
  "scopeLabel": "2026年度・2026年4月1日施行法令を参照／独自教材",
  "subject": "4",
  "objectives": [
    "国税と地方税を区別する",
    "固定資産税の住宅用地特例を計算する",
    "税率と課税標準を分ける"
  ],
  "prerequisite": "前のレッスン「土地区画整理・盛土規制・その他の制限」を学んでから進むことをおすすめします。",
  "glossary": [
    {
      "term": "課税標準",
      "definition": "税率を掛けて税額を計算する基礎となる金額等"
    },
    {
      "term": "固定資産税",
      "definition": "土地・家屋等の所有者へ市町村等が課す税"
    },
    {
      "term": "不動産取得税",
      "definition": "不動産の取得に対して都道府県が課す税"
    }
  ],
  "keywords": [
    "課税標準",
    "固定資産税",
    "不動産取得税"
  ],
  "inlineGlossary": [
    {
      "id": "tk-99b74fe5a0",
      "term": "不動産取得税"
    },
    {
      "id": "tk-a559687a43",
      "term": "固定資産税"
    },
    {
      "id": "tk-b3c58100cf",
      "term": "課税標準"
    }
  ]
}
---

## 取得・保有・契約のどの場面の税かを分けます

税は、どの出来事に対して負担するかによって種類が分かれます。不動産を取得すること、所有し続けること、登記を受けること、課税文書を作ることは、それぞれ別の課税対象です。最初に対象となる出来事を決めると、その税を納める人と計算の基礎を順に調べられます。税率を掛ける基礎となる金額等を<a class="lesson-term" data-lesson-term href="#lesson-term-tk-b3c58100cf">課税標準</a>といいます。ここでは「代金」「評価額」「課税標準」を分けることから始め、住宅用地、登記原因、契約書の金額の境目へ進みます。

まず、家という物と、取得・登記などの出来事を分けて見ます。下の資料の位置を手掛かりに、本文で各税の課税対象を確かめてください。

<figure class="tk-subject-illustration" id="tk-tax-subject-picture" data-tk-visual-type="illustration"><svg class="tk-visual-drawing" viewBox="0 0 420 240" width="420" height="240" role="img" aria-labelledby="tk-tax-subject-picture-svg-title"><title id="tk-tax-subject-picture-svg-title">同じ家でも取得・保有・登記で資料が変わる</title><g transform="translate(130 35) scale(0.9)"><path d="M10 66H138V151H10Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 66L74 12L148 66Z" fill="var(--mint)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M25 67L74 31L124 67" fill="none" stroke="var(--teal)" stroke-width="1.5" stroke-linejoin="round"/><rect x="31" y="86" width="28" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M45 86V115M31 100H59" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="88" y="86" width="27" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M101 86V115M88 100H115" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="65" y="115" width="23" height="36" rx="0" fill="var(--mint)" stroke="var(--muted)"/><path d="M0 152H150" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/></g><path d="M10 55H130V210H10Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M22 90H118" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><text x="70" y="80" font-size="20" text-anchor="middle" fill="var(--ink)">取得</text><path d="M24 112H116" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M24 137H116" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M24 162H116" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M290 55H410V210H290Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M302 90H398" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><text x="350" y="80" font-size="20" text-anchor="middle" fill="var(--ink)">登記</text><path d="M304 112H396" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M304 137H396" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M304 162H396" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><text x="210" y="225" font-size="21" text-anchor="middle" fill="var(--ink)">家と出来事を分ける</text></svg><figcaption>家は同じでも、課税の対象となる出来事が異なります。売買契約、取得、登記、保有を一つの税としてまとめず、対応する資料を一枚ずつ選びます。</figcaption></figure>

不動産には、買ったとき、持っている間、契約書や登記を作るとき、売ったときなど、異なる税が関係します。売買代金へ一つの税率を掛ければ全部求められるわけではありません。課税する主体、納税義務者、課税標準、税率、軽減の条件という順に整理します。

<a class="lesson-term" data-lesson-term href="#lesson-term-tk-99b74fe5a0">不動産取得税</a>は取得に対する都道府県税、固定資産税は保有に対する市町村税等です。登録免許税と印紙税は国税です。同じ家を買う場面に関係しても、対象となる行為が違います。譲渡所得に対する税は、次のレッスンで別に扱います。

| 税 | 主な課税の場面 | 課税主体等 |
| --- | --- | --- |
| 不動産取得税 | 不動産の取得 | 都道府県 |
| 固定資産税 | 土地・家屋等の保有 | 市町村等 |
| 登録免許税 | 登記等 | 国 |
| 印紙税 | 課税文書の作成 | 国 |

## 不動産取得税は、登記の有無だけで決まりません

土地や家屋を取得したときに課される税で、売買、交換、贈与などの取得が問題になります。登記をしなければ取得税が当然にかからない、という制度ではありません。一方、相続による取得など法定の非課税があります。無償だからすべて非課税としないでください。

課税標準は原則として固定資産課税台帳に登録された価格等を基にします。売買契約の代金と常に同じとは限りません。土地・住宅等の税率の特例、宅地評価土地の課税標準の特例、住宅やその敷地の控除・減額等は、取得日、用途、床面積などの適用条件を確認します。

独自の計算例として、課税標準1,000万円、適用税率3％、控除や減額なしと指定されたなら、税額は1,000万円×0.03＝30万円です。実際の物件へ適用する場合は、例題の3％を無条件に使わず、法定の税率とその時点の軽減を確認します。

## 固定資産税は、1月1日の所有者を確認します

<a class="lesson-term" data-lesson-term href="#lesson-term-tk-a559687a43">固定資産税</a>は、原則として毎年1月1日に土地・家屋等を所有する者に課されます。年度途中に売却した場合、売主と買主が負担を日割り精算する合意をしても、それだけで市町村に対する納税義務者が自動的に入れ替わるわけではありません。

例えば、1月1日にAが所有し、6月にBへ売却した土地を考えます。AとBが契約で税負担を精算することと、課税の基準日における所有者を調べることは別です。私法上の精算条項と公法上の納税義務を分ける練習になります。

固定資産税の標準税率は1.4％です。標準税率は全国すべての自治体で、どの条件でも必ず同一の実額になるという意味ではありません。課税標準の特例や条例等も確認します。都市計画税は別の税であり、固定資産税と住宅用地の割合も異なります。

## 住宅用地の特例は、土地の課税標準を軽くします

固定資産税では、住宅1戸当たり200平方メートルまでの小規模住宅用地について、課税標準が価格の6分の1となる特例があります。それを超える一定の一般住宅用地は3分の1です。適用対象の範囲や、家屋の床面積との関係等の条件もあります。

住宅1戸の土地180平方メートル、価格1,800万円で、全体が小規模住宅用地の特例対象、他の調整なしという例では、課税標準は1,800万円÷6＝300万円です。標準税率1.4％を使うと、300万円×0.014＝4万2,000円となります。価格そのものが6分の1へ値下がりしたという意味ではありません。

都市計画税の小規模住宅用地では3分の1、一般住宅用地では3分の2という別の割合を確認します。また、新築住宅の一定の家屋部分に関する固定資産税の減額は、土地の課税標準の特例と別です。対象が土地か家屋かを先に決めてください。

<section class="tk-visual-lab" id="tk-tax-visual-lab" data-tk-lab data-tk-lab-family="spatial" aria-labelledby="tk-tax-visual-lab-title"><h3 id="tk-tax-visual-lab-title">敷地面積を変えて、200㎡の区切りを確かめる</h3><p>住宅1戸の床面積100㎡、土地の価格は1㎡当たり6万円とする独自例です。どの敷地も特例の対象要件を満たし、負担調整などはないものとします。面積を変える前に、200㎡を超える部分ができるか予測してください。</p><fieldset data-tk-lab-controls hidden><legend>敷地の面積</legend><label for="tk-tax-visual-lab-choice">敷地の面積</label><select id="tk-tax-visual-lab-choice" name="tk-tax-visual-lab-choice" data-tk-lab-choice><option value="180">敷地180㎡</option><option value="240">敷地240㎡</option><option value="400">敷地400㎡</option></select></fieldset><div data-tk-lab-state="180" data-tk-lab-summary="課税標準180万円。200㎡を超えた部分は3分の1で扱います。"><figure id="tk-tax-visual-lab-case-0" data-tk-visual-type="spatial"><svg class="tk-visual-drawing" viewBox="0 0 420 230" width="420" height="230" role="img" aria-labelledby="tk-tax-land-180-svg-title"><title id="tk-tax-land-180-svg-title">土地180平方メートルを小規模部分180と一般部分0へ分ける</title><rect x="25" y="48" width="370" height="120" rx="0" fill="var(--blue)" stroke="var(--muted)"/><rect x="25" y="48" width="370.0" height="120" rx="0" fill="var(--mint)" stroke="var(--muted)"/><g transform="translate(140 49) scale(0.7)"><path d="M10 66H138V151H10Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 66L74 12L148 66Z" fill="var(--mint)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M25 67L74 31L124 67" fill="none" stroke="var(--teal)" stroke-width="1.5" stroke-linejoin="round"/><rect x="31" y="86" width="28" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M45 86V115M31 100H59" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="88" y="86" width="27" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M101 86V115M88 100H115" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="65" y="115" width="23" height="36" rx="0" fill="var(--mint)" stroke="var(--muted)"/><path d="M0 152H150" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/></g><text x="210" y="30" font-size="22" text-anchor="middle" fill="var(--ink)">住宅用地 180㎡</text><text x="210" y="205" font-size="20" text-anchor="middle" fill="var(--ink)">200㎡まで 180㎡／超過 0㎡</text></svg><dl class="tk-money-parts"><div><dt>課税標準</dt><dd>180万円</dd></div><div><dt>税額</dt><dd>2.52万円</dd></div></dl><figcaption>敷地180㎡</figcaption></figure><p>図の塗り分けは、小規模住宅用地と一般住宅用地の計算区分です。住宅1戸について200㎡までを6分の1、超えた対象部分を3分の1に分けます。土地全体へ6分の1を一律に掛けないことを確かめてください。</p></div><div data-tk-lab-state="240" data-tk-lab-summary="課税標準280万円。200㎡を超えた部分は3分の1で扱います。" hidden><figure id="tk-tax-visual-lab-case-1" data-tk-visual-type="spatial"><svg class="tk-visual-drawing" viewBox="0 0 420 230" width="420" height="230" role="img" aria-labelledby="tk-tax-land-240-svg-title"><title id="tk-tax-land-240-svg-title">土地240平方メートルを小規模部分200と一般部分40へ分ける</title><rect x="25" y="48" width="370" height="120" rx="0" fill="var(--blue)" stroke="var(--muted)"/><rect x="25" y="48" width="308.3333333333333" height="120" rx="0" fill="var(--mint)" stroke="var(--muted)"/><g transform="translate(140 49) scale(0.7)"><path d="M10 66H138V151H10Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 66L74 12L148 66Z" fill="var(--mint)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M25 67L74 31L124 67" fill="none" stroke="var(--teal)" stroke-width="1.5" stroke-linejoin="round"/><rect x="31" y="86" width="28" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M45 86V115M31 100H59" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="88" y="86" width="27" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M101 86V115M88 100H115" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="65" y="115" width="23" height="36" rx="0" fill="var(--mint)" stroke="var(--muted)"/><path d="M0 152H150" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/></g><text x="210" y="30" font-size="22" text-anchor="middle" fill="var(--ink)">住宅用地 240㎡</text><text x="210" y="205" font-size="20" text-anchor="middle" fill="var(--ink)">200㎡まで 200㎡／超過 40㎡</text></svg><dl class="tk-money-parts"><div><dt>課税標準</dt><dd>280万円</dd></div><div><dt>税額</dt><dd>3.92万円</dd></div></dl><figcaption>敷地240㎡</figcaption></figure><p>図の塗り分けは、小規模住宅用地と一般住宅用地の計算区分です。住宅1戸について200㎡までを6分の1、超えた対象部分を3分の1に分けます。土地全体へ6分の1を一律に掛けないことを確かめてください。</p></div><div data-tk-lab-state="400" data-tk-lab-summary="課税標準600万円。200㎡を超えた部分は3分の1で扱います。" hidden><figure id="tk-tax-visual-lab-case-2" data-tk-visual-type="spatial"><svg class="tk-visual-drawing" viewBox="0 0 420 230" width="420" height="230" role="img" aria-labelledby="tk-tax-land-400-svg-title"><title id="tk-tax-land-400-svg-title">土地400平方メートルを小規模部分200と一般部分200へ分ける</title><rect x="25" y="48" width="370" height="120" rx="0" fill="var(--blue)" stroke="var(--muted)"/><rect x="25" y="48" width="185.0" height="120" rx="0" fill="var(--mint)" stroke="var(--muted)"/><g transform="translate(140 49) scale(0.7)"><path d="M10 66H138V151H10Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 66L74 12L148 66Z" fill="var(--mint)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M25 67L74 31L124 67" fill="none" stroke="var(--teal)" stroke-width="1.5" stroke-linejoin="round"/><rect x="31" y="86" width="28" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M45 86V115M31 100H59" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="88" y="86" width="27" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M101 86V115M88 100H115" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="65" y="115" width="23" height="36" rx="0" fill="var(--mint)" stroke="var(--muted)"/><path d="M0 152H150" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/></g><text x="210" y="30" font-size="22" text-anchor="middle" fill="var(--ink)">住宅用地 400㎡</text><text x="210" y="205" font-size="20" text-anchor="middle" fill="var(--ink)">200㎡まで 200㎡／超過 200㎡</text></svg><dl class="tk-money-parts"><div><dt>課税標準</dt><dd>600万円</dd></div><div><dt>税額</dt><dd>8.4万円</dd></div></dl><figcaption>敷地400㎡</figcaption></figure><p>図の塗り分けは、小規模住宅用地と一般住宅用地の計算区分です。住宅1戸について200㎡までを6分の1、超えた対象部分を3分の1に分けます。土地全体へ6分の1を一律に掛けないことを確かめてください。</p></div><p data-tk-lab-status role="status" aria-live="polite"></p><details class="tk-lab-static"><summary>各条件の計算と理由をまとめて読む</summary><dl><dt>敷地180㎡</dt><dd>土地1㎡の価格6万円、住宅1戸の床面積100㎡、全域が特例の対象、ほかの調整なしという架空例です。180×6÷6＋0×6÷3＝課税標準180万円。指定した標準税率1.4％を掛けると2.52万円です。</dd><dt>敷地240㎡</dt><dd>土地1㎡の価格6万円、住宅1戸の床面積100㎡、全域が特例の対象、ほかの調整なしという架空例です。200×6÷6＋40×6÷3＝課税標準280万円。指定した標準税率1.4％を掛けると3.92万円です。</dd><dt>敷地400㎡</dt><dd>土地1㎡の価格6万円、住宅1戸の床面積100㎡、全域が特例の対象、ほかの調整なしという架空例です。200×6÷6＋200×6÷3＝課税標準600万円。指定した標準税率1.4％を掛けると8.4万円です。</dd></dl></details><p class="tk-lab-note">図の条件変更は理解のための練習です。この操作は学習記録の得点には含めません。</p></section>

## 登録免許税は、登記の種類ごとに計算します

所有権保存、所有権移転、抵当権設定など、登記の種類と原因によって課税標準や税率が違います。売買による移転と相続による移転を、すべて同じ税率で処理しません。住宅用家屋等の軽減には、期間、用途、床面積、証明書などの条件があります。

課税標準2,000万円、設問で適用税率2％、軽減なしと指定された所有権移転なら、計算は2,000万円×0.02＝40万円です。抵当権設定では、一般に債権金額が課税標準となるため、物件の売買代金をそのまま使うとは限りません。何に率を掛けるかを確認します。

同じ建物の取得でも、所有権移転登記の登録免許税と、取得そのものの不動産取得税は別です。両方の税目について、課税・非課税の条件を別々に判定します。税目ごとの非課税・軽減を独立に検討してください。


## 売買代金・評価額・課税標準を三列に分けます

売買代金2,000万円、固定資産評価額1,200万円、設問で住宅用地特例後の課税標準200万円と指定された例を考えます。固定資産税の計算に使うのは、原則として指定された課税標準です。代金が高い方を使うといった選択ではありません。なぜ200万円になったかを問う問題と、200万円へ税率を掛ける問題も区別してください。

相続で土地を取得した例では、不動産取得税の非課税を検討する一方、登記する場合の登録免許税や、保有後の固定資産税はそれぞれ別です。一つの税で非課税だから、不動産に関する全ての税がかからないと広げないことが必要です。贈与による取得へ条件を変えた場合も、取得原因ごとに確認します。

印紙税の練習では、紙の契約書の内容と記載金額を確定した後、税額表の該当区分と軽減の期間を読みます。登録免許税の練習では、登記の種類と原因を先に選びます。似たような課税書類の名前でも、対象と基礎となる金額が違うことを、計算前の一文で説明してください。

## 印紙税は、課税文書の内容から判断します

不動産の譲渡に関する契約書など、法定の課税文書を作成した場合に印紙税が問題になります。書類名が「覚書」でも、内容が課税文書へ該当することがあります。逆に、不動産に関する文書なら何でも同額の印紙税がかかるわけではありません。

紙の契約書と、電磁的記録だけで契約する場合の扱いも区別します。紙へ印刷した書類が何の目的で作成されたかなど、具体的条件も確認します。不動産譲渡や建設工事請負の契約書には、2027年3月31日までの一定の作成文書に軽減措置があることを、国税庁の2026年4月1日現在の案内で確認しています。

税額表の記載金額の区分を読むときは、「超える」と「以下」の境界、消費税等相当額を区分記載した場合の扱い、契約書の通数などを確認します。税額の暗記だけでなく、どの区分へ入るかを説明してください。

このレッスンの数値例は条件を限定した学習用です。個別の申告や節税の助言ではありません。税制改正で期限や要件が変わることがあるため、受験年度の基準日と、実際の取得・作成時点を区別して公式資料を確認します。

## 税額を求める前に、課税される対象をそろえる

税額は、計算の基礎となる金額に税率を掛けて求めます。この基礎が課税標準です。不動産の税では、契約で決めた代金、固定資産の評価額、特例を適用した後の課税標準が並んで出てきます。どれも金額ですが、それぞれ違う働きを持っています。売買代金は当事者が交換する対価、評価額は税の計算等のために付けられた価格、課税標準は対象の税の制度に従って計算に使う値です。

固定資産税の小規模住宅用地の例では、土地の評価額を6分の1にして課税標準を求め、その後に税率を掛けます。評価額を小さくする段階と、算出した税額を減額する段階を分けると、土地の特例と新築家屋の税額軽減を混同せずに読めます。

<figure id="tk-tax-price-stages"><figcaption id="tk-tax-price-stages-caption">何に率を掛けるかを、計算の前に決める</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-tax-price-stages-caption"><table><thead><tr><th scope="col">資料の数字</th><th scope="col">役割</th><th scope="col">この例の処理</th></tr></thead><tbody><tr><th scope="row">売買代金3,000万円</th><td>取引の対価</td><td>固定資産税の基礎に直結させない</td></tr><tr><th scope="row">評価額1,800万円</th><td>制度上の価格</td><td>対象条件を確認して特例を適用</td></tr><tr><th scope="row">課税標準300万円</th><td>特例後の基礎</td><td>税率1.4％を掛ける</td></tr><tr><th scope="row">税額4.2万円</th><td>求める結果</td><td>課税標準と取り違えない</td></tr></tbody></table></div></figure>

### 基本例　土地の価格から課税標準へ進む

住宅1戸の敷地が180㎡、評価額が1,800万円で、全体が小規模住宅用地に当たり、負担調整等を考えない条件です。1戸当たり200㎡までの枠に全体が収まるので、固定資産税の課税標準は1,800÷6＝300万円。税率を1.4％とすれば、300×0.014＝4.2万円です。評価額へ直接1.4％を掛けた25.2万円との差は、課税標準の特例によって生じます。

### 標準例　200㎡を超える敷地を分ける

住宅1戸の敷地300㎡、評価額3,000万円、㎡当たりの評価額が一様で、全体が床面積等の対象条件を満たす住宅用地です。200㎡分の評価額は2,000万円、残り100㎡分は1,000万円になります。固定資産税の課税標準は2,000÷6＋1,000÷3＝約666.67万円です。1.4％を掛けると約9.33万円になります。この例は仕組みを確認する概算であり、実際の端数処理や負担調整は省いています。

同じ土地に都市計画税0.3％が課される条件なら、その課税標準は2,000÷3＋1,000×2÷3＝約1,333.33万円、税額は4万円です。固定資産税で使った6分の1を、都市計画税へそのまま使うと半分に計算してしまいます。税目を変えると、同じ土地でも特例の割合が変わることを確認してください。

### 条件変更　売却しても基準日の納税義務は残る

1月1日の所有者Aが7月にBへ売却し、税負担を半年ずつ精算する契約を結んだ場合、市町村に対するその年度の納税義務者は原則Aです。Bから受け取る精算金は当事者間の負担調整なので、市町村の納税通知書を受ける人と、契約上の最終負担者が一致するとは限りません。この区別は、誰へ請求できるかという権利関係の読み方にもつながります。

<section class="guided-lesson" id="guided-tk-tax" aria-labelledby="guided-tk-tax-title">
<h3 id="guided-tk-tax-title">途中で確認　特例を先に適用する</h3>
<p id="guided-tk-tax-prompt">住宅1戸の土地180㎡、評価額2,400万円。全体が小規模住宅用地で、税率1.4％、他の調整はありません。固定資産税はいくらですか。円単位の整数で入力してください。</p>
<form data-guided-practice data-expected="56000" data-guided-hint="条件と単位を表に戻して、計算の順序を確かめてください。" aria-labelledby="guided-tk-tax-title" aria-describedby="guided-tk-tax-prompt" data-lesson-screen-only>
<fieldset hidden><legend>練習の答え</legend><label for="guided-tk-tax-input">答え（円）</label><input id="guided-tk-tax-input" name="answer" class="guided-number" type="text" inputmode="numeric" autocomplete="off" maxlength="20"><div class="guided-buttons"><button class="button primary" type="submit">答えを確かめる</button><button class="button secondary" type="reset">やり直す</button></div></fieldset><p role="status" data-guided-feedback></p>
</form><details><summary>解答と考え方を読む</summary><p data-guided-solution>2,400÷6＝400万円が課税標準です。400×0.014＝5.6万円、円では56,000円です。評価額に直接税率を掛けず、土地の特例を先に適用します。</p></details></section>

## 登記原因と文書の形で、使う表を変える

登録免許税では、登記の原因が売買か相続か、対象が土地か家屋かを先に確定します。課税標準2,000万円の土地を2026年に売買で取得し、適用期間内の移転登記を受ける例では、国税庁の表の軽減税率1.5％を使うため30万円です。同じ評価額でも、相続による移転なら基本税率0.4％で8万円になります。売買の代金が3,500万円と併記されても、この例の基礎は評価額2,000万円です。住宅用家屋の軽減は、自己居住等の条件をさらに確認します。

印紙税では、契約書に記載した取引内容と金額を税額表に対応させます。不動産譲渡の紙の契約書を適用期間中に作成した例で、記載金額1,000万円は5,000円、1,000万円を超えて5,000万円以下なら1万円です。ちょうど1,000万円と1,000万1円を同じ区分に入れないようにします。電子データだけで作成する場合は課税文書の作成の扱いが変わり、電子契約で決済した金額を紙の税額表へ機械的に当てはめることはできません。

<figure id="tk-tax-document-border"><figcaption id="tk-tax-document-border-caption">1円の違いが表の行を変える例</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-tax-document-border-caption"><table><thead><tr><th scope="col">作成する文書等</th><th scope="col">設問の条件</th><th scope="col">適用する判断</th></tr></thead><tbody><tr><th scope="row">土地売買の移転登記</th><td>評価額2,000万円・2026年登記</td><td>適用期間中の1.5％で30万円</td></tr><tr><th scope="row">相続による移転登記</th><td>同じ評価額・個別免税なし</td><td>0.4％で8万円</td></tr><tr><th scope="row">不動産譲渡の紙の契約書</th><td>記載金額ちょうど1,000万円</td><td>軽減税額5,000円</td></tr><tr><th scope="row">同じ種類の紙の契約書</th><td>記載金額1,000万1円</td><td>軽減税額1万円</td></tr></tbody></table></div></figure>

## 自分で確かめる　同じ相続で三つの税を判断する

Aが相続で取得した土地について、取得税、相続を原因とする移転登記の登録免許税、取得後の保有に対する固定資産税を整理してください。すべての免税特例を適用する条件は与えられていません。

<details><summary>解答と根拠を読む</summary><p>相続による取得は不動産取得税の非課税として検討します。登録免許税は相続移転の税率や個別の免税措置を確認し、取得税の非課税から当然にゼロとは決めません。固定資産税は各年の基準日における所有者と課税対象を確認します。取得原因、登記、保有という別々の課税事実を順に見れば、一つの非課税を全税目へ広げる誤りを防げます。</p></details>

### この章の確認

対象の税を決め、基準日と納税義務者を確かめてから、課税標準と税率を選びます。税額を求めた後は、特例が基礎金額へ働くのか、算出税額へ働くのかを説明できるか確認してください。住宅取得の面積条件と控除を続けて学ぶ場合は、次の「住宅取得の軽減と税額表」を使います。

出典は国税庁[登録免許税の税額表](https://www.nta.go.jp/taxes/shiraberu/taxanswer/inshi/7191.htm)、[印紙税の軽減](https://www.nta.go.jp/taxes/shiraberu/taxanswer/inshi/7108.htm)、国土交通省[土地の保有に係る税制](https://www.mlit.go.jp/totikensangyo/totikensangyo_tk5_000073.html)。2026年4月1日現在の制度を2026年11月21日に確認しています。
