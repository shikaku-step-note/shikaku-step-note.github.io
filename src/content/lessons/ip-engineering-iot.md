---
{
  "stableId": "ip-engineering-iot",
  "qualification": "it-passport",
  "title": "生産・設計とIoTシステム",
  "description": "設計と生産を支えるシステムを区別する。IoTの計測・通信・制御を説明する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 18,
  "minutes": 105,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 5,
  "syllabus": [
    15,
    17
  ],
  "objectives": [
    "設計と生産を支えるシステムを区別する",
    "IoTの計測・通信・制御を説明する"
  ],
  "prerequisite": "直前の「技術戦略とビジネスシステム」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "CAD",
    "MRP",
    "センサ",
    "エッジコンピューティング"
  ],
  "glossary": [
    {
      "term": "CAD",
      "definition": "コンピュータを用いて設計作業を支援する仕組み。"
    },
    {
      "term": "MRP",
      "definition": "生産計画や在庫から必要な資材の量と時期を求める計画方法。"
    },
    {
      "term": "センサ",
      "definition": "温度や位置などの物理的な状態を検出する装置。"
    },
    {
      "term": "エッジコンピューティング",
      "definition": "データが発生する機器の近くで処理し遅延や通信量などを抑える構成。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "cad",
      "term": "CAD"
    },
    {
      "id": "mrp",
      "term": "MRP"
    },
    {
      "id": "sensor",
      "term": "センサ"
    },
    {
      "id": "edge-computing",
      "term": "エッジコンピューティング"
    },
    {
      "id": "bom",
      "term": "BOM",
      "definition": "部品表（Bill of Materials）です。製品を構成する部品と、それぞれに必要な数量を示します。"
    },
    {
      "id": "actuator",
      "term": "アクチュエータ",
      "definition": "制御信号を受け、モーターを回す、弁を開くといった物理的な動きに変える機器です。"
    },
    {
      "id": "digital-twin",
      "term": "デジタルツイン",
      "definition": "現実の設備などに対応するデジタルモデルを作り、観測データを反映して監視や検証に用いる考え方です。"
    }
  ]
}
---

## 設計から製造までをつなぐ

<span id="ip-scope-15-1"></span>

製品を作るときは、形を決め、設計どおりに機能するかを確かめ、製造の方法へ落とし込みます。この一連の作業をコンピュータで支える仕組みが、エンジニアリングシステムです。<a class="lesson-term" data-lesson-term href="#lesson-term-cad">CAD</a>は図面や立体モデルなどの設計を支援します。CAEはその設計について強度、熱、流れなどを解析・シミュレーションし、CAMは製造用の加工データなどを作る側に関わります。同じ製品に使われても、支援する段階が異なります。

設計した製品を実際に作るには、どの部品を何個ずつ使うかという構成も必要です。この一覧が<a class="lesson-term" data-lesson-term href="#lesson-term-bom">BOM</a>です。製品一台にねじを4本使うなら、100台には400本が必要と分かります。ただし、400本すべてを追加注文するとは限りません。手元の在庫や、すでに注文した分を確認するからです。

<span id="ip-scope-15-2"></span>

生産計画と部品の構成、在庫、調達にかかる時間を組み合わせ、資材を必要な量・時期にそろえる計画が<a class="lesson-term" data-lesson-term href="#lesson-term-mrp">MRP</a>です。JITは、必要な物を必要な時に必要な量だけ供給する考え方です。在庫を減らすほど、入荷が遅れた場合の影響を受けやすくなるので、数量だけでなく供給の時期と途絶時の対応も考えます。


















<!-- ip-upgrade-strategy-start -->

<span id="ip-engineering-iot-upgrade-foundations"></span>


<figure id="ip-engineering-iot-original-illustration" class="ip-generated-illustration" data-ip-visual-type="illustration"><img src="/images/it-passport/greenhouse-iot-1200.webp" srcset="/images/it-passport/greenhouse-iot-600.webp 600w, /images/it-passport/greenhouse-iot-1200.webp 1200w" sizes="(max-width: 760px) calc(100vw - 40px), 760px" width="1200" height="800" loading="lazy" decoding="async" alt="温室のセンサ、換気装置、給水の弁、制御用の機器とタブレットを使う担当者"><figcaption>温湿度を測る機器と、換気・給水を動かす装置は別の役割です。図は実物の位置関係を学ぶ模式画で、実際の制御の順序や設定値は本文のルールと照合します。（当サイトのオリジナル解説画）</figcaption></figure>

