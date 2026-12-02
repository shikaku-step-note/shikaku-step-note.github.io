---
{
  "stableId": "cb2-sales-ledger-reconciliation",
  "qualification": "cost-beginner",
  "title": "販売明細から売上高差異を求める｜値引き・返品と実際単価",
  "description": "単価の異なる販売、返品、値引きを数量欄と金額欄で分け、実際売上高と純販売数量を求めます。丸めずに販売数量差異と販売価格差異を計算し、明細に戻って検算します。",
  "order": 33,
  "unit": 5,
  "minutes": 85,
  "sample": false,
  "subject": "cost",
  "syllabus": [
    2
  ],
  "scopeLabel": "原価計算初級の現行出題範囲2(2)を用いた独自の応用教材",
  "updated": "2026-12-02",
  "objectives": [
    "単価の異なる販売、返品、金額だけの値引きを明細から拾い、純販売数量と実際売上高を集計する",
    "実際売上高と純販売数量から実際単価を読み、端数を丸めずに数量差異と価格差異を求める",
    "合計が一致しても内訳に誤りが残ることを説明し、数量の根拠と差異の両方を検算する"
  ],
  "prerequisite": "「販売数量差異と販売価格差異の計算」で差異の求め方を、「複数製品の売上高差異｜返品・新商品・集計」で単位と返品の扱いを学んでから進みます。",
  "keywords": [
    "販売数量差異",
    "販売価格差異",
    "売上高差異 値引き 返品",
    "実際平均単価 売上高",
    "純販売数量 計算",
    "販売明細 売上高差異"
  ],
  "glossary": [],
  "inlineGlossary": [
    {
      "id": "net-quantity",
      "term": "純販売数量",
      "definition": "この章では、対象期間の販売数量から、問題の指示に従って同じ期間へ反映する返品数量を差し引いた数。"
    },
    {
      "id": "net-sales",
      "term": "純売上高",
      "definition": "ここでは対象製品の販売金額から、指定された返品と値引きを差し引いた税抜売上高。送料をどう扱うかは資料の集計条件によります。"
    },
    {
      "id": "price-only-credit",
      "term": "金額だけの値引き",
      "definition": "商品は返されず、請求する金額だけを減らす調整。問題の前提に従って売上高から引き、数量は動かしません。"
    },
    {
      "id": "weighted-price",
      "term": "実際平均単価",
      "definition": "純売上高を純販売数量で割った値。販売条件の違い、返品、値引きが反映されるため、各明細に書かれた単価の単純平均とは異なります。"
    },
    {
      "id": "budget-price-bridge",
      "term": "比較用売上高",
      "definition": "この章で、実際の純販売数量を予算単価で評価した金額。予算から数量だけを変えた金額で、実際の売上ではありません。"
    }
  ]
}
---
販売後に返品や値引きがあったときは、販売数量と売上高を別々に集計します。返品では、戻ってきた商品の個数と、取り消す販売代金の両方が減ります。商品は返さず代金だけを下げる値引きでは、個数は変わりません。販売価格の違う明細が並ぶ場合は、一行ずつ数量と金額を確かめ、最後に売上高差異を分けます。

この章の例題では、一つの製品の一か月分について、予算と実績の対象を税抜の商品代金にそろえます。指定の月に反映する返品と値引きは明細に示されているので、その指示に従います。先月の商品が今月に返品された場合など、どの月の売上から引くかが決まっていないときは、資料を確認してから比較します。

<span id="objective-1"></span>
<span id="worked-1"></span>

## 問題の明細を数量欄と金額欄に書き分ける

販売したときは、売った個数を数量欄に、その明細の個数×販売単価を金額欄に書きます。返品では返った個数を引き、返金額が示されていればその額、販売時の価格で返金すると明示されていれば元の明細の単価×返品個数を引きます。例えば定価販売の返品に、別の催事で使った割引単価を掛けると、純販売数量は合っていても売上高はずれます。

販売した数から対象内の返品数を引いた結果が<a class="lesson-term" data-lesson-term href="#lesson-term-net-quantity">純販売数量</a>です。対象の販売額から指定の返品・値引き額を引いた結果を、ここでは<a class="lesson-term" data-lesson-term href="#lesson-term-net-sales">純売上高</a>と呼び、実際売上高として使います。返品せずに代金だけを下げる<a class="lesson-term" data-lesson-term href="#lesson-term-price-only-credit">金額だけの値引き</a>は、金額欄にマイナス、数量欄に0と記入します。

