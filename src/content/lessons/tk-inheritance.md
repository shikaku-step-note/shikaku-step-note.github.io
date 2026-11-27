---
{
  "stableId": "tk-inheritance",
  "qualification": "takken",
  "title": "相続・遺言・遺留分と登記",
  "description": "法定相続分を計算するために、制度の条件と独自の事例を解説します。承認・放棄の期限を確認する練習と、解説付きの理解度チェックに取り組めます。",
  "order": 16,
  "minutes": 120,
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
    "法定相続分を計算する",
    "承認・放棄の期限を確認する",
    "遺言と遺留分の役割を分ける"
  ],
  "prerequisite": "前のレッスン「賃貸借・借地権・借家権」を学んでから進むことをおすすめします。",
  "glossary": [
    {
      "term": "代襲相続",
      "definition": "一定の場合に相続人の子等がその者に代わって相続する制度"
    },
    {
      "term": "遺留分",
      "definition": "一定の相続人に保障される遺産の割合"
    },
    {
      "term": "相続放棄",
      "definition": "家庭裁判所への申述により初めから相続人でなかったものとする手続"
    }
  ],
  "keywords": [
    "代襲相続",
    "遺留分",
    "相続放棄"
  ],
  "inlineGlossary": [
    {
      "id": "tk-f97f6a35e4",
      "term": "代襲相続"
    },
    {
      "id": "tk-c5a54340be",
      "term": "相続放棄"
    },
    {
      "id": "tk-6924c494b0",
      "term": "遺留分"
    }
  ]
}
---

## 相続人と相続分を別々に決めます

相続は、人が亡くなったときに、その人の財産に属する権利や義務を一定の人が承継する制度です。亡くなった人を被相続人、承継する人を相続人と呼びます。土地や預金だけでなく、原則として借金も対象になるため、まず相続人を確定し、その後で法定相続分、承認・放棄、遺言による修正を順に考えます。

ここでいう配偶者には、婚姻の届出をした法律上の配偶者を想定します。内縁関係の人を、当然に法定相続人へ加えることはできません。遺言、特別縁故者など別の制度による扱いは、法定相続の問題と分けて確認します。

<span id="tk-inheritance-family"></span>

## 親族図から、先順位の人がいるかを確認する

直系尊属は父母、祖父母など自分より上の世代へ直接つながる親族、直系卑属は子、孫など下の世代へ直接つながる親族です。兄弟姉妹は同じ親から分かれるため、直系の親族とは区別します。相続では、子などの第一順位がいれば、原則として父母や兄弟姉妹は同時に相続人となりません。

子が先に死亡している場合等には、その子である孫が、先に死亡した子の立場を引き継ぐ<a class="lesson-term" data-lesson-term href="#lesson-term-tk-f97f6a35e4">代襲相続</a>が問題になります。相続欠格や廃除も代襲の原因となりますが、<a class="lesson-term" data-lesson-term href="#lesson-term-tk-c5a54340be">相続放棄</a>は同じに扱いません。放棄した子の下へ当然に孫を代わりに入れると、相続人を決める最初の段階で誤ります。

