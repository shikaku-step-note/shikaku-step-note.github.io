---
{
  "stableId": "bb2-opening-balances",
  "qualification": "boki-beginner",
  "title": "前月の残高を引き継ぎ、二か月の試算表を照合する",
  "description": "前月末と当月初をつなぎ、当月だけの取引額と月末残高を区別します。資料の日付を見比べ、月をまたいだ誤記や記入漏れを見つけます。",
  "order": 31,
  "minutes": 90,
  "sample": false,
  "unit": 6,
  "subject": "basics",
  "syllabus": [
    3
  ],
  "scopeLabel": "2026年度適用範囲に基づく独自教材（2027年3月31日までの範囲）",
  "updated": "2026-12-02",
  "objectives": [
    "前月末と当月初の対応を確かめ、引き継ぐ額と当月に起きた取引を区別する",
    "二つの試算表と当月仕訳を照合し、当月売上高、回収額、期末残高を求める",
    "締め日の前後の証ひょうを読み、貸借が合う月違いや繰越漏れを見つける"
  ],
  "prerequisite": "仕訳帳、総勘定元帳、合計・残高試算表、掛け売上と回収、月次の総合演習を学んでから進みます。必要な関係は本文で振り返ります。",
  "keywords": [
    "月次集計",
    "前月末残高",
    "月初残高",
    "当月売上高",
    "試算表の照合",
    "売掛金回収"
  ],
  "glossary": [],
  "inlineGlossary": [
    {
      "id": "opening-carry",
      "term": "前月繰越額",
      "definition": "前月の最後に残った金額を、翌月の最初の残高として引き継ぐ額。翌月に新しく生じた取引額ではない。"
    },
    {
      "id": "monthly-transactions",
      "term": "当月取引額",
      "definition": "対象月に起きた取引を合計した額。月初から持ち越した残高を含めない。"
    },
    {
      "id": "cumulative-total",
      "term": "累計額",
      "definition": "一定の開始日から対象日までの額を足し合わせた金額。二つの資料で開始日が同じ場合、差から途中期間の動きを読める。"
    },
    {
      "id": "cutoff-date",
      "term": "締め日",
      "definition": "どこまでの取引を、その時点の資料に含めるかを決める日。記録する日を証ひょうで確認して判定する。"
    }
  ]
}
---
月の初めに帳簿を開くと、店には前の月までに手に入れた現金や、まだ回収していない代金が残っています。その金額を、当月の出発点として載せたものが**<a class="lesson-term" data-lesson-term href="#lesson-term-opening-carry">前月繰越額</a>**です。たとえば、7月末に代金30,000円が未回収なら、8月の最初にも30,000円を受け取る権利があります。8月に商品を新しく販売したわけではないので、この30,000円を8月の売上に加える必要はありません。

帳簿を科目ごとにまとめ直した一覧が試算表です。この章では、前月末と当月末の試算表を、間に起きた取引と照合します。前月から引き継いだ残高、当月の取引だけを足した額、当月末に残った額は、それぞれ別の問いに答えるための数字です。二つの表を開いたら、まず何月何日の数字で、どの期間を集めた欄なのかを確かめます。年末の決算や翌年度への繰越仕訳は扱いません。

[合計と残高を確かめる章](../bb2-trial-balance/)で一か月の集計を復習できます。この章で前月の表と当月の資料を照合できるようになったら、次の[月次の総合演習](../bb2-integration/)で、月初残高から試算表と当月損益を作ります。

## 残高の差は、ほかの月を混ぜていないか確かめてから使う

前月末の売掛金が18,000円で、当月中に掛売上が24,000円、回収が11,000円あり、ほかに増減がないとします。表を照合するときは、科目名と列の見出しに加え、最初に集計期間を揃えます。

| 資料の列 | この例の金額 | 読み取れること |
| --- | ---: | --- |
| 前月末の売掛金残高 | 18,000円 | 当月の初めに残っている請求 |
| 当月の借方合計（繰越なし） | 24,000円 | 当月に新しく生じた請求 |
| 当月の貸方合計 | 11,000円 | 当月の回収 |
| 当月末の売掛金残高 | 31,000円 | 当月末までに未回収の合計 |

