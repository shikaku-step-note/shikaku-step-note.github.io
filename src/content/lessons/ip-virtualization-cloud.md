---
{
  "stableId": "ip-virtualization-cloud",
  "qualification": "it-passport",
  "title": "仮想化とクラウド：共有する資源と管理責任を見分ける",
  "description": "仮想マシンと物理装置の関係を説明する。IaaS・PaaS・SaaSの管理範囲を判断する。拡張方法と資源・費用・障害の条件を照合する。理由と途中の考え方を、図・例題・練習問題で学びます。",
  "order": 51,
  "minutes": 85,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 16,
  "syllabus": [
    43,
    44
  ],
  "objectives": [
    "仮想マシンと物理装置の関係を説明する",
    "IaaS・PaaS・SaaSの管理範囲を判断する",
    "拡張方法と資源・費用・障害の条件を照合する"
  ],
  "prerequisite": "CPU・メモリ・OSの役割と、システム構成・信頼性の基礎を確認してから進みます。",
  "keywords": [
    "仮想化",
    "仮想マシン",
    "IaaS",
    "PaaS",
    "SaaS",
    "スケールアウト",
    "ITパスポート"
  ],
  "glossary": [
    {
      "term": "仮想化",
      "definition": "物理的な装置や資源を、利用側からは別の装置や資源のように扱えるようにする技術。"
    },
    {
      "term": "仮想マシン",
      "definition": "仮想的なCPUやメモリなどを持ち、OSやアプリを動かす実行環境。"
    },
    {
      "term": "IaaS",
      "definition": "仮想サーバやネットワークなど、情報システムの基盤をサービスとして利用する形。"
    },
    {
      "term": "PaaS",
      "definition": "アプリケーションを開発・実行するための環境をサービスとして利用する形。"
    },
    {
      "term": "SaaS",
      "definition": "提供側が運用するアプリケーションの機能を、ネットワーク経由などで利用する形。"
    },
    {
      "term": "スケールアウト",
      "definition": "サーバ等の台数を増やして処理を分担させる拡張方法。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-virtualization-cloud-term-1",
      "term": "仮想化"
    },
    {
      "id": "ip-virtualization-cloud-term-2",
      "term": "仮想マシン"
    },
    {
      "id": "ip-virtualization-cloud-term-3",
      "term": "IaaS"
    },
    {
      "id": "ip-virtualization-cloud-term-4",
      "term": "PaaS"
    },
    {
      "id": "ip-virtualization-cloud-term-5",
      "term": "SaaS"
    },
    {
      "id": "ip-virtualization-cloud-term-6",
      "term": "スケールアウト"
    }
  ]
}
---

## 仮想的に分けても、物理資源との関係は残ります

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-virtualization-cloud-term-1">仮想化</a>は、物理的な装置や資源を、利用する側には別のまとまりとして見せる技術です。一台のコンピュータ上に複数の<a class="lesson-term" data-lesson-term href="#lesson-term-ip-virtualization-cloud-term-2">仮想マシン</a>を作る場合、各仮想マシンは仮想的なCPU、メモリ、記憶装置を持ち、その中でOSやアプリケーションを動かします。物理的な一台と、利用側が使う一台を切り分けられる点が特徴です。

これにより、異なる用途の環境を分けたり、必要な資源の配分を変更したりしやすくなります。ただし物理CPUやメモリが無限に増えるわけではありません。複数の環境が同じ装置を使うため、一方の負荷が高いときにほかへ影響しないか、ホスト自体が故障したときにどう復旧するかを考える必要があります。

