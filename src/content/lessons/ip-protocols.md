---
{
  "stableId": "ip-protocols",
  "qualification": "it-passport",
  "title": "TCP/IP・名前解決とインターネット",
  "description": "代表的なプロトコルの役割を説明する。アドレスと名前の関係を理解する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 66,
  "minutes": 73,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 22,
  "syllabus": [
    59,
    60
  ],
  "objectives": [
    "代表的なプロトコルの役割を説明する",
    "アドレスと名前の関係を理解する"
  ],
  "prerequisite": "LANの機器と、IPアドレス・ゲートウェイの役割を学習済みであること。",
  "keywords": [
    "DNS",
    "DHCP",
    "TCP",
    "TLS"
  ],
  "glossary": [
    {
      "term": "DNS",
      "definition": "ドメイン名に対応するIPアドレス等の情報を調べる仕組み。"
    },
    {
      "term": "DHCP",
      "definition": "IPアドレスなどのネットワーク設定情報を自動的に配布する仕組み。"
    },
    {
      "term": "TCP",
      "definition": "順序制御や再送等により信頼性のある転送を提供するプロトコル。"
    },
    {
      "term": "TLS",
      "definition": "通信の暗号化や相手の認証、改ざん検出等を支えるプロトコル。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "dns",
      "term": "DNS"
    },
    {
      "id": "dhcp",
      "term": "DHCP"
    },
    {
      "id": "tcp",
      "term": "TCP"
    },
    {
      "id": "tls",
      "term": "TLS"
    },
    {
      "id": "udp",
      "term": "UDP",
      "definition": "User Datagram Protocolの略です。接続を確立せずにデータを送り、到達や順序はプロトコル自体では保証しません。"
    },
    {
      "id": "nat",
      "term": "NAT",
      "definition": "Network Address Translationの略です。通信の途中でIPアドレスを変換し、内部ネットワークと外部の間の通信などに用います。"
    }
  ]
}
---

## 通信の約束を階層に分ける

通信する機器が、どの形式の情報をどの順で送り合うかという約束がプロトコルです。相手へ届ける仕事は、物理的な伝送、ネットワーク間の転送、アプリケーション間の受渡しなどへ分けられます。役割を階層に分けると、一部の方式を変えるときも、ほかの役割を整理して考えられます。

IPは宛先などを基にパケットを転送します。その上で<a class="lesson-term" data-lesson-term href="#lesson-term-tcp">TCP</a>は接続、順序、再送などを管理し、連続するデータを渡します。<a class="lesson-term" data-lesson-term href="#lesson-term-udp">UDP</a>は同じ接続管理や再送を提供しないため、必要な制御は用途に応じて上位で考えます。ポート番号は、同じ端末のどの処理へ渡すかを区別する手掛かりです。

## アドレスとネットワーク

IPv4は32ビット、IPv6は128ビットのアドレスを用います。サブネットマスクはIPv4のネットワーク部分等を示します。プライベートアドレスを外部通信へ対応させる<a class="lesson-term" data-lesson-term href="#lesson-term-nat">NAT</a>等の仕組みがあります。<a class="lesson-term" data-lesson-term href="#lesson-term-dhcp">DHCP</a>はIPアドレスなどの設定情報を配布します。<a class="lesson-term" data-lesson-term href="#lesson-term-dns">DNS</a>はドメイン名からアドレス等の情報を調べる仕組みです。IPアドレスだけから利用者本人を常に一意に特定できるとは限りません。

## Webとメール

HTTPはWebのデータ転送、HTTPSは<a class="lesson-term" data-lesson-term href="#lesson-term-tls">TLS</a>等により通信を保護するWeb接続です。TLSは暗号化、相手の認証、改ざん検出等を支えますが、接続先の内容や商取引の安全性を保証しません。SMTPはメールの転送、POPやIMAPは受信・参照の方式に関係します。FTPはファイル転送の方式ですが、認証情報等をどう保護するかを確認します。

## 例：URLを開くまで

URLのホスト名をDNSで調べ、接続先へ通信し、HTTPSなら証明書等を検証してWebの内容を取得します。キャッシュやCDNは応答や配信を助けますが、古い情報の扱いも必要です。検索サービス、メール、SNS、オンライン会議などは、これらの基盤とアプリケーションの組合せで成り立ちます。


