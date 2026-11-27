---
{
  "stableId": "tk-land-lease",
  "qualification": "takken",
  "title": "普通借地・再築・定期借地を時系列と契約方式で読む",
  "description": "普通借地の期間・更新・再築の効果を時系列から判断するために、仕組みから事例の判断まで順に学びます。条件を変えた例題と解説付きの練習で確かめます。",
  "order": 14,
  "minutes": 125,
  "sample": false,
  "archived": false,
  "updated": "2026-11-21",
  "unit": 2,
  "syllabus": [
    2
  ],
  "scopeLabel": "2026年度・2026年4月1日施行法令を参照／独自教材",
  "subject": "2",
  "objectives": [
    "普通借地の期間・更新・再築の効果を時系列から判断する",
    "借地権の対抗と建物譲渡時の承諾・許可を区別する",
    "定期借地等の種類を用途・期間・方式から選ぶ"
  ],
  "prerequisite": "直前の関連章の基本を使います。本文でも判断に必要な部分を振り返ります。",
  "glossary": [
    {
      "term": "借地権",
      "definition": "建物の所有を目的とする地上権又は土地の賃借権"
    },
    {
      "term": "建物買取請求権",
      "definition": "一定の要件で借地上の建物等を時価で買い取るよう求める権利"
    },
    {
      "term": "再築",
      "definition": "滅失又は取壊しの後に新たに建物を築造すること"
    }
  ],
  "keywords": [
    "借地権",
    "建物買取請求権",
    "再築"
  ],
  "inlineGlossary": [
    {
      "id": "tk-d74175639f",
      "term": "建物買取請求権"
    },
    {
      "id": "tk-930b9828d6",
      "term": "借地権"
    },
    {
      "id": "tk-8fdf412650",
      "term": "再築"
    }
  ]
}
---

## 土地の上に自分の建物を持つ権利を考える

借地借家法上の<a class="lesson-term" data-lesson-term href="#lesson-term-tk-930b9828d6">借地権</a>は、建物の所有を目的とする地上権又は土地の賃借権です。土地の所有者を借地権設定者、土地を使って建物を所有する側を借地権者と呼びます。建物を建てて長く使うためには、土地の利用も一定の期間安定して続けられる必要があります。そのため、普通借地には期間や更新、第三者への対抗について特則が置かれています。

この章の期間計算は借地借家法の普通借地を前提にします。旧借地法が適用される古い契約や、建物所有を目的としない土地の賃貸借、一時使用が明らかな場合を、同じ計算へ混ぜないようにします。まず契約の種類を選んでから、時間の線を引きます。

<span id="tk-land-lease-period"></span>

## 普通借地は、最初と更新後で法定の期間が違う

借地権が続く期間を存続期間といいます。普通借地の当初の存続期間は30年です。契約でこれより長い期間を定めたときはその期間に従います。20年という短い合意をした例では、借地権者に不利な短縮をそのまま使わず、法の期間を確認します。45年という長い合意なら、原則としてその45年を使います。

更新後は、最初の更新が20年、その後の更新は10年という法定期間です。これより長い合意をした場合はその期間を使います。当初30年という数字を、2回目以降の更新にもそのまま使わないことが大切です。

<figure id="tk-land-lease-timeline" data-tk-visual-type="spatial"><svg viewBox="0 0 360 320" width="360" height="320" role="img" aria-label="地主の土地と借地権者の建物の所有を区別する" style="max-width:100%;height:auto;display:block"><path d="M30 160h300v35H30Z" fill="var(--mint)" stroke="var(--ink)"/><path d="M126 75L180.0 45L234 75" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5"/><rect x="133" y="75" width="94" height="80" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><rect x="170.6" y="123" width="18.8" height="32" fill="var(--blue)" stroke="var(--ink)"/><rect x="143" y="84" width="18" height="17" fill="var(--mint)" stroke="var(--ink)"/><rect x="199" y="84" width="18" height="17" fill="var(--mint)" stroke="var(--ink)"/><line x1="119" y1="160" x2="241" y2="160" stroke="var(--line)" stroke-width="1.5"/><g><circle cx="55" cy="36" r="11" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><path d="M35 84v-19q0-15 20-15t20 15v19M43 84v21m24-21v21" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5"/><path d="M50 52l5 9 5-9" fill="none" stroke="var(--ink)"/><text x="55" y="127" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">地主A</text><text x="55" y="148" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">土地を所有</text></g><g><circle cx="307" cy="36" r="11" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><path d="M287 84v-19q0-15 20-15t20 15v19M295 84v21m24-21v21" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5"/><path d="M302 52l5 9 5-9" fill="none" stroke="var(--ink)"/><text x="307" y="127" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">借地人B</text><text x="307" y="148" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">建物を所有</text></g><path d="M90 214H254l16 16v58H90Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><path d="M254 214v16h16" fill="none" stroke="var(--ink)"/><text x="180.0" y="244" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">建物の登記</text><text x="102" y="272" text-anchor="start" fill="var(--ink)" font-size="15" font-family="inherit">名義人Bを確認</text></svg><figcaption>土地の所有者Aと建物の所有者Bが違います。借地権者自身の登記された建物があるかを、土地の権利を第三者へ主張する場面で確認します。</figcaption></figure>

