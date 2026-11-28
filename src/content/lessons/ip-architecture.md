---
{
  "stableId": "ip-architecture",
  "qualification": "it-passport",
  "title": "システム構成と信頼性・性能",
  "description": "冗長化と負荷分散を区別する。稼働率と性能指標を計算する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 50,
  "minutes": 103,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 16,
  "syllabus": [
    43,
    44
  ],
  "objectives": [
    "冗長化と負荷分散を区別する",
    "稼働率と性能指標を計算する"
  ],
  "prerequisite": "直前の「CPU・メモリ・入出力」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "MTBF",
    "MTTR",
    "スループット",
    "フェールオーバー"
  ],
  "glossary": [
    {
      "term": "MTBF",
      "definition": "修理可能なシステム等が故障するまでの平均的な稼働時間。"
    },
    {
      "term": "MTTR",
      "definition": "故障から修復までにかかる平均時間。"
    },
    {
      "term": "スループット",
      "definition": "単位時間当たりに処理できる仕事量。"
    },
    {
      "term": "フェールオーバー",
      "definition": "障害時に待機系などへ処理を切り替えること。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "mtbf",
      "term": "MTBF"
    },
    {
      "id": "mttr",
      "term": "MTTR"
    },
    {
      "id": "throughput",
      "term": "スループット"
    },
    {
      "id": "failover",
      "term": "フェールオーバー"
    },
    {
      "id": "raid",
      "term": "RAID",
      "definition": "複数のディスクをまとめて使う仕組みです。方式によって性能や故障への強さが変わります。"
    },
    {
      "id": "load-balancer",
      "term": "ロードバランサ",
      "definition": "複数のサーバなどへ要求を振り分け、一部の機器に処理が集中するのを抑える仕組みです。"
    }
  ]
}
---

## 処理をどこで行うか

利用者が要求を送り、別のコンピュータが処理やデータを提供する構成がクライアントサーバシステムです。Webではブラウザが要求を送り、サーバが結果を返します。要求する側がクライアント、提供する側がサーバという役割であり、通信の中で何をするかを表します。

画面表示、業務の計算、データ保存を分担すれば、負荷や変更の影響を分けられます。ただし装置が順にすべて必要なら、一つの停止で全体が止まる場合もあります。構成図では台数に加え、要求がどこを通り、どの部分が動けば続けられるかを読みます。仮想化は物理資源を論理的に分けたりまとめたりする技術で、コンテナも実行環境を分離するために使われます。

仮想マシンでは仮想化した機器の上にOSを含む環境を動かします。コンテナではホストOSのカーネルを共有して、処理の実行環境を分離します。どちらも一台へ複数環境を置けますが、共有する部分と分離の仕組みが異なります。


<span id="ip-architecture-upgrade-foundations"></span>

## 構成図を、全体が動くための条件として読む

システムの信頼性を読むときは、装置の台数から式を選ぶ前に、全体のサービスを提供するための条件を書きます。AとBが両方動く必要があるなら、一台の故障でも全体が止まります。AかBの一方だけで必要な処理を行えるなら、両方が止まったときに全体が停止します。

この違いが、直列と並列の基本になります。独立した故障を仮定できるとき、両方が動く確率は各稼働率を掛けます。一方で十分な構成では、両方が停止する確率を求め、それを1から引きます。故障が独立であることや、切替え時間をどう扱うかが式の前提です。

### 例題　二台に増やしても、入口の故障は残る

Aが0.9、Bが0.8で動き、一方だけで必要な処理を行えるとします。両方停止する確率は0.1×0.2＝0.02なので、並列部分は0.98です。ここへ稼働率0.95の共通ルーターが加わり、それも必要なら、全体は0.95×0.98＝0.931になります。並列部分だけの0.98を、共通装置を含むサービス全体へ使わないようにします。

また、通常は二台で負荷を分担できても、片方だけでは処理能力が足りない場合があります。この条件なら、故障中も同じサービス水準を保てるかを別に調べる必要があります。負荷分散と故障への備えは関連しますが、装置を並べた図だけで効果を保証するものではありません。

以下では、MTBFとMTTR、待ち時間や処理量などの評価指標を学びます。新しい「仮想化とクラウド」の章でも、共有している資源と独立している部分を、この構成の読み方から確かめます。

