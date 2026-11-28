---
{
  "stableId": "ip-database",
  "qualification": "it-passport",
  "title": "データベースの設計と正規化",
  "description": "主キーと外部キーの役割を説明する。重複による更新の不整合を防ぐ。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 60,
  "minutes": 73,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 21,
  "syllabus": [
    54,
    55
  ],
  "objectives": [
    "主キーと外部キーの役割を説明する",
    "重複による更新の不整合を防ぐ"
  ],
  "prerequisite": "表の行と列の意味を本章で学びます。データベースの利用経験は不要です。",
  "keywords": [
    "主キー",
    "外部キー",
    "正規化",
    "インデックス"
  ],
  "glossary": [
    {
      "term": "主キー",
      "definition": "表の各行を一意に識別し、重複やNULLを許さない属性またはその組合せ。"
    },
    {
      "term": "外部キー",
      "definition": "他の表等のキーとの参照関係を表す属性またはその組合せ。"
    },
    {
      "term": "正規化",
      "definition": "データの依存関係を整理し、重複や更新異常を抑える設計の手法。"
    },
    {
      "term": "インデックス",
      "definition": "検索などを効率化するために用意する索引構造。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "primary-key",
      "term": "主キー"
    },
    {
      "id": "foreign-key",
      "term": "外部キー"
    },
    {
      "id": "normalization",
      "term": "正規化"
    },
    {
      "id": "index",
      "term": "インデックス"
    },
    {
      "id": "dbms",
      "term": "DBMS",
      "definition": "データベース管理システム（Database Management System）です。データの定義、検索、更新、アクセス制御などを担います。"
    },
    {
      "id": "referential-integrity",
      "term": "参照整合性",
      "definition": "表同士の参照が矛盾しないことです。例えば注文表の顧客IDが、実在する顧客表の行を指すようにします。"
    }
  ]
}
---

## データを共有して管理する

複数の利用者が同じ情報を使うときは、情報を探せる形へ整理し、変更結果を一貫して管理する必要があります。目的に沿って整理したデータの集まりがデータベースです。表の構造を定め、検索、更新、同時利用の制御などを行うソフトウェアが<a class="lesson-term" data-lesson-term href="#lesson-term-dbms">DBMS</a>です。

関係データベースでは、同じ種類の対象を表へまとめます。一行は一件の記録でレコードとも呼び、列は項目や属性です。顧客表なら、一行が一人の顧客、顧客番号や氏名が列に当たります。一行が何かを決めてから、重複しない識別情報や表同士の関連を考えます。NoSQLには文書型、キー・バリュー型などがあり、データと整合性の要件で選びます。

## 識別と関連を決める

<a class="lesson-term" data-lesson-term href="#lesson-term-primary-key">主キー</a>は各行を一意に識別し、NULLや重複を許しません。複数列を組み合わせる主キーもあります。<a class="lesson-term" data-lesson-term href="#lesson-term-foreign-key">外部キー</a>は他の表等との参照関係を表し、<a class="lesson-term" data-lesson-term href="#lesson-term-referential-integrity">参照整合性</a>を保つのに使います。ER図は実体と関連を示し、1対多や多対多を整理します。多対多では中間の表を使う設計などを考えます。

## 例：顧客と注文を分ける

| 表       | 主な列                                       |
| -------- | -------------------------------------------- |
| 顧客     | 顧客ID（主キー）、氏名、住所                 |
| 注文     | 注文ID（主キー）、顧客ID（外部キー）、注文日 |
| 注文明細 | 注文ID・行番号（組合せ主キー）、商品ID、数量 |

注文ごとに住所を無条件で重複保存すると、同じ顧客の住所変更が一部だけ反映される更新異常が起こり得ます。ただし注文時点の届け先を履歴として保存するなら別の意味です。属性の意味と時点を決めることが先です。

## 正規化と検索

現行シラバスでは正規化の必要性を学び、形式的な手順の詳細は問わないとしています。以下の正規形の名称は理解を助ける補足です。第1正規形では繰返し項目等を整理し、以後はキーへの依存関係を考えて表を分けます。第2正規形では部分関数従属、第3正規形では推移的な依存に着目します。<a class="lesson-term" data-lesson-term href="#lesson-term-normalization">正規化</a>は重複や更新異常の低減を目指しますが、表を分けるだけでは十分ではありません。<a class="lesson-term" data-lesson-term href="#lesson-term-index">インデックス</a>は検索を助ける一方、記憶領域や更新処理の負担もあります。


