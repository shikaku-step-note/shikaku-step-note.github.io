---
{
  "stableId": "ip-services",
  "qualification": "it-passport",
  "title": "ITサービスと設備・障害対応",
  "description": "SLAの稼働率を、重なる障害と計画停止の記録から計算します。インシデント管理・問題管理・SLMの違い、サービスデスクと継続策も学びます。",
  "order": 33,
  "minutes": 100,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 11,
  "syllabus": [
    28,
    29,
    30
  ],
  "objectives": [
    "インシデントと問題を区別する",
    "SLAと継続的改善を説明する"
  ],
  "prerequisite": "直前の「プロジェクト管理とクリティカルパス」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "SLA",
    "インシデント管理",
    "問題管理",
    "UPS"
  ],
  "glossary": [
    {
      "term": "SLA",
      "definition": "サービスの提供者と利用者が品質水準などを合意したもの。"
    },
    {
      "term": "インシデント管理",
      "definition": "サービスの中断や品質低下からできるだけ早く復旧させる管理。"
    },
    {
      "term": "問題管理",
      "definition": "インシデントの原因を調べ、再発や影響を防ぐ管理。"
    },
    {
      "term": "UPS",
      "definition": "停電などの際に一定時間電源を供給する無停電電源装置。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "sla",
      "term": "SLA"
    },
    {
      "id": "incident-management",
      "term": "インシデント管理"
    },
    {
      "id": "problem-management",
      "term": "問題管理"
    },
    {
      "id": "ups",
      "term": "UPS"
    },
    {
      "id": "slm",
      "term": "SLM",
      "definition": "サービスレベル管理（Service Level Management）です。合意したサービス水準を測り、報告や改善につなげます。"
    },
    {
      "id": "service-desk",
      "term": "サービスデスク",
      "definition": "利用者から問い合わせや依頼を受け、解決や担当者への引継ぎを行う窓口です。"
    }
  ]
}
---

## サービスを継続して届ける


ITサービスは、利用者が必要な仕事を続けられるように、システムと人の対応を組み合わせて提供するものです。予約の受付なら、画面が表示されることに加えて、正しく申込みを受け付け、困った人が問い合わせられることも価値の一部になります。この価値を継続して届けるため、計画、運用、測定、改善を行うのがサービスマネジメントです。

提供者と利用者が、どこまでをどの水準で提供するかを合意したものが<a class="lesson-term" data-lesson-term href="#lesson-term-sla">SLA</a>です。受付時間、成功率、問い合わせへの対応時間、対象外とする条件などを明確にします。「できるだけ速く」とするだけでは、目標を満たしたかを同じ方法で判断できません。

合意した水準を測定し、結果を報告して改善につなげる活動が<a class="lesson-term" data-lesson-term href="#lesson-term-slm">SLM</a>です。測定する時間帯や失敗の数え方を合意とそろえてから実績を計算します。


<span id="ip-services-upgrade-foundations"></span>

## 技術の復旧と、利用者の仕事の再開を結び付ける

サービスの障害を扱うときは、装置の状態だけでなく、利用者がどの仕事をできないかを確かめます。画面が開いても支払を確定できなければ、受付の目的を達成できない場合があります。部品の監視値と、利用者が成功したかという記録を結び付けると、必要な復旧の範囲が分かります。

サービスデスクは、問い合わせや依頼を受ける窓口です。すべてをその場で解決する担当者という意味ではありません。利用者の状況を記録し、既知の対応を案内し、必要な専門担当者へ引き継ぎます。このように上位や専門の担当へ対応を移すことをエスカレーションといいます。同じ説明を何度も利用者へ求めないよう、事実と試したことを一緒に伝えます。

インシデントは、サービスの中断や品質低下など、通常の提供を妨げる出来事です。定型的な新規アカウント発行など、障害でないサービス要求とは分けて扱います。ただし名前だけで判断せず、依頼の目的と、通常のサービスから何が変わったかを読みます。

### 例題　印刷を再開しても、原因調査は終わっていない

二つの窓口で印刷できなくなりました。予約データの登録は動いているので、承認済みの別プリンターへ迂回し、受付票を出せるようにしました。利用者の影響を抑えて仕事を戻すことが、この時点の復旧です。元のプリンターの原因が分かったことまでは示しません。