## 測定する値、判断する処理、物を動かす出力を分ける

<span id="ip-scope-17-1"></span>

IoTは、物に関する情報をネットワーク等で収集し、活用する仕組みです。温度などの物理量を検知するセンサー、得られた値を処理する部分、必要な通信、結果を受けて物を動かすアクチュエーターなどを区別します。センサーが測定することと、装置を動かすことは別の役割です。

装置に近い場所で処理するエッジコンピューティングは、通信の待ちや接続できない状況を考える際に役立ちます。クラウド側では複数装置の情報を集約して分析するなどの役割を担えます。すべてをどちらかへ置くという二択ではなく、必要な応答時間や通信、管理の条件で分担を考えます。

設計や生産の情報システムにも役割の違いがあります。CADは設計の支援、CAEは解析や評価の支援、CAMは製造の支援に関わります。設計データが製造へ渡るときは、対象の部品、版、単位をそろえます。画面上で同じ形が見えるだけでは、正しい版の製造条件を使っている証拠にはなりません。

<figure id="ip-engineering-iot-upgrade-greenhouse" data-ip-visual-type="cutaway"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="温室の温度センサーと植物、換気装置" viewBox="0 0 480 320" width="480" height="320" style="max-width:100%;height:auto;color:var(--ink)"><polygon points="50,100 240,30 430,100 430,250 50,250" fill="var(--paper)" stroke="currentColor" stroke-width="3"/><line x1="240" y1="30" x2="240" y2="250" stroke="var(--muted)" stroke-width="2"/><line x1="50" y1="100" x2="430" y2="100" stroke="var(--muted)" stroke-width="2"/><rect x="120" y="210" width="50" height="35" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="145" y1="210" x2="145" y2="150" stroke="var(--teal)" stroke-width="3"/><ellipse cx="130" cy="175" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><ellipse cx="160" cy="160" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><rect x="210" y="210" width="50" height="35" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="235" y1="210" x2="235" y2="150" stroke="var(--teal)" stroke-width="3"/><ellipse cx="220" cy="175" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><ellipse cx="250" cy="160" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><rect x="300" y="210" width="50" height="35" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="325" y1="210" x2="325" y2="150" stroke="var(--teal)" stroke-width="3"/><ellipse cx="310" cy="175" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><ellipse cx="340" cy="160" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><rect x="75" y="113" width="110" height="65" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="130" y="155" font-size="28" text-anchor="middle" fill="currentColor">32℃</text><circle cx="365" cy="145" r="26" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="346" y1="130" x2="384" y2="160" stroke="var(--teal)" stroke-width="3"/><line x1="346" y1="160" x2="384" y2="130" stroke="var(--teal)" stroke-width="3"/><text x="240" y="290" font-size="26" text-anchor="middle" fill="currentColor">換気を開始</text></svg><figcaption id="ip-engineering-iot-upgrade-greenhouse-caption">温度を測るセンサーと、判断を受けて動く出力を分けます。模式図は温室の構造基準を示すものではありません。</figcaption></figure>

<span id="ip-engineering-iot-upgrade-case-1"></span>

### 基本例：温度を測り、換気を動かす

温室で温度センサーが32℃を測定し、30℃を超えたら換気扇を動かす条件です。32＞30なので換気を行います。センサーは測定、制御部は条件の判定、換気扇等は出力を担います。値を測れたことだけで、実際に換気が行われたとは限らないため、出力や稼働の確認も必要です。

<figure id="ip-engineering-iot-upgrade-control" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>温室制御の確認票</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-engineering-iot-strategy-doc-control-caption"><table><caption id="ip-engineering-iot-strategy-doc-control-caption">温室制御の確認票</caption><thead><tr><th scope="col">段階</th><th scope="col">内容</th></tr></thead><tbody><tr><th scope="row">入力</th><td>温度32℃</td></tr><tr><th scope="row">条件</th><td>30℃を超えたら開始</td></tr><tr><th scope="row">判定</th><td>32＞30で真</td></tr><tr><th scope="row">出力</th><td>換気開始</td></tr><tr><th scope="row">確認</th><td>実際の稼働を照合</td></tr></tbody></table></div></div><figcaption id="ip-engineering-iot-upgrade-control-caption">測定、判定、出力と確認を分けて追います。</figcaption></figure>