<figure id="ip-architecture-failure-condition" data-ip-visual-type="relationship"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300" width="480" height="450" role="img" aria-label="一方だけで提供できる並列サーバーAとBの構成図。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">どの停止で全体が止まるか</text><path d="M70 138V80H141M70 138V200H141M221 80H285V200H221M285 138H308" fill="none" stroke="currentColor" stroke-width="2"/><line x1="15" y1="138" x2="70" y2="138" stroke="currentColor" stroke-width="2"/><rect x="141" y="49" width="80" height="70" fill="var(--blue)" stroke="currentColor" /><rect x="149" y="59" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><rect x="149" y="80" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><text x="181" y="114" text-anchor="middle" font-size="16">A</text><rect x="141" y="169" width="80" height="70" fill="var(--blue)" stroke="currentColor" /><rect x="149" y="179" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><rect x="149" y="200" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><text x="181" y="234" text-anchor="middle" font-size="16">B</text><text x="160" y="277" text-anchor="middle" font-size="15">一方だけでも提供できる構成</text></g></svg><figcaption>装置が二つあるだけで並列の式を使えるとは限りません。片方だけで仕事を完了できる条件を確認します。</figcaption></figure><figure id="ip-architecture-availability-comparison" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 221" width="480" height="331.5" role="img" aria-label="前提をそろえた稼働率比較。直列72％,並列98％,入口有93.1％" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="23" text-anchor="start" font-size="16">前提をそろえた稼働率比較</text><text x="12" y="69" text-anchor="start" font-size="16">直列</text><rect x="76" y="52" width="149.76" height="24" fill="var(--mint)" stroke="currentColor" /><text x="225.76" y="95" text-anchor="end" font-size="14">72％</text><text x="12" y="121" text-anchor="start" font-size="16">並列</text><rect x="76" y="104" width="203.84" height="24" fill="var(--blue)" stroke="currentColor" /><text x="279.84000000000003" y="147" text-anchor="end" font-size="14">98％</text><text x="12" y="173" text-anchor="start" font-size="16">入口有</text><rect x="76" y="156" width="193.648" height="24" fill="var(--mint)" stroke="currentColor" /><text x="269.648" y="199" text-anchor="end" font-size="14">93.1％</text></g></svg><figcaption>同じ条件の理想化したモデルで計算した値です。実際の故障の依存、切替え時間、負荷などを測定した結果ではありません。</figcaption></figure>

