---
{
  "stableId": "tk-home-sale-loss",
  "qualification": "takken",
  "title": "自宅売却の損失・ローン残高・繰越控除",
  "description": "売却損とローン残高を別に計算する。条件の読み方、途中の判断、比較例、入力式の練習と解説を通して学びます。",
  "order": 52,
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
    "売却損とローン残高を別に計算する",
    "買換えと旧居ローンの二制度の条件を比較する",
    "通算限度と翌年以後の繰越控除を条件から求める"
  ],
  "prerequisite": "「譲渡所得」と「自宅の買換え」を学び、収入・取得費・譲渡費用とローン債務を区別します。",
  "glossary": [
    {
      "term": "譲渡損失",
      "definition": "譲渡収入から取得費と譲渡費用を引いた結果がマイナスとなる損失"
    },
    {
      "term": "損益通算",
      "definition": "法令の条件に従い一定の損失を他の所得と差し引くこと"
    },
    {
      "term": "繰越控除",
      "definition": "控除しきれない損失を所定の期間の後の年の所得から差し引く仕組み"
    }
  ],
  "keywords": [
    "譲渡損失",
    "損益通算",
    "繰越控除"
  ],
  "inlineGlossary": [
    {
      "id": "tk-39e7078eb5",
      "term": "譲渡損失"
    },
    {
      "id": "tk-b230d68df9",
      "term": "損益通算"
    },
    {
      "id": "tk-110770743c",
      "term": "繰越控除"
    }
  ]
}
---

## 売却損は、ローンの残りと別に計算する

<a class="lesson-term" data-lesson-term href="#lesson-term-tk-39e7078eb5">譲渡損失</a>は、売却収入から取得費と譲渡費用を差し引いた結果がマイナスになる場合の損失です。一方、住宅ローンの残高は金融機関へ返す義務の残りです。購入時の自己資金、これまでの元金返済、建物の減価償却などが関係するため、損失額とローン残高は一致しません。まず税の損失を計算し、その後に特例の条件としてローンの資料を読みます。

損失と残債は、参照する記録も計算も異なります。まず図で二つの資料を分け、本文でどちらをどの制度の条件に使うかを確かめます。

<figure class="tk-subject-illustration" id="tk-home-sale-loss-subject-picture" data-tk-visual-type="artifact"><svg class="tk-visual-drawing" viewBox="0 0 420 240" width="420" height="240" role="img" aria-labelledby="tk-home-sale-loss-subject-picture-svg-title"><title id="tk-home-sale-loss-subject-picture-svg-title">家の売却損と残債は異なる記録から求める</title><g transform="translate(18 35) scale(0.85)"><path d="M10 66H138V151H10Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 66L74 12L148 66Z" fill="var(--mint)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M25 67L74 31L124 67" fill="none" stroke="var(--teal)" stroke-width="1.5" stroke-linejoin="round"/><rect x="31" y="86" width="28" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M45 86V115M31 100H59" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="88" y="86" width="27" height="29" rx="0" fill="var(--blue)" stroke="var(--muted)"/><path d="M101 86V115M88 100H115" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><rect x="65" y="115" width="23" height="36" rx="0" fill="var(--mint)" stroke="var(--muted)"/><path d="M0 152H150" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/></g><path d="M180 15H300V170H180Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M192 50H288" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><text x="240" y="40" font-size="20" text-anchor="middle" fill="var(--ink)">取得費等</text><path d="M194 72H286" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M194 97H286" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M194 122H286" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M285 65H405V220H285Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><path d="M297 100H393" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"/><text x="345" y="90" font-size="20" text-anchor="middle" fill="var(--ink)">ローン残高</text><path d="M299 122H391" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M299 147H391" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M299 172H391" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-linejoin="round"/><text x="15" y="230" font-size="21" text-anchor="start" fill="var(--ink)">損失の資料と残高の資料を分ける</text></svg><figcaption>売却損は、調整した取得費等と売却代金から求めます。ローン残高は別の資料で、特定の制度における通算限度額を求めるために使います。</figcaption></figure>

土地建物の損失は、原則として給与所得等へ自由に通算する扱いにはなりません。一定の居住用財産については、特別に他の所得と差し引く<a class="lesson-term" data-lesson-term href="#lesson-term-tk-b230d68df9">損益通算</a>や、差し引ききれない損失を後の年へ繰り越す制度があります。この章では「買換えを伴う譲渡損失」と「旧居のローン残高が売却価額を超える場合」を別の制度として学びます。

