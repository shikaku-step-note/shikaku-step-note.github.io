---
{
  "stableId": "ip-business-systems",
  "qualification": "it-passport",
  "title": "ERP・SCM・CRM・SFA：業務をつなぐ仕組みと使い分け",
  "description": "注文から在庫・出荷・請求までを追い、全社統合・供給網・顧客・営業の目的を区別する。仕組みから例題、条件変更と理解度チェックまで学べる無料教材です。",
  "order": 16,
  "minutes": 105,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 3,
  "syllabus": [
    12,
    14
  ],
  "objectives": [
    "ERP・SCM・CRM・SFAの目的と扱う記録を区別する",
    "注文・在庫・出荷・請求の状態を対応させる",
    "システムをつなぐ前に統一すべき識別子と業務ルールを説明する"
  ],
  "prerequisite": "「マーケティングと経営管理システム」の基本を使います。必要な考え方は本章でも短く振り返ります。",
  "keywords": [
    "ERP",
    "SCM",
    "CRM",
    "SFA",
    "基幹業務",
    "マスターデータ"
  ],
  "glossary": [
    {
      "term": "ERP",
      "definition": "Enterprise Resource Planningです。会計・販売・生産などの基幹業務を統合的に管理する考え方や、そのための仕組みを指します。"
    },
    {
      "term": "SCM",
      "definition": "Supply Chain Managementです。調達から生産・流通までの供給網を全体で管理する考え方です。"
    },
    {
      "term": "CRM",
      "definition": "Customer Relationship Managementです。顧客との関係を把握し、継続的な価値提供につなげる考え方です。"
    },
    {
      "term": "SFA",
      "definition": "Sales Force Automationです。商談や訪問など営業活動の記録・管理を支援する仕組みです。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "business-systems-term-1",
      "term": "ERP",
      "definition": "Enterprise Resource Planningです。会計・販売・生産などの基幹業務を統合的に管理する考え方や、そのための仕組みを指します。"
    },
    {
      "id": "business-systems-term-2",
      "term": "SCM",
      "definition": "Supply Chain Managementです。調達から生産・流通までの供給網を全体で管理する考え方です。"
    },
    {
      "id": "business-systems-term-3",
      "term": "CRM",
      "definition": "Customer Relationship Managementです。顧客との関係を把握し、継続的な価値提供につなげる考え方です。"
    },
    {
      "id": "business-systems-term-4",
      "term": "SFA",
      "definition": "Sales Force Automationです。商談や訪問など営業活動の記録・管理を支援する仕組みです。"
    }
  ]
}
---

<span id="ip-business-systems-teaching-1"></span>

## 業務システムは、部門の記録と判断をつなぐ

業務システムは、受注、在庫、製造、会計、顧客対応などの仕事を情報で支える仕組みです。商品を一つ売る場合でも、注文を受けた事実、商品を確保した事実、出荷した事実、代金を請求した事実は同じではありません。それぞれを担当する部門が別々の表を作るだけでは、二重入力や伝達の遅れによって記録が食い違いやすくなります。

<a class="lesson-term" data-lesson-term href="#lesson-term-business-systems-term-1">ERP</a>、<a class="lesson-term" data-lesson-term href="#lesson-term-business-systems-term-2">SCM</a>、<a class="lesson-term" data-lesson-term href="#lesson-term-business-systems-term-3">CRM</a>、<a class="lesson-term" data-lesson-term href="#lesson-term-business-systems-term-4">SFA</a>は、何を改善したいかという目的に対応して整理する用語です。実際の製品では複数の機能が組み合わされることがあります。そのため、製品名や画面の数から分類するより、対象となる業務、利用する記録、判断する目的を確認することが重要です。

前のマーケティングの章では、顧客を選び、価値を届ける施策を考えました。本章では、その施策を実行するために、誰がどの記録を使い、何を更新する必要があるかを追います。顧客情報と商品の供給情報が結び付くことで、広告で約束した価値を実際に届けられるようになります。

<span id="ip-business-systems-teaching-2"></span>

## ERPでは、同じ取引を全社で一貫して扱う

<span id="ip-scope-12-1"></span>

ERPは、企業の主要な業務を統合的に管理する考え方です。たとえば受注した商品、出荷した数量、請求した金額を同じ取引の識別子で対応させると、販売部門と会計部門が異なる数字を転記し続ける負担を減らせます。統合する目的は、すべてを一画面に表示することではなく、必要な記録を整合した状態で使えるようにすることです。

統合に先立って、商品コード、顧客コード、数量の単位、取引の状態などの意味をそろえる必要があります。各部署が同じコードを別の商品へ使っていたら、システムを接続しても意味の矛盾が広がります。商品や取引先などの共通の基準情報をマスターデータと呼び、その変更を誰が承認するかも決めます。

