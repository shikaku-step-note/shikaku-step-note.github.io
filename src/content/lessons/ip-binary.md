---
{
  "stableId": "ip-binary",
  "qualification": "it-passport",
  "title": "2進数・集合と論理演算",
  "description": "位取りと情報量を計算する。集合・論理演算を具体例で使う。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 37,
  "minutes": 103,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 13,
  "syllabus": [
    33
  ],
  "objectives": [
    "位取りと情報量を計算する",
    "集合・論理演算を具体例で使う"
  ],
  "prerequisite": "直前の「システム監査と内部統制」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "ビット",
    "バイト",
    "AND",
    "XOR"
  ],
  "glossary": [
    {
      "term": "ビット",
      "definition": "0か1の二つの状態を表す情報量の単位。"
    },
    {
      "term": "バイト",
      "definition": "8ビットからなる情報量の単位。"
    },
    {
      "term": "AND",
      "definition": "二つの条件がともに真のときだけ真となる論理演算。"
    },
    {
      "term": "XOR",
      "definition": "二つの条件のうち一方だけが真のとき真となる排他的論理和。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "bit",
      "term": "ビット"
    },
    {
      "id": "byte",
      "term": "バイト"
    },
    {
      "id": "and",
      "term": "AND"
    },
    {
      "id": "xor",
      "term": "XOR"
    },
    {
      "id": "floating-point",
      "term": "浮動小数点",
      "definition": "数値を有効桁と指数などで表す方式です。広い範囲の値を扱えますが、表現できる桁数が限られるため丸め誤差が生じます。"
    }
  ]
}
---

## 2進数の位取り

数字の一桁は、その位置によって表す大きさが変わります。10進数の12は、10が一つと1が二つです。2進数でも同じ考え方を使いますが、一つ左へ移るごとに桁の重みが2倍になります。右端から1、2、4、8という重みを置き、各桁が1ならその重みを足します。

たとえば1011は8＋2＋1で11です。四つの桁に0か1を置く方法は16通りあり、0から15までを表せます。この四桁を一文字で表せるのが16進数で、10から15にはAからFを使います。位の重み、表せる通り数、最も大きい値を分けて考えると、容量や桁あふれの計算にもつながります。


<span id="ip-binary-upgrade-foundations"></span>

## 桁数・通り数・最大値を、同じ意味にしない

2進数で数を読むときは、「何桁あるか」と「その並びが表す値」を分けます。4ビットなら、0と1を置く場所が四つあります。各場所に二通りの選び方があるため、全体では2×2×2×2＝16通りです。この中には0000が表す0も含まれるので、符号なし整数として表す最大値は15です。

10進数から2進数へ直すときも、同じ重みを使えます。13なら、まず8を取り、残り5から4を取ると1が残ります。2は取れず、最後に1を取るので、8・4・2・1の順に1101です。取れなかった2の位置へ0を入れることで、その後の1が表す重みを保ちます。小さな値を直した後は、1のある重みを足して元へ戻るか検算します。

### 例題　格納する幅を決めた後の加算を読む

符号なし4ビットに1110、すなわち14を保存し、3を加えます。数学上の答え17は2進数10001で、5ビットが必要です。4ビットに収まる0〜15の範囲を超えることを、桁あふれと呼びます。下位4ビットだけを残す方式なら0001になりますが、常にその方式で処理するとは限りません。誤りを通知するか、別の幅を使うかなど、問題の指定を確認します。

数の小数部分も固定した桁に割り当てる表現が固定小数点です。浮動小数点は、数の有効な部分と桁の大きさを分けて表すため、広い範囲を扱えます。その代わり、有限個の桁で表せない値は近い値へ丸めます。実数の計算結果と、コンピュータ内の有限精度の結果が完全には一致しない場合がある、と意味を押さえましょう。詳しい形式の符号化はここでの必須計算にはしません。

以下の基本説明と練習では、位取りと単位の考え方をつなぎます。集合や条件を読み替える方法は、続く「論理と条件判断」の章でも独立して練習できます。

