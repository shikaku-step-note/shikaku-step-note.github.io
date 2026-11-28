---
{
  "stableId": "ip-migration-maintenance",
  "qualification": "it-passport",
  "title": "システム移行と保守：照合・切替え・切戻し",
  "description": "一斉・段階・並行移行の選び方、件数が同じでも起こる誤移行、切替え後の注文を失わない切戻しを、照合票と例題で学びます。",
  "unit": 8,
  "syllabus": [
    25
  ],
  "order": 27,
  "minutes": 100,
  "sample": false,
  "updated": "2026-11-28",
  "objectives": [
    "業務とデータの共有条件から切替え方式を比較する",
    "件数・合計・キー別照合で異なる誤りを検出する",
    "切替え後の更新を含む切戻しと保守の確認を説明する"
  ],
  "prerequisite": "「テスト設計」で期待結果と変更の影響を学んでから進みます。",
  "keywords": [
    "システム移行と保守：照合・切替え・切戻し",
    "ITパスポート",
    "段階移行",
    "並行移行",
    "切戻し",
    "構成管理"
  ],
  "glossary": [
    {
      "term": "段階移行",
      "definition": "拠点や機能などの単位ごとに順に新しいシステムへ切り替える方式。"
    },
    {
      "term": "並行移行",
      "definition": "一定期間、旧と新をともに動かして結果を比較しながら切り替える方式。"
    },
    {
      "term": "切戻し",
      "definition": "新側の利用を中止して、定めた旧システムなどの状態へ戻す作業。"
    },
    {
      "term": "構成管理",
      "definition": "成果物の版や相互の関係を管理し、必要な構成を再現できるようにする活動。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "term-1",
      "term": "段階移行",
      "definition": "拠点や機能などの単位ごとに順に新しいシステムへ切り替える方式。"
    },
    {
      "id": "term-2",
      "term": "並行移行",
      "definition": "一定期間、旧と新をともに動かして結果を比較しながら切り替える方式。"
    },
    {
      "id": "term-3",
      "term": "切戻し",
      "definition": "新側の利用を中止して、定めた旧システムなどの状態へ戻す作業。"
    },
    {
      "id": "term-4",
      "term": "構成管理",
      "definition": "成果物の版や相互の関係を管理し、必要な構成を再現できるようにする活動。"
    }
  ]
}
---

## 移行は、データと業務を新しい仕組みへ引き継ぐ作業

システム移行では、新しいプログラムを置くだけでなく、既存のデータ、利用者の仕事、運用の手順を新しい仕組みへ引き継ぎます。テスト環境で正しく動いても、本番の記録を欠かさず移せることや、職員が新しい手順で対応できることまで確認したとは限りません。移行計画では、対象、順序、停止できる時間、確認方法、失敗したときの戻り方を先に決めます。

移行元は現在使っているシステム、移行先はこれから使うシステムです。同じ顧客を別の番号で持っていたり、同じ項目を違う単位で保存していたりすると、そのままコピーするだけでは意味を引き継げません。移行前に、どの記録を一件と数えるか、項目やコードをどう対応させるかを決めておく必要があります。

<span id="ip-migration-maintenance-methods"></span>

## 切替え方式は、停止の影響と共存の難しさから選ぶ

一斉移行は、決めた時点で旧システムから新システムへまとめて切り替える方式です。二つの仕組みが共存する期間を抑えられますが、失敗したときの影響も一度に広がります。切替え手順をリハーサルし、限られた停止時間で確認と復旧まで行えるかを検討します。

<a class="lesson-term" data-lesson-term href="#lesson-term-term-1">段階移行</a>では、拠点や機能などの単位ごとに切り替えます。先に一部で確かめてから範囲を広げられる反面、移行済みの部分と未移行の部分が同じ業務へ関わる場合には、連携やデータの整合が必要になります。単に「少しずつだから安全」と判断せず、どの単位なら独立して切り替えられるかを確かめます。