<span id="ip-database-upgrade-teaching"></span>

## 一意にしたいものを、表ごとの役割から判断する

キーは、値が数字か文字かではなく、どの行を識別するかによって決まります。顧客表で顧客IDを主キーにするなら、同じIDを別の顧客へ付けることはできません。一方、そのIDを注文表に置く目的は、注文した顧客を示すことです。同じ顧客が二度注文できる業務では、注文表に同じ顧客IDが二度現れても矛盾しません。

基本例として顧客C01が注文O10とO11を出したとき、顧客表はC01の一行、注文表はO10とO11の二行です。注文の主キーを顧客IDにすると、二回目の注文を保存できなくなります。行が顧客一人を表すのか、注文一件を表すのかを先に決める必要があります。

次に、一つの注文に同じ商品を別の発送日で二行載せる要件を加えます。注文IDと商品IDの組は重なることがあるので、これだけで明細を特定する設計は使えません。注文内で重ならない明細番号を加えるか、独立した明細IDを使います。候補の列が一意になるかは、たまたま現在の数行で重ならないだけでなく、業務が許す将来の記録まで考えて判定します。

参照先のない注文も別の問題です。顧客C99が未登録のまま注文からC99を参照すると、どの顧客かを確定できません。参照整合性の制約はこの種の矛盾を抑えます。ただし未登録顧客を業務として扱うなら、一時的な受付の設計などを別に決め、単に制約を外して放置する方法と区別します。

データを分ける目的と更新の不整合は、次の[データ整理の章](../ip-normalization/)で、変更前後の記録を追って学びます。

<figure id="ip-database-key-specimen" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-database-key-specimen-caption"><table><caption id="ip-database-key-specimen-caption">顧客と注文の二つの台帳</caption><thead><tr><th scope="col">台帳</th><th scope="col">行の識別</th><th scope="col">参照する値</th></tr></thead><tbody><tr><td>顧客</td><td>C01＝青葉、C02＝若葉</td><td>顧客IDは重複させない</td></tr><tr><td>注文</td><td>O10、O11、O12</td><td>O10とO11が同じC01を参照してよい</td></tr></tbody></table></div><figcaption>顧客IDは顧客表では主キー、注文表では参照に使う外部キーです。同じ文字列でも表で役割が異なります。</figcaption></figure>

