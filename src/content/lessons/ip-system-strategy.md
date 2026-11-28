---
{
  "stableId": "ip-system-strategy",
  "qualification": "it-passport",
  "title": "情報システム戦略と業務プロセス",
  "description": "全体最適と業務改革を説明する。クラウド等の利用形態を比較する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 20,
  "minutes": 115,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 6,
  "syllabus": [
    18,
    19,
    20,
    21
  ],
  "objectives": [
    "全体最適と業務改革を説明する",
    "クラウド等の利用形態を比較する"
  ],
  "prerequisite": "直前の「eビジネスとデジタルサービス」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "BPR",
    "SaaS",
    "TCO",
    "As-Is"
  ],
  "glossary": [
    {
      "term": "BPR",
      "definition": "業務の進め方や仕組みを抜本的に見直す取組。"
    },
    {
      "term": "SaaS",
      "definition": "アプリケーションの機能をサービスとして利用する形態。"
    },
    {
      "term": "TCO",
      "definition": "導入から運用・保守などを含めた総保有コスト。"
    },
    {
      "term": "As-Is",
      "definition": "分析や改革において把握する現状の姿。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "bpr",
      "term": "BPR"
    },
    {
      "id": "saas",
      "term": "SaaS"
    },
    {
      "id": "tco",
      "term": "TCO"
    },
    {
      "id": "as-is",
      "term": "As-Is"
    },
    {
      "id": "to-be",
      "term": "To-Be",
      "definition": "業務やシステムが目指す姿です。現状を表すAs-Isと比べ、変えるべき点を明らかにします。"
    },
    {
      "id": "bpm",
      "term": "BPM",
      "definition": "業務プロセス管理（Business Process Management）です。業務の流れを把握し、実施状況を測りながら改善を重ねます。"
    },
    {
      "id": "on-premises",
      "term": "オンプレミス",
      "definition": "自組織が管理する設備にシステムを置いて運用する形です。"
    }
  ]
}
---

## 経営とシステムの方向を合わせる

**情報システム戦略**は、企業が実現したい目標に対し、ITで何を支え、どのように変えるかを定めるものです。たとえば、注文の取違いを減らしたいなら、入力画面だけでなく、在庫、出荷、顧客への案内まで確認します。一部の部署の入力が速くなっても、後の部署で転記が増えるようでは、仕事全体の改善を評価できません。

全体を整理するときの考え方に**EA（Enterprise Architecture）**があります。業務、データ、アプリケーション、技術基盤のように層を分け、それぞれの関係を見ます。同じ顧客が部署ごとに別の番号で記録されていれば、業務の引継ぎに支障が出ることがあります。データの持ち方と仕事の流れを合わせて検討する理由です。

**DX**では、データやデジタル技術を使い、業務や事業のあり方を変えます。紙の申請書を画面で入力できるようにする変更から、申請を必要としていた手続きを見直す変更まで、取り組む範囲は異なります。どこを変えるのか、何が良くなったときに目標達成と判断するのかを先に示すと、導入後の効果を測れます。


















<!-- ip-upgrade-strategy-start -->

<span id="ip-system-strategy-upgrade-foundations"></span>

## システムの導入案を、業務全体の目的から選ぶ

情報システム戦略は、経営や事業の目標を実現するために、情報システムをどう使うかを考えるものです。新しい製品を導入すること自体を目標にせず、どの業務の何を変え、どんな価値へつなげるかを明らかにします。

業務改善では、作業時間だけでなく待ち時間、二重入力、確認の役割、例外対応も調べます。一部の入力を速くしても、その先の承認待ちが長ければ、顧客が待つ全体の時間はあまり減らないかもしれません。業務モデルと実績の記録を対応させて、改善する箇所を選びます。

導入方法には、既製のソフトウェア、クラウドのサービス、個別開発などがあり、目的への適合、運用負担、費用、変更の自由度などを比較します。提供形態だけで優劣を決めず、担当者、利用環境、データや保守の条件まで含めて選びます。