繰越を含める形式なら、売掛金の借方側に18,000円と24,000円があり、合計は42,000円です。42,000円を当月の掛売上と読むと、前月から残っていた18,000円をもう一度含めてしまいます。また、当月末31,000円と前月末18,000円の差13,000円は当月の純増で、回収11,000円とは別の数字です。欄の数字だけで判断がつかなければ、その欄に何を足して作ったかを帳簿へ戻って確かめます。

<span id="objective-1"></span>

## 前月末と当月初を、科目と左右で対応させる

残高とは、ある時点で、科目の借方と貸方の差として残った額です。前月末から当月初への引継ぎを確かめるときは、前月に使った取引の合計をもう一度載せる必要はありません。最後に残った額を、同じ科目と同じ側へ引き継ぎます。現金や未回収の売掛金が借方に残っていれば、翌月初の残高も借方です。買掛金のように支払う義務を表す科目は、通常は貸方に残ります。

この引継ぎには、当月に現金が動いたという意味はありません。帳簿で月初の借方に金額が載っていると、借方合計を求める際にはその金額が含まれる場合があります。設問が「当月に増えた額」を尋ねるなら、前月繰越額は除きます。どちらを集めるのかは、表の見出しと設問の指定で判断します。

<figure id="opening-months-flow"><svg viewBox="0 0 340 153" width="340" height="153" role="img" aria-label="引き継ぐ額を7月末から8月初へ移し、8月の取引を反映して8月末残高を求める。" style="display:block;max-width:100%;height:auto"><g fill="none" stroke="currentColor"><rect x="8" y="6" width="324" height="33" rx="6"/><rect x="8" y="59" width="324" height="33" rx="6"/><rect x="8" y="112" width="324" height="33" rx="6"/><path d="M170 39v20m-5-6 5 6 5-6M170 92v20m-5-6 5 6 5-6"/></g><g fill="currentColor" text-anchor="middle" font-size="14"><text x="170" y="28">7月末残高を8月初へ引き継ぐ</text><text x="170" y="81">8月に実際に起きた増減を記録</text><text x="170" y="134">8月末残高を翌日と照合</text></g></svg><figcaption>上の箱で引き継ぐ金額と、中央で集める取引額を区別します。</figcaption></figure>

<span id="worked-1"></span>

### 例題1　売掛金の開始額と回収額を分ける

ひより文具店の7月末には、売掛金が借方に30,000円残っています。8月2日にそのうち24,000円を普通預金で受け取り、8月10日には新たに商品52,000円を掛けで販売しました。返品など、ほかの売掛金の増減はありません。

8月初の売掛金は30,000円です。2日に入金を受けると、受け取る権利が24,000円減るため、売掛金の貸方に24,000円を記録します。10日の掛け販売では、受け取る権利が52,000円増えるので、売掛金の借方に52,000円を追加します。8月末は30,000−24,000＋52,000＝58,000円です。月初から持っていた権利のうち6,000円と、新しく生じた52,000円が残ったと考えても、同じ答えになります。

売掛金の借方を、月初残高込みで合計した額は82,000円です。このうち当月の新しい掛け販売は52,000円で、回収額は貸方の24,000円でした。月末と月初の差28,000円は、掛け販売と回収を差し引いた残高の変化を表します。回収額は、差だけからは読めない数字です。



月をまたぐ資料では、紙を作った日と、商品の受渡しや入金があった日を分けて読みます。次の模式図は日数に比例した尺度ではなく、6月末と7月の境目を示す図です。

<figure id="bb2-opening-balances-month-boundary" data-bb-visual-type="timeline"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 244" width="540" height="366" role="img" aria-label="月末をまたぐ請求と納品"><g font-family="sans-serif" font-size="17" fill="currentColor"><path d="M20 115H340" stroke="currentColor" stroke-width="2"/><path d="M168 60V183" stroke="currentColor" stroke-dasharray="5 4"/><text x="90" y="40" font-size="20" text-anchor="middle">6月</text><text x="260" y="40" font-size="20" text-anchor="middle">7月</text><text x="90" y="84" font-size="17" text-anchor="middle">6/30 請求</text><text x="260" y="151" font-size="17" text-anchor="middle">7/2 納品</text><circle cx="90" cy="115" r="7" fill="currentColor"/><circle cx="260" cy="115" r="7" fill="currentColor"/><text x="180" y="218" font-size="17" text-anchor="middle">売上を記録する根拠は、納品の事実</text></g></svg><figcaption>請求書を先に作っただけで、商品の引渡しも入金もまだない設例です。</figcaption></figure>

