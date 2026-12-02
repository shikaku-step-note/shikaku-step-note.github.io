---
{
  "stableId": "cb2-variance-cases",
  "qualification": "cost-beginner",
  "title": "複数製品の売上高差異｜返品・新商品・集計",
  "description": "製品・サービスごとに数量差異と価格差異を出して、売上全体に照合します。返品や予算単価のない新商品をどう扱うかも確かめます。",
  "order": 32,
  "unit": 5,
  "minutes": 102,
  "sample": false,
  "subject": "cost",
  "syllabus": [
    2
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材",
  "updated": "2026-12-02",
  "objectives": [
    "複数製品の売上差異を製品ごとに分解して合計する",
    "相殺された増減と単位の違いを説明する",
    "サービスや返品条件の明示された売上を分析する"
  ],
  "prerequisite": "販売数量差異を予算単価、販売価格差異を実際数量で求める方法を復習してください。",
  "keywords": [
    "製品別差異",
    "差異の集計",
    "相殺",
    "平均販売単価",
    "純販売数量",
    "サービス単位",
    "分析方式",
    "複数製品の売上高差異",
    "売上高差異の集計",
    "返品 数量差異"
  ],
  "glossary": [
    {
      "term": "製品別差異",
      "definition": "製品ごとに計算する、予算売上高と実際売上高の差またはその内訳。"
    },
    {
      "term": "差異の集計",
      "definition": "対象ごとに求めた差異を、同じ符号・方式・期間で合計すること。"
    },
    {
      "term": "相殺",
      "definition": "プラス方向の差とマイナス方向の差が、合計上で打ち消し合うこと。"
    },
    {
      "term": "平均販売単価",
      "definition": "対象の売上高を対応する販売数量で割った値。構成の変化にも影響される。"
    },
    {
      "term": "純販売数量",
      "definition": "この課の返品調整例で、販売数量から同じ条件の返品数量を引いた数量。"
    },
    {
      "term": "サービス単位",
      "definition": "回・時間・人など、サービスの数量を表すために定めた単位。"
    },
    {
      "term": "分析方式",
      "definition": "どの数量・単価を基準に内訳を計算するかという、一貫した定義の組合せ。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "sales-mix",
      "term": "販売構成",
      "definition": "全体の販売数量などの中に、各製品が占める割合。"
    },
    {
      "id": "net-quantity",
      "term": "正味販売数量",
      "definition": "販売数量から返品など、販売を取り消した数量を差し引いた数量。"
    },
    {
      "id": "aggregate-price",
      "term": "全体の平均単価",
      "definition": "複数の商品を含む売上高を総販売数で割った値。商品の組合せにも左右されます。"
    }
  ]
}
---
<span id="first-reading"></span>

複数の製品を扱う店では、売価の高い製品が多く売れるだけで、売上高を全体の数量で割った<a class="lesson-term" data-lesson-term href="#lesson-term-aggregate-price">全体の平均単価</a>が上がることがあります。どの製品がどれだけ売れたかという内訳が<a class="lesson-term" data-lesson-term href="#lesson-term-sales-mix">販売構成</a>です。この内訳が動いた月は、全体の平均単価の変化だけでは、個々の製品を値上げしたかどうかが分かりません。

数量の影響と価格の影響を調べるには、製品ごとに予算と実績を比べ、差を最後に足します。返品があるときも、まず同じ製品の販売数量から返品数量を引いて<a class="lesson-term" data-lesson-term href="#lesson-term-net-quantity">正味販売数量</a>を求めます。製品別の値を残しておけば、別々の増減が打ち消し合った場合も原因をたどれます。

この課も、売上高差異は実際−予算、数量差異は数量差×予算単価、価格差異は単価差×実際数量とします。分析するのは売上高であり、標準原価計算の材料費差異・労務費差異を学ぶ課ではありません。製品やサービスが変わっても、式の各値が何を指すかを確認する方法は共通です。

<span id="objective-1"></span>

## 単価が違う製品は、先に一つずつ計算する

製品Aは一個800円、Bは一個1,200円という予算なら、合計個数に片方の単価を掛けて全体売上高を作ることはできません。Aの売上高とBの売上高をそれぞれ求めて足します。数量差異も同じで、Aの数量差にはAの予算単価を、BにはBの予算単価を使います。

金額へ換算すれば合計できますが、異なる種類の個数を足した値だけでは販売の内容を十分に表せません。特に、予算と実績で商品の構成が変わると、全体の平均単価も変わります。個別の値上げがなくても平均単価が上がることがあるため、平均だけを価格変更の証拠にしないでください。

<span id="worked-1"></span>

### 例題1：二製品の差異を合計して全体へ戻す

製品Aは予算400個×1,000円、実績450個×980円。製品Bは予算200個×1,500円、実績180個×1,600円です。Aの予算売上高400,000円、実際441,000円で、差異は＋41,000円です。数量差異＋50,000円、価格差異−9,000円に分かれます。

Bの予算売上高300,000円、実際288,000円で、差異−12,000円です。数量差異は−20×1,500＝−30,000円、価格差異は100×180＝＋18,000円です。各製品で内訳が全体差に合うことを確認してから合計します。

全体の予算売上高700,000円、実際729,000円なので差異＋29,000円です。数量差異は50,000−30,000＝＋20,000円、価格差異は−9,000＋18,000＝＋9,000円。合計＋29,000円で一致します。全体の価格差異がプラスでも、Aの値下げがなかったことにはなりません。

<figure id="unit5-variance-cases-model">
<figcaption id="unit5-variance-cases-model-caption">製品ごとに数量差異と価格差異を足す</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit5-variance-cases-model-caption">

| 対象 | 数量差異 | 価格差異 | 全体差異 |
| --- | ---: | ---: | ---: |
| A | ＋50,000円 | −9,000円 | ＋41,000円 |
| B | −30,000円 | ＋18,000円 | −12,000円 |
| 合計 | ＋20,000円 | ＋9,000円 | ＋29,000円 |

</div>
</figure>

<span id="objective-2"></span>

## 合計がゼロでも、内訳の動きは残る

予算と実績の合計が一致すれば売上高差異は0円です。しかし数量差異と価格差異が両方0円とは限りません。＋20,000円と−20,000円が互いに打ち消し合い、相殺されているかもしれません。「変化がなかった」と説明する前に、元の数量と単価を見ます。

<span id="worked-2"></span>

### 例題2：数量減と値上げがちょうど相殺される

訪問サービスの予算は100回を一回3,600円、実績は90回を4,000円です。予算・実績の売上高はともに360,000円となります。数量差異は−10×3,600＝−36,000円。価格差異は400×90＝＋36,000円です。

売上高は予算と同額ですが、提供回数は減り、一回当たりの単価は上がっています。サービスの回数減によって費用がどれだけ減ったかは、別に費用条件が必要です。この情報だけで利益も同じだったと断定できません。合計0円の背後にある二つの変化を示すことが、差異分析の役割です。

一回の定義が60分から90分へ変わっていれば、同じ回数でもサービス量が異なります。この例では一回の内容は同じという前提です。現実の資料や条件のある問題では、数量の単位が予算と実績で比較可能かも確認します。

## 構成が変わると、平均単価は個別価格と違う動きをする

安価な製品Aを100個、高価な製品Bを100個という予算から、A50個・B150個へ構成が変われば、合計200個が同じでも売上高は変わります。このとき個別単価は一定でも、全体の平均単価は上がる可能性があります。高価なBの割合が増えたためです。

A1,000円、B2,000円なら、予算売上高300,000円、平均単価1,500円。実績は350,000円、平均単価1,750円です。しかし各製品の価格差異は0円です。数量差異はA−50,000円、B＋100,000円、合計＋50,000円となります。平均単価の増加250円を、そのまま各商品の値上げと説明することはできません。

<section class="cb-visual-lab" id="cb2-variance-cases-visual-lab" data-cb-lab aria-labelledby="cb2-variance-cases-visual-title">
<h3 id="cb2-variance-cases-visual-title">同じ200個でも、売上高と平均単価はどう変わるか</h3>
<p>上のA1,000円・B2,000円という条件を使います。どちらの商品も値上げせず、販売した200個の内訳だけを変えます。</p>
<fieldset data-cb-lab-controls hidden><legend>条件を比べる</legend><label for="cb2-variance-cases-choice-0"><input id="cb2-variance-cases-choice-0" name="cb2-variance-cases-case" type="radio" data-cb-lab-choice value="high" checked>Bを多く販売</label><label for="cb2-variance-cases-choice-1"><input id="cb2-variance-cases-choice-1" name="cb2-variance-cases-case" type="radio" data-cb-lab-choice value="low" >Aを多く販売</label><label for="cb2-variance-cases-choice-2"><input id="cb2-variance-cases-choice-2" name="cb2-variance-cases-case" type="radio" data-cb-lab-choice value="same" >構成も予算どおり</label></fieldset>
<div data-cb-lab-state="high" data-cb-lab-label="Bを多く販売" data-cb-lab-summary="合計個数はどれも200個です。Aの数量差異は-50,000円、Bは+100,000円で、合計+50,000円。個別単価は変わっていないので価格差異は0円です。" >
<figure id="cb2-variance-cases-mix-high" data-cb-visual-type="graph">
<svg viewBox="0 0 400 315" role="img" aria-labelledby="cb2-variance-cases-mix-high-title cb2-variance-cases-mix-high-desc"><title id="cb2-variance-cases-mix-high-title">商品構成を変えた売上高</title><desc id="cb2-variance-cases-mix-high-desc">予算A100個B100個、実績A50個B150個。各商品の単価は不変。</desc><text x="20" y="24" font-size="17" text-anchor="start" fill="var(--ink)">単価はA1,000円・B2,000円のまま</text><text x="20" y="62" font-size="18" text-anchor="start" fill="var(--ink)">予算：A100個・B100個</text><text x="380" y="89" font-size="18" text-anchor="end" fill="var(--ink)">合計 300,000円</text><rect x="40" y="102" width="75.0" height="22" fill="var(--teal)"/><rect x="115.0" y="102" width="150.0" height="22" fill="var(--blue-accent)"/><text x="20" y="160" font-size="18" text-anchor="start" fill="var(--ink)">実績：A50個・B150個</text><text x="380" y="187" font-size="18" text-anchor="end" fill="var(--ink)">合計 350,000円</text><rect x="40" y="200" width="37.5" height="22" fill="var(--teal)"/><rect x="77.5" y="200" width="225.0" height="22" fill="var(--blue-accent)"/><text x="40" y="264" font-size="18" text-anchor="start" fill="var(--ink)">0</text><text x="340" y="264" font-size="18" text-anchor="end" fill="var(--ink)">上限400,000円</text><text x="20" y="295" font-size="17" text-anchor="start" fill="var(--ink)">積み上げの内訳：左A、右B</text></svg>
<figcaption>合計個数だけでなく、どの商品が増減したかを残します。左右の区分はAとB、棒全体の長さは合計売上高です。</figcaption>
</figure>
<p>合計個数はどれも200個です。Aの数量差異は-50,000円、Bは+100,000円で、合計+50,000円。個別単価は変わっていないので価格差異は0円です。</p>
</div>
<div data-cb-lab-state="low" data-cb-lab-label="Aを多く販売" data-cb-lab-summary="合計個数はどれも200個です。Aの数量差異は+50,000円、Bは-100,000円で、合計-50,000円。個別単価は変わっていないので価格差異は0円です。" hidden>
<figure id="cb2-variance-cases-mix-low" data-cb-visual-type="graph">
<svg viewBox="0 0 400 315" role="img" aria-labelledby="cb2-variance-cases-mix-low-title cb2-variance-cases-mix-low-desc"><title id="cb2-variance-cases-mix-low-title">商品構成を変えた売上高</title><desc id="cb2-variance-cases-mix-low-desc">予算A100個B100個、実績A150個B50個。各商品の単価は不変。</desc><text x="20" y="24" font-size="17" text-anchor="start" fill="var(--ink)">単価はA1,000円・B2,000円のまま</text><text x="20" y="62" font-size="18" text-anchor="start" fill="var(--ink)">予算：A100個・B100個</text><text x="380" y="89" font-size="18" text-anchor="end" fill="var(--ink)">合計 300,000円</text><rect x="40" y="102" width="75.0" height="22" fill="var(--teal)"/><rect x="115.0" y="102" width="150.0" height="22" fill="var(--blue-accent)"/><text x="20" y="160" font-size="18" text-anchor="start" fill="var(--ink)">実績：A150個・B50個</text><text x="380" y="187" font-size="18" text-anchor="end" fill="var(--ink)">合計 250,000円</text><rect x="40" y="200" width="112.5" height="22" fill="var(--teal)"/><rect x="152.5" y="200" width="75.0" height="22" fill="var(--blue-accent)"/><text x="40" y="264" font-size="18" text-anchor="start" fill="var(--ink)">0</text><text x="340" y="264" font-size="18" text-anchor="end" fill="var(--ink)">上限400,000円</text><text x="20" y="295" font-size="17" text-anchor="start" fill="var(--ink)">積み上げの内訳：左A、右B</text></svg>
<figcaption>合計個数だけでなく、どの商品が増減したかを残します。左右の区分はAとB、棒全体の長さは合計売上高です。</figcaption>
</figure>
<p>合計個数はどれも200個です。Aの数量差異は+50,000円、Bは-100,000円で、合計-50,000円。個別単価は変わっていないので価格差異は0円です。</p>
</div>
<div data-cb-lab-state="same" data-cb-lab-label="構成も予算どおり" data-cb-lab-summary="合計個数はどれも200個です。Aの数量差異は+0円、Bは+0円で、合計+0円。個別単価は変わっていないので価格差異は0円です。" hidden>
<figure id="cb2-variance-cases-mix-same" data-cb-visual-type="graph">
<svg viewBox="0 0 400 315" role="img" aria-labelledby="cb2-variance-cases-mix-same-title cb2-variance-cases-mix-same-desc"><title id="cb2-variance-cases-mix-same-title">商品構成を変えた売上高</title><desc id="cb2-variance-cases-mix-same-desc">予算A100個B100個、実績A100個B100個。各商品の単価は不変。</desc><text x="20" y="24" font-size="17" text-anchor="start" fill="var(--ink)">単価はA1,000円・B2,000円のまま</text><text x="20" y="62" font-size="18" text-anchor="start" fill="var(--ink)">予算：A100個・B100個</text><text x="380" y="89" font-size="18" text-anchor="end" fill="var(--ink)">合計 300,000円</text><rect x="40" y="102" width="75.0" height="22" fill="var(--teal)"/><rect x="115.0" y="102" width="150.0" height="22" fill="var(--blue-accent)"/><text x="20" y="160" font-size="18" text-anchor="start" fill="var(--ink)">実績：A100個・B100個</text><text x="380" y="187" font-size="18" text-anchor="end" fill="var(--ink)">合計 300,000円</text><rect x="40" y="200" width="75.0" height="22" fill="var(--teal)"/><rect x="115.0" y="200" width="150.0" height="22" fill="var(--blue-accent)"/><text x="40" y="264" font-size="18" text-anchor="start" fill="var(--ink)">0</text><text x="340" y="264" font-size="18" text-anchor="end" fill="var(--ink)">上限400,000円</text><text x="20" y="295" font-size="17" text-anchor="start" fill="var(--ink)">積み上げの内訳：左A、右B</text></svg>
<figcaption>合計個数だけでなく、どの商品が増減したかを残します。左右の区分はAとB、棒全体の長さは合計売上高です。</figcaption>
</figure>
<p>合計個数はどれも200個です。Aの数量差異は+0円、Bは+0円で、合計+0円。個別単価は変わっていないので価格差異は0円です。</p>
</div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算と理由を読む</summary><dl><dt>Bを多く販売</dt><dd>合計個数はどれも200個です。Aの数量差異は-50,000円、Bは+100,000円で、合計+50,000円。個別単価は変わっていないので価格差異は0円です。</dd><dt>Aを多く販売</dt><dd>合計個数はどれも200個です。Aの数量差異は+50,000円、Bは-100,000円で、合計-50,000円。個別単価は変わっていないので価格差異は0円です。</dd><dt>構成も予算どおり</dt><dd>合計個数はどれも200個です。Aの数量差異は+0円、Bは+0円で、合計+0円。個別単価は変わっていないので価格差異は0円です。</dd></dl></details></section>

<span id="objective-3"></span>

## 返品や調整があるとき、何を数量に含めるか決める

売上高が数量×単価で表せるよう、数量と単価の定義をそろえます。返品がすべて当月の同一商品で、販売時と同じ単価で減額する条件なら、純販売数量＝販売数量−返品数量として計算できます。返品時の金額が異なるなどの条件なら、別の調整が必要です。

<span id="worked-3"></span>

### 例題3：同じ単価の返品を調整してから分解する

予算は500個を一個700円で販売し、返品なしです。実際は540個を一個680円で販売し、そのうち20個が当月中に同じ単価680円で返品されました。ほかの値引き・調整はありません。実際の純販売数量は520個です。

予算売上高350,000円に対し、実際売上高は540×680−20×680＝353,600円です。数量差異は（520−500）×700＝＋14,000円、価格差異は（680−700）×520＝−10,400円となり、合計＋3,600円です。

実際数量に540個を使うと、返品分まで売上を残した分析になります。また、返品額13,600円を控除した後で純数量も20個減らすと、返品を二重に減額します。純数量で計算する方法と、販売総額から返品額を引く方法が同じ売上高になるかを照合してください。

<figure id="cb2-variance-cases-return-slip" data-cb-visual-type="artifact">
<svg viewBox="0 0 400 326" role="img" aria-labelledby="cb2-variance-cases-return-slip-title cb2-variance-cases-return-slip-desc"><title id="cb2-variance-cases-return-slip-title">同月販売分の返品票</title><desc id="cb2-variance-cases-return-slip-desc">販売時の単価：1個 680円。返品した数量：20個。取り消す商品代金：13,600円。返却と代金の対象：当月の同じ商品</desc><path d="M16 12H344L384 52V314H16Z M344 12V52H384" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/><text x="34" y="46" font-size="19" text-anchor="start" fill="var(--ink)">同月販売分の返品票</text><text x="34" y="73" font-size="18" text-anchor="start" fill="var(--muted)">学習用の架空資料</text><text x="34" y="103" font-size="17" text-anchor="start" fill="var(--ink)">販売時の単価</text><text x="366" y="128" font-size="19" text-anchor="end" fill="var(--ink)">1個 680円</text><path d="M32 137H368" stroke="var(--line)"/><text x="34" y="157" font-size="17" text-anchor="start" fill="var(--ink)">返品した数量</text><text x="366" y="182" font-size="19" text-anchor="end" fill="var(--ink)">20個</text><path d="M32 191H368" stroke="var(--line)"/><text x="34" y="211" font-size="17" text-anchor="start" fill="var(--ink)">取り消す商品代金</text><text x="366" y="236" font-size="19" text-anchor="end" fill="var(--ink)">13,600円</text><path d="M32 245H368" stroke="var(--line)"/><text x="34" y="265" font-size="17" text-anchor="start" fill="var(--ink)">返却と代金の対象</text><text x="366" y="290" font-size="19" text-anchor="end" fill="var(--ink)">当月の同じ商品</text><path d="M32 299H368" stroke="var(--line)"/></svg>
<figcaption>540個の販売から、この20個を数量と金額の両方で引きます。返品の元の明細と同じ単価を使う条件です。</figcaption>
</figure>

## 比較の結論は、資料のある範囲まで書く

数量差異がマイナスなら、予算単価で評価した数量減の影響がマイナスという意味です。担当者の責任や広告の良否が自動的に分かるわけではありません。価格差異がプラスでも、サービス内容の変更や追加作業があれば費用条件も確認する必要があります。

売上高分析では、売上の内訳を金額で見える形にするところまでを確実に行います。その後の原因調査には販売記録、契約、顧客の動向など別資料を使います。数式上の分解に、資料のない物語を付け足さないことも、説明を正確にするために必要です。

## 全体で売れた個数が減っても、数量差異がプラスになる場合

二種類のポスターを販売する店で、当月は通常版Aが予定より30枚少なく、単価が高い額装版Bが20枚多く売れました。どちらも1枚を単位に集計します。

| 製品 | 予算数量×予算単価 | 実際数量×実際単価 | 数量差異（円） | 価格差異（円） |
| --- | --- | --- | ---: | ---: |
| 通常版A | 120枚×500円 | 90枚×520円 | −15,000 | ＋1,800 |
| 額装版B | 30枚×900円 | 50枚×920円 | ＋18,000 | ＋1,000 |
| 差異の合計 | — | — | ＋3,000 | ＋2,800 |

枚数の合計は150枚から140枚へ減りました。それでも数量が売上に与えた影響は3,000円の増加です。Aの30枚減は500円ずつの減少で、Bの20枚増は900円ずつの増加だからです。異なる単価を持つ二つの製品では、枚数の合計だけで数量差異の向きは決まりません。

価格差異は、各製品の実際数量に20円を掛けて合計した2,800円です。予算87,000円と実績92,800円を直接比べた5,800円の差は、数量3,000円と価格2,800円の和で確かめられます。

### 増えた額装版の枚数を変えて確かめる

実際の額装版Bが40枚だった場合、数量差異の合計はいくらになるでしょうか。ほかの数量と単価は変更しません。

<details>
<summary>解答と考え方を読む</summary>
<p>Aの−15,000円は変わりません。Bは30枚から40枚への増加なので、数量差異は10枚×900円＝＋9,000円です。合計は−6,000円になり、この条件では数量の動きは売上高を減らす方向に働きます。</p>
</details>

<section class="guided-lesson" id="guided-variance-cases" aria-labelledby="guided-variance-cases-title">
<h3 id="guided-variance-cases-title">商品とサービスの差異を円に直して合計する</h3>
<p id="guided-variance-cases-prompt">商品Pは予算100個・単価1,200円、実績110個・単価1,000円。サービスQは予算40件・単価3,000円、実績38件・単価3,500円です。PとQの全体では、実績の売上高は予算を何円上回りましたか。</p>
<form data-guided-practice data-expected="3000" data-guided-hint="個数と件数を合わせず、PとQをそれぞれ売上高に直してから差額を合計します。" aria-labelledby="guided-variance-cases-title" aria-describedby="guided-variance-cases-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-variance-cases-input">答え（円）</label> <input id="guided-variance-cases-input" name="answer" aria-describedby="guided-variance-cases-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>Pは110,000−120,000＝−10,000円。Qは133,000−120,000＝＋13,000円です。全体は3,000円増えています。</p>
</details>
</section>

## 製品別の計算から自力で集計する

製品Cは予算300個×1,400円、実績280個×1,500円。製品Dは予算500個×600円、実績550個×580円とします。まずCの数量差異−28,000円、価格差異＋28,000円で全体0円です。Dは数量差異＋30,000円、価格差異−11,000円で全体＋19,000円です。

合計の数量差異は＋2,000円、価格差異は＋17,000円、全体＋19,000円です。予算売上高720,000円、実際739,000円の差とも一致します。Cは売上が同額でも数量と価格の相殺があり、Dは価格が下がっても数量増の影響が上回っています。

最後に、表の各行で「数量差異＋価格差異＝売上高差異」、合計行でも同じ関係が成り立つか確認します。二方向の照合をすれば、一つの商品の符号を反転したり、単価を別商品から転記したりした誤りを見つけやすくなります。下の問題では個別計算と合計の両方を試してください。

## 商品の単位が違う場合も、金額へ直して集計する

商品Aは個、商品Bは箱という表でも、個別の売上高と差異は計算できます。Aが予算200個×500円、実績220個×480円、Bが予算40箱×3,000円、実績35箱×3,200円なら、Aの数量差異10,000円・価格差異−4,400円、Bの数量差異−15,000円・価格差異7,000円です。

数量差異合計は−5,000円、価格差異合計2,600円、全体差異−2,400円です。予算売上高220,000円、実際217,600円の差と一致します。200個と40箱をそのまま240という数量にして単価を掛ける方法には意味がありません。先に同じ円という尺度へ直すことが、製品別の情報を保つ集計になります。

箱を個へ換算する場合は、予算と実績で同じ入数かも確認します。入数が変われば一箱価格の変化に内容量の変化が含まれます。この課の式は売上高を説明できますが、同じ品質・量の単価がどれだけ変わったかまで比較するには、単位の定義をそろえる必要があります。

## 返品の条件がそろわないときの限界

例題3は販売時と同じ単価で返品される条件なので、純数量×単価で実際売上高を表せました。過去月の商品を別の価格で返品した場合や、一部だけ異なる単価の商品がある場合、全体を一つの純数量と一つの単価へまとめると内容が失われることがあります。

その場合は、販売総額と返品・値引き等を分けて示すか、価格条件ごとに区分した資料が必要です。試験問題で単価や返品調整が与えられているなら、その指示に従います。資料が不足しているのに、平均価格を勝手に置いて唯一の内訳だとすることは避けます。

<span id="worked-variance-new-and-discontinued-products"></span>

## 応用例題：新商品と販売終了品がある月の売上差異を整理する

売上高の差異を数量と価格に分けるには、その商品について数量や単価を比較できる資料が必要です。新商品の売上が予算に含まれていなくても、会社全体の実際売上高には入ります。商品ごとに、通常の式で分けられる差異と、差額だけを把握できるものを整理しましょう。

ある店では、継続商品A、月初から販売を取りやめた商品B、予算の作成後に発売を決めた商品Cを扱います。AとBは予算に含まれ、Cは予算売上高に含まれていません。AとCの実際売上に返品や値引きはありません。差異は「実際−予算」とし、通常の分解では数量差異に予算単価、価格差異に実際数量を用います。

**表：商品の状況と、比較に使える数量・単価**

<figure id="unit5-variance-cases-comparison">
<figcaption id="unit5-variance-cases-comparison-caption">新商品や販売終了で、比較できる範囲を確かめる</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit5-variance-cases-comparison-caption">

| 商品 | 予算 | 実際 | 分解に使える情報 |
| --- | --- | --- | --- |
| A・販売を継続 | 200個 × 1,500円 | 220個 × 1,450円 | 数量と単価が両方の資料にある |
| B・販売を終了 | 40個 × 2,000円 | 0個、成立した売価なし | 予算単価あり。実際に売った数量は0個 |
| C・予算外の新商品 | 売上の計上なし、予算単価なし | 30個 × 2,800円 | 実際売上高は分かるが、比較に使う予算単価がない |

</div>
</figure>

**手順1　定めた基準で、継続商品と販売終了品を分ける。** Aの数量差異は（220−200）×1,500＝＋30,000円、価格差異は（1,450−1,500）×220＝−11,000円で、売上高は差引19,000円増えています。Bの数量差異は（0−40）×2,000＝−80,000円です。実際に売った数量は0個なので、価格変化による売上高への影響は0円です。成立した売価がないという記録はそのまま残し、実際単価を0円と記入する必要はありません。

**手順2　新商品の売上高は、内訳を推測せず調整欄へ置く。** Cの実際売上高は30×2,800＝84,000円、予算に含まれていないので、全体の売上差異に＋84,000円を含めます。ここで予算単価まで0円とすると、全額が価格差異になってしまいます。予算に売上がなかったことと、1個0円で売る予算を立てていたことは区別します。比較に使う単価が示されていないため、この表では＋84,000円を新商品による差額として表示します。

**表：計算できた差異を会社全体の売上高差異へつなぐ**

| 商品 | 販売数量差異 | 販売価格差異 | 予算外の新商品分 | 売上高差異 |
| --- | ---: | ---: | ---: | ---: |
| A | ＋30,000円 | −11,000円 | — | ＋19,000円 |
| B | −80,000円 | 0円 | — | −80,000円 |
| C | 分解できない | 分解できない | ＋84,000円 | ＋84,000円 |
| 合計 | −50,000円 | −11,000円 | ＋84,000円 | ＋23,000円 |

予算売上高は300,000＋80,000＝380,000円、実際売上高は319,000＋84,000＝403,000円です。両者の差23,000円は、表の合計でも−50,000−11,000＋84,000＝23,000円と確かめられます。数量差異と価格差異の合計欄は、分解できた商品だけを集計した額です。

日本商工会議所の出題範囲では、売上高の差異分析に販売数量差異と販売価格差異が挙げられています。ここで設けた「予算外の新商品分」は、比較条件がそろわない資料を読むための補足欄です。設問が新商品の比較基準となる単価や集計方法を指定しているときは、その指示に沿って計算します。

## 二方向の集計で転記誤りを見つける

製品別の表では、横方向に数量差異と価格差異を足し、縦方向に各製品を足します。横方向で合うのに全体が合わなければ、集計の符号や転記先を確認します。特定の製品だけ合わなければ、その行の数量・単価のどれを使ったかを見直します。

計算が終わった後、全体の売上高が増えた理由を各商品の動きへ戻して説明してください。「数量増による売上増と、一部商品の値下げによる売上減が併存した」など、どの差が相殺されたかを示せると、合計数値だけの報告より内容が伝わります。

## 手順を短くしても、製品との対応は残す

慣れてくれば三段階の売上高を毎回書かず、差異の式で直接計算できます。その場合も「A数量」「A価格」「B数量」「B価格」と欄名を残すと、数字の転記先を追えます。合計だけを一つの長い式へ詰め込むと、誤りが見つかったときにどの商品へ戻るべきか分かりにくくなります。

時間を測る練習では、まず正確に表を作れる状態にし、その後に省略できる途中式を選びます。設問が一つの製品の差異だけを求めるなら、その商品に必要な値を使い、他商品の合計を無理に計算する必要はありません。

同じ製品を異なる単価で販売した後に返品や値引きがあったときは、[販売明細から売上高差異を求める](../cb2-sales-ledger-reconciliation/)で、数量と金額を明細から作ります。

## 公式資料

日本商工会議所の[原価計算初級・出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)と[出題内容の説明](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)を2026年12月2日に再確認しています。例題と練習問題の数値・文章は本教材の独自作成です。
