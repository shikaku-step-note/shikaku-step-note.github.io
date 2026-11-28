---
{
  "stableId": "ip-addressing",
  "qualification": "it-passport",
  "title": "IPアドレスとゲートウェイの役割",
  "description": "IPアドレスとゲートウェイの役割を、仕組み・判断の手順・条件を変えた例題から学びます。図解と入力式練習を備えたITパスポートの無料教材です。",
  "order": 65,
  "minutes": 65,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 22,
  "syllabus": [
    58,
    60
  ],
  "objectives": [
    "端末の設定票からアドレス・範囲・中継先を区別する",
    "同じネットワークと外部への通信を条件付きで判断する"
  ],
  "prerequisite": "LANの機器と通信経路を学習済みであること。",
  "keywords": [
    "IPアドレス",
    "プライベートIP",
    "ゲートウェイ",
    "サブネットマスク",
    "DHCP"
  ],
  "glossary": [
    {
      "term": "デフォルトゲートウェイ",
      "definition": "別のネットワークへ送るときなどに利用する既定の中継先。"
    },
    {
      "term": "プライベートアドレス",
      "definition": "内部ネットワークで利用するために定められたアドレス範囲。"
    },
    {
      "term": "NAT",
      "definition": "ネットワークの境界などでIPアドレスを変換する仕組み。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-1-ip-addressing",
      "term": "デフォルトゲートウェイ"
    },
    {
      "id": "ip-2-ip-addressing",
      "term": "プライベートアドレス"
    },
    {
      "id": "ip-3-ip-addressing",
      "term": "NAT"
    }
  ]
}
---

<span id="ip-addressing-teaching"></span>


## IPアドレスは、通信の相手を区別するための情報

IPアドレスは、IPで通信する機器の接続先を区別するための情報です。人が読みやすいホスト名とは役割が異なり、名前から宛先情報を調べる仕組みにはDNSを使います。端末をネットワークへ接続するときは、自分のIPアドレスだけでなく、同じネットワークの範囲や、外へ送る中継先なども必要になります。

IPv4のアドレスは32ビットで表し、一般に8ビットずつ四つへ区切った値をドットで並べます。IPv6は128ビットのアドレスを使います。文字列が長いか短いかではなく、アドレスを表す仕組みの違いとして理解します。本章ではIPv4の簡単な設定例を使い、誰が何のためにどの設定を使うかを読みます。

<span id="ip-addressing-configuration-reading"></span>

## 自分の住所と、外へ渡す先を区別する

端末のIPアドレスは、自分の接続を区別する値です。サブネットマスクやプレフィックスは、アドレスのうちネットワークを表す範囲を判断するために使います。<a class="lesson-term" data-lesson-term href="#lesson-term-ip-1-ip-addressing">デフォルトゲートウェイ</a>は、別のネットワークへ向かうときなどに利用する中継先です。DNSサーバは、名前に対応する情報を調べるための相手なので、ゲートウェイとは役割が異なります。

<figure id="ip-addressing-configuration" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-addressing-configuration-caption"><table><caption id="ip-addressing-configuration-caption">端末の設定票（学習例）</caption><thead><tr><th scope="col">設定項目</th><th scope="col">値</th><th scope="col">用途</th></tr></thead><tbody><tr><td>IPアドレス</td><td>192.168.10.20</td><td>端末の通信上の住所</td></tr><tr><td>サブネットマスク</td><td>255.255.255.0</td><td>同じネットワークの範囲の判断</td></tr><tr><td>デフォルトゲートウェイ</td><td>192.168.10.1</td><td>別のネットワークへ送る先</td></tr><tr><td>DNSサーバ</td><td>管理者から指定された値</td><td>名前に対応する情報を調べる先</td></tr></tbody></table></div><figcaption>住所、範囲、外への中継先、名前の照会先は別の設定です。この票は実在のネットワークの設定指示ではありません。</figcaption></figure>

この例の192.168.10.20とマスク255.255.255.0は、先頭の192.168.10の部分で同じネットワークを判断する簡単な条件です。同じ範囲のプリンタへ送るのか、異なる範囲の拠点へ送るのかによって、使う経路が変わります。すべてのマスクで先頭三つを比べればよいわけではありません。ここで使う規則を、別のマスクの例へ無条件に移さないようにします。

<span id="ip-addressing-example-1"></span>

## 例題1　同じネットワークの相手へ送る

端末が192.168.10.20、相手のプリンタが192.168.10.50、両者のマスクが255.255.255.0です。ネットワークを表す192.168.10の部分が一致するため、この例では同じネットワークです。LAN内の通信に必要な相手の情報を調べ、スイッチなどを通じて届けます。

