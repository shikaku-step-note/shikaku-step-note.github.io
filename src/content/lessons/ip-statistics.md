---
{
  "stableId": "ip-statistics",
  "qualification": "it-passport",
  "title": "確率・統計とデータの読み方",
  "description": "代表値と散らばりを説明する。確率・期待値を計算する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 40,
  "minutes": 108,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 13,
  "syllabus": [
    34
  ],
  "objectives": [
    "代表値と散らばりを説明する",
    "確率・期待値を計算する"
  ],
  "prerequisite": "直前の「2進数・集合と論理演算」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "中央値",
    "標準偏差",
    "期待値",
    "標本"
  ],
  "glossary": [
    {
      "term": "中央値",
      "definition": "データを大きさ順に並べたときの中央の値。偶数件では通常中央二つの平均。"
    },
    {
      "term": "標準偏差",
      "definition": "データの散らばりを元のデータと同じ単位で表す指標。"
    },
    {
      "term": "期待値",
      "definition": "各結果の値にその確率を掛けて合計した値。"
    },
    {
      "term": "標本",
      "definition": "調べたい集団から観測のために取り出した一部の対象。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "median",
      "term": "中央値"
    },
    {
      "id": "standard-deviation",
      "term": "標準偏差"
    },
    {
      "id": "expected-value",
      "term": "期待値"
    },
    {
      "id": "sample",
      "term": "標本"
    },
    {
      "id": "variance",
      "term": "分散",
      "definition": "各データから平均を引いた差を二乗して、散らばりを数値で表したものです。使う式に応じて分母を確認します。"
    },
    {
      "id": "quartile",
      "term": "四分位数",
      "definition": "小さい順に並べたデータを四つの部分に分ける境目の値です。箱ひげ図では中央付近の広がりを読む手掛かりになります。"
    }
  ]
}
---

## 一つの数値だけで判断しない

集めた数値の特徴を一つの値で要約するものが代表値です。平均値は全件の合計を件数で割り、データ全体を同じ大きさへならした値を表します。<a class="lesson-term" data-lesson-term href="#lesson-term-median">中央値</a>は数値を小さい順へ並べた中央の値、最頻値は最も多く現れた値です。件数が偶数で中央が二つあるときは、通常その二つの平均を中央値にします。

どの代表値を使うかは、知りたいことと分布によって決まります。一部に大きな値があると平均も動きますが、中央の位置は変わらないことがあります。散らばりは<a class="lesson-term" data-lesson-term href="#lesson-term-variance">分散</a>や<a class="lesson-term" data-lesson-term href="#lesson-term-standard-deviation">標準偏差</a>で調べます。計算では、調べた全体を扱うのか、一部を取り出した<a class="lesson-term" data-lesson-term href="#lesson-term-sample">標本</a>から全体を推定するのかという条件も確認します。

分散の式は、調べた全件の散らばりを表す場合と、標本から母集団の分散を推定する場合で分母が異なります。問題に示された式と対象を確認してから計算します。


<span id="ip-statistics-upgrade-foundations"></span>

## 平均からのずれを、消えない形でまとめる

平均だけでは、値がその周りへどの程度広がるか分かりません。ばらつきを調べるには、一件ずつ平均との差を求めます。ただし差をそのまま足すと、平均より小さい側のマイナスと大きい側のプラスが相殺します。そのため、差を二乗した値を使って大きさをまとめる方法があります。

分散は、この二乗した差を平均した量です。ここでは調べた全件を記述するため、件数nで割る式を使います。元の単位が分なら分散の単位は分の二乗になります。分散の平方根を取った標準偏差は元と同じ分で読めるので、データの散らばりを元の尺度で捉えやすくなります。標本から母集団を推定する際の別の分母と、途中で混ぜないようにします。

### 例題　同じ平均を持つ二つの窓口を比較する