<figure id="ip-binary-register" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 230" width="480" height="345" role="img" aria-label="ビット列1011。重み8、4、2、1。合計11" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="24" text-anchor="middle" font-size="16">4ビットの各桁と重み</text><rect x="28" y="50" width="55" height="58" fill="var(--mint)" stroke="currentColor" /><text x="55.5" y="87" text-anchor="middle" font-size="24">1</text><text x="55.5" y="137" text-anchor="middle" font-size="16">8</text><text x="55.5" y="164" text-anchor="middle" font-size="15">加える</text><rect x="99" y="50" width="55" height="58" fill="var(--paper)" stroke="currentColor" /><text x="126.5" y="87" text-anchor="middle" font-size="24">0</text><text x="126.5" y="137" text-anchor="middle" font-size="16">4</text><text x="126.5" y="164" text-anchor="middle" font-size="15">加えない</text><rect x="170" y="50" width="55" height="58" fill="var(--mint)" stroke="currentColor" /><text x="197.5" y="87" text-anchor="middle" font-size="24">1</text><text x="197.5" y="137" text-anchor="middle" font-size="16">2</text><text x="197.5" y="164" text-anchor="middle" font-size="15">加える</text><rect x="241" y="50" width="55" height="58" fill="var(--mint)" stroke="currentColor" /><text x="268.5" y="87" text-anchor="middle" font-size="24">1</text><text x="268.5" y="137" text-anchor="middle" font-size="16">1</text><text x="268.5" y="164" text-anchor="middle" font-size="15">加える</text><text x="160" y="208" text-anchor="middle" font-size="22">合計 11</text></g></svg><figcaption>桁ごとに0か1を保存する小さな記録の模型です。1011なら重み8・2・1が有効になり、合計11です。</figcaption></figure><figure id="ip-binary-place-values" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 273" width="480" height="409.5" role="img" aria-label="重みは右から1・2・4・8。左端8,2桁4,3桁2,右端1" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="23" text-anchor="start" font-size="16">重みは右から1・2・4・8</text><text x="12" y="69" text-anchor="start" font-size="16">左端</text><rect x="76" y="52" width="208.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="284.0" y="95" text-anchor="end" font-size="14">8</text><text x="12" y="121" text-anchor="start" font-size="16">2桁</text><rect x="76" y="104" width="104.0" height="24" fill="var(--blue)" stroke="currentColor" /><text x="180.0" y="147" text-anchor="end" font-size="14">4</text><text x="12" y="173" text-anchor="start" font-size="16">3桁</text><rect x="76" y="156" width="52.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="128.0" y="199" text-anchor="end" font-size="14">2</text><text x="12" y="225" text-anchor="start" font-size="16">右端</text><rect x="76" y="208" width="26.0" height="24" fill="var(--blue)" stroke="currentColor" /><text x="102.0" y="251" text-anchor="end" font-size="14">1</text></g></svg><figcaption>棒の長さは桁の重みに比例します。同じ「1」でも、位置が一つ左になると表す大きさは2倍です。</figcaption></figure>

