---
{
  "stableId": "cb2-services",
  "qualification": "cost-beginner",
  "title": "サービス別の利益計算｜修理・役務・小売",
  "description": "修理や役務をサービス別に集計します。完了した仕事の売上と原価を対応させ、共通費の配賦で各サービスの利益がどう変わるかを学びます。",
  "order": 19,
  "minutes": 114,
  "sample": false,
  "unit": 3,
  "subject": "cost",
  "syllabus": [
    3
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材。2026年度・2027年度とも範囲変更なし。",
  "updated": "2026-12-02",
  "objectives": [
    "顧客・作業・案件など原価を計算する単位を決め、直接費と共通費を整理する",
    "サービス別の作業時間・消費額・配賦条件から原価と利益を計算する",
    "完了と未完了の指定条件や小売の在庫を区別し、サービスの違いに応じた原価の流れを説明する"
  ],
  "prerequisite": "製品別の直課・配賦、数量と原価、売上総利益と営業利益の計算を復習してください。",
  "keywords": [
    "サービス別原価",
    "原価計算の対象",
    "作業時間",
    "共通費",
    "案件別損益",
    "小売業",
    "サービス別利益の計算"
  ],
  "glossary": [
    {
      "term": "サービス別原価",
      "definition": "修理や相談など、区別したサービスへ対応させて集計する資源消費の金額。"
    },
    {
      "term": "原価計算の単位",
      "definition": "製品1個、顧客1人、作業1件など、原価を求めたり比較したりする際の対象の大きさ。"
    },
    {
      "term": "直接作業時間",
      "definition": "対象の製品やサービスに直接対応させて記録した作業の時間。"
    },
    {
      "term": "案件別原価",
      "definition": "個別の仕事や契約上の案件など、定めた対象へ集計する原価。"
    },
    {
      "term": "完了した役務の原価",
      "definition": "この課の学習条件で、完了して売上を計上したサービスへ対応させる原価。"
    },
    {
      "term": "未完了案件の原価",
      "definition": "この課の学習条件で、まだ完了していない案件に集め、次の期間へ引き継ぐと指定された原価。"
    },
    {
      "term": "商品売上原価",
      "definition": "小売などで販売した商品に対応する仕入原価等の金額。未販売の在庫原価と区別する。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "service-cost",
      "term": "サービス別原価",
      "definition": "修理の種類など、あるサービスに対応する資源の消費の金額。"
    },
    {
      "id": "service-time",
      "term": "作業時間",
      "definition": "サービスを実施するために要した時間。共通費を配賦する基準にも使えます。"
    },
    {
      "id": "unfinished-service",
      "term": "未完了案件",
      "definition": "月末などの区切り時点で、完了の条件をまだ満たさない仕事。"
    }
  ]
}
---

<span id="first-reading"></span>

<a class="lesson-term" data-lesson-term href="#lesson-term-service-cost">サービス別原価</a>は、修理や検査など、サービスを提供するために使った資源の金額です。修理一件を計算対象とするなら、使った部品代や担当者の<a class="lesson-term" data-lesson-term href="#lesson-term-service-time">作業時間</a>を、その一件に対応させます。メニューごとの利益を知りたいときは、同じメニューの仕事を集めてから、共通の設備費や作業場費を資料で指定された基準で配ります。

月の途中から始め、まだ終わっていない仕事が<a class="lesson-term" data-lesson-term href="#lesson-term-unfinished-service">未完了案件</a>です。この章では、問題で未完了分の原価を翌月へ持ち越すと指定されたときに、どの金額を持ち越すかを扱います。完了した仕事の売上だけを集める場合は、先に受け取った代金と提供したサービスを区別してから、当月に対応する原価を差し引きます。

<span id="objective-1"></span>

<span id="worked-services-unit-selection"></span>

## 対象と単位を決めてから、資源を対応させる

たとえば、修理店が短時間の調整と部品交換の二つのメニューを提供しているとします。売上をメニュー別に比較するなら、それぞれに使った部品と作業時間を記録します。作業場の費用は共通なので、指定された時間や面積などの基準で分けます。

サービス1件の料金は、顧客へ請求する価格です。サービス1件の原価は、その仕事に使った資源の金額です。料金が同じでも、作業に必要な時間が増えれば原価は増えることがあります。売上の多いメニューが、必ず大きい利益を残すとは限りません。

共通費を配る対象の範囲も確かめましょう。サービス提供に使う設備・作業場の費用と、店全体の販売・管理の費用を、この課では資料の指示に従って区別します。すでにサービス原価へ含めた費用を、営業利益の段階で再び引かないようにします。

<span id="objective-2"></span>

## 時間と材料から、メニュー別の原価を組み立てる

<span id="worked-1"></span>

### 例題1：二つの修理メニューを比較する

調整メニューAと交換メニューBについて、当月完了し売上を計上した修理だけを集計します。未完了の仕事はなく、同じメニューの1件当たり原価は均一です。資料は次のとおりです。

<figure id="unit3-services-model">
<figcaption id="unit3-services-model-caption">対象と集計単位を決める手順</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit3-services-model-caption">

| メニュー | 件数 | 1件の部品費 | 1件の直接作業時間 | 1件の料金 |
| --- | ---: | ---: | ---: | ---: |
| A | 80件 | 500円 | 0.75時間 | 3,500円 |
| B | 40件 | 1,200円 | 1.5時間 | 6,500円 |

</div>
</figure>

作業賃率は1時間1,600円です。サービス提供の共通費96,000円を直接作業時間で配賦します。Aの時間は80×0.75＝60時間、Bは40×1.5＝60時間で、合計120時間です。配賦率は96,000÷120＝800円/時間となります。

Aの1件原価は、部品500＋労務0.75×1,600＋共通費0.75×800＝2,300円です。Bは1,200＋1.5×1,600＋1.5×800＝4,800円です。Bは料金が高い一方で、原価も高いことが分かります。

月間では、Aの売上280,000円、売上原価184,000円、売上総利益96,000円です。Bは売上260,000円、売上原価192,000円、売上総利益68,000円です。Aの方が1件当たりの売上総利益は1,200円と小さく、Bは1,700円ですが、件数が違うため月間の利益額はAの方が大きくなりました。

| 月間の損益 | A | B | 合計 |
| --- | ---: | ---: | ---: |
| 売上高 | 280,000円 | 260,000円 | 540,000円 |
| 売上原価 | 184,000円 | 192,000円 | 376,000円 |
| 売上総利益 | 96,000円 | 68,000円 | 164,000円 |

別に販売・管理費54,000円があり、売上高比で配る条件なら、売上比28：26からA28,000円、B26,000円です。営業利益はA68,000円、B42,000円、合計110,000円になります。サービス提供の共通費96,000円は原価へ反映済みなので、ここではもう引きません。

時間でも検算できます。部品合計は80×500＋40×1,200＝88,000円、労務費120×1,600＝192,000円、共通費96,000円です。合計376,000円が売上原価と一致します。件数を配賦基準へ使うとA：B＝2：1になり、指定された時間比1：1とは別の負担額になってしまいます。

### 件数だけで作業の効率を決めない

80件のAと40件のBは件数が倍違いますが、直接作業時間は同じ60時間です。仕事の内容が違う場合、件数だけで担当者の効率を比べると誤解を生むことがあります。原価を計算する単位は、比較したい内容に合っている必要があります。

利益の指標も同様です。1件当たり利益、月間合計利益、作業1時間当たりの利益は、別の問いに答えています。設問が求める単位を読み、同じ単位の数字同士を比較しましょう。

<span id="worked-2"></span>

### 例題2：サービスが一種類だけでも共通費は残る

相談サービスだけを行う事業を考えます。当月25件を完了し、料金は1件8,000円、1件当たり直接原価は3,000円です。サービス提供のための共通費は月50,000円、別の販管費は35,000円です。未完了案件はなく、共通費50,000円を全件へ均等に負担させると指定します。

売上高は25×8,000＝200,000円、直接原価は25×3,000＝75,000円です。これに共通費50,000円を加えた売上原価125,000円を引くと、売上総利益75,000円です。販管費35,000円を引いた営業利益は40,000円です。

1件当たりで見れば、共通費の負担は50,000÷25＝2,000円で、提供原価は5,000円です。料金8,000円との差3,000円が1件当たり売上総利益となり、25件で75,000円になります。全体と単位額の両方で同じ結果を確認できます。

「サービスは一種類だから配賦する費用はない」と考えると、50,000円を計算から落としてしまいます。複数メニュー間で分ける必要はなくても、そのサービス全体の原価には含めます。逆に、50,000円を1件の費用と誤読し25倍すると、費用を過大に集計します。月額か1件額かを率や単価の横へ書き添えてください。

<span id="objective-3"></span>

## 未完了案件は、問題が指定する原価の扱いを確認する

サービスには、その場で終わる仕事も、月をまたぐ仕事もあります。この課の次の例では、完了した案件で売上を計上し、未完了案件の原価は次月へ引き継ぐ、と学習条件を定めます。すべてのサービスの会計処理が一律にこの方法になるという意味ではありません。

必要なのは、収益に対応させる原価の範囲を資料から読むことです。「サービスだから在庫は絶対にない」「未完了だから費用は全部無視する」といった決め付けを避け、何が記録され、どの期間へ置く条件なのかを確認しましょう。未完了でも資源を消費した事実は変わりません。

<span id="worked-3"></span>

### 例題3：完了案件と未完了案件を分ける

月初に未完了案件はありません。当月、案件Kは完了して売上110,000円を計上し、案件Lは未完了で売上を計上していません。この問題ではLの原価を翌月へ引き継ぐと指定します。材料費はK18,000円、L12,000円、直接作業時間はK20時間、L10時間です。賃率1,800円/時間、サービス共通費の指定配賦率600円/時間を使います。

Kの原価は18,000＋20×1,800＋20×600＝66,000円です。Lの原価は12,000＋10×1,800＋10×600＝36,000円です。合計102,000円が当月に両案件へ集まった原価で、このうち完了したKの66,000円を売上へ対応させます。

Kの売上総利益は110,000−66,000＝44,000円です。当月の販管費20,000円を引くと営業利益24,000円になります。Lの36,000円まで同時に売上原価へ入れると、営業利益が−12,000円となり、今回指定された期間対応と合わなくなります。

原価の検算は、当月投入102,000＝完了原価66,000＋未完了原価36,000円です。Lの費用を消したわけではなく、次の期間へ引き継ぐと指定された場所へ残しています。Lの売上を予想して当月へ追加することもできません。売上と原価の両方で、与えられた計上条件を保ちます。

翌月にLが完了するなら、引き継いだ36,000円へ翌月の追加原価を足して、完了した仕事の原価を求めます。当月投入額だけで翌月の完了原価を決めると、前月分を計算へ含められません。製造業で学んだ保存関係は、集計対象と計上条件を定めた案件でも役立ちます。

## 小売では仕入れた商品の販売原価を対応させる

公式の内容説明は、飲食店・小売を含むサービス業の例も挙げています。小売で仕入れた商品をそのまま販売する例では、製造の材料費や工場労務費を作る必要はありません。売れた商品の原価と、店舗の販売・管理に使う費用を分けて利益を計算します。

### 例題4：二つの商品部門の利益を読む

小売店の部門Pは月初商品16,000円、当月仕入84,000円、月末商品20,000円、売上140,000円です。部門Qは月初10,000円、当月仕入60,000円、月末商品30,000円、売上80,000円です。評価額を指定どおり使い、ほかの商品増減はありません。店舗の共通販管費30,000円を、指定の売場面積比P：Q＝2：1で分けます。

Pの売上原価は16,000＋84,000−20,000＝80,000円、売上総利益は60,000円です。Qは10,000＋60,000−30,000＝40,000円、売上総利益40,000円です。共通販管費を20,000円と10,000円へ分け、営業利益はP40,000円、Q30,000円、全体70,000円となります。

全体の売上220,000−売上原価120,000−販管費30,000＝70,000円と確かめます。仕入合計144,000円をそのまま売上原価へ置くと、月初と月末の在庫を反映できません。また売上比で配ると面積比とは違う答えになります。業種が変わっても、原価の対応、在庫の条件、配賦の指示を読む順序は同じです。

<span id="worked-services-two-drivers-diagnostic"></span>

### 例題：全体の利益が合っていても、メニュー別原価を確かめる

出張点検の短時間コースと精密コースでは、点検機器を使う時間と訪問回数が異なります。共通費に二つの配賦基準が指定されている場合は、費用ごとに集計を分けます。この例では、機器の共通費は利用時間、訪問の共通費は訪問回数で配賦します。担当者が両方を機器利用時間で配っていたとき、どの利益が動くかを確認しましょう。

当月に受け付けた案件はすべて完了し、未完了案件の持ち越しはありません。短時間コースは16件、精密コースは24件で、再訪問も含めた実際の訪問回数を記録しています。直接原価には案件ごとに把握できる作業者の賃金や消耗品費が含まれ、下表の共通費は別に集計されています。販管費は各コースに直接把握できる分だけです。

**表：コース別の実績と共通費の集計**

<figure id="unit3-services-comparison">
<figcaption id="unit3-services-comparison-caption">共通費を配賦する基準とサービス別利益</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit3-services-comparison-caption">

| 当月の資料 | 短時間コース | 精密コース | 全体 |
| --- | ---: | ---: | ---: |
| 完了件数 | 16件 | 24件 | 40件 |
| 点検機器の利用時間 | 80時間 | 40時間 | 120時間 |
| 延べ訪問回数 | 20回 | 30回 | 50回 |
| 売上高 | 224,000円 | 216,000円 | 440,000円 |
| サービスの直接原価 | 128,000円 | 92,000円 | 220,000円 |
| コース別に把握できる販管費 | 4,000円 | 6,000円 | 10,000円 |
| 点検機器の共通費 | 配賦前 | 配賦前 | 96,000円 |
| 訪問の共通費 | 配賦前 | 配賦前 | 60,000円 |

</div>
</figure>

**手順1　共通費ごとに、配賦率の単位を付ける。** 点検機器の共通費は、96,000円÷120時間＝800円/時間です。利用時間に掛けると、短時間コース64,000円、精密コース32,000円となります。訪問の共通費は、60,000円÷50回＝1,200円/回です。短時間コース24,000円、精密コース36,000円を負担します。ここでは再訪問も原価を分ける根拠になるため、完了件数40件を訪問回数の代わりに使うと指定と異なります。

**手順2　共通費を直接原価に加え、損益表を作る。** 共通費の負担は短時間コースが88,000円、精密コースが68,000円。これをそれぞれの直接原価へ加えると、売上原価は216,000円と160,000円です。売上から売上原価を引いて売上総利益を求め、その後で販管費を引きます。

**表：指定の基準で求めたコース別損益**

| 損益の項目 | 短時間コース | 精密コース | 全体 |
| --- | ---: | ---: | ---: |
| 売上高 | 224,000円 | 216,000円 | 440,000円 |
| 売上原価 | 216,000円 | 160,000円 | 376,000円 |
| 売上総利益 | 8,000円 | 56,000円 | 64,000円 |
| 販管費 | 4,000円 | 6,000円 | 10,000円 |
| 営業利益 | 4,000円 | 50,000円 | 54,000円 |

**手順3　集計結果に差が出た行を費用別に追う。** 両方の共通費を利用時間だけで配ると、156,000円÷120時間＝1,300円/時間となり、共通費の負担は短時間コース104,000円、精密コース52,000円です。短時間コースは16,000円を余分に負担し、営業利益は−12,000円に。精密コースの営業利益は66,000円に増えます。全体の営業利益はこの方法でも54,000円で、合計だけの検算では誤りを見落とします。

差の16,000円は訪問の共通費だけを見ても説明できます。短時間コースは機器利用時間の3分の2を占める一方、訪問は50回のうち20回で5分の2です。利用時間を使うと60,000円の3分の2に当たる40,000円を負担し、指定どおりの24,000円より16,000円多くなります。集計表には共通費を一行にまとめる前に各費用の配賦額を残しておくと、合計が一致するときにも、誤った基準を特定できます。

<span id="services-transfer-case"></span>

## 完了していない仕事の時間も、共通費の配賦には使う

ある修理店では、二件の修理だけを当月に担当しました。月初の未完了原価はありません。当月の設備費9,000円は、二件に実際に使った作業時間の割合で配ります。未完了の作業に配った分は翌月に繰り越し、受け取った前受金は完了した月に売上とする設例です。

<figure id="services-transfer-worksheet">
<figcaption id="services-transfer-worksheet-caption">設備を使った二件の時間を合計して配賦率を求め、売上と対応する原価は完了状態で区分します。</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="services-transfer-worksheet-caption">
<table>
<thead><tr><th scope="col">作業票・請求の記録</th><th scope="col">修理A</th><th scope="col">修理B</th></tr></thead>
<tbody>
<tr><th scope="row">作業時間</th><td>4時間</td><td>2時間</td></tr>
<tr><th scope="row">部品と作業の直接費</th><td>22,000円</td><td>11,000円</td></tr>
<tr><th scope="row">月末時点の状態</th><td>完了・売上51,000円</td><td>未完了・前受金8,000円</td></tr>
<tr><th scope="row">設備費の配賦</th><td>6,000円</td><td>3,000円</td></tr>
</tbody>
</table>
</div>
</figure>

機器は未完了のBにも使ったので、配賦率は9,000円÷6時間＝1,500円/時間です。Aの原価28,000円は売上51,000円と同じ月に対応させ、Bの原価14,000円は翌月へ持ち越します。当月の販管費が5,000円で、他に売上も費用もなければ、営業利益は51,000−28,000−5,000＝18,000円です。売上に含まれないBでも、その作業時間を配賦の計算から除くと、今月のAへ設備費を多く負担させてしまいます。

Bの作業は二時間ありましたが、資料が「設備を使った時間で配賦し、Bは設備を使っていない」としていたら、Aへ配る額はいくらですか。

<details>
<summary>考え方と答えを確認する</summary>
<p>その場合は設備の使用時間が配賦基準なので、設備費9,000円をAがすべて負担します。Aの原価は31,000円、他が同じなら営業利益は15,000円です。表題だけで扱いを決めず、分母に入れる時間の指定を確かめます。</p>
</details>

<section class="guided-lesson" id="guided-services" aria-labelledby="guided-services-title">
<h3 id="guided-services-title">途中で確認　完了した修理分の営業利益を計算する</h3>
<p id="guided-services-prompt">修理部門の当月の完了売上は77,000円。別に来月引き渡す修理の前受金8,000円があります。未完了の繰越原価は月初6,000円、月末10,000円。当月作業の原価42,000円を加え、月末未完了分を翌月へ繰り越す条件です。直接販売費5,000円と、共通管理費18,000円の3分の1も当月負担します。修理部門の当月営業利益はいくらですか。</p>
<form data-guided-practice data-expected="28000" data-guided-hint="前受金は完成売上に足しません。未完了の月末原価を除いた完了原価に、当月分の販管費を加えます。" aria-labelledby="guided-services-title" aria-describedby="guided-services-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-services-input">答え（円）</label> <input id="guided-services-input" name="answer" aria-describedby="guided-services-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>完了原価は6,000＋42,000−10,000＝38,000円。販管費は5,000＋6,000＝11,000円です。営業利益は77,000−38,000−11,000＝28,000円になります。</p>
</details>
</section>

<!-- cb-upgrade-unit34:start -->

配賦率の分母には、その設備を使った仕事の時間を集めます。売上を計上する仕事だけを先に選んでしまうと、未完了の仕事が使った設備費まで完了分へ押し付けることになります。

<figure id="cb2-services-repair-order" data-cb-visual-type="artifact"><svg viewBox="0 0 440 361" role="img" aria-labelledby="cb2-services-repair-order-title cb2-services-repair-order-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-services-repair-order-title">未完了Bの修理受付票</title><desc id="cb2-services-repair-order-desc">月末の状態：未完了。部品と作業の直接費：11,000円。受け取った代金：前受金8,000円。当月の売上：完了まで計上しない条件</desc><path d="M25 15 H365 L415 65 V341 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">未完了Bの修理受付票</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">月末の状態</text><text x="392" y="121" font-size="20" text-anchor="end">未完了</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">部品と作業の直接費</text><text x="392" y="185" font-size="20" text-anchor="end">11,000円</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">受け取った代金</text><text x="392" y="249" font-size="20" text-anchor="end">前受金8,000円</text><rect x="40" y="263" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="285" font-size="18" text-anchor="start">当月の売上</text><text x="392" y="313" font-size="20" text-anchor="end">完了まで計上しない条件</text></svg><figcaption>直前の修理A・Bの例の見本です。前受金の有無だけで完了や原価の負担を決めません。</figcaption></figure>

<section class="cb-visual-lab" id="cb2-services-visual-lab" data-cb-lab aria-labelledby="cb2-services-visual-lab-heading">
<h3 id="cb2-services-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-services-visual-lab-intro">直前のA4時間・B2時間、設備費9,000円の例です。Bの設備使用の条件だけを変え、数値が同じでも判断根拠が違う場合を確かめます。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-services-cb-choice-all-use"><input type="radio" id="cb2-services-cb-choice-all-use" name="cb2-services-cb-cases" data-cb-lab-choice value="all-use" aria-describedby="cb2-services-visual-lab-intro" checked>Bも設備を2時間使用</label><label for="cb2-services-cb-choice-only-a"><input type="radio" id="cb2-services-cb-choice-only-a" name="cb2-services-cb-cases" data-cb-lab-choice value="only-a" aria-describedby="cb2-services-visual-lab-intro">別条件：Bは設備を使わない</label><label for="cb2-services-cb-choice-ignored-b"><input type="radio" id="cb2-services-cb-choice-ignored-b" name="cb2-services-cb-cases" data-cb-lab-choice value="ignored-b" aria-describedby="cb2-services-visual-lab-intro">Bも使ったのにAだけで割る誤り</label></fieldset>
<div data-cb-lab-state="all-use" data-cb-lab-label="Bも設備を2時間使用" data-cb-lab-summary="Aの完了原価28,000円、Bの繰越原価14,000円、営業利益18,000円です。配賦は設備を使った時間で行い、その後に完了した原価と未完了で残す原価を分けます。"><figure id="cb2-services-state-all-use" data-cb-visual-type="graph"><svg viewBox="0 0 440 273" role="img" aria-labelledby="cb2-services-state-all-use-title cb2-services-state-all-use-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-services-state-all-use-title">完了原価・繰越原価・営業利益</title><desc id="cb2-services-state-all-use-desc">完了Aの原価28,000円。未完了Bの原価14,000円。当月営業利益18,000円</desc><text x="20" y="25" font-size="20" text-anchor="start">完了原価・繰越原価・営業利益</text><text x="20" y="58" font-size="18" text-anchor="start">完了Aの原価</text><text x="420" y="58" font-size="18" text-anchor="end">28,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="280.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">未完了Bの原価</text><text x="420" y="123" font-size="18" text-anchor="end">14,000円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="140.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="188" font-size="18" text-anchor="start">当月営業利益</text><text x="420" y="188" font-size="18" text-anchor="end">18,000円</text><rect x="20" y="198" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="198" width="180.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="261" font-size="18" text-anchor="start">同じ尺度：0〜40,000円</text></svg><figcaption>A売上51,000円、販管費5,000円は共通です。Bの前受金8,000円は当月売上へ加えない条件です。</figcaption></figure><figure id="cb2-services-equipment-all-use" data-cb-visual-type="artifact"><svg viewBox="0 0 440 297" role="img" aria-labelledby="cb2-services-equipment-all-use-title cb2-services-equipment-all-use-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-services-equipment-all-use-title">設備使用の記録</title><desc id="cb2-services-equipment-all-use-desc">A：完了した修理：4時間。B：未完了の修理：2時間使用。設備費の合計：9,000円</desc><path d="M25 15 H365 L415 65 V277 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">設備使用の記録</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">A：完了した修理</text><text x="392" y="121" font-size="20" text-anchor="end">4時間</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">B：未完了の修理</text><text x="392" y="185" font-size="20" text-anchor="end">2時間使用</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">設備費の合計</text><text x="392" y="249" font-size="20" text-anchor="end">9,000円</text></svg><figcaption>設備を使った範囲を先に確かめます。未完了であることと、設備を使用したことを混同しません。</figcaption></figure><p>Aの完了原価28,000円、Bの繰越原価14,000円、営業利益18,000円です。配賦は設備を使った時間で行い、その後に完了した原価と未完了で残す原価を分けます。</p></div>
<div data-cb-lab-state="only-a" data-cb-lab-label="別条件：Bは設備を使わない" data-cb-lab-summary="Aの完了原価31,000円、Bの繰越原価11,000円、営業利益15,000円です。配賦は設備を使った時間で行い、その後に完了した原価と未完了で残す原価を分けます。" hidden><figure id="cb2-services-state-only-a" data-cb-visual-type="graph"><svg viewBox="0 0 440 273" role="img" aria-labelledby="cb2-services-state-only-a-title cb2-services-state-only-a-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-services-state-only-a-title">完了原価・繰越原価・営業利益</title><desc id="cb2-services-state-only-a-desc">完了Aの原価31,000円。未完了Bの原価11,000円。当月営業利益15,000円</desc><text x="20" y="25" font-size="20" text-anchor="start">完了原価・繰越原価・営業利益</text><text x="20" y="58" font-size="18" text-anchor="start">完了Aの原価</text><text x="420" y="58" font-size="18" text-anchor="end">31,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="310.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">未完了Bの原価</text><text x="420" y="123" font-size="18" text-anchor="end">11,000円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="110.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="188" font-size="18" text-anchor="start">当月営業利益</text><text x="420" y="188" font-size="18" text-anchor="end">15,000円</text><rect x="20" y="198" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="198" width="150.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="261" font-size="18" text-anchor="start">同じ尺度：0〜40,000円</text></svg><figcaption>A売上51,000円、販管費5,000円は共通です。Bの前受金8,000円は当月売上へ加えない条件です。</figcaption></figure><figure id="cb2-services-equipment-only-a" data-cb-visual-type="artifact"><svg viewBox="0 0 440 297" role="img" aria-labelledby="cb2-services-equipment-only-a-title cb2-services-equipment-only-a-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-services-equipment-only-a-title">設備使用の記録</title><desc id="cb2-services-equipment-only-a-desc">A：完了した修理：4時間。B：未完了の修理：設備使用なし。設備費の合計：9,000円</desc><path d="M25 15 H365 L415 65 V277 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">設備使用の記録</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">A：完了した修理</text><text x="392" y="121" font-size="20" text-anchor="end">4時間</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">B：未完了の修理</text><text x="392" y="185" font-size="20" text-anchor="end">設備使用なし</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">設備費の合計</text><text x="392" y="249" font-size="20" text-anchor="end">9,000円</text></svg><figcaption>設備を使った範囲を先に確かめます。未完了であることと、設備を使用したことを混同しません。</figcaption></figure><p>Aの完了原価31,000円、Bの繰越原価11,000円、営業利益15,000円です。配賦は設備を使った時間で行い、その後に完了した原価と未完了で残す原価を分けます。</p></div>
<div data-cb-lab-state="ignored-b" data-cb-lab-label="Bも使ったのにAだけで割る誤り" data-cb-lab-summary="Aの完了原価31,000円、Bの繰越原価11,000円、営業利益15,000円です。Bが設備を使った時間を除くと、Aへ3,000円を余分に負担させます。計算額が「Bは使わない」条件と同じでも、資料の事実に反するので誤りです。" hidden><figure id="cb2-services-state-ignored-b" data-cb-visual-type="graph"><svg viewBox="0 0 440 273" role="img" aria-labelledby="cb2-services-state-ignored-b-title cb2-services-state-ignored-b-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-services-state-ignored-b-title">完了原価・繰越原価・営業利益</title><desc id="cb2-services-state-ignored-b-desc">完了Aの原価31,000円。未完了Bの原価11,000円。当月営業利益15,000円</desc><text x="20" y="25" font-size="20" text-anchor="start">完了原価・繰越原価・営業利益</text><text x="20" y="58" font-size="18" text-anchor="start">完了Aの原価</text><text x="420" y="58" font-size="18" text-anchor="end">31,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="310.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">未完了Bの原価</text><text x="420" y="123" font-size="18" text-anchor="end">11,000円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="110.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="188" font-size="18" text-anchor="start">当月営業利益</text><text x="420" y="188" font-size="18" text-anchor="end">15,000円</text><rect x="20" y="198" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="198" width="150.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="261" font-size="18" text-anchor="start">同じ尺度：0〜40,000円</text></svg><figcaption>A売上51,000円、販管費5,000円は共通です。Bの前受金8,000円は当月売上へ加えない条件です。</figcaption></figure><figure id="cb2-services-equipment-ignored-b" data-cb-visual-type="artifact"><svg viewBox="0 0 440 297" role="img" aria-labelledby="cb2-services-equipment-ignored-b-title cb2-services-equipment-ignored-b-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-services-equipment-ignored-b-title">設備使用の記録</title><desc id="cb2-services-equipment-ignored-b-desc">A：完了した修理：4時間。B：未完了の修理：2時間使用。設備費の合計：9,000円</desc><path d="M25 15 H365 L415 65 V277 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">設備使用の記録</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">A：完了した修理</text><text x="392" y="121" font-size="20" text-anchor="end">4時間</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">B：未完了の修理</text><text x="392" y="185" font-size="20" text-anchor="end">2時間使用</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">設備費の合計</text><text x="392" y="249" font-size="20" text-anchor="end">9,000円</text></svg><figcaption>設備を使った範囲を先に確かめます。未完了であることと、設備を使用したことを混同しません。</figcaption></figure><p>Aの完了原価31,000円、Bの繰越原価11,000円、営業利益15,000円です。Bが設備を使った時間を除くと、Aへ3,000円を余分に負担させます。計算額が「Bは使わない」条件と同じでも、資料の事実に反するので誤りです。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>Bも設備を2時間使用</dt><dd>Aの完了原価28,000円、Bの繰越原価14,000円、営業利益18,000円です。配賦は設備を使った時間で行い、その後に完了した原価と未完了で残す原価を分けます。</dd><dt>別条件：Bは設備を使わない</dt><dd>Aの完了原価31,000円、Bの繰越原価11,000円、営業利益15,000円です。配賦は設備を使った時間で行い、その後に完了した原価と未完了で残す原価を分けます。</dd><dt>Bも使ったのにAだけで割る誤り</dt><dd>Aの完了原価31,000円、Bの繰越原価11,000円、営業利益15,000円です。Bが設備を使った時間を除くと、Aへ3,000円を余分に負担させます。計算額が「Bは使わない」条件と同じでも、資料の事実に反するので誤りです。</dd></dl></details></section>

<!-- cb-upgrade-unit34:end -->

### 自分で対象と単位を決める練習

練習A：清掃サービスを当月18件完了しました。1件料金12,000円、直接材料1,000円、直接作業2時間、賃率2,000円/時間です。サービス共通費は1作業時間500円を配賦し、ほかに販管費36,000円があるとします。未完了案件はありません。

解答：1件原価は1,000＋2×2,000＋2×500＝6,000円、売上216,000円、売上原価108,000円、売上総利益108,000円です。営業利益は108,000−36,000＝72,000円です。配賦額は18件×2時間×500円＝18,000円と全体からも計算できます。

練習B：同じ「顧客1人」でも、15分の作業と2時間の作業を一律同じ原価とする条件が妥当かを考えてください。答えは、時間の記録や共通費の指定基準によります。単位をそろえただけで資源消費も同じと決めず、何を使ったかまで説明することが、この課の計算の出発点です。

次の[製品別の月次損益計算書](../cb2-monthly-profit-statement/)では、月末の製造途中の原価と販売分の原価を、別々の資料で確かめます。二製品の月初・月末残高と販管費を、一つの表にまとめてみましょう。

## 公式資料

- [日本商工会議所：原価計算初級 出題範囲・内容](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)：サービス別原価、原価集計、サービス別の期間損益。
- [日本商工会議所：上位級とのつながり](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)：製造業に限らず飲食店・小売等を例として学ぶ趣旨。

資料確認日：2026年12月2日。数値例と練習問題は独自に作成しています。