<figure id="tk-inheritance-order" data-tk-visual-type="relationship"><svg viewBox="0 0 360 310" width="360" height="310" role="img" aria-label="配偶者と子二人がつながる親族図" style="max-width:100%;height:auto;display:block"><line x1="111" y1="58" x2="224" y2="58" stroke="var(--ink)" stroke-width="1.5"/><line x1="166" y1="58" x2="166" y2="150" stroke="var(--ink)" stroke-width="1.5"/><line x1="105" y1="150" x2="245" y2="150" stroke="var(--ink)" stroke-width="1.5"/><line x1="105" y1="150" x2="105" y2="164" stroke="var(--ink)" stroke-width="1.5"/><line x1="245" y1="150" x2="245" y2="164" stroke="var(--ink)" stroke-width="1.5"/><g><circle cx="90" cy="20" r="11" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><path d="M70 68v-19q0-15 20-15t20 15v19M78 68v21m24-21v21" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5"/><path d="M85 36l5 9 5-9" fill="none" stroke="var(--ink)"/><text x="90" y="111" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">配偶者A</text><text x="90" y="132" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit"></text></g><g><circle cx="245" cy="20" r="11" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><path d="M225 68v-19q0-15 20-15t20 15v19M233 68v21m24-21v21" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5"/><path d="M240 36l5 9 5-9" fill="none" stroke="var(--ink)"/><text x="245" y="111" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">被相続人</text><text x="245" y="132" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">死亡</text></g><g><circle cx="105" cy="176" r="11" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><path d="M85 224v-19q0-15 20-15t20 15v19M93 224v21m24-21v21" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5"/><path d="M100 192l5 9 5-9" fill="none" stroke="var(--ink)"/><text x="105" y="267" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">子B</text><text x="105" y="288" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">第一順位</text></g><g><circle cx="245" cy="176" r="11" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><path d="M225 224v-19q0-15 20-15t20 15v19M233 224v21m24-21v21" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5"/><path d="M240 192l5 9 5-9" fill="none" stroke="var(--ink)"/><text x="245" y="267" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">子C</text><text x="245" y="288" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">第一順位</text></g></svg><figcaption>配偶者と、子又はその系統を先に確定します。人数で均等に割るのではなく、配偶者の法定相続分と、子などの側の合計を分けてから各人へ配分します。</figcaption></figure>

### 基本例　子が先に死亡していた場合

被相続人の配偶者をA、子をB・Cとし、Cは相続開始前に亡くなり、Cの子D・Eがいるとします。他に事情はありません。Aは2分の1、Bは4分の1、Cの系統全体は4分の1です。D・Eはその4分の1を等しく分け、それぞれ8分の1となります。A・B・D・Eを人数で4等分する計算では、親の系統の持分を反映できません。

もしCが生存して相続放棄をしたという条件へ変えるなら、D・Eが放棄だけを理由に代襲することはありません。死亡前の親族図をそのまま使わず、代襲の原因と放棄の有無を書き添えてから割合を計算します。



## 配偶者と一緒に相続する人で、割合が変わります

配偶者と子が相続する場合は、配偶者が2分の1、子全体が2分の1です。配偶者と直系尊属なら配偶者が3分の2、直系尊属全体が3分の1、配偶者と兄弟姉妹なら配偶者が4分の3、兄弟姉妹全体が4分の1となります。同順位の人が複数いれば、さらにその中で割合を検討します。

相続財産が6,000万円で、配偶者Aと子B・Cが相続する例を考えます。Aは6,000万円×1/2＝3,000万円、子全体は3,000万円です。BとCの取り分はそれぞれ1,500万円です。最初から3人で等分して各2,000万円、としないでください。

| 組合せ | 配偶者の法定相続分 | 配偶者以外の合計 |
| --- | ---: | ---: |
| 配偶者と子 | 1/2 | 子が1/2 |
| 配偶者と直系尊属 | 2/3 | 直系尊属が1/3 |
| 配偶者と兄弟姉妹 | 3/4 | 兄弟姉妹が1/4 |

代襲相続は、相続開始前に子が死亡した場合など、法定の原因があるときに、その子などが代わって相続する制度です。単に相続放棄をした場合は、その人の子が当然に代襲するわけではありません。兄弟姉妹の代襲と、子の系統の再代襲の違いにも注意します。

