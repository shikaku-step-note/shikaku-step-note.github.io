---
{
  "stableId": "cb2-wip",
  "qualification": "cost-beginner",
  "title": "月末仕掛品と完成原価の計算",
  "description": "月初仕掛品と当月製造費から、月末仕掛品と完成原価を求めます。未完成の作業を原票で見分け、完成記録に誤りがあるときの検算も練習します。",
  "order": 15,
  "minutes": 104,
  "sample": false,
  "unit": 3,
  "subject": "cost",
  "syllabus": [
    3
  ],
  "scopeLabel": "原価計算初級の現行出題範囲に基づく独自教材。2026年度・2027年度とも範囲変更なし。",
  "updated": "2026-12-02",
  "objectives": [
    "仕掛品の月初・当月投入・完成・月末の関係から完成品原価を求める",
    "未完成の製品に直接追跡できる原価と指定配賦額を集めて月末仕掛品を評価する",
    "不明な投入額や残高を逆算し、翌月の引継ぎと二方向の検算を行う"
  ],
  "prerequisite": "材料費・労務費・経費、直課と配賦、材料から仕掛品・製品へ移る原価の流れを確認してください。",
  "keywords": [
    "仕掛品",
    "月末仕掛品原価",
    "当月製造費用",
    "当月製品製造原価",
    "原価の流れ",
    "月初仕掛品",
    "月末仕掛品原価の求め方"
  ],
  "glossary": [
    {
      "term": "仕掛品",
      "definition": "材料や作業等の原価が集められている、まだ製造が完了していないもの。"
    },
    {
      "term": "月初仕掛品原価",
      "definition": "前月末から当月の製造へ引き継いだ未完成品の原価。"
    },
    {
      "term": "当月製造費用",
      "definition": "当月の製造のために新たに消費した材料費・労務費・経費の合計額。"
    },
    {
      "term": "月末仕掛品原価",
      "definition": "月末時点で未完成の製品に集められ、次月へ引き継ぐ原価。"
    },
    {
      "term": "当月製品製造原価",
      "definition": "当月に完成した製品へ仕掛品から振り替える原価。"
    },
    {
      "term": "原価の保存関係",
      "definition": "集計対象にあった原価と当月の追加額が、次の段階へ移る額と月末に残る額の合計に一致する関係。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "open-wip",
      "term": "月初仕掛品",
      "definition": "月初にまだ完成していない仕事と、前月までにその仕事へ集めた原価。"
    },
    {
      "id": "close-wip",
      "term": "月末仕掛品",
      "definition": "月末までに完成しなかった仕事と、完成品へ移さず残す原価。"
    },
    {
      "id": "finished-cost",
      "term": "完成原価",
      "definition": "その月に仕掛品から製品へ移った仕事の原価。前月までに集めた額も含み得ます。"
    }
  ]
}
---

<span id="first-reading"></span>

仕掛品は、材料や作業を加えている途中で、まだ製造を終えていない品物です。月の初めに残るものを<a class="lesson-term" data-lesson-term href="#lesson-term-open-wip">月初仕掛品</a>、月の終わりに残るものを<a class="lesson-term" data-lesson-term href="#lesson-term-close-wip">月末仕掛品</a>と呼びます。それぞれに集まっている材料費や作業の金額が、月初仕掛品原価・月末仕掛品原価です。月初からの原価と、その月に製造へ使った原価を合わせてみましょう。完成した品に対応する<a class="lesson-term" data-lesson-term href="#lesson-term-finished-cost">完成原価</a>と、作りかけの品に対応する月末仕掛品に分かれます。

月末の区分を決める手掛かりは、作業票や完了記録です。材料を出しただけでは、品物が完成したかどうかは分かりません。どの仕事が完了しているかを先に確かめれば、まだ途中の仕事に使った金額まで完成原価に含めずに済みます。完成品を販売したときの計算は、次の章で学びます。

<span id="objective-1"></span>

## 月初と当月の原価を、完成分と未完成分に分ける

