---
{"stableId":"cb2-classification-case","qualification":"cost-beginner","title":"原価の分類を例題で練習｜製造原価・販売費・在庫","description":"請求書と作業票を読み、直接費・間接費・販売費を区分する原価計算初級の例題です。金額の合計が合っていても残る分類の誤りを、在庫と営業利益から見つけます。","order": 8,"minutes":107,"sample":false,"updated":"2026-12-02","unit":1,"syllabus":[1],"scopeLabel":"原価計算初級・現行の公式出題範囲","subject":"cost","objectives":["費用を活動の目的・費目・原価計算対象の順に分類する","専用費と共通費を切り分け、元の明細と製品別集計を照合する","販売分の原価から利益を求め、集計先の変化と担当者の判断を区別する"],"prerequisite":"ユニット1の前章まで。配賦額は資料に与えられるため、配賦率の計算は前提にしません。","keywords":["原価計算初級 総合問題","費目別分類","直接費","間接費","製造原価","売上原価","営業利益","原価の分類 例題","原価の分類の練習問題","原価計算 分類 練習問題"],"glossary":[{"term":"原価計算対象","definition":"原価を集める製品・サービス・部門などの単位"},{"term":"原票","definition":"金額や使用先を確かめる手掛かりになる元の記録"},{"term":"間接費","definition":"対象に直接結び付く額を把握できないので共通費として配分する原価"},{"term":"売上総利益","definition":"売上高から売上原価を控除した利益"},{"term":"営業利益","definition":"売上総利益から販売費及び一般管理費を控除した利益"},{"term":"二重計上","definition":"一つの金額を同じ集計に二度含めること"}],"inlineGlossary":[{"id":"expense-purpose","term":"用途","definition":"支払や資源の消費が、製造・販売・管理のどの活動に使われたか。"},{"id":"direct-charge","term":"直課","definition":"対象が資料で特定できる原価を、その対象の欄へ直接加える計算。"},{"id":"finished-inventory","term":"月末製品","definition":"月末までに完成し、まだ販売していない製品と、そこに残る原価。"}]}
---

<span id="first-reading"></span>

製品の原価を計算するときは、請求書や日報のどの明細を、集計表のどの欄へ写すかを決めます。最初に明細の<a class="lesson-term" data-lesson-term href="#lesson-term-expense-purpose">用途</a>を読み、製造、販売、一般管理を分けます。製造分については、使った資源が材料、労働力、それ以外のどれかを確認し、製品ごとの額が分かる明細をその製品へ<a class="lesson-term" data-lesson-term href="#lesson-term-direct-charge">直課</a>します。請求書や日報のように、集計の根拠となる元の記録を原票といいます。

製品ごとの金額を集めたら、その原価を販売した分と、まだ売れていない分に分けます。売れた分の原価は売上に対応させます。完成したものの売れていない分は<a class="lesson-term" data-lesson-term href="#lesson-term-finished-inventory">月末製品</a>です。したがって、元の請求額と製造原価の合計が同じでも、金額を付けた製品が違えば、当月の利益が変わる場合があります。

この章では、分類した費用が製品の原価、在庫、売上原価のどこに残るかまで追います。配賦は共通費を製品などに分ける手続です。ここでは配賦額を資料で示し、金額を移す順序を練習します。具体的な配賦率はユニット2で学びます。

<span id="objective-1"></span>

## 一枚の請求書でも、用途が異なれば行を分ける

費用の名前だけで集計先は決まりません。電気代を例にすると、加工機を動かす工場分は製造活動、売場を照らす分は販売活動、経理室の照明は全社の管理活動です。電気の使用量や請求内訳で区分できる問題では、その根拠に沿って金額を振り分けます。製造分の電気代は、材料費と労務費以外の製造原価である経費に当たります。

製造分でも、製品Aだけに使った額が原票で分かればAの直接経費、AとBが共に使い、製品ごとの金額を直接測れなければ製造間接費です。どの活動に使ったか、何を使ったか、どの製品に追跡できるか。三つの答えを別々に持つと、製造間接費と販管費を取り違えにくくなります。