<figure id="ip-system-strategy-upgrade-process" data-ip-visual-type="relationship"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="申請、承認待ち、確認担当の関係" viewBox="0 0 480 260" width="480" height="260" style="max-width:100%;height:auto;color:var(--ink)"><circle cx="65" cy="40" r="17" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="41" y="63" width="48" height="48" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><line x1="53" y1="111" x2="53" y2="145" stroke="currentColor" stroke-width="2"/><line x1="77" y1="111" x2="77" y2="145" stroke="currentColor" stroke-width="2"/><text x="65" y="180" font-size="26" text-anchor="middle" fill="currentColor">申請者</text><rect x="160" y="55" width="140" height="90" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="230" y="92" font-size="26" text-anchor="middle" fill="currentColor">承認待ち</text><text x="230" y="125" font-size="26" text-anchor="middle" fill="currentColor">90分</text><circle cx="405" cy="40" r="17" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="381" y="63" width="48" height="48" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><line x1="393" y1="111" x2="393" y2="145" stroke="currentColor" stroke-width="2"/><line x1="417" y1="111" x2="417" y2="145" stroke="currentColor" stroke-width="2"/><text x="405" y="180" font-size="26" text-anchor="middle" fill="currentColor">確認担当</text><line x1="95" y1="100" x2="155" y2="100" stroke="var(--teal)" stroke-width="3"/><line x1="305" y1="100" x2="370" y2="100" stroke="var(--teal)" stroke-width="3"/></svg><figcaption id="ip-system-strategy-upgrade-process-caption">入力と確認の作業に加え、担当をまたぐ待ち時間が業務全体へ影響します。</figcaption></figure>

<span id="ip-system-strategy-upgrade-case-1"></span>

### 基本例：部分の改善を全体の時間へ戻す

申請入力10分、承認待ち90分、確認10分の仕事では、合計110分かかります。入力を5分へ短縮しても合計は105分です。入力時間は半減しましたが、全体では5分の改善です。何を分母として改善率を報告しているかも確認します。

<figure id="ip-system-strategy-upgrade-time" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="業務全体にかかる時間" viewBox="0 0 480 290" width="480" height="290" style="max-width:100%;height:auto;color:var(--ink)"><text x="10" y="66" font-size="26" text-anchor="start" fill="currentColor">元の業務</text><rect x="175" y="42" width="165.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="345.0" y="67" font-size="26" text-anchor="start" fill="currentColor">110分</text><text x="10" y="141" font-size="26" text-anchor="start" fill="currentColor">入力短縮</text><rect x="175" y="117" width="157.5" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="337.5" y="142" font-size="26" text-anchor="start" fill="currentColor">105分</text><text x="10" y="216" font-size="26" text-anchor="start" fill="currentColor">待ち短縮</text><rect x="175" y="192" width="75.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="255.0" y="217" font-size="26" text-anchor="start" fill="currentColor">50分</text><text x="175" y="250" font-size="26" text-anchor="start" fill="currentColor">棒の上限 120分</text></svg><figcaption id="ip-system-strategy-upgrade-time-caption">入力10→5分の案は全体105分、待ち90→30分の案は全体50分です。他の条件は同じとします。</figcaption></figure>

<span id="ip-system-strategy-upgrade-case-2"></span>

### 標準例：承認の方法を変える

条件内の申請だけ自動判定し、承認待ちを30分へ短縮できる案なら、入力10＋待ち30＋確認10＝50分です。通常案件を自動化する場合、どの条件を満たせば自動判定できるか、例外を誰が確認するかを決める必要があります。速さの改善と必要な統制の維持を両立させます。

