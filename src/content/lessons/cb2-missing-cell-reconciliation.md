---
{
  "stableId": "cb2-missing-cell-reconciliation",
  "qualification": "cost-beginner",
  "title": "損益表の空欄から在庫・数量を逆算する",
  "description": "原価と損益のつながりを使い、空欄を埋める順序を選びます。営業利益から売上原価、月末製品と販売数量へ戻り、資料の不一致や情報不足も例題で確かめます。",
  "order": 21,
  "minutes": 105,
  "sample": false,
  "updated": "2026-12-02",
  "unit": 3,
  "subject": "cost",
  "syllabus": [3],
  "scopeLabel": "原価計算初級・現行範囲3(2)・3(3)に基づく独自の応用",
  "objectives": [
    "確定した資料と未確定の欄を分け、原価の保存関係から計算できる空欄を選ぶ",
    "営業利益から売上原価へ戻り、製品別の原価と単位原価を使って在庫・数量を復元する",
    "独立した記録と数量の制約で結果を検証し、資料の不一致と情報不足を区別する"
  ],
  "prerequisite": "仕掛品と製品の二段階の式、製品別の原価と販管費、月次損益計算書を確認してください。必要な関係は本文でも説明します。",
  "keywords": ["原価計算初級 空欄", "売上原価 逆算", "月末製品原価 求め方", "製品別損益計算書", "在庫数量 逆算", "原価表 検算"],
  "glossary": [
    {"term": "確定値", "definition": "この章で、資料の対象・期間・内容を照合し、計算の根拠として正しいと確認した値。"},
    {"term": "未確定値", "definition": "資料や計算からまだ値が決まっていない欄の金額・数量。"},
    {"term": "販売可能原価", "definition": "月初の製品原価と当月完成原価を合わせた、販売分と月末製品へ分かれる原価の合計。"},
    {"term": "数量制約", "definition": "販売数が販売可能数を超えないなど、数量の関係が満たすべき条件。"}
  ],
  "inlineGlossary": [
    {"id": "known", "term": "確定値", "definition": "この章では、資料の対象・期間・内容を照合し、計算の根拠として正しいと確認した値です。"},
    {"id": "unknown", "term": "未確定値", "definition": "資料や計算から、まだ値が決まっていない欄です。空欄をゼロと決めず、ほかの条件との関係を調べます。"},
    {"id": "available", "term": "販売可能原価", "definition": "月初製品と当月完成品の原価の合計です。ほかの増減がなければ、売上原価と月末製品原価へ分かれます。"},
    {"id": "constraint", "term": "数量制約", "definition": "販売可能数を超えて売れないなど、計算した数量が守る必要のある条件です。"}
  ]
}
---

<span id="first-reading"></span>

原価表や損益計算書の空欄は、表の上から順に埋められるとは限りません。営業利益が先に分かっているなら、そこへ販管費を戻して売上総利益を求め、売上高との差から売上原価を計算できます。その売上原価を製品の原価の式へ入れると、月末に残る原価にも戻れます。完成原価から利益へ進んだ順序を、分かっている資料に応じて逆にたどる方法です。

ただし、数字が書いてある欄がすべて正しいとは限りません。この章では、対象・期間・内容を照合して正しいと確認した値を<a class="lesson-term" data-lesson-term href="#lesson-term-known">確定値</a>、まだ値が決まっていない欄を<a class="lesson-term" data-lesson-term href="#lesson-term-unknown">未確定値</a>と呼びます。計算途中の転記額を確定値のように使うと、誤りをほかの空欄へ広げることがあります。どの資料を根拠にできるかを確認してから、次に求める欄を選びます。

## まず、金額が何を表しているかをそろえる

同じ「原価」でも、当月に新たに使った原価、当月に完成した品の原価、当月に売れた品の原価は異なります。前の月からの在庫と、次の月へ残る在庫があるためです。空欄の横には、金額だけでなく「今月の製造費」「今月の完成分」「今月の販売分」など、意味を短く書いてください。

