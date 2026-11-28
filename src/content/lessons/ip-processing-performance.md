---
{
  "stableId": "ip-processing-performance",
  "qualification": "it-passport",
  "title": "CPUの処理時間と転送速度：単位とボトルネックを読む",
  "description": "周波数と処理時間の関係を条件付きで説明する。転送量と速度の単位をそろえる。全体の待ち時間を分解して改善対象を選ぶ。理由と途中の考え方を、図・例題・練習問題で学びます。",
  "order": 49,
  "minutes": 85,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 15,
  "syllabus": [
    40,
    41,
    42
  ],
  "objectives": [
    "周波数と処理時間の関係を条件付きで説明する",
    "転送量と速度の単位をそろえる",
    "全体の待ち時間を分解して改善対象を選ぶ"
  ],
  "prerequisite": "CPU・主記憶・補助記憶の役割と、ビット・バイトを確認して進みます。",
  "keywords": [
    "クロック周波数",
    "サイクル",
    "ボトルネック",
    "応答時間",
    "スループット",
    "ITパスポート"
  ],
  "glossary": [
    {
      "term": "クロック周波数",
      "definition": "クロックが1秒に繰り返す回数。処理時間を決める要素の一つですが、命令数そのものではありません。"
    },
    {
      "term": "サイクル",
      "definition": "クロックの繰返しの一単位。命令と一対一に対応するとは限りません。"
    },
    {
      "term": "ボトルネック",
      "definition": "全体の処理量や速度を制限する部分。ほかの部分だけを改善しても効果が限られることがあります。"
    },
    {
      "term": "応答時間",
      "definition": "要求を出してから結果を受け取るまでの時間。通信や待ち時間を含む場合があります。"
    },
    {
      "term": "スループット",
      "definition": "一定時間に処理できる仕事の量。1件の応答時間とは違う指標です。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-processing-performance-term-1",
      "term": "クロック周波数"
    },
    {
      "id": "ip-processing-performance-term-2",
      "term": "サイクル"
    },
    {
      "id": "ip-processing-performance-term-3",
      "term": "ボトルネック"
    },
    {
      "id": "ip-processing-performance-term-4",
      "term": "応答時間"
    },
    {
      "id": "ip-processing-performance-term-5",
      "term": "スループット"
    }
  ]
}
---

## 処理時間は、仕事の量と処理できる速さから考えます

CPUは命令に従って計算や制御を行う装置です。プログラムを実行する際は、命令や必要なデータを記憶装置から取り出し、値を操作し、結果を記録します。利用者が感じる待ち時間には、この計算のほか、データの読込み、ネットワーク通信、順番待ちなども含まれます。

したがって、性能を比較する際は何の時間を測っているかを先に決めます。CPUだけで計算する時間と、要求から結果を受け取るまでの<a class="lesson-term" data-lesson-term href="#lesson-term-ip-processing-performance-term-4">応答時間</a>は同じではありません。また、1件が終わるまでの時間と、1秒に何件を終えられるかという<a class="lesson-term" data-lesson-term href="#lesson-term-ip-processing-performance-term-5">スループット</a>も区別します。複数の仕事を並行に進めれば、1件の時間を短くせずに全体の処理件数が増える場合もあります。

この章の計算では、指定された仕事量と単位をそろえ、途中の仮定を明示します。平均<a class="lesson-term" data-lesson-term href="#lesson-term-ip-processing-performance-term-2">サイクル</a>数を使う例は、周波数だけでは性能を決められない理由を理解する補足です。詳細なCPU内部設計や、特定製品の性能を推定する公式として扱うものではありません。

<span id="performance-clock"></span>
## GHzは、一秒に何回の繰返しがあるかを表します

クロックは処理のタイミングを取るための周期的な信号で、一回の繰返しをサイクルと呼びます。<a class="lesson-term" data-lesson-term href="#lesson-term-ip-processing-performance-term-1">クロック周波数</a>のHzは一秒当たりの回数です。1GHzは10億Hzなので、一秒に10億サイクルとなります。2GHzなら一秒に20億サイクルです。

