---
{
  "stableId": "ip-standards",
  "qualification": "it-passport",
  "title": "標準化と互換性",
  "description": "公的標準と事実上の標準を区別する。標準化の効果と限界を説明する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 13,
  "minutes": 90,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 2,
  "syllabus": [
    8
  ],
  "objectives": [
    "公的標準と事実上の標準を区別する",
    "標準化の効果と限界を説明する"
  ],
  "prerequisite": "直前の「情報・労働・取引の法律と倫理」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "デファクトスタンダード",
    "JIS",
    "相互運用性",
    "ベンダーロックイン"
  ],
  "glossary": [
    {
      "term": "デファクトスタンダード",
      "definition": "市場で広く使われることで事実上の標準となった仕様など。"
    },
    {
      "term": "JIS",
      "definition": "日本産業規格。日本の産業標準化に関する規格。"
    },
    {
      "term": "相互運用性",
      "definition": "異なるシステムや製品が情報を交換し連携できる性質。"
    },
    {
      "term": "ベンダーロックイン",
      "definition": "特定の提供者の仕様等に依存し、他へ切り替えにくくなる状態。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "de-facto-standard",
      "term": "デファクトスタンダード"
    },
    {
      "id": "jis",
      "term": "JIS"
    },
    {
      "id": "internationalization",
      "term": "国際化",
      "definition": "複数の言語・地域へ対応しやすいよう、文言や日付形式などを切り替えられる設計にすることです。"
    },
    {
      "id": "vendor-lock-in",
      "term": "ベンダーロックイン"
    },
    {
      "id": "forum-standard",
      "term": "フォーラム標準",
      "definition": "特定の技術を広めるため、企業などが参加する団体で合意した標準です。"
    }
  ]
}
---

## 標準が必要な理由

<span id="ip-scope-8-1"></span>

標準化は、仕様や手順に共通の基準を設けることです。異なる会社の製品やシステムが連携しやすくなり、品質の評価や調達条件の比較にも役立ちます。標準への適合は、どの機能や版が対象かまで確認して初めて意味を持ちます。


















<!-- ip-upgrade-strategy-start -->

<span id="ip-standards-upgrade-foundations"></span>

## 形が合うこと、意味が合うこと、規格への適合を分ける

標準化は、関係者が共通して使える仕様や基準を定め、互換性や品質等を確保しやすくする取組です。コネクタが物理的につながること、通信の手順が一致すること、交換するデータの意味が一致することは、別々の確認事項です。一段階で成功しても、他も成功したと推測しないようにします。

公的な標準化機関などの手続で作られるデジュレ標準、市場で事実上広く使われるデファクト標準、複数の企業・団体が合意して作るフォーラム標準を区別します。広く使われる標準でも、法令等によって従う必要があるものか、選択する際の指針なのかは別に確認します。

<span id="ip-scope-8-3"></span>

ISO、IEC、JISなどは、標準化を理解するための基本的な名称です。規格番号が書かれていればすべての性能が同じになるのではなく、どの対象がどの版のどの範囲へ適合しているかを確認します。認証の対象と範囲も、実際の証明や仕様から読みます。

<figure id="ip-standards-upgrade-port" data-ip-visual-type="cutaway"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="接続口と接点を示すコネクタの模式的な断面" viewBox="0 0 480 300" width="480" height="300" style="max-width:100%;height:auto;color:var(--ink)"><rect x="45" y="65" width="390" height="110" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="85" y="92" width="310" height="52" rx="26" fill="var(--blue)" stroke="currentColor" stroke-width="3"/><rect x="130" y="108" width="10" height="20" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><rect x="153" y="108" width="10" height="20" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><rect x="176" y="108" width="10" height="20" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><rect x="199" y="108" width="10" height="20" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><rect x="222" y="108" width="10" height="20" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><rect x="245" y="108" width="10" height="20" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><rect x="268" y="108" width="10" height="20" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><rect x="291" y="108" width="10" height="20" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><rect x="314" y="108" width="10" height="20" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><rect x="337" y="108" width="10" height="20" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><rect x="360" y="108" width="10" height="20" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="240" y="40" font-size="26" text-anchor="middle" fill="currentColor">コネクタの形状</text><text x="240" y="220" font-size="26" text-anchor="middle" fill="currentColor">形状と通信条件は別</text><text x="240" y="262" font-size="26" text-anchor="middle" fill="currentColor">対応規格・ケーブルを確認</text></svg><figcaption id="ip-standards-upgrade-port-caption">模式的な接続口です。必要な通信や給電などの条件は、機器とケーブル等の対応仕様を別に確認します。</figcaption></figure>

