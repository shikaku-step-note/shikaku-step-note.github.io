---
{
  "stableId": "ip-spreadsheet-aggregation",
  "qualification": "it-passport",
  "title": "表計算の条件付き集計：合計・件数・平均を検算する",
  "description": "条件列と集計列の行を対応させる。合計・件数・平均の目的と分母を区別する。分類を変えて明細と集計を照合する。理由と途中の考え方を、図・例題・練習問題で学びます。",
  "order": 56,
  "minutes": 85,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 17,
  "syllabus": [
    47
  ],
  "objectives": [
    "条件列と集計列の行を対応させる",
    "合計・件数・平均の目的と分母を区別する",
    "分類を変えて明細と集計を照合する"
  ],
  "prerequisite": "相対参照・絶対参照と、表計算の基本操作を確認してから進みます。",
  "keywords": [
    "条件付き集計",
    "合計範囲",
    "SUMIF",
    "COUNTIF",
    "ピボットテーブル",
    "ITパスポート"
  ],
  "glossary": [
    {
      "term": "条件付き集計",
      "definition": "指定した条件に合う行だけを選び、その値の合計や件数などを求める処理。"
    },
    {
      "term": "合計範囲",
      "definition": "合計や平均などの計算対象とするセルの範囲。条件を調べる範囲とは異なる場合があります。"
    },
    {
      "term": "SUMIF",
      "definition": "一つの条件に合うセルや、それに対応する行の数値を合計する表計算関数。"
    },
    {
      "term": "COUNTIF",
      "definition": "指定した条件を満たすセルの件数を数える表計算関数。"
    },
    {
      "term": "ピボットテーブル",
      "definition": "明細を分類項目ごとにまとめ、合計や件数等を切り口を変えて集計する機能。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-spreadsheet-aggregation-term-1",
      "term": "条件付き集計"
    },
    {
      "id": "ip-spreadsheet-aggregation-term-2",
      "term": "合計範囲"
    },
    {
      "id": "ip-spreadsheet-aggregation-term-3",
      "term": "SUMIF"
    },
    {
      "id": "ip-spreadsheet-aggregation-term-4",
      "term": "COUNTIF"
    },
    {
      "id": "ip-spreadsheet-aggregation-term-5",
      "term": "ピボットテーブル"
    }
  ]
}
---

## 一覧の各行を、条件に合うものだけ集めます

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-spreadsheet-aggregation-term-1">条件付き集計</a>は、一覧のすべてを足すのではなく、条件に合う行を選んで合計や件数を求める処理です。支店別の売上なら支店列で対象の行を選び、その行の金額を集めます。条件を判定する列と、合計する列は別でも構いませんが、行の対応は同じでなければなりません。

表引きは、コードなどで対応する行を見つけ、その行の一つの項目を取り出す用途に向いています。条件付き集計は、同じ区分に当てはまる複数の行を集める用途です。同じ商品コードが明細に何度も現れる場合、最初の一行だけを表引きしても、その商品の総売上にはなりません。

この章では、独自に作成した小さな明細を使い、選ぶ行と計算する値を追います。実際の試験で関数の定義や独自の表記が与えられた場合は、その定義を優先します。特定ソフトの関数名を知っているだけで、引数の意味を読み飛ばさないようにしてください。

<span id="aggregation-range"></span>
## 条件範囲と<a class="lesson-term" data-lesson-term href="#lesson-term-ip-spreadsheet-aggregation-term-2">合計範囲</a>は、同じ行の相手を見ます

表計算の<a class="lesson-term" data-lesson-term href="#lesson-term-ip-spreadsheet-aggregation-term-3">SUMIF</a>は、条件を調べる範囲、条件、対応する合計範囲を使います。例えばA2:A6が支店、C2:C6が金額なら、A2が条件に合うかを確認してC2を足し、A3ならC3、というように一対一で行を対応させます。範囲の始まりを一行ずらすと、別の取引の金額を足してしまいます。

