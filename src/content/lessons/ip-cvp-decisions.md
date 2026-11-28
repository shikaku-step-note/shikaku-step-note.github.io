---
{
  "stableId": "ip-cvp-decisions",
  "qualification": "it-passport",
  "title": "損益分岐点と利益計画：限界利益から販売量を決める",
  "description": "固定費と単位変動費から必要販売量を求め、能力制約・価格変更の効果を判断する。仕組みから例題、条件変更と理解度チェックまで学べる無料教材です。",
  "order": 6,
  "minutes": 115,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 1,
  "syllabus": [
    3
  ],
  "objectives": [
    "売上・変動費・固定費から利益の式を組み立てる",
    "損益分岐点と目標利益に必要な数量を計算する",
    "値下げ・能力制約・投資による条件変更を比較する"
  ],
  "prerequisite": "「財務諸表の読み方：利益・現金・財政状態をつなぐ」の基本を使います。必要な考え方は本章でも短く振り返ります。",
  "keywords": [
    "損益分岐点",
    "限界利益",
    "固定費",
    "変動費",
    "目標利益"
  ],
  "glossary": [
    {
      "term": "固定費",
      "definition": "ここで考える販売量の範囲では、数量が変わっても総額が一定とする費用です。"
    },
    {
      "term": "変動費",
      "definition": "販売量や生産量などに応じて総額が変わる費用です。"
    },
    {
      "term": "限界利益",
      "definition": "売上高から変動費を差し引いた額です。固定費の回収と利益の確保に使われる部分を表します。"
    },
    {
      "term": "損益分岐点",
      "definition": "売上高と総費用が等しく、利益が0になる売上高や販売量です。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "cvp-decisions-term-1",
      "term": "固定費",
      "definition": "ここで考える販売量の範囲では、数量が変わっても総額が一定とする費用です。"
    },
    {
      "id": "cvp-decisions-term-2",
      "term": "変動費",
      "definition": "販売量や生産量などに応じて総額が変わる費用です。"
    },
    {
      "id": "cvp-decisions-term-3",
      "term": "限界利益",
      "definition": "売上高から変動費を差し引いた額です。固定費の回収と利益の確保に使われる部分を表します。"
    },
    {
      "id": "cvp-decisions-term-4",
      "term": "損益分岐点",
      "definition": "売上高と総費用が等しく、利益が0になる売上高や販売量です。"
    }
  ]
}
---

<span id="ip-cvp-decisions-teaching-1"></span>

## 販売一個が、固定費の回収にいくら貢献するか

<a class="lesson-term" data-lesson-term href="#lesson-term-cvp-decisions-term-4">損益分岐点</a>分析は、販売量と費用の関係を使って、赤字から黒字へ変わる境界を調べる方法です。売上の全額が利益になるわけではありません。販売量に応じて総額が変わる材料費などを<a class="lesson-term" data-lesson-term href="#lesson-term-cvp-decisions-term-2">変動費</a>と呼びます。一方、分析する操業範囲内では販売量が変わっても総額が一定とする家賃などが<a class="lesson-term" data-lesson-term href="#lesson-term-cvp-decisions-term-1">固定費</a>です。売上から変動費を先に差し引き、残った額で固定費を回収します。固定費を回収し終えた後に残る分が利益です。

<span id="ip-scope-3-1"></span>

一個当たりの販売価格をp円、単位変動費をv円、販売量をq個、固定費をF円とすると、売上はpq、変動費はvqとなります。したがって利益はpq−vq−F＝(p−v)q−Fです。p−vは一個当たりの<a class="lesson-term" data-lesson-term href="#lesson-term-cvp-decisions-term-3">限界利益</a>であり、一個売るたびに固定費の回収へ回せる金額と考えられます。

この式は、分析する範囲で販売価格と単位変動費が一定、固定費も一定という仮定を置きます。販売量を増やすと追加の店舗が必要になる場合や、値引きが段階的に変わる場合は、その条件ごとに式を作り直します。売れ残りや生産量との違いがある設問では、それらの条件も確認してください。

<span id="ip-cvp-decisions-teaching-2"></span>

## 基本例：赤字がなくなる販売量を求める

一個2,000円の商品を販売し、一個当たりの変動費が1,200円、月間固定費が160,000円とします。一個当たりの限界利益は800円です。200個売ると800×200＝160,000円が残り、固定費と等しくなるので利益は0円になります。これが数量で表した損益分岐点です。

式で確かめると、800q−160,000＝0からq＝200です。売上高に直すと2,000×200＝400,000円になります。別の検算では、200個分の変動費240,000円と固定費160,000円を合計すると400,000円で、売上高と一致します。