<section class="ip-visual-lab" data-ip-lab id="ip-system-strategy-visual-lab" aria-labelledby="ip-system-strategy-visual-lab-title"><h3 id="ip-system-strategy-visual-lab-title">条件を変えて、見える資料から判断する</h3><p>初めの図と説明を読んだ後、条件を切り替えてください。どの数量・項目・関係が変わり、結論にどう影響するかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を選ぶ</legend><label for="ip-system-strategy-lab-choice">比較する条件</label><select id="ip-system-strategy-lab-choice" data-ip-lab-choice><option value="0">元の業務</option><option value="1">入力だけ半減</option><option value="2">承認待ちを短縮</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-label="元の業務" data-ip-lab-summary="作業と待ちを合わせて110分です。顧客が待つ全体の時間を確かめます。"><h4>元の業務</h4><div class="ip-worked-artifact"><p><strong>業務の所要時間</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-system-strategy-strategy-doc-state0-caption"><table><caption id="ip-system-strategy-strategy-doc-state0-caption">業務の所要時間</caption><thead><tr><th scope="col">入力</th><th scope="col">待ち</th><th scope="col">確認</th><th scope="col">合計</th></tr></thead><tbody><tr><th scope="row">10分</th><td>90分</td><td>10分</td><td>110分</td></tr></tbody></table></div></div><p>作業と待ちを合わせて110分です。顧客が待つ全体の時間を確かめます。</p></div><div data-ip-lab-state="1" data-ip-lab-label="入力だけ半減" data-ip-lab-summary="入力時間は半減しても全体の改善は5分です。一部分の改善率と全体の成果を区別します。" hidden><h4>入力だけ半減</h4><div class="ip-worked-artifact"><p><strong>業務の所要時間</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-system-strategy-strategy-doc-state1-caption"><table><caption id="ip-system-strategy-strategy-doc-state1-caption">業務の所要時間</caption><thead><tr><th scope="col">入力</th><th scope="col">待ち</th><th scope="col">確認</th><th scope="col">合計</th></tr></thead><tbody><tr><th scope="row">5分</th><td>90分</td><td>10分</td><td>105分</td></tr></tbody></table></div></div><p>入力時間は半減しても全体の改善は5分です。一部分の改善率と全体の成果を区別します。</p></div><div data-ip-lab-state="2" data-ip-lab-label="承認待ちを短縮" data-ip-lab-summary="待ちを短縮できれば全体は50分です。ただし、必要な確認や例外の扱い、実現費用等も併せて確認します。" hidden><h4>承認待ちを短縮</h4><div class="ip-worked-artifact"><p><strong>業務の所要時間</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-system-strategy-strategy-doc-state2-caption"><table><caption id="ip-system-strategy-strategy-doc-state2-caption">業務の所要時間</caption><thead><tr><th scope="col">入力</th><th scope="col">待ち</th><th scope="col">確認</th><th scope="col">合計</th></tr></thead><tbody><tr><th scope="row">10分</th><td>30分</td><td>10分</td><td>50分</td></tr></tbody></table></div></div><p>待ちを短縮できれば全体は50分です。ただし、必要な確認や例外の扱い、実現費用等も併せて確認します。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>元の業務</dt><dd>作業と待ちを合わせて110分です。顧客が待つ全体の時間を確かめます。</dd><dt>入力だけ半減</dt><dd>入力時間は半減しても全体の改善は5分です。一部分の改善率と全体の成果を区別します。</dd><dt>承認待ちを短縮</dt><dd>待ちを短縮できれば全体は50分です。ただし、必要な確認や例外の扱い、実現費用等も併せて確認します。</dd></dl></details><p class="ip-lab-note">図の操作は、このページで理解を確かめる練習です。章末のテストとは別で、操作自体は得点に加算しません。</p></section>

<span id="ip-system-strategy-upgrade-case-3"></span>

### 条件変更例：導入数を、利用と成果に結び付ける

100人へアカウントを配り、実際の利用者が60人、目的の仕事を完了できた人が45人だったとします。配布数100と利用者60、完了者45は別の指標です。導入したという事実だけで業務改善の成果を達成したとせず、どこで利用や完了を妨げているか調べます。

<span id="ip-system-strategy-upgrade-independent"></span>

### 新しい条件で自分で確かめる

入力8分、待ち60分、確認12分の業務で、入力を4分へ短縮する案と待ちを20分へ短縮する案があります。他の条件が同じなら、各案の全体時間は何分ですか。

