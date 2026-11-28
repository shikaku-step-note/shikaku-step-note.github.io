---
{
  "stableId": "ip-ai-data",
  "qualification": "it-passport",
  "title": "情報理論・AIと生成AIの活用",
  "description": "データとAIの学習・評価を区別する。生成AIの限界と安全な利用を説明する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 42,
  "minutes": 108,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 13,
  "syllabus": [
    35
  ],
  "objectives": [
    "データとAIの学習・評価を区別する",
    "生成AIの限界と安全な利用を説明する",
    "文の条件を論理式で表し、規則の反例と未確認を区別する"
  ],
  "prerequisite": "「確率・統計とデータの読み方」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "教師あり学習",
    "過学習",
    "ハルシネーション",
    "RAG"
  ],
  "glossary": [
    {
      "term": "教師あり学習",
      "definition": "正解付きのデータから入力と出力の関係を学習する方法。"
    },
    {
      "term": "過学習",
      "definition": "訓練データへ合わせ過ぎて未知のデータへの性能が低下すること。"
    },
    {
      "term": "ハルシネーション",
      "definition": "生成AIがもっともらしく事実と異なる内容などを生成する現象。"
    },
    {
      "term": "RAG",
      "definition": "外部資料の検索結果を生成処理と組み合わせる手法。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "supervised-learning",
      "term": "教師あり学習"
    },
    {
      "id": "overfitting",
      "term": "過学習"
    },
    {
      "id": "hallucination",
      "term": "ハルシネーション"
    },
    {
      "id": "rag",
      "term": "RAG"
    },
    {
      "id": "unsupervised-learning",
      "term": "教師なし学習",
      "definition": "正解ラベルを与えず、データに含まれる共通点や構造を見つける学習です。"
    },
    {
      "id": "precision",
      "term": "適合率",
      "definition": "モデルが陽性と判定したもののうち、実際に陽性だったものの割合です。"
    },
    {
      "id": "recall",
      "term": "再現率",
      "definition": "実際に陽性だったもののうち、モデルが陽性と判定できたものの割合です。見逃しが増えると下がります。"
    }
  ]
}
---

## 情報を表現し、誤りを検出する

コンピュータで文字や音を扱うには、元の情報を数値へ対応付け、ビット列として保存します。文字なら「どの文字にどの番号を対応させるか」という文字コードの取り決めが必要です。Unicodeは多くの文字へ番号を割り当てる標準で、UTF-8はその番号をバイト列で表す方法の一つです。文字の種類と保存の表し方を区別します。

音や画像のように連続して変わる情報は、測る位置や時刻を選び、値を段階に区切ってから符号にします。伝送したビットの変化を確かめるには、パリティなどの検査情報を付ける方法があります。検出できる誤りは方式によって異なり、元の内容の意味が正しいかまで判断するものではありません。


<span id="ip-ai-data-upgrade-foundations"></span>

## AIへ渡す情報と、得たい答えを対応させる

AIの学習では、過去のデータから関係を捉え、新しい入力へ結果を出すためのモデルを作ります。モデルは、学習で得た関係を使う仕組みです。たとえば画像の傷を判定するなら、画素などの入力を、どの結果へ対応させたいかを先に決めます。入力から判断に使う性質を取り出したものを特徴量と呼びます。

教師あり学習では、入力と正解の組を使います。「この画像には傷がある」という人の検査結果は、正解ラベルです。教師なし学習では、そのような正解を渡さず、似た特徴のまとまりや関係を調べます。まとまりができても、それが良品・不良品という業務上の区分と一致するかは別に確かめます。強化学習では、行動の結果に与えられる報酬などを手掛かりに、行動の選び方を改善します。

### 例題　良い記録を集めても、目的が違えば足りない

昼の明るい場所で撮った箱の画像だけで傷の判定を学習し、夜の倉庫へ使う計画を立てました。画像の枚数が多くても、照明や背景が利用時と違えば、学習した関係が同じように働くとは限りません。実際の条件に近い画像を別に評価し、どの条件で誤るかを確認する必要があります。

正解ラベルが作業者によって違う場合も、件数を増やすだけでは解決しません。傷とみなす基準をそろえ、判断しにくい画像をどう扱うか決めます。学習用の同じ画像で成績を確かめれば、覚えた記録へ合うことと、新しい画像へ使えることを混同するおそれがあります。評価用の記録を分ける理由はここにあります。