数量を求めた式の答えに円の単位を付ける誤りに注意します。固定費の単位は円、一個当たりの限界利益の単位は円／個なので、割った結果は個です。何を求めているかを単位で確かめると、損益分岐点売上高との取り違えを見つけられます。

<figure id="ip-cvp-decisions-lines" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="固定費16万円、価格2000円、変動費1200円の模式グラフ" viewBox="0 0 480 320" width="480" height="320" style="max-width:100%;height:auto;color:var(--ink)"><line x1="60" y1="250" x2="440" y2="250" stroke="currentColor" stroke-width="3"/><line x1="60" y1="250" x2="60" y2="20" stroke="currentColor" stroke-width="3"/><line x1="60" y1="250" x2="420" y2="25" stroke="var(--teal)" stroke-width="3"/><line x1="60" y1="190" x2="420" y2="55" stroke="var(--muted)" stroke-width="3"/><text x="20" y="25" font-size="26" text-anchor="start" fill="currentColor">金額</text><text x="365" y="285" font-size="26" text-anchor="start" fill="currentColor">販売量</text><text x="345" y="28" font-size="26" text-anchor="start" fill="currentColor">売上</text><text x="345" y="105" font-size="26" text-anchor="start" fill="currentColor">総費用</text><text x="68" y="182" font-size="26" text-anchor="start" fill="currentColor">固定費</text><text x="265" y="278" font-size="26" text-anchor="start" fill="currentColor">200個</text><line x1="300" y1="105" x2="300" y2="245" stroke="var(--muted)" stroke-width="1"/><circle cx="300" cy="100" r="7" fill="var(--teal)"/></svg><figcaption id="ip-cvp-decisions-lines-caption">模式図。売上と費用が一致する販売量は200個です。縦軸の数値目盛りは省略し、交点と傾きの意味を示しています。</figcaption></figure>

<span id="ip-cvp-decisions-teaching-3"></span>

## 限界利益率を使う場合も、同じ関係を見ている

限界利益率は、限界利益÷売上高です。この例では一個当たり800÷2,000＝0.4なので、売上高の40％が固定費の回収に使われます。損益分岐点売上高は固定費÷限界利益率＝160,000÷0.4＝400,000円です。40という整数をそのまま分母にすると100分の1の答えになるため、40％は0.4として扱います。

変動費率を使うと、1,200÷2,000＝0.6です。売上高の60％が変動費に必要なので、残る割合は1−0.6＝0.4となります。したがって固定費÷(1−変動費率)も同じ答えになります。複数の公式を別々に暗記するより、売上のどの部分が固定費に回るかを図で確認すると整理しやすくなります。

<span id="ip-cvp-decisions-teaching-4"></span>

## 標準例：目標利益から必要数量を逆算する

月間利益を50,000円確保したい場合は、固定費160,000円に加えて利益50,000円を限界利益でまかないます。必要な限界利益は210,000円です。一個800円なので、210,000÷800＝262.5個となります。商品を半個単位で販売できない条件なら、少なくとも263個必要です。

262個では800×262−160,000＝49,600円となり、目標に400円届きません。263個なら50,400円で達成します。設問が「目標以上」としている場合、四捨五入で262個に下げると条件を破るため、端数の扱いを答えの意味から決めます。

売上高で求める場合は、(固定費＋目標利益)÷限界利益率＝210,000÷0.4＝525,000円です。ただし販売単位が整数なら、実際に必要な売上高は263×2,000＝526,000円です。連続量として計算した境界と、実行可能な数量から得る金額を区別します。

<figure id="ip-cvp-decisions-unit-money" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>一個2,000円の使い道</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-cvp-decisions-strategy-doc-unit-caption"><table><caption id="ip-cvp-decisions-strategy-doc-unit-caption">一個2,000円の使い道</caption><thead><tr><th scope="col">内訳</th><th scope="col">金額</th><th scope="col">役割</th></tr></thead><tbody><tr><th scope="row">変動費</th><td>1,200円</td><td>販売量に比例</td></tr><tr><th scope="row">限界利益</th><td>800円</td><td>固定費の回収と利益</td></tr><tr><th scope="row">販売価格</th><td>2,000円</td><td>二つの合計</td></tr></tbody></table></div></div><figcaption id="ip-cvp-decisions-unit-money-caption">一個当たりの800円を積み上げ、月の固定費160,000円を回収します。</figcaption></figure>

<span id="ip-cvp-decisions-teaching-5"></span>

