---
{
  "stableId": "ip-agile",
  "qualification": "it-passport",
  "title": "開発プロセス・アジャイルとDevOps",
  "description": "ウォーターフォールとアジャイルの選び方を、不確実な条件と確認する証拠から学びます。スクラムの役割、レビューと振返り、CI・DevOpsの範囲を例題で整理します。",
  "order": 28,
  "minutes": 90,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 9,
  "syllabus": [
    26
  ],
  "objectives": [
    "ウォーターフォールと反復開発を比較する",
    "アジャイルの役割と継続的な改善を説明する"
  ],
  "prerequisite": "直前の「システム開発とテスト・移行」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "アジャイル",
    "プロダクトバックログ",
    "DevOps",
    "CI"
  ],
  "glossary": [
    {
      "term": "アジャイル",
      "definition": "短い周期で成果とフィードバックを重ね、変化に対応する開発の考え方。"
    },
    {
      "term": "プロダクトバックログ",
      "definition": "プロダクトに必要な改善や機能などを優先順位付きで管理する一覧。"
    },
    {
      "term": "DevOps",
      "definition": "開発と運用の連携を強め継続的な価値提供を図る文化・実践。"
    },
    {
      "term": "CI",
      "definition": "変更を頻繁に統合し自動ビルドやテスト等で確認する取組。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "agile",
      "term": "アジャイル"
    },
    {
      "id": "product-backlog",
      "term": "プロダクトバックログ"
    },
    {
      "id": "devops",
      "term": "DevOps"
    },
    {
      "id": "ci",
      "term": "CI"
    },
    {
      "id": "sprint",
      "term": "スプリント",
      "definition": "スクラムで、決めた目標に向けて作業する一定の期間です。"
    },
    {
      "id": "retrospective",
      "term": "レトロスペクティブ",
      "definition": "スクラムで、チームが進め方を振り返り、次のスプリントで試す改善を考える場です。"
    }
  ]
}
---

## 開発の進め方を選ぶ

開発の進め方を決めるときは、完成させるものに加えて、途中でどのように学び、合意を取り直すかを考えます。最初から詳しく決められる要件と、実際に使って初めて分かる要件では、確認に適した時期が異なるためです。

ウォーターフォールは、要件定義、設計、実装、テストなどを段階ごとに進める考え方です。それぞれの段階で成果物を確認すると、次の作業の前提をそろえられます。後で前提を変える必要が生じた場合は、影響する設計やテストも確認し直します。変更の影響をなくす仕組みではないので、初めに分からないことが多いときは、その点も進め方を選ぶ材料にします。

プロトタイピングでは、画面や処理の試作品を使い、利用者が求めていることや技術上の疑問を早く確かめます。試す目的が画面の使いやすさなら、試作品が好評でも、同時接続への強さまでは分かりません。何を検証したかを明確にして、得られた結果を設計へ反映します。

<a class="lesson-term" data-lesson-term href="#lesson-term-agile">アジャイル</a>は、短い周期で使える成果を作り、評価を受けながら次に取り組む内容を見直す開発の考え方です。確認した結果に応じて優先順位を変えられるように、目標や完成の条件を共有します。


<span id="ip-agile-upgrade-foundations"></span>

## 短い反復でも、完成の意味と責任を明確にする

アジャイルで短くするのは、学んだことを次の判断へ返すまでの間隔です。計画や品質確認をなくすわけではありません。短い期間に何を確かめるかを決め、使える成果とその記録を作り、結果から次の優先順位や進め方を見直します。要求が変わるからこそ、いま何を完成と認めるかを共有する必要があります。

スクラムでは、プロダクトオーナーは価値と優先順位の判断、スクラムマスターはスクラムを理解して実践できるようにする支援、開発者は成果を作る仕事と品質に関わります。これを「上司がすべての作業を割り振る組織図」とだけ考えると、自律的に計画し学ぶ意図が伝わりません。役割と、個々の作業を行う人を区別して読みましょう。

