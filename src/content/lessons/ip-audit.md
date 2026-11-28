---
{
  "stableId": "ip-audit",
  "qualification": "it-passport",
  "title": "システム監査と内部統制",
  "description": "システム監査と内部統制を、申請・承認・操作ログの照合から学びます。職務分離、監査の独立性、規程と実行記録の違い、証拠から言える範囲を練習します。",
  "order": 36,
  "minutes": 90,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 12,
  "syllabus": [
    31,
    32
  ],
  "objectives": [
    "監査の独立性と証拠を説明する",
    "内部統制の目的と限界を理解する"
  ],
  "prerequisite": "直前の「ITサービスと設備・障害対応」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "システム監査",
    "職務分離",
    "内部統制",
    "監査証拠"
  ],
  "glossary": [
    {
      "term": "システム監査",
      "definition": "情報システムのリスクや統制等を独立した立場から証拠に基づき評価する活動。"
    },
    {
      "term": "職務分離",
      "definition": "不正や誤りを抑えるため、重要な権限や作業を複数の担当へ分けること。"
    },
    {
      "term": "内部統制",
      "definition": "組織の目的達成のため、承認や照合などを組み込んだ仕組み。"
    },
    {
      "term": "監査証拠",
      "definition": "監査上の判断の根拠となる文書や記録、観察等の情報。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "systems-audit",
      "term": "システム監査"
    },
    {
      "id": "segregation-of-duties",
      "term": "職務分離"
    },
    {
      "id": "internal-control",
      "term": "内部統制"
    },
    {
      "id": "audit-evidence",
      "term": "監査証拠"
    },
    {
      "id": "it-general-controls",
      "term": "IT全般統制",
      "definition": "システムの開発、変更、運用、アクセス管理など、複数の業務に共通するITの管理の仕組みです。"
    },
    {
      "id": "it-application-controls",
      "term": "IT業務処理統制",
      "definition": "入力の妥当性や処理結果の照合など、個々の業務処理を正しく行うための仕組みです。"
    }
  ]
}
---

## 第三者の視点から確かめる


<a class="lesson-term" data-lesson-term href="#lesson-term-systems-audit">システム監査</a>は、情報システムの管理が組織の目的や定めた基準に合っているかを、独立した立場から確かめる活動です。まず、何を、どの期間について、どの基準で評価するかを決めます。「管理が適切だと思う」という印象を、判断の根拠にできる事実と区別するためです。

根拠になる文書、処理記録、観察の結果などを<a class="lesson-term" data-lesson-term href="#lesson-term-audit-evidence">監査証拠</a>と呼びます。「上司が承認する規程がある」という文書からは、承認を求めるルールの存在を確認できます。そのルールどおりに毎回承認したかは、実際の申請と承認記録を調べる必要があります。証拠が示す対象や時点の範囲を超えて結論を広げないことが重要です。

独立性は、評価する人が対象業務を都合よく評価する関係を避け、客観的な判断を保つために必要です。内部の監査担当者も、指揮命令系統や担当業務との関係を整理して独立性を保ちます。


<span id="ip-audit-upgrade-foundations"></span>

## 証拠が示す対象と時点を、結論の範囲へそろえる

監査では、管理の基準と実際の事実を比べます。基準は「どうあるべきか」、証拠は「実際に何が起きたといえるか」を判断する材料です。この二つが違う役割だと分かると、規程があることを、その規程どおりに動いた証拠へ取り違えずに済みます。

統制の設計を調べるときは、誤りや不正を抑える手順が用意されているかを見ます。統制の運用を調べるときは、その手順が対象期間に実際に実施されたかを見ます。「上司の事前承認が必要」という規程があっても、実行後に承認をもらっていれば、その時刻条件を満たしません。承認の記録と、処理の実行記録を同じ一件へ対応させる必要があります。

### 例題　承認されたことと、承認後に動いたことを分ける

申請R41に対する承認が9時10分、実行が9時20分なら、記録上の順序は事前承認と整合しています。ただし、承認者が権限を持つか、承認した対象が実行したものと同じかも確認します。時刻だけが先なら何でもよい、という条件ではありません。

同じ承認が9時30分なら、実行の後です。規程が事前承認を求めている場合、承認欄が埋まっているだけでは不適合を見落とします。逆に実行ログがない場合は、処理が行われたとも、行われなかったとも、この資料だけでは断定できません。欠落の原因と、他に照合できる証拠を調べ、結論へ付ける制約を示します。

