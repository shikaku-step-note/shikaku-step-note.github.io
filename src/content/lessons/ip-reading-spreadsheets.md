---
{
  "stableId": "ip-reading-spreadsheets",
  "qualification": "it-passport",
  "title": "表計算の読解演習：数式を写して検算する",
  "description": "相対・絶対・複合参照の移動を図で追い、条件付き集計と売上の計算を検算します。",
  "unit": 17,
  "order": 54,
  "minutes": 83,
  "syllabus": [
    47
  ],
  "prerequisite": "「オフィスツールとOSS」のセル、数式、参照の基礎を先に学びます。",
  "keywords": [
    "表計算",
    "絶対参照",
    "複合参照",
    "条件付き集計",
    "検算"
  ],
  "objectives": [
    "数式を横・縦にコピーした結果を説明する",
    "条件付き集計の対象を読み、誤った参照を検算で見つける"
  ],
  "glossary": [],
  "sample": false,
  "updated": "2026-11-28",
  "inlineGlossary": [
    {
      "id": "mixed-reference",
      "term": "複合参照",
      "definition": "列と行のうち片方だけを固定する参照です。$B3 は列を固定し、B$3 は行を固定します。"
    },
    {
      "id": "conditional-sum",
      "term": "条件付き合計",
      "definition": "指定した条件を満たす行などだけを選び、対応する数値を足し合わせる計算です。"
    },
    {
      "id": "inclusive-lower-bound",
      "term": "以上",
      "definition": "基準と同じ値も含めて、それより大きい値を対象にします。例えば900円以上には900円が入ります。"
    }
  ]
}
---

## コピーで何が動くかを一つずつ考える

表計算の参照は列の文字と行の番号でできています。式を1列右へコピーすると、固定していない列は1列右へ動きます。2行下なら固定していない行が2行動きます。列と行を別々に考えると、片方だけ固定する<a class="lesson-term" data-lesson-term href="#lesson-term-mixed-reference">複合参照</a>でも混乱しません。

| 元の参照 | 列の扱い | 行の扱い | 1列右、2行下へコピー |
| --- | --- | --- | --- |
| B3 | 動く | 動く | C5 |
| $B3 | 固定 | 動く | $B5 |
| B$3 | 動く | 固定 | C$3 |
| $B$3 | 固定 | 固定 | $B$3 |


<span id="ip-reading-spreadsheets-upgrade-foundations"></span>

## 固定する位置を、表の意味から決める

式をコピーするときは、列と行を別々に追います。相対参照はコピーした移動量に合わせて変わり、$を付けた列や行は固定します。$B3なら列Bを固定して行3は移動し、C$1なら行1を固定して列Cは移動します。$があるからセル全体が固定、という読み方はできません。

どこを固定するかは、元の表で何を同じに使い続けたいかから決めます。単価がB列に並び、数量が1行に並ぶ表なら、縦に移動しても単価はB列、横に移動しても数量は1行です。この二つの条件を式へ表すと、単価は$B3、数量はC$1という形になります。

### 例題　縦、横、両方の移動を分けて検算する

C3へ=$B3*C$1と書き、B3が100、C1が2なら200です。一行下のC4へコピーすると、相対の行3だけが4へ動き、=$B4*C$1になります。B4が150なら300。さらに元のC3から一列右・一行下のD4へコピーすれば、列CもDへ動いて=$B4*D$1です。D1が3なら450になります。

もしB列を固定せずB3*C$1にすると、右へコピーした単価の参照もC列へ移ります。元のセルではたまたま正しくても、配った先で違う種類の値を単価として使うおそれがあります。縦と横の両方へ一度ずつ写し、参照先の値が何を表すかまで確認すると、この誤りを発見しやすくなります。

以下の本文では、条件を満たす行を選ぶ方法や、参照の変化による集計の違いを扱います。表引きと条件集計は後の独立章でも学びますが、セルの位置と値の意味を結び付ける基本は共通です。式を写した後の数値だけを見ず、どの行と列を使ったかを検算へ残します。

