---
{
  "stableId": "ip-inventory-decisions",
  "qualification": "it-passport",
  "title": "在庫管理と発注方式：欠品を防ぐ数量を決める",
  "description": "定量発注と定期発注の違いを、入荷までの日数と在庫の表から学びます。需要が変わる場合の発注量や、デシジョンツリーを使った費用の比較も練習します。",
  "unit": 1,
  "order": 8,
  "minutes": 85,
  "syllabus": [
    2
  ],
  "prerequisite": "「業務分析・データ利活用」を先に学びます。平均や割合を求める四則計算を使います。在庫管理の予備知識は必要ありません。",
  "keywords": [
    "在庫管理",
    "定量発注方式",
    "定期発注方式",
    "発注点",
    "安全在庫",
    "調達期間",
    "デシジョンツリー"
  ],
  "objectives": [
    "手元にある数量、入荷を待つ数量、引き当てた数量を区別し、入荷前の欠品を判定する",
    "定量発注と定期発注について、発注する時点と数量を資料から判断する",
    "需要が変わる複数の場合を枝に分け、欠品の制約と期待費用から発注案を選ぶ"
  ],
  "glossary": [
    {
      "term": "引当",
      "definition": "手元の品物の一部を、すでに受けた注文などに割り当てておくこと。ほかの注文に使える数量を計算するときは、同じ引当を二度引かないようにします。"
    },
    {
      "term": "調達期間",
      "definition": "発注してから、入荷した品物を使える状態になるまでの時間。この章では営業日で数えます。"
    },
    {
      "term": "発注点",
      "definition": "在庫を見て発注する方式で、発注するかどうかを決める基準の数量。この章では在庫ポジションが発注点以下になった時点で発注します。"
    },
    {
      "term": "デシジョンツリー",
      "definition": "選べる案と、その後に起こり得る状態を枝分かれで表した図。末端の費用や不足数を案ごとに比べるために使います。"
    }
  ],
  "sample": false,
  "updated": "2026-11-28",
  "inlineGlossary": [
    {
      "id": "inventory-reservation",
      "term": "引当",
      "definition": "手元の品物の一部を、すでに受けた注文などに割り当てておくこと。ほかの注文に使える数量を計算するときは、同じ引当を二度引かないようにします。"
    },
    {
      "id": "procurement-lead-time",
      "term": "調達期間",
      "definition": "発注してから、入荷した品物を使える状態になるまでの時間。この章では営業日で数えます。"
    },
    {
      "id": "reorder-point",
      "term": "発注点",
      "definition": "在庫を見て発注する方式で、発注するかどうかを決める基準の数量。この章では在庫ポジションが発注点以下になった時点で発注します。"
    },
    {
      "id": "inventory-decision-tree",
      "term": "デシジョンツリー",
      "definition": "選べる案と、その後に起こり得る状態を枝分かれで表した図。末端の費用や不足数を案ごとに比べるために使います。"
    }
  ]
}
---

<span id="ip-inventory-decisions-inputs"></span>

## 在庫表を読むときに区別する三つの数量

<span id="ip-scope-2-4"></span>

在庫とは、まだ使ったり販売したりしていない、手元にある品物です。発注とは、仕入先に品物を注文することをいいます。発注してもその場で品物が増えるわけではありません。注文を出してから、届いた品物を使えるまでの時間を<a class="lesson-term" data-lesson-term href="#lesson-term-procurement-lead-time">調達期間</a>といいます。発注のリードタイムとも呼ばれます。消費が続く間に次の入荷が間に合わなければ、注文を受けても渡せない、あるいは作業に必要な材料が足りないという**欠品**が起きます。

在庫表の「手元」の欄には、倉庫に置いてある個数が載ります。この中には、すでに受けた注文のために取り分けた品物も含まれる場合があります。この取り分けが<a class="lesson-term" data-lesson-term href="#lesson-term-inventory-reservation">引当</a>で、取り分けた分は新しい注文には回せません。「発注残」は、仕入先に注文を出した数量のうち、まだ届いていない分です。発注残は将来使える見込みを表し、今この場で渡せる数量には含めません。

発注するかを決めるときには、すでに頼んだ品物を重ねて頼まないよう、新しい注文に使える手元の数量に発注残を加えます。本章ではこの合計を**在庫ポジション**と呼びます。

- 今、新しい注文に使える数量 ＝ 手元の数量 − 引当済みの数量
- 在庫ポジション ＝ 手元の数量 − 引当済みの数量 ＋ 発注残

設問によって、在庫欄が初めから引当を除いた数を示すことがあります。その場合は改めて引当分を引く必要はありません。予測にも同じ注意が要ります。すでに数量を取り置いた注文を需要予測にもう一度入れると、同じ品物を二度必要とする計算になります。