窓口甲の対応時間が2・2・2・2分、乙が0・0・4・4分でした。どちらも合計8を4件で割るため平均2分です。甲は平均との差がすべて0で分散0、乙は差−2・−2・2・2を二乗するとすべて4なので分散4、標準偏差2分です。「平均が同じだから待ち方も同じ」という結論にはなりません。

長い待ちが問題なら、平均に加えて分布、最大、一定割合が終わる時間などを目的に応じて読みます。どの指標を報告するかは、知りたいことから決めます。データを都合よく削って指標を改善する前に、値が異常な記録なのか、実際に起きた長い待ちなのかを確認します。

この計算で分かるのは、提示された四件の違いです。別の日や全利用者にも同じ差があるかを判断するには、標本の選び方や調査条件が必要になります。以下の本文では、確率、期待値、調査や回帰の考え方へ進み、数字から言える範囲を確かめます。

<figure id="ip-statistics-same-mean" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 266" width="480" height="399" role="img" aria-label="平均2でも、全件2とは限らない。値は0,0,4,4" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">平均2でも、全件2とは限らない</text><line x1="30" y1="176" x2="290" y2="176" stroke="currentColor" /><text x="30" y="206" text-anchor="middle" font-size="15">0</text><text x="70" y="206" text-anchor="middle" font-size="15">1</text><text x="110" y="206" text-anchor="middle" font-size="15">2</text><text x="150" y="206" text-anchor="middle" font-size="15">3</text><text x="190" y="206" text-anchor="middle" font-size="15">4</text><text x="230" y="206" text-anchor="middle" font-size="15">5</text><text x="270" y="206" text-anchor="middle" font-size="15">6</text><circle cx="30" cy="159" r="10" fill="var(--mint)" stroke="currentColor"/><circle cx="30" cy="132" r="10" fill="var(--mint)" stroke="currentColor"/><circle cx="190" cy="159" r="10" fill="var(--mint)" stroke="currentColor"/><circle cx="190" cy="132" r="10" fill="var(--mint)" stroke="currentColor"/><text x="160" y="244" text-anchor="middle" font-size="15">一つの丸が一件</text></g></svg><figcaption>横軸は対応時間の分、丸は一件の記録です。0分と4分の中間に平均2があっても、実際に2分の記録があるとは限りません。</figcaption></figure><figure id="ip-statistics-deviation-sheet" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="ばらつきの計算票：平均との差を二乗する"><table><caption>ばらつきの計算票：平均との差を二乗する</caption><thead><tr><th scope="col">値</th><th scope="col">平均2との差</th><th scope="col">差の二乗</th></tr></thead><tbody><tr><th scope="row">0</th><td>−2</td><td>4</td></tr><tr><th scope="row">0</th><td>−2</td><td>4</td></tr><tr><th scope="row">4</th><td>2</td><td>4</td></tr><tr><th scope="row">4</th><td>2</td><td>4</td></tr><tr><th scope="row">平均</th><td>差の合計0</td><td>二乗の平均4</td></tr></tbody></table></div><figcaption>ばらつきの計算票：平均との差を二乗する</figcaption></figure>

