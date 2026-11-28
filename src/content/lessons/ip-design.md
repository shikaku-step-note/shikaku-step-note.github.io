---
{
  "stableId": "ip-design",
  "qualification": "it-passport",
  "title": "情報デザインと使いやすい画面",
  "description": "情報の構造と見た目の役割を説明する。アクセシビリティと誤操作防止を考える。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 58,
  "minutes": 68,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 19,
  "syllabus": [
    50,
    51
  ],
  "objectives": [
    "情報の構造と見た目の役割を説明する",
    "アクセシビリティと誤操作防止を考える"
  ],
  "prerequisite": "特別な画面設計の経験は不要です。画面を使って作業する目的から説明します。",
  "keywords": [
    "UI",
    "UX",
    "アクセシビリティ",
    "ユーザビリティ"
  ],
  "glossary": [
    {
      "term": "UI",
      "definition": "利用者とシステムが情報や操作をやり取りする接点。"
    },
    {
      "term": "UX",
      "definition": "製品やサービスの利用を通じて得られる体験。"
    },
    {
      "term": "アクセシビリティ",
      "definition": "障害のある人を含め、情報や機能にアクセスして利用できること。"
    },
    {
      "term": "ユーザビリティ",
      "definition": "特定の利用者が目的を達成する際の有効さ、効率、満足などに関係する性質。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ui",
      "term": "UI"
    },
    {
      "id": "ux",
      "term": "UX"
    },
    {
      "id": "accessibility",
      "term": "アクセシビリティ"
    },
    {
      "id": "usability",
      "term": "ユーザビリティ"
    },
    {
      "id": "latch",
      "term": "LATCH",
      "definition": "情報の並べ方を考えるための枠組みです。場所、アルファベット順、時間、分類、階層の五つの軸があります。"
    },
    {
      "id": "pictogram",
      "term": "ピクトグラム",
      "definition": "施設や行動などを簡潔な図記号で伝えるものです。伝わり方は読み手の知識や文化にも左右されます。"
    }
  ]
}
---

## 情報を見つけ、理解し、使えるようにする

情報デザインは、受け取る人が目的に必要な情報を見つけ、意味を理解して使えるよう整理することです。関係する項目を近くに置く近接、位置をそろえる整列、同じ意味へ同じ表現を使う反復、違いや優先度を目立たせる対比で、関係を読み取りやすくします。

探す手掛かりによって並べる軸も変わります。施設を探すなら場所、締切なら時間、製品を比較するなら分類が役立ちます。<a class="lesson-term" data-lesson-term href="#lesson-term-latch">LATCH</a>は場所、アルファベット、時間、分類、階層という整理の軸です。情報と利用者の作業に合う軸を選びます。

## 人とシステムの接点

<a class="lesson-term" data-lesson-term href="#lesson-term-ui">UI</a>はボタンや入力等の接点、<a class="lesson-term" data-lesson-term href="#lesson-term-ux">UX</a>は利用を通じた体験です。GUIは図形等を用い、CLIは文字による命令を使います。入力と結果の対応、操作の手掛かり、状態のフィードバック、一貫性が重要です。<a class="lesson-term" data-lesson-term href="#lesson-term-usability">ユーザビリティ</a>は特定の利用者が目的を達成する際の有効さ・効率・満足等に関係します。

## 多様な利用者へ配慮する

ユニバーサルデザインはできるだけ多くの人が使いやすい設計を目指します。<a class="lesson-term" data-lesson-term href="#lesson-term-accessibility">アクセシビリティ</a>では障害のある人を含め情報や操作へアクセスできるようにします。色だけに意味を依存させず、文字や記号も使います。キーボード操作、読み上げのラベル、十分なコントラスト、拡大時の配置を考えます。<a class="lesson-term" data-lesson-term href="#lesson-term-pictogram">ピクトグラム</a>も説明なしで全員に伝わるとは限りません。

## 例：記録の削除画面

「実行」だけのボタンより「学習記録を削除」のように対象を明示します。取り消せない操作では影響と確認を示し、キャンセルできるようにします。エラー時には色だけでなく原因と修正方法を示し、入力を失わないようにします。ユーザテストでは想定利用者が実際に目的を達成できるか観察します。


<span id="ip-design-upgrade-teaching"></span>

## 画面の評価は、利用者が仕事を終えられるかで行う

画面の分かりやすさは、色や余白が整っているかだけでは決まりません。利用者が探す情報を見つけ、正しい操作を選び、誤ったときも戻れることが必要です。画面の見た目を変えた後は、どの作業の何が改善したかを確かめます。

