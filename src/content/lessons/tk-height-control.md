---
{
  "stableId": "tk-height-control",
  "qualification": "takken",
  "title": "外壁後退・高さ・斜線・日影の制限を図で読む",
  "description": "絶対高さ10m・12m、外壁後退、道路斜線の後退緩和、北側斜線と日影を基礎から学習。距離と勾配を段階別に計算し、複数の上限を比較します。",
  "order": 38,
  "minutes": 115,
  "sample": false,
  "archived": false,
  "updated": "2026-11-21",
  "unit": 4,
  "syllabus": [
    3
  ],
  "scopeLabel": "2026年度・2026年4月1日施行法令を参照／独自教材",
  "subject": "3",
  "objectives": [
    "絶対高さと外壁後退の対象地域・指定値を判断する",
    "道路・北側の斜線の距離と勾配を用いて上限を比較する",
    "隣地斜線と日影規制の対象・時点・区域を区別する"
  ],
  "prerequisite": "「建ぺい率・容積率・高さと面積計算」で、敷地と建物の面積を区別し、「建築確認・道路・用途と防火」で道路境界を学んでから進みます。",
  "glossary": [
    {
      "term": "斜線制限",
      "definition": "道路等の境界からの距離に応じて建物各部分の高さを制限する仕組み"
    },
    {
      "term": "真北方向",
      "definition": "磁石の北等とは区別して用いる地理上の北の方向"
    },
    {
      "term": "真太陽時",
      "definition": "太陽の実際の動きに基づいて表す時刻"
    }
  ],
  "keywords": [
    "斜線制限",
    "真北方向",
    "真太陽時"
  ],
  "inlineGlossary": [
    {
      "id": "tk-f755a81d11",
      "term": "真北方向"
    },
    {
      "id": "tk-e5d19b706b",
      "term": "真太陽時"
    }
  ]
}
---

## 面積の上限を満たしても、建物の形は別に制限されます

高さの制限は、周囲の採光・通風等の環境を守るため、建物をどの高さまで立ち上げられるかを定めます。建ぺい率は敷地を覆う面積、容積率は床の合計を制限しますが、同じ床面積でも、低く広げる建物と高く積む建物では周囲への影響が異なります。面積と形を分けて点検する必要があるのは、そのためです。

この章では、絶対高さ、道路・隣地・北側の斜線、日影を順に学びます。絶対高さは地域に決められた高さの上限、斜線は境界等からの距離と各部分の高さとの関係、日影は周囲の一定の範囲へ生じる影の時間を扱います。複数の制限が同じ部分へかかる場合には、それぞれを満たす必要があります。

計算例の水平距離は、地面の斜面に沿った長さではありません。平面図上で水平に測る距離であり、北側斜線では特に<a class="lesson-term" data-lesson-term href="#lesson-term-tk-f755a81d11">真北方向</a>という向きが指定されます。距離の起点と向きを、式へ入れる前に図に書きます。

<span id="tk-height-control-absolute"></span>

## 絶対高さと外壁の後退は、都市計画の指定を確認します

第一種低層住居専用地域、第二種低層住居専用地域、田園住居地域では、原則として都市計画で定められた10m又は12mの高さの限度を超えられません。第一種・第二種住居地域や、中高層住居専用地域まで、名前に住宅があるという理由で同じ限度を広げないことが必要です。

法定の空地等を有する10m区域の建物に対する12mの扱いや、特定行政庁の許可を要する例外等もあります。空地が見えることや再生可能エネルギー設備を付けることだけで、全ての建物の限度が自動的に変わる制度ではありません。例外を問う問題では、認定・許可と、周囲の住環境等の条件を確認します。

同じ三つの地域では、都市計画に外壁の後退距離の限度を定めることができます。限度は1m又は1.5mで、建物の外壁又はこれに代わる柱の面から敷地境界線までの距離を測ります。全ての低層住居専用地域で常に1.5mと決まるわけではなく、指定された値と法定の例外を確認します。道路の中心からの後退を扱う2項道路のセットバックとは、起点も目的も異なります。

