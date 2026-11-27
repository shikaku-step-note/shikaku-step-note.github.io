---
{
  "stableId": "tk-area-exclusions",
  "qualification": "takken",
  "title": "容積率の算入除外：車庫・地階・共用部分を計算する",
  "description": "車庫の1/5、住宅地階の1/3、共用廊下・昇降路や設備の除外を段階別に計算。実際の面積と上限、複数の対象部分の集計を独自例題で理解します。",
  "order": 39,
  "minutes": 110,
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
    "床面積と容積率へ算入する面積を区別する",
    "車庫・地階等の用途条件と上限を照合する",
    "重複しない複数部分の除外を集計して検算する"
  ],
  "prerequisite": "「建ぺい率・容積率・高さと面積計算」で、延べ面積と容積率の基本計算を学んでから進みます。",
  "glossary": [
    {
      "term": "算入除外",
      "definition": "特定の面積計算で法定の対象部分を数えない扱い"
    },
    {
      "term": "昇降路",
      "definition": "昇降機のかご等を上下に移動させるための空間"
    },
    {
      "term": "防災備蓄倉庫",
      "definition": "専ら防災のための物資を備蓄する倉庫の法定の部分"
    }
  ],
  "keywords": [
    "算入除外",
    "昇降路",
    "防災備蓄倉庫"
  ],
  "inlineGlossary": [
    {
      "id": "tk-2fb919cb9b",
      "term": "防災備蓄倉庫"
    },
    {
      "id": "tk-2547022494",
      "term": "算入除外"
    },
    {
      "id": "tk-f62b7854f5",
      "term": "昇降路"
    }
  ]
}
---

## 床面積と、容積率へ算入する床面積を分けます

建物の床面積は、各階又はその一部を法定の測り方で求める面積です。各階の床面積の合計が延べ面積になります。一方、容積率の制限では、特定の用途の部分等を法定の条件と上限の範囲で算入しない規定があります。床が物理的になくなるのではなく、どの計算の数値に含めるかを調整する仕組みです。

そのため、最初に除外する前の床の合計を資料から確定します。次に各部分の用途、位置、構造等の条件を読み、その部分に使える除外の上限を計算します。最後に、条件を満たす実際の面積と上限を比べ、小さい方を除きます。割合だけを覚えて全体から機械的に引くと、実際には存在しない面積まで除いてしまいます。

「算入しない」という規定には、用途部分の全部を対象とする型と、全体等の一定割合を限度とする型があります。両者を同じ計算として扱わず、何を分母にする上限か、どこから引くのかまでを説明できるようにします。

<span id="tk-area-exclusions-garage"></span>

<p>床面積の算入除外は、建物の床が消える仕組みではありません。次の断面では、床の合計を保ったまま車庫等の用途を色で示し、実際の面積と除外上限を別々に確認します。</p>
<figure id="tk-area-exclusions-visual-concept" class="tk-visual" data-tk-visual-type="cutaway"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 275" width="480" height="412.5" role="img" aria-label="床を用途別に塗り分けた車庫等の算入除外の模式断面" style="max-width:100%;height:auto;color:var(--ink)"><polygon points="40,49 160,16 280,49" fill="var(--blue)" stroke="currentColor" stroke-width="1"/><rect x="48" y="49" width="224" height="150" fill="var(--paper)" stroke="currentColor" stroke-width="1"/><rect x="48" y="169" width="179.2" height="30" fill="var(--mint)" stroke="currentColor" stroke-width="1"/><line x1="48" y1="169" x2="272" y2="169" stroke="currentColor" stroke-width="1.2"/><text x="288" y="190" fill="currentColor" font-size="13" text-anchor="middle">1F</text><line x1="48" y1="139" x2="272" y2="139" stroke="currentColor" stroke-width="1.2"/><text x="288" y="160" fill="currentColor" font-size="13" text-anchor="middle">2F</text><line x1="48" y1="109" x2="272" y2="109" stroke="currentColor" stroke-width="1.2"/><text x="288" y="130" fill="currentColor" font-size="13" text-anchor="middle">3F</text><line x1="48" y1="79" x2="272" y2="79" stroke="currentColor" stroke-width="1.2"/><text x="288" y="100" fill="currentColor" font-size="13" text-anchor="middle">4F</text><line x1="48" y1="49" x2="272" y2="49" stroke="currentColor" stroke-width="1.2"/><text x="288" y="70" fill="currentColor" font-size="13" text-anchor="middle">5F</text><path d="M80 184h44v14h-44z M87 184l5-9h22l5 9" fill="var(--blue)" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><circle cx="89" cy="199" r="5" fill="var(--paper)" stroke="currentColor"/><circle cx="115" cy="199" r="5" fill="var(--paper)" stroke="currentColor"/><text x="160" y="225" fill="currentColor" font-size="16" text-anchor="middle">床合計500㎡ ／ 車庫等80㎡</text><text x="160" y="254" fill="currentColor" font-size="16" text-anchor="middle">除外80㎡ ／ 算入420㎡</text></svg><figcaption>一階ごと100㎡の床が五つある模式断面です。色は用途の配分を示し、階や配置の設計例を示すものではありません。</figcaption></figure>

