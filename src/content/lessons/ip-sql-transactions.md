---
{
  "stableId": "ip-sql-transactions",
  "qualification": "it-passport",
  "title": "SQLとトランザクション",
  "description": "検索・集計の基本を読む。同時更新と復旧の必要性を説明する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 62,
  "minutes": 83,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 21,
  "syllabus": [
    56,
    57
  ],
  "objectives": [
    "検索・集計の基本を読む",
    "同時更新と復旧の必要性を説明する"
  ],
  "prerequisite": "データベースの行・列・主キーと外部キーを学習済みであること。",
  "keywords": [
    "トランザクション",
    "COMMIT",
    "ROLLBACK",
    "デッドロック"
  ],
  "glossary": [
    {
      "term": "トランザクション",
      "definition": "一体として成功または取消し等を扱う一連の処理単位。"
    },
    {
      "term": "COMMIT",
      "definition": "トランザクションの更新結果を確定する操作。"
    },
    {
      "term": "ROLLBACK",
      "definition": "トランザクションの更新を取り消す操作。"
    },
    {
      "term": "デッドロック",
      "definition": "複数の処理が互いの資源の解放を待ち、進まなくなる状態。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "transaction",
      "term": "トランザクション"
    },
    {
      "id": "commit",
      "term": "COMMIT"
    },
    {
      "id": "rollback",
      "term": "ROLLBACK"
    },
    {
      "id": "deadlock",
      "term": "デッドロック"
    },
    {
      "id": "acid",
      "term": "ACID",
      "definition": "トランザクションを扱う際の四つの性質です。原子性・一貫性・独立性・永続性の英語表記の頭文字を取っています。"
    },
    {
      "id": "projection",
      "term": "射影",
      "definition": "関係データベースの表から必要な列を取り出す操作です。条件に合う行を取り出す選択と区別します。"
    }
  ]
}
---

## 必要なデータを取り出す

表に保存した情報から、必要な行や列を指定して取り出すためにSQLを使います。SELECTは結果へ出す列、FROMは使う表、WHEREは残す行の条件です。表示順が必要ならORDER BYで明示します。指定していない結果の行順へ依存しないようにします。

行を絞る操作が選択、列を絞る操作が<a class="lesson-term" data-lesson-term href="#lesson-term-projection">射影</a>、関連する値で表同士を組み合わせる操作が結合です。店舗など同じ項目でまとめて合計するにはGROUP BY、集計後の値への条件にはHAVINGを使います。どの段階の何を絞るかを分けると、式から結果の表を作れます。

## 例：在庫数を合計する

商品表に区分と在庫数があれば、区分ごとにGROUP BYしSUMで集計できます。WHEREで在庫数が0より大きい行を先に選ぶことと、HAVINGで合計が一定以上の区分を選ぶことは対象が違います。JOINでは関連付ける条件を明示し、意図しない全組合せに注意します。INSERT、UPDATE、DELETEはデータの追加・変更・削除に使います。

## ひとまとまりの処理

<a class="lesson-term" data-lesson-term href="#lesson-term-transaction">トランザクション</a>は一体として扱う処理単位です。原子性は全部成功か全部取り消しか、一貫性は整合した状態を保つこと、独立性は同時実行の影響を制御すること、永続性は確定した結果を保持することです。これらを<a class="lesson-term" data-lesson-term href="#lesson-term-acid">ACID</a>と呼びます。<a class="lesson-term" data-lesson-term href="#lesson-term-commit">COMMIT</a>は確定、<a class="lesson-term" data-lesson-term href="#lesson-term-rollback">ROLLBACK</a>は取消しに使います。

## 例：口座間の振替

A口座から1,000円を引き、B口座へ1,000円を加える途中で故障した場合、片方だけの更新を残さないようにします。同時更新にはロック等を使いますが、互いの資源を待つ<a class="lesson-term" data-lesson-term href="#lesson-term-deadlock">デッドロック</a>が起こる場合があります。ログ、バックアップ、復旧の方式も重要です。可用性を高める複製と、誤更新からの復旧を混同しないようにします。