<a class="lesson-term" data-lesson-term href="#lesson-term-term-2">並行移行</a>では、一定期間、旧システムと新システムをともに動かして結果を比べます。実際の業務を使って照合できますが、二重入力や照合の負担が増え、二つの処理結果が違ったときの扱いも決めなければなりません。どちらを正本として業務に使うかがあいまいだと、一人の担当者は旧側、別の担当者は新側を更新し、差が広がるおそれがあります。

<figure id="ip-migration-maintenance-switch" data-ip-visual-type="timeline"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300" width="480" height="450" role="img" aria-label="三つの移行方式。段階と並行では旧と新が共存する期間がある。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="15" y="24" text-anchor="start" font-size="16">旧と新を動かす期間</text><text x="15" y="50" text-anchor="start" font-size="16">一斉</text><rect x="20" y="60" width="120" height="16" fill="var(--blue)" stroke="currentColor" /><rect x="140" y="82" width="150" height="16" fill="var(--mint)" stroke="currentColor" /><text x="300" y="73" text-anchor="end" font-size="13">旧</text><text x="300" y="96" text-anchor="end" font-size="13">新</text><text x="15" y="127" text-anchor="start" font-size="16">段階</text><rect x="20" y="137" width="190" height="16" fill="var(--blue)" stroke="currentColor" /><rect x="95" y="159" width="195" height="16" fill="var(--mint)" stroke="currentColor" /><text x="300" y="150" text-anchor="end" font-size="13">旧</text><text x="300" y="173" text-anchor="end" font-size="13">新</text><text x="15" y="204" text-anchor="start" font-size="16">並行</text><rect x="20" y="214" width="225" height="16" fill="var(--blue)" stroke="currentColor" /><rect x="95" y="236" width="195" height="16" fill="var(--mint)" stroke="currentColor" /><text x="300" y="227" text-anchor="end" font-size="13">旧</text><text x="300" y="250" text-anchor="end" font-size="13">新</text></g></svg><figcaption>各行は方式の模式図で、期間の長さを実績値として比較する図ではありません。段階では切替え済みの部分と未移行の部分、並行では同じ対象の二系統が共存します。</figcaption></figure>

### 例題1　拠点ごとに切り替えられる条件を読む

三つの倉庫がそれぞれ別の在庫を管理し、倉庫間の移動は確定した伝票で記録するとします。先行する一倉庫で新システムを試し、その後ほかへ広げる段階移行は、影響する範囲を限定しやすい案です。ただし倉庫間の伝票を旧・新の両方へ正しく渡す確認は残ります。

同じ商品の全国在庫を一つの台帳で即時更新する仕組みなら、倉庫が別でもデータは独立していません。一部だけを切り替える案では、更新の順序や二重計上を防ぐ方法が必要です。拠点数の大小だけでなく、データを共有する境界を調べることが、方式を選ぶ理由になります。

<span id="ip-migration-maintenance-reconciliation"></span>

## 件数と合計が合っても、一件ずつの意味を確かめる

移行の照合では、件数、合計金額、キーごとの値、関連する表の対応などを確認します。キーは、一件の記録を他の記録と区別する識別子です。合計が同じでも、ある顧客の残高が減り、別の顧客の残高が同じ額だけ増えていれば、業務の意味は変わっています。全体の一致と、内訳の一致を段階的に調べる必要があります。

データを変換する仕様も照合の基準です。旧側で円、新側で千円を使うなら、単位をそろえて比べます。空欄を0へ置き換える仕様なら、「不明」と「金額0」を区別すべき業務ではないかも確認します。移行後の値が旧側と違うときは、正しい変換による違いか、欠落や誤対応による違いかを、変換規則に戻って判断します。

### 例題2　合計250でも、移せた記録は同じか