## 自動車車庫等は、床の合計の5分の1を限度にします

専ら自動車又は自転車の停留・駐車に使う施設の部分には、誘導車路、操車場所、乗降場等も法定の範囲で含まれます。単に建物の中で車を一度止められる空間があるというだけではなく、その用途を確認します。敷地内の建物の各階床面積の合計に5分の1を掛けた面積を上限として、実際の車庫等の部分を除きます。

### 基本例　実際の車庫が上限より小さい

床面積の合計500㎡、そのうち法定の車庫等の部分80㎡、その他の除外等はないとします。上限は500÷5＝100㎡です。実際の80㎡の方が小さいので、除外するのは80㎡、容積率へ算入する面積は500－80＝420㎡です。上限100㎡を必ず引くと、実際に車庫でない20㎡まで除いてしまいます。

### 条件変更　車庫を120㎡へ広げる

床の合計500㎡は維持し、車庫等を120㎡へ変えます。上限100㎡は同じなので、今回は100㎡までを除き、500－100＝400㎡を算入します。車庫に使う120㎡全体が容積率の計算から消えるわけではありません。残り20㎡は算入するという結果まで確かめます。

<figure id="tk-area-exclusions-garage-ledger" data-tk-visual-type="annotated-table">
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-area-exclusions-garage-ledger-caption">
<table>
<caption id="tk-area-exclusions-garage-ledger-caption">同じ全体500㎡で、実際の面積と上限を比較する</caption>
<thead><tr><th scope="col">資料</th><th scope="col">除外上限</th><th scope="col">実際と比べて除く面積</th><th scope="col">算入面積</th></tr></thead>
<tbody>
<tr><th scope="row">車庫80㎡</th><td>500÷5＝100㎡</td><td>min（80、100）＝80㎡</td><td>500－80＝420㎡</td></tr>
<tr><th scope="row">車庫120㎡</th><td>500÷5＝100㎡</td><td>min（120、100）＝100㎡</td><td>500－100＝400㎡</td></tr>
<tr><th scope="row">車庫なし</th><td>500÷5＝100㎡</td><td>実際0㎡なので0㎡</td><td>500㎡のまま</td></tr>
</tbody>
</table>
</div>
<figcaption>表の結論と、その結論を変える条件を対応させて確認してください。</figcaption>
</figure>

<span id="tk-area-exclusions-basement"></span>

### 同じ敷地に建物が二つある場合

車庫等の上限では、同じ敷地内に二つ以上の建物があれば、その各階の床面積合計の和を確認します。A棟200㎡、B棟300㎡、二棟の車庫等の部分合計120㎡で、法定の対象条件を満たす単純例なら、上限は（200＋300）÷5＝100㎡です。車庫がある棟だけの面積を分母に固定せず、規定が指定した敷地内の合計を使います。

