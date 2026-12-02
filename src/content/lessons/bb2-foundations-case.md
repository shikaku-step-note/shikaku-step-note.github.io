---
{
  "stableId": "bb2-foundations-case",
  "qualification": "boki-beginner",
  "title": "財産・利益・仕訳をつなぐ総合演習",
  "description": "小さな店の開業から月末までを追い、取引の判定、仕訳、財産と利益の照合を一つの事例で練習します。",
  "order": 5,
  "minutes": 100,
  "sample": false,
  "updated": "2026-12-02",
  "unit": 1,
  "syllabus": [
    1
  ],
  "subject": "basics",
  "objectives": [
    "取引の有無を判断して日付順に仕訳する",
    "現金の増減と利益を別に求める",
    "二つの方法で利益を検算する"
  ],
  "prerequisite": "ユニット1の財産・損益・取引・仕訳の4レッスンを先に学びます。",
  "keywords": [
    "貸借対照表",
    "損益計算書",
    "取引判定",
    "複合仕訳",
    "利益の検算"
  ],
  "glossary": [],
  "inlineGlossary": [
    {
      "id": "glossary-7521a51e1f",
      "term": "証ひょう",
      "definition": "取引の日付・金額・内容の根拠を確かめる書類です。"
    },
    {
      "id": "glossary-da848a2092",
      "term": "売掛金",
      "definition": "商品を売った代金を後日受け取る権利を記録する資産の勘定です。"
    },
    {
      "id": "glossary-62c156bd6b",
      "term": "純資産",
      "definition": "事業が持つ資産から負債を差し引いた残りです。"
    },
    {
      "id": "glossary-445fdce417",
      "term": "仕訳",
      "definition": "取引の内容を借方と貸方に分けて記録することです。"
    }
  ]
}
---

月末の表を作るときは、まず帳簿に書く出来事を選びます。注文書や見積書に金額が書かれていても、仕事も代金の受け払いもまだなければ、その時点で記録する変化があるかを確かめる必要があります。記録する取引が決まったら、変化した項目と金額を左右の欄に分けます。この記録が、前の章で学んだ**<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-445fdce417">仕訳</a>**です。

仕訳を集計すると、月末の資産と負債、月内の収益と費用を求められます。資産から負債を引いた額が<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-62c156bd6b">純資産</a>で、収益から費用を引いた額が利益です。純資産には、店主が店に入れた元手や、家計のために店から引き出した金額の影響も表れます。その二つを分けてから純資産の増減を調べると、収益・費用から計算した利益と照合できます。以下の設例では消費税を考えず、修理に使った費用は資料にある金額だけとします。

## 資料から記録する日を選ぶ

| 日付 | 出来事 |
| --- | --- |
| 1日 | 店主が開業資金として現金80,000円を出した |
| 2日 | 銀行から30,000円を借り、普通預金口座に入った |
| 4日 | 修理を25,000円で行う約束をした。まだ作業も入金もない |
| 9日 | 修理を終え、5,000円を現金で受け取り、残りは掛けとした |
| 15日 | 当月の店の家賃12,000円を普通預金から払った |
| 22日 | 借入元金6,000円と当月の利息300円を普通預金から払った |
| 28日 | 修理代の一部8,000円を普通預金で受け取った |

4日にはまだ、修理をしたことで代金を受け取る権利が生じていません。この例では、修理が終わった9日に売上を記録します。金額が書かれた資料でも、見積り、作業完了、入金では意味が異なります。「約束した日」「仕事が終わった日」「入金日」をまず分けてください。

<figure id="bb2-foundations-case-teaching-object" data-bb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 278" width="720" height="556" role="img" aria-label="銀行明細の見本 B-6。6日　入金20,000円。摘要：融資入金。貸付人：銀行。対応する資料：借入契約。独自見本" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><path d="M26 10h276l30 30v223H26Z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><path d="M302 10v30h30" fill="none" stroke="currentColor"/><text x="43" y="42" font-size="18" text-anchor="start" font-weight="700">銀行明細の見本 B-6</text><text x="44" y="79" font-size="17" text-anchor="start">6日　入金20,000円</text><text x="44" y="118" font-size="17" text-anchor="start">摘要：融資入金</text><text x="44" y="157" font-size="17" text-anchor="start">貸付人：銀行</text><text x="44" y="196" font-size="17" text-anchor="start">対応する資料：借入契約</text><g transform="translate(221 244) rotate(-12)"><rect x="-28" y="-24" width="112" height="34" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="28" y="0" font-size="17" text-anchor="middle">独自見本</text></g></g></svg><figcaption>条件を比べる練習の「20,000円を借入れ」に対応する独自資料です。入金の事実だけで売上とせず、摘要と契約から返済義務を確かめます。</figcaption></figure>