<span id="ip-sql-transactions-upgrade-teaching"></span>

## 表を変える操作は、途中の結果を書いて確かめる

データ操作では、条件を読む対象が何かを先に確定します。行を残す選択、列を取り出す射影、対応する記録を組み合わせる結合は、変えるものが異なります。結果を頭の中だけで一度に作ろうとせず、操作を一つ行うごとにどんな表になったかを確かめると、集計の前後を取り違えにくくなります。

基本例では、顧客表から東京都の顧客だけを選び、氏名と連絡先だけを表示します。東京都という条件は行に、氏名と連絡先という指定は列に対応します。選択で顧客が減ることと、射影で一人について示す項目が減ることを分けて読みます。

集計の例では、確定した売上だけを残してから店舗別に足します。東600円、東500円、西800円なら、店舗別結果は東1100円と西800円です。合計1000円以上という条件を先に各明細へ掛けると、600円も500円も消え、正しい東1100円を作れません。条件をどの段階に掛けるかで答えが変わることが、この問題の中心です。

結合では、行数が必ず元の表と同じになるわけではありません。一人の顧客に注文が三件あれば、顧客と注文を対応させた結果は三行になります。注文のない顧客も残したいなら、一致しない行を残す結合を選ぶ必要があります。金額を足す前に、同じ注文が複数の明細との結合で重複していないかを確認します。

現行シラバスではSQLの文法自体は問わないため、本文中のSQLは操作を具体的に表す補助です。同時更新と障害回復の仕組みは、[トランザクションの章](../ip-transaction-recovery/)で別の学習段階として詳しく扱います。

<figure id="ip-sql-transactions-operation-source" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-sql-transactions-operation-source-caption"><table><caption id="ip-sql-transactions-operation-source-caption">集計前の売上明細</caption><thead><tr><th scope="col">店舗</th><th scope="col">状態</th><th scope="col">金額（円）</th></tr></thead><tbody><tr><td>東</td><td>確定</td><td>600</td></tr><tr><td>東</td><td>確定</td><td>500</td></tr><tr><td>東</td><td>取消</td><td>900</td></tr><tr><td>西</td><td>確定</td><td>800</td></tr></tbody></table></div><figcaption>取消は売上の確定と意味が違うため、合計の前に行の条件を判定します。SQLの文法暗記ではなく、行・列・対応・集計の意味を中心に学びます。</figcaption></figure>