基本例は予約人数の入力です。0人では予約できないとき、赤い枠だけでは、必須入力なのか、数字の形式なのか、人数の範囲なのかが伝わりません。「1～6人で入力してください」と欄の近くに示せば、利用者は変更する値を判断できます。説明を理解した後に同じ操作をやり直せるよう、ほかの入力を残すことも必要です。

次は、予約を取り消す操作です。「実行」という名前だけでは対象が曖昧なので、「この予約を取り消す」と操作と対象を示します。取り消し前には影響を確認できるようにし、キャンセルして元の画面へ戻れる状態を用意します。誤操作を防ぐことと、すべての操作に確認画面を足すことは同じではありません。影響の小さい操作まで繰り返し止めると、確認を読まずに進む原因にもなります。

応用では、改善案を同じ作業で比較します。各10人が予約変更を試して、A案で4人、B案で9人が完了したなら、B案はこの条件で完了率が高いと分かります。ただし時間、迷った場所、支援技術での操作などは別の観察です。少人数の結果だけから、どの利用者にも必ず使いやすいとは断定しません。

<figure id="ip-design-screen-layout" data-ip-visual-type="artifact"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="架空の予約画面。入力箇所、誤りの内容、修正方法の位置関係を比較します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="28" y="17" width="304" height="204" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="46" y="47" font-size="21" text-anchor="start" fill="currentColor">予約内容の変更</text><text x="46" y="83" font-size="18" text-anchor="start" fill="currentColor">人数</text><rect x="45" y="95" width="190" height="37" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="59" y="121" font-size="21" text-anchor="start" fill="currentColor">0</text><rect x="217" y="164" width="96" height="35" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="265" y="188" font-size="17" text-anchor="middle" fill="currentColor">確認する</text><text x="45" y="155" font-size="18" text-anchor="start" fill="currentColor">1～6人で入力してください</text></svg><figcaption>架空の予約画面。入力箇所、誤りの内容、修正方法の位置関係を比較します。</figcaption></figure>