統合しても、すべての記録を同時に同じ状態へするわけではありません。受注は済んでいるが未出荷、出荷は済んでいるが未入金という状態は、現実の業務として正しく存在します。正しい順序と条件で次の処理へ進み、必要な差を説明できることが大切です。

<figure id="ip-business-systems-order" data-ip-visual-type="illustration"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="注文番号R042の商品三個を出荷し六千円請求する" viewBox="0 0 480 270" width="480" height="270" style="max-width:100%;height:auto;color:var(--ink)"><rect x="15" y="70" width="130" height="110" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="80" y="105" font-size="26" text-anchor="middle" fill="currentColor">注文 R042</text><text x="80" y="145" font-size="26" text-anchor="middle" fill="currentColor">P10 × 3</text><rect x="185" y="40" width="130" height="170" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="250" y="78" font-size="26" text-anchor="middle" fill="currentColor">倉庫</text><rect x="195" y="110" width="28" height="45" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="235" y="110" width="28" height="45" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="275" y="110" width="28" height="45" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><line x1="145" y1="120" x2="180" y2="120" stroke="var(--teal)" stroke-width="3"/><rect x="355" y="70" width="110" height="110" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="410" y="105" font-size="26" text-anchor="middle" fill="currentColor">請求</text><text x="410" y="145" font-size="26" text-anchor="middle" fill="currentColor">6,000円</text><line x1="320" y1="120" x2="350" y2="120" stroke="var(--teal)" stroke-width="3"/></svg><figcaption id="ip-business-systems-order-caption">図の三個と注文数量3個を対応させます。出荷前、出荷後、未入金を一つの状態にまとめません。</figcaption></figure>

<span id="ip-business-systems-teaching-3"></span>

## SCMでは、供給網全体の数量と時点を合わせる

<span id="ip-scope-14-1"></span>

SCMは、原材料の調達、生産、配送、販売へとつながる供給網を管理します。一つの倉庫だけの在庫を最小にしても、欠品が増えて販売機会を失ったり、緊急配送の費用が増えたりすれば、全体としてよい結果とは限りません。必要な物を、必要な場所と時点へ届けるために、部門や企業をまたぐ情報を使います。

注文数、倉庫にある数量、すでに別の注文へ確保した数量、入荷予定、補充までの日数を区別します。現在100個ある商品でも、80個が既存注文向けに確保されていれば、新しい注文に使えるのは20個です。来週50個入荷するという情報は、今日中に出荷する注文の在庫にはそのまま使えません。数量と日付を組み合わせて判断します。

POSは販売時点の情報を収集する仕組みで、売れた商品や数量の把握に役立ちます。販売情報を供給網の判断に生かす場合でも、特売や欠品などの条件を確認せず、過去の数をそのまま将来へ当てはめないようにします。在庫管理と発注方式の章では、この数量の扱いをさらに計算で確かめられます。

<span id="ip-business-systems-teaching-4"></span>

## CRMとSFAでは、顧客との関係と営業活動を区別する

CRMでは、顧客の購買履歴、問い合わせ、要望などを把握し、継続的な価値提供につなげます。購入した直後の商品と無関係な案内を繰り返すより、購入済みの内容や困りごとを確認して適切に対応する方が、関係の改善に結び付きます。ただし顧客情報を集める際は、利用目的や権限、保管などのルールも必要です。

SFAは、商談の状況、訪問予定、見積り、次の対応など、営業活動の管理を支えます。たとえば見積りを送った件数と、受注が確定した件数は別です。商談の進捗を共有すると、担当者が不在でも次に必要な対応を把握しやすくなります。問い合わせ履歴を見て継続支援を考えるCRMと、営業の過程を把握するSFAは目的に違いがありますが、記録を連携することもあります。

<figure id="ip-business-systems-record" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>受注・出荷・請求照合票</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-business-systems-strategy-doc-record-caption"><table><caption id="ip-business-systems-strategy-doc-record-caption">受注・出荷・請求照合票</caption><thead><tr><th scope="col">記録</th><th scope="col">注文番号</th><th scope="col">数量・金額</th></tr></thead><tbody><tr><th scope="row">受注</th><td>R042</td><td>P10を3個</td></tr><tr><th scope="row">出荷</th><td>R042</td><td>P10を3個</td></tr><tr><th scope="row">請求</th><td>R042</td><td>6,000円</td></tr></tbody></table></div></div><figcaption id="ip-business-systems-record-caption">異なる部門の資料でも、同じ取引と項目を対応付けて照合します。</figcaption></figure>

<span id="ip-business-systems-teaching-5"></span>

## 基本例：一件の注文を、出荷と請求へつなぐ