<figure id="ip-reading-spreadsheets-copy-grid" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 302" width="480" height="453" role="img" aria-label="単価はB3が100、B4が150。数量はC1が2、D1が3。選んだセルC3の式は=$B3*C$1" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="20" y="30" width="280" height="210" fill="var(--paper)" stroke="currentColor" /><line x1="20" y1="30" x2="20" y2="240" stroke="currentColor" /><line x1="60" y1="30" x2="60" y2="240" stroke="currentColor" /><line x1="140" y1="30" x2="140" y2="240" stroke="currentColor" /><line x1="220" y1="30" x2="220" y2="240" stroke="currentColor" /><line x1="300" y1="30" x2="300" y2="240" stroke="currentColor" /><line x1="20" y1="30" x2="300" y2="30" stroke="currentColor" /><line x1="20" y1="70" x2="300" y2="70" stroke="currentColor" /><line x1="20" y1="112" x2="300" y2="112" stroke="currentColor" /><line x1="20" y1="154" x2="300" y2="154" stroke="currentColor" /><line x1="20" y1="196" x2="300" y2="196" stroke="currentColor" /><line x1="20" y1="240" x2="300" y2="240" stroke="currentColor" /><text x="100" y="57" text-anchor="middle" font-size="16">B</text><text x="180" y="57" text-anchor="middle" font-size="16">C</text><text x="260" y="57" text-anchor="middle" font-size="16">D</text><text x="40" y="97" text-anchor="middle" font-size="16">1</text><text x="40" y="139" text-anchor="middle" font-size="16">…</text><text x="40" y="181" text-anchor="middle" font-size="16">3</text><text x="40" y="223" text-anchor="middle" font-size="16">4</text><text x="100" y="97" text-anchor="middle" font-size="16">単価</text><text x="180" y="97" text-anchor="middle" font-size="16">2</text><text x="260" y="97" text-anchor="middle" font-size="16">3</text><text x="100" y="181" text-anchor="middle" font-size="16">100</text><text x="180" y="181" text-anchor="middle" font-size="16">200</text><text x="260" y="181" text-anchor="middle" font-size="16">300</text><text x="100" y="223" text-anchor="middle" font-size="16">150</text><text x="180" y="223" text-anchor="middle" font-size="16">300</text><text x="260" y="223" text-anchor="middle" font-size="16">450</text><rect x="141" y="155" width="78" height="40" fill="none" stroke="currentColor" stroke-width="3"/><text x="160" y="278" text-anchor="middle" font-size="18">C3 =$B3*C$1</text></g></svg><figcaption>列Bを単価、行1を数量に固定すると、縦へコピーしたときは単価の行、横へコピーしたときは数量の列が変わります。</figcaption></figure><figure id="ip-reading-spreadsheets-amount-comparison" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 221" width="480" height="331.5" role="img" aria-label="参照先に対応する計算結果。C3200円,C4300円,D4450円" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="23" text-anchor="start" font-size="16">参照先に対応する計算結果</text><text x="12" y="69" text-anchor="start" font-size="16">C3</text><rect x="76" y="52" width="92.44444444444444" height="24" fill="var(--mint)" stroke="currentColor" /><text x="168.44444444444446" y="95" text-anchor="end" font-size="14">200円</text><text x="12" y="121" text-anchor="start" font-size="16">C4</text><rect x="76" y="104" width="138.66666666666666" height="24" fill="var(--blue)" stroke="currentColor" /><text x="214.66666666666666" y="147" text-anchor="end" font-size="14">300円</text><text x="12" y="173" text-anchor="start" font-size="16">D4</text><rect x="76" y="156" width="208.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="284.0" y="199" text-anchor="end" font-size="14">450円</text></g></svg><figcaption>C3は100×2、C4は150×2、D4は150×3です。式の見た目だけでなく、参照した具体的な値から結果を検算します。</figcaption></figure>

