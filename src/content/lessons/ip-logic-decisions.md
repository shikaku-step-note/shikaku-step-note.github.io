---
{
  "stableId": "ip-logic-decisions",
  "qualification": "it-passport",
  "title": "集合と論理条件：かつ・または・否定を読み解く",
  "description": "条件文を集合と対応させて読む。否定と境界の扱いを説明する。重なりのある件数を正しく数える。理由と途中の考え方を、図・例題・練習問題で学びます。",
  "order": 38,
  "minutes": 75,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 13,
  "syllabus": [
    33
  ],
  "objectives": [
    "条件文を集合と対応させて読む",
    "否定と境界の扱いを説明する",
    "重なりのある件数を正しく数える"
  ],
  "prerequisite": "「2進数・集合と論理演算」で真と偽の区別を学んだ後に進みます。",
  "keywords": [
    "全体集合",
    "論理積",
    "論理和",
    "否定",
    "排他的論理和",
    "ITパスポート"
  ],
  "glossary": [
    {
      "term": "全体集合",
      "definition": "その問題で調べる対象をすべて集めた集合。否定や件数を考える基準になります。"
    },
    {
      "term": "論理積",
      "definition": "二つの条件がどちらも真のときにだけ真となる組合せ。AND、かつに対応します。"
    },
    {
      "term": "論理和",
      "definition": "二つの条件の少なくとも一方が真なら真となる組合せ。OR、またはに対応します。"
    },
    {
      "term": "否定",
      "definition": "ある条件の真と偽を反転させること。対象と境界を含めて反対の条件にします。"
    },
    {
      "term": "排他的論理和",
      "definition": "二つの条件のうち一方だけが真のときに真となる組合せ。両方が真のときは偽です。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-logic-decisions-term-1",
      "term": "全体集合"
    },
    {
      "id": "ip-logic-decisions-term-2",
      "term": "論理積"
    },
    {
      "id": "ip-logic-decisions-term-3",
      "term": "論理和"
    },
    {
      "id": "ip-logic-decisions-term-4",
      "term": "否定"
    },
    {
      "id": "ip-logic-decisions-term-5",
      "term": "排他的論理和"
    }
  ]
}
---

## 条件は、一人ずつ・一件ずつ判定するための基準です

論理条件は、ある対象が決められた基準を満たすかどうかを表します。「会員である」という条件なら、今調べている一人について、会員なら真、会員でなければ偽と判定します。真と偽は、その人の良し悪しを評価する言葉ではありません。条件が成立するかを二通りに区別するための値です。

条件を満たす対象だけを集めると、集合として表せます。集合は対象の集まりで、その中の一つ一つを要素と呼びます。会員をA、購入額が3,000円以上の人をBとすれば、同じ人がAにもBにも入ることがあります。条件を組み合わせる問題では、この重なりを落とさずに読むことが大切です。

ここでは、数や人など、問題で指定した対象だけを<a class="lesson-term" data-lesson-term href="#lesson-term-ip-logic-decisions-term-1">全体集合</a>とします。「会員ではない人」は、世界中の非会員を数える意味ではなく、その全体集合の中で会員に当てはまらない人です。先に全体集合を確認すると、<a class="lesson-term" data-lesson-term href="#lesson-term-ip-logic-decisions-term-4">否定</a>や割合の分母を取り違えにくくなります。

<span id="logic-and-or"></span>
## 「かつ」は両方、「または」は少なくとも片方を確かめます

二つの条件を「かつ」で結ぶ組合せを<a class="lesson-term" data-lesson-term href="#lesson-term-ip-logic-decisions-term-2">論理積</a>、ANDと呼びます。割引条件が「会員である、かつ、購入額が3,000円以上」であれば、会員でも購入額が足りなければ対象外です。購入額を満たしていても非会員なら対象外で、両方がそろったときだけ真になります。

これに対し、<a class="lesson-term" data-lesson-term href="#lesson-term-ip-logic-decisions-term-3">論理和</a>、ORは「少なくとも一方」が成立すれば真です。「会員である、または、購入額が3,000円以上」なら、非会員でも金額条件を満たせば対象になります。会員で金額も満たす人も含まれます。日常語の「どちらか」が片方だけを意味する場面とは区別してください。片方だけの成立を求める場合は<a class="lesson-term" data-lesson-term href="#lesson-term-ip-logic-decisions-term-5">排他的論理和</a>、XORです。