机を作る工房を考えます。前月に切った木材や前月の作業賃金が、月初の作りかけの机に含まれています。当月にさらに材料や作業を加えると、製造途中の原価が増えます。完成した机が製品置場へ移れば、その机に集まった原価も仕掛品から製品へ移します。

月初仕掛品と当月製造費用を合計すると、その月に仕掛品として管理した原価の全体が分かります。その全体を完成分と月末の未完成分へ分けるので、次の関係になります。

**月初仕掛品原価＋当月製造費用＝当月製品製造原価＋月末仕掛品原価**

求めたい完成品原価は、左辺の全体から月末に残る原価を除いた額です。月末仕掛品を引くのは、まだ完成品へ移していないからです。損失として処理したり、支払いを取り消したりする意味ではありません。この課の例では、仕損・減損など、完成と残存以外への原価の移動はないものとします。

<span id="worked-1"></span>

### 例題1：月末の評価額が分かっている場合

月初仕掛品48,000円、当月の材料費120,000円、労務費84,000円、経費36,000円が与えられました。これらはすべて製造用で、販売費などは含みません。月末仕掛品の評価額は66,000円と示されています。当月製品製造原価を求めます。

最初に、当月新たに加えた原価だけを集めます。120,000＋84,000＋36,000＝240,000円です。ここへ前月からの48,000円を加え、原価全体を288,000円とします。288,000円のうち66,000円はまだ作りかけなので、完成分は288,000−66,000＝222,000円です。

<figure id="unit3-wip-model">
<figcaption id="unit3-wip-model-caption">仕掛品の増加・完成振替・月末残高</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit3-wip-model-caption">

| 仕掛品で管理する原価 | 金額 |
| --- | ---: |
| 月初から引き継いだ原価 | 48,000円 |
| 当月新たに加えた原価 | 240,000円 |
| 管理した原価の合計 | 288,000円 |
| 完成して製品へ移る原価 | 222,000円 |
| 月末に残る原価 | 66,000円 |

</div>
</figure>

完成222,000＋残存66,000＝288,000円と戻せれば、全体を漏れなく分けられています。当月製造費用240,000円だけを完成原価にすると、月初と月末の差18,000円を見落とします。今回は月末の作りかけの原価の方が大きいため、完成原価は当月追加した額より18,000円少なくなっています。

当月製造費用と当月製品製造原価は似た名前ですが、前者は今月追加した原価、後者は今月完成した分です。問題文にどちらの額が示されているかを丸で囲み、同じ値を二回追加しないようにしましょう。

<span id="objective-2"></span>

## 未完成の仕事へ集まった原価を確かめる

月末仕掛品の評価額がそのまま示されず、作業の記録から求めることもあります。この課では、未完成の仕事へ使った材料、作業時間、指定された間接費を個別に追跡できる条件を使います。工場全体の原価へ適当な進捗率を掛ける計算ではありません。

材料費は実際に使った数量と指定単価から、労務費は作業時間と賃率から計算します。間接費は問題で指定された配賦基準と配賦率を使います。すでに配賦済みの原価総額が示されていれば、それを使い、さらに同じ間接費を追加しません。

<span id="worked-2"></span>

### 例題2：二つの未完成の仕事を評価する

月末に未完成の仕事RとSが残りました。Rに使った直接材料は12個、Sは8個で、消費単価はいずれも1個800円です。直接作業時間はRが5時間、Sが3時間、賃率は1時間1,600円です。間接費は直接作業1時間につき600円を配賦すると指示されています。月末に残るのはこの二つだけで、記録した原価はすべて未完成部分に対応します。

Rの材料費は12×800＝9,600円、労務費は5×1,600＝8,000円、配賦額は5×600＝3,000円です。Rの原価は20,600円となります。Sも同じ手順で、材料費6,400円、労務費4,800円、配賦額1,800円を合わせて13,000円です。したがって月末仕掛品原価は20,600＋13,000＝33,600円です。