<section class="ip-visual-lab" id="ip-reading-spreadsheets-visual-lab" data-ip-lab aria-labelledby="ip-reading-spreadsheets-visual-title"><h3 id="ip-reading-spreadsheets-visual-title">コピー先を変え、参照する行と列を追う</h3><p>単価をB列、数量を1行に置いた表です。元のC3の式=$B3*C$1をコピーします。枠は結果のセルで、式に残る$の位置を確認してください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-reading-spreadsheets-choice">変える条件</label><select id="ip-reading-spreadsheets-choice" data-ip-lab-choice><option value="0">元のC3</option><option value="1">一行下のC4</option><option value="2">右下のD4</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="元の式は=$B3*C$1です。単価100と数量2を掛けて200。列Bと行1だけを固定しています。"><figure id="ip-reading-spreadsheets-case-0" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 302" width="480" height="453" role="img" aria-label="単価はB3が100、B4が150。数量はC1が2、D1が3。選んだセルC3の式は=$B3*C$1" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="20" y="30" width="280" height="210" fill="var(--paper)" stroke="currentColor" /><line x1="20" y1="30" x2="20" y2="240" stroke="currentColor" /><line x1="60" y1="30" x2="60" y2="240" stroke="currentColor" /><line x1="140" y1="30" x2="140" y2="240" stroke="currentColor" /><line x1="220" y1="30" x2="220" y2="240" stroke="currentColor" /><line x1="300" y1="30" x2="300" y2="240" stroke="currentColor" /><line x1="20" y1="30" x2="300" y2="30" stroke="currentColor" /><line x1="20" y1="70" x2="300" y2="70" stroke="currentColor" /><line x1="20" y1="112" x2="300" y2="112" stroke="currentColor" /><line x1="20" y1="154" x2="300" y2="154" stroke="currentColor" /><line x1="20" y1="196" x2="300" y2="196" stroke="currentColor" /><line x1="20" y1="240" x2="300" y2="240" stroke="currentColor" /><text x="100" y="57" text-anchor="middle" font-size="16">B</text><text x="180" y="57" text-anchor="middle" font-size="16">C</text><text x="260" y="57" text-anchor="middle" font-size="16">D</text><text x="40" y="97" text-anchor="middle" font-size="16">1</text><text x="40" y="139" text-anchor="middle" font-size="16">…</text><text x="40" y="181" text-anchor="middle" font-size="16">3</text><text x="40" y="223" text-anchor="middle" font-size="16">4</text><text x="100" y="97" text-anchor="middle" font-size="16">単価</text><text x="180" y="97" text-anchor="middle" font-size="16">2</text><text x="260" y="97" text-anchor="middle" font-size="16">3</text><text x="100" y="181" text-anchor="middle" font-size="16">100</text><text x="180" y="181" text-anchor="middle" font-size="16">200</text><text x="260" y="181" text-anchor="middle" font-size="16">300</text><text x="100" y="223" text-anchor="middle" font-size="16">150</text><text x="180" y="223" text-anchor="middle" font-size="16">300</text><text x="260" y="223" text-anchor="middle" font-size="16">450</text><rect x="141" y="155" width="78" height="40" fill="none" stroke="currentColor" stroke-width="3"/><text x="160" y="278" text-anchor="middle" font-size="18">C3 =$B3*C$1</text></g></svg><figcaption>C3</figcaption></figure><p>元の式は=$B3*C$1です。単価100と数量2を掛けて200。列Bと行1だけを固定しています。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="一行下へコピーすると=$B4*C$1です。単価の行は4へ変わり、数量の行1は固定。150×2＝300です。" hidden><figure id="ip-reading-spreadsheets-case-1" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 302" width="480" height="453" role="img" aria-label="単価はB3が100、B4が150。数量はC1が2、D1が3。選んだセルC4の式は=$B4*C$1" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="20" y="30" width="280" height="210" fill="var(--paper)" stroke="currentColor" /><line x1="20" y1="30" x2="20" y2="240" stroke="currentColor" /><line x1="60" y1="30" x2="60" y2="240" stroke="currentColor" /><line x1="140" y1="30" x2="140" y2="240" stroke="currentColor" /><line x1="220" y1="30" x2="220" y2="240" stroke="currentColor" /><line x1="300" y1="30" x2="300" y2="240" stroke="currentColor" /><line x1="20" y1="30" x2="300" y2="30" stroke="currentColor" /><line x1="20" y1="70" x2="300" y2="70" stroke="currentColor" /><line x1="20" y1="112" x2="300" y2="112" stroke="currentColor" /><line x1="20" y1="154" x2="300" y2="154" stroke="currentColor" /><line x1="20" y1="196" x2="300" y2="196" stroke="currentColor" /><line x1="20" y1="240" x2="300" y2="240" stroke="currentColor" /><text x="100" y="57" text-anchor="middle" font-size="16">B</text><text x="180" y="57" text-anchor="middle" font-size="16">C</text><text x="260" y="57" text-anchor="middle" font-size="16">D</text><text x="40" y="97" text-anchor="middle" font-size="16">1</text><text x="40" y="139" text-anchor="middle" font-size="16">…</text><text x="40" y="181" text-anchor="middle" font-size="16">3</text><text x="40" y="223" text-anchor="middle" font-size="16">4</text><text x="100" y="97" text-anchor="middle" font-size="16">単価</text><text x="180" y="97" text-anchor="middle" font-size="16">2</text><text x="260" y="97" text-anchor="middle" font-size="16">3</text><text x="100" y="181" text-anchor="middle" font-size="16">100</text><text x="180" y="181" text-anchor="middle" font-size="16">200</text><text x="260" y="181" text-anchor="middle" font-size="16">300</text><text x="100" y="223" text-anchor="middle" font-size="16">150</text><text x="180" y="223" text-anchor="middle" font-size="16">300</text><text x="260" y="223" text-anchor="middle" font-size="16">450</text><rect x="141" y="197" width="78" height="40" fill="none" stroke="currentColor" stroke-width="3"/><text x="160" y="278" text-anchor="middle" font-size="18">C4 =$B4*C$1</text></g></svg><figcaption>C4</figcaption></figure><p>一行下へコピーすると=$B4*C$1です。単価の行は4へ変わり、数量の行1は固定。150×2＝300です。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="一列右・一行下へコピーすると=$B4*D$1です。単価150と数量3を使うので450。固定する列Bと行1は変わりません。" hidden><figure id="ip-reading-spreadsheets-case-2" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 302" width="480" height="453" role="img" aria-label="単価はB3が100、B4が150。数量はC1が2、D1が3。選んだセルD4の式は=$B4*D$1" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="20" y="30" width="280" height="210" fill="var(--paper)" stroke="currentColor" /><line x1="20" y1="30" x2="20" y2="240" stroke="currentColor" /><line x1="60" y1="30" x2="60" y2="240" stroke="currentColor" /><line x1="140" y1="30" x2="140" y2="240" stroke="currentColor" /><line x1="220" y1="30" x2="220" y2="240" stroke="currentColor" /><line x1="300" y1="30" x2="300" y2="240" stroke="currentColor" /><line x1="20" y1="30" x2="300" y2="30" stroke="currentColor" /><line x1="20" y1="70" x2="300" y2="70" stroke="currentColor" /><line x1="20" y1="112" x2="300" y2="112" stroke="currentColor" /><line x1="20" y1="154" x2="300" y2="154" stroke="currentColor" /><line x1="20" y1="196" x2="300" y2="196" stroke="currentColor" /><line x1="20" y1="240" x2="300" y2="240" stroke="currentColor" /><text x="100" y="57" text-anchor="middle" font-size="16">B</text><text x="180" y="57" text-anchor="middle" font-size="16">C</text><text x="260" y="57" text-anchor="middle" font-size="16">D</text><text x="40" y="97" text-anchor="middle" font-size="16">1</text><text x="40" y="139" text-anchor="middle" font-size="16">…</text><text x="40" y="181" text-anchor="middle" font-size="16">3</text><text x="40" y="223" text-anchor="middle" font-size="16">4</text><text x="100" y="97" text-anchor="middle" font-size="16">単価</text><text x="180" y="97" text-anchor="middle" font-size="16">2</text><text x="260" y="97" text-anchor="middle" font-size="16">3</text><text x="100" y="181" text-anchor="middle" font-size="16">100</text><text x="180" y="181" text-anchor="middle" font-size="16">200</text><text x="260" y="181" text-anchor="middle" font-size="16">300</text><text x="100" y="223" text-anchor="middle" font-size="16">150</text><text x="180" y="223" text-anchor="middle" font-size="16">300</text><text x="260" y="223" text-anchor="middle" font-size="16">450</text><rect x="221" y="197" width="78" height="40" fill="none" stroke="currentColor" stroke-width="3"/><text x="160" y="278" text-anchor="middle" font-size="18">D4 =$B4*D$1</text></g></svg><figcaption>D4</figcaption></figure><p>一列右・一行下へコピーすると=$B4*D$1です。単価150と数量3を使うので450。固定する列Bと行1は変わりません。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>元のC3</dt><dd>元の式は=$B3*C$1です。単価100と数量2を掛けて200。列Bと行1だけを固定しています。</dd><dt>一行下のC4</dt><dd>一行下へコピーすると=$B4*C$1です。単価の行は4へ変わり、数量の行1は固定。150×2＝300です。</dd><dt>右下のD4</dt><dd>一列右・一行下へコピーすると=$B4*D$1です。単価150と数量3を使うので450。固定する列Bと行1は変わりません。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## 縦横に同じ式を配る

