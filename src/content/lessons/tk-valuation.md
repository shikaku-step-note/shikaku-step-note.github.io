---
{
  "stableId": "tk-valuation",
  "qualification": "takken",
  "title": "地価公示・鑑定評価と価格の計算",
  "description": "地価公示の価格時点と鑑定評価の三手法を解説。事情補正の向き、純収益と利回り、DCFの受取時期を、計算過程の表と入力式練習で確かめます。",
  "order": 53,
  "minutes": 90,
  "sample": false,
  "archived": false,
  "updated": "2026-11-21",
  "unit": 6,
  "syllabus": [
    6
  ],
  "scopeLabel": "2026年度・2026年4月1日施行法令を参照／独自教材",
  "subject": "6",
  "objectives": [
    "公示価格と取引価格を分ける",
    "三つの鑑定評価手法を説明する",
    "収益還元の単純例を計算する"
  ],
  "prerequisite": "前のレッスン「譲渡所得・所有期間・住宅の特例」を学んでから進むことをおすすめします。",
  "glossary": [
    {
      "term": "正常価格",
      "definition": "自由な取引で通常成立すると認められる価格"
    },
    {
      "term": "取引事例比較法",
      "definition": "類似する取引事例の補正等で価格を求める手法"
    },
    {
      "term": "収益還元法",
      "definition": "将来の純収益等から対象不動産の価格を求める手法"
    }
  ],
  "keywords": [
    "正常価格",
    "取引事例比較法",
    "収益還元法"
  ],
  "inlineGlossary": [
    {
      "id": "tk-0e8c170c7e",
      "term": "取引事例比較法"
    },
    {
      "id": "tk-a2ef5bdd3c",
      "term": "収益還元法"
    }
  ]
}
---

## 公示価格と、実際の売買価格を区別します

鑑定評価は、不動産の経済的な価値を判断して価格等で示すことです。不動産は所在地、使える範囲、建物の状態などが一件ずつ異なるため、単価を一つ覚えるだけでは価格を説明できません。この章では、公示された価格の役割を確認した後、再調達の費用、似た取引、将来の収益という三つの根拠から、価格へ至る道筋を学びます。

地価公示は、標準地について正常な価格を公示し、一般の土地取引等に指標を与える制度です。原則として毎年1月1日時点の価格を、土地鑑定委員会が判定します。近くの標準地の公示価格が、そのまま自分の土地の売買代金として法的に固定されるわけではありません。

標準地について、2人以上の不動産鑑定士の鑑定評価を求め、その結果を審査・調整して価格を判定します。地価公示の価格時点、調査の手続、公表時期は違う概念です。公表された月を、土地価格の評価時点へ置き換えないでください。

## 土地上に建物があっても、更地としての価格を考えます

公示する正常な価格は、土地について自由な取引が行われるとした場合に通常成立すると認められる価格です。建物や土地利用を制限する権利がある場合には、それらがないものとした土地の価格を考える規定があります。建物と土地をまとめた販売広告の価格とは対象が違います。

公示価格が1平方メートル当たり20万円、面積100平方メートルの標準地なら、単純な面積換算では2,000万円です。ただし、別の敷地を評価するときに、形状、接道、利用可能性などを一切補正せず20万円を掛けるだけで適正価格が得られるとは限りません。

| 価格等 | 主な目的・特徴 | 同じものとしない対象 |
| --- | --- | --- |
| 公示価格 | 標準地の正常な価格、取引の指標等 | 個別契約の成約価格 |
| 基準地の標準価格 | 都道府県地価調査、原則7月1日時点 | 地価公示の1月1日時点 |
| 相続税路線価 | 相続税等の評価 | 売買価格を保証する数値 |
| 固定資産税評価額 | 固定資産税等の評価 | 取得代金そのもの |

公示価格、基準地価、相続税路線価、固定資産税評価額は、対象、目的、基準時点、評価方法に違いがあります。公示価格の一定割合で必ず全ての土地の取引価格が決まるという万能の換算式は使いません。



### 単価を、土地全体の金額へ戻してみる