毎朝同じ停止が起きるなら、記録をまとめて原因を調べます。機器の設定と更新時刻を照合し、再発につながる条件を確かめるのが問題管理の仕事です。原因が分かって設定を直す場合も、本番の変更が別の印刷へ影響しないか、試験と承認、切戻しの方法を確認します。一つの事象へ複数の管理が関わっても、目的を一つにまとめないことが大切です。

サービスの品質を維持するには、将来の利用量と処理能力を比べる容量・能力の管理、使いたいときに使える状態を支える可用性の管理、災害時の継続策なども必要です。復旧を早める対策と、停止そのものや待ちを減らす対策は効果が違います。以下の本文で管理全体を学んだら、次の「SLA」と「設備管理」で、測定と継続策を個別に練習します。

<figure id="ip-services-desk-scene" data-ip-visual-type="illustration"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 245" width="480" height="367.5" role="img" aria-label="利用者の状況を受付票へ記録するサービスデスクの模式画。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="130" y="40" width="135" height="75" fill="var(--blue)" stroke="currentColor" /><rect x="143" y="51" width="109" height="52" fill="var(--paper)" stroke="currentColor" /><line x1="197" y1="115" x2="197" y2="137" stroke="currentColor" /><line x1="170" y1="137" x2="226" y2="137" stroke="currentColor" /><rect x="92" y="145" width="201" height="15" fill="var(--paper)" stroke="currentColor" /><circle cx="62" cy="70" r="22" fill="var(--mint)" stroke="currentColor"/><path d="M28 145V114Q62 87 96 114V145" fill="var(--mint)" stroke="currentColor"/><text x="160" y="190" text-anchor="middle" font-size="16">利用者の仕事を基準に受付</text><text x="197" y="80" text-anchor="middle" font-size="16">受付票</text><text x="160" y="222" text-anchor="middle" font-size="15">窓口 → 専門担当へ引継ぎ</text></g></svg><figcaption>受付票には症状だけでなく、影響する利用者、時刻、試したこと、連絡先などを整理し、専門担当者へ引き継ぎます。</figcaption></figure><figure id="ip-services-ticket" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="サービス受付票：事実と依頼を分ける"><table><caption>サービス受付票：事実と依頼を分ける</caption><thead><tr><th scope="col">記録欄</th><th scope="col">記載例</th></tr></thead><tbody><tr><th scope="row">利用者の影響</th><td>窓口二か所で受付票を印刷できない</td></tr><tr><th scope="row">発生・範囲</th><td>本日9:10から。同じ機種の二台</td></tr><tr><th scope="row">確認済み</th><td>画面の予約確定は動く</td></tr><tr><th scope="row">回避策</th><td>別の承認済みプリンターへ出力</td></tr><tr><th scope="row">次の担当</th><td>機器ログの調査、結果の連絡</td></tr></tbody></table></div><figcaption>サービス受付票：事実と依頼を分ける</figcaption></figure>