<details><summary>解答と考え方を読む</summary><p>元は80分。入力短縮案は4＋60＋12＝76分、待ち短縮案は8＋20＋12＝40分です。時間だけなら後者の効果が大きい一方、費用や確認の要件なども併せて判断します。</p></details>

<!-- ip-upgrade-strategy-end -->


## 業務そのものを見直す

<a class="lesson-term" data-lesson-term href="#lesson-term-as-is">As-Is</a>は現状、<a class="lesson-term" data-lesson-term href="#lesson-term-to-be">To-Be</a>は目指す姿です。<a class="lesson-term" data-lesson-term href="#lesson-term-bpr">BPR</a>は業務の仕組みを抜本的に見直す取組、<a class="lesson-term" data-lesson-term href="#lesson-term-bpm">BPM</a>は業務プロセスを継続的に管理・改善する取組です。ワークフローは申請・承認などの流れを支えます。BPOは業務の一部を外部へ委託する形です。システムだけ入れ替えて不要な承認が残れば、待ち時間は減りません。

## サービスとしてITを使う

ITをサービスとして使うときは、提供者が用意する範囲と、利用者が自分で管理する範囲を確認します。<a class="lesson-term" data-lesson-term href="#lesson-term-saas">SaaS</a>はアプリケーションを利用する形です。利用者は完成した機能を使えますが、利用者の登録、アクセス権限、入力するデータなどの管理は必要です。

PaaSは、アプリケーションを開発・実行するための基盤を提供します。利用者が作ったアプリケーションを載せるので、その処理や設定は利用者の仕事になります。IaaSは仮想サーバなどの基盤を提供する形で、利用者がOSやアプリケーションを管理する範囲が広くなります。具体的な責任は、サービスの契約と仕様を確認します。

自組織の設備で運用する形が<a class="lesson-term" data-lesson-term href="#lesson-term-on-premises">オンプレミス</a>です。設置場所の違いだけでなく、機器の更新、運用、障害対応を誰が担うかまで比べる必要があります。クラウドを選んだ場合も、情報の利用目的やアクセス権限を提供者へ任せきりにできるわけではありません。

別の機能やデータを利用するための接点をAPIといいます。たとえば配送状況を取得するAPIがあれば、販売側の画面で配送情報を表示する連携を検討できます。SOAはサービスというまとまりで機能を分け、組み合わせる考え方です。連携先の機能、データの定義、失敗時の取扱いをそろえると、業務全体を支える構成を考えやすくなります。

## 導入後の活用と評価

使い方の教育、ヘルプ、マニュアル、利用状況の測定を用意します。導入費用だけでなく運用・保守・移行を含めた<a class="lesson-term" data-lesson-term href="#lesson-term-tco">TCO</a>を比較し、業務時間や品質への効果を確認します。ITガバナンスでは、経営の意思とITの活動・責任を整合させます。

<span id="ip-system-strategy-source-reasoning"></span>

## 部署の処理時間を足し、業務全体の改善を測る

申請の処理を電子化する場合、画面への入力だけを速くしても、業務全体の時間が短くならないことがあります。次の数値は申請一件の平均で、入力後の確認と差戻しも対象に含めています。

<figure id="ip-system-strategy-source-table">
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-system-strategy-source-caption">
<table>
<caption id="ip-system-strategy-source-caption">部署の処理時間を足し、業務全体の改善を測る</caption>
<thead><tr><th scope="col">工程</th><th scope="col">変更前</th><th scope="col">案Aを導入した後</th></tr></thead>
<tbody>
<tr><th scope="row">申請者の入力</th><td>8分</td><td>4分</td></tr>
<tr><th scope="row">担当部署での確認と転記</th><td>6分</td><td>9分</td></tr>
<tr><th scope="row">差戻しに伴う追加作業</th><td>2分</td><td>3分</td></tr>
<tr><th scope="row">業務全体</th><td>16分</td><td>16分</td></tr>
</tbody>
</table>
</div>
<figcaption>元の記録と判断の根拠を、同じ行で照合します。</figcaption>
</figure>