<span id="ip-standards-upgrade-case-1"></span>

### 基本例：同じCSVでも単位が違う

A社は数量を一個単位、B社は一箱10個として記録しています。CSVを開けても、数量3の意味は3個と30個で異なります。交換する項目の名前と値だけでなく、単位を合意し、変換する場合は変換後の値も照合します。

<figure id="ip-standards-upgrade-csv" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>在庫CSVの交換仕様</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-standards-strategy-doc-csv-caption"><table><caption id="ip-standards-strategy-doc-csv-caption">在庫CSVの交換仕様</caption><thead><tr><th scope="col">項目</th><th scope="col">A社</th><th scope="col">B社</th></tr></thead><tbody><tr><th scope="row">商品コード</th><td>四桁の文字列</td><td>四桁を保持</td></tr><tr><th scope="row">数量</th><td>個</td><td>箱（1箱10個）</td></tr><tr><th scope="row">価格</th><td>円</td><td>千円</td></tr></tbody></table></div></div><figcaption id="ip-standards-upgrade-csv-caption">開ける形式だけでなく、項目の意味・単位・識別子を合意します。</figcaption></figure>

<span id="ip-standards-upgrade-case-2"></span>

### 標準例：文字と識別子の扱いをそろえる

商品コード0012を数値12へ変換すると、先頭の0を含む四桁の識別子として扱う条件を失います。コードは計算の量ではなく識別のための文字列として扱う場合があります。読み込めたかだけでなく、元のコードを同じ意味で保てるかを確かめます。

<section class="ip-visual-lab" data-ip-lab id="ip-standards-visual-lab" aria-labelledby="ip-standards-visual-lab-title"><h3 id="ip-standards-visual-lab-title">条件を変えて、見える資料から判断する</h3><p>初めの図と説明を読んだ後、条件を切り替えてください。どの数量・項目・関係が変わり、結論にどう影響するかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を選ぶ</legend><label for="ip-standards-lab-choice">比較する条件</label><select id="ip-standards-lab-choice" data-ip-lab-choice><option value="0">単位を変換しない</option><option value="1">コードを数値へ変換</option><option value="2">単位とコードを合意</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-label="単位を変換しない" data-ip-lab-summary="同じ3でも単位が違います。個数と箱数をそのまま交換すると、今回の条件では10倍の数量として扱われます。"><h4>単位を変換しない</h4><div class="ip-worked-artifact"><p><strong>受信した数量3の意味</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-standards-strategy-doc-state0-caption"><table><caption id="ip-standards-strategy-doc-state0-caption">受信した数量3の意味</caption><thead><tr><th scope="col">送信元</th><th scope="col">受信先</th><th scope="col">結果</th></tr></thead><tbody><tr><th scope="row">3個</th><td>3箱として解釈</td><td>30個相当</td></tr></tbody></table></div></div><p>同じ3でも単位が違います。個数と箱数をそのまま交換すると、今回の条件では10倍の数量として扱われます。</p></div><div data-ip-lab-state="1" data-ip-lab-label="コードを数値へ変換" data-ip-lab-summary="先頭0を含めた四桁が識別子なら、数値変換によって同じ表現を保てません。計算する量と識別コードを分けます。" hidden><h4>コードを数値へ変換</h4><div class="ip-worked-artifact"><p><strong>商品識別子の変換</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-standards-strategy-doc-state1-caption"><table><caption id="ip-standards-strategy-doc-state1-caption">商品識別子の変換</caption><thead><tr><th scope="col">元の値</th><th scope="col">変換後</th><th scope="col">確認</th></tr></thead><tbody><tr><th scope="row">0012</th><td>12</td><td>四桁の識別を失う</td></tr></tbody></table></div></div><p>先頭0を含めた四桁が識別子なら、数値変換によって同じ表現を保てません。計算する量と識別コードを分けます。</p></div><div data-ip-lab-state="2" data-ip-lab-label="単位とコードを合意" data-ip-lab-summary="意味、単位、識別子の形式を合意し、変換前後を照合します。読めることと正しい意味で使えることを別々に確かめます。" hidden><h4>単位とコードを合意</h4><div class="ip-worked-artifact"><p><strong>交換仕様に合わせた出力</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-standards-strategy-doc-state2-caption"><table><caption id="ip-standards-strategy-doc-state2-caption">交換仕様に合わせた出力</caption><thead><tr><th scope="col">項目</th><th scope="col">値</th><th scope="col">単位・形式</th></tr></thead><tbody><tr><th scope="row">商品</th><td>0012</td><td>四桁文字列</td></tr><tr><th scope="row">数量</th><td>30</td><td>個</td></tr><tr><th scope="row">価格</th><td>12000</td><td>円</td></tr></tbody></table></div></div><p>意味、単位、識別子の形式を合意し、変換前後を照合します。読めることと正しい意味で使えることを別々に確かめます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>単位を変換しない</dt><dd>同じ3でも単位が違います。個数と箱数をそのまま交換すると、今回の条件では10倍の数量として扱われます。</dd><dt>コードを数値へ変換</dt><dd>先頭0を含めた四桁が識別子なら、数値変換によって同じ表現を保てません。計算する量と識別コードを分けます。</dd><dt>単位とコードを合意</dt><dd>意味、単位、識別子の形式を合意し、変換前後を照合します。読めることと正しい意味で使えることを別々に確かめます。</dd></dl></details><p class="ip-lab-note">図の操作は、このページで理解を確かめる練習です。章末のテストとは別で、操作自体は得点に加算しません。</p></section>

