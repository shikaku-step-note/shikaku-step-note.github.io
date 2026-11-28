---
{
  "stableId": "ip-reading-project-plans",
  "qualification": "it-passport",
  "title": "工程計画の読解演習：期限までに終わる案を選ぶ",
  "description": "工程表の前進計算・後退計算、作業の余裕、短縮案の比較を練習します。同じ経路の余裕を二つの作業で使う場合も、具体的な日数から確かめます。",
  "unit": 10,
  "order": 30,
  "minutes": 85,
  "syllabus": [
    27
  ],
  "prerequisite": "「プロジェクトマネジメント」の依存関係とクリティカルパスを先に学びます。",
  "keywords": [
    "工程表",
    "クリティカルパス",
    "余裕",
    "工期短縮"
  ],
  "objectives": [
    "前進計算と後退計算を行う",
    "複数の短縮案を比較し、短縮後の経路を確かめる"
  ],
  "glossary": [],
  "sample": false,
  "updated": "2026-11-28",
  "inlineGlossary": [
    {
      "id": "forward-pass",
      "term": "前進計算",
      "definition": "開始地点から順に、各作業が最も早く始まり、終わる時点を求めます。合流点では前提作業の完了時点のうち最も遅いものを使います。"
    },
    {
      "id": "backward-pass",
      "term": "後退計算",
      "definition": "終了期限から逆にたどり、各作業を遅くともいつ始め、終える必要があるかを求めます。"
    },
    {
      "id": "critical-path",
      "term": "クリティカルパス",
      "definition": "依存する作業をつないだ経路のうち、所要時間が最長の経路です。人員の競合などがなければ、全体の最短工期を決めます。"
    },
    {
      "id": "slack",
      "term": "余裕",
      "definition": "全体の完了時点を遅らせずに、その作業をどれだけ遅らせられるかを示す時間です。"
    }
  ]
}
---

## 日数の足し方は作業のつながりで決まる


工程計画の読解では、仕事が並ぶ順と、完了を待たなければならない関係を区別します。後続作業が前の仕事の結果を使うなら、その結果がそろうまで始められません。複数の結果を待つ作業では、一つの仕事が早く終わっても、最後の結果が届く時点まで待ちます。

先行作業の終了時点の最大値を使うと、後続作業の最も早い開始時点が分かります。始点から進める前進計算で全体の最短工期を求めたら、今度は目標の完了時点から後退計算を行い、後続作業を遅らせない期限を求めます。両方を比べると、ある作業を何日遅らせられるかを判断できます。

施設の予約システムを更新します。調査の後に画面と台帳を別々に作り、両方が終わってから接続を確認します。人員と機器は作業同士で取り合わず、始められる作業はすぐ始められるとします。開始時点を0日とし、4日間の作業を開始すると時点4で終わる数え方を使います。

| 作業 | 日数 | 待つ作業 |
| --- | ---: | --- |
| A 調査 | 3 | なし |
| B 画面 | 4 | A |
| C 台帳 | 6 | A |
| D 画面確認 | 3 | B |
| E 接続確認 | 2 | C、D |

<figure id="ip-reading-project-plans-project-paths"><svg viewBox="0 0 340 133" width="340" height="133" role="img" aria-label="AからBとCへ分岐し、Bの後にD。CとDがEに合流。B側が7日、C側が6日。" style="max-width:100%;height:auto"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M60 65L101 32l-7 2m7-2-4 7m-37 26 41 35-7-2m7 2-4-7m58-61h30l-5-4m5 4-5 4m58-4 36 33-7-2m7 2-4-7m-115 42 119-35-7 0m7 0-5 5"/></g><g fill="currentColor" font-size="15" text-anchor="middle"><text x="37" y="72">A 3日</text><text x="129" y="38">B 4日</text><text x="129" y="106">C 6日</text><text x="214" y="38">D 3日</text><text x="307" y="72">E 2日</text></g></svg><figcaption>合流点Eは、台帳Cと画面確認Dの両方を待ちます。下側だけを先に終えてもEは始まりません。</figcaption></figure>

