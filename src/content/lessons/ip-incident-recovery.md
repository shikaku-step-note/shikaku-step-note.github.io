---
{
  "stableId": "ip-incident-recovery",
  "qualification": "it-passport",
  "title": "インシデントの初動とバックアップ復旧",
  "description": "インシデントの初動とバックアップ復旧を、仕組み・判断の手順・条件を変えた例題から学びます。図解と入力式練習を備えたITパスポートの無料教材です。",
  "order": 71,
  "minutes": 75,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 23,
  "syllabus": [
    62,
    63
  ],
  "objectives": [
    "初動・記録保全・復旧の判断を区別する",
    "RTOとRPO、バックアップ方式の異なる役割を記録から判断する"
  ],
  "prerequisite": "セキュリティのリスク管理と多層防御を学習済みであること。",
  "keywords": [
    "インシデント対応",
    "RTO",
    "RPO",
    "増分バックアップ",
    "差分バックアップ"
  ],
  "glossary": [
    {
      "term": "RTO",
      "definition": "停止から業務を再開するまでの目標時間。"
    },
    {
      "term": "RPO",
      "definition": "復旧したいデータの時点に関する目標。許容する更新の損失幅に関わる。"
    },
    {
      "term": "増分バックアップ",
      "definition": "直前のバックアップからの変更分を保存する方式。"
    },
    {
      "term": "差分バックアップ",
      "definition": "基準となるフルバックアップからの変更分を保存する方式。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-1-ip-incident-recovery",
      "term": "RTO"
    },
    {
      "id": "ip-2-ip-incident-recovery",
      "term": "RPO"
    },
    {
      "id": "ip-3-ip-incident-recovery",
      "term": "増分バックアップ"
    },
    {
      "id": "ip-4-ip-incident-recovery",
      "term": "差分バックアップ"
    }
  ]
}
---

<span id="ip-incident-recovery-teaching"></span>


## 事故対応は、被害を抑え、事実を確かめ、安全に業務を戻す活動

情報セキュリティの事故に気付いたときは、状況を報告し、被害の拡大を抑え、調査に必要な事実を残しながら対応します。単に端末を元のように動かすことだけが復旧ではありません。原因や影響が残ったまま再開すると、同じ問題を繰り返したり、復元したデータを再び失ったりするおそれがあります。

ここでは、組織で決めた連絡・判断の手順に従うことを前提に、初動、記録の保全、復旧の目標、バックアップの使い分けを学びます。現場機器の停止が人の安全へ影響する場合など、状況で優先事項は変わります。教材の一般例を、個別の設備への一律の操作指示にはしません。

<span id="ip-incident-recovery-initial-response"></span>


<figure id="ip-incident-recovery-original-illustration" class="ip-generated-illustration" data-ip-visual-type="illustration"><img src="/images/it-passport/incident-response-1200.webp" srcset="/images/it-passport/incident-response-600.webp 600w, /images/it-passport/incident-response-1200.webp 1200w" sizes="(max-width: 760px) calc(100vw - 40px), 760px" width="1200" height="800" loading="lazy" decoding="async" alt="不審な画面の操作を止めた利用者と、状況を記録する対応担当者"><figcaption>操作を続けずに状況を伝え、時点や画面の情報を記録する場面です。画面や書類は架空の見本で、実際の対応では組織の連絡・隔離・証拠保全の手順に従います。（当サイトのオリジナル解説画）</figcaption></figure>

## 初動では、確認した事実と推測を分けて残す

不審な画面や大量の書換えを見つけたら、発見時刻、対象機器、表示や記録、直前に行った操作などを、決められた担当へ伝えます。被害拡大を抑えるためにネットワークからの隔離などを行う場合も、組織の手順と担当者の指示に従います。自分の判断で再起動や削除を繰り返すと、調査に必要な状態を失うことがあります。

ログは、いつ誰が何をしたかを調べるための記録です。複数機器の記録を照合するには時刻の整合も必要になります。確認できた書換えの件数、利用できない範囲、原因の候補を分け、原因が未確定なら未確定と記します。最初に見えた端末だけが全ての影響範囲だと決め付けないことも大切です。

SOCは監視や分析などを担う組織・機能、CSIRTは事故対応を調整する組織・機能を表す用語です。実際の分担は組織によって異なります。名前を覚えるだけでなく、発見後に誰へ伝え、誰が隔離・調査・再開を判断するかを手順で確認します。

<span id="ip-incident-recovery-example-1"></span>

## 例題1　復元前に、原因と影響範囲を確認する

