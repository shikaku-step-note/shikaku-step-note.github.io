---
{
  "stableId": "ip-model-evaluation",
  "qualification": "it-passport",
  "title": "AIモデルの評価：正解率・見逃し・学習データの偏り",
  "description": "学習用と評価用データを分ける理由を説明する。予測と実際の対応から見逃しと誤警報を読む。用途とデータの偏りを考慮して評価結果を判断する。理由と途中の考え方を、図・例題・練習問題で学びます。",
  "order": 43,
  "minutes": 85,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 13,
  "syllabus": [
    34,
    35
  ],
  "objectives": [
    "学習用と評価用データを分ける理由を説明する",
    "予測と実際の対応から見逃しと誤警報を読む",
    "用途とデータの偏りを考慮して評価結果を判断する"
  ],
  "prerequisite": "「確率・統計」と「情報理論・AI」で、割合、機械学習、学習と推論の違いを確認してください。",
  "keywords": [
    "過学習",
    "汎化",
    "データリーケージ",
    "正解率",
    "適合率",
    "再現率",
    "ITパスポート"
  ],
  "glossary": [
    {
      "term": "過学習",
      "definition": "学習データに細かく適合しすぎ、未学習データへの予測がうまくいかなくなる状態。"
    },
    {
      "term": "汎化",
      "definition": "学習時に見ていないデータにも、学んだ傾向を使って対応すること。"
    },
    {
      "term": "データリーケージ",
      "definition": "本来は予測時に使えない情報や評価対象の情報が学習へ入り込み、評価が実力以上に良く見える問題。"
    },
    {
      "term": "正解率",
      "definition": "評価した全件のうち、予測が実際と一致した件数の割合。"
    },
    {
      "term": "適合率",
      "definition": "あるクラスだと予測した対象のうち、実際にそのクラスだった割合。"
    },
    {
      "term": "再現率",
      "definition": "実際にあるクラスだった対象のうち、そのクラスとして発見できた割合。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-model-evaluation-term-1",
      "term": "過学習"
    },
    {
      "id": "ip-model-evaluation-term-2",
      "term": "汎化"
    },
    {
      "id": "ip-model-evaluation-term-3",
      "term": "データリーケージ"
    },
    {
      "id": "ip-model-evaluation-term-4",
      "term": "正解率"
    },
    {
      "id": "ip-model-evaluation-term-5",
      "term": "適合率"
    },
    {
      "id": "ip-model-evaluation-term-6",
      "term": "再現率"
    }
  ]
}
---

## 評価で知りたいのは、まだ見ていない対象に役立つかどうかです

AIモデルの評価は、予測や分類の結果を、目的に照らして確かめる作業です。機械学習では、データの特徴と答えの関係を学習してモデルを作ります。学習に使った記録へ当てはまるだけでは、今後の新しい記録にも役立つとはいえません。そこで、まだ学習に使っていないデータで結果を確かめます。

例えば不良品を見つけるモデルなら、単に平均的な正解の割合が高いだけでなく、不良の見逃しがどれだけあるか、良品を不良と誤認して確認の負担を増やしていないかが重要です。何を改善したいのかを決めてから評価方法を選ぶと、数字が良く見える方法を後から探すだけの比較を避けられます。

この章では、評価用データの分け方と、分類結果の読み方を中心に扱います。<a class="lesson-term" data-lesson-term href="#lesson-term-ip-model-evaluation-term-5">適合率</a>・<a class="lesson-term" data-lesson-term href="#lesson-term-ip-model-evaluation-term-6">再現率</a>の計算は、結果を二つの側面から読むための補足練習です。専門的なモデル開発の実務水準や、実在する製品の有効性を保証するものではありません。

<span id="model-data-split"></span>
## 学習・調整・最終評価の役割を分けます

学習用データは、モデルの内部の値や規則を学ばせるために使います。例えば、画像と正しい分類名を対応させ、その関係へ近づくようにパラメータを調整します。モデルが覚え込む対象なので、このデータで測った成績には、すでに答えを知っている問題への当てはまりが含まれます。

