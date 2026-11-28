---
{
  "stableId": "ip-facility-continuity",
  "qualification": "it-passport",
  "title": "設備管理と継続性：UPS・空調・RTOとRPO",
  "description": "サーバー室の電源・空調・入退室から、UPSと発電、RTO・RPO、電力量の計算まで解説。設備配置と復旧記録を使って必要な対策を選びます。",
  "unit": 11,
  "syllabus": [
    28,
    30
  ],
  "order": 35,
  "minutes": 105,
  "sample": false,
  "updated": "2026-11-28",
  "objectives": [
    "電源・熱・入退室という異なる設備リスクに対策を対応させる",
    "UPSの保持時間と継続策、RTOとRPOを区別する",
    "電力と時間から電力量を求め同条件で省エネルギー案を比べる"
  ],
  "prerequisite": "「ITサービス」「SLAと稼働率」のサービス提供時間と停止の意味を学んでから進みます。",
  "keywords": [
    "設備管理と継続性：UPS・空調・RTOとRPO",
    "ITパスポート",
    "UPS",
    "RTO",
    "RPO",
    "電力量"
  ],
  "glossary": [
    {
      "term": "UPS",
      "definition": "停電などの際に一定時間電力を供給する無停電電源装置。"
    },
    {
      "term": "RTO",
      "definition": "停止した業務やシステムをどの程度の時間内で復旧させたいかという目標復旧時間。"
    },
    {
      "term": "RPO",
      "definition": "障害時点から見て、データをどれだけ前の状態へ戻してよいかという目標復旧時点。"
    },
    {
      "term": "電力量",
      "definition": "電気エネルギーを使った量。平均電力に使用時間を掛け、kWhなどで表す。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "term-1",
      "term": "UPS",
      "definition": "停電などの際に一定時間電力を供給する無停電電源装置。"
    },
    {
      "id": "term-2",
      "term": "RTO",
      "definition": "停止した業務やシステムをどの程度の時間内で復旧させたいかという目標復旧時間。"
    },
    {
      "id": "term-3",
      "term": "RPO",
      "definition": "障害時点から見て、データをどれだけ前の状態へ戻してよいかという目標復旧時点。"
    },
    {
      "id": "term-4",
      "term": "電力量",
      "definition": "電気エネルギーを使った量。平均電力に使用時間を掛け、kWhなどで表す。"
    }
  ]
}
---

## ファシリティは、ITを動かす場所と設備

ファシリティマネジメントでは、建物、電源、空調、配線、入退室など、ITサービスを動かす場所と設備を管理します。プログラムが正しくても、電気が止まったり、機器の温度が上がりすぎたりすれば、利用者へサービスを届けられません。装置単体の性能とは別に、装置を動かし続ける条件を整える必要があります。

設備の対策は、「高価なものを置けば安全」という選び方では決まりません。停電、火災、浸水、温度上昇、誤った入室など、何がサービスを止めるかを考え、その原因に合う対策を選びます。同じ停止でも、電源の問題には給電、空調の問題には熱を逃がす仕組みが必要で、認証を強くするだけでは代わりになりません。


<figure id="ip-facility-continuity-original-illustration" class="ip-generated-illustration" data-ip-visual-type="illustration"><img src="/images/it-passport/server-facility-1200.webp" srcset="/images/it-passport/server-facility-600.webp 600w, /images/it-passport/server-facility-1200.webp 1200w" sizes="(max-width: 760px) calc(100vw - 40px), 760px" width="1200" height="800" loading="lazy" decoding="async" alt="サーバラックと冷却設備、電源のバックアップ装置を別々に描いた設備の模式画"><figcaption>冷却と予備電源は、熱と停電という別の危険に備える設備です。実際の設置基準や必要容量を示す設計図ではありません。本文の条件と照合して、それぞれが何を支えるかを確認します。（当サイトのオリジナル解説画）</figcaption></figure>

## 機器の場所と、空気・人・配線の通り道を見る