スプリントは決めた長さの反復期間です。プロダクトバックログには必要な仕事を優先順位とともに整理し、その中からスプリントの目標に向けた仕事を選びます。途中で新しい情報が出たときも、目標を無視して仕事を無制限に足すのではなく、影響を話し合います。終わらなかった仕事を名前だけ完成へ変えると、次の計画の前提も壊れます。

### 例題　レビューと振返りの問いを分ける

空室検索の試作品を利用者へ見せたところ、日付を選ぶ順番で迷うことが分かりました。これは、作ったものが利用者の目的に合うかを検討する材料です。改善候補を一覧へ戻して、次に価値のある変更を選びます。スプリントレビューは、完成した成果と環境の変化を関係者と確認し、今後へつなげる場です。

一方、試作品の確認依頼が一人へ集中し、作業が毎回三日待つことも分かりました。こちらはチームの進め方の問題なので、レトロスペクティブで待ちの原因や対策を考えます。確認の時間を決める、前提を依頼時にそろえるなどの案を試し、次の反復で待ち時間が減ったかを測ります。成果物をどう変えるかと、作り方をどう改善するかは、関連していても同じ問いではありません。

自動ビルドやテストが通ることも、利用者の目的を満たしたことと同じではありません。CIで技術的な不整合を早く発見し、利用者の観察で要求の理解を深め、運用の記録で安定性を確かめる、と異なる証拠を組み合わせます。以下では、開発モデルの選択から反復と改善へつながる例を詳しく読みます。

<figure id="ip-agile-backlog-record" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="学習用の改善一覧：大きな要望を確かめられる単位へ"><table><caption>学習用の改善一覧：大きな要望を確かめられる単位へ</caption><thead><tr><th scope="col">項目</th><th scope="col">今回の完了条件</th><th scope="col">後で学ぶこと</th></tr></thead><tbody><tr><th scope="row">空室検索</th><td>日付を変えて空室を探せる</td><td>検索条件の選びやすさ</td></tr><tr><th scope="row">予約確定</th><td>重複予約を防いで番号を返す</td><td>入力時に困る箇所</td></tr><tr><th scope="row">取消し</th><td>期限内の予約を取り消せる</td><td>案内文が伝わるか</td></tr></tbody></table></div><figcaption>学習用の改善一覧：大きな要望を確かめられる単位へ</figcaption></figure><figure id="ip-agile-work-left" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 325" width="480" height="487.5" role="img" aria-label="残っている作業の推移。開始12件,2日9件,4日9件,6日4件,終了0件" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="23" text-anchor="start" font-size="16">残っている作業の推移</text><text x="12" y="69" text-anchor="start" font-size="16">開始</text><rect x="76" y="52" width="208.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="284.0" y="95" text-anchor="end" font-size="14">12件</text><text x="12" y="121" text-anchor="start" font-size="16">2日</text><rect x="76" y="104" width="156.0" height="24" fill="var(--blue)" stroke="currentColor" /><text x="232.0" y="147" text-anchor="end" font-size="14">9件</text><text x="12" y="173" text-anchor="start" font-size="16">4日</text><rect x="76" y="156" width="156.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="232.0" y="199" text-anchor="end" font-size="14">9件</text><text x="12" y="225" text-anchor="start" font-size="16">6日</text><rect x="76" y="208" width="69.33333333333333" height="24" fill="var(--blue)" stroke="currentColor" /><text x="145.33333333333331" y="251" text-anchor="end" font-size="14">4件</text><text x="12" y="277" text-anchor="start" font-size="16">終了</text><rect x="76" y="260" width="0.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="76.0" y="303" text-anchor="end" font-size="14">0件</text></g></svg><figcaption>同じ単位の作業を数えた学習例です。途中で作業を追加した場合や大きさが違う場合には、件数の減少だけで生産性を断定しません。</figcaption></figure>

