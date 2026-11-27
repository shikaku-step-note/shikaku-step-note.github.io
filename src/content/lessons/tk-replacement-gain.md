---
{
  "stableId": "tk-replacement-gain",
  "qualification": "takken",
  "title": "自宅の買換えの要件・当年課税・取得価額",
  "description": "旧居と新居の面積・期間・性能等の要件を対応させる。条件の読み方、途中の判断、比較例、入力式の練習と解説を通して学びます。",
  "order": 51,
  "minutes": 95,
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
    "旧居と新居の面積・期間・性能等の要件を対応させる",
    "買換え額の大小に応じた当年の所得を求める",
    "新居へ引き継ぐ取得価額と繰延べ益を照合する"
  ],
  "prerequisite": "「マイホーム売却の特例」と「譲渡所得」で、所得の段階と特例の働きを学びます。",
  "glossary": [
    {
      "term": "買換資産",
      "definition": "特例において旧居の譲渡に対応して取得する新しい居住用財産"
    },
    {
      "term": "課税繰延べ益",
      "definition": "将来の譲渡等へ課税の時期を移した利益"
    },
    {
      "term": "必要経費の按分",
      "definition": "一定の基準の割合で費用を各部分へ配分すること"
    }
  ],
  "keywords": [
    "買換資産",
    "課税繰延べ益",
    "必要経費の按分"
  ],
  "inlineGlossary": [
    { "id": "replacement-asset", "term": "買換資産" },
    { "id": "deferred-gain", "term": "課税繰延べ益" },
    { "id": "cost-apportionment", "term": "必要経費の按分" }
  ]
}
---

## 買換えの特例は、売却益を次の資産へつなぐ

居住用財産の買換えの特例は、要件を満たす買換えについて、旧自宅の譲渡益への課税を将来へ繰り延べる制度です。前の章の3,000万円控除や軽減税率と比較したうえで、この章では適用条件と、買換え額が変わったときの計算まで進みます。繰延べとは課税の時期を後へ移すことであり、新居の取得価額の計算にも旧居の金額が引き継がれます。

買換えの特例を追うときは、旧居と新居を二つの物として描きます。そのうえで、現金の支出と、所得計算のために引き継ぐ記録を分けて確かめます。

<figure class="tk-generated-illustration" id="tk-replacement-gain-original-illustration" data-tk-visual-type="illustration" data-tk-original-image="home-replacement"><img src="/images/takken/home-replacement-1200.webp" srcset="/images/takken/home-replacement-600.webp 600w, /images/takken/home-replacement-1200.webp 1200w" sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1100px) 80vw, 780px" width="1200" height="800" loading="lazy" decoding="async" alt="旧居と新居にそれぞれの鍵・記録・購入書類を添えた図"><figcaption>左が旧居、右が新居の架空例です。家を買うために動く現金と、将来の所得計算へ引き継ぐ記録を区別します。支払った代金と特例上の取得価額の違いは、後の棒グラフで金額を変えて確かめます。</figcaption></figure>

