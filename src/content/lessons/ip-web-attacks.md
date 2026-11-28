---
{
  "stableId": "ip-web-attacks",
  "qualification": "it-passport",
  "title": "SQLインジェクション・XSS・CSRFの違い",
  "description": "SQLインジェクション・XSS・CSRFの違いを、仕組み・判断の手順・条件を変えた例題から学びます。図解と入力式練習を備えたITパスポートの無料教材です。",
  "order": 70,
  "minutes": 70,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 23,
  "syllabus": [
    61,
    63
  ],
  "objectives": [
    "攻撃が働く場所と境界を区別する",
    "原因に合う対策と補助的な対策を説明する"
  ],
  "prerequisite": "Webの要求・応答とCookieの役割を学習済みであること。",
  "keywords": [
    "SQLインジェクション",
    "XSS",
    "CSRF",
    "WAF",
    "エスケープ"
  ],
  "glossary": [
    {
      "term": "SQLインジェクション",
      "definition": "入力などによってSQLの解釈を不正に変え、意図しないデータ操作を行わせる攻撃。"
    },
    {
      "term": "XSS",
      "definition": "不正なスクリプトなどが利用者のブラウザ等で実行される問題。"
    },
    {
      "term": "CSRF",
      "definition": "ログイン状態などを利用し、本人が意図しない要求を送らせる攻撃。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-1-ip-web-attacks",
      "term": "SQLインジェクション"
    },
    {
      "id": "ip-2-ip-web-attacks",
      "term": "XSS"
    },
    {
      "id": "ip-3-ip-web-attacks",
      "term": "CSRF"
    }
  ]
}
---

<span id="ip-web-attacks-teaching"></span>


## Web攻撃は、情報が境界を越えるときの扱いから理解する

Webアプリケーションは、利用者から入力を受け、サーバで処理し、結果をブラウザへ返します。その途中で、単なるデータを命令の一部として解釈したり、利用者の意図を確かめずに変更を受け付けたりすると、不正な処理へつながることがあります。攻撃名だけを覚えるより、どこで何が起こるかを分けると対策を選びやすくなります。

この章は防御の仕組みを学ぶ教材です。実在のサービスへ要求を送ったり、脆弱性を試したりする実習は行いません。SQLの詳細な文法は現行ITパスポートの必須範囲ではなく、以下ではデータと命令の違いを説明する補助として扱います。

<figure id="ip-web-attacks-input-boundary" data-ip-visual-type="spatial"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="端末から渡す入力、サーバ内の処理、ブラウザへの表示は別の境界です。どこで意味が変わるかを確認します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="18" y="40" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="25" y="46" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M10 101h106l-9 9H19z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="239" y="35" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="247" y="54" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="239" y="67" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="247" y="86" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="239" y="99" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="247" y="118" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><path d="M175 18v154" fill="none" stroke="var(--teal)" stroke-width="2"/><path d="M111 79L237 79l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="200" font-size="21" text-anchor="middle" fill="currentColor">入力 → 処理 → 表示</text><text x="180" y="231" font-size="18" text-anchor="middle" fill="currentColor">データと命令の扱いを区別</text></svg><figcaption>端末から渡す入力、サーバ内の処理、ブラウザへの表示は別の境界です。どこで意味が変わるかを確認します。</figcaption></figure>

<span id="ip-web-attacks-sql-injection"></span>

## SQLインジェクションは、入力がデータ操作の解釈を変える

SQLはデータベースへ検索や更新などを指示する言語です。利用者が入力した会員番号などをSQLの文字列へ無条件につなぐ処理では、入力が単なる値ではなく命令の構造の一部として解釈される危険があります。これが<a class="lesson-term" data-lesson-term href="#lesson-term-ip-1-ip-web-attacks">SQLインジェクション</a>を考える基本的な境界です。

対策の中心には、命令の構造と値を分けるパラメータ化した処理などがあります。指定した位置へ値をデータとして渡し、入力で命令の意味が変わらないようにします。入力形式を検証することも必要ですが、「怪しい文字をいくつか禁止する」だけで全ての文脈を安全に扱えたと考えてはいけません。

<span id="ip-web-attacks-example-1"></span>

## 例題1　会員番号の検索処理を見直す

検索画面の会員番号を使って、サーバが会員表を探す処理です。入力内容によって、指定した会員以外の行まで対象になるおそれが見つかりました。問題が起こるのは、ブラウザの色や文字の大きさではなく、サーバ側が作るデータ操作の解釈です。

入力値を命令の一部へ組み込まず、安全に値として渡す実装へ修正します。アプリケーションが使うデータベースの権限も必要な範囲へ限定します。WAFによる検知・防御は補助になりますが、原因となる入力の扱いの修正を不要にはしません。

<span id="ip-web-attacks-xss"></span>

## XSSは、表示するデータがブラウザでコードとして動く問題

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-2-ip-web-attacks">XSS</a>（クロスサイトスクリプティング）は、攻撃者が用意した不正なスクリプトなどが、利用者のブラウザ等で実行される問題です。掲示板へ投稿した内容を、本来は文字として読むはずなのに、ページを構成する命令として扱ってしまう例で考えます。