## 最短日数と余裕を求める

<a class="lesson-term" data-lesson-term href="#lesson-term-forward-pass">前進計算</a>では、直前作業が全て終わる時点を求めます。Aは時点3で終わります。Bは時点3から7、Cは時点3から9、Dは時点7から10です。Eは最大値の10から始めて12で終わります。A–B–D–Eが12日、A–C–Eが11日です。全作業を直列に足すと18日になり、並行作業を見落とします。

<a class="lesson-term" data-lesson-term href="#lesson-term-backward-pass">後退計算</a>では期限の時点12から戻ります。Eは時点10までに始める必要があります。Dは時点7まで、Bは時点3までに始めます。Cは時点4までに始めれば、6日かかってもEの開始に間に合います。AはBとCの早い方に間に合う必要があるので、時点3までに終えます。

| 作業 | 最早開始 | 最遅開始 | 全体の完了を遅らせない<a class="lesson-term" data-lesson-term href="#lesson-term-slack">余裕</a> |
| --- | ---: | ---: | ---: |
| A | 0 | 0 | 0 |
| B | 3 | 3 | 0 |
| C | 3 | 4 | 1日 |
| D | 7 | 7 | 0 |
| E | 10 | 10 | 0 |

合流の前進計算は最大値、分岐の後退計算は最小値を選びます。前者は全ての前提の終了を待つため、後者は一番早い締切を守るためです。

## 工期を縮めたら最長経路を計算し直す

期限が時点10に前倒しになりました。Bは最大2日、Cは最大1日まで短縮できます。Dは変更しません。

- Bだけを2日短縮すると、A–B–D–Eは10日、A–C–Eは11日です。全体は11日で、期限を満たしません。
- Bを2日、Cを1日短縮すると両経路が10日です。期限を満たし、どちらの経路も遅らせられません。
- Bを1日、Cを1日短縮してもB側は11日なので間に合いません。

「元の<a class="lesson-term" data-lesson-term href="#lesson-term-critical-path">クリティカルパス</a>を2日縮めたから全体も2日縮まる」とすると、途中で別の経路が全体を決めることを見落とします。短縮案ごとに全部の経路を照合し、必要なら品質や追加費用も別に比較します。この例では費用資料がないので、最も安い案までは判断できません。

### 短縮費用まで比べる

別の案件では、同時に進む二つの経路が14日と12日で、期限は11日です。前者は1日につき2万円で最大4日、後者は1日につき3万円で最大2日短縮できます。作業を短縮しても、ほかの経路の日数や品質は変わらないとします。期限に間に合わせるには、前者を最低3日、後者を最低1日短縮します。費用は3×2万円＋1×3万円＝9万円です。いずれの経路も必要日数を超えて短縮すれば費用だけが増えるので、これが最小です。作業を両経路で共有する場合は、一つの短縮が両方に効くことがあるので、経路別に費用を足す前に依存関係を見直します。

<span id="ip-reading-project-plans-new-worked-example"></span>

### 共通作業の短縮は、通過する経路に効く

一つの作業を複数の経路が通ると、その作業の短縮は、通過する経路のすべてに影響します。費用は作業そのものにかかるので、経路がいくつあっても、その作業の短縮分は一度だけ数えます。案の比較では、変更した日数をすべての経路に反映し、最長経路と費用の両方を確かめます。

例えば、共通の準備Aが3日、その後に分かれるBが6日、Cが5日、最後の共通の確認Dが2日だとします。全体は最長のA–B–Dで11日です。期限を時点9に設定した場合、Aを2日短縮できるなら、B側は9日、C側は8日になります。Bだけを2日短縮しても、C側が10日残るため、期限には間に合いません。