<code>SUMIF(A2:A6,"北",C2:C6)</code>という表記なら、A列で「北」に一致する行のC列を合計します。この章では表示例に合わせ、文字列の条件を引用符で囲んでいます。条件に使うセルを参照する場合は、そのセルに何が入っているかも確認します。

### 基本例：北支店の売上を求める

A2:C6の明細では、北の行の金額が1,200円、2,000円、600円です。条件に合うのは三行なので、1,200＋2,000＋600＝3,800円になります。件数を求める<a class="lesson-term" data-lesson-term href="#lesson-term-ip-spreadsheet-aggregation-term-4">COUNTIF</a>なら3件です。同じ条件を使っていても、金額を足す処理と行数を数える処理は結果の意味が違います。

<figure id="ip-spreadsheet-aggregation-sales-sheet" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>売上一覧 A2:C6（独自の例）</strong></p><div class="table-scroll" role="region" tabindex="0" aria-label="集計に使う支店と商品区分と金額の明細"><table><caption>条件に合う行の金額を強調</caption><thead><tr><th scope="col">行</th><th scope="col">A 支店</th><th scope="col">B 区分</th><th scope="col">C 金額（円）</th></tr></thead><tbody><tr><th scope="row">2</th><td>北</td><td>文具</td><td><mark>1200</mark></td></tr><tr><th scope="row">3</th><td>南</td><td>文具</td><td>800</td></tr><tr><th scope="row">4</th><td>北</td><td>書籍</td><td><mark>2000</mark></td></tr><tr><th scope="row">5</th><td>南</td><td>書籍</td><td>1500</td></tr><tr><th scope="row">6</th><td>北</td><td>文具</td><td><mark>600</mark></td></tr></tbody></table></div></div><figcaption>条件を判定するA列と、足すC列を同じ行で結びます。色が見分けにくい場合も、本文の行番号と金額から追えます。</figcaption></figure>

合計範囲を誤ってC3:C7とすると、A2の北を見てC3の800円を足すなど、別行へ対応がずれます。計算エラーが出ずに数値が返ることもあるため、結果が数値になっただけでは正しさを保証できません。最初の条件セルと最初の合計セルが同じ取引を指すかを確認します。

### 件数と金額を、別の検算に使います

北の件数3、南の件数2なら、合計5件で元の明細数に戻ります。金額も北3,800円、南2,300円の合計6,100円が、全行の合計と一致します。この例では支店が北か南のどちらか一つに決まるため、二重に数える行も、分類から漏れる行もありません。

分類が重複できる場合や、空欄の区分がある場合は、この検算の前提が変わります。合計が合わなければ関数だけを疑うのではなく、分類の定義、空欄、重複、対象期間を順に確認します。総額が合った場合も、別の二箇所の誤りが相殺している可能性は残るため、代表的な明細との照合も必要です。

