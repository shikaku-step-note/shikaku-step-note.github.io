---
{
  "stableId": "ip-resource-planning",
  "qualification": "it-passport",
  "title": "工程表と人員配置：同じ担当者の作業が重なるとき",
  "description": "先行作業に加え、担当者の技能と空く時点を使って工程を組みます。応援を入れても短縮できない例、期限と費用の比較、リスク報告を練習します。",
  "order": 31,
  "minutes": 115,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 10,
  "syllabus": [
    27
  ],
  "objectives": [
    "先行作業と担当者の空きの両方を使って各作業の開始日を決める",
    "応援の条件、費用、期限を照合して実行可能な案を選ぶ",
    "進捗報告とリスク対策を、判断期限と費用・品質への影響まで具体化する"
  ],
  "prerequisite": "「プロジェクト管理とクリティカルパス」と「工程計画の読解演習」を学んでから進みます。先行作業と後続作業の関係を振り返ります。",
  "keywords": [
    "ITパスポート 人的資源 配置",
    "工程計画 ガントチャート",
    "クリティカルパス 人員制約",
    "プロジェクト リスク対応",
    "作業の依存関係"
  ],
  "glossary": [
    {
      "term": "資源の制約",
      "definition": "各時点で使える人員、設備、時間などの上限。この章では同じ担当者を同時に二つの作業へ割り当てられないことを含みます。"
    },
    {
      "term": "作業の依存関係",
      "definition": "ある作業の開始や終了が、別の作業の結果や時期に左右される関係。"
    },
    {
      "term": "基準計画",
      "definition": "合意した納期、費用、作業範囲などをまとめ、後から状況を比較するために残した計画。必要な変更は承認手続を経ます。"
    },
    {
      "term": "対応を始める条件",
      "definition": "納期に影響する状況が実際に近づいたと分かるよう、日付や進捗などで決めた目安。担当者と対応方法をあらかじめ決めます。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "resource-limit",
      "term": "資源の制約",
      "definition": "各時点で使える人員、設備、時間などの上限。この章では同じ担当者を同時に二つの作業へ割り当てられないことを含みます。"
    },
    {
      "id": "task-dependency",
      "term": "作業の依存関係",
      "definition": "ある作業の開始や終了が、別の作業の結果や時期に左右される関係。"
    },
    {
      "id": "plan-baseline",
      "term": "基準計画",
      "definition": "合意した納期、費用、作業範囲などをまとめ、後から状況を比較するために残した計画。必要な変更は承認手続を経ます。"
    },
    {
      "id": "risk-trigger",
      "term": "対応を始める条件",
      "definition": "納期に影響する状況が実際に近づいたと分かるよう、日付や進捗などで決めた目安。担当者と対応方法をあらかじめ決めます。"
    }
  ]
}
---

## 工程表にある並行作業を、人員の条件で見直す


工程表で二つの仕事を並行にできても、両方に同じ担当者が必要なら、実際には順番に進める場合があります。作業の開始を決めるには、先行作業が終わっていることに加えて、必要な人がその時間に空いていることも確かめます。

先行する仕事の結果を待たなければ次を始められない関係を、<a class="lesson-term" data-lesson-term href="#lesson-term-task-dependency">作業の依存関係</a>といいます。一方、人員や設備を使える量・時間に限りがあることが、<a class="lesson-term" data-lesson-term href="#lesson-term-resource-limit">資源の制約</a>です。依存関係がなくても同じ人を二つの仕事へ同時に割り当てることはできないため、両方を満たす日程を考えます。

ここでいう工数は、担当者が働く量を人数と時間の積で表したものです。一人が三日かかる仕事は3人日ですが、三人に分ければ必ず一日になるとは限りません。順番を変えられない工程、担当者に必要な技能、引継ぎや確認に使う時間があるためです。

期限に間に合わない場合は、応援を入れる、別の仕事の順を変える、内容を調整するなどの案を比較します。各案が実行できる条件と、追加費用、品質への影響、いつまでに判断するかを並べてから選びます。