生成AIは、学習した関係などを使って新しい文章や画像等を生成します。自然な文章が出ることと、その内容が事実と一致することは別なので、出典や適用条件を確認します。機密情報や個人情報を渡す際も、利用条件と管理のルールを先に確かめます。以下の本文で情報表現と学習の基礎を学んだ後、独立した「モデル評価」の章で誤りの種類と利用判断をさらに練習します。

<figure id="ip-ai-data-labelled-inspection" data-ip-visual-type="illustration"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 242" width="480" height="363" role="img" aria-label="正常な箱と表面に傷がある箱の模式画。人が付けた検査結果のラベルがある。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="23" text-anchor="middle" font-size="16">検査用画像の模式例</text><path d="M30 80l50-25 55 25-55 29Z" fill="var(--mint)" stroke="currentColor"/><path d="M30 80v75l50 28v-74Z" fill="var(--blue)" stroke="currentColor"/><path d="M80 109l55-29v75l-55 28Z" fill="var(--paper)" stroke="currentColor"/><text x="83" y="218" text-anchor="middle" font-size="16">正常</text><path d="M185 80l50-25 55 25-55 29Z" fill="var(--mint)" stroke="currentColor"/><path d="M185 80v75l50 28v-74Z" fill="var(--blue)" stroke="currentColor"/><path d="M235 109l55-29v75l-55 28Z" fill="var(--paper)" stroke="currentColor"/><path d="M203 98l9 16-10 9 13 18-6 17" fill="none" stroke="currentColor" stroke-width="3"/><text x="238" y="218" text-anchor="middle" font-size="16">傷あり</text></g></svg><figcaption>傷を見分ける対象と、学習時に与える正解を分けます。この模式画は学習済みAIの性能を示す証拠ではありません。</figcaption></figure><figure id="ip-ai-data-learning-record" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="モデルを使う前後の記録"><table><caption>モデルを使う前後の記録</caption><thead><tr><th scope="col">段階</th><th scope="col">扱う記録</th><th scope="col">確かめること</th></tr></thead><tbody><tr><th scope="row">学習</th><td>画像と正解の対応</td><td>何を学ぶ材料にしたか</td></tr><tr><th scope="row">評価</th><td>学習に使わない記録</td><td>未知の対象でどう働くか</td></tr><tr><th scope="row">利用</th><td>新しく届いた画像</td><td>結果と影響を監視する</td></tr></tbody></table></div><figcaption>モデルを使う前後の記録</figcaption></figure>

