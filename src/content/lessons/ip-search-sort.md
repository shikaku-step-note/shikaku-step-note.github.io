---
{
  "stableId": "ip-search-sort",
  "qualification": "it-passport",
  "title": "探索と整列：配列を追って方法と終了条件を判断する",
  "description": "線形探索と二分探索の前提と途中状態を説明する。見つからない場合と境界の動きを追う。整列の比較・交換と確定済み部分を区別する。理由と途中の考え方を、図・例題・練習問題で学びます。",
  "order": 45,
  "minutes": 90,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 14,
  "syllabus": [
    36,
    37
  ],
  "objectives": [
    "線形探索と二分探索の前提と途中状態を説明する",
    "見つからない場合と境界の動きを追う",
    "整列の比較・交換と確定済み部分を区別する"
  ],
  "prerequisite": "「データ構造とアルゴリズム」で配列、添字、条件分岐、繰返しを学んでから進みます。",
  "keywords": [
    "線形探索",
    "二分探索",
    "添字",
    "選択ソート",
    "バブルソート",
    "ITパスポート"
  ],
  "glossary": [
    {
      "term": "線形探索",
      "definition": "対象を先頭などから順に一つずつ調べ、条件に合うものを探す方法。"
    },
    {
      "term": "二分探索",
      "definition": "整列済みの対象で中央と比較し、候補となる範囲を左右どちらかへ狭める探索方法。"
    },
    {
      "term": "添字",
      "definition": "配列などの中で要素の位置を指定する番号。値そのものとは別です。"
    },
    {
      "term": "選択ソート",
      "definition": "未整列部分の最小値などを選び、端へ置いて確定済み部分を増やす整列方法。"
    },
    {
      "term": "バブルソート",
      "definition": "隣り合う要素を比較し、順序が逆なら交換する操作を繰り返す整列方法。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ip-search-sort-term-1",
      "term": "線形探索"
    },
    {
      "id": "ip-search-sort-term-2",
      "term": "二分探索"
    },
    {
      "id": "ip-search-sort-term-3",
      "term": "添字"
    },
    {
      "id": "ip-search-sort-term-4",
      "term": "選択ソート"
    },
    {
      "id": "ip-search-sort-term-5",
      "term": "バブルソート"
    }
  ]
}
---

## 探す処理と並べ替える処理は、目的が異なります

探索は、データの中から条件に合う要素を見つける処理です。商品コードに一致する商品を探すときは、目的のコードがあるか、あるならどの位置かを調べます。整列は、データを値の大小などの規則で並べ替える処理です。整列しておくと探索に利用できる性質が生まれますが、並べ替える作業にも時間が掛かります。

配列は、順番のある入れ物です。各位置を示す<a class="lesson-term" data-lesson-term href="#lesson-term-ip-search-sort-term-3">添字</a>と、そこへ入っている値を区別してください。添字3の値が9なら、「3番目を見る」という操作で取り出す値は9です。探索で答えとして求めるものが添字なのか値なのかも、問題の指示で確認します。

この章では添字を1から数えます。プログラミング言語や別の問題では0から数えることもあるため、ここで使った番号をそのまま別の表記へ移さないようにします。位置の約束、比較の順番、見つからない場合の終了条件を先に決めることが、実行を追う準備です。

<span id="search-linear"></span>
## <a class="lesson-term" data-lesson-term href="#lesson-term-ip-search-sort-term-1">線形探索</a>は、調べ終わった場所を一つずつ増やします

線形探索では、先頭から順に対象の値を比較します。一致すればそこで終了し、一致しなければ次の位置へ進みます。配列が大小順に並んでいなくても使えるため、未整理の記録を一度だけ探す場合にも適用できます。ただし最後まで見つからなければ、すべての要素を調べる必要があります。

配列の長さをNとすると、参照してよい添字は1からNです。現在位置iがN以下であることを確かめてから、その位置の値を取り出します。Nを超えた場所の値を比較してから終了しようとすると、存在しない場所を参照してしまいます。範囲の確認と値の比較は、それぞれ別の役割を持っています。

### 基本例：未整列の配列から9を探す

配列が7・4・9・2の順で、目的の値が9なら、1番目の7、2番目の4、3番目の9と比較します。3回目で一致し、答えの位置は3です。値そのものの9と位置の3を取り違えないよう、途中の記録には両方を書きます。