表示時には、HTMLの本文、属性、別の言語の内部など、どの文脈へ値を置くかが重要です。その文脈に合うエスケープ等によって、文字として扱うべき内容を命令として解釈させないようにします。どの場所でも同じ置き換えだけでよいとは限りません。安全な表示の仕組みを利用し、必要な場合は安全なサニタイズなどを行います。

<span id="ip-web-attacks-example-2"></span>

## 例題2　投稿の表示後に、別の利用者の画面で不正な動きが起きる

ある投稿を保存した後、その投稿を見る利用者のブラウザで不正な処理が動くという記録です。保存先がデータベースであっても、実際に問題の命令が動く場所はブラウザ側です。したがって、保存した表の主キーだけを直しても、この表示の境界の問題は解消しません。

投稿を表示する場所に合った扱いへ修正し、投稿を文字として読むことと、ページの命令として実行することを分けます。HTTPSは通信経路の保護に役立ちますが、安全でない投稿の表示を自動的に文字へ変えてくれる仕組みではありません。

<span id="ip-web-attacks-csrf"></span>

## CSRFは、認証された要求と本人の意図を取り違える

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-3-ip-web-attacks">CSRF</a>（クロスサイトリクエストフォージェリ）は、利用者の意図しない要求を送らせる攻撃です。ログイン状態を持つブラウザが、条件に合うCookie等を要求へ添える仕組みを悪用し、本人が承認していない状態変更を受け付けさせる場面を考えます。Cookieが送られる条件は属性やブラウザの制約にもよるため、どんな要求でも必ず送られるという意味ではありません。

防御では、CSRFトークンなどを用いて正当な要求かを処理側で検証します。CookieのSameSite属性などの設定や要求の出所の検証も対策の一部です。通信を暗号化するだけでは、その変更が本人の意図したものかまでは確認できません。

<span id="ip-web-attacks-example-3"></span>

## 例題3　ログイン済みの利用者に、意図しない変更を送らせる

会員がログインしたまま、別の案内へ誘導され、本人が変更を承認していないのに登録先を変える要求が送られました。この例では、会員のパスワードを新しく入力させる処理だけが問題なのではありません。ログイン済みの状態がある要求を、本人の意図した要求だと受け付けている点を確認します。

状態変更の正当性を確かめるトークンの検証などを行い、必要に応じた重要操作の再確認も検討します。XSSが同時にあると別の防御を崩す場合もあるため、対策は独立した名称の一覧としてではなく、各境界の扱いを確認して組み合わせます。

<figure id="ip-web-attacks-defense-map" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-web-attacks-defense-map-caption"><table><caption id="ip-web-attacks-defense-map-caption">症状と対策を対応させる点検票</caption><thead><tr><th scope="col">起こること</th><th scope="col">主な対策の考え方</th></tr></thead><tbody><tr><td>入力によってSQLの解釈が変化</td><td>パラメータ化し、データと命令を分ける</td></tr><tr><td>投稿などがブラウザでコードとして実行</td><td>出力の文脈に合うエスケープ等</td></tr><tr><td>本人の意図しない状態変更要求</td><td>CSRFトークン等で正当な要求を検証</td></tr></tbody></table></div><figcaption>同じ「入力に関係する問題」でも、解釈される場所と守る境界が違うため、対策を一つにまとめません。</figcaption></figure>