<span id="ip-engineering-iot-upgrade-case-2"></span>

### 標準例：境界値が判断を変える

同じ「30℃を超えたら」という条件で30℃ちょうどなら、超えていないので換気の開始条件を満たしません。「30℃以上」へ要件を変えれば開始します。単位と不等号を確認し、測定値、判定、動作の対応を一つずつ追います。

<section class="ip-visual-lab" data-ip-lab id="ip-engineering-iot-visual-lab" aria-labelledby="ip-engineering-iot-visual-lab-title"><h3 id="ip-engineering-iot-visual-lab-title">条件を変えて、見える資料から判断する</h3><p>初めの図と説明を読んだ後、条件を切り替えてください。どの数量・項目・関係が変わり、結論にどう影響するかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を選ぶ</legend><label for="ip-engineering-iot-lab-choice">比較する条件</label><select id="ip-engineering-iot-lab-choice" data-ip-lab-choice><option value="0">32℃を測定</option><option value="1">30℃ちょうど</option><option value="2">値を取得できない</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-label="32℃を測定" data-ip-lab-summary="32＞30なので、30℃を超えたらという開始条件を満たします。センサーの値と装置の実際の稼働は別々に確認します。"><h4>32℃を測定</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="温室の温度センサーと植物、換気装置" viewBox="0 0 480 320" width="480" height="320" style="max-width:100%;height:auto;color:var(--ink)"><polygon points="50,100 240,30 430,100 430,250 50,250" fill="var(--paper)" stroke="currentColor" stroke-width="3"/><line x1="240" y1="30" x2="240" y2="250" stroke="var(--muted)" stroke-width="2"/><line x1="50" y1="100" x2="430" y2="100" stroke="var(--muted)" stroke-width="2"/><rect x="120" y="210" width="50" height="35" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="145" y1="210" x2="145" y2="150" stroke="var(--teal)" stroke-width="3"/><ellipse cx="130" cy="175" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><ellipse cx="160" cy="160" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><rect x="210" y="210" width="50" height="35" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="235" y1="210" x2="235" y2="150" stroke="var(--teal)" stroke-width="3"/><ellipse cx="220" cy="175" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><ellipse cx="250" cy="160" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><rect x="300" y="210" width="50" height="35" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="325" y1="210" x2="325" y2="150" stroke="var(--teal)" stroke-width="3"/><ellipse cx="310" cy="175" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><ellipse cx="340" cy="160" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><rect x="75" y="113" width="110" height="65" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="130" y="155" font-size="28" text-anchor="middle" fill="currentColor">32℃</text><circle cx="365" cy="145" r="26" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="346" y1="130" x2="384" y2="160" stroke="var(--teal)" stroke-width="3"/><line x1="346" y1="160" x2="384" y2="130" stroke="var(--teal)" stroke-width="3"/><text x="240" y="290" font-size="26" text-anchor="middle" fill="currentColor">換気を開始</text></svg><p>32＞30なので、30℃を超えたらという開始条件を満たします。センサーの値と装置の実際の稼働は別々に確認します。</p></div><div data-ip-lab-state="1" data-ip-lab-label="30℃ちょうど" data-ip-lab-summary="30℃は30℃を超えていません。「超える」の条件では開始しません。「以上」へ変えるなら境界を含むので判断が変わります。" hidden><h4>30℃ちょうど</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="温室の温度センサーと植物、換気装置" viewBox="0 0 480 320" width="480" height="320" style="max-width:100%;height:auto;color:var(--ink)"><polygon points="50,100 240,30 430,100 430,250 50,250" fill="var(--paper)" stroke="currentColor" stroke-width="3"/><line x1="240" y1="30" x2="240" y2="250" stroke="var(--muted)" stroke-width="2"/><line x1="50" y1="100" x2="430" y2="100" stroke="var(--muted)" stroke-width="2"/><rect x="120" y="210" width="50" height="35" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="145" y1="210" x2="145" y2="150" stroke="var(--teal)" stroke-width="3"/><ellipse cx="130" cy="175" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><ellipse cx="160" cy="160" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><rect x="210" y="210" width="50" height="35" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="235" y1="210" x2="235" y2="150" stroke="var(--teal)" stroke-width="3"/><ellipse cx="220" cy="175" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><ellipse cx="250" cy="160" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><rect x="300" y="210" width="50" height="35" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="325" y1="210" x2="325" y2="150" stroke="var(--teal)" stroke-width="3"/><ellipse cx="310" cy="175" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><ellipse cx="340" cy="160" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><rect x="75" y="113" width="110" height="65" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="130" y="155" font-size="28" text-anchor="middle" fill="currentColor">30℃</text><circle cx="365" cy="145" r="26" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="346" y1="130" x2="384" y2="160" stroke="var(--teal)" stroke-width="3"/><line x1="346" y1="160" x2="384" y2="130" stroke="var(--teal)" stroke-width="3"/><text x="240" y="290" font-size="26" text-anchor="middle" fill="currentColor">開始条件に未達</text></svg><p>30℃は30℃を超えていません。「超える」の条件では開始しません。「以上」へ変えるなら境界を含むので判断が変わります。</p></div><div data-ip-lab-state="2" data-ip-lab-label="値を取得できない" data-ip-lab-summary="未取得は温度0℃という意味ではありません。古い値や未取得を正常な測定として扱わず、仕様で定めた異常時の動作や報告へ進みます。" hidden><h4>値を取得できない</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="温室の温度センサーと植物、換気装置" viewBox="0 0 480 320" width="480" height="320" style="max-width:100%;height:auto;color:var(--ink)"><polygon points="50,100 240,30 430,100 430,250 50,250" fill="var(--paper)" stroke="currentColor" stroke-width="3"/><line x1="240" y1="30" x2="240" y2="250" stroke="var(--muted)" stroke-width="2"/><line x1="50" y1="100" x2="430" y2="100" stroke="var(--muted)" stroke-width="2"/><rect x="120" y="210" width="50" height="35" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="145" y1="210" x2="145" y2="150" stroke="var(--teal)" stroke-width="3"/><ellipse cx="130" cy="175" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><ellipse cx="160" cy="160" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><rect x="210" y="210" width="50" height="35" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="235" y1="210" x2="235" y2="150" stroke="var(--teal)" stroke-width="3"/><ellipse cx="220" cy="175" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><ellipse cx="250" cy="160" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><rect x="300" y="210" width="50" height="35" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="325" y1="210" x2="325" y2="150" stroke="var(--teal)" stroke-width="3"/><ellipse cx="310" cy="175" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><ellipse cx="340" cy="160" rx="20" ry="10" fill="var(--mint)" stroke="currentColor"/><rect x="75" y="113" width="110" height="65" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="130" y="155" font-size="28" text-anchor="middle" fill="currentColor">未取得</text><circle cx="365" cy="145" r="26" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><line x1="346" y1="130" x2="384" y2="160" stroke="var(--teal)" stroke-width="3"/><line x1="346" y1="160" x2="384" y2="130" stroke="var(--teal)" stroke-width="3"/><text x="240" y="290" font-size="26" text-anchor="middle" fill="currentColor">異常を確認</text></svg><p>未取得は温度0℃という意味ではありません。古い値や未取得を正常な測定として扱わず、仕様で定めた異常時の動作や報告へ進みます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>32℃を測定</dt><dd>32＞30なので、30℃を超えたらという開始条件を満たします。センサーの値と装置の実際の稼働は別々に確認します。</dd><dt>30℃ちょうど</dt><dd>30℃は30℃を超えていません。「超える」の条件では開始しません。「以上」へ変えるなら境界を含むので判断が変わります。</dd><dt>値を取得できない</dt><dd>未取得は温度0℃という意味ではありません。古い値や未取得を正常な測定として扱わず、仕様で定めた異常時の動作や報告へ進みます。</dd></dl></details><p class="ip-lab-note">図の操作は、このページで理解を確かめる練習です。章末のテストとは別で、操作自体は得点に加算しません。</p></section>