<figure id="tk-valuation-subject-drawing" data-tk-visual-type="spatial"><svg class="tk-visual-drawing" viewBox="0 0 400 240" width="400" height="240" role="img" aria-label="十メートル四方の土地百平方メートルに、学習用の単価二十万円毎平方メートルを掛けて全体額を求める図"><rect x="36" y="38" width="150" height="150" rx="0" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6"/><line x1="51" y1="38" x2="51" y2="188" stroke="var(--line)" stroke-width="1.6"/><line x1="36" y1="53" x2="186" y2="53" stroke="var(--line)" stroke-width="1.6"/><line x1="66" y1="38" x2="66" y2="188" stroke="var(--line)" stroke-width="1.6"/><line x1="36" y1="68" x2="186" y2="68" stroke="var(--line)" stroke-width="1.6"/><line x1="81" y1="38" x2="81" y2="188" stroke="var(--line)" stroke-width="1.6"/><line x1="36" y1="83" x2="186" y2="83" stroke="var(--line)" stroke-width="1.6"/><line x1="96" y1="38" x2="96" y2="188" stroke="var(--line)" stroke-width="1.6"/><line x1="36" y1="98" x2="186" y2="98" stroke="var(--line)" stroke-width="1.6"/><line x1="111" y1="38" x2="111" y2="188" stroke="var(--line)" stroke-width="1.6"/><line x1="36" y1="113" x2="186" y2="113" stroke="var(--line)" stroke-width="1.6"/><line x1="126" y1="38" x2="126" y2="188" stroke="var(--line)" stroke-width="1.6"/><line x1="36" y1="128" x2="186" y2="128" stroke="var(--line)" stroke-width="1.6"/><line x1="141" y1="38" x2="141" y2="188" stroke="var(--line)" stroke-width="1.6"/><line x1="36" y1="143" x2="186" y2="143" stroke="var(--line)" stroke-width="1.6"/><line x1="156" y1="38" x2="156" y2="188" stroke="var(--line)" stroke-width="1.6"/><line x1="36" y1="158" x2="186" y2="158" stroke="var(--line)" stroke-width="1.6"/><line x1="171" y1="38" x2="171" y2="188" stroke="var(--line)" stroke-width="1.6"/><line x1="36" y1="173" x2="186" y2="173" stroke="var(--line)" stroke-width="1.6"/><text x="111" y="26" text-anchor="middle" font-size="18" fill="var(--ink)">10m</text><text x="16" y="118" text-anchor="middle" font-size="15" fill="var(--ink)">10m</text><text x="111" y="215" text-anchor="middle" font-size="21" fill="var(--ink)">100㎡</text><text x="292" y="71" text-anchor="middle" font-size="21" fill="var(--ink)">20万円／㎡</text><line x1="207" y1="105" x2="369" y2="105" stroke="var(--teal)" stroke-width="1.6"/><path d="M362.0 108.8 L369 105 L362.0 101.2" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-linejoin="round"/><text x="292" y="153" text-anchor="middle" font-size="23" fill="var(--ink)">2,000万円</text><text x="292" y="183" text-anchor="middle" font-size="18" fill="var(--ink)">全体の価格</text></svg><figcaption>10m×10mの土地は100㎡です。単価20万円／㎡という架空の標準地なら、単純な面積換算は20×100＝2,000万円になります。現実の別の土地へ無補正で当てはめる例ではありません。</figcaption></figure>

## 鑑定評価の三方式は、見る根拠が違います

原価法は、再調達原価を求め、減価修正をして価格を求める手法です。<a class="lesson-term" data-lesson-term href="#lesson-term-tk-0e8c170c7e">取引事例比較法</a>は、類似する取引事例について事情補正、時点修正、地域・個別要因の比較等を行います。<a class="lesson-term" data-lesson-term href="#lesson-term-tk-a2ef5bdd3c">収益還元法</a>は、不動産が将来生み出す純収益等から価格を求めます。