<section class="ip-visual-lab" id="ip-services-visual-lab" data-ip-lab aria-labelledby="ip-services-visual-title"><h3 id="ip-services-visual-title">対応の目的を変え、残る仕事を確かめる</h3><p>同じ印刷トラブルでも、今の受付を戻す仕事、再発原因を調べる仕事、変更を反映する仕事では目的が違います。一つを完了しただけで残りも終わるか考えてください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-services-choice">変える条件</label><select id="ip-services-choice" data-ip-lab-choice><option value="0">安全な迂回で受付を再開</option><option value="1">繰り返す原因を調査</option><option value="2">恒久対策を承認して反映</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="利用者が仕事を再開できるようにするインシデント管理の対応です。原因が判明していなくても、合意した安全な回避策で影響を抑える場合があります。"><figure id="ip-services-case-0" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="サービスデスクの対応記録。症状：印刷ができない。実施：別プリンターへ迂回。結果：受付を再開" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">サービスデスクの対応記録</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">症状：印刷ができない</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">実施：別プリンターへ迂回</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">結果：受付を再開</text></g></svg><figcaption>受付を早く戻す</figcaption></figure><p>利用者が仕事を再開できるようにするインシデント管理の対応です。原因が判明していなくても、合意した安全な回避策で影響を抑える場合があります。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="繰り返す障害の原因を調べ、再発や影響を減らす問題管理の活動です。迂回で復旧した後も、原因への対応は残ることがあります。" hidden><figure id="ip-services-case-1" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="サービスデスクの対応記録。症状：毎朝同じ停止。調査：機器とログを照合。結果：設定の不整合を特定" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">サービスデスクの対応記録</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">症状：毎朝同じ停止</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">調査：機器とログを照合</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">結果：設定の不整合を特定</text></g></svg><figcaption>再発の原因を調べる</figcaption></figure><p>繰り返す障害の原因を調べ、再発や影響を減らす問題管理の活動です。迂回で復旧した後も、原因への対応は残ることがあります。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="恒久対策の変更では、影響や戻し方を確認して反映します。原因が分かったことだけで、無審査の本番変更が許されるわけではありません。" hidden><figure id="ip-services-case-2" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="サービスデスクの対応記録。対象：印刷設定の変更。判断：影響・試験・承認。確認：反映後の動作を監視" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">サービスデスクの対応記録</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">対象：印刷設定の変更</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">判断：影響・試験・承認</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">確認：反映後の動作を監視</text></g></svg><figcaption>変更を管理して反映する</figcaption></figure><p>恒久対策の変更では、影響や戻し方を確認して反映します。原因が分かったことだけで、無審査の本番変更が許されるわけではありません。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>安全な迂回で受付を再開</dt><dd>利用者が仕事を再開できるようにするインシデント管理の対応です。原因が判明していなくても、合意した安全な回避策で影響を抑える場合があります。</dd><dt>繰り返す原因を調査</dt><dd>繰り返す障害の原因を調べ、再発や影響を減らす問題管理の活動です。迂回で復旧した後も、原因への対応は残ることがあります。</dd><dt>恒久対策を承認して反映</dt><dd>恒久対策の変更では、影響や戻し方を確認して反映します。原因が分かったことだけで、無審査の本番変更が許されるわけではありません。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## 障害の復旧と原因の除去

<a class="lesson-term" data-lesson-term href="#lesson-term-incident-management">インシデント管理</a>は中断や品質低下からの早期復旧を優先します。<a class="lesson-term" data-lesson-term href="#lesson-term-problem-management">問題管理</a>は根本原因や再発防止に取り組みます。一次窓口の<a class="lesson-term" data-lesson-term href="#lesson-term-service-desk">サービスデスク</a>は問い合わせや依頼を受け、必要に応じてエスカレーションします。変更管理では変更のリスクと承認を扱い、構成情報を管理して影響範囲を把握します。

## 設備と運用の安全

ファシリティマネジメントでは建物、電源、空調、入退室などを管理します。<a class="lesson-term" data-lesson-term href="#lesson-term-ups">UPS</a>は停電時の電源を一定時間補い、安全な停止等につなげます。長期間の停電を必ず乗り切れる装置ではありません。防火、温湿度、地震対策、省エネルギー、廃棄機器のデータ消去も検討します。バックアップは取得だけでなく復元を試します。

## 例：予約システムが停止した

まず利用者の影響を把握し、代替手順や再起動で復旧します。次にログ等を調べ、メモリ不足の原因を直します。前者はインシデント対応、後者は問題管理です。原因調査のために復旧を不必要に遅らせず、証拠の保全も考えます。変更は運用手順と試験、切戻しを用意して実施します。

<span id="depth-services-measures"></span>
## SLAの目標と、実測する指標を分ける

オンライン申請窓口の利用可能性を考えます。サービスは申請者が時間内に手続きを進められるようにするもので、サーバが応答することだけが目的ではありません。SLAでは、提供者と顧客が提供範囲、受付時間、水準、測定、例外、報告方法などを合意します。SLOは目標値、SLIは状態を測る指標です。例えば「営業時間内の申請成功率99.5％以上」がSLOで、「申請成功数÷測定対象の申請試行数」がSLIです。SLIの分母を定義しないと、利用者の入力誤りや重複送信で実績の意味が変わります。

時間で測る別の合意では、予定提供時間を6,000分、事前合意した計画停止120分を分母から除外し、残った時間内の障害停止を30分とします。測定対象は5,880分、稼働は5,850分です。可用性は5,850÷5,880×100で約99.49％です。丸め前で99.5％以上という合意なら未達です。最初に全体から計画停止を引いた後、障害停止だけを引きます。計画停止を二度引く、あるいは判定前に丸めて目標値に合わせると誤ります。SLMではこうした定義に沿って実績を測定・報告し、改善を話し合います。

