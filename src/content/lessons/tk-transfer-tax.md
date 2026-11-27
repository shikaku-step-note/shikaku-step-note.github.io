---
{
  "stableId": "tk-transfer-tax",
  "qualification": "takken",
  "title": "譲渡所得・所有期間・住宅の特例",
  "description": "土地建物の譲渡所得を取得費・譲渡費用から計算。1月1日の長期短期判定、相続の引継ぎ、概算取得費、復興特別所得税まで途中式と入力練習で解説します。",
  "order": 49,
  "minutes": 85,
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
    "譲渡所得を段階的に計算する",
    "1月1日現在の所有期間を判定する",
    "特別控除の適用条件を読む"
  ],
  "prerequisite": "前のレッスン「不動産の取得・保有・契約にかかる税」を学んでから進むことをおすすめします。",
  "glossary": [
    {
      "term": "取得費",
      "definition": "譲渡所得計算で取得代金等を基に求める控除額"
    },
    {
      "term": "譲渡費用",
      "definition": "売るために直接かかった費用"
    },
    {
      "term": "長期譲渡所得",
      "definition": "譲渡した年の1月1日で所有期間が5年を超える土地建物の譲渡所得"
    }
  ],
  "keywords": [
    "取得費",
    "譲渡費用",
    "長期譲渡所得"
  ],
  "inlineGlossary": [
    {
      "id": "tk-8ccb1ff447",
      "term": "長期譲渡所得"
    },
    {
      "id": "tk-d77b2df75b",
      "term": "譲渡費用"
    },
    {
      "id": "tk-9475cb429e",
      "term": "取得費"
    }
  ]
}
---

## 売却代金と、課税される利益は違います

土地や建物の売却に対する税金は、売却で生じた所得を計算し、その所得へ税率を掛けて求めます。所得とは収入そのものではなく、収入から法令に従った費用を差し引いた金額です。この章では費用の分類から計算を組み立て、所有期間を判定する日、相続による取得時期の引継ぎ、各税の基礎を順に確かめます。

利益の計算では、家を売ったときの入金と、過去や今回の費用の記録を別々に集めます。図の資料を、以下の「取得費」「譲渡費用」の説明に対応させます。

<figure class="tk-subject-illustration" id="tk-transfer-tax-subject-picture" data-tk-visual-type="illustration"><svg class="tk-visual-drawing" viewBox="0 0 420 240" width="420" height="240" role="img" aria-labelledby="tk-transfer-tax-subject-picture-svg-title"><title id="tk-transfer-tax-subject-picture-svg-title">売った家と代金の使途、過去の費用の記録</title><g transform="translate(10 40) scale(0.9)"><path d="M10 66H138V151H10Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 66L74 12L148 66Z" fill="var(--mint)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M25 67L74 31L124 67" fill="none" stroke="var(--teal)" stroke-width="1.5" stroke-linejoin="round"/><rect x="31" y="86" width="28" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M45 86V115M31 100H59" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="88" y="86" width="27" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M101 86V115M88 100H115" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="65" y="115" width="23" height="36" rx="0" fill="var(--mint)" stroke="var(--muted)"/><path d="M0 152H150" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/></g><path d="M190 20H310V175H190Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M202 55H298" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><text x="250" y="45" font-size="20" text-anchor="middle" fill="var(--ink)">取得の記録</text><path d="M204 77H296" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M204 102H296" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M204 127H296" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M282 70H402V225H282Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M294 105H390" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><text x="342" y="95" font-size="20" text-anchor="middle" fill="var(--ink)">売却費用</text><path d="M296 127H388" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M296 152H388" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M296 177H388" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><text x="10" y="230" font-size="21" text-anchor="start" fill="var(--ink)">売却代金と利益を区別する</text></svg><figcaption>売却時の入金は、そのまま利益ではありません。過去に取得した費用の資料と、今回の売却に直接かかった費用の資料をそろえて、差し引く額を確定します。</figcaption></figure>

個人が土地や建物を売ったときの譲渡所得は、原則として売却収入から<a class="lesson-term" data-lesson-term href="#lesson-term-tk-9475cb429e">取得費</a>と<a class="lesson-term" data-lesson-term href="#lesson-term-tk-d77b2df75b">譲渡費用</a>を差し引いて計算します。さらに適用できる特別控除があれば差し引き、課税譲渡所得を求めます。3,000万円で売れたので3,000万円すべてが利益、という計算ではありません。