<figure id="ip-search-sort-array-record" data-ip-visual-type="artifact"><svg viewBox="0 0 320 195" width="320" height="195" role="img" aria-label="添字と値を別々に示し、比較中と確定済みの場所を注記した配列" style="color:var(--ink)"><rect x="18" y="45" width="61" height="57" fill="var(--paper)" stroke="currentColor"/><text x="48" y="32" fill="currentColor" font-size="17" text-anchor="middle">1</text><text x="48" y="82" fill="currentColor" font-size="24" text-anchor="middle">7</text><rect x="87" y="45" width="61" height="57" fill="var(--paper)" stroke="currentColor"/><text x="117" y="32" fill="currentColor" font-size="17" text-anchor="middle">2</text><text x="117" y="82" fill="currentColor" font-size="24" text-anchor="middle">4</text><rect x="156" y="45" width="61" height="57" fill="var(--blue)" stroke="currentColor"/><text x="186" y="32" fill="currentColor" font-size="17" text-anchor="middle">3</text><text x="186" y="82" fill="currentColor" font-size="24" text-anchor="middle">9</text><text x="186" y="132" fill="currentColor" font-size="15" text-anchor="middle">比較</text><rect x="225" y="45" width="61" height="57" fill="var(--paper)" stroke="currentColor"/><text x="255" y="32" fill="currentColor" font-size="17" text-anchor="middle">4</text><text x="255" y="82" fill="currentColor" font-size="24" text-anchor="middle">2</text><text x="160" y="174" fill="currentColor" font-size="17" text-anchor="middle">上＝添字　枠内＝値</text></svg><figcaption>線形探索の3回目。上の3は位置、枠内の9は記録された値です。色の付いた位置には「比較」の文字も付けています。</figcaption></figure>

同じ配列から5を探す場合は、四つすべてを比較しても一致しません。4番目を確認した後で位置を5へ進めると、長さ4を超えるため終了します。ここで必要なのは「見つからなかった」という結果です。最後に見た2や、最後の添字4を発見結果として返すと、未発見を誤って発見と扱うことになります。

繰返しを追うときは、最初の位置、比較する値、一致しなかった後の位置、範囲外になった瞬間を一組として記録します。値が先頭にある場合、最後にある場合、どこにもない場合を試すと、終了処理の間違いを見つけやすくなります。

<span id="search-binary"></span>
## <a class="lesson-term" data-lesson-term href="#lesson-term-ip-search-sort-term-2">二分探索</a>は、整列済みだから半分を候補から外せます

二分探索は、昇順などの規則で並んだデータの中央を調べ、目的の値がある可能性の残る側だけを次の候補にする方法です。中央の値より目的の値が大きいなら、その中央より左に目的の値はありません。この判断は、配列が昇順であることを前提にしています。

未整列のデータでは、中央より小さい値が右に混じることもあります。そこで値の大小だけから片側を捨てると、目的の要素まで捨ててしまいます。「二分探索は比較が少ない」という利点だけで選ばず、整列の前提を確かめる必要があります。

探索範囲の左端をleft、右端をrightとします。両端を含める約束なら、中央の添字midは(left＋right)÷2の小数部分を切り捨てて求めます。目的が中央より大きいときはleftをmid＋1へ、小さいときはrightをmid−1へ更新します。中央の値はすでに比較して一致しなかったので、次の範囲から外すために1を足したり引いたりするのです。

### 標準例：昇順の9件から31を探す

配列は3・7・11・18・24・31・45・52・70です。最初の範囲は1～9、中央の添字は5で、値は24になります。31は24より大きいので、1～5を除き、次の範囲を6～9にします。

次の中央は(6＋9)÷2の切捨てで7、値は45です。31は45より小さいので、7～9を除き、範囲を6～6へ狭めます。中央6の値は31なので、3回の比較で発見し、位置6を返します。候補範囲の幅だけで中央を求めると、元の配列の位置からずれるため、必ずその時点の左右の添字を使います。

<figure id="ip-search-sort-binary-trace" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>二分探索の実行記録</strong></p><div class="table-scroll" role="region" tabindex="0" aria-label="探索範囲と中央位置の記録"><table><caption>添字は1から。中央は小数部分を切り捨てます</caption><thead><tr><th scope="col">回</th><th scope="col">左・右</th><th scope="col">中央の添字</th><th scope="col">中央の値</th><th scope="col">次の判断</th></tr></thead><tbody><tr><th scope="row">1</th><td>1～9</td><td>5</td><td>24</td><td>左を6へ</td></tr><tr><th scope="row">2</th><td>6～9</td><td>7</td><td>45</td><td>右を6へ</td></tr><tr><th scope="row">3</th><td>6～6</td><td>6</td><td>31</td><td>発見</td></tr></tbody></table></div></div><figcaption>1回ごとに、比較済みの中央を除いて候補を狭めています。表に値の大小と次の範囲を残すと、飛ばした対象にも根拠があるか点検できます。</figcaption></figure>

