---
{
  "stableId": "ip-security-controls",
  "qualification": "it-passport",
  "title": "攻撃の手口と多層防御",
  "description": "代表的な攻撃と対策を対応させる。予防・検知・復旧を組み合わせる。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 69,
  "minutes": 78,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 23,
  "syllabus": [
    63
  ],
  "objectives": [
    "代表的な攻撃と対策を対応させる",
    "予防・検知・復旧を組み合わせる"
  ],
  "prerequisite": "リスク管理と、認証・認可の違いを学習済みだと進めやすくなります。",
  "keywords": [
    "フィッシング",
    "WAF",
    "多要素認証",
    "最小権限"
  ],
  "glossary": [
    {
      "term": "フィッシング",
      "definition": "偽の連絡やサイト等へ誘導し認証情報などを盗む手口。"
    },
    {
      "term": "WAF",
      "definition": "Webアプリケーションへの攻撃を検知・防御する仕組み。"
    },
    {
      "term": "多要素認証",
      "definition": "知識・所持・生体等の異なる種類の認証要素を組み合わせる方式。"
    },
    {
      "term": "最小権限",
      "definition": "業務に必要な最小限の権限だけを与える原則。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "phishing",
      "term": "フィッシング"
    },
    {
      "id": "waf",
      "term": "WAF"
    },
    {
      "id": "multi-factor-authentication",
      "term": "多要素認証"
    },
    {
      "id": "least-privilege",
      "term": "最小権限"
    },
    {
      "id": "edr",
      "term": "EDR",
      "definition": "Endpoint Detection and Responseの略です。パソコンなどの端末の動きを記録し、不審な動きの検知、調査や対応を支援します。"
    }
  ]
}
---


<span id="ip-security-controls-upgrade-teaching"></span>

## 対策が働く場所と、失敗した後の備えをつなぐ

多層防御は、同じ製品を何個も置くことを意味しません。侵入を減らす、異常を見つける、影響を広げない、正常な業務へ戻すという異なる役割を組み合わせます。どこで何を観測する対策かを分けると、一つの対策が見落とす状況と、次に働く仕組みを説明できます。

基本例では、不要な通信を通信の境界で制限します。ファイアウォールは定めた条件に応じて通信を扱いますが、許可した通信を使って不正な業務依頼が行われる可能性は残ります。取引先を装う請求メールの振込先変更なら、既知の連絡先で確認する業務手順も必要です。

次に、不正なプログラムが端末で動いた例です。端末の動作を調べるEDRと、複数機器のログをまとめて関連を調べるSIEMは、見る範囲が異なります。装置の通知を受けた後、誰が事実を確認し、誰が隔離や復旧を判断するかを決めます。観測結果があることと、原因が確定して被害が解消したことを混同しないようにします。

応用では、権限のある担当者の誤削除を考えます。認証が正しくても、正規の操作で誤った結果になることはあります。削除前の保存状態を戻せるようにし、復元先の安全確認と動作確認まで試す必要があります。攻撃の入口だけに備えを集中させると、この種の事故を拾えません。認証・認可は[権限の章](../ip-auth-access/)、Web攻撃は[攻撃の仕組みの章](../ip-web-attacks/)、初動と復旧は[事故対応の章](../ip-incident-recovery/)で、それぞれの判断を詳しく学びます。

<figure id="ip-security-controls-defense-locations" data-ip-visual-type="spatial"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="左の端末にEDR、中央の通信の境界にファイアウォール、右のWebサーバへ届く要求にWAFを対応させた模式図" style="max-width:100%;height:auto;color:var(--ink)"><g stroke="currentColor" fill="var(--paper)"><rect x="17" y="35" width="94" height="57"/><path d="M10 98h108l-8 10H18z"/><rect x="153" y="33" width="46" height="77" fill="var(--blue)"/><path d="M153 52h46m-46 19h46m-46 19h46M176 33v19m-12 0v19m24 0v19m-12 0v20"/><rect x="249" y="26" width="78" height="32" fill="var(--mint)"/><rect x="249" y="64" width="78" height="32" fill="var(--mint)"/><path d="M243 105l19 8v22q-19 17-38 0v-22z" fill="var(--mint)"/></g><g stroke="var(--teal)" fill="none" stroke-width="2"><path d="M113 65h34l-6-5m6 5l-6 5M202 65h41l-6-5m6 5l-6 5"/></g><g fill="currentColor" font-size="18" text-anchor="middle"><text x="65" y="150">端末のEDR</text><text x="176" y="185">境界のFW</text><text x="283" y="150">WebのWAF</text><text x="180" y="226">観測する場所と役割が違う</text></g></svg><figcaption>端末の動きを調べるEDR、通信の許可を制御するファイアウォール（FW）、Web要求を検査するWAFは、対象が異なります。実際の機器構成を固定する配線図ではなく、働く場所の模式図です。</figcaption></figure>