<figure id="cb2-classification-case-electricity-source" data-cb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 273" width="432" height="273" role="img" aria-labelledby="cb2-classification-case-electricity-source-title cb2-classification-case-electricity-source-desc"><title id="cb2-classification-case-electricity-source-title">電力使用明細 D101</title><desc id="cb2-classification-case-electricity-source-desc">加工機：A・Bの製造に共用は6,000円。売場の照明は2,000円。経理室の照明は1,000円。一枚の請求額9,000円を用途で読み分ける原票の見本。工場分6,000円だけが製造原価へ進みます。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><path d="M16 12H386L416 42V261H16Z M386 12V42H416" fill="var(--paper)" stroke="var(--muted)" stroke-width="2"/><text x="32" y="46" font-size="21" text-anchor="start" fill="currentColor">電力使用明細 D101</text><text x="32" y="73" font-size="18" text-anchor="start" fill="currentColor">学習用の架空資料</text><path d="M32 84H398" stroke="var(--muted)"/><text x="32" y="110" font-size="18" text-anchor="start" fill="currentColor">加工機：A・Bの製造に共用</text><text x="398" y="135" font-size="19" text-anchor="end" fill="currentColor">6,000円</text><text x="32" y="166" font-size="18" text-anchor="start" fill="currentColor">売場の照明</text><text x="398" y="191" font-size="19" text-anchor="end" fill="currentColor">2,000円</text><text x="32" y="222" font-size="18" text-anchor="start" fill="currentColor">経理室の照明</text><text x="398" y="247" font-size="19" text-anchor="end" fill="currentColor">1,000円</text></g></svg><figcaption>一枚の請求額9,000円を用途で読み分ける原票の見本。工場分6,000円だけが製造原価へ進みます。</figcaption></figure>

<figure id="classify-route">
<figcaption>図　電気代の明細を、販売・管理と製造から読み分ける</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="電気代を活動、費目、製品別の追跡可能性で分けた表">
<table>
<thead><tr><th scope="col">使い道</th><th scope="col">活動</th><th scope="col">費目と集計先</th></tr></thead>
<tbody>
<tr><th scope="row">A・B共用の加工機 6,000円</th><td>製造</td><td>経費。両製品へ共通のため製造間接費</td></tr>
<tr><th scope="row">売場の照明 2,000円</th><td>販売</td><td>販売費。製品の製造原価には入れない</td></tr>
<tr><th scope="row">経理室 1,000円</th><td>一般管理</td><td>一般管理費。製品の製造原価には入れない</td></tr>
</tbody>
</table>
</div>
</figure>

<span id="worked-1"></span>

### 例題1　電気代の請求書のうち、工場の使用分はいくらか

上の9,000円の請求書は一枚ですが、使用記録を見ると工場6,000円、売場2,000円、経理室1,000円に分かれます。製造原価への入口に入るのは6,000円だけです。売場と経理室の3,000円は当月の販管費へ回します。6,000＋2,000＋1,000＝9,000円と照合すれば、区分し忘れた金額がないと分かります。

製造分6,000円がA専用であると新しい記録から確かめられた場合でも、電気という資源と製造という目的は同じです。変わるのはAへ直接集計できるかどうかです。費目名を覚えた後は「どの条件が変わったか」を説明してみてください。分類の軸は、同じ資料を違う目的で読むために使います。

<span id="objective-2"></span>

## 直接分を製品へ、共通分はいったん集計箱へ入れる

原票に製品番号がある費用は、判明した額をその製品に入れます。共通分は別欄にため、資料に示された配賦額を一度だけ製品別の集計に加えます。配賦前の共通費と配賦後の各製品の負担額は同じ資源の消費を別の段階で見たものです。製品原価の合計へ両方を足すと重複します。

