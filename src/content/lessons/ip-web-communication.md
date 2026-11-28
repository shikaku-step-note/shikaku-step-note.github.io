---
{
  "stableId": "ip-web-communication",
  "qualification": "it-passport",
  "title": "Webの通信・Cookieとキャッシュ",
  "description": "Webの通信・Cookieとキャッシュを、仕組み・判断の手順・条件を変えた例題から学びます。図解と入力式練習を備えたITパスポートの無料教材です。",
  "order": 67,
  "minutes": 65,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 22,
  "syllabus": [
    59,
    60
  ],
  "objectives": [
    "DNS・HTTPS・HTTPの異なる役割から失敗箇所を切り分ける",
    "Cookie・セッション・キャッシュの用途と限界を説明する"
  ],
  "prerequisite": "IPアドレスと通信プロトコルの役割を学習済みであること。",
  "keywords": [
    "DNS",
    "HTTPS",
    "Cookie",
    "セッション",
    "キャッシュ"
  ],
  "glossary": [
    {
      "term": "Cookie",
      "definition": "ブラウザが保存し、条件に合う要求に添えて送る小さなデータの仕組み。"
    },
    {
      "term": "セッション",
      "definition": "複数の要求を一連の利用として扱うための状態管理の考え方。"
    },
    {
      "term": "キャッシュ",
      "definition": "一度得た結果を保存して後の処理で再利用する仕組み。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-1-ip-web-communication",
      "term": "Cookie"
    },
    {
      "id": "ip-2-ip-web-communication",
      "term": "セッション"
    },
    {
      "id": "ip-3-ip-web-communication",
      "term": "キャッシュ"
    }
  ]
}
---

<span id="ip-web-communication-teaching"></span>


## Webは、名前で相手を指定し、要求と応答を交わして利用する

Webのページを開く操作には、接続先を調べる処理、通信を保護する処理、必要な内容を要求して応答を受け取る処理などが関わります。ブラウザはそれらをまとめて扱いますが、役割を分けて理解すると、画面が出ないときの原因や、<a class="lesson-term" data-lesson-term href="#lesson-term-ip-1-ip-web-communication">Cookie</a>と暗号化の違いを説明できます。

URLは、利用したい資源を指定するための表記です。`https://example.com/help`なら、`https`は利用する方式、`example.com`はホスト名、`/help`は資源を指定するパスです。実例で使う`example.com`は説明用のドメインです。URL全体を一つのIPアドレスだと考えると、ホスト名とページの位置を混同してしまいます。

<span id="ip-web-communication-mechanism"></span>

## 名前解決とHTTPの応答は、別の仕事

DNSは、ホスト名などに対応する情報を調べる仕組みです。名前が分かっただけでは、相手のWebアプリケーションが要求を正しく処理できるかまでは分かりません。HTTPは、必要な資源を求める要求と、それに対する結果を表す応答などの約束です。要求する先が正しくても、対象がなかったり、閲覧の権限がなかったりする場合があります。

HTTPSはHTTPをTLSによる保護の下で利用する仕組みです。証明書などを検証して相手を確かめ、通信中の内容の盗聴や改ざんを防ぐために使います。暗号化した通信だからといって、相手が公開する情報の正確さや取引の安全性まで自動で保証されるわけではありません。

HTTPには複数の版があり、通信の基盤や接続の再利用も異なります。例えばHTTP/3はQUICを用います。「Webは必ず一回ごとにTCPの接続を最初から作る」といった固定的な理解は避け、この章では名前の照会、相手の検証、要求と応答という役割を中心に捉えます。

<figure id="ip-web-communication-conversation" data-ip-visual-type="timeline"><svg viewBox="0 0 360 210" width="720" height="420" role="img" aria-label="キャッシュを使わない初回のHTTPS利用の一例。実際の処理順・接続の再利用・転送方法は実装やHTTPの版によって異なります。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M28 80h300" fill="none" stroke="currentColor" stroke-width="2"/><path d="M45.0 69v23" fill="none" stroke="currentColor" stroke-width="2"/><text x="45.0" y="53" font-size="18" text-anchor="middle" fill="currentColor">照会</text><text x="45.0" y="123" font-size="18" text-anchor="middle" fill="currentColor">名前に合う</text><text x="45.0" y="148" font-size="18" text-anchor="middle" fill="currentColor">宛先を得る</text><path d="M177.5 69v23" fill="none" stroke="currentColor" stroke-width="2"/><text x="177.5" y="53" font-size="18" text-anchor="middle" fill="currentColor">検証</text><text x="177.5" y="123" font-size="18" text-anchor="middle" fill="currentColor">相手と通信</text><text x="177.5" y="148" font-size="18" text-anchor="middle" fill="currentColor">の保護を確認</text><path d="M310.0 69v23" fill="none" stroke="currentColor" stroke-width="2"/><text x="310.0" y="53" font-size="18" text-anchor="middle" fill="currentColor">応答</text><text x="310.0" y="123" font-size="18" text-anchor="middle" fill="currentColor">要求の結果</text><text x="310.0" y="148" font-size="18" text-anchor="middle" fill="currentColor">を受け取る</text></svg><figcaption>キャッシュを使わない初回のHTTPS利用の一例。実際の処理順・接続の再利用・転送方法は実装やHTTPの版によって異なります。</figcaption></figure>

