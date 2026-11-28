---
{
  "stableId": "ip-normalization",
  "qualification": "it-passport",
  "title": "データの重複と更新異常を防ぐ正規化",
  "description": "データの重複と更新異常を防ぐ正規化を、仕組み・判断の手順・条件を変えた例題から学びます。図解と入力式練習を備えたITパスポートの無料教材です。",
  "order": 61,
  "minutes": 65,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 21,
  "syllabus": [
    55
  ],
  "objectives": [
    "変更・追加・削除の場面から更新異常を説明する",
    "同じ事実と異なる時点の履歴を区別して表を整理する"
  ],
  "prerequisite": "主キー・外部キーと一行の意味を、データベースの章で学んでから進みます。",
  "keywords": [
    "正規化",
    "更新異常",
    "データベース",
    "履歴"
  ],
  "glossary": [
    {
      "term": "更新異常",
      "definition": "同じ事実を重複して持つなどの設計により、変更時に矛盾が生じる問題。"
    },
    {
      "term": "正規化",
      "definition": "情報の依存関係を整理し、同じ事実の重複や更新の不整合を減らす手法。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-1-ip-normalization",
      "term": "更新異常"
    },
    {
      "id": "ip-2-ip-normalization",
      "term": "正規化"
    }
  ]
}
---

<span id="ip-normalization-teaching"></span>


## 正規化は、同じ事実を矛盾なく管理するために行う

データの<a class="lesson-term" data-lesson-term href="#lesson-term-ip-2-ip-normalization">正規化</a>は、同じ事実をあちこちへ重ねて保存したために起こる不整合を減らすための整理です。表を小さく分割すること自体が目的ではありません。「この値は何についての事実か」「それを変更するとき、何か所を直すのか」を考えると、分ける理由が分かります。

前の[データベースの章](../ip-database/)では、一行を何で識別するか、主キーと外部キーの役割を学びました。本章では、その行へどの情報を置くかを検討します。一つの顧客名を注文の全明細へ繰り返す設計では、名前を訂正したときに一部だけ古い名前が残るかもしれません。このように変更時の矛盾が起こりやすい状態を、<a class="lesson-term" data-lesson-term href="#lesson-term-ip-1-ip-normalization">更新異常</a>の例として考えます。

<span id="ip-normalization-anomalies"></span>

## 更新・追加・削除の三つから、設計の弱点を調べる

申込台帳には受講者と講座の情報が同じ行へ入っています。一つの講座に多くの人が申し込むと、講座名は申込ごとに繰り返されます。現在の講座名を直すなら、同じ講座の全行を直さなければなりません。変更の漏れがあると、同じ講座IDなのに別の名前が混在します。

追加の場面にも問題があります。まだ誰も申し込んでいない新しい講座を登録したいのに、台帳の一行が必ず申込を表すなら、架空の受講者や申込を作らなければ講座を登録できません。削除の場面では、最後の申込を消しただけで、講座名などの講座自体の情報まで消える場合があります。更新の不一致だけでなく、正しい事実を追加・削除できるかも確かめる必要があります。

<figure id="ip-normalization-source" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-normalization-source-caption"><table><caption id="ip-normalization-source-caption">変更前の申込台帳</caption><thead><tr><th scope="col">受講者ID</th><th scope="col">受講者名</th><th scope="col">講座ID</th><th scope="col">現在の講座名</th></tr></thead><tbody><tr><td>S01</td><td>青葉</td><td>C1</td><td>データ入門</td></tr><tr><td>S02</td><td>若葉</td><td>C1</td><td>データ入門</td></tr><tr><td>S01</td><td>青葉</td><td>C2</td><td>情報活用</td></tr></tbody></table></div><figcaption>同じ講座C1の現在名が二行に複製されています。どちらか一方だけを直すと、同じ事実へ異なる値が残ります。</figcaption></figure>

## 一つの対象の事実を、その対象を識別する表へ置く

講座の現在名は講座IDに対応する事実なので、講座表に講座IDと現在名を置きます。受講者の氏名は受講者表にまとめます。申込表は、誰がどの講座へ申し込んだかという対応を表し、受講者ID、講座ID、申込日などを保存します。こうすると、申込の有無にかかわらず講座を登録でき、最後の申込を削除しても講座の情報は残ります。

分けた後は外部キーなどの参照関係を確認します。講座表に存在しないIDを申込へ書けるままでは、別の矛盾が残ります。また、表を結び直したとき、元の意味を再現できるかが大切です。申込時点の条件と現在の条件を区別せずに結合すると、表を分けても正しい履歴になりません。

