---
{
  "stableId": "ip-development",
  "qualification": "it-passport",
  "title": "システム開発とテスト・移行",
  "description": "システム開発の要件・設計とテストの関係を、予約システムの条件と試験表で学びます。単体・結合・受入・回帰テスト、境界値分析、移行の照合まで例題で確かめます。",
  "order": 25,
  "minutes": 95,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 8,
  "syllabus": [
    25
  ],
  "objectives": [
    "開発工程とテストの目的を区別する",
    "安全な移行と保守を計画する"
  ],
  "prerequisite": "直前の「システム化計画・要件定義・調達」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "単体テスト",
    "回帰テスト",
    "境界値分析",
    "構成管理"
  ],
  "glossary": [
    {
      "term": "単体テスト",
      "definition": "個々のプログラム部品などを対象に動作を確かめるテスト。"
    },
    {
      "term": "回帰テスト",
      "definition": "変更後に既存の機能へ意図しない影響がないか調べるテスト。"
    },
    {
      "term": "境界値分析",
      "definition": "有効・無効の境界付近の値を選んで調べるテストの考え方。"
    },
    {
      "term": "構成管理",
      "definition": "成果物の版や変更の関係を管理し再現可能にする活動。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "unit-test",
      "term": "単体テスト"
    },
    {
      "id": "regression-test",
      "term": "回帰テスト"
    },
    {
      "id": "boundary-value-analysis",
      "term": "境界値分析"
    },
    {
      "id": "configuration-management",
      "term": "構成管理"
    },
    {
      "id": "acceptance-test",
      "term": "受入テスト",
      "definition": "利用者などが、合意した受入条件をシステムが満たしているか確認するテストです。"
    },
    {
      "id": "equivalence-partitioning",
      "term": "同値分割",
      "definition": "同じ処理結果になると見込める入力をグループに分け、各グループから代表値を選ぶテスト設計の手法です。"
    }
  ]
}
---

## 要件から実装へ進む

システム開発は、利用者が仕事で必要とすることを、実際に動く仕組みへ具体化していく活動です。最初に「誰が何をできるようにしたいか」と、そのときに守る条件を決めます。この条件が要件です。次に、要件を満たす画面、データ、処理のつながりを設計し、プログラムとして実装します。途中で表現が変わっても、利用者のどの要件に対応する作業かをたどれるようにします。

設計には、利用者から見える振る舞いを具体化する外部設計と、その振る舞いを実現する内部の仕組みを決める内部設計があります。たとえば「予約を取り消せる」という要件なら、外部設計では取消しボタンや確認画面を決めます。内部設計では、どの予約データを更新し、取消し済みの予約を二重に処理しないようにするかを決めます。設計をプログラムに書く作業がコーディングです。

作ったものは、要件と照らして点検します。文書や設計を人が読み合わせて不整合を探すのがレビューです。プログラムを動かして結果を確かめるテストとは、確認する方法が違います。両方を適切な段階で行うと、後から修正する範囲を抑えやすくなります。


<span id="ip-development-upgrade-foundations"></span>

## 要件から設計へ、同じ判断条件を引き継ぐ

開発の成果物は、工程が進むたびに形を変えます。利用者の言葉で書いた要求が、画面やデータの設計となり、プログラムと試験の記録へ変わるためです。そのたびに、元の条件が抜け落ちたり、別の意味に変わったりしていないかを確かめます。要件と成果物の対応をたどれることを、トレーサビリティといいます。

機能要件は、予約する、取消す、集計するといった「何ができるか」を表します。非機能要件は、その機能をどの品質や制約の下で提供するかを表します。応答時間、同時利用、信頼性、操作性などが例です。機能があることと、必要な条件で使えることは、別々の確認になります。

たとえば「残数があれば予約できる」という機能だけでは、同時に二人が最後の一つへ申し込んだときの扱いが決まりません。残数の更新をどの単位で確定するかを設計し、同時実行の試験へつなげる必要があります。また「素早く表示する」という品質条件も、何件の同時利用で、どの処理が何秒以内なのかを具体化して、期待する結果を定めます。