入力は4分短くなっていますが、その後の確認が3分、差戻しが1分増え、全体は16分のままです。申請者の負担が軽くなったという効果は確認できても、仕事全体の効率が上がったとするには別の根拠が必要です。

現状を表すAs-Isから、目指すTo-Beへ移る際は、入力されたデータを誰が再利用し、どこで承認や照合をするかをたどります。案Aで転記が増えた原因が、部門間で同じ項目を別名で持っていることなら、画面の速度だけを直しても解決しません。項目の定義やデータの受渡しも変更の対象になります。

<span id="ip-system-strategy-source-practice"></span>

### 別の条件で判断する

案Bでは入力5分、確認4分、差戻し1分になります。申請一件の作業時間は変更前から何分減り、削減率は何％でしょうか。

<details>
<summary>考え方と答えを確かめる</summary>
<p>合計は10分なので6分の削減です。削減率は6÷16×100＝37.5％です。入力だけではなく、同じ範囲の工程を合計して比較します。</p>
</details>

## 例とまとめ

申請を電子化する前に、二重入力や不要な承認を調べ、To-Beを定めます。SaaSに移しても、承認権限や退職者アカウントを放置してよいわけではありません。技術の選択と業務の設計、利用者への定着を一緒に考えます。

## 業務の目的からシステムの役割を決める

窓口で同じ住所を二度入力し、担当間で確認が長引くとします。既存の紙を画像に置き換えるだけでは転記が残ります。まず受付、確認、承認、通知を作業と情報の流れに分けます。重複入力は一度にできるか、確認が必要な法的・業務上の理由は何かを関係者と確かめます。業務の再設計を伴うかどうかは、製品を導入したかだけでは決まりません。

システム戦略では経営目標とITの使い方をつなぎ、優先すべき業務と投資を決めます。窓口の負担軽減を目的とするなら、申請の処理時間と入力誤りを測ります。職員の処理が速くなっても、利用者が入力に長く掛かるようになれば全体が改善したとは限りません。導入前後で対象と測定条件をそろえ、現場の利用を支える研修と改善窓口を用意します。

既製のソリューションを選ぶときは、必要な業務にどこまで適合するか、運用を合わせられるか、データ移行や終了時の取り出しが可能かを比較します。購入価格だけでなく変更費用、教育、保守、停止時の代替も含めて考えます。

<details><summary>紙を画像に変えれば、承認の待ち時間も減る？</summary><p>媒体の変更だけで承認の手順は変わりません。滞留箇所と確認の目的を整理して施策を選びます。</p></details>

<span id="depth-system-strategy"></span>

## 受付から記録までを描き、システム化の価値を測る

### 見えている症状から、変えるべき業務を探す

修理受付の平均待ち時間を短縮したいとします。現状を観察すると、担当者が電話で聴いた内容を紙に書き、別の人が台帳に転記し、部品の在庫が確認できるまで折り返しを保留します。フロー図やBPMNで役割ごとの作業と分岐を追うと、引継ぎと待ちが見えます。DFDでは、どこで受付内容が作られ、どの処理がどのデータを読み書きするかを追えます。E-R図は顧客、修理依頼、部品などの関係を整理するのに使います。同じ業務でも問いが違えば図も変わります。

既存の転記を自動化するならRPAも候補ですが、受付内容を一か所に記録して再入力をなくせるなら、仕事そのものを見直せます。業務プロセスを抜本的に組み替えるBPRと、業務を可視化して測定・改善し続けるBPMは、その規模や活動の続き方に着目して区別します。入力を自動化しただけで、在庫確認の待ちがなくなるとは限りません。修理受付から担当確定まで、どの区間を短くしたいかを先に決めます。

