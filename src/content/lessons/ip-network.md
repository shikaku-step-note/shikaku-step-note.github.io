---
{
  "stableId": "ip-network",
  "qualification": "it-passport",
  "title": "LAN・無線とネットワーク構成",
  "description": "通信機器と接続範囲を区別する。帯域と転送時間を計算する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 64,
  "minutes": 73,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 22,
  "syllabus": [
    58
  ],
  "objectives": [
    "通信機器と接続範囲を区別する",
    "帯域と転送時間を計算する"
  ],
  "prerequisite": "端末と入出力機器の役割を確認してから進みます。通信の用語は本文で説明します。",
  "keywords": [
    "ルータ",
    "bps",
    "SSID",
    "VPN"
  ],
  "glossary": [
    {
      "term": "ルータ",
      "definition": "異なるネットワーク間でパケットを転送する装置。"
    },
    {
      "term": "bps",
      "definition": "1秒当たりに転送するビット数を表す通信速度の単位。"
    },
    {
      "term": "SSID",
      "definition": "無線LANのネットワークを識別するための名前。"
    },
    {
      "term": "VPN",
      "definition": "共有ネットワーク等で仮想的な専用接続を構成する技術。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "router",
      "term": "ルータ"
    },
    {
      "id": "bps",
      "term": "bps"
    },
    {
      "id": "ssid",
      "term": "SSID"
    },
    {
      "id": "vpn",
      "term": "VPN"
    },
    {
      "id": "mac-address",
      "term": "MACアドレス",
      "definition": "主に同じネットワーク区間で、フレームを届ける相手を識別するためのアドレスです。"
    },
    {
      "id": "access-point",
      "term": "アクセスポイント",
      "definition": "無線LANの端末をネットワークにつなぐ機器です。端末はこれを介して通信します。"
    }
  ]
}
---

## ネットワークの範囲と機器

ネットワークは複数の機器を結び、データを受け渡す仕組みです。同じ建物や組織内などの範囲をLAN、離れた拠点などを結ぶものをWANと呼びます。相手までの経路には、同じネットワーク内を進む区間と別のネットワークへ渡る区間があります。

スイッチは主にLAN内でフレームというデータのまとまりを転送します。<a class="lesson-term" data-lesson-term href="#lesson-term-mac-address">MACアドレス</a>は、この区間の通信相手を区別するために使います。別のネットワークへパケットを渡す<a class="lesson-term" data-lesson-term href="#lesson-term-router">ルータ</a>は、IPアドレスと経路情報で進む方向を決めます。どの範囲で何を宛先にするかを確認します。

## 有線と無線

有線LANはケーブル、無線LANは電波を使います。IEEE 802.11は無線LANの規格群です。<a class="lesson-term" data-lesson-term href="#lesson-term-access-point">アクセスポイント</a>へ接続する際は認証方式や暗号方式を確認します。同じ<a class="lesson-term" data-lesson-term href="#lesson-term-ssid">SSID</a>でも正規の機器とは限らず、偽のアクセスポイントにも注意します。電波は距離、障害物、干渉、周波数帯で品質が変わります。Bluetooth、NFC、携帯電話網も用途が異なります。

## 速さを計算する

通信速度の<a class="lesson-term" data-lesson-term href="#lesson-term-bps">bps</a>は1秒当たりのビット数です。10MBを10Mbpsで送る理想的な時間は、10×8÷10＝8秒です。ここではMを10の6乗とし、制御情報や再送を無視します。実効速度が理論値の80%なら実際の計算は10×8÷8＝10秒です。バイトをそのままbpsで割らないようにします。

## 運用と分離

パケット交換では情報を小さな単位に分けて転送します。VLANは論理的にLANを分ける仕組み、<a class="lesson-term" data-lesson-term href="#lesson-term-vpn">VPN</a>は共有ネットワーク等で仮想的な専用接続を構成する技術です。VPNを使っても端末のマルウェア等の危険が消えるわけではありません。監視、接続機器の管理、冗長化、帯域の見積りも必要です。


<span id="ip-network-upgrade-teaching"></span>

## つながらない場所を、経路の区間に分けて調べる