### 例題　書類の対応だけでなく、条件の意味を照合する

予約取消しの要件を「利用日の前日まで」と決めたのに、設計書では「利用日当日の9時まで」となっていました。実装が後者の設計どおりに動き、テストも通ったとしても、要件を満たしたとはいえません。設計を試す前提自体が、利用者との合意から変わっているからです。

要件の行、設計の判断条件、その条件を通る試験を対応させると、同じ言葉の意味が保たれているかを調べられます。資料の番号がつながるだけでなく、日付の境界や例外まで同じかを読みます。要件を正式に変える必要があるなら、影響を評価して合意を取り直し、設計・実装・期待結果も一緒に更新します。

以下の本文では、開発の各工程とテストの目的を学びます。境界値と試験記録を作る技能は次の「テスト設計」、データと業務を引き継ぐ技能はその次の「移行と保守」で、別の資料を使って練習します。この章の基本的な説明と例題も、工程全体を見渡すために残しています。

<figure id="ip-development-requirement-record" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 258" width="480" height="387" role="img" aria-label="要件確認票：貸出受付。対象：会員が予約する。条件：残数が1以上。結果：予約番号を発行。例外：残数0なら受付不可" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V233H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">要件確認票：貸出受付</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">対象：会員が予約する</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">条件：残数が1以上</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">結果：予約番号を発行</text><line x1="40" y1="190" x2="280" y2="190" stroke="currentColor" opacity=".4"/><text x="40" y="218" text-anchor="start" font-size="15">例外：残数0なら受付不可</text></g></svg><figcaption>学習用の独自要件票です。「何をするか」に加えて、判断条件と結果を記録すると、後で試験へ対応させられます。</figcaption></figure><figure id="ip-development-verification-window" data-ip-visual-type="timeline"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 283" width="480" height="424.5" role="img" aria-label="成果物を確認し、次の前提にする。要件は0から2,設計は2から5,実装は5から8,確認は8から10" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="24" text-anchor="start" font-size="16">成果物を確認し、次の前提にする</text><line x1="64.0" y1="50" x2="64.0" y2="233" stroke="currentColor" opacity=".16"/><text x="64.0" y="45" text-anchor="middle" font-size="15">0</text><line x1="86.4" y1="50" x2="86.4" y2="233" stroke="currentColor" opacity=".16"/><line x1="108.8" y1="50" x2="108.8" y2="233" stroke="currentColor" opacity=".16"/><text x="108.8" y="45" text-anchor="middle" font-size="15">2</text><line x1="131.2" y1="50" x2="131.2" y2="233" stroke="currentColor" opacity=".16"/><line x1="153.6" y1="50" x2="153.6" y2="233" stroke="currentColor" opacity=".16"/><text x="153.6" y="45" text-anchor="middle" font-size="15">4</text><line x1="176.0" y1="50" x2="176.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="198.4" y1="50" x2="198.4" y2="233" stroke="currentColor" opacity=".16"/><text x="198.4" y="45" text-anchor="middle" font-size="15">6</text><line x1="220.8" y1="50" x2="220.8" y2="233" stroke="currentColor" opacity=".16"/><line x1="243.2" y1="50" x2="243.2" y2="233" stroke="currentColor" opacity=".16"/><text x="243.2" y="45" text-anchor="middle" font-size="15">8</text><line x1="265.6" y1="50" x2="265.6" y2="233" stroke="currentColor" opacity=".16"/><line x1="288.0" y1="50" x2="288.0" y2="233" stroke="currentColor" opacity=".16"/><text x="288.0" y="45" text-anchor="middle" font-size="15">10</text><text x="12" y="82" text-anchor="start" font-size="15">要件</text><rect x="64.0" y="64" width="44.8" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="124" text-anchor="start" font-size="15">設計</text><rect x="108.8" y="106" width="67.2" height="24" fill="var(--blue)" stroke="currentColor" /><text x="12" y="166" text-anchor="start" font-size="15">実装</text><rect x="176.0" y="148" width="67.2" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="208" text-anchor="start" font-size="15">確認</text><rect x="243.2" y="190" width="44.8" height="24" fill="var(--blue)" stroke="currentColor" /><text x="176" y="263" text-anchor="middle" font-size="14">開始からの日数</text></g></svg><figcaption>期間は説明用です。上流へ戻る変更もあり、図の順番だけで手戻りが不要になるという意味ではありません。</figcaption></figure>