<span id="objective-2"></span>

## 集計期間をそろえて、二つの資料の差を読む

**<a class="lesson-term" data-lesson-term href="#lesson-term-cumulative-total">累計額</a>**は、一定の開始日から、表に記載された日付までの金額を足し合わせたものです。7月末の表と8月末の表が、ともに4月からの売上を合計しているなら、8月末の累計から7月末の累計を引くと、追加された8月分だけが残ります。片方が「8月の取引のみ」の表なら、その欄には8月分しか入っていません。そこから7月の累計を引くと、期間が異なる数字を混ぜてしまいます。

普通預金や売掛金は、ある日付の残高です。売上の累計と同じように二か月の差を計算できても、意味は同じではありません。普通預金の残高の差は、期間内の入金から出金を引いた純増減です。入金額だけを調べるには、資料から出金額を読み足すか、入金と出金の明細に戻ります。

<span id="worked-2"></span>

### 例題2　7月末の残高表と8月の取引明細を照合する

ひより文具店について、二つの資料が与えられました。資料Aは7月末の残高試算表です。売上・仕入・費用の欄は4月からの累計です。資料Bには、8月にこの店が記録すべき取引を載せています。この設例では消費税や減価償却を考えず、表にない取引はありません。

**資料A　7月31日の残高試算表**

| 勘定科目 | 借方残高 | 貸方残高 |
| --- | ---: | ---: |
| 現金 | 18,000円 | |
| 普通預金 | 102,000円 | |
| 売掛金 | 30,000円 | |
| 備品 | 60,000円 | |
| 減価償却累計額 | | 12,000円 |
| 買掛金 | | 20,000円 |
| 借入金 | | 50,000円 |
| 資本金 | | 118,000円 |
| 売上 | | 80,000円 |
| 仕入 | 52,000円 | |
| 水道光熱費 | 18,000円 | |
| 合計 | 280,000円 | 280,000円 |

**資料B　8月の取引明細**

| 日 | 内容 | 借方 | 貸方 |
| --- | --- | --- | --- |
| 2日 | 7月の売掛金を普通預金で回収 | 普通預金 24,000円 | 売掛金 24,000円 |
| 4日 | 7月からの買掛金を口座振込で支払う | 買掛金 14,000円 | 普通預金 14,000円 |
| 8日 | 商品を掛けで仕入れる | 仕入 36,000円 | 買掛金 36,000円 |
| 10日 | 商品を引き渡し、掛けで販売 | 売掛金 52,000円 | 売上 52,000円 |
| 17日 | 商品を現金で販売 | 現金 11,000円 | 売上 11,000円 |
| 24日 | 8月の電気代を普通預金で支払う | 水道光熱費 7,000円 | 普通預金 7,000円 |

<figure id="opening-bank-comparison"><svg viewBox="0 0 340 160" width="340" height="160" role="img" aria-label="預金の月初残高102,000円に入金24,000円を加え、出金21,000円を引くと8月末105,000円。残高の差3,000円は入金額ではなく純増加額。" style="display:block;max-width:100%;height:auto"><g fill="none" stroke="currentColor"><rect x="8" y="6" width="324" height="35" rx="6"/><rect x="8" y="62" width="324" height="35" rx="6"/><rect x="8" y="118" width="324" height="35" rx="6"/><path d="M170 41v21m-5-6 5 6 5-6M170 97v21m-5-6 5 6 5-6"/></g><g fill="currentColor" text-anchor="middle" font-size="14"><text x="170" y="28">7月末・8月初　102,000円</text><text x="170" y="84">8月の動き　＋24,000円 −21,000円</text><text x="170" y="140">8月末　105,000円（3,000円増）</text></g></svg><figcaption>二つの残高の差を計算すると、入金から出金を引いた結果が分かります。</figcaption></figure>