命令一つが必ず一サイクルで終わるとは限りません。同じ命令数でも、命令の種類、データの待ち、装置の仕組みなどで必要なサイクル数が変わります。問題で平均値が与えられたときは、その仮定を使って必要サイクル数を求めます。まず仕事全体の必要量を求め、その後で一秒に進められる量で割る順序です。

<figure id="ip-processing-performance-clock-picture" data-ip-visual-type="graph"><svg viewBox="0 0 320 245" width="320" height="245" role="img" aria-label="同じ時間内に規則的な山が4回と8回現れる、二つのクロックの比較" style="color:var(--ink)"><text x="160" y="26" fill="currentColor" font-size="18" text-anchor="middle">同じ長さの時間で比較</text><path d="M25 45H295M25 125H295" stroke="currentColor"/><path d="M28 95h16.5v-30h33v30h16.5h16.5v-30h33v30h16.5h16.5v-30h33v30h16.5h16.5v-30h33v30h16.5" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="160" y="123" fill="currentColor" font-size="17" text-anchor="middle">4回の繰返し</text><path d="M28 175h8.25v-30h16.5v30h8.25h8.25v-30h16.5v30h8.25h8.25v-30h16.5v30h8.25h8.25v-30h16.5v30h8.25h8.25v-30h16.5v30h8.25h8.25v-30h16.5v30h8.25h8.25v-30h16.5v30h8.25h8.25v-30h16.5v30h8.25" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="160" y="203" fill="currentColor" font-size="17" text-anchor="middle">8回の繰返し</text></svg><figcaption>下は同じ時間に上の2倍の繰返しがある模式図です。繰返しの速さが2倍でも、一つの仕事に必要な繰返し回数まで同じとは限りません。</figcaption></figure>

### 基本例：6億サイクルの処理に必要な時間

必要量が6億サイクル、周波数が2GHzなら、一秒に20億サイクル進める仮定なので、6億÷20億＝0.3秒です。単位で書けば「サイクル÷(サイクル／秒)」となり、秒が残ります。ここで6億×20億と掛けると時間の単位に戻らないため、式の向きが違うと分かります。

必要量が「3億命令、1命令当たり平均2サイクル」と与えられた場合も、3億×2＝6億サイクルと準備してから同じ計算へ進みます。命令、サイクル、秒という異なる単位を、意味を確認せずに同じ数として扱わないことが大切です。

### 標準例：周波数が高い方が、必ず短時間とは限りません

同じ3億命令を実行する比較で、Aは3GHz・平均3サイクル／命令、Bは2GHz・平均1サイクル／命令とします。Aは必要量9億サイクルを毎秒30億サイクルで進めるので0.3秒、Bは必要量3億を毎秒20億で進めるので0.15秒です。周波数の低いBが、この条件では短時間になります。

この比較は、命令数と平均サイクル数が指定された単純化した例です。実際の異なるCPUでは命令の仕組みや並列処理も変わるため、周波数やこの式の一部だけを抜き出して優劣を決めません。同じ仕事を同じ条件で測るベンチマークや、用途に応じた応答時間などと組み合わせて判断します。