元の資料の総額と、分類した行を足した総額を先に照合します。次に、共通費が全額配賦される条件では、製品別に割り当てた金額が共通費の合計へ戻るか確認します。最後に、直接費と配賦額を足し、製造原価に含めた金額全体と付き合わせます。各段階で照合すると、合わないときに確認し直す資料が分かります。

<span id="worked-2"></span>

### 例題2　木工工房で製品A・Bの原価を集める

電気代の内訳は例題1のとおりです。ほかに下の原票があります。期首・期末に仕掛品はなく、原価を集計した分はすべて完成しています。

| 資料 | A専用 | B専用 | 工場共通 | 販売・管理 |
| --- | ---: | ---: | ---: | ---: |
| 木材の払出票 | 16,000 | 10,000 | — | — |
| 加工作業票 | 12,000 | 8,000 | — | — |
| 外注加工の請求書 | 6,000 | — | — | — |
| 工場の監督作業票 | — | — | 4,000 | — |
| 共用消耗品の払出票 | — | — | 2,000 | — |
| 電気代の使用明細 | — | — | 6,000 | 3,000 |
| 広告費 | — | — | — | 5,000 |

単位は円です。直接費を先に集計するとA34,000円、B18,000円です。共通費は4,000＋2,000＋6,000＝12,000円。工場の配賦表ではA7,500円、B4,500円と定められています。Aの完成原価は34,000＋7,500＝41,500円、Bは18,000＋4,500＝22,500円です。

二つの製品を足した64,000円は、配賦前の34,000＋18,000＋12,000円と一致します。さらに販管費8,000円を足すと、資料の全額72,000円へ戻ります。電気代の全額9,000円を製造分に移した場合、全体の72,000円は合っていても、製造活動の使用明細と一致しません。配賦した12,000円をもう一度足した場合は、全体の合計も12,000円多くなります。

<span id="objective-3"></span>

## 完成品のうち販売分の原価だけを売上と組み合わせる

完成原価が求まっても、作ったものをすべて売ったとは限りません。複数の製品を集計するときは、製品ごとに「完成原価を何個で割るか」「その単位原価を販売何個に掛けるか」を確かめます。ここでは製品別に単位原価が一様で、月初に製品在庫はありません。製品AとBをまとめて平均すると、それぞれの原価の違いが消えるため、先に製品別の単位原価を出します。

<span id="worked-3"></span>

### 例題3　売れ残りを在庫に残し、二段階の利益を求める

Aは50個完成し、40個を1個1,400円で販売しました。Bは30個完成し、全30個を1個1,200円で販売しました。Aの単位原価は41,500÷50＝830円、Bは22,500÷30＝750円です。

Aの販売分は830円×40個＝33,200円で、残りの10個分8,300円は在庫に残ります。Bの販売分は750円×30個＝22,500円です。売上高は56,000＋36,000＝92,000円、売上原価は33,200＋22,500＝55,700円。売上総利益は36,300円で、販管費8,000円を引いた営業利益は28,300円です。55,700円と在庫8,300円を足すと完成原価64,000円へ戻ります。

この結果から、部門責任者の管理が改善したと直ちに判断することはできません。販売数量や売価の差、部門間の配賦額の変更にも利益は反応します。説明する相手が作業の責任者なら、元の作業時間や使用量が変わったかを別の資料で確かめます。

<p>Aの販売が40個から30個へ減りました。完成数量、単価、Bの販売、販管費は同じです。何が在庫へ移り、営業利益はいくらになるかを計算してください。</p>
<details id="try-classify-fewer-sales">
<summary>販売数が違うときの解答を開く</summary>
<p>追加で売れ残る10個分の原価8,300円が在庫に残ります。在庫は16,600円。売上高は78,000円、売上原価はA24,900円とB22,500円で47,400円、営業利益は78,000−47,400−8,000＝22,600円です。営業利益の減少5,700円は、売上減少14,000円と売上原価減少8,300円の差でも確かめられます。</p>
</details>

