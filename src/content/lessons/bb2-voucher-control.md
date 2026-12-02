---
{
  "stableId": "bb2-voucher-control",
  "qualification": "boki-beginner",
  "title": "伝票の集計・管理：取消しと訂正を区別して日計表を作る",
  "description": "有効な伝票を選び、科目別の借方・貸方へ集計します。取消済みの控え、再発行、記帳済みの訂正を区別し、現金・掛代金を照合する簿記初級教材です。",
  "order": 9,
  "minutes": 110,
  "sample": false,
  "updated": "2026-12-02",
  "unit": 2,
  "syllabus": [
    1,
    2
  ],
  "scopeLabel": "2026年度適用範囲・証ひょうと伝票、伝票の集計・管理",
  "subject": "basics",
  "objectives": [
    "有効な伝票と取消済みの控えを区別し二重計上を防ぐ",
    "伝票を科目・借方貸方ごとに集計して日計表を作る",
    "未記帳の再発行と記帳済みの訂正を区別して残高を検算する"
  ],
  "prerequisite": "「証ひょうと伝票」で入金・出金・振替の区別と、取引から仕訳を作る手順を学んでから進みます。",
  "keywords": [
    "伝票 集計",
    "伝票日計表",
    "伝票 取消 訂正",
    "二重計上",
    "借方 貸方 合計"
  ],
  "glossary": [
    {
      "term": "伝票日計表",
      "definition": "その日に集計する伝票を勘定科目ごとの借方・貸方へまとめた表。"
    },
    {
      "term": "取消し",
      "definition": "この章では、誤って作った伝票を集計対象から外すこと。記帳済みの場合は帳簿側への訂正も必要。"
    },
    {
      "term": "再発行",
      "definition": "この章では、誤った伝票との対応を残したうえで、正しい伝票を作り直すこと。"
    },
    {
      "term": "訂正仕訳",
      "definition": "帳簿へ記入済みの誤った仕訳を、正しい記録に直すために追加する仕訳。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "day-summary",
      "term": "伝票日計表"
    },
    {
      "id": "cancel",
      "term": "取消し"
    },
    {
      "id": "reissue",
      "term": "再発行"
    },
    {
      "id": "correcting-entry",
      "term": "訂正仕訳"
    }
  ]
}
---

<span id="objective-1"></span>

## 伝票を集計する前に、同じ取引を一度だけ選ぶ

伝票の集計は、その日に記録する取引を勘定科目ごとにまとめる作業です。一枚ずつ仕訳の借方と貸方を確かめ、同じ科目の同じ側に金額を足します。科目別の当日合計をまとめた表が、<a class="lesson-term" data-lesson-term href="#lesson-term-day-summary">伝票日計表</a>です。現金の入金額だけを合計する表とは違い、現金以外の科目や、現金が動かない振替取引も含めます。

ところが、手元の紙をすべて足すだけでは、正しい集計になりません。一つの取引に原本と控えがあり、誤った伝票を作り直す場合もあるからです。まず、その紙が何を示すのかを確認します。同じ取引の控えなのか、取り消した伝票なのか、別の新しい取引なのかによって、集計に入れるかが変わります。

この章では、伝票番号、元の証ひょう番号、作成日、処理状況を残した独自の見本を使います。番号の付け方や訂正手順は、実際の会社ごとの運用で決まります。簿記の学習では、取引を重複させず、記帳した内容から元の資料へ戻れることを確かめます。次の説明は、特定の会社の業務手順を一律に指定するものではありません。

<figure id="bb2-voucher-control-teaching-object" data-bb-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 278" width="720" height="556" role="img" aria-label="伝票の対応メモ。V105：5,000円・取消。記帳状況：まだ記帳なし。V106：3,500円・有効。原資料：領収書R-5。独自見本" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><path d="M26 10h276l30 30v223H26Z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><path d="M302 10v30h30" fill="none" stroke="currentColor"/><text x="43" y="42" font-size="18" text-anchor="start" font-weight="700">伝票の対応メモ</text><text x="44" y="79" font-size="17" text-anchor="start">V105：5,000円・取消</text><text x="44" y="118" font-size="17" text-anchor="start">記帳状況：まだ記帳なし</text><text x="44" y="157" font-size="17" text-anchor="start">V106：3,500円・有効</text><text x="44" y="196" font-size="17" text-anchor="start">原資料：領収書R-5</text><g transform="translate(221 244) rotate(-12)"><rect x="-28" y="-24" width="112" height="34" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="28" y="0" font-size="17" text-anchor="middle">独自見本</text></g></g></svg><figcaption>取消し・再発行の対応と記帳状況を一緒に確認します。新旧二枚の紙があることは、二件の支払いがあることを意味しません。</figcaption></figure>