<section class="ip-visual-lab" id="ip-statistics-visual-lab" data-ip-lab aria-labelledby="ip-statistics-visual-title"><h3 id="ip-statistics-visual-title">平均を固定し、分布の形だけを変える</h3><p>四件全体の記述統計として、分散の分母は4とします。平均はいずれも2分です。点の位置が変わると、中央値とばらつきがどう変わるかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-statistics-choice">変える条件</label><select id="ip-statistics-choice" data-ip-lab-choice><option value="0">全件が同じ2分</option><option value="1">0分が二件・4分が二件</option><option value="2">1分が三件・5分が一件</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="平均は2、各値の平均との差は0なので、全件を記述する分散も0です。平均が2という情報に、ばらつきがないことを追加できます。"><figure id="ip-statistics-case-0" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 266" width="480" height="399" role="img" aria-label="全件2分。値は2,2,2,2" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">全件2分</text><line x1="30" y1="176" x2="290" y2="176" stroke="currentColor" /><text x="30" y="206" text-anchor="middle" font-size="15">0</text><text x="70" y="206" text-anchor="middle" font-size="15">1</text><text x="110" y="206" text-anchor="middle" font-size="15">2</text><text x="150" y="206" text-anchor="middle" font-size="15">3</text><text x="190" y="206" text-anchor="middle" font-size="15">4</text><text x="230" y="206" text-anchor="middle" font-size="15">5</text><text x="270" y="206" text-anchor="middle" font-size="15">6</text><circle cx="110" cy="159" r="10" fill="var(--mint)" stroke="currentColor"/><circle cx="110" cy="132" r="10" fill="var(--mint)" stroke="currentColor"/><circle cx="110" cy="105" r="10" fill="var(--mint)" stroke="currentColor"/><circle cx="110" cy="78" r="10" fill="var(--mint)" stroke="currentColor"/><text x="160" y="244" text-anchor="middle" font-size="15">一つの丸が一件</text></g></svg><figcaption>全件2分</figcaption></figure><p>平均は2、各値の平均との差は0なので、全件を記述する分散も0です。平均が2という情報に、ばらつきがないことを追加できます。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="平均は同じ2です。平均との差は−2、−2、2、2。二乗を平均すると4で、標準偏差は2分です。" hidden><figure id="ip-statistics-case-1" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 266" width="480" height="399" role="img" aria-label="0分と4分。値は0,0,4,4" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">0分と4分</text><line x1="30" y1="176" x2="290" y2="176" stroke="currentColor" /><text x="30" y="206" text-anchor="middle" font-size="15">0</text><text x="70" y="206" text-anchor="middle" font-size="15">1</text><text x="110" y="206" text-anchor="middle" font-size="15">2</text><text x="150" y="206" text-anchor="middle" font-size="15">3</text><text x="190" y="206" text-anchor="middle" font-size="15">4</text><text x="230" y="206" text-anchor="middle" font-size="15">5</text><text x="270" y="206" text-anchor="middle" font-size="15">6</text><circle cx="30" cy="159" r="10" fill="var(--mint)" stroke="currentColor"/><circle cx="30" cy="132" r="10" fill="var(--mint)" stroke="currentColor"/><circle cx="190" cy="159" r="10" fill="var(--mint)" stroke="currentColor"/><circle cx="190" cy="132" r="10" fill="var(--mint)" stroke="currentColor"/><text x="160" y="244" text-anchor="middle" font-size="15">一つの丸が一件</text></g></svg><figcaption>0分と4分</figcaption></figure><p>平均は同じ2です。平均との差は−2、−2、2、2。二乗を平均すると4で、標準偏差は2分です。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="平均は2ですが、中央値は1です。分散は(1＋1＋1＋9)÷4＝3で、長い一件の影響が分かります。" hidden><figure id="ip-statistics-case-2" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 266" width="480" height="399" role="img" aria-label="一件だけ長い。値は1,1,1,5" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">一件だけ長い</text><line x1="30" y1="176" x2="290" y2="176" stroke="currentColor" /><text x="30" y="206" text-anchor="middle" font-size="15">0</text><text x="70" y="206" text-anchor="middle" font-size="15">1</text><text x="110" y="206" text-anchor="middle" font-size="15">2</text><text x="150" y="206" text-anchor="middle" font-size="15">3</text><text x="190" y="206" text-anchor="middle" font-size="15">4</text><text x="230" y="206" text-anchor="middle" font-size="15">5</text><text x="270" y="206" text-anchor="middle" font-size="15">6</text><circle cx="70" cy="159" r="10" fill="var(--mint)" stroke="currentColor"/><circle cx="70" cy="132" r="10" fill="var(--mint)" stroke="currentColor"/><circle cx="70" cy="105" r="10" fill="var(--mint)" stroke="currentColor"/><circle cx="230" cy="159" r="10" fill="var(--mint)" stroke="currentColor"/><text x="160" y="244" text-anchor="middle" font-size="15">一つの丸が一件</text></g></svg><figcaption>一件だけ長い</figcaption></figure><p>平均は2ですが、中央値は1です。分散は(1＋1＋1＋9)÷4＝3で、長い一件の影響が分かります。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>全件が同じ2分</dt><dd>平均は2、各値の平均との差は0なので、全件を記述する分散も0です。平均が2という情報に、ばらつきがないことを追加できます。</dd><dt>0分が二件・4分が二件</dt><dd>平均は同じ2です。平均との差は−2、−2、2、2。二乗を平均すると4で、標準偏差は2分です。</dd><dt>1分が三件・5分が一件</dt><dd>平均は2ですが、中央値は1です。分散は(1＋1＋1＋9)÷4＝3で、長い一件の影響が分かります。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## 例：対応時間を要約する