### 例題1　納品したまま代金を引いた行を集計する

紙製の整理箱を一個単位で販売する工房で、10月は90個を1個1,250円で売る予算でした。実際には通常販売と催事販売の二つの価格で販売しました。通常販売のうち5個が同月中に返品され、販売時の単価で返金しています。催事販売の代金には、返品を伴わない値引き5,750円がありました。また、顧客からの配送サービス代600円は商品代金と分けて記録されています。配送業者に支払った900円も、この設問の商品売上高に含めません。

<figure id="sales-ledger-register">
<div class="table-scroll" tabindex="0" role="region" aria-labelledby="sales-ledger-register-caption">
<table>
<caption id="sales-ledger-register-caption">10月の整理箱の販売記録と、商品売上高への反映</caption>
<thead><tr><th scope="col">明細</th><th scope="col">数量（個）</th><th scope="col">金額（円）</th></tr></thead>
<tbody>
<tr><th scope="row">通常販売（1個1,280円）</th><td>＋64</td><td>＋81,920</td></tr>
<tr><th scope="row">催事販売（1個1,140円）</th><td>＋39</td><td>＋44,460</td></tr>
<tr><th scope="row">通常販売の返品</th><td>−5</td><td>−6,400</td></tr>
<tr><th scope="row">催事販売の事後値引き</th><td>0</td><td>−5,750</td></tr>
<tr><th scope="row">商品以外の配送代・配送業者への支払</th><td>集計外</td><td>集計外</td></tr>
<tr><th scope="row">純販売数量と実際売上高</th><td>98</td><td>114,230</td></tr>
</tbody>
</table>
</div>
<figcaption>値引きの行では金額だけが変わります。通常販売の返品には1,280円を使います。</figcaption>
</figure>

数量欄の合計は64＋39−5＝98個。金額欄は81,920＋44,460−6,400−5,750＝114,230円です。通常販売の明細は返品後の59個×1,280円＝75,520円、催事販売の明細は39個×1,140円−5,750円＝38,710円。二つの販売の内訳を別々に求めても合計は114,230円に戻ります。

「顧客から送料を受け取った」「配送業者へ送料を払った」という二行は、支払と受取で意味が異なります。この例の計算では、予算も実績も整理箱の商品代金という条件なので、受取600円を足さず、支払900円も引きません。送料を含める売上の指示がある別の問題では、その指示に合わせて両側の集計範囲をそろえます。

<figure id="cb2-sales-ledger-reconciliation-credit-slip" data-cb-visual-type="artifact">
<svg viewBox="0 0 400 326" role="img" aria-labelledby="cb2-sales-ledger-reconciliation-credit-slip-title cb2-sales-ledger-reconciliation-credit-slip-desc"><title id="cb2-sales-ledger-reconciliation-credit-slip-title">販売明細に添える調整票</title><desc id="cb2-sales-ledger-reconciliation-credit-slip-desc">通常販売分の返品：5個 × 1,280円＝6,400円。催事販売分の値引き：数量の変化0個／金額5,750円。数量欄に反映するのは：返品の−5個。金額欄に反映するのは：−6,400円と−5,750円</desc><path d="M16 12H344L384 52V314H16Z M344 12V52H384" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/><text x="34" y="46" font-size="19" text-anchor="start" fill="var(--ink)">販売明細に添える調整票</text><text x="34" y="73" font-size="18" text-anchor="start" fill="var(--muted)">学習用の架空資料</text><text x="34" y="103" font-size="17" text-anchor="start" fill="var(--ink)">通常販売分の返品</text><text x="366" y="128" font-size="19" text-anchor="end" fill="var(--ink)">5個 × 1,280円＝6,400円</text><path d="M32 137H368" stroke="var(--line)"/><text x="34" y="157" font-size="17" text-anchor="start" fill="var(--ink)">催事販売分の値引き</text><text x="366" y="182" font-size="19" text-anchor="end" fill="var(--ink)">数量の変化0個／金額5,750円</text><path d="M32 191H368" stroke="var(--line)"/><text x="34" y="211" font-size="17" text-anchor="start" fill="var(--ink)">数量欄に反映するのは</text><text x="366" y="236" font-size="19" text-anchor="end" fill="var(--ink)">返品の−5個</text><path d="M32 245H368" stroke="var(--line)"/><text x="34" y="265" font-size="17" text-anchor="start" fill="var(--ink)">金額欄に反映するのは</text><text x="366" y="290" font-size="19" text-anchor="end" fill="var(--ink)">−6,400円と−5,750円</text><path d="M32 299H368" stroke="var(--line)"/></svg>
<figcaption>返品票と値引通知の役割を分けた控えです。金額が減るという共通点だけで、どちらも返品数量へ入れないようにします。</figcaption>
</figure>