<section class="ip-visual-lab" id="ip-architecture-visual-lab" data-ip-lab aria-labelledby="ip-architecture-visual-title"><h3 id="ip-architecture-visual-title">同じ二台でも、必要な動作条件を変える</h3><p>Aの稼働率0.9、Bは0.8で固定し、同時故障は独立と仮定します。並列例は一台でもサービスを提供でき、切替え時間を無視するモデルです。構成の条件と式を対応させます。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-architecture-choice">変える条件</label><select id="ip-architecture-choice" data-ip-lab-choice><option value="0">AとBの両方が必要</option><option value="1">AかBの一方でよい</option><option value="2">さらに共通入口0.95が必要</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="独立したA0.9とB0.8の両方が必要なら、稼働率は0.9×0.8＝0.72です。どちらかが止まると全体も止まります。"><figure id="ip-architecture-case-0" data-ip-visual-type="relationship"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300" width="480" height="450" role="img" aria-label="直列サーバーAとBの構成図。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">どの停止で全体が止まるか</text><line x1="15" y1="125" x2="305" y2="125" stroke="currentColor" stroke-width="2"/><rect x="40" y="75" width="80" height="70" fill="var(--blue)" stroke="currentColor" /><rect x="48" y="85" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><rect x="48" y="106" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><text x="80" y="140" text-anchor="middle" font-size="16">A</text><rect x="200" y="75" width="80" height="70" fill="var(--blue)" stroke="currentColor" /><rect x="208" y="85" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><rect x="208" y="106" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><text x="240" y="140" text-anchor="middle" font-size="16">B</text><text x="160" y="277" text-anchor="middle" font-size="15">直列</text></g></svg><figcaption>両方の動作が必要</figcaption></figure><p>独立したA0.9とB0.8の両方が必要なら、稼働率は0.9×0.8＝0.72です。どちらかが止まると全体も止まります。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="一方だけで必要な能力を満たし、故障が独立、切替えの時間を無視する条件では、両方停止は0.1×0.2＝0.02。全体の稼働率は1−0.02＝0.98です。" hidden><figure id="ip-architecture-case-1" data-ip-visual-type="relationship"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300" width="480" height="450" role="img" aria-label="一方だけで提供できる並列サーバーAとBの構成図。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">どの停止で全体が止まるか</text><path d="M70 138V80H141M70 138V200H141M221 80H285V200H221M285 138H308" fill="none" stroke="currentColor" stroke-width="2"/><line x1="15" y1="138" x2="70" y2="138" stroke="currentColor" stroke-width="2"/><rect x="141" y="49" width="80" height="70" fill="var(--blue)" stroke="currentColor" /><rect x="149" y="59" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><rect x="149" y="80" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><text x="181" y="114" text-anchor="middle" font-size="16">A</text><rect x="141" y="169" width="80" height="70" fill="var(--blue)" stroke="currentColor" /><rect x="149" y="179" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><rect x="149" y="200" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><text x="181" y="234" text-anchor="middle" font-size="16">B</text><text x="160" y="277" text-anchor="middle" font-size="15">一方だけでも提供できる構成</text></g></svg><figcaption>どちらか一方で提供可能</figcaption></figure><p>一方だけで必要な能力を満たし、故障が独立、切替えの時間を無視する条件では、両方停止は0.1×0.2＝0.02。全体の稼働率は1−0.02＝0.98です。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="A・Bの並列部分0.98に対し、独立した入口の稼働率0.95も必要なら0.95×0.98＝0.931です。二台へ増やしても共通部分の停止は残ります。" hidden><figure id="ip-architecture-case-2" data-ip-visual-type="relationship"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300" width="480" height="450" role="img" aria-label="一方だけで提供できる並列。共通の入口も必要。サーバーAとBの構成図。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">どの停止で全体が止まるか</text><path d="M70 138V80H141M70 138V200H141M221 80H285V200H221M285 138H308" fill="none" stroke="currentColor" stroke-width="2"/><line x1="15" y1="138" x2="70" y2="138" stroke="currentColor" stroke-width="2"/><rect x="141" y="49" width="80" height="70" fill="var(--blue)" stroke="currentColor" /><rect x="149" y="59" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><rect x="149" y="80" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><text x="181" y="114" text-anchor="middle" font-size="16">A</text><rect x="141" y="169" width="80" height="70" fill="var(--blue)" stroke="currentColor" /><rect x="149" y="179" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><rect x="149" y="200" width="64" height="14" fill="var(--paper)" stroke="currentColor" /><text x="181" y="234" text-anchor="middle" font-size="16">B</text><rect x="18" y="124" width="41" height="28" fill="var(--mint)" stroke="currentColor" /><text x="43" y="181" text-anchor="middle" font-size="14">共通入口</text><text x="160" y="277" text-anchor="middle" font-size="15">一方だけでも提供できる構成</text></g></svg><figcaption>共通入口も必要</figcaption></figure><p>A・Bの並列部分0.98に対し、独立した入口の稼働率0.95も必要なら0.95×0.98＝0.931です。二台へ増やしても共通部分の停止は残ります。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>AとBの両方が必要</dt><dd>独立したA0.9とB0.8の両方が必要なら、稼働率は0.9×0.8＝0.72です。どちらかが止まると全体も止まります。</dd><dt>AかBの一方でよい</dt><dd>一方だけで必要な能力を満たし、故障が独立、切替えの時間を無視する条件では、両方停止は0.1×0.2＝0.02。全体の稼働率は1−0.02＝0.98です。</dd><dt>さらに共通入口0.95が必要</dt><dd>A・Bの並列部分0.98に対し、独立した入口の稼働率0.95も必要なら0.95×0.98＝0.931です。二台へ増やしても共通部分の停止は残ります。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## 継続と処理能力を支える構成

デュアルシステムは同じ処理を行って比較する構成、デュプレックスシステムは現用と待機などの構成として学びます。クラスタリングや<a class="lesson-term" data-lesson-term href="#lesson-term-failover">フェールオーバー</a>は故障時の継続に役立ち、<a class="lesson-term" data-lesson-term href="#lesson-term-load-balancer">ロードバランサ</a>は要求を分散します。<a class="lesson-term" data-lesson-term href="#lesson-term-raid">RAID</a>は複数のディスクを組み合わせ、方式により性能や耐故障性を高めます。RAID 0は冗長性がなく、RAID自体はバックアップの代わりになりません。

