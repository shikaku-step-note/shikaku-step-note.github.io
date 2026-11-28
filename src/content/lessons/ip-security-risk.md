---
{
  "stableId": "ip-security-risk",
  "qualification": "it-passport",
  "title": "情報セキュリティとリスク管理",
  "description": "機密性・完全性・可用性を説明する。リスク対応と事故対応を考える。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 68,
  "minutes": 73,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 23,
  "syllabus": [
    61,
    62
  ],
  "objectives": [
    "機密性・完全性・可用性を説明する",
    "リスク対応と事故対応を考える"
  ],
  "prerequisite": "特別なセキュリティ経験は不要です。守る情報と業務の目的から考えます。",
  "keywords": [
    "機密性",
    "完全性",
    "可用性",
    "脆弱性"
  ],
  "glossary": [
    {
      "term": "機密性",
      "definition": "情報へアクセスできる者を認められた範囲に制限する性質。"
    },
    {
      "term": "完全性",
      "definition": "情報の正確さや、許可なく改ざんされていないことを保つ性質。"
    },
    {
      "term": "可用性",
      "definition": "必要なときに情報やサービスを利用できる性質。"
    },
    {
      "term": "脆弱性",
      "definition": "脅威によって悪用され得るシステムや運用などの弱点。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "confidentiality",
      "term": "機密性"
    },
    {
      "id": "integrity",
      "term": "完全性"
    },
    {
      "id": "availability",
      "term": "可用性"
    },
    {
      "id": "vulnerability",
      "term": "脆弱性"
    },
    {
      "id": "isms",
      "term": "ISMS",
      "definition": "情報セキュリティマネジメントシステムです。組織が情報のリスクを管理し、対策が機能しているかを点検して改善する仕組みです。"
    },
    {
      "id": "csirt",
      "term": "CSIRT",
      "definition": "情報セキュリティの事故に備え、起きたときの情報収集や対応を調整する組織内外のチームです。"
    }
  ]
}
---

## 守る対象と性質

情報セキュリティでは、必要な情報を認められた人が正しく使い続けられる状態を守ります。認められた者だけが使える性質が<a class="lesson-term" data-lesson-term href="#lesson-term-confidentiality">機密性</a>、正確で不正な変更などを受けていない性質が<a class="lesson-term" data-lesson-term href="#lesson-term-integrity">完全性</a>、必要なときに使える性質が<a class="lesson-term" data-lesson-term href="#lesson-term-availability">可用性</a>です。

顧客名簿の漏えいは機密性、注文数の無断変更は完全性、システム停止は可用性に関わります。同じ事故が複数へ影響する場合もあるため、情報と業務、その業務ができなくなる原因を先に洗い出します。誰が操作したか追えることなども、業務に応じた確認の観点になります。

## 脅威と脆弱性を分ける

情報資産を洗い出し、脅威、<a class="lesson-term" data-lesson-term href="#lesson-term-vulnerability">脆弱性</a>、影響、発生可能性を考えます。脅威は攻撃や災害等の危険要因、脆弱性は悪用され得る弱点です。リスク対応には回避、低減、移転・共有、受容などがあります。保険や委託でリスクの一部を移しても、自組織の責任や全ての損失が消えるとは限りません。

## 組織で継続して管理する

情報セキュリティポリシーは基本方針、対策基準、実施手順等を整理します。<a class="lesson-term" data-lesson-term href="#lesson-term-isms">ISMS</a>は組織として管理と改善を続ける仕組みです。資産管理、教育、委託先管理、点検、是正を組み合わせます。シャドーITは組織の管理外で使われるITを指し、便利さだけで無断利用を正当化しません。<a class="lesson-term" data-lesson-term href="#lesson-term-csirt">CSIRT</a>はインシデント対応を調整する体制等です。

## 例：誤送信に気付いたら

自己判断で証拠を消すのではなく、決められた窓口へ速やかに報告し、拡大防止、影響調査、必要な連絡、復旧、再発防止を進めます。法令上の報告や本人通知が必要かは事実と適用条件を確認します。人の注意力だけに頼らず、宛先確認、権限制限、教育などを組み合わせます。


<span id="ip-security-risk-upgrade-teaching"></span>

## 脅威の名称からではなく、業務への影響から対策を選ぶ