<span id="ip-engineering-iot-upgrade-case-3"></span>

### 条件変更例：通信が止まったときの制御を考える

測定値をクラウドへ送れないときに制御が必要なら、装置側でどの判断を続け、異常を誰へ知らせるかを定めます。通信停止を温度0℃の正常な測定として扱うと、誤った制御につながります。未取得、異常値、古い値と、実際の測定値を区別します。

<span id="ip-engineering-iot-upgrade-independent"></span>

### 新しい条件で自分で確かめる

28℃以上なら冷却を開始する装置で、測定値28℃、通信結果は正常です。開始しますか。また、センサー値が未取得の場合に28℃とみなしてよいでしょうか。

<details><summary>解答と考え方を読む</summary><p>28℃は「以上」の境界を含むので開始条件を満たします。未取得は温度の値が分からない状態であり、勝手に28℃として処理してはいけません。異常時の手順や安全側の動作を仕様で定めます。</p></details>

<!-- ip-upgrade-strategy-end -->


## IoTは物と情報を結ぶ

<span id="ip-scope-17-2"></span>

IoTでは<a class="lesson-term" data-lesson-term href="#lesson-term-sensor">センサ</a>が温度や位置などを計測し、通信でデータを運び、処理結果を<a class="lesson-term" data-lesson-term href="#lesson-term-actuator">アクチュエータ</a>などの動作に結び付けます。組込みシステムは製品や機器の機能を実現するシステムです。締切までに処理する必要があるリアルタイム性や、電力・メモリの制約を考えます。すべての処理をクラウドへ送るのではなく、<a class="lesson-term" data-lesson-term href="#lesson-term-edge-computing">エッジ</a>で処理すれば遅延や送信量を抑えられる場合があります。