<section id="tk-area-exclusions-visual-lab" class="tk-visual-lab" data-tk-lab data-tk-lab-family="graph" aria-labelledby="tk-area-exclusions-lab-title"><h3 id="tk-area-exclusions-lab-title">車庫の床を増やしても、上限を超えた部分は残る</h3><p>床の合計500㎡を固定し、専ら駐車等に使う法定の車庫部分だけを変えます。他の算入除外はなく、車庫等の上限は500÷5＝100㎡です。色の付いた床全部を除けるか、それとも一部が残るかを予測します。</p><fieldset data-tk-lab-controls hidden><legend>法定の車庫等の実際の面積</legend><label for="tk-area-exclusions-lab-choice-a"><input id="tk-area-exclusions-lab-choice-a" type="radio" name="tk-area-exclusions-lab-choice" data-tk-lab-choice value="a" checked> 車庫等80㎡</label><label for="tk-area-exclusions-lab-choice-b"><input id="tk-area-exclusions-lab-choice-b" type="radio" name="tk-area-exclusions-lab-choice" data-tk-lab-choice value="b"> 車庫等120㎡</label><label for="tk-area-exclusions-lab-choice-c"><input id="tk-area-exclusions-lab-choice-c" type="radio" name="tk-area-exclusions-lab-choice" data-tk-lab-choice value="c"> 車庫等なし</label></fieldset><div data-tk-lab-state="a" data-tk-lab-label="車庫等80㎡" data-tk-lab-summary="実際80㎡を除き、容積率へ算入する面積は420㎡です。"><figure id="tk-area-exclusions-lab-case-a" class="tk-visual" data-tk-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 293" width="480" height="439.5" role="img" aria-label="実際・除外・算入を分ける" style="max-width:100%;height:auto;color:var(--ink)"><text x="160" y="26" fill="currentColor" font-size="16" text-anchor="middle">実際・除外・算入を分ける</text><text x="18" y="62" fill="currentColor" font-size="16" text-anchor="start">実際の車庫等</text><text x="300" y="62" fill="currentColor" font-size="16" text-anchor="end">80㎡</text><rect x="22" y="72" width="276" height="21" fill="var(--blue)" stroke="none" stroke-width="1"/><rect x="22" y="72" width="44.16" height="21" fill="var(--teal)" stroke="none" stroke-width="1"/><text x="18" y="125" fill="currentColor" font-size="16" text-anchor="start">除く面積</text><text x="300" y="125" fill="currentColor" font-size="16" text-anchor="end">80㎡</text><rect x="22" y="135" width="276" height="21" fill="var(--blue)" stroke="none" stroke-width="1"/><rect x="22" y="135" width="44.16" height="21" fill="var(--teal)" stroke="none" stroke-width="1"/><text x="18" y="188" fill="currentColor" font-size="16" text-anchor="start">算入する床</text><text x="300" y="188" fill="currentColor" font-size="16" text-anchor="end">420㎡</text><rect x="22" y="198" width="276" height="21" fill="var(--blue)" stroke="none" stroke-width="1"/><rect x="22" y="198" width="231.84" height="21" fill="var(--teal)" stroke="none" stroke-width="1"/><text x="22" y="256" fill="currentColor" font-size="14" text-anchor="start">0</text><text x="298" y="256" fill="currentColor" font-size="14" text-anchor="end">500㎡</text></svg><figcaption>実際80㎡を除き、容積率へ算入する面積は420㎡です。</figcaption></figure><p>上限100㎡に対し、実際の車庫等は80㎡です。小さい方の80㎡だけを除き、500－80＝420㎡を算入します。図の色は床の用途を示すものであり、上限100㎡の車庫が実際に存在するという意味ではありません。</p></div><div data-tk-lab-state="b" data-tk-lab-label="車庫等120㎡" data-tk-lab-summary="120㎡全部ではなく上限100㎡を除き、算入面積は400㎡です。" hidden><figure id="tk-area-exclusions-lab-case-b" class="tk-visual" data-tk-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 293" width="480" height="439.5" role="img" aria-label="実際・除外・算入を分ける" style="max-width:100%;height:auto;color:var(--ink)"><text x="160" y="26" fill="currentColor" font-size="16" text-anchor="middle">実際・除外・算入を分ける</text><text x="18" y="62" fill="currentColor" font-size="16" text-anchor="start">実際の車庫等</text><text x="300" y="62" fill="currentColor" font-size="16" text-anchor="end">120㎡</text><rect x="22" y="72" width="276" height="21" fill="var(--blue)" stroke="none" stroke-width="1"/><rect x="22" y="72" width="66.24" height="21" fill="var(--teal)" stroke="none" stroke-width="1"/><text x="18" y="125" fill="currentColor" font-size="16" text-anchor="start">除く面積</text><text x="300" y="125" fill="currentColor" font-size="16" text-anchor="end">100㎡</text><rect x="22" y="135" width="276" height="21" fill="var(--blue)" stroke="none" stroke-width="1"/><rect x="22" y="135" width="55.2" height="21" fill="var(--teal)" stroke="none" stroke-width="1"/><text x="18" y="188" fill="currentColor" font-size="16" text-anchor="start">算入する床</text><text x="300" y="188" fill="currentColor" font-size="16" text-anchor="end">400㎡</text><rect x="22" y="198" width="276" height="21" fill="var(--blue)" stroke="none" stroke-width="1"/><rect x="22" y="198" width="220.8" height="21" fill="var(--teal)" stroke="none" stroke-width="1"/><text x="22" y="256" fill="currentColor" font-size="14" text-anchor="start">0</text><text x="298" y="256" fill="currentColor" font-size="14" text-anchor="end">500㎡</text></svg><figcaption>120㎡全部ではなく上限100㎡を除き、算入面積は400㎡です。</figcaption></figure><p>車庫等が120㎡へ増えても、全体500㎡から出る上限100㎡は変わりません。除けるのは100㎡までで、車庫として使っている残り20㎡は算入面積に残ります。したがって500－100＝400㎡です。</p></div><div data-tk-lab-state="c" data-tk-lab-label="車庫等なし" data-tk-lab-summary="車庫がないため除く面積は0㎡です。500㎡のまま算入します。" hidden><figure id="tk-area-exclusions-lab-case-c" class="tk-visual" data-tk-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 293" width="480" height="439.5" role="img" aria-label="実際・除外・算入を分ける" style="max-width:100%;height:auto;color:var(--ink)"><text x="160" y="26" fill="currentColor" font-size="16" text-anchor="middle">実際・除外・算入を分ける</text><text x="18" y="62" fill="currentColor" font-size="16" text-anchor="start">実際の車庫等</text><text x="300" y="62" fill="currentColor" font-size="16" text-anchor="end">0㎡</text><rect x="22" y="72" width="276" height="21" fill="var(--blue)" stroke="none" stroke-width="1"/><rect x="22" y="72" width="0.0" height="21" fill="var(--teal)" stroke="none" stroke-width="1"/><text x="18" y="125" fill="currentColor" font-size="16" text-anchor="start">除く面積</text><text x="300" y="125" fill="currentColor" font-size="16" text-anchor="end">0㎡</text><rect x="22" y="135" width="276" height="21" fill="var(--blue)" stroke="none" stroke-width="1"/><rect x="22" y="135" width="0.0" height="21" fill="var(--teal)" stroke="none" stroke-width="1"/><text x="18" y="188" fill="currentColor" font-size="16" text-anchor="start">算入する床</text><text x="300" y="188" fill="currentColor" font-size="16" text-anchor="end">500㎡</text><rect x="22" y="198" width="276" height="21" fill="var(--blue)" stroke="none" stroke-width="1"/><rect x="22" y="198" width="276.0" height="21" fill="var(--teal)" stroke="none" stroke-width="1"/><text x="22" y="256" fill="currentColor" font-size="14" text-anchor="start">0</text><text x="298" y="256" fill="currentColor" font-size="14" text-anchor="end">500㎡</text></svg><figcaption>車庫がないため除く面積は0㎡です。500㎡のまま算入します。</figcaption></figure><p>上限100㎡という数字だけがあっても、対象となる車庫の床がなければ除外しません。実際の面積0㎡と上限100㎡を比較して、除くのは0㎡です。上限を必ず全額引く方法が誤りだと、この条件で確認できます。</p></div><p data-tk-lab-status role="status" aria-live="polite"></p><details class="tk-lab-static"><summary>各条件の図と解説をまとめて読む</summary><ol><li><strong>車庫等80㎡</strong>。上限100㎡に対し、実際の車庫等は80㎡です。小さい方の80㎡だけを除き、500－80＝420㎡を算入します。図の色は床の用途を示すものであり、上限100㎡の車庫が実際に存在するという意味ではありません。</li><li><strong>車庫等120㎡</strong>。車庫等が120㎡へ増えても、全体500㎡から出る上限100㎡は変わりません。除けるのは100㎡までで、車庫として使っている残り20㎡は算入面積に残ります。したがって500－100＝400㎡です。</li><li><strong>車庫等なし</strong>。上限100㎡という数字だけがあっても、対象となる車庫の床がなければ除外しません。実際の面積0㎡と上限100㎡を比較して、除くのは0㎡です。上限を必ず全額引く方法が誤りだと、この条件で確認できます。</li></ol></details><p class="tk-lab-note">条件を変える図解は理解のための練習です。ここでの操作は学習記録の得点には含めません。</p></section>