<figure id="ip-system-strategy-existing-visual"><svg viewBox="0 0 400 189" width="400" height="189" style="max-width:100%;height:auto" role="img" aria-label="受付する、修理依頼を一度だけ登録。部品を確認する、品番で正本の在庫を参照。担当と訪問日を確定、受付から確定までを測定"><g fill="currentColor" text-anchor="middle" font-size="16"><rect x="13" y="4" width="374" height="49" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor"/><text x="200" y="24" font-weight="bold">受付する</text><text x="200" y="43">修理依頼を一度だけ登録</text><path d="M200 53v9m-4-5 4 5 4-5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="67" width="374" height="49" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor"/><text x="200" y="87" font-weight="bold">部品を確認する</text><text x="200" y="106">品番で正本の在庫を参照</text><path d="M200 116v9m-4-5 4 5 4-5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="130" width="374" height="49" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor"/><text x="200" y="150" font-weight="bold">担当と訪問日を確定</text><text x="200" y="169">受付から確定までを測定</text></g></svg><figcaption>紙から台帳への転記をなくしても、在庫確認に時間がかかるなら全体の待ちは残ります。</figcaption></figure>

### 正本を決めてから、使いやすい接点を追加する

在庫の正確な数量と更新履歴は基幹の記録システム（SoR）に置きます。顧客に状況を示して問合せを受ける画面は、やり取りを担うSoEの例です。新しい画面が別々に在庫を修正できると、どちらが正しい値か分からなくなります。データの正本と更新責任を明確にし、接点は必要な情報だけを参照します。業務・データ・アプリケーション・技術の全体像をそろえるEAの観点で、部門ごとに同じ機能を作る無駄を見つけられます。

SaaSを選ぶ場合は、導入の速さだけでなく、必要な役割分け、データの持出し、提供停止時の代替手段も比べます。初期費用60万円、月額5万円、導入後12か月運用なら、この範囲の総費用は120万円です。月100時間減り、時間当たり2,000円に換算するなら、12か月の作業時間の効果は240万円相当です。空いた時間を他の仕事に使うのか、実際に支払が減るのかで効果の意味は異なります。運用開始後には受付時間だけでなく、入力できない利用者の割合や電話窓口の負担も測り、研修、支援窓口、代替経路を用意します。

<span id="adoption-measure-case"></span>

### 導入効果を測るとき、使わなかった人も分母に入れる

新しい社内申請システムを150人に案内し、研修には90人、実際の申請には72人が参加したとします。研修参加者のうち利用した率は、72人の全員が研修に出ていたという条件で80％です。全員に使ってもらうことが目標なら、利用率は72÷150＝48％です。研修の参加者だけを見ると、案内が届かなかった人や、利用時に困った人の存在が見えません。

以前は紙で一件7分、新システムでは一件4分だと測れたとしても、窓口の支援に一件3分がかかり、利用者の手順に慣れるまで支援が毎回必要なら、合計の人手は減っていないかもしれません。導入の評価では、利用者、窓口、運用担当の作業を同じ範囲で比べます。端末を持たない人や画面操作に支援が必要な人も、別の方法で申請できるようにします。利用のしやすさやデジタルディバイドへの対策は、数値を悪く見せないために分母を狭めることでは解決しません。

出題範囲の参照：[IPA ITパスポート試験シラバス Ver.6.5（本文22〜24ページ）](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)。

<span id="textbook-system-strategy"></span>

## 事業の目標を測れる業務変更へ落とす

貸出サービスで「返却を早くする」を目標にします。現状では、返却の記録と点検の記録を異なる台帳で管理し、返却から再貸出可能になるまで平均2日かかります。経営目標を「平均1日以内」に具体化し、記録の同期、点検担当への通知、例外の扱いを候補にします。別に在庫を増やす案も考えられますが、点検待ちという原因を解消するわけではありません。

### 例題：作業の流れから待ち時間を見つける

返却当日17時に受け付け、担当者が翌日10時に記録を読み、11時に点検を終えました。返却から点検終了までは18時間、点検は1時間、記録を読むまでの待ちは17時間です。作業時間を20分短くする案と、返却時に自動で知らせて待ちを減らす案では、効く部分が違います。現状と改善後の業務フローに、担当、受渡し、判断条件を並べ、待ち時間と点検品質を別々に測ります。

供給形態は、複数製品を統合して業務に合わせるSI、既製サービスをそのまま使う形態、外部へ運用も委託する形態で異なります。共通の予約システムを採用するときは、誰がデータを管理し、変更を決め、障害や契約終了時にどう持ち出すかを確認します。私物端末を業務に使う場合は、組織データの保護と端末紛失時の手順も設計します。

