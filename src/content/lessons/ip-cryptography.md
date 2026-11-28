---
{
  "stableId": "ip-cryptography",
  "qualification": "it-passport",
  "title": "暗号・電子署名と証明書",
  "description": "共通鍵と公開鍵を区別する。署名と証明書の役割を説明する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 72,
  "minutes": 73,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 23,
  "syllabus": [
    63
  ],
  "objectives": [
    "共通鍵と公開鍵を区別する",
    "署名と証明書の役割を説明する"
  ],
  "prerequisite": "情報セキュリティの性質と認証の役割を学習済みであること。",
  "keywords": [
    "共通鍵暗号",
    "公開鍵暗号",
    "電子署名",
    "認証局"
  ],
  "glossary": [
    {
      "term": "共通鍵暗号",
      "definition": "暗号化と復号に同じ鍵を使う暗号方式。"
    },
    {
      "term": "公開鍵暗号",
      "definition": "対になる公開鍵と秘密鍵を使う暗号方式。"
    },
    {
      "term": "電子署名",
      "definition": "秘密鍵による署名を公開鍵で検証し、作成者確認や改ざん検出等を支える仕組み。"
    },
    {
      "term": "認証局",
      "definition": "公開鍵と主体の対応等を示す証明書を発行する機関。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "symmetric-key-cryptography",
      "term": "共通鍵暗号"
    },
    {
      "id": "public-key-cryptography",
      "term": "公開鍵暗号"
    },
    {
      "id": "digital-signature",
      "term": "電子署名"
    },
    {
      "id": "certificate-authority",
      "term": "認証局"
    },
    {
      "id": "hash-function",
      "term": "ハッシュ関数",
      "definition": "データから一定の長さの値を計算する関数です。暗号学的なハッシュは、データが変わっていないかを確かめる用途などに使います。"
    },
    {
      "id": "pki",
      "term": "PKI",
      "definition": "公開鍵基盤（Public Key Infrastructure）です。電子証明書の発行や失効の確認などを通じ、公開鍵を信頼して使うための仕組みです。"
    }
  ]
}
---

## 暗号は鍵と目的を分けて考える

暗号化は、読めるデータを、鍵の情報がなければ内容を読み取りにくい形へ変える操作です。元へ戻すことが復号です。<a class="lesson-term" data-lesson-term href="#lesson-term-symmetric-key-cryptography">共通鍵暗号</a>では暗号化と復号に同じ鍵を使うため、双方で安全に共有する必要があります。大量のデータを効率よく処理する用途などに使います。

<a class="lesson-term" data-lesson-term href="#lesson-term-public-key-cryptography">公開鍵暗号</a>は対になる公開鍵と秘密鍵を使います。受信者へ秘密の内容を送る場合、送信者は受信者の公開鍵で暗号化し、受信者が自分の秘密鍵で復号します。公開鍵は他の人へ渡せますが秘密鍵は保管します。誰だけに読ませたいかを先に決めれば、使う鍵の持ち主を判断できます。

## ハッシュは復号するための暗号ではない

<a class="lesson-term" data-lesson-term href="#lesson-term-hash-function">ハッシュ関数</a>は入力から一定長の値を求めます。入力が変わると値も変わる性質等を利用し、改ざん検出などへ使います。原文を復元する仕組みではありません。パスワードの保存では、適切な専用関数やソルト等も必要で、単に速いハッシュを1回使えば十分とは限りません。

## 電子署名と公開鍵の確認

<a class="lesson-term" data-lesson-term href="#lesson-term-digital-signature">電子署名</a>では送信者の秘密鍵を用いた署名を、対応する公開鍵で検証します。送信者の確認や改ざん検出等を支えますが、本文を秘密にする暗号化とは目的が異なります。証明書は公開鍵と主体の対応などを<a class="lesson-term" data-lesson-term href="#lesson-term-certificate-authority">認証局</a>が示す仕組みです。期限、失効、信頼する認証局等も確認します。<a class="lesson-term" data-lesson-term href="#lesson-term-pki">PKI</a>はこのような公開鍵の利用を支える基盤です。

## 例：契約書を安全に送る