### 基本例　建物が残る状態で更新を求める

Aから土地を借りて建物を所有するBが、普通借地の期間満了時に更新を請求したとします。建物があり、Aが遅滞なく異議を述べなければ、法律上、更新したものと扱う法定更新の要件を検討できます。期間満了後に建物があるまま土地の使用を続ける場合にも、異議の有無などを確認します。

Aが異議を述べた場合、その通知があったという一事で更新を必ず拒めるわけではありません。AとBが土地の使用を必要とする事情、従前の経過、利用状況、立退料などの申出等を考慮し、正当の事由を判断します。立退料の申出だけで全ての事情を置き換えられるとする計算式はありません。

<span id="tk-land-lease-rebuilding"></span>

<section id="tk-land-lease-visual-lab" class="tk-visual-lab" data-tk-lab data-tk-lab-family="timeline" aria-labelledby="tk-land-lease-lab-title">
<h3 id="tk-land-lease-lab-title">図を動かして考える　普通借地の段階を変え、法定期間を置く</h3>
<p>借地借家法が適用される普通借地で、各段階の法定期間より長い合意はありません。更新後の例は更新の成立要件を満たし、旧借地法や定期借地の例ではありません。</p><p>条件を変える前に、図のどの部分が変わるかを予測してください。変えた後は、表示された状態と理由を本文の規定に照らして確かめます。</p>
<fieldset data-tk-lab-controls hidden><legend>借地の契約・更新の段階</legend>
<label for="tk-land-lease-lab-choice">借地の契約・更新の段階</label><select name="tk-land-lease-lab-choice" id="tk-land-lease-lab-choice" data-tk-lab-choice>
<option value="a">最初の普通借地契約</option>
<option value="b">最初の更新が成立した後</option>
<option value="c">2回目以降の更新が成立した後</option>
</select>
</fieldset>
<div data-tk-lab-state="a" data-tk-lab-summary="これより長い合意がない最初の普通借地は30年です。短い合意をそのまま使って借地権者に不利にしません。"><figure id="tk-land-lease-lab-case-a" data-tk-visual-type="timeline"><svg viewBox="0 0 360 215" width="360" height="215" role="img" aria-label="普通借地の各段階の法定期間を同じ長さの軸で比較" style="max-width:100%;height:auto;display:block"><line x1="30" y1="115" x2="330" y2="115" stroke="var(--line)" stroke-width="1.5"/><rect x="30" y="77" width="300" height="30" fill="var(--teal)"/><path d="M18 30L53.5 0L89 30" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5"/><rect x="25" y="30" width="57" height="36" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><rect x="47.8" y="34" width="11.4" height="32" fill="var(--blue)" stroke="var(--ink)"/><rect x="35" y="39" width="18" height="17" fill="var(--mint)" stroke="var(--ink)"/><rect x="54" y="39" width="18" height="17" fill="var(--mint)" stroke="var(--ink)"/><line x1="11" y1="71" x2="96" y2="71" stroke="var(--line)" stroke-width="1.5"/><text x="180" y="49" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">法定期間 30年</text><line x1="30" y1="110" x2="30" y2="122" stroke="var(--line)" stroke-width="1.5"/><text x="30" y="149" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">0年</text><line x1="130" y1="110" x2="130" y2="122" stroke="var(--line)" stroke-width="1.5"/><text x="130" y="149" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">10年</text><line x1="230" y1="110" x2="230" y2="122" stroke="var(--line)" stroke-width="1.5"/><text x="230" y="149" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">20年</text><line x1="330" y1="110" x2="330" y2="122" stroke="var(--line)" stroke-width="1.5"/><text x="330" y="149" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">30年</text><text x="180" y="188" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">この段階の開始を0年とする</text></svg><figcaption>最初の普通借地契約</figcaption></figure><p>これより長い合意がない最初の普通借地は30年です。短い合意をそのまま使って借地権者に不利にしません。</p></div>
<div data-tk-lab-state="b" data-tk-lab-summary="更新後は最初が20年です。更新の成立要件を満たし、これより長い合意がない条件で期間を置きます。" hidden><figure id="tk-land-lease-lab-case-b" data-tk-visual-type="timeline"><svg viewBox="0 0 360 215" width="360" height="215" role="img" aria-label="普通借地の各段階の法定期間を同じ長さの軸で比較" style="max-width:100%;height:auto;display:block"><line x1="30" y1="115" x2="330" y2="115" stroke="var(--line)" stroke-width="1.5"/><rect x="30" y="77" width="200" height="30" fill="var(--teal)"/><path d="M18 30L53.5 0L89 30" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5"/><rect x="25" y="30" width="57" height="36" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><rect x="47.8" y="34" width="11.4" height="32" fill="var(--blue)" stroke="var(--ink)"/><rect x="35" y="39" width="18" height="17" fill="var(--mint)" stroke="var(--ink)"/><rect x="54" y="39" width="18" height="17" fill="var(--mint)" stroke="var(--ink)"/><line x1="11" y1="71" x2="96" y2="71" stroke="var(--line)" stroke-width="1.5"/><text x="180" y="49" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">法定期間 20年</text><line x1="30" y1="110" x2="30" y2="122" stroke="var(--line)" stroke-width="1.5"/><text x="30" y="149" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">0年</text><line x1="130" y1="110" x2="130" y2="122" stroke="var(--line)" stroke-width="1.5"/><text x="130" y="149" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">10年</text><line x1="230" y1="110" x2="230" y2="122" stroke="var(--line)" stroke-width="1.5"/><text x="230" y="149" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">20年</text><line x1="330" y1="110" x2="330" y2="122" stroke="var(--line)" stroke-width="1.5"/><text x="330" y="149" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">30年</text><text x="180" y="188" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">この段階の開始を0年とする</text></svg><figcaption>最初の更新が成立した後</figcaption></figure><p>更新後は最初が20年です。更新の成立要件を満たし、これより長い合意がない条件で期間を置きます。</p></div>
<div data-tk-lab-state="c" data-tk-lab-summary="その後の更新は10年です。全段階へ当初の30年を繰り返して当てはめないようにします。" hidden><figure id="tk-land-lease-lab-case-c" data-tk-visual-type="timeline"><svg viewBox="0 0 360 215" width="360" height="215" role="img" aria-label="普通借地の各段階の法定期間を同じ長さの軸で比較" style="max-width:100%;height:auto;display:block"><line x1="30" y1="115" x2="330" y2="115" stroke="var(--line)" stroke-width="1.5"/><rect x="30" y="77" width="100" height="30" fill="var(--teal)"/><path d="M18 30L53.5 0L89 30" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5"/><rect x="25" y="30" width="57" height="36" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><rect x="47.8" y="34" width="11.4" height="32" fill="var(--blue)" stroke="var(--ink)"/><rect x="35" y="39" width="18" height="17" fill="var(--mint)" stroke="var(--ink)"/><rect x="54" y="39" width="18" height="17" fill="var(--mint)" stroke="var(--ink)"/><line x1="11" y1="71" x2="96" y2="71" stroke="var(--line)" stroke-width="1.5"/><text x="180" y="49" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">法定期間 10年</text><line x1="30" y1="110" x2="30" y2="122" stroke="var(--line)" stroke-width="1.5"/><text x="30" y="149" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">0年</text><line x1="130" y1="110" x2="130" y2="122" stroke="var(--line)" stroke-width="1.5"/><text x="130" y="149" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">10年</text><line x1="230" y1="110" x2="230" y2="122" stroke="var(--line)" stroke-width="1.5"/><text x="230" y="149" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">20年</text><line x1="330" y1="110" x2="330" y2="122" stroke="var(--line)" stroke-width="1.5"/><text x="330" y="149" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">30年</text><text x="180" y="188" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">この段階の開始を0年とする</text></svg><figcaption>2回目以降の更新が成立した後</figcaption></figure><p>その後の更新は10年です。全段階へ当初の30年を繰り返して当てはめないようにします。</p></div>
<p data-tk-lab-status role="status" aria-live="polite"></p><details class="tk-lab-static"><summary>各条件の比較と解説をまとめて読む</summary>
<h4>最初の普通借地契約</h4><p>これより長い合意がない最初の普通借地は30年です。短い合意をそのまま使って借地権者に不利にしません。</p>
<h4>最初の更新が成立した後</h4><p>更新後は最初が20年です。更新の成立要件を満たし、これより長い合意がない条件で期間を置きます。</p>
<h4>2回目以降の更新が成立した後</h4><p>その後の更新は10年です。全段階へ当初の30年を繰り返して当てはめないようにします。</p>
</details><p class="tk-lab-note">条件を変える図解は理解のための練習です。ここでの操作は学習記録の得点には含めません。</p></section>