このレッスンは、国税庁の2026年4月1日現在の案内を参照し、個人の土地建物の譲渡所得の基本を扱います。法人の売却や、事業の棚卸資産の取引を、すべて同じ計算へ当てはめないでください。税額の端数処理は、実際の申告で法定の方法を確認します。

## 取得費と譲渡費用を分けて集計します

取得費には、購入代金や購入時の手数料等が関係します。建物では、所有期間中の減価償却費相当額を控除する扱いがあるため、昔払った建物価格をそのまま全額使うとは限りません。土地と建物を分けて記録する必要があります。

譲渡費用は、売るために直接かかった仲介手数料、売買契約書の印紙代、売却のための一定の取壊し費用などです。保有中の固定資産税や通常の維持管理費を、無条件にすべて譲渡費用へ入れないでください。取得・保有・売却のどの費用かを確認します。

売却収入4,000万円、調整済みの取得費2,500万円、譲渡費用200万円、特別控除なしという独自例なら、4,000－2,500－200＝1,300万円が課税譲渡所得です。問題に「調整済み」とあるので、さらに建物の減価償却相当額を二重に差し引くことはしません。

取得費が分からない場合などには、概算取得費として収入金額の5％を使う扱いがあります。ただし、5％を税率と取り違えたり、利益へ5％を掛けると考えたりしないでください。取得費を求めるための割合です。資料が残る場合は、実際の取得費との関係も確認します。

## 長期か短期かは、売った年の1月1日で判定します

土地建物の譲渡所得では、譲渡した年の1月1日現在の所有期間が5年を超えるかどうかで、長期と短期を分けます。売却日までに5年たったという日常的な数え方だけでは、判定を誤る場合があります。

2021年7月に取得し、2026年10月に売った例を考えます。売却日には5年を超えていても、2026年1月1日現在では5年を超えていません。この基本例では短期として検討します。2027年中の売却なら、2027年1月1日で5年を超えているため、長期の判定へ変わります。

| 取得 | 譲渡 | 判定日 | 基本判定 |
| --- | --- | --- | --- |
| 2021年7月 | 2026年10月 | 2026年1月1日 | 5年以下で短期 |
| 2021年7月 | 2027年10月 | 2027年1月1日 | 5年超で長期 |

相続や贈与による取得では、取得時期や取得費を引き継ぐ規定が問題になります。相続登記をした日が、常に所有期間の最初の日となるわけではありません。どの取得原因で、誰の期間等を引き継ぐかを確認してください。

## 税率は、所得税と住民税を分けます

通常の<a class="lesson-term" data-lesson-term href="#lesson-term-tk-8ccb1ff447">長期譲渡所得</a>では、所得税15％、住民税5％が基本です。短期では所得税30％、住民税9％です。これに復興特別所得税の扱いが加わるため、単に20％又は39％だけで実際の合計税額が常に完結するとはしません。

計算の仕組みを確かめるため、課税長期譲渡所得1,000万円、特例なし、所得税本体と住民税だけを求めると指定された例では、所得税150万円、住民税50万円で合計200万円です。復興特別所得税も求める条件なら、所得税本体へ2.1％を掛けた3万1,500円を別に加えます。

長期譲渡の基本的な合計割合は、復興特別所得税を含めると20.315％となります。ただし、居住用の軽減税率等がある場合や端数処理は別です。問題の条件がどの税を含めるかを読み、選択肢の数字に合わせて勝手に税を省略しないでください。

## マイホームの3,000万円控除は、利益から差し引きます

一定の居住用財産を譲渡した場合、所有期間の長短にかかわらず最高3,000万円の特別控除が使える制度があります。これは税金そのものを3,000万円値引きする制度ではなく、課税譲渡所得の計算で控除する制度です。

譲渡所得が3,800万円で、要件をすべて満たす場合なら、3,800－3,000＝800万円を基に次の計算をします。利益が2,000万円なら、控除で残額がゼロとなる場合がありますが、使い残した1,000万円を必ず現金でもらえるという制度ではありません。

親族等への売却、住まなくなった後の売却時期、過去の適用、他の特例との併用、申告手続など、適用条件があります。住所を形式的に移しただけで当然に居住用財産になると考えないでください。税率の軽減や買換え特例は、3,000万円控除とは別に要件と併用関係を確認します。