相手だけ読めるようにする処理と、誰が作成し途中で変わっていないかを検証する処理を区別します。暗号化に使う公開鍵の持ち主を確認しなければ、攻撃者の鍵で暗号化する危険があります。TLSでは証明書等を使った認証と鍵の共有等を経て通信を保護します。秘密鍵を漏らせば、数学的に強い方式でも安全な運用になりません。


<span id="ip-cryptography-upgrade-teaching"></span>

## 鍵の持ち主を、確認したい性質から選ぶ

暗号化は、適切な鍵を持つ相手が内容を読めるように情報を変換する仕組みです。署名は、内容の改変や署名に使われた鍵との対応を確認するために使います。どちらにも鍵という言葉が出ますが、同じ向きで同じ処理をするわけではありません。何を秘密にし、誰の関与を確認したいかを先に決めます。

基本例として、受信者Bだけに読んでほしい文書を送ります。公開鍵暗号の単純な例ではBの公開鍵で暗号化し、対応するBの秘密鍵で復号します。送信者Aの公開鍵で暗号化すると、Bに読ませるという目的と鍵の持ち主が一致しません。

次は、Aが送った内容が途中で変わっていないかをBが確かめる例です。AはAの秘密鍵で署名を作り、Bは対応するAの公開鍵で検証します。ハッシュ関数は内容から一定長の値を求めるために用いますが、ハッシュ値を一緒に送るだけでは、攻撃者が本文とハッシュ値を両方変える問題を解決できません。誰の鍵で作られた署名かまで確認する必要があります。

応用では、入手した公開鍵が本当に相手のものかを考えます。証明書は公開鍵と対象の情報を結び付けるための資料で、信頼できる発行関係や対象名、有効期間などを検証します。HTTPSの表示は通信の保護に関する手掛かりですが、掲載情報が必ず正しいことや相手の商取引が必ず安全なことまで保証しません。目的ごとに、成立する性質と残る判断を区別します。

<figure id="ip-cryptography-key-envelope" data-ip-visual-type="illustration"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="封筒は内容、錠の記号は暗号化の役割を示す模式図です。暗号の実際の強度を物理的な錠で説明するものではありません。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="35" y="65" width="125" height="85" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M35 65l63 44 62 -44" fill="none" stroke="currentColor" stroke-width="2"/><rect x="238" y="77" width="69" height="62" rx="4" fill="var(--mint)" stroke="currentColor"/><path d="M249 78v-18a23 23 0 0 1 46 0v18" fill="none" stroke="currentColor" stroke-width="2"/><path d="M168 108L232 108l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="98" y="191" font-size="20" text-anchor="middle" fill="currentColor">送る内容</text><text x="273" y="191" font-size="20" text-anchor="middle" fill="currentColor">暗号化</text><text x="180" y="235" font-size="19" text-anchor="middle" fill="currentColor">読む相手と鍵の役割を分ける</text></svg><figcaption>封筒は内容、錠の記号は暗号化の役割を示す模式図です。暗号の実際の強度を物理的な錠で説明するものではありません。</figcaption></figure>