<section class="ip-visual-lab" data-ip-lab id="ip-design-visual-lab"><h3>エラーを読んで修正できる画面を比べる</h3><p>見た目の違いから、利用者がどの情報を得られるようになるかを説明してください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-design-case-0"><input id="ip-design-case-0" type="radio" name="ip-design-case" value="0" data-ip-lab-choice checked>記号だけのエラー</label><label for="ip-design-case-1"><input id="ip-design-case-1" type="radio" name="ip-design-case" value="1" data-ip-lab-choice>欄の近くで理由を示す</label><label for="ip-design-case-2"><input id="ip-design-case-2" type="radio" name="ip-design-case" value="2" data-ip-lab-choice>理由と入力保持を示す</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="記号だけでは、どの値がなぜ不適切か分かりません。色や記号に加え、入力条件を文字で伝える必要があります。"><figure id="ip-design-error-0" data-ip-visual-type="artifact"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="架空の予約画面。入力箇所、誤りの内容、修正方法の位置関係を比較します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="28" y="17" width="304" height="204" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="46" y="47" font-size="21" text-anchor="start" fill="currentColor">予約内容の変更</text><text x="46" y="83" font-size="18" text-anchor="start" fill="currentColor">人数</text><rect x="45" y="95" width="190" height="37" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="59" y="121" font-size="21" text-anchor="start" fill="currentColor">0</text><rect x="217" y="164" width="96" height="35" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="265" y="188" font-size="17" text-anchor="middle" fill="currentColor">確認する</text><text x="253" y="121" font-size="26" text-anchor="start" fill="currentColor">!</text></svg><figcaption>架空の予約画面。入力箇所、誤りの内容、修正方法の位置関係を比較します。</figcaption></figure><p>記号だけでは、どの値がなぜ不適切か分かりません。色や記号に加え、入力条件を文字で伝える必要があります。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="誤りの欄の近くに条件を書くと、原因と直し方を同じ場所で確認できます。実際の実装ではラベルやエラーを入力欄へ関連付けます。" hidden><figure id="ip-design-error-1" data-ip-visual-type="artifact"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="架空の予約画面。入力箇所、誤りの内容、修正方法の位置関係を比較します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="28" y="17" width="304" height="204" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="46" y="47" font-size="21" text-anchor="start" fill="currentColor">予約内容の変更</text><text x="46" y="83" font-size="18" text-anchor="start" fill="currentColor">人数</text><rect x="45" y="95" width="190" height="37" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="59" y="121" font-size="21" text-anchor="start" fill="currentColor">0</text><rect x="217" y="164" width="96" height="35" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="265" y="188" font-size="17" text-anchor="middle" fill="currentColor">確認する</text><text x="45" y="155" font-size="18" text-anchor="start" fill="currentColor">1～6人で入力してください</text></svg><figcaption>架空の予約画面。入力箇所、誤りの内容、修正方法の位置関係を比較します。</figcaption></figure><p>誤りの欄の近くに条件を書くと、原因と直し方を同じ場所で確認できます。実際の実装ではラベルやエラーを入力欄へ関連付けます。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="正しい欄まで消さずに修正できることも操作のしやすさです。入力保持、キーボード移動、拡大時の表示を組み合わせて確かめます。" hidden><figure id="ip-design-error-2" data-ip-visual-type="artifact"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="架空の予約画面。入力箇所、誤りの内容、修正方法の位置関係を比較します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="28" y="17" width="304" height="204" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="46" y="47" font-size="21" text-anchor="start" fill="currentColor">予約内容の変更</text><text x="46" y="83" font-size="18" text-anchor="start" fill="currentColor">人数</text><rect x="45" y="95" width="190" height="37" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="59" y="121" font-size="21" text-anchor="start" fill="currentColor">0</text><rect x="217" y="164" width="96" height="35" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="265" y="188" font-size="17" text-anchor="middle" fill="currentColor">確認する</text><text x="45" y="155" font-size="15" text-anchor="start" fill="currentColor">人数は1～6人。ほかの入力は保持</text></svg><figcaption>架空の予約画面。入力箇所、誤りの内容、修正方法の位置関係を比較します。</figcaption></figure><p>正しい欄まで消さずに修正できることも操作のしやすさです。入力保持、キーボード移動、拡大時の表示を組み合わせて確かめます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>記号だけのエラー</dt><dd>記号だけでは、どの値がなぜ不適切か分かりません。色や記号に加え、入力条件を文字で伝える必要があります。</dd><dt>欄の近くで理由を示す</dt><dd>誤りの欄の近くに条件を書くと、原因と直し方を同じ場所で確認できます。実際の実装ではラベルやエラーを入力欄へ関連付けます。</dd><dt>理由と入力保持を示す</dt><dd>正しい欄まで消さずに修正できることも操作のしやすさです。入力保持、キーボード移動、拡大時の表示を組み合わせて確かめます。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<figure id="ip-design-usability-results" data-ip-visual-type="graph"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="同じ課題を10人ずつ試したときの完了人数。見た目の好みとは分け、未完了の理由も観察します。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M42 16v165h292" fill="none" stroke="currentColor" stroke-width="2"/><text x="34" y="188" font-size="16" text-anchor="end" fill="currentColor">0</text><rect x="65.0" y="126.0" width="56" height="54.0" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="65.0" y="115.0" font-size="18" text-anchor="start" fill="currentColor">4</text><text x="65.0" y="210" font-size="16" text-anchor="start" fill="currentColor">案A</text><rect x="151.67" y="58.5" width="56" height="121.5" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="151.66666666666669" y="47.5" font-size="18" text-anchor="start" fill="currentColor">9</text><text x="151.66666666666669" y="210" font-size="16" text-anchor="start" fill="currentColor">案B</text><rect x="238.33" y="72.0" width="56" height="108.0" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="238.33333333333334" y="61.0" font-size="18" text-anchor="start" fill="currentColor">8</text><text x="238.33333333333334" y="210" font-size="16" text-anchor="start" fill="currentColor">案C</text></svg><figcaption>同じ課題を10人ずつ試したときの完了人数。見た目の好みとは分け、未完了の理由も観察します。</figcaption></figure>


## まとめ

見た目の統一だけでなく、目的達成、誤操作からの回復、多様な操作方法を含めて設計します。

## 誤りの場所と直し方が分かる画面にする

申込フォームで郵便番号に誤りがあるとき、欄を赤くするだけでは、色が見分けにくい利用者や読み上げでは原因が分かりません。欄と結び付いた説明で「7桁の数字を入力してください」のように直し方を伝えます。入力した他の項目を消さず、修正後に再送できる状態を保ちます。