<span id="ip-web-communication-example-1"></span>

## 例題1　名前を調べられない場合と、対象なしの応答が返る場合

予約サイトを開こうとして、ホスト名の照会に失敗したという記録が出ました。この記録からは名前解決に関わる設定や名前の登録を調べる手掛かりが得られます。一方、HTTPの404応答を受けた場合は、要求に対して対象が見つからないという結果が返っています。経路が全く使えない状態と同じではありません。

404ならパスの誤りや公開先の変更などを確認し、名前解決の失敗ならDNS側の記録や端末の設定を調べます。どちらも利用者にはページが出ないように見えますが、観察した証拠が異なるので、次に調べる場所も変わります。

<figure id="ip-web-communication-browser-response" data-ip-visual-type="artifact"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="架空のブラウザの応答表示。HTTP応答を受け取ったことと、要求したページが存在することを分けて読みます。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="18" y="17" width="324" height="198" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="28" y="27" width="304" height="34" rx="4" fill="var(--blue)" stroke="currentColor"/><text x="39" y="50" font-size="17" text-anchor="start" fill="currentColor">https://予約サイト / help</text><text x="42" y="103" font-size="24" text-anchor="start" fill="currentColor">404  対象のページなし</text><path d="M42 123h245m-245 25h204m-204 25h225" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>架空のブラウザの応答表示。HTTP応答を受け取ったことと、要求したページが存在することを分けて読みます。</figcaption></figure>

<span id="ip-web-communication-state"></span>

## Cookieとセッションで、複数の要求を結び付ける

HTTPの要求は、一つ前に誰がログインしたかを要求の仕組みだけで自動的に覚えるわけではありません。Cookieは、サーバから指示された小さなデータなどをブラウザが保存し、条件に合う後の要求へ添えて送る仕組みです。ログイン状態を示す識別子を対応させるなどの用途があります。

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-2-ip-web-communication">セッション</a>は、複数の要求を一連の利用として扱うための状態管理の考え方です。例えばサーバ側でログイン状態を管理し、ブラウザはそれを指す識別子を持つ方式があります。Cookieは保存と送信の仕組み、セッションは関連する利用状態というように、同じ言葉として扱わないことが重要です。実際の管理方式はサービスによって異なります。

<span id="ip-web-communication-example-2"></span>

## 例題2　共有端末で、前の利用者の状態を残さない

窓口の共有端末で担当Aがログインし、作業後に画面を閉じました。画面を閉じるだけで、サーバのログイン状態や保存された識別子が必ず無効になるとは限りません。次の担当Bが開いたときにAの状態で操作できるなら、本人と権限の対応が崩れます。

定められたログアウトを行い、必要に応じたセッションの無効化や端末の利用終了手順を使います。自動的に長期間状態を残す設定が共有端末に適するかも確認します。ブラウザの画面を閉じる動作と、サービス側の認証状態を終える動作は別です。

<span id="ip-web-communication-cache"></span>

## キャッシュは、以前得た結果を再利用する

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-3-ip-web-communication">キャッシュ</a>は、一度得た情報を保存して後の処理で再利用する仕組みです。ブラウザのキャッシュや中継する装置のキャッシュなどがあり、毎回すべてを取り直す負担を減らします。一方、再利用の条件や更新確認が適切でなければ、変更前の内容が見えることがあります。

キャッシュとCookieは別のものです。キャッシュは応答などの再利用、Cookieは条件に応じて要求に添えるデータの保存・送信に関わります。どちらもブラウザにデータが残る場合があるため似て見えますが、目的と動作は異なります。

<span id="ip-web-communication-example-3"></span>

## 例題3　更新後も以前の案内が見える

担当者が公開案内を更新しましたが、一部の利用者に古い内容が表示されます。公開サーバの記録が新しい一方、キャッシュした結果を使っている可能性があるなら、キャッシュの有効期間や再検証の条件を調べます。データが古く見えるという症状だけで、更新処理が必ず失敗したとは判断できません。

逆に、別の端末でも同じ更新漏れが確認され、公開先自体に古い内容が残っているなら、キャッシュだけを消しても根本は変わりません。保存されている場所と観測した結果を対応させ、原因候補を切り分けることが大切です。

