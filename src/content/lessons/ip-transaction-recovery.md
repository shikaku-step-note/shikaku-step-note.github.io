---
{
  "stableId": "ip-transaction-recovery",
  "qualification": "it-passport",
  "title": "同時更新・ロックと障害回復",
  "description": "同時更新・ロックと障害回復を、仕組み・判断の手順・条件を変えた例題から学びます。図解と入力式練習を備えたITパスポートの無料教材です。",
  "order": 63,
  "minutes": 75,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 21,
  "syllabus": [
    57
  ],
  "objectives": [
    "競合とデッドロックが起こる順序を説明する",
    "確定済みと未確定の更新を区別して復旧を判断する"
  ],
  "prerequisite": "データ操作とトランザクションの基本を学習済みであること。",
  "keywords": [
    "トランザクション",
    "排他制御",
    "デッドロック",
    "ロールバック",
    "ロールフォワード"
  ],
  "glossary": [
    {
      "term": "排他制御",
      "definition": "複数の処理による競合を抑えるために資源の利用を調整する制御。"
    },
    {
      "term": "デッドロック",
      "definition": "複数の処理が互いの資源の解放を待ち、先へ進めなくなる状態。"
    },
    {
      "term": "ロールフォワード",
      "definition": "更新記録などを用いて、確定した更新を保存状態へ反映する回復の考え方。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-1-ip-transaction-recovery",
      "term": "排他制御"
    },
    {
      "id": "ip-2-ip-transaction-recovery",
      "term": "デッドロック"
    },
    {
      "id": "ip-3-ip-transaction-recovery",
      "term": "ロールフォワード"
    }
  ]
}
---

<span id="ip-transaction-recovery-teaching"></span>


## トランザクションは、一緒に完了させる処理の単位

トランザクションは、ひとまとまりとして成功か取消しかを扱う処理単位です。口座間の送金では、一方の口座から減らす更新と、もう一方へ加える更新がそろって初めて送金になります。片方だけを保存すると、二口座の合計残高が不自然に増減してしまいます。

前の[データ操作の章](../ip-sql-transactions/)では、表から必要なデータを取り出す方法を学びました。ここでは、複数の更新を安全に確定する方法、同時利用で生じる競合、障害後に確定した結果を再現する考え方を学びます。データベース製品ごとの設定値や高度な実装方法ではなく、必要性と基本的な機能が中心です。

<span id="ip-transaction-recovery-acid"></span>

## ACIDを、壊れたら何が起こるかから理解する

原子性は、処理全体を成功させるか、途中の変更を取り消すかを一体として扱う性質です。送金の減額だけが残らないようにする場面が対応します。一貫性は、取引の前後でデータの制約や整合性が保たれる性質です。負になってはいけない在庫や、参照先が必要な注文など、何を整合した状態とするかは設計する必要があります。

独立性は、複数取引を同時に進める際の影響を制御する性質です。他の取引が途中の変更を見たり、同じ残り一席へ重ねて予約したりする問題を考えます。実際にどのような見え方を許すかは、DBMSや分離の設定によります。永続性（耐久性）は、確定した結果を障害があっても保持する性質です。確定したと表示した予約が再起動で消えるなら、この性質を満たす仕組みが足りません。