<section class="ip-visual-lab" data-ip-lab id="ip-security-controls-visual-lab"><h3>観察した問題に合う対策と限界を読む</h3><p>対策の名前だけを選ばず、記録にある対象と、まだ残る作業を確認します。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-security-controls-case">比べる条件</label><select id="ip-security-controls-case" data-ip-lab-choice><option value="0">端末に不審な動き</option><option value="1">Webの入力処理に弱点</option><option value="2">誤削除された記録を戻す</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="EDRは端末上の動きの検知や対応を支援します。検知があったことだけで対応は完了せず、手順に基づく隔離、連絡、影響の確認が必要です。"><figure id="ip-security-controls-layer-0" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-security-controls-layer-0-caption"><table><caption id="ip-security-controls-layer-0-caption">端末の調査記録</caption><thead><tr><th scope="col">観察</th><th scope="col">次に確認すること</th></tr></thead><tbody><tr><td>不審なプロセスが共有先へ接続</td><td>隔離・担当への連絡・ログ保全</td></tr><tr><td>普段と異なる動きの記録</td><td>EDR等が調査を支援</td></tr></tbody></table></div><figcaption>端末の挙動を調べる状況です。</figcaption></figure><p>EDRは端末上の動きの検知や対応を支援します。検知があったことだけで対応は完了せず、手順に基づく隔離、連絡、影響の確認が必要です。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="WAFを置くことだけで、アプリケーション内の弱点が消えるわけではありません。SQLインジェクションなどの仕組みは専用章で学び、根本対策と補助を組み合わせます。" hidden><figure id="ip-security-controls-layer-1" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-security-controls-layer-1-caption"><table><caption id="ip-security-controls-layer-1-caption">アプリケーションの点検記録</caption><thead><tr><th scope="col">観察</th><th scope="col">次に確認すること</th></tr></thead><tbody><tr><td>入力でデータ操作の解釈が変化</td><td>処理を安全に実装し直す</td></tr><tr><td>Web要求に不審な特徴</td><td>WAF等は補助的な検知・防御</td></tr></tbody></table></div><figcaption>要求を検査する対策と、原因となる実装の修正を分けます。</figcaption></figure><p>WAFを置くことだけで、アプリケーション内の弱点が消えるわけではありません。SQLインジェクションなどの仕組みは専用章で学び、根本対策と補助を組み合わせます。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="認証を強くしても、正規の権限で行われる誤操作は残ります。隔離した複製と復元試験で、戻すための備えを点検します。" hidden><figure id="ip-security-controls-layer-2" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-security-controls-layer-2-caption"><table><caption id="ip-security-controls-layer-2-caption">復元試験の記録</caption><thead><tr><th scope="col">観察</th><th scope="col">次に確認すること</th></tr></thead><tbody><tr><td>正規利用者が誤って削除</td><td>削除前の状態を使えるか</td></tr><tr><td>複製は同じ権限で変更可能</td><td>保管・権限・復元手順を見直す</td></tr></tbody></table></div><figcaption>正常なアカウントの誤操作も想定します。</figcaption></figure><p>認証を強くしても、正規の権限で行われる誤操作は残ります。隔離した複製と復元試験で、戻すための備えを点検します。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>端末に不審な動き</dt><dd>EDRは端末上の動きの検知や対応を支援します。検知があったことだけで対応は完了せず、手順に基づく隔離、連絡、影響の確認が必要です。</dd><dt>Webの入力処理に弱点</dt><dd>WAFを置くことだけで、アプリケーション内の弱点が消えるわけではありません。SQLインジェクションなどの仕組みは専用章で学び、根本対策と補助を組み合わせます。</dd><dt>誤削除された記録を戻す</dt><dd>認証を強くしても、正規の権限で行われる誤操作は残ります。隔離した複製と復元試験で、戻すための備えを点検します。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<figure id="ip-security-controls-defense-checklist" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-security-controls-defense-checklist-caption"><table><caption id="ip-security-controls-defense-checklist-caption">対策の適用先を点検する資料</caption><thead><tr><th scope="col">仕組み</th><th scope="col">主に見るもの</th><th scope="col">この仕組みだけでは不足すること</th></tr></thead><tbody><tr><td>ファイアウォール</td><td>通信の許可条件</td><td>業務上の誤承認すべてを防げるわけではない</td></tr><tr><td>WAF</td><td>Webアプリへの要求など</td><td>根本の安全な実装を不要にはしない</td></tr><tr><td>EDR</td><td>端末の挙動・調査情報</td><td>復元できるバックアップを自動で保証しない</td></tr><tr><td>バックアップ</td><td>復旧に使う保存状態</td><td>漏えいや侵入そのものは防がない</td></tr></tbody></table></div><figcaption>製品名の一覧ではなく、何を観測し、どの被害へ備えるかを選ぶための資料です。</figcaption></figure>