サーバーは電力を使って処理を行い、その多くが熱になります。空調で室温を下げるだけでなく、冷えた空気が機器へ入り、暖まった空気が戻る経路を確保します。吸気と排気が混ざる配置や、ケーブルが通気を妨げる状態では、一部の機器に熱がこもるおそれがあります。

入退室の管理は、許可された人だけが設備へ近づけるようにする対策です。入室の権限、入退室の記録、機器の操作権限は関係しますが、同じものではありません。部屋に入る許可がある保守担当者へ、すべての業務データを読める権限まで渡す必要があるとは限りません。誰が、どこで、何をできるかを分けて設計します。

<figure id="ip-facility-continuity-room" data-ip-visual-type="spatial"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 270" width="480" height="405" role="img" aria-label="設備室の模式平面図。ラックの間に通気経路、上に空調、手前に入室口。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="15" y="25" width="290" height="200" fill="var(--paper)" stroke="currentColor" /><rect x="32" y="66" width="65" height="124" fill="var(--blue)" stroke="currentColor" /><rect x="203" y="66" width="65" height="124" fill="var(--blue)" stroke="currentColor" /><rect x="122" y="42" width="76" height="30" fill="var(--mint)" stroke="currentColor" /><text x="160" y="64" text-anchor="middle" font-size="16">空調</text><rect x="40" y="85" width="49" height="19" fill="var(--paper)" stroke="currentColor" /><rect x="40" y="113" width="49" height="19" fill="var(--paper)" stroke="currentColor" /><rect x="40" y="141" width="49" height="19" fill="var(--paper)" stroke="currentColor" /><rect x="211" y="85" width="49" height="19" fill="var(--paper)" stroke="currentColor" /><rect x="211" y="113" width="49" height="19" fill="var(--paper)" stroke="currentColor" /><rect x="211" y="141" width="49" height="19" fill="var(--paper)" stroke="currentColor" /><text x="66" y="213" text-anchor="middle" font-size="14">ラック</text><text x="236" y="213" text-anchor="middle" font-size="14">ラック</text><line x1="160" y1="80" x2="160" y2="169"  stroke-width="8" stroke="var(--teal)"/><text x="160" y="187" text-anchor="middle" font-size="14">通気</text><text x="160" y="21" text-anchor="middle" font-size="16">設備室の配置例</text><line x1="118" y1="225" x2="150" y2="225" stroke="currentColor" stroke-width="4"/><line x1="150" y1="225" x2="150" y2="199" stroke="currentColor" /><text x="160" y="250" text-anchor="middle" font-size="15">入室と操作の権限は別</text></g></svg><figcaption>機器、通気経路、出入口の位置を別々に点検します。配置と空調の能力は実際の設備条件で設計し、この図の距離や冷却方向を実測仕様としては扱いません。</figcaption></figure>

<span id="ip-facility-continuity-power"></span>

## 短い停電と、長い電力供給の停止を分ける

<a class="lesson-term" data-lesson-term href="#lesson-term-term-1">UPS</a>は無停電電源装置で、商用電源が止まったときなどに、一定時間電力を供給します。瞬間的な停電をつなぎ、安全に停止する時間を確保したり、自家発電へ切り替わるまで支えたりする役割があります。ただし、供給できる時間には上限があり、接続した負荷などの条件でも変わります。

自家発電装置は、長めの停止に備えて発電するための設備ですが、起動や切替えに時間がかかる場合があります。また、燃料、点検、給電範囲などの条件が必要です。UPSと発電装置は、短い空白をつなぐことと、継続的に電力を供給することの役割を分担します。どちらかの名称だけで、必要なサービスを最後まで続けられるとは判断しません。

### 例題1　UPSの保持時間を、次の対応へつなぐ

停電時の負荷条件で、UPSが20分供給できることを確認した施設を考えます。自家発電の起動と給電切替えが5分以内なら、その5分をUPSでつなぐ計画が立てられます。ただし、サーバーに電力が届いても、ネットワーク機器や必要な空調へ給電されなければ、同じサービスを続けられない可能性があります。給電対象の一覧も確認します。