共有フォルダで不審な書換えが続いています。別の場所に正常な複製があっても、原因となる端末が同じ共有先へ接続したままなら、復元後に再び書き換えられるかもしれません。担当へ報告し、影響を抑える対応と記録の保全を進め、安全性を確認した環境へ復旧します。

「バックアップがあるから、今すぐ同じ場所へ戻せば完了」とは判断しません。必要な機能やデータが使えるかを確認し、業務を再開する判断と、原因調査・再発防止の作業をつなぎます。復旧できた後も、対策や連絡手順を見直す記録が必要です。

<span id="ip-incident-recovery-recovery-objectives"></span>

## RTOとRPOは、異なる方向の目標

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-1-ip-incident-recovery">RTO</a>（復旧目標時間）は、停止からどれだけの時間で業務を再開したいかという目標です。RPO（復旧時点目標）は、どの時点までのデータを戻したいか、すなわちどの程度の更新の損失を許容するかに関わる目標です。どちらも時間で表すことがありますが、RTOは停止から先、RPOは停止から手前の記録の時点を考えます。

目標値と実績は区別します。RTO60分と決めたなら、実際の再開まで50分だったという記録を比較します。実際に50分かかったことを、そのまま目標のRTOが50分だったと読み替えません。<a class="lesson-term" data-lesson-term href="#lesson-term-ip-2-ip-incident-recovery">RPO</a>も同じで、目標15分に対し、復元できた状態が停止の10分前であれば、その損失幅を目標と比較します。

<figure id="ip-incident-recovery-incident-times" data-ip-visual-type="timeline"><svg viewBox="0 0 360 210" width="720" height="420" role="img" aria-label="停止より前へ10分さかのぼる記録と、停止後40分で再開した記録です。表示の間隔は時間の縮尺ではありません。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M28 80h300" fill="none" stroke="currentColor" stroke-width="2"/><path d="M45.0 69v23" fill="none" stroke="currentColor" stroke-width="2"/><text x="45.0" y="53" font-size="18" text-anchor="middle" fill="currentColor">13:50</text><text x="45.0" y="123" font-size="18" text-anchor="middle" fill="currentColor">復元する</text><text x="45.0" y="148" font-size="18" text-anchor="middle" fill="currentColor">記録時点</text><path d="M177.5 69v23" fill="none" stroke="currentColor" stroke-width="2"/><text x="177.5" y="53" font-size="18" text-anchor="middle" fill="currentColor">14:00</text><text x="177.5" y="123" font-size="18" text-anchor="middle" fill="currentColor">サービス</text><text x="177.5" y="148" font-size="18" text-anchor="middle" fill="currentColor">停止</text><path d="M310.0 69v23" fill="none" stroke="currentColor" stroke-width="2"/><text x="310.0" y="53" font-size="18" text-anchor="middle" fill="currentColor">14:40</text><text x="310.0" y="123" font-size="18" text-anchor="middle" fill="currentColor">確認後に</text><text x="310.0" y="148" font-size="18" text-anchor="middle" fill="currentColor">再開</text></svg><figcaption>停止より前へ10分さかのぼる記録と、停止後40分で再開した記録です。表示の間隔は時間の縮尺ではありません。</figcaption></figure>

<span id="ip-incident-recovery-example-2"></span>

## 例題2　再開は早いが、記録が古い

14:00に停止し、14:20に再開しました。ただしデータは13:30の状態です。RTO60分、RPO15分という目標なら、再開まで20分なので時間の条件は達成です。一方、14:00から13:30までの30分の更新を失う可能性があり、RPO15分は達成していません。

復旧作業を速くする改善と、取得間隔や更新記録を見直してデータを新しく戻す改善は別です。片方の数値だけを報告すると、もう一方の未達を見落とします。二つの実績と二つの目標を、同じ行でそれぞれ比較します。

<figure id="ip-incident-recovery-recovery-comparison" data-ip-visual-type="graph"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="実績40分と目標RTO60分、失われ得る更新幅10分と目標RPO15分を別々に比較します。四本とも単位は分ですが意味が異なります。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M42 16v165h292" fill="none" stroke="currentColor" stroke-width="2"/><text x="34" y="188" font-size="16" text-anchor="end" fill="currentColor">0</text><rect x="65.0" y="90.0" width="42" height="90.0" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="65.0" y="79.0" font-size="18" text-anchor="start" fill="currentColor">40</text><text x="65.0" y="210" font-size="16" text-anchor="start" fill="currentColor">再開</text><rect x="130.0" y="45.0" width="42" height="135.0" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="130.0" y="34.0" font-size="18" text-anchor="start" fill="currentColor">60</text><text x="130.0" y="210" font-size="16" text-anchor="start" fill="currentColor">RTO</text><rect x="195.0" y="157.5" width="42" height="22.5" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="195.0" y="146.5" font-size="18" text-anchor="start" fill="currentColor">10</text><text x="195.0" y="210" font-size="16" text-anchor="start" fill="currentColor">損失幅</text><rect x="260.0" y="146.25" width="42" height="33.75" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="260.0" y="135.25" font-size="18" text-anchor="start" fill="currentColor">15</text><text x="260.0" y="210" font-size="16" text-anchor="start" fill="currentColor">RPO</text></svg><figcaption>実績40分と目標RTO60分、失われ得る更新幅10分と目標RPO15分を別々に比較します。四本とも単位は分ですが意味が異なります。</figcaption></figure>