<section class="ip-visual-lab" data-ip-lab id="ip-sql-transactions-visual-lab"><h3>行の条件と合計の条件を順に適用する</h3><p>どの段階の表を見ているかを選択し、行数と金額を追ってください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-sql-transactions-case-0"><input id="ip-sql-transactions-case-0" type="radio" name="ip-sql-transactions-case" value="0" data-ip-lab-choice checked>明細を選ぶ</label><label for="ip-sql-transactions-case-1"><input id="ip-sql-transactions-case-1" type="radio" name="ip-sql-transactions-case" value="1" data-ip-lab-choice>店舗ごとに合計</label><label for="ip-sql-transactions-case-2"><input id="ip-sql-transactions-case-2" type="radio" name="ip-sql-transactions-case" value="2" data-ip-lab-choice>合計1000円以上</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="条件は明細一行ずつに適用します。この段階で金額が1000円以上という条件を付けると、必要な600円と500円まで消えてしまいます。"><figure id="ip-sql-transactions-operation-0" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-sql-transactions-operation-0-caption"><table><caption id="ip-sql-transactions-operation-0-caption">状態が確定の行だけを残す</caption><thead><tr><th scope="col">店舗</th><th scope="col">金額</th></tr></thead><tbody><tr><td>東</td><td>600</td></tr><tr><td>東</td><td>500</td></tr><tr><td>西</td><td>800</td></tr></tbody></table></div><figcaption>元の四行から取消を除くと三行です。</figcaption></figure><p>条件は明細一行ずつに適用します。この段階で金額が1000円以上という条件を付けると、必要な600円と500円まで消えてしまいます。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="対象が一行の金額から店舗別の合計へ変わりました。グループの合計を見る条件は、この結果に適用します。" hidden><figure id="ip-sql-transactions-operation-1" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-sql-transactions-operation-1-caption"><table><caption id="ip-sql-transactions-operation-1-caption">店舗でまとめた中間結果</caption><thead><tr><th scope="col">店舗</th><th scope="col">合計</th></tr></thead><tbody><tr><td>東</td><td>1100</td></tr><tr><td>西</td><td>800</td></tr></tbody></table></div><figcaption>東の二行を足して1100円、西は800円です。</figcaption></figure><p>対象が一行の金額から店舗別の合計へ変わりました。グループの合計を見る条件は、この結果に適用します。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="最終結果は東1100円だけです。元のどの行を残し、何でまとめ、集計後に何を比べたかを順に説明できます。" hidden><figure id="ip-sql-transactions-operation-2" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-sql-transactions-operation-2-caption"><table><caption id="ip-sql-transactions-operation-2-caption">集計後の条件を満たす結果</caption><thead><tr><th scope="col">店舗</th><th scope="col">合計</th></tr></thead><tbody><tr><td>東</td><td>1100</td></tr></tbody></table></div><figcaption>西800円は合計条件を満たしません。</figcaption></figure><p>最終結果は東1100円だけです。元のどの行を残し、何でまとめ、集計後に何を比べたかを順に説明できます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>明細を選ぶ</dt><dd>条件は明細一行ずつに適用します。この段階で金額が1000円以上という条件を付けると、必要な600円と500円まで消えてしまいます。</dd><dt>店舗ごとに合計</dt><dd>対象が一行の金額から店舗別の合計へ変わりました。グループの合計を見る条件は、この結果に適用します。</dd><dt>合計1000円以上</dt><dd>最終結果は東1100円だけです。元のどの行を残し、何でまとめ、集計後に何を比べたかを順に説明できます。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<figure id="ip-sql-transactions-operation-totals" data-ip-visual-type="graph"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="確定した明細を店舗別に合計した結果。取消900円を含めた東2000円とは別の値になります。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M42 16v165h292" fill="none" stroke="currentColor" stroke-width="2"/><text x="34" y="188" font-size="16" text-anchor="end" fill="currentColor">0</text><rect x="65.0" y="56.25" width="85" height="123.75" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="65.0" y="45.25" font-size="18" text-anchor="start" fill="currentColor">1100</text><text x="65.0" y="210" font-size="16" text-anchor="start" fill="currentColor">東</text><rect x="195.0" y="90.0" width="85" height="90.0" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="195.0" y="79.0" font-size="18" text-anchor="start" fill="currentColor">800</text><text x="195.0" y="210" font-size="16" text-anchor="start" fill="currentColor">西</text></svg><figcaption>確定した明細を店舗別に合計した結果。取消900円を含めた東2000円とは別の値になります。</figcaption></figure>


## まとめ

SQLの各句の対象と、更新を一体として扱う理由を説明できるようにします。

## 抽出、集計、更新の境界を追う

店舗Aの数量が2、5、店舗Bの数量が4の明細を考えます。WHEREで数量4以上の行を残すとAの5とBの4です。GROUP BYで店舗別にまとめ、SUMで合計を取るとAが5、Bが4になります。先に元の全行を店舗ごとに足すとAは7になるので、どの段階の条件かを見ます。集約した結果に掛ける条件はHAVINGで表せます。

商品表に商品XとY、販売表にXの記録だけがあるとします。内部結合では対応するXだけが出ます。商品表からの左外部結合ならYも残り、販売側はNULLになります。NULLは0と同じ値ではありません。集計で数えたいのが結果の行数か、販売番号がある行数かで、数える列が変わります。