検証用データは、候補の設定やモデルを比べ、調整するために使います。これを見ながら何度も選び直せば、直接学習させていなくても、検証用の特徴に合わせた選択になります。最後の評価用データは、その選択からも分けておきます。こうすることで、開発過程で手掛かりにしなかった対象への成績を測れます。

データを必ず同じ比率で三分割すればよい、という決まりではありません。データの量、時系列、同じ人や装置の繰返し記録があるかによって、適切な分け方は異なります。ただし、評価で得た答えを何度も開発に使いながら「一度も見ていないデータでの最終評価」と呼ぶことはできません。

### 基本例：学習成績の高いAを、そのまま選んでよいか

同じ問題に対する二つのモデルを、同じ条件で比べます。Aの<a class="lesson-term" data-lesson-term href="#lesson-term-ip-model-evaluation-term-4">正解率</a>は学習用で90%、評価用で60%、Bは学習用で82%、評価用で78%でした。学習用の成績だけならAが高いものの、この評価用データではBの方が新しい対象へ対応しています。

Aは学習用に強く適合している可能性があり、<a class="lesson-term" data-lesson-term href="#lesson-term-ip-model-evaluation-term-1">過学習</a>を疑う手掛かりになります。ただし、この四つの数字だけで原因を断定することはできません。評価データが極端に少ない、学習と評価で環境が違う、といった別の要因も考えます。まず分割方法、評価対象、測定条件を点検し、そのうえでモデルの複雑さやデータ量を検討します。

<figure id="ip-model-evaluation-score-graph" data-ip-visual-type="graph"><svg viewBox="0 0 320 240" width="320" height="240" role="img" aria-label="学習データと未学習の評価データで測った正解率の比較" style="color:var(--ink)"><text x="160" y="24" fill="currentColor" font-size="16" text-anchor="middle">同じ条件で測った架空の正解率</text><text x="20" y="72" fill="currentColor" font-size="19" text-anchor="middle">A</text><rect x="45" y="45" width="216" height="23" fill="var(--mint)" stroke="currentColor"/><rect x="45" y="74" width="144" height="23" fill="var(--blue)" stroke="currentColor"/><text x="164" y="62" fill="currentColor" font-size="16" text-anchor="middle">学習 90%</text><text x="145" y="91" fill="currentColor" font-size="16" text-anchor="middle">評価 60%</text><text x="20" y="157" fill="currentColor" font-size="19" text-anchor="middle">B</text><rect x="45" y="130" width="196.79999999999998" height="23" fill="var(--mint)" stroke="currentColor"/><rect x="45" y="159" width="187.2" height="23" fill="var(--blue)" stroke="currentColor"/><text x="164" y="147" fill="currentColor" font-size="16" text-anchor="middle">学習 82%</text><text x="145" y="176" fill="currentColor" font-size="16" text-anchor="middle">評価 78%</text><text x="160" y="220" fill="currentColor" font-size="14" text-anchor="middle">棒の基準：0～100%を同じ長さで表示</text></svg><figcaption>学習済みデータへの当てはまりだけならAが高く、未学習データではBが高い結果です。同じ評価対象・条件で比較した例であり、実在する製品の成績ではありません。</figcaption></figure>

未学習の対象にも傾向を適用できることを<a class="lesson-term" data-lesson-term href="#lesson-term-ip-model-evaluation-term-2">汎化</a>と呼びます。「学習用の正解率を最大にする」という目標だけでは、この汎化のよさと一致しません。学習成績と評価成績の差を見る理由は、すでに覚えた対象への当てはまりと、新しい対象への対応を分けて確かめるためです。

## 評価に入ってはいけない情報が紛れ込むことがあります

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-model-evaluation-term-3">データリーケージ</a>は、予測の時点では利用できない情報や、本来は分けるべき評価対象の情報が、学習や調整へ入り込む問題です。例えば退会を予測する際に「退会手続完了日」を特徴として使えば、実際の予測時にはまだ存在しない答えを手掛かりにしています。成績が高くても、予測が必要な時点ではその方法を使えません。

### 標準例：同じ機器の記録を無作為に分けた場合