<section class="ip-visual-lab" data-ip-lab id="ip-database-visual-lab"><h3>どの重複が問題なのかを台帳で確かめる</h3><p>同じ値が二回現れることだけでは、正しいか誤りかは決まりません。表と列の役割を条件として読みます。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-database-case">比べる条件</label><select id="ip-database-case" data-ip-lab-choice><option value="0">顧客表のID重複</option><option value="1">注文表の参照重複</option><option value="2">存在しない顧客を参照</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="顧客表の主キーが重複すると、C01だけで一人を特定できません。入力の拒否や識別子の再検討が必要です。"><figure id="ip-database-key-state-0" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-database-key-state-0-caption"><table><caption id="ip-database-key-state-0-caption">顧客表のID重複</caption><thead><tr><th scope="col">識別値</th><th scope="col">値</th></tr></thead><tbody><tr><td>C01</td><td>青葉</td></tr><tr><td>C01</td><td>若葉</td></tr></tbody></table></div><figcaption>顧客表の主キーが重複すると、C01だけで一人を特定できません。入力の拒否や識別子の再検討が必要です。</figcaption></figure><p>顧客表の主キーが重複すると、C01だけで一人を特定できません。入力の拒否や識別子の再検討が必要です。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="別の注文が同じ顧客を指すのは、一人が複数注文できる規則に合っています。注文IDの一意性と分けて考えます。" hidden><figure id="ip-database-key-state-1" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-database-key-state-1-caption"><table><caption id="ip-database-key-state-1-caption">注文表の参照重複</caption><thead><tr><th scope="col">識別値</th><th scope="col">値</th></tr></thead><tbody><tr><td>O10</td><td>C01</td></tr><tr><td>O11</td><td>C01</td></tr></tbody></table></div><figcaption>別の注文が同じ顧客を指すのは、一人が複数注文できる規則に合っています。注文IDの一意性と分けて考えます。</figcaption></figure><p>別の注文が同じ顧客を指すのは、一人が複数注文できる規則に合っています。注文IDの一意性と分けて考えます。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="顧客表にC99が存在しないという条件なら、参照先がありません。外部キー制約を用いる設計では、この不整合を防ぎます。" hidden><figure id="ip-database-key-state-2" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-database-key-state-2-caption"><table><caption id="ip-database-key-state-2-caption">存在しない顧客を参照</caption><thead><tr><th scope="col">識別値</th><th scope="col">値</th></tr></thead><tbody><tr><td>O10</td><td>C01</td></tr><tr><td>O11</td><td>C99</td></tr></tbody></table></div><figcaption>顧客表にC99が存在しないという条件なら、参照先がありません。外部キー制約を用いる設計では、この不整合を防ぎます。</figcaption></figure><p>顧客表にC99が存在しないという条件なら、参照先がありません。外部キー制約を用いる設計では、この不整合を防ぎます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>顧客表のID重複</dt><dd>顧客表の主キーが重複すると、C01だけで一人を特定できません。入力の拒否や識別子の再検討が必要です。</dd><dt>注文表の参照重複</dt><dd>別の注文が同じ顧客を指すのは、一人が複数注文できる規則に合っています。注文IDの一意性と分けて考えます。</dd><dt>存在しない顧客を参照</dt><dd>顧客表にC99が存在しないという条件なら、参照先がありません。外部キー制約を用いる設計では、この不整合を防ぎます。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<figure id="ip-database-relation-count" data-ip-visual-type="relationship"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="線は同じ顧客C01を参照する三つの注文です。主キーの一意性を外部キーにも誤って要求すると、この関係を保存できません。" style="max-width:100%;height:auto;color:var(--ink)"><text x="64" y="32" font-size="20" text-anchor="middle" fill="currentColor">顧客C01</text><circle cx="64" cy="72" r="22" fill="var(--mint)" stroke="currentColor"/><path d="M41 125q23 -50 46 0z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="197" y="30" width="126" height="47" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="260" y="60" font-size="18" text-anchor="middle" fill="currentColor">注文O10</text><path d="M88 78L195 54" fill="none" stroke="currentColor" stroke-width="2"/><rect x="197" y="94" width="126" height="47" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="260" y="124" font-size="18" text-anchor="middle" fill="currentColor">注文O11</text><path d="M88 78L195 118" fill="none" stroke="currentColor" stroke-width="2"/><rect x="197" y="158" width="126" height="47" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="260" y="188" font-size="18" text-anchor="middle" fill="currentColor">注文O12</text><path d="M88 78L195 182" fill="none" stroke="currentColor" stroke-width="2"/><text x="180" y="237" font-size="20" text-anchor="middle" fill="currentColor">一人の顧客に複数の注文</text></svg><figcaption>線は同じ顧客C01を参照する三つの注文です。主キーの一意性を外部キーにも誤って要求すると、この関係を保存できません。</figcaption></figure>


## まとめ

データが何を表すか、何で識別するか、どの情報に依存するかを順に確認します。

## 注文データから、何を一度だけ保存するか考える

注文の行ごとに顧客名と住所を繰り返すと、引越しのとき一部だけ更新されることがあります。顧客表に顧客IDと現在の住所を保存し、注文表から顧客IDで参照すれば、同じ現在住所を重複して管理せずに済みます。ただし過去の発送先を証跡として残したいなら、注文時の住所は「その注文の情報」として持つ理由があります。何が同じ事実かを考えて分けます。

主キーは行を一意に識別します。名前が同じ顧客がいるなら、顧客名を一意なキーとみなせません。外部キーは他の表の行を参照するために使います。一人が複数注文するなら、注文表の顧客IDは複数行に現れ得ます。顧客表では一意、注文表では重複してよい、という違いです。

注文に複数商品を持たせるなら注文と商品を明細表で結びます。明細番号を注文ごとに付けるなら、注文IDと明細番号を組にして行を識別する方法があります。どの属性がどの対象の事実かを決め、登録・更新・削除のとき何が壊れないかを検討します。

<figure id="ip-database-figure-1"><svg viewBox="0 0 422 74" width="422" height="74" style="max-width:100%;height:auto" role="img" aria-label="顧客と注文をIDで結ぶ, 顧客表, 顧客ID C07, 注文表, 注文ID O21, 参照, 顧客ID C07"><g fill="currentColor" text-anchor="middle" font-size="13"><rect x="4" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="68" y="32">顧客表</text><text x="68" y="51">顧客ID C07</text><rect x="147" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="211" y="32">注文表</text><text x="211" y="51">注文ID O21</text><rect x="290" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="354" y="32">参照</text><text x="354" y="51">顧客ID C07</text></g><path d="M134 37h11m-4-4 4 4-4 4m136-4h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>注文表の顧客IDが顧客表の行を参照します。注文IDは注文自体を識別します。</figcaption></figure>