<section class="ip-visual-lab" data-ip-lab id="ip-web-attacks-visual-lab"><h3>どこで意図しない解釈が起こるかを選ぶ</h3><p>攻撃名の音を暗記する前に、入力・処理・表示・利用者の意図のどこが崩れるかを読みます。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-web-attacks-case">比べる条件</label><select id="ip-web-attacks-case" data-ip-lab-choice><option value="0">データ操作の解釈が変わる</option><option value="1">投稿がブラウザで実行される</option><option value="2">意図しない変更要求が届く</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="SQLインジェクションではサーバ側のデータ操作が意図せず変わることが問題です。安全なパラメータ化等で命令とデータを分けます。表示文字の色を変える対策では原因を解消できません。"><figure id="ip-web-attacks-attack-0" data-ip-visual-type="spatial"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="入力をデータではなく、SQLの命令の一部として扱ってしまう境界を示します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="18" y="40" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="25" y="46" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M10 101h106l-9 9H19z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="239" y="35" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="247" y="54" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="239" y="67" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="247" y="86" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="239" y="99" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="247" y="118" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><path d="M175 18v154" fill="none" stroke="var(--teal)" stroke-width="2"/><path d="M111 79L237 79l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="200" font-size="21" text-anchor="middle" fill="currentColor">サーバでのSQLの解釈</text><text x="180" y="231" font-size="18" text-anchor="middle" fill="currentColor">データと命令の扱いを区別</text></svg><figcaption>入力をデータではなく、SQLの命令の一部として扱ってしまう境界を示します。</figcaption></figure><p>SQLインジェクションではサーバ側のデータ操作が意図せず変わることが問題です。安全なパラメータ化等で命令とデータを分けます。表示文字の色を変える対策では原因を解消できません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="XSSは利用者のブラウザ等で不正なコードが実行される問題です。表示する文脈に合うエスケープ等で、投稿内容を命令として解釈させないことが重要です。入力時の単純な文字禁止だけで全状況を解決したとは扱いません。" hidden><figure id="ip-web-attacks-attack-1" data-ip-visual-type="artifact"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="本来は投稿の内容を読む画面です。投稿をページの命令として解釈させない扱いを考えます。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="18" y="17" width="324" height="198" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="28" y="27" width="304" height="34" rx="4" fill="var(--blue)" stroke="currentColor"/><text x="39" y="50" font-size="17" text-anchor="start" fill="currentColor">https://予約サイト / help</text><text x="42" y="103" font-size="24" text-anchor="start" fill="currentColor">投稿を安全な文字として表示</text><path d="M42 123h245m-245 25h204m-204 25h225" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>本来は投稿の内容を読む画面です。投稿をページの命令として解釈させない扱いを考えます。</figcaption></figure><p>XSSは利用者のブラウザ等で不正なコードが実行される問題です。表示する文脈に合うエスケープ等で、投稿内容を命令として解釈させないことが重要です。入力時の単純な文字禁止だけで全状況を解決したとは扱いません。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="CSRFではログイン済みの利用者のブラウザなどを利用し、意図しない要求を送らせることが問題です。CSRFトークン等の検証やCookieの適切な設定を組み合わせます。HTTPSだけでは要求の意図を確認できません。" hidden><figure id="ip-web-attacks-attack-2" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-web-attacks-attack-2-caption"><table><caption id="ip-web-attacks-attack-2-caption">状態変更要求の確認</caption><thead><tr><th scope="col">確認項目</th><th scope="col">問題の所在</th></tr></thead><tbody><tr><td>ログイン状態</td><td>本人のブラウザに有効な状態が残る</td></tr><tr><td>要求の意図</td><td>本人が承認した変更とは限らない</td></tr><tr><td>処理側</td><td>正当な要求かを検証する</td></tr></tbody></table></div><figcaption>認証済みの情報が添えられた要求でも、本人の意図があるとは限りません。</figcaption></figure><p>CSRFではログイン済みの利用者のブラウザなどを利用し、意図しない要求を送らせることが問題です。CSRFトークン等の検証やCookieの適切な設定を組み合わせます。HTTPSだけでは要求の意図を確認できません。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>データ操作の解釈が変わる</dt><dd>SQLインジェクションではサーバ側のデータ操作が意図せず変わることが問題です。安全なパラメータ化等で命令とデータを分けます。表示文字の色を変える対策では原因を解消できません。</dd><dt>投稿がブラウザで実行される</dt><dd>XSSは利用者のブラウザ等で不正なコードが実行される問題です。表示する文脈に合うエスケープ等で、投稿内容を命令として解釈させないことが重要です。入力時の単純な文字禁止だけで全状況を解決したとは扱いません。</dd><dt>意図しない変更要求が届く</dt><dd>CSRFではログイン済みの利用者のブラウザなどを利用し、意図しない要求を送らせることが問題です。CSRFトークン等の検証やCookieの適切な設定を組み合わせます。HTTPSだけでは要求の意図を確認できません。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<span id="ip-web-attacks-independent"></span>

## 自力で確認　原因へ合わない対策を見つける

三つの点検結果があります。Aは入力によってSQLの処理対象が変わる、Bは投稿を見るとブラウザで不正な処理が動く、Cはログイン済みの人に意図しない登録変更を送らせる、というものです。「全てHTTPSにすれば解決」という提案を評価し、各問題で中心になる修正の方向を説明してください。

<details><summary>仕組みと対策の対応を読む</summary><p>HTTPSは通信経路の保護であり、三つの原因を全て解消する提案ではありません。AはSQLの命令とデータを分ける安全な実装、Bは出力する文脈に合う安全な表示、CはCSRFトークン等による正当な状態変更要求の検証が中心になります。必要な権限の制限、監視、WAF等の補助も組み合わせますが、根本となる境界の扱いを残したまま解決したとは扱いません。</p></details>

## 復習

SQLインジェクションはサーバのデータ操作、XSSは利用者のブラウザ等での実行、CSRFは本人の意図しない要求という違いに着目します。攻撃名と製品名を機械的に一対一で結ばず、何の解釈や確認を守るかから対策を選びます。


## 出典と学習の範囲

[IPA「ITパスポート試験シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の該当項目を基にした独自教材です。出題範囲と用語例の確認日：2026年11月28日。例題の名称・記録・金額は学習用に作成しています。

- [IPA：安全なウェブサイトの作り方](https://www.ipa.go.jp/security/vuln/websecurity/about.html)（確認日：2026年11月28日）。
- [MDN：XSSの仕組み](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS)（確認日：2026年11月28日）。
- [MDN：CSRFの仕組み](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF)（確認日：2026年11月28日）。
