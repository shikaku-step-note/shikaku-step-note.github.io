---
{
  "stableId": "ip-computer",
  "qualification": "it-passport",
  "title": "CPU・メモリ・入出力",
  "description": "主要装置の役割と記憶階層を説明する。単純な処理時間を計算する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 48,
  "minutes": 98,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 15,
  "syllabus": [
    40,
    41,
    42
  ],
  "objectives": [
    "主要装置の役割と記憶階層を説明する",
    "単純な処理時間を計算する"
  ],
  "prerequisite": "直前の「プログラム言語・Webとデータ表現」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "CPU",
    "キャッシュメモリ",
    "DRAM",
    "SSD"
  ],
  "glossary": [
    {
      "term": "CPU",
      "definition": "プログラムの命令を解釈し演算や制御を行う中心的な装置。"
    },
    {
      "term": "キャッシュメモリ",
      "definition": "頻繁に使うデータ等を高速に利用するための小容量の記憶領域。"
    },
    {
      "term": "DRAM",
      "definition": "記憶内容の保持にリフレッシュを必要とし、主記憶に広く用いられる半導体メモリ。"
    },
    {
      "term": "SSD",
      "definition": "フラッシュメモリ等を用いてデータを保存する補助記憶装置。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "cpu",
      "term": "CPU"
    },
    {
      "id": "cache-memory",
      "term": "キャッシュメモリ"
    },
    {
      "id": "dram",
      "term": "DRAM"
    },
    {
      "id": "ssd",
      "term": "SSD"
    },
    {
      "id": "clock-frequency",
      "term": "クロック周波数",
      "definition": "同期の基準となる信号の周期が、1秒間に何回あるかを表します。同じ値でも、命令に必要な周期数などが違えば処理時間は変わります。"
    },
    {
      "id": "register",
      "term": "レジスタ",
      "definition": "CPUの内部で、演算に使う値や命令の実行状態などを一時的に保持する小さな記憶領域です。"
    }
  ]
}
---

## コンピュータの基本要素

コンピュータは、プログラムの命令を読み、その順にデータを計算します。中心となる<a class="lesson-term" data-lesson-term href="#lesson-term-cpu">CPU</a>は、計算する装置と、命令の順序や装置間の受渡しを制御する装置の役割を持ちます。処理中の命令やデータを置くのが主記憶、電源を切った後もファイルを残す保存先にはSSDなどの補助記憶を使います。

キーボードなどで取り込む装置が入力装置、画面などへ結果を伝えるものが出力装置です。CPU、記憶、入出力の間をデータが移る通り道をバスと呼びます。遅い仕事を調べるときは、計算と、データを読む・運ぶ・書く処理を分けると、改善すべき場所を絞れます。

<span id="ip-computer-source-reasoning"></span>


<span id="ip-computer-upgrade-foundations"></span>


<figure id="ip-computer-original-illustration" class="ip-generated-illustration" data-ip-visual-type="illustration"><img src="/images/it-passport/computer-parts-1200.webp" srcset="/images/it-passport/computer-parts-600.webp 600w, /images/it-passport/computer-parts-1200.webp 1200w" sizes="(max-width: 760px) calc(100vw - 40px), 760px" width="1200" height="800" loading="lazy" decoding="async" alt="CPUの冷却部、主記憶のメモリ、保存用の記憶装置を見分けるコンピュータの内部"><figcaption>CPUは冷却部の下、細長いメモリは作業中の内容を置く主記憶、ケーブルにつながる記憶装置は保存用です。部品の役割を見分けるための模式画で、特定製品の配置や互換性を示すものではありません。（当サイトのオリジナル解説画）</figcaption></figure>

## 命令とデータを読み、結果の行き先まで追う

CPUは、命令に従って数値の計算や比較を行い、ほかの装置との受渡しを制御します。命令は「足す」「比較する」などの処理の指示、データはその処理で扱う値です。一般的な仕組みでは、実行に必要な命令やデータを主記憶へ置き、CPUが読み出して処理します。

CPU内のレジスタは、今の演算に使う値や実行の状態などを一時的に置く小さな記憶領域です。主記憶はそれより多くのプログラムやデータを置く場所、SSDなどの補助記憶は電源を切った後も残すファイルの保存先です。役割が違うので、容量が大きい保存装置を増やすことと、実行時に使う主記憶を増やすことは同じ対策にはなりません。

### 例題　保存したことと、処理に使えることを分ける

SSDへ集計用ファイルを保存していても、そのファイルを使う処理では、必要なデータを読み込む時間がかかります。読み込んだ値をCPUが演算し、結果を画面へ出したり、別のファイルへ保存したりします。入力、読み込み、演算、書込みを区別すると、どの段階が遅いかを調べられます。