発電装置が使えず、停電が60分続く条件なら、UPS20分だけでは残り40分の給電をまかなえません。停止前に必要な保存を行って安全に止める、代替拠点へ業務を切り替える、手作業の受付へ移るなど、業務継続の計画へつなげます。UPSがあることは、サービスが60分間継続できる証拠ではありません。

<span id="ip-facility-continuity-targets"></span>

## 復旧の速さと、戻せるデータの新しさは違う

<a class="lesson-term" data-lesson-term href="#lesson-term-term-2">RTO</a>は目標復旧時間で、停止した業務やシステムを、どの程度の時間で復旧させたいかを示します。<a class="lesson-term" data-lesson-term href="#lesson-term-term-3">RPO</a>は目標復旧時点で、障害が起きた時点から見て、データをどれだけ前の状態まで戻してよいかを示します。前者は仕事を再開するまでの待ち時間、後者は失いうる更新の時間的な範囲に着目します。

素早く古い複製を起動すればRTOには近づけても、最近の注文が失われてRPOを満たさない場合があります。反対に、直前の更新まで戻せる記録があっても、復元に長時間かかればRTOへ届きません。二つの目標を別々に設定し、実際の復旧試験でも、それぞれの値を記録します。

バックアップを10分ごとに取っているという間隔だけでは、RPOの達成を保証できません。複製が失敗していないか、整合した状態で読めるか、復元に必要な記録がそろうかを確認する必要があります。ログなどで追加の更新を再現できるなら、最後の複製より新しい時点へ戻せる場合もあります。ここでの例では、復旧記録に示す時点の状態が実際に復元でき、追加の更新記録は使えないものとします。

### 例題2　復旧できたが、データの目標は満たしたか

10時00分にサービスが停止し、10時50分に業務を再開しました。復元できたデータは9時45分時点の状態です。目標がRTO60分、RPO10分なら、再開までの50分はRTO以内です。一方、障害時点と復元時点の差は15分なので、RPOの許容10分を超えています。

「50分で戻ったから合格」と一つの値だけで判定してはいけません。最近15分間の更新を失いうることを利用部門と確認し、複製の方法、記録の保持、復元手順を見直します。業務再開までの時間を測る時計と、戻せるデータの時点を読む時計を分けると、改善する対象を見つけやすくなります。

<figure id="ip-facility-continuity-recovery-record" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="復旧試験記録：同じ障害から二つの差を読む"><table><caption>復旧試験記録：同じ障害から二つの差を読む</caption><thead><tr><th scope="col">記録</th><th scope="col">時刻・値</th><th scope="col">比較する目標</th></tr></thead><tbody><tr><th scope="row">障害発生</th><td>10:00</td><td>基準時刻</td></tr><tr><th scope="row">業務再開</th><td>10:50 → 50分後</td><td>RTO60分以内：達成</td></tr><tr><th scope="row">復元データ</th><td>9:45 → 15分前</td><td>RPO10分以内：未達</td></tr></tbody></table></div><figcaption>復旧試験記録：同じ障害から二つの差を読む</figcaption></figure>