## 条件変更例：値下げをすると、必要販売量が増える

販売価格を1,800円へ下げ、単位変動費1,200円と固定費160,000円は変わらないとします。一個当たりの限界利益は600円に減るため、損益分岐点は160,000÷600≒266.67個です。整数単位なら267個が必要で、従来の200個より多く売らなければなりません。

値下げ前に250個売れていたなら利益は40,000円です。値下げ後に同じ40,000円を確保するには、(160,000＋40,000)÷600≒333.33個なので334個必要です。売上数量が増えるという予測だけでは、利益が増えるとは言えません。数量の増加が、一個当たりの貢献額の減少を補えるかを確かめます。

実際の販売能力が月300個までという条件なら、値下げ後の最大利益は600×300−160,000＝20,000円です。40,000円という目標には届きません。必要数量を計算するだけで終わらず、設備や人員の制約と照合するところまでが判断です。

<span id="ip-cvp-decisions-teaching-6"></span>

## 追加投資をするときは、総額と増分の両方を照合する

従来の価格2,000円、変動費1,200円へ戻り、固定費を月40,000円追加すれば販売可能数を増やせるとします。追加固定費だけを回収するには40,000÷800＝50個の追加販売が必要です。追加販売が40個にとどまるなら、限界利益32,000円より費用40,000円の方が大きく、利益は8,000円減ります。

一方、追加販売が80個なら、限界利益64,000円から追加固定費40,000円を差し引き、利益は24,000円増えます。これは計画変更による増分の比較です。最終判断では従来の販売量も含む総利益を計算し、予算や目標を満たしているかを別に確認します。

すでに支払い、案の選択によって取り戻せない費用は、これからの増分比較で扱う費用とは異なります。設問が将来の選択を問うときは、案によって変わる収入・費用を整理します。ただし、個別の会計処理や税務上の損金の扱いまでこの簡略式で決めるものではありません。

<section class="ip-visual-lab" data-ip-lab id="ip-cvp-decisions-visual-lab" aria-labelledby="ip-cvp-decisions-visual-lab-title"><h3 id="ip-cvp-decisions-visual-lab-title">条件を変えて、変わる箇所と理由を確かめる</h3><p>表示された記録・図を読み、先に結論を考えてから別の条件を選んでください。数値だけでなく、どの前提が変わるかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を選ぶ</legend><label for="ip-cvp-decisions-lab-choice">条件の段階（0〜2）</label><input id="ip-cvp-decisions-lab-choice" type="range" data-ip-lab-choice min="0" max="2" step="1" value="0"><output data-ip-lab-value>通常価格で250個</output></fieldset><div data-ip-lab-state="0" data-ip-lab-label="通常価格で250個" data-ip-lab-summary="一個当たりの限界利益は800円です。250個分を積み上げると200,000円となり、固定費を引いた利益は40,000円です。販売量だけでなく、一個から残る額も比較します。"><h4>通常価格で250個</h4><div class="ip-worked-artifact"><p><strong>通常価格で250個</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-cvp-decisions-strategy-doc-state0-caption"><table><caption id="ip-cvp-decisions-strategy-doc-state0-caption">通常価格で250個</caption><thead><tr><th scope="col">計算する段階</th><th scope="col">円</th></tr></thead><tbody><tr><th scope="row">売上</th><td>500000</td></tr><tr><th scope="row">変動費</th><td>300000</td></tr><tr><th scope="row">限界利益</th><td>200000</td></tr><tr><th scope="row">固定費</th><td>160000</td></tr><tr><th scope="row">利益</th><td>40000</td></tr></tbody></table></div></div><p>一個当たりの限界利益は800円です。250個分を積み上げると200,000円となり、固定費を引いた利益は40,000円です。販売量だけでなく、一個から残る額も比較します。</p></div><div data-ip-lab-state="1" data-ip-lab-label="値下げ後も250個" data-ip-lab-summary="一個当たりの限界利益は600円です。250個分を積み上げると150,000円となり、固定費を引いた利益は-10,000円です。販売量だけでなく、一個から残る額も比較します。" hidden><h4>値下げ後も250個</h4><div class="ip-worked-artifact"><p><strong>値下げ後も250個</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-cvp-decisions-strategy-doc-state1-caption"><table><caption id="ip-cvp-decisions-strategy-doc-state1-caption">値下げ後も250個</caption><thead><tr><th scope="col">計算する段階</th><th scope="col">円</th></tr></thead><tbody><tr><th scope="row">売上</th><td>450000</td></tr><tr><th scope="row">変動費</th><td>300000</td></tr><tr><th scope="row">限界利益</th><td>150000</td></tr><tr><th scope="row">固定費</th><td>160000</td></tr><tr><th scope="row">利益</th><td>-10000</td></tr></tbody></table></div></div><p>一個当たりの限界利益は600円です。250個分を積み上げると150,000円となり、固定費を引いた利益は-10,000円です。販売量だけでなく、一個から残る額も比較します。</p></div><div data-ip-lab-state="2" data-ip-lab-label="値下げ後334個" data-ip-lab-summary="一個当たりの限界利益は600円です。334個分を積み上げると200,400円となり、固定費を引いた利益は40,400円です。販売量だけでなく、一個から残る額も比較します。" hidden><h4>値下げ後334個</h4><div class="ip-worked-artifact"><p><strong>値下げ後334個</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-cvp-decisions-strategy-doc-state2-caption"><table><caption id="ip-cvp-decisions-strategy-doc-state2-caption">値下げ後334個</caption><thead><tr><th scope="col">計算する段階</th><th scope="col">円</th></tr></thead><tbody><tr><th scope="row">売上</th><td>601200</td></tr><tr><th scope="row">変動費</th><td>400800</td></tr><tr><th scope="row">限界利益</th><td>200400</td></tr><tr><th scope="row">固定費</th><td>160000</td></tr><tr><th scope="row">利益</th><td>40400</td></tr></tbody></table></div></div><p>一個当たりの限界利益は600円です。334個分を積み上げると200,400円となり、固定費を引いた利益は40,400円です。販売量だけでなく、一個から残る額も比較します。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>通常価格で250個</dt><dd>一個当たりの限界利益は800円です。250個分を積み上げると200,000円となり、固定費を引いた利益は40,000円です。販売量だけでなく、一個から残る額も比較します。</dd><dt>値下げ後も250個</dt><dd>一個当たりの限界利益は600円です。250個分を積み上げると150,000円となり、固定費を引いた利益は-10,000円です。販売量だけでなく、一個から残る額も比較します。</dd><dt>値下げ後334個</dt><dd>一個当たりの限界利益は600円です。334個分を積み上げると200,400円となり、固定費を引いた利益は40,400円です。販売量だけでなく、一個から残る額も比較します。</dd></dl></details><p class="ip-lab-note">図の操作は、このページで理解を確かめる練習です。章末のテストとは別で、操作自体は得点に加算しません。</p></section>