<section id="tk-inheritance-visual-lab" class="tk-visual-lab" data-tk-lab data-tk-lab-family="graph" aria-labelledby="tk-inheritance-lab-title">
<h3 id="tk-inheritance-lab-title">図を動かして考える　相続人の組合せを変え、6,000万円を配分する</h3>
<p>財産6,000万円の法定相続分だけを比較します。遺言、特別受益、寄与分、債務等はなく、各例に示す人以外に先順位の相続人はいません。</p><p>条件を変える前に、図のどの部分が変わるかを予測してください。変えた後は、表示された状態と理由を本文の規定に照らして確かめます。</p>
<fieldset data-tk-lab-controls hidden><legend>配偶者と一緒に相続する人</legend>
<label for="tk-inheritance-lab-choice">配偶者と一緒に相続する人</label><select name="tk-inheritance-lab-choice" id="tk-inheritance-lab-choice" data-tk-lab-choice>
<option value="a">配偶者と子二人</option>
<option value="b">配偶者と父母</option>
<option value="c">配偶者と兄弟姉妹</option>
</select>
</fieldset>
<div data-tk-lab-state="a" data-tk-lab-summary="配偶者は2分の1の3,000万円、子全体も3,000万円です。子二人が同順位なら各1,500万円となります。"><figure id="tk-inheritance-lab-case-a" data-tk-visual-type="graph"><svg viewBox="0 0 360 255" width="360" height="255" role="img" aria-label="相続財産6000万円を法定相続分で比例配分" style="max-width:100%;height:auto;display:block"><path d="M96 102L96.000 37.000A65 65 0 0 1 96.000 167.000Z" fill="var(--teal)"/><rect x="188" y="47" width="15" height="15" fill="var(--teal)"/><text x="212" y="60" text-anchor="start" fill="var(--ink)" font-size="16" font-family="inherit">配偶者 3000万円</text><path d="M96 102L96.000 167.000A65 65 0 0 1 96.000 37.000Z" fill="var(--amber)"/><rect x="188" y="89" width="15" height="15" fill="var(--amber)"/><text x="212" y="102" text-anchor="start" fill="var(--ink)" font-size="16" font-family="inherit">子全体</text><text x="180" y="207" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">子全体 3000万円</text><text x="180" y="236" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">遺留分の計算とは別</text></svg><figcaption>配偶者と子二人</figcaption></figure><p>配偶者は2分の1の3,000万円、子全体も3,000万円です。子二人が同順位なら各1,500万円となります。</p></div>
<div data-tk-lab-state="b" data-tk-lab-summary="子など先順位の相続人がいない前提では、配偶者4,000万円、父母全体2,000万円です。父母が二人なら各1,000万円です。" hidden><figure id="tk-inheritance-lab-case-b" data-tk-visual-type="graph"><svg viewBox="0 0 360 255" width="360" height="255" role="img" aria-label="相続財産6000万円を法定相続分で比例配分" style="max-width:100%;height:auto;display:block"><path d="M96 102L96.000 37.000A65 65 0 1 1 39.708 134.500Z" fill="var(--teal)"/><rect x="188" y="47" width="15" height="15" fill="var(--teal)"/><text x="212" y="60" text-anchor="start" fill="var(--ink)" font-size="16" font-family="inherit">配偶者 4000万円</text><path d="M96 102L39.708 134.500A65 65 0 0 1 96.000 37.000Z" fill="var(--amber)"/><rect x="188" y="89" width="15" height="15" fill="var(--amber)"/><text x="212" y="102" text-anchor="start" fill="var(--ink)" font-size="16" font-family="inherit">父母全体</text><text x="180" y="207" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">父母全体 2000万円</text><text x="180" y="236" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">遺留分の計算とは別</text></svg><figcaption>配偶者と父母</figcaption></figure><p>子など先順位の相続人がいない前提では、配偶者4,000万円、父母全体2,000万円です。父母が二人なら各1,000万円です。</p></div>
<div data-tk-lab-state="c" data-tk-lab-summary="子や直系尊属がいない前提では、配偶者4,500万円、兄弟姉妹全体1,500万円です。兄弟姉妹の遺留分とは別の法定相続分です。" hidden><figure id="tk-inheritance-lab-case-c" data-tk-visual-type="graph"><svg viewBox="0 0 360 255" width="360" height="255" role="img" aria-label="相続財産6000万円を法定相続分で比例配分" style="max-width:100%;height:auto;display:block"><path d="M96 102L96.000 37.000A65 65 0 1 1 31.000 102.000Z" fill="var(--teal)"/><rect x="188" y="47" width="15" height="15" fill="var(--teal)"/><text x="212" y="60" text-anchor="start" fill="var(--ink)" font-size="16" font-family="inherit">配偶者 4500万円</text><path d="M96 102L31.000 102.000A65 65 0 0 1 96.000 37.000Z" fill="var(--amber)"/><rect x="188" y="89" width="15" height="15" fill="var(--amber)"/><text x="212" y="102" text-anchor="start" fill="var(--ink)" font-size="16" font-family="inherit">兄弟姉妹全体</text><text x="180" y="207" text-anchor="middle" fill="var(--ink)" font-size="16" font-family="inherit">兄弟姉妹全体 1500万円</text><text x="180" y="236" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">遺留分の計算とは別</text></svg><figcaption>配偶者と兄弟姉妹</figcaption></figure><p>子や直系尊属がいない前提では、配偶者4,500万円、兄弟姉妹全体1,500万円です。兄弟姉妹の遺留分とは別の法定相続分です。</p></div>
<p data-tk-lab-status role="status" aria-live="polite"></p><details class="tk-lab-static"><summary>各条件の比較と解説をまとめて読む</summary>
<h4>配偶者と子二人</h4><p>配偶者は2分の1の3,000万円、子全体も3,000万円です。子二人が同順位なら各1,500万円となります。</p>
<h4>配偶者と父母</h4><p>子など先順位の相続人がいない前提では、配偶者4,000万円、父母全体2,000万円です。父母が二人なら各1,000万円です。</p>
<h4>配偶者と兄弟姉妹</h4><p>子や直系尊属がいない前提では、配偶者4,500万円、兄弟姉妹全体1,500万円です。兄弟姉妹の遺留分とは別の法定相続分です。</p>
</details><p class="tk-lab-note">条件を変える図解は理解のための練習です。ここでの操作は学習記録の得点には含めません。</p></section>