同じ建物でも、建て直す費用、近隣の売買実績、賃料から得る利益という三つの見方ができます。どの対象へどの手法が適しているかを考え、複数の試算価格を調整します。三つの数字を無条件に単純平均する制度ではありません。

原価法の単純例として、再調達原価3,000万円、減価修正額600万円、他の調整なしなら、積算価格は2,400万円です。取得時の支払額をそのまま再調達原価とするわけではなく、価格時点における再調達の費用という意味を確認します。

## 取引事例は、事情と時点をそろえます

例えば、近隣で売れた土地の価格が1平方メートル当たり18万円だったとしても、急いで売った特別な事情があれば、そのまま対象地の標準的な価格へ使うことは適切でない場合があります。取引の事情を補正し、価格時点や地域、個別条件を比べます。

独自の例で計算します。事情等の補正を終えた比較価格は、1平方メートル当たり20万円とします。対象地の個別条件による比較は0.95、面積は100平方メートルで、他の調整はありません。この条件では、20万円×0.95×100＝1,900万円です。0.95を使う理由は問題の指定であり、すべての角地や不整形地に同じ係数を使うという意味ではありません。

取引時点から価格時点へ市場が上昇した場合と、下降した場合で、時点修正の向きも変わります。条件を読まずにいつも価格を上げる習慣をつけないでください。補正前、補正後、対象地への比較という順序を明示すると、二重補正を防げます。

## 収益還元では、収入と純収益を区別します

単純な直接還元法の例では、年間純収益を還元利回りで割って価格を求めます。年間賃料収入のすべてを純収益とするのではなく、必要な運営費用等を差し引くことが基本です。借入金の返済額や税の扱いは、評価上の定義と問題の条件を確認します。

年間収入600万円、運営費用200万円、純収益400万円、還元利回り5％、他の調整なしと指定されたなら、400万円÷0.05＝8,000万円です。600万円÷0.05＝1億2,000万円とすると、費用を無視した価格になります。

純収益400万円が同じで、還元利回りが4％なら価格は1億円、6％なら約6,666万7千円です。利回りが高いほど、同じ純収益に対する価格は低くなります。利回りを掛ける式と割る式を取り違えないよう、価格×利回り＝年間純収益と逆算してください。