<section class="ip-visual-lab" data-ip-lab id="ip-cryptography-visual-lab"><h3>目的を変え、誰の鍵を使うか確かめる</h3><p>秘密にする相手と、署名を作る相手を分けて読みます。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-cryptography-case-0"><input id="ip-cryptography-case-0" type="radio" name="ip-cryptography-case" value="0" data-ip-lab-choice checked>内容を秘密に送りたい</label><label for="ip-cryptography-case-1"><input id="ip-cryptography-case-1" type="radio" name="ip-cryptography-case" value="1" data-ip-lab-choice>署名を確かめたい</label><label for="ip-cryptography-case-2"><input id="ip-cryptography-case-2" type="radio" name="ip-cryptography-case" value="2" data-ip-lab-choice>公開鍵の相手を確認したい</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="読む相手を受信者に限定したいので、公開鍵暗号の基本例では受信者の公開鍵で暗号化します。実際の通信では共通鍵方式と組み合わせる方式も使われます。"><figure id="ip-cryptography-crypto-0" data-ip-visual-type="relationship"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="公開鍵暗号の単純化した例。受信者の公開鍵で暗号化し、対応する秘密鍵で復号します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="20" y="52" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="27" y="58" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M12 113h106l-9 9H21z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="245" y="45" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="253" y="64" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="245" y="77" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="253" y="96" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="245" y="109" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="253" y="128" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><path d="M113 81L242 81l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="185" font-size="21" text-anchor="middle" fill="currentColor">受信者の鍵を使う</text><text x="180" y="219" font-size="20" text-anchor="middle" fill="currentColor">対応する秘密鍵で復号</text></svg><figcaption>公開鍵暗号の単純化した例。受信者の公開鍵で暗号化し、対応する秘密鍵で復号します。</figcaption></figure><p>読む相手を受信者に限定したいので、公開鍵暗号の基本例では受信者の公開鍵で暗号化します。実際の通信では共通鍵方式と組み合わせる方式も使われます。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="電子署名は送信者の秘密鍵で作り、対応する公開鍵で検証します。本文を誰にも読ませないこととは別の目的です。秘密鍵が漏れた場合などの前提も考慮します。" hidden><figure id="ip-cryptography-crypto-1" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-cryptography-crypto-1-caption"><table><caption id="ip-cryptography-crypto-1-caption">署名の役割</caption><thead><tr><th scope="col">行為</th><th scope="col">鍵の持ち主</th></tr></thead><tbody><tr><td>署名を作成</td><td>送信者の秘密鍵</td></tr><tr><td>署名を検証</td><td>対応する送信者の公開鍵</td></tr></tbody></table></div><figcaption>署名の作成と検証に使う鍵を対応させます。</figcaption></figure><p>電子署名は送信者の秘密鍵で作り、対応する公開鍵で検証します。本文を誰にも読ませないこととは別の目的です。秘密鍵が漏れた場合などの前提も考慮します。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="相手の名前と鍵の対応を確認するために証明書と信頼関係を検証します。画面上の名称が似ているだけで正規の相手とは判断しません。" hidden><figure id="ip-cryptography-crypto-2" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-cryptography-crypto-2-caption"><table><caption id="ip-cryptography-crypto-2-caption">証明書の確認項目</caption><thead><tr><th scope="col">項目</th><th scope="col">確認する関係</th></tr></thead><tbody><tr><td>対象名</td><td>接続しようとする相手と一致するか</td></tr><tr><td>有効性</td><td>有効期間・失効等の状態</td></tr><tr><td>発行の信頼</td><td>信頼する認証局へのつながり</td></tr></tbody></table></div><figcaption>証明書を持っているという事実だけでは検証は完了しません。</figcaption></figure><p>相手の名前と鍵の対応を確認するために証明書と信頼関係を検証します。画面上の名称が似ているだけで正規の相手とは判断しません。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>内容を秘密に送りたい</dt><dd>読む相手を受信者に限定したいので、公開鍵暗号の基本例では受信者の公開鍵で暗号化します。実際の通信では共通鍵方式と組み合わせる方式も使われます。</dd><dt>署名を確かめたい</dt><dd>電子署名は送信者の秘密鍵で作り、対応する公開鍵で検証します。本文を誰にも読ませないこととは別の目的です。秘密鍵が漏れた場合などの前提も考慮します。</dd><dt>公開鍵の相手を確認したい</dt><dd>相手の名前と鍵の対応を確認するために証明書と信頼関係を検証します。画面上の名称が似ているだけで正規の相手とは判断しません。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<figure id="ip-cryptography-signature-record" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-cryptography-signature-record-caption"><table><caption id="ip-cryptography-signature-record-caption">署名・証明書の確認資料</caption><thead><tr><th scope="col">確認したいこと</th><th scope="col">用いるもの</th><th scope="col">混同しないこと</th></tr></thead><tbody><tr><td>受信内容の改変と署名鍵の対応</td><td>電子署名を検証する公開鍵</td><td>本文を秘密にする暗号化とは目的が異なる</td></tr><tr><td>公開鍵と対象名の対応</td><td>信頼関係を確認した証明書</td><td>名前だけ似た相手を無条件に信用しない</td></tr><tr><td>内容を読める相手の制限</td><td>適切な鍵での暗号化</td><td>送信者の本人確認が自動で全て済むとは限らない</td></tr></tbody></table></div><figcaption>暗号化、署名、証明書は組み合わせて使いますが、確認する性質は同じではありません。</figcaption></figure>