## 承認と放棄には、判断する期間があります

相続財産には、預貯金や土地などの積極財産だけでなく、借入金などの債務も含まれます。原則として、自分のために相続の開始があったことを知った時から3か月以内に、単純承認、限定承認又は相続放棄を検討します。死亡日だけから一律に数える説明では、起算点の条件が抜けます。

相続放棄は、家庭裁判所への申述によって行います。家族へ「自分はいらない」と口頭で伝えたり、遺産分割協議で取り分をゼロにしたりすることとは別です。放棄をした人は、その相続について初めから相続人でなかったものとみなされます。

限定承認は、相続で得た財産の限度で被相続人の債務等を弁済する制度です。相続人が複数の場合は、原則として共同相続人の全員で行う必要があります。また、財産を処分するなど一定の行為によって単純承認とみなされる場合があります。期限だけでなく、それまでに何をしたかも確認します。

## 遺言は、方式と効力を確かめます

遺言には、自筆証書遺言、公正証書遺言など法律が定める方式があります。自筆証書遺言は原則として全文、日付、氏名の自書と押印が必要ですが、財産目録について自書を要しない特則があります。目録の各頁への署名押印など、特則の要件も確認します。

公正証書遺言では、公証人や証人など所定の手続が必要です。通常、自筆証書遺言のような家庭裁判所の検認を要しません。法務局で保管された自筆証書遺言にも検認不要の制度があります。検認は、遺言の有効性を最終判断する裁判と同じではありません。

遺言が複数ある場合は、後の遺言と前の遺言の内容が抵触するかなどを確認します。後の日付の遺言があるだけで、前の遺言のすべてが一律に無効となる、としないでください。撤回の範囲と、方式の適合を分けて判断します。

## 遺留分は、兄弟姉妹には認められません