<span id="ip-standards-upgrade-case-3"></span>

### 条件変更例：コネクタの形だけで性能を決めない

同じ形のコネクタを持つ二つの機器でも、対応する通信方式や給電条件、転送速度などが違う場合があります。物理的に接続できたという事実を、必要な機能や性能への適合に読み替えず、機器・ケーブル・規格の条件を確認します。

<span id="ip-standards-upgrade-independent"></span>

### 新しい条件で自分で確かめる

連携元は価格を円、連携先は千円で扱います。元の価格12,000をそのまま渡すと、先で何円として扱われますか。適切な対策も説明してください。

<details><summary>解答と考え方を読む</summary><p>12,000千円＝12,000,000円として扱われます。単位を共通化するか、合意した変換を行い、元の値と変換後の値を照合します。ファイルが読めることだけでは意味の一致を確かめられません。</p></details>

<!-- ip-upgrade-strategy-end -->


## 標準の作られ方

標準には、組織や国をまたいで合意し、文書として定めるものと、市場で普及する過程で共通の扱いとなるものがあります。公的な標準化機関によって定めるものをデジュール標準といい、ISO（国際標準化機構）やIEC（国際電気標準会議）などが関わります。JISは<a class="lesson-term" data-lesson-term href="#lesson-term-jis">日本産業規格</a>です。

市場で広く使われて事実上の標準となったものが<a class="lesson-term" data-lesson-term href="#lesson-term-de-facto-standard">デファクトスタンダード</a>です。複数企業などの団体が合意して策定する<a class="lesson-term" data-lesson-term href="#lesson-term-forum-standard">フォーラム標準</a>もあります。分類では、優れた技術かどうかに加えて、どのような主体や経緯で共通になったかを確かめます。

管理の仕組みを定める規格もあります。ISO 9001は品質マネジメント、ISO/IEC 27001は情報セキュリティマネジメントの要求事項に関係します。組織が管理の仕組みを整え、評価・改善するための条件を扱うので、認証の表示だけから、個々の製品が無欠陥であることや事故が起きないことまでは判断できません。適用される組織や業務の範囲も確認します。

## 識別と交換のルール

<span id="ip-scope-8-2"></span>

文字コード、バーコード、データ形式、通信の手順なども標準化の対象です。JANコードは商品識別、QRコードは二次元コードの一例です。<a class="lesson-term" data-lesson-term href="#lesson-term-internationalization">国際化</a>（I18N）は複数言語等に対応できる設計、地域化（L10N）は特定地域の言語や表記に合わせる作業です。日付、単位、小数点、文字の扱いを決めないと、同じデータでも解釈がずれます。

<span id="ip-standards-source-reasoning"></span>

## 読めたデータが、同じ意味として使えるか確かめる

CSVは項目を区切って記録するテキスト形式です。同じ拡張子のファイルを開けても、文字、列、日付、単位の取り決めが違えば、数値の意味が変わります。在庫を別の会社へ送る練習では、次の対応表を先に作ります。