<section class="ip-visual-lab" id="ip-development-visual-lab" data-ip-lab aria-labelledby="ip-development-visual-title"><h3 id="ip-development-visual-title">同じ試験結果を、要件と設計へ戻って読む</h3><p>試験が成功したという言葉だけでは、何に対して正しいかが分かりません。三つの記録の対応を変え、最初に直すべき段階を判断します。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-development-choice">変える条件</label><select id="ip-development-choice" data-ip-lab-choice><option value="0">要件と設計が不一致</option><option value="1">設計と実行結果が不一致</option><option value="2">当日の条件は一致</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="実装以前に、要件と設計が異なっています。プログラムの試験が設計どおり通っても、合意した要件を満たす根拠にはなりません。"><figure id="ip-development-case-0" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="予約取消しの照合票。要件：取消しは前日まで。設計：当日の朝も取消可。試験：当日の取消しが成功" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">予約取消しの照合票</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">要件：取消しは前日まで</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">設計：当日の朝も取消可</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">試験：当日の取消しが成功</text></g></svg><figcaption>要件の食い違い</figcaption></figure><p>実装以前に、要件と設計が異なっています。プログラムの試験が設計どおり通っても、合意した要件を満たす根拠にはなりません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="要件と設計は対応していますが、実行結果が設計に合っていません。実装や設定を調べ、修正後に再確認します。" hidden><figure id="ip-development-case-1" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="予約取消しの照合票。要件：取消しは前日まで。設計：当日は取消不可。試験：当日の取消しが成功" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">予約取消しの照合票</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">要件：取消しは前日まで</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">設計：当日は取消不可</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">試験：当日の取消しが成功</text></g></svg><figcaption>設計と実装の食い違い</figcaption></figure><p>要件と設計は対応していますが、実行結果が設計に合っていません。実装や設定を調べ、修正後に再確認します。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="この記録は当日の拒否条件に適合します。ただし前日の受付や、返金など他の条件まで確認済みとはしません。" hidden><figure id="ip-development-case-2" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="予約取消しの照合票。要件：取消しは前日まで。設計：当日は取消不可。試験：当日の取消しは拒否" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">予約取消しの照合票</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">要件：取消しは前日まで</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">設計：当日は取消不可</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">試験：当日の取消しは拒否</text></g></svg><figcaption>要件どおりに動く</figcaption></figure><p>この記録は当日の拒否条件に適合します。ただし前日の受付や、返金など他の条件まで確認済みとはしません。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>要件と設計が不一致</dt><dd>実装以前に、要件と設計が異なっています。プログラムの試験が設計どおり通っても、合意した要件を満たす根拠にはなりません。</dd><dt>設計と実行結果が不一致</dt><dd>要件と設計は対応していますが、実行結果が設計に合っていません。実装や設定を調べ、修正後に再確認します。</dd><dt>当日の条件は一致</dt><dd>この記録は当日の拒否条件に適合します。ただし前日の受付や、返金など他の条件まで確認済みとはしません。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## テストごとの役割

<a class="lesson-term" data-lesson-term href="#lesson-term-unit-test">単体テスト</a>は個々の部品、結合テストは部品間の連携、システムテストは全体の要件への適合を確かめます。<a class="lesson-term" data-lesson-term href="#lesson-term-acceptance-test">受入テスト</a>では利用者等が受入条件を確認します。ブラックボックステストは入出力の仕様、ホワイトボックステストは内部構造に着目します。変更後に既存機能への影響を調べるのが<a class="lesson-term" data-lesson-term href="#lesson-term-regression-test">回帰テスト</a>です。

## 例：入力できる年齢が18〜65の画面