<span id="worked-classify-meter-correction"></span>

### 応用例題　使用記録を訂正した後、利益への影響まで確かめる

製品への原価の負担額が変わると、工場全体で使った金額が同じでも、売上原価と在庫への分かれ方が変わることがあります。どちらの製品に原価が移ったかを確かめてから、その製品が何個売れたかを見ます。

例題2の電気代について、補助メーターの記録が見つかりました。工場分6,000円のうち3,000円はA専用の加工機に使ったと確認できたため、Aの直接経費へ移します。共通費の残り9,000円は、改めて配賦表に示されたA6,000円、B3,000円で分けます。工場が支払う電気代、完成・販売数量、売価、販管費は例題2・3と同じです。

<figure id="classify-correction-flow">
<figcaption>原価の照合表　上の三行の合計を、A・Bの完成原価の合計と照らし合わせる</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-label="直接費への訂正が配賦と販売分の原価に及ぼす影響">
<table>
<thead><tr><th scope="col">確認する欄</th><th scope="col">訂正前</th><th scope="col">訂正後</th><th scope="col">検算の着眼点</th></tr></thead>
<tbody>
<tr><th scope="row">Aの直接費</th><td>34,000円</td><td><strong>37,000円</strong></td><td>専用の電気代3,000円がここへ移る</td></tr>
<tr><th scope="row">Bの直接費</th><td>18,000円</td><td>18,000円</td><td>B専用の記録に変更はない</td></tr>
<tr><th scope="row">配賦前の製造間接費</th><td>12,000円</td><td><strong>9,000円</strong></td><td>専用分を除いてからAとBへ分ける</td></tr>
<tr><th scope="row">Aの完成原価</th><td>41,500円</td><td>43,000円</td><td>直接費37,000円と配賦額6,000円の合計</td></tr>
<tr><th scope="row">Bの完成原価</th><td>22,500円</td><td>21,000円</td><td>直接費18,000円と配賦額3,000円の合計</td></tr>
<tr><th scope="row">販売分と在庫への分かれ方</th><td>売上原価55,700円、在庫8,300円</td><td><strong>売上原価55,400円、在庫8,600円</strong></td><td>どちらも合計は完成原価64,000円</td></tr>
</tbody>
</table>
</div>
</figure>

**元の資料へ戻す。** 訂正後の製造原価は37,000＋18,000＋9,000＝64,000円。専用の電気代をAへ足した後も共通費を12,000円のまま配賦すると、合計が3,000円多くなります。費目は経費、活動は製造のままで、原票が変えたのは専用分を追跡できるかという判断です。

**売れた割合で行き先を確かめる。** Aは50個のうち40個を販売しました。訂正後の単位原価は860円なので、売上原価は34,400円、在庫は8,600円です。Bは30個すべて売れたため、完成原価21,000円の全額が売上原価になります。二製品の売上原価は55,400円です。売上高92,000円から引いた売上総利益は36,600円。販管費8,000円を引くと営業利益は28,600円です。

**差を逆向きにたどる。** 訂正前に比べてAの完成原価は1,500円増え、Bは同額減りました。Aの2割が未販売なので、移った1,500円のうち300円が在庫側に残ります。Bから減った金額は全て販売分に入っていたため、売上原価全体では300円減り、営業利益は300円増えます。支払額や作業量が変わったわけではないので、工場の能率が上がったと判断する材料にはなりません。

両製品がすべて売れた場合も、訂正前の原価と訂正後の原価を比べてみましょう。どちらも完成原価64,000円が当期の売上原価へ移ります。製品別の原価は変わりますが、売上高と販管費を同じ条件で比べると、工房全体の営業利益に訂正による差は出ません。この違いから、全社の利益に影響が出るかどうかは、総額だけでなく原価の一部が在庫に残るかどうかにも左右されると分かります。