## 買換えを伴う制度では、新居の条件も読む

現行案内の譲渡期限は2027年12月31日で、国内の旧居は譲渡年1月1日に所有期間5年超等の要件を確かめます。新居は譲渡年前年から翌年までの間に取得し、床面積50㎡以上、取得年の翌年末までに入居又はその見込み、取得年末に償還期間10年以上の住宅ローンを有することなどを確認します。親族等への売却や過去の特例利用、他制度との適用関係にも除外条件があります。

損益通算で控除しきれない損失は、翌年以後3年内の<a class="lesson-term" data-lesson-term href="#lesson-term-tk-110770743c">繰越控除</a>を検討します。繰越す年の合計所得金額3,000万円超などの除外を確認し、単に赤字が残ればいつまでも使えるとは扱いません。買換えを伴う制度では、旧居の敷地500㎡超に対応する部分や新居のローンの条件など、繰越控除について別の制約もあります。2028年以後に入居する未使用住宅の立地に関する規定は、入居時期を伴う設問で区別して確認します。

<figure id="tk-home-loss-two-schemes"><figcaption id="tk-home-loss-two-schemes-caption">ローンの条件が、旧居か新居かを先に区別する</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-home-loss-two-schemes-caption"><table><thead><tr><th scope="col">確認</th><th scope="col">買換えを伴う制度</th><th scope="col">旧居ローンの残高を使う制度</th></tr></thead><tbody><tr><th scope="row">新居の取得</th><td>取得時期・面積・入居等を確認</td><td>新居を取得しない場合も検討できる</td></tr><tr><th scope="row">ローンの資料</th><td>新居の年末の対象ローン等</td><td>旧居の契約日前日の対象ローン残高</td></tr><tr><th scope="row">通算対象額の計算</th><td>対象となる損失と適用条件を確認</td><td>損失額とローン残高−売却価額の小さい方</td></tr><tr><th scope="row">繰越控除</th><td>翌年以後3年内・所得やローン等の制約</td><td>翌年以後3年内・所得等の制約</td></tr></tbody></table></div></figure>

### 基本例　当年と翌年へ損失を分ける

旧居の売却収入3,200万円、調整済み取得費4,000万円、譲渡費用200万円で、損失は1,000万円です。買換えを伴う制度の要件をすべて満たし、当年の損益通算に使える他の所得が600万円、翌年に使える所得が500万円で、繰越控除の除外にも当たらないとします。当年は600万円を通算し、残る400万円を翌年へ繰り越すため、翌年は400万円を控除して所得100万円が残ります。所得から差し引く金額であり、同額の税金を現金で受け取るという計算ではありません。

## 旧居のローンが残る制度では、通算の上限を求める

もう一つの制度では、新居を買わない場合も適用を検討できます。旧居の所有期間5年超等の条件に加え、売買契約日の前日に償還期間10年以上の住宅ローン残高があり、譲渡価額がその残高を下回ることなどを確認します。対象となる通算額は、実際の譲渡損失と、契約日前日のローン残高から譲渡価額を引いた額を比べて判定します。

### 標準例　売却損の全額が上限内とは限らない

売却収入3,500万円、調整済み取得費4,100万円、譲渡費用200万円なら、譲渡損失は800万円です。契約日前日の対象ローン残高が3,900万円とすると、ローン残高と売却額の差は400万円。その他の要件を満たす場合も、この制度で損益通算の対象にする損失は400万円を上限として検討します。800万円という損失を求めただけで、同額を給与所得等から差し引くところへ進んではいけません。

### 応用例　返済残高が変わると、同じ損失でも対象が変わる

同じ売却収入3,500万円・損失800万円でも、対象ローン残高を4,600万円へ変えると、残高との差は1,100万円です。実際の損失800万円の方が少ないため、他の要件を満たす場合の対象額は800万円までとなります。逆に対象ローン残高が3,300万円なら、譲渡価額が残高を下回る条件を満たしません。売却損の有無とローン条件を、別々の行で確認する必要があります。

<figure id="tk-home-loss-loan-limit"><figcaption id="tk-home-loss-loan-limit-caption">同じ売却3,500万円・損失800万円でローン残高を変える</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-home-loss-loan-limit-caption"><table><thead><tr><th scope="col">契約日前日の対象残高</th><th scope="col">残高−売却価額</th><th scope="col">この制度の判断</th></tr></thead><tbody><tr><th scope="row">3,900万円</th><td>400万円</td><td>対象損失は400万円が上限</td></tr><tr><th scope="row">4,600万円</th><td>1,100万円</td><td>実際の損失800万円が上限</td></tr><tr><th scope="row">3,300万円</th><td>−200万円</td><td>売却額が残高を下回る条件を満たさない</td></tr></tbody></table></div></figure>