<figure id="ip-logic-decisions-condition-gate" data-ip-visual-type="relationship"><svg viewBox="0 0 320 230" width="320" height="230" role="img" aria-label="会員かつ購入額3000円以上の二つの条件が両方成立するときに割引を認める論理回路の模式図" style="color:var(--ink)"><path d="M15 55H115M15 135H115M115 30H165A65 65 0 0 1 165 160H115Z M230 95H302" fill="none" stroke="currentColor" stroke-width="2"/><text x="50" y="40" fill="currentColor" font-size="18" text-anchor="middle">会員</text><text x="56" y="163" fill="currentColor" font-size="17" text-anchor="middle">3,000円以上</text><text x="163" y="105" fill="currentColor" font-size="22" text-anchor="middle">AND</text><text x="267" y="80" fill="currentColor" font-size="18" text-anchor="middle">割引</text><text x="160" y="207" fill="currentColor" font-size="16" text-anchor="middle">二つの条件がそろったときだけ出力</text></svg><figcaption>ANDの図形は二つの入力条件を一つの結論へまとめる関係を示します。左の線は処理の順番ではなく、それぞれ独立に判定する条件です。</figcaption></figure>

| A | B | AかつB | AまたはB | AとBの片方だけ |
| --- | --- | --- | --- | --- |
| 偽 | 偽 | 偽 | 偽 | 偽 |
| 偽 | 真 | 偽 | 真 | 真 |
| 真 | 偽 | 偽 | 真 | 真 |
| 真 | 真 | 真 | 真 | 偽 |

この表は真理値表です。四つの組合せをすべて並べることで、思いついた一例だけでは見落とす違いを確認できます。特に最後の行を比べると、ORとXORが同じでないことが分かります。判定条件を書き換えたときも、変更前後の四行を比べれば意味の変化を点検できます。

### 基本例：会員と購入額を別々に判定する

会員の花さんの購入額は2,400円、非会員の森さんは3,500円、会員の北さんは4,000円でした。「会員かつ3,000円以上」なら対象は北さんだけです。花さんは金額が足りず、森さんは会員でないため、どちらも一方の条件しか満たしません。

条件をORに変えると三人とも対象になります。花さんは会員条件、森さんは金額条件、北さんは両条件を満たすからです。条件の片方だけを見て結論を出すのではなく、各人についてAとBの真偽を先に書き、その二つを結合します。そうすると、購入額が大きい人だけを選ぶ、といった別の基準が紛れ込みません。

### 数の集合でも同じ判断になります

全体集合を1から8までの整数とし、Aを偶数、Bを5以上の数とします。Aは2・4・6・8、Bは5・6・7・8です。ANDに対応する共通部分は6と8、ORに対応する和集合は2・4・5・6・7・8となります。AとBに共通する6と8を、和集合で二回数えることはありません。

