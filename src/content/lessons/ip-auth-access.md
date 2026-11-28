---
{
  "stableId": "ip-auth-access",
  "qualification": "it-passport",
  "title": "認証・認可と最小権限",
  "description": "認証・認可と最小権限を、仕組み・判断の手順・条件を変えた例題から学びます。図解と入力式練習を備えたITパスポートの無料教材です。",
  "order": 73,
  "minutes": 65,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 23,
  "syllabus": [
    61,
    63
  ],
  "objectives": [
    "認証と認可を問題の原因から区別する",
    "認証要素と職務権限を分類し不要な権限を見直す"
  ],
  "prerequisite": "情報セキュリティの基本とリスク管理を学習済みであること。",
  "keywords": [
    "認証",
    "認可",
    "多要素認証",
    "最小権限",
    "SSO"
  ],
  "glossary": [
    {
      "term": "認証",
      "definition": "利用者などが誰であるかを確認する処理。"
    },
    {
      "term": "認可",
      "definition": "確認した利用者などに、どの資源や操作を許すかを決めること。"
    },
    {
      "term": "最小権限",
      "definition": "現在の業務に必要な最小限の対象・操作などだけを許す原則。"
    },
    {
      "term": "SSO",
      "definition": "一度の認証を複数サービスの利用へつなげる仕組み。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-1-ip-auth-access",
      "term": "認証"
    },
    {
      "id": "ip-2-ip-auth-access",
      "term": "認可"
    },
    {
      "id": "ip-3-ip-auth-access",
      "term": "最小権限"
    },
    {
      "id": "ip-4-ip-auth-access",
      "term": "SSO"
    }
  ]
}
---

<span id="ip-auth-access-teaching"></span>


## 認証は「誰か」、認可は「何をしてよいか」を確かめる

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-1-ip-auth-access">認証</a>は、利用者が誰であるかを確かめる処理です。認可は、その利用者にどの情報や操作を許すかを決めることです。ログインに成功した人でも、すべての記録を削除できる必要はありません。本人確認を強くする対策と、許す範囲を適切にする対策を分けて設計します。

アクセス制御は、このような許可に基づいて情報や機能の利用を制限する仕組みです。誰に何を許すかという方針と、実際のシステムでその制限が働くことの両方が必要です。画面にボタンが表示されないだけで、別の経路から同じ処理を呼べるなら、必要な制御がそろっているとは言えません。

<span id="ip-auth-access-factors"></span>

## 認証要素は、秘密の数ではなく種類で区別する

知識要素は、本人が知っているパスワードや暗証番号などです。所持要素は、本人が持つ認証器など、生体要素は指紋など本人の身体的な特徴です。多要素認証は異なる種類を組み合わせます。パスワードと暗証番号を二回入力しても、どちらも知識要素なので、二つの異なる要素にはなりません。

所持要素を加えれば、パスワードが知られた場合の対策になります。ただし認証の承認をだまして押させる手口や、認証後の状態が盗まれる状況など、方式によって別のリスクは残ります。多要素認証を入れたことだけで、業務上の承認、端末の保護、権限の見直しまで不要になるわけではありません。

<span id="ip-auth-access-example-1"></span>

## 例題1　パスワードと暗証番号を組み合わせる

予約担当者がパスワードを入力した後、本人が覚えた4桁の暗証番号を入力します。入力は二段階ですが、どちらも知っている値なので知識要素です。所持する認証器を使う確認など、異なる要素を組み合わせる方式とは区別します。

問題文に「二回」「二段階」とあっても、それだけで要素の種類は決まりません。何を根拠に本人と確かめるかを一つずつ分類してから、多要素かどうかを判断します。