### 例題　発注残があっても間に合わない場合を見つける

梱包用の箱が42個あり、うち14個はすでに受けた注文への引当済みです。追加の30個は6営業日目の始業時に届きます。新しい仕事で使う箱は、今日から1営業日当たり6個と見込まれます。引当済みの箱はこの見込みに含めません。ほかに入荷はなく、用意できない分は翌営業日以降へ持ち越すものとします。

在庫ポジションは 42 − 14 ＋ 30 ＝ 58個。ところが6営業日目の朝までは30個を使えません。初めに使えるのは 42 − 14 ＝ 28個で、入荷前の5営業日には 6 × 5 ＝ 30個が必要です。つまり、5営業日目に2個足りなくなります。

<figure id="ip-inventory-decisions-timeline">
<figcaption id="ip-inventory-decisions-timeline-caption">58個分の品物が見込まれていても、入荷より先に不足が起きる</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-inventory-decisions-timeline-caption">
<table>
<thead><tr><th scope="col">時点</th><th scope="col">新しい仕事に使える箱</th><th scope="col">未対応の必要数</th></tr></thead>
<tbody>
<tr><th scope="row">1日目の始業時</th><td>28個</td><td>0個</td></tr>
<tr><th scope="row">4日目の終業時</th><td>4個</td><td>0個</td></tr>
<tr><th scope="row">5日目の終業時</th><td>0個</td><td>2個</td></tr>
<tr><th scope="row">6日目の始業時（入荷後）</th><td>28個</td><td>0個</td></tr>
</tbody>
</table>
</div>
</figure>

4日分の24個を使うと4個が残ります。5日目はその4個を使うので、残りの必要数は2個です。6日目に届いた30個からその2個を渡して、28個が残ります。途中の計算が −2個になる場合、実物が負の個数になるという意味ではありません。この例では、まだ渡せていない数量として記録します。

もし30個が1営業日早く、5日目の始業時に届くなら、同じ発注残でも欠品は起きません。在庫ポジションはどちらも58個です。追加注文の重複を避ける資料と、欠品しそうな日を調べる資料では、見る情報が違います。前者では数量を、後者では日ごとの使用と入荷の順番を調べます。

<span id="ip-inventory-decisions-fixed"></span>


















<!-- ip-upgrade-strategy-start -->

<span id="ip-inventory-decisions-upgrade-foundations"></span>

## 実在庫、引当済み、入荷予定を同じ時点へそろえる

在庫管理では、現場にある数量だけでなく、その数量をどの注文へ使えるかを確認します。引当は、特定の注文へ在庫を確保することです。棚にある商品でも、すでに他の注文へ引き当てていれば、新しい注文に自由に使える数量ではありません。

発注から入荷までには時間がかかります。この時間が調達リードタイムです。在庫が0になってから発注すると、その間の需要に応えられないため、消費量と入荷までの日数を考えて発注時点を決めます。安全在庫は、需要や納期の変動に備えるために余裕として持つ数量です。

定量発注方式は、発注点などの条件へ達したときに一定量を発注します。定期発注方式は、一定の時点ごとに在庫や予定を調べ、次の入荷までに必要な数量を計算して発注します。「いつ頼むか」と「何個頼むか」のどちらを固定しているかを区別します。

<figure id="ip-inventory-decisions-upgrade-shelf" data-ip-visual-type="illustration"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一ます十個として数量を表す在庫棚" viewBox="0 0 480 320" width="480" height="320" style="max-width:100%;height:auto;color:var(--ink)"><rect x="25" y="65" width="430" height="185" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="240" y="42" font-size="26" text-anchor="middle" fill="currentColor">保管棚：一ます10個</text><line x1="35" y1="145" x2="445" y2="145" stroke="currentColor" stroke-width="3"/><rect x="45" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="110" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="175" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="240" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="305" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="370" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><line x1="35" y1="230" x2="445" y2="230" stroke="currentColor" stroke-width="3"/><rect x="45" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="110" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="175" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="240" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="305" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="370" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="240" y="290" font-size="26" text-anchor="middle" fill="currentColor">0日後の在庫 60個</text></svg><figcaption id="ip-inventory-decisions-upgrade-shelf-caption">一ます10個として、発注した時点の60個を表します。引当や入荷予定とは区別します。</figcaption></figure>

<span id="ip-inventory-decisions-upgrade-case-1"></span>

### 基本例：今日使える数量を出す