<span id="objective-2"></span>
<span id="worked-2"></span>

## 実際平均単価に端数が出るときは、売上高で差を求める

<a class="lesson-term" data-lesson-term href="#lesson-term-weighted-price">実際平均単価</a>は114,230円÷98個で、約1,165.61円/個です。1,280円と1,140円の単純平均は1,210円ですが、二つの販売の個数、返品、事後値引きを反映していません。実際平均単価はすべての客が支払った共通価格でもありません。整理箱1個当たりの売上を、純売上高全体について表した値です。

予算の90個から実際の98個へ数量だけを動かし、予算単価1,250円を掛けます。98×1,250＝122,500円が<a class="lesson-term" data-lesson-term href="#lesson-term-budget-price-bridge">比較用売上高</a>です。比較用売上高から予算売上高112,500円を引くと販売数量差異、実際売上高114,230円から比較用売上高を引くと販売価格差異です。

<figure id="sales-ledger-bridge">
<div class="table-scroll" tabindex="0" role="region" aria-labelledby="sales-ledger-bridge-caption">
<table>
<caption id="sales-ledger-bridge-caption">売上高を予算から実績へつなぐ二つの差</caption>
<thead><tr><th scope="col">段階</th><th scope="col">売上高（円）</th><th scope="col">直前の段階との差（円）</th></tr></thead>
<tbody>
<tr><th scope="row">予算数量90個を予算単価で評価</th><td>112,500</td><td>―</td></tr>
<tr><th scope="row">実際の純数量98個を予算単価で評価</th><td>122,500</td><td>＋10,000</td></tr>
<tr><th scope="row">返品・値引きを含む実際売上高</th><td>114,230</td><td>−8,270</td></tr>
</tbody>
</table>
</div>
<figcaption>数量差異＋10,000円と価格差異−8,270円を足すと、実際と予算の差＋1,730円に戻ります。</figcaption>
</figure>

販売価格差異の式を「（実際単価−予算単価）×実際数量」と覚えていても、実際平均単価×純販売数量は実際売上高に等しいので、次の形で計算できます。

- 販売数量差異＝（実際の純販売数量−予算数量）×予算単価
- 販売価格差異＝実際売上高−実際の純販売数量×予算単価

例題で平均単価を先に1,166円に丸めると、掛け戻した売上高は114,268円になります。明細から求めた114,230円を38円上回るので、価格差異の誤差も38円です。表示用の平均単価を丸める場合でも、差異の計算には元の実際売上高を用います。問題が途中の丸めを指定している場合は、その指定を確認してください。

### 例題2　値引きの有無で変わる差を確かめる

上の例で事後値引きがなければ、売上高は119,980円となります。販売した個数と返品した個数は同じなので、純販売数量98個と比較用売上高122,500円はそのままです。価格差異は119,980−122,500＝−2,520円。5,750円を値引きしたことで、価格差異は−8,270円へ変わりました。総額だけ値を引く調整は、数量を変えないため、この分析では価格側に現れます。

反対に、通常販売分を1個さらに返品するなら、純販売数量が1個減り、実際売上高は1,280円減ります。この章の基準では数量差異が1,250円小さくなり、価格差異は−8,300円となり、不利の金額が30円増えます。返品額全体を価格差異に入れると、返った個数を予算単価で評価し直す作業が抜けます。