1、2、2、3、12分の平均は20÷5＝4分、中央値は2分、最頻値も2分です。「通常どのくらいか」を伝えるなら中央値も有用です。平均だけで全ての利用者の待ち時間を代表できるとは限りません。ヒストグラムは値の分布、箱ひげ図は<a class="lesson-term" data-lesson-term href="#lesson-term-quartile">四分位数</a>などによる分布の概要を表します。

## 確率と期待値

独立な事象AとBがともに起こる確率はP(A)×P(B)です。公平なコインを2回投げて2回とも表になる確率は1/2×1/2＝1/4です。独立でないならそのまま掛けてはいけません。<a class="lesson-term" data-lesson-term href="#lesson-term-expected-value">期待値</a>は各結果にその確率を掛けて足します。100円の利益が確率0.3、利益0円が0.7なら期待利益は30円です。毎回30円になる意味ではありません。

## データから結論へ進むとき

母集団と標本、量的・質的データ、名義・順序・間隔・比例尺度を区別します。外れ値は誤入力とは限らず、理由を確認して扱います。欠損値を0と置くと意味が変わる場合があります。推定や仮説検定には誤りの可能性があり、有意差は実務上の効果の大きさと同じではありません。相関と因果も別です。

## まとめ

問い、対象、単位、分布、収集条件を確認します。計算が正しくても、偏った標本からの結論は不適切になり得ます。

## 分布の形と、確率の条件を読む

処理時間が3、4、4、5、24分の五件なら平均は8分、中央値は4分です。最後の長い一件が平均を押し上げます。短い案件の典型を説明するなら中央値、全体の処理時間を見積もるなら平均にも意味があります。異常値を除くときは入力誤りなのか、本当に待たされたのかを調べ、除外理由を記録します。

同じ箱からカードを取り出し、戻して再び引く場合と、戻さない場合では確率の条件が違います。赤3枚、青2枚から、戻さずに2回とも赤を引く確率は3/5×2/4＝0.3です。2回目は4枚のうち赤2枚なので、同じ3/5を掛けません。独立の装置故障なら確率を掛けられますが、共通電源の停止が両方に影響するなら独立と仮定できません。

調査の対象全体が母集団、実際に調べた一部が標本です。店舗の利用者全体について知りたいのに、特定の時間の来店者だけで調べると時間帯による偏りが残ります。層別抽出では時間帯や店舗などに分け、各層から標本を選びます。検定で差を検出できなかったことは、差がない証明ではありません。対象の数やばらつきも確認します。

<details><summary>平均と中央値の差が大きければ、必ず誤記？</summary><p>いいえ。極端に長い処理が実際にあった可能性もあります。発生状況と計測方法を調べます。</p></details>

<span id="ip-statistics-source-reasoning"></span>

## 割合の変化を、同じ集団の内訳へ戻って確かめる

集計した割合が変わったときは、各区分の中で割合が変わったのか、区分ごとの人数が変わったのかを分けます。オンライン申込みと窓口申込みで、完了までの難しさが違う例です。