<section id="tk-valuation-visual-lab" class="tk-visual-lab" data-tk-lab data-tk-lab-family="graph" aria-labelledby="tk-valuation-lab-title">
<h3 id="tk-valuation-lab-title">純収益を変えず、必要な利回りを変える</h3><p>年間総収益600万円、運営費用200万円、年間純収益400万円を固定した単純な直接還元法の独自例です。還元利回りだけを変え、同じ純収益から求める価格の高さがどう変わるかを予測してください。棒の高さは価格で、物件の階数や面積ではありません。</p>
<fieldset data-tk-lab-controls hidden><legend>還元利回り</legend><label for="tk-valuation-lab-choice">還元利回り</label><output data-tk-lab-value>4％</output><input id="tk-valuation-lab-choice" name="tk-valuation-condition" type="range" data-tk-lab-choice min="0" max="2" step="1" value="0"></fieldset>
<div data-tk-lab-state="0" data-tk-lab-summary="純収益400万円÷0.04＝10,000万円です。10,000万円×4％＝400万円と逆算できます。純収益が同じなら、必要な利回りが小さいほど価格は高くなります。"><figure id="tk-valuation-lab-case-0" data-tk-visual-type="graph"><svg class="tk-visual-drawing" viewBox="0 0 400 260" width="400" height="260" role="img" aria-label="年間純収益四百万円を同じに保ち、還元利回りの違いによる価格の高さを比較する図"><path d="M25 76 L80.0 51 L135 76" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><rect x="33" y="76" width="94" height="55" rx="0" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/><rect x="72.47999999999999" y="102" width="16.919999999999998" height="29" rx="0" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6"/><rect x="44.28" y="88" width="15.98" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><rect x="98.8" y="88" width="15.98" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><text x="80.0" y="156" text-anchor="middle" font-size="18" fill="var(--ink)">収益を生む物件</text><text x="90" y="178" text-anchor="middle" font-size="17" fill="var(--ink)">年純収益400万円</text><line x1="153" y1="113" x2="220" y2="113" stroke="var(--teal)" stroke-width="1.6"/><path d="M213.0 116.8 L220 113 L213.0 109.2" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-linejoin="round"/><line x1="247" y1="188" x2="357" y2="188" stroke="var(--ink)" stroke-width="1.6"/><line x1="247" y1="38" x2="247" y2="188" stroke="var(--ink)" stroke-width="1.6"/><rect x="273" y="38.0" width="62" height="150.0" rx="0" fill="var(--mint)" stroke="var(--teal)" stroke-width="1.6"/><text x="304" y="27.0" text-anchor="middle" font-size="19" fill="var(--ink)">10,000</text><text x="304" y="214" text-anchor="middle" font-size="19" fill="var(--ink)">利回り4％</text><text x="200" y="239" text-anchor="middle" font-size="17" fill="var(--ink)">価格の目盛：上端10,000万円</text></svg><figcaption>4％</figcaption></figure><p>純収益400万円÷0.04＝10,000万円です。10,000万円×4％＝400万円と逆算できます。純収益が同じなら、必要な利回りが小さいほど価格は高くなります。</p></div><div data-tk-lab-state="1" data-tk-lab-summary="400万円÷0.05＝8,000万円です。600万円という総収益をそのまま割らず、運営費用200万円を引いた400万円を使います。" hidden><figure id="tk-valuation-lab-case-1" data-tk-visual-type="graph"><svg class="tk-visual-drawing" viewBox="0 0 400 260" width="400" height="260" role="img" aria-label="年間純収益四百万円を同じに保ち、還元利回りの違いによる価格の高さを比較する図"><path d="M25 76 L80.0 51 L135 76" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><rect x="33" y="76" width="94" height="55" rx="0" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/><rect x="72.47999999999999" y="102" width="16.919999999999998" height="29" rx="0" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6"/><rect x="44.28" y="88" width="15.98" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><rect x="98.8" y="88" width="15.98" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><text x="80.0" y="156" text-anchor="middle" font-size="18" fill="var(--ink)">収益を生む物件</text><text x="90" y="178" text-anchor="middle" font-size="17" fill="var(--ink)">年純収益400万円</text><line x1="153" y1="113" x2="220" y2="113" stroke="var(--teal)" stroke-width="1.6"/><path d="M213.0 116.8 L220 113 L213.0 109.2" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-linejoin="round"/><line x1="247" y1="188" x2="357" y2="188" stroke="var(--ink)" stroke-width="1.6"/><line x1="247" y1="38" x2="247" y2="188" stroke="var(--ink)" stroke-width="1.6"/><rect x="273" y="68.0" width="62" height="120.0" rx="0" fill="var(--mint)" stroke="var(--teal)" stroke-width="1.6"/><text x="304" y="57.0" text-anchor="middle" font-size="19" fill="var(--ink)">8,000</text><text x="304" y="214" text-anchor="middle" font-size="19" fill="var(--ink)">利回り5％</text><text x="200" y="239" text-anchor="middle" font-size="17" fill="var(--ink)">価格の目盛：上端10,000万円</text></svg><figcaption>5％</figcaption></figure><p>400万円÷0.05＝8,000万円です。600万円という総収益をそのまま割らず、運営費用200万円を引いた400万円を使います。</p></div><div data-tk-lab-state="2" data-tk-lab-summary="400万円÷0.06＝約6,666.7万円です。表示は万円単位で小数第1位に丸めています。利回り6という整数をそのまま分母に入れると、百分率の変換を忘れた別の桁になります。" hidden><figure id="tk-valuation-lab-case-2" data-tk-visual-type="graph"><svg class="tk-visual-drawing" viewBox="0 0 400 260" width="400" height="260" role="img" aria-label="年間純収益四百万円を同じに保ち、還元利回りの違いによる価格の高さを比較する図"><path d="M25 76 L80.0 51 L135 76" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/><rect x="33" y="76" width="94" height="55" rx="0" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/><rect x="72.47999999999999" y="102" width="16.919999999999998" height="29" rx="0" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.6"/><rect x="44.28" y="88" width="15.98" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><rect x="98.8" y="88" width="15.98" height="15" rx="0" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.6"/><text x="80.0" y="156" text-anchor="middle" font-size="18" fill="var(--ink)">収益を生む物件</text><text x="90" y="178" text-anchor="middle" font-size="17" fill="var(--ink)">年純収益400万円</text><line x1="153" y1="113" x2="220" y2="113" stroke="var(--teal)" stroke-width="1.6"/><path d="M213.0 116.8 L220 113 L213.0 109.2" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-linejoin="round"/><line x1="247" y1="188" x2="357" y2="188" stroke="var(--ink)" stroke-width="1.6"/><line x1="247" y1="38" x2="247" y2="188" stroke="var(--ink)" stroke-width="1.6"/><rect x="273" y="88.0" width="62" height="100.0" rx="0" fill="var(--mint)" stroke="var(--teal)" stroke-width="1.6"/><text x="304" y="77.0" text-anchor="middle" font-size="19" fill="var(--ink)">6,666.7</text><text x="304" y="214" text-anchor="middle" font-size="19" fill="var(--ink)">利回り6％</text><text x="200" y="239" text-anchor="middle" font-size="17" fill="var(--ink)">価格の目盛：上端10,000万円</text></svg><figcaption>6％</figcaption></figure><p>400万円÷0.06＝約6,666.7万円です。表示は万円単位で小数第1位に丸めています。利回り6という整数をそのまま分母に入れると、百分率の変換を忘れた別の桁になります。</p></div><p data-tk-lab-status role="status" aria-live="polite"></p>
<details class="tk-lab-static"><summary>各条件の図と解説をまとめて読む</summary><dl><dt>4％</dt><dd>純収益400万円÷0.04＝10,000万円です。10,000万円×4％＝400万円と逆算できます。純収益が同じなら、必要な利回りが小さいほど価格は高くなります。</dd><dt>5％</dt><dd>400万円÷0.05＝8,000万円です。600万円という総収益をそのまま割らず、運営費用200万円を引いた400万円を使います。</dd><dt>6％</dt><dd>400万円÷0.06＝約6,666.7万円です。表示は万円単位で小数第1位に丸めています。利回り6という整数をそのまま分母に入れると、百分率の変換を忘れた別の桁になります。</dd></dl></details>
<p class="tk-lab-note">条件を変える図解は理解のための練習です。ここでの操作は学習記録の得点には含めません。</p></section>