<section class="guided-lesson" id="guided-tk-home-loss" aria-labelledby="guided-tk-home-loss-title">
<h3 id="guided-tk-home-loss-title">途中で確認　通算の上限を二つから選ぶ</h3>
<p id="guided-tk-home-loss-prompt">旧居の売却3,000万円、調整済み取得費3,500万円、譲渡費用200万円。契約日前日の対象ローン残高3,450万円で、旧居ローンの制度の他の要件を全て満たします。対象とする損失の上限を万円で求めます。</p>
<form data-guided-practice data-expected="450" data-guided-hint="条件と単位を表に戻して、計算の順序を確かめてください。" aria-labelledby="guided-tk-home-loss-title" aria-describedby="guided-tk-home-loss-prompt" data-lesson-screen-only>
<fieldset hidden><legend>練習の答え</legend><label for="guided-tk-home-loss-input">答え（万円）</label><input id="guided-tk-home-loss-input" name="answer" class="guided-number" type="text" inputmode="numeric" autocomplete="off" maxlength="20"><div class="guided-buttons"><button class="button primary" type="submit">答えを確かめる</button><button class="button secondary" type="reset">やり直す</button></div></fieldset><p role="status" data-guided-feedback></p>
</form><details><summary>解答と考え方を読む</summary><p data-guided-solution>実際の損失は3,500＋200－3,000＝700万円。残高と売却額の差は3,450－3,000＝450万円なので、少ない450万円が対象額の上限です。</p></details></section>