<section class="cb-visual-lab" id="cb2-classification-case-visual-lab" data-cb-lab aria-labelledby="cb2-classification-case-lab-title"><h3 id="cb2-classification-case-lab-title">製品番号を変えると、全体の利益まで変わるか</h3><p>例題2・3の原価・完成数・販売数・売価を使います。専用分を発見した比較では、その3,000円を共通一覧から外すことも必要です。</p><fieldset data-cb-lab-controls hidden><legend>条件を比べる</legend><label for="cb2-classification-case-control-base"><input id="cb2-classification-case-control-base" type="radio" name="cb2-classification-case-case" value="base" data-cb-lab-choice checked> 工場分は全て共通とする</label><label for="cb2-classification-case-control-a"><input id="cb2-classification-case-control-a" type="radio" name="cb2-classification-case-case" value="a" data-cb-lab-choice> 3,000円はA専用だった</label><label for="cb2-classification-case-control-b"><input id="cb2-classification-case-control-b" type="radio" name="cb2-classification-case-case" value="b" data-cb-lab-choice> 3,000円はB専用だった比較</label></fieldset><div data-cb-lab-state="base" data-cb-lab-label="工場分は全て共通とする" data-cb-lab-summary="元の指定配賦ではA完成41,500円、B22,500円。販売A40/50、B30/30から売上原価55,700円・在庫8,300円、営業利益28,300円です。"><figure id="cb2-classification-case-case-base" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 244" width="432" height="244" role="img" aria-labelledby="cb2-classification-case-case-base-title cb2-classification-case-case-base-desc"><title id="cb2-classification-case-case-base-title">完成原価64,000円の行き先</title><desc id="cb2-classification-case-case-base-desc">当月の売上原価55,700円、月末の製品在庫8,300円。元の指定配賦ではA完成41,500円、B22,500円。販売A40/50、B30/30から売上原価55,700円・在庫8,300円、営業利益28,300円です。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="28" font-size="20" text-anchor="start" fill="currentColor">完成原価64,000円の行き先</text><rect x="24.0000" y="52" width="334.2000" height="40" fill="var(--teal)" stroke="var(--paper)"/><rect x="358.2000" y="52" width="49.8000" height="40" fill="var(--blue-accent)" stroke="var(--paper)"/><text x="24" y="118" font-size="18" text-anchor="start" fill="currentColor">合計 64,000円</text><rect x="24" y="139" width="16" height="16" fill="var(--teal)"/><text x="50" y="153" font-size="18" text-anchor="start" fill="currentColor">当月の売上原価</text><text x="410" y="153" font-size="18" text-anchor="end" fill="currentColor">55,700円</text><rect x="24" y="171" width="16" height="16" fill="var(--blue-accent)"/><text x="50" y="185" font-size="18" text-anchor="start" fill="currentColor">月末の製品在庫</text><text x="410" y="185" font-size="18" text-anchor="end" fill="currentColor">8,300円</text></g></svg><figcaption>元の指定配賦ではA完成41,500円、B22,500円。販売A40/50、B30/30から売上原価55,700円・在庫8,300円、営業利益28,300円です。</figcaption></figure></div><div data-cb-lab-state="a" data-cb-lab-label="3,000円はA専用だった" data-cb-lab-summary="Aへ3,000円を直課し、残る共通費9,000円は指定どおりA6,000円・B3,000円です。完成原価A43,000円・B21,000円から、在庫8,600円・営業利益28,600円になります。" hidden><figure id="cb2-classification-case-case-a" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 244" width="432" height="244" role="img" aria-labelledby="cb2-classification-case-case-a-title cb2-classification-case-case-a-desc"><title id="cb2-classification-case-case-a-title">完成原価64,000円の行き先</title><desc id="cb2-classification-case-case-a-desc">当月の売上原価55,400円、月末の製品在庫8,600円。Aへ3,000円を直課し、残る共通費9,000円は指定どおりA6,000円・B3,000円です。完成原価A43,000円・B21,000円から、在庫8,600円・営業利益28,600円になります。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="28" font-size="20" text-anchor="start" fill="currentColor">完成原価64,000円の行き先</text><rect x="24.0000" y="52" width="332.4000" height="40" fill="var(--teal)" stroke="var(--paper)"/><rect x="356.4000" y="52" width="51.6000" height="40" fill="var(--blue-accent)" stroke="var(--paper)"/><text x="24" y="118" font-size="18" text-anchor="start" fill="currentColor">合計 64,000円</text><rect x="24" y="139" width="16" height="16" fill="var(--teal)"/><text x="50" y="153" font-size="18" text-anchor="start" fill="currentColor">当月の売上原価</text><text x="410" y="153" font-size="18" text-anchor="end" fill="currentColor">55,400円</text><rect x="24" y="171" width="16" height="16" fill="var(--blue-accent)"/><text x="50" y="185" font-size="18" text-anchor="start" fill="currentColor">月末の製品在庫</text><text x="410" y="185" font-size="18" text-anchor="end" fill="currentColor">8,600円</text></g></svg><figcaption>Aへ3,000円を直課し、残る共通費9,000円は指定どおりA6,000円・B3,000円です。完成原価A43,000円・B21,000円から、在庫8,600円・営業利益28,600円になります。</figcaption></figure></div><div data-cb-lab-state="b" data-cb-lab-label="3,000円はB専用だった比較" data-cb-lab-summary="追加原票がB専用3,000円を示し、残る共通費はA6,000円・B3,000円とする比較です。完成原価A40,000円・B24,000円、売上原価56,000円・在庫8,000円で、営業利益28,000円です。" hidden><figure id="cb2-classification-case-case-b" data-cb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 244" width="432" height="244" role="img" aria-labelledby="cb2-classification-case-case-b-title cb2-classification-case-case-b-desc"><title id="cb2-classification-case-case-b-title">完成原価64,000円の行き先</title><desc id="cb2-classification-case-case-b-desc">当月の売上原価56,000円、月末の製品在庫8,000円。追加原票がB専用3,000円を示し、残る共通費はA6,000円・B3,000円とする比較です。完成原価A40,000円・B24,000円、売上原価56,000円・在庫8,000円で、営業利益28,000円です。</desc><g font-family="sans-serif" font-size="18" fill="currentColor"><text x="16" y="28" font-size="20" text-anchor="start" fill="currentColor">完成原価64,000円の行き先</text><rect x="24.0000" y="52" width="336.0000" height="40" fill="var(--teal)" stroke="var(--paper)"/><rect x="360.0000" y="52" width="48.0000" height="40" fill="var(--blue-accent)" stroke="var(--paper)"/><text x="24" y="118" font-size="18" text-anchor="start" fill="currentColor">合計 64,000円</text><rect x="24" y="139" width="16" height="16" fill="var(--teal)"/><text x="50" y="153" font-size="18" text-anchor="start" fill="currentColor">当月の売上原価</text><text x="410" y="153" font-size="18" text-anchor="end" fill="currentColor">56,000円</text><rect x="24" y="171" width="16" height="16" fill="var(--blue-accent)"/><text x="50" y="185" font-size="18" text-anchor="start" fill="currentColor">月末の製品在庫</text><text x="410" y="185" font-size="18" text-anchor="end" fill="currentColor">8,000円</text></g></svg><figcaption>追加原票がB専用3,000円を示し、残る共通費はA6,000円・B3,000円とする比較です。完成原価A40,000円・B24,000円、売上原価56,000円・在庫8,000円で、営業利益28,000円です。</figcaption></figure></div><p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>三つの条件と理由を読む</summary><dl><dt>工場分は全て共通とする</dt><dd>元の指定配賦ではA完成41,500円、B22,500円。販売A40/50、B30/30から売上原価55,700円・在庫8,300円、営業利益28,300円です。</dd><dt>3,000円はA専用だった</dt><dd>Aへ3,000円を直課し、残る共通費9,000円は指定どおりA6,000円・B3,000円です。完成原価A43,000円・B21,000円から、在庫8,600円・営業利益28,600円になります。</dd><dt>3,000円はB専用だった比較</dt><dd>追加原票がB専用3,000円を示し、残る共通費はA6,000円・B3,000円とする比較です。完成原価A40,000円・B24,000円、売上原価56,000円・在庫8,000円で、営業利益28,000円です。</dd></dl></details></section>