<figure id="bb2-voucher-control-canceled-versus-active" data-bb-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 269" width="540" height="403.5" role="img" aria-label="同じ一件の支出を比べる"><g font-family="sans-serif" font-size="17" fill="currentColor"><text x="16" y="26" font-size="18" text-anchor="start">同じ一件の支出を比べる</text><text x="16" y="52" font-size="17" text-anchor="start">取消済み・記録しない</text><text x="344" y="52" font-size="17" text-anchor="end">5,000円</text><rect x="16" y="64" width="300.000" height="22" fill="var(--mint)" stroke="currentColor"/><text x="16" y="121" font-size="17" text-anchor="start">再発行した有効な額</text><text x="344" y="121" font-size="17" text-anchor="end">3,500円</text><rect x="16" y="133" width="210.000" height="22" fill="var(--mint)" stroke="currentColor"/><text x="16" y="190" font-size="17" text-anchor="start">実際に記録する額</text><text x="344" y="190" font-size="17" text-anchor="end">3,500円</text><rect x="16" y="202" width="210.000" height="22" fill="var(--mint)" stroke="currentColor"/></g></svg><figcaption>旧伝票5,000円と有効伝票3,500円は同じ取引の新旧です。合計8,500円を費用として記録しません。</figcaption></figure>

<span id="voucher-day-summary-rule"></span>

<span id="objective-2"></span>

## 科目と記入側をそろえてから足す

入金伝票には現金の増加、出金伝票には現金の減少を記録します。振替伝票は、現金勘定が動かない仕訳を記録するための伝票です。銀行の普通預金への入金は、日常語では「入金」でも、現金勘定が増えないため、この三伝票式の例では振替伝票です。伝票の名前を選ぶ前に、仕訳でどの科目が動くかを確認してください。

集計するときは、一枚の伝票の借方科目と貸方科目を日計表の対応する列へ写します。たとえば「売掛金9,000円／売上9,000円」の振替伝票なら、売掛金の借方へ9,000円、売上の貸方へ9,000円を足します。売掛金を回収した「現金5,000円／売掛金5,000円」の入金伝票は、現金の借方と売掛金の貸方です。

同じ売掛金でも、販売による増加と回収による減少は反対側です。この二つを先に差し引いて日計表へ4,000円だけ書くと、借方・貸方それぞれの取引量を失います。日計表では左右を別々に集計し、残高を求める段階で差を使います。日計表の合計、当月の増減、月末に残る額を同じ数字と考えないようにします。

<span id="worked-1"></span>

### 例題1：四枚の有効な伝票から、日計表と現金残高を作る

月初ではなく、ある一日の営業開始時点で現金が20,000円ありました。この日に集計する有効な伝票は次の四枚です。売掛金の開始残高はなく、消費税・手数料は考えません。

| 番号 | 記録する取引 | 借方 | 貸方 |
| --- | --- | --- | --- |
| V101 | 商品を現金で販売 | 現金12,000円 | 売上12,000円 |
| V102 | 当日分の家賃を現金払い | 支払家賃3,000円 | 現金3,000円 |
| V103 | 商品を掛けで販売 | 売掛金9,000円 | 売上9,000円 |
| V104 | V103の代金の一部を現金回収 | 現金5,000円 | 売掛金5,000円 |

現金の借方合計は12,000＋5,000＝17,000円、貸方合計は3,000円です。売掛金は借方9,000円、貸方5,000円。売上は貸方12,000＋9,000＝21,000円で、支払家賃は借方3,000円です。

日計表の借方合計は17,000＋9,000＋3,000＝29,000円、貸方合計は3,000＋5,000＋21,000＝29,000円となります。一枚ずつ貸借が一致した仕訳を、同じ側にまとめているので、全体でも左右が一致します。営業終了時の現金は20,000＋17,000−3,000＝34,000円です。開始時点の20,000円を当日の入金として日計表へ足すと、期間の取引を集めるという意味が変わります。

売上21,000円のうち、現金で受け取ったのは販売時の12,000円と、掛け代金回収の5,000円です。未回収の4,000円が売掛金として残ります。17,000＋4,000＝21,000円となる関係でも、販売と回収を二重に売上にしていないか確認できます。

<span id="voucher-cancel-before-posting"></span>

<span id="objective-3"></span>

## 未記帳の伝票を取り消した場合は、有効な一枚を選び直す