## 同じ利益でも、売却年で判定が変わる例を解きます

2021年7月取得の土地を2026年に売る例と、2027年に売る例を、同じ課税譲渡所得で比較します。売却日ではなく各年の1月1日に5年を超えるかを確認するため、売却年が一つ進むと長期・短期の判定が変わります。税率を選んでから都合のよい日を探すのでなく、取得と判定日の順で記入します。

利益が3,800万円で3,000万円控除の要件を満たす例なら、税率を掛ける前の残額は800万円です。売却代金が3,800万円であるだけなら、同じ計算へ進めません。取得費と譲渡費用をまだ引いていない可能性があるからです。「収入」「譲渡所得」「課税譲渡所得」という段階を、金額の横へ書いてください。

住宅の特例を使う問題では、過去の適用や相手方との関係等の条件が結論を変える場合があります。自分が住んだことだけを唯一の条件としません。特例の要件が設問で全て満たされると明示された計算例と、要件の判断そのものを問う事例を区別することが、誤った税額の断定を防ぎます。

## 税の学習は、基準日と実際の取引日を分けます

受験教材では、試験で基準となる法令時点に合わせて解答します。一方、実際の売却では、売った年の法令、経過措置、所有履歴、控除条件等の確認が必要です。教材を読んだことを根拠に、自分の税額が必ず同じになるとは考えません。

復習では、収入、取得費、譲渡費用、特別控除、所有期間、税率の順に一枚へまとめます。費用の金額だけを変えた計算と、売却年だけを変えた計算を比べ、どの条件が所得額を変え、どの条件が税率を変えるかを説明してください。

## 収入から税額まで、数字の段階を追う

所得は、受け取った金額から、その所得を得るための費用等を差し引いて求めます。土地建物を売った場合は、売却収入、取得費、譲渡費用を使って譲渡所得を計算します。特別控除を適用できる場合は、その後に差し引いて課税譲渡所得を求めます。税率を選ぶのは、ここまでの金額と所有期間を確認してからです。

取得費には、購入時の代金等だけでなく、その後の改良費等が含まれる場合があります。建物では使った期間に対応する減価償却費相当額を差し引きます。土地は使用で価値が減る資産として同じ減価償却を行いません。取得費が「調整済み」と示された問題なら、建物の購入額へ戻ってもう一度控除すると二重計算になります。

<figure id="tk-transfer-tax-stages"><figcaption id="tk-transfer-tax-stages-caption">金額の横に段階の名前を書いて確認する</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-transfer-tax-stages-caption"><table><thead><tr><th scope="col">段階</th><th scope="col">計算・確認</th><th scope="col">この例の値</th></tr></thead><tbody><tr><th scope="row">売却収入</th><td>受け取る対価</td><td>4,600万円</td></tr><tr><th scope="row">取得費</th><td>取得の費用を調整</td><td>2,800万円</td></tr><tr><th scope="row">譲渡費用</th><td>売るために直接要した費用</td><td>180万円</td></tr><tr><th scope="row">譲渡所得</th><td>収入−取得費−譲渡費用</td><td>1,620万円</td></tr><tr><th scope="row">課税譲渡所得</th><td>適用できる特別控除を引く</td><td>控除なしなら1,620万円</td></tr></tbody></table></div></figure>

