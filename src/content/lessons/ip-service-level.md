---
{
  "stableId": "ip-service-level",
  "qualification": "it-passport",
  "title": "SLAと稼働率：障害の重なり・除外時間を計算する",
  "description": "SLA・SLO・SLIの意味から、提供時間、重なる障害、合意した除外、応答時間の目標を解説。時間軸を変えながら稼働率の分母と分子を確かめます。",
  "unit": 11,
  "syllabus": [
    28,
    29
  ],
  "order": 34,
  "minutes": 100,
  "sample": false,
  "updated": "2026-11-28",
  "objectives": [
    "SLAの対象と測定条件を読みSLIと目標を対応させる",
    "停止区間の重複と除外を整理し稼働率を計算する",
    "平均・割合・拠点別という指標の違いを説明する"
  ],
  "prerequisite": "「ITサービスと設備・障害対応」でサービスと障害管理の目的を先に学びます。",
  "keywords": [
    "SLAと稼働率：障害の重なり・除外時間を計算する",
    "ITパスポート",
    "SLA",
    "SLM",
    "SLO",
    "SLI"
  ],
  "glossary": [
    {
      "term": "SLA",
      "definition": "提供者と利用者が、サービスの範囲や品質水準などを合意したもの。"
    },
    {
      "term": "SLM",
      "definition": "合意したサービス水準を測り、報告や改善につなげるサービスレベル管理。"
    },
    {
      "term": "SLO",
      "definition": "サービスで目指す品質水準や評価基準。"
    },
    {
      "term": "SLI",
      "definition": "目標の達成を判断するために使うサービスの測定指標。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "term-1",
      "term": "SLA",
      "definition": "提供者と利用者が、サービスの範囲や品質水準などを合意したもの。"
    },
    {
      "id": "term-2",
      "term": "SLM",
      "definition": "合意したサービス水準を測り、報告や改善につなげるサービスレベル管理。"
    },
    {
      "id": "term-3",
      "term": "SLO",
      "definition": "サービスで目指す品質水準や評価基準。"
    },
    {
      "id": "term-4",
      "term": "SLI",
      "definition": "目標の達成を判断するために使うサービスの測定指標。"
    }
  ]
}
---

## サービスレベルは、利用者へ約束する品質の水準

サービスレベルは、利用者が使うサービスについて、どの程度の品質を提供するかを表す水準です。「安定している」「速い」といった言葉だけでは、同じ結果を見ても判断が分かれます。提供時間、使えない時間、応答時間、問い合わせへの対応などを測れる条件に直し、提供者と利用者の間で合意する必要があります。

この合意を<a class="lesson-term" data-lesson-term href="#lesson-term-term-1">SLA</a>、Service Level Agreementと呼びます。SLAでは、品質の数値だけでなく、対象のサービスと利用者、測る時間帯、除外する条件、報告や見直しの扱いなども明らかにします。サービスレベル管理<a class="lesson-term" data-lesson-term href="#lesson-term-term-2">SLM</a>は、その合意を作り、実績を測り、レビューや改善につなげる活動です。文書としての合意と、その水準を維持・改善する仕事を区別します。

<a class="lesson-term" data-lesson-term href="#lesson-term-term-3">SLO</a>はService Level Objectiveで、目標とする水準です。<a class="lesson-term" data-lesson-term href="#lesson-term-term-4">SLI</a>はService Level Indicatorで、実績を判断するために使う指標です。たとえば「合意した時間中に予約できた割合」を指標にし、「99％以上」を目標にします。実測98.5％なら、その値を目標へ戻して未達を判断できます。いずれも同じ対象と測り方で比較することが前提です。

<span id="ip-service-level-contract"></span>

## 分母を決める条件から読む

稼働率を時間で測る基本形は、対象時間のうち利用できた時間を、対象時間で割る計算です。対象時間が480分、使えなかった時間が30分なら、利用できた時間は450分で、稼働率は450÷480×100＝93.75％になります。ここでは、サービスを使えない時間を実際の利用可否で判定するものとします。

この式を使う前に、対象時間を確認します。窓口が9時から17時なら8時間、すなわち480分です。深夜の障害を、窓口の営業時間だけを対象にした指標へそのまま足すことはできません。逆に、24時間提供を約束しているなら、夜間を勝手に除外すると合意とは違う測定になります。