<section class="bb-visual-lab" id="bb2-foundations-case-visual-lab" data-bb-lab aria-labelledby="bb2-foundations-case-visual-lab-heading"><h3 id="bb2-foundations-case-visual-lab-heading">記録漏れを直すと、どの残高が変わるか</h3><p>修正前の資産100,000円、負債40,000円、純資産60,000円を出発点とします。互いに独立した三つの未記録取引を比べます。</p><fieldset data-bb-lab-controls hidden><legend>条件を比べる</legend><label for="bb2-foundations-case-visual-case-collect"><input type="radio" name="bb2-foundations-case-visual-case" id="bb2-foundations-case-visual-case-collect" value="collect" data-bb-lab-choice checked>売掛金10,000円を回収</label><label for="bb2-foundations-case-visual-case-loan"><input type="radio" name="bb2-foundations-case-visual-case" id="bb2-foundations-case-visual-case-loan" value="loan" data-bb-lab-choice>20,000円を借入れ</label><label for="bb2-foundations-case-visual-case-expense"><input type="radio" name="bb2-foundations-case-visual-case" id="bb2-foundations-case-visual-case-expense" value="expense" data-bb-lab-choice>当月家賃5,000円を支払</label></fieldset><div data-bb-lab-state="collect" data-bb-lab-label="売掛金10,000円を回収" data-bb-lab-summary="売掛金が10,000円減り現金が10,000円増えます。資産の内訳だけが変わり、資産総額100,000円は変わりません。"><figure id="bb2-foundations-case-visual-state-collect" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 314" width="720" height="628" role="img" aria-label="回収を記録した後。資産100000円、負債40000円、純資産60000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">回収を記録した後</text><text x="15" y="55" font-size="17" text-anchor="start">資産</text><text x="343" y="55" font-size="17" text-anchor="end">100,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="273.33" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">負債</text><text x="343" y="133" font-size="17" text-anchor="end">40,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="109.33" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="211" font-size="17" text-anchor="start">純資産</text><text x="343" y="211" font-size="17" text-anchor="end">60,000円</text><rect x="16" y="223" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="223" width="164.00" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="306" font-size="15" text-anchor="start">0円</text><text x="344" y="306" font-size="15" text-anchor="end">上限 120,000円</text></g></svg><figcaption>売掛金10,000円を回収</figcaption></figure><p>売掛金が10,000円減り現金が10,000円増えます。資産の内訳だけが変わり、資産総額100,000円は変わりません。</p></div><div data-bb-lab-state="loan" data-bb-lab-label="20,000円を借入れ" data-bb-lab-summary="現金と返済義務が20,000円ずつ増えます。純資産を増やすと、借入れを利益や元入れと取り違えています。" hidden><figure id="bb2-foundations-case-visual-state-loan" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 314" width="720" height="628" role="img" aria-label="借入れを記録した後。資産120000円、負債60000円、純資産60000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">借入れを記録した後</text><text x="15" y="55" font-size="17" text-anchor="start">資産</text><text x="343" y="55" font-size="17" text-anchor="end">120,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="328.00" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">負債</text><text x="343" y="133" font-size="17" text-anchor="end">60,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="164.00" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="211" font-size="17" text-anchor="start">純資産</text><text x="343" y="211" font-size="17" text-anchor="end">60,000円</text><rect x="16" y="223" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="223" width="164.00" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="306" font-size="15" text-anchor="start">0円</text><text x="344" y="306" font-size="15" text-anchor="end">上限 120,000円</text></g></svg><figcaption>20,000円を借入れ</figcaption></figure><p>現金と返済義務が20,000円ずつ増えます。純資産を増やすと、借入れを利益や元入れと取り違えています。</p></div><div data-bb-lab-state="expense" data-bb-lab-label="当月家賃5,000円を支払" data-bb-lab-summary="費用として計上する当月家賃の支払いです。現金と利益が5,000円減り、その結果純資産も5,000円減ります。" hidden><figure id="bb2-foundations-case-visual-state-expense" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 314" width="720" height="628" role="img" aria-label="家賃支払いを記録した後。資産95000円、負債40000円、純資産55000円。長さは金額に比例。各横軸は0円から同じ上限。" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="15" y="27" font-size="20" text-anchor="start" font-weight="700">家賃支払いを記録した後</text><text x="15" y="55" font-size="17" text-anchor="start">資産</text><text x="343" y="55" font-size="17" text-anchor="end">95,000円</text><rect x="16" y="67" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="67" width="259.67" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="133" font-size="17" text-anchor="start">負債</text><text x="343" y="133" font-size="17" text-anchor="end">40,000円</text><rect x="16" y="145" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="145" width="109.33" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="15" y="211" font-size="17" text-anchor="start">純資産</text><text x="343" y="211" font-size="17" text-anchor="end">55,000円</text><rect x="16" y="223" width="328" height="22" fill="none" stroke="currentColor"/><rect x="16" y="223" width="150.33" height="22" fill="var(--teal-bright)" fill-opacity=".65" stroke="currentColor"/><text x="16" y="306" font-size="15" text-anchor="start">0円</text><text x="344" y="306" font-size="15" text-anchor="end">上限 120,000円</text></g></svg><figcaption>当月家賃5,000円を支払</figcaption></figure><p>費用として計上する当月家賃の支払いです。現金と利益が5,000円減り、その結果純資産も5,000円減ります。</p></div><p data-bb-lab-status role="status"></p><details class="bb-lab-static"><summary>条件ごとの結果を読む</summary><dl><dt>売掛金10,000円を回収</dt><dd>売掛金が10,000円減り現金が10,000円増えます。資産の内訳だけが変わり、資産総額100,000円は変わりません。</dd><dt>20,000円を借入れ</dt><dd>現金と返済義務が20,000円ずつ増えます。純資産を増やすと、借入れを利益や元入れと取り違えています。</dd><dt>当月家賃5,000円を支払</dt><dd>費用として計上する当月家賃の支払いです。現金と利益が5,000円減り、その結果純資産も5,000円減ります。</dd></dl></details></section>