<section class="ip-visual-lab" data-ip-lab id="ip-web-communication-visual-lab"><h3>同じ「表示できない」を、処理段階で分ける</h3><p>画面の見た目に加え、どんな応答や記録があるかを条件にします。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-web-communication-case">比べる条件</label><select id="ip-web-communication-case" data-ip-lab-choice><option value="0">DNSで宛先を調べられない</option><option value="1">404の応答が返る</option><option value="2">以前の内容が表示される</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="名前の照会が失敗しているため、DNS設定や名前の記録などを調べます。Webページが出ないという見た目だけで、サーバの電源が落ちたと確定することはできません。"><figure id="ip-web-communication-web-0" data-ip-visual-type="artifact"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="Webページの本文を受け取る前の段階です。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="18" y="17" width="324" height="198" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="28" y="27" width="304" height="34" rx="4" fill="var(--blue)" stroke="currentColor"/><text x="39" y="50" font-size="17" text-anchor="start" fill="currentColor">https://予約サイト / help</text><text x="42" y="103" font-size="24" text-anchor="start" fill="currentColor">名前の照会が失敗</text><path d="M42 123h245m-245 25h204m-204 25h225" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>Webページの本文を受け取る前の段階です。</figcaption></figure><p>名前の照会が失敗しているため、DNS設定や名前の記録などを調べます。Webページが出ないという見た目だけで、サーバの電源が落ちたと確定することはできません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="HTTPの応答が返っています。通信が一切成立しない状態とは異なり、URLのパス、公開先、移転などを確認する手掛かりです。" hidden><figure id="ip-web-communication-web-1" data-ip-visual-type="artifact"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="HTTPの要求に対して対象なしという応答を受けています。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="18" y="17" width="324" height="198" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="28" y="27" width="304" height="34" rx="4" fill="var(--blue)" stroke="currentColor"/><text x="39" y="50" font-size="17" text-anchor="start" fill="currentColor">https://予約サイト / help</text><text x="42" y="103" font-size="24" text-anchor="start" fill="currentColor">404  対象なし</text><path d="M42 123h245m-245 25h204m-204 25h225" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>HTTPの要求に対して対象なしという応答を受けています。</figcaption></figure><p>HTTPの応答が返っています。通信が一切成立しない状態とは異なり、URLのパス、公開先、移転などを確認する手掛かりです。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="保存済みの応答を再利用している場合があります。ブラウザや中継先のキャッシュ、更新日時などを確認します。画面が古いことだけでデータベースの更新失敗とは決めません。" hidden><figure id="ip-web-communication-web-2" data-ip-visual-type="artifact"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="キャッシュした内容を表示する状態の学習例です。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="18" y="17" width="324" height="198" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="28" y="27" width="304" height="34" rx="4" fill="var(--blue)" stroke="currentColor"/><text x="39" y="50" font-size="17" text-anchor="start" fill="currentColor">https://予約サイト / help</text><text x="42" y="103" font-size="24" text-anchor="start" fill="currentColor">保存済みの内容を表示</text><path d="M42 123h245m-245 25h204m-204 25h225" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>キャッシュした内容を表示する状態の学習例です。</figcaption></figure><p>保存済みの応答を再利用している場合があります。ブラウザや中継先のキャッシュ、更新日時などを確認します。画面が古いことだけでデータベースの更新失敗とは決めません。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>DNSで宛先を調べられない</dt><dd>名前の照会が失敗しているため、DNS設定や名前の記録などを調べます。Webページが出ないという見た目だけで、サーバの電源が落ちたと確定することはできません。</dd><dt>404の応答が返る</dt><dd>HTTPの応答が返っています。通信が一切成立しない状態とは異なり、URLのパス、公開先、移転などを確認する手掛かりです。</dd><dt>以前の内容が表示される</dt><dd>保存済みの応答を再利用している場合があります。ブラウザや中継先のキャッシュ、更新日時などを確認します。画面が古いことだけでデータベースの更新失敗とは決めません。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

## 自力で確認　確認した段階と未確認の段階を分ける

ホスト名の照会は成功し、HTTPSの証明書の検証も成功しました。しかし、ログイン済みの人だけが使えるページで閲覧拒否の応答が返りました。この記録から、DNSが正常だから権限もあると言ってよいでしょうか。次にどの情報を確かめますか。

<details><summary>役割ごとの解答を読む</summary><p>権限があるとは言えません。名前の照会、相手や通信の検証、利用者の認証・認可は別の仕事です。どの利用者として認証されているか、その利用者に対象ページを読む権限があるか、対象の公開設定はどうなっているかなどを確認します。DNSやTLSの成功を、業務上の権限の証拠に置き換えません。</p></details>

## 復習

URLの指定、DNSによる照会、HTTPSによる通信の保護、HTTPの要求と応答、Cookieやセッションによる利用状態、キャッシュによる再利用を分けて説明します。一つの成功から別の役割の成功まで推測せず、記録の対象に合わせて判断します。


## 出典と学習の範囲

[IPA「ITパスポート試験シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の該当項目を基にした独自教材です。出題範囲と用語例の確認日：2026年11月28日。例題の名称・記録・金額は学習用に作成しています。

- [MDN：ドメイン名の仕組み](https://developer.mozilla.org/ja/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name)（確認日：2026年11月28日）。