誤って作った伝票を、そのまま集計に使わないようにするのが、この章でいう<a class="lesson-term" data-lesson-term href="#lesson-term-cancel">取消し</a>です。誤った伝票との対応を残して、正しい一枚を作り直すことを<a class="lesson-term" data-lesson-term href="#lesson-term-reissue">再発行</a>と呼びます。新旧の番号や理由が分かれば、二枚の紙があるのに一件しか集計しない根拠を後から確認できます。

大切なのは、取り消した伝票をすでに帳簿へ記入したかどうかです。まだ記入していないなら、有効な伝票だけを選び直してから集計できます。すでに誤った内容を記帳した後なら、紙に「取消し」と書くだけでは帳簿に残る誤りを直せません。次の二つの例で、帳簿の状態が変わる点を比べます。

<span id="worked-2"></span>

### 例題2：作り直した伝票を、二枚とも集計してしまった

広告料3,500円を現金で支払いました。係員はV105に5,000円と書きましたが、元の領収書を見て、記帳する前に誤りに気付きました。V105を取り消し、V106に「広告宣伝費3,500円／現金3,500円」と書き直しています。

有効な支払いは一回で、領収書の金額は3,500円です。集計するのはV106だけであり、広告宣伝費の借方と現金の貸方を3,500円ずつ増やします。V105とV106を両方足すと、費用も現金の減少も8,500円になります。左右は一致しても、実際の支払額とは5,000円ずれます。

この例ではV105を帳簿へ記入していないため、5,000円を打ち消す仕訳を追加する必要はありません。まだ計上していない取引を取り消す仕訳まで入れると、逆方向の誤りを作ります。伝票が二枚あることと、帳簿に二件記入してあることを区別してください。