<figure id="ip-logic-decisions-set-picture" data-ip-visual-type="spatial"><svg viewBox="0 0 320 230" width="320" height="230" role="img" aria-label="1から8の要素のうち条件に合う番号に二重の輪を付けた集合の図" style="color:var(--ink)"><circle cx="45" cy="55" r="25" fill="var(--paper)" stroke="currentColor"/><text x="45" y="62" fill="currentColor" font-size="23" text-anchor="middle">1</text><circle cx="121" cy="55" r="25" fill="var(--paper)" stroke="currentColor"/><text x="121" y="62" fill="currentColor" font-size="23" text-anchor="middle">2</text><circle cx="197" cy="55" r="25" fill="var(--paper)" stroke="currentColor"/><text x="197" y="62" fill="currentColor" font-size="23" text-anchor="middle">3</text><circle cx="273" cy="55" r="25" fill="var(--paper)" stroke="currentColor"/><text x="273" y="62" fill="currentColor" font-size="23" text-anchor="middle">4</text><circle cx="45" cy="135" r="25" fill="var(--paper)" stroke="currentColor"/><text x="45" y="142" fill="currentColor" font-size="23" text-anchor="middle">5</text><circle cx="121" cy="135" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="121" cy="135" r="21" fill="none" stroke="currentColor"/><text x="121" y="142" fill="currentColor" font-size="23" text-anchor="middle">6</text><circle cx="197" cy="135" r="25" fill="var(--paper)" stroke="currentColor"/><text x="197" y="142" fill="currentColor" font-size="23" text-anchor="middle">7</text><circle cx="273" cy="135" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="273" cy="135" r="21" fill="none" stroke="currentColor"/><text x="273" y="142" fill="currentColor" font-size="23" text-anchor="middle">8</text><text x="160" y="210" fill="currentColor" font-size="18" text-anchor="middle">二重の輪＝条件を満たす要素</text></svg><figcaption>全体集合は1～8。Aは偶数、Bは5以上の数です。AとBの両方に入る6と8を二重の輪で示しました。色だけに頼らず、選ばれた番号も確認します。</figcaption></figure>
<section class="ip-visual-lab" data-ip-lab id="ip-logic-decisions-visual-lab"><h3>「かつ」「または」「ではない」を同じ要素で比べる</h3><p>Aを偶数、Bを5以上の数とします。条件を変える前に、6が残るか、5が加わるかを予測してください。条件の言い換えで選ばれる集合が変わります。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-logic-decisions-case-0"><input id="ip-logic-decisions-case-0" type="radio" name="ip-logic-decisions-case" value="0" data-ip-lab-choice checked>AかつB</label><label for="ip-logic-decisions-case-1"><input id="ip-logic-decisions-case-1" type="radio" name="ip-logic-decisions-case" value="1" data-ip-lab-choice >AまたはB</label><label for="ip-logic-decisions-case-2"><input id="ip-logic-decisions-case-2" type="radio" name="ip-logic-decisions-case" value="2" data-ip-lab-choice >Aではない</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="偶数である条件と5以上である条件を両方満たす必要があります。6と8の2個です。4は偶数でも5未満、5は5以上でも奇数なので入りません。" ><figure id="ip-logic-decisions-state-0" data-ip-visual-type="spatial"><svg viewBox="0 0 320 230" width="320" height="230" role="img" aria-label="1から8の要素のうち条件に合う番号に二重の輪を付けた集合の図" style="color:var(--ink)"><circle cx="45" cy="55" r="25" fill="var(--paper)" stroke="currentColor"/><text x="45" y="62" fill="currentColor" font-size="23" text-anchor="middle">1</text><circle cx="121" cy="55" r="25" fill="var(--paper)" stroke="currentColor"/><text x="121" y="62" fill="currentColor" font-size="23" text-anchor="middle">2</text><circle cx="197" cy="55" r="25" fill="var(--paper)" stroke="currentColor"/><text x="197" y="62" fill="currentColor" font-size="23" text-anchor="middle">3</text><circle cx="273" cy="55" r="25" fill="var(--paper)" stroke="currentColor"/><text x="273" y="62" fill="currentColor" font-size="23" text-anchor="middle">4</text><circle cx="45" cy="135" r="25" fill="var(--paper)" stroke="currentColor"/><text x="45" y="142" fill="currentColor" font-size="23" text-anchor="middle">5</text><circle cx="121" cy="135" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="121" cy="135" r="21" fill="none" stroke="currentColor"/><text x="121" y="142" fill="currentColor" font-size="23" text-anchor="middle">6</text><circle cx="197" cy="135" r="25" fill="var(--paper)" stroke="currentColor"/><text x="197" y="142" fill="currentColor" font-size="23" text-anchor="middle">7</text><circle cx="273" cy="135" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="273" cy="135" r="21" fill="none" stroke="currentColor"/><text x="273" y="142" fill="currentColor" font-size="23" text-anchor="middle">8</text><text x="160" y="210" fill="currentColor" font-size="18" text-anchor="middle">二重の輪＝条件を満たす要素</text></svg><figcaption>AかつB</figcaption></figure><p>偶数である条件と5以上である条件を両方満たす必要があります。6と8の2個です。4は偶数でも5未満、5は5以上でも奇数なので入りません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="どちらか一方でも満たせば入るため、2・4・5・6・7・8の6個です。両方を満たす6と8も入ります。「片方だけ」とは違い、両方の成立を排除しません。" hidden><figure id="ip-logic-decisions-state-1" data-ip-visual-type="spatial"><svg viewBox="0 0 320 230" width="320" height="230" role="img" aria-label="1から8の要素のうち条件に合う番号に二重の輪を付けた集合の図" style="color:var(--ink)"><circle cx="45" cy="55" r="25" fill="var(--paper)" stroke="currentColor"/><text x="45" y="62" fill="currentColor" font-size="23" text-anchor="middle">1</text><circle cx="121" cy="55" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="121" cy="55" r="21" fill="none" stroke="currentColor"/><text x="121" y="62" fill="currentColor" font-size="23" text-anchor="middle">2</text><circle cx="197" cy="55" r="25" fill="var(--paper)" stroke="currentColor"/><text x="197" y="62" fill="currentColor" font-size="23" text-anchor="middle">3</text><circle cx="273" cy="55" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="273" cy="55" r="21" fill="none" stroke="currentColor"/><text x="273" y="62" fill="currentColor" font-size="23" text-anchor="middle">4</text><circle cx="45" cy="135" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="45" cy="135" r="21" fill="none" stroke="currentColor"/><text x="45" y="142" fill="currentColor" font-size="23" text-anchor="middle">5</text><circle cx="121" cy="135" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="121" cy="135" r="21" fill="none" stroke="currentColor"/><text x="121" y="142" fill="currentColor" font-size="23" text-anchor="middle">6</text><circle cx="197" cy="135" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="197" cy="135" r="21" fill="none" stroke="currentColor"/><text x="197" y="142" fill="currentColor" font-size="23" text-anchor="middle">7</text><circle cx="273" cy="135" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="273" cy="135" r="21" fill="none" stroke="currentColor"/><text x="273" y="142" fill="currentColor" font-size="23" text-anchor="middle">8</text><text x="160" y="210" fill="currentColor" font-size="18" text-anchor="middle">二重の輪＝条件を満たす要素</text></svg><figcaption>AまたはB</figcaption></figure><p>どちらか一方でも満たせば入るため、2・4・5・6・7・8の6個です。両方を満たす6と8も入ります。「片方だけ」とは違い、両方の成立を排除しません。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="全体集合1～8の中からAに入る偶数を除きます。残るのは1・3・5・7です。全体集合を決めずに「Aではない要素の数」を数えることはできません。" hidden><figure id="ip-logic-decisions-state-2" data-ip-visual-type="spatial"><svg viewBox="0 0 320 230" width="320" height="230" role="img" aria-label="1から8の要素のうち条件に合う番号に二重の輪を付けた集合の図" style="color:var(--ink)"><circle cx="45" cy="55" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="45" cy="55" r="21" fill="none" stroke="currentColor"/><text x="45" y="62" fill="currentColor" font-size="23" text-anchor="middle">1</text><circle cx="121" cy="55" r="25" fill="var(--paper)" stroke="currentColor"/><text x="121" y="62" fill="currentColor" font-size="23" text-anchor="middle">2</text><circle cx="197" cy="55" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="197" cy="55" r="21" fill="none" stroke="currentColor"/><text x="197" y="62" fill="currentColor" font-size="23" text-anchor="middle">3</text><circle cx="273" cy="55" r="25" fill="var(--paper)" stroke="currentColor"/><text x="273" y="62" fill="currentColor" font-size="23" text-anchor="middle">4</text><circle cx="45" cy="135" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="45" cy="135" r="21" fill="none" stroke="currentColor"/><text x="45" y="142" fill="currentColor" font-size="23" text-anchor="middle">5</text><circle cx="121" cy="135" r="25" fill="var(--paper)" stroke="currentColor"/><text x="121" y="142" fill="currentColor" font-size="23" text-anchor="middle">6</text><circle cx="197" cy="135" r="25" fill="var(--mint)" stroke="currentColor"/><circle cx="197" cy="135" r="21" fill="none" stroke="currentColor"/><text x="197" y="142" fill="currentColor" font-size="23" text-anchor="middle">7</text><circle cx="273" cy="135" r="25" fill="var(--paper)" stroke="currentColor"/><text x="273" y="142" fill="currentColor" font-size="23" text-anchor="middle">8</text><text x="160" y="210" fill="currentColor" font-size="18" text-anchor="middle">二重の輪＝条件を満たす要素</text></svg><figcaption>Aではない</figcaption></figure><p>全体集合1～8の中からAに入る偶数を除きます。残るのは1・3・5・7です。全体集合を決めずに「Aではない要素の数」を数えることはできません。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>条件ごとの図の読み方と答え</summary><dl><dt>AかつB</dt><dd>偶数である条件と5以上である条件を両方満たす必要があります。6と8の2個です。4は偶数でも5未満、5は5以上でも奇数なので入りません。</dd><dt>AまたはB</dt><dd>どちらか一方でも満たせば入るため、2・4・5・6・7・8の6個です。両方を満たす6と8も入ります。「片方だけ」とは違い、両方の成立を排除しません。</dd><dt>Aではない</dt><dd>全体集合1～8の中からAに入る偶数を除きます。残るのは1・3・5・7です。全体集合を決めずに「Aではない要素の数」を数えることはできません。</dd></dl></details><p class="ip-lab-note">図の操作は理解のための練習で、学習記録の得点には含みません。</p></section>