### 変形例：見つからない32の終了まで追う

目的を32へ変えると、最初の中央24と次の45までは同じです。範囲6～6で値31を比較したとき、32の方が大きいのでleftを7にします。rightは6のままなので、左端が右端を超え、候補範囲が空になります。これが未発見で終わる条件です。

範囲6～6を「残り一つだから、目的の値のはず」と扱ってはいけません。最後の一要素でも、実際に一致するかの比較が必要です。またleftをmidのままにすると、同じ6～6を繰り返して抜けられなくなることがあります。範囲が毎回狭くなるかも、正しさを確かめる手掛かりです。

<section class="ip-visual-lab" data-ip-lab id="ip-search-sort-visual-lab"><h3>探す値を変え、範囲が残る理由を読む</h3><p>昇順の配列は3・7・11・18・24・31・45・52・70です。中央の値そのものではなく、中央の「添字」を計算してから値を取り出します。探す値がない場合も、終了条件まで追ってください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-search-sort-case">比較する条件</label><select id="ip-search-sort-case" data-ip-lab-choice><option value="0">31を探す</option><option value="1">32を探す</option><option value="2">18を探す</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="中央の24、45、31を比較し、3回で見つかります。比較済みの中央を次の範囲へ残さず、左を中央＋1、右を中央−1へ進めるため、範囲が確実に狭まります。" ><figure id="ip-search-sort-state-0" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>二分探索の実行記録</strong></p><div class="table-scroll" role="region" tabindex="0" aria-label="探索範囲と中央位置の記録"><table><caption>添字は1から。中央は小数部分を切り捨てます</caption><thead><tr><th scope="col">回</th><th scope="col">左・右</th><th scope="col">中央の添字</th><th scope="col">中央の値</th><th scope="col">次の判断</th></tr></thead><tbody><tr><th scope="row">1</th><td>1～9</td><td>5</td><td>24</td><td>31は右側。左を6へ</td></tr><tr><th scope="row">2</th><td>6～9</td><td>7</td><td>45</td><td>31は左側。右を6へ</td></tr><tr><th scope="row">3</th><td>6～6</td><td>6</td><td>31</td><td>一致。添字6で発見</td></tr></tbody></table></div></div><figcaption>31を探す</figcaption></figure><p>中央の24、45、31を比較し、3回で見つかります。比較済みの中央を次の範囲へ残さず、左を中央＋1、右を中央−1へ進めるため、範囲が確実に狭まります。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="31より大きく45より小さい範囲を絞った結果、左が右を超え、候補がなくなります。値がないときは最後の候補31を比較した後で終了し、添字6を答えとして返してはいけません。" hidden><figure id="ip-search-sort-state-1" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>二分探索の実行記録</strong></p><div class="table-scroll" role="region" tabindex="0" aria-label="探索範囲と中央位置の記録"><table><caption>添字は1から。中央は小数部分を切り捨てます</caption><thead><tr><th scope="col">回</th><th scope="col">左・右</th><th scope="col">中央の添字</th><th scope="col">中央の値</th><th scope="col">次の判断</th></tr></thead><tbody><tr><th scope="row">1</th><td>1～9</td><td>5</td><td>24</td><td>左を6へ</td></tr><tr><th scope="row">2</th><td>6～9</td><td>7</td><td>45</td><td>右を6へ</td></tr><tr><th scope="row">3</th><td>6～6</td><td>6</td><td>31</td><td>左を7へ。左7＞右6で終了</td></tr></tbody></table></div></div><figcaption>32を探す</figcaption></figure><p>31より大きく45より小さい範囲を絞った結果、左が右を超え、候補がなくなります。値がないときは最後の候補31を比較した後で終了し、添字6を答えとして返してはいけません。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="中央の切捨て方と配列の位置によって、この例では4回の比較になります。すべての対象を同じ回数で探すわけではありません。範囲の長さではなく、そのときの左右の添字から中央を求めます。" hidden><figure id="ip-search-sort-state-2" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>二分探索の実行記録</strong></p><div class="table-scroll" role="region" tabindex="0" aria-label="探索範囲と中央位置の記録"><table><caption>添字は1から。中央は小数部分を切り捨てます</caption><thead><tr><th scope="col">回</th><th scope="col">左・右</th><th scope="col">中央の添字</th><th scope="col">中央の値</th><th scope="col">次の判断</th></tr></thead><tbody><tr><th scope="row">1</th><td>1～9</td><td>5</td><td>24</td><td>右を4へ</td></tr><tr><th scope="row">2</th><td>1～4</td><td>2</td><td>7</td><td>左を3へ</td></tr><tr><th scope="row">3</th><td>3～4</td><td>3</td><td>11</td><td>左を4へ</td></tr><tr><th scope="row">4</th><td>4～4</td><td>4</td><td>18</td><td>一致。添字4で発見</td></tr></tbody></table></div></div><figcaption>18を探す</figcaption></figure><p>中央の切捨て方と配列の位置によって、この例では4回の比較になります。すべての対象を同じ回数で探すわけではありません。範囲の長さではなく、そのときの左右の添字から中央を求めます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>条件ごとの図の読み方と答え</summary><dl><dt>31を探す</dt><dd>中央の24、45、31を比較し、3回で見つかります。比較済みの中央を次の範囲へ残さず、左を中央＋1、右を中央−1へ進めるため、範囲が確実に狭まります。</dd><dt>32を探す</dt><dd>31より大きく45より小さい範囲を絞った結果、左が右を超え、候補がなくなります。値がないときは最後の候補31を比較した後で終了し、添字6を答えとして返してはいけません。</dd><dt>18を探す</dt><dd>中央の切捨て方と配列の位置によって、この例では4回の比較になります。すべての対象を同じ回数で探すわけではありません。範囲の長さではなく、そのときの左右の添字から中央を求めます。</dd></dl></details><p class="ip-lab-note">図の操作は理解のための練習で、学習記録の得点には含みません。</p></section>