## 稼働率を計算する

<a class="lesson-term" data-lesson-term href="#lesson-term-mtbf">MTBF</a>は平均故障間隔、<a class="lesson-term" data-lesson-term href="#lesson-term-mttr">MTTR</a>は平均修復時間です。稼働率＝MTBF÷（MTBF＋MTTR）。MTBF99時間、MTTR1時間なら99%です。独立な二つの装置が両方必要な直列構成では稼働率を掛けます。一方どちらか動けばよい並列構成は1−両方停止する確率です。

## 例と性能の見方

稼働率0.9の装置2台が独立で、どちらか一方動けばよいなら1−0.1×0.1＝0.99です。同じ電源に依存していれば独立とは限らず、この式を無条件に使えません。レスポンスタイムは応答までの時間、<a class="lesson-term" data-lesson-term href="#lesson-term-throughput">スループット</a>は単位時間の処理量、ターンアラウンドタイムは依頼から結果取得までの時間として条件を確認します。

## まとめ

信頼性・可用性・保守性などのRASISの観点を整理します。単体の性能だけでなく依存関係と停止条件を確認しましょう。

## どの部品が止まるとサービスも止まるか

受付システムに二台の装置が必要で、どちらが止まっても受付できない場合は直列です。独立で各稼働率が0.9なら、両方が動く確率は0.9×0.9＝0.81です。少なくとも一台で受付できる並列構成なら、両方が止まる0.1×0.1＝0.01を1から引いて0.99です。「二台」の情報だけで式を選ばず、必要な動作条件を言葉で置きます。

二台を同じ電源で動かすと、停電で両方が停止する場合があります。独立の仮定を外れるので、単純な積だけで実際の可用性を評価できません。バックアップ装置があっても切替時間、同期の遅れ、担当者が切り替えられるかを別に確認します。

MTBFを198時間、MTTRを2時間と置けば、単純モデルの稼働率は198÷200＝0.99です。故障間隔が変わらず復旧時間を1時間へ縮めると割合が上がります。性能評価でも、応答時間は一件が終わるまでの時間、スループットは単位時間に処理する量なので、比較の指標を先に決めます。

<details><summary>予備機があれば、共通電源が止まっても動く？</summary><p>両方が同じ電源に依存するなら止まり得ます。冗長化は共通の故障原因も確認します。</p></details>

<span id="ip-architecture-source-reasoning"></span>

## 共通の入口を含めて、冗長化の効果を求める

サーバを二台置いても、必ず通る入口装置が一台なら、その停止は二台へ同時に影響します。サービスの条件を「入口が動く、かつ、AかBの少なくとも一台が動く」と整理します。各装置の故障は独立で、切替えの時間は無視できるものとします。

<figure id="ip-architecture-shared-entry">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 270" width="360" height="270" style="max-width:100%;height:auto" role="img" aria-labelledby="ip-architecture-shared-entry-title ip-architecture-shared-entry-description">
<title id="ip-architecture-shared-entry-title">サーバの前に共通の入口がある経路</title>
<desc id="ip-architecture-shared-entry-description">利用者は共通の入口装置を通り、サーバAまたはBへ届く。入口が停止すると、両サーバが稼働していても到達できない。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="113" y="12" width="134" height="42" rx="6"/>
<path d="M180 54V78"/>
<rect x="83" y="78" width="194" height="50" rx="6"/>
<path d="M180 128V151H90V173M180 151H270V173"/>
<rect x="17" y="173" width="146" height="48" rx="6"/>
<rect x="197" y="173" width="146" height="48" rx="6"/>
</g>
<g fill="currentColor" font-size="17" font-family="sans-serif" text-anchor="middle">
<text x="180" y="39">利用者からの要求</text>
<text x="180" y="109">共通の入口 0.98</text>
<text x="90" y="203">サーバA 0.90</text>
<text x="270" y="203">サーバB 0.90</text>
<text x="180" y="253">入口が必要 ＋ AかBが必要</text>
</g>
</svg>
<figcaption>線をたどって、必ず通る装置と選べる装置を分けます。サーバの冗長化だけでは入口装置の停止を補えません。</figcaption>
</figure>