<span id="resource-feasibility"></span>

## 先に終える仕事と担当者の空きの両方を読む

社内の申込画面を初めて使う人のために、手順書を作ります。1人は1日1作業を担当し、作業の途中で担当者を替えません。前の作業が終わった翌日から後続作業を始めます。休日は考えません。表の条件を見て、いつ公開できるかを計算します。

<figure id="ip-resource-planning-requirements"><div class="table-scroll" tabindex="0" role="region" aria-labelledby="ip-resource-planning-requirements-caption"><table><thead><tr><th scope="col">作業</th><th scope="col">開始に必要な作業</th><th scope="col">日数</th><th scope="col">担当条件</th></tr></thead><tbody><tr><th scope="row">A　対象を決める</th><td>なし</td><td>1</td><td>稲葉</td></tr><tr><th scope="row">B　画面の操作を検証</th><td>A</td><td>3</td><td>石井または応援の野村</td></tr><tr><th scope="row">C　入力の例を検証</th><td>A</td><td>2</td><td>石井</td></tr><tr><th scope="row">D　手順書の表記を整える</th><td>A</td><td>2</td><td>稲葉</td></tr><tr><th scope="row">E　確認して公開する</th><td>B・C・D</td><td>1</td><td>稲葉</td></tr></tbody></table></div><figcaption id="ip-resource-planning-requirements-caption">手順書を公開するまでの作業。所要日数はそれぞれの作業に必要な稼働日です。</figcaption></figure>

Aを1日目に終えると、前の作業だけを見た場合はB・C・Dを2日目に始められます。3日かかるBは4日目に終わり、確認と公開のEは5日目になります。ところが、野村に応援を依頼しなければ、BとCを担当できるのは石井だけです。石井がBを2〜4日目に行うなら、Cに取りかかれるのは5日目。Cが6日目までかかるため、Eは7日目になります。

BとCの順序を入れ替えると、Cは2〜3日目、Bは4〜6日目で、Eはやはり7日目です。BとCはそれぞれ単独で見ると別の経路にありますが、石井一人に3＋2＝5日分の仕事が集まっています。順序を変えても、担当者の負担そのものは減りません。

<figure id="ip-resource-planning-schedule"><div class="table-scroll" tabindex="0" role="region" aria-labelledby="ip-resource-planning-schedule-caption"><table><thead><tr><th scope="col">作業</th><th scope="col">先行関係だけの案</th><th scope="col">応援なし</th><th scope="col">応援あり</th></tr></thead><tbody><tr><th scope="row">A</th><td>1日目</td><td>1日目</td><td>1日目</td></tr><tr><th scope="row">B</th><td>2〜4日目</td><td>2〜4日目</td><td>2〜4日目（野村）</td></tr><tr><th scope="row">C</th><td>2〜3日目</td><td>5〜6日目</td><td>2〜3日目（石井）</td></tr><tr><th scope="row">D</th><td>2〜3日目</td><td>2〜3日目</td><td>2〜3日目</td></tr><tr><th scope="row">E</th><td>5日目</td><td>7日目</td><td>5日目</td></tr></tbody></table></div><figcaption id="ip-resource-planning-schedule-caption">同じ先行関係でも、担当者の空きで日程が変わります。日番号の範囲は両端を含みます。</figcaption></figure>

日程を確かめるときは、作業ごとに前の作業が終わる日を書き、担当者ごとにも使う日を並べます。どちらか片方の表だけを見ると、「Aは終了したが担当者が空いていない」という状況を見落とします。最後に、どの作業がすべて終わるまで公開できないかを確認します。

<span id="resource-alternatives"></span>

## 応援を頼む日は、必要な技能と費用で決める

野村はBを担当でき、1日2万円で3日間応援できます。Cを任せて石井を空ける案は、野村がCの担当条件を満たさないので候補から外れます。野村にBを任せる場合は、石井がCを2〜3日目、稲葉がDを2〜3日目に進められます。野村が2日目から働けばBは4日目に終わり、5日目にEを行えます。