実在庫90個のうち、既存注文へ60個を確保しています。今日新しく使えるのは30個です。新規注文40個に対しては10個不足します。翌日の入荷予定を足した数量は、今日の出荷能力と同じではありません。

<figure id="ip-inventory-decisions-upgrade-trend" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="在庫六十個から一日十個ずつ減る折れ線" viewBox="0 0 480 310" width="480" height="310" style="max-width:100%;height:auto;color:var(--ink)"><line x1="45" y1="260" x2="435" y2="260" stroke="currentColor" stroke-width="3"/><line x1="45" y1="260" x2="45" y2="50" stroke="currentColor" stroke-width="3"/><polyline points="45,104.0 105,130.0 165,156.0 225,182.0 285,208.0 345,234.0 405,260.0" fill="none" stroke="var(--teal)" stroke-width="4"/><circle cx="45" cy="104.0" r="5" fill="var(--teal)"/><text x="45" y="92.0" font-size="26" text-anchor="middle" fill="currentColor">60個</text><text x="45" y="275" font-size="26" text-anchor="middle" fill="currentColor">0日</text><circle cx="285" cy="208.0" r="5" fill="var(--teal)"/><text x="285" y="196.0" font-size="26" text-anchor="middle" fill="currentColor">20個</text><text x="285" y="275" font-size="26" text-anchor="middle" fill="currentColor">4日</text><circle cx="405" cy="260.0" r="5" fill="var(--teal)"/><text x="405" y="248.0" font-size="26" text-anchor="middle" fill="currentColor">0個</text><text x="405" y="275" font-size="26" text-anchor="middle" fill="currentColor">6日</text><line x1="285" y1="50" x2="285" y2="260" stroke="var(--muted)" stroke-width="2"/><text x="240" y="32" font-size="26" text-anchor="middle" fill="currentColor">入荷前の在庫の推移</text></svg><figcaption id="ip-inventory-decisions-upgrade-trend-caption">一日10個消費する仮定です。4日後は20個、6日後は0個になります。</figcaption></figure>

<span id="ip-inventory-decisions-upgrade-case-2"></span>

### 標準例：発注点を、入荷を待つ間の需要から読む

一日10個使い、発注から入荷まで4日、安全在庫20個という単純化した条件です。リードタイム中の需要は40個なので、発注点は40＋20＝60個です。60個の時点で発注すれば、予定どおりに使った場合、入荷までに20個残る計算になります。