<section class="cb-visual-lab" id="cb2-sales-ledger-reconciliation-visual-lab" data-cb-lab aria-labelledby="cb2-sales-ledger-reconciliation-visual-title">
<h3 id="cb2-sales-ledger-reconciliation-visual-title">返品と値引きのどちらを変えたか、図で追う</h3>
<p>例題1の通常販売64個・催事販売39個を使います。返品だけ、または値引きだけを変え、どの欄が動くかを比較してください。</p>
<fieldset data-cb-lab-controls hidden><legend>条件を比べる</legend><label for="cb2-sales-ledger-reconciliation-choice">変える条件</label><select id="cb2-sales-ledger-reconciliation-choice" data-cb-lab-choice><option value="base">返品5個・値引きあり</option><option value="lessreturn">返品3個へ変更</option><option value="nocredit">値引きなしへ変更</option></select></fieldset>
<div data-cb-lab-state="base" data-cb-lab-label="返品5個・値引きあり" data-cb-lab-summary="純販売数量は98個、実際売上高は114,230円です。比較用売上高98×1,250＝122,500円を挟むと、数量差異+10,000円と価格差異-8,270円に分かれます。表示用の平均単価を丸めて掛け戻す必要はありません。" >
<figure id="cb2-sales-ledger-reconciliation-bridge-base" data-cb-visual-type="graph">
<svg viewBox="0 0 400 350" role="img" aria-labelledby="cb2-sales-ledger-reconciliation-bridge-base-title cb2-sales-ledger-reconciliation-bridge-base-desc"><title id="cb2-sales-ledger-reconciliation-bridge-base-title">丸めた平均単価を使わない売上比較</title><desc id="cb2-sales-ledger-reconciliation-bridge-base-desc">予算112500円、比較用122500円、実際114230円。</desc><text x="20" y="24" font-size="17" text-anchor="start" fill="var(--ink)">三つの売上高（金額：円）</text><rect x="30" y="69.23076923076925" width="75" height="155.76923076923075" fill="var(--blue-accent)"/><text x="67.5" y="59.230769230769255" font-size="18" text-anchor="middle" fill="var(--ink)">112,500</text><text x="67.5" y="250" font-size="17" text-anchor="middle" fill="var(--ink)">予算</text><text x="67.5" y="274" font-size="17" text-anchor="middle" fill="var(--ink)">90個</text><rect x="155" y="55.38461538461539" width="75" height="169.6153846153846" fill="var(--blue-accent)"/><text x="192.5" y="45.38461538461539" font-size="18" text-anchor="middle" fill="var(--ink)">122,500</text><text x="192.5" y="250" font-size="17" text-anchor="middle" fill="var(--ink)">数量だけ</text><text x="192.5" y="274" font-size="17" text-anchor="middle" fill="var(--ink)">98個</text><rect x="280" y="66.83538461538461" width="75" height="158.1646153846154" fill="var(--teal)"/><text x="317.5" y="56.83538461538461" font-size="18" text-anchor="middle" fill="var(--ink)">114,230</text><text x="317.5" y="250" font-size="17" text-anchor="middle" fill="var(--ink)">実績</text><text x="317.5" y="274" font-size="17" text-anchor="middle" fill="var(--ink)">98個</text><path d="M20 225H380" stroke="var(--ink)"/><text x="20" y="305" font-size="18" text-anchor="start" fill="var(--ink)">数量差異 +10,000円</text><text x="20" y="331" font-size="18" text-anchor="start" fill="var(--ink)">価格差異 -8,270円</text></svg>
<figcaption>三本とも0円からの同じ尺度です。数量を先にそろえ、次に実際の金額へ移ります。</figcaption>
</figure>
<p>純販売数量は98個、実際売上高は114,230円です。比較用売上高98×1,250＝122,500円を挟むと、数量差異+10,000円と価格差異-8,270円に分かれます。表示用の平均単価を丸めて掛け戻す必要はありません。</p>
</div>
<div data-cb-lab-state="lessreturn" data-cb-lab-label="返品3個へ変更" data-cb-lab-summary="純販売数量は100個、実際売上高は116,790円です。比較用売上高100×1,250＝125,000円を挟むと、数量差異+12,500円と価格差異-8,210円に分かれます。表示用の平均単価を丸めて掛け戻す必要はありません。" hidden>
<figure id="cb2-sales-ledger-reconciliation-bridge-lessreturn" data-cb-visual-type="graph">
<svg viewBox="0 0 400 350" role="img" aria-labelledby="cb2-sales-ledger-reconciliation-bridge-lessreturn-title cb2-sales-ledger-reconciliation-bridge-lessreturn-desc"><title id="cb2-sales-ledger-reconciliation-bridge-lessreturn-title">丸めた平均単価を使わない売上比較</title><desc id="cb2-sales-ledger-reconciliation-bridge-lessreturn-desc">予算112500円、比較用125000円、実際116790円。</desc><text x="20" y="24" font-size="17" text-anchor="start" fill="var(--ink)">三つの売上高（金額：円）</text><rect x="30" y="69.23076923076925" width="75" height="155.76923076923075" fill="var(--blue-accent)"/><text x="67.5" y="59.230769230769255" font-size="18" text-anchor="middle" fill="var(--ink)">112,500</text><text x="67.5" y="250" font-size="17" text-anchor="middle" fill="var(--ink)">予算</text><text x="67.5" y="274" font-size="17" text-anchor="middle" fill="var(--ink)">90個</text><rect x="155" y="51.923076923076934" width="75" height="173.07692307692307" fill="var(--blue-accent)"/><text x="192.5" y="41.923076923076934" font-size="18" text-anchor="middle" fill="var(--ink)">125,000</text><text x="192.5" y="250" font-size="17" text-anchor="middle" fill="var(--ink)">数量だけ</text><text x="192.5" y="274" font-size="17" text-anchor="middle" fill="var(--ink)">100個</text><rect x="280" y="63.29076923076923" width="75" height="161.70923076923077" fill="var(--teal)"/><text x="317.5" y="53.29076923076923" font-size="18" text-anchor="middle" fill="var(--ink)">116,790</text><text x="317.5" y="250" font-size="17" text-anchor="middle" fill="var(--ink)">実績</text><text x="317.5" y="274" font-size="17" text-anchor="middle" fill="var(--ink)">100個</text><path d="M20 225H380" stroke="var(--ink)"/><text x="20" y="305" font-size="18" text-anchor="start" fill="var(--ink)">数量差異 +12,500円</text><text x="20" y="331" font-size="18" text-anchor="start" fill="var(--ink)">価格差異 -8,210円</text></svg>
<figcaption>三本とも0円からの同じ尺度です。数量を先にそろえ、次に実際の金額へ移ります。</figcaption>
</figure>
<p>純販売数量は100個、実際売上高は116,790円です。比較用売上高100×1,250＝125,000円を挟むと、数量差異+12,500円と価格差異-8,210円に分かれます。表示用の平均単価を丸めて掛け戻す必要はありません。</p>
</div>
<div data-cb-lab-state="nocredit" data-cb-lab-label="値引きなしへ変更" data-cb-lab-summary="純販売数量は98個、実際売上高は119,980円です。比較用売上高98×1,250＝122,500円を挟むと、数量差異+10,000円と価格差異-2,520円に分かれます。表示用の平均単価を丸めて掛け戻す必要はありません。" hidden>
<figure id="cb2-sales-ledger-reconciliation-bridge-nocredit" data-cb-visual-type="graph">
<svg viewBox="0 0 400 350" role="img" aria-labelledby="cb2-sales-ledger-reconciliation-bridge-nocredit-title cb2-sales-ledger-reconciliation-bridge-nocredit-desc"><title id="cb2-sales-ledger-reconciliation-bridge-nocredit-title">丸めた平均単価を使わない売上比較</title><desc id="cb2-sales-ledger-reconciliation-bridge-nocredit-desc">予算112500円、比較用122500円、実際119980円。</desc><text x="20" y="24" font-size="17" text-anchor="start" fill="var(--ink)">三つの売上高（金額：円）</text><rect x="30" y="69.23076923076925" width="75" height="155.76923076923075" fill="var(--blue-accent)"/><text x="67.5" y="59.230769230769255" font-size="18" text-anchor="middle" fill="var(--ink)">112,500</text><text x="67.5" y="250" font-size="17" text-anchor="middle" fill="var(--ink)">予算</text><text x="67.5" y="274" font-size="17" text-anchor="middle" fill="var(--ink)">90個</text><rect x="155" y="55.38461538461539" width="75" height="169.6153846153846" fill="var(--blue-accent)"/><text x="192.5" y="45.38461538461539" font-size="18" text-anchor="middle" fill="var(--ink)">122,500</text><text x="192.5" y="250" font-size="17" text-anchor="middle" fill="var(--ink)">数量だけ</text><text x="192.5" y="274" font-size="17" text-anchor="middle" fill="var(--ink)">98個</text><rect x="280" y="58.87384615384616" width="75" height="166.12615384615384" fill="var(--teal)"/><text x="317.5" y="48.87384615384616" font-size="18" text-anchor="middle" fill="var(--ink)">119,980</text><text x="317.5" y="250" font-size="17" text-anchor="middle" fill="var(--ink)">実績</text><text x="317.5" y="274" font-size="17" text-anchor="middle" fill="var(--ink)">98個</text><path d="M20 225H380" stroke="var(--ink)"/><text x="20" y="305" font-size="18" text-anchor="start" fill="var(--ink)">数量差異 +10,000円</text><text x="20" y="331" font-size="18" text-anchor="start" fill="var(--ink)">価格差異 -2,520円</text></svg>
<figcaption>三本とも0円からの同じ尺度です。数量を先にそろえ、次に実際の金額へ移ります。</figcaption>
</figure>
<p>純販売数量は98個、実際売上高は119,980円です。比較用売上高98×1,250＝122,500円を挟むと、数量差異+10,000円と価格差異-2,520円に分かれます。表示用の平均単価を丸めて掛け戻す必要はありません。</p>
</div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算と理由を読む</summary><dl><dt>返品5個・値引きあり</dt><dd>純販売数量は98個、実際売上高は114,230円です。比較用売上高98×1,250＝122,500円を挟むと、数量差異+10,000円と価格差異-8,270円に分かれます。表示用の平均単価を丸めて掛け戻す必要はありません。</dd><dt>返品3個へ変更</dt><dd>純販売数量は100個、実際売上高は116,790円です。比較用売上高100×1,250＝125,000円を挟むと、数量差異+12,500円と価格差異-8,210円に分かれます。表示用の平均単価を丸めて掛け戻す必要はありません。</dd><dt>値引きなしへ変更</dt><dd>純販売数量は98個、実際売上高は119,980円です。比較用売上高98×1,250＝122,500円を挟むと、数量差異+10,000円と価格差異-2,520円に分かれます。表示用の平均単価を丸めて掛け戻す必要はありません。</dd></dl></details></section>