<section class="tk-visual-lab" id="tk-transfer-tax-visual-lab" data-tk-lab data-tk-lab-family="artifact" aria-labelledby="tk-transfer-tax-visual-lab-title"><h3 id="tk-transfer-tax-visual-lab-title">資料の違いを、所得の計算メモへ反映する</h3><p>売却代金5,000万円と譲渡費用200万円を固定し、取得費を確認できる場合、不明な場合、住宅の特別控除も使える場合を比べます。まず、変えるべき欄を予測してください。</p><fieldset data-tk-lab-controls hidden><legend>取得費の資料・特例の条件</legend><label for="tk-transfer-tax-visual-lab-choice">取得費の資料・特例の条件</label><select id="tk-transfer-tax-visual-lab-choice" name="tk-transfer-tax-visual-lab-choice" data-tk-lab-choice><option value="known">取得費の資料がある</option><option value="unknown">取得費が分からない</option><option value="home">3,000万円控除の要件も満たす</option></select></fieldset><div data-tk-lab-state="known" data-tk-lab-summary="控除前の所得1,600万円、控除後の所得1,600万円。"><figure id="tk-transfer-tax-visual-lab-case-0" data-tk-visual-type="artifact"><div class="tk-tax-sheet"><h4>譲渡所得の計算メモ（独自の学習用）</h4><dl class="tk-money-parts"><div><dt>売却代金</dt><dd>5,000万円</dd></div><div><dt>取得費</dt><dd>3,200万円</dd></div><div><dt>譲渡費用</dt><dd>200万円</dd></div><div><dt>控除前の所得</dt><dd>1,600万円</dd></div><div><dt>適用する特別控除</dt><dd>0万円</dd></div><div><dt>控除後の所得</dt><dd>1,600万円</dd></div></dl></div><svg class="tk-visual-drawing" viewBox="0 0 420 260" width="420" height="260" role="img" aria-labelledby="tk-transfer-tax-memo-known-svg-title"><title id="tk-transfer-tax-memo-known-svg-title">取得費3,200万円。譲渡費用200万円。控除前の所得1,600万円</title><text x="18" y="35" font-size="20" text-anchor="start" fill="var(--ink)">取得費</text><rect x="18" y="47" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="47" width="160.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="67" font-size="20" text-anchor="end" fill="var(--ink)">3,200万円</text><text x="18" y="105" font-size="20" text-anchor="start" fill="var(--ink)">譲渡費用</text><rect x="18" y="117" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="117" width="10.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="137" font-size="20" text-anchor="end" fill="var(--ink)">200万円</text><text x="18" y="175" font-size="20" text-anchor="start" fill="var(--ink)">控除前の所得</text><rect x="18" y="187" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="187" width="80.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="207" font-size="20" text-anchor="end" fill="var(--ink)">1,600万円</text></svg><figcaption>取得費の資料がある</figcaption></figure><p>計算メモのどの欄が変わったかを確認します。取得費の扱いを変える条件と、特別控除を使える条件は別です。図は所得を求める段階を示しており、税額や売却後の手取り額ではありません。</p></div><div data-tk-lab-state="unknown" data-tk-lab-summary="控除前の所得4,550万円、控除後の所得4,550万円。" hidden><figure id="tk-transfer-tax-visual-lab-case-1" data-tk-visual-type="artifact"><div class="tk-tax-sheet"><h4>譲渡所得の計算メモ（独自の学習用）</h4><dl class="tk-money-parts"><div><dt>売却代金</dt><dd>5,000万円</dd></div><div><dt>取得費</dt><dd>250万円（5％）</dd></div><div><dt>譲渡費用</dt><dd>200万円</dd></div><div><dt>控除前の所得</dt><dd>4,550万円</dd></div><div><dt>適用する特別控除</dt><dd>0万円</dd></div><div><dt>控除後の所得</dt><dd>4,550万円</dd></div></dl></div><svg class="tk-visual-drawing" viewBox="0 0 420 260" width="420" height="260" role="img" aria-labelledby="tk-transfer-tax-memo-unknown-svg-title"><title id="tk-transfer-tax-memo-unknown-svg-title">取得費250万円。譲渡費用200万円。控除前の所得4,550万円</title><text x="18" y="35" font-size="20" text-anchor="start" fill="var(--ink)">取得費</text><rect x="18" y="47" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="47" width="12.5" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="67" font-size="20" text-anchor="end" fill="var(--ink)">250万円</text><text x="18" y="105" font-size="20" text-anchor="start" fill="var(--ink)">譲渡費用</text><rect x="18" y="117" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="117" width="10.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="137" font-size="20" text-anchor="end" fill="var(--ink)">200万円</text><text x="18" y="175" font-size="20" text-anchor="start" fill="var(--ink)">控除前の所得</text><rect x="18" y="187" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="187" width="227.5" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="207" font-size="20" text-anchor="end" fill="var(--ink)">4,550万円</text></svg><figcaption>取得費が分からない</figcaption></figure><p>計算メモのどの欄が変わったかを確認します。取得費の扱いを変える条件と、特別控除を使える条件は別です。図は所得を求める段階を示しており、税額や売却後の手取り額ではありません。</p></div><div data-tk-lab-state="home" data-tk-lab-summary="控除前の所得1,600万円、控除後の所得0万円。" hidden><figure id="tk-transfer-tax-visual-lab-case-2" data-tk-visual-type="artifact"><div class="tk-tax-sheet"><h4>譲渡所得の計算メモ（独自の学習用）</h4><dl class="tk-money-parts"><div><dt>売却代金</dt><dd>5,000万円</dd></div><div><dt>取得費</dt><dd>3,200万円</dd></div><div><dt>譲渡費用</dt><dd>200万円</dd></div><div><dt>控除前の所得</dt><dd>1,600万円</dd></div><div><dt>適用する特別控除</dt><dd>1,600万円</dd></div><div><dt>控除後の所得</dt><dd>0万円</dd></div></dl></div><svg class="tk-visual-drawing" viewBox="0 0 420 260" width="420" height="260" role="img" aria-labelledby="tk-transfer-tax-memo-home-svg-title"><title id="tk-transfer-tax-memo-home-svg-title">取得費3,200万円。譲渡費用200万円。控除前の所得1,600万円</title><text x="18" y="35" font-size="20" text-anchor="start" fill="var(--ink)">取得費</text><rect x="18" y="47" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="47" width="160.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="67" font-size="20" text-anchor="end" fill="var(--ink)">3,200万円</text><text x="18" y="105" font-size="20" text-anchor="start" fill="var(--ink)">譲渡費用</text><rect x="18" y="117" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="117" width="10.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="137" font-size="20" text-anchor="end" fill="var(--ink)">200万円</text><text x="18" y="175" font-size="20" text-anchor="start" fill="var(--ink)">控除前の所得</text><rect x="18" y="187" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="187" width="80.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="207" font-size="20" text-anchor="end" fill="var(--ink)">1,600万円</text></svg><figcaption>3,000万円控除の要件も満たす</figcaption></figure><p>計算メモのどの欄が変わったかを確認します。取得費の扱いを変える条件と、特別控除を使える条件は別です。図は所得を求める段階を示しており、税額や売却後の手取り額ではありません。</p></div><p data-tk-lab-status role="status" aria-live="polite"></p><details class="tk-lab-static"><summary>各条件の計算と理由をまとめて読む</summary><dl><dt>取得費の資料がある</dt><dd>売却代金5,000万円、譲渡費用200万円、取得費3,200万円なので、控除前の所得は5,000－3,200－200＝1,600万円です。取得費は減価償却等を調整済みの額です。この条件では特別控除を適用しないものとします。</dd><dt>取得費が分からない</dt><dd>売却代金5,000万円、譲渡費用200万円、取得費250万円なので、控除前の所得は5,000－250－200＝4,550万円です。取得費が不明なため、この例では売却代金の5％である250万円を使います。この条件では特別控除を適用しないものとします。</dd><dt>3,000万円控除の要件も満たす</dt><dd>売却代金5,000万円、譲渡費用200万円、取得費3,200万円なので、控除前の所得は5,000－3,200－200＝1,600万円です。取得費は減価償却等を調整済みの額です。住宅の特別控除の全要件を満たす指定なので、所得1,600万円を限度に控除し、控除後は0円です。</dd></dl></details><p class="tk-lab-note">図の条件変更は理解のための練習です。この操作は学習記録の得点には含めません。</p></section>