故障した機器100台について、故障直前の記録を1台当たり20件ずつ集めました。記録を1件ずつ無作為に分けると、同じ機器のよく似た記録が学習側と評価側の両方へ入る可能性があります。新しい機器の故障を予測したいのに、評価はすでに見た機器の特徴を当てる作業に近づいてしまいます。

新しい機器への対応を知りたいなら、機器単位で分ける方法を検討します。将来の時期への対応が目的なら、過去で学び、それより後の期間で評価する方法も考えます。どちらが常に正解というより、実際に使う場面で何が新しくなるかを、評価の分け方でも再現することが重要です。

同じ画像の軽い加工版や、同じ人物の連続画像を別々の独立した対象だと思って分ける場合も、同様の問題が起こり得ます。評価用を学習から分けた、という手続の名前だけで安心せず、内容の重複や取得時点を確認してください。

<span id="model-error-matrix"></span>
## 予測と実際を、二つの軸で照合します

分類の結果は、モデルが何と予測したかと、後から確認した実際の状態を分けて整理します。不良品検査なら、実際に不良で不良と予測したものは発見、実際に不良なのに良品と予測したものは見逃しです。反対に、実際は良品なのに不良と予測すれば誤警報になります。

この四つをまとめた表は混同行列と呼ばれます。表の向きは資料によって異なるため、行が予測か実際かを先に確認します。「陽性」「陰性」という言葉を使う場合も、何を陽性と定義したかが必要です。ここでは不良と予測する側を、検査で拾い上げる側とします。

<figure id="ip-model-evaluation-inspection-record" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>架空の検査記録：合計1000件</strong></p><div class="table-scroll" role="region" tabindex="0" aria-label="実際の状態と予測の対応"><table><caption>予測と実際を二つの軸で照合する</caption><thead><tr><th scope="col">予測</th><th scope="col">実際に不良</th><th scope="col">実際は良品</th></tr></thead><tbody><tr><th scope="row">不良と予測</th><td><mark>18件：発見</mark></td><td>18件：誤警報</td></tr><tr><th scope="row">良品と予測</th><td><mark>2件：見逃し</mark></td><td>962件：正しい除外</td></tr></tbody></table></div><p>行はモデルの予測、列は後で確認した実際の状態です。両軸を逆に読み替えないようにします。</p></div><figcaption>独自に作成した架空の検査記録です。四つの件数を合計すると1,000件、実際の不良列は20件、良品列は980件になります。</figcaption></figure>

### 応用例：正解率98%でも、役割は大きく違います

1,000件中、実際の不良が20件、良品が980件だったとします。すべて良品と予測する方法でも、良品980件は当たるので正解率は98%です。しかし不良は一つも見つかりません。不良が少ない集団では、多数派を答えるだけで全体の正解率が高くなることがあります。

上の表の方法Aは、不良を18件発見し、2件見逃しています。良品の誤警報は18件、正しく除外した良品は962件です。正解は18＋962＝980件で正解率98%となり、すべて良品と答えた方法と同じ数字です。それでも不良を見つける働きは大きく違います。全体の割合だけでは、どの対象を誤っているかが隠れるためです。

方法Aが不良と予測した対象は18＋18＝36件で、そのうち実際に不良だったのは18件でした。適合率は18÷36＝50%です。一方、実際の不良20件のうち18件を発見したので、再現率は18÷20＝90%になります。分子は同じ18件でも、前者は「確認対象の中で当たった割合」、後者は「発見すべき対象の中で拾えた割合」を見ています。