ITILはサービス管理の考え方や実践を整理した枠組みです。サービスマネジメントシステムは、組織がサービスの計画、移行、提供、改善を継続して管理する体制です。繁忙期の需要を予測し、人員や処理能力を調整するのは需要管理の例です。例えば、毎月初日に予約が集中するなら、時刻別の申込み件数を確かめ、混雑しない時間帯にも予約枠を追加して待ち時間を測ります。サービスカタログでは利用者に提供範囲と依頼方法を伝えます。結果を測って改善し、次の計画に戻すというPDCAを回すと、指標が悪化したままの理由を調べられます。

<span id="depth-services-lifecycle"></span>
## 一つのサービスを計画から改善まで追う

市の窓口では、利用者が書類の受取日をオンラインで予約できるようにします。計画では「電話での待ち時間を短くする」という目的と、利用者が電話を使う必要がある場合の代替窓口を定めます。設計では、需要が多い時間、予約できる枠、満枠時の画面表示、予約成功率の測り方を決めます。移行では実際に近いデータで予約枠を照合し、旧手順に戻す条件を決め、担当者を訓練してから提供を開始します。

提供が始まったら、予約の成功率、電話の待ち時間、定型依頼や障害を記録します。成功率が目標に達していても、電話の待ち時間が変わらなければ、サービスの成果まで達成したとは判断できません。問い合わせを分類すると、満枠を見た人が別日を探せず電話していると分かりました。そこで別の空き日を示す改善を試し、条件をそろえて電話の待ち時間を再測定します。技術指標、利用者の行動、業務上の目的をつなぐと、次に直す箇所を選べます。

<span id="depth-services-routing"></span>
## 問い合わせから復旧、恒久対応まで担当をつなぐ

<figure id="ip-services-service-desk-routing"><svg viewBox="0 0 340 193" width="340" height="193" style="display:block;max-width:100%;height:auto" role="img" aria-label="サービスデスクが受付を分類。通常の依頼はサービス要求管理へ、障害はインシデント管理で復旧へ。反復する障害は問題管理で原因を調べる"><g stroke="currentColor" fill="none" stroke-width="2"><path d="M170 50v22H80v23m-5-6 5 6 5-6m85-17h90v23m-5-6 5 6 5-6m-5 37v22m-5-6 5 6 5-6"/><g fill="currentColor" fill-opacity=".08"><rect x="87" y="12" width="166" height="38" rx="6"/><rect x="12" y="95" width="137" height="38" rx="6"/><rect x="190" y="95" width="137" height="38" rx="6"/><rect x="190" y="155" width="137" height="30" rx="6"/></g></g><g text-anchor="middle" fill="currentColor" font-size="13"><text x="170" y="36">窓口で記録・分類する</text><text x="80" y="119">定型依頼：受付・実施</text><text x="260" y="119">障害：影響抑制と復旧</text><text x="260" y="175">繰返し：原因と対策</text></g></svg><figcaption>サービスデスクは最初の窓口です。障害時の復旧と根本原因の調査は別の目的で進め、必要なら並行します。</figcaption></figure>

「手続き方法を教えてほしい」は定型のサービス要求です。サービスデスクで依頼を記録し、FAQを案内し、対応結果を残します。「窓口に誰も接続できない」はインシデントです。優先度は影響と緊急度を見て決め、窓口で対応しきれない場合は専門担当へエスカレーションします。個別の問い合わせをどこへ渡すか迷わせない単一の窓口がSPOCです。FAQやチャットボットで解けない案件も、有人担当に引き継げるようにします。AIOpsで監視通知をまとめる場合も、重複候補の通知が一つにまとまったことだけでは原因を確認できません。

窓口を代替画面で復旧できても、原因が解消したとは限りません。同じ障害が毎週起きるなら問題管理で履歴と構成を比較します。構成管理の情報で、どの画面がどのデータベースを使うか、どの版が動いているかを確認します。修正案が出たら変更管理で影響と承認を確認します。リリース・展開では試験済みの版を対象環境に反映し、受入れ基準を満たすかを確認します。変更承認を得たことは、展開が済んだ証拠にはなりません。

<span id="depth-services-facilities"></span>
## 障害の規模から、設備対策と継続策を選ぶ

停電時にUPSが8分間電源を保ち、発電機が立ち上がるまで4分なら、負荷と稼働時間の前提を確認した上で発電機への切替えまでの電力をつなげます。発電機への切替えを8分までに完了できない場合に備え、データ保全と安全停止を開始する時刻も決めます。サージ防護は瞬間的な過電圧の影響を抑えるもので、停電中の電力源にはなりません。