### 基本例　費用を分類してから引く

土地の売却代金4,600万円、取得費2,800万円、売るための仲介手数料等180万円、通常の保有中の固定資産税20万円という資料です。取得費と譲渡費用の条件を満たす金額を使うと、4,600－2,800－180＝1,620万円が譲渡所得です。保有中の固定資産税20万円は、この例では売るために直接要した譲渡費用へ入れません。現金が出ていったという共通点だけでは費用の分類は決まらず、その支出が何のために必要だったかを読みます。

### 標準例　5年の判定日と相続の引継ぎ

父が2017年7月に取得した土地を、子が2024年に相続し2026年に売却した例です。取得費と取得時期の引継ぎを使う基本条件なら、期間は子の相続登記日から数え直しません。2026年1月1日から父の取得日まで戻るので、5年を超える長期として扱います。父の取得が2021年7月だった場合は同じ2026年売却でも5年以下となり、短期へ変わります。相続があったことと、長期に達したことは、それぞれ別に確認する必要があります。

<figure id="tk-transfer-tax-date-comparison"><figcaption id="tk-transfer-tax-date-comparison-caption">同じ2026年の売却を、取得時期だけ変えて比べる</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-transfer-tax-date-comparison-caption"><table><thead><tr><th scope="col">引き継ぐ取得日</th><th scope="col">判定日</th><th scope="col">判定の理由</th></tr></thead><tbody><tr><th scope="row">2017年7月</th><td>2026年1月1日</td><td>5年を超えるので長期</td></tr><tr><th scope="row">2021年7月</th><td>2026年1月1日</td><td>5年以下なので短期</td></tr><tr><th scope="row">2021年7月・2027年売却へ変更</th><td>2027年1月1日</td><td>初めて5年を超える年に変わる</td></tr></tbody></table></div></figure>