<section class="ip-visual-lab" id="ip-binary-visual-lab" data-ip-lab aria-labelledby="ip-binary-visual-title"><h3 id="ip-binary-visual-title">桁の位置を残し、足す重みを選ぶ</h3><p>4ビットの符号なし整数です。1のある桁だけ重みを加えます。左端の0を省略したときにも、残る桁の重みが変わらないかを確かめてください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label><input type="radio" name="ip-binary-case" data-ip-lab-choice value="0" checked> 0011</label><label><input type="radio" name="ip-binary-case" data-ip-lab-choice value="1"> 1010</label><label><input type="radio" name="ip-binary-case" data-ip-lab-choice value="2"> 1111</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="左の0は桁の位置を保ちます。2と1だけを足し、3です。4ビットの最大値が3になるわけではありません。"><figure id="ip-binary-case-0" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 230" width="480" height="345" role="img" aria-label="ビット列0011。重み8、4、2、1。合計3" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="24" text-anchor="middle" font-size="16">4ビットの各桁と重み</text><rect x="28" y="50" width="55" height="58" fill="var(--paper)" stroke="currentColor" /><text x="55.5" y="87" text-anchor="middle" font-size="24">0</text><text x="55.5" y="137" text-anchor="middle" font-size="16">8</text><text x="55.5" y="164" text-anchor="middle" font-size="15">加えない</text><rect x="99" y="50" width="55" height="58" fill="var(--paper)" stroke="currentColor" /><text x="126.5" y="87" text-anchor="middle" font-size="24">0</text><text x="126.5" y="137" text-anchor="middle" font-size="16">4</text><text x="126.5" y="164" text-anchor="middle" font-size="15">加えない</text><rect x="170" y="50" width="55" height="58" fill="var(--mint)" stroke="currentColor" /><text x="197.5" y="87" text-anchor="middle" font-size="24">1</text><text x="197.5" y="137" text-anchor="middle" font-size="16">2</text><text x="197.5" y="164" text-anchor="middle" font-size="15">加える</text><rect x="241" y="50" width="55" height="58" fill="var(--mint)" stroke="currentColor" /><text x="268.5" y="87" text-anchor="middle" font-size="24">1</text><text x="268.5" y="137" text-anchor="middle" font-size="16">1</text><text x="268.5" y="164" text-anchor="middle" font-size="15">加える</text><text x="160" y="208" text-anchor="middle" font-size="22">合計 3</text></g></svg><figcaption>0011を読む</figcaption></figure><p>左の0は桁の位置を保ちます。2と1だけを足し、3です。4ビットの最大値が3になるわけではありません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="8と2を足して10です。同じ4桁でも、1が立つ位置によって値が変わります。" hidden><figure id="ip-binary-case-1" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 230" width="480" height="345" role="img" aria-label="ビット列1010。重み8、4、2、1。合計10" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="24" text-anchor="middle" font-size="16">4ビットの各桁と重み</text><rect x="28" y="50" width="55" height="58" fill="var(--mint)" stroke="currentColor" /><text x="55.5" y="87" text-anchor="middle" font-size="24">1</text><text x="55.5" y="137" text-anchor="middle" font-size="16">8</text><text x="55.5" y="164" text-anchor="middle" font-size="15">加える</text><rect x="99" y="50" width="55" height="58" fill="var(--paper)" stroke="currentColor" /><text x="126.5" y="87" text-anchor="middle" font-size="24">0</text><text x="126.5" y="137" text-anchor="middle" font-size="16">4</text><text x="126.5" y="164" text-anchor="middle" font-size="15">加えない</text><rect x="170" y="50" width="55" height="58" fill="var(--mint)" stroke="currentColor" /><text x="197.5" y="87" text-anchor="middle" font-size="24">1</text><text x="197.5" y="137" text-anchor="middle" font-size="16">2</text><text x="197.5" y="164" text-anchor="middle" font-size="15">加える</text><rect x="241" y="50" width="55" height="58" fill="var(--paper)" stroke="currentColor" /><text x="268.5" y="87" text-anchor="middle" font-size="24">0</text><text x="268.5" y="137" text-anchor="middle" font-size="16">1</text><text x="268.5" y="164" text-anchor="middle" font-size="15">加えない</text><text x="160" y="208" text-anchor="middle" font-size="22">合計 10</text></g></svg><figcaption>1010を読む</figcaption></figure><p>8と2を足して10です。同じ4桁でも、1が立つ位置によって値が変わります。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="8＋4＋2＋1＝15です。0も一つの値なので、4ビットの16通りの最大値は15になります。" hidden><figure id="ip-binary-case-2" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 230" width="480" height="345" role="img" aria-label="ビット列1111。重み8、4、2、1。合計15" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="24" text-anchor="middle" font-size="16">4ビットの各桁と重み</text><rect x="28" y="50" width="55" height="58" fill="var(--mint)" stroke="currentColor" /><text x="55.5" y="87" text-anchor="middle" font-size="24">1</text><text x="55.5" y="137" text-anchor="middle" font-size="16">8</text><text x="55.5" y="164" text-anchor="middle" font-size="15">加える</text><rect x="99" y="50" width="55" height="58" fill="var(--mint)" stroke="currentColor" /><text x="126.5" y="87" text-anchor="middle" font-size="24">1</text><text x="126.5" y="137" text-anchor="middle" font-size="16">4</text><text x="126.5" y="164" text-anchor="middle" font-size="15">加える</text><rect x="170" y="50" width="55" height="58" fill="var(--mint)" stroke="currentColor" /><text x="197.5" y="87" text-anchor="middle" font-size="24">1</text><text x="197.5" y="137" text-anchor="middle" font-size="16">2</text><text x="197.5" y="164" text-anchor="middle" font-size="15">加える</text><rect x="241" y="50" width="55" height="58" fill="var(--mint)" stroke="currentColor" /><text x="268.5" y="87" text-anchor="middle" font-size="24">1</text><text x="268.5" y="137" text-anchor="middle" font-size="16">1</text><text x="268.5" y="164" text-anchor="middle" font-size="15">加える</text><text x="160" y="208" text-anchor="middle" font-size="22">合計 15</text></g></svg><figcaption>1111を読む</figcaption></figure><p>8＋4＋2＋1＝15です。0も一つの値なので、4ビットの16通りの最大値は15になります。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>0011</dt><dd>左の0は桁の位置を保ちます。2と1だけを足し、3です。4ビットの最大値が3になるわけではありません。</dd><dt>1010</dt><dd>8と2を足して10です。同じ4桁でも、1が立つ位置によって値が変わります。</dd><dt>1111</dt><dd>8＋4＋2＋1＝15です。0も一つの値なので、4ビットの16通りの最大値は15になります。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## ビットとバイト