<section class="ip-visual-lab" id="ip-agile-visual-lab" data-ip-lab aria-labelledby="ip-agile-visual-title"><h3 id="ip-agile-visual-title">観察した事実に合わせて、次の確認を選ぶ</h3><p>利用者の要求、実装の正しさ、チームの進め方では、必要な証拠が異なります。記録を変えて、何を確認する反復なのかを読みます。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label><input type="radio" name="ip-agile-case" data-ip-lab-choice value="0" checked> 利用者が操作できない</label><label><input type="radio" name="ip-agile-case" data-ip-lab-choice value="1"> 計算が仕様と違う</label><label><input type="radio" name="ip-agile-case" data-ip-lab-choice value="2"> 確認待ちが長い</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="利用者が目的を達成できるかを学ぶための変更です。機能の優先順位と実際の操作を結び付けます。"><figure id="ip-agile-case-0" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="反復のふり返り資料。観察：利用者が途中で停止。候補：文言と順序を変更。確認：試作品で操作を観察" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">反復のふり返り資料</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">観察：利用者が途中で停止</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">候補：文言と順序を変更</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">確認：試作品で操作を観察</text></g></svg><figcaption>操作が分からない</figcaption></figure><p>利用者が目的を達成できるかを学ぶための変更です。機能の優先順位と実際の操作を結び付けます。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="正しい計算の仕様が分かっているため、不具合の修正と試験が必要です。利用者の好みだけを聞いても正しさは確認できません。" hidden><figure id="ip-agile-case-1" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="反復のふり返り資料。観察：料金が仕様と不一致。候補：計算処理を修正。確認：境界と回帰の試験" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">反復のふり返り資料</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">観察：料金が仕様と不一致</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">候補：計算処理を修正</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">確認：境界と回帰の試験</text></g></svg><figcaption>集計の計算が誤る</figcaption></figure><p>正しい計算の仕様が分かっているため、不具合の修正と試験が必要です。利用者の好みだけを聞いても正しさは確認できません。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="成果物の好みではなく、仕事の進め方を改善する課題です。振返りで対策を選び、次の反復で効果を確かめます。" hidden><figure id="ip-agile-case-2" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="反復のふり返り資料。観察：レビュー待ちが3日。候補：確認時間を決める。確認：次の反復で待ちを測る" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">反復のふり返り資料</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">観察：レビュー待ちが3日</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">候補：確認時間を決める</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">確認：次の反復で待ちを測る</text></g></svg><figcaption>チームの受渡しが滞る</figcaption></figure><p>成果物の好みではなく、仕事の進め方を改善する課題です。振返りで対策を選び、次の反復で効果を確かめます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>利用者が操作できない</dt><dd>利用者が目的を達成できるかを学ぶための変更です。機能の優先順位と実際の操作を結び付けます。</dd><dt>計算が仕様と違う</dt><dd>正しい計算の仕様が分かっているため、不具合の修正と試験が必要です。利用者の好みだけを聞いても正しさは確認できません。</dd><dt>確認待ちが長い</dt><dd>成果物の好みではなく、仕事の進め方を改善する課題です。振返りで対策を選び、次の反復で効果を確かめます。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## スクラムの基本

プロダクトオーナーは価値や<a class="lesson-term" data-lesson-term href="#lesson-term-product-backlog">プロダクトバックログ</a>の管理に責任を持ちます。スクラムマスターはスクラムの理解と実践を支援します。開発者は利用可能な成果を作ります。<a class="lesson-term" data-lesson-term href="#lesson-term-sprint">スプリント</a>では一定の期間で目標に取り組み、レビューで成果を検討し、<a class="lesson-term" data-lesson-term href="#lesson-term-retrospective">レトロスペクティブ</a>で働き方を改善します。「計画や文書が一切不要」「変更は必ず無条件で受け入れる」という意味ではありません。