<section class="ip-visual-lab" data-ip-lab id="ip-inventory-decisions-visual-lab" aria-labelledby="ip-inventory-decisions-visual-lab-title"><h3 id="ip-inventory-decisions-visual-lab-title">条件を変えて、見える資料から判断する</h3><p>初めの図と説明を読んだ後、条件を切り替えてください。どの数量・項目・関係が変わり、結論にどう影響するかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を選ぶ</legend><label for="ip-inventory-decisions-lab-choice">条件の段階（0〜2）</label><input id="ip-inventory-decisions-lab-choice" type="range" data-ip-lab-choice min="0" max="2" step="1" value="0"><output data-ip-lab-value>0日後の在庫</output></fieldset><div data-ip-lab-state="0" data-ip-lab-label="0日後の在庫" data-ip-lab-summary="初めの60個から0日×10個を引き、在庫は60個です。予定の入荷時点や遅れと照合し、今ある数量だけで欠品しないと決めません。"><h4>0日後の在庫</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一ます十個として数量を表す在庫棚" viewBox="0 0 480 320" width="480" height="320" style="max-width:100%;height:auto;color:var(--ink)"><rect x="25" y="65" width="430" height="185" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="240" y="42" font-size="26" text-anchor="middle" fill="currentColor">保管棚：一ます10個</text><line x1="35" y1="145" x2="445" y2="145" stroke="currentColor" stroke-width="3"/><rect x="45" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="110" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="175" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="240" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="305" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="370" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><line x1="35" y1="230" x2="445" y2="230" stroke="currentColor" stroke-width="3"/><rect x="45" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="110" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="175" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="240" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="305" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="370" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="240" y="290" font-size="26" text-anchor="middle" fill="currentColor">0日後の在庫 60個</text></svg><p>初めの60個から0日×10個を引き、在庫は60個です。予定の入荷時点や遅れと照合し、今ある数量だけで欠品しないと決めません。</p></div><div data-ip-lab-state="1" data-ip-lab-label="4日後の在庫" data-ip-lab-summary="初めの60個から4日×10個を引き、在庫は20個です。予定の入荷時点や遅れと照合し、今ある数量だけで欠品しないと決めません。" hidden><h4>4日後の在庫</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一ます十個として数量を表す在庫棚" viewBox="0 0 480 320" width="480" height="320" style="max-width:100%;height:auto;color:var(--ink)"><rect x="25" y="65" width="430" height="185" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="240" y="42" font-size="26" text-anchor="middle" fill="currentColor">保管棚：一ます10個</text><line x1="35" y1="145" x2="445" y2="145" stroke="currentColor" stroke-width="3"/><rect x="45" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="110" y="88" width="45" height="50" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><rect x="175" y="88" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="240" y="88" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="305" y="88" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="370" y="88" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><line x1="35" y1="230" x2="445" y2="230" stroke="currentColor" stroke-width="3"/><rect x="45" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="110" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="175" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="240" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="305" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="370" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="240" y="290" font-size="26" text-anchor="middle" fill="currentColor">4日後の在庫 20個</text></svg><p>初めの60個から4日×10個を引き、在庫は20個です。予定の入荷時点や遅れと照合し、今ある数量だけで欠品しないと決めません。</p></div><div data-ip-lab-state="2" data-ip-lab-label="6日後の在庫" data-ip-lab-summary="初めの60個から6日×10個を引き、在庫は0個です。予定の入荷時点や遅れと照合し、今ある数量だけで欠品しないと決めません。" hidden><h4>6日後の在庫</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一ます十個として数量を表す在庫棚" viewBox="0 0 480 320" width="480" height="320" style="max-width:100%;height:auto;color:var(--ink)"><rect x="25" y="65" width="430" height="185" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="240" y="42" font-size="26" text-anchor="middle" fill="currentColor">保管棚：一ます10個</text><line x1="35" y1="145" x2="445" y2="145" stroke="currentColor" stroke-width="3"/><rect x="45" y="88" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="110" y="88" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="175" y="88" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="240" y="88" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="305" y="88" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="370" y="88" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><line x1="35" y1="230" x2="445" y2="230" stroke="currentColor" stroke-width="3"/><rect x="45" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="110" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="175" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="240" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="305" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="370" y="173" width="45" height="50" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="240" y="290" font-size="26" text-anchor="middle" fill="currentColor">6日後の在庫 0個</text></svg><p>初めの60個から6日×10個を引き、在庫は0個です。予定の入荷時点や遅れと照合し、今ある数量だけで欠品しないと決めません。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>0日後の在庫</dt><dd>初めの60個から0日×10個を引き、在庫は60個です。予定の入荷時点や遅れと照合し、今ある数量だけで欠品しないと決めません。</dd><dt>4日後の在庫</dt><dd>初めの60個から4日×10個を引き、在庫は20個です。予定の入荷時点や遅れと照合し、今ある数量だけで欠品しないと決めません。</dd><dt>6日後の在庫</dt><dd>初めの60個から6日×10個を引き、在庫は0個です。予定の入荷時点や遅れと照合し、今ある数量だけで欠品しないと決めません。</dd></dl></details><p class="ip-lab-note">図の操作は、このページで理解を確かめる練習です。章末のテストとは別で、操作自体は得点に加算しません。</p></section>

<span id="ip-inventory-decisions-upgrade-case-3"></span>

### 条件変更例：入荷が遅れたときの残りを追う

同じ60個の時点で発注しても、実際の入荷が6日後なら、需要は10×6＝60個です。在庫は0個まで減り、さらに遅れれば欠品となります。安全在庫20個は2日分の追加需要を吸収したと読めますが、どんな遅れでも防げる数量ではありません。

<span id="ip-inventory-decisions-upgrade-independent"></span>

### 新しい条件で自分で確かめる

一日12個、リードタイム5日、安全在庫18個なら、単純化した発注点は何個ですか。7日後に入荷した場合、その時点までの需要と比べてどうなりますか。

<details><summary>解答と考え方を読む</summary><p>発注点は12×5＋18＝78個です。7日分の需要は84個なので、他の入荷がなければ6個分不足します。予定と実際の時点を分けて計算します。</p></details>

<!-- ip-upgrade-strategy-end -->


## 定量発注方式　決まった量を、必要になった時点で頼む

定量発注方式では、在庫を確認して一定の水準まで減ったとき、あらかじめ決めた数量を発注します。判断に使う水準が<a class="lesson-term" data-lesson-term href="#lesson-term-reorder-point">発注点</a>です。「定量」の「定」は一度に頼む**量**が決まっていることを指します。消費が速ければ発注日は早まり、消費が遅ければ後ろにずれます。

発注点を考えるときは、まず新しい注文が届くまでに必要な数量を求めます。需要のばらつきや入荷の遅れに備えて余分に見込む数量が**安全在庫**です。安全在庫の値が問題文で指定されている場合、その値を足します。安全在庫は不足の可能性を下げるための備えで、どんな遅れにも対応できるという意味ではありません。