<section class="ip-visual-lab" id="ip-ai-data-visual-lab" data-ip-lab aria-labelledby="ip-ai-data-visual-title"><h3 id="ip-ai-data-visual-title">学ぶ材料を変え、学習の目的を見分ける</h3><p>同じAIという呼び名でも、与える記録と求める結果が違います。画像の正解ラベルや、行動後の報酬があるかを見てください。ここで実際のモデルを学習・送信することはありません。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-ai-data-choice">変える条件</label><select id="ip-ai-data-choice" data-ip-lab-choice><option value="0">人が確認した正解がある</option><option value="1">正解なしで特徴を調べる</option><option value="2">行動後の報酬がある</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="画像と、人が確認した「正常・傷あり」の対応から関係を学ぶ教師あり学習の例です。ラベルが誤っていれば、その誤りも学習へ影響します。"><figure id="ip-ai-data-case-0" data-ip-visual-type="illustration"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 242" width="480" height="363" role="img" aria-label="正常な箱と表面に傷がある箱の模式画。人が付けた検査結果のラベルがある。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="23" text-anchor="middle" font-size="16">検査用画像の模式例</text><path d="M30 80l50-25 55 25-55 29Z" fill="var(--mint)" stroke="currentColor"/><path d="M30 80v75l50 28v-74Z" fill="var(--blue)" stroke="currentColor"/><path d="M80 109l55-29v75l-55 28Z" fill="var(--paper)" stroke="currentColor"/><text x="83" y="218" text-anchor="middle" font-size="16">正常</text><path d="M185 80l50-25 55 25-55 29Z" fill="var(--mint)" stroke="currentColor"/><path d="M185 80v75l50 28v-74Z" fill="var(--blue)" stroke="currentColor"/><path d="M235 109l55-29v75l-55 28Z" fill="var(--paper)" stroke="currentColor"/><path d="M203 98l9 16-10 9 13 18-6 17" fill="none" stroke="currentColor" stroke-width="3"/><text x="238" y="218" text-anchor="middle" font-size="16">傷あり</text></g></svg><figcaption>正解が付いた画像</figcaption></figure><p>画像と、人が確認した「正常・傷あり」の対応から関係を学ぶ教師あり学習の例です。ラベルが誤っていれば、その誤りも学習へ影響します。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="正解の区分を渡さず、似た特徴のまとまりなどを調べる教師なし学習の例です。まとまりの意味は別途解釈し、業務の合否と自動的に同一視しません。" hidden><figure id="ip-ai-data-case-1" data-ip-visual-type="illustration"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 242" width="480" height="363" role="img" aria-label="正常な箱と表面に傷がある箱の模式画。正解のラベルはない。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="23" text-anchor="middle" font-size="16">検査用画像の模式例</text><path d="M30 80l50-25 55 25-55 29Z" fill="var(--mint)" stroke="currentColor"/><path d="M30 80v75l50 28v-74Z" fill="var(--blue)" stroke="currentColor"/><path d="M80 109l55-29v75l-55 28Z" fill="var(--paper)" stroke="currentColor"/><text x="83" y="218" text-anchor="middle" font-size="16">正解なし</text><path d="M185 80l50-25 55 25-55 29Z" fill="var(--mint)" stroke="currentColor"/><path d="M185 80v75l50 28v-74Z" fill="var(--blue)" stroke="currentColor"/><path d="M235 109l55-29v75l-55 28Z" fill="var(--paper)" stroke="currentColor"/><path d="M203 98l9 16-10 9 13 18-6 17" fill="none" stroke="currentColor" stroke-width="3"/><text x="238" y="218" text-anchor="middle" font-size="16">正解なし</text></g></svg><figcaption>正解がない画像</figcaption></figure><p>正解の区分を渡さず、似た特徴のまとまりなどを調べる教師なし学習の例です。まとまりの意味は別途解釈し、業務の合否と自動的に同一視しません。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="行動とその結果の報酬を使い、長期的に報酬が大きくなるよう学ぶ強化学習の例です。通常の分類ラベルを一件ずつ渡す仕組みとは学ぶ材料が異なります。" hidden><figure id="ip-ai-data-case-2" data-ip-visual-type="timeline"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 250" width="480" height="375" role="img" aria-label="試行する搬送車と、行動の後に与えられる報酬の模式図。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="35" y="80" width="80" height="48" fill="var(--blue)" stroke="currentColor" /><circle cx="53" cy="136" r="10" fill="var(--paper)" stroke="currentColor"/><circle cx="98" cy="136" r="10" fill="var(--paper)" stroke="currentColor"/><line x1="130" y1="105" x2="250" y2="105" stroke="currentColor" stroke-width="3"/><text x="75" y="60" text-anchor="middle" font-size="16">搬送車</text><text x="239" y="91" text-anchor="middle" font-size="16">到着</text><text x="160" y="190" text-anchor="middle" font-size="16">行動の後に報酬を記録</text><text x="160" y="223" text-anchor="middle" font-size="15">長期の報酬を増やすよう学ぶ</text></g></svg><figcaption>行動の結果から学ぶ</figcaption></figure><p>行動とその結果の報酬を使い、長期的に報酬が大きくなるよう学ぶ強化学習の例です。通常の分類ラベルを一件ずつ渡す仕組みとは学ぶ材料が異なります。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>人が確認した正解がある</dt><dd>画像と、人が確認した「正常・傷あり」の対応から関係を学ぶ教師あり学習の例です。ラベルが誤っていれば、その誤りも学習へ影響します。</dd><dt>正解なしで特徴を調べる</dt><dd>正解の区分を渡さず、似た特徴のまとまりなどを調べる教師なし学習の例です。まとまりの意味は別途解釈し、業務の合否と自動的に同一視しません。</dd><dt>行動後の報酬がある</dt><dd>行動とその結果の報酬を使い、長期的に報酬が大きくなるよう学ぶ強化学習の例です。通常の分類ラベルを一件ずつ渡す仕組みとは学ぶ材料が異なります。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## データからモデルを作る