<figure class="tk-subject-illustration" id="tk-replacement-gain-subject-picture" data-tk-visual-type="illustration"><svg class="tk-visual-drawing" viewBox="0 0 420 240" width="420" height="240" role="img" aria-labelledby="tk-replacement-gain-subject-picture-svg-title"><title id="tk-replacement-gain-subject-picture-svg-title">旧居と新居では価格と取得価額が異なる</title><g transform="translate(15 15) scale(0.95)"><path d="M10 66H138V151H10Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 66L74 12L148 66Z" fill="var(--mint)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M25 67L74 31L124 67" fill="none" stroke="var(--teal)" stroke-width="1.5" stroke-linejoin="round"/><rect x="31" y="86" width="28" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M45 86V115M31 100H59" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="88" y="86" width="27" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M101 86V115M88 100H115" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="65" y="115" width="23" height="36" rx="0" fill="var(--mint)" stroke="var(--muted)"/><path d="M0 152H150" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/></g><g transform="translate(235 15) scale(1.05)"><path d="M10 66H138V151H10Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 66L74 12L148 66Z" fill="var(--mint)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M25 67L74 31L124 67" fill="none" stroke="var(--teal)" stroke-width="1.5" stroke-linejoin="round"/><rect x="31" y="86" width="28" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M45 86V115M31 100H59" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="88" y="86" width="27" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M101 86V115M88 100H115" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="65" y="115" width="23" height="36" rx="0" fill="var(--mint)" stroke="var(--muted)"/><path d="M0 152H150" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/></g><path d="M172 92H219M211 85L219 92L211 99" fill="none" stroke="var(--teal)" stroke-width="2" stroke-linejoin="round"/><text x="90" y="215" font-size="21" text-anchor="middle" fill="var(--ink)">旧居の記録</text><text x="320" y="215" font-size="21" text-anchor="middle" fill="var(--ink)">新居へ引継ぎ</text></svg><figcaption>買換えでは、新居に支払った代金と、将来の所得計算に使う取得価額を区別します。旧居の記録を新居へ引き継ぐため、売却益が永久に消えるわけではありません。</figcaption></figure>

特例の対象として新たに取得する自宅を、<a class="lesson-term" data-lesson-term href="#lesson-term-replacement-asset">買換資産</a>といいます。旧居の利益のうち、課税の時期を将来へ移した部分が<a class="lesson-term" data-lesson-term href="#lesson-term-deferred-gain">課税繰延べ益</a>です。税金が永久に免除されるという意味ではなく、新居の取得価額へ旧居の金額を引き継ぐ仕組みと合わせて理解します。

売った額と買った額の大小は、適用の計算を変える条件です。新居へ全額以上を振り向ける場合と、一部を手元に残す場合を分けます。一部が当年の課税対象になる場合は、費用も同じ基準でその部分へ配分します。この配分を<a class="lesson-term" data-lesson-term href="#lesson-term-cost-apportionment">必要経費の按分</a>といい、後の例題で割合を求めるところから計算します。計算の前に、特例の対象となる取引かどうかを先に確認してください。以下は2026年4月1日現在の法令等を基にした、個人の居住用財産に関する学習例です。

## 売る側と買う側の条件を別の列に置く

現行案内の譲渡期限は2027年12月31日です。旧居は国内の居住用財産で、居住期間10年以上、譲渡年1月1日に家屋と敷地の所有期間がともに10年を超えること、売却代金1億円以下などを確認します。親子・夫婦等への売却や、過去の特例利用、他の特例との併用にも除外条件があります。3,000万円控除等と自由に併用する制度ではありません。

買換え資産も国内にあり、家屋の床面積50㎡以上、土地500㎡以下などの条件があります。不動産取得税の住宅の面積要件で学んだ40㎡へ置き換えると、別の特例の条件を混ぜてしまいます。取得時期は譲渡年の前年から翌年までです。入居期限は、譲渡年又は前年に買う場合は譲渡年の翌年12月31日、譲渡年の翌年に買う場合は取得年の翌年12月31日と区別します。

<figure id="tk-replacement-gain-conditions"><figcaption id="tk-replacement-gain-conditions-caption">同じ買換えでも、売却と取得で確認する条件が違う</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-replacement-gain-conditions-caption"><table><thead><tr><th scope="col">資料の部分</th><th scope="col">主要な確認</th><th scope="col">読み落としやすい点</th></tr></thead><tbody><tr><th scope="row">旧居・売却</th><td>居住10年以上、1月1日所有10年超、代金1億円以下等</td><td>居住期間と所有期間を別に数える</td></tr><tr><th scope="row">新居・規模</th><td>家屋50㎡以上、土地500㎡以下等</td><td>取得税の40㎡へ置き換えない</td></tr><tr><th scope="row">新居・時期</th><td>譲渡年前年〜翌年に取得、取得時期別の入居期限</td><td>売却年と取得年を二列にする</td></tr><tr><th scope="row">性能・併用</th><td>省エネ・耐震等、過去利用・他制度の除外</td><td>面積だけで全要件充足としない</td></tr></tbody></table></div></figure>

