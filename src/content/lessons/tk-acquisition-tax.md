---
{
  "stableId": "tk-acquisition-tax",
  "qualification": "takken",
  "title": "住宅取得の軽減と税額表の使い方",
  "description": "住宅の取得日と面積・用途の条件を対応させる。条件の読み方、途中の判断、比較例、入力式の練習と解説を通して学びます。",
  "order": 48,
  "minutes": 75,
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
    "住宅の取得日と面積・用途の条件を対応させる",
    "価格控除と税額減額を分けて計算する",
    "土地と家屋の税額を別々に確かめる"
  ],
  "prerequisite": "「不動産の取得・保有・契約にかかる税」で、課税標準と税率、税目の違いを学びます。",
  "glossary": [
    {
      "term": "価格控除",
      "definition": "税額を計算する前に、対象となる価格から差し引く額"
    },
    {
      "term": "税額減額",
      "definition": "税率を掛けて算出した税額から差し引く額"
    },
    {
      "term": "取得日",
      "definition": "不動産の取得に適用する法令や特例の時点を決める日"
    }
  ],
  "keywords": [
    "価格控除",
    "税額減額",
    "取得日"
  ],
  "inlineGlossary": [
    {
      "id": "tk-a3aa5a3a20",
      "term": "価格控除"
    },
    {
      "id": "tk-d1b3159280",
      "term": "税額減額"
    },
    {
      "id": "tk-58c59dae91",
      "term": "取得日"
    }
  ]
}
---

## 住宅取得の軽減は、対象と日付を確かめてから計算する

不動産取得税は、土地や家屋を取得したときに課される都道府県税です。税率を掛ける前に、その取得が課税対象になるか、住宅や土地の軽減を使えるかを確認します。住宅の軽減には、家屋の価格から一定額を差し引くものと、土地について算出した税額から一定額を差し引くものがあり、差し引く場所が異なります。

家屋と土地では、特例を適用する段階が異なります。先に二つの対象を描き分けてから、それぞれの計算を本文で追いましょう。

<figure class="tk-subject-illustration" id="tk-acquisition-tax-subject-picture" data-tk-visual-type="illustration"><svg class="tk-visual-drawing" viewBox="0 0 420 240" width="420" height="240" role="img" aria-labelledby="tk-acquisition-tax-subject-picture-svg-title"><title id="tk-acquisition-tax-subject-picture-svg-title">家屋の価格控除と土地の税額減額</title><g transform="translate(15 35) scale(1)"><path d="M10 66H138V151H10Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 66L74 12L148 66Z" fill="var(--mint)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M25 67L74 31L124 67" fill="none" stroke="var(--teal)" stroke-width="1.5" stroke-linejoin="round"/><rect x="31" y="86" width="28" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M45 86V115M31 100H59" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="88" y="86" width="27" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M101 86V115M88 100H115" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="65" y="115" width="23" height="36" rx="0" fill="var(--mint)" stroke="var(--muted)"/><path d="M0 152H150" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/></g><path d="M210 60L390 105L330 190L170 140Z" fill="var(--mint)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M190 139L245 100L300 145V180L245 202L190 168Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><text x="90" y="225" font-size="21" text-anchor="middle" fill="var(--ink)">家屋：価格控除</text><text x="305" y="225" font-size="21" text-anchor="middle" fill="var(--ink)">土地：税額減額</text></svg><figcaption>家屋の特例は価格からの控除、住宅用土地の軽減は計算した税額からの減額です。適用条件を確認した後も、差し引く場所を別々に追います。</figcaption></figure>

家屋の価格から差し引く額は、<a class="lesson-term" data-lesson-term href="#lesson-term-tk-a3aa5a3a20">価格控除</a>です。控除後の課税標準に税率を掛けるので、控除額そのものを税額から引く計算にはしません。また、土地と家屋を同じ日に買っても、取得税の計算では両者の価格と軽減を分けて扱います。この区別をしたうえで、対象となる<a class="lesson-term" data-lesson-term href="#lesson-term-tk-58c59dae91">取得日</a>、床面積、用途、建築時期を順に読みます。