## 現実の設備とモデル

<a class="lesson-term" data-lesson-term href="#lesson-term-digital-twin">デジタルツイン</a>は現実の設備等をデジタル空間のモデルと対応させ、監視や検証に使う考え方です。モデルと現実のずれがあれば予測もずれます。スマートファクトリでは設備のデータを連携し、品質や稼働の改善に役立てます。

<span id="ip-engineering-iot-source-reasoning"></span>

## 同じ部品でも、使える日が違えば手配量が変わる

製品一台に部品を2個使う生産を考えます。今週金曜の始業までに80台分の部品が必要です。現在の在庫と、すでに注文した分を次のように確認しました。安全在庫やほかの需要は、この例では考えません。

<figure id="ip-engineering-iot-source-table">
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-engineering-iot-source-caption">
<table>
<caption id="ip-engineering-iot-source-caption">同じ部品でも、使える日が違えば手配量が変わる</caption>
<thead><tr><th scope="col">部品の記録</th><th scope="col">数量</th><th scope="col">金曜までの生産へ使えるか</th></tr></thead>
<tbody>
<tr><th scope="row">今回必要な量</th><td>80台×2個＝160個</td><td>必要数の基準にする</td></tr>
<tr><th scope="row">今ある在庫</th><td>50個</td><td>使える</td></tr>
<tr><th scope="row">発注済み、木曜到着</th><td>40個</td><td>使える</td></tr>
<tr><th scope="row">発注済み、翌週月曜到着</th><td>30個</td><td>今回は間に合わない</td></tr>
</tbody>
</table>
</div>
<figcaption>元の記録と判断の根拠を、同じ行で照合します。</figcaption>
</figure>

発注済みの量は合計70個ありますが、金曜の生産へ使えるのは木曜着の40個です。在庫50個を合わせて90個なので、金曜までにそろえる不足は160−90＝70個になります。翌週到着分まで引いて40個と答えると、生産に必要な日に30個足りなくなります。

MRPでは、製品の必要数を部品の構成へ展開した後、在庫と入荷予定を時期ごとに照合します。調達期間が分かれば、届いてほしい日から逆算して発注日も決めます。部品構成が同じでも、生産日と入荷日が変わると計画の答えは変わります。

<span id="ip-engineering-iot-source-practice"></span>

### 別の条件で判断する

翌週月曜に届く予定の30個を金曜の始業前へ前倒しできました。追加で金曜までにそろえる必要のある量はいくつでしょうか。

<details>
<summary>考え方と答えを確かめる</summary>
<p>使用可能な在庫と入荷は50＋40＋30＝120個なので、160−120＝40個です。必要数は変わらず、入荷時期が変わった分だけ不足が減ります。</p>
</details>

## 例：温室の温度管理