## 還元利回りを、価格へ戻して確認します

年間純収益400万円、価格8,000万円なら、400÷8,000＝0.05で5％です。価格を求める式を逆算することで、利回りを5という整数のまま割る誤りを見つけられます。5％は0.05なので、400÷5＝80万円という結果とは桁が違います。単位も年間純収益と価格でそろえてください。

月額の純収益が与えられた場合は、年間の利回りへ対応させるため、年額へ換算する必要があります。月額30万円が一年間一定という条件なら年額360万円です。将来の空室や修繕費を無視してよいと指定されていない現実の評価で、同じ単純式を無条件に使うものではありません。

公示価格から別の土地の価格を考えるときも、価格時点、地域、敷地形状、接道等の条件をそろえます。公示された土地と対象地が近いという一つの事実だけで、単価が必ず一致するとは判断できません。三方式を学ぶ目的は、一つの数字に頼らず、評価の根拠と調整を説明することです。

## 実際の鑑定は、長期の変化も検討します

収益還元法には、複数期間の純収益や最終還元価額を割り引くDCF法などがあります。賃料が将来変わり、空室や修繕費も変わる不動産を、常に一定の一年分だけで評価できるわけではありません。本レッスンは三方式と基本計算を中心とし、鑑定評価基準の全手順を再現するものではありません。

復習では、公示の対象と時点を説明した後、原価・事例・収益のどの根拠を使う問題かを選びます。計算結果には円又は円毎平方メートルなどの単位を付け、面積や年間収益を二重に掛けていないか確かめてください。