| 未完成の仕事 | 直接材料費 | 直接労務費 | 配賦間接費 | 仕掛品原価 |
| --- | ---: | ---: | ---: | ---: |
| R | 9,600円 | 8,000円 | 3,000円 | 20,600円 |
| S | 6,400円 | 4,800円 | 1,800円 | 13,000円 |
| 合計 | 16,000円 | 12,800円 | 4,800円 | 33,600円 |

横に仕事別で足す方法に加え、材料20個×800＝16,000円、作業8時間×1,600＝12,800円、配賦8時間×600＝4,800円と縦に集めても33,600円です。行と列の二方向から計算すると、片方の作業時間を取り違えた誤りを見つけられます。

さらに月初仕掛品26,400円、当月製造費用187,200円が示されていれば、完成原価は26,400＋187,200−33,600＝180,000円です。先に評価した月末分を、全体の保存関係へ入れています。材料20個を完成品20個として、全体の原価を20で割る計算はしません。材料の投入数量と完成数量は、役割の違う数字だからです。

ここでRが月内に完成していたと条件が変われば、月末に残るのはSの13,000円だけです。全体213,600円が同じなら、完成原価は200,600円になります。完成か未完成かの判定は原価の置き場所を変えます。分類をしてから金額を集める順序を守りましょう。

<span id="worked-wip-completion-evidence"></span>

### 例題　完成の記録と作業の証拠が食い違う場合

仕掛品から製品へ移す原価は、月末までに製造が完了したものに対応します。製造の完了を何で確かめるかは、資料に示された条件に従います。作業が完了した日、完了の記録を入力した日、製品置場へ運んだ日が異なる場合は、どの日が製造の完了を表すのかを読み取ります。月初から作っていた仕事が完成したときは、当月に加えた原価とともに、前月から引き継いだ原価も移します。

ある工房では、下の三つの仕事を手がけています。この設問では、必要な検査に合格した時点を製造の完了とします。各仕事に対応する原価は特定でき、当月追加額には配賦済みの製造間接費も入っています。完成と仕掛品としての残存以外に原価の移動はありません。5月末の状況を確かめると、完了の記録を入力した日や製品置場へ運んだ日と、検査の結果にずれがありました。

**表　5月末の判定を、記録の名前と日付から組み立てる**

<figure id="unit3-wip-comparison">
<figcaption id="unit3-wip-comparison-caption">完成と未完成を判定する資料と金額</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="unit3-wip-comparison-caption">

| 仕事 | 月内の原価 | 判定と行き先 |
| --- | ---: | --- |
| K | 月初30,000円＋当月36,000円＝66,000円 | 5月31日に必要な検査に合格。製品置場への移動は6月1日。5月に完成したので製品へ |
| R | 月初24,000円＋当月27,000円＝51,000円 | 完了とする入力が5月31日に先行。必要な検査に合格したのは6月1日。5月末は仕掛品 |
| S | 月初0円＋当月42,000円＝42,000円 | 5月29日に必要な検査に合格。5月に完成したので製品へ |

</div>
</figure>

まず、各仕事で月初と当月の原価を合わせます。KとRは当月に追加した額だけで評価すると、前月までの作業が原価から抜けます。そのうえで必要な検査の日を確認すると、5月末までに完成したのはKとSです。したがって当月製品製造原価は66,000＋42,000＝108,000円、月末仕掛品原価はRの51,000円となります。

次に、仕掛品全体から照合します。月初は30,000＋24,000＝54,000円、当月製造費用は36,000＋27,000＋42,000＝105,000円です。54,000＋105,000＝159,000円が、完成した108,000円と月末に残る51,000円に分かれています。Kを「まだ運んでいないから未完成」、Rを「入力済みだから完成」と扱っても、誤った二つの集計額の合計は159,000円になります。全体が合うことを確かめた後も、仕事ごとに完了の根拠と原価の行き先を照合する必要があります。