<figure id="ip-transaction-recovery-transfer-timeline" data-ip-visual-type="timeline"><svg viewBox="0 0 360 210" width="720" height="420" role="img" aria-label="一つの送金を二つの更新へ分けた模式図。片方だけの成功を確定しないことが原子性の中心です。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M28 80h300" fill="none" stroke="currentColor" stroke-width="2"/><path d="M45.0 69v23" fill="none" stroke="currentColor" stroke-width="2"/><text x="45.0" y="53" font-size="18" text-anchor="middle" fill="currentColor">開始</text><text x="45.0" y="123" font-size="18" text-anchor="middle" fill="currentColor">Aから</text><text x="45.0" y="148" font-size="18" text-anchor="middle" fill="currentColor">減らす</text><path d="M177.5 69v23" fill="none" stroke="currentColor" stroke-width="2"/><text x="177.5" y="53" font-size="18" text-anchor="middle" fill="currentColor">途中</text><text x="177.5" y="123" font-size="18" text-anchor="middle" fill="currentColor">Bへ</text><text x="177.5" y="148" font-size="18" text-anchor="middle" fill="currentColor">加える</text><path d="M310.0 69v23" fill="none" stroke="currentColor" stroke-width="2"/><text x="310.0" y="53" font-size="18" text-anchor="middle" fill="currentColor">確定</text><text x="310.0" y="123" font-size="18" text-anchor="middle" fill="currentColor">両方を</text><text x="310.0" y="148" font-size="18" text-anchor="middle" fill="currentColor">保存</text></svg><figcaption>一つの送金を二つの更新へ分けた模式図。片方だけの成功を確定しないことが原子性の中心です。</figcaption></figure>

<span id="ip-transaction-recovery-example-1"></span>

## 例題1　片方の更新に失敗した送金

A口座1000円、B口座2000円から、AからBへ300円送ります。Aを700円へ減らした直後にBの更新が失敗した場合、減額だけを確定すると合計は2700円となり、送金前の3000円と一致しません。両更新を同じ取引へ含め、失敗したなら変更を取り消して1000円と2000円へ戻します。

両方成功した場合はA700円、B2300円で合計3000円です。このように合計を別の方法で確かめると、部分更新を見つけられます。後で別取引としてBを増やせばよいと考えると、それまでの間に不整合な状態を他の処理が使うおそれがあります。

<span id="ip-transaction-recovery-concurrency"></span>

## 同時更新には、読んだ状態から確定までの制御が必要

残席1をAとBが同時に読むと、どちらも空いていると判断できます。残席を読むことと予約を確定することを別々に考え、間に他の処理が入る可能性を確認します。ロックなどの<a class="lesson-term" data-lesson-term href="#lesson-term-ip-1-ip-transaction-recovery">排他制御</a>は、競合する資源の利用を調整するための仕組みです。読み取りや更新に対してどのような制御をかけるかは、必要な整合性と性能を考えて決めます。

<span id="ip-transaction-recovery-example-2"></span>

## 例題2　残り一席へ二つの予約が来る

最初にAが対象の席を利用するための制御を得て、残席1を確認し、予約の登録と残席0への変更を確定します。その後Bが残席0を確認する流れなら、Bは同じ席を確定しません。別の実装では、残席が正であることを条件にした更新や競合時の再試行を組み合わせます。

ここで必要なのは、二つの処理の最終結果が業務の制約に合うことです。単に取引を開始したという記録だけでは、二重予約を防げた証拠にはなりません。どの状態を読み、いつ更新し、競合した側をどう扱うかまで確かめます。

<span id="ip-transaction-recovery-example-3"></span>

## 例題3　互いに相手の資源を待つ

Aが資源Xを保持しながらYを待ち、BがYを保持しながらXを待つと、どちらも相手の解放待ちで進めなくなります。これが<a class="lesson-term" data-lesson-term href="#lesson-term-ip-2-ip-transaction-recovery">デッドロック</a>の基本例です。処理が遅いだけの状況と違い、互いの待ちが循環しています。

例えば両取引がX、Yの同じ順序で資源を取得する設計なら、この逆順の待ちを避けやすくなります。発生した場合はDBMSが一方を中止して再試行を必要とする方式もあります。取引を中止した後、途中の変更を残さず、利用者へ重複結果を返さないことも確認します。