<section class="ip-visual-lab" data-ip-lab id="ip-model-evaluation-visual-lab"><h3>同じ1,000件で、見逃しと誤警報を見比べる</h3><p>実際の不良は20件、良品は980件と確認済みです。正解率だけで検査方法を選ぶと何が隠れるか、予測方法を切り替えて確かめます。費用や採用基準はこの表だけで決まりません。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-model-evaluation-case-0"><input id="ip-model-evaluation-case-0" type="radio" name="ip-model-evaluation-case" value="0" data-ip-lab-choice checked>すべて良品と予測</label><label for="ip-model-evaluation-case-1"><input id="ip-model-evaluation-case-1" type="radio" name="ip-model-evaluation-case" value="1" data-ip-lab-choice >方法A：見逃しを少なくする</label><label for="ip-model-evaluation-case-2"><input id="ip-model-evaluation-case-2" type="radio" name="ip-model-evaluation-case" value="2" data-ip-lab-choice >方法B：確認件数を減らす</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="良品980件を正しく分類するので、正解率は98%です。しかし不良20件はすべて見逃し、不良を見つける目的を果たしていません。正解率が高いだけで検査に役立つとは限りません。" ><figure id="ip-model-evaluation-state-0" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>架空の検査記録：合計1000件</strong></p><div class="table-scroll" role="region" tabindex="0" aria-label="実際の状態と予測の対応"><table><caption>予測と実際を二つの軸で照合する</caption><thead><tr><th scope="col">予測</th><th scope="col">実際に不良</th><th scope="col">実際は良品</th></tr></thead><tbody><tr><th scope="row">不良と予測</th><td><mark>0件：発見</mark></td><td>0件：誤警報</td></tr><tr><th scope="row">良品と予測</th><td><mark>20件：見逃し</mark></td><td>980件：正しい除外</td></tr></tbody></table></div><p>行はモデルの予測、列は後で確認した実際の状態です。両軸を逆に読み替えないようにします。</p></div><figcaption>すべて良品と予測</figcaption></figure><p>良品980件を正しく分類するので、正解率は98%です。しかし不良20件はすべて見逃し、不良を見つける目的を果たしていません。正解率が高いだけで検査に役立つとは限りません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="正解率は(18＋962)÷1,000＝98%で、全件良品と同じです。それでも20件中18件の不良を発見しています。見逃しは2件、追加確認が必要な誤警報は18件で、目的に関わる成績は大きく違います。" hidden><figure id="ip-model-evaluation-state-1" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>架空の検査記録：合計1000件</strong></p><div class="table-scroll" role="region" tabindex="0" aria-label="実際の状態と予測の対応"><table><caption>予測と実際を二つの軸で照合する</caption><thead><tr><th scope="col">予測</th><th scope="col">実際に不良</th><th scope="col">実際は良品</th></tr></thead><tbody><tr><th scope="row">不良と予測</th><td><mark>18件：発見</mark></td><td>18件：誤警報</td></tr><tr><th scope="row">良品と予測</th><td><mark>2件：見逃し</mark></td><td>962件：正しい除外</td></tr></tbody></table></div><p>行はモデルの予測、列は後で確認した実際の状態です。両軸を逆に読み替えないようにします。</p></div><figcaption>方法A：見逃しを少なくする</figcaption></figure><p>正解率は(18＋962)÷1,000＝98%で、全件良品と同じです。それでも20件中18件の不良を発見しています。見逃しは2件、追加確認が必要な誤警報は18件で、目的に関わる成績は大きく違います。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="正解率は(12＋974)÷1,000＝98.6%です。方法Aより高いものの、不良の見逃しは8件へ増えています。誤警報は6件へ減るので、どちらが望ましいかは見逃しの影響と確認の負担を合わせて判断します。" hidden><figure id="ip-model-evaluation-state-2" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>架空の検査記録：合計1000件</strong></p><div class="table-scroll" role="region" tabindex="0" aria-label="実際の状態と予測の対応"><table><caption>予測と実際を二つの軸で照合する</caption><thead><tr><th scope="col">予測</th><th scope="col">実際に不良</th><th scope="col">実際は良品</th></tr></thead><tbody><tr><th scope="row">不良と予測</th><td><mark>12件：発見</mark></td><td>6件：誤警報</td></tr><tr><th scope="row">良品と予測</th><td><mark>8件：見逃し</mark></td><td>974件：正しい除外</td></tr></tbody></table></div><p>行はモデルの予測、列は後で確認した実際の状態です。両軸を逆に読み替えないようにします。</p></div><figcaption>方法B：確認件数を減らす</figcaption></figure><p>正解率は(12＋974)÷1,000＝98.6%です。方法Aより高いものの、不良の見逃しは8件へ増えています。誤警報は6件へ減るので、どちらが望ましいかは見逃しの影響と確認の負担を合わせて判断します。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>条件ごとの図の読み方と答え</summary><dl><dt>すべて良品と予測</dt><dd>良品980件を正しく分類するので、正解率は98%です。しかし不良20件はすべて見逃し、不良を見つける目的を果たしていません。正解率が高いだけで検査に役立つとは限りません。</dd><dt>方法A：見逃しを少なくする</dt><dd>正解率は(18＋962)÷1,000＝98%で、全件良品と同じです。それでも20件中18件の不良を発見しています。見逃しは2件、追加確認が必要な誤警報は18件で、目的に関わる成績は大きく違います。</dd><dt>方法B：確認件数を減らす</dt><dd>正解率は(12＋974)÷1,000＝98.6%です。方法Aより高いものの、不良の見逃しは8件へ増えています。誤警報は6件へ減るので、どちらが望ましいかは見逃しの影響と確認の負担を合わせて判断します。</dd></dl></details><p class="ip-lab-note">図の操作は理解のための練習で、学習記録の得点には含みません。</p></section>