職務分離は、このような誤りや不正を一人で完結しにくくする統制です。申請者が自分で承認し、実行もできる状態なら、承認が独立した確認として働かないおそれがあります。小さな組織で完全な分離が難しい場合でも、責任者による事後照合など、リスクに応じた補う管理を検討します。「必ず事故が起きる」「人数が少ないから管理できない」と二者択一にしません。

監査人は独立した立場で評価し、改善を助言し、対応状況を追います。統制を運用する責任をすべて引き受けると、自分の仕事を自分で評価する関係が生まれます。また、抽出した数件が適合しても、それだけで全期間の全取引を保証できません。対象、期間、抽出方法、証拠の信頼性を踏まえ、言える範囲を限定して報告します。以下の本文では、文書・面談・操作記録を組み合わせる具体例へ進みます。

<figure id="ip-audit-separation-roles" data-ip-visual-type="relationship"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 245" width="480" height="367.5" role="img" aria-label="異なる申請担当、承認上司、運用担当が同じ申請R41を照合する。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">申請・承認・実行を分ける</text><circle cx="53" cy="67" r="17" fill="var(--mint)" stroke="currentColor"/><path d="M31 133V105Q53 85 75 105V133Z" fill="var(--blue)" stroke="currentColor"/><text x="53" y="161" text-anchor="middle" font-size="15">申請担当</text><circle cx="160" cy="67" r="17" fill="var(--mint)" stroke="currentColor"/><path d="M138 133V105Q160 85 182 105V133Z" fill="var(--blue)" stroke="currentColor"/><text x="160" y="161" text-anchor="middle" font-size="15">承認上司</text><circle cx="267" cy="67" r="17" fill="var(--mint)" stroke="currentColor"/><path d="M245 133V105Q267 85 289 105V133Z" fill="var(--blue)" stroke="currentColor"/><text x="267" y="161" text-anchor="middle" font-size="15">運用担当</text><line x1="78" y1="99" x2="132" y2="99" stroke="currentColor" stroke-width="2"/><line x1="188" y1="99" x2="242" y2="99" stroke="currentColor" stroke-width="2"/><text x="105" y="88" text-anchor="middle" font-size="14">照合</text><text x="214" y="88" text-anchor="middle" font-size="14">許可</text><rect x="89" y="185" width="142" height="42" fill="var(--paper)" stroke="currentColor" /><text x="160" y="213" text-anchor="middle" font-size="15">同じ申請 R41</text></g></svg><figcaption>同じ一件について、申請する人、許可する人、実行する人の関係を整理します。図は学習用の役割分担例で、実際にはリスクに応じて権限と補う管理を設計します。</figcaption></figure><figure id="ip-audit-duty-record" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="権限表の抜粋：申請・承認・実行を分離する"><table><caption>権限表の抜粋：申請・承認・実行を分離する</caption><thead><tr><th scope="col">役割</th><th scope="col">申請</th><th scope="col">承認</th><th scope="col">実行</th></tr></thead><tbody><tr><th scope="row">申請担当</th><td>可</td><td>不可</td><td>不可</td></tr><tr><th scope="row">承認上司</th><td>確認</td><td>可</td><td>不可</td></tr><tr><th scope="row">運用担当</th><td>参照</td><td>不可</td><td>承認済みだけ可</td></tr><tr><th scope="row">監査担当</th><td>証拠を閲覧</td><td>代行しない</td><td>代行しない</td></tr></tbody></table></div><figcaption>権限表の抜粋：申請・承認・実行を分離する</figcaption></figure><figure id="ip-audit-approved-document" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 258" width="480" height="387" role="img" aria-label="承認票：照合の単位。申請番号　R41。対象　　　会員台帳。承認者　　上司T。承認時刻　9:10" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V233H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">承認票：照合の単位</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">申請番号　R41</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">対象　　　会員台帳</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">承認者　　上司T</text><line x1="40" y1="190" x2="280" y2="190" stroke="currentColor" opacity=".4"/><text x="40" y="218" text-anchor="start" font-size="15">承認時刻　9:10</text></g></svg><figcaption>実行ログと同じ申請番号・対象を照合します。誰かが別件を承認した記録を、R41の事前承認の証拠として流用しません。</figcaption></figure>