## 価格は、何を評価するかを決めてから比べる

不動産の価格を説明するときは、対象の権利、土地・建物の範囲、価格を判断する時点を先にそろえます。建物付き土地の売買価格と、更地の単位面積当たりの価格では対象が異なります。更地とは、建物等の定着物がなく、使用収益を制約する権利の付着がない土地を評価上で考える状態です。土地に建物が存在する場合も、その建物がない状態の土地価格を仮定して比較する場面があります。

地価公示では、土地鑑定委員会が標準地について正常な価格を判定・公示し、一般の土地の取引等に指標を与えます。基準となる価格時点は1月1日です。実際にその土地をいくらで売ったかという取引価格と、標準地の正常な価格とは、価格を決める目的と条件が違います。売主に特別な売急ぎの事情があれば、その価格をそのまま一般的な相場の根拠にできるかを確認する必要があります。

<figure id="tk-valuation-evidence-map"><figcaption id="tk-valuation-evidence-map-caption">同じ不動産を、根拠の違う三方向から見る</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-valuation-evidence-map-caption"><table><thead><tr><th scope="col">手法</th><th scope="col">読み取る根拠</th><th scope="col">先に確かめること</th></tr></thead><tbody><tr><th scope="row">原価法</th><td>再調達原価と減価修正</td><td>価格時点で再調達する費用か</td></tr><tr><th scope="row">取引事例比較法</th><td>類似する取引事例</td><td>事情・時点・地域・個別条件をそろえたか</td></tr><tr><th scope="row">収益還元法</th><td>将来の純収益</td><td>費用と受取時期、利回りの定義は何か</td></tr></tbody></table></div></figure>

### 基本例　使った期間による減価を確かめる

原価法で、評価時点に同じ効用を持つ建物を再調達する原価が4,000万円、設問で認定した減価修正額800万円、その他の調整なしなら、積算価格は3,200万円です。もともとの購入額4,500万円という資料があっても、ここで使うのは現在の再調達原価4,000万円です。減価修正も、税法上の帳簿価額を単純に転記するとは限りません。評価の目的に沿って与えられた値を選びます。

### 標準例　安く売られた事情を戻してから比較する

比較事例の取引価格が18万円/㎡で、その価格は通常の条件の90％に相当すると資料で判断されています。通常の条件へ戻すには18÷0.90＝20万円/㎡です。安く売られた値へさらに0.90を掛けると16.2万円になり、補正する向きを逆にしています。その後、価格時点までの変動係数1.05、対象地の個別条件の係数0.96が設問で与えられたなら、20×1.05×0.96＝20.16万円/㎡となります。面積150㎡を掛けた価格は3,024万円です。

係数をどちらへ掛けるかは、その係数の定義で決まります。問題の0.90が「事例は通常の90％」という意味だから割り戻すのであり、補正はすべて割り算という覚え方にはできません。作業の後は3,024÷150＝20.16万円/㎡と戻し、面積を二重に掛けていないか確かめます。

<figure id="tk-valuation-adjustment-trace"><figcaption id="tk-valuation-adjustment-trace-caption">事例の価格から、対象地の価格へ一段ずつ進む</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-valuation-adjustment-trace-caption"><table><thead><tr><th scope="col">段階</th><th scope="col">計算</th><th scope="col">意味</th></tr></thead><tbody><tr><th scope="row">事例の売買</th><td>18万円/㎡</td><td>売急ぎ等を含む取引価格</td></tr><tr><th scope="row">事情を通常へ</th><td>18÷0.90＝20万円/㎡</td><td>通常の90％という条件を戻す</td></tr><tr><th scope="row">価格時点へ</th><td>20×1.05＝21万円/㎡</td><td>指定された時点の変動を反映</td></tr><tr><th scope="row">対象地へ</th><td>21×0.96＝20.16万円/㎡</td><td>個別条件を比較</td></tr><tr><th scope="row">全体価格へ</th><td>20.16×150＝3,024万円</td><td>面積はここで一度掛ける</td></tr></tbody></table></div></figure>