## 科目を選び、左右を決める

ここでは修理代を「売上」で記録します。各行で最初に、資産・負債・純資産・収益・費用の何が変わるかを考えます。

| 日付 | 借方 | 貸方 | 判断の根拠 |
| --- | --- | --- | --- |
| 1日 | 現金80,000 | 資本金80,000 | 資産の増加と、店主が出した元手 |
| 2日 | 普通預金30,000 | 借入金30,000 | 資産は増えるが返済義務も増える |
| 9日 | 現金5,000、売掛金20,000 | 売上25,000 | 仕事は全額分完了し、受け取り方だけが二つに分かれる |
| 15日 | 支払家賃12,000 | 普通預金12,000 | 当月の費用が生じ、預金が減る |
| 22日 | 借入金6,000、支払利息300 | 普通預金6,300 | 元金の返済は負債の減少。利息は費用 |
| 28日 | 普通預金8,000 | 売掛金8,000 | 受け取る権利を預金へ振り替える |

9日は左側が5,000＋20,000＝25,000円。22日は6,000＋300＝6,300円です。左右を合わせた後で、使った科目とその金額を出来事に戻って確認します。例えば28日に「普通預金8,000／売上8,000」と書いても左右は合いますが、売上を二度記録し、<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-da848a2092">売掛金</a>を減らし忘れます。