<figure id="ip-standards-source-table">
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-standards-source-caption">
<table>
<caption id="ip-standards-source-caption">読めたデータが、同じ意味として使えるか確かめる</caption>
<thead><tr><th scope="col">そろえる対象</th><th scope="col">送信側の定義</th><th scope="col">受信側で必要な扱い</th></tr></thead>
<tbody>
<tr><th scope="row">商品番号</th><td>00128という文字列</td><td>先頭の0を保持する</td></tr>
<tr><th scope="row">数量</th><td>12個入りの箱を3箱</td><td>個数へ直すなら36個とする</td></tr>
<tr><th scope="row">日付</th><td>2026-11-20という西暦年月日</td><td>年月日の並びを固定する</td></tr>
<tr><th scope="row">空欄</th><td>未調査で数量が不明</td><td>在庫0個として登録しない</td></tr>
</tbody>
</table>
</div>
<figcaption>元の記録と判断の根拠を、同じ行で照合します。</figcaption>
</figure>

文字コードをそろえると文字化けを防げますが、箱数を個数へ読み替える誤りまでは防げません。データの形式、項目の定義、単位を順に確認します。商品番号の先頭の0を落とすと別の商品と照合できなくなる場合があり、数量の空欄を0に変えると欠品と誤認する可能性もあります。

標準への適合を調達条件に書く場合も、規格の名称だけでなく、対応する版、任意機能、交換する項目を決めます。そのうえで、実際のサンプルを送受信し、期待する商品・数量・日付として取り込めるかを試します。適合の表示と接続試験は、異なる段階で確かめる材料です。

<span id="ip-standards-source-practice"></span>

### 別の条件で判断する

「数量」欄の3を受信側で3個として登録してしまいました。文字化けはなく、列も正しく分かれています。どの取り決めを直す必要がありますか。

<details>
<summary>考え方と答えを確かめる</summary>
<p>数量の単位をそろえる必要があります。この例の3は箱数で、一箱12個なので36個です。文字コードや区切り文字だけを変更しても、この意味の違いは解消しません。</p>
</details>

## 例：二つの会社で在庫を連携する

両社がCSVを使うだけでは不十分です。文字コード、列名、数量の単位、商品コード、改行、日付形式まで合わせます。「同じ形式」という表現を、実際に交換できる仕様へ落とし込みます。独自形式に強く依存すると、将来の乗換え費用が増える<a class="lesson-term" data-lesson-term href="#lesson-term-vendor-lock-in">ベンダーロックイン</a>も検討します。

## 同じCSVなのに連携が失敗する理由

倉庫から小売店へ「商品コード,数量,日付」のCSVを渡します。倉庫側で数量の単位が箱、小売店側で個なら、同じ「5」が同じ在庫を表しません。商品コード0012を表計算で数値として読み込めば、先頭の0が消えることもあります。接続試験では文字コードや列順だけでなく、コードを文字列とすること、単位、空欄、日付形式、規格の版をすり合わせます。例えば1箱6個なら、5箱を30個として変換してから登録します。

### 標準の作り方と、認証の対象を区別する

公的な手続で策定する規格、業界団体が合意して作る規格、市場で広く採用され実質的な基準になった仕様では、標準になった経緯が異なります。試験では「よく見かける」という事実だけで公的規格と判断しません。調達時に「標準準拠」とだけ書かれているなら、どの版のどの機能を実装し、相互接続をどう確認したかを尋ねます。

ISO 9001は品質マネジメントシステム、ISO/IEC 27001は情報セキュリティマネジメントシステムの要求事項です。組織の管理の仕組みに対する認証を、個別製品の無欠陥保証と読み替えないことが大切です。製品の規格適合、組織の管理体制、利用場面に応じた安全性は、別々の確認事項です。

### 国や地域をまたいでも意味が通る設計にする

予約アプリの金額を画面文言から分離し、通貨や日付の表示形式を後で切り替えられる設計は国際化です。日本向けに翻訳し、実際の表示や地域の形式を確認する作業は地域化です。日付の表示を変えても、保存した時刻の意味を誤って変えないようにします。連携先が変わってもデータを移しやすいよう、交換仕様とエクスポート条件を確かめます。

<details><summary>商品コード0012を数値として取り込むと何が起きる？</summary><p>先頭の0を失うおそれがあります。コードは演算用の数量と違い、文字列として扱うと元の表記を保てます。</p></details>

<span id="depth-standards"></span>