[仕掛品の計算](../cb2-wip/)では、月初の作りかけへ当月に使った原価を加え、その全体を完成分と月末の作りかけへ分けました。[製品と売上原価](../cb2-finished/)では、月初製品へ完成分を加え、その全体を販売分と月末製品へ分けました。この章でも、完成・販売・残存以外の増減がない例は、次の二本の関係を使います。

| 管理する段階 | 入ってきた原価の合計 | 分かれる先の原価の合計 |
| --- | --- | --- |
| 仕掛品 | 月初仕掛品＋当月製造費用 | 当月完成原価＋月末仕掛品 |
| 製品 | 月初製品＋当月完成原価 | 売上原価＋月末製品 |

製品の段階の左辺を、この章では<a class="lesson-term" data-lesson-term href="#lesson-term-available">販売可能原価</a>と呼びます。これは販売した額そのものではありません。月末に残る製品も含んだ原価の全体です。また、完成原価は一つ目の関係では出ていく額、二つ目では入ってくる額です。工房全体の原価を確かめるときに、同じ完成原価を二回足すことはしません。

損益の関係は「売上高−売上原価−販管費＝営業利益」です。引いた額を元に戻すときは足し、全体から分かっている部分を取り出すときは引きます。式の符号だけを覚えるより、売上のうち何を負担し、いくら残したかを言葉で確かめると、逆算する向きを選びやすくなります。

<span id="objective-1"></span>

## 未確定の欄が一つになった関係から求める

一つの関係の中で、値の分からない欄が一つなら、ほかの金額からその値を求められます。空欄が二つある場合でも、別の資料で一つが分かれば残る一つを計算できます。したがって、最初に表全体を一気に解こうとせず、確定値だけで次の一欄を出せる関係を探します。

たとえば「月初仕掛品＋当月製造費用＝完成原価＋月末仕掛品」のうち、当月製造費用だけが不明なら、右辺で必要な原価全体を出します。その全体のうち、すでに月初からあった原価を除けば、今月新たに加えた金額が残ります。空欄の場所が式の左側でも、原価が増減する意味は変わりません。

<span id="worked-1"></span>

### 例題1：当月製造費用が空欄の表

月初仕掛品18,000円、当月完成原価226,000円、月末仕掛品34,000円が、同じ月・同じ工房について確認できています。当月製造費用の欄だけが空欄です。完成と残存以外の原価移動はないものとします。

完成226,000円と月末に残る34,000円を足すと、月内に管理した仕掛品原価は260,000円です。そのうち18,000円は月初からありました。残りの260,000−18,000＝242,000円が、当月製造費用となります。

| 確認する位置 | 計算 | 金額 |
| --- | --- | ---: |
| 出ていった完成分と残る分 | 226,000＋34,000 | 260,000円 |
| そのうち月初からあった分 | 資料の値 | 18,000円 |
| 当月に新たに加えた分 | 260,000−18,000 | 242,000円 |

検算では、18,000＋242,000＝226,000＋34,000＝260,000円と両側を確かめます。完成原価から月末仕掛品を引いた192,000円は、管理した全体を作っていないため当月製造費用にはなりません。月末仕掛品は「使わなかった原価」ではなく、製造に使って作りかけに残した原価です。完成分と合わせて、まず全体へ戻す必要があります。

同じ資料で当月材料費108,000円、当月労務費92,000円が分かり、残りが当月製造経費であれば、経費は242,000−108,000−92,000＝42,000円です。全体の空欄を一つ求めると、その値を次の関係の確定値として使えます。どの計算から得た値かを表に残しておくと、後で元の資料へ戻れます。

### 空欄のまま残す方がよい場面

ここで材料費と労務費も不明なら、当月製造費用の合計242,000円は分かっても、三つの費目の内訳までは決まりません。合計が正しいからといって、空いた費目へ均等に割る根拠はありません。確定できた合計と、追加の明細が必要な内訳を分けて記入します。