## 取得日と家屋の条件を一組にする

2026年4月1日以後の取得について、東京都主税局の案内では、新築住宅の価格控除の床面積要件は原則40㎡以上240㎡以下となっています。従来の取得日の条件を、新しい取得日へそのまま使わないことが必要です。同案内には特定地域に関する留意点もあるので、具体的な地域条件が付いた問題ではその条件を先に確認します。面積は現況による判定があり、共同住宅では共用部分の按分等も確認するため、広告の専有面積だけで判定できるとは限りません。

中古住宅では、個人が自分の居住用に取得すること、床面積、耐震基準などの要件を組み合わせます。古い家屋の築年だけを見ると、耐震診断による適合の条件を読み落とす場合があります。逆に、床面積だけを満たしても、それだけですべての要件を満たしたことにはなりません。どの条件を判定済みかを、資料の横に記録しましょう。

<figure id="tk-acquisition-conditions"><figcaption id="tk-acquisition-conditions-caption">計算前に、資料の事実と要件を対応させる</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-acquisition-conditions-caption"><table><thead><tr><th scope="col">資料から拾う事実</th><th scope="col">確認する役割</th><th scope="col">この章での注意</th></tr></thead><tbody><tr><th scope="row">取得日</th><td>どの適用版を使うか</td><td>2026年4月1日前後の条件を分ける</td></tr><tr><th scope="row">現況の床面積</th><td>対象となる住宅の規模か</td><td>広告面積だけで決めない</td></tr><tr><th scope="row">用途・取得者</th><td>誰が何に使うか</td><td>中古の自己居住などを確認</td></tr><tr><th scope="row">建築時期・耐震の資料</th><td>対象家屋の条件か</td><td>築年以外の適合ルートも読む</td></tr><tr><th scope="row">価格・控除・税率</th><td>税額計算の基礎</td><td>控除後に率を掛ける</td></tr></tbody></table></div></figure>

### 基本例　住宅の控除を、税率より先に使う

新築住宅の評価額1,500万円、価格控除1,200万円、税率3％で、適用条件をすべて満たすと明示された独自例です。課税標準は1,500－1,200＝300万円、税額は300×0.03＝9万円になります。計算の中心は、控除がどの数字へ作用するかです。1,500×0.03＝45万円の後に1,200万円を引くと、控除を税額の段階へ誤って移しています。

### 標準例　面積の一つの条件が変わる場合

同じ制度の適用判定で、2026年4月1日以後の取得、特定地域の別条件がないこと、対象面積45㎡という資料が出ています。現行案内の原則40㎡以上240㎡以下の枠を使えば、面積条件は満たします。ただし、自己居住など他に必要な条件は別途確認します。面積を245㎡へ変えると上限を超えるため、この枠による住宅の価格控除の検討結果が変わります。45㎡の例で控除できた計算を、そのままコピーしてはいけません。

### 応用例　土地と住宅で差し引く段階を分ける

土地の評価額2,400万円、宅地評価土地の課税標準2分の1の特例が適用され、税率3％、住宅用土地の<a class="lesson-term" data-lesson-term href="#lesson-term-tk-d1b3159280">税額減額</a>が18万円と設問で確定している例です。まず土地の課税標準は2,400÷2＝1,200万円。税率を掛けて36万円、そこから確定した減額18万円を引いて18万円になります。家屋の価格控除と違い、この18万円は税額から引くと指定されています。

さらに家屋の条件が基本例と同じなら、家屋の税額9万円と土地の税額18万円を別々に出してから合計27万円とします。土地の評価額と家屋の評価額を足し、1,200万円だけをまとめて引く処理では、異なる特例を一つに混ぜてしまいます。土地の税額減額を実際に算出する場面では、面積、住宅との取得時期、所有関係等の法定条件と計算式を追加で確認します。この例では、学習の焦点を計算の段階に置くため、減額18万円を与えています。