IPアドレスとMACアドレスは同じものではありません。IPアドレスはネットワーク間の配送にも関わり、MACアドレスはLANのリンクで機器を識別するために使われます。二つの値が必要になることを、住所が二種類あるから矛盾と考える必要はありません。役割の層が違うためです。

<figure id="ip-addressing-routing-space" data-ip-visual-type="spatial"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="同じネットワークの相手へ直接届ける処理と、外の相手へルーターを経由する処理を分けます。図の線は物理的な距離の縮尺ではありません。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="20" y="80" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="27" y="86" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M12 141h106l-9 9H21z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="235" y="65" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="84" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="97" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="116" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="129" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="148" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="140" y="98" width="54" height="32" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M145 98l-8 -24m52 24l8 -24" fill="none" stroke="currentColor" stroke-width="2"/><text x="65" y="183" font-size="18" text-anchor="middle" fill="currentColor">端末</text><text x="167" y="162" font-size="18" text-anchor="middle" fill="currentColor">ルーター</text><text x="274" y="183" font-size="18" text-anchor="middle" fill="currentColor">サーバ</text><path d="M110 113L139 113l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><path d="M195 113L235 113l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="224" font-size="20" text-anchor="middle" fill="currentColor">端末 → 中継 → 接続先</text></svg><figcaption>同じネットワークの相手へ直接届ける処理と、外の相手へルーターを経由する処理を分けます。図の線は物理的な距離の縮尺ではありません。</figcaption></figure>

<span id="ip-addressing-example-2"></span>

## 例題2　末尾が同じでも、別のネットワークへ送る

同じ端末から192.168.20.50へ送ります。先頭の192.168.10と192.168.20が異なるので、同じマスクの条件では別のネットワークです。末尾50が同じだから近い相手だ、と判断してはいけません。端末は適切な経路、通常は設定されたデフォルトゲートウェイなどへ渡します。

ゲートウェイの設定が誤っていても、同じLANのプリンタには届く場合があります。LAN内が使える事実だけでは、外へ出る経路が正しいと確認したことになりません。設定票、接続先、成功した経路を対応させると、調べる場所を絞れます。

## プライベートとグローバルは、利用する範囲の違い

IPv4の<a class="lesson-term" data-lesson-term href="#lesson-term-ip-2-ip-addressing">プライベートアドレス</a>には、10.0.0.0～10.255.255.255、172.16.0.0～172.31.255.255、192.168.0.0～192.168.255.255など、内部利用のために定められた範囲があります。異なる組織がそれぞれの内部で同じ値を使うこともできます。このアドレスのまま、インターネット全体で一意な宛先として直接扱うわけではありません。

グローバルアドレスは、インターネットで通信先を区別するためのアドレスです。内部のプライベートアドレスから外へ通信する際には、<a class="lesson-term" data-lesson-term href="#lesson-term-ip-3-ip-addressing">NAT</a>などのアドレス変換が使われる構成があります。IPv4ではポート番号も用いて複数端末の通信を区別する方法があります。アドレス変換があることだけで、安全な認証やアプリケーションの対策が全て済むわけではありません。

<span id="ip-addressing-example-3"></span>

## 例題3　違う組織で同じ内部アドレスが使われる

店舗Aと店舗Bが、それぞれ独立した内部LANで192.168.10.20を使っていても、ただちに矛盾とは限りません。別々の範囲で使っているからです。しかし両LANを同じ範囲として直接つなぐなら、重複アドレスが通信の識別を妨げます。接続計画では範囲の設計や必要な変換を見直します。

この例から、数字そのものだけでなく、どのネットワーク内で何を識別する値かを読む必要があると分かります。管理者から受け取った設定を無断で変更せず、重複の有無や割当方法を確認します。DHCPで自動配布している場合は、IPアドレス等の設定を手作業で毎回決める方式とは運用が異なります。