6月初めへ引き継ぐ仕掛品はRの51,000円です。6月1日に必要な検査に合格し、それまでに追加の製造費用がなければ、51,000円を6月の完成分へ移します。6月に製品置場へ運んだKは、5月の完成分に含まれているため、6月の仕掛品から改めて振り替えることはありません。

<!-- cb-upgrade-unit34:start -->

同じ159,000円を管理していても、どの仕事が完成したかによって原価の行き先は変わります。下では、検査の条件を一つだけ変え、合計の一致だけで見逃す誤りも比べます。

<figure id="cb2-wip-inventory-scene" data-cb-visual-type="scene" class="cb-generated-illustration"><img src="/images/cost-beginner/inventory-stages-600.webp" srcset="/images/cost-beginner/inventory-stages-600.webp 600w, /images/cost-beginner/inventory-stages-1200.webp 1200w" sizes="(max-width: 700px) 100vw, 680px" width="600" height="400" loading="lazy" alt="工房の作業台に製造途中の木製玩具、棚に組立て済みの玩具、出入口に発送準備中の荷物が分かれて置かれている。"><figcaption>製造途中、完成済みで未販売、発送準備中を見分けるための架空の模式図です。発送準備や出荷だけで売上の計上月を決めず、設例で指定された引渡しなどの条件を確認します。</figcaption></figure>