<details><summary>注文表の顧客IDが重複したら、必ず設計ミス？</summary><p>一人が何度も注文する設計なら重複して構いません。顧客表で一意であることと区別します。</p></details>

<span id="ip-database-source-reasoning"></span>

## 注文の番号だけでは、明細の一行を特定できない理由

一つの注文に複数の商品が入る場合、注文全体と注文の明細では一行の意味が違います。注文番号は注文を特定できますが、明細表では同じ番号が繰り返されます。

| 注文番号 | 明細番号 | 商品コード | 数量 |
| --- | ---: | --- | ---: |
| R21 | 1 | P04 | 2 |
| R21 | 2 | P08 | 1 |
| R22 | 1 | P04 | 3 |

R21に二行あるので、注文番号だけは明細表の主キーにできません。明細番号1も二つの注文で重なります。この設計では、注文番号と明細番号の組が一行を識別します。同じ商品を別々の条件で注文できるなら、注文番号と商品コードの組も必ず一意とは限りません。

商品名は商品表へ置き、明細に商品コードを持たせれば、商品名の訂正は商品表で行えます。ただし販売時の単価を履歴として残す要件があれば、その値は明細に保存します。現在の商品表の単価を過去の注文へそのまま結合すると、昔の金額まで変わるためです。

**明細を追加する。** R21の3行目にP04を特別単価で載せました。主キー設計は使えますか。単価はどこへ記録しますか。

<details><summary>解答と一行の意味を読む</summary>
<p>明細番号3を付ければ、R21と3の組で識別できます。販売単価はその明細に保存します。商品コードが同じでも、明細番号と販売条件が違う行を持てます。</p>
</details>

## 注文の行が何を一意に表すか決める

注文番号O17で2種類の商品を買うとします。明細表に注文番号O17が2行出るので、注文番号だけでは明細を特定できません。1注文内で一意な明細番号を付ければ、（注文番号、明細番号）の組で1行を特定できます。明細番号1は別の注文にも出せます。どの列の組が一意かは、表名だけでなく1行が表す事実から決まります。

注文表には注文番号・顧客番号・注文日を置き、明細表には注文番号・明細番号・商品番号・数量を置きます。顧客名を全明細に繰り返すと、改名時に更新漏れが起こります。顧客表に顧客番号と現行の顧客名をまとめ、注文から顧客番号で参照します。ただし法的・業務的に注文時の宛名を保存する要件があるなら、現行顧客名とは違う事実として注文時の宛名を保存します。正規化の目的は同じ事実の不整合を減らすことで、過去と現在を同じ値にすることではありません。

<figure id="ip-database-figure-2"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="明細：(注文番号, 明細番号)、注文番号で注文表を参照、注文表：注文番号 → 顧客番号、顧客番号で顧客表の1行を参照"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">明細：(注文番号, 明細番号)</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">注文番号で注文表を参照</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">注文表：注文番号 → 顧客番号</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">顧客番号で顧客表の1行を参照</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>明細から顧客情報までの道を追うと、どの番号が一意で、どの番号が参照に使われるか分かります。</figcaption></figure>

## 対応関係を保存する表を決める

1人が複数の講座に申し込み、1講座には複数の人が参加できます。受講者表に講座を横に並べると、増えるたびに欄を足すことになります。受講者表、講座表に加え、参加を表す申込表に受講者IDと講座IDを置けば、参加が増えるたびに行を追加できます。両IDの組を一意にする設計なら、同じ人が同じ講座に二重申込することも防げます。再受講が可能なら、開催回IDなどをキーの検討に加えます。

<span id="textbook-database"></span>

## 一行が何を表すかを決め、変更しても壊れない表を作る

講座の受講記録には、受講者、講座、申込日、料金があります。最初に「誰がどの講座に申し込んだ一件」という一行の意味を決めます。氏名や講座名をすべての行へ複製すると、変更時に古い情報が残ることがあります。