### 例題　発注点と発注量を別々に読む

箱は1営業日当たり7個使い、注文から入荷までは3営業日。安全在庫は5個とします。この間の消費を 7 × 3 ＝ 21個と見込み、これに5個を足すと発注点は26個です。運用上のルールは「在庫ポジションが26個以下になったら25個注文する」とします。

今日の在庫ポジションが27個なら、発注点を上回るため発注を待ちます。26個なら条件に達しているので発注します。ここで頼むのは、先に決めた25個です。発注点の26個は判断の基準で、その基準を求めるときに調達期間中に使う21個を用います。発注点は**いつ頼むか**、発注量は**何個頼むか**という別の問いに答えます。

1回の発注量が小さいほど同じ需要を満たすための発注回数は増えやすく、送料や発注事務の費用が積み重なります。一方、大きい量を毎回頼めば平均して置いておく数量が増え、保管費用などがかかります。需要が同じときに適切な発注量を比較するなら、一方の費用だけで選ばず、問題に示された発注費用と保管費用の合計を比べます。


### 例題　一度に頼む量を増やしたときの費用を比べる

ある倉庫では、年間の消費が480個で安定しています。20個ずつ頼む案なら年24回、40個ずつ頼む案なら年12回の発注が必要です。発注するたび600円かかり、年間の保管費は前者が9,600円、後者が16,800円と見積もられています。ここで比べる費用はこの二つです。

20個の案では 24 × 600 ＋ 9,600 ＝ 24,000円。40個の案では 12 × 600 ＋ 16,800 ＝ 24,000円です。発注費が7,200円減る一方、保管費が同じ7,200円だけ増えるため、この二案は合計で並びます。送料が上がり、1回800円になれば、40個の案のほうが2,400円低くなります。計算は、12回減る効果が 12 × 800 ＝ 9,600円、増える保管費が7,200円なので、差は2,400円です。

この例で得られるのは、示された二案についての結論です。ほかの発注量が選べる問題では、同じ期間にそろえて候補ごとの合計を求めます。

<span id="ip-inventory-decisions-periodic"></span>

## 定期発注方式　決まった時点で、足りない量を頼む

定期発注方式では、毎週の決まった曜日や数営業日ごとなど、あらかじめ決めた時点で数量を見直します。「定期」の「定」は見直す**時期**に付きます。次の見直しで出す発注が入荷するまでは、現在確保している品物と今回の発注でまかなう必要があります。そのため、見直しの間隔と調達期間の両方を数えます。

<figure id="ip-inventory-decisions-period">
<figcaption id="ip-inventory-decisions-period-caption">4営業日ごとに発注を見直し、調達に3営業日かかる場合</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-inventory-decisions-period-caption">
<table>
<thead><tr><th scope="col">今日</th><th scope="col">今日から4営業日後</th><th scope="col">今日から7営業日後</th></tr></thead>
<tbody>
<tr><td>今回の見直し。必要なら発注する</td><td>次の見直し。必要なら再び発注する</td><td>次の見直しで発注した品物が使える</td></tr>
</tbody>
</table>
</div>
</figure>

### 例題　次の見直しで頼んだ品物が届くまでをまかなう

先ほどと同じく1日7個使い、調達期間は3営業日で一定とします。見直しの間隔を4営業日、安全在庫を5個とすると、今日から次回の発注分が届くまでに見込む数量は 7 × (4 ＋ 3) ＝ 49個。安全在庫を含め、今回確保しておきたい水準は54個です。

今日の手元が27個、そのうち引当済みが6個、発注残が10個なら、在庫ポジションは 27 − 6 ＋ 10 ＝ 31個。次回の発注分が届くまでに必要な54個に対し、確保済みの31個を引いた23個を注文します。発注残の10個を無視すると、必要以上に注文してしまいます。反対に、引当に使う6個を含めたまま差し引けば、不足する数量を小さく見積もります。

この計算は、確保済みの品物と今日の注文が、必要な日までに使えるという見通しのもとで成り立ちます。在庫ポジションが目標を超えていれば、この例での発注は0個です。発注残がいつ届くかは別に確かめます。目標に届く数を注文しても、予定より入荷が遅い品物では、それまでの不足を埋められません。