<section class="tk-visual-lab" id="tk-home-sale-loss-visual-lab" data-tk-lab data-tk-lab-family="graph" aria-labelledby="tk-home-sale-loss-visual-lab-title"><h3 id="tk-home-sale-loss-visual-lab-title">残高だけを変えて、通算できる上限を比べる</h3><p>売却代金2,000万円、調整済み取得費3,000万円、譲渡費用0円の独自例です。国内の自宅、所有期間やローンの条件などは満たすとし、残高を下回る価額で売るかどうかと、通算限度額の変化を確かめます。</p><fieldset data-tk-lab-controls hidden><legend>売買契約日の前日の対象ローン残高</legend><label for="tk-home-sale-loss-visual-lab-choice-0"><input id="tk-home-sale-loss-visual-lab-choice-0" name="tk-home-sale-loss-visual-lab-choice" type="radio" value="2300" data-tk-lab-choice checked> 契約前日のローン残高2,300万円</label><label for="tk-home-sale-loss-visual-lab-choice-1"><input id="tk-home-sale-loss-visual-lab-choice-1" name="tk-home-sale-loss-visual-lab-choice" type="radio" value="2700" data-tk-lab-choice> 契約前日のローン残高2,700万円</label><label for="tk-home-sale-loss-visual-lab-choice-2"><input id="tk-home-sale-loss-visual-lab-choice-2" name="tk-home-sale-loss-visual-lab-choice" type="radio" value="1900" data-tk-lab-choice> 契約前日のローン残高1,900万円</label></fieldset><div data-tk-lab-state="2300" data-tk-lab-summary="譲渡損失は1,000万円のまま。この条件の通算対象は300万円です。"><figure id="tk-home-sale-loss-visual-lab-case-0" data-tk-visual-type="graph"><svg class="tk-visual-drawing" viewBox="0 0 420 260" width="420" height="260" role="img" aria-labelledby="tk-home-sale-loss-debt-2300-svg-title"><title id="tk-home-sale-loss-debt-2300-svg-title">売却代金2,000万円。契約前日の残高2,300万円。通算対象となる損失300万円</title><text x="18" y="35" font-size="20" text-anchor="start" fill="var(--ink)">売却代金</text><rect x="18" y="47" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="47" width="166.66666666666666" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="67" font-size="20" text-anchor="end" fill="var(--ink)">2,000万円</text><text x="18" y="105" font-size="20" text-anchor="start" fill="var(--ink)">契約前日の残高</text><rect x="18" y="117" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="117" width="191.66666666666666" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="137" font-size="20" text-anchor="end" fill="var(--ink)">2,300万円</text><text x="18" y="175" font-size="20" text-anchor="start" fill="var(--ink)">通算対象となる損失</text><rect x="18" y="187" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="187" width="25.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="207" font-size="20" text-anchor="end" fill="var(--ink)">300万円</text></svg><dl class="tk-money-parts"><div><dt>譲渡損失</dt><dd>1,000万円</dd></div><div><dt>残高と代金の差</dt><dd>300万円</dd></div><div><dt>通算対象</dt><dd>300万円</dd></div></dl><figcaption>契約前日のローン残高2,300万円</figcaption></figure><p>残高を変えても、取得費等と売却代金が同じなら譲渡損失は変わりません。変わるのは残債型の制度の通算限度額です。残高と損失を同じ金額と見なさず、二段階に分けて読みます。</p></div><div data-tk-lab-state="2700" data-tk-lab-summary="譲渡損失は1,000万円のまま。この条件の通算対象は700万円です。" hidden><figure id="tk-home-sale-loss-visual-lab-case-1" data-tk-visual-type="graph"><svg class="tk-visual-drawing" viewBox="0 0 420 260" width="420" height="260" role="img" aria-labelledby="tk-home-sale-loss-debt-2700-svg-title"><title id="tk-home-sale-loss-debt-2700-svg-title">売却代金2,000万円。契約前日の残高2,700万円。通算対象となる損失700万円</title><text x="18" y="35" font-size="20" text-anchor="start" fill="var(--ink)">売却代金</text><rect x="18" y="47" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="47" width="166.66666666666666" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="67" font-size="20" text-anchor="end" fill="var(--ink)">2,000万円</text><text x="18" y="105" font-size="20" text-anchor="start" fill="var(--ink)">契約前日の残高</text><rect x="18" y="117" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="117" width="225.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="137" font-size="20" text-anchor="end" fill="var(--ink)">2,700万円</text><text x="18" y="175" font-size="20" text-anchor="start" fill="var(--ink)">通算対象となる損失</text><rect x="18" y="187" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="187" width="58.333333333333336" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="207" font-size="20" text-anchor="end" fill="var(--ink)">700万円</text></svg><dl class="tk-money-parts"><div><dt>譲渡損失</dt><dd>1,000万円</dd></div><div><dt>残高と代金の差</dt><dd>700万円</dd></div><div><dt>通算対象</dt><dd>700万円</dd></div></dl><figcaption>契約前日のローン残高2,700万円</figcaption></figure><p>残高を変えても、取得費等と売却代金が同じなら譲渡損失は変わりません。変わるのは残債型の制度の通算限度額です。残高と損失を同じ金額と見なさず、二段階に分けて読みます。</p></div><div data-tk-lab-state="1900" data-tk-lab-summary="譲渡損失は1,000万円のまま。この条件の通算対象は0万円です。" hidden><figure id="tk-home-sale-loss-visual-lab-case-2" data-tk-visual-type="graph"><svg class="tk-visual-drawing" viewBox="0 0 420 260" width="420" height="260" role="img" aria-labelledby="tk-home-sale-loss-debt-1900-svg-title"><title id="tk-home-sale-loss-debt-1900-svg-title">売却代金2,000万円。契約前日の残高1,900万円。通算対象となる損失0万円</title><text x="18" y="35" font-size="20" text-anchor="start" fill="var(--ink)">売却代金</text><rect x="18" y="47" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="47" width="166.66666666666666" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="67" font-size="20" text-anchor="end" fill="var(--ink)">2,000万円</text><text x="18" y="105" font-size="20" text-anchor="start" fill="var(--ink)">契約前日の残高</text><rect x="18" y="117" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="117" width="158.33333333333334" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="137" font-size="20" text-anchor="end" fill="var(--ink)">1,900万円</text><text x="18" y="175" font-size="20" text-anchor="start" fill="var(--ink)">通算対象となる損失</text><rect x="18" y="187" width="250.0" height="22" rx="0" fill="var(--line)" stroke="none"/><rect x="18" y="187" width="0.0" height="22" rx="0" fill="var(--teal)" stroke="none"/><text x="400" y="207" font-size="20" text-anchor="end" fill="var(--ink)">0万円</text></svg><dl class="tk-money-parts"><div><dt>譲渡損失</dt><dd>1,000万円</dd></div><div><dt>残高と代金の差</dt><dd>0万円</dd></div><div><dt>通算対象</dt><dd>0万円</dd></div></dl><figcaption>契約前日のローン残高1,900万円</figcaption></figure><p>残高を変えても、取得費等と売却代金が同じなら譲渡損失は変わりません。変わるのは残債型の制度の通算限度額です。残高と損失を同じ金額と見なさず、二段階に分けて読みます。</p></div><p data-tk-lab-status role="status" aria-live="polite"></p><details class="tk-lab-static"><summary>各条件の計算と理由をまとめて読む</summary><dl><dt>契約前日のローン残高2,300万円</dt><dd>減価償却等を調整した取得費3,000万円、譲渡費用0円、売却代金2,000万円で、譲渡損失は1,000万円です。売買契約日の前日の対象ローン残高が2,300万円なら、残高から売却代金を引いた額は300万円。通算限度額は負にせず300万円、損失との小さい方は300万円です。国内自宅、1月1日所有5年超、償還期間10年以上の対象ローン等、ほかの適用条件は全て満たすものとします。これは買換えを要しない残債型の制度についての例で、買換え型の制度と混同しません。</dd><dt>契約前日のローン残高2,700万円</dt><dd>減価償却等を調整した取得費3,000万円、譲渡費用0円、売却代金2,000万円で、譲渡損失は1,000万円です。売買契約日の前日の対象ローン残高が2,700万円なら、残高から売却代金を引いた額は700万円。通算限度額は負にせず700万円、損失との小さい方は700万円です。国内自宅、1月1日所有5年超、償還期間10年以上の対象ローン等、ほかの適用条件は全て満たすものとします。これは買換えを要しない残債型の制度についての例で、買換え型の制度と混同しません。</dd><dt>契約前日のローン残高1,900万円</dt><dd>減価償却等を調整した取得費3,000万円、譲渡費用0円、売却代金2,000万円で、譲渡損失は1,000万円です。売買契約日の前日の対象ローン残高が1,900万円なら、残高から売却代金を引いた額は-100万円。通算限度額は負にせず0万円、損失との小さい方は0万円です。残高を下回る価額での売却という条件を満たさないため、この制度で通算する額はありません。これは買換えを要しない残債型の制度についての例で、買換え型の制度と混同しません。</dd></dl></details><p class="tk-lab-note">図の条件変更は理解のための練習です。この操作は学習記録の得点には含めません。</p></section>