計画停止を除外する合意がある場合には、その条件も先に読みます。毎回の計画停止をすべて除外できるとは限りません。事前合意や告知、上限などが定められているなら、その条件を満たす分だけを扱います。不利な結果になった後で、都合のよい時間を分母から引く方法ではありません。

<figure id="ip-service-level-agreement" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="学習用SLA抜粋：予約受付サービス"><table><caption>学習用SLA抜粋：予約受付サービス</caption><thead><tr><th scope="col">条項</th><th scope="col">合意内容</th></tr></thead><tbody><tr><th scope="row">対象</th><td>利用者が予約を確定できること</td></tr><tr><th scope="row">提供時間</th><td>毎日9時〜17時</td></tr><tr><th scope="row">計画停止</th><td>事前合意した区間のみ除外</td></tr><tr><th scope="row">測定</th><td>対象内の利用可能時間÷対象時間</td></tr><tr><th scope="row">報告</th><td>月次実績、未達区間、改善予定</td></tr></tbody></table></div><figcaption>学習用SLA抜粋：予約受付サービス</figcaption></figure>

### 例題1　合意した提供時間へ障害を切りそろえる

9時から17時までの受付について、16時50分から17時20分までサービスが止まりました。障害の継続自体は30分ですが、このSLAの対象時間へ入るのは16時50分から17時までの10分です。対象時間480分から10分を引き、470÷480×100で約97.92％になります。

17時以降の障害を無視してよい、という意味ではありません。翌日の準備や別サービスへ影響するなら、その対応や別の指標で管理します。どの仕事にどの合意を適用するかを明確にして、今回の計算の対象と、運用上必要な対応を区別します。

<span id="ip-service-level-overlap"></span>

## 障害件数ではなく、使えなかった区間を重ねる

二つの装置で障害が起きても、同じ時間に同じサービスが止まっていたなら、その重なりを二度数えません。時間で測る稼働率では、サービスが使えなかった時間帯全体を一度ずつ集計します。装置ごとの障害時間の合計と、利用者から見た停止時間は一致するとは限りません。

そのため、まず障害の開始と終了を同じ時間軸へ並べます。区間が重なる場合は一つにつなぎ、重ならない場合は別々に足します。障害Aと障害Bが連続しているときも、同じサービスが復旧しないままなら連続した停止です。時刻の表記を分へ直す前に、重なりと提供時間の境界を確認すると、二重計上を避けやすくなります。

### 例題2　二つの障害で35分止まった場合

障害Aは10時00分から10時20分、障害Bは10時10分から10時35分でした。どちらも同じ受付サービスを使えなくするものとします。Aは20分、Bは25分ですが、10時10分から20分までの10分が重なっています。停止時間は20＋25−10＝35分です。

時間軸で見ると、最初の10時00分から最後の10時35分まで、途中で利用できる区間がありません。したがって35分と一度だけ数えます。提供時間480分なら、稼働率は(480−35)÷480×100で約92.71％です。20＋25をそのまま足して45分にすると、同じ10分を二重に減らした値になります。

<figure id="ip-service-level-union" data-ip-visual-type="timeline"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 250" width="480" height="375" role="img" aria-label="障害Aは0〜20分、障害Bは10〜35分。下段は重複なく数える停止区間。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="22" text-anchor="start" font-size="16">10時台の停止を拡大</text><line x1="50" y1="43" x2="50" y2="203" stroke="currentColor" opacity=".25"/><text x="50" y="40" text-anchor="middle" font-size="14">0</text><line x1="130" y1="43" x2="130" y2="203" stroke="currentColor" opacity=".25"/><text x="130" y="40" text-anchor="middle" font-size="14">20</text><line x1="210" y1="43" x2="210" y2="203" stroke="currentColor" opacity=".25"/><text x="210" y="40" text-anchor="middle" font-size="14">40</text><line x1="290" y1="43" x2="290" y2="203" stroke="currentColor" opacity=".25"/><text x="290" y="40" text-anchor="middle" font-size="14">60</text><text x="13" y="85" text-anchor="start" font-size="16">A</text><rect x="50" y="65" width="80" height="28" fill="var(--blue)" stroke="currentColor" /><text x="13" y="137" text-anchor="start" font-size="16">B</text><rect x="90" y="117" width="100" height="28" fill="var(--mint)" stroke="currentColor" /><text x="13" y="189" text-anchor="start" font-size="16">停止</text><rect x="50" y="169" width="140" height="28" fill="var(--teal)" stroke="currentColor" /><text x="160" y="231" text-anchor="middle" font-size="15">10:00からの経過分</text></g></svg><figcaption>Aの20分とBの25分のうち10分が重なります。下段の停止は0〜35分の一本として数えます。横軸は時間に比例しています。</figcaption></figure>