<section class="cb-visual-lab" id="cb2-wip-visual-lab" data-cb-lab aria-labelledby="cb2-wip-visual-lab-heading">
<h3 id="cb2-wip-visual-lab-heading">図・資料の条件を変えて確かめる</h3>
<p id="cb2-wip-visual-lab-intro">直前のK・R・Sの例を使います。月初54,000円と当月105,000円、各仕事の原価は同じです。必要な検査への合格日だけを読み替えてください。</p>
<fieldset data-cb-lab-controls hidden><legend>比較する条件</legend><label for="cb2-wip-cb-choice-baseline"><input type="radio" id="cb2-wip-cb-choice-baseline" name="cb2-wip-cb-cases" data-cb-lab-choice value="baseline" aria-describedby="cb2-wip-visual-lab-intro" checked>KとSが月内に検査合格</label><label for="cb2-wip-cb-choice-all-finished"><input type="radio" id="cb2-wip-cb-choice-all-finished" name="cb2-wip-cb-cases" data-cb-lab-choice value="all-finished" aria-describedby="cb2-wip-visual-lab-intro">Rも月内に検査合格した条件</label><label for="cb2-wip-cb-choice-wrong-input"><input type="radio" id="cb2-wip-cb-choice-wrong-input" name="cb2-wip-cb-cases" data-cb-lab-choice value="wrong-input" aria-describedby="cb2-wip-visual-lab-intro">検査前の入力だけでRを完成にする誤り</label></fieldset>
<div data-cb-lab-state="baseline" data-cb-lab-label="KとSが月内に検査合格" data-cb-lab-summary="K66,000円とS42,000円は月内に必要な検査に合格したため、完成原価は108,000円です。R51,000円は月末に未完成で残り、合計159,000円は変わりません。"><figure id="cb2-wip-state-baseline" data-cb-visual-type="graph"><svg viewBox="0 0 440 208" role="img" aria-labelledby="cb2-wip-state-baseline-title cb2-wip-state-baseline-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-wip-state-baseline-title">完成と未完成に分かれる原価</title><desc id="cb2-wip-state-baseline-desc">完成原価108,000円。月末仕掛品51,000円</desc><text x="20" y="25" font-size="20" text-anchor="start">完成と未完成に分かれる原価</text><text x="20" y="58" font-size="18" text-anchor="start">完成原価</text><text x="420" y="58" font-size="18" text-anchor="end">108,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="271.6981" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">月末仕掛品</text><text x="420" y="123" font-size="18" text-anchor="end">51,000円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="128.3019" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="196" font-size="18" text-anchor="start">同じ尺度：0〜159,000円</text></svg><figcaption>原価の合計159,000円は共通です。完成の根拠は各条件の検査日で確かめます。</figcaption></figure><figure id="cb2-wip-record-baseline" data-cb-visual-type="artifact"><svg viewBox="0 0 440 297" role="img" aria-labelledby="cb2-wip-record-baseline-title cb2-wip-record-baseline-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-wip-record-baseline-title">Rの最終検査記録</title><desc id="cb2-wip-record-baseline-desc">集計した原価：51,000円。完了入力：5月31日。検査合格：6月1日</desc><path d="M25 15 H365 L415 65 V277 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">Rの最終検査記録</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">集計した原価</text><text x="392" y="121" font-size="20" text-anchor="end">51,000円</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">完了入力</text><text x="392" y="185" font-size="20" text-anchor="end">5月31日</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">検査合格</text><text x="392" y="249" font-size="20" text-anchor="end">6月1日</text></svg><figcaption>学習用の架空の記録です。完了入力と必要な検査への合格を別の欄で読みます。</figcaption></figure><p>K66,000円とS42,000円は月内に必要な検査に合格したため、完成原価は108,000円です。R51,000円は月末に未完成で残り、合計159,000円は変わりません。</p></div>
<div data-cb-lab-state="all-finished" data-cb-lab-label="Rも月内に検査合格した条件" data-cb-lab-summary="Rも月内に必要な検査に合格していたと条件を変えると、51,000円も完成へ移ります。完成原価159,000円、月末仕掛品0円です。原価の総額を新たに増やす処理ではありません。" hidden><figure id="cb2-wip-state-all-finished" data-cb-visual-type="graph"><svg viewBox="0 0 440 208" role="img" aria-labelledby="cb2-wip-state-all-finished-title cb2-wip-state-all-finished-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-wip-state-all-finished-title">完成と未完成に分かれる原価</title><desc id="cb2-wip-state-all-finished-desc">完成原価159,000円。月末仕掛品0円</desc><text x="20" y="25" font-size="20" text-anchor="start">完成と未完成に分かれる原価</text><text x="20" y="58" font-size="18" text-anchor="start">完成原価</text><text x="420" y="58" font-size="18" text-anchor="end">159,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="400.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">月末仕掛品</text><text x="420" y="123" font-size="18" text-anchor="end">0円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="0.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="196" font-size="18" text-anchor="start">同じ尺度：0〜159,000円</text></svg><figcaption>原価の合計159,000円は共通です。完成の根拠は各条件の検査日で確かめます。</figcaption></figure><figure id="cb2-wip-record-all-finished" data-cb-visual-type="artifact"><svg viewBox="0 0 440 297" role="img" aria-labelledby="cb2-wip-record-all-finished-title cb2-wip-record-all-finished-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-wip-record-all-finished-title">Rの最終検査記録</title><desc id="cb2-wip-record-all-finished-desc">集計した原価：51,000円。完了入力：5月31日。検査合格：5月31日</desc><path d="M25 15 H365 L415 65 V277 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">Rの最終検査記録</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">集計した原価</text><text x="392" y="121" font-size="20" text-anchor="end">51,000円</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">完了入力</text><text x="392" y="185" font-size="20" text-anchor="end">5月31日</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">検査合格</text><text x="392" y="249" font-size="20" text-anchor="end">5月31日</text></svg><figcaption>学習用の架空の記録です。完了入力と必要な検査への合格を別の欄で読みます。</figcaption></figure><p>Rも月内に必要な検査に合格していたと条件を変えると、51,000円も完成へ移ります。完成原価159,000円、月末仕掛品0円です。原価の総額を新たに増やす処理ではありません。</p></div>
<div data-cb-lab-state="wrong-input" data-cb-lab-label="検査前の入力だけでRを完成にする誤り" data-cb-lab-summary="元の条件ではRの検査合格は翌月です。入力名だけで完成へ移すと、完成159,000円・仕掛品0円と合計は合いますが、R51,000円の置き場所を誤ります。検査記録へ戻って108,000円・51,000円へ直します。" hidden><figure id="cb2-wip-state-wrong-input" data-cb-visual-type="graph"><svg viewBox="0 0 440 208" role="img" aria-labelledby="cb2-wip-state-wrong-input-title cb2-wip-state-wrong-input-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-wip-state-wrong-input-title">完成と未完成に分かれる原価</title><desc id="cb2-wip-state-wrong-input-desc">完成原価159,000円。月末仕掛品0円</desc><text x="20" y="25" font-size="20" text-anchor="start">完成と未完成に分かれる原価</text><text x="20" y="58" font-size="18" text-anchor="start">完成原価</text><text x="420" y="58" font-size="18" text-anchor="end">159,000円</text><rect x="20" y="68" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="68" width="400.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="123" font-size="18" text-anchor="start">月末仕掛品</text><text x="420" y="123" font-size="18" text-anchor="end">0円</text><rect x="20" y="133" width="400" height="22" fill="none" stroke="var(--muted)"/><rect x="20.0000" y="133" width="0.0000" height="22" fill="var(--teal)" stroke="currentColor" stroke-width="1"/><text x="20" y="196" font-size="18" text-anchor="start">同じ尺度：0〜159,000円</text></svg><figcaption>原価の合計159,000円は共通です。完成の根拠は各条件の検査日で確かめます。</figcaption></figure><figure id="cb2-wip-record-wrong-input" data-cb-visual-type="artifact"><svg viewBox="0 0 440 297" role="img" aria-labelledby="cb2-wip-record-wrong-input-title cb2-wip-record-wrong-input-desc" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;fill:var(--ink)"><title id="cb2-wip-record-wrong-input-title">Rの最終検査記録</title><desc id="cb2-wip-record-wrong-input-desc">集計した原価：51,000円。完了入力：5月31日。検査合格：6月1日</desc><path d="M25 15 H365 L415 65 V277 H25 Z M365 15 V65 H415" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="45" y="52" font-size="20" text-anchor="start">Rの最終検査記録</text><rect x="40" y="71" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="93" font-size="18" text-anchor="start">集計した原価</text><text x="392" y="121" font-size="20" text-anchor="end">51,000円</text><rect x="40" y="135" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="157" font-size="18" text-anchor="start">完了入力</text><text x="392" y="185" font-size="20" text-anchor="end">5月31日</text><rect x="40" y="199" width="360" height="58" fill="var(--mint)" opacity=".55"/><text x="48" y="221" font-size="18" text-anchor="start">検査合格</text><text x="392" y="249" font-size="20" text-anchor="end">6月1日</text></svg><figcaption>学習用の架空の記録です。完了入力と必要な検査への合格を別の欄で読みます。</figcaption></figure><p>元の条件ではRの検査合格は翌月です。入力名だけで完成へ移すと、完成159,000円・仕掛品0円と合計は合いますが、R51,000円の置き場所を誤ります。検査記録へ戻って108,000円・51,000円へ直します。</p></div>
<p class="sr-only" role="status" data-cb-lab-status></p><details class="cb-lab-static"><summary>各条件の計算を文章で読む</summary><dl><dt>KとSが月内に検査合格</dt><dd>K66,000円とS42,000円は月内に必要な検査に合格したため、完成原価は108,000円です。R51,000円は月末に未完成で残り、合計159,000円は変わりません。</dd><dt>Rも月内に検査合格した条件</dt><dd>Rも月内に必要な検査に合格していたと条件を変えると、51,000円も完成へ移ります。完成原価159,000円、月末仕掛品0円です。原価の総額を新たに増やす処理ではありません。</dd><dt>検査前の入力だけでRを完成にする誤り</dt><dd>元の条件ではRの検査合格は翌月です。入力名だけで完成へ移すと、完成159,000円・仕掛品0円と合計は合いますが、R51,000円の置き場所を誤ります。検査記録へ戻って108,000円・51,000円へ直します。</dd></dl></details></section>