## 開発と運用をつなぐ

<a class="lesson-term" data-lesson-term href="#lesson-term-devops">DevOps</a>は開発と運用の連携を強め、価値を継続的に届けるための文化・実践です。<a class="lesson-term" data-lesson-term href="#lesson-term-ci">CI</a>（継続的インテグレーション）は、変更を頻繁に統合し、自動ビルドやテストなどで確認する取組です。CDは継続的なデリバリー等を意味し、承認や公開の方法は運用で定めます。自動化しても権限管理、失敗時の復旧、監視は必要です。

## 例：予約画面を小さく改善する

最初から全機能を固定する代わりに、予約登録と確認を小さく提供し、利用者の反応を確かめます。優先度の高い問題から直し、テストとレビューを繰り返します。ローコード・ノーコードの道具も利用できますが、業務要件やデータの保護を省略できるわけではありません。再利用では既存部品やAPIの条件、保守性も確認します。

<span id="depth-agile-models"></span>
## 何がまだ分からないかで開発モデルを選ぶ

図書館が自動貸出機の画面を更新するとします。利用者がどこで迷うか分からないなら、最初に画面の試作品を見せて操作してもらうと、文字の見落としやボタンの位置が原因かを確かめられます。試作品で早く確かめるのがプロトタイピングです。試作品をそのまま本番にするかは別の判断です。仮のデータや安全性の検討を省いた実装は、検証の目的を満たしていても本番には使えません。

要求が確定していて、設計承認後に実装するなど段階ごとの証跡が重要なら、工程を順に進めるウォーターフォール型が向きます。要求変更が起きたら影響する設計やテストをさかのぼって確認します。新方式の認証など、失敗するとやり直しが大きい技術に不確実性があるなら、反復ごとにリスクを分析し、リスクの大きい部分を試して次の計画を作るスパイラル型が候補です。RADはツールの活用や利用者との短い反復などで開発期間の短縮を図ります。仕様書が残っていない旧端末を置き換える場面で、既存システムの構造・仕様を調べて明らかにする作業はリバースエンジニアリングです。

<span id="depth-agile-design"></span>
## 同じ仕事を流れと役割の両方から設計する

構造化手法で貸出業務を捉えると、「会員を確認する」「貸出可否を判定する」「貸出記録を保存する」のように機能とデータの流れに着目します。オブジェクト指向なら、会員、資料、貸出記録など、状態と操作を持つ対象に着目します。たとえば資料には「貸出中かどうか」という状態があり、貸出時にその状態を変更する操作があります。ユースケースでは、利用者などの外部の役割と、システムを通じて達成したい目的を結び付けます。UMLのユースケース図はその関係を共有する表現の一つです。画面の押し順や内部処理を同じ図に詰め込む必要はありません。

<span id="depth-agile-scrum"></span>
## スプリントの結果を次の判断に使う

<figure id="ip-agile-scrum-feedback"><svg viewBox="0 0 335 218" width="335" height="218" style="display:block;max-width:100%;height:auto" role="img" aria-label="スプリントで利用者の価値を点検する流れ。要望の順序を決めて、利用できる成果を作る。成果への反応はレビュー、仕事の進め方はレトロスペクティブで扱う"><g font-size="13" fill="currentColor" text-anchor="middle"><rect x="12" y="12" width="137" height="46" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="80" y="40">要望の順序を決める</text><rect x="185" y="12" width="137" height="46" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="253" y="40">使える成果を作る</text><rect x="12" y="102" width="137" height="82" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="80" y="131">成果への反応</text><text x="80" y="158">レビュー</text><rect x="185" y="102" width="137" height="82" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="253" y="131">仕事の進め方</text><text x="253" y="158">レトロスペクティブ</text></g><path d="M149 35h34m-6-5 6 5-6 5m77 18v21H81v21m-5-6 5 6 5-6m168-15v21m-5-6 5 6 5-6" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>成果を見て次に作るものを調整し、作業の進め方を振り返って次の反復に生かします。</figcaption></figure>