注文R042は商品P10を3個、単価2,000円で購入する内容です。注文の受付で受注記録を作り、在庫から3個を確保し、出荷が完了したときに出荷記録を作ります。請求額は3×2,000＝6,000円です。ここでは送料や税金を考慮しない設例とします。

受注部門の記録が3個、倉庫の出荷記録が2個なら、単に表の総件数が一致するかだけでは十分に確認できません。注文番号、商品コード、数量、状態を対応させ、分納なのか、欠品なのか、入力誤りなのかを調べます。ERPによる業務の統合は、この対応を追えるようにすることと関係します。

<span id="ip-business-systems-teaching-6"></span>

## 標準例：供給の遅れに、どの情報が必要か

新しい注文が30個で、倉庫の実在庫100個のうち80個を既存注文へ確保済みとします。未確保の在庫は20個なので、すぐに全数を出荷するには10個不足します。入荷予定50個が明後日で、顧客が希望する出荷日は明日なら、入荷予定を足して70個あると判断してはいけません。

必要なのは、別倉庫からの移送、納期の調整、分納の可否などを含む供給側の確認と、顧客側の条件の確認です。供給網を読むSCMの視点と、顧客との合意を扱うCRM等の情報が結び付きます。適切なシステムを選ぶ問題でも、困っている事実が数量・納期なのか、顧客対応なのかを読み分けます。

<section class="ip-visual-lab" data-ip-lab id="ip-business-systems-visual-lab" aria-labelledby="ip-business-systems-visual-lab-title"><h3 id="ip-business-systems-visual-lab-title">条件を変えて、変わる箇所と理由を確かめる</h3><p>表示された記録・図を読み、先に結論を考えてから別の条件を選んでください。数値だけでなく、どの前提が変わるかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を選ぶ</legend><label for="ip-business-systems-lab-choice">比較する条件</label><select id="ip-business-systems-lab-choice" data-ip-lab-choice><option value="0">全数をすぐ出荷できる</option><option value="1">10個足りない</option><option value="2">今日の出荷には使えない</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-label="全数をすぐ出荷できる" data-ip-lab-summary="今日使えるのは100−60＝40個、不足は0個です。今日の出荷と明後日の入荷は時点が違うので、予定数を無条件に加えません。"><h4>全数をすぐ出荷できる</h4><div class="ip-worked-artifact"><p><strong>出荷判定票</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-business-systems-strategy-doc-state0-caption"><table><caption id="ip-business-systems-strategy-doc-state0-caption">出荷判定票</caption><thead><tr><th scope="col">数量の意味</th><th scope="col">個・時点</th></tr></thead><tbody><tr><th scope="row">実在庫</th><td>100</td></tr><tr><th scope="row">他注文へ確保</th><td>60</td></tr><tr><th scope="row">今日使える在庫</th><td>40</td></tr><tr><th scope="row">新しい注文</th><td>30</td></tr><tr><th scope="row">不足</th><td>0</td></tr><tr><th scope="row">入荷予定</th><td>不要</td></tr></tbody></table></div></div><p>今日使えるのは100−60＝40個、不足は0個です。今日の出荷と明後日の入荷は時点が違うので、予定数を無条件に加えません。</p></div><div data-ip-lab-state="1" data-ip-lab-label="10個足りない" data-ip-lab-summary="今日使えるのは100−80＝20個、不足は10個です。今日の出荷と明後日の入荷は時点が違うので、予定数を無条件に加えません。" hidden><h4>10個足りない</h4><div class="ip-worked-artifact"><p><strong>出荷判定票</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-business-systems-strategy-doc-state1-caption"><table><caption id="ip-business-systems-strategy-doc-state1-caption">出荷判定票</caption><thead><tr><th scope="col">数量の意味</th><th scope="col">個・時点</th></tr></thead><tbody><tr><th scope="row">実在庫</th><td>100</td></tr><tr><th scope="row">他注文へ確保</th><td>80</td></tr><tr><th scope="row">今日使える在庫</th><td>20</td></tr><tr><th scope="row">新しい注文</th><td>30</td></tr><tr><th scope="row">不足</th><td>10</td></tr><tr><th scope="row">入荷予定</th><td>明後日50個</td></tr></tbody></table></div></div><p>今日使えるのは100−80＝20個、不足は10個です。今日の出荷と明後日の入荷は時点が違うので、予定数を無条件に加えません。</p></div><div data-ip-lab-state="2" data-ip-lab-label="今日の出荷には使えない" data-ip-lab-summary="今日使えるのは90−70＝20個、不足は15個です。今日の出荷と明後日の入荷は時点が違うので、予定数を無条件に加えません。" hidden><h4>今日の出荷には使えない</h4><div class="ip-worked-artifact"><p><strong>出荷判定票</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-business-systems-strategy-doc-state2-caption"><table><caption id="ip-business-systems-strategy-doc-state2-caption">出荷判定票</caption><thead><tr><th scope="col">数量の意味</th><th scope="col">個・時点</th></tr></thead><tbody><tr><th scope="row">実在庫</th><td>90</td></tr><tr><th scope="row">他注文へ確保</th><td>70</td></tr><tr><th scope="row">今日使える在庫</th><td>20</td></tr><tr><th scope="row">新しい注文</th><td>35</td></tr><tr><th scope="row">不足</th><td>15</td></tr><tr><th scope="row">入荷予定</th><td>明後日40個</td></tr></tbody></table></div></div><p>今日使えるのは90−70＝20個、不足は15個です。今日の出荷と明後日の入荷は時点が違うので、予定数を無条件に加えません。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>全数をすぐ出荷できる</dt><dd>今日使えるのは100−60＝40個、不足は0個です。今日の出荷と明後日の入荷は時点が違うので、予定数を無条件に加えません。</dd><dt>10個足りない</dt><dd>今日使えるのは100−80＝20個、不足は10個です。今日の出荷と明後日の入荷は時点が違うので、予定数を無条件に加えません。</dd><dt>今日の出荷には使えない</dt><dd>今日使えるのは90−70＝20個、不足は15個です。今日の出荷と明後日の入荷は時点が違うので、予定数を無条件に加えません。</dd></dl></details><p class="ip-lab-note">図の操作は、このページで理解を確かめる練習です。章末のテストとは別で、操作自体は得点に加算しません。</p></section>