<span id="ip-cvp-decisions-teaching-7"></span>

## 利益の図を読むときの確認

費用のグラフは、販売量0でも固定費の高さから始まります。売上の線は0から始まり、一個当たり販売価格の分だけ上昇します。二本の交点が損益分岐点で、交点より右側では売上が費用を上回ります。線の傾きが価格や単位変動費を表すことを意識すると、条件変更の方向を予測できます。

単位変動費が販売価格以上になった場合は、一個売っても固定費の回収へ回る額が0以下です。固定費が正で他の利益源がないこのモデルでは、販売量を増やすだけで黒字にはなりません。分母が0や負になる式へ無理に通常の損益分岐点の解釈を当てはめず、まず限界利益の意味に戻って考えます。

<span id="ip-cvp-decisions-independent"></span>

## 新しい資料で、自分で判断する

### 練習1

価格1,500円、単位変動費900円、固定費180,000円の商品で、月間利益72,000円以上を得るには何個必要ですか。販売は整数単位です。

<details><summary>解答と考え方を読む</summary><p>限界利益は600円。固定費と目標利益の合計252,000円を600円で割ると420個です。検算は売上630,000−変動費378,000−固定費180,000＝72,000円です。</p></details>

### 練習2

上の条件で価格を1,400円に下げると、同じ目標利益には何個必要ですか。月間販売能力が480個なら達成できますか。

<details><summary>解答と考え方を読む</summary><p>限界利益は500円なので252,000÷500＝504個必要です。480個では500×480−180,000＝60,000円にとどまり、目標未達です。値下げで販売数が増えても、能力の上限を超える計画は実行できません。</p></details>

## 学び直すときの確認

固定費と単位変動費から必要販売量を求め、能力制約・価格変更の効果を判断することを、条件と途中の判断を添えて説明できるか確かめてください。答えが違った場合は、式や用語だけでなく、対象・時点・単位・目的のどれを読み違えたかを元の例題へ戻って調べます。

## 公式資料

[IPA ITパスポート試験シラバスVer.6.5](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の番号3を参照しました（2026年11月28日確認）。本文・数値・問題・図は独自教材です。現行の適用範囲と、2027年度の改定案は区別しています。