<figure id="ip-virtualization-cloud-virtual-host" data-ip-visual-type="cutaway"><svg viewBox="0 0 320 270" width="320" height="270" role="img" aria-label="一台の物理ホスト上で二つの仮想マシンが別々のOSを持つ内部構成" style="color:var(--ink)"><rect x="14" y="20" width="292" height="230" rx="12" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="28" y="40" width="122" height="106" fill="var(--mint)" stroke="currentColor"/><text x="89" y="69" fill="currentColor" font-size="16" text-anchor="middle">仮想マシン1</text><text x="89" y="101" fill="currentColor" font-size="18" text-anchor="middle">アプリ</text><text x="89" y="130" fill="currentColor" font-size="18" text-anchor="middle">ゲストOS</text><rect x="170" y="40" width="122" height="106" fill="var(--mint)" stroke="currentColor"/><text x="231" y="69" fill="currentColor" font-size="16" text-anchor="middle">仮想マシン2</text><text x="231" y="101" fill="currentColor" font-size="18" text-anchor="middle">アプリ</text><text x="231" y="130" fill="currentColor" font-size="18" text-anchor="middle">ゲストOS</text><rect x="28" y="158" width="264" height="36" fill="var(--blue)" stroke="currentColor"/><text x="160" y="182" fill="currentColor" font-size="18" text-anchor="middle">仮想化を管理する層</text><text x="160" y="222" fill="currentColor" font-size="17" text-anchor="middle">物理CPU・メモリ・記憶装置</text><circle cx="35" cy="237" r="4" fill="var(--teal)"/></svg><figcaption>ゲストOSは各仮想マシンの中で動くOSです。物理装置は共有されるため、仮想的に分かれていても同じホストの故障や資源不足の影響を受ける可能性があります。</figcaption></figure>

仮想化とクラウドも同じ意味ではありません。仮想化は資源を扱う技術の一つで、クラウドはネットワークを通じて必要な資源や機能を利用する提供の形です。自社の一台を仮想化して使う場合もあり、クラウドの利用者が内部の仮想化基盤を直接管理するとは限りません。

<span id="cloud-resource-allocation"></span>
## 資源の割当ては、管理用の量も含めて見積もります

メモリを各環境へ割り当てる計画では、仮想マシンだけでなく、物理ホストや仮想化を管理する層で使う分も必要です。「利用側の合計が物理容量以下だから十分」とする前に、何の量が合計に入っているかを確認します。

### 基本例：16GBの物理メモリへ二つの環境を置く

物理メモリ16GBのうち管理用に2GBを予約し、仮想マシン二つへ6GBずつを確実に用意するとします。合計は2＋6＋6＝14GBで、2GBの余裕が残ります。利用者の環境だけなら12GBですが、物理側で必要な量はそれだけではありません。

<figure id="ip-virtualization-cloud-memory-plan" data-ip-visual-type="graph"><svg viewBox="0 0 320 240" width="320" height="240" role="img" aria-label="物理メモリ16GBに対する管理用2GBと各仮想マシンの予約量" style="color:var(--ink)"><text x="160" y="25" fill="currentColor" font-size="17" text-anchor="middle">物理メモリ16GB・予約の計画</text><rect x="20" y="55" width="224" height="55" fill="var(--paper)" stroke="currentColor"/><rect x="244" y="55" width="56" height="55" fill="none" stroke="var(--muted)" stroke-dasharray="4 3"/><rect x="20" y="55" width="28" height="55" fill="var(--blue)" stroke="currentColor"/><text x="34" y="91" fill="currentColor" font-size="18" text-anchor="middle">2</text><rect x="48" y="55" width="84" height="55" fill="var(--mint)" stroke="currentColor"/><text x="90" y="91" fill="currentColor" font-size="18" text-anchor="middle">6</text><rect x="132" y="55" width="84" height="55" fill="var(--mint)" stroke="currentColor"/><text x="174" y="91" fill="currentColor" font-size="18" text-anchor="middle">6</text><text x="160" y="149" fill="currentColor" font-size="15" text-anchor="middle">管理2GB＋仮想マシン6GB＋6GB</text><text x="160" y="185" fill="currentColor" font-size="18" text-anchor="middle">合計14GB／物理16GB</text><text x="160" y="220" fill="currentColor" font-size="14" text-anchor="middle">破線の右側は物理16GBを超える領域</text></svg><figcaption>棒の幅はメモリ量に比例します。16GBの線の右側は、超過があればそこへ出る比較用の領域です。この状態では2GBが未割当てです。</figcaption></figure>