## 接続できる条件を、規格と受入試験に落とし込む

### 共通規格があっても、互換性を確認する

二社が注文情報をCSVで交換します。A社は日付を年・月・日の順、数量は個数、注文番号は先頭のゼロも含めた文字列として書きます。B社が月・日・年の順で読み、数量を箱数として扱い、注文番号を数値へ変換すると、ファイルは開いても取引は合いません。『CSVで連携』という記述は入れ物を指定しただけです。UTF-8などの文字コード、項目名、並び、型、単位、必須・任意、空欄の意味、エラー時の扱いまで定めます。

受入では『伝票00027を文字列のまま保存する』『ゼロ個と未回答を区別する』『不正な日付を取り込まず理由を返す』のように、見れば合否が分かる入力と期待結果を用意します。標準を採用することと、互いの実装が実際につながることは確認項目が違います。新しい項目を追加するときは、旧版の受信側が未知の項目を無視できるか、版を見分けて拒否するかも決めます。

<figure id="ip-standards-existing-visual"><svg viewBox="0 0 400 189" width="400" height="189" style="max-width:100%;height:auto" role="img" aria-label="入れ物を合意、文字コードと区切り文字。項目の意味を合意、日付、単位、文字列、空欄。同じ例で受入試験、00027を5桁のまま保存"><g fill="currentColor" text-anchor="middle" font-size="16"><rect x="13" y="4" width="374" height="49" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor"/><text x="200" y="24" font-weight="bold">入れ物を合意</text><text x="200" y="43">文字コードと区切り文字</text><path d="M200 53v9m-4-5 4 5 4-5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="67" width="374" height="49" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor"/><text x="200" y="87" font-weight="bold">項目の意味を合意</text><text x="200" y="106">日付、単位、文字列、空欄</text><path d="M200 116v9m-4-5 4 5 4-5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="130" width="374" height="49" rx="6" fill="currentColor" fill-opacity=".08" stroke="currentColor"/><text x="200" y="150" font-weight="bold">同じ例で受入試験</text><text x="200" y="169">00027を5桁のまま保存</text></g></svg><figcaption>CSVの合意は書式、値の意味、異常時の振舞いまで行い、両者で同じ例を試します。</figcaption></figure>

### 規格の策定と、適合性を評価する活動を区別する

公的な組織が手続を踏んで策定する規格をデジュール標準、広く普及して事実上の標準として使われる形式をデファクト標準と考えます。コンソーシアムなど参加組織が協力して定める仕様はフォーラム標準と呼ばれます。分類の手掛かりは、広まった結果だけでなく、どう策定されたかです。JISは日本産業規格であり、ISOやIECなどの国際規格を参照したり整合させたりする場合があります。