<a class="lesson-term" data-lesson-term href="#lesson-term-boundary-value-analysis">境界値分析</a>なら17、18、65、66などを調べます。<a class="lesson-term" data-lesson-term href="#lesson-term-equivalence-partitioning">同値分割</a>では有効範囲・低すぎる範囲・高すぎる範囲などの代表値を選びます。正常な値だけでなく空欄、文字、重複、権限外操作も検討します。テストが通っても、想定していない欠陥が一切ないとは証明できません。

## 移行と保守

一斉移行、段階移行、並行稼働には費用とリスクの違いがあります。データ変換の検証、バックアップ、切戻し条件、連絡体制を用意します。保守には不具合修正だけでなく、環境変化への適応、性能や機能の改善、将来の不具合を防ぐ対応などがあります。<a class="lesson-term" data-lesson-term href="#lesson-term-configuration-management">構成管理</a>は版と変更を追跡し、どの状態を検証したかを明確にします。

<span id="depth-development-requirements"></span>
## 要求をテストできる形にする

市の講習予約サイトを作るとします。「住民が予約を取り消せる」は機能要件です。何ができるかを示しています。「受付開始時に300人が同時に使っても、検索の95％が2秒以内に終わる」は非機能要件です。機能の有無だけでは測れない性能の水準を定めています。運用時間帯や同時接続数を決めずに「速いこと」と書くと、開発側と利用側で合格とみなす条件が変わります。

同じ予約取消でも、制度担当者と共同レビューをすると「締切前の本人の取消だけを受け付け、取消後に空き枠を一つ戻す」という条件が出てきます。設計では、画面、予約処理、予約データの分担と、互いに受け渡す項目を決めます。詳細設計では、締切をどの時点で判定し、予約の状態がどう変わるかまで決めます。設計で決めた条件をコードにし、条件の境界で実際に正しく分岐するかを調べます。

<span id="depth-development-quality"></span>
## 「動く」の中身を四つに分ける

講習サイトの受入れで、予約取消ができたとします。これは必要な機能を備えていることの証拠です。それでも「使える」の判断には別の観点が要ります。300人が同時に操作したときの処理時間は効率性、初めて使う住民が案内なしに取消ボタンを見つけられるかは使用性、担当システムが一時停止しても再開後に予約を失わず処理を続けられるかは信頼性に関わります。

例えば試験の結果、取消は仕様どおりで、300人利用時にも95％が2秒以内でした。一方、初めて操作した20人のうち12人しか所定の手順を終えられませんでした。機能と応答時間には合格しても、使用性を「20人中18人以上が案内なしで完了」と定めたなら、その条件は未達です。改善するには、回答時間をさらに短くする前に、どの画面で操作が止まったか観察し、操作名や案内の置き方を見直します。

同じ「確認」でも、設計どおりに実装されたかと、利用者が意図した業務を達成できるかでは問いが違います。規則どおり画面を作っていても、取消後に窓口で再案内する手順を完了できないなら、業務で使う妥当性の確認では課題が残ります。確認する目的に合わせて、使うデータ、利用者、期待する結果を変えます。

<span id="depth-development-test"></span>
## 故障の範囲に合わせてテストを選ぶ

<figure id="ip-development-test-scope"><svg viewBox="0 0 330 210" width="330" height="210" style="display:block;max-width:100%;height:auto" role="img" aria-label="テストの観察範囲。単体は判定部品、結合は画面と判定と台帳の連携、受入れは受付業務全体"><rect x="5" y="5" width="320" height="199" rx="12" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-dasharray="5 4"/><text x="17" y="30" fill="currentColor" font-size="14">受入れ：職員が受付業務を完了できるか</text><rect x="17" y="50" width="296" height="131" rx="9" fill="none" stroke="currentColor"/><text x="28" y="75" fill="currentColor" font-size="14">結合：画面・判定・台帳がつながるか</text><g text-anchor="middle" font-size="14" fill="currentColor"><text x="54" y="127">画面</text><text x="165" y="127">判定</text><text x="275" y="127">台帳</text><text x="165" y="157">単体：締切条件</text></g><rect x="105" y="90" width="120" height="77" rx="6" fill="currentColor" fill-opacity=".09" stroke="currentColor"/><path d="M71 122h25m-7-5 7 5-7 5m143-5h25m-7-5 7 5-7 5" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>同じ予約取消でも、判定部品、部品間の連携、利用現場の業務では、それぞれ確認する範囲が異なります。</figcaption></figure>