プロダクトオーナーは、利用者に届ける価値を考えてプロダクトバックログを順序付けます。開発者はスプリントで選んだ項目と実行計画をスプリントバックログに持ちます。スクラムマスターはチームがスクラムを理解して使い、進め方を改善できるように支援します。スプリントレビューでは成果と利用者・関係者の反応を見て次を考えます。スプリントレトロスペクティブでは、成果を作る過程の問題を取り上げます。

たとえば「拡大文字で返却予定日を確認したい」という利用者の目標をユーザーストーリーにし、まず一つの画面で実現します。レビューで実物を見た利用者から「返却予定日と予約期限を見分けにくい」と指摘されたら、次のバックログ項目を再検討します。レビューの準備に時間がかかり過ぎた問題はレトロスペクティブで扱い、次回はサンプルデータを早く用意するなどの改善を試します。

XPでは、テストを先に書き、最小限の実装で通し、動作を保ちながら構造を整えるテスト駆動開発や、二人で一つのコードに取り組むペアプログラミングなどを使います。コードの外から見た振る舞いを保って内部構造を改善する作業がリファクタリングです。CIでは、小さな変更を頻繁に統合し、ビルドや自動テストで不整合を早期に検出します。DevOpsは開発と運用が協働して提供と改善の流れ全体を整える考え方で、CIはその中で使える実践です。MLOpsでは、機械学習モデルの運用に必要なデータ・モデルの版管理や稼働後の性能監視なども扱います。コードが変わっていなくても入力データの傾向が変わり、性能が落ちる場合があるためです。

<span id="depth-agile-process"></span>
## 手順の合意と、組織の改善を見分ける

委託者と受託者で「導入時の教育は相手の担当だと思っていた」という食い違いが起きたとします。共通フレームは、取得・供給・開発・運用などで行う仕事を共通の言葉で整理します。誰が行うかは当事者が決めます。案件に合わせて作業を調整する場合も、抜けを意図して省いたのか、誤って見落としたのかを話し合えます。

複数の開発チームでレビューの質にばらつきがあり、組織の仕組みを段階的に改善したいなら、能力成熟度モデルのCMMIが候補です。たとえば一部の熟練者が暗黙に行っていたレビューを、チームが共通手順にし、結果を測って改善します。CMMIは組織のプロセス改善を捉えるモデルで、レビューに合格した製品を認証する制度や、画面を作る開発モデルとは目的が異なります。

<span id="depth-agile-maturity"></span>
## レビューの改善を、組織の成熟度で捉える

同じレビュー作業でも、熟練者の経験に頼り、案件ごとに再現できない状態と、部署の仕組みとして改善を続けられる状態は違います。IPAのシラバスはCMMIの成熟度を5段階で捉える考え方を扱います。レビューの例で、どんな証拠が増えるかを追ってみます。

| 段階 | レビューの例 |
| --- | --- |
| 1 初期 | 手順が整っておらず、その時に担当できる人が判断する。 |
| 2 管理された状態 | 案件ごとに責任者と日程を決め、結果を記録する。 |
| 3 定義された状態 | 組織で標準手順を定め、各案件が目的に合わせて使う。 |
| 4 定量的に管理された状態 | 指標とそのばらつきを測り、品質目標に照らしてプロセスを管理する。 |
| 5 最適化する状態 | 測定結果から原因を調べ、改善策を試し、効果を確かめて取り入れる。 |

例えば標準チェックリストを全案件に配っても、結果のばらつきを測らず、品質目標との関係を見ていなければ、定量的な管理の証拠はありません。逆に、指摘の件数を数えるだけでは改善が実証されたとは言えません。改善案を試して、見落としが減ったか、別の負担が増えたかを確認します。この表は違いをつかむための例です。一つの作業だけで組織全体の成熟度を判定するものではありません。