## まとめ

誰の鍵を、何の目的で、どちら側が使うかを文章で説明します。暗号方式と鍵の管理は両方が重要です。

## 暗号化と署名では、守る目的が異なる

社外へ資料を送るとき、読める相手を限りたいなら暗号化を考えます。文書の内容が送信者のものか、途中で変わっていないかを確かめたいなら署名を考えます。署名を付けただけで文書の内容が見えなくなるわけではありません。課題が機密性か、真正性や完全性の確認かを分けます。

共通鍵方式では暗号化と復号に共通の秘密を使うため、その鍵をどう共有し管理するかが課題です。公開鍵方式で受取人だけに読めるようにする典型例では、受取人の公開鍵で暗号化し、その受取人の秘密鍵で復号します。一方、電子署名は署名者の秘密鍵で作り、署名者の公開鍵で検証します。鍵の持ち主と処理の向きを図に書くと取り違えにくくなります。

ハッシュは入力から一定長の値を求め、変更の検出などに利用します。暗号文を元に戻す復号のように原文を求める用途ではありません。配布元と同じ場所にある照合値も書き換えられる場合には、値が一致しただけで配布元を確認できません。証明書や信頼できる別経路など、比較対象を信頼できる条件が必要です。

<figure id="ip-cryptography-figure-1"><svg viewBox="0 0 422 74" width="422" height="74" style="max-width:100%;height:auto" role="img" aria-label="署名と検証の鍵, 署名者, 秘密鍵, 送付, 文書と署名, 検証者, 署名者の公開鍵"><g fill="currentColor" text-anchor="middle" font-size="13"><rect x="4" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="68" y="32">署名者</text><text x="68" y="51">秘密鍵</text><rect x="147" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="211" y="32">送付</text><text x="211" y="51">文書と署名</text><rect x="290" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="354" y="32">検証者</text><text x="354" y="51">署名者の公開鍵</text></g><path d="M134 37h11m-4-4 4 4-4 4m136-4h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>署名は相手と改変の確認に使います。文書を秘密にする仕組みとは異なります。</figcaption></figure>

<details><summary>送信者の公開鍵を使えば、受信者だけが文書を読める？</summary><p>受信者だけに読ませる典型的な公開鍵暗号では、受信者の公開鍵で暗号化します。署名の検証に使う鍵と分けます。</p></details>

## 書類を誰の鍵で扱うか整理する

送信者Aが見積書を作り、受取人Bだけに読ませ、BがAの作成を確認できるようにします。典型的な公開鍵暗号で機密性を確保するときはBの公開鍵を使い、復号にはBの秘密鍵を使います。署名を作るのはAの秘密鍵、署名を確かめるのはAの公開鍵です。暗号化では「読める人を限るので受取人」、署名では「誰の作成か確かめるので送信者」と、目的から鍵の持ち主を決めます。

<figure id="ip-cryptography-figure-2"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="機密性：受取人Bの公開鍵で暗号化、受取人Bの秘密鍵で復号、真正性の確認：送信者Aの秘密鍵で署名、送信者Aの公開鍵で署名を検証"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">機密性：受取人Bの公開鍵で暗号化</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">受取人Bの秘密鍵で復号</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">真正性の確認：送信者Aの秘密鍵で署名</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">送信者Aの公開鍵で署名を検証</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>暗号化と署名は別の目的を満たします。図の上下は役割の対応であり、処理の実行順を規定するものではありません。</figcaption></figure>

<span id="ip-cryptography-source-reasoning"></span>

## 暗号化する相手と、署名した相手を別々に追う

設計書を作ったAさんがBさんへ送る例では、Bさんだけが読めることと、Aさんが署名した対象の変更をBさんが検証できることを区別します。使う鍵が誰のものかを操作ごとに書きます。次の表は公開鍵暗号と署名の役割を学ぶための概念例です。

| 操作 | 使う鍵 | 目的 |
| --- | --- | --- |
| Bさん向けに暗号化 | Bさんの公開鍵 | 対応する秘密鍵を持つBさんだけが内容を読めるようにする |
| 暗号文を復号 | Bさんの秘密鍵 | 元の内容を取り出す |
| Aさんが署名 | Aさんの秘密鍵 | 署名を作る |
| Bさんが検証 | Aさんの公開鍵 | 対応する署名と対象データを確かめる |