### 基本例　売却年を起点に取得と入居を並べる

旧居を2026年に売り、新居を2027年に取得する例です。取得は譲渡年の翌年までの範囲にあり、この取得時期の場合の入居期限は2028年12月31日です。同じ2026年売却でも、新居を2025年に買った場合の基本の入居期限は2027年12月31日になります。売却した年と新居を買った年を別々に書くと、どの年末を使うか判断できます。

### 住宅の種類による条件も確認する

未使用の新しい家屋を2024年1月1日以後に居住の用に供する場合は、省エネ基準に関する条件と経過措置を確認します。案内では断熱等性能等級4以上・一次エネルギー消費量等級4以上を満たすか、2023年末以前の建築確認又は2024年6月末以前の建築という経過措置に該当するかを読みます。中古住宅では、取得以前25年以内の建築又は所定の耐震基準等という条件があり、耐火建築物かどうかでも確認の時点が異なります。書類に「新しい」とあるだけで、これらの性能や建築時期を確認したことにはなりません。

2028年以後に居住する未使用家屋については、災害危険区域等の立地に関する別の規定があるため、将来の入居を含む設問ではその適用時期も読みます。この章の計算例では、2026〜2027年に取得・入居するなど、立地に関する将来の追加条件を要しない条件を指定して計算します。

## 買換え額が売却額以上なら、取得価額を引き継ぐ

標準例として、旧居の売却額6,000万円、調整済み取得費2,000万円、譲渡費用200万円、新居の購入額7,000万円とします。適用要件をすべて満たす場合、売却益3,800万円への課税を将来へ繰り延べます。新居の計算上の取得価額は、旧居の取得費と譲渡費用2,200万円に、買換えで追加した差額1,000万円を加え、3,200万円となります。

取得価額が実際の購入額7,000万円より低くなるのは、繰り延べた利益3,800万円が将来の譲渡で計算に現れるためです。7,000－3,200＝3,800万円と照合できます。将来売るときは、土地・建物への配分や建物の減価償却なども必要ですが、今は利益と引継ぎの関係を先に押さえます。

## 買換え額が少ない場合は、当年の課税部分も求める

応用例として、旧居の売却額6,000万円、取得費と譲渡費用の合計2,400万円、新居の購入額4,500万円、適用要件をすべて満たすとします。売却額から買換え額を引いた1,500万円を、この計算での収入金額とします。この収入へ対応する必要経費は2,400×1,500÷6,000＝600万円なので、当年の譲渡所得は1,500－600＝900万円になります。

新居へ引き継ぐ取得価額は2,400×4,500÷6,000＝1,800万円です。当年の課税所得900万円と、将来へ繰り延べた2,700万円を足すと、元の利益6,000－2,400＝3,600万円へ戻ります。手元に残った1,500万円のすべてが利益でもなく、買換えという名称だけで利益全額の課税が消えるわけでもありません。

<figure id="tk-replacement-gain-allocation"><figcaption id="tk-replacement-gain-allocation-caption">売却6,000万円、買換え4,500万円を二つの部分に分ける</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-replacement-gain-allocation-caption"><table><thead><tr><th scope="col">部分</th><th scope="col">収入に対応する額</th><th scope="col">対応する費用</th><th scope="col">利益の行先</th></tr></thead><tbody><tr><th scope="row">手元に残る部分</th><td>1,500万円</td><td>2,400×1,500/6,000＝600万円</td><td>当年900万円</td></tr><tr><th scope="row">買換えへ回る部分</th><td>4,500万円</td><td>2,400×4,500/6,000＝1,800万円</td><td>将来へ2,700万円</td></tr><tr><th scope="row">照合</th><td>6,000万円</td><td>2,400万円</td><td>合計利益3,600万円</td></tr></tbody></table></div></figure>