在庫の移動で倉庫Aを減らしてからBを増やす途中に障害が起きると、片方だけ変われば総量がずれます。両更新を一つのトランザクションとし、成功時にコミット、失敗時にロールバックします。他の処理との見え方や、確定後に結果が残ることも別の性質として考えます。

<details><summary>倉庫Aを減らした時点で確定してよい？</summary><p>移動全体が一つの処理なら、AとBの変更を両方成功させてから確定します。</p></details>

<span id="ip-sql-transactions-source-reasoning"></span>

## 同じ売上表を、行と集計後の条件へ順に通す

集計では、まず材料として残す行を選び、その後でグループの合計を計算します。WHEREは元の行、HAVINGは集計したグループへの条件です。取消を除いた店舗別売上が1,000円以上の店を求めます。

| 店舗 | 状態 | 売上（円） | WHEREで残るか |
| --- | --- | ---: | --- |
| 東 | 確定 | 600 | 残る |
| 東 | 確定 | 500 | 残る |
| 東 | 取消 | 900 | 除く |
| 西 | 確定 | 800 | 残る |

<figure id="ip-sql-transactions-query-stages">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 268" width="360" height="268" style="max-width:100%;height:auto" role="img" aria-labelledby="ip-sql-transactions-query-title ip-sql-transactions-query-description">
<title id="ip-sql-transactions-query-title">行の選択と店舗別集計の順序</title>
<desc id="ip-sql-transactions-query-description">4行から取消を除くと3行。店舗別に足すと東1100円、西800円の2行。合計1000円以上に絞ると東1100円の1行が残る。</desc>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="20" y="10" width="320" height="46" rx="6"/><path d="M180 56V77"/>
<rect x="20" y="77" width="320" height="46" rx="6"/><path d="M180 123V144"/>
<rect x="20" y="144" width="320" height="46" rx="6"/><path d="M180 190V211"/>
<rect x="20" y="211" width="320" height="46" rx="6"/>
</g>
<g fill="currentColor" font-family="sans-serif" font-size="17" text-anchor="middle">
<text x="180" y="39">元の売上記録　4行</text>
<text x="180" y="106">WHERE　取消を除くと3行</text>
<text x="180" y="173">GROUP BY　東1100・西800</text>
<text x="180" y="240">HAVING　東1100だけを残す</text>
</g>
</svg>
<figcaption>処理の対象が一行の値から店舗の合計へ変わります。各段階を終えたときの表を作ってから、次の条件を適用します。</figcaption>
</figure>

<pre><code>SELECT 店舗, SUM(売上) AS 合計
FROM 売上記録
WHERE 状態 = '確定'
GROUP BY 店舗
HAVING SUM(売上) &gt;= 1000</code></pre>

取消900円を除いて集めると東は1,100円、西は800円なので、結果は東だけです。WHEREに売上1,000円以上と書くと、600円と500円の行まで消えてしまいます。集計前に行を消す条件と、グループの合計を比べる条件を区別します。

欠けた値NULLがあるときは件数の意味も確認します。COUNT(*)は残った行の数、COUNT(売上)は売上がNULLでない行の数です。売上未確認の一行を0円と扱うと、分かっている金額と欠けている情報の違いが失われます。

**状態を変える。** 東店の500円が取消へ変わると、結果に出る店舗はありますか。

<details><summary>解答と各段階を読む</summary>
<p>東は600円、西は800円です。どちらも1,000円以上ではないので0行になります。東の取消900円と500円はWHEREで除かれ、HAVINGで足し直されることはありません。</p>
</details>

## 行の絞込みとグループの絞込みを区別する

売上表にA店120円、A店80円、B店90円、B店20円の4行があり、50円以上の取引だけを対象に店別の合計が100円以上の店を求めます。行を先に絞るとA店120、80、B店90が残ります。店別合計はA店200、B店90。合計100円以上に絞るとA店だけです。20円を残したまま集計すると、B店が110円となり誤って結果に含まれます。

```sql
SELECT shop, SUM(amount) AS total
FROM sales
WHERE amount >= 50
GROUP BY shop
HAVING SUM(amount) >= 100;
```