## バックアップ方式は、戻すために必要な組合せまで考える

フルバックアップは対象全体を保存する方式です。<a class="lesson-term" data-lesson-term href="#lesson-term-ip-3-ip-incident-recovery">増分バックアップ</a>は、直前のバックアップ以降の変更分を保存する方式として考えます。<a class="lesson-term" data-lesson-term href="#lesson-term-ip-4-ip-incident-recovery">差分バックアップ</a>は、基準となるフルバックアップ以降の変更分を保存します。変更分がどの時点を基準にしているかが、復元時に必要な保存物の違いになります。

日曜にフル、月曜・火曜・水曜に日ごとの増分を取得した例では、水曜の状態へ戻すために、日曜のフルと月・火・水の増分を順に使う必要があります。一方、各曜日に日曜のフルを基準とする差分を取得する方式なら、水曜の状態へ戻す組合せは日曜のフルと水曜の差分です。いずれも保存が成功し、必要な記録が読めることを前提とします。

<span id="ip-incident-recovery-example-3"></span>

## 例題3　保存に成功していても、復元に必要なものが欠ける

上の増分方式で火曜分だけが利用不能になりました。水曜分を持っていても、それは火曜の取得以降の変更だけなので、月曜までの状態から火曜を飛ばして正しく水曜まで再現できるとは限りません。増分の連鎖として必要なものがそろっているかを確認します。

復元試験では、ファイルが存在することだけでなく、必要な時点へ戻せること、データやアプリケーションが使えること、所定の時間で業務へ戻れることを点検します。同時に更新する複製は故障への可用性対策になりますが、誤削除や不正な書換えが複製先にも反映される場合があります。異なる時点を戻すバックアップと同じものとは扱いません。