<!-- cb-upgrade-unit34:end -->

## 完成割合を勝手に仮定しない

「作業が半分ほど進んだ」という情報だけで、原価全体の半分を仕掛品とすることはできません。材料を最初に全部投入する場合と、作業に応じて少しずつ使う場合では、残る原価の内容が違います。必要な条件が与えられているかを確認してください。

原価計算初級では月末仕掛品原価を扱いますが、公式の説明は個別原価計算・総合原価計算という形態の違いを範囲に含めていません。この課では、指定評価額や追跡可能な原価を使って流れを理解します。与件にない完成度や評価方法を作り足して解く必要はありません。

<span id="objective-3"></span>

## 式のどこが不明でも、全体の一致から求める

完成原価を求める式だけを暗記すると、月末や当月費用が問われたときに符号を迷いやすくなります。まず全体の等式を書き、分かっている金額を入れます。そのうえで「足りないのは入ってきた額か、出ていった額か」と考えましょう。

<span id="worked-3"></span>

### 例題3：不明な当月製造費用を逆算する

月初仕掛品32,000円、当月製品製造原価216,000円、月末仕掛品44,000円です。当月製造費用を求めます。完成と月末以外への原価移動はありません。

完成216,000円と残存44,000円を足すと、月内に管理した原価全体は260,000円です。このうち32,000円は前月からありました。したがって今月の追加分は260,000−32,000＝228,000円です。式では、32,000＋当月製造費用＝216,000＋44,000と書けます。