ネットワークの接続は、端末から相手までの複数の区間で成り立ちます。スイッチは同じLAN内の機器をつなぐ役割、ルーターは異なるネットワークの間でパケットを転送する役割を持ちます。無線アクセスポイントは無線端末の接続口です。家庭用の一台の機器にこれらの機能がまとまっていても、役割まで一つになるわけではありません。

基本例では、端末Aから同じLANのプリンタへ印刷できますが、インターネットへ接続できません。プリンタへの通信が成功した事実は、少なくともその区間の通信が成立した手掛かりです。外部へ出る経路、ゲートウェイの設定、外部の回線などを次の候補として調べます。ただしWebの名前解決だけが失敗している場合もあるため、一つの症状から原因を断定しません。

次は、有線接続なら使えるのに、会議室の無線接続では使えない例です。同じ相手、同じ時刻帯、同じ業務を比べると、違いは無線区間や無線の認証条件へ絞られます。壁や距離、周囲の電波、利用者の増加などを確認し、アクセスポイントへ近づけば改善するかも記録します。通信規格の最大速度は、壁や混雑を含む現場の実効速度ではありません。

IoTの選定では、速さ以外に距離と消費電力を条件へ入れます。遠くの水位を低頻度で送るセンサと、室内で映像を連続送信する装置では、必要な通信量が違います。大きい数字の規格を選ぶ前に、一回の情報量、送信の間隔、電池交換の可否を確認することが大切です。

<figure id="ip-network-network-segments" data-ip-visual-type="spatial"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="端末、ルーター、サーバの実際の接続対象を分け、問題が起こる区間を確認します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="20" y="80" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="27" y="86" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M12 141h106l-9 9H21z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="235" y="65" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="84" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="97" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="116" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="129" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="148" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="140" y="98" width="54" height="32" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M145 98l-8 -24m52 24l8 -24" fill="none" stroke="currentColor" stroke-width="2"/><text x="65" y="183" font-size="18" text-anchor="middle" fill="currentColor">端末</text><text x="167" y="162" font-size="18" text-anchor="middle" fill="currentColor">ルーター</text><text x="274" y="183" font-size="18" text-anchor="middle" fill="currentColor">サーバ</text><path d="M110 113L139 113l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><path d="M195 113L235 113l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="224" font-size="20" text-anchor="middle" fill="currentColor">端末 → 中継 → 接続先</text></svg><figcaption>端末、ルーター、サーバの実際の接続対象を分け、問題が起こる区間を確認します。</figcaption></figure>