<span id="objective-3"></span>
<span id="worked-3"></span>

## 総額が合っただけでは、数量の転記を確かめられない

別の工房で、予算は70個×900円、実際売上高は61,845円でした。出荷明細と返品票を合わせると純販売数量は74個です。しかし、集計表では金額540円の事後値引きを「3個返品」と記入したため、数量が71個になっています。金額欄には540円の値引きが正しく入っています。

<table>
<caption>数量欄の誤りがあっても売上高差異の合計は一致する</caption>
<thead><tr><th scope="col">照合する欄</th><th scope="col">誤った71個</th><th scope="col">正しい74個</th></tr></thead>
<tbody>
<tr><th scope="row">比較用売上高</th><td>63,900円</td><td>66,600円</td></tr>
<tr><th scope="row">販売数量差異</th><td>＋900円</td><td>＋3,600円</td></tr>
<tr><th scope="row">販売価格差異</th><td>−2,055円</td><td>−4,755円</td></tr>
<tr><th scope="row">売上高差異の合計</th><td>−1,155円</td><td>−1,155円</td></tr>
</tbody>
</table>

誤った71個で比較用売上高を作ると、数量差異は2,700円小さくなり、価格差異は同じ額だけ大きくなります。同じ比較用売上高を片方で足し、もう片方で引くので、売上高差異の合計からはこの誤りを発見できません。