<span id="ip-protocols-upgrade-teaching"></span>

## 名前、接続、要求の三つを別々に読む

通信プロトコルは、異なる機器が情報をやり取りするための約束です。相手を指定する仕組み、情報を運ぶ仕組み、業務の要求と応答を表す仕組みは、それぞれ担当する範囲が違います。同じWeb利用に複数のプロトコルが関わるのは、一つの約束だけで全てを処理しているわけではないためです。

基本例では、URLに含まれるホスト名からDNSで宛先に関する情報を調べます。DNSはWebページの本文を送る仕組みではありません。宛先への通信を準備し、HTTPSなら相手の証明書などを検証したうえで暗号化された通信を使い、HTTPの要求に対する結果を受け取ります。この順序は学習用の単純化であり、キャッシュやHTTPの版によって処理の細部は変わります。

次に、メールの送受信を考えます。SMTPはメールの送信やサーバ間の配送に使い、POPやIMAPは受信したメールを利用する方法に関わります。Webメールで利用者がブラウザを使っている場合、ブラウザとサービスの間にはHTTPも関係します。画面の見た目だけで、裏側の全ての通信が同じプロトコルだとは判断できません。

機器のIP設定を自動で受け取るDHCPと、名前から宛先情報を調べるDNSも別です。IP設定を受け取れたとしても、名前解決が正しいとは限りません。試験の短い文章では「何を依頼し、何が返るのか」を主語と動作へ分けると、似た略語を役割で選べます。Webの処理を一つの記録で追う練習は、[Web通信の章](../ip-web-communication/)へ進みます。

<figure id="ip-protocols-request-order" data-ip-visual-type="timeline"><svg viewBox="0 0 360 210" width="720" height="420" role="img" aria-label="初回のWeb利用を単純化した学習順序です。キャッシュやHTTPの版などによって実際の処理は異なります。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M28 80h300" fill="none" stroke="currentColor" stroke-width="2"/><path d="M45.0 69v23" fill="none" stroke="currentColor" stroke-width="2"/><text x="45.0" y="53" font-size="18" text-anchor="middle" fill="currentColor">①</text><text x="45.0" y="123" font-size="18" text-anchor="middle" fill="currentColor">名前を</text><text x="45.0" y="148" font-size="18" text-anchor="middle" fill="currentColor">調べる</text><path d="M177.5 69v23" fill="none" stroke="currentColor" stroke-width="2"/><text x="177.5" y="53" font-size="18" text-anchor="middle" fill="currentColor">②</text><text x="177.5" y="123" font-size="18" text-anchor="middle" fill="currentColor">接続を</text><text x="177.5" y="148" font-size="18" text-anchor="middle" fill="currentColor">準備する</text><path d="M310.0 69v23" fill="none" stroke="currentColor" stroke-width="2"/><text x="310.0" y="53" font-size="18" text-anchor="middle" fill="currentColor">③</text><text x="310.0" y="123" font-size="18" text-anchor="middle" fill="currentColor">要求と</text><text x="310.0" y="148" font-size="18" text-anchor="middle" fill="currentColor">応答</text></svg><figcaption>初回のWeb利用を単純化した学習順序です。キャッシュやHTTPの版などによって実際の処理は異なります。</figcaption></figure>