## 所得制限と申告を、損益通算と繰越控除に分ける

旧居のローン残高が売却額を超える制度では、当年の損益通算に合計所得金額の要件はありません。繰越控除では合計所得金額3,000万円を超える年はその年の適用ができないため、二つの段階を分けて読みます。3,000万円という数字を見つけただけで、全ての段階へ同じ制限を広げないでください。

必要書類を付けた確定申告と、繰越しに関する期限内申告・連続した申告等の条件も確認します。ローン残高の資料がいつのものか、居住の事実、所有期間、過去の特例利用も重要です。この二制度は住宅ローン控除と併用できる扱いがある一方、3,000万円特別控除や買換えの繰延べ等との適用関係には制約があります。同じ住宅に関する制度でも、名前だけで併用可否を判断しないようにします。

## 自分で解く　制度を選ぶために足りない資料を答える

「売却損500万円が出たので、給与所得から500万円を引ける」とする説明があり、他の資料はありません。この説明を判断するために何を確認するか、買換えを伴う制度と旧居ローンの制度を比較して答えてください。

<details><summary>解答と確認の順序を読む</summary><p>まず取得費・譲渡費用から損失を検証し、旧居の所有期間・居住・売却相手・過去の特例等を確認します。買換えを伴う制度なら新居の取得時期、面積、入居、年末の対象ローン等が必要です。旧居ローンの制度なら契約日前日の対象ローン残高と売却価額の差が必要で、損失全額が上限内かを比べます。資料がない段階で通算額を500万円と確定することはできません。</p></details>

## この章のまとめ

損失の計算、制度の適用、通算限度、当年の控除、翌年以後の繰越しを順に扱います。ローンが旧居と新居のどちらの条件か、残高をどの時点で確認するかを明記すると、似た制度の数字を取り違えにくくなります。

出典は国税庁[買換えを伴う譲渡損失](https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3370.htm)、[ローンが残る旧居の譲渡損失](https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3390.htm)。2026年4月1日現在法令等、確認日2026年11月21日。例では適用除外・所得の調整等を明示した簡略条件で計算し、個別申告書の記入は扱いません。