<figure id="bb2-foundations-case-aid-1"><svg viewBox="0 0 340 126" width="340" height="126" role="img" aria-label="修理完了時に売上25,000円を認識。現金5,000円、売掛金20,000円。後日の回収で売掛金8,000円が預金に移り、売上は変わらない。" style="display:block;max-width:100%;height:auto"><g fill="none" stroke="currentColor"><rect x="6" y="6" width="328" height="43" rx="5"/><rect x="6" y="72" width="328" height="43" rx="5"/><path d="M170 50v20m-5-6 5 6 5-6"/></g><g fill="currentColor" font-size="15" text-anchor="middle"><text x="170" y="23">9日　修理を完了：売上25,000円</text><text x="170" y="41">現金5,000円 ＋ 売掛金20,000円</text><text x="170" y="89">28日　売掛金の一部を回収</text><text x="170" y="107">売掛金から普通預金へ8,000円</text></g></svg><figcaption>9日に売上を記録し、28日には資産の内訳だけが変わります。売上の記録日とお金を受け取る日を指で追ってください。</figcaption></figure>

## 二つの表を組み立てて検算する

貸借対照表は、月末という一時点の財産とその調達の内訳を表します。現金は85,000円、普通預金は30,000−12,000−6,300＋8,000＝19,700円、売掛金は20,000−8,000＝12,000円です。資産は計116,700円。負債は借入金24,000円なので、純資産は116,700−24,000＝92,700円です。

損益計算書は、ひと月の収益・費用と利益を表します。売上25,000円から支払家賃12,000円と支払利息300円を引くと、利益は12,700円です。純資産92,700円から店主が出した元手80,000円を引いても12,700円になります。今回は開業月で月初純資産が0円、追加の出資はなく、引出しもありません。別の月にこの方法を使うなら、月初純資産と期間中の出資・引出しを確認します。

### 貸借対照表と損益計算書に並べる

| 月末の貸借対照表（円） | 金額 |
| --- | ---: |
| 資産：現金・普通預金・売掛金 | 116,700 |
| 負債：借入金 | 24,000 |
| 純資産：資本金80,000円と当月利益12,700円 | 92,700 |
| 負債と純資産の合計 | 116,700 |

| 当月の損益計算書（円） | 金額 |
| --- | ---: |
| 収益：売上 | 25,000 |
| 費用：支払家賃と支払利息 | 12,300 |
| 当月利益 | 12,700 |

貸借対照表では、資産の合計が負債と純資産の合計に一致するかを見ます。損益計算書では、収益から費用を引きます。表の対象は同じ店ですが、一方は月末時点、もう一方は月初から月末までの集計です。

手元の現金と預金の合計104,700円は利益ではありません。出資や借入れでお金が増え、元金の返済でお金が減ります。一方、月末時点でまだ受け取っていない12,000円は売掛金として残っています。

二つの表を照合できるのは、利益が店の純資産を増やす仕組みがあるからです。ただし、純資産が増えた理由には店主が持ち込んだ元手もあります。商売の結果だけを比べるには、まず期首と期末の純資産の差を取り、その差から追加の元手を除きます。途中で店主が家計用に引き出していれば、商売による減少とは別なので、引出額を足し戻します。

銀行から借りた資金は、資産と負債が同額増えるため、そもそも純資産の差には影響しません。現金が増えるという点が同じでも、利益の検算でどう扱うかは入金の理由によって変わります。

## 条件を変えて解く

28日の回収が翌月1日になったとします。月末の普通預金、売掛金、資産合計、当月利益はそれぞれどうなりますか。変わる項目と変わらない項目を予想してから答えを開きます。

<details><summary>仕訳と集計を確かめる</summary><p>28日の振替を当月には記録しないので、普通預金は19,700−8,000＝11,700円、売掛金は12,000＋8,000＝20,000円です。現金85,000円は変わりません。資産は85,000＋11,700＋20,000＝116,700円で同じです。9日の売上は変わらないため、当月利益も12,700円のままです。</p></details>

<span id="unit1-integrated-missing-payment"></span>

## 記録の抜けがあるときは、照合に使う資料を変える

収益と費用を集めた表と、資産・負債から作った表で利益が一致しても、二つの表が同じ帳簿から作られていれば、一つの取引を丸ごと書き忘れた誤りが両方に残る場合があります。そこで、入金や出金を確かめるときは、仕訳の集計表に加えて、銀行の明細や実際の現金の額も使います。資料の出どころを変えることで、帳簿の内側だけでは分からない差を見つけられます。