<section class="ip-visual-lab" data-ip-lab id="ip-addressing-visual-lab"><h3>宛先を変え、同じ範囲か外の範囲か判断する</h3><p>この例はマスク255.255.255.0に固定しています。数字の似た部分だけでなく、示された範囲を使います。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-addressing-case">比べる条件</label><select id="ip-addressing-case" data-ip-lab-choice><option value="0">同じ範囲のプリンタ</option><option value="1">別ネットワークの拠点</option><option value="2">ゲートウェイの設定不備</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="255.255.255.0というこの例の範囲では、192.168.10の部分が一致します。同じネットワーク内へ送る判断になります。"><figure id="ip-addressing-route-0" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-addressing-route-0-caption"><table><caption id="ip-addressing-route-0-caption">同じ範囲のプリンタ</caption><thead><tr><th scope="col">項目</th><th scope="col">判断</th></tr></thead><tbody><tr><td>端末</td><td>192.168.10.20 / 24</td></tr><tr><td>宛先</td><td>192.168.10.50</td></tr><tr><td>処理</td><td>同じLAN内の宛先へ</td></tr></tbody></table></div><figcaption>255.255.255.0というこの例の範囲では、192.168.10の部分が一致します。同じネットワーク内へ送る判断になります。</figcaption></figure><p>255.255.255.0というこの例の範囲では、192.168.10の部分が一致します。同じネットワーク内へ送る判断になります。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="同じ255.255.255.0の条件ではネットワーク部分が異なります。外へ送る中継先を使います。末尾が同じ50でも同じ範囲とは限りません。" hidden><figure id="ip-addressing-route-1" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-addressing-route-1-caption"><table><caption id="ip-addressing-route-1-caption">別ネットワークの拠点</caption><thead><tr><th scope="col">項目</th><th scope="col">判断</th></tr></thead><tbody><tr><td>端末</td><td>192.168.10.20 / 24</td></tr><tr><td>宛先</td><td>192.168.20.50</td></tr><tr><td>処理</td><td>ゲートウェイへ渡す</td></tr></tbody></table></div><figcaption>同じ255.255.255.0の条件ではネットワーク部分が異なります。外へ送る中継先を使います。末尾が同じ50でも同じ範囲とは限りません。</figcaption></figure><p>同じ255.255.255.0の条件ではネットワーク部分が異なります。外へ送る中継先を使います。末尾が同じ50でも同じ範囲とは限りません。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="同じLAN内へ届いても、別ネットワークへ送る先が正しくなければ外部通信は成立しません。ただし実際の障害原因は設定票と経路の記録を照合して調べます。" hidden><figure id="ip-addressing-route-2" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-addressing-route-2-caption"><table><caption id="ip-addressing-route-2-caption">ゲートウェイの設定不備</caption><thead><tr><th scope="col">項目</th><th scope="col">判断</th></tr></thead><tbody><tr><td>端末</td><td>192.168.10.20 / 24</td></tr><tr><td>宛先</td><td>別ネットワークの相手</td></tr><tr><td>処理</td><td>外へ渡す先を確認</td></tr></tbody></table></div><figcaption>同じLAN内へ届いても、別ネットワークへ送る先が正しくなければ外部通信は成立しません。ただし実際の障害原因は設定票と経路の記録を照合して調べます。</figcaption></figure><p>同じLAN内へ届いても、別ネットワークへ送る先が正しくなければ外部通信は成立しません。ただし実際の障害原因は設定票と経路の記録を照合して調べます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>同じ範囲のプリンタ</dt><dd>255.255.255.0というこの例の範囲では、192.168.10の部分が一致します。同じネットワーク内へ送る判断になります。</dd><dt>別ネットワークの拠点</dt><dd>同じ255.255.255.0の条件ではネットワーク部分が異なります。外へ送る中継先を使います。末尾が同じ50でも同じ範囲とは限りません。</dd><dt>ゲートウェイの設定不備</dt><dd>同じLAN内へ届いても、別ネットワークへ送る先が正しくなければ外部通信は成立しません。ただし実際の障害原因は設定票と経路の記録を照合して調べます。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

## 自力で確認　どの設定を調べるか

端末192.168.30.12、マスク255.255.255.0から、プリンタ192.168.30.40へは通信できます。別拠点192.168.40.40へは通信できません。どちらが同じネットワークで、どちらが外のネットワークですか。また「DNSが原因」とこの記録だけで確定してよいでしょうか。

<details><summary>経路と証拠を分けた解答を読む</summary><p>プリンタは同じ192.168.30、別拠点は192.168.40なので、与えられたマスクでは後者が外の範囲です。ゲートウェイや拠点間の経路などを調べる手掛かりになります。ただし名前を使った要求か、IPを直接指定した要求かなどが不明なら、DNSだけが原因とは確定できません。成功した区間と追加で必要な区間を分けて調査します。</p></details>

## 補足　プレフィックスの数値は、範囲の説明として読む

「/24」はネットワークを表す先頭24ビットという表記です。この章の255.255.255.0に対応します。「/25」など別の境界では、末尾の一部分もネットワークの判定に使われます。複雑なサブネット設計や大量のホスト数計算を、この試験の必須技能として追加するものではありません。必要なら二進数の学習を踏まえた任意の補足として扱い、公式の基本的な役割理解と区別してください。


## 出典と学習の範囲

[IPA「ITパスポート試験シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の該当項目を基にした独自教材です。出題範囲と用語例の確認日：2026年11月28日。例題の名称・記録・金額は学習用に作成しています。

- [IETF RFC1918：プライベートアドレスの範囲](https://www.rfc-editor.org/rfc/rfc1918)（確認日：2026年11月28日）。