10と20を足す単純な処理でも、値を読む段階、演算で30を得る段階、その30を指定した場所へ保存する段階を分けられます。CPUの計算が速くなっても、読み込みや保存の時間が同じなら全体は同じ割合では短くなりません。以下の工程表の例で、時間の内訳を別々に変える理由を確かめます。

装置の名前を覚えるときも、「どこにあり、何を置き、いつ必要か」を結び付けます。詳しいCPU内部の設計はこの試験の基礎説明を超えるため追い込みすぎず、命令とデータ、記憶階層、単位をそろえた測定を重点にします。新しい「処理性能」の章では、この基礎からボトルネックの計算を独立して練習します。

<figure id="ip-computer-chip-object" data-ip-visual-type="illustration"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 250" width="480" height="375" role="img" aria-label="CPUの模式図。周囲の端子と、命令に従う演算・制御の役割。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="95" y="65" width="130" height="110" fill="var(--blue)" stroke="currentColor" /><rect x="116" y="88" width="88" height="64" fill="var(--paper)" stroke="currentColor" /><text x="160" y="129" text-anchor="middle" font-size="25">CPU</text><line x1="104" y1="46" x2="104" y2="65" stroke="currentColor" stroke-width="5"/><line x1="104" y1="175" x2="104" y2="194" stroke="currentColor" stroke-width="5"/><line x1="128" y1="46" x2="128" y2="65" stroke="currentColor" stroke-width="5"/><line x1="128" y1="175" x2="128" y2="194" stroke="currentColor" stroke-width="5"/><line x1="152" y1="46" x2="152" y2="65" stroke="currentColor" stroke-width="5"/><line x1="152" y1="175" x2="152" y2="194" stroke="currentColor" stroke-width="5"/><line x1="176" y1="46" x2="176" y2="65" stroke="currentColor" stroke-width="5"/><line x1="176" y1="175" x2="176" y2="194" stroke="currentColor" stroke-width="5"/><line x1="200" y1="46" x2="200" y2="65" stroke="currentColor" stroke-width="5"/><line x1="200" y1="175" x2="200" y2="194" stroke="currentColor" stroke-width="5"/><line x1="216" y1="46" x2="216" y2="65" stroke="currentColor" stroke-width="5"/><line x1="216" y1="175" x2="216" y2="194" stroke="currentColor" stroke-width="5"/><line x1="77" y1="76" x2="95" y2="76" stroke="currentColor" stroke-width="5"/><line x1="225" y1="76" x2="243" y2="76" stroke="currentColor" stroke-width="5"/><line x1="77" y1="100" x2="95" y2="100" stroke="currentColor" stroke-width="5"/><line x1="225" y1="100" x2="243" y2="100" stroke="currentColor" stroke-width="5"/><line x1="77" y1="124" x2="95" y2="124" stroke="currentColor" stroke-width="5"/><line x1="225" y1="124" x2="243" y2="124" stroke="currentColor" stroke-width="5"/><line x1="77" y1="148" x2="95" y2="148" stroke="currentColor" stroke-width="5"/><line x1="225" y1="148" x2="243" y2="148" stroke="currentColor" stroke-width="5"/><line x1="77" y1="168" x2="95" y2="168" stroke="currentColor" stroke-width="5"/><line x1="225" y1="168" x2="243" y2="168" stroke="currentColor" stroke-width="5"/><text x="160" y="30" text-anchor="middle" font-size="16">命令に従って演算・制御</text><text x="160" y="229" text-anchor="middle" font-size="15">形は模式図。内部の配置は省略</text></g></svg><figcaption>CPUの外形を単純化した図です。計算する対象のデータと、何をするかを指示する命令を読み、演算と制御を行います。</figcaption></figure><figure id="ip-computer-memory-purpose" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="記憶の役割を対応させる観察票"><table><caption>記憶の役割を対応させる観察票</caption><thead><tr><th scope="col">場所</th><th scope="col">使う目的</th><th scope="col">電源を切った後</th></tr></thead><tbody><tr><th scope="row">CPU内の小さな記憶</th><td>今の演算や状態</td><td>通常は内容を保持しない</td></tr><tr><th scope="row">主記憶</th><td>実行中のプログラムとデータ</td><td>一般的なDRAMでは保持しない</td></tr><tr><th scope="row">補助記憶</th><td>ファイルなどを長く保存</td><td>SSD等は保持する</td></tr></tbody></table></div><figcaption>記憶の役割を対応させる観察票</figcaption></figure>