8月の売上は、掛け販売52,000円と現金販売11,000円を集めた63,000円です。2日の振込は7月に販売した代金の回収なので、8月の売上に入れません。7月末までの累計売上80,000円へ8月の売上63,000円を加えると、8月末までの累計売上は143,000円になります。二つの累計欄の差を求める方法でも、8月の売上は143,000−80,000＝63,000円です。

普通預金の残高は102,000＋24,000−14,000−7,000＝105,000円です。試算表の普通預金欄だけでは、24,000円の回収額と、21,000円の出金を個別に読めません。残高が3,000円増えたのは、両方の動きの差が3,000円だったためです。現金の販売11,000円は普通預金に入っていないため、現金の欄へ反映します。

同じ手順で各科目の月末残高を求めると、借方は現金29,000円、普通預金105,000円、売掛金58,000円、備品60,000円、仕入88,000円、水道光熱費25,000円です。貸方は減価償却累計額12,000円、買掛金42,000円、借入金50,000円、資本金118,000円、売上143,000円になります。両側を別々に足すと365,000円ずつです。資料Bの当月仕訳の金額だけを足すと、借方・貸方ともに144,000円になります。月末残高の合計365,000円、当月仕訳の各側合計144,000円、当月売上63,000円は、いずれも正しい数字ですが、集計の対象が違います。



前月の終わりに残っていた売掛金は、翌月の初めにも同じ権利として残ります。月初72,000円、掛売上48,000円、返品6,000円、回収54,000円だけなら、月末は60,000円です。

<figure id="bb2-opening-balances-carry-account" data-bb-visual-type="ledger"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 214" width="540" height="321" role="img" aria-label="7月の売掛金"><g font-family="sans-serif" font-size="17" fill="currentColor"><text x="180" y="26" font-size="18" text-anchor="middle">7月の売掛金</text><path d="M12 40H348 M180 40V179" fill="none" stroke="currentColor" stroke-width="2"/><text x="22" y="65" font-size="17" text-anchor="start">借方</text><text x="196" y="65" font-size="17" text-anchor="start">貸方</text><text x="22" y="94" font-size="16" text-anchor="start">前月から繰越</text><text x="22" y="115" font-size="17" text-anchor="start">72,000円</text><text x="22" y="145" font-size="16" text-anchor="start">当月掛売上</text><text x="22" y="166" font-size="17" text-anchor="start">48,000円</text><text x="196" y="94" font-size="16" text-anchor="start">当月返品</text><text x="196" y="115" font-size="17" text-anchor="start">6,000円</text><text x="196" y="145" font-size="16" text-anchor="start">当月回収</text><text x="196" y="166" font-size="17" text-anchor="start">54,000円</text><text x="180" y="206" font-size="17" text-anchor="middle">当月末借方残高60,000円</text></g></svg><figcaption>72,000＋48,000−6,000−54,000＝60,000円。72,000円を当月の売上へ加えません。</figcaption></figure>

<span id="objective-3"></span>

## 締め日前後の書類で、どちらの月に入れるか確かめる

帳簿の**<a class="lesson-term" data-lesson-term href="#lesson-term-cutoff-date">締め日</a>**は、ある月に入れる記録を区切る日です。ここでは8月31日までに記録すべき取引が8月分です。商品売上を引渡しの日に記録する条件なら、書類に8月の日付があっても、書類を作った日なのか商品を引き渡した日なのかを区別します。先に作った請求書の日付だけで判断すると、正しい金額を違う月に入れることがあります。

<span id="worked-3"></span>

### 例題3　請求書を先に作ったため、貸借を合わせたまま月がずれた

ひより文具店では、別の注文8,000円の請求書を8月31日に作り、商品を9月2日に引き渡しました。代金は後日受け取ります。問題の条件は、引渡しの日に売上を記録することです。8月31日の時点ではまだ引き渡していないため、この取引を8月の表に含めません。8月の売上は63,000円、8月末の売掛金は58,000円のままです。

請求日を見て借方「売掛金」、貸方「売上」に8,000円ずつ加えると、左右は同額のまま増えます。8月の試算表は373,000円ずつで、合計は一致します。それでも実際の引渡しより早く記録したため、8月の売上と8月末の売掛金を8,000円ずつ多く表示しています。その誤った残高を9月初へ写せば、9月の出発点までずれます。