<figure id="ip-reading-project-plans-worked-evidence">
<figcaption id="ip-reading-project-plans-worked-evidence-caption">短縮した作業を通る経路に日数を反映</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-reading-project-plans-worked-evidence-caption">
<table>
  <thead>
    <tr><th scope="col">案</th><th scope="col">経路の日数と期限</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">変更なし</th><td>B側は3＋6＋2＝11日、C側は3＋5＋2＝10日。</td></tr>
    <tr><th scope="row">共通のAを2日短縮</th><td>B側9日、C側8日。どちらも期限の9日以内。</td></tr>
    <tr><th scope="row">Bだけを2日短縮</th><td>B側9日、C側10日。C側を待つため期限を超える。</td></tr>
  </tbody>
</table>
</div>
</figure>

担当者が二つの作業を同時に進められない場合は、[工程表と人員配置](/qualifications/it-passport/ip-resource-planning/)で、先行作業と人員の両方から開始日を決めます。

<section class="guided-lesson" id="guided-ip-reading-project-plans" aria-labelledby="guided-ip-reading-project-plans-title">
<h3 id="guided-ip-reading-project-plans-title">途中で確認　共通作業を短縮した後の完了日</h3>
<p id="guided-ip-reading-project-plans-prompt">共通の準備は4日、並行作業は上の経路に5日、下の経路に6日、共通の最終確認は2日です。準備を2日、下の経路だけをさらに2日短縮すると、全体は何日になりますか。</p>
<form data-guided-practice data-expected="9" data-guided-hint="準備を両方の経路で2日に置き換えます。下だけが短くなっても、上が合流を待たせることがあります。" aria-labelledby="guided-ip-reading-project-plans-title" aria-describedby="guided-ip-reading-project-plans-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-ip-reading-project-plans-input">答え（日）</label> <input id="guided-ip-reading-project-plans-input" name="answer" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>短縮後の準備は2日。上の経路は2＋5＋2＝9日、下の経路は2＋4＋2＝8日です。合流では両方の完了を待つため、上の経路が決める9日で終わります。</p>
</details>
</section>

<span id="worked-management-transfer"></span>

## 同じ余裕を、別々の作業で二重に使わない

二日で終わるAの後に、二日のBと二日のCが直列につながり、その後のDが二日かかるとします。別の経路には、Aの後に五日のEがあり、DはCとEの両方の完了を待ちます。

| 経路 | 作業日数の合計 | 全体九日との差 |
| --- | ---: | ---: |
| A→B→C→D | 2＋2＋2＋2＝8日 | 1日 |
| A→E→D | 2＋5＋2＝9日 | 0日 |

BとCのある経路は、全体の終了まで一日の余裕があります。Bだけが一日遅れる場合も、Cだけが一日遅れる場合も、この余裕を使えます。しかしBとCを両方とも一日ずつ遅らせると、この経路は10日となり、全体の予定も一日遅れます。同じ経路の余裕を、それぞれの仕事が独立して使えると考えないようにしましょう。

### 追加された遅れから、終了日を求める

Bに半日、Cに一日の遅れが生じました。Dに必要な期間もほかの経路も変わりません。全体は何日で終わるでしょうか。

<details>
<summary>計算と理由を読む</summary>
<p>BとCの経路は8＋0.5＋1＝9.5日です。Eの経路は9日のままなので、全体は9.5日になります。元の一日の余裕を超えた半日だけ、全体が遅れます。</p>
</details>

## 新しい条件で解く

Aが2日、Bが7日、Cが4日、Dが2日、Eが1日になったとします。つながりは冒頭の表と同じで、Aの後にBとC、Bの後にD、CとDの両方の完了後にEです。Bを4日短縮できる場合、全体は何日縮まりますか。

<details><summary>途中の計算を確認する</summary><p>当初はA–B–D–Eが2＋7＋2＋1＝12日、A–C–Eが2＋4＋1＝7日です。Bを4日短縮するとB側は8日、C側は7日。全体は12日から8日へ4日縮まります。この例では短縮後もB側が最長です。Cが6日ならC側は9日となり、全体の短縮は3日にとどまります。</p></details>