### 例題：銀行の明細から、店主の引出しと出金の抜けを読む

ある店の月初の財産は普通預金120,000円だけで、負債はありません。今月、店主が事業用の口座へ30,000円を追加で入れました。店は掛けで仕事を50,000円分終え、そのうち18,000円を同じ口座で回収しました。当月の費用14,000円は口座から支払い、店主は家計のために8,000円を口座から引き出しました。店主の追加の元手と引出しは資本金で記録し、消費税は考えません。

口座の残高は120,000＋30,000＋18,000－14,000－8,000＝146,000円です。仕事の代金のうち未回収の32,000円は売掛金に残ります。したがって月末の資産と純資産はいずれも178,000円です。収益と費用から求めた利益は50,000－14,000＝36,000円。純資産の増加58,000円から追加の元手30,000円を引き、家計への引出し8,000円を足しても36,000円になります。引出し分を足して戻すのは、商売による利益を求める前に、店主とのやり取りが純資産へ及ぼした影響を取り除くためです。

帳簿で14,000円の支払いを丸ごと記録し忘れた場合、預金は160,000円、利益は50,000円として集計されます。資産は192,000円となり、純資産の計算から出る利益も192,000－120,000－30,000＋8,000＝50,000円です。二つの利益が一致していても、銀行明細の残高146,000円とは14,000円の差があります。そこで出金明細から該当する支払いを見つけ、帳簿への記入を確かめます。

<section class="guided-lesson" id="bb2-foundations-case-first-use-practice" aria-labelledby="bb2-foundations-case-first-use-practice-title">
<h3 id="bb2-foundations-case-first-use-practice-title">途中で確認　店主の出し入れを除いて利益を求める</h3>
<p id="bb2-foundations-case-first-use-practice-prompt">月初の純資産は120,000円でした。月末の資産は174,000円、負債は35,000円です。当月中に店主が元手を18,000円入れ、家計用に11,000円引き出しました。商売の成果とこの二つの店主との取引のほかに純資産の増減がないとき、当月の利益は何円ですか。</p>
<form data-guided-practice data-expected="12000" data-guided-hint="資産と負債から月末の純資産を求め、次に商売以外の増減を取り除きます。" aria-labelledby="bb2-foundations-case-first-use-practice-title" aria-describedby="bb2-foundations-case-first-use-practice-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="bb2-foundations-case-first-use-practice-input">答え（円）</label>
<input id="bb2-foundations-case-first-use-practice-input" name="answer" type="text" inputmode="numeric" class="guided-number" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>月末純資産は174,000－35,000＝139,000円。この月の純資産の増加19,000円から元手18,000円を引き、生活費の引出し11,000円を戻すと、利益12,000円です。120,000＋18,000－11,000＋12,000＝139,000円と確かめられます。</p>
</details>
</section>

### 自分で確かめる：店主の引出しの記録だけが抜けた

元の例題で、費用の支払いは正しく記録しましたが、8,000円の家計への引出しだけを書かなかったとします。帳簿の預金残高と、収益から費用を差し引いて計算した利益はそれぞれいくらですか。誤りを見つける資料も挙げてください。

<details><summary>解答と考え方</summary><p>帳簿の預金残高は154,000円、利益は36,000円です。家計への引出しを記録すると減るのは普通預金と資本金で、店の費用には当たりません。銀行明細で残高146,000円と照合すると差8,000円が見つかります。元の出金記録が家計への引出しだと分かれば、借方に資本金8,000円、貸方に普通預金8,000円を書き、利益はそのままにします。</p></details>

## 別の店の資料で自分で解く

店主が現金60,000円を出しました。別の日に、作業を終えて代金18,000円のうち3,000円を現金で受け取り、残額は掛けとしました。その月の電気代4,000円を現金で支払い、ほかの取引はありません。月末の現金、売掛金、資産合計と利益を求め、元手と利益から資産の合計を検算してください。

<details><summary>途中計算と答えを見る</summary><p>現金は60,000＋3,000−4,000＝59,000円、売掛金は18,000−3,000＝15,000円です。資産は計74,000円。利益は売上18,000−水道光熱費4,000＝14,000円です。負債がないので、資本金60,000円と利益14,000円の合計74,000円が資産合計と一致します。</p></details>