<section class="ip-visual-lab" data-ip-lab id="ip-network-visual-lab"><h3>接続できる区間を変えて原因候補を絞る</h3><p>成功と失敗の記録を対応させ、まだ確かめていない区間を探します。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-network-case">比べる条件</label><select id="ip-network-case" data-ip-lab-choice><option value="0">同じLANの共有先へは届く</option><option value="1">有線は使え、無線だけ届かない</option><option value="2">どちらも正常</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="同じLANの共有先へ接続でき、外部だけ使えないなら、端末の電源だけでなくゲートウェイ、外部回線、名前解決などを切り分けます。外部が使えない事実だけで無線機器の故障とは断定できません。"><figure id="ip-network-net-0" data-ip-visual-type="spatial"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="端末、ルーター、サーバの実際の接続対象を分け、問題が起こる区間を確認します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="20" y="80" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="27" y="86" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M12 141h106l-9 9H21z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="235" y="65" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="84" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="97" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="116" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="129" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="148" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="140" y="98" width="54" height="32" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M145 98l-8 -24m52 24l8 -24" fill="none" stroke="currentColor" stroke-width="2"/><text x="65" y="183" font-size="18" text-anchor="middle" fill="currentColor">端末</text><text x="167" y="162" font-size="18" text-anchor="middle" fill="currentColor">ルーター</text><text x="274" y="183" font-size="18" text-anchor="middle" fill="currentColor">サーバ</text><path d="M110 113L139 113l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><path d="M195 113L235 113l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><path d="M204 99l19 27m0 -27l-19 27" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="224" font-size="20" text-anchor="middle" fill="currentColor">LANの外の経路を点検</text></svg><figcaption>端末、ルーター、サーバの実際の接続対象を分け、問題が起こる区間を確認します。</figcaption></figure><p>同じLANの共有先へ接続でき、外部だけ使えないなら、端末の電源だけでなくゲートウェイ、外部回線、名前解決などを切り分けます。外部が使えない事実だけで無線機器の故障とは断定できません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="有線と同じ宛先へ接続できる条件をそろえて比較します。無線の設定、認証、電波の届き方、混雑など、経路が違う区間を調べる手掛かりになります。" hidden><figure id="ip-network-net-1" data-ip-visual-type="spatial"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="端末、ルーター、サーバの実際の接続対象を分け、問題が起こる区間を確認します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="20" y="80" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="27" y="86" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M12 141h106l-9 9H21z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="235" y="65" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="84" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="97" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="116" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="129" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="148" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="140" y="98" width="54" height="32" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M145 98l-8 -24m52 24l8 -24" fill="none" stroke="currentColor" stroke-width="2"/><text x="65" y="183" font-size="18" text-anchor="middle" fill="currentColor">端末</text><text x="167" y="162" font-size="18" text-anchor="middle" fill="currentColor">ルーター</text><text x="274" y="183" font-size="18" text-anchor="middle" fill="currentColor">サーバ</text><path d="M110 113L139 113l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><path d="M195 113L235 113l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><path d="M114 99l18 27m0 -27l-18 27" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="224" font-size="20" text-anchor="middle" fill="currentColor">無線区間を点検</text></svg><figcaption>端末、ルーター、サーバの実際の接続対象を分け、問題が起こる区間を確認します。</figcaption></figure><p>有線と同じ宛先へ接続できる条件をそろえて比較します。無線の設定、認証、電波の届き方、混雑など、経路が違う区間を調べる手掛かりになります。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="接続が正常なときの設定と測定値も記録します。障害時に違いを比べる資料になりますが、ある時刻に成功したことは将来の無停止を保証しません。" hidden><figure id="ip-network-net-2" data-ip-visual-type="spatial"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="端末、ルーター、サーバの実際の接続対象を分け、問題が起こる区間を確認します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="20" y="80" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="27" y="86" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M12 141h106l-9 9H21z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="235" y="65" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="84" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="97" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="116" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="129" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="148" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="140" y="98" width="54" height="32" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M145 98l-8 -24m52 24l8 -24" fill="none" stroke="currentColor" stroke-width="2"/><text x="65" y="183" font-size="18" text-anchor="middle" fill="currentColor">端末</text><text x="167" y="162" font-size="18" text-anchor="middle" fill="currentColor">ルーター</text><text x="274" y="183" font-size="18" text-anchor="middle" fill="currentColor">サーバ</text><path d="M110 113L139 113l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><path d="M195 113L235 113l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="224" font-size="20" text-anchor="middle" fill="currentColor">端末 → 中継 → 接続先</text></svg><figcaption>端末、ルーター、サーバの実際の接続対象を分け、問題が起こる区間を確認します。</figcaption></figure><p>接続が正常なときの設定と測定値も記録します。障害時に違いを比べる資料になりますが、ある時刻に成功したことは将来の無停止を保証しません。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>同じLANの共有先へは届く</dt><dd>同じLANの共有先へ接続でき、外部だけ使えないなら、端末の電源だけでなくゲートウェイ、外部回線、名前解決などを切り分けます。外部が使えない事実だけで無線機器の故障とは断定できません。</dd><dt>有線は使え、無線だけ届かない</dt><dd>有線と同じ宛先へ接続できる条件をそろえて比較します。無線の設定、認証、電波の届き方、混雑など、経路が違う区間を調べる手掛かりになります。</dd><dt>どちらも正常</dt><dd>接続が正常なときの設定と測定値も記録します。障害時に違いを比べる資料になりますが、ある時刻に成功したことは将来の無停止を保証しません。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<figure id="ip-network-wifi-space" data-ip-visual-type="spatial"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="無線が届くかは端末とアクセスポイントの位置関係にも左右されます。実際の到達範囲を保証する縮尺図ではありません。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="19" y="20" width="322" height="178" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M180 25v159" fill="none" stroke="currentColor" stroke-width="2"/><rect x="153" y="79" width="52" height="29" rx="4" fill="var(--mint)" stroke="currentColor"/><path d="M160 78l-8 -22m44 22l8 -22" fill="none" stroke="currentColor" stroke-width="2"/><rect x="38" y="109" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="45" y="115" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M30 170h106l-9 9H39z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="223" y="109" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="230" y="115" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M215 170h106l-9 9H224z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><path d="M104 94Q178 13 258 94" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="233" font-size="18" text-anchor="middle" fill="currentColor">壁・距離・混雑を分けて点検</text></svg><figcaption>無線が届くかは端末とアクセスポイントの位置関係にも左右されます。実際の到達範囲を保証する縮尺図ではありません。</figcaption></figure>