<section class="bb-visual-lab" id="bb2-voucher-control-visual-lab" data-bb-lab aria-labelledby="bb2-voucher-control-visual-lab-heading"><h3 id="bb2-voucher-control-visual-lab-heading">記帳したかどうかで、訂正の仕方が変わる</h3><p>広告料は実際には3,500円の現金払いです。帳簿に何が残っているかを切り替え、訂正後に必要な正味の額を比較します。</p><fieldset data-bb-lab-controls hidden><legend>条件を比べる</legend><label for="bb2-voucher-control-visual-case-not-posted"><input type="radio" name="bb2-voucher-control-visual-case" id="bb2-voucher-control-visual-case-not-posted" value="not-posted" data-bb-lab-choice checked>5,000円の伝票は未記帳</label><label for="bb2-voucher-control-visual-case-posted-low"><input type="radio" name="bb2-voucher-control-visual-case" id="bb2-voucher-control-visual-case-posted-low" value="posted-low" data-bb-lab-choice>すでに3,000円を記帳</label><label for="bb2-voucher-control-visual-case-posted-high"><input type="radio" name="bb2-voucher-control-visual-case" id="bb2-voucher-control-visual-case-posted-high" value="posted-high" data-bb-lab-choice>すでに5,000円を記帳</label></fieldset><div data-bb-lab-state="not-posted" data-bb-lab-label="5,000円の伝票は未記帳" data-bb-lab-summary="誤った5,000円を帳簿へ入れていないので、反対仕訳も不要です。再発行した3,500円だけを集計します。"><figure id="bb2-voucher-control-visual-state-not-posted" data-bb-visual-type="ledger"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 180" width="720" height="360" role="img" aria-label="今から記帳する仕訳。借方は広告宣伝費 3,500。貸方は現金 3,500。有効な3,500円だけ記帳" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="180" y="27" font-size="20" text-anchor="middle" font-weight="700">今から記帳する仕訳</text><path d="M10 40h340M180 40v106" fill="none" stroke="currentColor" stroke-width="2"/><text x="18" y="65" font-size="17" text-anchor="start">借方</text><text x="198" y="65" font-size="17" text-anchor="start">貸方</text><text x="18" y="95" font-size="16" text-anchor="start">広告宣伝費 3,500</text><text x="198" y="95" font-size="16" text-anchor="start">現金 3,500</text><text x="180" y="168" font-size="16" text-anchor="middle">有効な3,500円だけ記帳</text></g></svg><figcaption>5,000円の伝票は未記帳</figcaption></figure><p>誤った5,000円を帳簿へ入れていないので、反対仕訳も不要です。再発行した3,500円だけを集計します。</p></div><div data-bb-lab-state="posted-low" data-bb-lab-label="すでに3,000円を記帳" data-bb-lab-summary="科目と左右は正しく、金額が500円不足しています。不足分を同じ側に追加して、合計3,500円へ直します。" hidden><figure id="bb2-voucher-control-visual-state-posted-low" data-bb-visual-type="ledger"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 180" width="720" height="360" role="img" aria-label="不足分を直す仕訳。借方は広告宣伝費 500。貸方は現金 500。3,000＋500＝3,500" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="180" y="27" font-size="20" text-anchor="middle" font-weight="700">不足分を直す仕訳</text><path d="M10 40h340M180 40v106" fill="none" stroke="currentColor" stroke-width="2"/><text x="18" y="65" font-size="17" text-anchor="start">借方</text><text x="198" y="65" font-size="17" text-anchor="start">貸方</text><text x="18" y="95" font-size="16" text-anchor="start">広告宣伝費 500</text><text x="198" y="95" font-size="16" text-anchor="start">現金 500</text><text x="180" y="168" font-size="16" text-anchor="middle">3,000＋500＝3,500</text></g></svg><figcaption>すでに3,000円を記帳</figcaption></figure><p>科目と左右は正しく、金額が500円不足しています。不足分を同じ側に追加して、合計3,500円へ直します。</p></div><div data-bb-lab-state="posted-high" data-bb-lab-label="すでに5,000円を記帳" data-bb-lab-summary="すでに1,500円多く記帳されています。超過分を反対側へ記入し、費用と現金減少の両方を減らします。" hidden><figure id="bb2-voucher-control-visual-state-posted-high" data-bb-visual-type="ledger"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 180" width="720" height="360" role="img" aria-label="超過分を直す仕訳。借方は現金 1,500。貸方は広告宣伝費 1,500。5,000−1,500＝3,500" style="display:block;max-width:100%;height:auto"><g fill="currentColor" font-family="sans-serif"><text x="180" y="27" font-size="20" text-anchor="middle" font-weight="700">超過分を直す仕訳</text><path d="M10 40h340M180 40v106" fill="none" stroke="currentColor" stroke-width="2"/><text x="18" y="65" font-size="17" text-anchor="start">借方</text><text x="198" y="65" font-size="17" text-anchor="start">貸方</text><text x="18" y="95" font-size="16" text-anchor="start">現金 1,500</text><text x="198" y="95" font-size="16" text-anchor="start">広告宣伝費 1,500</text><text x="180" y="168" font-size="16" text-anchor="middle">5,000−1,500＝3,500</text></g></svg><figcaption>すでに5,000円を記帳</figcaption></figure><p>すでに1,500円多く記帳されています。超過分を反対側へ記入し、費用と現金減少の両方を減らします。</p></div><p data-bb-lab-status role="status"></p><details class="bb-lab-static"><summary>条件ごとの結果を読む</summary><dl><dt>5,000円の伝票は未記帳</dt><dd>誤った5,000円を帳簿へ入れていないので、反対仕訳も不要です。再発行した3,500円だけを集計します。</dd><dt>すでに3,000円を記帳</dt><dd>科目と左右は正しく、金額が500円不足しています。不足分を同じ側に追加して、合計3,500円へ直します。</dd><dt>すでに5,000円を記帳</dt><dd>すでに1,500円多く記帳されています。超過分を反対側へ記入し、費用と現金減少の両方を減らします。</dd></dl></details></section>

<span id="voucher-correct-after-posting"></span>

## 記帳した後の誤りは、帳簿に残る額から直す

誤った内容をすでに記帳した場合、正しい記録になるように追加するのが<a class="lesson-term" data-lesson-term href="#lesson-term-correcting-entry">訂正仕訳</a>です。正しい仕訳をもう一度書くだけでは、元の誤った仕訳も残ります。現在の帳簿にどの科目がいくら記入されているかを読み、正しい状態との差を求めます。

金額だけの誤りで、科目と左右が正しければ、不足額または超過額を調整する方法があります。別の方法として、誤った仕訳を反対に記録して打ち消し、その後で正しい仕訳を入れることもできます。設問が方法を指定している場合はそれに従います。どちらでも、最終的な科目と金額が同じになることを確認します。

<span id="worked-3"></span>

### 例題3：現金払いを1,000円少なく記帳していた

当月分の通信料8,000円を現金で払いました。領収書は8,000円ですが、伝票と帳簿には「通信費7,000円／現金7,000円」と記録済みです。他の誤りはありません。正しい状態にするには、通信費をあと1,000円増やし、現金もあと1,000円減らします。差額の訂正仕訳は、借方「通信費1,000」、貸方「現金1,000」です。

元の7,000円と訂正1,000円を合わせれば、通信費の借方と現金の貸方はそれぞれ8,000円です。正しい8,000円の伝票を単純に追加すると、7,000＋8,000＝15,000円となってしまいます。追加する額を決めるときは、今ある記録を無視しないことが重要です。