<figure id="ip-auth-access-permissions" data-ip-visual-type="relationship"><svg viewBox="0 0 360 210" width="720" height="420" role="img" aria-label="本人確認ができた人にも、業務に必要な操作だけを許します。○と×の意味は文字で示し、色だけへ依存しません。" style="max-width:100%;height:auto;color:var(--ink)"><circle cx="72" cy="49" r="22" fill="var(--mint)" stroke="currentColor"/><path d="M35 123q37 -78 74 0z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="72" y="161" font-size="18" text-anchor="middle" fill="currentColor">閲覧担当</text><rect x="174" y="25" width="165" height="152" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="256" y="54" font-size="20" text-anchor="middle" fill="currentColor">業務データ</text><text x="191" y="87" font-size="18" text-anchor="start" fill="currentColor">参照</text><text x="315" y="87" font-size="21" text-anchor="middle" fill="currentColor">○</text><text x="191" y="118" font-size="18" text-anchor="start" fill="currentColor">訂正</text><text x="315" y="118" font-size="21" text-anchor="middle" fill="currentColor">×</text><text x="191" y="149" font-size="18" text-anchor="start" fill="currentColor">削除</text><text x="315" y="149" font-size="21" text-anchor="middle" fill="currentColor">×</text><path d="M115 84L170 84l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/></svg><figcaption>本人確認ができた人にも、業務に必要な操作だけを許します。○と×の意味は文字で示し、色だけへ依存しません。</figcaption></figure>

<span id="ip-auth-access-least-privilege"></span>

## 最小権限は、必要な対象と操作だけを許す原則

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-3-ip-auth-access">最小権限</a>では、現在の業務に必要な最小限の権限を与えます。「全員が管理者なら問い合わせが減る」という理由で権限を広げると、誤操作や不正が起きた場合の影響も広がります。対象のデータ、許す操作、使う期間などを具体的に決めることが大切です。

役割ごとに権限をまとめる方法もあります。閲覧担当、更新担当、承認担当など、職務へ必要な操作を対応させれば、個人ごとの設定のばらつきを抑えやすくなります。ただし役割名を付けただけで正しくなるわけではなく、実際の仕事内容と付与される範囲を点検します。

<span id="ip-auth-access-example-2"></span>

## 例題2　閲覧担当が全件削除できる

窓口担当は予約の連絡先を確認する仕事だけを行います。ログインは多要素認証で保護されていますが、全件削除の権限も付いていました。この問題は本人確認の不足ではなく、不要な操作を許していることです。削除権限の必要性を確認し、不要なら取り除きます。

認証をさらに厳しくしても、正規にログインした担当者が誤って削除する可能性は残ります。何を防ぎたいかを認証と<a class="lesson-term" data-lesson-term href="#lesson-term-ip-2-ip-auth-access">認可</a>へ分けると、誤った対策の重ね方を避けられます。重要な操作には、承認の分離や記録などを合わせて検討します。

<figure id="ip-auth-access-entitlement-review" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-auth-access-entitlement-review-caption"><table><caption id="ip-auth-access-entitlement-review-caption">権限の棚卸し資料</caption><thead><tr><th scope="col">社員の状態</th><th scope="col">付与済み権限</th><th scope="col">判断</th></tr></thead><tbody><tr><td>在籍・予約の閲覧担当</td><td>閲覧＋全件削除</td><td>削除権限の必要性を再確認</td></tr><tr><td>退職済み</td><td>ログイン可能</td><td>停止・回収の処理を確認</td></tr><tr><td>部署を異動</td><td>旧部署の閲覧が残る</td><td>新旧の職務に合わせ見直す</td></tr></tbody></table></div><figcaption>過去に使ったかどうかだけでなく、今も使う必要があるかを職務の記録と照合します。</figcaption></figure>

<span id="ip-auth-access-example-3"></span>

## 例題3　異動・退職後の権限を点検する

営業部から経理部へ異動した人に、旧部署の顧客一覧を読む権限が残っています。本人は在籍していて認証も正しくても、現在の職務に不要な閲覧ができるかもしれません。人事記録と権限の一覧を照合し、異動後の業務に合わせて変更します。

退職済みの人については、「最近アクセスしていないから残してよい」と判断しません。使う必要がなくなったことと、有効な状態かを調べ、停止や回収の手順を確認します。退職者の過去の操作記録まで無条件に消すと調査に必要な証跡が失われるため、アカウント停止と記録の保存は方針に従って分けます。