1<a class="lesson-term" data-lesson-term href="#lesson-term-bit">ビット</a>は0か1の2通り、nビットは2のn乗通りを表せます。1<a class="lesson-term" data-lesson-term href="#lesson-term-byte">バイト</a>は8ビットです。符号なし8ビット整数なら0〜255の256通りになります。ビット数と最大値は同じではありません。単位のkを1,000とするか、Ki等の2進接頭語を使うかは問題文の条件を確認します。固定小数点と<a class="lesson-term" data-lesson-term href="#lesson-term-floating-point">浮動小数点</a>は数の表現法で、浮動小数点にも丸め誤差が生じます。

## 集合と論理

<a class="lesson-term" data-lesson-term href="#lesson-term-and">AND</a>は両方が真、ORはいずれかが真、NOTは真偽の反転、<a class="lesson-term" data-lesson-term href="#lesson-term-xor">XOR</a>は一方だけ真のとき真です。集合の共通部分はAND、和集合はORに対応します。ド・モルガンの法則では「AかつBではない」は「Aでない、またはBでない」と等価です。

| A   | B   | A AND B | A OR B | A XOR B |
| --- | --- | ------- | ------ | ------- |
| 0   | 0   | 0       | 0      | 0       |
| 0   | 1   | 0       | 1      | 1       |
| 1   | 0   | 0       | 1      | 1       |
| 1   | 1   | 1       | 1      | 0       |

## 例とまとめ

会員Aが40人、会員Bが30人、両方が10人なら、どちらかに所属する人数は40＋30−10＝60人です。重複を二度数えないようにします。論理式は文章だけで曖昧にせず、真理値表や集合で確かめましょう。

<span id="ip-binary-source-reasoning"></span>

## 符号のない値と、各桁に割り当てた意味を区別する

8ビットの値を一つの整数として読む場合は、左から128、64、32、16、8、4、2、1という重みを使います。一方、各桁を別々の状態に割り当てた記録では、同じビット列から複数の条件を読み取ります。どちらの用途かは、ビット列だけでは決まりません。

端末が送った値を01011010とします。警告を重み64の桁、通信を重み16の桁へ割り当て、1ならその状態が有効です。二つの状態だけを調べるため、対応する位置を1とした値を用意します。この値がマスクです。

| 桁の重み | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 受け取った値 | 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 警告と通信のマスク | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| ANDの結果 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |

整数としては64＋16＋8＋2＝90です。警告と通信が両方とも有効かを調べるには、マスク01010000とANDを取り、その結果がマスクと等しいかを比べます。この例では両方が有効です。結果が0でないだけでは、少なくとも一方が有効だと分かるにとどまります。

**別の値で確かめる。** 受信値が00011010へ変わったとき、整数値と「両方が有効」という判定を答えてください。

<details><summary>解答と判定の根拠を読む</summary>
<p>整数値は16＋8＋2＝26です。ANDの結果は00010000となり、通信は有効でも警告は無効です。マスク01010000と異なるので、両方が有効という条件は満たしません。</p>
</details>