<section class="ip-visual-lab" id="ip-audit-visual-lab" data-ip-lab aria-labelledby="ip-audit-visual-title"><h3 id="ip-audit-visual-title">承認欄の有無から、同じ一件の前後関係へ進む</h3><p>規程では権限のある上司の事前承認後に実行します。ここでは同じ申請R41の記録を変え、分かることと、まだ分からないことを分けます。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label><input type="radio" name="ip-audit-case" data-ip-lab-choice value="0" checked> 承認後に実行</label><label><input type="radio" name="ip-audit-case" data-ip-lab-choice value="1"> 実行後に承認</label><label><input type="radio" name="ip-audit-case" data-ip-lab-choice value="2"> 実行記録が欠ける</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="同じ申請番号について、記録上は承認が実行より前です。この一件の時刻条件を支持しますが、全件や承認者の権限まで証明したわけではありません。"><figure id="ip-audit-case-0" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="申請R41の照合記録。R41申請　9:00。承認　　 9:10。実行　　 9:20" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">申請R41の照合記録</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">R41申請　9:00</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">承認　　 9:10</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">実行　　 9:20</text></g></svg><figcaption>事前承認が記録される</figcaption></figure><p>同じ申請番号について、記録上は承認が実行より前です。この一件の時刻条件を支持しますが、全件や承認者の権限まで証明したわけではありません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="規程が事前承認を求めるなら、この一件は時刻の順序が不適合です。承認欄が埋まっているだけでは十分ではありません。" hidden><figure id="ip-audit-case-1" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="申請R41の照合記録。R41申請　9:00。承認　　 9:30。実行　　 9:20" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">申請R41の照合記録</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">R41申請　9:00</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">承認　　 9:30</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">実行　　 9:20</text></g></svg><figcaption>承認が実行の後</figcaption></figure><p>規程が事前承認を求めるなら、この一件は時刻の順序が不適合です。承認欄が埋まっているだけでは十分ではありません。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="実行の事実や時点がこの資料から分かりません。「不正実行があった」とも「全件適合」とも断定せず、追加証拠と記録の管理状況を調べます。" hidden><figure id="ip-audit-case-2" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="申請R41の照合記録。R41申請　9:00。承認　　 9:10。実行　　 記録が見つからない" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">申請R41の照合記録</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">R41申請　9:00</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">承認　　 9:10</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">実行　　 記録が見つからない</text></g></svg><figcaption>実行ログが欠ける</figcaption></figure><p>実行の事実や時点がこの資料から分かりません。「不正実行があった」とも「全件適合」とも断定せず、追加証拠と記録の管理状況を調べます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>承認後に実行</dt><dd>同じ申請番号について、記録上は承認が実行より前です。この一件の時刻条件を支持しますが、全件や承認者の権限まで証明したわけではありません。</dd><dt>実行後に承認</dt><dd>規程が事前承認を求めるなら、この一件は時刻の順序が不適合です。承認欄が埋まっているだけでは十分ではありません。</dd><dt>実行記録が欠ける</dt><dd>実行の事実や時点がこの資料から分かりません。「不正実行があった」とも「全件適合」とも断定せず、追加証拠と記録の管理状況を調べます。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## 指摘から改善まで

監査では基準と事実の差を明確にします。伝聞だけで断定せず、証拠の信頼性と範囲を確認します。改善の実施責任は被監査側の管理者等にあり、監査人がすべての運用を代行するわけではありません。報告後は指摘への対応状況をフォローアップします。

## 内部統制は組織の仕組み

<a class="lesson-term" data-lesson-term href="#lesson-term-internal-control">内部統制</a>は業務の有効性・効率性、報告の信頼性、法令等の遵守、資産の保全などの目的に向けた組織的な仕組みです。承認、照合、記録、<a class="lesson-term" data-lesson-term href="#lesson-term-segregation-of-duties">職務分離</a>、アクセス制限等が含まれます。<a class="lesson-term" data-lesson-term href="#lesson-term-it-general-controls">IT全般統制</a>は開発・変更・運用・アクセス等の基盤、<a class="lesson-term" data-lesson-term href="#lesson-term-it-application-controls">IT業務処理統制</a>は入力・処理・出力等の個別業務に着目します。

## 例：支払処理の職務分離

取引先口座の変更、支払承認、送金実行を同じ人が無制限に行うと、不正を見つけにくくなります。別担当の承認と変更記録の照合で牽制します。ただし共謀や経営者による無視、判断ミスなどにより統制が機能しない場合もあり、絶対的な保証ではありません。