<figure id="tk-height-control-measurement" data-tk-visual-type="annotated-table">
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-height-control-measurement-caption">
<table>
<caption id="tk-height-control-measurement-caption">同じ「後退・高さ」でも、測る対象が違う</caption>
<thead><tr><th scope="col">制度</th><th scope="col">測るもの</th><th scope="col">最初に確定する条件</th></tr></thead>
<tbody>
<tr><th scope="row">絶対高さ</th><td>法定の建物の高さ</td><td>低層二地域・田園住居、指定10mか12mか</td></tr>
<tr><th scope="row">外壁の後退</th><td>外壁等の面から敷地境界線まで</td><td>指定の有無、1mか1.5mか</td></tr>
<tr><th scope="row">道路斜線</th><td>反対側道路境界等から各部分までの水平距離</td><td>道路と適用距離、勾配、後退緩和</td></tr>
<tr><th scope="row">北側斜線</th><td>境界等から各部分までの真北方向水平距離</td><td>地域、基準高さ、日影との適用関係</td></tr>
</tbody>
</table>
</div>
<figcaption>表の結論と、その結論を変える条件を対応させて確認してください。</figcaption>
</figure>

<span id="tk-height-control-road"></span>

## 道路斜線は、道路の反対側からの距離を使います

道路斜線は、前面道路の反対側の境界線からの水平距離へ、法定の勾配を掛けて、建物の各部分の高さを制限する仕組みです。地域や容積率等によって適用する距離の範囲があり、勾配も地域等により異なります。単に敷地が道路に接している線から測る式とは違います。

勾配1.25は、水平に1m離れたとき、高さの上限が1.25m増える関係を表します。ここで1.25は百分率の125％と同じ倍率ですが、容積率のように床面積を求める数字ではありません。与えられた水平距離に応じた高さを求めます。試験では、道路幅員や後退の図へ、どの距離を足したかを書き入れてください。

建物が前面道路の境界線から後退する場合には、法定の後退距離と同じ距離だけ、反対側の道路境界線を外へ移した線から測るという緩和があります。実際に建物が道路から離れた分に加え、反対側にも同じ分だけ線を移すため、最前部の基本例では後退距離が二回現れます。ただし、どの建物部分から最小距離を測るか、政令で除く部分、他の道路等の緩和の条件は法定の規定に従います。

### 基本例　勾配を距離へ掛ける

道路幅員4m、道路斜線の勾配1.25が適用される範囲内で、後退緩和等を考えない条件とします。建物のある部分が道路側敷地境界から2m奥なら、反対側道路境界からの距離は4＋2＝6mです。この部分の道路斜線による上限は6×1.25＝7.5mとなります。2×1.25だけを計算すると、道路の幅4mを落としています。

### 条件変更　建物を2m後退させる

同じ道路で、建物全体の法定の後退距離が2mであり、後退緩和を適用するとします。最前部について、実際の反対側道路境界から4＋2＝6m、さらに反対側へ線を2m移すため、算定する距離は8mです。8×1.25＝10mという上限になります。最初の例と違い、今回は後退緩和を使うという条件が加わっています。