期限が6日目、応援費用の上限が6万円なら、野村が2日目からBを行う案は両方を満たします。3日目からならBは5日目に終わり、6日目に公開できるため、この条件でも間に合います。4日目からでは7日目の公開です。同じ費用でも開始日によって効果が変わります。

<figure id="ip-resource-planning-decisions"><div class="table-scroll" tabindex="0" role="region" aria-labelledby="ip-resource-planning-decisions-caption"><table><thead><tr><th scope="col">案</th><th scope="col">公開日</th><th scope="col">応援費用</th><th scope="col">結論</th></tr></thead><tbody><tr><th scope="row">応援なし</th><td>7日目</td><td>0円</td><td>期限に間に合わない</td></tr><tr><th scope="row">野村が2日目からBを担当</th><td>5日目</td><td>6万円</td><td>期限と費用を満たす</td></tr><tr><th scope="row">野村が4日目からBを担当</th><td>7日目</td><td>6万円</td><td>期限に間に合わない</td></tr></tbody></table></div><figcaption id="ip-resource-planning-decisions-caption">6日目までに公開し、追加費用6万円以下に収めるときの比較。</figcaption></figure>

手順書の品質を守るためにEを必ず1日確保すると決めたなら、期限に間に合わないときもEを勝手に削れません。応援が得られないまま6日目へ近づいたら、許容できる対象範囲を確認して依頼者と相談します。期限、対象、品質のどれを変えるかは、担当者が自分で置き換えてよい条件ではありません。

<span id="worked-management-transfer"></span>

## 応援の到着を待つ間に、誰が何を進められるかを読む

初めの確認Aには一日かかります。Aの後にはBとCがあり、どちらも二日を要します。元の担当者PだけでBとCを行うと、片方を終えてからもう片方に着手します。最後のDは一日で、BとCの完了を待ちます。Dの担当者は常に空いているものとします。

応援Qは開始から三日経った時点で利用可能になり、Cだけを担当できます。Bを担当する技能は持っていません。作業の中断や担当者の交代は行いません。

| 案 | Pの担当作業 | Qの担当作業 | Dの開始→終了 |
| --- | --- | --- | --- |
| 応援なし | Aが0→1、Bが1→3、Cが3→5 | なし | 5→6 |
| BをP、CをQへ | Aが0→1、Bが1→3 | Cが3→5 | 5→6 |
| CをP、BをQへ | Aが0→1、Cが1→3 | Bを担当できない | 実行できない |

応援が来ても、Cは時点3からしか始められないので、二つ目の案の終了も6です。三つ目はQに必要な技能がないため、計算上の並行作業を組めても実行できません。人数が増えることと工期を縮められることを、資料の条件で一つずつ確かめます。

### 応援の条件が一つ変わった場合

Qが時点1からCを担当できるとしたら、二つ目の案はいつ終わるでしょうか。

<details>
<summary>開始条件をそろえて計算する</summary>
<p>Aが終わる時点1から、PのBとQのCを同時に始められます。両方が時点3に終わり、Dは3→4です。全体を6日から4日へ短縮できます。応援の技能は同じでも、利用可能になる時点が結果を変えます。</p>
</details>

<span id="resource-risk-report"></span>

## 見積りと実績の差を、判断できる形で報告する

依頼者と合意した期日や対象を<a class="lesson-term" data-lesson-term href="#lesson-term-plan-baseline">基準計画</a>として残しておくと、予定と現状を比べられます。進捗報告に「順調でない」とだけ書いても、依頼者は何を決めればよいか分かりません。例題では、応援の返事を待つ間も石井は2日目からCを進めます。そのうえで「野村の確保が3日目の開始に間に合わなければ、従来の体制では公開は7日目。追加6万円で3日目からBを担当できれば6日目。対象や品質は変更しない」と、判断期限と影響を示します。

「3日目の開始までに野村を確保できたか」は、<a class="lesson-term" data-lesson-term href="#lesson-term-risk-trigger">対応を始める条件</a>として使えます。可能性の段階で代替案を考えておき、該当したら計画した対応に移ります。例えば、事前の交代要員確保は遅れの可能性を小さくする軽減策です。日程を論じるときは、誰が確認し、いつ依頼者へ連絡し、どの範囲で変更を承認するかまで決めておきます。