## 比較回数と、準備の手間を分けて選びます

線形探索は最悪の場合N回の比較が必要です。二分探索では候補をほぼ半分ずつ減らすため、件数が大きいと比較回数を抑えられます。ただし、あらかじめ整列する作業や、途中へ値を追加する管理の手間もあります。1回だけ探す場合と、同じ整列済みデータを何度も探す場合では、全体として有利な方法が変わり得ます。

重複した値がある場合、ここで示した二分探索は一致する位置の一つを見つけます。常に最初の位置や最後の位置を返す方法ではありません。最初の出現位置が必要なら、一致後も左側を調べるなど、別の約束と処理が必要です。どの位置でもよいのかを、答えの要件と照合します。

<span id="search-selection-sort"></span>
## <a class="lesson-term" data-lesson-term href="#lesson-term-ip-search-sort-term-4">選択ソート</a>は、未整列部分の最小値を確定位置へ置きます

昇順にする選択ソートでは、未整列部分から最小の値を探し、その部分の先頭へ置きます。1回終えるたびに、先頭側の確定済み部分が一つ増えます。この確定済み部分は、すでに全体の中で小さい順に位置が決まっているため、その後の最小値探しから外せます。

「最初に見つけた、前より小さい値」を直ちに確定するのではありません。未整列部分を最後まで比較して、最小値の位置を覚え、最後に必要な交換を行います。比較すること、最小値の位置を記録すること、値を交換することは別の操作です。

### 応用例：7・4・9・2を昇順へ並べる

最初は4件全体が未整列です。7から調べ、4の方が小さいので最小候補を4へ変えます。9では候補を変えず、最後の2で最小候補が2になります。最小値の2と先頭の7を交換すると、2・4・9・7となり、先頭の2だけが確定します。