文具店では、行に商品、列に販売日の数量を置き、下の別表に売上を出します。B3は商品Aの単価120円、B4は商品Bの単価80円です。C3とD3は商品Aの月曜と火曜の数量4個と6個、C4とD4は商品Bの数量5個と3個です。

<figure id="ip-reading-spreadsheets-figure-1"><svg viewBox="0 0 345 174" width="345" height="174" role="img" aria-label="入力表のB列が単価、C列が月曜、D列が火曜。商品Aは120円、4個、6個。商品Bは80円、5個、3個。" style="max-width:100%;height:auto"><g fill="currentColor" font-size="14" text-anchor="middle"><text x="35" y="29">行</text><text x="105" y="29">B 単価</text><text x="190" y="29">C 月曜</text><text x="278" y="29">D 火曜</text><text x="35" y="73">3 A</text><text x="105" y="73">120</text><text x="190" y="73">4</text><text x="278" y="73">6</text><text x="35" y="117">4 B</text><text x="105" y="117">80</text><text x="190" y="117">5</text><text x="278" y="117">3</text><text x="174" y="158">単価は横へ動かさず、数量だけ販売日に合わせる</text></g><path d="M15 42h310M15 88h310M15 132h310M68 12v120m82-120v120m83-120v120" stroke="currentColor" opacity=".55" fill="none"/><rect x="70" y="44" width="78" height="86" rx="4" fill="currentColor" opacity=".1"/></svg><figcaption>売上を求めるとき、数量の列は販売日ごとに動き、単価のB列は同じ行にとどまります。</figcaption></figure>