温度センサ→通信装置→判定処理→換気扇という流れを考えます。センサは測る装置、換気扇を動かす装置はアクチュエータです。通信が切れても危険な高温にならないよう、現地の制御と警報、手動操作を用意します。便利さに加え、認証情報の初期設定、更新、物理的な安全も設計します。

## 設計データが現場の制御になるまで

金属部品の形状をCADで作り、負荷をCAEで試算し、加工経路をCAMで決める場合を考えます。形状を描く、物理的な挙動を評価する、機械をどう動かすかを作る、という三つは違う工程です。CAEの結果は材料や拘束条件に依存するので、実物の試験も条件をそろえて比較します。

設備に温度センサーを付けると、値を測って通信し、決めた条件で通知や停止を行えます。危険時の停止は通信が切れても必要です。装置側に停止判断を残し、長期の傾向分析をクラウドに置けば、応答時間と集計能力を分けて設計できます。測定間隔が長いと短い異常を見逃す場合があり、逆に短いと電池や通信量に影響します。どの変化を検出したいかで間隔を決めます。

入力のセンサー、処理、出力のアクチュエータという区別を使うと、故障点を推定できます。表示は上昇しているのに冷却ファンが動かないなら、測定、判定、出力のどこが止まったかをログと実測で切り分けます。

<figure id="ip-engineering-iot-existing-visual"><svg viewBox="0 0 422 74" width="422" height="74" style="max-width:100%;height:auto" role="img" aria-label="センサーから装置制御まで, 入力, 温度測定, 判定, 装置側, 出力, 冷却・停止"><g fill="currentColor" text-anchor="middle" font-size="13"><rect x="4" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="68" y="32">入力</text><text x="68" y="51">温度測定</text><rect x="147" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="211" y="32">判定</text><text x="211" y="51">装置側</text><rect x="290" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="354" y="32">出力</text><text x="354" y="51">冷却・停止</text></g><path d="M134 37h11m-4-4 4 4-4 4m136-4h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>通信断でも必要な停止の判断は、装置側で行えるようにします。</figcaption></figure>

<details><summary>通信断でも危険温度で停止させるには？</summary><p>停止判断を装置側で行える設計にします。クラウドへの送信成功を停止の条件にしません。</p></details>

<span id="depth-engineering-iot"></span>

## 設計値と実測値をつなぎ、止まる条件を考える

### 設計、製造、検査で扱う情報を見分ける

部品の穴を右へ2 mm移す設計変更を行います。CADは形状や寸法を設計する道具で、CAMは形状などの情報を使って加工の準備を支援します。CAEでは強度などを計算で検討し、製造前に曲がりやすい箇所を確認できます。どの道具も、入力した材質や荷重条件が違えば、得られる結果の意味が変わります。シミュレーションの値が許容範囲に入った場合でも、製造ばらつきや実物の寸法を測り、想定を確認します。

設計・製造・検査の担当者が同時に変更の影響を確認する進め方がコンカレントエンジニアリングです。穴の位置を変えた直後に製造側が加工治具に干渉すると指摘できれば、量産の直前に設計からやり直すリスクが減ります。変更した設計の版を確認せず、古い加工データで製造しては同じ効果を得られません。設計版、加工データの版、検査条件を対応付けて記録します。

### IoTの通信が止まっても安全を保つ

倉庫の冷蔵庫に温度センサーを設置します。測定値をネットワークで送り、監視画面で長期の変化を分析するのがIoT活用の一例です。現場の組込み装置は、温度が上がったときに冷却を始めるなど、機器の中で特定の機能を担います。センサーは状態を測り、制御装置が条件を判断し、冷却装置などのアクチュエータが物理的な動作をします。端末とサーバの間が途切れたとき、サーバで判断する構成だけでは冷却を始められません。