| 記録した事実 | 時刻 | 次の時点まで |
| --- | --- | ---: |
| 返却 | 当日17時 | 17時間の待ち |
| 記録の確認と点検開始 | 翌日10時 | 1時間の作業 |
| 点検終了 | 翌日11時 | 再貸出可能 |

<span id="textbook-system-strategy-transfer"></span>

### 改善前後を同じ期間と単位で比較する

問い合わせ窓口に検索機能を入れたところ、4週間で有人対応が240件から180件に減りました。同じ時期に全体の問い合わせも600件から400件に減っています。有人対応率は40％から45％へ上がったため、件数だけから自己解決が進んだとは言えません。問い合わせの種類や対象者をそろえ、自己解決率、再問い合わせ率、対応時間を測ります。目標から測定指標を決め、導入後も同じ定義で記録します。

<span id="textbook-system-strategy-provider"></span>

### サービスを選ぶときは管理範囲を比べる

自社施設でサーバを管理するオンプレミスでは、機器、設置場所、運用を自社が用意します。ハウジングでは自社が用意した機器を事業者の設備に置きます。ホスティングでは事業者のサーバを借ります。クラウドのIaaSで仮想サーバを使う場合は、利用者がOSなどの設定と運用を担う範囲があります。SaaSでは業務アプリを利用しますが、アカウント管理や自社データの扱いは引き続き利用側に残ります。契約ごとに責任範囲が異なるので、名称だけで決めません。

| 選択肢 | 自社に必要な作業の例 |
| --- | --- |
| ハウジング | 持ち込む機器の調達、設置後の管理 |
| IaaS | 仮想サーバ内のOS更新、権限設定 |
| SaaS | 利用者の登録・削除、自社データの運用ルール |

廃止時には、データを読み戻せる形式、取り出す時間、削除の扱いも確認します。毎月の費用が低くても、使い続けるための社内作業や終了時の費用が大きいことがあります。

<span id="textbook-system-strategy-choice"></span>

### 部門の提案を、共通の目標から比べる

病院の予約窓口は、予約の取り違えを月30件から10件以下に減らす目標を立てました。候補Aは空き枠をウェブで公開する案、候補Bは予約を共通台帳で管理し、重複を登録時に知らせる案、候補Cは受付の入力画面を見やすくする案です。取り違え30件のうち、同じ枠を二つの窓口で登録した事例が24件なら、まずBを評価します。Aは利便性を上げても窓口同士の重複を必ずしも防げません。Cは入力をしやすくしますが、別の台帳を使う限り重複を検出できません。

| 資料で分かった原因 | 比較の着眼点 |
| --- | --- |
| 24件は窓口間の重複 | 複数の窓口で同じ枠を見て、登録時に照合できるか |
| 残り6件は入力時の選択ミス | 画面の変更や確認手順で選択を正しくできるか |

採用の判断には、データ移行や混雑時の運用、停止時の代替も含めます。導入後は同じ定義で取り違えを数え、原因別に目標の達成を確認します。

<span id="ip-system-strategy-decision-section"></span>

## 使える人、使った人、解決できた人を順に数える

システム化の効果は、何を目的に導入したかで測り方が変わります。手続をオンラインへ移すなら、導入対象の人数、利用した人数、手続を最後まで終えた人数を記録します。割合を出すときは、何に対する値かが分かるように分母を添えます。利用率が低ければ案内や使える条件を確認し、利用率が高いのに完了率が低ければ、入力や受付の工程を見直すという順序です。

<figure id="ip-system-strategy-worked-decision">
<figcaption id="ip-system-strategy-worked-decision-caption">オンライン申請の試行で記録した人数</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-system-strategy-worked-decision-caption">
<table>
  <thead><tr><th scope="col">工程</th><th scope="col">人数</th><th scope="col">見たいこと</th></tr></thead>
  <tbody>
    <tr><th scope="row">オンライン申請の対象</th><td>500人</td><td>利用率の分母</td></tr>
    <tr><th scope="row">オンライン申請を開始</th><td>150人</td><td>対象から実際に進んだ人数</td></tr>
    <tr><th scope="row">オンラインで手続を完了</th><td>120人</td><td>開始者のうち最後まで進んだ人数</td></tr>
  </tbody>