### 例題の別の条件　前月の残高が当月初に載っていない

7月末の売掛金30,000円が確かめられた一方で、8月初の一覧の売掛金は空欄だったとします。点検に使うのは、8月2日の回収前に用意した一覧です。この時点では回収も新しい販売も起きていません。二つの資料の行を並べれば、受け取る権利30,000円が翌月の開始額に引き継がれていないと分かります。

空欄のまま8月の取引を反映すると、売掛金は0−24,000＋52,000＝28,000円になります。正しい月末残高58,000円との差は30,000円です。確かめるべきなのは、当月に30,000円の売上を記録し忘れたかではなく、前月に残った権利を当月初の一覧へ載せ忘れたかどうかです。前月の表と当月初の一覧の科目・左右・金額を先に突き合わせれば、当月の仕訳を一件ずつ調べ直す前に原因の範囲を絞れます。

点検するときは、先に前月末と翌月初が同額かを確かめ、次に、その前月末残高を作った締め日前後の仕訳を証ひょうへ戻って調べます。二つの表の額が同じでも、二つとも同じ誤りを引き継いでいる場合があります。注文書・請求書・納品書を同じ取引として対応させ、条件が指定した日を確認すると、貸借の一致だけでは見えない誤りを見つけられます。

<span id="opening-cutoff-guided"></span>

### 途中で確認　日付だけを変えたら何が変わるか

<p id="opening-guided-prompt">請求日は8月31日のまま、商品を実際に引き渡した日も8月31日だったとします。金額8,000円のうち、8月中には何も回収していません。このとき、9月初の売掛金はいくらでしょうか。8月末に残る権利を先に求めてみます。</p>

<section class="guided-lesson" aria-labelledby="opening-guided-title">
<h3 id="opening-guided-title">引渡日が変わった場合の月末残高を入力する</h3>
<form data-guided-practice data-expected="66000" data-guided-hint="引渡しが8月内なら、未回収の8,000円を8月末売掛金58,000円に加えます。" aria-labelledby="opening-guided-title" data-lesson-screen-only aria-describedby="opening-guided-prompt">
<fieldset hidden><legend>練習の答え</legend>
<label for="opening-guided-amount">9月初の売掛金（円）</label> <input id="opening-guided-amount" name="answer" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset><p role="status" data-guided-feedback></p>
</form>
<details><summary>解答と考え方を読む</summary><p data-guided-solution>8月31日に引き渡したなら、その日に売掛金と売上を8,000円ずつ増やします。8月末の未回収額が58,000＋8,000＝66,000円になるため、9月初へ引き継ぐ売掛金も66,000円です。新しい月の初日に売上を追加するわけではありません。</p></details>
</section>