## ビットを読む順番と、表せる範囲

電子錠で、四つのセンサーの状態を左から順に「開いているなら1、閉じているなら0」と記録するとします。0101という並びは、2番目と4番目が開いていることを表します。同じ並びを符号なし2進整数として読む場合は5です。並びが同じでも、状態の記録なのか整数なのかは仕様によって決まります。

### 位の重みで10進数に直す

2進数の右端は2⁰＝1で、左へ移るごとに重みが2倍になります。10110なら、左から16、8、4、2、1の位です。1のある位だけ足すと16＋4＋2＝22になります。逆に22を2進数にするなら、16を使って残り6、8は使わず、4を使って残り2、2を使って残り0、1は使わない、という順で10110と書けます。最後に重みの和で検算します。

4ビットには0000から1111まで16通りあります。符号なし整数としての最大は15です。最大値と通り数に1の差があるのは、0000も一つの値だからです。例えば17種類の識別番号を重複なく割り当てたいなら、4ビットでは不足し、5ビットが必要です。上位の桁が0でも、記録に必要な桁数は仕様に従います。

### 真偽を組み合わせる

「社員証が有効」かつ「入室時間内」なら通過できる、という条件はANDです。片方でも偽なら通過できません。「管理者または担当者に通知する」場合に、両方が担当になっている場合も通知するならORです。ちょうど片方が真のときだけ処理するならXORです。日常語の「または」がどちらを意味するかは文脈で揺れるので、問題の条件を真理値で確かめます。

拒否条件を「有効な社員証がない、または入室時間外」と書くと、許可条件のAND全体を否定したものと一致します。両方を否定してANDでつなぐと、片方だけ偽の場合を見落とします。例えば有効な社員証があっても時間外なら拒否されるので、この一例を使って書き換えを検算できます。

### 自分で確かめる

2進数11010を10進数にすると26です。左の16、次の8、右から2番目の2を足します。26種類を区別するのに必要な最小桁数は5ビットです。値26の変換と、26種類を区別する容量の計算は問いが違うので、どちらを尋ねられているか確認してください。

## 固定されたビット幅で計算する

棚の状態を4ビットで受け渡します。`1111` は符号なしで15、2の補数で−1です。符号なしでは重みが8、4、2、1、2の補数では左端だけ−8です。全ビットが1のとき後者は−8＋4＋2＋1＝−1になります。表現範囲は前者が0〜15、後者が−8〜7です。ビット列を見る前に、この2通りのどちらを採用したかを確認します。

4ビットの−3は、+3の `0011` を反転して1を加えた `1101` です。5と足すと、`0101 + 1101` の下位4ビットは `0010` になります。上の桁に1が出ても、2の補数で読んだ答え2は範囲内です。一方、`0111 + 0011` は7＋3＝10を計算しますが、残る `1010` は−6と読めます。符号付きの4ビットで10を表せないためです。数学上の和と表現された結果を別々に確認します。

<figure id="ip-binary-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="4ビット・2の補数を使う、重みは −8、4、2、1、0111 ＋ 0011 → 下位4桁 1010、本来の答え10は範囲外"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">4ビット・2の補数を使う</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">重みは −8、4、2、1</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">0111 ＋ 0011 → 下位4桁 1010</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">本来の答え10は範囲外</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>同じ桁数のまま計算する問題では、10進数に戻して表現範囲と比べます。</figcaption></figure>

## 条件を変更すると、どの行が増えるか

夜間か休日の少なくとも一方に当たる稼働記録を残すなら `夜間 OR 休日` です。夜間かつ休日の行も残ります。「どちらか一方だけ」なら `夜間 XOR 休日` にすると、両方に当たる行が外れます。「休日を除いた夜間」なら `夜間 AND NOT 休日` です。ANDやORの言葉だけで決めず、両方・片方ずつ・どちらでもない行の4通りを書けば、条件の取り違えを確認できます。

<span id="textbook-binary"></span>

## 受信した8桁を数値と条件に読み分ける

倉庫の端末から8桁のビット列 `11100110` が届きました。同じ並びでも、整数を入れた欄と、複数の状態を個別の桁で記録した欄では読み方が変わります。どちらもまず、どの桁にどんな意味が決められているかを確認します。