## 再築では、更新の前か後かを先に決める

建物の滅失には、火災等で失われた場合だけでなく、借地権者による取壊しも含まれます。残存期間を超えて存続すべき建物を新しく建てると、土地を使い続ける必要が当初の見込みと変わります。そのため、<a class="lesson-term" data-lesson-term href="#lesson-term-tk-8fdf412650">再築</a>の時点と地主の承諾が期間の判断に影響します。

最初の存続期間中、残存期間を超えて存続すべき建物を築造する場合、地主の承諾があるときは、原則として承諾の日又は築造の日の早い方から20年間存続する規定を確認します。ただし、もとの残存期間がこれより長いときや、より長い合意をしたときは、その期間によります。

### 条件変更　もとの満了日より長くなる場合

当初の満了が2056年である普通借地について、2046年に建物が滅失し、2047年に地主が承諾し、2048年に再築したとします。法定の対象となる再築で、他に長期の合意はありません。早い方の承諾時2047年から20年を考えるため、満了は2067年を基準に検討します。築造時2048年から数えると1年ずれます。

一方、更新後の再築では、通知後2か月以内に異議がない場合の承諾みなしを、当初期間中と同じようには使いません。更新後の建物滅失については、借地権者の解約申入れや、承諾なく残存期間を超える建物を再築した場合の地主の解約申入れ等の規定を確認します。法定の場面では申入れ等から3か月後の消滅が問題になります。建物が新しくなったという結果だけで期間を自動延長しないようにします。