<figure id="tk-acquisition-two-routes"><figcaption id="tk-acquisition-two-routes-caption">家屋と土地の特例を、差し引く場所で比較する</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-acquisition-two-routes-caption"><table><thead><tr><th scope="col">対象</th><th scope="col">中間計算</th><th scope="col">税額</th></tr></thead><tbody><tr><th scope="row">家屋</th><td>評価1,500−価格控除1,200＝300万円</td><td>300×3％＝9万円</td></tr><tr><th scope="row">土地</th><td>評価2,400÷2＝1,200万円、×3％＝36万円</td><td>36−税額減額18＝18万円</td></tr><tr><th scope="row">合計</th><td>二つの計算を終えてから足す</td><td>9＋18＝27万円</td></tr></tbody></table></div></figure>

<section class="guided-lesson" id="guided-tk-acquisition" aria-labelledby="guided-tk-acquisition-title">
<h3 id="guided-tk-acquisition-title">途中で確認　土地の税額を完成させる</h3>
<p id="guided-tk-acquisition-prompt">土地の評価額3,000万円、課税標準2分の1の特例、税率3％、設問で確定した税額減額21万円。他の調整なしの場合の税額を、万円で入力します。</p>
<form data-guided-practice data-expected="24" data-guided-hint="条件と単位を表に戻して、計算の順序を確かめてください。" aria-labelledby="guided-tk-acquisition-title" aria-describedby="guided-tk-acquisition-prompt" data-lesson-screen-only>
<fieldset hidden><legend>練習の答え</legend><label for="guided-tk-acquisition-input">答え（万円）</label><input id="guided-tk-acquisition-input" name="answer" class="guided-number" type="text" inputmode="numeric" autocomplete="off" maxlength="20"><div class="guided-buttons"><button class="button primary" type="submit">答えを確かめる</button><button class="button secondary" type="reset">やり直す</button></div></fieldset><p role="status" data-guided-feedback></p>
</form><details><summary>解答と考え方を読む</summary><p data-guided-solution>3,000÷2＝1,500万円、1,500×3％＝45万円。最後に税額減額21万円を引くので24万円です。21万円を評価額から先に引かないことを確かめます。</p></details></section>

## 住宅用土地の減額を、自分で求める

ここまでは、価格からの控除と税額からの減額の位置を理解するため、土地の減額額を与えて計算しました。住宅用土地の実際の問題では、その減額額も自分で求めます。適用する住宅の要件や、土地・住宅の取得順序と時期の条件を確認したうえで、次の二つの額を比べ、大きい方を税額から差し引きます。

一つは4万5,000円です。もう一つは、土地1㎡当たりの価格に、住宅の床面積の2倍（1戸当たり200㎡を限度）、住宅の取得持分、3％を掛けた額です。宅地等の課税標準2分の1の特例が適用される土地では、1㎡当たりの価格も評価額を2分の1にした後の金額から求めます。持分が全部なら1を使います。減額が当初税額を超えたときは、税額はゼロまでとなり、差額を給付する計算には進みません。

### 計算例1　床面積2倍が200㎡に届かない場合

土地は240㎡、評価額2,400万円、家屋は60㎡、持分は全部で、全ての適用条件を満たすとします。土地の課税標準は1,200万円、1㎡当たりは1,200÷240＝5万円です。家屋60㎡の2倍は120㎡なので、200㎡の上限には届きません。面積による減額は5万円×120×3％＝18万円。4万5,000円と比べて18万円を採用し、当初税額36万円から引くため土地の税額は18万円になります。前の応用例で指定した18万円が、この条件から導けることを確認できます。

### 計算例2　200㎡の上限に達する場合

土地300㎡、評価額3,000万円、家屋120㎡、持分全部で同じ適用条件です。土地の価格を2分の1にした後の単価は1,500÷300＝5万円/㎡。家屋面積の2倍は240㎡ですが、計算に使うのは上限200㎡です。減額は5×200×3％＝30万円となり、4万5,000円より大きいので30万円を使います。当初税額45万円から引くと15万円です。家屋の2倍の240㎡をそのまま使った36万円では、面積上限を落としています。