<figure id="ip-binary-figure-2"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="仕様、8桁・符号ありかを確認。重み、右端1から順に2倍。計算、符号ありなら先頭だけ負。検算、表現範囲と別の読み方"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">仕様</text><text x="126" y="29" fill="currentColor" font-size="14">8桁・符号ありかを確認</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">重み</text><text x="126" y="83" fill="currentColor" font-size="14">右端1から順に2倍</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">計算</text><text x="126" y="137" fill="currentColor" font-size="14">符号ありなら先頭だけ負</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">検算</text><text x="126" y="191" fill="currentColor" font-size="14">表現範囲と別の読み方</text></svg><figcaption>ビット列の意味は、桁数と数値の表現方式を先に確かめてから求めます。</figcaption></figure>

<span id="binary-textbook-skill-1"></span>

### 位取りから基数変換を組み立てる

10進数の346は3×100＋4×10＋6×1です。2進数も同じ仕組みで、右端から1、2、4、8と重みが2倍になります。45を2進数にするには、45を超えない最大の重み32を選び、残り13から8を選びます。次に4を使い、最後に1を使うので `101101`。32＋8＋4＋1＝45と戻して確かめます。16進数に直すなら右から4桁で区切り、左を0で補って `0010 1101`。前半は2、後半は13なので `2D` です。4桁で16通りだから、16進の一桁に過不足なく対応します。

<span id="binary-textbook-skill-2"></span>

### 借り、桁あふれ、符号の違いを別々に判断する

`10100 − 00111` では下位に0が続くので、16の桁から順に借ります。まず4の桁から借りると、右端は2−1＝1、次の2の桁は1−1＝0となり、4の桁は0になります。4の桁を引くために16の桁から8の桁を経由して借り、4の桁は2−1＝1、8の桁には1が残るので `01101`。20−7＝13と一致します。符号なし5ビットの範囲は0〜31で、31に1を足すと6桁の `100000`。下位5桁の `00000` を得ても、数学上の結果が0になったわけではありません。冒頭の `11100110` は符号なしで128＋64＋32＋4＋2＝230。8ビットの2の補数なら先頭の重みだけ−128となり、−128＋64＋32＋4＋2＝−26です。230から256を引いても確かめられます。

<span id="binary-textbook-skill-3"></span>

### 条件文を集合へ置き換える

冷蔵をA、検品済みをBとします。「冷蔵で未検品」はA AND NOT Bです。「いずれか一方だけ」と書かれていればXORなので、両方に該当する品は除きます。Aの集合が4件、Bが5件、両方が2件なら、和集合は4＋5−2＝7件。単純に足すと共通部分を2回数えます。XORなら片方だけなので、和集合7件から共通部分2件を除いて5件です。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　10進数58を2進数と16進数に直し、符号なし6ビットでこれに7を加算できるか説明してください。

58＝32＋16＋8＋2なので `111010`。4桁で区切ると `0011 1010`、16進数では `3A` です。数学上の和は65、6ビットの上限は63なのでそのままでは保持できません。下位6桁は `000001` ですが、上の桁が失われた結果です。

</details>

**復習の目安**　桁数・符号・基数を見分け、変換と桁あふれの有無を別々に確認できます。

<section class="guided-lesson" id="guided-ip-binary" aria-labelledby="ip-binary-guided-title">
<h3 id="ip-binary-guided-title">途中で確認　マスクで残るビット</h3>
<p id="ip-binary-guided-prompt">4ビットの値1011に、マスク1100とのANDを適用します。得られた4ビットの値を、10進数で答えてください。</p>
<form data-guided-practice data-expected="8" data-guided-hint="ANDでは、対応する二つのビットが共に1のときだけ、その桁が1になります。" aria-labelledby="ip-binary-guided-title" aria-describedby="ip-binary-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label for="ip-binary-guided-answer">答え（数字）</label>
<input type="text" inputmode="numeric" id="ip-binary-guided-answer" autocomplete="off">
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>左端だけが共に1なので、結果は1000です。4ビットの重みは左から8、4、2、1ですから、10進数では8です。マスクの1は元の桁を残す位置を示します。</p>
</details>
</section>