## 人を狙う攻撃とマルウェア

攻撃の対策は、入口から被害まで何が起こるかを分けて考えます。偽の連絡で正規サービスに似せたサイトへ誘導し、認証情報などを渡させる手口が<a class="lesson-term" data-lesson-term href="#lesson-term-phishing">フィッシング</a>です。実在の取引や担当者を装い確認を急がせることもあります。人の心理や行動につけ込む手口をソーシャルエンジニアリングと呼びます。

不正な動作をするプログラムの総称がマルウェアです。記録を暗号化して使えなくしたり、窃取した記録の公開を示唆したりして金銭を要求するものにはランサムウェアがあります。防ぐ、気付く、広がりを抑えて戻すという対策を組み合わせ、業務への影響を小さくします。

ボットは、外部からの指示などで不正な動作をするプログラムの一種です。利用者が気付かないまま別の相手への攻撃に使われる場合もあり、直接の表示異常だけで感染の有無を決めないようにします。

## Webと通信への攻撃

SQLインジェクションは入力等からSQLの解釈を不正に変える攻撃で、パラメータ化した処理等で対策します。XSSは不正なスクリプトが利用者のブラウザ等で実行される問題で、出力時の文脈に合うエスケープ等が重要です。CSRFは利用者の意図しない要求を送らせる攻撃です。DoS・DDoSはサービス妨害、辞書攻撃や総当たりは認証突破を狙います。

## 対策を重ねる

パッチ適用、不要なサービス停止、<a class="lesson-term" data-lesson-term href="#lesson-term-least-privilege">最小権限</a>、ネットワーク分離、<a class="lesson-term" data-lesson-term href="#lesson-term-multi-factor-authentication">多要素認証</a>、ログ監視、復旧可能なバックアップ等を組み合わせます。ファイアウォールは通信制御、<a class="lesson-term" data-lesson-term href="#lesson-term-waf">WAF</a>はWebアプリへの攻撃対策、IDSは侵入検知、IPSは防御、<a class="lesson-term" data-lesson-term href="#lesson-term-edr">EDR</a>は端末での検知・対応を支えます。どの製品も単独で全ての攻撃を防げるわけではありません。

## 認証と権限

パスワードと暗証番号だけの組合せは、いずれも知識要素であり、二つあるだけでは多要素になりません。知識・所持・生体等の異なる要素を組み合わせます。SSOは複数サービスへの認証をまとめますが、認証基盤の保護が重要です。ゼロトラストでは場所だけで信頼せず、アクセスごとの検証などを考えます。

## 例とまとめ

請求書メールは送信元だけでなく別経路で確認し、未知の添付を開かず、被害時は隔離と報告を手順で行います。予防だけでなく、検知と復旧も計画しましょう。

## 予防、検知、復旧の役割を組み合わせる

窓口の担当者が予約を閲覧するだけなら、管理者権限まで持たせる必要はありません。必要な操作とデータだけを許す最小権限を基本にし、異動や退職で不要になった権限を外します。ログイン時に本人かを確認する認証と、ログイン後に何ができるかを決める認可は別です。

不審なメールが届いたときは、記載されたリンクから確認せず、既知の窓口で依頼の有無を調べます。パスワードに所持要素などを組み合わせる多要素認証も対策の一つです。ただし本人を装う依頼への業務承認や、既に付与した過大な権限までは自動で直りません。変更・送金のような重要操作には別の確認手順を用意します。

ログの監視は異常を見つける役割です。機器の隔離、影響の確認、復旧手順、関係者への連絡を運用の中で決めておけば、発見だけで止まりません。バックアップの復元試験は、停止後に戻せることを確認する対策です。複数の段階に備えると、一つの対策で拾えない問題にも対応できます。

<details><summary>同じ種類のパスワードを二つ入力すれば多要素？</summary><p>どちらも知識要素です。知識、所持、生体など異なる要素の組合せで考えます。</p></details>

## 予防・検知・復旧を別々に組み立てる