<section class="guided-lesson" id="guided-classification-case" aria-labelledby="guided-classification-case-title">
<h3 id="guided-classification-case-title">途中で確認　総額が同じでも、売上原価が動く理由を確かめる</h3>
<p id="guided-classification-case-prompt">当月の製造原価のうち、Bに入れた2,000円がA専用だったと分かり、Aに付け直します。月初の製品在庫と、月初・月末の仕掛品はありません。当月完成分のうちBは全量、Aは4分の3を販売しました。各製品の単位原価は製品内で同じです。売上高と販管費は変わりません。売上原価と営業利益はどう変わりますか。</p>
<form data-guided-practice data-expected="c" data-guided-hint="" aria-describedby="guided-classification-case-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label class="quiz-option"><input type="radio" name="guided" value="a" data-guided-hint="工場の原価総額は同じでも、AとBではそのうち当月に費用となる割合が異なります。"> 売上原価と営業利益はともに変わらない</label>
<label class="quiz-option"><input type="radio" name="guided" value="b" data-guided-hint="Aに付け直した2,000円のうち、販売した4分の3は当月の売上原価へ入ります。"> 売上原価は2,000円減り、営業利益は2,000円増える</label>
<label class="quiz-option"><input type="radio" name="guided" value="c" data-guided-hint=""> 売上原価は500円減り、営業利益は500円増える</label>
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>Bの売上原価は2,000円減り、Aの売上原価は2,000×3÷4＝1,500円増えます。差引き500円の減少です。Aの在庫は500円増え、売上高と販管費は同じなので営業利益も500円増えます。</p>
</details>
</section>