<figure id="ip-inventory-decisions-policy">
<figcaption id="ip-inventory-decisions-policy-caption">二つの方式を、発注する日と一度に頼む量から区別する</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-inventory-decisions-policy-caption">
<table>
<thead><tr><th scope="col">確認する点</th><th scope="col">定量発注方式</th><th scope="col">定期発注方式</th></tr></thead>
<tbody>
<tr><th scope="row">発注の判断をする時点</th><td>在庫を確認し、発注点に達したとき</td><td>前もって決めた見直し日</td></tr>
<tr><th scope="row">一度に注文する数量</th><td>あらかじめ定めた数量</td><td>見直し日に目標まで足りない数量</td></tr>
<tr><th scope="row">例題で分けた数字</th><td>発注の基準26個、発注量25個</td><td>確保したい数54個、今回の発注量23個</td></tr>
</tbody>
</table>
</div>
</figure>

<span id="ip-inventory-decisions-choices"></span>

## 需要が予測と違う場合を考え、費用と欠品を比較する

需要がいつも同じなら、一つの見通しで計算できます。実際には、催しの日に注文が増えるなど、どの状況になるかが発注時点では分からない場合もあります。そのとき、選べる案と、案を選んだ後に起こり得る状況を分けて描いた図が<a class="lesson-term" data-lesson-term href="#lesson-term-inventory-decision-tree">デシジョンツリー</a>です。「通常便で頼む」「速い便で頼む」は担当者が選ぶ枝。「通常の需要」「需要が増える」は担当者が発注時に選べない枝です。図の末端に、その組合せでの費用や不足数を書きます。

費用の比較では、各状況の費用に、その状況の確率を掛けて足します。これが**期待費用**です。同じ条件で判断を繰り返したとき、平均でどのくらい費用がかかるかを表す値です。たとえば一度の発注で請求される額は、そのときに起きた状態の欄で読み取ります。計算の前に、費用を比べる期間、費用に含める項目、確率の合計が両案で同じ前提になっているか確かめます。

### 例題　平均費用を小さくする案と、欠品を許さない場合の案

学習用に、翌週の需要が通常になる確率を70％、増える確率を30％とします。下図の費用は一週間の発注と、この比較に含める欠品対応にかかる合計です。通常便で需要が増えると一時的に3個不足します。速い便では、調べている二つの状況のどちらでも間に合います。

<figure id="ip-inventory-decisions-tree">
<svg viewBox="0 0 340 238" width="340" height="238" style="max-width:100%;height:auto" role="img" aria-labelledby="ip-inventory-decisions-tree-title ip-inventory-decisions-tree-desc">
<title id="ip-inventory-decisions-tree-title">発注案と需要の枝分かれ</title>
<desc id="ip-inventory-decisions-tree-desc">通常便は通常需要なら2400円で不足なし、増加なら5400円で3個不足。速い便はどちらも3400円で不足なし。需要が通常となる確率は七割、増加は三割。</desc>
<path d="M54 119H67V62H82M67 119V177H82M130 62H145V35H159M145 62V88H159M130 177H145V149H159M145 177V202H159" fill="none" stroke="currentColor" stroke-width="2"/>
<g fill="currentColor" font-family="sans-serif" font-size="13">
<text x="7" y="123">便を選ぶ</text><text x="83" y="66">通常便</text><text x="83" y="181">速い便</text>
<text x="163" y="25">通常70％</text><text x="163" y="43">2,400円・不足なし</text>
<text x="163" y="79">増加30％</text><text x="163" y="97">5,400円・3個不足</text>
<text x="163" y="140">通常70％</text><text x="163" y="158">3,400円・不足なし</text>
<text x="163" y="193">増加30％</text><text x="163" y="211">3,400円・不足なし</text>
</g>
</svg>
<figcaption>左には選べる便、右には選んだ後の需要と結果を置く。右の結果から左へ計算を戻すと、案ごとの費用になる。</figcaption>
</figure>

通常便の期待費用は 2,400 × 0.70 ＋ 5,400 × 0.30 ＝ 1,680 ＋ 1,620 ＝ 3,300円。速い便はどちらでも3,400円なので、期待費用も3,400円です。平均的な費用だけを小さくするなら通常便が候補になります。

「図にあるどの状況でも欠品させない」という条件が加わると、通常便はその条件を満たしません。費用を計算することと、そもそも選べる案かを判定することを分け、条件を満たす速い便を選びます。また、欠品を選定条件にしなくても、需要増加の確率を40％に上げて比べると、通常便は 2,400 × 0.60 ＋ 5,400 × 0.40 ＝ 3,600円。平均費用の比較でも速い便が有利に変わります。このように判断が変わりやすい場合は、予測の割合と、実際に対応が必要になる数量を合わせて記録しておくと、次の見直しに役立ちます。