<section class="bb-visual-lab" id="bb2-opening-balances-visual-lab" data-bb-lab aria-labelledby="bb2-opening-balances-visual-heading"><h3 id="bb2-opening-balances-visual-heading">日付の種類を選び、どの月の動きか確かめる</h3><p>三つの独立した資料を比べます。通常の商品売買で、特別な認識条件や税はありません。入金のない注文・請求と、実際の引渡し、以前の債権回収を区別します。</p><p>日付だけでなく、その日に何が起きたかを説明してから結果を見てください。</p><fieldset data-bb-lab-controls hidden><legend>条件を比べる</legend><label for="bb2-opening-balances-case-0"><input type="radio" id="bb2-opening-balances-case-0" name="bb2-opening-balances-case" data-bb-lab-choice value="0" checked>7月に納品</label><label for="bb2-opening-balances-case-1"><input type="radio" id="bb2-opening-balances-case-1" name="bb2-opening-balances-case" data-bb-lab-choice value="1">前月分を7月に回収</label><label for="bb2-opening-balances-case-2"><input type="radio" id="bb2-opening-balances-case-2" name="bb2-opening-balances-case" data-bb-lab-choice value="2">8月に納品</label></fieldset><div data-bb-lab-state="0" data-bb-lab-label="7月に納品" data-bb-lab-summary="7月の売上に入れる。"><figure id="bb2-opening-balances-state-0" data-bb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 196" width="540" height="294" role="img" aria-label="取引日の照合"><g font-family="sans-serif" font-size="17" fill="currentColor"><rect x="12" y="4" width="336" height="182" rx="3" fill="var(--paper)" stroke="currentColor"/><text x="30" y="34" font-size="18" text-anchor="start">取引日の照合</text><text x="30" y="67" font-size="16" text-anchor="start">資料の日付</text><text x="330" y="67" font-size="17" text-anchor="end">請求書6月30日</text><path d="M30 77H330" stroke="currentColor" stroke-opacity=".35"/><text x="30" y="109" font-size="16" text-anchor="start">実際の動き</text><text x="330" y="109" font-size="17" text-anchor="end">納品7月2日</text><path d="M30 119H330" stroke="currentColor" stroke-opacity=".35"/><text x="30" y="171" font-size="15" text-anchor="start">7月の売上に入れる</text></g></svg><figcaption>7月の売上に入れる。</figcaption></figure><p>前月に請求書だけ作っても、商品をまだ引き渡していない条件では売上を先取りしません。7月2日の引渡しという取引事実を確認します。</p></div><div data-bb-lab-state="1" data-bb-lab-label="前月分を7月に回収" data-bb-lab-summary="7月の回収として記録。" hidden><figure id="bb2-opening-balances-state-1" data-bb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 196" width="540" height="294" role="img" aria-label="取引日の照合"><g font-family="sans-serif" font-size="17" fill="currentColor"><rect x="12" y="4" width="336" height="182" rx="3" fill="var(--paper)" stroke="currentColor"/><text x="30" y="34" font-size="18" text-anchor="start">取引日の照合</text><text x="30" y="67" font-size="16" text-anchor="start">資料の日付</text><text x="330" y="67" font-size="17" text-anchor="end">納品6月28日</text><path d="M30 77H330" stroke="currentColor" stroke-opacity=".35"/><text x="30" y="109" font-size="16" text-anchor="start">実際の動き</text><text x="330" y="109" font-size="17" text-anchor="end">入金7月3日</text><path d="M30 119H330" stroke="currentColor" stroke-opacity=".35"/><text x="30" y="171" font-size="15" text-anchor="start">7月の回収として記録</text></g></svg><figcaption>7月の回収として記録。</figcaption></figure><p>売上は前月に記録済みという条件です。7月には普通預金が増え、前月から繰り越した売掛金が減ります。売上をもう一度増やしません。</p></div><div data-bb-lab-state="2" data-bb-lab-label="8月に納品" data-bb-lab-summary="7月の売上には入れない。" hidden><figure id="bb2-opening-balances-state-2" data-bb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 196" width="540" height="294" role="img" aria-label="取引日の照合"><g font-family="sans-serif" font-size="17" fill="currentColor"><rect x="12" y="4" width="336" height="182" rx="3" fill="var(--paper)" stroke="currentColor"/><text x="30" y="34" font-size="18" text-anchor="start">取引日の照合</text><text x="30" y="67" font-size="16" text-anchor="start">資料の日付</text><text x="330" y="67" font-size="17" text-anchor="end">請求書7月29日</text><path d="M30 77H330" stroke="currentColor" stroke-opacity=".35"/><text x="30" y="109" font-size="16" text-anchor="start">実際の動き</text><text x="330" y="109" font-size="17" text-anchor="end">納品8月1日</text><path d="M30 119H330" stroke="currentColor" stroke-opacity=".35"/><text x="30" y="171" font-size="15" text-anchor="start">7月の売上には入れない</text></g></svg><figcaption>7月の売上には入れない。</figcaption></figure><p>注文や請求だけで金銭の授受もなく、商品引渡しは8月です。7月の販売実績へ混ぜず、翌月に確認します。</p></div><p data-bb-lab-status role="status"></p><details class="bb-lab-static"><summary>条件ごとの結果を読む</summary><dl><dt>7月に納品</dt><dd>7月の売上に入れる。 前月に請求書だけ作っても、商品をまだ引き渡していない条件では売上を先取りしません。7月2日の引渡しという取引事実を確認します。</dd><dt>前月分を7月に回収</dt><dd>7月の回収として記録。 売上は前月に記録済みという条件です。7月には普通預金が増え、前月から繰り越した売掛金が減ります。売上をもう一度増やしません。</dd><dt>8月に納品</dt><dd>7月の売上には入れない。 注文や請求だけで金銭の授受もなく、商品引渡しは8月です。7月の販売実績へ混ぜず、翌月に確認します。</dd></dl></details><p class="bb-lab-note">図の操作は得点や完了記録を変えません。理解度チェックの結果は別に保存します。</p></section>