<span id="worked-classification-payroll"></span>

### 作業票の内訳で、工場の配賦額の誤りを見つける

給与の記録では、一人分の支給額に複数の用途の作業が含まれることがあります。同じ人の作業でも、製造と販売の時間は作業票で区分します。製造分はさらに、製品を直接追える作業と工場共通の作業に分けます。時間単価が同じなら、製造の時間、販売の時間をそれぞれ金額に直すと、給与の総額まで照合できます。

工房のスタッフ1人が、時給1,500円で下の仕事を担当しました。製造分については、共通点検の原価3,000円をA・Bへ各1,500円ずつ配賦する指定です。

| 作業票の記録 | 時間 | 金額 | 正しい集計先 |
| --- | ---: | ---: | --- |
| 製品Aを加工 | 6時間 | 9,000円 | Aの直接労務費 |
| 製品Bを加工 | 4時間 | 6,000円 | Bの直接労務費 |
| 工場でA・B共用の設備を点検 | 2時間 | 3,000円 | 製造間接費 |
| 売場で販売時の包装を担当 | 3時間 | 4,500円 | 販売費 |

この給与に由来する製造原価はAが10,500円、Bが7,500円。製造分18,000円と販売費4,500円を合わせると、15時間分の給与22,500円になります。販売時の包装は、ここでは売場で行う販売活動です。製品を作る工程で行う包装とは、同じ「包装」でも集計先が変わります。

誤って包装分まで工場共通とした集計表では、共通分7,500円の配賦がA4,500円、B3,000円と記録されていました。製造原価はA13,500円、B9,000円となり、販売費は計上されません。給与の総額22,500円には合います。製造の時間が12時間なのに、全15時間分が製造へ入っている点を作業票で見つけましょう。