<section class="ip-visual-lab" data-ip-lab id="ip-processing-performance-visual-lab"><h3>命令数・1命令の手間・周波数を一つずつ変える</h3><p>計算時間の比較用に、入出力や待ち時間を除きます。各状態では記載した平均サイクル数が仕事全体に当てはまると仮定します。実在するCPUの比較や実測値ではありません。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-processing-performance-case">命令数・1命令の手間・周波数を一つずつ変える</label><input id="ip-processing-performance-case" type="range" min="0" max="2" step="1" value="0" data-ip-lab-choice><output data-ip-lab-value aria-live="off">3億命令・2サイクル・2GHz</output></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="必要なサイクルは3億×2＝6億。2GHzは1秒20億サイクルなので、6億÷20億＝0.30秒です。命令数に周波数を掛けるのではなく、必要量を1秒に処理できる量で割ります。" ><figure id="ip-processing-performance-state-0" data-ip-visual-type="graph"><svg viewBox="0 0 320 235" width="320" height="235" role="img" aria-label="同じ基準で比較したCPU処理時間の棒グラフ" style="color:var(--ink)"><text x="160" y="28" fill="currentColor" font-size="17" text-anchor="middle">計算例：必要なサイクルと時間</text><path d="M35 70V160H300" fill="none" stroke="currentColor"/><rect x="35" y="90" width="75" height="46" fill="var(--mint)" stroke="currentColor"/><text x="160" y="122" fill="currentColor" font-size="23" text-anchor="middle">0.30秒</text><text x="160" y="205" fill="currentColor" font-size="16" text-anchor="middle">2GHz・6億サイクル</text><text x="35" y="179" fill="currentColor" font-size="16" text-anchor="middle">0</text><text x="160" y="179" fill="currentColor" font-size="16" text-anchor="middle">0.5</text><text x="285" y="179" fill="currentColor" font-size="16" text-anchor="middle">1.0</text><text x="160" y="230" fill="currentColor" font-size="14" text-anchor="middle">横軸：時間（秒）、同じ尺度で比較</text></svg><figcaption>3億命令・2サイクル・2GHz</figcaption></figure><p>必要なサイクルは3億×2＝6億。2GHzは1秒20億サイクルなので、6億÷20億＝0.30秒です。命令数に周波数を掛けるのではなく、必要量を1秒に処理できる量で割ります。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="必要量は6億サイクルのまま、1秒の処理量が30億サイクルへ増えるので0.20秒です。この仮定では1.5倍の処理速度になり、時間は3分の2になります。" hidden><figure id="ip-processing-performance-state-1" data-ip-visual-type="graph"><svg viewBox="0 0 320 235" width="320" height="235" role="img" aria-label="同じ基準で比較したCPU処理時間の棒グラフ" style="color:var(--ink)"><text x="160" y="28" fill="currentColor" font-size="17" text-anchor="middle">計算例：必要なサイクルと時間</text><path d="M35 70V160H300" fill="none" stroke="currentColor"/><rect x="35" y="90" width="49.99999999999999" height="46" fill="var(--mint)" stroke="currentColor"/><text x="160" y="122" fill="currentColor" font-size="23" text-anchor="middle">0.20秒</text><text x="160" y="205" fill="currentColor" font-size="16" text-anchor="middle">3GHz・6億サイクル</text><text x="35" y="179" fill="currentColor" font-size="16" text-anchor="middle">0</text><text x="160" y="179" fill="currentColor" font-size="16" text-anchor="middle">0.5</text><text x="285" y="179" fill="currentColor" font-size="16" text-anchor="middle">1.0</text><text x="160" y="230" fill="currentColor" font-size="14" text-anchor="middle">横軸：時間（秒）、同じ尺度で比較</text></svg><figcaption>3億命令・2サイクル・3GHz</figcaption></figure><p>必要量は6億サイクルのまま、1秒の処理量が30億サイクルへ増えるので0.20秒です。この仮定では1.5倍の処理速度になり、時間は3分の2になります。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="周波数は最初と同じでも、1命令に必要なサイクルが半分なら必要量は3億。時間は3億÷20億＝0.15秒です。クロック周波数だけでは処理時間を比較できない理由が、この違いに表れます。" hidden><figure id="ip-processing-performance-state-2" data-ip-visual-type="graph"><svg viewBox="0 0 320 235" width="320" height="235" role="img" aria-label="同じ基準で比較したCPU処理時間の棒グラフ" style="color:var(--ink)"><text x="160" y="28" fill="currentColor" font-size="17" text-anchor="middle">計算例：必要なサイクルと時間</text><path d="M35 70V160H300" fill="none" stroke="currentColor"/><rect x="35" y="90" width="37.5" height="46" fill="var(--mint)" stroke="currentColor"/><text x="160" y="122" fill="currentColor" font-size="23" text-anchor="middle">0.15秒</text><text x="160" y="205" fill="currentColor" font-size="16" text-anchor="middle">2GHz・3億サイクル</text><text x="35" y="179" fill="currentColor" font-size="16" text-anchor="middle">0</text><text x="160" y="179" fill="currentColor" font-size="16" text-anchor="middle">0.5</text><text x="285" y="179" fill="currentColor" font-size="16" text-anchor="middle">1.0</text><text x="160" y="230" fill="currentColor" font-size="14" text-anchor="middle">横軸：時間（秒）、同じ尺度で比較</text></svg><figcaption>3億命令・1サイクル・2GHz</figcaption></figure><p>周波数は最初と同じでも、1命令に必要なサイクルが半分なら必要量は3億。時間は3億÷20億＝0.15秒です。クロック周波数だけでは処理時間を比較できない理由が、この違いに表れます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>条件ごとの図の読み方と答え</summary><dl><dt>3億命令・2サイクル・2GHz</dt><dd>必要なサイクルは3億×2＝6億。2GHzは1秒20億サイクルなので、6億÷20億＝0.30秒です。命令数に周波数を掛けるのではなく、必要量を1秒に処理できる量で割ります。</dd><dt>3億命令・2サイクル・3GHz</dt><dd>必要量は6億サイクルのまま、1秒の処理量が30億サイクルへ増えるので0.20秒です。この仮定では1.5倍の処理速度になり、時間は3分の2になります。</dd><dt>3億命令・1サイクル・2GHz</dt><dd>周波数は最初と同じでも、1命令に必要なサイクルが半分なら必要量は3億。時間は3億÷20億＝0.15秒です。クロック周波数だけでは処理時間を比較できない理由が、この違いに表れます。</dd></dl></details><p class="ip-lab-note">図の操作は理解のための練習で、学習記録の得点には含みません。</p></section>