C8に `=$B3*C3` と書きます。C8は120×4＝480円です。D8にコピーすると `=$B3*D3` で720円。C9では `=$B4*C4` で400円。D9では `=$B4*D4` で240円です。元の式のBの前だけを固定したのは、どの曜日も単価をB列から取得し、商品が変わったら単価の行も動かしたいからです。

誤って `=$B$3*C3` と書くと、月曜の商品Aは480円で正しいので間違いに気付きにくくなります。しかし商品Bの単価まで120円となり、C9は600円です。検算ではコピー元だけでなく、右端と下端の値を手で求めます。

## 条件の列と合計する列を見分ける

| 行 | A 商品 | B 状態 | C 金額（円） |
| ---: | --- | --- | ---: |
| 2 | ノート | 確定 | 480 |
| 3 | ペン | 取消 | 240 |
| 4 | ペン | 確定 | 400 |
| 5 | ノート | 確定 | 720 |

B列が「確定」の行だけ合計したい場合、条件は状態、合計は金額です。<a class="lesson-term" data-lesson-term href="#lesson-term-conditional-sum">条件付き合計</a>の引数を `SUMIF(判定範囲, 条件, 合計範囲)` とする表計算であれば、`SUMIF(B2:B5,"確定",C2:C5)` と書きます。結果は480＋400＋720＝1,600円です。単純合計は1,840円なので、差240円が取消額に一致することでも検算できます。

条件列を1行ずらすと、確定の印と金額が別の注文に対応します。実務でも試験でも、判定範囲の先頭行と合計範囲の先頭行を指で追い、同じ注文かを確かめます。確定「件数」を尋ねられた場合は3件です。金額を尋ねられたときと集計の目的が違います。