<span id="depth-audit-roles"></span>
## 統制を動かす人と、独立して確かめる人

卸売会社で仕入先の振込先を変更するとき、担当者が入力し、別の担当者が申請書と照合して承認するルールを設けます。自分で入力して自分で承認できると、誤入力や不正を見逃しやすくなるためです。このように、組織が自ら業務に組み込む仕組みが内部統制です。運用チームが毎月、承認のない変更を見つけて対処する活動は日常のモニタリングです。システム監査では、対象から独立した立場の監査人が、統制がリスクに見合っていて実際に機能するかを客観的に検証・評価します。社内の監査人であっても、対象業務の運用や承認に責任を負っていないなど、独立性を確保して実施できます。

ITガバナンスでは、取締役会などが関係者の要請を踏まえ、ITで何を達成しどのリスクを許容するか、方針と方向性を示します。ITマネジメントでは、責任者がその方針に従い、運用の仕組みを設け、結果を経営側に報告します。例えば、経営側が「振込先の無承認変更を防ぐ」という方針を定め、管理側が権限の分離と月次の点検を実装します。監査人が権限設定を代わりに運用すると、その後で自分の活動を評価することになり、独立性に影響します。

金融庁の財務報告に係る基準では、内部統制の目的として業務の有効性・効率性、報告の信頼性、法令等の遵守、資産の保全を扱います。統制環境、リスクの評価と対応、統制活動、情報と伝達、モニタリング、ITへの対応は目的を支える要素です。ITへの対応には、ITを使って業務の統制を支えることと、IT自体を適切に管理することの両面があります。既存システムで必要な統制を実現できるなら、新システムの購入を指す言葉ではありません。

<span id="depth-audit-evidence"></span>
## 記録を組み合わせて、何が言えるかを判断する

<figure id="ip-audit-audit-records"><svg viewBox="0 0 340 179" width="340" height="179" style="display:block;max-width:100%;height:auto" role="img" aria-label="監査で変更票、システム履歴、権限設定を照合し、申請から承認と反映までの関係を確認する"><g fill="currentColor" fill-opacity=".08" stroke="currentColor"><rect x="9" y="10" width="99" height="52" rx="6"/><rect x="120" y="10" width="99" height="52" rx="6"/><rect x="231" y="10" width="99" height="52" rx="6"/><rect x="62" y="104" width="215" height="60" rx="6"/></g><g text-anchor="middle" fill="currentColor" font-size="14"><text x="58" y="41">変更票</text><text x="169" y="41">操作履歴</text><text x="280" y="41">権限設定</text><text x="170" y="129">変更番号・担当・時刻を照合</text><text x="170" y="150">承認が反映より前かを見る</text></g><path d="M59 62v21h111v20m-5-6 5 6 5-6m-5-35v21m110-21v21H170" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>変更票だけで実際の操作は分かりません。操作履歴と権限情報を照合し、手順が運用されたかを確かめます。</figcaption></figure>

監査計画では「重要な支払先の無承認変更がないか」など、影響の大きいリスクから対象、期間、評価基準と調査方法を定めます。予備調査では業務の流れや利用システムを確認します。本調査では操作履歴、申請票、権限一覧などから証拠を集め、説明と事実が一致するかを評価します。閲覧した範囲と判断の根拠は監査調書に記録します。監査報告では発見事項と影響を伝え、改善を提案し、フォローアップでは改善が運用された証拠を確かめます。

例えば変更票の承認時刻が14:05、反映の履歴が13:50なら、承認を記録したことは確認できても、事前承認は確認できません。二つのシステムの時刻が同じ基準か確認した上で、この変更の経緯を調べます。担当者が「いつも事前承認する」と話しただけでは、具体的な時刻の食い違いは解消しません。逆に、一つの例外があっただけで全件が違反だと結論することもできません。影響範囲の見積りには母集団を定め、追加確認をします。変更票から履歴へたどるだけでは、申請票がない変更を見逃すため、履歴から申請票に戻る方向でも照合します。

証拠の取り方には、関係者への質問、業務の観察、文書や記録の閲覧、監査人による再実施などがあります。例えば経理チームの月次突合が機能するかを確かめるときは、手順の説明を聞き、選んだ月の照合結果を閲覧し、元の明細と突合を再実施します。質問は流れを把握するのに役立ちます。記録の突合は実際に行われたことを確かめます。監査対象に合わせて組み合わせます。