<span id="worked-management-transfer"></span>

## 一回の反復で、成果の検討と進め方の振返りを分ける

開発チームが、二週間で「利用者が申請の途中保存をできる状態にする」という目標に取り組んだとします。レビュー時点で、保存は動くものの、スマートフォンから再開すると必須項目が消えることが分かりました。

| 確認した事実 | その場で考えること | 次へ残す記録 |
| --- | --- | --- |
| 実際の端末で再開したら入力が消えた | 成果が利用可能な状態か、利用者にどんな影響があるか | 条件・再現手順・必要な修正 |
| 利用者から途中保存より通知が先にほしいと要望が出た | 今後の価値と優先順位をどう見直すか | プロダクトバックログの順序と理由 |
| 端末を使うテストが最終日に集中した | 次の反復でチームの進め方をどう改善するか | 早い段階で端末確認を行う改善案 |

スプリントレビューでは、成果と周囲の状況を関係者と確認し、今後の方向を検討します。レトロスペクティブでは、チームが仕事の進め方を振り返り、次に試す改善を考えます。同じ出来事が両方の材料になっても、考える対象を分けると、機能の要求と仕事の改善を混ぜずに残せます。

使える状態を判断する完成の基準があるなら、不具合を残したまま「作業時間を使ったから完成」とはできません。CIで自動テストが通った場合も、そのテストに含めていない端末や操作の品質まで確認できたことにはなりません。

### 自動化が成功しても、まだ決められないこと

ビルドと自動テストは毎回成功しています。一方、本番の公開権限は全員が持ち、復旧手順は決まっていません。CIを導入したことで、運用上の課題は解消したと判断できるでしょうか。

<details>
<summary>解説を読む</summary>
<p>CIで確認したのは、変更を統合してビルドや定めたテストを実行できることです。誰がどの条件で公開するか、障害時にどの版へ戻すかは別に設計し、記録を残します。開発と運用が協力して、公開の手順、権限、監視、復旧の確認までつなぐ必要があります。</p>
</details>

<span id="depth-agile-practice"></span>
### 自分で解く：二つの不確実性を切り分ける

点検アプリでは、現場で必要な項目の並び順が決まっていません。さらに、手袋を着用した状態でも端末の認識装置が動くか不明です。二つの疑問を早く確かめるには、それぞれ何を作り、誰とどのような観察をしますか。

<details><summary>解答と考え方</summary><p>項目順は、簡単な画面の試作品を点検担当者に操作してもらい、探す時間や見落としを観察します。端末の認識は技術リスクです。実際の手袋・端末・作業環境に近い条件で試し、認識できる割合や作業時間を測って方式の継続を決めます。試作品という手段は両方で使えますが、どちらのリスクを判断するための証拠かを分けると、画面への好評を認識性能の証拠に取り違えません。</p></details>