<a class="lesson-term" data-lesson-term href="#lesson-term-tk-6924c494b0">遺留分</a>は、兄弟姉妹以外の一定の相続人に保障される割合です。遺言によって一人へ財産が集中した場合などに問題になります。遺留分を侵害された場合の請求は、現在の民法では金銭の支払いを求める仕組みです。土地の共有持分が自動的に戻ると決めないでください。

遺留分の全体の割合は、直系尊属のみが相続人の場合は3分の1、それ以外は2分の1です。配偶者と子2人の例で各人の個別的遺留分を考えるなら、全体の2分の1に法定相続分を掛けます。配偶者は4分の1、各子は8分の1です。法定相続分そのものと同じ割合ではありません。

遺留分侵害額請求権には、相続開始及び侵害する贈与又は遺贈があったことを知った時から1年、相続開始から10年という期間の規定があります。放棄の3か月と混ぜず、それぞれ何をするための期間かを添えて覚えます。


## 相続人の組合せを変えて、割合を計算します

財産6,000万円で、配偶者と父母が相続する例では、配偶者が4,000万円、父母全体が2,000万円です。父母が同じ順位で二人とも相続する条件なら、それぞれ1,000万円となります。子がいる場合の2分の1ずつという割合を、そのまま親が相続する場合へ使わないでください。

配偶者と兄弟姉妹が相続する例では、配偶者が4,500万円、兄弟姉妹全体が1,500万円です。兄弟姉妹には遺留分がないため、法定相続分と遺留分を同じ割合で計算することはできません。相続人になれることと、遺言に対して最低限の金銭請求ができることは別の制度です。

相続放棄をした人を単に取り分ゼロの相続人と扱わず、初めから相続人でなかったものとする効果を確認します。これにより次順位の人が相続人となる場合もあります。一方、遺産分割で土地を取得しないことと、法定の放棄手続は違います。債権者との関係もあるため、家族内の話合いだけで借金の責任が必ず消えると考えないでください。

## 相続した土地の登記も確認します

共同相続人が相続により権利を取得した場合、法定相続分を超える部分を第三者へ対抗するには、登記などの対抗要件が問題になります。遺産分割協議が済んだことと、外部に権利を主張するための手続が済んだことは同じではありません。

相続登記の申請義務については、相続で所有権を取得したことを知った日などの起算点と、原則3年の期限を確認します。施行前の相続への経過措置、遺産分割後の追加の義務、相続人申告登記の位置付けもあります。実際の手続は法務局の最新案内に従い、この例題だけで個別の相続税や権利関係を判断しないでください。

<span id="tk-inheritance-adjustment"></span>

## 生前贈与や貢献があるときは、計算の対象を確かめる

特別受益は、一定の遺贈や、生計の資本としての贈与など、共同相続人が特別に受けた利益です。相続分の計算では、その利益を計算上持ち戻す取扱いが問題になります。持戻しは、贈与された土地を必ず現物で返させることと同じではありません。持戻し免除の意思表示等がある場合は、その条件も読みます。

配偶者Aと子B・Cが相続し、死亡時の積極財産が6,000万円、Bに生計の資本として2,000万円の特別受益があり、他に債務や修正事情はないとします。持戻しをする単純化した例では、計算の基礎は8,000万円です。Aは4,000万円、子の各割合は2,000万円で、Bは既に2,000万円を受けているためこの計算上の取得は0円、Cは2,000万円です。死亡時財産6,000万円の分け方が、4,000＋0＋2,000と一致することを検算します。

寄与分は、被相続人の事業への労務、療養看護などによって財産の維持又は増加に特別に寄与した共同相続人について、衡平を図る制度です。普通の扶養や親族としての交流があれば、どんな場合でも一定額を加える仕組みではありません。寄与分を考慮する条件や額が与えられた問題では、計算の基礎から控除して法定相続分を求め、その寄与者の取得へ加えるという流れを確認します。