<section class="ip-visual-lab" data-ip-lab id="ip-protocols-visual-lab"><h3>失敗した段階を記録から読む</h3><p>見えているエラーが、どの約束のどの処理に関わるかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-protocols-case">比べる条件</label><select id="ip-protocols-case" data-ip-lab-choice><option value="0">名前解決で失敗</option><option value="1">証明書の検証で失敗</option><option value="2">HTTPの要求へ応答</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="名前から宛先を調べる段階で失敗しているなら、DNSの設定や記録などを確認します。Webサーバの画面が出ないことだけから、サーバ本体の停止とは決められません。"><figure id="ip-protocols-protocol-0" data-ip-visual-type="spatial"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="端末、ルーター、サーバの実際の接続対象を分け、問題が起こる区間を確認します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="20" y="80" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="27" y="86" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M12 141h106l-9 9H21z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="235" y="65" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="84" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="97" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="116" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="129" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="148" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="140" y="98" width="54" height="32" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M145 98l-8 -24m52 24l8 -24" fill="none" stroke="currentColor" stroke-width="2"/><text x="65" y="183" font-size="18" text-anchor="middle" fill="currentColor">端末</text><text x="167" y="162" font-size="18" text-anchor="middle" fill="currentColor">ルーター</text><text x="274" y="183" font-size="18" text-anchor="middle" fill="currentColor">サーバ</text><path d="M110 113L139 113l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><path d="M195 113L235 113l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><path d="M204 99l19 27m0 -27l-19 27" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="224" font-size="20" text-anchor="middle" fill="currentColor">LANの外の経路を点検</text></svg><figcaption>端末、ルーター、サーバの実際の接続対象を分け、問題が起こる区間を確認します。</figcaption></figure><p>名前から宛先を調べる段階で失敗しているなら、DNSの設定や記録などを確認します。Webサーバの画面が出ないことだけから、サーバ本体の停止とは決められません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="名前解決や通信ができても、証明書の対象名や有効期間などが合わなければ安全な相手確認は完了しません。警告を無視して情報を送る方法で解決したとは扱いません。" hidden><figure id="ip-protocols-protocol-1" data-ip-visual-type="artifact"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="証明書は対象名、有効期間、信頼する発行者などを検証する資料です。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="65" y="28" width="225" height="155" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="180" y="60" font-size="23" text-anchor="middle" fill="currentColor">証明書</text><text x="83" y="99" font-size="18" text-anchor="start" fill="currentColor">対象名：予約サイト</text><text x="83" y="132" font-size="18" text-anchor="start" fill="currentColor">有効期間：確認する</text><text x="180" y="220" font-size="19" text-anchor="middle" fill="currentColor">警告を無視して進めない</text></svg><figcaption>証明書は対象名、有効期間、信頼する発行者などを検証する資料です。</figcaption></figure><p>名前解決や通信ができても、証明書の対象名や有効期間などが合わなければ安全な相手確認は完了しません。警告を無視して情報を送る方法で解決したとは扱いません。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="HTTPの404応答を受けたなら、その要求に応答が返っています。通信が全く届かない状態と区別し、URLや対象の公開状態を確認します。" hidden><figure id="ip-protocols-protocol-2" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-protocols-protocol-2-caption"><table><caption id="ip-protocols-protocol-2-caption">Webの応答記録</caption><thead><tr><th scope="col">段階</th><th scope="col">記録</th></tr></thead><tbody><tr><td>名前解決</td><td>成功</td></tr><tr><td>HTTPSの検証</td><td>成功</td></tr><tr><td>HTTP応答</td><td>404：対象なし</td></tr></tbody></table></div><figcaption>要求先の資源が存在しない応答の例です。</figcaption></figure><p>HTTPの404応答を受けたなら、その要求に応答が返っています。通信が全く届かない状態と区別し、URLや対象の公開状態を確認します。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>名前解決で失敗</dt><dd>名前から宛先を調べる段階で失敗しているなら、DNSの設定や記録などを確認します。Webサーバの画面が出ないことだけから、サーバ本体の停止とは決められません。</dd><dt>証明書の検証で失敗</dt><dd>名前解決や通信ができても、証明書の対象名や有効期間などが合わなければ安全な相手確認は完了しません。警告を無視して情報を送る方法で解決したとは扱いません。</dd><dt>HTTPの要求へ応答</dt><dd>HTTPの404応答を受けたなら、その要求に応答が返っています。通信が全く届かない状態と区別し、URLや対象の公開状態を確認します。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<figure id="ip-protocols-request-specimen" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-protocols-request-specimen-caption"><table><caption id="ip-protocols-request-specimen-caption">要求と応答で見る場所</caption><thead><tr><th scope="col">資料の項目</th><th scope="col">意味</th><th scope="col">切り分ける対象</th></tr></thead><tbody><tr><td>URLのホスト名</td><td>接続先を名前で指定</td><td>DNSによる名前解決</td></tr><tr><td>HTTPSの証明書</td><td>相手と名前の対応を検証</td><td>証明書・時刻・信頼関係</td></tr><tr><td>HTTPの応答状態</td><td>要求に対する結果</td><td>対象の有無・認証・サーバ処理</td></tr></tbody></table></div><figcaption>どの段階の情報かを読み、名前解決、暗号化、Webの処理を取り違えないようにします。</figcaption></figure>