<section class="guided-lesson" id="ip-inventory-decisions-guided" aria-labelledby="guided-ip-inventory-decisions-title">
<h3 id="guided-ip-inventory-decisions-title">途中で確認：需要が変わると通常便はいくらになるか</h3>
<p id="ip-inventory-decisions-guided-prompt">図の費用はそのままに、通常と需要増加の確率をいずれも50％と見直します。通常便の期待費用は何円になるでしょうか。数字を入力してください。</p>
<form data-guided-practice data-expected="3900" data-guided-hint="通常の2,400円と需要増加の5,400円を、それぞれ0.5倍して足します。" aria-labelledby="guided-ip-inventory-decisions-title" aria-describedby="ip-inventory-decisions-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="ip-inventory-decisions-guided-input">答え（円）</label> <input id="ip-inventory-decisions-guided-input" name="answer" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>2,400×0.5＋5,400×0.5＝1,200＋2,700＝3,900円です。速い便は3,400円なので、平均の費用で比べても速い便が500円低くなります。</p>
</details>
</section>

<span id="ip-inventory-decisions-source-reasoning"></span>

## 予定どおりの入荷と、遅れた入荷を日ごとに追う

発注残を含めた数量が十分でも、使いたい日より後に届くなら欠品の可能性があります。この例では、初めに自由に使える材料が18個あり、毎日4個使います。追加の12個は5営業日目の始業時に到着予定です。使えなかった数量は未対応として記録し、入荷後に渡します。

<figure id="ip-inventory-decisions-source-table">
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-inventory-decisions-source-caption">
<table>
<caption id="ip-inventory-decisions-source-caption">予定どおりの入荷と、遅れた入荷を日ごとに追う</caption>
<thead><tr><th scope="col">時点</th><th scope="col">通常どおり到着</th><th scope="col">一営業日遅れて到着</th></tr></thead>
<tbody>
<tr><th scope="row">4営業日目の終業時</th><td>18−16＝2個残る</td><td>同じく2個残る</td></tr>
<tr><th scope="row">5営業日目の使用前</th><td>2＋12＝14個使える</td><td>2個だけ使える</td></tr>
<tr><th scope="row">5営業日目の終業時</th><td>10個残る</td><td>2個を渡せず未対応にする</td></tr>
<tr><th scope="row">6営業日目の始業時</th><td>10個を引き継ぐ</td><td>12個から未対応の2個を渡し、10個残る</td></tr>
</tbody>
</table>
</div>
<figcaption>元の記録と判断の根拠を、同じ行で照合します。</figcaption>
</figure>

6日目の朝には、どちらも手元に10個あります。それでも、遅れた場合は5日目に2個を渡せていません。月末残高だけで運用を評価すると、この一時的な欠品を見落とします。顧客への納期を守ることが目的なら、入荷と消費の順番を追う必要があります。

発注数量を増やす案を比べるときも、増えた品物が届く日を確かめます。6日目に追加で届く数量を増やしても、5日目に使う2個は埋められません。入荷日を早める、初めの在庫を増やす、使用日を調整するといった案は、時点の不足に対する選択肢です。

<span id="ip-inventory-decisions-source-practice"></span>

### 別の条件で判断する

入荷は6日目の朝のまま、初めの自由に使える在庫を22個へ増やすと、5日目に欠品は起きるでしょうか。

<details>
<summary>考え方と答えを確かめる</summary>
<p>5日間の必要数は4×5＝20個なので、5日目の終わりに2個残り、欠品は起きません。初めの在庫と、入荷までの必要数を同じ期間で比べます。</p>
</details>

## 自分で解く　新しい発注表を読み、先に満たす条件を決める

<span id="ip-inventory-decisions-independent-stockout"></span>

### 入荷が一日遅れた場合を判定する

店に替えのラベルが24巻、うち4巻は引当済みです。8巻を発注済みで、4営業日目の始業時に受け取る予定。新しい仕事では1営業日当たり6巻使います。ほかの入荷はありません。予定どおりに届いたときと、5営業日目の始業時に遅れたときで、欠品するかをそれぞれ答えてください。在庫ポジションが何巻かを求めてから、品物が届くまでの日ごとの数量を考えます。

<details><summary>解答と考え方を読む</summary><p>在庫ポジションは24−4＋8＝28巻です。予定どおりなら、届く前に必要なのは3日分の18巻で、すぐに使える20巻で足ります。1日遅れると4日分の24巻に対し20巻しかないので、4営業日目に4巻の不足が出ます。発注残8巻を入荷日より前の数量に足してはいけません。</p></details>


<span id="ip-inventory-decisions-independent-periodic"></span>

### 発注周期を変え、今日の数量を決める