<span id="depth-audit-assurance"></span>
## 監査で示せる結論と、改善を助言する範囲

システム監査基準は、監査人の独立性、監査計画、証拠の入手、報告など、システム監査を行うときのよりどころです。保証を行う場面では、決めた評価基準に照らし、得た証拠から、どの期間・対象について何が言えるかを伝えます。助言では、その検証を踏まえて、どのようにリスクを下げられるかを提案します。どちらの場合も、改善を実施する責任は業務を運営する側にあります。

例えば「調べた月の支払先変更20件のうち、2件で承認が反映より後だった」と確認したとします。事前承認を求める基準に対して例外があったという評価を、確認した範囲を添えて報告できます。「全期間の全件で問題が起きた」までは言えません。変更を反映する前に、承認記録を機械的に照合する仕組みの検討は改善の助言です。誤送金が続くと直接の損失だけでなく、取引先が支払管理を信用しなくなるレピュテーションリスクも生じます。この影響も考慮し、誰がいつまでに改善し、どの記録で効果を確認するかを決めます。

参考：[IPA システム監査基準等の改訂への対応](https://www.ipa.go.jp/shiken/syllabus/henkou/2023/20230710.html)

<span id="worked-management-transfer"></span>

## 規程と操作ログを、同じ申請番号でつなぐ

振込先の変更には別担当者の承認が必要で、承認後にシステムへ反映するという規程があります。三件の変更について、申請番号を使って記録を照合します。時刻は同じ日・同じ基準で記録され、各担当者は個人IDを使っているものとします。

| 申請番号 | 入力担当 | 承認担当と時刻 | 変更反映の時刻 |
| --- | --- | --- | --- |
| R1 | P | Q・10:05 | 10:07 |
| R2 | P | P・10:10 | 10:12 |
| R3 | Q | P・10:20 | 10:18 |

R1は、記録した一件について入力者と承認者が分かれ、承認後に反映されています。R2は同じ担当者が入力と承認をしているので、職務分離の条件と一致しません。R3では別担当者が承認していますが、反映が承認より先です。担当者の違いだけを確認しても、反映順の例外を見落とします。

ただし、この三件から一年間の全変更が適切だったとは結論できません。監査では、抽出した期間や選び方、対象全体の件数、ログの改変防止や欠落の有無を確認し、判断できる範囲を明らかにします。例外の是正を実施するのは対象業務の管理者などで、監査人は証拠と基準に基づく指摘、助言、対応状況の確認を行います。

### 承認者の欄が埋まっていても足りない証拠

R2の承認担当欄がPからQに変わりましたが、二つのIDを同じ人が使っていたことが分かりました。承認者が別のIDになったので職務分離できたと判断してよいでしょうか。

<details>
<summary>証拠の意味を確認する</summary>
<p>IDの違いだけでは、人の役割が分離していると確認できません。IDの付与先、利用状況、権限と認証の記録を照合し、実際に別の担当者が承認していたかを調べます。規程だけでなく、業務の実態と記録の信頼性も確認する必要があります。</p>
</details>

<span id="depth-audit-practice"></span>
### 自分で解く：例外が見つかった後に何をするか

社内システムでは、異動当日までに旧所属の権限を外す手順があります。人事の異動一覧では3人が異動し、権限一覧にはそのうち1人の旧権限が残っています。監査人が確認する証拠、報告で説明すること、改善後に確認することを順に考えてください。

<details><summary>解答と考え方</summary><p>人事記録と権限一覧を担当者IDで対応付け、異動日と権限変更時刻の履歴を確認します。残存が確認できたら、基準、確認した期間と範囲、実際の状態、旧所属の情報にアクセスできるなどの影響を報告します。運用部門が異動一覧と権限一覧の定期照合を導入したら、フォローアップで実際の照合記録と、その後の異動者の削除結果を調べます。監査人自身が権限変更の担当者になると、対象の運用からの独立性を損ないます。</p></details>

出典：[IPA ITパスポート試験シラバス Ver.6.5、項目31–32（pp.33–34）](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf#page=37)・[金融庁 財務報告に係る内部統制の評価及び監査の基準](https://www.fsa.go.jp/singi/singi_kigyou/kijun/20230407_naibutousei_kansa.pdf)


## 統制は設計と運用の両方を見る

購入申請と支払を一人で完了できる組織では、誤りや不正を別の人が止めにくくなります。申請、承認、支払を分け、権限と記録を整えるのは統制の設計です。規程に「承認者が確認」と書かれていても、実際に確認されたかは、承認者、日時、金額、支払記録を照合して調べます。

監査は、対象と基準を定め、必要な証拠を集め、発見事項と改善提案を伝える活動です。点検の記録が見つからない場合は、「未実施だった」と直ちに断定せず、記録の欠落か実施の欠落かを追加の証拠で見ます。監査担当者が自分の設計を単独で評価すれば、評価の独立性に懸念が生じます。助言をしても改善を実施する責任は監査を受ける側にあります。

統制には誤りを起こしにくくするものと、起きた誤りを見つけるものがあります。システムが承認なしの支払を拒むなら予防、月末に例外支払を抽出して見直すなら発見です。両方を組み合わせると、設定や運用の漏れも見つけられます。

<details><summary>手順書があるだけで、運用も確認済み？</summary><p>手順書は設計の証拠です。運用は実際の承認や点検の記録を別に確認します。</p></details>

<span id="textbook-audit"></span>

## 教科書演習：規程・記録・面談から監査の結論を組み立てる

施設が備品の発注先を変更するとき、登録担当者と承認担当者を分ける手順があります。実際にこの統制が働いているか、取締役会から検証を依頼されました。監査の目的は、情報システムに関わるリスクへの対応を独立した立場で確認し、事実に基づく保証や改善の助言を示すことです。監査人が毎日の承認を代行すると、その監査人は自分の仕事を評価することになるため、統制を運用する側と監査する側を分けます。

| 証拠 | この例で分かること | この証拠だけでは分からないこと |
|---|---|---|
| 手順書 | 二人で登録・承認する設計 | 実際の取引で手順が守られたか |
| 承認ログ | どの利用者IDがいつ承認したか | 共有IDを使った場合の実際の操作者 |
| 取引記録と変更前後の登録 | 発注先の変更と支払いの関係 | 照合しなかった別の取引の状況 |
| 面談 | 例外の経緯や追加資料の手掛かり | 説明どおり実際に操作されたか |
| 手順の再実施 | 同一利用者による承認が技術的に可能か | 過去の取引でその操作が行われたか |

<figure id="ip-audit-audit-evidence-chain"><svg viewBox="0 0 340 146" width="340" height="146" role="img" aria-label="規程で基準を確認し、ログと取引記録を照合する。面談と再実施で足りない証拠を補い、事実と評価を報告する。" style="max-width:100%;height:auto"><g fill="currentColor" text-anchor="middle" font-size="13"><rect x="8" y="12" width="132" height="40" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="74" y="37">規程で基準を確認</text><rect x="200" y="12" width="132" height="40" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="266" y="37">ログと取引を照合</text><rect x="104" y="94" width="132" height="40" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="170" y="119">根拠の範囲で報告</text></g><path d="M74 52v22h96m96-22v22h-96v20m-5-6 5 6 5-6" stroke="currentColor" stroke-width="2" fill="none"/></svg><figcaption>規程と取引を同じ基準で比較します。規程だけ、またはログだけで結論を出さず、面談や再実施で分からない部分を補います。</figcaption></figure>

<span id="textbook-audit-sampling"></span>

### 例題：例外を見つけた後に何を言えるか

40件から、担当変更があった月の10件を選び、2件で登録と承認が同じ共有IDでした。最初に共有IDの使用規程と権限設定を確かめ、取引ごとの発注先変更と支払いの記録を突き合わせます。共有IDでは操作者を特定できないため、同一人物が操作したと断定できません。ただし、承認者を追跡できないという統制上の弱点は報告できます。担当変更の月に偏って抽出しているので、2÷10＝20％を全40件の不備率にそのまま適用することもできません。証拠から言える範囲を絞ります。

監査計画では重要なリスク、対象期間、調べる範囲と手続を決めます。予備調査で業務と資料の所在を把握し、本調査で閲覧、面談、ログ照合、再実施などを組み合わせます。調書には判断の根拠と手続の履歴を残し、報告書で事実、評価、改善の提案を伝えます。経営側が個人IDへの切替を決めた場合、フォローアップでは「切り替えた」という回答だけでなく、新しい設定と、その後の取引記録を確認します。

<span id="textbook-audit-scope"></span>

### 監査の名称は主な目的から選ぶ

支払い記録の事例でも、財務諸表の適正性を検討するなら会計監査、購買手続の効率やルールの遵守を中心に調べるなら業務監査、機密性やアクセス管理などを中心に見るなら情報セキュリティ監査、システムの開発・運用やIT統制のリスク対応を検証するならシステム監査が近くなります。複数の監査が同じログを使うことがあります。設問では資料の種類だけで決めず、何について結論を求められているかを確認します。

<span id="textbook-audit-governance"></span>

<span id="ip-audit-new-worked-example"></span>

### 承認の前後関係と、記録がそろっているかを確かめる

内部統制が実際に働いたかを調べるときは、規程に定められた条件を、取引や承認の記録と照合します。事前承認が条件なら、承認記録が存在することに加え、処理の時刻より前に承認したことを確認します。記録に欠けがあるときは、資料の保存範囲や、照合に必要な識別子がそろっているかを調べます。

例えば、支払先の変更規程では承認後に反映すると定めています。変更票X18の承認が10:18、同じX18の反映が10:06で、時刻が共通の基準で記録されていれば、反映が承認より先です。別の変更票X19で承認欄が空欄でも、承認がなかったかは直ちには判断できません。承認の記録が別の台帳にあるか、そもそも取得した資料に欠落がないかを調べます。

<figure id="ip-audit-worked-evidence">
<figcaption id="ip-audit-worked-evidence-caption">時刻の逆転と証拠不足は、次に調べることが違う</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-audit-worked-evidence-caption">
<table>
  <thead>
    <tr><th scope="col">観察できたこと</th><th scope="col">現時点で判断できること</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">X18：承認10:18、反映10:06</th><td>同じ変更番号と時刻基準を確認済みなので、当該変更は反映が先。</td></tr>
    <tr><th scope="row">X19：承認欄が空欄</th><td>手元の票では承認を確認できない。別台帳と記録の完全性を照合する。</td></tr>
  </tbody>
</table>
</div>
</figure>

<section class="guided-lesson" id="guided-ip-audit" aria-labelledby="guided-ip-audit-title">
<h3 id="guided-ip-audit-title">途中で確認　追加の証拠を選ぶ</h3>
<p id="guided-ip-audit-prompt">異動日に旧権限を削除する規程があります。月末の権限一覧には旧権限がなく、人事記録には異動日があります。この人の旧権限が規程どおり異動日に削除されたかを判断するには何を調べますか。</p>
<form data-guided-practice data-expected="b" data-guided-hint="" aria-labelledby="guided-ip-audit-title" aria-describedby="guided-ip-audit-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label class="quiz-option"><input type="radio" name="answer" value="a" data-guided-hint="月末までに削除されたことと、異動日当日に削除されたことを分けて考えます。"> 月末の一覧から、異動日に削除されたと判断する。</label>
<label class="quiz-option"><input type="radio" name="answer" value="b" data-guided-hint=""> 権限変更の履歴を調べ、対象者・権限・削除時刻を照合する。</label>
<label class="quiz-option"><input type="radio" name="answer" value="c" data-guided-hint="適用される規程は基準を示します。実際の削除日を判断するには運用記録が要ります。"> 規程の版番号を調べるだけで判断する。</label>
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>権限変更の履歴から、対象者と旧権限に対応する削除時刻を調べ、異動日と比較します。月末の一覧は月末時点の状態を示すため、削除した日は特定できません。履歴の保存範囲も確認します。</p>
</details>
</section>

### 自分で解く：方針、実行、点検の責任を分ける

取締役会は「個人IDを使い、承認の証跡を残す」という方向を示しました。運用部門は権限を設定し、毎月、例外を経営へ報告します。監査人は設定と過去の取引から統制の働きを確認します。三者の役割をどう区別しますか。

**解き方。** ITをどう利活用して信頼を守るかの方向付けと監督はITガバナンスです。方針に沿って権限設定や報告を行う体制を運用するのはITマネジメントです。職務分掌、承認ルール、定期確認を組み合わせる仕組みは組織の内部統制です。監査人はそれを運用せず、独立した立場で評価します。誤った相手への支払いは金銭的損失に加え、取引先が今後の契約をためらうというレピュテーションリスクにもつながります。

## まとめ

監査は証拠に基づく独立した評価、内部統制は日々の業務を適切に進める仕組みです。担当の分離と記録の確認を具体例で説明しましょう。