## まとめ

名前を調べる、設定を配る、転送する、保護するという役割で略語を整理します。

## 名前を引き、接続し、要求を送る

新しい端末をネットワークにつなぐと、DHCPでIPアドレスや既定ゲートウェイなどの設定を受け取る構成があります。利用者がURLを入力すると、DNSで名前を接続先の情報に対応付け、接続後にHTTPの要求を送ります。名前が引けない場合と、名前は引けるがサービスが応答しない場合とでは、調べる箇所が違います。

TCPは順序や再送を扱う通信に使われます。UDPはその仕組みを持たず、遅延の少なさを重視する用途などで利用されます。用途によってはアプリ側が必要な信頼性を補います。単に「UDPだから速い」「TCPだから絶対失われない」と決めつけないようにします。

HTTPSはTLSを用い、証明書を適切に検証した接続では相手の確認と経路上の保護に役立ちます。サービスの内容自体が正しいことは別です。メールでも、SMTPは送信・配送、IMAPはサーバ上のメールの参照・管理というように、通信で果たす役割から判断します。

<details><summary>DHCPでIPアドレスを取得できれば、名前解決も確認済み？</summary><p>端末の設定を受け取ることと、宛先名の情報をDNSで引けることは別です。</p></details>

## ブラウザでページを開くまでの通信を追う

新しい端末をLANに接続し、名前で社内Webページを開きます。DHCPを利用する構成なら、端末はIPアドレスなどの設定を受け取ります。DNSはWebサイト名を接続先のIPアドレスに対応づけます。その接続先と通信を始め、HTTPSならTLSで通信相手の確認や保護を行った上で、HTTPの要求・応答をやり取りします。IPアドレスで到達できるのに名前から接続先が分からないなら、最初にDNS側の問題を切り分けます。

<figure id="ip-protocols-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="DHCP：端末のネットワーク設定、DNS：サイト名から接続先を取得、TLS：通信相手を確認し保護、HTTP：ページを要求し応答を受ける"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">DHCP：端末のネットワーク設定</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">DNS：サイト名から接続先を取得</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">TLS：通信相手を確認し保護</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">HTTP：ページを要求し応答を受ける</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>端末側の設定、名前解決、通信の保護、Webの内容交換を分けて追います。</figcaption></figure>

## 送るものと優先する性質から方式を選ぶ

メールを送る際のサーバへの受渡しにはSMTPを使います。複数端末でサーバ上のメールを参照して既読状態も共有する運用にはIMAPが適しています。POPでもサーバにコピーを残す構成はありますが、IMAPと同じ同期の使い方とは限りません。

TCPは、順序の整った信頼できるバイト列をアプリケーションへ渡す仕組みを持ちます。UDPにはTCPと同じ再送や順序保証がなく、アプリケーション側が用途に応じて必要な制御を考えます。配信方式を判断するときは「消えたデータを必ず待つ方がよいか」「遅れて届いたデータを使うか」を分けます。VPNはネットワーク間や端末とネットワークの間に論理的な通路を作ります。接続できても、どの社内情報へアクセスしてよいかは別の権限の問題です。

## 層をたどると、正常な区間を切り分けられる

Web画面を開くとき、アプリケーションのHTTP要求はトランスポート層で通信に載せられ、インターネット層のIPでネットワーク間を渡り、目の前のLANではイーサネットや無線LANが運びます。例えば同じ端末から別のWebサービスを利用できるなら、少なくともその経路で物理的な接続とIPの通信は使えています。対象サービスだけ反応しないときは、名前解決、接続先のアプリケーション、サービスを指定するポート番号などへ調査を絞れます。ポート番号は通信先の機器の中で、どのサービスとの通信かを識別する手掛かりです。

OSI基本参照モデルでは、信号を伝える物理層、同じ区間でフレームを運ぶデータリンク層、ネットワーク間を扱うネットワーク層、端点間の通信を扱うトランスポート層、対話を管理するセション層、データ表現を扱うプレゼンテーション層、アプリケーションに機能を提供するアプリケーション層の七つに分けます。TCP/IPの四層モデルでは、下の物理・データリンクに当たる働きをネットワークインタフェース層に、上のセション・表現・サービスに当たる働きをアプリケーション層にまとめて考えることが多く、対応は機能の概略です。実際の通信方式が必ず七つの独立した処理に分かれて実装されるわけではありません。