<a class="lesson-term" data-lesson-term href="#lesson-term-supervised-learning">教師あり学習</a>は正解付きの例から分類や回帰を学び、<a class="lesson-term" data-lesson-term href="#lesson-term-unsupervised-learning">教師なし学習</a>はクラスタリングなどで構造を見つけます。強化学習は行動に対する報酬から方策を学ぶ考え方です。学習用と評価用を分けないと、未知のデータへの性能を過大評価します。<a class="lesson-term" data-lesson-term href="#lesson-term-overfitting">過学習</a>は訓練データに合わせ過ぎて汎化性能が下がる状態です。深層学習は多層のニューラルネットワークを用います。

## 評価の目的を考える

分類では正解率だけでなく、<a class="lesson-term" data-lesson-term href="#lesson-term-precision">適合率</a>、<a class="lesson-term" data-lesson-term href="#lesson-term-recall">再現率</a>などを使います。陽性と予測したうち実際に陽性だった割合が適合率、実際の陽性のうち見つけられた割合が再現率です。不良品を見逃す損失と誤検出の損失では、重視する指標が変わります。データの偏り、公平性、説明可能性、利用者への影響も検討します。

## 生成AIと人の確認

生成AIは学習したパターン等に基づいて文章や画像などを生成します。LLMは大量の言語データ等を用いたモデルです。プロンプトでは目的、条件、出力形式を明確にします。もっともらしい誤り（<a class="lesson-term" data-lesson-term href="#lesson-term-hallucination">ハルシネーション</a>）があり、出典や計算は一次資料で確認します。<a class="lesson-term" data-lesson-term href="#lesson-term-rag">RAG</a>は外部資料の検索を組み合わせる手法ですが、誤りがゼロになるわけではありません。機密情報や個人情報を入力する前に利用条件と組織のルールを確認します。

## 例とまとめ

社内FAQの回答案を生成するなら、公開範囲を限定した資料を参照させ、出典と更新日を示し、人が検証します。AIを使うことと判断の責任をなくすことは別です。

## 学習、評価、利用を分ける

注文履歴を使い翌日の個数を予測するなら、過去の注文と正解の個数の組で学ぶ教師あり学習が候補です。正解ラベルなしで似た注文をまとめるなら教師なし学習です。行動を選び、その後の報酬を通じて方策を学ぶ設定は強化学習です。目的と得られるデータで区別します。

予測に翌日の確定売上を使って評価すると、実際の予測時点には得られない情報を使ってしまいます。学習と評価の期間を分け、将来を予測する場合は時間順を守ります。全体の正解率が高くても、まれな異常の見落としが多い場合は使い方を見直します。異常と判定した20件中15件が実際に異常なら適合率は75％。実際の異常が30件あったなら再現率は50％で、残り15件を見逃しています。

生成AIが案内文を作る場合、もっともらしい文章でも根拠を確認します。入力の秘密情報、出力の事実や権利、利用者への影響を分けて点検します。モデルや現場の条件が変われば同じ性能が続くとは限らないので、運用でも誤りを記録し、必要に応じて人の判断へ切り替えます。

<details><summary>正解率95％なら、異常検出にも十分？</summary><p>異常が少なければ、全件を正常と答えても高い正解率が出ます。異常を見つける目的なら再現率や誤警報も確認します。</p></details>

## 連続した測定値をビット列にする

温度計で1秒に2回、連続して変わる温度を読み取ります。測る時点を決める工程が標本化、各時点の値を有限個の段階に丸める工程が量子化、段階にビット列を対応させる工程が符号化です。温度を16段階で表すなら4ビットで足ります。2⁴＝16通りあり、3ビットの8通りでは区別できないからです。測定を1秒に4回にすると1秒当たりの記録点は倍になりますが、各点の段階数は変わりません。

<figure id="ip-ai-data-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="連続的に変わる温度、標本化：測る時点を決める、量子化：各値を16段階へ、符号化：各段階を4ビットで表す"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">連続的に変わる温度</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">標本化：測る時点を決める</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">量子化：各値を16段階へ</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">符号化：各段階を4ビットで表す</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>標本化の間隔と量子化の細かさは、それぞれ時間と値の分解能に影響します。</figcaption></figure>