## 記憶装置が速いか、どのデータを使うかも時間へ影響します

CPUが計算できても、必要なデータが届くまで待つことがあります。主記憶より速い小容量のキャッシュメモリに、よく使う内容を置くのは、この待ちを短くする工夫です。キャッシュに必要な内容があった場合をヒット、なかった場合をミスと呼びます。

たとえばヒット時の所要時間2ns、ミス時は主記憶からの取得も含めて50ns、ヒット率90%という仮定なら、平均は2×0.9＋50×0.1＝6.8nsです。この50nsはミス時の総時間と指定したため、さらに2nsを足しません。資料が主記憶部分だけの時間を示すなら式が変わるので、値がどの範囲を含むかを読みます。

同じ周波数でも、扱うデータやキャッシュの利用状況によって待ちが変わる理由がここにあります。キャッシュ容量が大きいと必ずすべての仕事が同じ割合で速くなる、という意味ではありません。どの部分が制限しているかを、実際の処理に即して確認する必要があります。

<span id="performance-transfer"></span>
## 転送量と転送速度は、同じ単位に直してから割ります

転送時間は、送るデータ量を、一秒に送れる量で割って求めます。データ量がバイト、通信速度がbit/sなら、両者をそのまま割れません。1バイト＝8ビットを使い、分子をビットへ直すか、分母をバイト毎秒へ直して単位をそろえます。

通信速度のMbpsではMを1,000,000倍として読むのが一般的ですが、データ量のMBやMiBの約束は問題で確認します。以下は1MB＝1,000,000バイト、1Mbps＝1,000,000ビット／秒と明示して計算します。大文字Bのバイトと小文字bのビットを見分けるだけでも、8倍の取り違えを防げます。

### 応用例：80MBを100Mbpsで送る時間

付加情報も待ちもなく、一定の100Mbpsで80MBの本体を送るとします。80MBは640メガビットなので、640÷100＝6.4秒です。速度を100÷8＝12.5MB／秒へ直し、80÷12.5としても同じ結果になります。異なる直し方で検算すると、ビットとバイトの混同を見つけやすくなります。