### 計算例3　4万5,000円の方が大きい場合

土地300㎡、評価額300万円、家屋40㎡、持分全部、特定地域の別条件なしで、住宅等の適用要件を全て満たす2026年4月1日以後の取得とします。半額後の単価は150万円÷300＝5,000円/㎡、面積による減額は5,000×80×3％＝12,000円です。4万5,000円の方が大きいのでこちらを採用します。当初税額も150万円×3％＝45,000円のため、土地の税額はゼロです。面積による式を計算した後、固定額との比較まで行うことが必要です。

<figure id="tk-acquisition-land-reduction"><figcaption id="tk-acquisition-land-reduction-caption">減額の計算は、単価・面積上限・固定額との比較まで追う</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-acquisition-land-reduction-caption"><table><thead><tr><th scope="col">条件</th><th scope="col">面積による減額</th><th scope="col">採用額と税額</th></tr></thead><tbody><tr><th scope="row">家屋60㎡・単価5万円</th><td>5万円×120㎡×3％＝18万円</td><td>18万円を採用、36−18＝18万円</td></tr><tr><th scope="row">家屋120㎡・単価5万円</th><td>5万円×200㎡×3％＝30万円</td><td>上限200㎡を使用、45−30＝15万円</td></tr><tr><th scope="row">家屋40㎡・単価5,000円</th><td>5,000円×80㎡×3％＝12,000円</td><td>45,000円を採用、税額ゼロ</td></tr></tbody></table></div></figure>

新築住宅用の土地を先に取得する場合は、原則として取得後3年以内の新築等の条件を確認します。新築住宅を先に取得する場合や、新築未使用住宅と敷地を取得する場合には、取得者や新築後1年以内という条件等を確かめます。中古住宅用土地は住宅取得の前後1年という関係などを確認します。住宅を建てる計画があるというだけで、時期や取得者を省いて計算を始めないようにしてください。