共同作業用フォルダを運用します。本人確認に多要素認証を入れ、担当業務に必要な権限だけを付与します。これで被害の機会や範囲を小さくできますが、正規の利用者による誤削除までは防ぎきれません。変更記録を残して管理者に通知し、異常に早く気づけるようにします。復旧用の複製は日常利用のアカウントから書き換えられないように管理し、実際に戻せるか試します。予防が漏れたときに、次に働く仕組みを示せることが多層防御の利点です。

<figure id="ip-security-controls-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="予防：本人確認と最小権限、検知：変更記録と通知、初動：被害範囲を切り分ける、復旧：保護した複製から戻す"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">予防：本人確認と最小権限</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">検知：変更記録と通知</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">初動：被害範囲を切り分ける</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">復旧：保護した複製から戻す</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>どの対策が先に効き、失敗したとき何が残るかを確認します。</figcaption></figure>

<span id="ip-security-controls-source-reasoning"></span>

## 予防策が破られた後も、停止と流出を広げない

誤って開いた添付ファイルなどから被害が始まった場合、何を止め、何を確かめ、何を戻すかを分けます。一つの役割へ対策を重ねるだけでは、別の段階が抜けることがあります。

| 段階 | 確認した状況 | 対応の目的 |
| --- | --- | --- |
| 侵入を減らす | 更新未適用の端末 | 脆弱性を直し入口を減らす |
| 異常に気付く | 通常と違う時間に大量の変更 | 記録と端末の状態を確認 |
| 被害を抑える | 端末から共有先へ接続 | 手順に従い隔離して連絡 |
| 業務を戻す | 共有記録が利用不能 | 安全性と復元点を確認し復旧 |

感染が疑われる端末を通常運用へ戻すと、復元した共有先も再び壊す可能性があります。復元データがあっても端末の安全確認は必要です。調査用のログや状態を保ちながら、対応手順と担当者の指示に従います。

停止から再開まで40分、復元データが停止10分前なら、再開の時間は40分、失われ得る更新の幅は10分です。前者をRTO、後者をRPOの目標と比較します。

**復元案を選ぶ。** A案は20分で再開し30分前のデータを復元、B案は50分で再開し5分前のデータを復元します。RTO60分、RPO10分以内の両条件を満たすのはどちらでしょうか。

<details><summary>解答と二つの時点を読む</summary>
<p>B案です。再開50分は60分以内、失われ得る更新5分は10分以内です。A案は再開が速くてもRPOを満たしません。二つの時間を一つの速さにまとめず判定します。</p>
</details>

## 確認したい性質に対策を結び付ける

認証は利用者が誰かを確認し、認可はその利用者にどの操作を許すかを決めます。例えば多要素認証に成功した担当者でも、全件の削除を許す必要はありません。利用状況を見て、読み取りと書き込みの範囲をそれぞれ設定します。

復旧計画の目標には、どの時点までのデータを戻す必要があるかを示すRPOと、何時間以内にサービスを戻したいかを示すRTOがあります。前日の夜の複製から30分で復元できる運用で、その日の昼に障害が起こると、復旧時間は短くても昼までに記録したデータを失う可能性があります。「損失を1時間以内」「復旧を4時間以内」と定めたら、複製の間隔と復旧にかかる時間を別々に試験します。

<span id="textbook-security-controls"></span>

## 予防、検知、復旧を、守りたい業務に割り当てる

小売店では、売上を閲覧する係と返金を確定する係が違います。利用できる時間も確保したいので、権限だけでなく異常に気付く仕組みと復元方法をそろえます。

<figure id="ip-security-controls-figure-2"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="入る前、本人確認・端末の更新。入った後、必要な操作だけを許可。異常時、記録を確認し担当へ連絡。復旧、別の保管先から復元"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">入る前</text><text x="126" y="29" fill="currentColor" font-size="14">本人確認・端末の更新</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">入った後</text><text x="126" y="83" fill="currentColor" font-size="14">必要な操作だけを許可</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">異常時</text><text x="126" y="137" fill="currentColor" font-size="14">記録を確認し担当へ連絡</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">復旧</text><text x="126" y="191" fill="currentColor" font-size="14">別の保管先から復元</text></svg><figcaption>一つの対策だけで、全ての事故や被害を止められるとは限りません。</figcaption></figure>

<span id="security-controls-textbook-skill-1"></span>

### 認証と認可を順に考える