旧台帳にA01が80、B02が120、C03が50あるとします。新台帳がA01は80、B02は110、C03は60なら、三件で合計250という二つの集計値は一致します。しかしB02が10少なく、C03が10多いため、キーごとの残高は一致しません。合計だけの照合は、この相殺される誤りを見落とします。

さらに新台帳がA01は80、B02は120、D04は50の場合にも、件数と合計は同じです。今度はC03が欠け、別のD04へ付け替わっています。キーの集合と、それぞれの値を照合すると、金額の差だけでは見えない欠落・混入も調べられます。

<figure id="ip-migration-maintenance-checklist" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="移行照合票：合計一致と内訳一致を分ける"><table><caption>移行照合票：合計一致と内訳一致を分ける</caption><thead><tr><th scope="col">照合するもの</th><th scope="col">正常例</th><th scope="col">相殺された誤り</th></tr></thead><tbody><tr><th scope="row">件数</th><td>3件</td><td>3件</td></tr><tr><th scope="row">金額合計</th><td>250</td><td>250</td></tr><tr><th scope="row">B02の値</th><td>120</td><td>110</td></tr><tr><th scope="row">C03の値</th><td>50</td><td>60</td></tr><tr><th scope="row">判断</th><td>一致</td><td>キー別に不一致</td></tr></tbody></table></div><figcaption>移行照合票：合計一致と内訳一致を分ける</figcaption></figure>