<section class="guided-lesson" id="guided-tk-replacement-gain" aria-labelledby="guided-tk-replacement-gain-title">
<h3 id="guided-tk-replacement-gain-title">途中で確認　当年の譲渡所得</h3>
<p id="guided-tk-replacement-gain-prompt">売却額8,000万円、取得費と譲渡費用の合計3,200万円、買換え額6,000万円。全要件を満たす簡略例で、当年の譲渡所得を万円で求めます。</p>
<form data-guided-practice data-expected="1200" data-guided-hint="条件と単位を表に戻して、計算の順序を確かめてください。" aria-labelledby="guided-tk-replacement-gain-title" aria-describedby="guided-tk-replacement-gain-prompt" data-lesson-screen-only>
<fieldset hidden><legend>練習の答え</legend><label for="guided-tk-replacement-gain-input">答え（万円）</label><input id="guided-tk-replacement-gain-input" name="answer" class="guided-number" type="text" inputmode="numeric" autocomplete="off" maxlength="20"><div class="guided-buttons"><button class="button primary" type="submit">答えを確かめる</button><button class="button secondary" type="reset">やり直す</button></div></fieldset><p role="status" data-guided-feedback></p>
</form><details><summary>解答と考え方を読む</summary><p data-guided-solution>当年の収入部分は8,000－6,000＝2,000万円。対応費用は3,200×2,000/8,000＝800万円なので、譲渡所得は1,200万円です。</p></details></section>