<figure id="ip-network-transfer-graph" data-ip-visual-type="graph"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="20Mbitの転送に往復待ち0.2秒を加える。実効10Mbit毎秒なら2.2秒、20Mbit毎秒なら1.2秒。待ちは同じ0.2秒である。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M55 20v160h270" stroke="currentColor" fill="none"/><rect x="95" y="48" width="60" height="120" fill="var(--mint)" stroke="currentColor"/><rect x="95" y="36" width="60" height="12" fill="var(--blue)" stroke="currentColor"/><rect x="240" y="108" width="60" height="60" fill="var(--mint)" stroke="currentColor"/><rect x="240" y="96" width="60" height="12" fill="var(--blue)" stroke="currentColor"/><g fill="currentColor" text-anchor="middle" font-size="18"><text x="125" y="25">2.2秒</text><text x="270" y="84">1.2秒</text><text x="125" y="201">10Mbit/s</text><text x="270" y="201">20Mbit/s</text><text x="180" y="232">上の小部分は同じ待ち0.2秒</text></g></svg><figcaption>棒の高さは秒数に比例します。20Mbitの転送時間は2秒から1秒へ半減しますが、待ち0.2秒は変わらないので合計は半分になりません。付加情報や再送はない学習例です。</figcaption></figure>


## まとめ

識別子、機器の役割、速度の単位、現実の接続条件を分けて理解します。

## 転送する相手と、経路の範囲を見分ける

同じLAN内で端末からプリンタへ送る場面では、フレームの宛先に応じてレイヤ2スイッチが転送します。別のネットワークへ送るときは、端末はルータなどの既定ゲートウェイへ渡します。MACアドレスで局所的に転送することと、IPアドレスを使ってネットワークをまたぐことを分けて考えます。

同じ無線LANに端末が集中すると、通信の条件がよくても共有資源が混み合います。接続できることと、希望する転送速度が得られることは別です。有線、無線、回線のどこが遅いかを切り分けます。遠隔拠点間の接続では、回線の範囲、通信の保護、停止時の代替を考えます。

転送時間はデータ量を回線の単位にそろえて求めます。30 MBを12 Mbit/sで送るなら、1バイト8ビットとして240÷12＝20秒です。実際には制御情報、再送、混雑によって時間が増え得ます。実効速度が与えられているならそれを使い、最大速度と混同しません。

<figure id="ip-network-figure-1"><svg viewBox="0 0 422 74" width="422" height="74" style="max-width:100%;height:auto" role="img" aria-label="LAN内とネットワーク間の中継, 端末, 送信元, スイッチ, LAN内, ルータ, 別の網へ"><g fill="currentColor" text-anchor="middle" font-size="13"><rect x="4" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="68" y="32">端末</text><text x="68" y="51">送信元</text><rect x="147" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="211" y="32">スイッチ</text><text x="211" y="51">LAN内</text><rect x="290" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="354" y="32">ルータ</text><text x="354" y="51">別の網へ</text></g><path d="M134 37h11m-4-4 4 4-4 4m136-4h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>スイッチはLAN内の転送、ルータは異なるIPネットワークへの中継を担います。</figcaption></figure>

<details><summary>12 Mbit/s の回線で毎秒12 MB送れる？</summary><p>ビットとバイトが違います。余分な通信を無視しても12÷8＝1.5 MB/sです。</p></details>

## 端末から外のネットワークまでを区切って調べる