そこで、予算売上高と実際売上高の差で全体を照合することに加え、数量は出荷票と返品票、金額は請求明細と返金・値引きの記録へ戻って確認します。純販売数量が0の場合、実際売上高を0で割れないので平均単価は出せません。対象期間・製品・売上金額が確かめられるなら、比較用売上高から実際売上高への金額差自体は求められます。その差を、1個当たりいくら値下げしたという説明に使うことはできません。

## 一つの返品を、数量の記録と金額の明細の両方に反映する

会場では48個を1個1,000円、通販では36個を1個1,100円で販売しました。通販のうち4個は当月の販売分の返品で、代金4,400円を取り消します。別に会場で売った分に値引きが1,600円あり、商品の返却はありません。予算は90個を1個1,000円です。

| 当月の明細 | 数量の増減（個） | 売上高の増減（円） |
| --- | ---: | ---: |
| 会場の販売 | ＋48 | ＋48,000 |
| 通販の販売 | ＋36 | ＋39,600 |
| 通販の返品 | −4 | −4,400 |
| 会場販売の値引き | 0 | −1,600 |
| 正味の合計 | 80 | 81,600 |

予算売上高90,000円を、実績の80個を予算単価で売った80,000円へ置き換えると、数量差異は−10,000円です。そこから明細で確かめた81,600円までは＋1,600円なので、これが価格差異です。値引きの行は数量を動かしませんが、実際売上高を減らすため価格差異には影響します。