<figure id="tk-land-lease-rebuild-table" data-tk-visual-type="annotated-table"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-land-lease-rebuild-table-caption"><table><caption id="tk-land-lease-rebuild-table-caption">再築の判断で同じにしてはいけない条件</caption><thead><tr><th scope="col">確認する事実</th><th scope="col">当初期間中</th><th scope="col">更新後</th></tr></thead><tbody><tr><th scope="row">承諾ある一定の再築</th><td>承諾日と築造日の早い日から20年等を確認</td><td>適用する条文と残存期間を改めて確認</td></tr><tr><th scope="row">通知後に異議がない</th><td>所定の通知と2か月の条件で承諾みなしを検討</td><td>同じ承諾みなしを当然に使わない</td></tr><tr><th scope="row">承諾なく残存期間を超える再築</th><td>当初期間中の規律を確認</td><td>地主の解約申入れ等と3か月の規律を確認</td></tr></tbody></table></div><figcaption>再築の承諾に代わる裁判所の許可など、個別の手続を使う場合はその要件も追加確認します。</figcaption></figure>

<section class="guided-lesson" id="guided-tk-land-lease" aria-labelledby="guided-tk-land-lease-title">
<h3 id="guided-tk-land-lease-title">途中で確認　条件を読み取って答える</h3>
<p id="guided-tk-land-lease-prompt">普通借地の当初期間を30年とし、その後は法定期間で最初の更新と2回目の更新が適法に成立したとします。設定時から2回目の更新期間の終わりまで、合計何年ですか。再築や別の長期合意はありません。</p>
<form data-guided-practice data-expected="60" data-guided-hint="当初、最初の更新、その後の更新の三つに分けて加えます。" aria-labelledby="guided-tk-land-lease-title" aria-describedby="guided-tk-land-lease-prompt" data-lesson-screen-only>
<fieldset hidden><legend>本文の考え方を使う練習</legend><label for="guided-tk-land-lease-input">答え（年）</label> <input id="guided-tk-land-lease-input" name="answer" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off"><div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div></fieldset><p role="status" data-guided-feedback></p></form>
<details><summary>解答と考え方を読む</summary><p data-guided-solution>60年です。当初30年＋最初の更新20年＋2回目の更新10年＝60年となります。更新が適法に成立したという条件を置いているため、期間の計算に集中できます。</p></details></section>