<figure id="ip-normalization-update-count" data-ip-visual-type="graph"><svg viewBox="0 0 360 240" width="720" height="480" role="img" aria-label="同じ講座に三つの申込があるとき、現在名を保存する場所は重複案で三か所、講座表へ分けた案で一か所です。実際の処理時間を測ったグラフではありません。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M42 16v165h292" fill="none" stroke="currentColor" stroke-width="2"/><text x="34" y="188" font-size="16" text-anchor="end" fill="currentColor">0</text><rect x="65.0" y="45.0" width="85" height="135.0" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="65.0" y="34.0" font-size="18" text-anchor="start" fill="currentColor">3</text><text x="65.0" y="210" font-size="16" text-anchor="start" fill="currentColor">重複保存</text><rect x="195.0" y="135.0" width="85" height="45.0" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="195.0" y="124.0" font-size="18" text-anchor="start" fill="currentColor">1</text><text x="195.0" y="210" font-size="16" text-anchor="start" fill="currentColor">講座表</text></svg><figcaption>同じ講座に三つの申込があるとき、現在名を保存する場所は重複案で三か所、講座表へ分けた案で一か所です。実際の処理時間を測ったグラフではありません。</figcaption></figure>

<span id="ip-normalization-worked"></span>

<span id="ip-normalization-example-1"></span>

## 例題1　講座名の訂正を一か所で済ませる

講座C1へS01、S02、S03の三人が申し込んでいます。申込表の三行へ同じ現在名を置く設計では、名前を「データ基礎」へ直すときに三行が対象になります。講座表にC1の一行を作り、申込の各行はC1を参照する設計なら、名前の訂正対象は講座表の一行です。

検算では、三件の申込が消えていないかと、C1へ参照がつながるかを確かめます。講座名を一度だけ保存することと、三件の申込を一件へまとめることは別です。申込という対応の事実は三件とも残さなければなりません。

<span id="ip-normalization-example-2"></span>

## 例題2　新しい対象だけを先に登録する

まだ申込みのない講座C3を開設しました。申込台帳だけで講座の情報を管理すると、受講者がいない行を無理に作ることになります。講座表を独立させていれば、C3のIDと名前を登録し、申込表にはまだ行を作らずに済みます。

その後S04が申し込んだとき、申込表からC3を参照します。存在しない申込を作らずに講座を登録できることと、実際の申込を後から正しく追加できることの両方を確認します。

<span id="ip-normalization-example-3"></span>

## 例題3　過去の価格を現在価格へ置き換えない

講座C1の現在価格は1200円ですが、S01の申込時料金は1000円でした。過去の請求額を示す目的なら、申込時料金1000円を申込の記録に保存します。現在価格を参照するだけにすると、価格改定後に過去の請求額まで1200円に見えてしまいます。

同じ「価格」という名前でも、対象と時点が違えば別の事実です。正規化は同じ事実の重複を減らす考え方なので、異なる事実を無理に同じ値へ統一する必要はありません。列名も「現在価格」「申込時料金」と分けると意味が明確になります。