<figure id="ip-spreadsheet-aggregation-branch-graph" data-ip-visual-type="graph"><svg viewBox="0 0 320 240" width="320" height="240" role="img" aria-label="北と南の売上合計を同じ尺度で比較する棒グラフ" style="color:var(--ink)"><text x="160" y="25" fill="currentColor" font-size="17" text-anchor="middle">支店別の合計（架空の明細）</text><text x="28" y="76" fill="currentColor" font-size="20" text-anchor="middle">北</text><rect x="55" y="47" width="190" height="45" fill="var(--mint)" stroke="currentColor"/><text x="164" y="77" fill="currentColor" font-size="20" text-anchor="middle">3800円</text><text x="28" y="146" fill="currentColor" font-size="20" text-anchor="middle">南</text><rect x="55" y="117" width="115" height="45" fill="var(--blue)" stroke="currentColor"/><text x="164" y="147" fill="currentColor" font-size="20" text-anchor="middle">2300円</text><text x="160" y="220" fill="currentColor" font-size="15" text-anchor="middle">同じ金額には同じ長さを割り当てる</text></svg><figcaption>同じ明細から作った支店別の合計です。棒の長さは金額に比例し、北3,800円と南2,300円の大小を正しく示しています。</figcaption></figure>
<section class="ip-visual-lab" data-ip-lab id="ip-spreadsheet-aggregation-visual-lab"><h3>分類を切り替え、集計対象の行を確かめる</h3><p>同じ5行でも、どの列を条件に使うかで集める行が変わります。強調された金額を自分で足し、先に予測した件数・合計と比べてください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-spreadsheet-aggregation-case">比較する条件</label><select id="ip-spreadsheet-aggregation-case" data-ip-lab-choice><option value="0">支店が北</option><option value="1">支店が南</option><option value="2">商品区分が文具</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="A列が北の2・4・6行を選び、その同じ行のC列を足します。1,200＋2,000＋600＝3,800円、件数は3件です。条件列と合計列が違っても、対応する行はそろえます。" ><figure id="ip-spreadsheet-aggregation-state-0" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>売上一覧 A2:C6（独自の例）</strong></p><div class="table-scroll" role="region" tabindex="0" aria-label="集計に使う支店と商品区分と金額の明細"><table><caption>条件に合う行の金額を強調</caption><thead><tr><th scope="col">行</th><th scope="col">A 支店</th><th scope="col">B 区分</th><th scope="col">C 金額（円）</th></tr></thead><tbody><tr><th scope="row">2</th><td>北</td><td>文具</td><td><mark>1200</mark></td></tr><tr><th scope="row">3</th><td>南</td><td>文具</td><td>800</td></tr><tr><th scope="row">4</th><td>北</td><td>書籍</td><td><mark>2000</mark></td></tr><tr><th scope="row">5</th><td>南</td><td>書籍</td><td>1500</td></tr><tr><th scope="row">6</th><td>北</td><td>文具</td><td><mark>600</mark></td></tr></tbody></table></div></div><figcaption>支店が北</figcaption></figure><p>A列が北の2・4・6行を選び、その同じ行のC列を足します。1,200＋2,000＋600＝3,800円、件数は3件です。条件列と合計列が違っても、対応する行はそろえます。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="A列が南の3・5行を選びます。800＋1,500＝2,300円、件数は2件です。北3,800円と南2,300円を足すと、明細全体の6,100円へ戻ります。" hidden><figure id="ip-spreadsheet-aggregation-state-1" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>売上一覧 A2:C6（独自の例）</strong></p><div class="table-scroll" role="region" tabindex="0" aria-label="集計に使う支店と商品区分と金額の明細"><table><caption>条件に合う行の金額を強調</caption><thead><tr><th scope="col">行</th><th scope="col">A 支店</th><th scope="col">B 区分</th><th scope="col">C 金額（円）</th></tr></thead><tbody><tr><th scope="row">2</th><td>北</td><td>文具</td><td>1200</td></tr><tr><th scope="row">3</th><td>南</td><td>文具</td><td><mark>800</mark></td></tr><tr><th scope="row">4</th><td>北</td><td>書籍</td><td>2000</td></tr><tr><th scope="row">5</th><td>南</td><td>書籍</td><td><mark>1500</mark></td></tr><tr><th scope="row">6</th><td>北</td><td>文具</td><td>600</td></tr></tbody></table></div></div><figcaption>支店が南</figcaption></figure><p>A列が南の3・5行を選びます。800＋1,500＝2,300円、件数は2件です。北3,800円と南2,300円を足すと、明細全体の6,100円へ戻ります。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="今度はB列が条件です。2・3・6行のC列を足し、1,200＋800＋600＝2,600円となります。北だけの条件とは異なり、南の文具800円も含みます。" hidden><figure id="ip-spreadsheet-aggregation-state-2" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>売上一覧 A2:C6（独自の例）</strong></p><div class="table-scroll" role="region" tabindex="0" aria-label="集計に使う支店と商品区分と金額の明細"><table><caption>条件に合う行の金額を強調</caption><thead><tr><th scope="col">行</th><th scope="col">A 支店</th><th scope="col">B 区分</th><th scope="col">C 金額（円）</th></tr></thead><tbody><tr><th scope="row">2</th><td>北</td><td>文具</td><td><mark>1200</mark></td></tr><tr><th scope="row">3</th><td>南</td><td>文具</td><td><mark>800</mark></td></tr><tr><th scope="row">4</th><td>北</td><td>書籍</td><td>2000</td></tr><tr><th scope="row">5</th><td>南</td><td>書籍</td><td>1500</td></tr><tr><th scope="row">6</th><td>北</td><td>文具</td><td><mark>600</mark></td></tr></tbody></table></div></div><figcaption>商品区分が文具</figcaption></figure><p>今度はB列が条件です。2・3・6行のC列を足し、1,200＋800＋600＝2,600円となります。北だけの条件とは異なり、南の文具800円も含みます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>条件ごとの図の読み方と答え</summary><dl><dt>支店が北</dt><dd>A列が北の2・4・6行を選び、その同じ行のC列を足します。1,200＋2,000＋600＝3,800円、件数は3件です。条件列と合計列が違っても、対応する行はそろえます。</dd><dt>支店が南</dt><dd>A列が南の3・5行を選びます。800＋1,500＝2,300円、件数は2件です。北3,800円と南2,300円を足すと、明細全体の6,100円へ戻ります。</dd><dt>商品区分が文具</dt><dd>今度はB列が条件です。2・3・6行のC列を足し、1,200＋800＋600＝2,600円となります。北だけの条件とは異なり、南の文具800円も含みます。</dd></dl></details><p class="ip-lab-note">図の操作は理解のための練習で、学習記録の得点には含みません。</p></section>