<span id="objective-2"></span>

## 営業利益から、製品原価と数量へ戻る

営業利益は、売上高から売上原価と販管費を引いた後の額です。そのため、営業利益へ販管費を足すと売上総利益に戻ります。次に売上高から売上総利益を引くと、全体の売上原価が分かります。製品Aの売上原価が別の記録から分かるなら、全体との差が製品Bの売上原価です。

売上原価から数量へ戻すときは、その原価に対応する一個当たり原価を使います。売上高を原価の単価で割っても、販売数量にはなりません。売上高は売価に基づく金額、原価の単価は資源の消費に基づく金額で、分子と分母の種類が違うからです。単位原価が月初分と完成分で異なる場合は、どちらを販売したかの情報や、問題で指定された評価条件も必要になります。

<span id="worked-2"></span>

### 例題2：二製品の損益からYの月末製品を求める

同じ月の製品XとYの資料です。月初分と当月完成分は、Xではどちらも一個1,200円、Yではどちらも一個1,500円の原価とします。製品の増減は完成と販売だけで、月末仕掛品などの調整は済んでいます。共通管理費34,000円は、売上高比X：Y＝9：8で配賦します。全体の営業利益86,000円は正しいと確認済みです。

| 確認済みの資料 | 製品X | 製品Y |
| --- | ---: | ---: |
| 月初製品数量 | 20個 | 10個 |
| 当月完成数量 | 100個 | 90個 |
| 販売数量 | 90個 | 空欄 |
| 一個当たり原価 | 1,200円 | 1,500円 |
| 売上高 | 180,000円 | 160,000円 |
| 直接把握できる販管費 | 10,000円 | 12,000円 |

<figure id="cb2-missing-cell-reconciliation-source-record" data-cb-visual-type="artifact"><svg viewBox="0 0 440 361" role="img" aria-labelledby="cb2-missing-cell-reconciliation-source-record-title cb2-missing-cell-reconciliation-source-record-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-missing-cell-reconciliation-source-record-title">例題2の確認済み損益資料</title><desc id="cb2-missing-cell-reconciliation-source-record-desc">全体の売上高：340,000円。全体の販管費：56,000円。全体の営業利益：86,000円。Xの売上原価：90個×1,200円＝108,000円</desc><path d="M25 15 H365 L415 65 V341 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">例題2の確認済み損益資料</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">全体の売上高</text><text x="392" y="121" font-size="20" text-anchor="end">340,000円</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">全体の販管費</text><text x="392" y="185" font-size="20" text-anchor="end">56,000円</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">全体の営業利益</text><text x="392" y="249" font-size="20" text-anchor="end">86,000円</text><rect x="40" y="263" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="285" font-size="18" text-anchor="start">Xの売上原価</text><text x="392" y="313" font-size="20" text-anchor="end">90個×1,200円＝108,000円</text></svg><figcaption>例題2では各値を確認済みとしています。例題3では、確認の状態を変えて比較します。</figcaption></figure>

最初に全体の損益へ戻ります。直接販管費22,000円と共通管理費34,000円を合わせた56,000円は、営業利益を出すまでに引かれています。営業利益86,000円へ56,000円を足すと、売上総利益142,000円です。全体の売上340,000円から引き、売上原価は198,000円と分かります。

次にXの売上原価を計算します。販売した90個へ一個1,200円を掛け、108,000円です。したがってYの売上原価は198,000−108,000＝90,000円になります。Yの一個当たり原価1,500円で割ると、販売数量は60個です。売上高160,000円を1,500円で割るのではなく、販売した原価90,000円を同じ原価の単価で割っています。

Yは月初10個と当月完成90個を合わせて100個を販売に使えました。60個売れたので、月末は40個、原価は40×1,500＝60,000円です。金額でも販売可能原価150,000円から売上原価90,000円を引き、60,000円と確かめられます。Xの月末製品は30個で36,000円。全体では、販売可能原価294,000円が売上原価198,000円と月末製品96,000円に分かれています。