| 申込方法 | 前月の件数 | 前月の完了率 | 当月の件数 | 当月の完了率 |
| --- | ---: | ---: | ---: | ---: |
| オンライン | 80 | 90％ | 20 | 90％ |
| 窓口 | 20 | 60％ | 80 | 60％ |

前月の完了は72＋12＝84件で全体の完了率は84％、当月は18＋48＝66件で66％です。各方法の完了率は同じでも、完了率の低い窓口の比率が増えたため、全体の割合が下がりました。二つの率を単純に平均した75％は、件数の重みを反映していません。

全体だけから「どちらの手続も使いにくくなった」と判断すると、資料にない変化を読み込むことになります。各方法の率が同じでも、利用者の構成がなぜ変わったかという調査課題は残ります。

**自分で検算する。** 翌月はオンライン50件、窓口50件で、各方法の完了率は同じでした。全体の完了率を求めてください。

<details><summary>解答と重みの確認を読む</summary>
<p>オンライン45件と窓口30件を足し、75件÷100件＝75％です。この月は件数が等しいため単純平均とも一致します。件数が異なる月まで同じ平均法を使えるわけではありません。</p>
</details>

## 抽出のしかたから確率の式を決める

10件の記録のうち3件に誤りがあり、重複なしで2件を無作為に調べます。「少なくとも1件」を数えるには、「1件もない」の確率を1から引くと簡単です。1件目に正常を引く確率は7/10。正常を1件除いた後、2件目に正常を引く確率は6/9です。答えは1−(7/10)×(6/9)＝8/15。1件目を戻してから2件目を選ぶなら2回とも7/10です。

5人から司会と記録を1人ずつ選ぶと、順に5×4＝20通りです。役割を区別せず委員を2人選ぶなら、同じ組が二重に数えられているので20÷2＝10組です。候補の並びを入れ替えて同じ結果なら、並べた通り数をそのまま使えません。

<figure id="ip-statistics-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="求めたい：誤りが少なくとも1件、補集合：正常を2件続けて引く、1件目 7/10 → 2件目 6/9、1 − (7/10 × 6/9) = 8/15"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">求めたい：誤りが少なくとも1件</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">補集合：正常を2件続けて引く</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">1件目 7/10 → 2件目 6/9</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">1 − (7/10 × 6/9) = 8/15</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>正常を引くたび、残りの総数と正常件数が1件減ります。</figcaption></figure>

## 代表値と分布を別々に読む

窓口Aの待ち時間が2、2、3、3、20分なら平均は6分、中央値は3分です。窓口Bが4、5、6、7、8分なら平均と中央値は6分です。普段の目安に中央値を見ても、Aの20分待ちを説明できません。長く待つ客への対策には分布や上端も確認します。分散は平均との差の二乗の平均、標準偏差はその平方根です。元の単位が分なら標準偏差も分なので、散らばりを待ち時間と同じ単位で説明できます。

ヒストグラムで「0以上5未満」「5以上10未満」に分けたとき、ちょうど5分は後者です。比較する窓口で区間幅と集計時刻をそろえます。また、摂氏温度は20℃が10℃の2倍を意味しない間隔尺度、所要時間は20分が10分の2倍を意味する比例尺度です。申込方法の種類は名義尺度、満足度の順位は順序尺度です。

待ち時間2、2、3、3、20分を5分幅で分けると、0分以上5分未満に4件、20分以上25分未満に1件が入ります。途中の区間は0件ですが、軸上ではその幅を残します。0件の区間を詰めると、20分が他の値から離れていることを読み取りにくくなります。

