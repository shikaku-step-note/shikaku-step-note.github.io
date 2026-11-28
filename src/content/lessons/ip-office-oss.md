---
{
  "stableId": "ip-office-oss",
  "qualification": "it-passport",
  "title": "オフィスツールとOSS",
  "description": "表計算の参照と集計を説明する。OSSの利用条件と保守を確認する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 53,
  "minutes": 98,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 17,
  "syllabus": [
    47,
    48
  ],
  "objectives": [
    "表計算の参照と集計を説明する",
    "OSSの利用条件と保守を確認する"
  ],
  "prerequisite": "直前の「OSとファイルシステム」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "相対参照",
    "絶対参照",
    "ピボットテーブル",
    "OSS"
  ],
  "glossary": [
    {
      "term": "相対参照",
      "definition": "数式をコピーした位置に応じて参照先が変わる指定。"
    },
    {
      "term": "絶対参照",
      "definition": "数式をコピーしても指定した行や列の参照先を固定する指定。"
    },
    {
      "term": "ピボットテーブル",
      "definition": "データを分類別に集計し、切り口を変えて分析する機能。"
    },
    {
      "term": "OSS",
      "definition": "利用・改変・再配布等を認めるライセンスの条件でソースコードが提供されるソフトウェア。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "relative-reference",
      "term": "相対参照"
    },
    {
      "id": "absolute-reference",
      "term": "絶対参照"
    },
    {
      "id": "pivot-table",
      "term": "ピボットテーブル"
    },
    {
      "id": "oss",
      "term": "OSS"
    },
    {
      "id": "mixed-reference",
      "term": "複合参照",
      "definition": "表計算の式で列または行の片方だけを固定する参照です。例えば $B3 は列をBに固定し、行はコピー先に応じて動きます。"
    }
  ]
}
---

## 情報を整理して伝える道具

文書作成、表計算、プレゼンテーションは、同じ情報でも異なる形へまとめる道具です。文書は文章の順に説明を読むために使い、表計算は値と式の関係を保って繰り返し計算します。プレゼンテーションでは説明を聞く人が要点と根拠を追えるよう、一画面で扱う情報を選びます。

文書の見出しへスタイルを割り当てれば、階層の意味を保ったまま書式をそろえられます。表計算は元のセルを変えると関係する計算結果も変わります。共同編集では、誰が読めるか、誰が変更できるか、誤った変更をどこへ戻すかも、公開範囲や履歴として確認します。


<span id="ip-office-oss-upgrade-foundations"></span>

## セルの値と式、配布する形式と利用条件を確認する

表計算ソフトでは、行と列が交わる場所をセルと呼び、列記号と行番号で指定します。B2なら列B・行2です。セルには数値や文字、ほかのセルを使って計算する式などを入れます。画面に同じ360と表示されていても、固定の数値360と、単価×数量の計算結果では、元の値を変えた後の動きが違います。

単価120円をB2、数量3をC2へ置いたなら、金額はB2とC2の値を掛けて360円です。式で関係を残せば、数量を4へ変えたときに480円へ再計算できます。単に360を直接入力したセルは、数量の変更と自動的には連動しません。計算結果が一度合うことに加え、更新したときに正しい関係が保たれるかを確認します。

### 例題　配布後に何をしたいかで形式を選ぶ

受け手が値を再計算したいなら、式や参照関係を扱える形式が必要です。CSVは一般に区切り文字などで値を交換する形式で、表計算固有の装飾や複数シート、計算式の動作まで同じように保存できるとは限りません。PDFで印刷時の見た目を保つ場合も、元の計算式を使って編集する目的とは分けます。どの情報を渡し、どの操作を受け手に求めるかから形式を決めます。

ツール自体を選ぶときは、価格、利用の許諾、保守やサポートを別々に見ます。無料で入手できることは、改変や再配布の許可を意味しません。OSSは、ソースコードの利用や改変、再配布などを認めるライセンスの下で提供されますが、表示や配布などに条件が付く場合があります。個別の条件は実際のライセンスで確認します。