<section class="guided-lesson" id="guided-ip-resource-planning" aria-labelledby="ip-resource-planning-guided-title">
<h2 id="ip-resource-planning-guided-title">途中で確認　必要な応援をいつから確保するか</h2>
<p id="ip-resource-planning-guided-prompt">公開を6日目までに終える必要があります。野村がBだけを3日間担当し、ほかの作業は本文の条件と同じです。野村の最も遅い開始日を数字で答えてください。</p>
<form data-guided-practice data-expected="3" data-guided-hint="Eの1日を期限の日に取り、Bの完了をその前日までに置きます。" aria-labelledby="ip-resource-planning-guided-title" aria-describedby="ip-resource-planning-guided-prompt" data-lesson-screen-only>
<fieldset hidden><legend>自分で答える</legend><label for="ip-resource-planning-guided-answer">答え（日目）</label><input class="guided-number" type="text" inputmode="numeric" id="ip-resource-planning-guided-answer" autocomplete="off"><button type="submit" class="button secondary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></fieldset>
<p role="status" data-guided-feedback></p></form>
<details><summary>答えと確認方法を読む</summary><p data-guided-solution>6日目にEを行うので、Bは5日目までに終える必要があります。野村のBは3日間なので3・4・5日目を使います。石井のCと稲葉のDは2〜3日目に終わり、Eを待たせません。</p></details>
</section>

## 総合演習　希望する期限と実際の費用から案を選ぶ

新しい問題です。対象決めを初日に行い、同じ担当者の検証PとQがそれぞれ4日、2日かかります。両方が終わった翌日に別の担当者が公開します。公開は7日目まで。応援者はPだけを担当でき、4日目から空き、1日1万円です。費用4万円までなら承認可能です。期限と費用を同時に満たすかを調べてください。

<details><summary>解答と検算を読む</summary><p>応援なしではPとQの合計6日を2〜7日目に行うので、公開は8日目。応援者が4日目からPを行うと4〜7日目にかかり、Qが早く終わっても公開は8日目です。費用4万円は上限内ですが、期限は満たせません。Pを応援者に任せるなら、遅くとも3〜6日目に作業をする必要があります。応援の空きが変わらなければ、期限の変更などを依頼者と相談します。</p></details>

## 参考資料

- [IPA「ITパスポート試験」シラバス Ver.6.5（項目27 プロジェクトマネジメント）](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)。人員配置、日程、進捗報告に関する活用例を2026年11月16日に確認しました。本章の設定・日程・費用は独自の例です。


<span id="ip-resource-planning-upgrade-foundations"></span>

## 開始できる時点は、前提と担当者の両方で決まる

人員配置では、作業の前提がそろう時点と、必要な技能を持つ人が空く時点の両方を調べます。先行する設計が終わっても、実装担当者が別の仕事をしていれば始められません。担当者が空いていても、必要な設計が未完成なら、正しい前提で作業を進められません。

「同時にできない」という条件がある場合は、どちらを先に行うかを案として作ります。その順序は後続作業の開始を変えるため、二つの作業の日数を足して終わりにせず、最後の確認まで追います。同じ人の稼働時間がどちらも同じでも、別担当者をどれだけ待たせるかで工期が変わることがあります。

### 例題　同じ合計6日の作業でも、順序で2日変わる

準備1日の後、甲がP4日とQ2日を行います。乙はPの結果を受けてR3日を行い、QとRの完了後に別担当者が確認1日を行います。甲がPを先にすると、Pは5日目に終わり、甲はQを進める間に乙がRを開始できます。Qは7日目、Rは8日目に終わり、確認を含め9日です。

Qを先にすると、Pの終了は7日目へ遅れ、乙のRは10日目に終わります。確認の終了は11日目になります。甲のPとQはどちらの案でも合計6日ですが、Rを始められる時点が違います。後続作業へ早く成果を渡す案が、この条件では有利です。