<span id="tk-land-lease-third-party"></span>

## 借地権を第三者へ主張するために、建物の登記を確認する

借地権は、その登記がなくても、土地の上に借地権者が登記された建物を所有する場合、第三者へ対抗できる規定があります。例えば、借地権者B自身の登記建物がある土地を地主AからCが買った場合、Bはその建物登記による対抗を検討します。建物の引渡しだけで対抗する建物賃貸借とは、必要な事実が違います。

建物が滅失した場合も、建物を特定する事項、滅失日、新たに築造する旨を見やすい場所へ掲示するなどの条件で、対抗力を維持する仕組みがあります。ただし、滅失から2年を経過した後は、その前に建物を再築し登記している必要があります。掲示をしたという一事で、何年でも登記なしに保護が続くという制度ではありません。

### 応用例　建物を第三者へ売りたい場合

土地の賃借権を伴う建物をBからDへ売る場合、土地の賃借権の譲渡について地主の承諾が問題になります。Dが取得しても地主に不利となるおそれがないのに承諾しない場合、Bの申立てにより、裁判所が承諾に代わる許可を与える制度があります。売主が自分で「不利ではない」と判断して手続を省くこととは違います。

建物の競売又は公売でDが取得した場合には、Dからの申立ての規定を確認し、建物の代金を支払った後2か月以内という期間も読みます。通常の売買の前に申し立てる場合と、競売取得後の手続で、誰がいつ申し立てるかが異なります。

## 建物買取請求は、終了の原因を確かめる

普通借地の期間が満了し、更新がない場合、借地権者が建物等を時価で買い取るよう求める<a class="lesson-term" data-lesson-term href="#lesson-term-tk-d74175639f">建物買取請求権</a>が問題になります。借地権者の債務不履行による解除など、終了の原因が違う場合へ、そのまま同じ請求を広げないようにします。請求できるという結論の前に、期間満了、更新なし、対象建物という条件を示します。

<span id="tk-land-lease-fixed"></span>

## 定期の借地は、期間だけでなく特約と方式を読む

一般定期借地権では、存続期間50年以上の設定で、更新しない、再築による期間延長がない、建物買取請求をしないという特約を所定の書面等で定めることを確認します。公正証書による等の書面という規定であり、常に公正証書に限るという意味ではありません。法定の電磁的記録の規定もあります。

事業用定期借地権等は、専ら事業の用に供する建物の所有を目的とし、居住の用に供する建物を除く制度です。30年以上50年未満では所定の特約を定めることができ、10年以上30年未満では通常の更新等の規定を適用しない構成になっています。どちらも契約を公正証書によってする必要があります。社宅のように事業者が借りる場合でも、建物が居住用かという用途を省けません。

建物譲渡特約付借地権は、設定後30年以上を経過した日に、建物を地主へ相当の対価で譲渡して借地権を消滅させる特約を用いる制度です。その後の建物の使用継続と請求により、建物賃貸借が成立したものとみなされる規定等も確認します。更地での返還だけを全ての定期類型の共通条件としないことが大切です。

### 独立問題　事業者が借りる住宅の用地

会社Aが、従業員の居住用住宅を所有するために土地を25年間借り、公正証書を作りました。この二つの事実だけで、事業用定期借地権等の法定の方式を満たすから同制度を利用できる、と判断できますか。

<details><summary>解説を読む</summary><p>会社が借主であることだけでは足りません。事業用定期借地権等では、専ら事業用の建物の所有を目的とし、居住用を除くことを確認します。この例の建物は従業員が住む住宅なので、25年と公正証書という条件だけで同制度を選べません。用途、期間、特約、方式を一つずつ確認します。</p></details>

## 復習

普通借地は設定・更新・再築の時点を線でつなぎます。第三者の登場では建物登記や取得時点を、定期の類型では用途、期間、終了の仕組みと方式を確認してください。

## 根拠となる条文

[借地借家法2〜25条](https://laws.e-gov.go.jp/law/403AC0000000090_20230614_505AC0000000053)。法令の基準日は2026年4月1日、確認日は2026年11月21日です。