リスクを検討するときは、まず何のためにどの情報を使うかを明らかにします。資産は情報そのものだけでなく、それを処理する端末、ネットワーク、担当者の仕事などにも関わります。対象を決めずに製品の名前だけを選んでも、実際の業務のどの問題が小さくなるかを説明できません。

基本例は、予約情報を一台だけへ保存する運用です。端末の故障が脅威、別の場所に複製がないことが弱点、故障で予約の確認が止まることが影響です。複製を別の保管先へ置き、復元を試す対策なら、故障そのものをなくさなくても影響を減らせます。ただし一日前の複製しかなければ、その後の更新が失われる可能性が残ります。

条件を変えて、連絡先の収集自体をやめられる業務なら、その連絡先を保管するリスクを避けられます。一方、必要な連絡先を保管し続けるなら、必要最小限の収集、権限の制限、廃棄などを組み合わせます。保険で金銭的損失の一部を分担しても、事故を説明する役割や業務を立て直す作業が自動でなくなるわけではありません。

応用では、対策後のリスクを誰がどの条件で認めるかを記録します。リスクを受容することは、気付かず放置することとは異なります。対象と影響を認識し、判断する権限を持つ人が、監視や見直しの条件を定めます。高い機密性が必要な情報と、数分の停止も避けたい業務では、同じ対策費でも優先する内容が変わります。

<figure id="ip-security-risk-asset-boundary" data-ip-visual-type="spatial"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="端末、情報、利用経路の境界を分けます。何を守るかを決めてから、漏えい・改変・停止の影響を検討します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="25" y="30" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="32" y="36" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M17 91h106l-9 9H26z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="235" y="35" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="54" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="67" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="86" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><rect x="235" y="99" width="78" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="243" y="118" font-size="14" text-anchor="start" fill="currentColor">●  ●</text><path d="M166 17v189" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="75" y="163" font-size="20" text-anchor="middle" fill="currentColor">貸出端末</text><text x="273" y="163" font-size="20" text-anchor="middle" fill="currentColor">顧客情報</text><text x="180" y="225" font-size="19" text-anchor="middle" fill="currentColor">誰が、どこから、何を使うか</text><path d="M116 74L233 74l-7 -5m7 5l-7 5" fill="none" stroke="var(--teal)" stroke-width="2"/></svg><figcaption>端末、情報、利用経路の境界を分けます。何を守るかを決めてから、漏えい・改変・停止の影響を検討します。</figcaption></figure>