Aさんの公開鍵で内容を暗号化すると、対応する秘密鍵を持つAさん向けになります。受け手へ秘密に送る操作と、署名者を確認する操作では鍵の持ち主が違います。

検証に使う公開鍵が本当にAさんのものかも必要です。攻撃者の鍵で署名を検証できても、その鍵とAさんの対応が不明なら、Aさんから届いたとは判断できません。証明書では発行元への信頼、対象名、有効期間等を確かめ、この結び付きを確認します。

**目的から操作を選ぶ。** 秘密は不要ですが、配布後の変更と作成者を確認したい資料です。どの操作を用い、閲覧者の一覧も得られるか説明してください。

<details><summary>解答と得られる性質を読む</summary>
<p>作成者の秘密鍵で署名し、確認済みの公開鍵で検証します。署名対象データの改ざんの検出と作成者の確認に使います。閲覧者一覧は署名だけでは分からないため、必要なら別のアクセス記録を用います。</p>
</details>

## 検証できる内容と証明書の範囲を確かめる

同じ名前の配布サイトが2つあり、ファイルとそのハッシュ値がどちらのサイトにも載っているとします。あるサイトで配るファイルがそのサイトのハッシュ値と一致しても、公式の配布元とは断定できません。比較の基準も同じ場所にあるからです。信頼できる経路で照合値を入手するか、信頼できる公開鍵で署名を検証します。

証明書を使う場合も、期限、対象名、信頼できる発行元への連鎖、利用目的などを確かめます。署名が正しくても証明書が期限切れなら、新しい接続先をその証明書だけで信頼する判断はできません。また、TLSで通信が保護されていることと、Webサイトに書かれた説明が正しいことは別です。鍵や証明書から確かめられる事実を、業務内容の確認まで広げて解釈しないようにします。

<span id="textbook-cryptography"></span>

## 秘密にする、改変を確かめる、送信者を確かめる

A社からB社へ注文書を送ります。途中の人に読まれたくありません。B社では内容が書き換えられていないことと、注文書がA社のものかを確かめたいとします。目的ごとに、何が分かるかを整理します。

<figure id="ip-cryptography-figure-3"><svg viewBox="0 0 340 154" width="340" height="154" style="max-width:100%;height:auto" role="img" aria-label="秘密にする場合はBの公開鍵で暗号化しBの秘密鍵で復号する。署名を確かめる場合はAが秘密鍵で署名し受信側がAの公開鍵で検証する。"><g fill="none" stroke="currentColor"><rect x="5" y="6" width="330" height="63" rx="5"/><rect x="5" y="81" width="330" height="63" rx="5"/></g><g fill="currentColor" font-size="14"><text x="17" y="27">秘密にする</text><text x="17" y="51">Bの公開鍵で暗号化 → Bの秘密鍵で復号</text><text x="17" y="103">署名を確かめる</text><text x="17" y="127">Aの秘密鍵で署名 → Aの公開鍵で検証</text></g></svg><figcaption>暗号化は受信者の鍵、署名は署名者の鍵を起点に考えます。どちらも公開鍵の持ち主を確認します。</figcaption></figure>

<span id="cryptography-textbook-skill-1"></span>

### 共通鍵と公開鍵の使い分け

共通鍵方式では送信側と受信側が同じ秘密の鍵を使うので、その鍵を安全に共有する必要があります。公開鍵方式で受信者だけに読ませる場合は、B社の公開鍵で暗号化し、B社が自分の秘密鍵で復号します。A社の公開鍵ではなくB社の公開鍵を選ぶのは、読める人をB社に限りたいからです。実際の通信では大量データの暗号化に共通鍵方式を使い、鍵の取り決めや相手の確認に公開鍵技術を組み合わせることがあります。

<span id="cryptography-textbook-skill-2"></span>

### ハッシュと署名が示すものを分ける

ハッシュはデータから固定長の値を求めます。正しい比較元と同じ方式・同じデータ範囲で値が異なるなら、入力は一致していません。ただし、値が送られてきただけでは、誰がその値を用意したかは分かりません。デジタル署名ではA社が自分の秘密鍵で署名を作り、B社がA社の公開鍵で検証します。正しい公開鍵を使うことが前提です。署名を添えただけで、本文が他者に読めなくなるわけではありません。