<section class="tk-visual-lab" id="tk-acquisition-tax-visual-lab" data-tk-lab data-tk-lab-family="graph" aria-labelledby="tk-acquisition-tax-visual-lab-title"><h3 id="tk-acquisition-tax-visual-lab-title">家屋を広くすると、土地の減額はどう変わる？</h3><p>土地の面積と評価額を固定し、家屋の床面積だけを変えます。住宅用土地の減額の適用要件は全て満たすものとし、2倍した面積が200㎡を超えるときの変化を予測します。</p><fieldset data-tk-lab-controls hidden><legend>家屋の床面積</legend><label for="tk-acquisition-tax-visual-lab-choice-0"><input id="tk-acquisition-tax-visual-lab-choice-0" name="tk-acquisition-tax-visual-lab-choice" type="radio" value="60" data-tk-lab-choice checked> 家屋60㎡</label><label for="tk-acquisition-tax-visual-lab-choice-1"><input id="tk-acquisition-tax-visual-lab-choice-1" name="tk-acquisition-tax-visual-lab-choice" type="radio" value="100" data-tk-lab-choice> 家屋100㎡</label><label for="tk-acquisition-tax-visual-lab-choice-2"><input id="tk-acquisition-tax-visual-lab-choice-2" name="tk-acquisition-tax-visual-lab-choice" type="radio" value="120" data-tk-lab-choice> 家屋120㎡</label></fieldset><div data-tk-lab-state="60" data-tk-lab-summary="計算面積120㎡、減額18万円、土地の税額27万円。"><figure id="tk-acquisition-tax-visual-lab-case-0" data-tk-visual-type="graph"><svg class="tk-visual-drawing" viewBox="0 0 420 235" width="420" height="235" role="img" aria-labelledby="tk-acquisition-tax-area-60-svg-title"><title id="tk-acquisition-tax-area-60-svg-title">家屋面積2倍120平方メートル、計算面積の上限200、採用120</title><text x="20" y="28" font-size="22" text-anchor="start" fill="var(--ink)">住宅の床面積 60㎡</text><rect x="20" y="55" width="360" height="30" rx="0" fill="var(--line)" stroke="none"/><rect x="20" y="55" width="180.0" height="30" rx="0" fill="var(--teal)" stroke="none"/><path d="M320 40V108" fill="none" stroke="var(--amber)" stroke-width="2" stroke-linejoin="round"/><text x="320" y="135" font-size="20" text-anchor="end" fill="var(--ink)">上限200㎡</text><text x="20" y="170" font-size="22" text-anchor="start" fill="var(--ink)">式に使う面積 120㎡</text><text x="20" y="210" font-size="22" text-anchor="start" fill="var(--ink)">45－18＝27万円</text></svg><figcaption>家屋60㎡</figcaption></figure><p>縦の印は、家屋面積の2倍に対する200㎡の上限です。床面積を100㎡から120㎡に変えても、式へ入れる面積は200㎡のままです。図の長さは計算用の面積を表し、現地の建物配置を表すものではありません。</p></div><div data-tk-lab-state="100" data-tk-lab-summary="計算面積200㎡、減額30万円、土地の税額15万円。" hidden><figure id="tk-acquisition-tax-visual-lab-case-1" data-tk-visual-type="graph"><svg class="tk-visual-drawing" viewBox="0 0 420 235" width="420" height="235" role="img" aria-labelledby="tk-acquisition-tax-area-100-svg-title"><title id="tk-acquisition-tax-area-100-svg-title">家屋面積2倍200平方メートル、計算面積の上限200、採用200</title><text x="20" y="28" font-size="22" text-anchor="start" fill="var(--ink)">住宅の床面積 100㎡</text><rect x="20" y="55" width="360" height="30" rx="0" fill="var(--line)" stroke="none"/><rect x="20" y="55" width="300.0" height="30" rx="0" fill="var(--teal)" stroke="none"/><path d="M320 40V108" fill="none" stroke="var(--amber)" stroke-width="2" stroke-linejoin="round"/><text x="320" y="135" font-size="20" text-anchor="end" fill="var(--ink)">上限200㎡</text><text x="20" y="170" font-size="22" text-anchor="start" fill="var(--ink)">式に使う面積 200㎡</text><text x="20" y="210" font-size="22" text-anchor="start" fill="var(--ink)">45－30＝15万円</text></svg><figcaption>家屋100㎡</figcaption></figure><p>縦の印は、家屋面積の2倍に対する200㎡の上限です。床面積を100㎡から120㎡に変えても、式へ入れる面積は200㎡のままです。図の長さは計算用の面積を表し、現地の建物配置を表すものではありません。</p></div><div data-tk-lab-state="120" data-tk-lab-summary="計算面積200㎡、減額30万円、土地の税額15万円。" hidden><figure id="tk-acquisition-tax-visual-lab-case-2" data-tk-visual-type="graph"><svg class="tk-visual-drawing" viewBox="0 0 420 235" width="420" height="235" role="img" aria-labelledby="tk-acquisition-tax-area-120-svg-title"><title id="tk-acquisition-tax-area-120-svg-title">家屋面積2倍240平方メートル、計算面積の上限200、採用200</title><text x="20" y="28" font-size="22" text-anchor="start" fill="var(--ink)">住宅の床面積 120㎡</text><rect x="20" y="55" width="360" height="30" rx="0" fill="var(--line)" stroke="none"/><rect x="20" y="55" width="360.0" height="30" rx="0" fill="var(--teal)" stroke="none"/><path d="M320 40V108" fill="none" stroke="var(--amber)" stroke-width="2" stroke-linejoin="round"/><text x="320" y="135" font-size="20" text-anchor="end" fill="var(--ink)">上限200㎡</text><text x="20" y="170" font-size="22" text-anchor="start" fill="var(--ink)">式に使う面積 200㎡</text><text x="20" y="210" font-size="22" text-anchor="start" fill="var(--ink)">45－30＝15万円</text></svg><figcaption>家屋120㎡</figcaption></figure><p>縦の印は、家屋面積の2倍に対する200㎡の上限です。床面積を100㎡から120㎡に変えても、式へ入れる面積は200㎡のままです。図の長さは計算用の面積を表し、現地の建物配置を表すものではありません。</p></div><p data-tk-lab-status role="status" aria-live="polite"></p><details class="tk-lab-static"><summary>各条件の計算と理由をまとめて読む</summary><dl><dt>家屋60㎡</dt><dd>土地300㎡、評価額3,000万円、半額特例と3％が適用され、持分は全部、住宅等の要件を全て満たす例です。半額後の単価は1,500÷300＝5万円/㎡。床面積の2倍は120㎡ですが、式では120㎡を使います。5×120×3％＝18万円は4.5万円より大きいためこの額を採用し、当初45万円－18万円＝27万円です。</dd><dt>家屋100㎡</dt><dd>土地300㎡、評価額3,000万円、半額特例と3％が適用され、持分は全部、住宅等の要件を全て満たす例です。半額後の単価は1,500÷300＝5万円/㎡。床面積の2倍は200㎡ですが、式では200㎡を使います。5×200×3％＝30万円は4.5万円より大きいためこの額を採用し、当初45万円－30万円＝15万円です。</dd><dt>家屋120㎡</dt><dd>土地300㎡、評価額3,000万円、半額特例と3％が適用され、持分は全部、住宅等の要件を全て満たす例です。半額後の単価は1,500÷300＝5万円/㎡。床面積の2倍は240㎡ですが、式では200㎡を使います。5×200×3％＝30万円は4.5万円より大きいためこの額を採用し、当初45万円－30万円＝15万円です。</dd></dl></details><p class="tk-lab-note">図の条件変更は理解のための練習です。この操作は学習記録の得点には含めません。</p></section>