月初の製品在庫と仕掛品がなく、当月末に仕掛品もないとします。各製品の単位原価は製品内で同じです。Aは完成した分の5分の3、Bは全量を販売しました。誤った集計表では、Aに3,000円、Bに1,500円を余分に含めています。売上原価の過大額はAが3,000×3÷5＝1,800円、Bが1,500円で、合計3,300円です。Aの在庫も1,200円多く残ります。販売費は4,500円少ないので、売上高とその他の費用が同じなら営業利益は4,500−3,300＝1,200円多く見えます。訂正後の営業利益は、誤った集計表から1,200円下がります。

最初に作業票と製造原価の範囲を確かめ、次に増減が販売分と在庫にいくらずつ入るかを調べると、合計が合っている表でも誤りの箇所を説明できます。

<span id="worked-transfer"></span>

### 例題　二つの明細を直し、製造原価と販売費の合計へ戻す

月初の在庫と月初・月末の仕掛品はなく、A・Bは各10個完成しました。Aを4個、Bを8個販売し、製品ごとの単位原価は製品内で等しいとします。訂正前は、完成原価がA20,000円、B30,000円、当月の販売費が6,000円です。二件の原票を確認すると、Aの4,000円はB専用、Bの2,000円は店頭の陳列に使った費用だと分かりました。

| 原票の訂正 | Aの完成原価への差 | Bの完成原価への差 | 当月の販売費への差 |
| --- | ---: | ---: | ---: |
| B専用の明細 | −4,000円 | ＋4,000円 | 0円 |
| 店頭の陳列に使った明細 | 0円 | −2,000円 | ＋2,000円 |
| 訂正後の金額 | 16,000円 | 32,000円 | 8,000円 |

訂正前は20,000＋30,000＋6,000＝56,000円、訂正後も16,000＋32,000＋8,000＝56,000円です。次に、Aの売上原価は16,000円の4割で6,400円、Bは32,000円の8割で25,600円と求められます。訂正前の売上原価32,000円と訂正後の32,000円は同じです。製品別の増減が打ち消し合ったためで、販売費が2,000円増えた分、営業利益は2,000円減ります。

<details>
<summary>売れ残りの金額まで検算する</summary>
<p>訂正後の月末製品はA9,600円、B6,400円。合計16,000円を売上原価32,000円に足せば、訂正後の完成原価48,000円に戻ります。訂正前の月末製品18,000円との差は2,000円です。売上原価・販売費・在庫の三つを横に並べると、販売費に移した分がどこから減ったか確認できます。</p>
</details>

## 自力演習　別の製品で分類と仕上げを行う

袋Cを24個完成させ、18個を1個1,600円で販売しました。工場にこの製品だけの材料9,600円と労務費7,200円、全製品共用の電気代のうち問題でCへの配賦額とされた2,400円があります。売場の賃料のうちCの販売に対応する当月分は3,000円とします。月初在庫、他の費用、単位原価のばらつきはありません。Cの売上総利益と販管費控除後の利益を求め、最後に原価を検算してください。

<details id="try-classify-new-product">
<summary>袋Cの解答を開く</summary>
<p>完成原価は9,600＋7,200＋2,400＝19,200円なので、1個800円です。売上は18×1,600＝28,800円、売上原価は18×800＝14,400円。売上総利益は14,400円で、販管費3,000円を控除した利益は11,400円です。残る6個の原価4,800円を売上原価に足すと19,200円へ戻ります。売場の賃料を製造原価へ入れると、売れ残りに販売費の一部が残ってしまいます。</p>
</details>

次は[ユニット1の総合確認](../tests/cost-beginner-unit-1-review/)で、別の資料を使って確かめましょう。その後のユニット2では、個々の消費量や配賦額を、自分で元の記録から求めます。

## 公式資料で確かめる

- [日本商工会議所・原価計算初級の出題範囲（1 基礎概念）](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)
- [日本商工会議所・公開サンプルの案内](https://www.kentei.ne.jp/bookkeeping/ca/sample)

出題範囲は2026年12月2日に確認しました。事例・数値・設問は当サイトで作成しました。