答えを元の関係へ戻すと、32,000＋228,000＝260,000円、216,000＋44,000＝260,000円で一致します。完成原価から月末仕掛品を引いた172,000円は、月内全体の原価を表していないため、当月製造費用にはなりません。

同じ資料で当月の直接材料費が96,000円、直接労務費が78,000円、残りが製造間接費なら、間接費は228,000−96,000−78,000＝54,000円です。原価全体から部分へ進むときも、費目を一つずつ対応させます。「当月費用」という名前だけで販売広告費などを足すことはしません。

### 翌月へ引き継ぐときの見方

例題3の月末44,000円は、そのまま翌月初の仕掛品原価です。翌月の製造費用が176,000円、翌月末仕掛品が30,000円なら、翌月完成原価は44,000＋176,000−30,000＝190,000円です。

二か月の完成原価の合計は216,000＋190,000＝406,000円です。一方、最初の月初32,000円と二か月の追加費用228,000＋176,000円を合わせ、最後の月末30,000円を引くと、同じ406,000円になります。間にある44,000円は月をまたいで引き継がれるため、二か月合計では相殺されます。

月末44,000円を最初の月の損失として処理したうえで翌月にも加えると、期間を通した費用の扱いが崩れます。在庫原価を残すのは、次の月に使う原価を引き継ぐためです。現金をいつ払ったかと、この原価をどの月の完成品に負担させるかは、別に管理します。

<span id="wip-transfer-case"></span>

## 作業票の単位と集計の単位をそろえる

ある器具工房では、当月に扱った注文はRとSの二件だけです。材料払出票と作業明細を注文番号でまとめ、当月の配賦額も同じ番号に対応させました。月初の仕掛品9,000円はすべてRの分です。

<figure id="wip-transfer-worksheet">
<figcaption id="wip-transfer-worksheet-caption">注文番号ごとに原価を集めると、完了票を直しても、どの金額を移すのか分かります。</figcaption>
<div class="table-scroll" role="region" tabindex="0" aria-labelledby="wip-transfer-worksheet-caption">
<table>
<thead><tr><th scope="col">照合した記録</th><th scope="col">R</th><th scope="col">S</th></tr></thead>
<tbody>
<tr><th scope="row">月初から繰り越した原価</th><td>9,000円</td><td>0円</td></tr>
<tr><th scope="row">当月の材料費・労務費・配賦額</th><td>2,000＋1,500＋500円</td><td>6,000＋3,500＋2,500円</td></tr>
<tr><th scope="row">月末の完了票</th><td>検査済み</td><td>検査・引渡し前</td></tr>
</tbody>
</table>
</div>
</figure>