<span id="ip-ai-data-source-reasoning"></span>

## 分類結果の四つの欄から、改善すべき誤りを選ぶ

分類器が出した「異常」という結果と、後で人が確認した実際の異常を分けます。実際に異常なのに正常と答えた場合が見逃し、実際は正常なのに異常と答えた場合が誤警報です。100件の結果を、縦に実際の状態、横に予測結果を置いて集めます。

| 実際の状態＼予測 | 異常と答えた | 正常と答えた | 実際の件数 |
| --- | ---: | ---: | ---: |
| 異常 | 8 | 2 | 10 |
| 正常 | 6 | 84 | 90 |

正解は8＋84＝92件なので正解率92％です。異常10件のうち8件を拾えた割合は再現率80％。異常と答えた14件のうち本当に異常だったのは8件なので、適合率は約57.1％です。それぞれが別の問いに答えるため、分母も変わります。

異常と判定する境界を下げると見逃しを減らせる一方、正常なものも異常と答えやすくなる場合があります。再点検の担当者が扱える件数に上限があれば、再現率と合わせて誤警報の件数も検討します。

**別の判定を比較する。** 新しい設定では異常10件をすべて検出しましたが、正常90件のうち18件も異常と答えました。正解率と再現率を求め、確認の仕事がどれだけ増えるか説明してください。

<details><summary>解答と四つの欄を読む</summary>
<p>正解は異常10件と正常72件なので82％、再現率は100％です。再点検は14件から28件へ14件増えます。見逃し2件を防ぐ効果と、追加の確認負担を業務の目的に照らして評価します。</p>
</details>

## 分類の成績を見逃しと誤警報に分ける

写真100枚のうち本当にラベル不良なのは10枚です。モデルは12枚を不良と判定し、そのうち8枚が実際の不良でした。正しく見つけたのは8枚、見逃しは10−8＝2枚、誤警報は12−8＝4枚、正常を正しく判定したのは90−4＝86枚です。正解率は94％ですが、すべて正常と判定するだけでも90％になるデータです。不良を減らしたい担当者には、正解率に加えて「不良10枚のうち2枚を見逃した」と伝えます。

既知の所要時間を手掛かりに時間を予測するのは教師あり学習、名前を付けずに似た特徴の写真をまとめるのは教師なし学習の例です。行動の結果から得る報酬を使って行動を改善するのは強化学習です。評価用の写真が学習時に使われた写真とほぼ同じなら、見かけの成績がよくても、新しい現場での性能は確かめられません。

## 生成結果と参照元を照合する

生成AIに取扱説明書を要約させると、実際の記載と異なる保守間隔を示すことがあります。生成時に承認済みの外部資料を検索し、その情報を参照させるRAGと、学習を追加してモデルの振る舞いを調整するファインチューニングでは、対象となる工程が違います。現行版の保守間隔を確認する用途では、参照した版と原文を人が照合できる設計にします。数字と例外条件が一致するかも確認します。

## 文字の対応表と、推論の前提を確認する

数値と文字を対応させる規則を文字コードと呼びます。同じバイト列でも、送信側が使った符号化方式と受信側の読み方が違えば文字化けします。UTF-8のファイルを別方式として誤って読み込んだ場合、ファイルを壊れたと決める前に読み込み設定を確かめます。Unicodeで文字を識別する番号と、UTF-8などで番号をバイト列にする規則を分けて考えます。

「すべての承認済み申請には担当者がいる」「申請Xは承認済み」なら、Xに担当者がいると演繹できます。担当者がいるだけで承認済みとは言えません。一方、先月調べた20件で締切前に申込が集中していたことから「今月も同じ傾向では」と一般化するのは帰納です。新たなデータで変わり得る推測として扱います。AIの分類や予測の説明でも、入力からの推定と規則から必ず導ける結論を分けます。

## 仕組みを選ぶときは、規則とデータのどちらがそろっているかを見る

配送センターでは、温度が上限を超えた時点で警報を出す規則が明確です。温度と時刻から決められた条件を照合するルールベース方式なら、担当者はどの条件で警報が出たか説明できます。一方、商品の写真から包材のへこみを見つけたい場合、へこみの見え方を照明や撮影角度ごとに規則として書き尽くすのは難しくなります。良品と不良品のラベル付き写真を集めて分類器を学習させ、現場が変わったときにも見逃しが増えないかを別データで確かめます。