## 地階の住宅等は、位置と用途と3分の1の上限を確認します

地階は、床が地盤面の下にある階のうち、床面から地盤面までの高さが、その階の天井高さの3分の1以上となるものです。地下に少し埋まって見えることだけではなく、法定の床・地盤・天井の位置で区分します。

住宅等の地階部分については、天井が地盤面からの高さ1m以下にあることなどの法定条件を満たすことなどを確認します。地階にある部分のうち、住宅又は所定の老人ホーム等の用途に使う部分を対象とし、その住宅等の用途に供する部分の床面積の合計の3分の1を限度とする型です。事務所、店舗、駐車場等まで、地下という場所だけを理由にこの住宅等の除外へ入れることはできません。

この上限で分母にする面積は、建物のどの用途の合計かを条文に従って選びます。住宅と店舗が混在する場合に、店舗も含む建物全体の床を無条件に3で割ると、住宅等の上限を過大にするおそれがあります。共同住宅の共用部分等と他の除外が重なる場合には、それぞれの算定規定に従い、重複して同じ床を引かないことも必要です。

### 全て住宅の、条件を固定した例

除外前の床の合計が360㎡で、全て住宅の用途です。そのうち、法定の地階・天井位置等の条件を満たす住宅部分が90㎡、他の除外等はないとします。上限は360÷3＝120㎡です。実際の90㎡が小さいので、算入面積は360－90＝270㎡となります。