<p>道路斜線の後退緩和では、建物が道路から離れた2mに加え、反対側へ移す2mも算定距離へ入ります。図で実際の道路幅4mと二つの2mを別々に追うと、合計8mになる理由が分かります。</p>
<figure id="tk-height-control-road-trace" class="tk-visual" data-tk-visual-type="spatial"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 325" width="480" height="487.5" role="img" aria-label="建物の後退2メートルを反対側にも加え、道路幅4メートルと合わせて8メートルを測る断面図" style="max-width:100%;height:auto;color:var(--ink)"><rect x="60" y="230" width="80" height="20" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><rect x="140" y="230" width="160" height="20" fill="var(--mint)" stroke="currentColor" stroke-width="1"/><rect x="180" y="30" width="80" height="200" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><line x1="180" y1="80" x2="260" y2="80" stroke="currentColor" stroke-width="1.2"/><line x1="180" y1="130" x2="260" y2="130" stroke="currentColor" stroke-width="1.2"/><line x1="180" y1="180" x2="260" y2="180" stroke="currentColor" stroke-width="1.2"/><rect x="194" y="45" width="17" height="22" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><rect x="194" y="95" width="17" height="22" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><rect x="194" y="145" width="17" height="22" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><rect x="194" y="195" width="17" height="22" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><rect x="228" y="45" width="17" height="22" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><rect x="228" y="95" width="17" height="22" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><rect x="228" y="145" width="17" height="22" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><rect x="228" y="195" width="17" height="22" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><line x1="20" y1="230" x2="200" y2="5" stroke="var(--teal)" stroke-width="1.2"/><line x1="20" y1="30" x2="20" y2="230" stroke="var(--teal)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="60" y1="150" x2="60" y2="230" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="140" y1="150" x2="140" y2="230" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4"/><text x="85" y="30" fill="currentColor" font-size="16" text-anchor="middle">勾配1.25</text><text x="277" y="80" fill="currentColor" font-size="15" text-anchor="middle">10m</text><text x="105" y="223" fill="currentColor" font-size="15" text-anchor="middle">道路</text><line x1="20" y1="271" x2="60" y2="271" stroke="currentColor" stroke-width="1.2"/><line x1="16" y1="267" x2="24" y2="275" stroke="currentColor" stroke-width="1.2"/><line x1="56" y1="267" x2="64" y2="275" stroke="currentColor" stroke-width="1.2"/><text x="40.0" y="264.0" fill="currentColor" font-size="16" text-anchor="middle">2m</text><line x1="60" y1="271" x2="140" y2="271" stroke="currentColor" stroke-width="1.2"/><line x1="56" y1="267" x2="64" y2="275" stroke="currentColor" stroke-width="1.2"/><line x1="136" y1="267" x2="144" y2="275" stroke="currentColor" stroke-width="1.2"/><text x="100.0" y="264.0" fill="currentColor" font-size="16" text-anchor="middle">4m</text><line x1="140" y1="271" x2="180" y2="271" stroke="currentColor" stroke-width="1.2"/><line x1="136" y1="267" x2="144" y2="275" stroke="currentColor" stroke-width="1.2"/><line x1="176" y1="267" x2="184" y2="275" stroke="currentColor" stroke-width="1.2"/><text x="160.0" y="264.0" fill="currentColor" font-size="16" text-anchor="middle">2m</text><text x="160" y="307" fill="currentColor" font-size="16" text-anchor="middle">算定距離 2＋4＋2＝8m</text></svg><figcaption>実線の建物最前部から、移した反対側の線までを測ります。横・縦とも1mを20単位とした模式断面で、最前部の道路斜線上限は8×1.25＝10mです。建物の他の部分や他の制限は別に確認します。</figcaption></figure>

<span id="tk-height-control-north"></span>

## 北側斜線は、真北方向と基準高さを使います

北側斜線は、隣地等の北側の採光等に配慮するための制限です。第一種・第二種低層住居専用地域と田園住居地域では、基本となる式は、真北方向の水平距離×1.25＋5mです。第一種・第二種中高層住居専用地域では、法定の適用関係を確認した上で、基準高さ10mを使う型があります。

中高層住居専用地域には、日影規制の条例指定による北側斜線の適用除外等の関係があります。北側斜線と日影規制を常に同じ場所へ二重に計算すると決めず、地域と指定を読む必要があります。低層二地域・田園住居地域の扱いと、中高層の扱いを分けて整理します。

### 二つの高さの上限を比較する

絶対高さ10mの第一種低層住居専用地域で、北側斜線の基本式を適用し、緩和等はないとします。ある部分から隣地境界線までの真北方向の水平距離が2mなら、北側斜線の上限は2×1.25＋5＝7.5mです。絶対高さ10mより厳しいため、この二つの制限だけで見ると、その部分を8mへ立ち上げる計画は北側斜線に適合しません。

水平距離を4mへ変えると、4×1.25＋5＝10mです。さらに6mへ離すと、6×1.25＋5＝12.5mになります。ただし、絶対高さ10mの条件が残るので、この二つだけで見ても12.5mまで自由に建てられるわけではありません。距離を変えると斜線側は緩くなりますが、別の上限が先に効くようになることがあります。

<figure id="tk-height-control-binding-limit" data-tk-visual-type="annotated-table">
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-height-control-binding-limit-caption">
<table>
<caption id="tk-height-control-binding-limit-caption">絶対高さ10mと、北側斜線のどちらが先に上限となるか</caption>
<thead><tr><th scope="col">真北方向の水平距離</th><th scope="col">北側斜線の計算</th><th scope="col">この二制限による上限</th></tr></thead>
<tbody>
<tr><th scope="row">2m</th><td>2×1.25＋5＝7.5m</td><td>7.5m、斜線側が厳しい</td></tr>
<tr><th scope="row">4m</th><td>4×1.25＋5＝10m</td><td>10m、両方が一致</td></tr>
<tr><th scope="row">6m</th><td>6×1.25＋5＝12.5m</td><td>10m、絶対高さ側が厳しい</td></tr>
</tbody>
</table>
</div>
<figcaption>表の結論と、その結論を変える条件を対応させて確認してください。</figcaption>
</figure>

## 隣地斜線は、北側だけを対象にする制度とは異なります