OSSの説明では、[Open Source Initiativeの定義](https://opensource.org/osd)も確認しました。ソースを読めるだけでなく、利用・改変・配布に関する条件まで含めて考える点を押さえます。具体的な著作権や許諾の判断は、法務の章と合わせて確認してください。以下では、式の参照とツールの利用を、独自の例で練習します。

<figure id="ip-office-oss-cell-object" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300" width="480" height="450" role="img" aria-label="ワークシート。列AからC、行1から4。甲の単価はB2の120、数量はC2の3。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="20" y="30" width="280" height="210" fill="var(--paper)" stroke="currentColor" /><line x1="20" y1="30" x2="20" y2="240" stroke="currentColor" /><line x1="60" y1="30" x2="60" y2="240" stroke="currentColor" /><line x1="140" y1="30" x2="140" y2="240" stroke="currentColor" /><line x1="220" y1="30" x2="220" y2="240" stroke="currentColor" /><line x1="300" y1="30" x2="300" y2="240" stroke="currentColor" /><line x1="20" y1="30" x2="300" y2="30" stroke="currentColor" /><line x1="20" y1="70" x2="300" y2="70" stroke="currentColor" /><line x1="20" y1="112" x2="300" y2="112" stroke="currentColor" /><line x1="20" y1="154" x2="300" y2="154" stroke="currentColor" /><line x1="20" y1="196" x2="300" y2="196" stroke="currentColor" /><line x1="20" y1="240" x2="300" y2="240" stroke="currentColor" /><text x="100" y="57" text-anchor="middle" font-size="16">A</text><text x="180" y="57" text-anchor="middle" font-size="16">B</text><text x="260" y="57" text-anchor="middle" font-size="16">C</text><text x="39" y="97" text-anchor="middle" font-size="16">1</text><text x="39" y="139" text-anchor="middle" font-size="16">2</text><text x="39" y="181" text-anchor="middle" font-size="16">3</text><text x="39" y="223" text-anchor="middle" font-size="16">4</text><text x="100" y="97" text-anchor="middle" font-size="16">商品</text><text x="180" y="97" text-anchor="middle" font-size="16">単価</text><text x="260" y="97" text-anchor="middle" font-size="16">数量</text><text x="100" y="139" text-anchor="middle" font-size="16">甲</text><text x="180" y="139" text-anchor="middle" font-size="16">120</text><text x="260" y="139" text-anchor="middle" font-size="16">3</text><text x="100" y="181" text-anchor="middle" font-size="16">乙</text><text x="180" y="181" text-anchor="middle" font-size="16">200</text><text x="260" y="181" text-anchor="middle" font-size="16">2</text><rect x="221" y="113" width="78" height="40" fill="none" stroke="currentColor" stroke-width="3"/><text x="160" y="276" text-anchor="middle" font-size="15">一つのセルを列と行で指定</text></g></svg><figcaption>C2は列C・行2にある数量3です。列と行の役割を読み、単価B2と数量C2から金額を求める関係を作ります。</figcaption></figure><figure id="ip-office-oss-quantity-amount" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 169" width="480" height="253.5" role="img" aria-label="単価×数量で別々に求める。甲360円,乙400円" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="23" text-anchor="start" font-size="16">単価×数量で別々に求める</text><text x="12" y="69" text-anchor="start" font-size="16">甲</text><rect x="76" y="52" width="187.2" height="24" fill="var(--mint)" stroke="currentColor" /><text x="263.2" y="95" text-anchor="end" font-size="14">360円</text><text x="12" y="121" text-anchor="start" font-size="16">乙</text><rect x="76" y="104" width="208.0" height="24" fill="var(--blue)" stroke="currentColor" /><text x="284.0" y="147" text-anchor="end" font-size="14">400円</text></g></svg><figcaption>甲は120×3＝360円、乙は200×2＝400円です。見た目の行数ではなく、その行が表す取引の値を使います。</figcaption></figure>

<section class="ip-visual-lab" id="ip-office-oss-visual-lab" data-ip-lab aria-labelledby="ip-office-oss-visual-title"><h3 id="ip-office-oss-visual-title">入手できることと、使い方の条件を分ける</h3><p>業務の表を作る場面と、ツールを選ぶ場面の確認を切り替えます。何が残る形式か、何が許される使い方かを判断してください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-office-oss-choice">変える条件</label><select id="ip-office-oss-choice" data-ip-lab-choice><option value="0">式を含む表の配布</option><option value="1">無料ソフトの条件</option><option value="2">OSSの条件</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="値だけに変換すると、元の式や後から再計算する関係を失う場合があります。配布形式と、受け手が何をしたいかを対応させます。"><figure id="ip-office-oss-case-0" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="利用と配布の確認メモ。ファイル：計算式を保持。表示　　：見た目を整える。注意　　：式と値を区別" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">利用と配布の確認メモ</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">ファイル：計算式を保持</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">表示　　：見た目を整える</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">注意　　：式と値を区別</text></g></svg><figcaption>保存と表示</figcaption></figure><p>値だけに変換すると、元の式や後から再計算する関係を失う場合があります。配布形式と、受け手が何をしたいかを対応させます。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="無料で利用できても、改変や再配布が自由とは限りません。料金と利用許諾の範囲は別の条件です。" hidden><figure id="ip-office-oss-case-1" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="利用と配布の確認メモ。価格　　：無料で入手。許諾　　：条件を別途確認。注意　　：再配布の可否" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">利用と配布の確認メモ</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">価格　　：無料で入手</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">許諾　　：条件を別途確認</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">注意　　：再配布の可否</text></g></svg><figcaption>価格と許諾</figcaption></figure><p>無料で利用できても、改変や再配布が自由とは限りません。料金と利用許諾の範囲は別の条件です。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="OSSにもライセンスがあります。著作権表示や配布時の条件などを確認し、無条件の素材として扱わないようにします。" hidden><figure id="ip-office-oss-case-2" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 216" width="480" height="324" role="img" aria-label="利用と配布の確認メモ。ソース　：利用・改変等が可能。条件　　：各ライセンスを確認。注意　　：表示・配布等の義務" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><path d="M25 15H258L295 52V191H25Z" fill="var(--paper)" stroke="currentColor"/><line x1="258" y1="15" x2="258" y2="52" stroke="currentColor" /><line x1="258" y1="52" x2="295" y2="52" stroke="currentColor" /><text x="40" y="48" text-anchor="start" font-size="15">利用と配布の確認メモ</text><line x1="40" y1="64" x2="280" y2="64" stroke="currentColor" opacity=".4"/><text x="40" y="92" text-anchor="start" font-size="15">ソース　：利用・改変等が可能</text><line x1="40" y1="106" x2="280" y2="106" stroke="currentColor" opacity=".4"/><text x="40" y="134" text-anchor="start" font-size="15">条件　　：各ライセンスを確認</text><line x1="40" y1="148" x2="280" y2="148" stroke="currentColor" opacity=".4"/><text x="40" y="176" text-anchor="start" font-size="15">注意　　：表示・配布等の義務</text></g></svg><figcaption>OSSの利用条件</figcaption></figure><p>OSSにもライセンスがあります。著作権表示や配布時の条件などを確認し、無条件の素材として扱わないようにします。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>式を含む表の配布</dt><dd>値だけに変換すると、元の式や後から再計算する関係を失う場合があります。配布形式と、受け手が何をしたいかを対応させます。</dd><dt>無料ソフトの条件</dt><dd>無料で利用できても、改変や再配布が自由とは限りません。料金と利用許諾の範囲は別の条件です。</dd><dt>OSSの条件</dt><dd>OSSにもライセンスがあります。著作権表示や配布時の条件などを確認し、無条件の素材として扱わないようにします。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## 表計算の参照

<a class="lesson-term" data-lesson-term href="#lesson-term-relative-reference">相対参照</a>は数式をコピーすると位置に応じて変わり、<a class="lesson-term" data-lesson-term href="#lesson-term-absolute-reference">絶対参照</a>は固定した行・列を示します。例えばB2に単価、C2に個数があればB2*C2で金額を求められます。税率等を一つのセルへ置き、そのセルを絶対参照にすればコピー時のずれを防げます。列だけ、行だけを固定する<a class="lesson-term" data-lesson-term href="#lesson-term-mixed-reference">複合参照</a>もあります。

## 集計と条件

SUMは合計、AVERAGEは平均、COUNTは数値の件数、IFは条件による選択に使います。SUMIFやCOUNTIFは条件付き集計、検索関数は表から対応する値を探す際に使います。<a class="lesson-term" data-lesson-term href="#lesson-term-pivot-table">ピボットテーブル</a>は分類別の集計や切り口の変更に役立ちます。空欄と0、表示上の丸めと実際の値、文字列としての数字を区別します。マクロは作業を自動化できますが、不明なファイルの実行は危険です。

## OSSを安全に利用する

<a class="lesson-term" data-lesson-term href="#lesson-term-oss">OSS</a>はソースコードの利用や改変、再配布等の条件を定めたライセンスの下で提供されます。Linux、データベース、開発ライブラリなど幅広い用途があります。著作権がなくなるわけではありません。条件、更新状況、脆弱性、保守体制、依存関係を確認します。料金が無料でも導入・運用コストがゼロとは限りません。

## 例とまとめ

販売表で単価と数量から金額を計算し、商品区分別に集計します。計算式のコピー先と元データの形式を確かめてから共有します。OSSも表計算も、便利な機能と管理の責任をセットで考えましょう。

## 同じ式をコピーしたときの参照を追う

B列に売上、C列に費用を置き、D2に =B2-C2 を入力します。下へコピーするとD3では =B3-C3 に変わります。行ごとのデータへ追従する相対参照です。一方、全行の売上に共通する税率をH1へ置いた場合、=B2*$H$1 としてH列と1行目の両方を固定します。行だけ固定したH$1では右へコピーすると列が動きます。

集計表でフィルタをかけることと、集計関数がどの行を対象にするかは別です。元データの行数と結果の件数を照合し、空白、文字列の数字、重複を見直します。CSVに書き出すと数式や書式などがそのまま残らない場合があるので、交換したいものが値なのか計算式なのかを確認します。

OSSを採用する場合は、ソフトを使うこと、社内で変更すること、変更版を社外へ配布することを分けます。ライセンスによって要求される表示や提供条件が違い、無料であることだけでは判断できません。依存する部品の版も記録します。

<details><summary>行と列を両方固定したい。H$1で十分？</summary><p>下へのコピーなら行は固定されますが、右へコピーすると列が動きます。両方なら $H$1 です。</p></details>

<span id="ip-office-oss-source-reasoning"></span>

## 縦と横へ式を配る前に、固定する方向を決める

コピーで固定したいものが、同じセルか、同じ列だけかで記号を分けます。商品の単価がB列、地域別の割引率が2行目にあり、C5を右にも下にもコピーする例です。単価へ、割引後に残る割合を掛けます。

| 参照するもの | C5で使う指定 | 右へ1列 | 下へ1行 |
| --- | --- | --- | --- |
| 商品の単価 | $B5 | $B5 | $B6 |
| 地域の割引率 | C$2 | D$2 | C$2 |
| 式 | =$B5*(1−C$2) | =$B5*(1−D$2) | =$B6*(1−C$2) |

単価は商品が変われば行を動かしたいのでB列だけを固定します。割引率は地域が変われば列を動かしたいので2行目だけを固定します。両方を絶対参照にすると、別の商品や地域でも同じ値を使い続けます。

B5が1,200円、C2が10％ならC5は1,080円。D2が20％ならD5は960円です。式をコピーできたことに加え、別の行と列を一つずつ検算すると固定方向の誤りを見つけられます。

**二方向へ動かす。** C5の式をD6へコピーします。B6＝900円、D2＝20％のとき、式と答えを示してください。

<details><summary>解答と参照を読む</summary>
<p>=$B6*(1−D$2)となり、900×0.8＝720円です。行と列は一つずつ動きますが、$が付いたB列と2行目はそのままです。</p>
</details>

## コピーした式がどのセルを参照するか予測する

B列は件数、E1は単価です。C2に `=B2*$E$1` を書き、C3へコピーします。相対参照B2の行は1つ下のB3に変わり、絶対参照$E$1は変わりません。B2が4、B3が7、E1が300なら、結果は1,200と2,100です。単価の参照を `E1` にしたまま下へコピーすると、2行目の計算はE2を読み、同じ単価を使えなくなります。

<figure id="ip-office-oss-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="C2：B2 × $E$1、1行下へ式をコピー、C3：B3 × $E$1、件数だけ変わり、単価は同じ"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">C2：B2 × $E$1</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">1行下へ式をコピー</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">C3：B3 × $E$1</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">件数だけ変わり、単価は同じ</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>変更したい参照と固定したい参照を、コピーする方向ごとに確認します。</figcaption></figure>

単価を上の行に複数並べ、下へのコピーでは行を固定し、横へのコピーでは列を動かすなら `E$1` を使います。行の見出しを左に並べ、横へコピーする際に列を固定するなら `$B2` です。上下左右へのコピーを1セルだけ試して、変えるべき部分が動いているか確かめます。

## ソフトウェアを配る条件まで調べる

ソースを読めるツールを選ぶ場合、用途に合う機能や動作環境に加え、利用・改変・再配布の条件を確認します。組織内で使うだけか、改変したものを顧客に配るかで確認する行為が変わります。「無料で入手できる」ことだけでは、改変後の再配布を自由にできるとは判断できません。ライセンス本文で著作権表示、同梱すべき文書、改変物や依存物の扱いを確認します。具体的な条件はライセンスごとに異なります。

<span id="textbook-office-oss"></span>

## 表計算のセルを読み、ソフトウェアの使い方を判断する

商品ごとに異なる数量と、全商品で同じ値引率を使う表を作ります。式をコピーするときは、どの値が商品に応じて移動し、どの値が固定されるかを先に整理します。

<figure id="ip-office-oss-figure-2"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="行が動く、商品ごとの数量・単価。セルを固定、共通の値引率を絶対参照。範囲を点検、集計対象と例外を照合。配布を点検、ライセンスの条件を確認"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">行が動く</text><text x="126" y="29" fill="currentColor" font-size="14">商品ごとの数量・単価</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">セルを固定</text><text x="126" y="83" fill="currentColor" font-size="14">共通の値引率を絶対参照</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">範囲を点検</text><text x="126" y="137" fill="currentColor" font-size="14">集計対象と例外を照合</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">配布を点検</text><text x="126" y="191" fill="currentColor" font-size="14">ライセンスの条件を確認</text></svg><figcaption>表計算の検証では、コピー先の式を読む方法と、実際の値で戻し算する方法を使えます。</figcaption></figure>

<span id="office-oss-textbook-skill-1"></span>

### 参照を移動量で読む

B2に数量、C2に単価、F1に共通の値引率があり、D2の式を `=B2*C2*(1-$F$1)` とします。D3へコピーすると、行に固定記号のないB2とC2だけが一つ下へ移り、F1は固定です。D3の数量4、単価500、値引率10％なら4×500×0.9＝1,800円です。`$F1` は列だけ固定、`F$1` は行だけ固定です。右と下の両方へコピーする価格表では、どちらの方向を固定したいかを確かめます。

<span id="office-oss-textbook-skill-2"></span>

### 集計に含める行を明確にする

A2〜A5に商品名、B列に売上、C列に区分があるとします。全売上の合計と、「返品」以外だけの合計では対象が違います。先に区分の条件を決め、空白、入力誤り、返品を別々に扱います。100、200、返品の−50が並ぶ例では、全件なら250、返品を除いた売上なら300。集計の名称も条件に合わせて区別します。丸めは途中で行うと結果が変わる場合があるので、指示された段階で行います。

<span id="office-oss-textbook-skill-3"></span>

### 図と文書の機能を用途から選ぶ

月別の変化を見せるなら横軸を時間にした折れ線、商品ごとの大小を比べるなら棒グラフが向きます。文書では見出しのスタイルを使うと、表示の統一や目次生成に役立ちます。多数の宛先へ同じ文面を個別に作るなら、一覧と文書を結び付ける差し込みが使えます。値の集計、表示方法、文書作成を一つの機能で行う必要はありません。

<span id="office-oss-textbook-skill-4"></span>

### ソフトを使う行為と再配布を分ける

OSSはソースを参照・利用・改変・再配布できる条件がライセンスで定められています。無料で取得できるだけではOSSとは判断できません。社内で実行する場合と、改変したものを顧客へ渡す場合では確認事項が変わります。例えば再配布に著作権表示が必要なら同梱物に残し、ソース提供などの条件がある場合も個別のライセンス本文を確認します。複数の部品を含む場合は部品ごとに確認します。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　式 `=$B4*C$2` を右へ2列、下へ1行コピーします。

列Bは固定なので `$B5`。C列は2列移ってE、2行目は固定なので `E$2`。式は `=$B5*E$2` です。

</details>

**復習の目安**　混合参照と集計条件を読み、再配布の前に必要な条件を確認できます。

<section class="guided-lesson" id="guided-ip-office-oss" aria-labelledby="ip-office-oss-guided-title">
<h3 id="ip-office-oss-guided-title">途中で確認　どのセルだけを固定するか</h3>
<p id="ip-office-oss-guided-prompt">B2:B6には数量があり、D1にはすべてに適用する単価があります。C2の式をC6へコピーします。数量が行とともに移動し、単価を固定する式を選んでください。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="下へコピーするときも、数量の行だけを動かします。" aria-labelledby="ip-office-oss-guided-title" aria-describedby="ip-office-oss-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-office-oss-guided-answer" value="choice-1"> =$B$2*D1</label>
<label><input type="radio" name="ip-office-oss-guided-answer" value="choice-2"> =B2*D1</label>
<label><input type="radio" name="ip-office-oss-guided-answer" value="correct"> =B2*$D$1</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>=B2*$D$1なら、下に4行コピーした式は=B6*$D$1です。単価に使うD1が動かず、数量は6行目の値を使います。上下の式を一つずつ照合すると、固定する対象を確認できます。</p>
</details>
</section>
