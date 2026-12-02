---
{
  "stableId": "cb2-cvp-planning-case",
  "qualification": "cost-beginner",
  "title": "CVP分析の例題｜営業計画と値上げ後の損益",
  "description": "営業計画の資料から変動費・固定費、貢献利益、損益分岐点を計算します。値上げと販売見込みを分けて、利益が改善する条件を表で比べます。",
  "order": 28,
  "minutes": 109,
  "sample": false,
  "unit": 4,
  "subject": "cost",
  "syllabus": [
    2
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材。2026年度・2027年度とも範囲変更なし。",
  "updated": "2026-12-02",
  "objectives": [
    "売価・販売数量と複数の費用明細から売上高と営業利益の表を作る",
    "貢献利益率と単位貢献利益から販売数量・売上高の分岐点を求める",
    "値上げ後の分岐点と営業利益を計算し、条件次第で結果が変わる理由を説明する"
  ],
  "prerequisite": "変動費・固定費、貢献利益と損益分岐点を扱うユニット4の章を確認します。",
  "keywords": [
    "CVP分析の例題",
    "CVP分析の計算",
    "CVP計算表",
    "値上げ 損益分岐点",
    "価格変更と営業利益"
  ],
  "glossary": [],
  "inlineGlossary": [
    {
      "id": "cvp",
      "term": "CVP分析",
      "definition": "売価、単位当たりの変動費、売上数量、固定費と利益の関係を確かめる分析。"
    },
    {
      "id": "forecast-sales",
      "term": "見込み売上高",
      "definition": "計画した販売数量と売価などを使って見積もった売上高。"
    },
    {
      "id": "break-even",
      "term": "損益分岐点",
      "definition": "与えられた単価と費用で、営業利益がゼロとなる売上の水準。"
    }
  ]
}
---

<span id="first-reading"></span>

<a class="lesson-term" data-lesson-term href="#lesson-term-cvp">CVP分析</a>では、販売数量を変えると売上と変動費がいくら増減し、固定費を負担した後にどれだけ利益が残るかを調べます。予定した人数に一件の料金を掛けた<a class="lesson-term" data-lesson-term href="#lesson-term-forecast-sales">見込み売上高</a>は、実際に販売できると考えた金額です。これとは別に、貢献利益で固定費を回収できる<a class="lesson-term" data-lesson-term href="#lesson-term-break-even">損益分岐点</a>を計算します。

値上げする案では、一件当たりに残る額が増えても、予定どおり売れない場合があります。そこで、まず利益が0円になる人数を求め、次に見込み人数を利益の式へ入れます。さらに現在と同じ利益を目指すなら、固定費に現在の利益を足して必要な人数を逆算します。ここでは体験講座の料金表や月額費用を使います。[変動費と固定費](../cb2-behavior/)と[貢献利益](../cb2-contribution/)を踏まえ、一人当たりと一か月当たりを区別して読みます。

<span id="objective-1"></span>

## 単価・数量・月額の資料から、その月の売上高と費用を作る

売上高は「販売単価×販売数量」です。販売数量に応じて発生する費用は、1人当たりの金額を足してから人数を掛けます。月額が変わらない費用は、人数を掛けずに月額どうしを足します。下の工房では講座は一種類で、料金は参加者1人分。見込人数の範囲内で、追加の部屋や講師は必要ありません。他の収入と費用はないものとします。

<figure id="cvp-planning-packet">
<figcaption id="cvp-planning-packet-caption">体験講座の資料を、人数で増える費用と毎月の費用に分ける</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="cvp-planning-packet-caption">

| 資料 | 金額・数量 | 計算に使う単位 |
| --- | ---: | --- |
| 現行の参加料金 | 2,500円 | 1人当たりの売上 |
| 次月の参加見込み | 180人 | 料金・変動費を掛ける人数 |
| 材料セット | 700円 | 1人当たりの変動費 |
| 道具の使用に伴う消耗 | 300円 | 1人当たりの変動費 |
| 参加者用の梱包用品 | 200円 | 1人当たりの変動費 |
| 会場の月額契約 | 84,000円 | 固定費 |
| 講師への月額契約 | 72,000円 | 固定費 |

</div>
</figure>

<span id="worked-1"></span>

### 例題1　見込み人数の売上高・変動費・固定費を求める

売上高は2,500円×180人＝450,000円です。1人当たりの変動費を700＋300＋200＝1,200円と集計し、変動費総額216,000円を求めます。講師費は「講師」という名称から判断するのでなく、表の契約を読みます。この講座では、見込みの範囲内で参加人数が変わっても月額は72,000円のままです。会場と講師の固定費は合計156,000円です。

売上高の450,000円から変動費216,000円を引くと、貢献利益234,000円です。貢献利益は固定費の回収とその後の利益に回ります。180人の計画では、固定費156,000円を引いた営業利益が78,000円。別の経路では、1人当たりの貢献利益2,500−1,200＝1,300円に180人を掛け、同じ234,000円を求められます。

<span id="objective-2"></span>

## 数量の損益分岐点と売上高の損益分岐点を照合する

損益分岐点では、貢献利益と固定費が等しくなります。数量を求めるなら、固定費を**1人当たりの貢献利益**で割ります。売上高を求めるなら、固定費を**貢献利益率**で割ります。前者の分母の単位は円/人、後者は売上1円に占める割合です。割合は52％なら0.52として式に入れます。

<span id="worked-2"></span>

### 例題2　現在の料金で計算表を埋める

固定費156,000円÷1,300円/人＝120人。120人×2,500円＝300,000円です。貢献利益率は1,300÷2,500＝52％ですから、156,000÷0.52でも300,000円になります。分岐点の売上高に52％を掛けると固定費156,000円に戻るため、割り算の向きも確かめられます。

<figure id="cvp-planning-worksheet">
<figcaption id="cvp-planning-worksheet-caption">空欄を埋めて、180人の見込みと営業利益がゼロになる条件を比べる</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="cvp-planning-worksheet-caption">

| 集計行 | 180人の見込み | 損益分岐点 |
| --- | ---: | ---: |
| 参加人数 | 180人 | 120人 |
| 売上高 | 450,000円 | 300,000円 |
| 変動費総額 | 216,000円 | イ |
| 貢献利益 | ロ | 156,000円 |
| 固定費 | 156,000円 | 156,000円 |
| 営業利益 | ハ | 0円 |

</div>
</figure>

<details id="cvp-planning-worksheet-solution">
<summary>空欄と検算を確認する</summary>
<p>イは120×1,200＝144,000円。ロは450,000−216,000＝234,000円。ハは234,000−156,000＝78,000円です。分岐点の売上高300,000円から変動費144,000円を引くと、固定費と同額の156,000円になります。見込みは120人より60人多いので、1,300円ずつ60人分、つまり78,000円の利益が残ると考えても同じです。</p>
</details>

分岐点の売上高と見込みの売上高は問いが違います。固定費を52％で割った300,000円は、予定売上高450,000円の別の表し方ではありません。営業利益がゼロになるのに必要な金額です。売上高450,000円にもとづく営業利益を計算するときは、450,000円×52％から固定費を引きます。

<span id="objective-3"></span>

## 料金を変えたときは、分岐点と新しい販売見込みを別々に計算する

料金を2,800円に上げ、1人当たり変動費と固定費は同じとします。参加者見込みは150人です。料金を変えると、1人当たりの貢献利益も売上高に対する割合も変わります。以前の52％をそのまま使わず、1人当たり1,600円、貢献利益率1,600÷2,800を新しく計算します。

<span id="worked-3"></span>

### 例題3　値上げ案の分岐点と、売上見込みで残る利益を比べる

新しい理論上の分岐点は156,000÷1,600＝97.5人、売上高は97.5×2,800＝273,000円です。人は整数で数えるので、赤字を避けられる最小人数は98人。そのときの売上高は274,400円、営業利益は800円になります。理論の売上高273,000円を実際の98人の売上高と混同しないようにします。

<figure id="cvp-planning-price">
<figcaption id="cvp-planning-price-caption">値上げしても、見込みの営業利益は参加人数に左右される</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="cvp-planning-price-caption">

| 条件 | 1人分の貢献利益 | 人数 | 営業利益 |
| --- | ---: | ---: | ---: |
| 現行の2,500円 | 1,300円 | 180人 | 78,000円 |
| 値上げ後の2,800円、見込みどおり | 1,600円 | 150人 | 84,000円 |
| 値上げ後の2,800円、見込みより少ない | 1,600円 | 140人 | 68,000円 |

</div>
</figure>

値上げ後の売上高は150×2,800＝420,000円なので、現行の450,000円より少なくなります。それでも150人分の貢献利益240,000円から固定費を引くと84,000円。売上高の大小だけでは決められません。一方、140人なら68,000円で現行を下回ります。現行の78,000円以上を残すには、1,600円×人数が156,000＋78,000＝234,000円以上である必要があります。234,000÷1,600＝146.25なので147人が最小。146人では77,600円、147人では79,200円です。この人数は比較のための目安で、需要の予測そのものではありません。

### 応用　変動費の条件が違えば、値上げ後の分岐点も違う

上の例では1人当たり変動費を1,200円に据え置いたため、値上げで貢献利益率が上がり、分岐点売上高が下がりました。別の契約で変動費が売上高の48％と決まっているなら、値上げ後も貢献利益率は52％のままです。固定費も同じなら分岐点売上高は300,000円から動きませんが、1人当たり料金が上がるので必要人数は少なくなります。「変動費は同じ」と書かれていたら、1人当たりの円で同じなのか、売上高に対する割合で同じなのかを確認します。

### 単価ではなく固定費の前提が変わる場合を確かめる

例えば値上げ後に新しい会場へ移り、月額費用が20,000円増えるとします。1人当たりの貢献利益1,600円が同じでも、回収すべき固定費は176,000円になります。分岐点は176,000÷1,600＝110人、売上高は308,000円です。最初の値上げ案だけなら273,000円だった理論値が、会場を変えると308,000円になります。値上げ前の300,000円と比べても8,000円高い点に注意してください。

150人の予定に当てはめると、利益は240,000−176,000＝64,000円です。現行の78,000円を残すには、月額が増えた分まで回収する必要があります。売価と数量を比べる前に、費用の前提が二つの案で一致するかを表の行ごとに確認します。

### 応用　受け入れ可能な人数から、料金に必要な条件を見直す

工房が翌月に受け入れられる人数は最大140人と分かったとします。単価2,800円の案で現行の利益を残すのに必要な147人は、この上限を超えます。ここでは、1人当たりの変動費1,200円と固定費156,000円は変わらず、140人が申し込む場合だけを考えます。現在の営業利益78,000円を確保するには、140人分で234,000円以上の貢献利益が必要です。

したがって、1人当たりの貢献利益は234,000÷140で、約1,671.43円。変動費1,200円を加えると、料金は理論上約2,871.43円以上になります。円単位で設定するなら最小2,872円です。2,871円では（2,871−1,200）×140−156,000＝77,940円。2,872円なら78,080円となり、目標を超えます。140人を受け入れられることと、その料金で140人が実際に申し込むことは別です。この計算で分かるのは、示された人数で利益を確保するための条件です。

<details id="cvp-planning-ratio-extension">
<summary>変動費率を固定した契約でも、150人の利益を確かめる</summary>
<p>参加料金2,800円、150人の売上高は420,000円です。変動費率48％なら、貢献利益は420,000×52％＝218,400円。固定費156,000円を引いた利益は62,400円で、現行の78,000円に届きません。1人当たりの変動費1,200円で固定した案では84,000円だったので、人数と料金が同じでも契約の違いで優劣が逆転します。</p>
</details>

<span id="cvp-planning-case-transfer-case"></span>

## 黒字になる人数と、現在の利益を維持する人数を分ける

体験講座の現行の料金は一人2,500円、受講者は月75人です。値上げ案は一人2,900円で、申込見込みは55人。どちらの案も一人当たりの材料費は1,100円ですが、値上げ案は予約管理費が増え、月固定費が72,000円から78,000円になります。ほかに変更はありません。

<figure id="cvp-planning-case-transfer-worksheet">
<figcaption id="cvp-planning-case-transfer-worksheet-caption">値上げ案の分岐点は低くなりますが、見込んだ人数も減るため、この計画では従来の利益を下回ります。</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="cvp-planning-case-transfer-worksheet-caption">
<table>
<thead><tr><th scope="col">比べる項目</th><th scope="col">現行</th><th scope="col">値上げ案</th></tr></thead>
<tbody>
<tr><th scope="row">一人当たり貢献利益</th><td>1,400円</td><td>1,800円</td></tr>
<tr><th scope="row">赤字を避けられる最小人数</th><td>52人</td><td>44人</td></tr>
<tr><th scope="row">見込人数で得られる営業利益</th><td>75×1,400−72,000＝33,000円</td><td>55×1,800−78,000＝21,000円</td></tr>
</tbody>
</table>
</div>
</figure>

55人は分岐点を超えているため、値上げ案でも黒字です。現行の33,000円を確保するには、固定費78,000円も含めて111,000円の貢献利益が必要です。一人1,800円で割ると約61.67人。人数は整数なので、少なくとも62人が必要です。61人なら営業利益31,800円、62人なら33,600円となります。

値上げ案で55人は確保できるものの、教室には月60人までしか入れない場合、価格や費用を変えずに現行の利益を維持できますか。

<details>
<summary>考え方と答えを確認する</summary>
<p>維持できません。六十人が申し込んでも1,800円×60人−78,000円＝30,000円で、33,000円に届きません。価格を変える案の実行前には、見込み人数だけでなく、目標を満たす人数と受け入れ上限も比べます。</p>
</details>

<section class="guided-lesson" id="guided-cvp-planning-case" aria-labelledby="guided-cvp-planning-case-title">
<h3 id="guided-cvp-planning-case-title">途中で確認　新料金で現行利益を確保する最小件数を出す</h3>
<p id="guided-cvp-planning-case-prompt">ある事業の現行の月間営業利益は30,000円。新計画では、1件当たりの貢献利益は1,000円、固定費は月48,000円です。他の条件に変更がない場合、現行の利益以上にするには新計画で何件以上販売する必要がありますか。</p>
<form data-guided-practice data-expected="78" data-guided-hint="新計画が負担する固定費を引いても、現行の30,000円が残るだけの貢献利益が必要です。" aria-labelledby="guided-cvp-planning-case-title" aria-describedby="guided-cvp-planning-case-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-cvp-planning-case-input">答え（件）</label> <input id="guided-cvp-planning-case-input" name="answer" aria-describedby="guided-cvp-planning-case-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>回収する固定費48,000円と残す利益30,000円の合計78,000円を、新計画の1件当たり貢献利益1,000円で割ります。78件が必要です。</p>
</details>
</section>

<!-- cb-upgrade-unit34:start -->

人数の答えには、何を達成するための人数かを添えます。赤字を避ける人数、現行の利益を守る人数、実際に受け入れられる人数は、それぞれ違う問いに答えています。

<figure id="cb2-cvp-planning-case-reservation-sheet" data-cb-visual-type="artifact"><svg viewBox="0 0 440 361" role="img" aria-labelledby="cb2-cvp-planning-case-reservation-sheet-title cb2-cvp-planning-case-reservation-sheet-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-cvp-planning-case-reservation-sheet-title">値上げ案の月間予約条件</title><desc id="cb2-cvp-planning-case-reservation-sheet-desc">参加料金／材料費：2,900円／一人1,100円。月の固定費：78,000円。申込みの見込み：55人。この会場の受入上限：月60人</desc><path d="M25 15 H365 L415 65 V341 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">値上げ案の月間予約条件</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">参加料金／材料費</text><text x="392" y="121" font-size="20" text-anchor="end">2,900円／一人1,100円</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">月の固定費</text><text x="392" y="185" font-size="20" text-anchor="end">78,000円</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">申込みの見込み</text><text x="392" y="249" font-size="20" text-anchor="end">55人</text><rect x="40" y="263" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="285" font-size="18" text-anchor="start">この会場の受入上限</text><text x="392" y="313" font-size="20" text-anchor="end">月60人</text></svg><figcaption>直前の値上げ案の学習用記録です。見込み55人は需要の条件、60人は受入能力の条件として別に読みます。</figcaption></figure>

<section class="cb-visual-lab" id="cb2-cvp-planning-case-visual-lab" data-cb-lab aria-labelledby="cb2-cvp-planning-case-visual-lab-heading">
<h3 id="cb2-cvp-planning-case-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-cvp-planning-case-visual-lab-intro">直前の現行75人・値上げ案55人の例を使います。現行は一人2,500円・固定費72,000円、新案は2,900円・78,000円で、材料費は一人1,100円のままです。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-cvp-planning-case-cb-choice-current"><input type="radio" id="cb2-cvp-planning-case-cb-choice-current" name="cb2-cvp-planning-case-cb-cases" data-cb-lab-choice value="current" aria-describedby="cb2-cvp-planning-case-visual-lab-intro" checked>現行：2,500円・75人</label><label for="cb2-cvp-planning-case-cb-choice-proposal"><input type="radio" id="cb2-cvp-planning-case-cb-choice-proposal" name="cb2-cvp-planning-case-cb-cases" data-cb-lab-choice value="proposal" aria-describedby="cb2-cvp-planning-case-visual-lab-intro">値上げ案：2,900円・55人</label><label for="cb2-cvp-planning-case-cb-choice-maintain"><input type="radio" id="cb2-cvp-planning-case-cb-choice-maintain" name="cb2-cvp-planning-case-cb-cases" data-cb-lab-choice value="maintain" aria-describedby="cb2-cvp-planning-case-visual-lab-intro">現行利益を確保：62人</label></fieldset>
<div data-cb-lab-state="current" data-cb-lab-label="現行：2,500円・75人" data-cb-lab-summary="75人なら一人当たり貢献利益1,400円、営業利益33,000円です。この33,000円を、新しい計画でも維持する目標として比較します。"><figure id="cb2-cvp-planning-case-state-current" data-cb-visual-type="graph"><svg viewBox="0 0 440 370" role="img" aria-labelledby="cb2-cvp-planning-case-state-current-title cb2-cvp-planning-case-state-current-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-cvp-planning-case-state-current-title">分岐点・見込み・維持したい利益</title><desc id="cb2-cvp-planning-case-state-current-desc">選んだ料金・固定費での営業利益。選んだ人は75。横軸は月間の人数です。62人の候補は旧利益を保ちますが、上限60人を超える条件では採用できません。</desc><text x="15" y="24" font-size="20" text-anchor="start">分岐点・見込み・維持したい利益</text><text x="15" y="52" font-size="18" text-anchor="start">縦：千円　横：人</text><path d="M65 70 V262 H410" fill="none" stroke="currentColor" stroke-width="2"/><path d="M65 262.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="268.0" font-size="18" text-anchor="end">-80</text><path d="M65 176.6667 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="182.66666666666669" font-size="18" text-anchor="end">0</text><path d="M65 70.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="76.0" font-size="18" text-anchor="end">100</text><text x="65" y="289" font-size="18" text-anchor="middle">0</text><text x="410" y="289" font-size="18" text-anchor="end">90</text><path d="M65.0000 253.4667 L410.0000 119.0667" fill="none" stroke="var(--teal)" stroke-width="3" /><path d="M20 318 H55" stroke="var(--teal)" stroke-width="3" /><text x="65" y="324" font-size="18" text-anchor="start">選んだ料金・固定費での営業利益</text><path d="M352.5000 70 V262" stroke="var(--muted)" stroke-dasharray="3 4"/><circle cx="352.5000" cy="141.4667" r="6" fill="var(--paper)" stroke="var(--teal)" stroke-width="3"/></svg><figcaption>横軸は月間の人数です。62人の候補は旧利益を保ちますが、上限60人を超える条件では採用できません。</figcaption></figure><p>75人なら一人当たり貢献利益1,400円、営業利益33,000円です。この33,000円を、新しい計画でも維持する目標として比較します。</p></div>
<div data-cb-lab-state="proposal" data-cb-lab-label="値上げ案：2,900円・55人" data-cb-lab-summary="55人なら一人当たり貢献利益1,800円、営業利益21,000円です。現行より分岐点が低くなっても、この見込み人数で同じ利益を残せるかは別に計算します。" hidden><figure id="cb2-cvp-planning-case-state-proposal" data-cb-visual-type="graph"><svg viewBox="0 0 440 370" role="img" aria-labelledby="cb2-cvp-planning-case-state-proposal-title cb2-cvp-planning-case-state-proposal-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-cvp-planning-case-state-proposal-title">分岐点・見込み・維持したい利益</title><desc id="cb2-cvp-planning-case-state-proposal-desc">選んだ料金・固定費での営業利益。選んだ人は55。横軸は月間の人数です。62人の候補は旧利益を保ちますが、上限60人を超える条件では採用できません。</desc><text x="15" y="24" font-size="20" text-anchor="start">分岐点・見込み・維持したい利益</text><text x="15" y="52" font-size="18" text-anchor="start">縦：千円　横：人</text><path d="M65 70 V262 H410" fill="none" stroke="currentColor" stroke-width="2"/><path d="M65 262.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="268.0" font-size="18" text-anchor="end">-80</text><path d="M65 176.6667 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="182.66666666666669" font-size="18" text-anchor="end">0</text><path d="M65 70.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="76.0" font-size="18" text-anchor="end">100</text><text x="65" y="289" font-size="18" text-anchor="middle">0</text><text x="410" y="289" font-size="18" text-anchor="end">90</text><path d="M65.0000 259.8667 L410.0000 87.0667" fill="none" stroke="var(--teal)" stroke-width="3" /><path d="M20 318 H55" stroke="var(--teal)" stroke-width="3" /><text x="65" y="324" font-size="18" text-anchor="start">選んだ料金・固定費での営業利益</text><path d="M275.8333 70 V262" stroke="var(--muted)" stroke-dasharray="3 4"/><circle cx="275.8333" cy="154.2667" r="6" fill="var(--paper)" stroke="var(--teal)" stroke-width="3"/></svg><figcaption>横軸は月間の人数です。62人の候補は旧利益を保ちますが、上限60人を超える条件では採用できません。</figcaption></figure><p>55人なら一人当たり貢献利益1,800円、営業利益21,000円です。現行より分岐点が低くなっても、この見込み人数で同じ利益を残せるかは別に計算します。</p></div>
<div data-cb-lab-state="maintain" data-cb-lab-label="現行利益を確保：62人" data-cb-lab-summary="62人なら一人当たり貢献利益1,800円、営業利益33,600円です。現行の33,000円を超えます。ただし値上げ案の受入上限60人という条件では実行できない人数です。利益式と人数の制約を両方満たす必要があります。" hidden><figure id="cb2-cvp-planning-case-state-maintain" data-cb-visual-type="graph"><svg viewBox="0 0 440 370" role="img" aria-labelledby="cb2-cvp-planning-case-state-maintain-title cb2-cvp-planning-case-state-maintain-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-cvp-planning-case-state-maintain-title">分岐点・見込み・維持したい利益</title><desc id="cb2-cvp-planning-case-state-maintain-desc">選んだ料金・固定費での営業利益。選んだ人は62。横軸は月間の人数です。62人の候補は旧利益を保ちますが、上限60人を超える条件では採用できません。</desc><text x="15" y="24" font-size="20" text-anchor="start">分岐点・見込み・維持したい利益</text><text x="15" y="52" font-size="18" text-anchor="start">縦：千円　横：人</text><path d="M65 70 V262 H410" fill="none" stroke="currentColor" stroke-width="2"/><path d="M65 262.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="268.0" font-size="18" text-anchor="end">-80</text><path d="M65 176.6667 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="182.66666666666669" font-size="18" text-anchor="end">0</text><path d="M65 70.0000 H410" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><text x="59" y="76.0" font-size="18" text-anchor="end">100</text><text x="65" y="289" font-size="18" text-anchor="middle">0</text><text x="410" y="289" font-size="18" text-anchor="end">90</text><path d="M65.0000 259.8667 L410.0000 87.0667" fill="none" stroke="var(--teal)" stroke-width="3" /><path d="M20 318 H55" stroke="var(--teal)" stroke-width="3" /><text x="65" y="324" font-size="18" text-anchor="start">選んだ料金・固定費での営業利益</text><path d="M302.6667 70 V262" stroke="var(--muted)" stroke-dasharray="3 4"/><circle cx="302.6667" cy="140.8267" r="6" fill="var(--paper)" stroke="var(--teal)" stroke-width="3"/></svg><figcaption>横軸は月間の人数です。62人の候補は旧利益を保ちますが、上限60人を超える条件では採用できません。</figcaption></figure><p>62人なら一人当たり貢献利益1,800円、営業利益33,600円です。現行の33,000円を超えます。ただし値上げ案の受入上限60人という条件では実行できない人数です。利益式と人数の制約を両方満たす必要があります。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>現行：2,500円・75人</dt><dd>75人なら一人当たり貢献利益1,400円、営業利益33,000円です。この33,000円を、新しい計画でも維持する目標として比較します。</dd><dt>値上げ案：2,900円・55人</dt><dd>55人なら一人当たり貢献利益1,800円、営業利益21,000円です。現行より分岐点が低くなっても、この見込み人数で同じ利益を残せるかは別に計算します。</dd><dt>現行利益を確保：62人</dt><dd>62人なら一人当たり貢献利益1,800円、営業利益33,600円です。現行の33,000円を超えます。ただし値上げ案の受入上限60人という条件では実行できない人数です。利益式と人数の制約を両方満たす必要があります。</dd></dl></details></section>

<!-- cb-upgrade-unit34:end -->

用語の復習では、1件当たりの**貢献利益**と、売上高に占める**貢献利益率**を区別します。**固定費**を回収した後に残る金額が営業利益です。[ユニットの総合確認](../tests/cost-beginner-unit-4-review/)では、新しい資料から分岐点と値上げ後の利益を確かめます。

異なる商品を組み合わせて売るときは、[複数商品の損益分岐点](../cb2-mix-planning/)で組合せと販売上限も照合します。

## 公式資料

日本商工会議所の出題範囲2(1)は、変動費・固定費、売上高、貢献利益・営業利益、損益分岐点の計算を扱います。条件を変えて現行と同等の利益を得る人数の確認は、同じ式を使った応用です。ここで扱った工房と数値は練習用です。[出題範囲](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf) · [公式サンプル](https://www.kentei.ne.jp/bookkeeping/ca/sample)