<section class="ip-visual-lab" id="ip-facility-continuity-visual-lab" data-ip-lab aria-labelledby="ip-facility-continuity-visual-title"><h3 id="ip-facility-continuity-visual-title">再開時間とデータ時点を、別々に変える</h3><p>RTO60分、RPO10分で固定します。上段は障害前のデータ時点、下段は障害後の再開までの時間を示します。二つの段は異なる時間軸なので、棒の長さを直接比較しません。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-facility-continuity-choice">変える条件</label><select id="ip-facility-continuity-choice" data-ip-lab-choice><option value="0">両方を満たす記録</option><option value="1">古いデータから速く再開</option><option value="2">新しいデータだが再開が遅い</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="業務再開は40分後でRTO60分以内、復元できる時点は5分前でRPO10分以内です。二つの目標をともに満たします。"><figure id="ip-facility-continuity-case-0" data-ip-visual-type="timeline"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 270" width="480" height="405" role="img" aria-label="復元できるデータは障害の5分前、業務再開は40分後。RTO60分、RPO10分。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="24" text-anchor="start" font-size="16">10:00に障害が発生</text><line x1="40" y1="83" x2="290" y2="83" stroke="currentColor" /><rect x="40" y="57" width="230" height="25" fill="var(--blue)" stroke="currentColor" /><line x1="270" y1="45" x2="270" y2="95" stroke="currentColor" /><text x="12" y="122" text-anchor="start" font-size="16">復元時点：5分前</text><line x1="40" y1="176" x2="290" y2="176" stroke="currentColor" /><rect x="40" y="150" width="100.0" height="25" fill="var(--mint)" stroke="currentColor" /><line x1="190" y1="140" x2="190" y2="188" stroke="currentColor" stroke-dasharray="4 3"/><text x="12" y="214" text-anchor="start" font-size="16">再開：40分後</text><text x="190" y="250" text-anchor="middle" font-size="14">60分の目標</text></g></svg><figcaption>両方を達成</figcaption></figure><p>業務再開は40分後でRTO60分以内、復元できる時点は5分前でRPO10分以内です。二つの目標をともに満たします。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="40分で再開しても、復元時点が20分前なのでRPO10分を超えます。復旧の速さだけでは判定できません。" hidden><figure id="ip-facility-continuity-case-1" data-ip-visual-type="timeline"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 270" width="480" height="405" role="img" aria-label="復元できるデータは障害の20分前、業務再開は40分後。RTO60分、RPO10分。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="24" text-anchor="start" font-size="16">10:00に障害が発生</text><line x1="40" y1="83" x2="290" y2="83" stroke="currentColor" /><rect x="40" y="57" width="170" height="25" fill="var(--blue)" stroke="currentColor" /><line x1="210" y1="45" x2="210" y2="95" stroke="currentColor" /><text x="12" y="122" text-anchor="start" font-size="16">復元時点：20分前</text><line x1="40" y1="176" x2="290" y2="176" stroke="currentColor" /><rect x="40" y="150" width="100.0" height="25" fill="var(--mint)" stroke="currentColor" /><line x1="190" y1="140" x2="190" y2="188" stroke="currentColor" stroke-dasharray="4 3"/><text x="12" y="214" text-anchor="start" font-size="16">再開：40分後</text><text x="190" y="250" text-anchor="middle" font-size="14">60分の目標</text></g></svg><figcaption>データの目標が未達</figcaption></figure><p>40分で再開しても、復元時点が20分前なのでRPO10分を超えます。復旧の速さだけでは判定できません。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="直前5分まで戻せても、業務再開が80分後ではRTO60分に届きません。復元処理や再開確認の時間を調べます。" hidden><figure id="ip-facility-continuity-case-2" data-ip-visual-type="timeline"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 270" width="480" height="405" role="img" aria-label="復元できるデータは障害の5分前、業務再開は80分後。RTO60分、RPO10分。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="24" text-anchor="start" font-size="16">10:00に障害が発生</text><line x1="40" y1="83" x2="290" y2="83" stroke="currentColor" /><rect x="40" y="57" width="230" height="25" fill="var(--blue)" stroke="currentColor" /><line x1="270" y1="45" x2="270" y2="95" stroke="currentColor" /><text x="12" y="122" text-anchor="start" font-size="16">復元時点：5分前</text><line x1="40" y1="176" x2="290" y2="176" stroke="currentColor" /><rect x="40" y="150" width="200.0" height="25" fill="var(--mint)" stroke="currentColor" /><line x1="190" y1="140" x2="190" y2="188" stroke="currentColor" stroke-dasharray="4 3"/><text x="12" y="214" text-anchor="start" font-size="16">再開：80分後</text><text x="190" y="250" text-anchor="middle" font-size="14">60分の目標</text></g></svg><figcaption>再開時間が未達</figcaption></figure><p>直前5分まで戻せても、業務再開が80分後ではRTO60分に届きません。復元処理や再開確認の時間を調べます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>両方を満たす記録</dt><dd>業務再開は40分後でRTO60分以内、復元できる時点は5分前でRPO10分以内です。二つの目標をともに満たします。</dd><dt>古いデータから速く再開</dt><dd>40分で再開しても、復元時点が20分前なのでRPO10分を超えます。復旧の速さだけでは判定できません。</dd><dt>新しいデータだが再開が遅い</dt><dd>直前5分まで戻せても、業務再開が80分後ではRTO60分に届きません。復元処理や再開確認の時間を調べます。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