<figure id="ip-search-sort-sort-state" data-ip-visual-type="spatial"><svg viewBox="0 0 320 195" width="320" height="195" role="img" aria-label="添字と値を別々に示し、比較中と確定済みの場所を注記した配列" style="color:var(--ink)"><rect x="18" y="45" width="61" height="57" fill="var(--mint)" stroke="currentColor"/><text x="48" y="32" fill="currentColor" font-size="17" text-anchor="middle">1</text><text x="48" y="82" fill="currentColor" font-size="24" text-anchor="middle">2</text><text x="48" y="132" fill="currentColor" font-size="15" text-anchor="middle">確定</text><rect x="87" y="45" width="61" height="57" fill="var(--paper)" stroke="currentColor"/><text x="117" y="32" fill="currentColor" font-size="17" text-anchor="middle">2</text><text x="117" y="82" fill="currentColor" font-size="24" text-anchor="middle">4</text><rect x="156" y="45" width="61" height="57" fill="var(--paper)" stroke="currentColor"/><text x="186" y="32" fill="currentColor" font-size="17" text-anchor="middle">3</text><text x="186" y="82" fill="currentColor" font-size="24" text-anchor="middle">9</text><rect x="225" y="45" width="61" height="57" fill="var(--paper)" stroke="currentColor"/><text x="255" y="32" fill="currentColor" font-size="17" text-anchor="middle">4</text><text x="255" y="82" fill="currentColor" font-size="24" text-anchor="middle">7</text><text x="160" y="174" fill="currentColor" font-size="17" text-anchor="middle">上＝添字　枠内＝値</text></svg><figcaption>1回目の選択が終わった状態です。最小値2は確定しましたが、残る4・9・7はまだ並べ終わっていません。確定済みという状態を、枠の注記でも示しています。</figcaption></figure>

2回目は残る4・9・7から最小の4を選びます。すでに未整列部分の先頭なので値の交換は不要ですが、4の位置はここで確定します。3回目は9と7を比べて交換し、2・4・7・9になります。残る最後の9は、それまでに小さい値がすべて前へ置かれたため、その位置で決まります。

比較回数は1回目3回、2回目2回、3回目1回で合計6回です。実装によって比較や交換の数え方が異なることがあるので、問題が何を一回と数えるかを確認します。「交換しなかったから処理していない」と考えると、2回目の比較を落としてしまいます。

## 隣同士を比べる方法とは、確定までの動きが違います

<a class="lesson-term" data-lesson-term href="#lesson-term-ip-search-sort-term-5">バブルソート</a>は、隣り合う二要素を比べ、昇順と逆なら交換する操作を繰り返します。左から右へ一巡すると、大きい値が少しずつ右へ移り、その巡回で最大の値が右端へ届きます。選択ソートのように、最小値の位置を最後まで覚えて一度交換する動きとは異なります。

同じ7・4・9・2なら、7と4を交換して4・7・9・2、次に7と9はそのまま、9と2を交換して4・7・2・9になります。一巡後に確定するのは右端の9で、残る前半はまだ整列済みではありません。アルゴリズム名だけを当てはめず、どの比較がどの交換を起こすかを追ってください。

分割して処理する整列など、ほかの方法もあります。名称と代表的な動きを比較する際は、未処理と処理済みの境目、繰返しで変わる範囲、終了時に成立すべき順序を手掛かりにします。高度な実装の細部は補足であり、この章では短い配列を正確に追う方法を優先します。

## 自力で途中の状態を求める

1. 配列8・1・6・3から3を線形探索します。先頭から何回比較し、返す位置はいくつになりますか。
2. 昇順2・5・9・14・20・28・35から14を二分探索します。両端を含め、中央を切り捨てると、最初の中央添字と比較する値は何ですか。
3. 6・2・8・1を選択ソートするとき、最初の一巡後の配列を書いてください。確定した位置も示します。
4. 同じ6・2・8・1を左から右へバブルソートで一巡させた後の配列を書き、選択ソートと違う理由を説明します。

<details><summary>解答と途中の考え方を読む</summary><p>1は8、1、6、3と比較するので4回、返す位置は4です。値3と添字4を分けます。</p><p>2は(1＋7)÷2＝4で、添字4の値14です。最初に一致するので1回で終了します。</p><p>3は全体の最小値1と先頭6を交換して、1・2・8・6です。確定は先頭の1で、右側すべてが整列したわけではありません。</p><p>4は6と2を交換して2・6・8・1、6と8はそのまま、8と1を交換して2・6・1・8です。隣の比較ごとに交換する方法なので、未整列部分から最小値を選ぶ方法とは途中状態が異なります。最大の8が右端で確定します。</p></details>

## 追跡では、位置・値・範囲を別々に記録します

探索なら何が候補に残り、整列ならどこまで位置が確定したかを確認します。比較の前提、更新する変数、終了時に返す結果を言葉で説明できれば、数字が変わった問題にも対応できます。見つからない場合や、交換が起きない場合を省かずに確かめることが、処理の読み違いを防ぐ基本です。

## 出典と適用範囲

[IPA「ITパスポート試験 シラバス Ver.6.5」](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の項目36・37を参照しました。確認日：2026年11月28日。図と例題は独自に作成した学習用のものです。