条件を変え、地階の住宅部分を150㎡にすると、除ける上限は120㎡のままです。360－120＝240㎡を算入します。地階150㎡全体を除く210㎡という答えは、3分の1の上限を反映していません。天井の位置等が対象条件に当たらない場合には、この除外そのものを使えるかの判断へ戻ります。

## 共用廊下・階段と昇降路は、対象部分を特定します

共同住宅又は所定の老人ホーム等の共用の廊下・階段の用に供する部分については、容積率算定の延べ面積へ算入しない規定があります。一戸建て住宅の家族用の階段を、共同住宅の共用階段と同じ型へ入れることはできません。また、全ての共用施設が一括して廊下・階段の除外になるわけではありません。

昇降機の<a class="lesson-term" data-lesson-term href="#lesson-term-tk-f62b7854f5">昇降路</a>にも、法定の対象に応じた<a class="lesson-term" data-lesson-term href="#lesson-term-tk-2547022494">算入除外</a>があります。かごが上下するための空間と、周囲のロビーや別の施設の床を区別して、どこまでが対象部分かを読みます。住宅の地階の上限や車庫の5分の1を、これらの部分へ無条件に掛ける整理ではありません。

例えば、全体420㎡の共同住宅に、対象となる共用廊下・階段50㎡、対象となる昇降路10㎡があり、両者は重複せず、他の除外はないとします。この二つを除いた算入面積は420－50－10＝360㎡です。共用の集会室が別に20㎡あるという条件だけでは、その20㎡も同じ対象として引くことはできません。実際の用途部分の根拠を一つずつ確認します。

<span id="tk-area-exclusions-other"></span>

## 設備等の部分にも、それぞれ異なる上限があります

専ら防災のために設ける備蓄倉庫、床に据え付ける蓄電池、自家発電設備、貯水槽、宅配ボックス等を設ける法定の部分についても、容積率算定の延べ面積に算入しない規定があります。上限は、対象設備の種類によって異なります。車庫の5分の1を全ての設備へ使うことはできません。

備蓄倉庫部分と蓄電池設置部分は、それぞれ床面積合計の50分の1、自家発電設備、貯水槽、宅配ボックスの各部分は、それぞれ100分の1を限度とする型を確認します。いずれも実際の用途・設備の条件があり、その部分の面積と上限の小さい方を使います。複数の設備が同じ場所へ置かれている場合には、同じ床面積を二重に引くことのないよう、範囲を特定する必要があります。

<figure id="tk-area-exclusions-cap-table" data-tk-visual-type="annotated-table">
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-area-exclusions-cap-table-caption">
<table>
<caption id="tk-area-exclusions-cap-table-caption">上限の分母と割合を、対象部分に合わせて選ぶ</caption>
<thead><tr><th scope="col">対象となる部分</th><th scope="col">基本の上限の型</th><th scope="col">除く前に確認すること</th></tr></thead>
<tbody>
<tr><th scope="row">自動車車庫等</th><td>敷地内の各階床面積合計の1/5</td><td>専ら駐車等の用途、実際の部分</td></tr>
<tr><th scope="row">法定条件を満たす地階の住宅等</th><td>所定の住宅等の用途部分合計の1/3</td><td>地階・天井位置・用途・他規定との関係</td></tr>
<tr><th scope="row">防災備蓄倉庫・床据付の蓄電池</th><td>各階床面積合計の各1/50</td><td>専用の用途と対象部分</td></tr>
<tr><th scope="row">自家発電・貯水槽・宅配ボックス</th><td>各階床面積合計の各1/100</td><td>設備の対象と重複しない範囲</td></tr>
<tr><th scope="row">法定の共用廊下・階段、昇降路</th><td>対象部分の算入除外</td><td>施設の種類と部分の特定</td></tr>
</tbody>
</table>
</div>
<figcaption>表の結論と、その結論を変える条件を対応させて確認してください。</figcaption>
</figure>