### 例題3　除外時間の条件を入れて計算し直す

同じ日、9時00分から9時30分に事前合意済みの計画停止があり、その30分は対象時間から除くという契約でした。ほかの条件は例題2と同じです。このとき分母は480−30＝450分。10時台の停止35分とは重なっていないので、利用できた対象時間は450−35＝415分、稼働率は約92.22％になります。

分母から計画停止30分を除いた後で、分子からさらに同じ30分を引いてはいけません。対象にしない区間を先に決め、その中へ残る停止区間を引く、と順序をそろえると重複を防げます。計画停止と障害が重なる場合は、除外された部分を障害時間としてもう一度数えないよう、区間同士の対応も確かめます。

<section class="ip-visual-lab" id="ip-service-level-visual-lab" data-ip-lab aria-labelledby="ip-service-level-visual-title"><h3 id="ip-service-level-visual-title">障害の開始時刻を変え、数える区間を比べる</h3><p>障害Aは10:00〜10:20で固定します。Bが重なる場合と、いったん復旧してから再び止まる場合を比べます。図の下段で、使えない区間だけを追ってください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-service-level-choice">変える条件</label><select id="ip-service-level-choice" data-ip-lab-choice><option value="0">BがAに重なる</option><option value="1">BがAの後に離れて起こる</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="停止は35分です。対象480分なら(480−35)÷480×100≒92.71％。重なった10分を二重に引きません。"><figure id="ip-service-level-case-0" data-ip-visual-type="timeline"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 250" width="480" height="375" role="img" aria-label="障害Aは0〜20分、障害Bは10〜35分。下段は重複なく数える停止区間。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="22" text-anchor="start" font-size="16">10時台の停止を拡大</text><line x1="50" y1="43" x2="50" y2="203" stroke="currentColor" opacity=".25"/><text x="50" y="40" text-anchor="middle" font-size="14">0</text><line x1="130" y1="43" x2="130" y2="203" stroke="currentColor" opacity=".25"/><text x="130" y="40" text-anchor="middle" font-size="14">20</text><line x1="210" y1="43" x2="210" y2="203" stroke="currentColor" opacity=".25"/><text x="210" y="40" text-anchor="middle" font-size="14">40</text><line x1="290" y1="43" x2="290" y2="203" stroke="currentColor" opacity=".25"/><text x="290" y="40" text-anchor="middle" font-size="14">60</text><text x="13" y="85" text-anchor="start" font-size="16">A</text><rect x="50" y="65" width="80" height="28" fill="var(--blue)" stroke="currentColor" /><text x="13" y="137" text-anchor="start" font-size="16">B</text><rect x="90" y="117" width="100" height="28" fill="var(--mint)" stroke="currentColor" /><text x="13" y="189" text-anchor="start" font-size="16">停止</text><rect x="50" y="169" width="140" height="28" fill="var(--teal)" stroke="currentColor" /><text x="160" y="231" text-anchor="middle" font-size="15">10:00からの経過分</text></g></svg><figcaption>Bが10:10〜10:35</figcaption></figure><p>停止は35分です。対象480分なら(480−35)÷480×100≒92.71％。重なった10分を二重に引きません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="途中の10:20〜10:30は利用できます。停止は20＋25＝45分、稼働率は435÷480×100≒90.63％です。最初から最後まで55分と数えるのも誤りです。" hidden><figure id="ip-service-level-case-1" data-ip-visual-type="timeline"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 250" width="480" height="375" role="img" aria-label="障害Aは0〜20分、障害Bは30〜55分。下段は重複なく数える停止区間。" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="12" y="22" text-anchor="start" font-size="16">10時台の停止を拡大</text><line x1="50" y1="43" x2="50" y2="203" stroke="currentColor" opacity=".25"/><text x="50" y="40" text-anchor="middle" font-size="14">0</text><line x1="130" y1="43" x2="130" y2="203" stroke="currentColor" opacity=".25"/><text x="130" y="40" text-anchor="middle" font-size="14">20</text><line x1="210" y1="43" x2="210" y2="203" stroke="currentColor" opacity=".25"/><text x="210" y="40" text-anchor="middle" font-size="14">40</text><line x1="290" y1="43" x2="290" y2="203" stroke="currentColor" opacity=".25"/><text x="290" y="40" text-anchor="middle" font-size="14">60</text><text x="13" y="85" text-anchor="start" font-size="16">A</text><rect x="50" y="65" width="80" height="28" fill="var(--blue)" stroke="currentColor" /><text x="13" y="137" text-anchor="start" font-size="16">B</text><rect x="170" y="117" width="100" height="28" fill="var(--mint)" stroke="currentColor" /><text x="13" y="189" text-anchor="start" font-size="16">停止</text><rect x="50" y="169" width="80" height="28" fill="var(--teal)" stroke="currentColor" /><rect x="170" y="169" width="100" height="28" fill="var(--teal)" stroke="currentColor" /><text x="160" y="231" text-anchor="middle" font-size="15">10:00からの経過分</text></g></svg><figcaption>Bが10:30〜10:55</figcaption></figure><p>途中の10:20〜10:30は利用できます。停止は20＋25＝45分、稼働率は435÷480×100≒90.63％です。最初から最後まで55分と数えるのも誤りです。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>BがAに重なる</dt><dd>停止は35分です。対象480分なら(480−35)÷480×100≒92.71％。重なった10分を二重に引きません。</dd><dt>BがAの後に離れて起こる</dt><dd>途中の10:20〜10:30は利用できます。停止は20＋25＝45分、稼働率は435÷480×100≒90.63％です。最初から最後まで55分と数えるのも誤りです。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