<section class="ip-visual-lab" data-ip-lab id="ip-security-risk-visual-lab"><h3>事故記録から、損なわれた性質を区別する</h3><p>何が起きたかという証拠と、まだ確認していない影響を分けて読んでください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-security-risk-case-0"><input id="ip-security-risk-case-0" type="radio" name="ip-security-risk-case" value="0" data-ip-lab-choice checked>情報が外へ見えた</label><label for="ip-security-risk-case-1"><input id="ip-security-risk-case-1" type="radio" name="ip-security-risk-case" value="1" data-ip-lab-choice>値が勝手に変わった</label><label for="ip-security-risk-case-2"><input id="ip-security-risk-case-2" type="radio" name="ip-security-risk-case" value="2" data-ip-lab-choice>営業中に取り出せない</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="許可しない相手へ情報を見せた点が機密性の問題です。一つの性質に関する証拠から、他の性質まで必ず損なわれたとは決めません。"><figure id="ip-security-risk-cia-0" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-security-risk-cia-0-caption"><table><caption id="ip-security-risk-cia-0-caption">事故記録：予約一覧の誤公開</caption><thead><tr><th scope="col">観察した事実</th><th scope="col">影響</th></tr></thead><tbody><tr><td>許可していない人が連絡先を閲覧</td><td>機密性</td></tr><tr><td>データの値と利用時間は正常</td><td>完全性・可用性の被害はこの記録だけでは未確認</td></tr></tbody></table></div><figcaption>閲覧先の制限が破られた事故です。</figcaption></figure><p>許可しない相手へ情報を見せた点が機密性の問題です。一つの性質に関する証拠から、他の性質まで必ず損なわれたとは決めません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="改変の事実は完全性に関わります。変更記録や権限の点検を行い、元へ戻す根拠も保全します。" hidden><figure id="ip-security-risk-cia-1" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-security-risk-cia-1-caption"><table><caption id="ip-security-risk-cia-1-caption">事故記録：予約日の無断変更</caption><thead><tr><th scope="col">観察した事実</th><th scope="col">影響</th></tr></thead><tbody><tr><td>予約日が許可なく変更</td><td>完全性</td></tr><tr><td>誰が閲覧したかは未調査</td><td>機密性は別途確認</td></tr></tbody></table></div><figcaption>値の正しさが保てなくなった事故です。</figcaption></figure><p>改変の事実は完全性に関わります。変更記録や権限の点検を行い、元へ戻す根拠も保全します。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="保存された値が正しくても、必要なとき使えなければ可用性の問題です。停止の原因、代替手順、復旧を分けて考えます。" hidden><figure id="ip-security-risk-cia-2" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-security-risk-cia-2-caption"><table><caption id="ip-security-risk-cia-2-caption">事故記録：予約情報の利用停止</caption><thead><tr><th scope="col">観察した事実</th><th scope="col">影響</th></tr></thead><tbody><tr><td>必要な時に一覧が開かない</td><td>可用性</td></tr><tr><td>保存値が消えたとは限らない</td><td>原因を分けて調査</td></tr></tbody></table></div><figcaption>必要な時に使えないことを確認した記録です。</figcaption></figure><p>保存された値が正しくても、必要なとき使えなければ可用性の問題です。停止の原因、代替手順、復旧を分けて考えます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>情報が外へ見えた</dt><dd>許可しない相手へ情報を見せた点が機密性の問題です。一つの性質に関する証拠から、他の性質まで必ず損なわれたとは決めません。</dd><dt>値が勝手に変わった</dt><dd>改変の事実は完全性に関わります。変更記録や権限の点検を行い、元へ戻す根拠も保全します。</dd><dt>営業中に取り出せない</dt><dd>保存された値が正しくても、必要なとき使えなければ可用性の問題です。停止の原因、代替手順、復旧を分けて考えます。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<figure id="ip-security-risk-risk-register" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-security-risk-risk-register-caption"><table><caption id="ip-security-risk-risk-register-caption">学習用リスク台帳の一行</caption><thead><tr><th scope="col">項目</th><th scope="col">記録した内容</th></tr></thead><tbody><tr><td>資産と目的</td><td>日々の予約情報を営業中に参照する</td></tr><tr><td>脅威と弱点</td><td>端末故障、複製が同じ端末だけ</td></tr><tr><td>対策と残る影響</td><td>別保管と復元試験。当日更新の損失は残る</td></tr><tr><td>責任者と見直し</td><td>運用責任者。構成変更時と訓練後に点検</td></tr></tbody></table></div><figcaption>脅威の名前だけで台帳を埋めず、業務の影響と対策後に残るものまで結び付けます。</figcaption></figure>


<span id="ip-security-risk-other-properties"></span>

## 本人や操作の確かさも、守る性質に含めて考える

機密性・完全性・可用性に加え、業務によっては真正性、責任追跡性、否認防止、信頼性などの性質も確認します。真正性は、利用者や情報の出所などが、本当に主張されているとおりかという観点です。取引先を名乗る変更依頼なら、その相手が正規の担当者かを既知の連絡先などで確かめます。名前が同じという外見だけでは十分ではありません。

責任追跡性は、どの行為を誰が行ったかを追えることに関わります。複数人で同じアカウントを共有すると、記録に一つの名前が残っても個人へ結び付けにくくなります。個別の識別と操作記録、記録を適切に保管する運用を組み合わせます。ログの存在だけで、記録が正しく改変されていないことまで自動で証明されるわけではありません。

否認防止は、後から自分の行為ではないと否定されることに備える観点です。電子署名などは証拠となる情報を確かめるために用いますが、鍵の管理や対象の確認などの前提があります。信頼性は、意図した動作や結果を一貫して得られるかという観点です。こうした性質を一つの製品名へまとめず、守る業務と必要な証拠へ対応させます。

**適用例**　予約の変更履歴に担当者ごとの識別情報を残す案は、誰が操作したかを追う助けになります。一方、変更後の予約情報を必要なとき開けるようにする案は可用性に関わります。同じ記録を扱っていても、確認したい性質が違うため、対策と点検方法を分けて説明します。

## まとめ

情報資産、弱点、危険要因、影響、対策をつなげます。事故時は隠さず、組織の手順で対応しましょう。

## 資産、困ること、対策をつなげる

予約情報に、見られては困る連絡先、間違うと困る日時、止まると困る受付機能があるとします。連絡先の漏えいは機密性、日時の無断変更は完全性、受付停止は可用性の問題です。どの性質を守りたいかを先に決めると、対策を選びやすくなります。例えば復元用コピーだけでは、既に漏えいした情報を取り消せません。