## 自分で確かめる

販売手数料をC1の率で一律に計算し、売上表の全セルへコピーします。C8からD9へコピーするとき、式 `=C8*$C$1` はどうなりますか。D9が240円で、手数料率が5％なら手数料も求めてください。

<details><summary>数式と検算を確認する</summary><p>コピーの移動は1列右、1行下です。C8は相対参照なのでD9になります。$C$1は列と行を固定しているのでそのままです。式は =D9*$C$1 です。手数料は240×0.05＝12円。率のセルに入っている値と、5という整数の違いも確認します。</p></details>

<span id="ip-reading-spreadsheets-logical-total"></span>

## 条件を一つずつ確かめてから、必要な行だけを合計する

表計算で「ある支店の確定分で、指定額<a class="lesson-term" data-lesson-term href="#lesson-term-inclusive-lower-bound">以上</a>」のように条件が重なる場合は、各行が集計に入る理由を見える形にできます。今回は、行ごとに条件を判定し、集計に入る金額だけをD列へ出します。条件に当てはまらない行は0円です。最後にD列を合計すると、対象行と総額の両方を見直せます。

<figure id="ip-spreadsheets-logical-input" aria-labelledby="ip-spreadsheets-logical-input-caption">
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-spreadsheets-logical-input-caption">
<table>
  <caption id="ip-spreadsheets-logical-input-caption">注文表と、条件を満たす行の金額</caption>
  <thead><tr><th scope="col">行</th><th scope="col">A 支店</th><th scope="col">B 状態</th><th scope="col">C 金額（円）</th><th scope="col">D 集計額（円）</th></tr></thead>
  <tbody>
    <tr><th scope="row">2</th><td>北</td><td>確定</td><td>700</td><td>0</td></tr>
    <tr><th scope="row">3</th><td>北</td><td>確定</td><td>1,000</td><td>1,000</td></tr>
    <tr><th scope="row">4</th><td>南</td><td>確定</td><td>1,300</td><td>0</td></tr>
    <tr><th scope="row">5</th><td>北</td><td>取消</td><td>1,800</td><td>0</td></tr>
    <tr><th scope="row">6</th><td>南</td><td>確定</td><td>900</td><td>0</td></tr>
  </tbody>
</table>
</div>
</figure>

### 判定式を作り、どの行でも同じ基準を使う

F1に「北」、E2に1,000を入れ、「指定支店、確定、基準額以上」のすべてを満たす注文を集計します。以下ではIPAの表計算の記述に合わせ、文字列を一重引用符で囲み、関数名は `IF`、`論理積`、`合計` とします。問題に独自の機能や書式が定義されているときは、その説明を先に読みます。

```text
D2：=IF(論理積(A2=$F$1,B2='確定',C2>=$E$2),C2,0)
D7：=合計(D2:D6)
```

`論理積` は三つの判定がすべて真のときに真を返します。その結果を `IF` へ渡すと、真なら同じ行の金額、偽なら0がセルへ入ります。D2の式をD6までコピーすると、A2、B2、C2は現在の行へ移ります。支店名と基準額はどの行でも同じセルから読むので、`$F$1` と `$E$2` は固定します。

北かつ確定なのは2、3行目です。2行目は700円で基準未満。3行目の1,000円は「以上」に含まれるので、集計は1,000円です。4行目は金額を満たしても支店が違い、5行目は金額が大きくても取消です。式を検算するときは、合計の1,000円に加え、3行目だけが対象になっていることも確かめます。

### コピー先と、条件を変えた際の集計を予測する

たとえば基準の参照を `E2` と書いた場合、D3では判定が `C3>=E3` へ変わります。2行目で正解しても、3行目以降は同じ基準で判定できません。表示された集計額だけでは、参照先を取り違えた箇所が分かりづらいので、D3や末尾のD6にコピーされた式を開き、問題で指定された基準セルを読んでいるか確かめます。