<section class="ip-visual-lab" id="ip-computer-visual-lab" data-ip-lab aria-labelledby="ip-computer-visual-title"><h3 id="ip-computer-visual-title">入力・演算・結果の保存を、途中状態で読む</h3><p>10と20を足して結果を記録する抽象的な例です。実際のCPUの全命令や回路を再現する図ではありません。状態を切り替え、どこまで完了したかを区別します。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label><input type="radio" name="ip-computer-case" data-ip-lab-choice value="0" checked> 値を取り込む段階</label><label><input type="radio" name="ip-computer-case" data-ip-lab-choice value="1"> 演算した段階</label><label><input type="radio" name="ip-computer-case" data-ip-lab-choice value="2"> 結果を記録した段階</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="計算に使う値を記憶から取り込みます。入力したデータと、処理の指示としての命令を区別します。"><figure id="ip-computer-case-0" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="単純化した実行状態。主記憶：入力10、20。CPU内：最初の値10。結果：まだ保存していない" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">単純化した実行状態</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">主記憶：入力10、20</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">CPU内：最初の値10</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">結果：まだ保存していない</text></g></svg><figcaption>値を読む</figcaption></figure><p>計算に使う値を記憶から取り込みます。入力したデータと、処理の指示としての命令を区別します。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="命令に従って値を演算します。計算した結果ができても、目的の保存先へ書き込む処理が残っています。" hidden><figure id="ip-computer-case-1" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="単純化した実行状態。主記憶：入力10、20。CPU内：10＋20＝30。結果：まだ保存していない" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">単純化した実行状態</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">主記憶：入力10、20</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">CPU内：10＋20＝30</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">結果：まだ保存していない</text></g></svg><figcaption>演算する</figcaption></figure><p>命令に従って値を演算します。計算した結果ができても、目的の保存先へ書き込む処理が残っています。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="得られた結果を指定した場所へ記録します。画面への出力や補助記憶への保存など、どの処理まで終えたかを確かめます。" hidden><figure id="ip-computer-case-2" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="単純化した実行状態。主記憶：入力10、20。CPU内：計算結果30。保存先：結果30を記録" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">単純化した実行状態</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">主記憶：入力10、20</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">CPU内：計算結果30</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">保存先：結果30を記録</text></g></svg><figcaption>結果を記録する</figcaption></figure><p>得られた結果を指定した場所へ記録します。画面への出力や補助記憶への保存など、どの処理まで終えたかを確かめます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>値を取り込む段階</dt><dd>計算に使う値を記憶から取り込みます。入力したデータと、処理の指示としての命令を区別します。</dd><dt>演算した段階</dt><dd>命令に従って値を演算します。計算した結果ができても、目的の保存先へ書き込む処理が残っています。</dd><dt>結果を記録した段階</dt><dd>得られた結果を指定した場所へ記録します。画面への出力や補助記憶への保存など、どの処理まで終えたかを確かめます。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## 工程表から、全体を速くする場所を選ぶ

一つの仕事に複数の工程があれば、速くした部分以外の時間は残ります。次の集計は、読込み、計算、保存の順で工程が重ならないものとします。

| 工程 | 改善前 | CPU計算を4倍速に | 読込みを半分に |
| --- | ---: | ---: | ---: |
| 読込み | 6秒 | 6秒 | 3秒 |
| 計算 | 4秒 | 1秒 | 4秒 |
| 保存 | 2秒 | 2秒 | 2秒 |
| 全体 | 12秒 | 9秒 | 9秒 |

どちらの改善でも12秒から9秒になります。CPU計算が4倍速でも読込みと保存の8秒が残るため、全体は4倍になりません。CPUをいくら速くしても、ほかが同じなら8秒より短くできません。

同じデータを再度使うときは、キャッシュから取得できる範囲が増える場合もあります。その効果は初回と再実行を分けて測り、毎回違うデータを読む仕事へ再実行時の時間をそのまま当てはめないようにします。

**改善を組み合わせる。** CPUと読込みを上のように改善し、保存時間も半分にすると、合計は何秒でしょうか。

<details><summary>解答と残った工程を読む</summary>
<p>読込み3秒、計算1秒、保存1秒で5秒です。各工程へ対応する変更を個別に適用し、最後に足すと改善倍率の二重適用を防げます。</p>
</details>

GPUは、多数の計算を並行して行う処理などに使う演算装置です。CPUとは得意な処理が違うため、GPUを追加するだけで、すべての仕事が速くなるとは限りません。

## 速さは一つの数字だけで決まらない