<section class="tk-visual-lab" id="tk-replacement-gain-visual-lab" data-tk-lab data-tk-lab-family="graph" aria-labelledby="tk-replacement-gain-visual-lab-title"><h3 id="tk-replacement-gain-visual-lab-title">新居の代金を変えて、当年と将来へ分ける</h3><p>旧居の売却額6,000万円、取得費と譲渡費用の合計2,400万円を固定し、買換え特例の全要件を満たすとします。購入代金を変えると、当年の所得と新居の取得価額がどう変わるかを予測してください。</p><fieldset data-tk-lab-controls hidden><legend>買換資産の購入代金</legend><label for="tk-replacement-gain-visual-lab-choice">買換資産の購入代金</label><select id="tk-replacement-gain-visual-lab-choice" name="tk-replacement-gain-visual-lab-choice" data-tk-lab-choice><option value="7000">新居を7,000万円で購入</option><option value="6000">新居を6,000万円で購入</option><option value="4000">新居を4,000万円で購入</option></select></fieldset><div data-tk-lab-state="7000" data-tk-lab-summary="当年所得0万円、新居の取得価額3400万円。"><figure id="tk-replacement-gain-visual-lab-case-0" data-tk-visual-type="graph"><svg class="tk-visual-drawing" viewBox="0 0 420 260" width="420" height="260" role="img" aria-labelledby="tk-replacement-gain-carry-7000-svg-title"><title id="tk-replacement-gain-carry-7000-svg-title">新居の購入代金7,000万円。新居の取得価額3,400万円。当年の譲渡所得0万円</title><text x="18" y="35" font-size="20" text-anchor="start" fill="var(--ink)">新居の購入代金</text><rect x="18" y="47" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="47" width="250.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="67" font-size="20" text-anchor="end" fill="var(--ink)">7,000万円</text><text x="18" y="105" font-size="20" text-anchor="start" fill="var(--ink)">新居の取得価額</text><rect x="18" y="117" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="117" width="121.42857142857144" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="137" font-size="20" text-anchor="end" fill="var(--ink)">3,400万円</text><text x="18" y="175" font-size="20" text-anchor="start" fill="var(--ink)">当年の譲渡所得</text><rect x="18" y="187" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="187" width="0.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="207" font-size="20" text-anchor="end" fill="var(--ink)">0万円</text></svg><dl class="tk-money-parts"><div><dt>特例計算の収入金額</dt><dd>0万円</dd></div><div><dt>当年に配分する費用</dt><dd>0万円</dd></div><div><dt>将来へ繰り延べる益</dt><dd>3600万円</dd></div></dl><figcaption>新居を7,000万円で購入</figcaption></figure><p>購入代金の棒と取得価額の棒は、同じ新居について異なる金額を表します。売却額より少なく買う場合は差額に対応した費用を当年へ配分し、残りを新居の取得価額へ引き継ぎます。</p></div><div data-tk-lab-state="6000" data-tk-lab-summary="当年所得0万円、新居の取得価額2400万円。" hidden><figure id="tk-replacement-gain-visual-lab-case-1" data-tk-visual-type="graph"><svg class="tk-visual-drawing" viewBox="0 0 420 260" width="420" height="260" role="img" aria-labelledby="tk-replacement-gain-carry-6000-svg-title"><title id="tk-replacement-gain-carry-6000-svg-title">新居の購入代金6,000万円。新居の取得価額2,400万円。当年の譲渡所得0万円</title><text x="18" y="35" font-size="20" text-anchor="start" fill="var(--ink)">新居の購入代金</text><rect x="18" y="47" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="47" width="214.2857142857143" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="67" font-size="20" text-anchor="end" fill="var(--ink)">6,000万円</text><text x="18" y="105" font-size="20" text-anchor="start" fill="var(--ink)">新居の取得価額</text><rect x="18" y="117" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="117" width="85.71428571428572" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="137" font-size="20" text-anchor="end" fill="var(--ink)">2,400万円</text><text x="18" y="175" font-size="20" text-anchor="start" fill="var(--ink)">当年の譲渡所得</text><rect x="18" y="187" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="187" width="0.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="207" font-size="20" text-anchor="end" fill="var(--ink)">0万円</text></svg><dl class="tk-money-parts"><div><dt>特例計算の収入金額</dt><dd>0万円</dd></div><div><dt>当年に配分する費用</dt><dd>0万円</dd></div><div><dt>将来へ繰り延べる益</dt><dd>3600万円</dd></div></dl><figcaption>新居を6,000万円で購入</figcaption></figure><p>購入代金の棒と取得価額の棒は、同じ新居について異なる金額を表します。売却額より少なく買う場合は差額に対応した費用を当年へ配分し、残りを新居の取得価額へ引き継ぎます。</p></div><div data-tk-lab-state="4000" data-tk-lab-summary="当年所得1200万円、新居の取得価額1600万円。" hidden><figure id="tk-replacement-gain-visual-lab-case-2" data-tk-visual-type="graph"><svg class="tk-visual-drawing" viewBox="0 0 420 260" width="420" height="260" role="img" aria-labelledby="tk-replacement-gain-carry-4000-svg-title"><title id="tk-replacement-gain-carry-4000-svg-title">新居の購入代金4,000万円。新居の取得価額1,600万円。当年の譲渡所得1,200万円</title><text x="18" y="35" font-size="20" text-anchor="start" fill="var(--ink)">新居の購入代金</text><rect x="18" y="47" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="47" width="142.85714285714286" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="67" font-size="20" text-anchor="end" fill="var(--ink)">4,000万円</text><text x="18" y="105" font-size="20" text-anchor="start" fill="var(--ink)">新居の取得価額</text><rect x="18" y="117" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="117" width="57.14285714285714" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="137" font-size="20" text-anchor="end" fill="var(--ink)">1,600万円</text><text x="18" y="175" font-size="20" text-anchor="start" fill="var(--ink)">当年の譲渡所得</text><rect x="18" y="187" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="187" width="42.85714285714286" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="207" font-size="20" text-anchor="end" fill="var(--ink)">1,200万円</text></svg><dl class="tk-money-parts"><div><dt>特例計算の収入金額</dt><dd>2,000万円</dd></div><div><dt>当年に配分する費用</dt><dd>800万円</dd></div><div><dt>将来へ繰り延べる益</dt><dd>2400万円</dd></div></dl><figcaption>新居を4,000万円で購入</figcaption></figure><p>購入代金の棒と取得価額の棒は、同じ新居について異なる金額を表します。売却額より少なく買う場合は差額に対応した費用を当年へ配分し、残りを新居の取得価額へ引き継ぎます。</p></div><p data-tk-lab-status role="status" aria-live="polite"></p><details class="tk-lab-static"><summary>各条件の計算と理由をまとめて読む</summary><dl><dt>新居を7,000万円で購入</dt><dd>旧居の売却6,000万円、減価償却等を調整した取得費と譲渡費用の合計2,400万円、買換え特例の全要件を満たす条件です。新居の代金は7,000万円。買換え額が売却額以上のため、この特例による当年の課税対象収入は0万円です。配分する費用は2,400×0÷6,000＝0万円なので、当年の所得は0万円です。新居の取得価額は2,400×6,000÷6,000＋追加支出1,000＝3400万円。購入代金との差3600万円が繰延べ益に対応します。</dd><dt>新居を6,000万円で購入</dt><dd>旧居の売却6,000万円、減価償却等を調整した取得費と譲渡費用の合計2,400万円、買換え特例の全要件を満たす条件です。新居の代金は6,000万円。買換え額が売却額以上のため、この特例による当年の課税対象収入は0万円です。配分する費用は2,400×0÷6,000＝0万円なので、当年の所得は0万円です。新居の取得価額は2,400×6,000÷6,000＋追加支出0＝2400万円。購入代金との差3600万円が繰延べ益に対応します。</dd><dt>新居を4,000万円で購入</dt><dd>旧居の売却6,000万円、減価償却等を調整した取得費と譲渡費用の合計2,400万円、買換え特例の全要件を満たす条件です。新居の代金は4,000万円。当年の収入は差額2,000万円、配分する費用は2,400×2,000÷6,000＝800万円なので、当年の所得は1200万円です。新居の取得価額は2,400×4,000÷6,000＋追加支出0＝1600万円。購入代金との差2400万円が繰延べ益に対応します。</dd></dl></details><p class="tk-lab-note">図の条件変更は理解のための練習です。この操作は学習記録の得点には含めません。</p></section>