<section class="ip-visual-lab" id="ip-migration-maintenance-visual-lab" data-ip-lab aria-labelledby="ip-migration-maintenance-visual-title"><h3 id="ip-migration-maintenance-visual-title">同じ合計の台帳から、異なる誤りを見つける</h3><p>旧側はA01が80、B02が120、C03が50です。新側の内訳を切り替え、件数・合計・識別子のどこで違いを検出できるか確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label><input type="radio" name="ip-migration-maintenance-case" data-ip-lab-choice value="0" checked> 全件一致</label><label><input type="radio" name="ip-migration-maintenance-case" data-ip-lab-choice value="1"> 二人の値が相殺</label><label><input type="radio" name="ip-migration-maintenance-case" data-ip-lab-choice value="2"> 同額の別人へ誤対応</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="件数3、合計250に加え、同じ識別子ごとの値も一致しています。この照合対象については一致を確認できます。ほかの移行条件も別途確認します。"><figure id="ip-migration-maintenance-case-0" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 265" width="480" height="397.5" role="img" aria-label="移行後の台帳。A01が80,B02が120,C03が50" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="24" y="15" width="272" height="230" fill="var(--paper)" stroke="currentColor" /><text x="40" y="43" text-anchor="start" font-size="16">移行後の照合票</text><line x1="38" y1="55" x2="282" y2="55" stroke="currentColor" /><text x="45" y="82" text-anchor="start" font-size="16">顧客番号</text><text x="264" y="82" text-anchor="end" font-size="16">残高</text><line x1="38" y1="95" x2="282" y2="95" stroke="currentColor" /><text x="45" y="118" text-anchor="start" font-size="16">A01</text><text x="264" y="118" text-anchor="end" font-size="16">80</text><line x1="38" y1="131" x2="282" y2="131" stroke="currentColor" /><text x="45" y="154" text-anchor="start" font-size="16">B02</text><text x="264" y="154" text-anchor="end" font-size="16">120</text><line x1="38" y1="167" x2="282" y2="167" stroke="currentColor" /><text x="45" y="190" text-anchor="start" font-size="16">C03</text><text x="264" y="190" text-anchor="end" font-size="16">50</text><text x="45" y="232" text-anchor="start" font-size="16">3件　合計250</text></g></svg><figcaption>全件一致</figcaption></figure><p>件数3、合計250に加え、同じ識別子ごとの値も一致しています。この照合対象については一致を確認できます。ほかの移行条件も別途確認します。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="合計250でもB02が10少なく、C03が10多いため不一致です。合計の一致だけで移行を承認できません。" hidden><figure id="ip-migration-maintenance-case-1" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 265" width="480" height="397.5" role="img" aria-label="移行後の台帳。A01が80,B02が110,C03が60" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="24" y="15" width="272" height="230" fill="var(--paper)" stroke="currentColor" /><text x="40" y="43" text-anchor="start" font-size="16">移行後の照合票</text><line x1="38" y1="55" x2="282" y2="55" stroke="currentColor" /><text x="45" y="82" text-anchor="start" font-size="16">顧客番号</text><text x="264" y="82" text-anchor="end" font-size="16">残高</text><line x1="38" y1="95" x2="282" y2="95" stroke="currentColor" /><text x="45" y="118" text-anchor="start" font-size="16">A01</text><text x="264" y="118" text-anchor="end" font-size="16">80</text><line x1="38" y1="131" x2="282" y2="131" stroke="currentColor" /><text x="45" y="154" text-anchor="start" font-size="16">B02</text><text x="264" y="154" text-anchor="end" font-size="16">110</text><line x1="38" y1="167" x2="282" y2="167" stroke="currentColor" /><text x="45" y="190" text-anchor="start" font-size="16">C03</text><text x="264" y="190" text-anchor="end" font-size="16">60</text><text x="45" y="232" text-anchor="start" font-size="16">3件　合計250</text></g></svg><figcaption>値の相殺</figcaption></figure><p>合計250でもB02が10少なく、C03が10多いため不一致です。合計の一致だけで移行を承認できません。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="C03がなく、D04が混入しています。金額が一致していても、誰の記録を引き継いだかを確認する必要があります。" hidden><figure id="ip-migration-maintenance-case-2" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 265" width="480" height="397.5" role="img" aria-label="移行後の台帳。A01が80,B02が120,D04が50" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="24" y="15" width="272" height="230" fill="var(--paper)" stroke="currentColor" /><text x="40" y="43" text-anchor="start" font-size="16">移行後の照合票</text><line x1="38" y1="55" x2="282" y2="55" stroke="currentColor" /><text x="45" y="82" text-anchor="start" font-size="16">顧客番号</text><text x="264" y="82" text-anchor="end" font-size="16">残高</text><line x1="38" y1="95" x2="282" y2="95" stroke="currentColor" /><text x="45" y="118" text-anchor="start" font-size="16">A01</text><text x="264" y="118" text-anchor="end" font-size="16">80</text><line x1="38" y1="131" x2="282" y2="131" stroke="currentColor" /><text x="45" y="154" text-anchor="start" font-size="16">B02</text><text x="264" y="154" text-anchor="end" font-size="16">120</text><line x1="38" y1="167" x2="282" y2="167" stroke="currentColor" /><text x="45" y="190" text-anchor="start" font-size="16">D04</text><text x="264" y="190" text-anchor="end" font-size="16">50</text><text x="45" y="232" text-anchor="start" font-size="16">3件　合計250</text></g></svg><figcaption>識別子の欠落</figcaption></figure><p>C03がなく、D04が混入しています。金額が一致していても、誰の記録を引き継いだかを確認する必要があります。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>全件一致</dt><dd>件数3、合計250に加え、同じ識別子ごとの値も一致しています。この照合対象については一致を確認できます。ほかの移行条件も別途確認します。</dd><dt>二人の値が相殺</dt><dd>合計250でもB02が10少なく、C03が10多いため不一致です。合計の一致だけで移行を承認できません。</dd><dt>同額の別人へ誤対応</dt><dd>C03がなく、D04が混入しています。金額が一致していても、誰の記録を引き継いだかを確認する必要があります。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

<span id="ip-migration-maintenance-cutback"></span>

## 切戻しは、古いプログラムを起動するだけでは終わらない

<a class="lesson-term" data-lesson-term href="#lesson-term-term-3">切戻し</a>は、新システムの利用を中止し、旧システムなどの定めた状態へ戻すことです。戻す判断をする時刻、その責任者、戻す対象と手順をあらかじめ決めます。確認が長引いて停止時間の上限を超えてから方法を考えると、復旧に必要な時間まで失ってしまいます。