画像を学習に渡す前に、色の分布や輪郭など、判定に使う情報を数値にしたものが特徴量です。例えば照明の明るさだけで不良品をよく分けられたとしても、不良品を撮った部屋だけ暗かったなら、モデルはへこみでなく部屋の違いを学んだおそれがあります。異なる照明の良品・不良品を両方用意し、初めて使う撮影環境で性能を測ると、その取り違えを見つけられます。

## ニューラルネットワークの学習と出力を順に追う

画像の画素から不良の可能性を推定する例を考えます。最初の層では入力を重み付きで足し合わせ、活性化関数でその結果を変換して次へ渡します。例えば入力の組合せが示す輪郭が強いときだけ大きな値を渡すと、後の層で複数の輪郭の関係を扱えます。すべての層が線形変換だけなら、層を重ねても全体は一つの線形変換で表せます。非線形の活性化を入れると、単純な直線で分けられない特徴の組合せを表現できます。多層のニューラルネットワークによる学習が深層学習です。

出力を正解ラベルと比べて、ずれを表す損失を計算します。誤差逆伝播は、出力側から入力に近い層へと戻りながら、各重みを少し変えたときに損失がどう変わるかを求めます。その情報を使う更新処理が重みを調整します。学習用画像の損失だけ下がり、別の画像で判定が悪くなるなら、過学習を疑います。学習を長く続ける前に、評価データを見て、学習用と評価用が混ざっていないか、現場の条件を含んでいるかを確認します。

<figure id="ip-ai-data-figure-2"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="画像を入力し、層ごとに値を変換、予測を正解ラベルと比べて損失を求める、誤差逆伝播で重みと損失の関係を計算、重みを更新し、別のデータでも評価"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">画像を入力し、層ごとに値を変換</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">予測を正解ラベルと比べて損失を求める</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">誤差逆伝播で重みと損失の関係を計算</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">重みを更新し、別のデータでも評価</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>学習時は正解とのずれから重みを調整します。運用時に1枚を分類する処理とは分けて考えます。</figcaption></figure>

## 画像・時系列・生成で、モデルの役割を見分ける

画像の左上にも右下にも同じ傷が写り得るとします。畳み込みニューラルネットワーク（CNN）は、局所を調べる同じフィルタを画像の各位置に当て、場所が違っても同様の特徴を取り出せます。音声のように先に現れた情報を次の処理でも使いたい場合、リカレントニューラルネットワーク（RNN）では、過去の入力を処理した状態を次の時点へ渡します。どちらも、使いたい情報が周辺の画素にあるのか、時間の順序にあるのかを考えると役割を区別できます。実際にはほかの方式もあり、音声を扱うから必ずRNNというわけではありません。

敵対的生成ネットワーク（GAN）では、生成器が実物らしい画像を作り、識別器が実物か生成物かを判定します。生成器は識別器の判定を手掛かりに、見分けにくい画像を作るよう学びます。生成器の出力が見本のように見えることは、写っている部品が実在する証明にはなりません。

問い合わせ文の意味を処理して担当部署を提案するのは自然言語処理の一例です。通話音声から文章を得るのは認識、文章から読み上げを作るのは合成です。大規模言語モデル（LLM）は大量の言語データで学習したモデルの一種です。広い用途に使える基盤モデルを作る段階では事前学習を行い、既に学んだ知識を別の課題へ利用するのが転移学習です。モデルの一部または全体を追加学習で調整するファインチューニングもその方法になり得ます。回答形式や根拠の示し方を指示するプロンプトの工夫は、推論時の入力の設計で、モデルの重みを更新する処理ではありません。

<span id="textbook-ai-data"></span>

## 測定と学習の設計を、誤りの種類から選ぶ

工場で部品の傷を見つける仕組みを考えます。測定値や画像は記録した時点で一部の情報が失われます。AIの成績も、何を記録し、どの現場で試したかに左右されます。