資産への脅威と、被害が起きやすくなる弱点を区別します。停電に弱い設備では、停電が脅威、代替電源や切替手順の不足が弱点です。影響と起こりやすさを評価し、重要なものから回避、低減、移転、受容を検討します。移転しても利用者への影響が消えるわけではありません。対策後に残るリスクを記録し、条件が変われば見直します。

復旧目標時間（RTO）と、どの時点までのデータを取り戻すかの目標（RPO）は別です。障害から2時間以内に受付を再開できても、記録が前日までしか戻らない場合があります。復元試験では、時間と戻せるデータの両方を確認します。

<details><summary>サービスが使えるなら、情報の安全も保たれている？</summary><p>閲覧できても内容が改変されたり、非公開情報が漏れたりする可能性はあります。三つの性質を別に確認します。</p></details>

## 資産への影響から優先順位を付ける

申込サービスが保管する連絡先、申込内容、運用画面を洗い出します。連絡先が第三者に見られるのは機密性、申込内容が意図せず変更されるのは完全性、締切までに申込できないのは可用性の問題です。資産を単に「サーバ一式」と記録すると、どの業務上の影響を減らしたいのか分かりにくくなります。例えば締切時刻の停止は、深夜の保守停止と同じ1時間でも影響が違います。

<figure id="ip-security-risk-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="資産：申込記録と受付サービス、脅威・弱点：何が起こり得るか、評価：起こりやすさと影響、対応後：残るリスクを再評価"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">資産：申込記録と受付サービス</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">脅威・弱点：何が起こり得るか</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">評価：起こりやすさと影響</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">対応後：残るリスクを再評価</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>対策を入れた後も、残った影響と起こりやすさを評価します。</figcaption></figure>

<span id="ip-security-risk-source-reasoning"></span>

## 漏えい、改変、停止を、業務への影響で分ける

対策は困る出来事と結び付けて選びます。暗号化を強くしても、必要な記録の復元や、不要な権限による変更まで自動的に防ぐことはできません。受注台帳で起きる出来事を整理します。

| 出来事 | 業務への影響 | 主に失われる性質 | 確認する対策 |
| --- | --- | --- | --- |
| 関係のない部署へ公開 | 顧客情報を見られる | 機密性 | 公開先と閲覧権限 |
| 注文数を無断で上書き | 誤った個数を発送 | 完全性 | 更新権限、変更履歴との照合 |
| 台帳が壊れ一日開けない | 発送の確認が止まる | 可用性 | 復元用保存と再開手順 |

一つの事故が複数の性質へ影響することもあります。暗号化によって記録を使えなくする攻撃は可用性を損ない、内容も窃取されれば機密性も損ないます。この分類は必要な対策を取りこぼさず考えるために使います。

実施後は、誰がどの記録で効果を確認するかを決めます。権限を申請制にしたなら、申請済みかに加え、職務変更後も残っていないかを点検します。対策後の影響を受け入れる判断は業務の責任者に戻します。

**別の事故を考える。** 台帳は開けますが配送先が無断変更されていました。失われた性質と確認する証拠を答えてください。

<details><summary>解答と影響の根拠を読む</summary>
<p>主に完全性が損なわれています。元の注文書、変更履歴、操作アカウントと時刻を照合します。開けたことは内容が正しいことの証拠にはなりません。</p>
</details>

## 対応を選び、残るリスクを引き受ける人を決める

期限間際の停止に備え、復旧手順の整備で影響を小さくするのは低減です。不要な外部受付自体を取りやめれば回避、保険で一部の損失を補償対象にするのは移転・共有に当たります。ただし、保険をかけても利用者が申込できない時間は消えません。十分小さいと判断した残留リスクを責任者が承認するのが保有です。誰がどの判断を承認するか、次にいつ見直すかを残します。

情報セキュリティ方針を作った後は、現場の手順に落とし、実施記録から効果を確かめ、条件が変われば修正します。たとえば退職者のアカウントは、人事の通知から無効化までの経過時間と漏れを確認します。情報セキュリティマネジメントは対策製品を選ぶだけで完了せず、継続して管理します。

<span id="textbook-security-risk"></span>

## 失うと困るものを決め、対策後に何が残るかを考える