最後に製品別の営業利益まで表へ戻します。共通管理費はX18,000円、Y16,000円です。Xの売上総利益72,000円から販管費28,000円を引くと44,000円、Yは売上総利益70,000円から販管費28,000円を引き42,000円となります。合計86,000円は最初の確認値に戻りました。

### 全体の逆算では、配賦比を使う段階を選ぶ

全体の売上原価を復元する段階では、共通管理費の総額34,000円が分かれば足ります。製品別の営業利益へ分けるときに初めて9：8を使います。共通管理費34,000円を先に足したうえで、配賦額18,000円と16,000円も全体へ足すと、同じ費用を二重に扱うことになります。

逆算の手順を説明するときは、「利益から戻した全体の売上原価」「Xを除いたYの売上原価」「Yの月末数量」のように、対象を残して書きます。一つの欄が埋まったら、その値に対応する式だけへ進めると、利益額を在庫欄へそのまま写す誤りを避けられます。

<span id="objective-3"></span>

## 計算に使っていない資料で確かめる

同じ式に自分の答えを戻す検算は、加減や転記の誤りを見つけるのに役立ちます。ただし、誤った資料から出発した答えでも、その資料へ戻すだけなら一致することがあります。そこで、計算に使っていない別の記録を照合します。たとえば、損益の金額から求めた販売数量を、顧客への引渡しを確認した販売明細と比べます。

販売数量は販売可能数量を超えず、販売した原価と月末に残る原価の合計は販売可能原価に一致する必要があります。このような<a class="lesson-term" data-lesson-term href="#lesson-term-constraint">数量制約</a>や金額の関係も使います。単に表の縦横が合うことだけでなく、品物が何個あり、何個を引き渡したかを確認する段階です。

<span id="worked-3"></span>

### 例題3：逆算した60個と、別の記録の58個が一致しない

例題2と同じ数字が計算途中の表にありますが、今回は全体の営業利益86,000円も未確認とします。別の販売明細では、当月のYの引渡しは58個とされています。この二つの資料のどちらが正しいか、追加資料を読む前には決められません。86,000円から求めた60個と、明細の58個が食い違うことが、確認すべき出発点です。

まず、58個という記録を採用した場合を計算します。Yの売上原価は58×1,500＝87,000円です。X108,000円と合わせた売上原価は195,000円となり、全体の営業利益は340,000−195,000−56,000＝89,000円になります。計算途中の表との差3,000円は、Y二個分の原価に一致します。月末Yは42個で63,000円です。

一方、営業利益86,000円を正しいと置けば、例題2のとおりYの販売は60個、月末は40個になります。合計を合わせるためにどちらかの数字を任意に変えることはできません。期間をまたいだ引渡し、返品の記録、原価の単価、費用の転記など、資料のどの条件を照合し直すべきかを考えます。この段階では、差3,000円だけから原因を特定したわけではありません。

追加の確認で、同じ月の売上高と販管費、一個当たり原価、Xの売上原価が正しく、Yは販売明細と顧客の受領記録の両方で58個と確認できたとします。この条件がそろえば、営業利益の欄を89,000円へ直せます。営業利益86,000円が「確定値」とされていた例題2とは、確認の状態が異なります。何を正しいと確かめたかを残すことで、根拠のある訂正になります。