<section class="ip-visual-lab" data-ip-lab id="ip-auth-access-visual-lab"><h3>職務を変え、必要な権限の範囲を比べる</h3><p>同じ本人が使う場合でも、仕事の内容が変われば許す操作を見直します。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-auth-access-case-0"><input id="ip-auth-access-case-0" type="radio" name="ip-auth-access-case" value="0" data-ip-lab-choice checked>閲覧だけが必要</label><label for="ip-auth-access-case-1"><input id="ip-auth-access-case-1" type="radio" name="ip-auth-access-case" value="1" data-ip-lab-choice>更新の職務が加わる</label><label for="ip-auth-access-case-2"><input id="ip-auth-access-case-2" type="radio" name="ip-auth-access-case" value="2" data-ip-lab-choice>退職して利用不要</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="本人確認に成功していても、職務に不要な訂正や削除まで許す理由はありません。権限の範囲を業務の必要性へ合わせます。"><figure id="ip-auth-access-access-0" data-ip-visual-type="relationship"><svg viewBox="0 0 360 210" width="720" height="420" role="img" aria-label="必要な参照だけを許す状態です。" style="max-width:100%;height:auto;color:var(--ink)"><circle cx="72" cy="49" r="22" fill="var(--mint)" stroke="currentColor"/><path d="M35 123q37 -78 74 0z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="72" y="161" font-size="18" text-anchor="middle" fill="currentColor">閲覧担当</text><rect x="174" y="25" width="165" height="152" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="256" y="54" font-size="20" text-anchor="middle" fill="currentColor">業務データ</text><text x="191" y="87" font-size="18" text-anchor="start" fill="currentColor">参照</text><text x="315" y="87" font-size="21" text-anchor="middle" fill="currentColor">○</text><text x="191" y="118" font-size="18" text-anchor="start" fill="currentColor">訂正</text><text x="315" y="118" font-size="21" text-anchor="middle" fill="currentColor">×</text><text x="191" y="149" font-size="18" text-anchor="start" fill="currentColor">削除</text><text x="315" y="149" font-size="21" text-anchor="middle" fill="currentColor">×</text><path d="M115 84L170 84l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/></svg><figcaption>必要な参照だけを許す状態です。</figcaption></figure><p>本人確認に成功していても、職務に不要な訂正や削除まで許す理由はありません。権限の範囲を業務の必要性へ合わせます。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="更新が必要なら対象を限定して追加します。更新できることから全件削除も必要だとは決めず、操作ごとに確認します。" hidden><figure id="ip-auth-access-access-1" data-ip-visual-type="relationship"><svg viewBox="0 0 360 210" width="720" height="420" role="img" aria-label="職務の変更に対応して必要な更新を許します。" style="max-width:100%;height:auto;color:var(--ink)"><circle cx="72" cy="49" r="22" fill="var(--mint)" stroke="currentColor"/><path d="M35 123q37 -78 74 0z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="72" y="161" font-size="18" text-anchor="middle" fill="currentColor">更新担当</text><rect x="174" y="25" width="165" height="152" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="256" y="54" font-size="20" text-anchor="middle" fill="currentColor">業務データ</text><text x="191" y="87" font-size="18" text-anchor="start" fill="currentColor">参照</text><text x="315" y="87" font-size="21" text-anchor="middle" fill="currentColor">○</text><text x="191" y="118" font-size="18" text-anchor="start" fill="currentColor">訂正</text><text x="315" y="118" font-size="21" text-anchor="middle" fill="currentColor">○</text><text x="191" y="149" font-size="18" text-anchor="start" fill="currentColor">削除</text><text x="315" y="149" font-size="21" text-anchor="middle" fill="currentColor">×</text><path d="M115 84L170 84l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/></svg><figcaption>職務の変更に対応して必要な更新を許します。</figcaption></figure><p>更新が必要なら対象を限定して追加します。更新できることから全件削除も必要だとは決めず、操作ごとに確認します。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="利用がなかったとしても、アカウントや権限が有効なままなら使える可能性が残ります。人事等の記録に基づき、停止や回収を行います。" hidden><figure id="ip-auth-access-access-2" data-ip-visual-type="relationship"><svg viewBox="0 0 360 210" width="720" height="420" role="img" aria-label="利用の必要がなくなった状態の模式図です。" style="max-width:100%;height:auto;color:var(--ink)"><circle cx="72" cy="49" r="22" fill="var(--mint)" stroke="currentColor"/><path d="M35 123q37 -78 74 0z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="72" y="161" font-size="18" text-anchor="middle" fill="currentColor">退職済み</text><rect x="174" y="25" width="165" height="152" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="256" y="54" font-size="20" text-anchor="middle" fill="currentColor">業務データ</text><text x="191" y="87" font-size="18" text-anchor="start" fill="currentColor">参照</text><text x="315" y="87" font-size="21" text-anchor="middle" fill="currentColor">×</text><text x="191" y="118" font-size="18" text-anchor="start" fill="currentColor">訂正</text><text x="315" y="118" font-size="21" text-anchor="middle" fill="currentColor">×</text><text x="191" y="149" font-size="18" text-anchor="start" fill="currentColor">削除</text><text x="315" y="149" font-size="21" text-anchor="middle" fill="currentColor">×</text><path d="M115 84L170 84l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/></svg><figcaption>利用の必要がなくなった状態の模式図です。</figcaption></figure><p>利用がなかったとしても、アカウントや権限が有効なままなら使える可能性が残ります。人事等の記録に基づき、停止や回収を行います。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>閲覧だけが必要</dt><dd>本人確認に成功していても、職務に不要な訂正や削除まで許す理由はありません。権限の範囲を業務の必要性へ合わせます。</dd><dt>更新の職務が加わる</dt><dd>更新が必要なら対象を限定して追加します。更新できることから全件削除も必要だとは決めず、操作ごとに確認します。</dd><dt>退職して利用不要</dt><dd>利用がなかったとしても、アカウントや権限が有効なままなら使える可能性が残ります。人事等の記録に基づき、停止や回収を行います。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<span id="ip-auth-access-sso-biometrics"></span>