<figure id="ip-protocols-figure-2"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="Webの要求と応答：アプリケーション、端点間の通信：トランスポート、別ネットワークへ運ぶ：IP、目の前の通信区間：LAN"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">Webの要求と応答：アプリケーション</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">端点間の通信：トランスポート</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">別ネットワークへ運ぶ：IP</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">目の前の通信区間：LAN</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>同じWeb接続を上位からたどると、サービスの処理と通信経路の働きを切り分けられます。</figcaption></figure>

複数の機器で記録時刻を比較したい場合、NTPで時刻を合わせれば、時計のずれによる並びの誤りを減らせます。FTPはファイル転送のためのプロトコルです。保護が必要なデータでは、サービスの通信が暗号化される構成かを確認します。メールではMIMEにより添付などのデータの種類や表現を扱えます。多数の利用者に同報する場合、宛先を互いに知らせる必要があるかを考えます。CCは受信者から見え、BCCは通常、他の受信者にその宛先を表示しません。

## 移動先の接続と契約の条件を読む

携帯電話で接続中に電車が移動し、使う基地局が変わっても通信を引き継ぐのがハンドオーバーです。契約している事業者の網の外で、提携先の網を使うのがローミングです。前者は通信を引き継ぐ技術、後者は他の事業者のサービスを使う仕組みに着目します。SIMは契約や加入者に関わる情報を扱い、eSIMでは対応端末にプロファイルを追加できます。電話番号を保ったまま契約先を変えるMNPは別の手続です。MVNOは他社の移動通信網を利用してサービスを提供する事業者、ISPはインターネットへの接続を提供する事業者です。

1か月の転送量が2 GBで、従量制は基本料300円に1 GB当たり200円を加える、定額制は月1,000円とします。同じ品質でほかの料金を無視すれば、2 GBでは従量制700円、4 GBでは従量制1,100円なので定額制のほうが安くなります。パケット通信では情報を小さな単位に分けて伝送しますが、契約の課金単位が必ずパケット数とは限りません。上限超過で速度制限がある場合は、費用の比較と別に利用可能な速度も確認します。

<span id="textbook-protocols"></span>

<span id="ip-protocols-source-reasoning"></span>

## 接続の記録を、設定から名前、要求までたどる

Webを開くときは、ネットワーク参加の設定、相手の名前、相手との通信、利用者の権限という段階を分けます。記録が残った順に、分かったことと、まだ確認していないことを並べます。

| 記録 | 分かること | まだ分からないこと |
| --- | --- | --- |
| DHCPでIP、経路、DNSの設定を取得 | 接続用の設定が渡された | 外のサービスへ届くか |
| DNSがサイト名に対応するアドレスを応答 | 名前を解決できた | 接続や本人確認が成功するか |
| TLSで証明書の名前等を検証して接続 | その名前への保護された通信を開始 | 利用者に閲覧権限があるか |
| HTTPで認証を要求する応答 | Webの要求に応答が返った | 利用者の認証と権限 |

DNSが成功しても閲覧権限は得ていません。また、証明書の名前はURLのホスト名と照合します。URLのパスや入力したパスワードをDNSが照合するわけではありません。エラーの段階に合う記録を調べ、正常と分かったところまで設定し直さないようにします。

**異なる記録を読む。** DNSは正常ですが、証明書の対象名がURLのホスト名と一致しません。何を確認し、認証情報の入力はどう扱いますか。

<details><summary>解答と確認範囲を読む</summary>
<p>URL、正しい接続先の案内、サーバが提示した証明書の対象名や設定を確認します。接続先の確認が済むまで認証情報の入力を控えます。DNSでアドレスが得られたことだけでは、証明書の不一致を解消できません。</p>
</details>

## 接続、名前解決、認証を別々の成功条件として読む

社内で新しい端末を使い始めます。無線に接続できたこと、サービス名から接続先を調べられたこと、サーバに届いたこと、サービスにログインできたことはそれぞれ別の確認です。