<section class="cb-visual-lab" id="cb2-missing-cell-reconciliation-visual-lab" data-cb-lab aria-labelledby="cb2-missing-cell-reconciliation-visual-lab-heading">
<h3 id="cb2-missing-cell-reconciliation-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-missing-cell-reconciliation-visual-lab-intro">例題2・3の工房の資料です。何を正しいと確認したかを変えると、計算で確定できる値と、保留する値が変わります。根拠と計算結果を一緒に読んでください。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-missing-cell-reconciliation-cb-choice-profit"><input type="radio" id="cb2-missing-cell-reconciliation-cb-choice-profit" name="cb2-missing-cell-reconciliation-cb-cases" data-cb-lab-choice value="profit" aria-describedby="cb2-missing-cell-reconciliation-visual-lab-intro" checked>確認済み利益から逆算</label><label for="cb2-missing-cell-reconciliation-cb-choice-records"><input type="radio" id="cb2-missing-cell-reconciliation-cb-choice-records" name="cb2-missing-cell-reconciliation-cb-cases" data-cb-lab-choice value="records" aria-describedby="cb2-missing-cell-reconciliation-visual-lab-intro">販売58個を原票で確認</label><label for="cb2-missing-cell-reconciliation-cb-choice-conflict"><input type="radio" id="cb2-missing-cell-reconciliation-cb-choice-conflict" name="cb2-missing-cell-reconciliation-cb-cases" data-cb-lab-choice value="conflict" aria-describedby="cb2-missing-cell-reconciliation-visual-lab-intro">資料が食い違い未確認</label></fieldset>
<div data-cb-lab-state="profit" data-cb-lab-label="確認済み利益から逆算" data-cb-lab-summary="Yの月末製品は60,000円・40個、全体の営業利益は86,000円です。営業利益を確定値として全体の売上原価へ戻り、Xの分を除いてYを求めます。"><figure id="cb2-missing-cell-reconciliation-state-profit" data-cb-visual-type="graph"><svg viewBox="0 0 440 208" role="img" aria-labelledby="cb2-missing-cell-reconciliation-state-profit-title cb2-missing-cell-reconciliation-state-profit-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-missing-cell-reconciliation-state-profit-title">Yの販売と月末への原価の配分</title><desc id="cb2-missing-cell-reconciliation-state-profit-desc">Yの売上原価90,000円。Yの月末製品60,000円</desc><text x="20" y="25" font-size="20" text-anchor="start">Yの販売と月末への原価の配分</text><text x="20" y="58" font-size="18" text-anchor="start">Yの売上原価</text><text x="420" y="58" font-size="18" text-anchor="end">90,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="240.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">Yの月末製品</text><text x="420" y="123" font-size="18" text-anchor="end">60,000円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="160.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="196" font-size="18" text-anchor="start">同じ尺度：0〜150,000円</text></svg><figcaption>Yの販売可能原価150,000円は共通です。原価1,500円/個で数量へ戻せます。</figcaption></figure><figure id="cb2-missing-cell-reconciliation-proof-profit" data-cb-visual-type="artifact"><svg viewBox="0 0 440 297" role="img" aria-labelledby="cb2-missing-cell-reconciliation-proof-profit-title cb2-missing-cell-reconciliation-proof-profit-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-missing-cell-reconciliation-proof-profit-title">計算に使う資料の確認状態</title><desc id="cb2-missing-cell-reconciliation-proof-profit-desc">資料の状態：営業利益86,000円は確認済み。売上高／販管費：340,000円／56,000円。Yの販売可能原価：150,000円</desc><path d="M25 15 H365 L415 65 V277 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">計算に使う資料の確認状態</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">資料の状態</text><text x="392" y="121" font-size="20" text-anchor="end">営業利益86,000円は確認済み</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">売上高／販管費</text><text x="392" y="185" font-size="20" text-anchor="end">340,000円／56,000円</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">Yの販売可能原価</text><text x="392" y="249" font-size="20" text-anchor="end">150,000円</text></svg><figcaption>学習用の確認票です。未確認の数字を、ほかの空欄を確定させる根拠として扱わないようにします。</figcaption></figure><p>Yの月末製品は60,000円・40個、全体の営業利益は86,000円です。営業利益を確定値として全体の売上原価へ戻り、Xの分を除いてYを求めます。</p></div>
<div data-cb-lab-state="records" data-cb-lab-label="販売58個を原票で確認" data-cb-lab-summary="Yの月末製品は63,000円・42個、全体の営業利益は89,000円です。独立した記録でYの販売58個と他の条件が正しいと確認したため、集計途中の営業利益を89,000円へ直せます。" hidden><figure id="cb2-missing-cell-reconciliation-state-records" data-cb-visual-type="graph"><svg viewBox="0 0 440 208" role="img" aria-labelledby="cb2-missing-cell-reconciliation-state-records-title cb2-missing-cell-reconciliation-state-records-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-missing-cell-reconciliation-state-records-title">Yの販売と月末への原価の配分</title><desc id="cb2-missing-cell-reconciliation-state-records-desc">Yの売上原価87,000円。Yの月末製品63,000円</desc><text x="20" y="25" font-size="20" text-anchor="start">Yの販売と月末への原価の配分</text><text x="20" y="58" font-size="18" text-anchor="start">Yの売上原価</text><text x="420" y="58" font-size="18" text-anchor="end">87,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="232.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">Yの月末製品</text><text x="420" y="123" font-size="18" text-anchor="end">63,000円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="168.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="196" font-size="18" text-anchor="start">同じ尺度：0〜150,000円</text></svg><figcaption>Yの販売可能原価150,000円は共通です。原価1,500円/個で数量へ戻せます。</figcaption></figure><figure id="cb2-missing-cell-reconciliation-proof-records" data-cb-visual-type="artifact"><svg viewBox="0 0 440 297" role="img" aria-labelledby="cb2-missing-cell-reconciliation-proof-records-title cb2-missing-cell-reconciliation-proof-records-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-missing-cell-reconciliation-proof-records-title">計算に使う資料の確認状態</title><desc id="cb2-missing-cell-reconciliation-proof-records-desc">資料の状態：他の条件と販売58個を確認済み。売上高／販管費：340,000円／56,000円。Yの販売可能原価：150,000円</desc><path d="M25 15 H365 L415 65 V277 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">計算に使う資料の確認状態</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">資料の状態</text><text x="392" y="121" font-size="20" text-anchor="end">他の条件と販売58個を確認済み</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">売上高／販管費</text><text x="392" y="185" font-size="20" text-anchor="end">340,000円／56,000円</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">Yの販売可能原価</text><text x="392" y="249" font-size="20" text-anchor="end">150,000円</text></svg><figcaption>学習用の確認票です。未確認の数字を、ほかの空欄を確定させる根拠として扱わないようにします。</figcaption></figure><p>Yの月末製品は63,000円・42個、全体の営業利益は89,000円です。独立した記録でYの販売58個と他の条件が正しいと確認したため、集計途中の営業利益を89,000円へ直せます。</p></div>
<div data-cb-lab-state="conflict" data-cb-lab-label="資料が食い違い未確認" data-cb-lab-summary="利益86,000円からはYの月末40個、販売58個の記録からは月末42個になります。どちらも未確認なので、この時点で一方へ決めません。対象月や引渡記録・原価明細を照合し、どの条件を確定できるかを調べます。" hidden><figure id="cb2-missing-cell-reconciliation-state-conflict" data-cb-visual-type="graph"><svg viewBox="0 0 440 208" role="img" aria-labelledby="cb2-missing-cell-reconciliation-state-conflict-title cb2-missing-cell-reconciliation-state-conflict-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-missing-cell-reconciliation-state-conflict-title">根拠によって異なる二つの候補</title><desc id="cb2-missing-cell-reconciliation-state-conflict-desc">利益からの月末候補60,000円。販売記録からの月末候補63,000円</desc><text x="20" y="25" font-size="20" text-anchor="start">根拠によって異なる二つの候補</text><text x="20" y="58" font-size="18" text-anchor="start">利益からの月末候補</text><text x="420" y="58" font-size="18" text-anchor="end">60,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="160.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">販売記録からの月末候補</text><text x="420" y="123" font-size="18" text-anchor="end">63,000円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="168.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="196" font-size="18" text-anchor="start">同じ尺度：0〜150,000円</text></svg><figcaption>この二つを同時に月末へ計上するのではありません。資料の不一致を見えるようにした比較です。</figcaption></figure><figure id="cb2-missing-cell-reconciliation-proof-conflict" data-cb-visual-type="artifact"><svg viewBox="0 0 440 297" role="img" aria-labelledby="cb2-missing-cell-reconciliation-proof-conflict-title cb2-missing-cell-reconciliation-proof-conflict-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-missing-cell-reconciliation-proof-conflict-title">計算に使う資料の確認状態</title><desc id="cb2-missing-cell-reconciliation-proof-conflict-desc">資料の状態：利益と販売数量は未確認。売上高／販管費：340,000円／56,000円。Yの販売可能原価：150,000円</desc><path d="M25 15 H365 L415 65 V277 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">計算に使う資料の確認状態</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">資料の状態</text><text x="392" y="121" font-size="20" text-anchor="end">利益と販売数量は未確認</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">売上高／販管費</text><text x="392" y="185" font-size="20" text-anchor="end">340,000円／56,000円</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">Yの販売可能原価</text><text x="392" y="249" font-size="20" text-anchor="end">150,000円</text></svg><figcaption>学習用の確認票です。未確認の数字を、ほかの空欄を確定させる根拠として扱わないようにします。</figcaption></figure><p>利益86,000円からはYの月末40個、販売58個の記録からは月末42個になります。どちらも未確認なので、この時点で一方へ決めません。対象月や引渡記録・原価明細を照合し、どの条件を確定できるかを調べます。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>確認済み利益から逆算</dt><dd>Yの月末製品は60,000円・40個、全体の営業利益は86,000円です。営業利益を確定値として全体の売上原価へ戻り、Xの分を除いてYを求めます。</dd><dt>販売58個を原票で確認</dt><dd>Yの月末製品は63,000円・42個、全体の営業利益は89,000円です。独立した記録でYの販売58個と他の条件が正しいと確認したため、集計途中の営業利益を89,000円へ直せます。</dd><dt>資料が食い違い未確認</dt><dd>利益86,000円からはYの月末40個、販売58個の記録からは月末42個になります。どちらも未確認なので、この時点で一方へ決めません。対象月や引渡記録・原価明細を照合し、どの条件を確定できるかを調べます。</dd></dl></details></section>