同じ表でF1を「南」、E2を900へ変えると、4行目の1,300円と6行目の900円が集計され、合計は2,200円です。条件を「900円を超える」へ変えると6行目が外れ、1,300円になります。「以上」と「超える」の違いを検算するときは、基準と同じ金額の行から確かめると早く見つけられます。

単価表などから条件に応じた値を取り出す方法は、[表引き・垂直照合・水平照合](/qualifications/it-passport/ip-spreadsheet-lookups/)へ進んで確認できます。


<section class="guided-lesson" id="guided-ip-spreadsheets-logical" aria-labelledby="guided-ip-spreadsheets-logical-title">
<h3 id="guided-ip-spreadsheets-logical-title">途中で確認　条件の境目で集計がどう変わるか</h3>
<p id="guided-ip-spreadsheets-logical-prompt">上の注文表で支店は「北」のまま、最低金額を700円に変えます。確定で700円以上の注文を合計すると何円ですか。</p>
<form data-guided-practice data-expected="1700" data-guided-hint="700円の行は「以上」の境目に入ります。北支店でも取消の行は含めません。" aria-labelledby="guided-ip-spreadsheets-logical-title" aria-describedby="guided-ip-spreadsheets-logical-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-ip-spreadsheets-logical-input">答え（円）</label> <input id="guided-ip-spreadsheets-logical-input" name="answer" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>北支店の確定分は2行目の700円と3行目の1,000円です。どちらも最低金額以上なので700＋1,000＝1,700円。5行目の1,800円は取消なので集計されません。</p>
</details>
</section>

### 別の表で、正しい合計と誤りの原因を求める

窓口の受付表に、4行目から順に「東、完了、300円」「西、完了、800円」「東、保留、900円」「東、完了、600円」の4件があります。東の完了分のうち300円以上だけが対象です。集計額の列を手計算して合計を確かめてください。さらに、式の金額条件を誤って「300円を超える」としたときに、どの行がいくら変わるかを説明してください。

<details>
<summary>解答と考え方を読む</summary>
<p>4〜7行目の集計額は300円、0円、0円、600円で、合計は900円です。西支店と保留は金額の判定を満たしても含めません。条件を「超える」に変えると4行目だけが300円から0円になり、合計は600円へ下がります。各行の差額300円と合計の差額300円を照合できます。</p>
</details>

出典：[IPA「試験で使用する情報技術に関する用語・プログラム言語など」Ver.5.1 別紙3（表計算）](https://www.ipa.go.jp/shiken/syllabus/doe3um0000002djj-att/shiken_yougo_ver5_1.pdf#page=8)。すべて教材用の架空データです。

<span id="ip-reading-spreadsheets-source-reasoning"></span>

## 判定列を別に作り、除外した理由を確かめる

複数条件を一つの式にすると、合計が違う原因が見えにくくなります。先に条件を別々の列で確かめれば、どこで外れたかが分かります。北支店の確定注文で800円以上を集めます。

| 明細 | 北か | 確定か | 800円以上か | 採用額 |
| --- | --- | --- | --- | ---: |
| 北・確定・800円 | 真 | 真 | 真 | 800円 |
| 北・取消・1,200円 | 真 | 偽 | 真 | 0円 |
| 南・確定・900円 | 偽 | 真 | 真 | 0円 |
| 北・確定・700円 | 真 | 真 | 偽 | 0円 |

三つとも真の行を残すので合計800円です。「北、または確定」というORにすると、北の取消行も南の確定行も入る可能性があります。残すべき行と実際の行を比べると、合計だけを見るより誤りが見つかります。

基準額をセルへ置いて下へコピーするなら、その基準セルを固定します。行ごとの金額は動かし、比較する800円だけを同じセルから読むためです。式の構造と使う値を両方確かめます。

**境界を変える。** 800円以上を800円を超える条件へ変えると、合計はどうなりますか。

<details><summary>解答と各条件を読む</summary>
<p>0円です。800円の行が金額条件を満たさなくなり、ほかの三行は別の条件で外れます。1,200円と900円が金額条件に合っていても、支店や状態を省けません。</p>
</details>

## 解き直すときの確認

何を同じ場所から読み、何を行や列に合わせて動かすかを説明します。集計では、条件・対象行・答える単位を先に明確にしてから式を読みます。