<figure id="ip-engineering-iot-figure-2"><svg viewBox="0 0 400 189" width="400" height="189" style="max-width:100%;height:auto" role="img" aria-label="センサーが温度を測る、現場の制御装置に値を渡す。現場の制御装置が判断、通信断でも冷却を切替える。サーバは記録を受け取る、履歴を分析し担当者へ知らせる"><g fill="currentColor" text-anchor="middle" font-size="16"><rect x="13" y="4" width="374" height="49" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor"/><text x="200" y="24" font-weight="bold">センサーが温度を測る</text><text x="200" y="43">現場の制御装置に値を渡す</text><path d="M200 53v9m-4-5 4 5 4-5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="67" width="374" height="49" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor"/><text x="200" y="87" font-weight="bold">現場の制御装置が判断</text><text x="200" y="106">通信断でも冷却を切替える</text><path d="M200 116v9m-4-5 4 5 4-5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="130" width="374" height="49" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor"/><text x="200" y="150" font-weight="bold">サーバは記録を受け取る</text><text x="200" y="169">履歴を分析し担当者へ知らせる</text></g></svg><figcaption>現場の制御と遠隔監視を分けると、通信が切れたときに残る機能を判断できます。</figcaption></figure>

現場で安全を確保しながら、ネットワークへ再接続したときに欠けた測定値を補うよう設計できます。例えば冷却を8℃以上で開始し、6℃以下で止めるとします。一つの境界値だけで切り替える場合と異なり、7.9℃と8.1℃を細かく行き来しても頻繁に切り替わりません。なお、センサーが故障し値が読めないケースは通信断と別です。最後に読めた値を信じ続けず、異常表示や安全側の運用を決めておきます。

<span id="manufacturing-worked-plan"></span>

### 工場が作れる量と、納期に間に合う量を見積もる

組立に1個3分、検査に1個5分かかる工程を考えます。二人が別々に担当し、1時間ずっと各工程を動かせると仮定すると、組立は20個、検査は12個を処理できます。長く動かし続けたときの全体の処理量は、速い組立側ではなく、遅い検査側の1時間当たり12個に制約されます。前工程が20個ずつ作り続けると、検査前に未検査品がたまります。作業を改善するときは、どの工程の能力を上げれば全体が速くなるかを先に調べます。

朝に未検査品が一つもない状態から1時間だけ動かすなら、最初の検査を始められるのは最初の組立が終わる3分後です。残り57分では5分の検査を11個まで終えられます。12個は継続運転での能力であり、起動時の最初の1時間の完了数とは条件が違います。検査を別の人も行えるようにする案では、標準手順、計測機器の台数、判定の一致を確かめます。人員を足しても、測定器が一台のままなら同時に二件を処理できない場合があります。

出題範囲の参照：[IPA ITパスポート試験シラバス Ver.6.5（本文19〜21ページ）](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)。

<span id="textbook-engineering-iot"></span>

## 設計、製造、在庫の判断を同じ製品でつなぐ

部品を組み立てる工場では、設計者がCADで部品の形状と寸法を記録し、CAEで力を受けたときの変形を試算します。製造に移るとCAMが加工機向けの情報を用意します。寸法の変更を図面だけに反映して加工用の情報を更新し忘れると、最新の図面と異なる部品ができます。どの版を使うかを明示して、試作品を検査します。

### 例題：部品表から手配量を求める

製品Aを40個作り、1個に部品Bを3個使います。現在のBは35個、製造開始までに20個の入荷が確定し、終了時に5個残す計画です。必要なBは120個です。手元と入荷の合計55個から、残しておく5個を引くと使えるのは50個。追加で70個手配します。入荷予定が製造開始より後ならその20個は今回の手配計算に使えません。

設備の温度を測って異常時に停止する仕組みでは、測るセンサー、値を判断する制御装置、停止させるアクチュエーターが順に働きます。インターネットにつながらない間も停止が必要なら、現場装置で判断できる構成にします。長期間の記録や複数工場の傾向は、復旧後にまとめて分析できます。

| 計算の段階 | 個数 |
| --- | ---: |
| 必要数 40×3 | 120 |
| 在庫＋入荷－残す数 | 50 |
| 新しく手配する数 | 70 |

<span id="textbook-engineering-iot-transfer"></span>

### 異常時に誰がどの装置を動かすか考える

配送倉庫では、商品をRFIDのタグで識別し、重量センサーで荷の重さを測り、ゲートの開閉装置を制御する例が考えられます。RFIDで荷の識別ができても、重さが上限内かは別の測定です。現場の制御装置が重さを受け取り、上限超過ならゲートを閉じたままにします。記録を遠隔で集計する設備は、上限を判定する機能の代わりにはなりません。