## 自分で解く　面積の条件だけ変えて比較する

旧居の所有・居住期間、相手方、価格、取得時期などはすべて要件を満たすとします。新居Aは家屋52㎡・土地480㎡、Bは家屋48㎡・土地480㎡、Cは家屋52㎡・土地520㎡です。この買換えの面積条件を満たすものを選び、不動産取得税の40㎡基準を使えない理由も説明してください。

<details><summary>解答と理由を読む</summary><p>Aが家屋50㎡以上・土地500㎡以下をともに満たします。Bは家屋、Cは土地の条件を満たしません。所得税の買換えの特例と、不動産取得税の住宅の価格控除では法律上の制度が違います。別の特例で使った面積の数字を移さず、どの税のどの制度かを最初に確定してください。</p></details>

## この章のまとめ

旧居と新居の適用条件を判定し、売却額と買換え額の大小から計算の道筋を選びます。当年の課税部分と将来へ繰り延べる部分を照合し、新居の取得価額がどう決まったかまで説明できるようにします。次の章では、利益ではなく損失が生じた場合の別制度を学びます。

出典は国税庁[買換えの要件](https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3355.htm)、[買換え額が少ない場合](https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3358.htm)、[取得価額の引継ぎ](https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3362.htm)。いずれも2026年4月1日現在法令等、確認日2026年11月21日。土地建物の配分・減価償却・申告書の作成を含む個別申告の実務は、設問で指定した簡略計算と区別します。