同じLANのファイル共有には接続でき、社外サイトには接続できないとします。端末からLAN上の相手までの通信はできているため、まず社外との境界や名前解決を調べます。スイッチはLAN内の機器を結び、ルータは異なるIPネットワーク間の経路を受け持ちます。無線LANのアクセスポイントは端末を無線でLANに接続します。家庭用機器ではこれらが一体になっていても、どの働きが必要かは別々に考えます。

<figure id="ip-network-figure-2"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="端末 → 無線アクセスポイント、LAN内の通信 → スイッチ、別ネットワークへ → ルータ、相手側のネットワークへ"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">端末 → 無線アクセスポイント</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">LAN内の通信 → スイッチ</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">別ネットワークへ → ルータ</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">相手側のネットワークへ</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>同じLANの通信が通るなら、別ネットワークへ進む段階で何が追加になるかを追います。</figcaption></figure>

## 回線の速度と待ちを分けて見積もる

50 MBのファイルを20 Mbit/sで送ります。MBとMbitを同じ倍率の単位とし、オーバーヘッドを無視すると、50 MBは400 Mbitです。400÷20＝20秒。速度が10 Mbit/sなら40秒です。回線に空きがなかったり、再送があったりすれば、実際にはさらに時間がかかります。小さな要求を何度も往復する操作では、データの大きさより往復の遅延が目立つ場合もあります。通信の改善策を選ぶ前に、まとまったデータの転送が遅いのか、最初の応答が遅いのかを測ります。

## IoTの回線を距離・電力・量から選ぶ

広い農地で電池式の温度センサーから1時間に1回だけ数値を送りたい場合は、通信量が少なく、距離と電池寿命が重要です。候補の一つは低消費電力で長距離の通信を狙うLPWAです。手元の端末と近くの小型センサーを短距離で結ぶならBLEが候補になります。連続映像など大容量データには別の回線が適する場合があります。製品名で決めず、設置場所の電波環境・必要量・電源の交換頻度を比較します。

センサーの生データを毎回クラウドへ送る方式と、近くの装置で異常だけ判定して結果を送る方式を比べます。後者のエッジ処理なら通信量や判断の待ちを減らせますが、現場装置の保守が増えます。通信が切れたときも警報が必要なら、現場で判定する効果があります。

## LANを分ける理由と、機器が選ぶ宛先を考える

同じ事務所で職員の端末と来客の端末を接続します。物理的には同じスイッチにつなぎながら、職員用と来客用を別のLANとして扱うのがVLANの例です。同じVLANの中では、スイッチが接続機器のMACアドレスを手掛かりに転送先を選びます。別VLANへ通信させるには、ネットワーク間を中継できる機器を通し、何を通すか決めます。VLANで論理的に分けただけで、すべての機器間のアクセス方針が自動的に決まるわけではありません。

端末が別ネットワークへの通信を直接渡せないとき、既定の中継先として設定するのがデフォルトゲートウェイです。職員の端末が職員用の共有装置に接続できる一方で、社外への通信ができない場合、端末のゲートウェイ設定や中継先での通信可否を切り分けます。来客が職員用共有装置を利用できないのは、この事務所の方針どおりであれば故障ではありません。先に期待される範囲を確かめます。

<figure id="ip-network-figure-3"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="職員PC：同じ職員用LANへ接続、同一LAN内はスイッチが転送、社外宛ては既定の中継先へ、ルータが別ネットワークへ転送"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">職員PC：同じ職員用LANへ接続</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">同一LAN内はスイッチが転送</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">社外宛ては既定の中継先へ</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">ルータが別ネットワークへ転送</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>同じLANと別ネットワークでは、経路に必要な働きが異なります。</figcaption></figure>

## 配線できない場所で、無線の使い方を選ぶ

会議室だけ電波が弱いとき、主装置の近くから届く電波をただ増幅する案と、適切な場所へ別のアクセスポイントを置く案では、利用者の位置と装置間の通信経路を見ます。メッシュWi-Fiは複数の装置を連携させて範囲を広げますが、装置間の通信が弱ければ端末から見える電波だけ強くても速度が出ません。アクセスポイント間を有線にできるなら、その通信を無線端末と取り合わずに済む場合があります。Wi-Fi Directは対応する機器同士を直接無線でつなぐ用途、Wi-Fiの世代は対応規格や利用できる周波数などの違いを見る手掛かりです。SSIDは無線ネットワークの識別名で、同じ名前が表示されるだけで運営者の真正性を保証しません。