<span id="ip-facility-continuity-energy"></span>

## 電力の大きさと、使った電力量を区別する

電力kWは、ある時点でどの程度の速さで電気エネルギーを使っているかを示します。<a class="lesson-term" data-lesson-term href="#lesson-term-term-4">電力量</a>kWhは、その電力を一定時間使ったときの量です。平均電力が一定とみなせるなら、電力に使用時間を掛けて求めます。kWだけが小さくなっても、運転時間が延びれば、使った電力量が同じように減るとは限りません。

設備の改善を比べるときは、同じ量・品質の仕事を処理したか、空調などを含める範囲が同じかを確かめます。装置本体だけの電力と、施設全体の電力を混ぜると、改善の効果を正しく比べられません。節電と必要なサービス品質を両方守れるかも、判断の条件に含めます。

### 例題3　平均電力25％減でも、電力量は何％減るか

同じ量の夜間処理を行う二つの設備案を比べます。旧案は平均4kWで10時間、新案は平均3kWで12時間動きます。測る範囲はどちらも同じ設備一式で、運転中の平均電力を一定とします。旧案の電力量は4×10＝40kWh、新案は3×12＝36kWhです。

電力は4から3で25％減っていますが、電力量の削減は40−36＝4kWh、割合は4÷40×100＝10％です。新案は運転時間が長いため、電力の減少率と電力量の減少率が違います。さらに、処理を12時間続けても締切に間に合うかは、節電量とは別に確認します。

## 訓練で、設備の準備を業務の継続へ結び付ける

業務継続計画BCPでは、限られた人員や設備で優先する業務、代替手段、連絡先、復旧の順序などを決めます。機器を二台に増やしても、両方が同じ浸水区域や同じ給電系統にあれば、共通の原因で止まるおそれがあります。個々の故障へ備える冗長化と、広い範囲の災害へ備える分散を区別します。

計画があっても、担当者が連絡できること、代替場所から必要な記録へアクセスできること、手作業で受けた記録を後で重複なく戻せることは、訓練で確かめる必要があります。訓練で分かった不足を、担当、期限、次回の確認方法へ落とし込むと、文書の存在を実際の継続能力へつなげられます。

<span id="ip-facility-continuity-independent"></span>

## 自分で解く　復旧試験と節電案の両方を読む

13時00分の障害後、13時45分に再開し、12時50分のデータを復元できました。目標はRTO40分、RPO15分です。どちらを満たしているか説明してください。また、同じ業務を平均2.5kWで8時間から平均2kWで9時間へ変えたとき、電力量の削減率を求めます。

<details><summary>解答と二種類の単位を確認する</summary>
<p>再開まで45分なのでRTO40分には未達です。失いうる更新の範囲は障害前10分なので、RPO15分以内を満たします。電力量は旧20kWh、新18kWh。削減率は(20−18)÷20×100＝10％です。復旧の二つの時間、電力と電力量を、それぞれ比較する対象へ対応させます。</p>
</details>

## 出典と復習

[IPAシラバスVer.6.5・項目30](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf#page=36)の設備と継続性に関する基本事項を参照し、配置図・時間・電力の例は独自作成しました。実際の設備の仕様や法令への適合を、この模式図で保証するものではありません。次は、管理の設計と実行を、監査証拠から確かめます。