商店が予約表、売上集計、公開チラシを管理しています。公開前の予約表が他人に見えると困ります。公開チラシは誰が見てもよいものの、営業日が勝手に書き換わると業務に影響します。情報の価値と起きる被害を具体的に記録します。

<figure id="ip-security-risk-figure-2"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="資産、何を誰が使うか。影響、漏えい・改変・停止を想定。対処、回避・低減・共有・受容。残余、責任者が見直しを判断"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">資産</text><text x="126" y="29" fill="currentColor" font-size="14">何を誰が使うか</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">影響</text><text x="126" y="83" fill="currentColor" font-size="14">漏えい・改変・停止を想定</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">対処</text><text x="126" y="137" fill="currentColor" font-size="14">回避・低減・共有・受容</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">残余</text><text x="126" y="191" fill="currentColor" font-size="14">責任者が見直しを判断</text></svg><figcaption>影響を整理し、対策後のリスクも担当者と点検します。</figcaption></figure>

<span id="security-risk-textbook-skill-1"></span>

### CIAを被害の違いから理解する

予約者の連絡先が許可されていない人に見えたなら機密性が損なわれています。営業日が勝手に変われば完全性の問題です。正しい情報が残っていても、営業中に取り出せなければ可用性が損なわれています。一つの事故が複数に影響することもあります。例えば予約情報が失われ、同時に連絡先が漏れた場合は完全性・可用性・機密性のどこにどんな影響があるかを分けて記録します。

<span id="security-risk-textbook-skill-2"></span>

### 脅威、弱点、影響を一文ずつ書く

売上集計の端末が故障することを脅威とします。同じ端末にしか保存していないことが弱点です。故障すると当日の締め処理ができないことが影響です。別の場所へ定期的にバックアップを取り、復元手順を試せば、故障そのものがなくならなくても影響を減らせます。毎日一回のコピーなら、故障した時点までの当日分が残らない可能性があるので、残る影響を明らかにします。

<span id="security-risk-textbook-skill-3"></span>

### リスク対応の種類と限界を判断する

扱わなくてもよい個人情報の収集をやめれば、その保管に伴うリスクを回避できます。アクセス権の見直しは影響や発生可能性を低減します。契約や保険で一部の損失を分担する方法は共有・移転の一例ですが、利用者への説明責任まで自動でなくなるとは限りません。対策後も残るリスクを担当者が受け入れられるか判断し、期限や点検条件を決めます。

<span id="security-risk-textbook-skill-4"></span>

### 管理を見直す条件を決める

対策は一度選んで終わりではありません。業務や利用するデータが変わったとき、事故があったとき、訓練が失敗したときなどに見直します。例えば半年ごとにアカウントの棚卸しをすると決め、異動時に不要な権限が外れているかを記録します。情報セキュリティ管理の計画、実施、点検、改善がつながるようにします。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　住所の収集をやめても、電話番号は予約の確認に使います。どのリスクを回避でき、どれが残りますか。

住所の保管・漏えいに伴うリスクを避けられます。電話番号の漏えいや記録が使えなくなるリスクは残るため、権限管理や復元手順などを点検します。

</details>

**復習の目安**　業務への影響からリスクの優先順位を付け、対策後に残る影響と担当者を説明できます。

<section class="guided-lesson" id="guided-ip-security-risk" aria-labelledby="ip-security-risk-guided-title">
<h3 id="ip-security-risk-guided-title">途中で確認　退職後に残る権限</h3>
<p id="ip-security-risk-guided-prompt">人事台帳には退職済みと記録された人が、業務システムでは利用可能な状態でした。アクセス権を管理するため、どの確認を組み合わせますか。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="利用があったかより、現在も使う必要があるかを確かめます。" aria-labelledby="ip-security-risk-guided-title" aria-describedby="ip-security-risk-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-security-risk-guided-answer" value="choice-1"> 暗号化を有効にして、有効な権限の一覧は確認しない</label>
<label><input type="radio" name="ip-security-risk-guided-answer" value="choice-2"> 監視記録を確認し、アクセスがなかった人には権限を残し続ける</label>
<label><input type="radio" name="ip-security-risk-guided-answer" value="correct"> 在籍・職務の記録を有効な権限の一覧と照合し、不要な権限を取り消す</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>業務上の必要性と実際に残る権限を突き合わせ、不要なら解除します。過去にアクセスしていなくても、有効な権限が残る事実は変わりません。</p>
</details>
</section>