締切を「当日17:00より前」とします。16:59は受付、17:00と17:01は拒否です。単体テストで時刻の条件を確認できても、取消処理と台帳更新が別部品なら、両方が連携して空き枠を正しく戻すかは結合テストで確かめます。システム全体のテストでは、接続数や応答時間などの要件も測ります。利用部門は受入れテストで、利用者が取消を完了し、職員が実際の手順で空き枠を再案内できるかを確認します。実装者のテストが全て通っていても、実際の業務に必要な手順が要件から漏れていれば、受入れで見つかります。

「画面では取消済みだが、台帳に枠が戻らない」という障害を直した場合、修正箇所だけ確認すると、取消と共通の台帳処理を使う新規予約の異常を見逃します。修正の影響で既存の機能が壊れていないかを確かめるのが回帰テストです。設計書やコードを読んで誤りを探すレビューは実行前にも行えます。テストで誤りを再現できたら、デバッグで原因を特定して修正します。

ブラックボックステストは、内部のコードを見ず、入力に対する結果を要件と照合します。たとえば17:00の拒否を画面で確認します。ホワイトボックステストでは内部の処理を見て、締切判定で通る分岐と、本人確認に失敗した場合の分岐をどちらも実行する入力を考えます。「単体か結合か」は観察範囲の区別です。「ブラックボックスかホワイトボックスか」は、テスト条件を作るときに内部構造を使うかの区別です。

### 実績を評価して受入れと移行を決める

負荷テストでは、想定した負荷でサービスがどう動くかを調べます。300人が同時接続した状態で検索100件を測り、2秒以内が93件なら実績は93％です。平均応答時間が1.5秒でも、目標は「95％が2秒以内」なので未達です。テスト計画に接続数・測定対象・判定基準を記録しておくと、結果の解釈がぶれません。

移行ではデータをコピーするだけでなく、件数と合計値の突合、利用部門の訓練、操作マニュアル、切替手順、失敗時に元へ戻す条件を決めます。導入後に制度が変わり、締切の扱いを改めるのは保守です。変更した条件の確認に加え、以前から動いていた予約処理の回帰テストも行います。

<span id="depth-development-estimate"></span>
## 規模、工数、期間を分けて見積もる

前の講習サイトが100機能ポイント、実績80人日だったとします。ファンクションポイント（機能ポイント）は、入力・出力など利用者から見える機能を基に規模を表す指標です。この規模を使って見積もる方法をファンクションポイント法と呼びます。同じ生産性を仮定すると、125機能ポイントの新システムは 80 ÷ 100 × 125 ＝ 100人日です。ここでの生産性は 100 ÷ 80 ＝ 1.25機能ポイント／人日なので、125 ÷ 1.25 でも100人日と確かめられます。

2人なら常に50日で終わるとは限りません。担当者を増やしても、要件合意や受入れを前倒しできない場合があります。また、外部の台帳との接続に不慣れなら、過去と同じ生産性の前提を見直します。過去の類似案件と比較して違いを補正するのが類推見積りです。チーム内で作業の大きさを基準作業と比べる相対見積りは、実績で換算根拠を作るまで、点数だけから納期を確定できません。

<span id="worked-management-transfer"></span>

## 同じ予約条件を、設計とテスト結果までたどる

「一つの講座には、利用者一人につき有効な予約を一件まで登録できる」という要件があるとします。利用者は複数の講座を予約できます。また、一度取り消した講座を改めて予約することも認めます。この二つの条件を省くと、重複を防ごうとして正しい予約まで拒否する設計になることがあります。