## 取引を漏らしても左右が合うことがある

22日の支払い全体を記録し忘れると、帳簿上の普通預金は6,300円多く、借入金は6,000円多く、支払利息は300円少なくなります。それでも左右の合計には差が出ません。貸借の一致は金額を確かめる一つの手段です。漏れや重複を探すには、取引の日付と<a class="lesson-term" data-lesson-term href="#lesson-term-glossary-7521a51e1f">証ひょう</a>を仕訳に突き合わせます。

<span id="unit1-case-existing-shop"></span>

## 開業後の店では、月初残高と元手の動きも見る

前の設例は開業月だったので、月初の純資産は0円でした。すでに営業している店には前月から繰り越した財産と借金があります。また、月の途中で店主が元手を足したり、個人のために店から資金を引き出したりすることもあります。利益を求めるときは、商売による変化と店主との資金のやり取りを分けます。

小さな修理店の月初は、現金40,000円、普通預金60,000円、売掛金20,000円、借入金35,000円です。資産の合計は120,000円。返す義務35,000円を引くと、月初の純資産は85,000円です。以下はすべて円で、この設例では消費税を考えません。

| 日 | 資料 | 当月に何が変わったか |
| --- | --- | --- |
| 2日 | 店主が個人の資金15,000を店の普通預金へ入れた | 店の預金と元手が増えた |
| 4日 | 来月に機器を借りる契約を結んだ。引渡しも支払いもない | この条件では当日の記録を起こさない |
| 8日 | 修理を終えた。代金42,000のうち現金7,000を受け、残りは掛け | 現金と受取る権利が増え、売上が発生した |
| 13日 | 前月の売掛金11,000が普通預金に入った | 売掛金が預金に移った |
| 17日 | 当月の電気代9,000を現金払い | 現金が減り、当月の費用が発生した |
| 22日 | 普通預金から借入元金8,000と利息1,000を払った | 借入金が減り、利息だけが費用になった |
| 25日 | 店主が生活費として店の現金4,000を持ち出した | 店の現金と元手側の持分が減った |

この設例では店主による持出しを資本金勘定の減少で処理します。試験問題で処理方法や使用科目が指定されているときは、その指定に従います。

### 一件ずつ仕訳し、現金と利益を別に追う

| 日 | 借方 | 貸方 |
| --- | --- | --- |
| 2日 | 普通預金 15,000 | 資本金 15,000 |
| 4日 | 仕訳なし | 仕訳なし |
| 8日 | 現金 7,000、売掛金 35,000 | 売上 42,000 |
| 13日 | 普通預金 11,000 | 売掛金 11,000 |
| 17日 | 水道光熱費 9,000 | 現金 9,000 |
| 22日 | 借入金 8,000、支払利息 1,000 | 普通預金 9,000 |
| 25日 | 資本金 4,000 | 現金 4,000 |

8日の修理で受け取った7,000円だけを売上とすると、後日受け取る35,000円分が消えてしまいます。修理全体を終えたので、当月の売上は42,000円です。13日に受け取ったのは前月の売上の代金です。受け取った日に同じ売上を足しません。

22日に預金から出た9,000円も、全額が費用とは限りません。借入元金8,000円を返すと返済義務が減ります。資金を借りた対価である利息1,000円だけを費用にします。25日の持出しは店主個人の生活費なので、店が修理業務のために負担した費用とは区別します。

### 月末残高から、利益を別の方法で確かめる

- 現金は40,000＋7,000−9,000−4,000＝34,000円。
- 普通預金は60,000＋15,000＋11,000−9,000＝77,000円。
- 売掛金は20,000＋35,000−11,000＝44,000円。
- 資産合計は34,000＋77,000＋44,000＝155,000円。負債は35,000−8,000＝27,000円。月末純資産は128,000円です。

収益と費用からは、42,000−9,000−1,000＝32,000円の利益です。月末純資産からも、128,000−85,000−15,000＋4,000＝32,000円と求められます。出資は純資産を増やすので差し引き、店主の持出しは純資産を減らすので足し戻します。手元資金は月初100,000円から月末111,000円になりました。手元資金の増加11,000円と当月利益32,000円は、異なる変化を測っています。