<span id="ip-service-level-evaluation"></span>

## 目標値を超えたかだけでなく、何を測ったかを確かめる

応答時間の目標には、平均、最大、一定割合の処理が終わる時間など、異なる測り方があります。平均2秒以下を達成していても、重要な利用者の一部が何十秒も待っている場合があります。「95％の要求が2秒以内」という目標なら、同じ対象の要求について2秒以内だった件数の割合を求めます。平均値を代わりに使うことはできません。

試行100件のうち96件が2秒以内、4件が10秒だったなら、96％という割合は計算できます。ただし96件の具体的な時間が分からなければ、全件の平均を厳密には求められません。提示された資料が示している値と、追加の記録が必要な値を分けて読みます。

また、全体で目標を満たしていても、拠点ごとの目標を満たすとは限りません。件数の多い拠点が良好なら、少ない拠点の不調が合算に埋もれるからです。SLAが「各拠点」と定めているなら、一拠点ずつ同じ定義で計算します。測る対象の単位まで含めて合意へ戻ることが、計算と判断をつなぎます。

## 報告と改善は、同じ測定を継続できる形にする

サービスレベル管理では、実績、未達の区間、利用者への影響、原因、対策と確認時期を報告します。単に稼働率が上がったと書くのではなく、提供時間や除外条件を変えていないかも明示します。測り方が変わった場合は、過去との比較条件が違うことを説明する必要があります。

監視の対象がWebサーバーの応答だけなら、画面は開いても予約を保存できない障害を見逃すおそれがあります。利用者が達成したい仕事に対応する成功条件を決め、必要に応じて部品の監視と業務の監視を組み合わせます。一つの監視値が良好だから全業務も良好だ、と範囲を広げすぎないことが重要です。

<span id="ip-service-level-independent"></span>

## 自分で解く　停止と除外を一枚の記録へ戻す

提供時間は10時から18時です。最初の30分は事前合意した除外時間。障害Aは11時00分から11時25分、Bは11時15分から11時40分で、同じサービスを止めました。対象時間、対象内の停止時間、稼働率を求めてください。割合は小数第3位を四捨五入し、小数第2位までとします。

<details><summary>解答と二重計上を防ぐ手順</summary>
<p>提供時間は480分、除外後は450分です。AとBは11時15分から25分まで重なるので、停止は25＋25−10＝40分。利用できた時間410分を450分で割り、約91.11％です。除外した10時台の30分は分母へ既に反映したので、停止40分に再び足しません。最初に対象区間を決め、次にその中の停止区間を一度ずつ数えます。</p>
</details>

## 出典と次の学習

[IPAシラバスVer.6.5・項目28・29](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf#page=35)のサービスレベル管理とサービス管理の範囲を参照しています。SLAの条件と測定記録は学習用の独自例です。次は、電源や空調など、サービスを支える設備と継続性を学びます。