出典：[IPA ITパスポート試験シラバス Ver.6.5、項目26（p.29）](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf#page=33)・[IPA 共通フレーム2013「共通フレームとガイダンス」](https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000062659.pdf)


## 短い反復で、完成品ではなく証拠を増やす

社内問い合わせの分類機能を作ります。初回の反復で担当部署を選ぶ最小の画面を作り、利用者に試してもらうと、分類名より検索が必要だと分かりました。後続の作業順を変えるのはアジャイルの利点です。一方、短い反復だからといって承認、テスト、運用準備を省いてよいわけではありません。小さく公開しても満たすべき条件を決めます。

ウォーターフォールでは工程の成果を順に確認しながら進める形が典型です。関係者が多く、成果物と承認点を早く合意したい場面では、工程の区切りが管理に役立ちます。試行で要求を明確にしたいなら、プロトタイプで使い方を観察する方法もあります。どの方法も制約と不確実性に合わせて選びます。

変更を頻繁に統合し、自動でビルドと試験をするのがCIです。配布できる状態を維持する活動と、変更を自動で本番へ出すことは区別できます。DevOpsでは開発と運用が復旧時間や利用者影響を共有し、監視結果を次の改善へ戻します。

<details><summary>自動テストが通ったら、必ず本番に出る？</summary><p>CIは頻繁な統合と確認です。本番への反映方法や承認は別に設計できます。</p></details>

<span id="textbook-agile"></span>

## 教科書演習：不確実性を読んで、進め方を組み立てる

市の施設が貸出端末を入れ替えます。予約番号を読み取る基盤は実績のある技術で、保存項目も確定しています。一方、冬に手袋をつけて操作できるかは、画面を触ってもらうまで分かりません。さらに複数端末の電波干渉には機器選定をやり直すほどのリスクがあります。同じ案件でも、既知の仕様、操作上の不確実性、技術上の重大リスクは別々に扱えます。

| 不確実な点 | 最初に確かめること | 選ぶ考え方 |
|---|---|---|
| 仕様が合意され、前工程の成果を承認して進めたい | 次の工程に渡す条件と承認基準 | ウォーターフォール |
| 操作の理解が人によって違う | 試作した画面を触ったときの行動 | プロトタイピング |
| 重大な技術リスクが段階ごとに変わる | 最大のリスクと、その低減策の効果 | スパイラル |
| 利用可能な機能を短期で組み立てる必要があり、再利用できる部品がある | 利用者が短期間で判断できる範囲 | RADの考え方 |
| 旧システムの仕様書がなく、現行の挙動を把握したい | 観察と実装の調査から再構成した仕様 | リバースエンジニアリング |

ウォーターフォールでも途中のレビューを行います。試作を使っていても、各周回で技術リスクを評価し、次の計画を決める点に焦点があるならスパイラルが近い場合があります。設問では「短い」「試作」など一語で判断せず、何を確かめて次に進むかを読み取ります。

<span id="textbook-agile-modeling"></span>

### 一つの要求を三つの見方で表す

「利用者が受付機で予約券を受け取る」というユースケースを考えます。利用者の目的とシステムの応答が中心です。処理の流れを分けて分析するなら、番号を取得する、予約を照合する、券を発行する、という機能と、その間を流れるデータを追います。オブジェクト指向では、予約の状態や照合結果と、それを扱う操作をまとめて考えます。例えば取消済みの予約から有効な券を作れないことを、予約の状態と発券操作の関係として表現します。UMLはこうした構造・振る舞いを図で表すための記法で、開発工程を順番に決める方法ではありません。

<span id="textbook-agile-scrum"></span>

### 例題：動く画面を見せた後、何を変えるか

試行の結果、利用者は大型ボタンで操作を完了できましたが、番号を読み取れない場合に引き返す方法がありません。利用者の不便を記録して次に価値の高い作業を選ぶのはプロダクトバックログの並べ替えです。スプリントで「再入力と窓口案内」の選択肢を試すなら、開発者が進め方を決めてスプリントバックログに反映します。動くものを関係者と確認するレビューと、テストデータの準備が遅れた原因など仕事の進め方を見直すふりかえりは、見る対象が異なります。

実装では、失敗するテストを先に置き、条件を満たすコードを書いてから振る舞いを保って構造を整えると、テスト駆動開発とリファクタリングの違いが見えます。二人で同じ実装を進めて相互に確認するペアプログラミングは、人による作業方法です。CIは変更の統合と自動確認の仕組みであり、二人で作るかどうかとは別に使えます。XPはこれらの実践を含むアジャイル手法の一つです。

<span id="textbook-agile-mlops"></span>

<span id="ip-agile-new-worked-example"></span>

### 分からないことに合う確かめ方を選ぶ

開発の進め方を変える前に、どの判断に材料が足りないか確認します。使いやすい画面を決めたい場合は、利用者に案を試してもらうと、迷いやすい箇所が見えてきます。技術的な危険が大きい場合は、その条件を再現して測定する方が、方式を採用できるか判断しやすくなります。

例えば、倉庫の入荷画面で入力欄の順序が決まりません。候補の画面を作り、同じ伝票をそれぞれに登録してもらえば、操作の迷いや入力漏れを比較できます。条件を変え、課題が「繁忙時にも通信が間に合うか」になった場合は、同時に送る端末数を増やして応答を測ります。画面の反応が好評でも、それだけで混雑時の性能は分かりません。

スクラムで作業している場合、成果を試した関係者の意見はスプリントレビューで次の仕事の優先順に生かします。テスト環境の準備でチームが毎回待つようなら、スプリントレトロスペクティブで作業の進め方を見直します。

<figure id="ip-agile-worked-evidence">
<figcaption id="ip-agile-worked-evidence-caption">判断ごとに、結果から分かる範囲を確かめる</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-agile-worked-evidence-caption">
<table>
  <thead>
    <tr><th scope="col">判断材料が足りない点</th><th scope="col">手がかりと、次に決めること</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">入力欄の順序</th><td>操作を観察し、入力漏れが少ない案を選ぶ。</td></tr>
    <tr><th scope="row">繁忙時の性能</th><td>同時利用を再現して応答を測り、方式を採用できるか決める。</td></tr>
    <tr><th scope="row">反復ごとの環境待ち</th><td>準備にかかった時間を振り返り、次の反復で準備手順を変える。</td></tr>
  </tbody>
</table>
</div>
</figure>

<section class="guided-lesson" id="guided-ip-agile" aria-labelledby="guided-ip-agile-title">
<h3 id="guided-ip-agile-title">途中で確認　どの証拠があれば採用を判断できるか</h3>
<p id="guided-ip-agile-prompt">点検端末の試作画面は好評でした。手袋を着けた現場で読み取りが安定するかはまだ分かりません。本番方式を決める前に何を確かめますか。</p>
<form data-guided-practice data-expected="c" data-guided-hint="" aria-labelledby="guided-ip-agile-title" aria-describedby="guided-ip-agile-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label class="quiz-option"><input type="radio" name="answer" value="a" data-guided-hint="画面の使い勝手と機器の読み取り性能は、異なる条件で確かめます。"> 試作画面の好評だけを根拠に、方式を確定する。</label>
<label class="quiz-option"><input type="radio" name="answer" value="b" data-guided-hint="作業の進め方が変わっても、現場での読み取り性能はまだ分かりません。"> 開発チームの朝会を減らせば採用する。</label>
<label class="quiz-option"><input type="radio" name="answer" value="c" data-guided-hint=""> 現場と同じ条件で読み取りを繰り返し、採用条件と比べる。</label>
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>現場に近い手袋・端末・作業環境で試し、読み取り成功率や再試行を測ります。試作画面への反応は画面設計の材料です。機器の採用は、動作条件の証拠を得てから判断します。</p>
</details>
</section>

### 自分で解く：改善対象はモデルか、運用か

貸出端末の問い合わせ分類モデルを更新した直後は精度が高かったものの、貸出制度が変わると特定の分類の間違いが増えました。再訓練だけを急ぐ前に何を確認しますか。

**解き方。** どの分類がいつから増えたか、学習時のデータと本番の入力や正解にどんな違いがあるかを調べます。制度変更で語彙が変わったなら、変更後の正解データを整え、モデルの候補を比較してから切り替えます。更新前後のモデルとデータの版、監視条件、戻し方まで管理するのがMLOpsの視点です。開発・運用が協力して小さな変更を安全に届けるDevOpsの考え方はその土台になります。

## まとめ

開発手法は目的や不確実性に合わせて選びます。速度だけでなく、品質、合意、継続運用も含めて考えましょう。