| 部分 | 個々の稼働率 | その部分が動く条件 | 部分全体の稼働率 |
| --- | ---: | --- | ---: |
| 入口装置 | 0.98 | 一台が動く | 0.98 |
| サーバA・B | 各0.90 | 少なくとも一台 | 1−0.10×0.10＝0.99 |
| 経路全体 | — | 両部分が動く | 0.98×0.99＝0.9702 |

サーバ部分は、両方が止まる確率を先に求め、1から引きます。経路全体では入口も必要なので、その稼働率を最後に掛けます。サーバ部分だけの99％を、利用者のサービス稼働率として報告すると、共通の停止原因を落としてしまいます。

同じ電源の故障が両サーバへ影響するなら、独立の仮定が崩れます。そのときは二台の停止率を単純に掛けられません。計算式を選ぶ前に、故障条件と共有している装置を確認します。

**入口も変える。** 入口を稼働率0.98の二台にし、一台でも動けばよい構成にしました。四台が独立に故障するとき、全体の稼働率を求めてください。

<details><summary>解答と動作条件を読む</summary>
<p>入口部分は1−0.02×0.02＝0.9996です。サーバ部分0.99と掛けて0.989604、約98.96％になります。台数を直接足す代わりに、部分ごとの動作条件を式へ直します。</p>
</details>

## 直列と冗長を、停止条件から見分ける

受付サービスは入力用Aと記録用Bがともに動かなければ使えず、稼働率がAは0.98、Bは0.95です。故障が独立すると仮定すれば、両方が動く確率を掛けて0.98×0.95＝0.931、93.1％です。Bを同じ性能の2台で冗長化し、どちらか1台で記録できるなら、Bが止まるのは2台とも止まるときです。B全体の稼働率は1−(1−0.95)²＝0.9975。Aが直列に残るので全体は0.98×0.9975＝0.97755です。Bだけ改善しても、全体がA単体の0.98を超えないことを確認できます。

<figure id="ip-architecture-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="受付が使える：Aと記録系Bが稼働、Aの稼働率：0.98、Bは2台のどちらかが動けばよい、全体＝0.98 × (1−0.05²)"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">受付が使える：Aと記録系Bが稼働</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">Aの稼働率：0.98</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">Bは2台のどちらかが動けばよい</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">全体＝0.98 × (1−0.05²)</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>AとBの間は直列、Bの内部は冗長です。同じ電源などの共通原因があれば、独立の仮定を見直します。</figcaption></figure>

<figure id="ip-architecture-figure-2"><svg viewBox="0 0 360 160" width="360" height="160" style="max-width:100%;height:auto" role="img" aria-label="入力Aの後に記録B1とB2が並列につながり、どちらかの記録装置の稼働で受付が完了する"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M18 80h35m60 0h30V40h33m-33 40v40h33m67-80h42v40h42m-84 40h42V80m34-5 8 5-8 5"/><rect x="53" y="59" width="60" height="42" rx="6"/><rect x="176" y="19" width="67" height="42" rx="6"/><rect x="176" y="99" width="67" height="42" rx="6"/></g><g fill="currentColor" font-size="14" text-anchor="middle"><text x="83" y="86">入力A</text><text x="210" y="46">記録B1</text><text x="210" y="126">記録B2</text></g></svg><figcaption>受付には入力Aが必要です。記録はB1、B2のどちらかが動いていれば続けられます。</figcaption></figure>

## 速さ・処理量・復旧を別々に測る

1分に600件処理できても、1件の応答に5秒かかることがあります。600件/分は処理量を表すスループットで、5秒は個々の応答時間です。画面を早く表示したい利用者と、多数の申請を処理したい運用者では見る指標が異なります。負荷の条件をそろえず比較すると、改善した理由を特定できません。

平均故障間隔MTBFが90時間、平均修復時間MTTRが10時間とし、動作と修理を繰り返す単純なモデルなら稼働率は90/(90＋10)＝90％です。故障回数をすぐには減らせなくても、交換手順を整えて修理を5時間に短縮すれば90/95になります。修復時間を分母から引くと、1を超えるなど不自然な結果になることがあります。単位と範囲で検算します。

<span id="textbook-architecture"></span>

## サービスが止まる条件を先に書く

注文を受けるWeb処理が2台あり、どちらか一方で処理できます。後ろに在庫を記録する装置が1台あります。この構成では、Web処理の台数だけを増やしても在庫装置の停止は防げません。