<figure id="ip-statistics-figure-2"><svg viewBox="0 0 360 195" width="360" height="195" style="max-width:100%;height:auto" role="img" aria-label="待ち時間の度数。0分以上5分未満に4件、5分以上20分未満は0件、20分以上25分未満に1件"><g fill="currentColor" fill-opacity=".2" stroke="currentColor"><rect x="38" y="38" width="56" height="100"/><rect x="262" y="113" width="56" height="25"/></g><path d="M38 27v111h280M33 38h5m-5 75h5m56 25v5m56-5v5m56-5v5m56-5v5m56-5v5" fill="none" stroke="currentColor"/><g fill="currentColor" font-size="13"><text x="4" y="23">件数</text><text x="18" y="43">4</text><text x="18" y="118">1</text><text x="18" y="143">0</text><text x="34" y="158">0</text><text x="90" y="158">5</text><text x="142" y="158">10</text><text x="198" y="158">15</text><text x="254" y="158">20</text><text x="310" y="158">25</text><text x="119" y="181">待ち時間（分）</text></g></svg><figcaption>5分幅の区間で待ち時間の度数を表しています。中央の3区間は0件です。</figcaption></figure>

## グラフと制約を使って判断する

A→Bに4分、B→Cに7分、A→Cに13分なら、A→B→Cの11分が最短です。ただしB→Cが運休すればその道は候補から外れます。頂点は地点、辺は道、矢印は使える向きです。先に制約を満たす道を残し、目的となる時間を比較する流れは最適化に共通します。

窓口で2分間に6人が到着し、その間に4人処理できた場合、最初に列が空なら2人残ります。1日当たりの平均の到着数と処理数が同じでも、一時的な集中で待ちは発生します。配置を決めるには平均値だけでなく、時間帯ごとの到着と処理を比べます。

## 推定・検定・回帰が答える問いを分ける

受付方法の変更で所要時間が短くなったか調べます。新方式の10件が平均6分、旧方式の10件が平均7分なら、標本の平均には1分の差があります。どちらもたまたま空いていた日を選んだ場合、この差をすべての利用日に広げられません。対象を同じ曜日・時間帯にそろえ、十分な件数を取って、標本のばらつきも確かめます。母集団の平均や差を標本から見積もるのが推定です。「平均に差がない」と仮定したとき、観測した差以上に極端な結果がどれくらい起こり得るかを調べるのが、仮説検定の考え方です。差が検出できなかった場合は件数やばらつきを見直します。検定の結果と、1分の短縮が現場で意味を持つかどうかは別の判断です。

予測では、例えば出荷件数を説明変数、作業時間を目的変数にします。例として式を「作業時間（分）＝20＋2×出荷件数」と置けば、出荷10件で40分、15件で50分です。20分は準備時間に相当する切片、2分/件は件数を1増やしたときの予測の変化です。実測が5〜20件の範囲しかないなら、100件で同じ式を使えるかは別に確かめます。また、件数の多い日に人員も増やしているなら、回帰の傾きだけで件数の因果効果を断定できません。

## 変化率と合計を単位で確認する

時速60 kmで30分、時速40 kmで30分走ると、距離は60×0.5＋40×0.5＝50 kmです。速度の単位km/hに時間hを掛けると距離kmになります。速度が時間とともに連続的に変わる場合、時間と速度のグラフの下の面積に当たる量を積分で求めます。逆に距離を時間で微分すると、その瞬間の速度に当たる変化率になります。単位が答えに合うかで、面積を求める問いか傾きを求める問いかを確かめられます。

商品PとQの個数を [3, 2] と並べると、数量をまとめたベクトルになります。価格 [100, 250] と同じ順に対応させて3×100＋2×250＝800円を求めます。店舗ごとに数量を行に並べ、商品を列にそろえれば、同じ価格との積和を各行で求められます。行と列が何を表すかを先に書くと、商品順の取り違えを防げます。

## 同じ平均でも、標準偏差を実際に求めて比べる