<figure id="tk-inheritance-special-benefit-table" data-tk-visual-type="annotated-table"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-inheritance-special-benefit-table-caption"><table><caption id="tk-inheritance-special-benefit-table-caption">特別受益の計算は、計算基礎と現に分ける財産を分ける</caption><thead><tr><th scope="col">段階</th><th scope="col">金額</th><th scope="col">何を表すか</th></tr></thead><tbody><tr><th scope="row">死亡時の財産</th><td>6,000万円</td><td>今から分ける対象</td></tr><tr><th scope="row">Bの特別受益を加算</th><td>＋2,000万円</td><td>持戻し後の計算基礎8,000万円</td></tr><tr><th scope="row">Aの相続分</th><td>4,000万円</td><td>8,000×1/2</td></tr><tr><th scope="row">Bの相続分から受益を控除</th><td>0円</td><td>8,000×1/4−2,000</td></tr><tr><th scope="row">Cの相続分</th><td>2,000万円</td><td>8,000×1/4</td></tr></tbody></table></div><figcaption>持戻し免除、債務、遺言等を置かない計算例です。合計は死亡時財産6,000万円になります。</figcaption></figure>

### 配偶者居住権は、住む利益と所有権を分ける

配偶者が相続開始時に被相続人の所有する建物に住んでいた場合などには、遺産分割や遺贈等によって配偶者居住権を取得する制度があります。これは、建物の所有権を取得する人とは別に、配偶者がその建物を使用収益する権利を持つ仕組みです。相続開始時の居住という事実だけで、全ての場合に終身の権利が当然に生じるわけではありません。

一方、配偶者短期居住権は、相続開始後の生活の急変を避けるための一定期間の保護です。長期の配偶者居住権と成立の根拠や存続期間を区別します。誰が建物を所有し、誰がどの根拠で住み続けるかを示すと、所有権と居住する権利を混同せずに読めます。

<section class="guided-lesson" id="guided-tk-inheritance" aria-labelledby="guided-tk-inheritance-title">
<h3 id="guided-tk-inheritance-title">途中で確認　条件を読み取って答える</h3>
<p id="guided-tk-inheritance-prompt">遺産8,000万円、相続人は配偶者Aと子B、先に死亡した子Cの子D・Eです。代襲以外の事情はありません。法定相続分でDが取得する額を万円単位で答えてください。</p>
<form data-guided-practice data-expected="1000" data-guided-hint="先に子の系統ごとの取り分を決め、その系統の中で代襲者へ分けます。" aria-labelledby="guided-tk-inheritance-title" aria-describedby="guided-tk-inheritance-prompt" data-lesson-screen-only>
<fieldset hidden><legend>本文の考え方を使う練習</legend><label for="guided-tk-inheritance-input">答え（万円）</label> <input id="guided-tk-inheritance-input" name="answer" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off"><div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div></fieldset><p role="status" data-guided-feedback></p></form>
<details><summary>解答と考え方を読む</summary><p data-guided-solution>1,000万円です。配偶者Aが4,000万円、子の系統全体が4,000万円です。Bの系統2,000万円、Cの系統2,000万円に分け、Cを代襲するD・Eはそれぞれ1,000万円です。全員の人数で等分しません。</p></details></section>

### 独立問題　放棄と遺産分割を区別する

Aの相続人Bが、兄弟との遺産分割協議で預金も土地も受け取らないことに合意しました。家庭裁判所へ相続放棄の申述はしていません。Bが「何も受け取らないのだから借金の債権者にも責任はない」と主張した場合、どの点を確かめる必要がありますか。

<details><summary>解説を読む</summary><p>遺産分割で取得を0とすることと、家庭裁判所への申述による相続放棄は別の手続です。家族内の財産の分け方だけで、債権者に対する相続債務の責任が当然に消えるとはいえません。相続人の地位、法定の放棄の有無、債権者との関係を分けます。</p></details>

## 根拠となる条文

[民法887〜904条の2・915〜939条・960〜1024条・1028〜1048条](https://laws.e-gov.go.jp/law/129AC0000000089)。法令の基準日は2026年4月1日、本文の確認日は2026年11月21日です。