### 応用例　利回りと価格の関係を逆算する

年間総収益720万円、運営費用240万円、年間純収益480万円、還元利回り6％という単純な直接還元法の例です。純収益を価格へ直すので、480÷0.06＝8,000万円。利回りが5％に下がる条件変更なら、480÷0.05＝9,600万円に変わります。必要な利回りが低いほど、同じ純収益に対して認められる価格は高くなります。9,600×0.05＝480万円と逆算すれば、この関係を確認できます。

<section class="guided-lesson" id="guided-tk-valuation" aria-labelledby="guided-tk-valuation-title">
<h3 id="guided-tk-valuation-title">途中で確認　収入から純収益へ</h3>
<p id="guided-tk-valuation-prompt">年間総収益840万円、年間運営費用280万円、還元利回り7％です。単純な直接還元法で価格を万円単位で求めます。</p>
<form data-guided-practice data-expected="8000" data-guided-hint="条件と単位を表に戻して、計算の順序を確かめてください。" aria-labelledby="guided-tk-valuation-title" aria-describedby="guided-tk-valuation-prompt" data-lesson-screen-only>
<fieldset hidden><legend>練習の答え</legend><label for="guided-tk-valuation-input">答え（万円）</label><input id="guided-tk-valuation-input" name="answer" class="guided-number" type="text" inputmode="numeric" autocomplete="off" maxlength="20"><div class="guided-buttons"><button class="button primary" type="submit">答えを確かめる</button><button class="button secondary" type="reset">やり直す</button></div></fieldset><p role="status" data-guided-feedback></p>
</form><details><summary>解答と考え方を読む</summary><p data-guided-solution>純収益は840－280＝560万円。560÷0.07＝8,000万円です。8,000×0.07＝560万円と逆算し、年間総収益と純収益の違いも確認します。</p></details></section>

## DCF法は、受け取る時期をそろえてから足す

将来の収益が年ごとに違う場合は、一年分の利益だけを一定として還元する説明では足りません。DCF法では、各期の純収益と、保有期間の末に売却することを想定した最終還元価格等を、現在価値へ割り引いて合計します。現在価値とは、将来の金額を、利率と受取時期を考慮して価格時点の金額へ換算したものです。1年後の105万円を5％で割り引くなら105÷1.05＝100万円になります。

学習用に、1年後の純収益500万円、2年後の純収益500万円と売却による正味額10,000万円、割引率5％という条件を置きます。現在価値は500÷1.05＋10,500÷1.05²＝10,000万円です。2年後の10,500万円には最後の年の純収益と売却による金額が入っています。そこへさらに2年目の500万円を足すと二重計上になるので、各時点で受け取るものを一行にまとめてから計算します。これは仕組みを確かめる簡略計算で、売却費用・賃料変動・各種リスク等の条件を与えない実際の鑑定へ、そのまま使うものではありません。

## 自分で解く　合算する前に単位をそろえる

年間総収益600万円、年間運営費用180万円、還元利回り7％、他の調整なしです。月額収入50万円も併記されています。価格と、使わなかった数字の理由を説明してください。

<details><summary>解答と確認を読む</summary><p>純収益は600－180＝420万円、価格は420÷0.07＝6,000万円です。月額50万円は年額600万円と同じ収入を別の単位で示しているため、両方を足しません。6,000×7％＝420万円と戻し、さらに420＋180＝600万円と原資料まで照合できます。</p></details>

## この章のまとめ

原価、取引事例、収益のどの根拠を使うかを判断し、時点・事情・単位をそろえて計算します。三手法の試算価格を調整する際も、信頼できる資料や対象の性質を検討するので、単純な平均を出せば自動的に鑑定が終わるという扱いにはしません。

出典は国土交通省[地価公示制度](https://www.mlit.go.jp/totikensangyo/totikensangyo_fr4_000195.html)、[鑑定評価基準等](https://www.mlit.go.jp/totikensangyo/totikensangyo_tk4_000024.html)。2026年11月21日確認。例題の係数は計算条件を学ぶための独自設定です。