もし返品の金額だけを引き、数量欄に−4個を入れ忘れたら、実際売上高は同じ81,600円でも、中間の売上高は84,000円となります。数量差異−6,000円と価格差異−2,400円の和も−8,400円です。合計の検算だけでは誤りを見つけられないので、取消伝票の個数と販売明細の数量欄も照合します。

### 値引きの時期が変わったときの差を確かめる

この設例では、返品は当月に反映し、1,600円の値引きは翌月に確定して翌月の明細に載るものとします。当月の価格差異はいくらでしょうか。

<details>
<summary>解答と考え方を読む</summary>
<p>数量は80個のままで、中間の売上高は80,000円です。当月の実際売上高は83,200円となるため、価格差異は＋3,200円になります。値引きの対象月を変えても、当月の返品数量は変わりません。</p>
</details>

<section class="guided-lesson" id="guided-sales-ledger-reconciliation" aria-labelledby="guided-sales-ledger-reconciliation-title">
<h2 id="guided-sales-ledger-reconciliation-title">返品数を直した後の価格差異を求める</h2>
<p id="guided-sales-ledger-reconciliation-prompt">例題1で、通常販売の返品が5個ではなく3個だったとします。事後値引きは例題1と同額です。販売価格差異は何円の不利差異になりますか。不利差異の金額を正の数字で答えてください。</p>
<form data-guided-practice data-expected="8210" data-guided-hint="返品が2個減るので、実際売上高は2×1,280円、比較用売上高は2×1,250円増えます。" aria-labelledby="guided-sales-ledger-reconciliation-title" aria-describedby="guided-sales-ledger-reconciliation-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>解答を入力</legend>
<label for="guided-sales-ledger-reconciliation-input">答え（円）</label> <input id="guided-sales-ledger-reconciliation-input" name="answer" aria-describedby="guided-sales-ledger-reconciliation-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>純販売数量は100個、実際売上高は114,230＋2×1,280＝116,790円です。比較用売上高は100×1,250＝125,000円。116,790−125,000＝−8,210円なので、8,210円の不利差異になります。</p>
</details>
</section>

## 自分で解く　会場と通販の販売明細を照合する

製品Cの予算は51個を1個780円で販売する計画です。当月は会場で40個を1個810円、通販で18個を1個740円で販売しました。通販の4個を当月中に同じ単価で返金し、返品を伴わない値引き2,480円を反映します。顧客から別に受け取った配送料1,000円は、この問題の商品売上高には含めません。実際の純販売数量と売上高、販売数量差異、販売価格差異を求め、最後に売上高差異を照合してください。

<details>
<summary>解答と検算を読む</summary>
<p>会場販売32,400円、通販販売13,320円、返品2,960円、値引き2,480円。純販売数量は40＋18−4＝54個、実際売上高は32,400＋13,320−2,960−2,480＝40,280円です。</p>
<p>予算売上高は51×780＝39,780円。比較用売上高は54×780＝42,120円です。数量差異は42,120−39,780＝＋2,340円、価格差異は40,280−42,120＝−1,840円です。二つの合計＋500円が、40,280−39,780とも一致します。</p>
<p>4個が通販分ではなく会場分の返品だと確認できたとします。個数は同じ54個のままですが、1個810円で返金するので返金額は3,240円に増えます。実際売上高は40,000円、価格差異は−2,120円へ変わり、数量差異は＋2,340円のままです。返品の元の販売記録を確かめれば、280円の違いを説明できます。</p>
</details>

次の[原価・損益・売上高差異の総合例題](../cb2-integration/)では、売上高に加えて、売上原価と販売・管理の費用まで確認します。

## 公式資料

この章の計算は、日本商工会議所の出題範囲2(2)「予算実績差異分析」にある予算・実績売上高および販売数量差異・販売価格差異の応用です。明細と例題は独自に作成しました。返品・値引き・配送料の扱いは各設例の条件に従います。2026年度・2027年度の原価計算初級は、同じ出題範囲が適用されます。2026年12月2日確認。

- [日本商工会議所 原価計算初級の出題範囲・内容](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)
- [日本商工会議所 簿記出題区分表と適用年度](https://www.kentei.ne.jp/bookkeeping/exam-list)
- [日本商工会議所 原価計算初級の内容](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)