可用性管理は日常の故障を減らし、提供水準を維持します。サービス継続管理では、建物を使えない規模の災害などを想定して、代替拠点、必要なデータ、再開する順番を決め、訓練します。施設の整備では電源だけでなく空調、温湿度、入退室、保守用の動線も見ます。Green of ITの例は、実際の稼働負荷を測り、必要な性能を保ったままサーバや冷却の消費電力を下げる取組みです。台数の削減だけでは、予備機を失って可用性が下がる場合があります。

<span id="worked-management-transfer"></span>

## 停止の記録を、同じ時間軸へ重ねてから集計する

サービスの提供時間は9時から17時の480分で、この時間内の停止を測定対象とします。計画停止の除外はありません。二つの原因の記録に、10:00〜10:20と10:15〜10:35という停止時間がありました。同じサービスが利用できなかった時間なので、重なった五分は一度だけ数えます。

| 区間 | 記録Aによる停止 | 記録Bによる停止 | SLAの停止時間へ含める分 |
| --- | --- | --- | ---: |
| 10:00〜10:15 | あり | なし | 15分 |
| 10:15〜10:20 | あり | あり | 5分 |
| 10:20〜10:35 | なし | あり | 15分 |
| 合計 | Aは20分 | Bは20分 | 35分 |

利用できた時間は480−35＝445分なので、この日の稼働率は445÷480×100＝約92.71％です。原因ごとに計測した20分を単純に足すと、同じ利用不能時間を二重に引いてしまいます。原因調査では二件の記録を残し、利用者への停止時間の集計では区間を重ねるという使い分けが必要です。

この値だけでは、失敗した申請の割合までは分かりません。アクセスが多い時間に短く止まる場合と、少ない時間に長く止まる場合で、失敗件数が異なり得るためです。申請成功率を合意したなら、対象の試行数と成功数も集めて計算します。

### SLAで除外する時間がある場合

同じ記録で、10:00〜10:10は事前に合意した計画停止として、分母の時間からも停止時間からも除く条件になりました。測定対象時間と、そこに含まれる停止時間は何分でしょうか。

<details>
<summary>二つの対象範囲をそろえる</summary>
<p>対象時間は480−10＝470分、対象に入る停止は35−10＝25分です。利用できた時間445分は変わらず、稼働率は445÷470×100＝約94.68％です。除外の扱いは合意に従うため、分母をそのままにして停止だけを減らす方法へ勝手に変えません。</p>
</details>

<span id="depth-services-practice"></span>
### 自分で解く：合意、復旧、変更を分ける

会員サイトは9,000分の予定時間で提供します。合意に従って90分の計画停止を除外します。ある月は予定外の停止が18分あり、暫定復旧できましたが同じ現象が翌週も起きました。可用性を小数第2位まで示し、復旧の後に取り組む管理と修正版を出す前の管理を考えてください。

<details><summary>解答と考え方</summary><p>測定対象は8,910分、利用できた時間は8,892分なので、8,892÷8,910×100≒99.80％です。再発の分析は問題管理です。修正版の反映前には変更管理で影響と承認を確認し、展開計画に切戻しと受入れの基準を記録します。</p></details>