### 条件を変えて確かめる

5月末に残った現金が26,000円です。6月中の入金は14,000円、出金は19,000円でした。6月だけの元帳と、5月末の繰越を合計に含める元帳を比べ、どちらで月末残高を求めても同じになることを確かめてください。

<details>
<summary>解答と計算の順を確認する</summary>
<p>当月取引だけなら純増減は14,000−19,000＝−5,000円。月初26,000円に反映すると月末は21,000円です。繰越を含む形では借方合計が26,000＋14,000＝40,000円、貸方合計が19,000円なので、差は同じ21,000円です。月末残高だけを見ても、二つの合計の違いは分かりません。</p>
</details>

<span id="opening-independent"></span>

## 別の店の資料から自分で照合する

こもれび店の5月末の試算表から、売掛金16,000円、普通預金50,000円、4月からの累計売上90,000円を読み取れました。6月の資料には次の記録があります。消費税、返品、以下にない取引はありません。

| 日 | 6月の資料 |
| --- | --- |
| 4日 | 5月までの売掛金12,000円を普通預金で回収 |
| 11日 | 商品を掛けで44,000円販売し、その日に引き渡す |
| 18日 | 商品を現金7,000円で販売 |
| 24日 | 普通預金から店の通信費4,000円を支払う |
| 30日 | 請求書9,000円を作成。対応する商品の引渡しは7月2日 |

6月末の売掛金と普通預金、6月だけの売上、6月末の累計売上を求めます。最後に、6月30日の請求書の額を6月へ入れてしまった場合、6月末と7月初の売掛金にどんな影響が出るかを説明します。販売は商品の引渡し日に記録する条件です。

### 解答と検算

6月初の売掛金は、5月末から引き継いだ16,000円です。4日の回収12,000円で減り、11日の掛け販売44,000円で増えるので、6月末残高は16,000−12,000＋44,000＝48,000円になります。18日の販売は現金で決済しているため、売掛金は増えません。普通預金には4日の12,000円が入り、24日に4,000円が出て、月末は50,000＋12,000−4,000＝58,000円です。

6月に引き渡した商品は掛け販売44,000円と現金販売7,000円なので、6月の売上は51,000円です。5月までの累計90,000円と合わせた6月末累計は141,000円です。141,000−90,000を別に計算して、6月の売上に戻ることを確かめます。

30日の請求書を誤って6月に入れると、6月の売上は60,000円、6月末の売掛金は57,000円になります。前月末から同額を引き継ぐので、7月初の売掛金も57,000円と誤って表示されます。この誤りは借方の売掛金と貸方の売上を同じ金額だけ増やすため、試算表の左右の差では分かりません。請求日と引渡し日を照合し、正しい6月末の48,000円を7月初へ引き継ぎ、9,000円の売上と売掛金は7月2日に記録します。

## 復習　表を開いたら確認する順番

1. 探す数字はある日付の残高か、<a class="lesson-term" data-lesson-term href="#lesson-term-monthly-transactions">当月の取引額</a>か、共通の開始日からの累計かを決めます。
2. 当月初の残高と、前月末の同じ科目・同じ側の残高を突き合わせます。
3. 前月からの額を当月取引として数えず、その月に起きた増減を集めます。
4. 試算表の貸借の一致と、証ひょうの日付・科目・相手先の一致を別々に確認します。

参照：[日本商工会議所「簿記初級 出題範囲・内容」](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30bokishokyu.pdf)の「3．月次の集計」。前後二か月の比較は、月次資料を読み取る力を確かめる当サイト独自の応用演習です。区分表は2027年3月31日までの現行適用範囲を参照しています。