<figure id="ip-sql-transactions-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="WHERE：金額50円以上の行だけ、GROUP BY：店ごとに分ける、SUM：Aは200円、Bは90円、HAVING：100円以上のAだけ残す"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">WHERE：金額50円以上の行だけ</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">GROUP BY：店ごとに分ける</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">SUM：Aは200円、Bは90円</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">HAVING：100円以上のAだけ残す</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>条件の対象が元の行か、集計後のグループかを確認します。</figcaption></figure>

## 一緒に終えるべき処理をひとまとまりにする

残り1席の予約で、空席を1減らしたのに予約者情報の書込みが失敗したとします。そのまま確定すると、誰にも割り当てていないのに満席になります。空席の変更と予約情報の登録を同じトランザクションにし、両方成功したときだけコミットします。途中で失敗すればロールバックします。

同時に2人が残り1席を読み取る場面では、両者がそれぞれ「まだ空きがある」と判断することがあります。トランザクションを開始するだけで、すべての同時処理の競合が解決するとは限りません。更新が競合したときの処理や、データベース側の制約・排他を設計します。バックアップは障害後に復旧するための手段で、実行中の競合を止める機能とは別です。

<span id="textbook-sql-transactions"></span>

## 行、グループ、取引のどれを処理しているかを見る

店舗の売上から、返品を除いた売上合計が多い店舗を抽出します。同じシステムでは在庫を減らして申込みを登録します。前者は集計の順序、後者は変更をまとめる範囲に注意します。

<figure id="ip-sql-transactions-figure-2"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="結合、対応する行を組み合わせる。WHERE、個々の行を先に絞る。GROUP BY、同じ店舗をまとめる。HAVING、合計などで組を絞る"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">結合</text><text x="126" y="29" fill="currentColor" font-size="14">対応する行を組み合わせる</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">WHERE</text><text x="126" y="83" fill="currentColor" font-size="14">個々の行を先に絞る</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">GROUP BY</text><text x="126" y="137" fill="currentColor" font-size="14">同じ店舗をまとめる</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">HAVING</text><text x="126" y="191" fill="currentColor" font-size="14">合計などで組を絞る</text></svg><figcaption>集計前の行条件と、集計後のグループ条件を別に考えます。</figcaption></figure>

<span id="sql-transactions-textbook-skill-1"></span>

### 絞る対象を一段ずつ確かめる

A店に100、200、返品の−70、B店に150と50があるとします。返品の行を `WHERE` に相当する条件で除くと、A店の合計は300、B店は200です。「合計250以上」は各取引を選ぶ条件ではなく、店舗ごとの合計に対する条件なので `HAVING` に相当します。先に取引額250以上で行を絞ると、A店の取引も消えてしまいます。表示順は `ORDER BY` で決め、抽出する条件とは区別します。

<span id="sql-transactions-textbook-skill-2"></span>

### 件数を求めるときに欠けた値を確認する

一つの表に金額100、NULL、0の3行があります。NULLは値が未入力・不明などの状態であり、0という値とは別です。行数を数える `COUNT(*)` は3、値がある金額を数える `COUNT(金額)` は2です。金額平均でNULLを含めない場合、100と0の平均は50。NULLを勝手に0へ変えると集計の意味が変わります。

<span id="sql-transactions-textbook-skill-3"></span>

### 変更をひとまとまりとして扱う

申込を登録し、その人数分の残席を減らすとします。登録した後に残席更新が失敗した場合、登録だけ確定すると申込数と残席が合わなくなります。二つを一つのトランザクションに含め、両方成功したらコミット、途中で失敗したらロールバックします。ACIDでは、このような全体を一つに扱う性質が原子性、他の処理から途中状態を見せない考え方が独立性です。制約を守ることが一貫性、確定後の結果が障害でも保たれることが耐久性です。

<span id="sql-transactions-textbook-skill-4"></span>

### 同時実行時に一件ずつの正しさを考える