<figure id="ip-database-figure-3"><svg viewBox="0 0 344 168" width="344" height="168" style="max-width:100%;height:auto" role="img" aria-label="受講者表の受講者IDと講座表の講座IDを、申込表の二つの外部キーが参照する図。"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="8" width="120" height="44" rx="5"/><rect x="219" y="8" width="120" height="44" rx="5"/><rect x="88" y="92" width="168" height="67" rx="5"/><path d="M124 92L66 54m3 9-3-9 9 1M220 92l57-38m-9 1 9-1-3 9"/></g><g fill="currentColor" text-anchor="middle" font-size="14"><text x="65" y="27">受講者表</text><text x="65" y="44">受講者ID</text><text x="278" y="27">講座表</text><text x="278" y="44">講座ID</text><text x="172" y="114">申込表</text><text x="172" y="133">受講者ID・講座ID</text><text x="172" y="151">申込日・申込時料金</text></g></svg><figcaption>申込表は受講者と講座のIDを参照します。名前や最新の定価を申込の行ごとに複製しません。</figcaption></figure>

<span id="database-textbook-skill-1"></span>

### 一意になる値と、対応を示す値を区別する

受講者IDは受講者表の各人を一意に識別します。氏名は同姓同名で重なるので、一人を区別する鍵としては適しません。申込表の受講者IDは受講者表を参照する外部キーであり、同じ人が複数講座に申し込めば何行にも現れます。一人が同一講座へ一度だけ申し込む規則なら、受講者IDと講座IDの組が申込表の主キーになります。再申込を許すなら申込IDなど別の識別方法を考えます。

<span id="database-textbook-skill-2"></span>

### 更新で一部だけ古くなる理由を追う

講座名をすべての申込行に保存すると、講座名を訂正するときに複数行を更新しなければなりません。更新漏れを減らすため、講座名を講座表に置き、IDで参照します。一方、申込時に合意した料金は過去の取引の記録です。講座表の現在価格を参照するだけにすると、価格改定後に過去の支払額まで変わって見えます。現在の定価と申込時料金は意味が異なるので、申込時料金は取引側で保持します。

<span id="database-textbook-skill-3"></span>

### 多対多の対応を一つの欄へ押し込まない

一人が複数講座に申し込み、一講座にも複数の人が申し込める関係は多対多です。受講者の欄へ「講座A、講座B」のようにまとめると、一講座だけを抽出したり存在する講座IDかを確認したりしにくくなります。対応一つを一行にした申込表を置くと、講座ごとの人数や各人の講座を同じデータから求められます。

<span id="database-textbook-skill-4"></span>

### 表を結合する前に行数の変化を予想する

講座Aに3件、Bに1件、Cに0件申し込まれています。講座と申込を内部結合すると、申込と対応する4行が得られ、Cは現れません。Cも一覧に残して申込なしと分かるようにするなら講座を左側にした外部結合を選びます。結合の結果は「講座が何件あるか」ではなく、一致する組が何件あるかで増えることがあります。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　講師一人が複数講座を担当し、講座一つに複数の講師が付きます。氏名が変わる可能性もあります。どんな表を使いますか。

講師表、講座表、担当表を用意します。担当表には講師IDと講座IDの組を置き、氏名は講師表で管理します。講師名を担当行ごとに更新する必要がなくなります。

</details>

**復習の目安**　主キー・外部キーを一行の意味から選び、多対多、変更履歴、結合で何が起きるか説明できます。

<section class="guided-lesson" id="guided-ip-database" aria-labelledby="ip-database-guided-title">
<h3 id="ip-database-guided-title">途中で確認　行を一つに特定する組</h3>
<p id="ip-database-guided-prompt">在庫表には一つの商品が複数の倉庫に載ります。一つの倉庫にも複数の商品があり、倉庫内では同じ商品を1行にまとめます。在庫の1行を特定するキーはどれですか。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="その値だけを使って、別の行が同じ値にならないかを考えてください。" aria-labelledby="ip-database-guided-title" aria-describedby="ip-database-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-database-guided-answer" value="choice-2"> 倉庫番号だけ</label>
<label><input type="radio" name="ip-database-guided-answer" value="correct"> 商品番号と倉庫番号の組</label>
<label><input type="radio" name="ip-database-guided-answer" value="choice-1"> 商品番号だけ</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>商品番号だけでは別倉庫の行が重なり、倉庫番号だけでは別商品の行が重なります。倉庫内では同じ商品が1行なので、両方の組で1行を特定できます。</p>
</details>
</section>