同じ条件で6GBの仮想マシンをもう一つ増やすと、2＋6＋6＋6＝20GBとなり、保証したい量が物理容量を4GB超えます。実際の同時使用量を見込んで物理量以上を割り当てる設計もありますが、その場合は、すべてが同時に割当量を使っても物理メモリに余裕がある、という保証とは別です。

割当量、実際の使用量、保証する量を分けて読むと、計画の前提が見えてきます。記憶装置、CPU時間、通信帯域でも、同じように共有部分と各環境へ保証する部分を確認します。

## 仮想マシンとコンテナは、隔離する層が違います

仮想マシンはそれぞれにゲストOSを持つ構成を取れます。これに対してコンテナは、アプリに必要な実行環境をまとめ、ホストのOSのカーネルを共有しながら、プロセスや資源を分離して動かす方法です。カーネルはOSの中核部分で、CPUやメモリなどの管理に関わります。

同じアプリを動かす環境を再現しやすいことは利点ですが、共有する部分がなくなるわけではありません。イメージに含めたライブラリの更新、実行時の権限、ネットワークや記憶領域の設定も必要です。軽量という言葉だけから、隔離が完全で対策不要と判断しないようにします。

この比較は仕組みの見取り図を理解するための説明です。具体的な製品の管理コマンドや高度な運用設計は補足の領域になります。試験範囲の基礎としては、どの層が共有され、何を利用側で用意するかを対応させてください。

<span id="cloud-service-responsibility"></span>
## <a class="lesson-term" data-lesson-term href="#lesson-term-ip-virtualization-cloud-term-3">IaaS</a>・<a class="lesson-term" data-lesson-term href="#lesson-term-ip-virtualization-cloud-term-4">PaaS</a>・<a class="lesson-term" data-lesson-term href="#lesson-term-ip-virtualization-cloud-term-5">SaaS</a>は、提供される範囲で見分けます

IaaSはInfrastructure as a Serviceの略で、サーバや記憶装置、ネットワークなどの基盤をサービスとして使う形です。仮想サーバへOSやアプリを用意するなら、そのOSやアプリの管理は利用側に残る場合があります。物理装置の購入や保守をしないことと、アプリの更新が不要なことを混同しないようにします。

PaaSはPlatform as a Serviceの略で、アプリを開発・実行する環境まで使う形です。利用側はアプリの開発やデータの扱いへ集中できますが、自分で作ったコードの内容や公開範囲は確認が必要です。SaaSはSoftware as a Serviceの略で、提供側が運用するアプリの機能を使います。利用側はアカウント、共有範囲、入力する情報などを管理します。

### 標準例：同じ「顧客管理」でも、担当する仕事が変わります

自社で作った顧客管理アプリを仮想サーバへ置く案なら、OSをどちらが更新するかを確認します。実行環境を提供するサービスへ自社アプリを配置する案なら、OSの保守が提供側でも、自社コードや依存するライブラリの確認は残ります。完成済みの顧客管理サービスを使う案なら、アプリ内部を自社で直す範囲は小さくなりますが、誰へ顧客情報を見せるかは引き続き重要です。

このように、名称を丸暗記するより、何が提供され、何を自社で用意するかを積み上げて読むと判断できます。バックアップ、復旧、データの保管場所、契約終了時の出力方法も、自動的に同一条件になるわけではありません。実際の担当は契約や仕様を確認します。