<span id="cryptography-textbook-skill-3"></span>

### 証明書は何を結び付けるか

電子証明書は公開鍵と所有者などの情報を結び付けます。受け取る側は証明書を発行した相手を信頼できるか、有効期間内か、接続先の名前と合うかなどを確認します。正しい証明書で通信を保護しても、表示された説明が全て正確か、操作が許可されているかまでは判断できません。使いたい目的と検証する性質を区別します。

<span id="cryptography-textbook-skill-4"></span>

### 目的を組み合わせる順序を言葉にする

注文書をA社が送ったことをB社が確かめ、B社だけが本文を読めるようにしたい場合は、署名と暗号化をそれぞれ使います。署名の検証にはA社の公開鍵、受信側で読むためにはB社の秘密鍵が関わります。設問では先に「誰に読ませたいか」「誰が作ったことを確かめたいか」を書くと、鍵の持ち主を入れ替える誤りを減らせます。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　C社の署名付き文書をD社で受け取った。文書の署名を検証するときの鍵と、D社だけが読める暗号文を復号するときの鍵を答えてください。

署名を検証するのはC社の公開鍵です。D社向けに暗号化された本文を復号するのはD社の秘密鍵です。

</details>

**復習の目安**　暗号化、ハッシュ、署名、証明書の目的を分け、受信者と署名者から鍵を選べます。

<span id="textbook-crypto-biometric"></span>

### 本人拒否と他人受入を別々に数える

指紋などの生体情報の照合では、入力が登録データに十分近いかで判定します。同じ本人でも読み取り条件で差が出るため、本人を拒否する場合があります。本人200回のうち4回拒否したら本人拒否率（FRR）は4÷200＝2％。他人1,000回のうち2回受け入れたら他人受入率（FAR）は2÷1,000＝0.2％です。分母は判定を行った全件ではなく、本人と他人で分かれます。

一致の条件を厳しくすると他人を受け入れにくくなる一方、本人も通りにくくなる場合があります。高い安全性が必要な場所では他人を通さないことを重視しつつ、登録者が通れないときに別の確認を受けられる手順を用意します。生体情報を取り直すときは、必要な情報だけを扱い、保管と利用範囲を決めます。

証明書も、有効期限内であることと使い続けてよいことを分けて見ます。秘密鍵が漏えいした可能性などにより、期限前でも証明書が失効することがあります。有効期間に加えて、信頼できる発行元か、名前が合うか、失効していないかなどを確かめます。

<details><summary>別条件で練習する</summary>

**課題**　本人の試行が100回で拒否3回、他人の試行が500回で誤受入1回なら二つの率は何％ですか。

**解答**　FRRは3÷100＝3％、FARは1÷500＝0.2％です。試行全体600回を分母にしてはいけません。

</details>

<section class="guided-lesson" id="guided-ip-cryptography" aria-labelledby="ip-cryptography-guided-title">
<h3 id="ip-cryptography-guided-title">途中で確認　電子署名で確認すること</h3>
<p id="ip-cryptography-guided-prompt">公開鍵の持ち主を事前に確認したうえで、その公開鍵で配布ファイルの電子署名を検証しました。検証の目的はどれでしょうか。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="署名の検証と、データを読まれないようにする暗号化の役割を区別します。" aria-labelledby="ip-cryptography-guided-title" aria-describedby="ip-cryptography-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-cryptography-guided-answer" value="correct"> 対応する秘密鍵で署名されたことと、署名が対象にしたデータの変更有無を確かめる</label>
<label><input type="radio" name="ip-cryptography-guided-answer" value="choice-1"> 誰がファイルを閲覧したかを、署名だけで全て調べる</label>
<label><input type="radio" name="ip-cryptography-guided-answer" value="choice-2"> ファイルを読めないようにし、受け手以外へ隠す</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>公開鍵で署名が検証できれば、対応する秘密鍵による署名であることと、署名が対象にしたデータが変わっていないことを確認できます。署名だけで閲覧者の記録や内容の秘匿は得られません。</p>
</details>
</section>