## 複数の除外は、同じ面積を二度引かずに集計します

除外前の床面積合計600㎡に、車庫等150㎡、専ら防災用の備蓄倉庫20㎡、自家発電設備の部分10㎡があるとします。これらは互いに重複せず、いずれも法定の対象条件を満たし、他の除外等はないという独自例です。

車庫の上限は600÷5＝120㎡なので、150㎡のうち120㎡を除きます。<a class="lesson-term" data-lesson-term href="#lesson-term-tk-2fb919cb9b">防災備蓄倉庫</a>は600÷50＝12㎡が上限で、20㎡のうち12㎡を除きます。自家発電設備は600÷100＝6㎡が上限なので、10㎡のうち6㎡を除きます。除く合計は120＋12＋6＝138㎡、算入面積は600－138＝462㎡です。

車庫を引いた後の480㎡を、次の備蓄倉庫の分母へ順に使う方法ではありません。この例の各上限は、法定の床面積合計600㎡へ、それぞれの割合を掛けて求めています。最後に残る面積が0未満になるような計算が出たら、同じ床の二重計上や、実際の面積を超えて上限だけを引いていないかを点検します。

<section class="guided-lesson" id="guided-tk-area-exclusions" aria-labelledby="guided-tk-area-exclusions-title">
<h3 id="guided-tk-area-exclusions-title">実際の車庫と上限の小さい方を選ぶ</h3>
<p id="guided-tk-area-exclusions-prompt">除外前の床面積合計600㎡、法定の車庫等150㎡、他の除外等なしです。車庫は合計の5分の1まで除けます。容積率算定へ入れる面積は何㎡ですか。</p>
<form data-guided-practice data-expected="480" data-guided-hint="上限600÷5と実際150を比べ、除く面積を決めます。" aria-labelledby="guided-tk-area-exclusions-title" aria-describedby="guided-tk-area-exclusions-prompt" data-lesson-screen-only>
<fieldset hidden><legend>実際の車庫と上限の小さい方を選ぶ</legend><label>算入面積（㎡） <input name="answer" inputmode="numeric" autocomplete="off" maxlength="20"></label><button type="submit" class="button secondary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>解答と判断の順序を読む</summary><p data-guided-solution>上限は600÷5＝120㎡です。実際150㎡の全てではなく120㎡を除き、600－120＝480㎡を算入します。実際の用途面積と除外可能な上限を二つとも確認します。</p></details>
</section>

## 自分で資料を読む

床面積合計750㎡に、車庫等100㎡、専ら防災用の備蓄倉庫25㎡があります。対象条件を満たし、二つの範囲は重複せず、他の除外等はありません。算入面積を求め、車庫の上限を必ず全額引く計算を使ってよいかを説明してください。

<details><summary>計算と検算</summary><p>車庫の上限は750÷5＝150㎡ですが、実際は100㎡なので100㎡を除きます。備蓄倉庫の上限は750÷50＝15㎡で、実際25㎡より小さい15㎡を除きます。算入面積は750－100－15＝635㎡です。存在する車庫は100㎡なので、上限150㎡をそのまま引くと実際の面積を超えて除外することになります。</p></details>

## 参照した公式資料

[建築基準法52条](https://laws.e-gov.go.jp/law/325AC0000000201)、[建築基準法施行令2条](https://laws.e-gov.go.jp/law/325CO0000000338)、[大田区の建ぺい率・容積率の公式解説](https://www.city.ota.tokyo.jp/seikatsu/sumaimachinami/kenchiku/tatemono_tyuuikisei/kenpeiyoseki.html)を参照。学習基準日は2026年4月1日、本文確認日は2026年11月21日です。図面の実測や確認申請図書の作成は、設計者・所管機関による個別の確認が必要です。