隣地斜線は、一定の地域等で、隣地境界線からの水平距離と基準となる高さを使って各部分の高さを制限します。住居系の対象では20mと勾配1.25、商業・工業系の対象等では31mと勾配2.5という基本の型を確認します。第一種・第二種低層住居専用地域や田園住居地域に、同じ隣地斜線を一律に追加する整理ではありません。

高い部分の後退に対応した法定の距離の加算等があるため、単に敷地境界からの最短距離一つだけで計算を終えないようにします。例えば、法定の距離の加算等を反映した算定用水平距離が8m、基準高さ20m、勾配1.25と資料に与えられていれば、上限は20＋8×1.25＝30mです。どの段階の距離が与えられているかを明示してから式を使います。

北側斜線では真北という向きが指定され、隣地斜線では法定の隣地との関係を調べます。同じ数字を使う場面があっても、対象地域、起点、方向、基準高さをまとめて覚えないことが必要です。

<span id="tk-height-control-shadow"></span>

<section id="tk-height-control-visual-lab" class="tk-visual-lab" data-tk-lab data-tk-lab-family="graph" aria-labelledby="tk-height-control-lab-title"><h3 id="tk-height-control-lab-title">北側からの距離を変えて、先に当たる上限を見る</h3><p>絶対高さ10mの第一種低層住居専用地域で、北側斜線は真北方向の水平距離×1.25＋5mです。ここでは二つの上限だけを比べ、他の規定や緩和はないものとします。距離を広げれば常に同じ割合で高さを増やせるか、図で確かめます。</p><fieldset data-tk-lab-controls hidden><legend>真北方向の水平距離</legend><label for="tk-height-control-lab-choice">真北方向の水平距離</label><input id="tk-height-control-lab-choice" name="tk-height-control-lab-choice" type="range" min="0" max="2" step="1" value="0" aria-valuetext="2m" data-tk-lab-choice><output data-tk-lab-value for="tk-height-control-lab-choice">2m</output></fieldset><div data-tk-lab-state="0" data-tk-lab-label="2m" data-tk-lab-summary="北側斜線7.5mの方が、絶対高さ10mより低い上限です。"><figure id="tk-height-control-lab-case-0" class="tk-visual" data-tk-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300" width="480" height="450" role="img" aria-label="北側斜線と絶対高さを同じ断面で比較する" style="max-width:100%;height:auto;color:var(--ink)"><rect x="45" y="210" width="235" height="16" fill="var(--mint)" stroke="currentColor" stroke-width="1"/><line x1="45" y1="210" x2="45" y2="47" stroke="currentColor" stroke-width="1.2"/><line x1="45" y1="160" x2="290" y2="72.5" stroke="var(--teal)" stroke-width="1.2"/><line x1="30" y1="110" x2="297" y2="110" stroke="var(--amber)" stroke-width="1.2" stroke-dasharray="6 4"/><rect x="115" y="135.0" width="25" height="75.0" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><line x1="115" y1="135.0" x2="115" y2="210" stroke="var(--teal)" stroke-width="1.2" stroke-dasharray="3 3"/><text x="38" y="36" fill="currentColor" font-size="17" text-anchor="middle">北</text><text x="205" y="100" fill="currentColor" font-size="14" text-anchor="middle">絶対高さ10m</text><text x="162" y="43" fill="currentColor" font-size="16" text-anchor="middle">北側斜線</text><line x1="45" y1="242" x2="115" y2="242" stroke="currentColor" stroke-width="1.2"/><line x1="41" y1="238" x2="49" y2="246" stroke="currentColor" stroke-width="1.2"/><line x1="111" y1="238" x2="119" y2="246" stroke="currentColor" stroke-width="1.2"/><text x="80.0" y="235.0" fill="currentColor" font-size="16" text-anchor="middle">真北方向 2m</text><text x="160" y="280" fill="currentColor" font-size="15" text-anchor="middle">斜線 7.5m → 両制限の上限 7.5m</text></svg><figcaption>北側斜線7.5mの方が、絶対高さ10mより低い上限です。</figcaption></figure><p>2×1.25＋5＝7.5mです。この距離では北側斜線が先に効き、二つの制限を同時に満たすには7.5m以下にします。図の青い柱状部分は、高さを調べる一点の上限を示したもので、建物全体の許容形を確定したものではありません。</p></div><div data-tk-lab-state="1" data-tk-lab-label="4m" data-tk-lab-summary="北側斜線も絶対高さも10mとなります。" hidden><figure id="tk-height-control-lab-case-1" class="tk-visual" data-tk-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300" width="480" height="450" role="img" aria-label="北側斜線と絶対高さを同じ断面で比較する" style="max-width:100%;height:auto;color:var(--ink)"><rect x="45" y="210" width="235" height="16" fill="var(--mint)" stroke="currentColor" stroke-width="1"/><line x1="45" y1="210" x2="45" y2="47" stroke="currentColor" stroke-width="1.2"/><line x1="45" y1="160" x2="290" y2="72.5" stroke="var(--teal)" stroke-width="1.2"/><line x1="30" y1="110" x2="297" y2="110" stroke="var(--amber)" stroke-width="1.2" stroke-dasharray="6 4"/><rect x="185" y="110" width="25" height="100" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><line x1="185" y1="110" x2="185" y2="210" stroke="var(--teal)" stroke-width="1.2" stroke-dasharray="3 3"/><text x="38" y="36" fill="currentColor" font-size="17" text-anchor="middle">北</text><text x="205" y="100" fill="currentColor" font-size="14" text-anchor="middle">絶対高さ10m</text><text x="162" y="43" fill="currentColor" font-size="16" text-anchor="middle">北側斜線</text><line x1="45" y1="242" x2="185" y2="242" stroke="currentColor" stroke-width="1.2"/><line x1="41" y1="238" x2="49" y2="246" stroke="currentColor" stroke-width="1.2"/><line x1="181" y1="238" x2="189" y2="246" stroke="currentColor" stroke-width="1.2"/><text x="115.0" y="235.0" fill="currentColor" font-size="16" text-anchor="middle">真北方向 4m</text><text x="160" y="280" fill="currentColor" font-size="15" text-anchor="middle">斜線 10m → 両制限の上限 10m</text></svg><figcaption>北側斜線も絶対高さも10mとなります。</figcaption></figure><p>4×1.25＋5＝10mです。この位置では二つの上限が一致します。一致したからどちらかの規定がなくなるわけではなく、同じ点についてそれぞれの条件を満たしていると理解します。</p></div><div data-tk-lab-state="2" data-tk-lab-label="6m" data-tk-lab-summary="北側斜線は12.5mですが、絶対高さ10mが残ります。" hidden><figure id="tk-height-control-lab-case-2" class="tk-visual" data-tk-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300" width="480" height="450" role="img" aria-label="北側斜線と絶対高さを同じ断面で比較する" style="max-width:100%;height:auto;color:var(--ink)"><rect x="45" y="210" width="235" height="16" fill="var(--mint)" stroke="currentColor" stroke-width="1"/><line x1="45" y1="210" x2="45" y2="47" stroke="currentColor" stroke-width="1.2"/><line x1="45" y1="160" x2="290" y2="72.5" stroke="var(--teal)" stroke-width="1.2"/><line x1="30" y1="110" x2="297" y2="110" stroke="var(--amber)" stroke-width="1.2" stroke-dasharray="6 4"/><rect x="255" y="110" width="25" height="100" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><line x1="255" y1="110" x2="255" y2="210" stroke="var(--teal)" stroke-width="1.2" stroke-dasharray="3 3"/><text x="38" y="36" fill="currentColor" font-size="17" text-anchor="middle">北</text><text x="205" y="100" fill="currentColor" font-size="14" text-anchor="middle">絶対高さ10m</text><text x="162" y="43" fill="currentColor" font-size="16" text-anchor="middle">北側斜線</text><line x1="45" y1="242" x2="255" y2="242" stroke="currentColor" stroke-width="1.2"/><line x1="41" y1="238" x2="49" y2="246" stroke="currentColor" stroke-width="1.2"/><line x1="251" y1="238" x2="259" y2="246" stroke="currentColor" stroke-width="1.2"/><text x="150.0" y="235.0" fill="currentColor" font-size="16" text-anchor="middle">真北方向 6m</text><text x="160" y="280" fill="currentColor" font-size="15" text-anchor="middle">斜線 12.5m → 両制限の上限 10m</text></svg><figcaption>北側斜線は12.5mですが、絶対高さ10mが残ります。</figcaption></figure><p>6×1.25＋5＝12.5mです。しかし、絶対高さの10mという別の上限を超えてよいとはいえません。この二つだけで見る場合の上限は10mです。北側へ距離を取ることで斜線は上がっても、もう一つの制限まで消えるわけではありません。</p></div><p data-tk-lab-status role="status" aria-live="polite"></p><details class="tk-lab-static"><summary>各条件の図と解説をまとめて読む</summary><ol><li><strong>2m</strong>。2×1.25＋5＝7.5mです。この距離では北側斜線が先に効き、二つの制限を同時に満たすには7.5m以下にします。図の青い柱状部分は、高さを調べる一点の上限を示したもので、建物全体の許容形を確定したものではありません。</li><li><strong>4m</strong>。4×1.25＋5＝10mです。この位置では二つの上限が一致します。一致したからどちらかの規定がなくなるわけではなく、同じ点についてそれぞれの条件を満たしていると理解します。</li><li><strong>6m</strong>。6×1.25＋5＝12.5mです。しかし、絶対高さの10mという別の上限を超えてよいとはいえません。この二つだけで見る場合の上限は10mです。北側へ距離を取ることで斜線は上がっても、もう一つの制限まで消えるわけではありません。</li></ol></details><p class="tk-lab-note">条件を変える図解は理解のための練習です。ここでの操作は学習記録の得点には含めません。</p></section>