| 確かめたい条件 | 事前にある記録 | 操作と期待する結果 |
| --- | --- | --- |
| 同じ講座の重複 | 利用者U・講座Aの有効予約 | UがAを再予約すると拒否する |
| 講座が違う | 利用者U・講座Aの有効予約 | Uが講座Bを予約すると登録する |
| 取消し後の再予約 | 利用者U・講座Aの取消済み予約 | UがAを予約すると新しい有効予約を登録する |
| ほかの利用者 | 利用者U・講座Aの有効予約 | 利用者VがAを予約すると登録する |

重複確認の部品だけなら、入力された利用者ID・講座ID・予約状態を使った判定を調べます。画面と登録処理をつないだテストでは、画面から送ったIDが判定と保存まで正しく渡るかを確認します。システム全体では、同時刻の操作や取消しとの組合せも要件に照らします。最後に、利用者側が合意した条件で受入れを判断します。四つの行が通ったという結果に加え、どの版、どのデータ、どの操作で確認したかを残すと、変更後の回帰テストにも使えます。

### 変更した要件から、追加すべきテストを考える

新しく「同じ講座でも開催日が違えば予約できる」と決まりました。利用者IDと講座IDの一致だけで拒否する実装のままでよいでしょうか。

<details>
<summary>判断と確認の順を読む</summary>
<p>開催日の違う予約まで拒否するため、そのままでは新しい要件を満たしません。重複とするキーに開催日を含めるなど、設計と実装を見直します。同じ利用者・講座で開催日だけを変えたケースを追加し、同日なら拒否、別日なら許可と確認します。さらに取消し後の再予約など、変更で影響を受ける既存の条件も再確認します。</p>
</details>

<span id="depth-development-practice"></span>
### 自分で解く：現地発券機の連携

発券機には、金額を計算する部品と、発行済み券を保存する部品があります。個々のテストには合格しましたが、値引券を使うと、画面には値引後の金額、保存記録には値引前の金額が残ります。最初に追加するテストと、修正後にもう一度確かめる処理を考えてください。

<details><summary>解答と考え方</summary><p>金額計算から保存までを通す結合テストを追加します。両方が受け渡す項目について、値引後の金額を保存するという期待結果を用意します。修正後は値引券のない券も発行し、従来の金額が正しく保存されるかを回帰テストで確かめます。現地で販売を締め、保存された明細を職員が照合する業務全体は、受入れで別に確認できます。</p></details>