広域の移動体通信では基地局が端末と無線通信します。Wi-Fiだけが使える端末を外出先でインターネットへつなぐなら、携帯電話の回線を共有するテザリングが候補です。電池の持ち時間、共有するデータ量、契約上の上限を一緒に見ます。

<span id="textbook-network"></span>

<span id="ip-network-source-reasoning"></span>

## 転送と往復の待ち時間を別々に見積もる

通信時間には、データを送る時間と応答を待つ時間が含まれます。各回0.20秒の往復待ちの後、20Mbitのファイルを10Mbit/sで受け取る例です。待ちと受信は重ならず、再送やほかの通信はありません。

| 処理 | 一回 | 五回を順に実行 |
| --- | ---: | ---: |
| 往復の待ち | 0.20秒 | 1.00秒 |
| ファイル受信 | 20÷10＝2.00秒 | 10.00秒 |
| 合計 | 2.20秒 | 11.00秒 |

20Mbit/sへ変えると受信は一回1秒、往復待ちは0.20秒のままなので、五回で6秒です。全体も半分の5.5秒だと考えると、待ちまで半分にしてしまいます。

100Mbitを一回へまとめ、待ちも一回だけにできるなら、元の回線でも0.20＋100÷10＝10.20秒です。どの改善が効くかは、回数、データ量、待ちのどこが変わるかで決まります。

**小さなデータで比較する。** 1回0.2Mbitを五回受け取る場合、回線を2倍にする案と一回へまとめる案を比べてください。

<details><summary>解答と時間の内訳を読む</summary>
<p>元は5×(0.20＋0.2÷10)＝1.10秒。回線を2倍にすると1.05秒、一回へまとめると0.20＋1÷10＝0.30秒です。この条件の小さなデータでは往復待ちを減らす効果が大きくなります。</p>
</details>

## 同じネットワークの内側と外側を、通信経路に沿って調べる

倉庫の端末から社内プリンタには印刷できるのに、外部の発注先へつながりません。端末、同じLAN、別のネットワーク、接続先という順に、確認できた事実を分けて調べます。

<figure id="ip-network-figure-4"><svg viewBox="0 0 340 155" width="340" height="155" style="max-width:100%;height:auto" role="img" aria-label="倉庫内の端末とプリンタはLANのスイッチに接続し、他のネットワークへはルータを通る。"><g stroke="currentColor" fill="none" stroke-width="1.6"><rect x="5" y="4" width="205" height="145" rx="8" stroke-dasharray="5 3"/><rect x="16" y="43" width="78" height="34" rx="5"/><rect x="16" y="99" width="78" height="34" rx="5"/><rect x="115" y="68" width="79" height="35" rx="5"/><rect x="225" y="68" width="93" height="35" rx="5"/><path d="M95 60h10v25h10m-20 31h10V85m90 0h30m93 0h19"/></g><g fill="currentColor" text-anchor="middle" font-size="14"><text x="92" y="26">同じLAN</text><text x="55" y="65">端末</text><text x="55" y="121">プリンタ</text><text x="154" y="90">スイッチ</text><text x="271" y="90">ルータ</text><text x="270" y="129">別のネットワークへ</text></g></svg><figcaption>LAN内の接続と、ルータから先の接続を別々に確認します。</figcaption></figure>

<span id="network-textbook-skill-1"></span>

### 同じLANで届くことと、LANの外へ届くこと

スイッチは同じLAN内で主にMACアドレスを手掛かりに転送します。別のIPネットワークへ送るときはルータに引き渡し、ルータが経路を選びます。社内プリンタに印刷できる事実から、端末と同じLAN内の経路が利用できる可能性は高まります。しかし、外部へ出る既定のゲートウェイや回線が正常とは限りません。別の端末でも外部に接続できないかを確かめれば、端末固有か共通の経路かを切り分けられます。

<span id="network-textbook-skill-2"></span>

### 無線でつながることと、十分な速度で届くこと