<span id="logic-negation"></span>
## 否定では、不等号の境界も反対にします

否定は条件の真と偽を反転させる操作です。「購入額が3,000円以上」の否定は「3,000円未満」であり、「3,000円以下」ではありません。ちょうど3,000円は元の条件を満たすので、否定した側には入らないためです。数直線や具体的な境界値を使うと、この違いを確認できます。

複合条件を否定する場合は、どこまでを否定するかを明確にします。「AかつB」という条件全体の否定は、Bだけを否定した「Aかつ、Bではない」とは異なります。AとBの両方がそろう状態以外を選ぶので、「Aではない、またはBではない」です。これがド・モルガンの法則の一つです。反対に「AまたはB」の全体を否定すると「Aではない、かつBではない」になります。

元のAND条件が偽になるのは、Aだけ不足、Bだけ不足、両方不足の三通りです。そこで不足側をORで集めます。元のOR条件が偽になるのは両方とも不足する一通りしかないので、こちらは不足側をANDで結びます。公式の記号を覚えるだけでなく、元の条件が成立しない組合せを確かめると、変換の理由が見えてきます。

### 標準例：受付できない申込みを漏れなく選ぶ

受付条件を「年齢18歳以上、かつ、必要書類を提出済み」とします。受け付けられない条件は「18歳未満、または、必要書類が未提出」です。17歳で書類を出した人も、20歳で書類を出していない人も、元の条件の一方が不足するので受付できません。