### 負の在庫が出たら、ゼロへ置き換えない

販売可能原価120,000円に対し、損益から復元した売上原価が150,000円だったとします。他の製品増減がない条件なら、月末製品は−30,000円になってしまいます。これは通常の在庫残高として受け入れず、資料の対象や期間がそろっているかを確認する合図です。

ここで月末を0円に置き換えると、150,000円の販売原価を説明できなくなります。月初在庫が抜けたのか、ほかの製品の原価を含めたのか、売上や費用の転記を誤ったのかは、追加の資料で調べます。計算上の異常を見つけることと、その原因を特定することを分けて考えます。

<span id="worked-4"></span>

## 合計だけで、二つの在庫の内訳は決められない

当月の製造費用180,000円、月初仕掛品20,000円、月初製品30,000円、売上原価180,000円が分かっています。ほかの原価移動はありません。月末仕掛品と月末製品はどちらも空欄です。

工房全体で見ると、月初にあった原価50,000円と当月180,000円の合計230,000円が、売上原価180,000円と月末在庫へ分かれます。したがって、月末仕掛品と月末製品の合計は50,000円と分かります。ただし、その内訳はこの情報だけでは決まりません。

| 条件を満たす内訳の例 | 月末仕掛品 | 当月完成原価 | 月末製品 | 売上原価の検算 |
| --- | ---: | ---: | ---: | --- |
| 内訳A | 10,000円 | 190,000円 | 40,000円 | 30,000＋190,000−40,000＝180,000円 |
| 内訳B | 30,000円 | 170,000円 | 20,000円 | 30,000＋170,000−20,000＝180,000円 |