ある時間帯の受付時間を全件測った結果が4、4、8、8分だったとします。平均は6分、平均との差は−2、−2、＋2、＋2分です。これらをそのまま足すと0なので、二乗した4、4、4、4の平均を取ります。分散は4分²、平方根を取った標準偏差は2分です。別の時間帯が5、5、7、7分なら、平均は同じ6分でも、標準偏差は1分です。平均は代表値、標準偏差は平均との差の散らばりを読むのに使います。この例は各時間帯の4件すべてを比較するため、分散の分母を4としました。標本から母集団の分散を推定するための式が問題文に与えられた場合は、その指定に従います。

平均60点、標準偏差10点のテストで75点なら、平均との差は15点、標準偏差の1.5個分上です。偏差値を「50＋10×（得点−平均）÷標準偏差」とする式では65になります。得点の上限が100でも、偏差値は100点満点の得点ではありません。どの受験者集団の平均と標準偏差を使ったかで値が変わります。

## 仮定の下で珍しさを数え、判断の意味を確認する

操作手順を見直した結果、参加者5人全員が従来方式より早く完了しました。練習用に「手順に差はなく、各人が早くなるか遅くなるかの確率は各1/2、同点なし、各人の結果は独立」と仮定します。改善の向きだけを調べると先に決めていれば、観測した5人全員の改善以上に一方向へ偏るのは5人全員が早くなる場合だけです。その確率は (1/2)⁵＝1/32＝3.125％。改善・悪化のどちらの偏りも調べる設計なら、全員が遅くなる場合も含め、2/32＝6.25％になります。基準を事前に5％としたとき、この単純化した例の片側の判断と両側の判断は異なります。

この値は、仮定の下で同じかそれ以上に極端な結果が出る確率です。「手順に差がない確率が3.125％」と読み替えることはできません。順番を全員が旧方式→新方式にして練習効果が出たなら、仮定そのものを検討します。また、早くなった量が少なく、手順変更の負担が大きければ、採用するかどうかは別に判断します。

IPA Ver.6.5の項目34は、確率と統計の基本的な考え方を対象とし、仮説検定を用語例に挙げています。ここでは、仮定・確率・判断のつながりを簡単な数え上げで練習します。検定法ごとの公式の導出や検定統計量の計算を、本試験で必須とは確認できません。

## 小さな誤差が、比較結果を入れ替えるかを見る

平均応答が6.2秒と6.1秒の2台を、測定のずれが各±0.2秒ある方法で比べたとします。測定値から考えられる範囲は6.0〜6.4秒と5.9〜6.3秒で重なります。0.1秒差だけで片方が常に速いとは判断できません。測定の繰返しで偶然のばらつきを調べ、機器の時計がずれているなど一方向にずれる原因も点検します。後者は測定回数を増やすだけでは消えません。

回帰で2つの変数に強い正の相関があっても、共通の原因が両方を変えている可能性があります。例えば暖かい日に飲料の販売数と扇風機の利用時間が一緒に増えても、飲料の購入が扇風機の使用を増やしたとまでは言えません。相関係数は線形な関係の向きと強さを表し、因果を示す値ではありません。

<span id="textbook-statistics"></span>

## 調査の設計から、数字で言える範囲を決める

受付を改善した月、全体の平均待ち時間は短くなりました。ただし午前と午後で利用件数の構成が変わっています。数字を出す前に、何を比べれば改善の影響を説明できるかを決めます。

<figure id="ip-statistics-figure-3"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="問い、何を変えた効果か。集める、期間・客層・測り方を統一。まとめる、件数を分母にして計算。判断、平均と分布、偏りを点検"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">問い</text><text x="126" y="29" fill="currentColor" font-size="14">何を変えた効果か</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">集める</text><text x="126" y="83" fill="currentColor" font-size="14">期間・客層・測り方を統一</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">まとめる</text><text x="126" y="137" fill="currentColor" font-size="14">件数を分母にして計算</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">判断</text><text x="126" y="191" fill="currentColor" font-size="14">平均と分布、偏りを点検</text></svg><figcaption>同じ数字でも、測り方と比べる集団が異なると結論は変わります。</figcaption></figure>