<span id="ip-business-systems-teaching-7"></span>

## 条件変更例：契約前の商談を、確定売上へ混ぜない

営業担当者がSFAに、見積額50万円、成約見込み60％の商談を登録しました。この記録は将来の営業活動を管理する材料であり、その時点で50万円の売上や50万円の入金が確定したことを意味しません。売上として認識する条件や入金記録とは別に扱います。

見込み額を一定の方法で集計すると計画の参考にはなりますが、予測値を実績値へ上書きすると、未成立の取引を成立済みとして報告してしまいます。画面上で同じ金額欄に見えても、その数字が見積り、契約、売上、請求、入金のどの状態を示すかを確認してください。

<span id="ip-business-systems-teaching-8"></span>

## 連携の効果を、入力件数ではなく業務の結果で確かめる

システムを導入した後は、二重入力の減少、在庫差異、納期回答までの時間など、目的に対応する指標を測ります。登録件数が増えただけでは、記録が正確になったか、顧客の困りごとが減ったかは分かりません。導入前後の比較では、期間、対象店舗、取引量などの条件もそろえます。

連携の失敗を調べるときは、コードが同じか、単位が同じか、更新する時点が同じか、権限が適切かを順に確認します。データを一か所へ集める設計でも、変更責任や権限を決めなければ、誤った更新が全体へ広がるおそれがあります。業務のルールと技術の仕組みを併せて整える必要があります。

<span id="ip-business-systems-independent"></span>

## 新しい資料で、自分で判断する

### 練習1

受注42個、実在庫110個、他注文へ確保74個、明日の入荷予定50個です。顧客は分納を認めず、今日中の全数出荷を必要としています。別倉庫からの移送も明日以降です。不足数を求め、現在の案をどう判断するか説明してください。

<details><summary>解答と考え方を読む</summary><p>今日使えるのは110−74＝36個なので6個不足します。明日の入荷・移送は今日の出荷に使えず、分納も認められないため、現在の供給案では要求を満たせません。今日使える別の供給がないかを調べるか、権限のある相手と納期等を再合意します。数量の不足を求めた後で、代替案が顧客の条件へ合うかまで判断します。</p></details>

### 練習2

問い合わせの重複回答を減らしたい、営業見積りの次の対応を共有したい、会計と販売の数字をつなぎたい、複数工場と倉庫の供給を調整したい、という四つの目的に対応する用語を挙げてください。

<details><summary>解答と考え方を読む</summary><p>順にCRM、SFA、ERP、SCMが対応します。実際の製品が複数の機能を持つ場合でも、まず目的と情報の流れで区別します。</p></details>

## 学び直すときの確認

注文から在庫・出荷・請求までを追い、全社統合・供給網・顧客・営業の目的を区別することを、条件と途中の判断を添えて説明できるか確かめてください。答えが違った場合は、式や用語だけでなく、対象・時点・単位・目的のどれを読み違えたかを元の例題へ戻って調べます。

## 公式資料

[IPA ITパスポート試験シラバスVer.6.5](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の番号12・14を参照しました（2026年11月28日確認）。本文・数値・問題・図は独自教材です。現行の適用範囲と、2027年度の改定案は区別しています。