出典：[IPA ITパスポート試験シラバス Ver.6.5、項目25（pp.27–28）](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf#page=31)


## 要求から受入まで、同じ条件を追う

図書の予約サービスを作るとします。利用者が予約できることは機能要求で、同時利用者が増えても応答が極端に遅くならないことは非機能要求です。要求の段階で対象と合格条件を決め、設計では画面、データ、機能の受渡しに分けます。実装後にどの試験がどの要求を確かめるかを追えるようにします。

貸出上限を5冊とすると、4、5、6冊の試験で境界の判定を確認できます。判定処理自体は単体テスト、予約から通知へ渡す情報は結合テスト、全体が業務条件を満たすかはシステムテスト、利用部門が引渡しを判断する場面は受入テストです。同じ「予約が成功した」という結果でも、試験の目的が違えば確認する範囲は変わります。

新しい予約ルールを入れるとき、変更箇所だけが動いても取消処理が壊れることがあります。以前正常だった操作も選び直し、変更で劣化していないか回帰テストで確かめます。運用引継ぎでは利用手順と障害時の連絡先、復旧方法を残します。

<figure id="ip-development-requirement-acceptance"><svg viewBox="0 0 422 74" width="422" height="74" style="max-width:100%;height:auto" role="img" aria-label="要求と受入確認, 要求, 予約できる, 実装, 予約処理, 受入, 利用部門で確認"><g fill="currentColor" text-anchor="middle" font-size="13"><rect x="4" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="68" y="32">要求</text><text x="68" y="51">予約できる</text><rect x="147" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="211" y="32">実装</text><text x="211" y="51">予約処理</text><rect x="290" y="10" width="128" height="54" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor" /><text x="354" y="32">受入</text><text x="354" y="51">利用部門で確認</text></g><path d="M134 37h11m-4-4 4 4-4 4m136-4h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption>承認した要求を、受入時に検証できる条件に落とし込みます。</figcaption></figure>

<details><summary>機能が一つずつ正常なら、連携も正常？</summary><p>機能間のデータ形式や呼出し順は別に確認します。連携を見る試験が結合テストです。</p></details>

<span id="textbook-development"></span>

## 教科書演習：要件、設計、テストを一つの表で照合する

地域の学習室に「予約の取消しを受け付け、席を次の利用者に開放する」機能を作ります。受付係が「利用者本人が、開始の2時間前まで取り消せるようにしたい」と話しました。この一文から設計に進む前に、開始が15時なら13時ちょうどを含むのか、担当者が本人の代わりに操作できるのか、空いた席をいつ表示するのかを確認します。関係者がこの場で同じ事例を読み合わせるのが共同レビューです。あいまいなまま実装すると、操作を試しても、どの結果を合格とすべきか決まりません。

合意した条件を「本人のみ、開始の120分前ちょうどを含む。取消しを確定した場合は同じ予約で席を二度戻さない」とします。システム設計では、利用者画面、予約管理、空席一覧の責任分担と受渡しを決めます。詳細設計では、時刻の比較条件、取消済みの扱い、画面に返す結果を具体化します。実装前に「取消しの完了表示が出たのに空席一覧が更新されない場合はどうするか」まで合意しておくと、画面だけが成功したように見える不整合を防げます。

| 要件 | 設計で決めること | 結果として確認すること |
|---|---|---|
| 120分前ちょうどまで受け付ける | 現在時刻と締切時刻を同じ基準で比較する | 開始15時なら12:59と13:00は受付、13:01は拒否 |
| 本人の操作に限る | 予約の所有者とログイン中の利用者を照合する | 同じ時刻の他人の操作は拒否し、予約を変更しない |
| 席を二重に戻さない | 予約状態と在庫更新を一体として扱う | 同じ操作を繰り返しても、空席数の増加は1回分 |
| 混雑時も結果を表示する | 計測対象と件数を定める | 指定負荷の下で応答時間の基準を満たす |

<span id="textbook-development-testing"></span>

### 例題：同じ不具合を異なる視点で調べる

上の要件で13時ちょうどの操作が拒否されました。開発者が分岐を読むと、設計では「以下」とした比較をコードでは「未満」にしていました。分岐の通過を意識して入力を選ぶのがホワイトボックステストです。コードレビューはテストを実行せず、比較式などを人が読んで誤りを見つけます。デバッグは再現条件と原因を調べて修正する活動です。修正後は境界での動作を確認し、別の日時や代理操作の拒否まで壊れていないか回帰テストで調べます。

受入れを行う職員は、コードを見ず、合意した条件と画面・空席の結果を比べます。これはブラックボックスの見方です。「ブラックボックス＝受入れ、ホワイトボックス＝単体」という対応ではありません。単体や結合は何をまとめて試すかを表し、白箱・黒箱は何を手掛かりに試験を設計するかを表します。たとえば時刻判定部品を単体で呼び、入力と出力だけで境界を試す方法もあります。

<span id="textbook-development-load"></span>

### 例題：平均値だけで負荷テストを合格にしない

要件は「1分あたり80件の操作が来ても、操作の95％以上が2秒以内に終了する」です。100件を計測し、平均は1.6秒、2秒以内は93件でした。95％の分母は件数100なので合格には95件以上が必要です。93件では平均が良くても未達です。さらに試験環境の操作量が毎分60件であれば、80件の条件で計り直します。数値だけでなく計画した負荷を再現したかを見ます。

<span id="textbook-development-maintenance"></span>

### 運用開始後の変更を保守で扱う

開設後、外部サービスが通知に使うデータ形式を変更し、旧形式では結果が届かなくなりました。通知仕様に合わせて変換を直し、変更する部品の動作だけでなく、予約確定や取消しの従来の流れも回帰テストで確認します。この仕事は新システムの受入れではなく、稼働中の機能を使い続けるための保守です。変更後の障害に備えて、導入前の状態と判断条件も記録します。

<span id="textbook-development-migration"></span>

<span id="ip-development-new-worked-example"></span>

### 移行件数が合っても、受入れ前に照合する

移行の確認では、件数と対応関係の両方を調べます。件数が合うと、全体として同じ数だけ記録されていることが分かります。個々の記録を確かめるには、予約番号など、1件を特定できるキーを使い、旧環境と新環境で日時や状態を比較します。

例えば、旧環境の予約番号が A101、A102、A103、新環境が A101、A102、A102 だとします。どちらも3件ですが、A103が欠け、A102が重複しています。まず予約番号の違いを調べます。次に、予約番号がそろった状態でも、予約日や有効・取消しの状態が変わっていないかを確認します。予約番号が一致しても、取消し済みの予約を有効と取り込めば、当日の受付に影響が出るためです。

受入れを判断するときは、要件に基づく合格条件に戻ります。異常があれば移行記録と変換手順を照合し、修正して再試験します。旧環境へ戻す条件や、その間の更新をどう記録するかも、切替えの前に決めておきます。

<figure id="ip-development-worked-evidence">
<figcaption id="ip-development-worked-evidence-caption">受入れ判定に必要な照合</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-development-worked-evidence-caption">
<table>
  <thead>
    <tr><th scope="col">調べるもの</th><th scope="col">見つけられること</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">旧・新の件数</th><td>件数の増減を検出できる。欠落と重複が相殺されると件数は一致する。</td></tr>
    <tr><th scope="row">予約番号の集合と重複</th><td>移行元にしかない番号と、移行先で複数回現れる番号を分けて探す。</td></tr>
    <tr><th scope="row">番号ごとの日時・状態</th><td>件数と番号が一致した後に、予約日や取消し状態の変換を確かめる。</td></tr>
  </tbody>
</table>
</div>
</figure>

<section class="guided-lesson" id="guided-ip-development" aria-labelledby="guided-ip-development-title">
<h3 id="guided-ip-development-title">途中で確認　件数も番号も合った後の照合</h3>
<p id="guided-ip-development-prompt">旧環境と新環境で予約件数と予約番号が一致し、番号の重複もありません。新環境では取消し済みの数件が有効になっていると疑われます。受入れ判断の前に何を調べますか。</p>
<form data-guided-practice data-expected="b" data-guided-hint="" aria-labelledby="guided-ip-development-title" aria-describedby="guided-ip-development-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label class="quiz-option"><input type="radio" name="answer" value="a" data-guided-hint="予約の欠落がなくても、一件ずつの状態は変わることがあります。"> 全件数をもう一度数える。</label>
<label class="quiz-option"><input type="radio" name="answer" value="b" data-guided-hint=""> 同じ予約番号ごとに、移行前後の状態を照合する。</label>
<label class="quiz-option"><input type="radio" name="answer" value="c" data-guided-hint="応答時間は非機能要件の確認に使います。今回は予約の状態を調べます。"> 画面を開く時間だけを測る。</label>
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>予約番号で旧環境と新環境を対応付け、同じ予約の状態を比較します。件数や番号だけでは状態の変換結果が分かりません。差があれば、変換規則を修正し、取消し済みと有効の両方を再試験します。</p>
</details>
</section>

### 自分で解く：移行した翌日の食い違い

旧受付から200件を移行し、件数も200件と一致しました。しかし無作為に照合した一件で、利用時刻が元記録からずれていました。職員が業務を開始できるか判断するには何を確認するべきでしょうか。

**解き方。** 件数の一致から分かるのは行の総数だけです。時刻は予約の使い方を決めるので、合意した移行条件に照らし、発生日・時間帯や元データの形式別に差を確認します。原因と影響範囲が分からないまま受入れを確定しません。新環境で再移行して元記録と比較し、業務手順を実際に試します。切替判定の期限までに条件を満たせなければ、事前に合意した切戻し手順を使います。利用者への説明や窓口職員の操作訓練は、データの一致だけでは代替できません。

## まとめ

どの要件をどのテストで確かめるかを結び付けます。納品だけを終点にせず、運用と変更、移行に失敗した場合まで考えましょう。