方法Bの適合率は12÷(12＋6)で約66.7%、再現率は12÷20＝60%です。Aより確認対象の当たりはよい反面、不良の見逃しが増えます。見逃しの影響が重い用途と、確認に大きな費用が掛かる用途では、判断に必要な情報が違います。どちらか一つの指標だけで、あらゆる用途に優れた方法を決めることはできません。

## 運用先の集団と時間の変化も確かめます

評価用データが特定の時期、場所、利用者だけに偏っていれば、その成績を別の集団へそのまま当てはめることはできません。例えば明るい作業場の画像だけで評価した検査を、照明条件の違う現場へ導入すると、見え方が変わります。同じ装置でも経年変化があれば、学習時の関係が続くとは限りません。

導入後は、入力の分布や誤り方、現場の負担を継続して観察します。精度が下がったからといって直ちに再学習だけを行うのではなく、データの取得方法やラベルの付け方、業務ルールが変わっていないかも確認します。AIが出した答えを人がどの場面で確認し、誤った場合にどう戻すかまで決めておくと、評価と運用をつなげられます。

生成AIでは、分類の正解率だけで品質を測れない課題もあります。回答の根拠を原資料で照合し、事実と推測の区別、個人情報や権利、指示への適合など、目的に合う確認項目が必要です。自然な文章で答えたこと自体は、内容が正しい証拠にはなりません。

## 自力で評価の根拠を点検する

1. 実際に不良30件、良品170件の評価で、不良の発見24件、見逃し6件、誤警報16件、正しい除外154件でした。正解率、適合率、再現率をそれぞれ求めてください。
2. 来月の売上を予測するモデルに、「来月の売上確定後に決まる確定値」を入力し、非常に高い成績を得ました。何を点検する必要がありますか。
3. 冬のデータだけで学習と評価を行ったモデルを夏へ導入します。「評価用データを分離したから問題ない」という判断には、どんな不足がありますか。

<details><summary>解答と根拠を読む</summary><p>1は正解率が(24＋154)÷200＝89%、適合率が24÷(24＋16)＝60%、再現率が24÷30＝80%です。四件数を合計して200、実際の不良列が30に戻るかを先に確認できます。</p><p>2は予測時点でその確定値を使えるかを点検します。売上を予測したい時点では存在しない情報ならリーケージであり、高い評価を運用時の成績とみなせません。</p><p>3は季節によって入力や関係が変わる可能性が残っています。分離は必要な対策の一つですが、運用先を代表するデータや時間の違いへの検証まで自動的に保証しません。</p></details>

## 評価の数字と、その数字が表す対象をセットで読みます

何のために使うモデルか、予測時点で何を知っているか、どんな新しい対象へ使うかを先に整理します。そのうえで、学習・評価の分離と、誤りの内訳を確認してください。割合を計算したら分母を言葉で説明することで、「高い正解率」だけでは見えない用途上の違いを読み取れます。

## 出典と適用範囲

[IPA「ITパスポート試験 シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の項目34・35を参照しました。確認日：2026年11月28日。図と例題は独自に作成した学習用のものです。