画面の情報設計では、利用者が何をしに来たかから順序を決めます。取消手続が検索結果から見つからないとき、リンクを増やす前に、利用者が使う語と分類名のずれを調べます。キーボードで上から移動したときにも順序が意味を持ち、選択中の場所が分かるようにします。操作対象の大きさや文字の拡大も確認します。

使いやすさの評価では、対象者に「予約を変更する」など同じ課題を与え、完了した割合、迷った箇所、時間を記録します。担当者の好みだけで色や配置を選ぶより、どこで行動が止まったかを調べると改善に結び付きます。

<details><summary>エラー表示の赤を青に変えれば十分？</summary><p>色だけに頼る問題は残ります。場所と直し方を文字でも示し、支援技術からも分かるようにします。</p></details>

<span id="ip-design-source-reasoning"></span>

## 画面の記録から、利用者が止まった箇所を改善する

改善ではクリック数に加え、目的を達成できたか、どこで戻ったかを観察します。イベント申込みの試用で、三人が人数を入力した後に進めなくなった例です。

| 表示 | 観察した行動 | 課題 |
| --- | --- | --- |
| 人数欄に赤い印だけ | ほかの欄を入力し直す | 誤りの内容が伝わらない |
| 画面上部にエラー | 修正先を探して上下に移動 | 表示と修正先が離れている |
| 再表示で全入力が空欄 | 申込みを中断 | 不要な再入力が生じる |

人数欄へ「1〜4人で入力してください」と条件を示し、誤りがあれば同じ欄の近くへ原因と修正例を出します。ほかの入力を保ち、人数欄へ戻れるようにすれば直す範囲が分かります。色に加え、文字でも場所と条件を伝えます。

改善後は同じ課題を試し、条件が読めるか、キーボードで戻れるかを確かめます。ボタンを大きくしただけで、原因まで解決したとは判断できません。

**新しい誤りを診断する。** 「4人」なら失敗し、「4」なら成功しました。表示と受け付け方をどう見直しますか。

<details><summary>解答と再確認を読む</summary>
<p>単位を欄の外へ置いて「数字のみ、例：4」と伝える方法や、許される表記として単位を処理する方法を検討します。どの表記を受け付けるかを決め、それ以外には原因と修正例を示します。修正後は4と4人の両方で、決めた動作になるか試します。</p>
</details>

## 申込画面を、入力して直せる順に設計する

講習申込で、希望日を1日だけ選び、必要な配慮を複数選べるようにします。希望日はラジオボタンで選択数を1つにし、配慮はチェックボックスで複数選択できるようにします。選択肢が多ければ一覧や検索も検討します。色だけで必須項目を示すと、配色を区別しにくい人には伝わりません。「必須」と表示して項目名に結び付けます。入力後に誤りが見つかったら、どの項目をどう直すかを伝え、他の入力を保持するとやり直しが減ります。

<figure id="ip-design-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="希望日：候補から1日選択、配慮：必要なものを複数選択、確認：入力内容と変更先を表示、誤りがあれば該当項目へ戻る"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">希望日：候補から1日選択</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">配慮：必要なものを複数選択</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">確認：入力内容と変更先を表示</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">誤りがあれば該当項目へ戻る</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>入力順と、問題が見つかったときに戻る先を一緒に設計します。</figcaption></figure>

## 同じ情報でも、探したい目的で並べ方を変える

講座を「会場から探したい」人には場所別、「空いている日から探したい」人には時系列が使いやすくなります。LATCHは位置・アルファベット順・時間・分類・階層という整理の観点です。主目的が異なる利用者に同じ一覧だけを強制せず、実際の探し方を観察して入口を選びます。資料一覧では見出しを近くに置き、同種の項目を揃え、注意事項と本文の違いを文字でも示します。近接・整列・反復・対比は、見た目をそろえるだけでなく関係を読み取る手掛かりです。

人間中心設計では、利用状況を調べ、利用者が達成する課題を決め、試作し、実際の課題を使って評価・改善します。例えばマウスとキーボードで申込を完了できるかを確認し、キーボードだけで日付を変更できなければその操作を修正します。評価に使うのは見栄えの感想だけではなく、完了できたか、どこで迷ったかです。

<span id="textbook-design"></span>

## 申込画面を、情報を探す順と誤りを直す順から設計する

市の催しを予約する画面を考えます。利用者は日時と場所を見て選び、人数を入力して予約を確定します。利用者が何を先に知り、どこで迷い、何を確かめてから戻れる必要があるかを整理します。