さらにQだけを応援者へ渡して準備直後に並行化しても、P→Rの終了8日目は変わりません。全体は9日のままなので、この案の追加費用を納期短縮の効果として正当化するには別の理由が必要です。応援者が必要な技能を持つか、引継ぎに時間が必要かも含めて比較します。

計画を報告するときは、実施可能な開始時刻、費用、残るリスクを同じ案に対応させます。最短の日程と、別案の安い費用をつなぎ合わせると、実在しない「良い案」を作ってしまいます。以下の演習では、担当者が来られる日や変更費用などを一つずつ加え、同じ条件の案として判断します。

<figure id="ip-resource-planning-assignment-card" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="配置計画票：依存と技能を別欄にする"><table><caption>配置計画票：依存と技能を別欄にする</caption><thead><tr><th scope="col">作業</th><th scope="col">開始に必要な結果</th><th scope="col">担当条件</th></tr></thead><tbody><tr><th scope="row">P：設計</th><td>準備の完了</td><td>甲の設計技能</td></tr><tr><th scope="row">Q：登録</th><td>準備の完了</td><td>原則甲。代替の可否を確認</td></tr><tr><th scope="row">R：実装</th><td>Pの設計完了</td><td>乙が担当可能</td></tr><tr><th scope="row">確認</th><td>QとRの完了</td><td>別の確認担当</td></tr></tbody></table></div><figcaption>配置計画票：依存と技能を別欄にする</figcaption></figure><figure id="ip-resource-planning-person-calendar" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 283" width="480" height="424.5" role="img" aria-label="同じ人のPとQは重ねない。甲Pは1から5,甲Qは5から7,乙Rは5から8,確認は8から9" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="24" text-anchor="start" font-size="16">同じ人のPとQは重ねない</text><line x1="64.0" y1="50" x2="64.0" y2="233" stroke="currentColor" opacity=".16"/><text x="64.0" y="45" text-anchor="middle" font-size="15">0</text><line x1="82.66666666666667" y1="50" x2="82.66666666666667" y2="233" stroke="currentColor" opacity=".16"/><line x1="101.33333333333334" y1="50" x2="101.33333333333334" y2="233" stroke="currentColor" opacity=".16"/><text x="101.33333333333334" y="45" text-anchor="middle" font-size="15">2</text><line x1="120.0" y1="50" x2="120.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="138.66666666666669" y1="50" x2="138.66666666666669" y2="233" stroke="currentColor" opacity=".16"/><text x="138.66666666666669" y="45" text-anchor="middle" font-size="15">4</text><line x1="157.33333333333331" y1="50" x2="157.33333333333331" y2="233" stroke="currentColor" opacity=".16"/><line x1="176.0" y1="50" x2="176.0" y2="233" stroke="currentColor" opacity=".16"/><text x="176.0" y="45" text-anchor="middle" font-size="15">6</text><line x1="194.66666666666666" y1="50" x2="194.66666666666666" y2="233" stroke="currentColor" opacity=".16"/><line x1="213.33333333333334" y1="50" x2="213.33333333333334" y2="233" stroke="currentColor" opacity=".16"/><text x="213.33333333333334" y="45" text-anchor="middle" font-size="15">8</text><line x1="232.0" y1="50" x2="232.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="250.66666666666666" y1="50" x2="250.66666666666666" y2="233" stroke="currentColor" opacity=".16"/><text x="250.66666666666666" y="45" text-anchor="middle" font-size="15">10</text><line x1="269.33333333333337" y1="50" x2="269.33333333333337" y2="233" stroke="currentColor" opacity=".16"/><line x1="288.0" y1="50" x2="288.0" y2="233" stroke="currentColor" opacity=".16"/><text x="288.0" y="45" text-anchor="middle" font-size="15">12</text><text x="12" y="82" text-anchor="start" font-size="15">甲P</text><rect x="82.66666666666667" y="64" width="74.66666666666667" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="124" text-anchor="start" font-size="15">甲Q</text><rect x="157.33333333333331" y="106" width="37.333333333333336" height="24" fill="var(--blue)" stroke="currentColor" /><text x="12" y="166" text-anchor="start" font-size="15">乙R</text><rect x="157.33333333333331" y="148" width="56.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="208" text-anchor="start" font-size="15">確認</text><rect x="213.33333333333334" y="190" width="18.666666666666668" height="24" fill="var(--blue)" stroke="currentColor" /><text x="176" y="263" text-anchor="middle" font-size="14">開始からの日数</text></g></svg><figcaption>色だけでなく作業名と開始・終了を本文で対応させます。Pの後には別担当のRを並行に進められます。</figcaption></figure>