<span id="statistics-textbook-skill-1"></span>

### 母集団と標本を決めてから選ぶ

一週間の利用者全体を知りたいのに、初日の開店直後だけを調べると、その時間帯の客しか含まれません。時間帯ごとに無作為に抽出するなど、母集団のどの部分が抜けやすいかを先に考えます。選ぶ順番に意味があるかも確認します。5人から受付役と記録役を一人ずつ選べば、受付5通り×記録4通りで20通り。二人の班を作るだけなら役の入れ替えは同じ班なので、20÷2＝10通りです。

<span id="statistics-textbook-skill-2"></span>

### 全体の平均を求め直す

改善前の午前40人は平均10分、午後60人は平均20分でした。延べ待ち時間は400＋1,200＝1,600分なので全体平均は16分。改善後に午前80人が11分、午後20人が21分なら、全体平均は(880＋420)÷100＝13分です。全体は3分短くなった一方、各時間帯は1分ずつ長くなっています。午前の割合が増えたためです。改善の効果を比べるなら前後で時間帯の比率をそろえるか、時間帯別に結果を示します。

<span id="statistics-textbook-skill-3"></span>

### 代表値とばらつきをセットで読む

5、5、10、10、20分の平均は10分で、中央値も10分です。5、9、10、11、15分でも平均と中央値は10分ですが、前者は20分待つ例があります。平均との差の二乗を平均した分散は前者が30分²、後者が10.4分²。平方根を取った標準偏差はおよそ5.48分と3.22分です。平均だけでは長い待ちの生じ方を区別できません。度数分布をヒストグラムにするときは、異なる幅の区間なら面積が度数を表すように高さを調整します。

<span id="statistics-textbook-skill-4"></span>

### 回帰と最適化で結論の根拠を分ける

回帰で来客数を説明変数、待ち時間を目的変数に置くと、来客数から待ちの傾向を見積もれます。人員も同時に変わるなら、相関だけで来客が増えたことが原因とは断定しません。別に、窓口の増設案を選ぶ問題では、人件費を制約、待ち時間を目的といったように設定します。処理が到着より速い時間帯でも、短時間に到着が集中すれば列は生じます。平均の到着数だけで待ちがなくなるとは判断しません。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　午前の平均が12分で60人、午後の平均が18分で40人でした。「全体の平均は15分」と報告されました。何を確認しますか。

15分は時間帯の平均を同じ重みで足した値です。一人あたりの平均は (60×12＋40×18)÷100＝14.4分。時間帯を等しく比べる指標を使うなら、その意図と重みを明記します。

</details>

**復習の目安**　母集団、分母、分布、比較条件を確認し、代表値が表す範囲を説明できます。

予測値と実測値の差で二つのモデルを比較する手順は、[回帰分析の読み方](/qualifications/it-passport/ip-regression-residuals/)で練習できます。


<section class="guided-lesson" id="guided-ip-statistics" aria-labelledby="ip-statistics-guided-title">
<h3 id="ip-statistics-guided-title">途中で確認　条件で絞った母数</h3>
<p id="ip-statistics-guided-prompt">申込者100人のうち、40人がオンラインで申し込みました。オンライン申込者のうち10人が日時を変更しました。オンライン申込者に限った日時変更の割合を、％の数字で答えてください。</p>
<form data-guided-practice data-expected="25" data-guided-hint="分母は全申込者ではなく、質問で対象にした申込方法の人数です。" aria-labelledby="ip-statistics-guided-title" aria-describedby="ip-statistics-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label for="ip-statistics-guided-answer">答え（数字）</label>
<input type="text" inputmode="numeric" id="ip-statistics-guided-answer" autocomplete="off">
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>10÷40×100＝25％です。10÷100＝10％は、全申込者のうちオンラインで申し込み、かつ日時を変えた人の割合です。どの集団を分母にしたかを書けば、二つの答えの違いが分かります。</p>
</details>
</section>