ログイン時に誰なのかを確かめるのが認証、本人にどの操作を許すかを決めるのが認可です。売上を見る人がログインできても、返金までできる必要はありません。役割ごとに必要な権限だけを割り当て、異動後は見直します。パスワードと暗証番号はどちらも知識要素です。パスワードと本人が持つ認証器を組み合わせるように、異なる要素を使うことが多要素認証の手掛かりです。

<span id="security-controls-textbook-skill-2"></span>

### 異常に気付き、事実を確認する

いつ誰がどの操作をしたかを記録し、重要な変更や異常を確認します。普段と違う記録を見つけても、直ちに原因を断定せず、権限の変更、業務上の例外、端末の状態などを確認します。見つけた人が連絡する担当と、操作の記録を保全する担当を決めておくと、調査の間に情報が失われにくくなります。

<span id="security-controls-textbook-skill-3"></span>

### 復旧の目標を記録時点と時間に分ける

10:00に障害が起き、9:45時点のデータに戻せたとします。失う可能性がある更新は最大15分分です。9:45の状態を12:00に再開できたなら、復旧まで2時間かかっています。許容するデータ損失の時間幅がRPO、再開までの目標時間がRTOです。バックアップの取得間隔を縮めれば失う更新を減らせますが、復元作業が速くなるとは限りません。

<span id="security-controls-textbook-skill-4"></span>

### 変更できる場所と復元する場所を分ける

保存装置とバックアップの管理先が同じ障害で失われないように保管場所や権限を分けます。バックアップがあることと復元できることは別なので、復元して必要な記録が使えるかを定期的に試します。重要な操作にはログを残し、問題時に内容を変更できる人を限定します。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　14:00に停止、13:50の記録へ戻り、14:40に再開しました。目標はRPO15分、RTO30分です。どちらを満たしますか。

失われうる記録は10分なのでRPOは満たします。復旧まで40分なのでRTOは超えています。

</details>

**復習の目安**　認証、認可、監視、復元を目的に割り当て、復旧記録からRTOとRPOを区別できます。

<span id="textbook-controls-layered"></span>

### 店舗の端末紛失と通信障害に、違う層の備えを選ぶ

店舗が貸し出す端末に顧客情報が入っています。返却が遅れたとき、研修だけでは端末内の情報を保護できず、暗号化だけでは報告が早くなるとは限りません。担当者に紛失時の連絡手順を教えるのは人的対策、持ち出した端末の保存データを暗号化し、必要に応じて管理端末から設定を管理するのは技術的対策です。保管庫を施錠し、受渡しを記録するのは物理的な管理と運用の組合せです。

技術的対策も対象で選びます。通信経路の許可を制御するファイアウォール、Webへの要求を検査するWAF、端末上の動きの監視や対応を支えるEDR、複数の機器の記録を集めて関連を調べるSIEMは、見る場所が違います。例えば複数店舗から同時に普段と異なる重要操作が記録された場合は、個々の記録をまとめて照合し、担当者が状況を判断します。装置を置いたことだけで事故対応が完了するわけではありません。

IoTの冷蔵庫では、ネットワークの停止中でも現場で異常を知らせる方法を用意します。導入前に更新が提供される期間と廃止時の手順を調べ、利用中は必要な機能と通信だけを有効にして、廃止時は保存設定や登録を整理します。装置をネットワークから外しても保管されていた設定が自動で消えるとは限りません。

<details><summary>別条件で練習する</summary>

**課題**　工場の測定装置はクラウドで温度を表示します。回線断の間にも危険温度を知らせたいとき、どこに判断を残しますか。

**解答**　現場装置または同じ現場にある制御側に、測定値から通知する判断を残します。クラウドの画面だけでは、回線が使えない間に通知が届きません。

</details>

<section class="guided-lesson" id="guided-ip-security-controls" aria-labelledby="ip-security-controls-guided-title">
<h3 id="ip-security-controls-guided-title">途中で確認　復元した記録の時点</h3>
<p id="ip-security-controls-guided-prompt">15:00にサービスが停止して15:40に再開しました。復元できたデータは14:50の状態です。停止前の更新が失われうる長さを、分の数字で答えてください。</p>
<form data-guided-practice data-expected="10" data-guided-hint="再開時刻ではなく、停止時刻と復元できたデータの時点を比べます。" aria-labelledby="ip-security-controls-guided-title" aria-describedby="ip-security-controls-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label for="ip-security-controls-guided-answer">答え（数字）</label>
<input type="text" inputmode="numeric" id="ip-security-controls-guided-answer" autocomplete="off">
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>15:00と14:50の差は10分です。この10分を復旧時点の目標と照らします。再開にかかった40分は、復旧時間の目標を確認するための値です。</p>
</details>
</section>