残席1を二人が同時に読んでからそれぞれ確定すると、両方が申込済みになるおそれがあります。在庫を確認した処理と減らす処理を適切な条件や排他制御と一体にし、片方だけが確定できるようにします。処理が互いに相手のロック解除を待つとデッドロックとなります。DBMSの検知や再試行手順、データの整合が保たれることを確認します。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　Aに130と返品−20、Bに90と80があります。返品を除き、店ごとの合計150以上を表示する場合、結果を求めてください。

返品の行を除いてAは130、Bは170です。150は店ごとの合計への条件なのでBだけを残します。

</details>

**復習の目安**　絞る段階を分けて結果を予測し、競合や部分失敗が起きても正しい更新条件を説明できます。

<span id="textbook-sql-join-case"></span>

### 集計結果を、小さな表から手で再現する

工房の出荷データから、「東店の完了済み伝票の合計が600円以上か」を確かめます。店舗表にある ID、伝票表にある店舗ID、状態、金額を使います。必要な列だけを出す操作が射影、条件に合う行だけを残す操作が選択です。今回は伝票の店舗IDで店舗表と結合して店名を得ます。

| 伝票 | 店舗ID | 状態 | 金額 |
| --- | --- | --- | ---: |
| 01 | E | 完了 | 350 |
| 02 | E | 取消 | 180 |
| 03 | E | 完了 | 290 |
| 04 | W | 完了 | 610 |

店舗表で E は東、W は西です。東の完了伝票だけを先に残すと、01と03の2件です。店ごとの集計は次の形になります。

```sql
SELECT s.shop_id, s.name, SUM(o.amount) AS total
FROM shop AS s
JOIN orders AS o ON s.shop_id = o.shop_id
WHERE o.status = '完了' AND s.shop_id = 'E'
GROUP BY s.shop_id, s.name
HAVING SUM(o.amount) >= 600;
```

結果は東店、640円です。取消を先に除かずに合計すると820円になります。条件の適用順を確かめるには、各段階に残る行を小さな表に書き出します。

集計と違って更新では確定済みかどうかも大切です。例えば伝票01を取消にした時点で在庫を戻し、伝票と在庫の両方を確定します。途中停止なら変更前に戻し、両方が確定した後の障害なら更新記録などを用いて確定した結果を再現します。バックアップには取得時点の状態しかないので、それ以降の確定分も必要な運用では記録の保存と復元手順を組み合わせます。

<details><summary>別条件で練習する</summary>

**課題**　東店で、完了伝票が240円と330円、取消伝票が700円でした。同じ集計の結果はどうなりますか。

**解答**　取消を除いて570円となり、600円以上という条件を満たしません。東店の結果行は出ません。

</details>

<section class="guided-lesson" id="guided-ip-sql-transactions" aria-labelledby="ip-sql-transactions-guided-title">
<h3 id="ip-sql-transactions-guided-title">途中で確認　更新を分けると残る矛盾</h3>
<p id="ip-sql-transactions-guided-prompt">口座Aから口座Bへ300円移します。Aの減額は成功しましたが、Bの増額は保存できませんでした。送金処理を一つの取引として扱う場合、どんな結果にしますか。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="この取引の目的は、二つの残高の合計を変えずに金額を移すことです。" aria-labelledby="ip-sql-transactions-guided-title" aria-describedby="ip-sql-transactions-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-sql-transactions-guided-answer" value="choice-1"> Aの減額だけを確定し、Bは次の取引で調整する</label>
<label><input type="radio" name="ip-sql-transactions-guided-answer" value="choice-2"> Bの増額を取り消し、Aの減額を保つ</label>
<label><input type="radio" name="ip-sql-transactions-guided-answer" value="correct"> Aの減額を取り消し、どちらの残高も送金前の状態を保つ</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>片方だけが確定すると合計残高が300円減ります。二つの更新を一つにまとめ、途中で失敗したら取り消すことで、送金前の整合した状態を保ちます。</p>
</details>
</section>