Rに集まった原価は13,000円です。検査が終わっているので、全額が完成原価になります。Sには12,000円が集まっていますが、資料の条件では未完成なので、その金額が月末仕掛品です。二件の原価を足した25,000円は、月初9,000円に当月製造費用16,000円を加えた値と一致します。

反対に、Sにも当月の完了票があった場合、完成原価と月末仕掛品はいくらになるでしょうか。

<details>
<summary>考え方と答えを確認する</summary>
<p>Sの12,000円が仕掛品から完成品へ移るため、完成原価は25,000円、月末仕掛品は0円になります。作業の状態が変わっても、集めた原価の合計25,000円は変わりません。</p>
</details>

<section class="guided-lesson" id="guided-wip" aria-labelledby="guided-wip-title">
<h3 id="guided-wip-title">途中で確認　原票で確認した未完成分から完成額を出す</h3>
<p id="guided-wip-prompt">月初仕掛品14,000円、当月製造費51,000円です。速報では完成原価50,000円とされていましたが、月末の作業票で未完成の仕事に集まった原価が17,500円と確認できました。他に増減はありません。当月完成原価はいくらですか。</p>
<form data-guided-practice data-expected="47500" data-guided-hint="先に未完成分を残し、その残りが完成額です。速報の転記額と作業票の原価を重ねて引きません。" aria-labelledby="guided-wip-title" aria-describedby="guided-wip-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>練習の答え</legend>
<label for="guided-wip-input">答え（円）</label> <input id="guided-wip-input" name="answer" aria-describedby="guided-wip-prompt" class="guided-number" type="text" inputmode="numeric" enterkeyhint="done" maxlength="18" autocomplete="off">
<div class="guided-buttons"><button type="submit" class="button primary">答えを確かめる</button><button type="reset" class="button secondary">やり直す</button></div>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details>
<summary>解答と考え方を読む</summary>
<p data-guided-solution>月初14,000円と当月51,000円の合計65,000円から、未完成に残す17,500円を引きます。当月完成原価は47,500円です。</p>
</details>
</section>

## 自分で計算してから、原価の移動を説明する

練習A：月初仕掛品18,000円、当月材料費74,000円、労務費52,000円、経費26,000円、月末仕掛品22,000円です。完成原価を求め、当月追加額との違いを説明してください。

解答：当月追加額は152,000円、全体170,000円、完成原価は148,000円です。月末仕掛品が月初より4,000円増えたため、完成した原価は当月追加額より4,000円少なくなっています。148,000＋22,000＝170,000円で確かめます。

練習B：月末の未完成の仕事に、直接材料7,200円、直接作業4時間、賃率1,500円、作業時間当たり間接費450円が集まっています。月末に残る仕事はこれだけです。月末仕掛品原価を求めてください。

解答：材料7,200＋労務4×1,500＋間接費4×450＝15,000円です。作業4時間は労務費と配賦額の両方に使いますが、同じ費用を二回足しているのではありません。労働力の消費と共通費の負担を、それぞれ別の率で計算しています。

練習C：月初27,000円、完成193,000円、月末39,000円なら、当月の製造費用はいくらでしょうか。解答は193,000＋39,000−27,000＝205,000円です。計算後に27,000＋205,000＝193,000＋39,000と書き、左右が232,000円になることを確認します。

仕掛品の計算を終えたら、答えに「今月追加」「今月完成」「月末未完成」のどの意味があるかを添えてください。次の課では、完成して製品へ移った原価が、販売分と月末の製品在庫へどう分かれるかを追います。

## 公式資料

- [日本商工会議所：原価計算初級 出題範囲・内容](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30genkashokyu.pdf)：月末仕掛品・月末製品原価、原価集計。
- [日本商工会議所：上位級とのつながり](https://www.kentei.ne.jp/bookkeeping/ca/point_ca)：初級で扱う内容と計算形態の範囲。

資料確認日：2026年12月2日。数値例と練習問題は独自に作成しています。