<figure id="ip-design-figure-2"><svg viewBox="0 0 340 197" width="340" height="197" style="max-width:100%;height:auto" role="img" aria-label="予約画面の例。上から催し名、日時、参加人数、具体的な入力エラー、修正可能な入力値、確認ボタンの順。"><rect x="14" y="9" width="310" height="179" rx="9" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><g fill="currentColor" font-size="15"><text x="31" y="37" font-weight="bold">図書館見学を予約</text><text x="31" y="62">日時　6月8日 14:00</text><text x="31" y="90">参加人数（1〜4人）</text><text x="31" y="119">5　　人数は4人までです</text><text x="31" y="161">入力内容を確認する</text></g><rect x="25" y="98" width="25" height="29" fill="none" stroke="currentColor"/><rect x="25" y="140" width="183" height="31" rx="5" fill="none" stroke="currentColor"/></svg><figcaption>元の入力値を残し、誤りがある欄の近くに直す条件を書きます。</figcaption></figure>

<span id="design-textbook-skill-1"></span>

### 利用者の目的に合う情報の順序を選ぶ

最寄りの会場を探すときは場所、今週行ける催しを探すときは日時、特定の講師を探すときは名前の順が役立ちます。情報を場所、五十音などの文字順、時間、分類、順位などの階層で整理する考え方をLATCHといいます。催し一覧で日付順を基本にし、場所で絞れるようにすれば、目的の異なる利用者も探せます。項目が少ないうちは分類を細分化しすぎると、かえって選ぶ手間が増えます。

<span id="design-textbook-skill-2"></span>

### 操作できるかと、使いやすいかを確かめる

入力欄には見える名前を付け、操作順にキーボードで移動できるようにします。人数を入力したときのエラーは赤だけで示さず、どの欄をどう直すかを文章でも伝えます。入力した5を消さずに残せば利用者は修正できます。見やすい画面でも、キーボードで日時を選べなければ一部の人は操作できません。アクセシビリティの確認と、目的を達成しやすいかというユーザビリティの確認を両方行います。

<span id="design-textbook-skill-3"></span>

### 試作品で観察し、原因に合わせて直す

「特定の日の催しを予約する」という課題を、初めて使う人に試してもらいます。手が止まった場所、誤った操作、途中で取り消した理由を記録します。日付を見つけられない人が多ければ分類や絞込みを直し、選んだ日が分からなくなるなら、確認画面にも選択した日時を出します。「好みの色」を聞くだけでは原因は分かりません。変更後は同じ課題で確かめます。

<span id="design-textbook-skill-4"></span>

### 機器と利用環境を一緒に考える

屋外で使う受付端末では照明による反射や、手袋をした指で押せる大きさも考えます。GUIで文字とボタンを示す方法が適切でも、音だけの通知では聞こえない状況があります。重要な完了や異常は、文字と視覚的な状態を組み合わせ、必要に応じて音声なども用意します。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　入力画面で人数に空欄があると、画面上部に赤い点だけが表示され、入力値がすべて消えます。二つ改善してください。

人数欄の近くに「参加人数を1〜4人で入力してください」と示します。ほかの入力を残し、人数欄へ戻って修正できるようにします。色が見えない場合や、どの入力が失敗したか分からない場合も考えます。

</details>

**復習の目安**　情報の整理、操作、エラー回復、利用者を使った評価を目的別に設計できます。

<section class="guided-lesson" id="guided-ip-design" aria-labelledby="ip-design-guided-title">
<h3 id="ip-design-guided-title">途中で確認　入力エラーからの戻り方</h3>
<p id="ip-design-guided-prompt">画面の下に「入力に誤りがあります」とだけ表示され、利用者がどの欄を直すか分かりません。修正のために入れる情報はどれでしょうか。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="利用者がやり直すとき、どの欄の何を変えるか分かる情報を選びます。" aria-labelledby="ip-design-guided-title" aria-describedby="ip-design-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-design-guided-answer" value="correct"> 該当する欄の名前と、受け付ける入力の例を示す</label>
<label><input type="radio" name="ip-design-guided-answer" value="choice-1"> 画面全体を赤くし、該当する欄は示さない</label>
<label><input type="radio" name="ip-design-guided-answer" value="choice-2"> 送信した内容を消し、エラーの原因を確認させない</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>欄と入力例が分かれば、利用者は誤りの場所と修正方法をつかめます。他の入力を維持すれば修正箇所も限定できます。色は補助として使い、文字でも伝えます。</p>
</details>
</section>