<a class="lesson-term" data-lesson-term href="#lesson-term-clock-frequency">クロック周波数</a>は同期の周期数を示しますが、命令当たりの周期数、並列性、メモリアクセス等も性能に影響します。単純化して1命令に4周期、クロック2GHzなら1命令は4÷2,000,000,000＝2ナノ秒です。同じ周波数でも必ず同じ処理時間になるわけではありません。マルチコアも、すべての処理をコア数倍にできるとは限りません。

## 記憶装置の階層

<a class="lesson-term" data-lesson-term href="#lesson-term-register">レジスタ</a>、<a class="lesson-term" data-lesson-term href="#lesson-term-cache-memory">キャッシュ</a>、主記憶、補助記憶では速度・容量・費用の性質が異なります。SRAMは主にキャッシュ、<a class="lesson-term" data-lesson-term href="#lesson-term-dram">DRAM</a>は主記憶に使われます。RAMは電源断で内容が失われる揮発性のものが一般的です。ROMやフラッシュメモリなどの不揮発性記憶と区別します。<a class="lesson-term" data-lesson-term href="#lesson-term-ssd">SSD</a>は半導体、HDDは磁気ディスクを使い、機械部分の有無等が異なります。

## 入出力と接続

USB、HDMI、Bluetoothなどは接続の用途や仕様が異なります。コネクタ形状が同じでも、速度や給電、映像対応が同じとは限りません。プリンタ、スキャナ、タッチパネル、各種センサも、入出力の方向から整理できます。

## まとめ

演算、制御、記憶、入力、出力という役割から装置を理解します。性能比較は実際の処理と条件に合わせて行いましょう。

## 命令とデータがどこにあるかを追う

文書を編集するとき、保存済みの内容は補助記憶から読み込まれ、処理中のデータは主記憶に置かれます。CPUは命令を取り出して処理し、利用頻度の高いデータはキャッシュで待ち時間を減らせる場合があります。未保存の変更が主記憶にしかなければ、電源断で失われることがあります。

処理時間をクロック周波数だけで比較できません。同じ命令でも処理に必要なクロック数やメモリ待ちが違い、プログラムによって命令数も異なるためです。単純化して30億クロックを必要とする処理を毎秒20億クロックで進めれば1.5秒ですが、これは待ち時間などを無視した条件です。

画面へ画像を送る処理や多数の同種演算ではGPUの並列性が役立つ場合があります。全ての作業が並列化できるわけではありません。高速な記憶と大容量の記憶を組み合わせるのも、全てを同じ方式にすればよいのではなく、速度、容量、費用、保持の条件が異なるからです。

<details><summary>周波数が2倍なら実行時間は必ず半分？</summary><p>命令数、1命令当たりのクロック数、待ち時間も影響します。同じ前提かを見ます。</p></details>

## 処理が止まる場所をCPU・メモリ・入出力から探す

写真100枚の処理で、画像1枚をSSDから読むのに4 ms、CPUで変換するのに6 ms、結果を書き出すのに2 msかかるとします。3工程を重ねず1枚ずつ終えるなら1枚12 ms、100枚で1,200 msです。CPUだけを倍速にしても6 msが3 msになるだけで、全体は900 msです。速くできる部分と変わらない部分を分けてから、全体の改善を見積もります。工程を重ねて進める機械なら、問題の条件が変わるため同じ足し算をそのまま使えません。

<figure id="ip-computer-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="SSDから読込：4 ms、主記憶上の画像をCPUで変換：6 ms、SSDへ書出し：2 ms、直列の合計：1枚12 ms"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">SSDから読込：4 ms</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">主記憶上の画像をCPUで変換：6 ms</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">SSDへ書出し：2 ms</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">直列の合計：1枚12 ms</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>CPUを変更しても入出力時間はそのままです。合計を作る工程を先に書き出します。</figcaption></figure>

CPUは命令を実行し、主記憶は実行中の命令やデータを保持します。キャッシュは頻繁に使うデータをCPUの近くに置く小さく速い領域です。同じデータを繰り返し読む場面では、主記憶へ毎回アクセスするより待ちを減らせます。逆に、長いデータを一度ずつ読むだけなら、同じキャッシュ領域を再利用しにくくなります。計算中だけ保持する主記憶と、電源を切った後も残すSSDなどの補助記憶は、性能と役割を別々に見ます。

## 転送速度と端末の性能を切り分ける

仕様上の最大20 MB/sで、実際には最大の80％の速度で転送できるとします。実効速度は16 MB/sなので、80 MBに5秒かかります。端末のCPUやSSDを替える前に、同じデータを別のケーブルや接続口で比較すると、どの部分で転送の上限が決まるか調べられます。CPUのクロック周波数だけで全体の性能は決まりません。命令当たりの処理、コアを同時利用できるか、メモリや入出力の待ちも関係します。