<span id="aggregation-multiple"></span>
## 複数条件では「かつ」か「または」かを先に決めます

「北支店の文具売上」は、支店が北、かつ商品区分が文具という条件です。二つを同時に満たす2行の1,200円と600円を足し、1,800円になります。「北の全売上」と「文具の全売上」を足す方法では、北の文具を二重に数えるうえ、北の書籍と南の文具まで含んでしまいます。

### 標準例：AND条件の集計と、OR条件の二重計上

北かつ文具なら1,800円です。一方、北または文具なら、北の全売上3,800円と文具全体2,600円を一度足し、両方へ入る北の文具1,800円を引きます。3,800＋2,600−1,800＝4,600円です。該当する行は1,200円、800円、2,000円、600円で、この四つを直接足しても一致します。

複数条件の関数や集計表を読む際も、先に各行の採否を決めれば、関数名に頼らず結果を確かめられます。条件がANDなのかORなのかを日本語で言い換え、重複する行があるかを点検します。条件が複雑なほど、小さな明細を一行ずつ追う検算が役立ちます。

## 平均では、足した対象と分母をそろえます

平均は合計を件数などで割る量ですが、何を一件とするかで意味が変わります。この明細の北の一取引当たり売上は3,800÷3で約1,266.67円、南は2,300÷2で1,150円です。全体の一取引当たり平均は6,100÷5＝1,220円となります。

北の平均と南の平均を足して2で割ると、(3,800÷3＋2,300÷2)÷2で約1,208.33円となり、全体の1,220円とは一致しません。支店ごとの取引件数が3と2で違うのに、支店平均を同じ重みで扱ったためです。全体の合計と全体の件数をそれぞれ足してから割れば、各取引を同じ重みで扱えます。

### 応用例：異なる件数の平均から、全体を求める

別の架空データで、午前は2件、平均900円、午後は8件、平均1,400円とします。午前の合計は2×900＝1,800円、午後は8×1,400＝11,200円です。合計13,000円を全10件で割り、全体平均は1,300円となります。平均値を単純に足して2で割った1,150円は、午前と午後の二つの集団を同じ重みで比べた値で、一取引当たりの全体平均とは別です。

表示上の丸めにも注意します。元の数値を丸めた平均だけから合計を逆算すると、わずかにずれる場合があります。可能なら元の明細、少なくとも集計前の合計と件数へ戻って計算します。表で「平均の平均」を見たら、件数と重みを確認してください。