<section class="ip-visual-lab" data-ip-lab id="ip-virtualization-cloud-visual-lab"><h3>使うサービスを変えて、残る運用を確かめる</h3><p>業務で顧客データを扱う場合です。提供側が管理する範囲が広がっても、利用者の権限設定やデータの扱いまで自動的に正しくなるわけではありません。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-virtualization-cloud-case">比較する条件</label><select id="ip-virtualization-cloud-case" data-ip-lab-choice><option value="0">IaaSを使う</option><option value="1">PaaSを使う</option><option value="2">SaaSを使う</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="仮想サーバなどの基盤を使い、その上へOSやアプリを用意する形です。物理サーバを保守しなくても、ゲストOSの更新まで不要になるとは限りません。" ><figure id="ip-virtualization-cloud-state-0" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>IaaSを使う場合の担当確認票</strong></p><dl><dt>サービス提供側が主に運用する例</dt><dd>物理設備、物理ネットワーク、仮想化基盤など</dd><dt>利用側に残る例</dt><dd><mark>ゲストOSの更新、アプリ、データ、利用者の権限と設定など</mark></dd><dt>契約で確認するもの</dt><dd>対象範囲、保守、データ取扱い、バックアップ、復旧、障害通知、契約終了時の移行方法</dd></dl><p>代表的な分担を学ぶための票です。実際の責任範囲は契約・サービス・法令によって確認します。</p></div><figcaption>IaaSを使う</figcaption></figure><p>仮想サーバなどの基盤を使い、その上へOSやアプリを用意する形です。物理サーバを保守しなくても、ゲストOSの更新まで不要になるとは限りません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="アプリを動かす環境まで提供されるため、利用側は開発するアプリへ注力できます。ただし、危険なコードや誤った公開設定を提供側が自動的に防ぐとまではいえません。" hidden><figure id="ip-virtualization-cloud-state-1" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>PaaSを使う場合の担当確認票</strong></p><dl><dt>サービス提供側が主に運用する例</dt><dd>基盤に加え、OSやアプリの実行環境など</dd><dt>利用側に残る例</dt><dd><mark>自分で作るアプリの内容、データ、利用者の権限やサービス設定など</mark></dd><dt>契約で確認するもの</dt><dd>対象範囲、保守、データ取扱い、バックアップ、復旧、障害通知、契約終了時の移行方法</dd></dl><p>代表的な分担を学ぶための票です。実際の責任範囲は契約・サービス・法令によって確認します。</p></div><figcaption>PaaSを使う</figcaption></figure><p>アプリを動かす環境まで提供されるため、利用側は開発するアプリへ注力できます。ただし、危険なコードや誤った公開設定を提供側が自動的に防ぐとまではいえません。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="完成済みの機能を使う形でも、退職した人のアカウント停止や共有先の選択は重要です。「提供側がアプリを運用する」と「利用側に責任がない」は違います。" hidden><figure id="ip-virtualization-cloud-state-2" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>SaaSを使う場合の担当確認票</strong></p><dl><dt>サービス提供側が主に運用する例</dt><dd>提供する完成済みアプリと、それを動かす環境など</dd><dt>利用側に残る例</dt><dd><mark>アカウントの管理、共有範囲、入力するデータ、利用方針など</mark></dd><dt>契約で確認するもの</dt><dd>対象範囲、保守、データ取扱い、バックアップ、復旧、障害通知、契約終了時の移行方法</dd></dl><p>代表的な分担を学ぶための票です。実際の責任範囲は契約・サービス・法令によって確認します。</p></div><figcaption>SaaSを使う</figcaption></figure><p>完成済みの機能を使う形でも、退職した人のアカウント停止や共有先の選択は重要です。「提供側がアプリを運用する」と「利用側に責任がない」は違います。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>条件ごとの図の読み方と答え</summary><dl><dt>IaaSを使う</dt><dd>仮想サーバなどの基盤を使い、その上へOSやアプリを用意する形です。物理サーバを保守しなくても、ゲストOSの更新まで不要になるとは限りません。</dd><dt>PaaSを使う</dt><dd>アプリを動かす環境まで提供されるため、利用側は開発するアプリへ注力できます。ただし、危険なコードや誤った公開設定を提供側が自動的に防ぐとまではいえません。</dd><dt>SaaSを使う</dt><dd>完成済みの機能を使う形でも、退職した人のアカウント停止や共有先の選択は重要です。「提供側がアプリを運用する」と「利用側に責任がない」は違います。</dd></dl></details><p class="ip-lab-note">図の操作は理解のための練習で、学習記録の得点には含みません。</p></section>

## 台数を増やす方法と、一台を強くする方法を区別します