## 日影規制は、冬至の影が続く時間を確認します

日影規制は、条例で指定する対象区域の一定の建物について、敷地外の一定の水平面へ生じる影の時間を制限する制度です。冬至日の<a class="lesson-term" data-lesson-term href="#lesson-term-tk-e5d19b706b">真太陽時</a>で、原則として午前8時から午後4時まで、北海道では午前9時から午後3時までを考えます。時計の針を見て現場で一度影を測ればよいという単純な規定ではありません。

測定する水平面の高さ、対象建物、敷地境界からの距離ごとの許容時間は、法の別表と条例の指定により選びます。全ての地域で「影は2時間まで」など一つの値とすることはできません。設問に指定された区域と時間の条件を、そのまま図のどこへ適用するかを確かめます。

対象区域の外にある高さ10mを超える建物でも、冬至に対象区域内へ影を生じさせる場合には、対象区域内の建物とみなして日影規制を適用する関係があります。建物の所在地が対象区域外という一点だけで、影を受ける側の条件を落とさないことが大切です。同じ敷地内に二つの建物がある場合も、一つの建物とみなす規定を確認します。

<section class="guided-lesson" id="guided-tk-height-control" aria-labelledby="guided-tk-height-control-title">
<h3 id="guided-tk-height-control-title">北側斜線の高さを求める</h3>
<p id="guided-tk-height-control-prompt">第一種低層住居専用地域で、基本式は真北方向水平距離×1.25＋5mです。距離4m、他の緩和等なしの場合、この北側斜線の上限は何mですか。</p>
<form data-guided-practice data-expected="10" data-guided-hint="4mに1.25を掛けた後、基準高さ5mを加えます。" aria-labelledby="guided-tk-height-control-title" aria-describedby="guided-tk-height-control-prompt" data-lesson-screen-only>
<fieldset hidden><legend>北側斜線の高さを求める</legend><label>北側斜線の上限（m） <input name="answer" inputmode="numeric" autocomplete="off" maxlength="20"></label><button type="submit" class="button secondary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>解答と判断の順序を読む</summary><p data-guided-solution>4×1.25＋5＝5＋5＝10mです。この計算は北側斜線の上限であり、別の絶対高さや道路斜線等もある場合には、それぞれの条件を満たす必要があります。</p></details>
</section>

## 自分で、上限が変わる理由を説明します

絶対高さ10mの低層住居専用地域で、北側斜線の式は距離×1.25＋5mです。ある部分の真北方向距離が6mあります。「斜線の計算結果12.5mまで建てられる」という説明を検討してください。次に、建物が日影の対象区域の外なら、日影規制を一切調べなくてよいかを説明します。

<details><summary>解答と理由</summary><p>北側斜線の計算は6×1.25＋5＝12.5mですが、絶対高さ10mという別の上限が残ります。この二つだけで見る場合も10m以下である必要があります。日影では対象区域外の高さ10m超の建物が冬至に対象区域内へ影を生じさせる場合の規定を確認します。建物の位置だけでなく、影を及ぼす先の区域も読むことが必要です。</p></details>

## 参照した公式資料

[建築基準法54条〜56条の2と別表第三・第四](https://laws.e-gov.go.jp/law/325AC0000000201)、[国土交通省の建築形態規制の解説](https://www.mlit.go.jp/jutakukentiku/house/content/001894190.pdf)を参照。学習の法令基準日は2026年4月1日、確認日は2026年11月21日です。具体的な設計では、道路・隣地の高低差、複数道路、天空率等の法定の適用関係も個別に確認します。