<figure id="ip-ai-data-figure-3"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="取得、間隔と段階数を決める。分割、学習用と独立評価用を分ける。評価、見逃しと誤警報を集計。運用、人による確認と見直し"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">取得</text><text x="126" y="29" fill="currentColor" font-size="14">間隔と段階数を決める</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">分割</text><text x="126" y="83" fill="currentColor" font-size="14">学習用と独立評価用を分ける</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">評価</text><text x="126" y="137" fill="currentColor" font-size="14">見逃しと誤警報を集計</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">運用</text><text x="126" y="191" fill="currentColor" font-size="14">人による確認と見直し</text></svg><figcaption>機器で取得した記録が評価と運用までつながる過程。精度の数字だけで途中の設計を飛ばさないようにします。</figcaption></figure>

<span id="ai-data-textbook-skill-1"></span>

### 時間の細かさと値の細かさを決める

温度を1秒ごとに取るのが標本化、各温度を決められた段階に丸めるのが量子化、段階をビットの並びにするのが符号化です。1秒の間に短い温度上昇があれば、記録時点の間に消えて見えない場合があります。段階数を増やしても、読み取らなかった時点は復元できません。逆に毎秒の回数を増やしても、値が整数に丸められれば小数の違いは区別できません。単位も先にそろえます。1秒当たり200回を1回12ビットで保存すると、1秒当たり2,400ビット。8で割って300バイトです。

<span id="ai-data-textbook-skill-2"></span>

### 画像の分割単位を決める

同じ部品を何度も撮った画像を無作為に一枚ずつ分けると、同一部品が学習と評価の両方に入りやすくなります。評価の目的は未見の部品に使えるかを知ることなので、部品単位または製造ロット単位で分けます。さらに照明が異なる別ラインで使うなら、その条件のデータも評価に入れます。学習した工場名や撮影背景がたまたま傷と結び付いた場合、別のラインでは当たらなくなるためです。

<span id="ai-data-textbook-skill-3"></span>

### 同じ正解率でも導入判断が違う

1,000個中、傷あり20個のうち15個を見つけ、傷なし980個のうち25個を誤って止めました。正しく判定したのは15＋955＝970個で正解率97％。ただし傷の見逃しは5個あり、再現率は15÷20＝75％です。止めた40個のうち実際の傷は15個なので適合率は37.5％。すべて傷なしと答えても正解率98％になりますが、傷は一つも見つかりません。見逃しの損失が大きい工程では、再現率や人による再検査の負荷を合わせて確認します。

<span id="ai-data-textbook-skill-4"></span>

### 推論と生成結果を、前提や出典まで確認する

「全ての再検査対象は保留」「部品Aは再検査対象」の二つが正しければ、Aは保留と導けます。これは演繹です。過去に同じ色の傷が多かったため、今後も色と傷に関係があると見込むのは帰納で、例外を想定します。生成AIが規程の条番号を示しても、その番号と内容が存在するとは限りません。使う版の規程の本文と照らし、見つからなければ推測を確定事項として通知しない運用にします。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　実際の異常30件のうち24件を検出し、異常なしを12件誤検出しました。検出結果をすべて人が確認すると何件ですか。適合率と再現率はどうなりますか。

確認は24＋12＝36件。適合率は24÷36で約66.7％、再現率は24÷30で80％です。6件の見逃しは、検出された36件の中には含まれません。

</details>

**復習の目安**　取得条件、評価用データ、分母の異なる評価指標を組み合わせて、導入の判断材料を説明できます。

<span id="ip-ai-data-predicate-reasoning"></span>

## 「すべて」と「少なくとも一つ」で、必要な証拠が変わる

自然な文を論理式に直すときは、まず何について述べているかを決めます。「作品Aには許可がある」のように、対象を入れると真か偽かを判断できる性質を**述語**と呼びます。「許可あり(x)」の x に作品名を入れれば、どの作品について調べるかを指定できます。対象の性質と、何件に当てはまるかを表す記号を使うのが述語論理の考え方です。

「展示サイト上のすべての公開作品に掲載許可がある」という規則を考えます。展示サイトが管理する作品を x とすると、この規則を `∀x（公開(x) → 許可あり(x)）` と書けます。 `∀x` は「対象となる全ての x について」、矢印は「左が成り立つなら右も成り立つ」という意味です。許可だけ取得して公開を待つ作品があっても、この規則は破られません。矢印を逆に読むと、許可した作品の公開まで義務付ける別の規則になります。