どちらも二つの月末在庫の合計は50,000円です。完成原価の違いを、それぞれの月末製品が打ち消すため、売上原価も同じになります。「二つの空欄だから半分ずつ25,000円」とする根拠はありません。月末の作業票と原価記録から仕掛品の評価額が確認できるなど、内訳を分ける別の情報が必要です。

たとえば月末仕掛品24,000円が追加で確定したら、完成原価は20,000＋180,000−24,000＝176,000円です。製品では30,000＋176,000−180,000＝26,000円が残ります。初めに分かっていた合計50,000円にも戻ります。追加資料の役割は、単に数字を増やすことでなく、複数の可能な内訳から一つを決めることにあります。

## 自分で順番を選んで解く

### 練習1：一つの空欄から次の内訳へ進む

月初仕掛品22,000円、完成原価208,000円、月末仕掛品31,000円です。当月材料費96,000円、当月労務費84,000円が分かり、残りが製造経費です。完成と残存以外の原価移動はありません。当月製造費用と当月製造経費を求めてください。

<details>
<summary>計算の順序と解答を読む</summary>
<p>完成208,000円と月末31,000円の合計239,000円から月初22,000円を除き、当月製造費用217,000円です。そこから材料96,000円と労務84,000円を引くと製造経費37,000円になります。22,000＋217,000＝208,000＋31,000を確かめてから、費目の合計96,000＋84,000＋37,000＝217,000円も照合します。</p>
</details>