## 解き直すときの確認

各作業が何を待つかを書き出します。前進で最短日数、後退で余裕を計算し、短縮案では作業時間を置き換えて合流点を再計算します。


<span id="ip-reading-project-plans-upgrade-foundations"></span>

## 余裕は、後続作業の期限から逆算して求める

作業の余裕とは、全体の完成を遅らせずに、その作業をどれだけ遅らせられるかを示す長さです。担当者が自由に休める日数という意味ではありません。後続作業がその結果を必要とする時点までに、終了できるかという関係から決まります。

前進計算では、各作業の最も早い開始・終了を求めます。合流点は前の作業がすべてそろう必要があるため、終了時点の最大値を使います。後退計算では、完成の期限から逆にたどり、遅くともいつ始める必要があるかを求めます。分岐した先で複数の作業が待つ場合には、最も早い期限を守る必要があります。

### 小さな工程で、前進と後退を一組にする

A2日の後にB4日とC2日、両方の後にD2日を行います。最早の完了はAが2、Bが6、Cが4、Dが8日目です。8日目完成を守るにはDを6日目に始めるので、BもCも6日目までに終えなければなりません。Bは4日かかるため最遅開始2、Cは2日なので最遅開始4です。

Cの最早開始2と最遅開始4の差が、2日の余裕になります。Cが2日遅れても全体が変わらない理由は、DがもともとBを待っていたからです。Cが3日遅れると、その待ちに吸収できる2日を超え、Dの開始も1日遅れます。遅延の全日数を、そのまま全体の遅れへ足すわけではありません。

実際の工程表では、複数の仕事が同じ経路の余裕を共有することがあります。同じ2日を前の作業でも後の作業でも別々に使える、と考えると期限を超えるため、変更を反映した終了時点から再計算します。以下の読解演習では、基本の前進・後退に加え、短縮案や複数の遅れを資料から判定します。

<figure id="ip-reading-project-plans-calendar" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 283" width="480" height="424.5" role="img" aria-label="余裕がある作業と、待つ作業。Aは0から2,Bは2から6,Cは2から4,Dは6から8" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="24" text-anchor="start" font-size="16">余裕がある作業と、待つ作業</text><line x1="64.0" y1="50" x2="64.0" y2="233" stroke="currentColor" opacity=".16"/><text x="64.0" y="45" text-anchor="middle" font-size="15">0</text><line x1="86.4" y1="50" x2="86.4" y2="233" stroke="currentColor" opacity=".16"/><line x1="108.8" y1="50" x2="108.8" y2="233" stroke="currentColor" opacity=".16"/><text x="108.8" y="45" text-anchor="middle" font-size="15">2</text><line x1="131.2" y1="50" x2="131.2" y2="233" stroke="currentColor" opacity=".16"/><line x1="153.6" y1="50" x2="153.6" y2="233" stroke="currentColor" opacity=".16"/><text x="153.6" y="45" text-anchor="middle" font-size="15">4</text><line x1="176.0" y1="50" x2="176.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="198.4" y1="50" x2="198.4" y2="233" stroke="currentColor" opacity=".16"/><text x="198.4" y="45" text-anchor="middle" font-size="15">6</text><line x1="220.8" y1="50" x2="220.8" y2="233" stroke="currentColor" opacity=".16"/><line x1="243.2" y1="50" x2="243.2" y2="233" stroke="currentColor" opacity=".16"/><text x="243.2" y="45" text-anchor="middle" font-size="15">8</text><line x1="265.6" y1="50" x2="265.6" y2="233" stroke="currentColor" opacity=".16"/><line x1="288.0" y1="50" x2="288.0" y2="233" stroke="currentColor" opacity=".16"/><text x="288.0" y="45" text-anchor="middle" font-size="15">10</text><text x="12" y="82" text-anchor="start" font-size="15">A</text><rect x="64.0" y="64" width="44.8" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="124" text-anchor="start" font-size="15">B</text><rect x="108.8" y="106" width="89.6" height="24" fill="var(--blue)" stroke="currentColor" /><text x="12" y="166" text-anchor="start" font-size="15">C</text><rect x="108.8" y="148" width="44.8" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="208" text-anchor="start" font-size="15">D</text><rect x="198.4" y="190" width="44.8" height="24" fill="var(--blue)" stroke="currentColor" /><text x="176" y="263" text-anchor="middle" font-size="14">開始からの日数</text></g></svg><figcaption>この図の独立例では、Cが4日目に終わってもDはBの6日目まで待ちます。棒の空白を、必要な作業がない期間と混同しないようにします。</figcaption></figure><figure id="ip-reading-project-plans-float-sheet" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="後退計算の記録：完了8日目を守る条件"><table><caption>後退計算の記録：完了8日目を守る条件</caption><thead><tr><th scope="col">作業</th><th scope="col">最早開始</th><th scope="col">最遅開始</th><th scope="col">余裕</th></tr></thead><tbody><tr><th scope="row">D</th><td>6</td><td>6</td><td>0</td></tr><tr><th scope="row">B</th><td>2</td><td>2</td><td>0</td></tr><tr><th scope="row">C</th><td>2</td><td>4</td><td>2</td></tr><tr><th scope="row">A</th><td>0</td><td>0</td><td>0</td></tr></tbody></table></div><figcaption>後退計算の記録：完了8日目を守る条件</figcaption></figure>