出典：[IPA ITパスポート試験シラバス Ver.6.5、項目28–30（pp.31–32）](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf#page=35)


## 停止した窓口を戻す仕事と、再発を減らす仕事

オンライン受付が停止したら、まず受付の代替手順を案内し、影響範囲を整理して復旧を進めます。これはインシデント管理の場面です。同じ障害が何度も起こるなら、履歴を集めて原因を分析し、恒久対策を管理します。こちらは問題管理です。利用者からのパスワード再発行のような定型依頼は、障害と同じ扱いにしません。

提供時間が月10,000分、対象となる停止が30分なら可用性は99.7％です。SLAで測るには、計画停止や一部機能停止をどう扱うか、いつからいつまでを数えるかの合意が必要です。監視値と利用者から見た状態が違えば、どちらを水準の定義に使うかを確かめます。

サーバ室の温度上昇に備える場合、機器だけでなく空調、電源、入退室、予備設備を管理します。UPSは短時間の電源維持に役立ちますが、長時間の停止への備えまで自動的に解決するわけではありません。訓練で切替の担当と時間を測ります。

<details><summary>暫定手順で受付が戻った。原因調査は不要？</summary><p>利用者向けの復旧と再発防止は別です。原因が未解明なら、履歴を使って問題管理を進めます。</p></details>

<span id="textbook-services"></span>

## 教科書演習：サービスの申込みから復旧までを記録で追う

施設の予約サービスを毎日8時から20時まで提供します。サービスカタログには利用対象、受付内容、申込み方法、窓口時間を掲載します。利用部門と運用部門が「月の対象時間の99.5％以上利用できる」と合意した文書はSLAです。その目標を毎月測定し、未達時に改善を進める活動はサービスレベル管理（SLM）です。カタログの説明と合意した水準、その水準を管理する活動を分けると、設問の動詞に合うものを選べます。

運用が始まる前に、受入れ基準には混雑時の応答、代替受付への切替、担当者の訓練、データの引継ぎを含めます。サービス移行では「動く機能を配布した」だけでなく、窓口と保守担当が開始日に運用できる状態かを確認します。既知の変更を承認する活動が変更管理、承認された版を配布・導入する活動がリリース及び展開管理です。どの環境にどの版や構成部品があり、どの関係で動くかを把握するのが構成管理です。

| 記録 | 発生したこと | 次の判断 |
|---|---|---|
| 8:10 受付番号41 | よくあるアカウント申請 | 定めたサービス要求の手順に従って実施し、完了を記録 |
| 9:12 受付番号42 | 全施設で予約が確定できない | インシデントとして影響範囲を確認し、代替受付を開始 |
| 9:30 構成記録 | 二つの施設で異なる版が動作 | どの構成と症状が関係するかを調べる |
| 10:05 予約を再開 | 同じ停止が先月にも発生 | 復旧の記録を閉じても、原因の調査は問題管理で続ける |
| 翌日 修正版の提案 | 条件によって通知が詰まる原因を除去 | 影響評価と承認後に配布・導入し、再発状況を追う |

<span id="textbook-services-itil"></span>

### 枠組みと合意文書を使い分ける

施設ごとに異なっていた障害の受付方法を整理するために、各拠点で使う用語や役割の参考としてITILを使えます。実際の窓口、測定時間、復旧の責任などは施設の条件をもとに決め、合意文書と管理の仕組みに反映します。枠組みを採用しただけで、顧客とのSLAが成立したり、組織のサービス運用が整ったりするわけではありません。

<span id="textbook-services-report"></span>

### 例題：月次報告の数値から改善を選ぶ

30日の対象時間は12時間×30＝360時間です。合意で計画停止2時間を対象から除き、計画外停止が1時間36分ありました。対象は358時間、計画外停止は1.6時間です。稼働率は（358−1.6）÷358×100≒99.55％で、99.5％を満たします。それでも全施設の停止が繰り返されたなら、サービス報告に影響を示し、需要が集中する時間帯の負荷測定や、停止時の受付手順を改善します。月次指標を達成したことは個々の利用者への影響がなかったことを意味しません。

単一の窓口（SPOC）が役に立つのは、利用者が担当部署を調べずに連絡でき、重複した連絡も同じ記録に集められるからです。FAQやチャットボットで案内できる定型の質問と、本人確認や大きな障害の報告を分けます。AIOpsで複数の警告を関連づける場合も、出力を根拠としてすぐ障害原因を断定せず、人が構成や時刻を照合します。現場で扱える範囲を超えたときは、記録を引き継いで専門担当へエスカレーションします。

<span id="textbook-services-power"></span>

### 例題：停電対策と業務継続を時間軸で見る

停電直後の8分はUPSで支え、発電装置は実負荷を担えるまで4分かかる想定です。この条件なら4分の空白をUPSで埋められます。保守で発電装置が起動できない日は、8分を超えて持たないため、早めに安全停止を判断します。サージ防護は落雷などの一時的な過電圧から設備を守りますが、停電中に電力を供給しません。温度、消費電力、機器の配置を見直して冷却の効率を上げるのは、IT設備そのものの環境負荷を下げるGreen of ITの例です。

<figure id="ip-services-power-continuity"><svg viewBox="0 0 320 112" width="320" height="112" role="img" aria-label="UPSは停電直後から8分まで使え、発電装置は4分後から負荷を担える。4分から8分は両者の時間が重なる。" style="max-width:100%;height:auto"><g fill="currentColor" font-size="12"><text x="10" y="37">UPS</text><text x="10" y="65">発電</text><rect x="64" y="24" width="180" height="16" rx="3" opacity=".7"/><path d="M154 58h150m-7-4 7 4-7 4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M64 75h180m-180-4v8m90-8v8m90-8v8" stroke="currentColor"/><text x="64" y="95" text-anchor="middle">0分</text><text x="154" y="95" text-anchor="middle">4分</text><text x="244" y="95" text-anchor="middle">8分</text></g></svg><figcaption>UPSは停電直後の空白を埋め、発電装置は準備後に負荷を担います。図で時間の重なりを確認してください。UPSが4分で切れ、発電装置が6分後から使える条件では、2分の空白が生じます。</figcaption></figure>

<span id="textbook-services-green"></span>

### 設備の省エネルギー効果を測る

冷却設定の変更で月の電力使用量が900kWhから810kWhになったとします。同時期に稼働台数も10台から8台へ減っていれば、90kWhの減少を冷却設定だけの効果と考えるのは早計です。台数と負荷が近い期間で比較し、機器の温度や故障の記録も確認します。単純に温度の設定値を上げるだけでは、サービスを維持できるか分かりません。

<span id="textbook-services-continuity"></span>

<span id="ip-services-new-worked-example"></span>

### 同じ時間帯に二つの障害が起きたときの集計

稼働率を一つのサービスで測る場合、実際に使えなかった時間帯を集計します。複数の障害記録が重なるときは、サービスの停止時間として同じ時刻を二度数えません。SLAで測定から外すと決めた時間帯も確認し、測定対象の時間と停止の分を同じ範囲にそろえます。

例えば、測定対象が平日の9:00から17:00で、当日は9:40〜9:55と9:50〜10:05に、二つの原因による停止が記録されていたとします。このサービスは9:40から10:05まで連続して使えません。停止は15＋15＝30分と数えると、重なった9:50〜9:55の5分を二度数えます。一続きの25分で集計するのが適切です。測定対象が480分なら、利用できた時間は455分で、稼働率は455÷480×100≒94.79％になります。

<figure id="ip-services-worked-evidence">
<figcaption id="ip-services-worked-evidence-caption">障害記録の重なりを先に整える</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-services-worked-evidence-caption">
<table>
  <thead>
    <tr><th scope="col">時間帯</th><th scope="col">停止時間への集計</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">9:40〜9:50</th><td>障害Aだけで停止した10分を数える。</td></tr>
    <tr><th scope="row">9:50〜9:55</th><td>AとBが重なる5分を一度だけ数える。</td></tr>
    <tr><th scope="row">9:55〜10:05</th><td>障害Bだけで停止した10分を数える。合計は25分。</td></tr>
  </tbody>
</table>
</div>
</figure>

<section class="guided-lesson" id="guided-ip-services" aria-labelledby="guided-ip-services-title">
<h3 id="guided-ip-services-title">途中で確認　測定に入る停止時間を求める</h3>
<p id="guided-ip-services-prompt">対象サービスが13:10〜13:25と13:20〜13:32に停止しました。この時間帯の全部が同じ日の測定対象に含まれます。この二件によるサービス停止時間は何分ですか。</p>
<form data-guided-practice data-expected="22" data-guided-hint="13:20〜13:25はどちらの記録にもあります。同じサービスが止まった分としては一度だけ数えます。" aria-labelledby="guided-ip-services-title" aria-describedby="guided-ip-services-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-ip-services-input">答え（分）</label> <input id="guided-ip-services-input" name="answer" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>二つの記録による停止は13:10から13:32まで続きます。13:20〜13:25の5分が重なるので、15＋12−5＝22分です。原因を調べるためには二つの記録を残し、停止時間の集計では重複を除きます。</p>
</details>
</section>

### 自分で解く：どの仕組みで何を減らすか

大雨で施設そのものに入れません。UPSと発電装置が使えても、職員は来館者を受け付けられません。何を計画しておくべきでしょうか。

**解き方。** 故障の原因は施設への立入り不能なので、電源の冗長化だけでは対処できません。別拠点や電話で受付を続ける方法、担当交代、連絡先、代替受付の記録を復旧後に突合する手順を用意し、訓練で確認します。通常の利用可能性を高める可用性管理に加え、重大な中断時に業務を続けるサービス継続管理が必要な例です。

## まとめ

サービスの合意、日常の監視、早期復旧、再発防止を区別します。設備・人・手順もITサービスを支える要素です。