<span id="aggregation-data-quality"></span>
## 空欄・ゼロ・文字列の数字を区別します

0円は、数値としてゼロと記録されたデータです。空欄は値が記録されていない状態で、実際にゼロだったとは限りません。平均の分母へ入れるべきかも、業務上の意味とソフトの処理を確認します。未報告を0として平均に入れると、売上を実態より小さく見せる場合があります。

数値に見える「1200」が文字列として保存されている場合もあります。合計や数値の件数を数える関数で、そのセルがどのように扱われるかを確認します。ソフトや関数、直接入力と参照の違いで挙動が変わり得るため、外部データを読み込んだ後は、型と集計対象をそろえて点検します。

並べ替えるときは、一列だけを動かして別の列を置き去りにしないようにします。支店と金額の対応が壊れると、集計関数が正しくても別の支店の売上を足してしまいます。元データを保管し、行全体の対応、期間、重複コードなどを確認してから共有することが重要です。

## <a class="lesson-term" data-lesson-term href="#lesson-term-ip-spreadsheet-aggregation-term-5">ピボットテーブル</a>は、明細を複数の切り口で集めます

ピボットテーブルは、明細の分類項目を行や列へ配置し、合計や件数を集計する機能です。支店を行、商品区分を列、金額を合計の対象にすれば、北の文具1,800円、北の書籍2,000円、南の文具800円、南の書籍1,500円という交差した内訳が得られます。

行や列を入れ替えても元の明細が変わるわけではありません。見せる切り口が変わります。集計方法を合計から件数へ変えると、金額ではなく取引数の表になるため、値の意味も変わります。集計表を読んだら、どの明細、どの分類、どの集計方法を使ったかを確認します。

元データへ行を追加した際は、新しい行が参照範囲に入っているか、更新が必要かも点検します。表の見た目が整っていても、対象外の明細があれば最新の集計にはなりません。自動処理へ任せる場合ほど、元の件数・総額との照合を残すことが大切です。

## 自力で集計方法と結果を確認する

1. 本章の明細で「南または書籍」に当てはまる売上を求めてください。重複する行も説明します。
2. A2:A6を条件範囲、C3:C7を合計範囲にした式が数値を返しました。それだけでは正しいといえない理由を述べてください。
3. A群は4件で平均500円、B群は6件で平均1,000円です。全10件の平均を求めます。平均値の単純平均との違いも説明してください。
4. 最新明細は20行ですが、集計の参照範囲は18行のままです。関数がエラーにならない場合にも、何を照合すれば問題を見つけられますか。

<details><summary>解答と根拠を読む</summary><p>1は南2,300円＋書籍3,500円−南の書籍1,500円＝4,300円です。3行の800円・2,000円・1,500円を直接足しても同じです。南の書籍を二回数えないようにします。</p><p>2は対応する行が一つずれています。A2の条件にC3の金額が対応するため、別の取引を選んでしまいます。最初と最後の行の対応を含め、同じ明細を指すか確認します。</p><p>3は4×500＋6×1,000＝8,000円を10件で割り、800円です。平均500と1,000を同じ重みで平均した750円は、件数の違いを反映していません。</p><p>4は元明細の件数や総額、追加した行の含有を照合します。範囲外の2行が落ちても計算自体は成立し得るので、エラー表示だけを監視しても発見できません。</p></details>

## 集計した数字から、元の行へ戻れるようにします

何を条件とし、何を足したり数えたりしたかを分けて読むと、関数や表の形が変わっても考え方は共通です。集計表の総額と件数を明細へ戻して確認し、平均なら分母を言葉で説明してください。答えがもっともらしいだけでなく、選んだ行と処理の根拠を追えることが、表計算を安全に使う基礎になります。

## 出典と適用範囲

[IPA「ITパスポート試験 シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の項目47を参照しました。確認日：2026年11月28日。図と例題は独自に作成した学習用のものです。