<section class="ip-visual-lab" id="ip-resource-planning-visual-lab" data-ip-lab aria-labelledby="ip-resource-planning-visual-title"><h3 id="ip-resource-planning-visual-title">担当の順序を変え、別担当が待つ時間を見る</h3><p>準備1日後にP4日とQ2日を行い、同じ担当者は二つを同時にできません。Pの後に別担当がR3日を行い、QとRの後に確認1日が必要です。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-resource-planning-choice">変える条件</label><select id="ip-resource-planning-choice" data-ip-lab-choice><option value="0">Pを先、Qを後</option><option value="1">Qを先、Pを後</option><option value="2">Qだけ別担当へ</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="準備1日後にPを1〜5日目、同じ担当のQを5〜7日目へ置きます。別担当のRはP後の5〜8日目。QとRを待つ確認で9日目に終わります。"><figure id="ip-resource-planning-case-0" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 283" width="480" height="424.5" role="img" aria-label="人の空きと、作業の前提を照合。Pは1から5,Qは5から7,Rは5から8,確認は8から9" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="24" text-anchor="start" font-size="16">人の空きと、作業の前提を照合</text><line x1="64.0" y1="50" x2="64.0" y2="233" stroke="currentColor" opacity=".16"/><text x="64.0" y="45" text-anchor="middle" font-size="15">0</text><line x1="82.66666666666667" y1="50" x2="82.66666666666667" y2="233" stroke="currentColor" opacity=".16"/><line x1="101.33333333333334" y1="50" x2="101.33333333333334" y2="233" stroke="currentColor" opacity=".16"/><text x="101.33333333333334" y="45" text-anchor="middle" font-size="15">2</text><line x1="120.0" y1="50" x2="120.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="138.66666666666669" y1="50" x2="138.66666666666669" y2="233" stroke="currentColor" opacity=".16"/><text x="138.66666666666669" y="45" text-anchor="middle" font-size="15">4</text><line x1="157.33333333333331" y1="50" x2="157.33333333333331" y2="233" stroke="currentColor" opacity=".16"/><line x1="176.0" y1="50" x2="176.0" y2="233" stroke="currentColor" opacity=".16"/><text x="176.0" y="45" text-anchor="middle" font-size="15">6</text><line x1="194.66666666666666" y1="50" x2="194.66666666666666" y2="233" stroke="currentColor" opacity=".16"/><line x1="213.33333333333334" y1="50" x2="213.33333333333334" y2="233" stroke="currentColor" opacity=".16"/><text x="213.33333333333334" y="45" text-anchor="middle" font-size="15">8</text><line x1="232.0" y1="50" x2="232.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="250.66666666666666" y1="50" x2="250.66666666666666" y2="233" stroke="currentColor" opacity=".16"/><text x="250.66666666666666" y="45" text-anchor="middle" font-size="15">10</text><line x1="269.33333333333337" y1="50" x2="269.33333333333337" y2="233" stroke="currentColor" opacity=".16"/><line x1="288.0" y1="50" x2="288.0" y2="233" stroke="currentColor" opacity=".16"/><text x="288.0" y="45" text-anchor="middle" font-size="15">12</text><text x="12" y="82" text-anchor="start" font-size="15">P</text><rect x="82.66666666666667" y="64" width="74.66666666666667" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="124" text-anchor="start" font-size="15">Q</text><rect x="157.33333333333331" y="106" width="37.333333333333336" height="24" fill="var(--blue)" stroke="currentColor" /><text x="12" y="166" text-anchor="start" font-size="15">R</text><rect x="157.33333333333331" y="148" width="56.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="208" text-anchor="start" font-size="15">確認</text><rect x="213.33333333333334" y="190" width="18.666666666666668" height="24" fill="var(--blue)" stroke="currentColor" /><text x="176" y="263" text-anchor="middle" font-size="14">開始からの日数</text></g></svg><figcaption>Pを先に行う</figcaption></figure><p>準備1日後にPを1〜5日目、同じ担当のQを5〜7日目へ置きます。別担当のRはP後の5〜8日目。QとRを待つ確認で9日目に終わります。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="Qを1〜3日目、Pを3〜7日目へ置くと、Rは7〜10日目まで始められません。最後の確認で11日目です。" hidden><figure id="ip-resource-planning-case-1" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 283" width="480" height="424.5" role="img" aria-label="人の空きと、作業の前提を照合。Qは1から3,Pは3から7,Rは7から10,確認は10から11" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="24" text-anchor="start" font-size="16">人の空きと、作業の前提を照合</text><line x1="64.0" y1="50" x2="64.0" y2="233" stroke="currentColor" opacity=".16"/><text x="64.0" y="45" text-anchor="middle" font-size="15">0</text><line x1="82.66666666666667" y1="50" x2="82.66666666666667" y2="233" stroke="currentColor" opacity=".16"/><line x1="101.33333333333334" y1="50" x2="101.33333333333334" y2="233" stroke="currentColor" opacity=".16"/><text x="101.33333333333334" y="45" text-anchor="middle" font-size="15">2</text><line x1="120.0" y1="50" x2="120.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="138.66666666666669" y1="50" x2="138.66666666666669" y2="233" stroke="currentColor" opacity=".16"/><text x="138.66666666666669" y="45" text-anchor="middle" font-size="15">4</text><line x1="157.33333333333331" y1="50" x2="157.33333333333331" y2="233" stroke="currentColor" opacity=".16"/><line x1="176.0" y1="50" x2="176.0" y2="233" stroke="currentColor" opacity=".16"/><text x="176.0" y="45" text-anchor="middle" font-size="15">6</text><line x1="194.66666666666666" y1="50" x2="194.66666666666666" y2="233" stroke="currentColor" opacity=".16"/><line x1="213.33333333333334" y1="50" x2="213.33333333333334" y2="233" stroke="currentColor" opacity=".16"/><text x="213.33333333333334" y="45" text-anchor="middle" font-size="15">8</text><line x1="232.0" y1="50" x2="232.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="250.66666666666666" y1="50" x2="250.66666666666666" y2="233" stroke="currentColor" opacity=".16"/><text x="250.66666666666666" y="45" text-anchor="middle" font-size="15">10</text><line x1="269.33333333333337" y1="50" x2="269.33333333333337" y2="233" stroke="currentColor" opacity=".16"/><line x1="288.0" y1="50" x2="288.0" y2="233" stroke="currentColor" opacity=".16"/><text x="288.0" y="45" text-anchor="middle" font-size="15">12</text><text x="12" y="82" text-anchor="start" font-size="15">Q</text><rect x="82.66666666666667" y="64" width="37.333333333333336" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="124" text-anchor="start" font-size="15">P</text><rect x="120.0" y="106" width="74.66666666666667" height="24" fill="var(--blue)" stroke="currentColor" /><text x="12" y="166" text-anchor="start" font-size="15">R</text><rect x="194.66666666666666" y="148" width="56.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="208" text-anchor="start" font-size="15">確認</text><rect x="250.66666666666666" y="190" width="18.666666666666668" height="24" fill="var(--blue)" stroke="currentColor" /><text x="176" y="263" text-anchor="middle" font-size="14">開始からの日数</text></g></svg><figcaption>Qを先に行う</figcaption></figure><p>Qを1〜3日目、Pを3〜7日目へ置くと、Rは7〜10日目まで始められません。最後の確認で11日目です。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="Qを並行にしても、P→Rが8日目まで必要で、全体9日は変わりません。この条件では応援を増やすだけでは短縮できません。" hidden><figure id="ip-resource-planning-case-2" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 283" width="480" height="424.5" role="img" aria-label="人の空きと、作業の前提を照合。Pは1から5,Qは1から3,Rは5から8,確認は8から9" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="24" text-anchor="start" font-size="16">人の空きと、作業の前提を照合</text><line x1="64.0" y1="50" x2="64.0" y2="233" stroke="currentColor" opacity=".16"/><text x="64.0" y="45" text-anchor="middle" font-size="15">0</text><line x1="82.66666666666667" y1="50" x2="82.66666666666667" y2="233" stroke="currentColor" opacity=".16"/><line x1="101.33333333333334" y1="50" x2="101.33333333333334" y2="233" stroke="currentColor" opacity=".16"/><text x="101.33333333333334" y="45" text-anchor="middle" font-size="15">2</text><line x1="120.0" y1="50" x2="120.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="138.66666666666669" y1="50" x2="138.66666666666669" y2="233" stroke="currentColor" opacity=".16"/><text x="138.66666666666669" y="45" text-anchor="middle" font-size="15">4</text><line x1="157.33333333333331" y1="50" x2="157.33333333333331" y2="233" stroke="currentColor" opacity=".16"/><line x1="176.0" y1="50" x2="176.0" y2="233" stroke="currentColor" opacity=".16"/><text x="176.0" y="45" text-anchor="middle" font-size="15">6</text><line x1="194.66666666666666" y1="50" x2="194.66666666666666" y2="233" stroke="currentColor" opacity=".16"/><line x1="213.33333333333334" y1="50" x2="213.33333333333334" y2="233" stroke="currentColor" opacity=".16"/><text x="213.33333333333334" y="45" text-anchor="middle" font-size="15">8</text><line x1="232.0" y1="50" x2="232.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="250.66666666666666" y1="50" x2="250.66666666666666" y2="233" stroke="currentColor" opacity=".16"/><text x="250.66666666666666" y="45" text-anchor="middle" font-size="15">10</text><line x1="269.33333333333337" y1="50" x2="269.33333333333337" y2="233" stroke="currentColor" opacity=".16"/><line x1="288.0" y1="50" x2="288.0" y2="233" stroke="currentColor" opacity=".16"/><text x="288.0" y="45" text-anchor="middle" font-size="15">12</text><text x="12" y="82" text-anchor="start" font-size="15">P</text><rect x="82.66666666666667" y="64" width="74.66666666666667" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="124" text-anchor="start" font-size="15">Q</text><rect x="82.66666666666667" y="106" width="37.333333333333336" height="24" fill="var(--blue)" stroke="currentColor" /><text x="12" y="166" text-anchor="start" font-size="15">R</text><rect x="157.33333333333331" y="148" width="56.0" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="208" text-anchor="start" font-size="15">確認</text><rect x="213.33333333333334" y="190" width="18.666666666666668" height="24" fill="var(--blue)" stroke="currentColor" /><text x="176" y="263" text-anchor="middle" font-size="14">開始からの日数</text></g></svg><figcaption>Qを別の担当へ</figcaption></figure><p>Qを並行にしても、P→Rが8日目まで必要で、全体9日は変わりません。この条件では応援を増やすだけでは短縮できません。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>Pを先、Qを後</dt><dd>準備1日後にPを1〜5日目、同じ担当のQを5〜7日目へ置きます。別担当のRはP後の5〜8日目。QとRを待つ確認で9日目に終わります。</dd><dt>Qを先、Pを後</dt><dd>Qを1〜3日目、Pを3〜7日目へ置くと、Rは7〜10日目まで始められません。最後の確認で11日目です。</dd><dt>Qだけ別担当へ</dt><dd>Qを並行にしても、P→Rが8日目まで必要で、全体9日は変わりません。この条件では応援を増やすだけでは短縮できません。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>