## 登記・相続・贈与を同じ条件として扱わない

取得税は登記をしたという形式だけで発生する税ではありません。贈与で取得した場合も、無償だから取得税がすべて非課税になるとはいえません。一方、相続などには非課税の扱いがあります。契約の名称を見るだけでなく、何が誰へ移ったかという取得原因を確定します。

試験で登録免許税も並べて問われたら、取得税の判断を終えてから、登記の種類と原因を改めて読みます。取得が非課税でも、登記に同じ結論が自動的に引き継がれるわけではありません。前の章の税目表へ戻り、取得、登記、保有という出来事を三行に分けると整理できます。

## 自分で解く　条件を確認する順序から説明する

2026年に個人が中古住宅を自己居住用に取得しました。現況面積60㎡、1985年7月新築で、その他の控除要件も満たしています。評価額1,000万円、適用される価格控除450万円、税率3％とします。税額と、広告の「新築同様」という表示だけで軽減を判断できるかを答えてください。

<details><summary>解答と確認の順序を読む</summary><p>1985年7月新築は、1985年7月1日から1989年3月31日までの控除450万円の区分です。（1,000－450）×0.03＝16.5万円となります。広告の「新築同様」は法令上の建築時期や耐震の証明に置き換えられません。取得日、居住、現況面積、建築時期等の事実を制度の要件に対応させ、その後に控除を計算します。新築時期によって控除額が変わるため、表の区分を確認してください。</p></details>

## この章のまとめ

住宅取得の軽減を使うときは、取得した事実、取得日、対象の家屋や土地の要件を先に確定します。計算では、価格からの控除と税額からの減額を分け、その順序を一行ずつ残してください。次の譲渡所得では、売る側に生じる所得の計算へ進みます。

出典は東京都主税局[不動産取得税の計算と免税点](https://www.tax.metro.tokyo.lg.jp/kazei/real_estate/fudosan)、[住宅の軽減Q&A](https://www.tax.metro.tokyo.lg.jp/shitsumon/real_estate/f)。2026年4月1日の制度変更を含む案内を2026年11月21日に確認しました。東京都の申告窓口・地域特則と全国の法律の要件を区別し、計算例に指定した控除額を個別の物件へ直接当てはめないでください。