### 応用例　復興特別所得税を最後に重ねる

通常の長期譲渡で課税譲渡所得800万円、軽減税率などの特例なしという条件です。所得税本体は800×15％＝120万円、住民税は800×5％＝40万円。復興特別所得税は、所得税本体120万円の2.1％なので2万5,200円です。合計は162万5,200円となり、800万円×20.315％でも確かめられます。2.1％を800万円へ直接掛けると16万8,000円となり、税の基礎を取り違えています。

同じ800万円が通常の短期の課税所得なら、所得税30％、住民税9％で計算し、所得税の2.1％を追加します。合計割合は39.63％です。長期か短期かの判断を一度誤ると、後の掛け算が正しくても税額が大きく変わります。

<section class="guided-lesson" id="guided-tk-transfer-tax" aria-labelledby="guided-tk-transfer-tax-title">
<h3 id="guided-tk-transfer-tax-title">途中で確認　特別控除の前の利益</h3>
<p id="guided-tk-transfer-tax-prompt">売却収入5,200万円、調整済み取得費3,100万円、譲渡費用240万円。特別控除を引く前の譲渡所得を、万円で求めます。</p>
<form data-guided-practice data-expected="1860" data-guided-hint="条件と単位を表に戻して、計算の順序を確かめてください。" aria-labelledby="guided-tk-transfer-tax-title" aria-describedby="guided-tk-transfer-tax-prompt" data-lesson-screen-only>
<fieldset hidden><legend>練習の答え</legend><label for="guided-tk-transfer-tax-input">答え（万円）</label><input id="guided-tk-transfer-tax-input" name="answer" class="guided-number" type="text" inputmode="numeric" autocomplete="off" maxlength="20"><div class="guided-buttons"><button class="button primary" type="submit">答えを確かめる</button><button class="button secondary" type="reset">やり直す</button></div></fieldset><p role="status" data-guided-feedback></p>
</form><details><summary>解答と考え方を読む</summary><p data-guided-solution>5,200－3,100－240＝1,860万円です。既に調整済みの取得費を再調整せず、譲渡所得の段階で答えます。特別控除の適用と税率は、この後に確かめます。</p></details></section>

## 自分で解く　概算取得費の意味を説明する

売却収入3,600万円、取得費が不明で概算取得費を使う条件、譲渡費用120万円、特別控除なしの場合、譲渡所得を求めてください。5％が何を求める割合かも説明します。

<details><summary>解答と途中式を読む</summary><p>概算取得費は3,600×5％＝180万円です。譲渡所得は3,600－180－120＝3,300万円。5％は取得費を推計する割合であり、税額を求める税率ではありません。実際の取得費が判明し、これを使う条件なら、取得費の判断を変えて再計算します。この後、所有期間と使える特例を調べて課税所得・税額へ進みます。</p></details>

## 復習するときの順序

まず、支出を取得費、売るための費用、保有費用に分類します。次に、引継ぎがあるかを含めて取得日と譲渡年1月1日を確定し、特別控除と税率を選びます。設問が復興特別所得税を含むか、省略すると指定しているかも読み取ってください。住宅の特例の適用可否と併用関係は、続く「マイホーム売却の特例を選ぶ」で詳しく扱います。

出典は国税庁[譲渡所得の計算](https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3202.htm)、[長期の税額](https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3208.htm)、[短期の税額](https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3211.htm)。2026年4月1日現在の制度を2026年11月21日に確認しています。