全額を取り消す方法なら、最初に「現金7,000円／通信費7,000円」を記入し、次に「通信費8,000円／現金8,000円」を記入します。三つの仕訳を通算すると、通信費は7,000−7,000＋8,000＝8,000円、現金は7,000円減少をいったん戻して8,000円減少となり、差額法と同じ結果です。二つの方法を同時に使って、訂正を二重にしないようにします。

### 途中で確認：取消済みの紙を見つけたら、何を調べるか

記入額6,400円の伝票に「取消し・正しい額は4,600円」とあります。この情報だけで「4,600円を追加する」と決めてよいでしょうか。帳簿に残っている状態を、二通り挙げて考えてください。

<details><summary>二通りの状態を確かめる</summary><p>まだ6,400円を記帳していないなら、正しい4,600円の伝票だけを集計します。すでに6,400円を記帳していれば、同じ科目・左右で正しい取引額を記録したい場合は、超過分1,800円を反対側で取り消すなど、帳簿の訂正が必要です。紙の取消表示だけではどちらか分からないため、記帳日や転記先を確認します。</p></details>

<span id="voucher-independent"></span>

## 自力演習：集計対象を選び、残高と費用を検算する

営業開始時の現金は28,000円です。当日の資料は次のとおりで、売掛金の開始残高は0円で、ほかの当日取引はありません。金額はすべて円です。消費税・手数料は考えません。

| 資料 | 状況 |
| --- | --- |
| V201 | 現金売上16,000円。未記帳、有効 |
| V202 | 水道光熱費6,200円の現金払い。未記帳、金額誤りで取消済み |
| V203 | V202の再発行。正しい支払額は5,200円。未記帳、有効 |
| V204 | 掛売上11,000円。未記帳、有効 |
| V205 | V204の代金のうち4,000円を現金回収。未記帳、有効 |
| V206 | 消耗品費3,000円／現金3,000円。すでに記帳済みだが、領収書の正しい支払いは3,800円 |

この後、V206について不足額を訂正し、ほかの有効な伝票を記帳します。訂正仕訳、当日の現金受取合計・支払合計、営業終了時の現金残高、売掛金残高、二種類の費用の合計を求めてください。

<details><summary>解答と、二重計上を避ける理由を読む</summary><p>V202は未記帳で取り消されているため、6,200円を計上することも、同額を取り消すこともしません。V203だけを使い、水道光熱費5,200円と現金の減少5,200円を記録します。V206は記帳済みなので、正しい3,800円との差800円を「消耗品費800円／現金800円」で追加します。</p><p>当日の現金受取は16,000＋4,000＝20,000円。支払いは5,200＋3,000＋800＝9,000円で、消耗品の支払いを合計3,800円として計算しても同じです。終了時の現金は28,000＋20,000−9,000＝39,000円です。売掛金は11,000−4,000＝7,000円。費用合計は水道光熱費5,200＋消耗品費3,800＝9,000円です。</p><p>売上は16,000＋11,000＝27,000円であり、掛代金の回収4,000円を追加しません。現金受取20,000円と売掛金残高7,000円を合わせると27,000円へ戻ります。現金の実物39,000円と帳簿を照合することに加え、取消済みの6,200円を集計から除いた根拠も残しておきます。</p></details>

## 左右の一致、実物の残高、元の証ひょうを順に確かめる

日計表の借方・貸方が一致すれば、集計の片側だけを落とした誤りなどを調べる手掛かりになります。ただし、同じ誤額を左右へ記入した場合や、伝票一枚を丸ごと二重に足した場合は、貸借が一致したままです。そこで、現金を実際に数えた額、銀行明細、得意先の残高など、帳簿と別の根拠も使います。

差額を見つけたら、都合のよい科目へ押し込んで左右を合わせるのではなく、原因となる取引へ戻ります。集計対象の日、元の証ひょう、伝票番号、有効・取消しの状態、記帳済みかどうかを順に確かめると、必要な訂正を選べます。この手順は、後の月次集計で合計や残高が合わないときにも使います。

## 出典・適用範囲

[日本商工会議所「簿記初級 出題範囲・内容」](https://www.kentei.ne.jp/wp/wp-content/uploads/2018/01/h30bokishokyu.pdf)の「証ひょうと伝票」「伝票の集計・管理」「勘定記入法則」を2026年12月2日に確認しました。伝票様式、管理番号、訂正の練習は独自作成で、試験の画面様式や企業共通の手順を示すものではありません。2026年度の現行範囲を対象とし、決算整理や税務上の訂正申告は扱いません。