<section class="ip-visual-lab" data-ip-lab id="ip-incident-recovery-visual-lab"><h3>復旧案を変え、時間とデータの目標を別々に比較する</h3><p>目標はRTO60分以内、RPO15分以内に固定します。どちらの条件が変わったかを追ってください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-incident-recovery-case">条件の段階</label><input id="ip-incident-recovery-case" type="range" min="0" max="2" step="1" value="0" data-ip-lab-choice></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="再開20分はRTO60分以内ですが、失われ得る更新30分はRPO15分を超えます。速く戻すことだけで両目標を満たしたとは言えません。"><figure id="ip-incident-recovery-plan-0" data-ip-visual-type="graph"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="再開20分はRTO60分以内ですが、失われ得る更新30分はRPO15分を超えます。速く戻すことだけで両目標を満たしたとは言えません。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M42 16v165h292" fill="none" stroke="currentColor" stroke-width="2"/><text x="34" y="188" font-size="16" text-anchor="end" fill="currentColor">0</text><rect x="65.0" y="150.0" width="85" height="30.0" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="65.0" y="139.0" font-size="18" text-anchor="start" fill="currentColor">20</text><text x="65.0" y="210" font-size="16" text-anchor="start" fill="currentColor">再開まで</text><rect x="195.0" y="135.0" width="85" height="45.0" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="195.0" y="124.0" font-size="18" text-anchor="start" fill="currentColor">30</text><text x="195.0" y="210" font-size="16" text-anchor="start" fill="currentColor">損失の幅</text></svg><figcaption>再開20分はRTO60分以内ですが、失われ得る更新30分はRPO15分を超えます。速く戻すことだけで両目標を満たしたとは言えません。</figcaption></figure><p>再開20分はRTO60分以内ですが、失われ得る更新30分はRPO15分を超えます。速く戻すことだけで両目標を満たしたとは言えません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="データの損失幅5分はRPO15分以内ですが、再開80分はRTO60分を超えます。データの新しさと再開の速さを別々に判定します。" hidden><figure id="ip-incident-recovery-plan-1" data-ip-visual-type="graph"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="データの損失幅5分はRPO15分以内ですが、再開80分はRTO60分を超えます。データの新しさと再開の速さを別々に判定します。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M42 16v165h292" fill="none" stroke="currentColor" stroke-width="2"/><text x="34" y="188" font-size="16" text-anchor="end" fill="currentColor">0</text><rect x="65.0" y="60.0" width="85" height="120.0" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="65.0" y="49.0" font-size="18" text-anchor="start" fill="currentColor">80</text><text x="65.0" y="210" font-size="16" text-anchor="start" fill="currentColor">再開まで</text><rect x="195.0" y="172.5" width="85" height="7.5" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="195.0" y="161.5" font-size="18" text-anchor="start" fill="currentColor">5</text><text x="195.0" y="210" font-size="16" text-anchor="start" fill="currentColor">損失の幅</text></svg><figcaption>データの損失幅5分はRPO15分以内ですが、再開80分はRTO60分を超えます。データの新しさと再開の速さを別々に判定します。</figcaption></figure><p>データの損失幅5分はRPO15分以内ですが、再開80分はRTO60分を超えます。データの新しさと再開の速さを別々に判定します。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="再開50分、更新の損失幅10分なので、この例の二つの目標を満たします。ただし安全な復旧や機能確認など他の条件も別に点検します。" hidden><figure id="ip-incident-recovery-plan-2" data-ip-visual-type="graph"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="再開50分、更新の損失幅10分なので、この例の二つの目標を満たします。ただし安全な復旧や機能確認など他の条件も別に点検します。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M42 16v165h292" fill="none" stroke="currentColor" stroke-width="2"/><text x="34" y="188" font-size="16" text-anchor="end" fill="currentColor">0</text><rect x="65.0" y="105.0" width="85" height="75.0" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="65.0" y="94.0" font-size="18" text-anchor="start" fill="currentColor">50</text><text x="65.0" y="210" font-size="16" text-anchor="start" fill="currentColor">再開まで</text><rect x="195.0" y="165.0" width="85" height="15.0" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="195.0" y="154.0" font-size="18" text-anchor="start" fill="currentColor">10</text><text x="195.0" y="210" font-size="16" text-anchor="start" fill="currentColor">損失の幅</text></svg><figcaption>再開50分、更新の損失幅10分なので、この例の二つの目標を満たします。ただし安全な復旧や機能確認など他の条件も別に点検します。</figcaption></figure><p>再開50分、更新の損失幅10分なので、この例の二つの目標を満たします。ただし安全な復旧や機能確認など他の条件も別に点検します。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>A：速いが古い記録</dt><dd>再開20分はRTO60分以内ですが、失われ得る更新30分はRPO15分を超えます。速く戻すことだけで両目標を満たしたとは言えません。</dd><dt>B：新しいが再開が遅い</dt><dd>データの損失幅5分はRPO15分以内ですが、再開80分はRTO60分を超えます。データの新しさと再開の速さを別々に判定します。</dd><dt>C：両方を満たす</dt><dd>再開50分、更新の損失幅10分なので、この例の二つの目標を満たします。ただし安全な復旧や機能確認など他の条件も別に点検します。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<span id="ip-incident-recovery-independent"></span>

## 自力で確認　復旧案と保存物を評価する

16:00に停止し、16:35に再開、復元できたデータは15:40でした。目標はRTO45分、RPO10分です。両目標を満たすでしょうか。さらに、日曜フルから月・火・水の増分を使う方式で水曜まで戻すなら、必要な保存物を挙げてください。

<details><summary>二つの判定と復元順序を読む</summary><p>再開まで35分は45分以内なのでRTOを満たします。失われ得る更新幅20分は10分を超えるのでRPOは未達です。復元には日曜のフルと月曜、火曜、水曜の増分を順に使います。水曜分だけでは、それ以前の変更を全て含むとは限りません。取得に成功したという記録だけでなく、実際に戻す試験が必要です。</p></details>

## 復習

初動では報告、影響の抑制、記録の保全を手順に沿って行います。復旧では安全性と必要機能を確認し、再開の実績をRTOへ、戻せる記録の時点をRPOへそれぞれ比較します。バックアップ方式は取得の小ささだけでなく、必要な保存物と復元手順まで説明できるようにします。


## 出典と学習の範囲

[IPA「ITパスポート試験シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の該当項目を基にした独自教材です。出題範囲と用語例の確認日：2026年11月28日。例題の名称・記録・金額は学習用に作成しています。

- [IPA：中小企業の情報セキュリティ対策ガイドライン](https://www.ipa.go.jp/security/guide/sme/about.html)（確認日：2026年11月28日）。