<section class="ip-visual-lab" data-ip-lab id="ip-transaction-recovery-visual-lab"><h3>同時に動く二つの取引を追う</h3><p>予約の結果だけでなく、各処理がいつ何を読んだかを確認します。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-transaction-recovery-case-0"><input id="ip-transaction-recovery-case-0" type="radio" name="ip-transaction-recovery-case" value="0" data-ip-lab-choice checked>二人とも残席1を読む</label><label for="ip-transaction-recovery-case-1"><input id="ip-transaction-recovery-case-1" type="radio" name="ip-transaction-recovery-case" value="1" data-ip-lab-choice>一人ずつ確定する</label><label for="ip-transaction-recovery-case-2"><input id="ip-transaction-recovery-case-2" type="radio" name="ip-transaction-recovery-case" value="2" data-ip-lab-choice>互いに必要な資源を待つ</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="一人ずつの処理で空席確認をしていても、同時に古い状態を読めば競合が起こります。確認と更新を適切な排他・条件付き更新と一体で扱います。"><figure id="ip-transaction-recovery-concurrent-0" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-transaction-recovery-concurrent-0-caption"><table><caption id="ip-transaction-recovery-concurrent-0-caption">二人とも残席1を読む</caption><thead><tr><th scope="col">処理</th><th scope="col">状態</th></tr></thead><tbody><tr><td>A</td><td>残席1を読んで予約</td></tr><tr><td>B</td><td>同じ残席1を読んで予約</td></tr><tr><td>結果</td><td>同じ席を二人へ割り当て得る</td></tr></tbody></table></div><figcaption>一人ずつの処理で空席確認をしていても、同時に古い状態を読めば競合が起こります。確認と更新を適切な排他・条件付き更新と一体で扱います。</figcaption></figure><p>一人ずつの処理で空席確認をしていても、同時に古い状態を読めば競合が起こります。確認と更新を適切な排他・条件付き更新と一体で扱います。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="Aが確定した結果をBが確認できるように制御します。「トランザクションを開始した」というだけで、必要な競合処理が自動的に全て決まるわけではありません。" hidden><figure id="ip-transaction-recovery-concurrent-1" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-transaction-recovery-concurrent-1-caption"><table><caption id="ip-transaction-recovery-concurrent-1-caption">一人ずつ確定する</caption><thead><tr><th scope="col">処理</th><th scope="col">状態</th></tr></thead><tbody><tr><td>A</td><td>残席1を確認→0へ更新→確定</td></tr><tr><td>B</td><td>次に残席0を確認→予約しない</td></tr><tr><td>結果</td><td>同じ席の二重割当を防ぐ</td></tr></tbody></table></div><figcaption>Aが確定した結果をBが確認できるように制御します。「トランザクションを開始した」というだけで、必要な競合処理が自動的に全て決まるわけではありません。</figcaption></figure><p>Aが確定した結果をBが確認できるように制御します。「トランザクションを開始した」というだけで、必要な競合処理が自動的に全て決まるわけではありません。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="循環して待つため、そのままでは両者とも進めません。DBMSによる検出・取引の取消しや再試行、資源を取得する順序の統一などを検討します。" hidden><figure id="ip-transaction-recovery-concurrent-2" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-transaction-recovery-concurrent-2-caption"><table><caption id="ip-transaction-recovery-concurrent-2-caption">互いに必要な資源を待つ</caption><thead><tr><th scope="col">処理</th><th scope="col">状態</th></tr></thead><tbody><tr><td>A</td><td>資源Xを保持し、Yを待つ</td></tr><tr><td>B</td><td>資源Yを保持し、Xを待つ</td></tr><tr><td>結果</td><td>互いに解放待ち＝デッドロック</td></tr></tbody></table></div><figcaption>循環して待つため、そのままでは両者とも進めません。DBMSによる検出・取引の取消しや再試行、資源を取得する順序の統一などを検討します。</figcaption></figure><p>循環して待つため、そのままでは両者とも進めません。DBMSによる検出・取引の取消しや再試行、資源を取得する順序の統一などを検討します。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>二人とも残席1を読む</dt><dd>一人ずつの処理で空席確認をしていても、同時に古い状態を読めば競合が起こります。確認と更新を適切な排他・条件付き更新と一体で扱います。</dd><dt>一人ずつ確定する</dt><dd>Aが確定した結果をBが確認できるように制御します。「トランザクションを開始した」というだけで、必要な競合処理が自動的に全て決まるわけではありません。</dd><dt>互いに必要な資源を待つ</dt><dd>循環して待つため、そのままでは両者とも進めません。DBMSによる検出・取引の取消しや再試行、資源を取得する順序の統一などを検討します。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<span id="ip-transaction-recovery-recovery"></span>