<figure id="bb2-foundations-case-aid-2"><svg viewBox="0 0 340 153" width="340" height="153" role="img" aria-label="月初純資産85,000円から、追加出資15,000円と利益32,000円を加え、店主引出4,000円を引くと月末純資産128,000円になる。" style="display:block;max-width:100%;height:auto"><g fill="none" stroke="currentColor"><rect x="8" y="5" width="324" height="35" rx="4"/><path d="M170 41v13m-4-5 4 5 4-5"/><rect x="8" y="57" width="324" height="37" rx="4"/><path d="M170 95v13m-4-5 4 5 4-5"/><rect x="8" y="111" width="324" height="35" rx="4"/></g><g fill="currentColor" font-size="14" text-anchor="middle"><text x="170" y="28">月初純資産　85,000円</text><text x="170" y="80">出資＋15,000　利益＋32,000　引出し−4,000</text><text x="170" y="134">月末純資産　128,000円</text></g></svg><figcaption>純資産から利益を逆算するなら、出資と引出しの影響を取り除きます。図の中央のうち、商売の結果は利益の32,000円です。</figcaption></figure>

<span id="unit1-case-error-clinic"></span>

## 貸借が合う誤りを、元の資料から直す

13日の預金の入金を「普通預金11,000／売上11,000」とした場合、借方と貸方は同額です。どの金額が誤り、二つの表はどう変わるでしょうか。先に「銀行明細が示すこと」と「売掛金の記録が示すこと」を別々に考えてください。

<details>
<summary>誤りを見付ける手順と訂正後の数値</summary>
<p>普通預金は実際に増えたので借方は正しいです。前月の請求と照合すると、今回減ったのは既存の売掛金です。貸方を売上にすると、売掛金が11,000円多く残り、当月の収益と利益も11,000円多くなります。誤った帳簿では資産166,000円、純資産139,000円、利益43,000円となります。貸方を売掛金へ直すと、資産155,000円、純資産128,000円、利益32,000円に戻ります。</p>
<p>資産と負債・純資産の左右は、誤った帳簿でも合っています。二つの利益計算が同じ誤記を共有すれば、両方で43,000円になります。帳簿の数値同士を比べるだけでなく、入金の理由を請求記録に戻って確かめます。</p>
</details>

<span id="unit1-case-transfer"></span>

## 自分で解く：開業月と違う条件で損益を確かめる

別の店の月初は現金24,000円、普通預金35,000円、売掛金13,000円、借入金18,000円です。当月、店主が現金9,000円を追加出資し、修理代29,000円は全額掛けとしました。前月の売掛金のうち8,000円を普通預金で回収しました。当月の家賃11,000円を預金から支払い、借入元金6,000円と利息400円も預金から支払いました。店主の引出しはありません。仕訳し、月末純資産と当月利益を求めてください。入金8,000円を売上とした場合にも貸借が合うか考えます。

<details>
<summary>仕訳、月末残高、二通りの利益計算を見る</summary>
<p>借方／貸方の順に、現金9,000／資本金9,000、売掛金29,000／売上29,000、普通預金8,000／売掛金8,000、支払家賃11,000／普通預金11,000、借入金6,000と支払利息400／普通預金6,400です。</p>
<p>月末の現金33,000円、預金25,600円、売掛金34,000円で資産92,600円。借入金12,000円を引くと純資産80,600円です。月初純資産は24,000＋35,000＋13,000−18,000＝54,000円。利益は80,600−54,000−9,000＝17,600円で、29,000−11,000−400と一致します。入金を売上とすると貸借は合いますが、売掛金と利益がそれぞれ8,000円過大になります。</p>
</details>

## 出典・適用範囲

[日本商工会議所の簿記初級 出題範囲・内容](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30bokishokyu.pdf#page=1)の基本原理を参照。対象は2026年度適用範囲です。設例と資料は独自作成です。

## 次に進む前の確認

約束、仕事の完了、決済を区別します。収益・費用から利益を出した後、財産の増減から同じ利益になるかを調べます。次の章では、仕訳を勘定ごとの帳簿に移す手順を学びます。