この規則に違反する例は、公開されており、かつ許可がないことを確認した作品です。そうした作品が少なくとも一つあるなら `∃x（公開(x) かつ 許可なし(x)）` と書けます。 `∃x` は「条件を満たす x が少なくとも一つある」を表します。全件を確かめる規則は、条件に反する一件で崩れます。ただし、許可欄が空白というだけでは、許可がないとは確定できません。確かめたい事実が分からない場合は、その記録を探します。

<figure id="ip-ai-data-predicate-records">
<figcaption id="ip-ai-data-predicate-caption">四つの記録を公開の有無と許可の確認状況に分けて読む</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-ai-data-predicate-caption">
<table>
<thead><tr><th scope="col">作品</th><th scope="col">公開状況</th><th scope="col">掲載許可</th><th scope="col">規則との関係</th></tr></thead>
<tbody>
<tr><th scope="row">A</th><td>公開中</td><td>取得済み</td><td>規則を満たす。</td></tr>
<tr><th scope="row">B</th><td>未公開</td><td>取得済み</td><td>公開を条件とする規則には抵触しない。</td></tr>
<tr><th scope="row">C</th><td>公開中</td><td>未取得と確認</td><td>一件で規則に反することを示せる。</td></tr>
<tr><th scope="row">D</th><td>公開中</td><td>台帳の欄が空白</td><td>許可がないとは確定できない。原簿を調べる。</td></tr>
</tbody>
</table>
</div>
</figure>

### 例題　社内規則から導く結論と、記録から見込む傾向

規則として「公開作品には掲載許可がある」と認め、作品Aも公開作品と確認できれば、Aには掲載許可があるという結論が導けます。このように、前提が真であれば結論も真となる推論が**演繹**です。運用監査では、前提に置いた規則を現場が守っているかを検証するため、作品Cのような記録も確認します。

一方、先月確認した公開作品20点の全てで掲載許可を取得済みだったとします。この結果から「今月分も同じ運用なら、許可を取っている作品が多そうだ」と見込むのが**帰納**です。先月の調査に含まれなかった作品や、担当が替わった今月の作品については、先月の事実だけで結論を確定できません。帰納で得た見通しは、当月分を調べる対象や方法を決める手掛かりになります。

### 自力で確認　締切を過ぎた予約から規則を検証する

「確定した全ての予約は締切前に申請されている」という規則があります。調査で、(1) 締切前に申請したが確定しなかった予約、(2) 確定済みで締切後に申請された予約、(3) 確定済みで申請時刻が不明な予約を見つけました。どの予約が規則に反することを示せますか。また、前月に観測した予約は全て締切前に申請されていたという事実から、今月の全件について結論を出せますか。

<details><summary>結論と、その根拠を読む</summary>
<p>反例を示すのは(2)です。確定済みという左側の条件を満たしながら、締切前という右側の条件を満たしません。(1)は確定済みでなく、(3)は必要な時刻が未確認です。前月の調査結果から今月の傾向を見込む推論は帰納に当たり、全件について確かめるには今月の記録が必要です。</p>
</details>

<section class="guided-lesson" id="guided-ip-ai-data" aria-labelledby="ip-ai-data-guided-title">
<h3 id="ip-ai-data-guided-title">途中で確認　全体の正解と見逃し</h3>
<p id="ip-ai-data-guided-prompt">点検画像が1,000枚あり、異常が写っているのは10枚です。全てを正常と答えるモデルの正解率は99％です。異常を見つける目的に照らして、次に確認すべきなのはどれですか。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="異常画像に対する判断を確認してください。正常画像を当てても、異常検出の実績は増えません。" aria-labelledby="ip-ai-data-guided-title" aria-describedby="ip-ai-data-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-ai-data-guided-answer" value="choice-1"> 全画像の正解率を小数第2位まで出す</label>
<label><input type="radio" name="ip-ai-data-guided-answer" value="choice-2"> 正常画像の枚数だけを増やす</label>
<label><input type="radio" name="ip-ai-data-guided-answer" value="correct"> 異常10枚のうち何枚を検出できたか</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>異常10枚のうち検出できたのは0枚です。正常の枚数が多いため全体の正解率は高く見えます。異常を検出する目的には、異常を見逃した件数も必要です。</p>
</details>
</section>