### 練習2：利益から月末製品の数量へ戻る

全体の売上高360,000円、販管費54,000円、営業利益81,000円です。製品Aの売上原価は105,000円。製品Bの販売可能原価は156,000円で、月初分も当月完成分も一個1,200円の同じ原価です。他の損益や製品の増減はありません。Bの月末製品原価と数量を求めてください。

<details>
<summary>解答と別の検算を読む</summary>
<p>全体の売上原価は360,000−54,000−81,000＝225,000円です。A105,000円を除くと、Bの売上原価は120,000円。Bの月末製品は156,000−120,000＝36,000円で、数量は36,000÷1,200＝30個です。販売可能数130個のうち100個を販売し30個が残るという数量の関係からも確認できます。売上高を一個当たり原価で割らないことが重要です。</p>
</details>

### 練習3：何の資料があれば内訳を決められるか

月末の仕掛品と製品の原価合計が62,000円とだけ分かり、内訳は不明です。販売数量や一個当たり原価の記録もありません。二つをそれぞれ31,000円とする答案がありました。この判断ができるか、追加でどのような資料を確認するかを説明してください。

<details>
<summary>判断の理由を読む</summary>
<p>合計だけから均等な内訳とは決められません。月末の未完成作業に対応する原価、または製品の数量と指定された評価額など、どちらかを別に確定できる資料を確認します。片方が確定すれば62,000円との差でもう片方を求められます。見えていない資料の条件を自分で作り足してはいけません。</p>
</details>

逆算で求めた値も、初めから与えられた値と同じく、対象・期間・単位を保って次の計算へ使います。最後は元の損益と原価の関係に戻し、販売明細など計算に使っていない資料も照合してください。どの数値を確かめると誤りを検出できるかまで分かれば、空欄の位置が変わった表でも計算する順序を選べます。

## 公式資料とこの章の位置付け

- [日本商工会議所：原価計算初級 出題範囲・内容](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)の3(2)は月末仕掛品・月末製品の原価、3(3)は売上原価と製品別の損益計算を扱います。資料確認日：2026年12月2日。
- [日本商工会議所：上位級とのつながり](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)は、原価と収益を対応させて製品・サービス別の利益を計算する目的を説明しています。資料確認日：2026年12月2日。

本章は、これらの関係を空欄の位置が変わった表へ適用する独自の応用です。資料の食い違いや不足を確かめる練習を、新しい公式出題項目や、実際の試験に固定された問題形式とはしていません。数値・文章・図・練習は独自に作成しています。