スケールアップは、一台へ割り当てるCPUやメモリなどの能力を増やす方法です。<a class="lesson-term" data-lesson-term href="#lesson-term-ip-virtualization-cloud-term-6">スケールアウト</a>は台数を増やし、複数へ仕事を分担させる方法です。負荷分散の仕組みで要求を各サーバへ振り分ければ、一台に集中していた処理を分けられます。

ただし台数を二倍にすれば、どんな仕事も必ず二倍になるわけではありません。同じデータベースだけへ書込みが集中する、特定の順番でしか実行できない、といった共有部分が残る場合があります。利用者のログイン状態などを一台の中だけに保存しているなら、次の要求が別の台へ届いたときに困らないかも確認します。

### 応用例：業務サーバを増やす計画を点検する

アプリ一台が毎秒40件を処理できる条件で、二台へ分散する計画を立てます。一方、共通のデータベースが毎秒50件までしか処理できず、すべての要求がそこを利用するなら、システム全体を単純に80件と見積もれません。共有部分が先に制限へ達するためです。

対策を選ぶには、データベースで何が詰まるか、読込みと書込みのどちらが多いか、待ち時間はどこで発生するかを測ります。単にアプリ台数を増やすだけでなく、処理の分担や共有部分の容量も検討します。可用性を目的に台数を増やす場合も、同じ物理ホストや電源へすべて置けば、共通故障の影響が残ります。

## 利用形態と費用は、実際の条件をそろえます

パブリッククラウドは広く利用者へ提供されるサービス、プライベートクラウドは特定の組織向けの環境です。複数の環境を組み合わせるハイブリッド構成では、データをどこへ置き、どう接続し、権限をどうそろえるかも必要になります。「自社専用なら必ず安全」「外部サービスなら必ず安い」と一律には決まりません。

従量課金でも、利用する資源や時間、通信、保存量などの費用が関係します。例えば学習用の架空料金を一台一時間10円とし、二台を30日間、毎日24時間動かせば、2×30×24×10＝14,400円です。止めたサーバの保存領域にも料金が残る契約なら、停止だけで請求がゼロになるわけではありません。これは実在サービスの料金案内ではなく、何を掛け、何を別に確認するかの練習です。

## 自力で計画の前提を確認する

1. 物理メモリ24GB、管理用3GB、仮想マシン三台へ各6GBを保証します。余裕は何GBですか。さらに6GB一台を加えると何GB不足しますか。
2. 完成済みのSaaSへ移したため、退職者のアカウント停止も公開範囲の点検も不要としました。何が誤っていますか。
3. 一台のアプリが毎秒60件、共通部分が毎秒90件まで処理できます。二台へ増やせば全体が毎秒120件になる、という見積りを点検してください。

<details><summary>解答と根拠を読む</summary><p>1は24−(3＋6×3)＝3GBの余裕です。一台追加すると必要量27GBとなり、3GB不足します。管理用の3GBも合計へ入れます。</p><p>2はアプリの提供・運用と、利用者や入力データの管理を取り違えています。退職者を残す、広すぎる共有先を選ぶといった利用側の設定は、SaaSを使うだけでは自動的に正しくなりません。</p><p>3は、全要求が共通部分を使うなら毎秒90件が制限になります。アプリ側だけの合計120件を、全体へそのまま当てはめられません。実際にはほかの待ちや処理条件も測定します。</p></details>

## 提供される機能と、自分たちが管理する範囲を対応させます

物理資源、仮想環境、OS、アプリ、データ、利用者を順に分けると、技術と契約のどちらで何を決めるかが見えてきます。構成図の見た目だけで独立性を判断せず、共有する故障要因や容量も確認します。使いやすさを得る一方で、必要な管理まで見失わないことが、サービス選択の基本です。

参照：[NIST SP800-145（クラウドの定義）](https://csrc.nist.gov/pubs/sp/800/145/final)、[Microsoftの共有責任に関する説明](https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility)。2026年11月28日に確認。後者は一提供者の説明であり、個々の契約を置き換えるものではありません。

## 出典と適用範囲

[IPA「ITパスポート試験 シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の項目43・44を参照しました。確認日：2026年11月28日。図と例題は独自に作成した学習用のものです。