アクセスポイントは無線端末と有線ネットワークをつなぎます。接続の表示が出ても、混雑や壁による電波の弱まりがあれば通信は遅くなります。中継器を置く場合、端末側の電波が強くなっても、中継器から親機までの経路が弱ければ改善は限定的です。利用場所、同時接続数、有線を使える範囲から、アクセスポイントの位置や有線接続も検討します。

<span id="network-textbook-skill-3"></span>

### ビット毎秒と遅延を別々に見積もる

20 MBを実効40 Mbit/sで送るには、20×8＝160 Mbitを40で割り4秒必要です。これとは別に、通信を始める待ちや応答までの時間があります。短い要求を何度も送る仕事では、一回ごとの待ちが長いと帯域を上げても操作感が改善しない場合があります。大きなファイルの転送が遅いのか、一回の応答が遅いのかを分けて測ります。

<span id="network-textbook-skill-4"></span>

### 用途の異なる機器を同じ範囲へ置かない

来客用端末から社内の記録へ直接到達できないように、用途ごとにネットワークを分け、必要な経路にだけ通信を許します。仮想LAN（VLAN）は、同じスイッチを使いながら論理的なグループを分ける方法です。グループを分けただけで全ての通信方針が決まるわけではないので、グループ間の経路と許可範囲も点検します。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　Wi-Fiの接続表示があり、同じ部屋の共有機器に届きますが、遠隔拠点への接続が一斉に失敗しました。最初に範囲をどう考えますか。

端末と同じLANの一部は利用できています。複数端末で共通なので、外へ出る経路、拠点間の回線、遠隔側の稼働を確認します。無線の表示だけからインターネット側を判断しません。

</details>

**復習の目安**　LAN内と外部経路の役割を説明し、速度と待ち時間を区別して点検できます。

<span id="textbook-network-prefix"></span>

### 同じアドレス範囲かどうかを、先頭の共通部分で判断する

IPアドレスはネットワークを表す部分と、その中で機器を区別する部分に分けて考えます。例えば `192.0.2.14/24` の /24 は、32ビットのうち先頭24ビットがネットワークを表すという意味です。8ビットずつ区切って表示するため、この例では先頭の三つの数 `192.0.2` が共通部分です。`192.0.2.61/24` は同じ範囲ですが、`192.0.3.61/24` は別の範囲です。

/26 の場合は四つ目の数も一部がネットワークを表します。残りの6ビットには64通りあるので、四つ目の数を0〜63、64〜127、128〜191、192〜255に分けて確認できます。例えば `192.0.2.75/26` と `192.0.2.110/26` はともに64〜127の範囲です。`192.0.2.130/26` は128〜191の範囲なので同じ範囲ではありません。マスクが /24 なのか /26 なのかを読まずに、先頭三つの数だけで判断しないようにします。

<details><summary>別条件で練習する</summary>

**課題**　`192.0.2.142/26` と同じ範囲なのは末尾が126、170、198のうちどれですか。

**解答**　142は128〜191に入るので170です。126は64〜127、198は192〜255に入ります。別の範囲へ通信する場合は、別のネットワークへ届ける経路を使います。

</details>

<section class="guided-lesson" id="guided-ip-network" aria-labelledby="ip-network-guided-title">
<h3 id="ip-network-guided-title">途中で確認　宛先までの受渡し</h3>
<p id="ip-network-guided-prompt">別のネットワーク上のサーバへデータを送ります。途中のルータが流す方向を判断するとき、何を手掛かりにするでしょうか。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="ネットワークをまたぐ経路の判断に使う住所を考えます。" aria-labelledby="ip-network-guided-title" aria-describedby="ip-network-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-network-guided-answer" value="choice-1"> ファイル名の拡張子と、画面の色を照合する</label>
<label><input type="radio" name="ip-network-guided-answer" value="choice-2"> 送信者のメールアドレスを、受信者のフォルダ名と照合する</label>
<label><input type="radio" name="ip-network-guided-answer" value="correct"> 宛先IPアドレスと、経路を示す情報を照合する</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>ルータは宛先IPアドレスと経路情報から、次に渡す方向を決めます。ファイル名やメールアドレスはアプリケーションのデータで、IPの経路を決める住所とは役割が違います。</p>
</details>
</section>