<section class="ip-visual-lab" id="ip-reading-project-plans-visual-lab" data-ip-lab aria-labelledby="ip-reading-project-plans-visual-title"><h3 id="ip-reading-project-plans-visual-title">余裕の内側と外側で、後続の開始がどう変わるか</h3><p>A2日の後にB4日、C2日を並行し、両方の後にD2日を行う例です。Cの開始だけを動かし、Dの棒が動く条件を確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label><input type="radio" name="ip-reading-project-plans-case" data-ip-lab-choice value="0" checked> 基準：Cは2日目開始</label><label><input type="radio" name="ip-reading-project-plans-case" data-ip-lab-choice value="1"> Cを2日遅らせる</label><label><input type="radio" name="ip-reading-project-plans-case" data-ip-lab-choice value="2"> Cを3日遅らせる</label></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="Bは6日目、Cは4日目に終わり、Dは6〜8日目。Cには合流まで2日の余裕があります。"><figure id="ip-reading-project-plans-case-0" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 283" width="480" height="424.5" role="img" aria-label="作業期間と合流待ちを読む。Aは0から2,Bは2から6,Cは2から4,Dは6から8" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="24" text-anchor="start" font-size="16">作業期間と合流待ちを読む</text><line x1="64.0" y1="50" x2="64.0" y2="233" stroke="currentColor" opacity=".16"/><text x="64.0" y="45" text-anchor="middle" font-size="15">0</text><line x1="86.4" y1="50" x2="86.4" y2="233" stroke="currentColor" opacity=".16"/><line x1="108.8" y1="50" x2="108.8" y2="233" stroke="currentColor" opacity=".16"/><text x="108.8" y="45" text-anchor="middle" font-size="15">2</text><line x1="131.2" y1="50" x2="131.2" y2="233" stroke="currentColor" opacity=".16"/><line x1="153.6" y1="50" x2="153.6" y2="233" stroke="currentColor" opacity=".16"/><text x="153.6" y="45" text-anchor="middle" font-size="15">4</text><line x1="176.0" y1="50" x2="176.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="198.4" y1="50" x2="198.4" y2="233" stroke="currentColor" opacity=".16"/><text x="198.4" y="45" text-anchor="middle" font-size="15">6</text><line x1="220.8" y1="50" x2="220.8" y2="233" stroke="currentColor" opacity=".16"/><line x1="243.2" y1="50" x2="243.2" y2="233" stroke="currentColor" opacity=".16"/><text x="243.2" y="45" text-anchor="middle" font-size="15">8</text><line x1="265.6" y1="50" x2="265.6" y2="233" stroke="currentColor" opacity=".16"/><line x1="288.0" y1="50" x2="288.0" y2="233" stroke="currentColor" opacity=".16"/><text x="288.0" y="45" text-anchor="middle" font-size="15">10</text><text x="12" y="82" text-anchor="start" font-size="15">A</text><rect x="64.0" y="64" width="44.8" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="124" text-anchor="start" font-size="15">B</text><rect x="108.8" y="106" width="89.6" height="24" fill="var(--blue)" stroke="currentColor" /><text x="12" y="166" text-anchor="start" font-size="15">C</text><rect x="108.8" y="148" width="44.8" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="208" text-anchor="start" font-size="15">D</text><rect x="198.4" y="190" width="44.8" height="24" fill="var(--blue)" stroke="currentColor" /><text x="176" y="263" text-anchor="middle" font-size="14">開始からの日数</text></g></svg><figcaption>基準計画</figcaption></figure><p>Bは6日目、Cは4日目に終わり、Dは6〜8日目。Cには合流まで2日の余裕があります。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="Cは6日目に終わるため、Dの開始6日目と全体8日目は変わりません。この案ではCの余裕を使い切ります。" hidden><figure id="ip-reading-project-plans-case-1" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 283" width="480" height="424.5" role="img" aria-label="作業期間と合流待ちを読む。Aは0から2,Bは2から6,Cは4から6,Dは6から8" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="24" text-anchor="start" font-size="16">作業期間と合流待ちを読む</text><line x1="64.0" y1="50" x2="64.0" y2="233" stroke="currentColor" opacity=".16"/><text x="64.0" y="45" text-anchor="middle" font-size="15">0</text><line x1="86.4" y1="50" x2="86.4" y2="233" stroke="currentColor" opacity=".16"/><line x1="108.8" y1="50" x2="108.8" y2="233" stroke="currentColor" opacity=".16"/><text x="108.8" y="45" text-anchor="middle" font-size="15">2</text><line x1="131.2" y1="50" x2="131.2" y2="233" stroke="currentColor" opacity=".16"/><line x1="153.6" y1="50" x2="153.6" y2="233" stroke="currentColor" opacity=".16"/><text x="153.6" y="45" text-anchor="middle" font-size="15">4</text><line x1="176.0" y1="50" x2="176.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="198.4" y1="50" x2="198.4" y2="233" stroke="currentColor" opacity=".16"/><text x="198.4" y="45" text-anchor="middle" font-size="15">6</text><line x1="220.8" y1="50" x2="220.8" y2="233" stroke="currentColor" opacity=".16"/><line x1="243.2" y1="50" x2="243.2" y2="233" stroke="currentColor" opacity=".16"/><text x="243.2" y="45" text-anchor="middle" font-size="15">8</text><line x1="265.6" y1="50" x2="265.6" y2="233" stroke="currentColor" opacity=".16"/><line x1="288.0" y1="50" x2="288.0" y2="233" stroke="currentColor" opacity=".16"/><text x="288.0" y="45" text-anchor="middle" font-size="15">10</text><text x="12" y="82" text-anchor="start" font-size="15">A</text><rect x="64.0" y="64" width="44.8" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="124" text-anchor="start" font-size="15">B</text><rect x="108.8" y="106" width="89.6" height="24" fill="var(--blue)" stroke="currentColor" /><text x="12" y="166" text-anchor="start" font-size="15">C</text><rect x="153.6" y="148" width="44.8" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="208" text-anchor="start" font-size="15">D</text><rect x="198.4" y="190" width="44.8" height="24" fill="var(--blue)" stroke="currentColor" /><text x="176" y="263" text-anchor="middle" font-size="14">開始からの日数</text></g></svg><figcaption>Cを2日遅らせる</figcaption></figure><p>Cは6日目に終わるため、Dの開始6日目と全体8日目は変わりません。この案ではCの余裕を使い切ります。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="Cの終了は7日目。Bが6日目に終わっても、Dは7日目まで待ちます。余裕を超えた1日だけ全体が延びて9日です。" hidden><figure id="ip-reading-project-plans-case-2" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 283" width="480" height="424.5" role="img" aria-label="作業期間と合流待ちを読む。Aは0から2,Bは2から6,Cは5から7,Dは7から9" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="24" text-anchor="start" font-size="16">作業期間と合流待ちを読む</text><line x1="64.0" y1="50" x2="64.0" y2="233" stroke="currentColor" opacity=".16"/><text x="64.0" y="45" text-anchor="middle" font-size="15">0</text><line x1="86.4" y1="50" x2="86.4" y2="233" stroke="currentColor" opacity=".16"/><line x1="108.8" y1="50" x2="108.8" y2="233" stroke="currentColor" opacity=".16"/><text x="108.8" y="45" text-anchor="middle" font-size="15">2</text><line x1="131.2" y1="50" x2="131.2" y2="233" stroke="currentColor" opacity=".16"/><line x1="153.6" y1="50" x2="153.6" y2="233" stroke="currentColor" opacity=".16"/><text x="153.6" y="45" text-anchor="middle" font-size="15">4</text><line x1="176.0" y1="50" x2="176.0" y2="233" stroke="currentColor" opacity=".16"/><line x1="198.4" y1="50" x2="198.4" y2="233" stroke="currentColor" opacity=".16"/><text x="198.4" y="45" text-anchor="middle" font-size="15">6</text><line x1="220.8" y1="50" x2="220.8" y2="233" stroke="currentColor" opacity=".16"/><line x1="243.2" y1="50" x2="243.2" y2="233" stroke="currentColor" opacity=".16"/><text x="243.2" y="45" text-anchor="middle" font-size="15">8</text><line x1="265.6" y1="50" x2="265.6" y2="233" stroke="currentColor" opacity=".16"/><line x1="288.0" y1="50" x2="288.0" y2="233" stroke="currentColor" opacity=".16"/><text x="288.0" y="45" text-anchor="middle" font-size="15">10</text><text x="12" y="82" text-anchor="start" font-size="15">A</text><rect x="64.0" y="64" width="44.8" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="124" text-anchor="start" font-size="15">B</text><rect x="108.8" y="106" width="89.6" height="24" fill="var(--blue)" stroke="currentColor" /><text x="12" y="166" text-anchor="start" font-size="15">C</text><rect x="176.0" y="148" width="44.8" height="24" fill="var(--mint)" stroke="currentColor" /><text x="12" y="208" text-anchor="start" font-size="15">D</text><rect x="220.8" y="190" width="44.8" height="24" fill="var(--blue)" stroke="currentColor" /><text x="176" y="263" text-anchor="middle" font-size="14">開始からの日数</text></g></svg><figcaption>Cを3日遅らせる</figcaption></figure><p>Cの終了は7日目。Bが6日目に終わっても、Dは7日目まで待ちます。余裕を超えた1日だけ全体が延びて9日です。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>基準：Cは2日目開始</dt><dd>Bは6日目、Cは4日目に終わり、Dは6〜8日目。Cには合流まで2日の余裕があります。</dd><dt>Cを2日遅らせる</dt><dd>Cは6日目に終わるため、Dの開始6日目と全体8日目は変わりません。この案ではCの余裕を使い切ります。</dd><dt>Cを3日遅らせる</dt><dd>Cの終了は7日目。Bが6日目に終わっても、Dは7日目まで待ちます。余裕を超えた1日だけ全体が延びて9日です。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>