棚の備品は1日6個使います。発注を見直す間隔は5営業日、調達期間は2営業日、安全在庫は4個です。今日の資料から、引当に使う分を除いた手元と、必要な日までに届く発注残を合わせて34個確保できると分かりました。通常の調達期間なら今日何個発注するかを求めます。次に、今日と次回の発注の調達期間がいずれも3営業日に伸びるとき、同じ34個が必要な日までに使えるという見通しのもとで計算し直してください。

<details><summary>解答と考え方を読む</summary><p>通常は、次回分の入荷までに5＋2＝7営業日あります。確保する目標は6×7＋4＝46個で、46−34＝12個を発注します。調達期間が延びると目標は6×(5＋3)＋4＝52個。発注は18個です。二つの計算では、見直しのたび間隔を足し、延びた1日で新たに使う6個を反映しています。</p></details>

<span id="ip-inventory-decisions-independent-cost"></span>

### 二つの発注案を費用と制約から比べる

別の倉庫では、通常需要が75％、需要増加が25％と見込まれます。通常便の費用はそれぞれ1,800円と6,800円で、需要増加時は2個不足します。速い便の費用はそれぞれ3,800円と4,400円で、どちらの需要でも不足はありません。一週間の期待費用を小さくする案と、どちらの需要でも欠品を許さない運用で選べる案を求めてください。

<details><summary>解答と考え方を読む</summary><p>通常便は1,800×0.75＋6,800×0.25＝3,050円。速い便は3,800×0.75＋4,400×0.25＝3,950円です。費用だけなら通常便を選びます。欠品を許さない運用では、需要が増える場合も不足しない速い便だけが候補です。通常便の期待費用が低いことは、欠品の条件を満たす根拠にはなりません。</p></details>

<span id="ip-inventory-decisions-material-schedule"></span>

### 部品が複数あるときは、それぞれの到着期限から逆算する

必要な部品が一つでも足りないと、その週に予定した生産を終えられません。そこで、完成品を何台作るかを部品ごとの必要数へ直し、使う週までの合計を部品別に求めます。

完成品1台につき部品Aが2個、Bが3個必要です。1〜5週目に作る台数は順に0、4、7、6、5台とし、追加の納品はまだありません。最初にAが32個、Bが38個あります。各週の作業開始前に、その週の部品をまとめて取り出す条件です。

<figure id="ip-inventory-decisions-materials-figure"><div class="table-scroll" tabindex="0" role="region" aria-labelledby="ip-inventory-decisions-materials-caption"><table><thead><tr><th scope="col">週</th><th scope="col">完成品の台数</th><th scope="col">Aの累計必要数</th><th scope="col">Bの累計必要数</th></tr></thead><tbody><tr><th scope="row">1週</th><td>0</td><td>0</td><td>0</td></tr><tr><th scope="row">2週</th><td>4</td><td>8</td><td>12</td></tr><tr><th scope="row">3週</th><td>7</td><td>22</td><td>33</td></tr><tr><th scope="row">4週</th><td>6</td><td>34</td><td>51</td></tr><tr><th scope="row">5週</th><td>5</td><td>44</td><td>66</td></tr></tbody></table></div><figcaption id="ip-inventory-decisions-materials-caption">各週までに使う個数を合計して、初めて手元の個数を超える週を探します。</figcaption></figure>

4週目にはAは34個、Bは51個必要なので、どちらも初めて不足します。Aの調達期間が1週、Bが2週で、いずれも週の初めに発注・入荷する条件なら、4週目初めに揃えるため、それぞれ3週目初め、2週目初めまでに発注します。二つの部品で不足する週が同じでも、間に合わせる発注週は異なります。

もしBの最初の在庫が30個なら、Bは3週目に不足します。調達に2週かかるので、発注は1週目初めまでです。Aは変わらず3週目初めまでに発注します。工程を確認するときは、在庫数と調達期間の両方を部品別に見る必要があります。

## 要点をつなぎ直す

発注問題では、最初に何を判断するのかを読み取ります。品物が足りる日を知りたいなら日ごとの入荷と使用を並べ、注文の重複を避けたいなら入荷予定も数量に含めます。発注方式を選ぶときは、固定されるのが一度に頼む量か、発注を見直す時点かを見分けます。需要を複数に分ける問題では、案ごとの期待費用を求め、管理上の制約を満たす案の範囲で比較してください。

## 公式資料

- [IPA ITパスポート試験シラバス Ver.6.5「2. 業務分析・データ利活用（4）意思決定」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf#page=11)
- [IPA 令和6年度公開問題 問24](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2024r06_ip_qs.pdf)・[令和5年度公開問題 問24](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2023r05_ip_qs.pdf)

2026年11月16日に参照。本文の事例・数値・図表・設問は学習用に作成したものです。