<figure id="ip-architecture-figure-3"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="動作条件、Webのどちらかと在庫。Web、両方停止すると利用不可。在庫、単独停止でも利用不可。検算、全体は在庫単独を超えない"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">動作条件</text><text x="126" y="29" fill="currentColor" font-size="14">Webのどちらかと在庫</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">Web</text><text x="126" y="83" fill="currentColor" font-size="14">両方停止すると利用不可</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">在庫</text><text x="126" y="137" fill="currentColor" font-size="14">単独停止でも利用不可</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">検算</text><text x="126" y="191" fill="currentColor" font-size="14">全体は在庫単独を超えない</text></svg><figcaption>冗長部分と単独部分のうち、どこが止まればサービス全体が止まるかを書きます。</figcaption></figure>

<span id="architecture-textbook-skill-1"></span>

### 直列と並列の式を条件から組み立てる

各Web装置の稼働率を0.9とし、故障は独立で、切替えは確実に行えると仮定します。Web処理は両方停止のときに使えないので、0.1×0.1＝0.01を1から引いて稼働率0.99。在庫装置の稼働率0.95と同時に動く必要があるので、全体は0.99×0.95＝0.9405です。在庫装置単独の0.95を超えないことを検算に使えます。両方が同じ電源や通信経路に依存する場合は、故障が独立という前提を点検します。

<span id="architecture-textbook-skill-2"></span>

### 稼働率を改善する二つの方法を比較する

平均故障間隔MTBFを、故障してから修復する時間を除いた平均稼働時間として90時間、平均修復時間MTTRを10時間と置くと、稼働率は90÷100＝90％。平均修復を5時間に短縮できれば90÷95≒94.7％です。修復10時間のままMTBFを190時間に伸ばせば190÷200＝95％。前者は復旧の手順を改善し、後者は故障を減らす考え方です。応答時間を短くすることは利用者に役立ちますが、それだけでこの稼働率が向上したとはいえません。

<span id="architecture-textbook-skill-3"></span>

### 仕事を分担する方式と配置を区別する

クライアントとサーバの分担では、端末は画面表示、サーバは共有データの管理などを担います。複数台へ仕事を分ける分散処理は負荷を分けやすい一方、データの整合やネットワーク越しの遅延を考える必要があります。仮想化では物理機の資源を分けて複数環境を動かせますが、同じ物理機の停止で複数環境が同時に止まる場合があります。クラウドを使う場合も、必要な可用性や管理の責任分担は構成と契約で決まります。

<span id="architecture-textbook-skill-4"></span>

### 処理件数と一件の待ちを分けて測る

1分間に処理できる件数はスループット、依頼から応答までに一人が待つ時間は応答時間です。100件を並行して処理できる装置でも、最初の応答まで5秒かかることがあります。一人の操作感を改善したいなら個々の応答を、混雑時の滞留を減らしたいなら処理件数と到着件数を比べます。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　独立した稼働率0.8の装置が2台あり、どちらか一台で動きます。この後段に稼働率0.9の単独装置が必要です。全体を求めます。

前段は1−0.2×0.2＝0.96。後段も同時に必要なので0.96×0.9＝0.864です。

</details>

**復習の目安**　要求に合う分担を選び、並列と直列の式を動作条件から導けます。

<section class="guided-lesson" id="guided-ip-architecture" aria-labelledby="ip-architecture-guided-title">
<h3 id="ip-architecture-guided-title">途中で確認　共通部分の停止を含める</h3>
<p id="ip-architecture-guided-prompt">サーバAかBのどちらかが動けばサービスを継続できます。ただし、どちらも同じ入口装置を通ります。サーバ2台は稼働中で、入口装置だけが停止した場合の判定はどれですか。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="利用者からサーバまで、通らなければならない部分を探してください。" aria-labelledby="ip-architecture-guided-title" aria-describedby="ip-architecture-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-architecture-guided-answer" value="correct"> 利用者からはアクセスできず、サービスは停止する</label>
<label><input type="radio" name="ip-architecture-guided-answer" value="choice-1"> サーバが2台動いているので、サービスは維持される</label>
<label><input type="radio" name="ip-architecture-guided-answer" value="choice-2"> 入口装置はサーバの組合せに関係しないので、片方ずつ利用できる</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>AとBは並列で互いを補えますが、入口装置が共通で必要です。経路全体で見ると、入口が止まれば両サーバに到達できません。冗長化の対象を選ぶときに、共通部分を確認します。</p>
</details>
</section>