<span id="textbook-computer"></span>

## 読み込みと計算を分け、時間を使う場所を探す

画像を加工する作業に10秒かかりました。CPUの周波数が2倍の機種なら5秒になるでしょうか。ファイルを読み出す時間と計算する時間を別に測るところから考えます。

<figure id="ip-computer-figure-2"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="取り込む、入力装置から主記憶へ。計算する、CPUが命令とデータを読む。途中結果、主記憶に展開・キャッシュ。保存する、補助記憶へ書き戻す"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">取り込む</text><text x="126" y="29" fill="currentColor" font-size="14">入力装置から主記憶へ</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">計算する</text><text x="126" y="83" fill="currentColor" font-size="14">CPUが命令とデータを読む</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">途中結果</text><text x="126" y="137" fill="currentColor" font-size="14">主記憶に展開・キャッシュ</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">保存する</text><text x="126" y="191" fill="currentColor" font-size="14">補助記憶へ書き戻す</text></svg><figcaption>処理には計算以外に入出力もあります。どこに時間がかかるかを順に確認します。</figcaption></figure>

<span id="computer-textbook-skill-1"></span>

### 1クロックと1命令を混同しない

2 GHzは1秒当たり20億周期です。仮に1命令で4周期必要なら、1命令の時間は4÷20億秒＝2ナノ秒です。この仮定では1秒当たり5億命令を処理できます。周波数が高いだけでは、同じ仕事を何命令で済ませるか、命令ごとの周期数、主記憶を待つ時間は分かりません。比較するときは同じ仕事と条件で測ります。マルチコアも、処理を分担できる部分だけが並行に進みます。

<span id="computer-textbook-skill-2"></span>

### 時間の内訳から、機器変更後を見積もる

画像の読み込みに6秒、計算に3秒、保存に1秒かかるとします。計算が2倍速くなれば3秒が1.5秒になりますが、残りは同じなので合計8.5秒です。逆に読み込みだけを6秒から2秒にできれば合計6秒です。処理時間の大きい箇所に目を向け、どの改善なら全体に効くかを考えます。

<span id="computer-textbook-skill-3"></span>

### メモリの階層と保持条件を結び付ける

CPUの近くにあるキャッシュは、小容量でも高速です。繰り返し使うデータを保持できれば主記憶へのアクセスを減らせます。主記憶のRAMは、作業中のデータや実行中のプログラムを保持し、通常は電源を切ると内容が消えます。SSDなどの補助記憶は保存用で、電源を切っても記録が残ります。保存せずに終了した編集が失われる理由は、作業状態を補助記憶へ書き出していないからです。

<span id="computer-textbook-skill-4"></span>

### インタフェースの単位をそろえてボトルネックを見つける

USBの理論上の帯域が十分でも、保存先の装置が遅いと全体の速度は装置の上限に近づきます。120 MBを実効30 MB/sの装置に保存するだけで最低4秒です。回線が240 Mbit/sなら、1バイト＝8ビットとして30 MB/s。片方がビット、片方がバイトのまま大小を比べないようにします。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　読込み8秒、計算6秒、書込み2秒。計算を3倍速くし、読込みを半分の時間にしたときの合計を求めます。

読込み4秒、計算2秒、書込み2秒で合計8秒。各工程の変更を個別に適用してから足します。

</details>

**復習の目安**　周波数、メモリ階層、転送単位と処理全体の時間を結び付けて説明できます。

<section class="guided-lesson" id="guided-ip-computer" aria-labelledby="ip-computer-guided-title">
<h3 id="ip-computer-guided-title">途中で確認　キャッシュの役割</h3>
<p id="ip-computer-guided-prompt">同じ集計を2回実行すると、2回目だけ同じデータの読込みが速くなりました。CPUの周波数も処理の手順も同じです。最初に着目する説明はどれですか。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="変わったのは2回目の読込みです。同じデータをどこから取得したかに着目します。" aria-labelledby="ip-computer-guided-title" aria-describedby="ip-computer-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-computer-guided-answer" value="choice-2"> CPUの命令の種類が、実行のたびに切り替わった</label>
<label><input type="radio" name="ip-computer-guided-answer" value="correct"> データの一部が、より近く高速な記憶領域に残っていた</label>
<label><input type="radio" name="ip-computer-guided-answer" value="choice-1"> 2回目だけ記憶容量の上限が増えた</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>直前に使ったデータがキャッシュに残っていれば、遠い領域から取り直さずに済みます。記憶容量や命令の種類まで変わったと判断するには、別の根拠が必要です。</p>
</details>
</section>