ここで「18歳未満かつ未提出」と書くと、両方不足した人だけを選ぶことになります。20歳で未提出の人を見逃してしまうため、元の受付条件の否定になりません。変換した式に具体的な一人を当てはめ、元の式と必ず反対の判定になるか確認するのが、独立した点検方法です。

## 件数は、重なりを一度だけ数えます

二つの集合AとBのどちらかに属する件数は、Aの件数とBの件数の合計から、両方に属する件数を引いて求めます。合計だけでは、共通する要素を二回足しているからです。式にすると「AまたはBの件数＝Aの件数＋Bの件数−AかつBの件数」となります。

### 応用例：アンケートの集計と「どちらでもない」

回答者80人のうち、資格Aを学ぶ人が38人、資格Bを学ぶ人が31人、両方を学ぶ人が12人でした。少なくとも一方を学ぶ人は38＋31−12＝57人です。全体80人から57人を引いた23人が、どちらも学んでいません。

Aだけの人数は38−12＝26人、Bだけは31−12＝19人です。26＋12＋19＋23＝80と全体に戻るので、集計に漏れや二重計上がないことも確認できます。二つの回答欄の割合をそのまま足して100%を超えたとしても、複数回答なら直ちに誤りとは限りません。集合が重なる設問かを先に読みます。

一方、ORで求めた57人を分母にして「Aを学ぶ人の割合」を計算すると、回答者全体に対する割合ではなくなります。何を全体とした割合かを明示しなければ、正しい計算でも違う問いに答えることになります。

<span id="logic-independent"></span>
## 自力で確認する

1. ある研修の修了条件は「出席率80%以上、かつ、確認試験60点以上」です。修了しない条件を日本語で書いてください。出席率がちょうど80%、試験59点の人も判定します。
2. 100人のうち、サービスAの利用者が54人、Bの利用者が39人、両方の利用者が17人です。AまたはB、Aだけ、どちらも利用しない人数を求めます。
3. 「暗証番号が一致する、または、復旧コードが一致する」を、片方だけ一致したときに限る条件へ変えると、どの組合せの結果が変わりますか。

<details><summary>解答と理由を読む</summary>
<p>1は「出席率80%未満、または、確認試験60点未満」です。出席80%は出席条件を満たしますが、59点は試験条件を満たさないので修了しません。不足をANDで結ぶとこの人を拾えず、誤りになります。</p>
<p>2は54＋39−17＝76人、54−17＝37人、100−76＝24人です。Bだけは39−17＝22人なので、37＋17＋22＋24＝100と検算できます。</p>
<p>3は両方が一致した組合せです。通常のORなら真ですが、片方だけを認めるXORでは偽になります。どちらも一致しない組合せと、一方だけ一致する二つの組合せの結果は変わりません。実際の認証方針を決める例ではなく、論理条件の違いを確認するための練習です。</p>
</details>

## 条件文を読むときの順序

まず何を対象に調べるかを決め、条件を一つずつ真偽に分けます。その後でAND・OR・否定を適用し、境界の値と両方成立する場合を確認します。件数を問われたときは共通部分の二重計上を除き、最後に全体の件数へ戻して点検してください。

## 出典と適用範囲

[IPA「ITパスポート試験 シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の項目33を参照しました。確認日：2026年11月28日。図と例題は独自に作成した学習用のものです。