## SSOと生体認証も、利点と前提を確認する

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-4-ip-auth-access">SSO</a>（Single Sign-On）は、一度の認証を複数サービスの利用へつなぐ仕組みです。サービスごとのパスワード管理の負担を減らせますが、認証の中心となる基盤を守ることが重要になります。サービスごとの職務権限が適切かは、SSOとは別に確認します。

生体認証は本人の特徴を照合しますが、本人を拒む誤りと、他人を受け入れる誤りを区別して評価します。本人試行100回のうち3回を拒めば本人拒否率は3％、他人試行500回のうち1回を受け入れれば他人受入率は0.2％です。二つの率は分母が違うので、全600回を共通の分母にしません。どの誤りを厳しく抑えるかによって、使いやすさとの調整も必要になります。

## 自力で確認　ログインが安全でも残る問題

多要素認証を導入した部署で、異動者の旧権限が残り、閲覧担当も全件削除できました。認証の成功記録だけで、この二つの問題が解消したと説明できますか。必要な確認を挙げてください。

<details><summary>改善の方向を読む</summary><p>説明できません。認証は本人の確認です。職務と権限の一覧を照合し、異動者の旧権限、閲覧担当の不要な削除権限をそれぞれ見直します。対象の範囲と操作を限定し、変更した結果が実際のアクセス制御に反映されたことを確認します。操作記録も残して、変更後の点検へつなげます。</p></details>

## 復習

本人を確かめる認証、許す操作を決める認可、実際に制限するアクセス制御を順につなげます。認証要素は種類で分類し、権限は現在の職務に合わせ、異動・退職などの変化で見直します。


## 出典と学習の範囲

[IPA「ITパスポート試験シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の該当項目を基にした独自教材です。出題範囲と用語例の確認日：2026年11月28日。例題の名称・記録・金額は学習用に作成しています。

- [IPA：中小企業の情報セキュリティ対策ガイドライン](https://www.ipa.go.jp/security/guide/sme/about.html)（確認日：2026年11月28日）。