実効速度が公称値の80%と与えられたら、使う速度は100×0.8＝80Mbpsです。640÷80＝8秒となります。時間に0.8を掛けると5.12秒になり、速度が低下したのに速く終わるという矛盾が生じます。計算結果の増減が状況と合うかも、重要な確認です。

圧縮を加える場合は、送る量が変わるだけでなく圧縮・展開の時間も増える場合があります。「容量が半分だから全体時間も必ず半分」とは限りません。どこまでの時間を比較するかを、問題の条件でそろえます。

<span id="performance-bottleneck"></span>
## 最も長い部分を調べて、改善の効果を見積もります

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-processing-performance-term-3">ボトルネック</a>は、全体の処理量や速度を制限する部分です。直列に行う処理では、全体時間を各部分へ分解すると、どこを短くする効果が大きいかを考えられます。ただし並行処理や順番待ちがある場合は、単純な合計だけでは表せないため、処理の関係を先に確認します。

<figure id="ip-processing-performance-measurement-record" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>独自の測定記録：集計ファイルの作成</strong></p><dl><dt>入力の読込み</dt><dd>0.4秒</dd><dt>CPUの計算</dt><dd>0.2秒</dd><dt>ネットワーク送信</dt><dd>1.4秒</dd></dl><p>三つを順に実行し、重ならないという条件です。合計2.0秒。送信の1.4秒が最も長い部分です。</p></div><figcaption>全体の待ち時間を分解した記録です。CPUだけを速くしても、読込みや送信の時間まで同じ割合で短くなるわけではありません。</figcaption></figure>

上の測定でCPU時間を半分の0.1秒へ短縮しても、合計は0.4＋0.1＋1.4＝1.9秒です。CPU部分は2倍の速さでも、全体は2.0÷1.9で約1.05倍にとどまります。一方、送信を半分の0.7秒にできるなら、合計は0.4＋0.2＋0.7＝1.3秒です。同じ「半分」でも、元の全体に占める割合によって効果が違います。

測定対象の処理が変われば、ボトルネックも変わります。データ量の大きい処理、計算の多い処理、利用者が一斉に要求する処理を、同じ一つの数値だけで判断しないようにします。改善後も測り直すことで、別の部分が制限するようになった変化を確かめられます。

## 自力で単位と改善の意味を確かめる

1. 4億命令を平均3サイクル／命令、2GHzで実行する単純化した計算時間を求めてください。
2. 50MBを20Mbpsで送ります。1MB＝1,000,000バイト、速度一定、付加情報なしとすると何秒ですか。
3. 読込み1秒・計算3秒・送信6秒を重ならずに実行します。計算だけを3倍の速さにしたとき、全体は何秒になりますか。全体まで3倍になるかも説明します。

<details><summary>解答と検算を読む</summary><p>1は4億×3＝12億サイクル。12億÷20億＝0.6秒です。命令数に平均サイクル数を掛けてから周波数で割ります。</p><p>2は50×8＝400メガビット、400÷20＝20秒です。速度を2.5MB／秒へ直して50÷2.5としても確認できます。</p><p>3は計算部分だけが3÷3＝1秒へ短くなるので、全体は1＋1＋6＝8秒です。元の10秒からの改善であり、全体が3分の1になるわけではありません。読込みと送信はそのまま残っています。</p></details>

## 数字を比較する前に、何を測る値かを確かめます

周波数は繰返しの回数、転送速度は一秒当たりの量、応答時間は要求から結果までの時間です。それぞれの意味を押さえ、仕事量と単位、含める時間の範囲をそろえます。計算後には、速くしたのに時間が増えていないか、ビットとバイトを混ぜていないか、全体と一部分を取り違えていないかを点検してください。

## 出典と適用範囲

[IPA「ITパスポート試験 シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の項目40・41・42を参照しました。確認日：2026年11月28日。図と例題は独自に作成した学習用のものです。