<figure id="ip-protocols-figure-3"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="設定、DHCPなどで端末を設定。名前、DNSで接続先を調べる。通信、接続し相手の証明書を確認。利用、HTTP応答と操作権限を確認"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">設定</text><text x="126" y="29" fill="currentColor" font-size="14">DHCPなどで端末を設定</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">名前</text><text x="126" y="83" fill="currentColor" font-size="14">DNSで接続先を調べる</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">通信</text><text x="126" y="137" fill="currentColor" font-size="14">接続し相手の証明書を確認</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">利用</text><text x="126" y="191" fill="currentColor" font-size="14">HTTP応答と操作権限を確認</text></svg><figcaption>画面でサービスを開けない場合、どの段階まで成功したかを確かめます。</figcaption></figure>

<span id="protocols-textbook-skill-1"></span>

### 端末の設定と名前の問い合わせを分ける

DHCPは端末にIPアドレスなどの通信設定を渡す仕組みです。DNSは名前に対応する情報を調べる仕組みで、端末自身の設定を割り当てる役割とは異なります。ある端末で通信設定が得られず、別の端末ではサービス名を調べられるなら、新しい端末側の接続・設定を先に確認します。反対に、接続先の住所が分かる場合だけ通信できる状況なら、名前解決の設定やサービスを点検します。

<span id="protocols-textbook-skill-2"></span>

### 転送の性質とアプリの役割を切り分ける

IPは別のネットワークへパケットを届ける役割を担います。TCPは順序や届かなかったデータの再送などを扱います。UDPではそのような配送保証をプロトコル自身は提供せず、用途に応じてアプリが扱います。HTTPは文書の要求と応答などを取り決めるアプリケーション層のプロトコルです。TLSを使うHTTPSでは通信の機密性や相手の確認を支えますが、ログイン後にどの操作が許されるかはサービス側の権限で決まります。

<span id="protocols-textbook-skill-3"></span>

### 送るメールと受け取ったメールを分ける

送信用にはSMTPを使います。受信側でサーバ上のメールと状態を複数端末で共有したいときはIMAPが使われます。POPはサーバからメールを取得する仕組みで、端末の設定によってサーバにコピーを残す場合もあります。端末で時計が大きくずれていると有効期間の確認やログの比較に影響することがあります。NTPは時計を合わせるために使うので、名前解決とは役割が異なります。

<span id="protocols-textbook-skill-4"></span>

### 携帯通信の切替えと契約を区別する

移動中に接続する基地局が変わって通信を続けるのがハンドオーバーです。契約先とは別の通信事業者の網を利用するローミングとは判断の基準が違います。料金の問題では、固定料金に含まれる量、超過分の単価、丸め単位を先に読みます。5 GBまで2,000円、超過分が1 GB当たり400円で、7 GB使うなら2,000＋2×400＝2,800円です。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　社内と自宅で既読・未読を同じ状態に保ちたい。送信に使う仕組みと、受信側で状態を共有する仕組みを答えてください。

送信用はSMTPです。サーバ上のメールや状態を複数端末で共有したい場合はIMAPが適します。

</details>

**復習の目安**　通信の各段階とプロトコルを対応させ、成功した部分と追加で調べる部分を説明できます。

<section class="guided-lesson" id="guided-ip-protocols" aria-labelledby="ip-protocols-guided-title">
<h3 id="ip-protocols-guided-title">途中で確認　名前の解決と通信の保護</h3>
<p id="ip-protocols-guided-prompt">ブラウザがサーバの名前から接続先のIPアドレスを得た後、Web通信の内容を保護します。二つの役割の組合せはどれですか。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="接続先を知る作業と、接続後のデータを保護する作業を分けます。" aria-labelledby="ip-protocols-guided-title" aria-describedby="ip-protocols-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-protocols-guided-answer" value="correct"> 名前から接続先を調べるのがDNS、Web通信を保護するのがHTTPS</label>
<label><input type="radio" name="ip-protocols-guided-answer" value="choice-1"> 名前から接続先を調べるのがHTTPS、Web通信を保護するのがDNS</label>
<label><input type="radio" name="ip-protocols-guided-answer" value="choice-2"> どちらも同じ役割で、名前が分かれば通信の保護も済む</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>DNSで名前に対応するIPアドレスを調べます。HTTPSはTLSを使い、Web通信の暗号化などを行います。接続先のIPアドレスを知るだけでは、送るデータの保護はできません。</p>
</details>
</section>