## バックアップと更新記録を、確定状態に合わせて使う

バックアップは取得時点の保存状態です。それ以降の更新を必要とするなら、更新記録などを組み合わせる復旧手順が必要になります。確定していない処理を取り消す考え方がロールバック、確定した更新を記録から反映して進める考え方が<a class="lesson-term" data-lesson-term href="#lesson-term-ip-3-ip-transaction-recovery">ロールフォワード</a>です。チェックポイントは復旧の処理を整理するための基準点として用います。

<figure id="ip-transaction-recovery-recovery-log" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-transaction-recovery-recovery-log-caption"><table><caption id="ip-transaction-recovery-recovery-log-caption">障害前の更新記録</caption><thead><tr><th scope="col">取引</th><th scope="col">内容</th><th scope="col">確定状態</th></tr></thead><tbody><tr><td>T1</td><td>残高1000→900</td><td>COMMIT済み</td></tr><tr><td>T2</td><td>残高900→700</td><td>未確定</td></tr><tr><td>障害</td><td>処理が停止</td><td>確定状態を区別して復旧</td></tr></tbody></table></div><figcaption>更新した値があるだけでなく、その取引を確定したかを区別します。実製品のログ書式ではなく学習用の整理です。</figcaption></figure>

学習例では、保存状態が残高1000円で、その後T1が900円へ変更して確定、T2が700円へ変更した途中で停止したとします。確定済みT1の900円は再現する必要があります。一方、T2は未確定なので、700円を確定した結果として残しません。実製品の回復処理はログ方式などで異なりますが、確定・未確定を区別する目的は共通です。

複数のデータベースで一つの取引を行う場合には、参加する処理全体の確定をそろえる仕組みも必要です。2相コミットメントは、準備できるかの確認と、確定・取消しの決定を分ける基本的な考え方です。通信が止まった場合の扱いまで含むため、「一台で成功したから全体も成功」とは言えません。

## 自力で確認　記録から戻すべき値を選ぶ

バックアップの在庫は10個です。T1で2個出荷して確定し、その後T2で3個減らした途中に障害が起きました。T2は確定していません。更新記録からT1を反映できるとき、復旧後の在庫は幾つでしょうか。また、バックアップだけを戻すと何が不足しますか。

<details><summary>解答と確定状態の確認を読む</summary><p>T1の確定分だけを反映して10−2＝8個です。T2の途中の減少は確定結果として残しません。バックアップだけの10個では、確定した出荷2個が反映されていないため、更新記録と合わせる必要があります。値を小さくする処理かどうかでなく、どの取引が確定したかが判断の基準です。</p></details>

## 復習

処理をまとめる原子性、制約を保つ一貫性、同時実行の影響を制御する独立性、確定した結果を保つ永続性を、別々の問題へ対応させます。障害回復では保存時点と確定状態を読み、必要な更新を再現し、未確定の変更を残さないことを確かめましょう。


## 出典と学習の範囲

[IPA「ITパスポート試験シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の該当項目を基にした独自教材です。出題範囲と用語例の確認日：2026年11月28日。例題の名称・記録・金額は学習用に作成しています。

- [PostgreSQL公式：トランザクション分離の説明](https://www.postgresql.org/docs/current/transaction-iso.html)（確認日：2026年11月28日）。
- [PostgreSQL公式：更新記録を用いる回復の説明](https://www.postgresql.org/docs/current/wal-intro.html)（確認日：2026年11月28日）。