ある取引先が『管理システムについて第三者の認証を取得』と書いていても、それだけで納品される個々の製品が自社のデータと互換とは言えません。認証が示す対象・適用範囲を確認し、必要な接続条件は製品の仕様書や受入試験で確かめます。国内規格の位置付けは[日本産業標準調査会の案内](https://www.jisc.go.jp/jis-act/index.html)を参照できます。

出題範囲の参照：[IPA ITパスポート試験シラバス Ver.6.5（本文13ページ）](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)。

<span id="textbook-standards"></span>

## 規格をそろえ、実際につながる条件を確かめる

販売会社から物流会社へ注文を送る例を考えます。両社がCSVを採用しても、一方が金額を円、もう一方が百円単位で読むと金額が変わります。共通化する項目には、データ形式、文字コード、項目の意味、単位、空欄の意味、日付形式、エラーの扱いがあります。例えば「配送希望日」の空欄が、最短配送を意味するのか日付が未確定なのかを決め、テストデータで双方の読み取り結果を照合します。

### 例題：基準に適合した証拠を読む

発注仕様が「製品ごとの識別番号を、物流側も同じ番号として読めること」なら、商品識別コードの仕様を確かめます。「工場の品質管理の仕組み」を評価する資料だけでは、対象製品のコードが読めるかは判断できません。反対に、製品の適合試験の合格だけでは、組織全体が文書化した管理手順を運用しているとは言えません。規格の範囲、証明書の対象、版、有効期間を照合します。ISOやIECは国際規格の策定を担い、JISは日本の国家規格です。具体的な規格を選ぶときは、名前に「国際」が含まれるかより、何を共通化するかを確認します。

| 同じ注文例の項目 | 送信側の解釈 | 受信側に求める解釈 |
| --- | --- | --- |
| 金額 2500 | 2,500円 | 2,500円 |
| 希望日 空欄 | 最短配送 | 最短配送 |
| 数量 0 | エラー | エラーとして知らせる |

<span id="textbook-standards-transfer"></span>

### 互換性の試験項目を決める

商品番号をバーコードで共有する業務では、番号が同じでも、紙の汚れや印字の小ささで読めないことがあります。規格で定めるデータの表現と、実際の環境で読めるかを分けて試験します。昼の店舗で読めても、倉庫の暗さや低温で同じ結果になるとは限りません。通常の品だけでなく、包装の形状やラベルの状態が異なる品を選び、読み取れない場合の手入力と二重確認の手順も決めます。

<span id="ip-standards-decision-section"></span>

## データを開ける条件と、意味が一致する条件をそろえる

連携で使う規格は、記号の表し方やデータの並べ方をそろえるための約束です。それだけで同じ日付や同じ金額を表すとは限りません。取込試験では、見た目の形式、項目の定義、業務で照合する値の順に分けます。値の意味が一致しないときは変換規則に変換後の期待値を書き、境界条件を含む試験データを用意します。

<figure id="ip-standards-worked-decision">
<figcaption id="ip-standards-worked-decision-caption">二つのシステムで照合するデータ</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-standards-worked-decision-caption">
<table>
  <thead><tr><th scope="col">項目</th><th scope="col">送信元</th><th scope="col">受信側の期待</th></tr></thead>
  <tbody>
    <tr><th scope="row">商品コード</th><td>0012のような4文字</td><td>先頭の0を含む4文字</td></tr>
    <tr><th scope="row">金額</th><td>整数。単位は円</td><td>受信側も円で表示</td></tr>
    <tr><th scope="row">処理時刻</th><td>UTCの23時30分</td><td>日本時間の翌日8時30分として集計</td></tr>
  </tbody>
</table>
</div>
</figure>

ファイルを読み込めても、商品コード0012を数値12に変換すると、文字列の0012を使う台帳と結びつきません。時刻も、UTCの23時30分は日本時間で翌日の8時30分です。前日分の売上に集計されるなら、形式の読み込みを通過しても業務上の期待値は満たしていません。値が一致しない場所を調べるには、取込件数だけでなく、コードの表示、日付をまたぐ記録、同じ商品の売上集計を順に確認します。

<section class="guided-lesson" id="ip-standards-guided-transfer" aria-labelledby="ip-standards-guided-transfer-title">
<h3 id="ip-standards-guided-transfer-title">条件を変えて確かめる</h3>
<p id="ip-standards-guided-transfer-prompt">商品コード0012を数値に変えて、台帳の0012を検索したところ見つかりませんでした。どの試験をやり直しますか。</p>
<form data-guided-practice data-expected="1" data-guided-hint="今回の差はコードにあります。ファイルが開くことと、正しい商品に結び付くことを区別します。" aria-labelledby="ip-standards-guided-transfer-title" aria-describedby="ip-standards-guided-transfer-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="ip-standards-guided-transfer-1"><input type="radio" id="ip-standards-guided-transfer-1" name="answer" value="1"> 先頭の0を含むコードをそのまま照合する試験</label><br>
<label for="ip-standards-guided-transfer-2"><input type="radio" id="ip-standards-guided-transfer-2" name="answer" value="2"> ファイルが開くかだけを見る試験</label><br>
<label for="ip-standards-guided-transfer-3"><input type="radio" id="ip-standards-guided-transfer-3" name="answer" value="3"> 請求の通貨を円にする試験</label><br>
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>コードを記号として扱い、先頭の0を含む0012が台帳の0012と一致することを確認します。通貨の単位は別の試験です。</p>
</details>
</section>

<span id="ip-standards-decision-independent"></span>

### 自分で判断する

送信元は金額「1250」を円として出します。受信側は同じ数字を千円として扱います。100件すべてを読み込めているとき、試験表に何を追加しますか。

<details><summary>考え方と答えを確認する</summary><p>受信側で1250円になるという期待値を追加します。現在の解釈では1250千円＝125万円です。件数一致は欠損を見つける試験であり、金額の単位が一致したことは別の記録で確かめます。</p></details>

## まとめ

標準の目的は共通理解と相互運用です。名称だけでなく、版、適用範囲、運用上の合意を確かめましょう。