バックアップは、障害や誤操作に備えてデータなどの複製を保管することです。切戻しに使える材料にはなりますが、バックアップが存在するだけで、切替え後の取引を失わずに戻せるとは限りません。切替え後に受けた注文や支払を、旧側へどのように反映するかまで計画する必要があります。

### 例題3　10時の切替え後に受けた注文をどう戻すか

10時に旧システムの更新を止め、10時15分に新システムを開きました。10時40分に不具合が見つかり、旧側へ戻すことにします。10時15分から40分までに新側が受け付けた12件の注文は、10時時点の旧台帳にはありません。旧側を起動し直すだけでは、この12件が見えなくなります。

まず新側への新しい受付を止め、受け付け済みの注文を識別できる記録を確保します。重複登録を避ける識別子を使って旧側へ反映し、件数と内容を照合したうえで受付を再開します。実際の手順は業務の性質によりますが、「どの時点のデータへ戻るか」と「その後の更新をどう扱うか」は、別々に決める必要があります。

この例で、12件のうち2件が支払済みなら、注文件数だけでなく支払状態も引き継がなければなりません。画面に注文が12件あっても、支払が全件未処理へ戻れば、二重請求につながるおそれがあります。後戻りする場面でも、業務を成立させる複数の状態を合わせて確認します。

## 運用開始後の変更も、目的と影響を整理する

保守は、運用中のシステムを必要な状態へ保つための修正や改善です。見つかった不具合を直す場合、法令や機器など外部環境の変化に合わせる場合、性能や使いやすさを改善する場合、将来の故障を防ぐため内部を整理する場合では、変更の目的が異なります。名称を暗記するだけでなく、何がきっかけで、何を良くするのかを読み取ります。

変更の前には対象の版を特定し、影響する設計、プログラム、データ、運用手順を確認します。<a class="lesson-term" data-lesson-term href="#lesson-term-term-4">構成管理</a>は、成果物の版と関係を把握して、必要な状態を再現できるようにする活動です。稼働中の版が分からなければ、修正を試した版と実際に配る版が違うおそれがあるため、テスト結果と配布対象も同じ版で対応させます。

修正した不具合の再確認と、他の機能への回帰テストを行い、承認された手順で反映します。環境の違いや、本番特有のデータも考慮し、反映後の監視まで計画しておくと、作業の終了と業務の安定を混同せずに済みます。

<span id="ip-migration-maintenance-independent"></span>

## 自分で解く　移行判定と戻る条件を整理する

旧側は顧客3件、残高合計90万円です。新側も3件90万円ですが、顧客番号を突き合わせると、旧側のEがなく、新側だけにHがありました。担当者は「集計値は同じなので開いてよい」と提案しています。さらに、開いた後30分で旧側へ戻す可能性があり、その間の新規受付は継続する計画です。足りない確認と、切戻しに備える記録を説明してください。

<details><summary>解答と理由を読む</summary>
<p>件数と合計は、識別子ごとの内容が同じことまで示しません。Eの欠落とHの混入が、変換仕様どおりの番号変更なのか誤対応なのかを対応表で確かめ、各顧客の残高を照合します。根拠がないまま開いてはいけません。切戻しの計画では、切替え後の受付を一意に識別できる番号、内容、支払等の状態、受付時刻を保持し、旧側へ重複なく反映する手順と確認時間を確保します。古い複製だけへ戻すと、その後の取引を失うおそれがあります。</p>
</details>

## 出典と次の学習

[IPAシラバスVer.6.5・項目25](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf#page=31)の移行・保守に関する基本事項を参照しています。照合台帳と切替えの例は独自作成です。次は、要件の不確実さに合わせて開発の進め方を選ぶアジャイルとDevOpsへ進みます。