<figure id="ip-engineering-iot-figure-3"><svg viewBox="0 0 330 210" width="330" height="210" style="max-width:100%;height:auto" role="img" aria-label="重量センサーが重量を制御装置に渡し、制御装置がゲートを動かす。遠隔集計は現場で発生した記録を受け取る。"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="12" width="310" height="114" rx="12"/><path d="M37 76h84m-7-4 7 4-7 4m65-4h82m-7-4 7 4-7 4"/><path d="M165 89v65m-4-7 4 7 4-7" stroke-dasharray="5 4"/><rect x="106" y="158" width="118" height="34" rx="5"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="165" y="34">倉庫内</text><text x="59" y="65">重量センサー</text><text x="161" y="65">制御装置</text><text x="263" y="65">ゲート</text><text x="165" y="180">遠隔集計</text><text x="244" y="146">記録の送信</text></g></svg><figcaption>実線は現場で完結する経路、破線は遠隔集計へ記録を送る経路です。破線の経路が止まったときに影響する処理を確かめます。</figcaption></figure>

<span id="ip-engineering-iot-decision-section"></span>

## 生産に使える部品を数え、必要な手配量を決める

部品表は製品一つを作るのに必要な部品の数を表します。製造計画から組立に必要な総数を求め、倉庫の記録から使用できる在庫と期日までに届く分を引くのが基本です。総在庫には検査待ちや他の注文に予約した分が含まれることがあります。実際に作れる数を知りたいときは、品目の数と利用できる状態を別に確かめます。IoTでセンサの状態を在庫表へ伝える場合も、確認していない記録に自動で合格を付けないよう、誰が認めた状態かを残しておきます。

<figure id="ip-engineering-iot-worked-decision">
<figcaption id="ip-engineering-iot-worked-decision-caption">組立日までに使える部品Pを確認する</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-engineering-iot-worked-decision-caption">
<table>
  <thead><tr><th scope="col">記録</th><th scope="col">数量</th><th scope="col">今回使えるか</th></tr></thead>
  <tbody>
    <tr><th scope="row">棚にある部品P</th><td>90個</td><td>うち検査待ち15個を除く</td></tr>
    <tr><th scope="row">合格品のうち既に予約済み</th><td>20個</td><td>今回には使わない</td></tr>
    <tr><th scope="row">新規入荷</th><td>10個</td><td>組立日前に検査完了予定</td></tr>
  </tbody>
</table>
</div>
</figure>

製品30台に部品Pが3個ずつ要るなら、必要数は30×3＝90個です。倉庫に90個あっても、使えるのは90−15−20＝55個。組立前に受け入れる10個を加えると65個です。手配量は90−65＝25個になります。入荷が遅れそうなら、10個を含む予定と、届くまで使えない状況とを分けて判断します。

<section class="guided-lesson" id="ip-engineering-iot-guided-transfer" aria-labelledby="ip-engineering-iot-guided-transfer-title">
<h3 id="ip-engineering-iot-guided-transfer-title">条件を変えて確かめる</h3>
<p id="ip-engineering-iot-guided-transfer-prompt">新規入荷の10個が組立日に間に合わなくなりました。ほかの条件は同じとして、間に合わせる追加手配は何個ですか。</p>
<form data-guided-practice data-expected="35" data-guided-hint="遅れた10個を使える在庫へ入れず、棚から検査待ちと予約済みも差し引きます。" aria-labelledby="ip-engineering-iot-guided-transfer-title" aria-describedby="ip-engineering-iot-guided-transfer-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="ip-engineering-iot-guided-transfer-input">答え（個）</label> <input id="ip-engineering-iot-guided-transfer-input" name="answer" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>使える部品は90−15−20＝55個で、必要な90個との差は35個です。</p>
</details>
</section>

<span id="ip-engineering-iot-decision-independent"></span>

### 自分で判断する

1台に部品Qが2個要る製品を20台作ります。合格在庫34個のうち別注文が4個を使い、明日入荷予定の8個は組立の翌日に検査が終わります。明日の組立に間に合わせる追加数を求めてください。

<details><summary>考え方と答えを確認する</summary><p>必要数は20×2＝40個。明日使えるのは34−4＝30個です。検査終了が組立日の翌日なので入荷予定の8個は使える在庫に加えず、40−30＝10個の追加が必要です。</p></details>

## まとめ

設計・解析・製造の役割と、計測・通信・処理・制御の流れを分けると、略語を業務の場面へ結び付けられます。