</table>
</div>
</figure>

開始者を対象で割ると150÷500＝30％です。開始者のうち完了した割合は120÷150＝80％、対象のうちオンラインで完了した割合は120÷500＝24％となります。80％を全員の完了率と読むと、オンラインを使っていない350人が消えます。また、完了していない30人の中にも、紙で手続を終えた人がいるかもしれません。全体の窓口負荷を評価するときは、紙とオンラインを重複なく数えます。

<section class="guided-lesson" id="ip-system-strategy-guided-transfer" aria-labelledby="ip-system-strategy-guided-transfer-title">
<h3 id="ip-system-strategy-guided-transfer-title">条件を変えて確かめる</h3>
<p id="ip-system-strategy-guided-transfer-prompt">改善後も対象500人は同じで、開始は200人、オンライン完了は150人です。対象者のうちオンラインで完了した割合は何％ですか。</p>
<form data-guided-practice data-expected="30" data-guided-hint="求めるのは「対象者のうち」です。開始者を分母にする計算とは意味が異なります。" aria-labelledby="ip-system-strategy-guided-transfer-title" aria-describedby="ip-system-strategy-guided-transfer-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="ip-system-strategy-guided-transfer-input">答え（％）</label> <input id="ip-system-strategy-guided-transfer-input" name="answer" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>150÷500×100＝30％です。150÷200＝75％は、開始した人の完了率です。</p>
</details>
</section>

<span id="ip-system-strategy-decision-independent"></span>

### 自分で判断する

別拠点では対象200人、開始160人、完了80人でした。案内を広める仕事と、入力途中で止まる原因を探す仕事のどちらを先に調べると考えますか。

<details><summary>考え方と答えを確認する</summary><p>開始は160÷200＝80％、開始後の完了は80÷160＝50％です。開始した人の半数が完了していないので、最初は入力や手続途中で止まる条件を確かめます。どこで止まるかは、工程別の離脱記録や問い合わせを見て判断します。</p></details>










<!-- ip-strategy-scope-bridge-start -->

<span id="ip-system-strategy-scope-bridge"></span>

## 導入後に使えるようにする仕事も、計画へ含める

デジタルリテラシーは、デジタル技術の意味や使い方を理解し、目的へ効果的に活用する能力です。操作手順を暗記するだけでなく、記録の意味を読み、適切な権限や情報の取扱いを守り、問題が起きたときに助けを求められることも関係します。

基本例では、全員へ利用者IDを配った後、初めて使う人が申請の途中で止まったとします。配布数だけでは、業務で使えたかは分かりません。実際の操作を観察し、説明や研修、相談窓口、画面の改善などを組み合わせます。利用できる人とできない人の差であるデジタルディバイドにも配慮します。

標準例として、個人所有の端末を業務に使うBYODを導入する場合です。端末購入費が減る可能性だけでなく、紛失時、更新、業務データの保存、利用者のプライバシー、退職後の扱いなどの管理条件を確認します。会社所有でないことは、業務情報の管理責任がなくなることを意味しません。

条件変更の例では、同じ業務をSaaSで提供する案へ変えます。アプリケーションの提供や基盤の管理を提供者が担う部分があっても、利用者や権限の登録、入力する情報の扱いなど、利用側が行う仕事は残ります。何を任せ、何を自分で管理するかを合意した範囲で確認します。

新しい練習です。導入後の満足度調査で回答者の多くが毎日使う人でした。利用していない人も含めて導入効果を評価できるでしょうか。回答者が代表する範囲を確認し、未利用の理由や必要な支援を別途調べます。利用者の満足と、全対象者が業務を達成できることを区別します。

<!-- ip-strategy-scope-bridge-end -->