<section class="ip-visual-lab" data-ip-lab id="ip-normalization-visual-lab"><h3>同じ事実の変更と、履歴として残す値を比べる</h3><p>何を一度だけ保存すればよいか、現在と過去で意味が違う値はどれかを確認します。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-normalization-case">比べる条件</label><select id="ip-normalization-case" data-ip-lab-choice><option value="0">一部だけ名前を変更</option><option value="1">講座表の一行を変更</option><option value="2">申込時の料金は残す</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="同じC1の現在名が二種類になりました。入力した人の誤字だけの問題ではなく、同じ事実を複数か所で保つ設計が更新漏れを起こしやすくしています。"><figure id="ip-normalization-case-0" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-normalization-case-0-caption"><table><caption id="ip-normalization-case-0-caption">一部だけ名前を変更</caption><thead><tr><th scope="col">識別する値</th><th scope="col">記録</th><th scope="col">意味</th></tr></thead><tbody><tr><td>S01</td><td>C1</td><td>データ基礎</td></tr><tr><td>S02</td><td>C1</td><td>データ入門</td></tr></tbody></table></div><figcaption>同じC1の現在名が二種類になりました。入力した人の誤字だけの問題ではなく、同じ事実を複数か所で保つ設計が更新漏れを起こしやすくしています。</figcaption></figure><p>同じC1の現在名が二種類になりました。入力した人の誤字だけの問題ではなく、同じ事実を複数か所で保つ設計が更新漏れを起こしやすくしています。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="講座の現在名を講座表に一度だけ保存します。申込は講座IDを参照するため、名前の変更は一行で表せます。" hidden><figure id="ip-normalization-case-1" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-normalization-case-1-caption"><table><caption id="ip-normalization-case-1-caption">講座表の一行を変更</caption><thead><tr><th scope="col">識別する値</th><th scope="col">記録</th><th scope="col">意味</th></tr></thead><tbody><tr><td>C1</td><td>データ基礎</td><td>申込からIDで参照</td></tr><tr><td>C2</td><td>情報活用</td><td>申込からIDで参照</td></tr></tbody></table></div><figcaption>講座の現在名を講座表に一度だけ保存します。申込は講座IDを参照するため、名前の変更は一行で表せます。</figcaption></figure><p>講座の現在名を講座表に一度だけ保存します。申込は講座IDを参照するため、名前の変更は一行で表せます。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="現在価格と申込時に合意した料金は異なる事実です。料金まで現在値への参照だけにすると、価格改定で過去の取引が変わって見えるため、申込時料金は取引の記録として残します。" hidden><figure id="ip-normalization-case-2" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-normalization-case-2-caption"><table><caption id="ip-normalization-case-2-caption">申込時の料金は残す</caption><thead><tr><th scope="col">識別する値</th><th scope="col">記録</th><th scope="col">意味</th></tr></thead><tbody><tr><td>S01 / C1</td><td>申込時1000円</td><td>現在価格1200円</td></tr><tr><td>S02 / C1</td><td>申込時1200円</td><td>現在価格1200円</td></tr></tbody></table></div><figcaption>現在価格と申込時に合意した料金は異なる事実です。料金まで現在値への参照だけにすると、価格改定で過去の取引が変わって見えるため、申込時料金は取引の記録として残します。</figcaption></figure><p>現在価格と申込時に合意した料金は異なる事実です。料金まで現在値への参照だけにすると、価格改定で過去の取引が変わって見えるため、申込時料金は取引の記録として残します。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>一部だけ名前を変更</dt><dd>同じC1の現在名が二種類になりました。入力した人の誤字だけの問題ではなく、同じ事実を複数か所で保つ設計が更新漏れを起こしやすくしています。</dd><dt>講座表の一行を変更</dt><dd>講座の現在名を講座表に一度だけ保存します。申込は講座IDを参照するため、名前の変更は一行で表せます。</dd><dt>申込時の料金は残す</dt><dd>現在価格と申込時に合意した料金は異なる事実です。料金まで現在値への参照だけにすると、価格改定で過去の取引が変わって見えるため、申込時料金は取引の記録として残します。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<span id="ip-normalization-independent"></span>

## 自力で確認　社員と部署の台帳を整理する

社員番号、社員名、部署番号、現在の部署名を社員の各行へ保存しています。部署D1には四人いて、部署名の改称で二人分だけ訂正されました。どんな問題があり、どの表へ何を置けば防ぎやすいでしょうか。さらに異動前の所属を人事履歴として残すなら、現在の所属と同じ一列で管理してよいか考えてください。

<details><summary>設計と確認方法を読む</summary><p>D1の現在名が複数の値で残る更新異常です。部署表に部署番号と現在名を置き、社員表の現在部署番号から参照すれば、部署名の変更を一か所で表せます。社員四人の記録は残します。過去の所属は現在所属と時点が異なるため、社員番号・部署番号・適用期間などを持つ履歴として設計します。現在の部署名が改称されたときに過去の表示をどう扱うかも、履歴の要件に合わせて決めます。</p></details>

## 補足　正規形の名前は、整理の理由を学ぶ手掛かり

現行シラバスは正規化の必要性を学習対象とし、詳細な正規化の内容は問わないとしています。第1正規形、第2正規形、第3正規形などの形式的な手順は、この試験の必須暗記として扱いません。補足として、繰返し項目を整理すること、組合せの識別値の一部だけに関わる事実を分けること、別の対象を経由して決まる事実をその対象へ置くことが、更新異常を減らす理由につながると理解すればよいでしょう。

本章の中心は、値を変更・追加・削除した後も事実が矛盾なく残るかを、具体的な記録で説明することです。複雑な関数従属の証明や高度な分解手順は任意の発展学習です。


## 出典と学習の範囲

[IPA「ITパスポート試験シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の該当項目を基にした独自教材です。出題範囲と用語例の確認日：2026年11月28日。例題の名称・記録・金額は学習用に作成しています。
