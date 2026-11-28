---
{
  "stableId": "ip-proposal-selection",
  "qualification": "it-passport",
  "title": "RFI・RFPと提案比較：必須条件と総費用で調達を判断する",
  "description": "情報収集と提案依頼の違いを説明し、要件を満たす提案の同条件TCOを比較する。仕組みから例題、条件変更と理解度チェックまで学べる無料教材です。",
  "order": 24,
  "minutes": 110,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 7,
  "syllabus": [
    24
  ],
  "objectives": [
    "情報提供依頼と提案依頼の目的を区別する",
    "必須要件と選定基準を使って提案を同条件で比較する",
    "導入・運用・移行・終了を含む総費用を計算する"
  ],
  "prerequisite": "「要件と受入条件：要求を測定できる証拠へ変える」の基本を使います。必要な考え方は本章でも短く振り返ります。",
  "keywords": [
    "RFI",
    "RFP",
    "提案書",
    "見積書",
    "TCO",
    "調達"
  ],
  "glossary": [
    {
      "term": "RFI",
      "definition": "Request For Informationです。提案依頼に先立ち、考えられる手段や技術動向などの情報を提供してもらう依頼です。"
    },
    {
      "term": "RFP",
      "definition": "Request For Proposalです。導入対象や依頼事項、調達条件を示し、提案書の提出を求める依頼書です。"
    },
    {
      "term": "提案書",
      "definition": "依頼された条件に対して、提供側が構成や実現方法などを検討して示す文書です。"
    },
    {
      "term": "TCO",
      "definition": "Total Cost of Ownershipです。導入時だけでなく、利用・運用等も含む総費用を考えます。比較する期間と含める範囲を明記します。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "proposal-selection-term-1",
      "term": "RFI",
      "definition": "Request For Informationです。提案依頼に先立ち、考えられる手段や技術動向などの情報を提供してもらう依頼です。"
    },
    {
      "id": "proposal-selection-term-2",
      "term": "RFP",
      "definition": "Request For Proposalです。導入対象や依頼事項、調達条件を示し、提案書の提出を求める依頼書です。"
    },
    {
      "id": "proposal-selection-term-3",
      "term": "提案書",
      "definition": "依頼された条件に対して、提供側が構成や実現方法などを検討して示す文書です。"
    },
    {
      "id": "proposal-selection-term-4",
      "term": "TCO",
      "definition": "Total Cost of Ownershipです。導入時だけでなく、利用・運用等も含む総費用を考えます。比較する期間と含める範囲を明記します。"
    }
  ]
}
---

<span id="ip-proposal-selection-teaching-1"></span>

## 調達では、何を満たす案から選ぶかを先に決める

調達は、必要な製品やサービスを外部から入手するために、条件を整理し、提供者を比較し、契約と受入れへ進む活動です。最初から最安値だけを探すと、必要な機能や保守が含まれない案を選ぶおそれがあります。まず実現したい業務と必須条件を明らかにし、条件を満たす案同士を同じ基準で比較します。

前の章で定めた要件や受入条件は、調達先へ何を求めるかを説明する根拠になります。要求する性能、データの取扱い、運用時間、納期などが曖昧なら、各社が異なる前提の見積りを出します。その金額を一列に並べても、同じものの価格比較にはなりません。

この章の数値例は、見積りの範囲と期間を読むための独自教材です。税金、物価変動、割引現在価値などは、明記しない限り考慮しません。実際の契約や会計上の処理を例の数式だけで判断するものではありません。

<span id="ip-proposal-selection-teaching-2"></span>

## RFIでは手段を知り、RFPでは条件に対する提案を求める

<a class="lesson-term" data-lesson-term href="#lesson-term-proposal-selection-term-1">RFI</a>は情報提供依頼です。どんな技術や提供方法があり、自社の目的に使えそうかが十分に分からない段階で、システム化の目的や業務概要を示して情報を求めます。RFIへの回答があるだけで、価格や納期について契約したことにはなりません。得られた情報を使って、実現可能な要求や調達の条件を整理します。

<a class="lesson-term" data-lesson-term href="#lesson-term-proposal-selection-term-2">RFP</a>は提案依頼書です。導入する仕組みの概要、実現してほしい内容、条件、提案してほしい事項などを示し、提供側へ<a class="lesson-term" data-lesson-term href="#lesson-term-proposal-selection-term-3">提案書</a>の提出を求めます。要件だけでなく、前提となる利用者数、移行対象、保守、評価の観点なども明確にすると、各社が同じ条件で検討しやすくなります。

提案書を作るのは、RFPを受けて実現方法を検討する提供側です。見積書は開発、運用、保守などに必要な費用を示す資料です。依頼側の文書と提供側の文書を取り違えないように、誰から誰へ何を求め、何を回答しているかを追います。

<figure id="ip-proposal-selection-rfp" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>提案依頼書・費用範囲の抜粋</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-proposal-selection-strategy-doc-rfp-caption"><table><caption id="ip-proposal-selection-strategy-doc-rfp-caption">提案依頼書・費用範囲の抜粋</caption><thead><tr><th scope="col">依頼事項</th><th scope="col">求める記載</th></tr></thead><tbody><tr><th scope="row">導入</th><td>初期設定・移行の範囲</td></tr><tr><th scope="row">利用</th><td>年額と利用期間</td></tr><tr><th scope="row">保守</th><td>対象・時間・追加料金</td></tr><tr><th scope="row">終了</th><td>一括取得の形式と費用</td></tr></tbody></table></div></div><figcaption id="ip-proposal-selection-rfp-caption">何を見積りに含めるかを依頼側でそろえ、提案側の金額を同条件へ戻します。</figcaption></figure>

<span id="ip-proposal-selection-teaching-3"></span>

## 必須条件と、比較評価する条件を分ける

「対象データをすべて移行できる」「契約終了時に記録を一括取得できる」などを必須と合意したなら、まずそれを満たせるか確認します。必須条件に適合しない案が他の項目で高得点でも、基準を無断で変更して採用することはできません。

比較評価には価格、運用負担、保守体制、使いやすさなど複数の観点があります。重み付けをするなら、関係者がその意味を確認し、同じ尺度で採点します。安いという利点で必須条件の欠落を隠したり、提案を見た後で特定の一社だけに有利な基準へ変えたりしないことが大切です。

不明な項目は、満たしているとも満たしていないとも勝手に確定できません。追加の資料や試行、見積りを求め、対象の条件を確認します。提案書に「対応可能」と書かれている場合も、追加費用、対象件数、納期などに条件が付いていないかを読みます。

<span id="ip-proposal-selection-teaching-4"></span>

## 基本例：初期費用だけでは、総費用の大小が分からない

案Aは導入20万円、年額12万円、初回の移行8万円、終了時の一括取得6万円です。案Bは導入35万円、年額8万円、移行費用は導入に含まれ、終了時に9万円必要とします。両案とも必要な条件を満たし、すべての費用がこの範囲に含まれる設例です。

3年間の比較なら、Aは20＋12×3＋8＋6＝70万円、Bは35＋8×3＋9＝68万円です。導入時の金額だけならAが安く見えますが、3年間の総費用ではBが2万円安くなります。年額を利用年数分だけ数え、一回限りの移行・終了費用を一回ずつ加えることが要点です。導入時だけでなく、利用・運用等も含む総費用を考えるのが<a class="lesson-term" data-lesson-term href="#lesson-term-proposal-selection-term-4">TCO</a>（Total Cost of Ownership）です。どの期間と範囲を含めた値かを必ず明記します。

「移行を含む」というBの条件を見落とし、BへAと同じ8万円をさらに加えると二重計上になります。逆にAの終了費用を除くと、契約終了まで同じ範囲で比較したことになりません。費目名だけでなく、見積りの包含関係も確認します。

<figure id="ip-proposal-selection-tco" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三年間に同じ範囲で必要な費用" viewBox="0 0 480 215" width="480" height="215" style="max-width:100%;height:auto;color:var(--ink)"><text x="10" y="66" font-size="26" text-anchor="start" fill="currentColor">案A</text><rect x="175" y="42" width="157.5" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="337.5" y="67" font-size="26" text-anchor="start" fill="currentColor">70万円</text><text x="10" y="141" font-size="26" text-anchor="start" fill="currentColor">案B</text><rect x="175" y="117" width="153.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="333.0" y="142" font-size="26" text-anchor="start" fill="currentColor">68万円</text><text x="175" y="175" font-size="26" text-anchor="start" fill="currentColor">棒の上限 80万円</text></svg><figcaption id="ip-proposal-selection-tco-caption">A＝20＋12×3＋8＋6＝70万円。B＝35＋8×3＋9＝68万円。一回限りの費用を年数倍しません。</figcaption></figure>

<span id="ip-proposal-selection-teaching-5"></span>

## 標準例：利用期間が変わると、安い案が入れ替わる

1年間だけ利用する場合、Aは20＋12＋8＋6＝46万円、Bは35＋8＋9＝52万円です。この条件ではAの方が6万円安くなります。一方、3年間ではBの方が安くなるので、利用期間は結論を変える条件です。

年数をnとするとA＝34＋12n、B＝44＋8nです。等しくなるのは4n＝10からn＝2.5年です。年額の課金を整数年単位で行う条件なら、2年ではA58万円とB60万円、3年ではA70万円とB68万円となります。途中の2.5年をそのまま実際の請求期間とみなさず、契約上の課金条件も確認します。

<span id="ip-proposal-selection-teaching-6"></span>

## 条件変更例：必要な機能の費用が欠けている案を比較する

案Cは3年間の費用を60万円と提示していますが、契約終了時の一括取得が含まれているか記載されていません。一括取得が必須なら、60万円という数字だけでA・Bより安いとは結論できません。取得できる形式、対象件数、所要時間、費用などを追加確認します。

もし必要な一括取得の追加費用が15万円ならCは75万円となります。追加できないなら必須条件に適合しない案です。金額が小さく見える理由が、効率のよい実現方法によるものなのか、比較する範囲の不足によるものなのかを切り分けます。

<section class="ip-visual-lab" data-ip-lab id="ip-proposal-selection-visual-lab" aria-labelledby="ip-proposal-selection-visual-lab-title"><h3 id="ip-proposal-selection-visual-lab-title">条件を変えて、変わる箇所と理由を確かめる</h3><p>表示された記録・図を読み、先に結論を考えてから別の条件を選んでください。数値だけでなく、どの前提が変わるかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を選ぶ</legend><label for="ip-proposal-selection-lab-choice">条件の段階（0〜2）</label><input id="ip-proposal-selection-lab-choice" type="range" data-ip-lab-choice min="0" max="2" step="1" value="0"><output data-ip-lab-value>1年間を比較</output></fieldset><div data-ip-lab-state="0" data-ip-lab-label="1年間を比較" data-ip-lab-summary="Aは34＋12×1＝46万円、Bは44＋8×1＝52万円です。1年間では案Aが安くなります。必須条件と含む費用はどの期間でも同じです。"><h4>1年間を比較</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1年間の比較" viewBox="0 0 480 215" width="480" height="215" style="max-width:100%;height:auto;color:var(--ink)"><text x="10" y="66" font-size="26" text-anchor="start" fill="currentColor">案A</text><rect x="175" y="42" width="103.5" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="283.5" y="67" font-size="26" text-anchor="start" fill="currentColor">46万円</text><text x="10" y="141" font-size="26" text-anchor="start" fill="currentColor">案B</text><rect x="175" y="117" width="117.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="297.0" y="142" font-size="26" text-anchor="start" fill="currentColor">52万円</text><text x="175" y="175" font-size="26" text-anchor="start" fill="currentColor">棒の上限 80万円</text></svg><p>Aは34＋12×1＝46万円、Bは44＋8×1＝52万円です。1年間では案Aが安くなります。必須条件と含む費用はどの期間でも同じです。</p></div><div data-ip-lab-state="1" data-ip-lab-label="2年間を比較" data-ip-lab-summary="Aは34＋12×2＝58万円、Bは44＋8×2＝60万円です。2年間では案Aが安くなります。必須条件と含む費用はどの期間でも同じです。" hidden><h4>2年間を比較</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="2年間の比較" viewBox="0 0 480 215" width="480" height="215" style="max-width:100%;height:auto;color:var(--ink)"><text x="10" y="66" font-size="26" text-anchor="start" fill="currentColor">案A</text><rect x="175" y="42" width="130.5" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="310.5" y="67" font-size="26" text-anchor="start" fill="currentColor">58万円</text><text x="10" y="141" font-size="26" text-anchor="start" fill="currentColor">案B</text><rect x="175" y="117" width="135.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="315.0" y="142" font-size="26" text-anchor="start" fill="currentColor">60万円</text><text x="175" y="175" font-size="26" text-anchor="start" fill="currentColor">棒の上限 80万円</text></svg><p>Aは34＋12×2＝58万円、Bは44＋8×2＝60万円です。2年間では案Aが安くなります。必須条件と含む費用はどの期間でも同じです。</p></div><div data-ip-lab-state="2" data-ip-lab-label="3年間を比較" data-ip-lab-summary="Aは34＋12×3＝70万円、Bは44＋8×3＝68万円です。3年間では案Bが安くなります。必須条件と含む費用はどの期間でも同じです。" hidden><h4>3年間を比較</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3年間の比較" viewBox="0 0 480 215" width="480" height="215" style="max-width:100%;height:auto;color:var(--ink)"><text x="10" y="66" font-size="26" text-anchor="start" fill="currentColor">案A</text><rect x="175" y="42" width="157.5" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="337.5" y="67" font-size="26" text-anchor="start" fill="currentColor">70万円</text><text x="10" y="141" font-size="26" text-anchor="start" fill="currentColor">案B</text><rect x="175" y="117" width="153.0" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="333.0" y="142" font-size="26" text-anchor="start" fill="currentColor">68万円</text><text x="175" y="175" font-size="26" text-anchor="start" fill="currentColor">棒の上限 80万円</text></svg><p>Aは34＋12×3＝70万円、Bは44＋8×3＝68万円です。3年間では案Bが安くなります。必須条件と含む費用はどの期間でも同じです。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>1年間を比較</dt><dd>Aは34＋12×1＝46万円、Bは44＋8×1＝52万円です。1年間では案Aが安くなります。必須条件と含む費用はどの期間でも同じです。</dd><dt>2年間を比較</dt><dd>Aは34＋12×2＝58万円、Bは44＋8×2＝60万円です。2年間では案Aが安くなります。必須条件と含む費用はどの期間でも同じです。</dd><dt>3年間を比較</dt><dd>Aは34＋12×3＝70万円、Bは44＋8×3＝68万円です。3年間では案Bが安くなります。必須条件と含む費用はどの期間でも同じです。</dd></dl></details><p class="ip-lab-note">図の操作は、このページで理解を確かめる練習です。章末のテストとは別で、操作自体は得点に加算しません。</p></section>

<span id="ip-proposal-selection-teaching-7"></span>

## 契約と受入れまで、提案の前提をつなぐ

調達先を選んだ後も、提案で合意した条件が契約と受入れへ引き継がれる必要があります。対象範囲、納入物、納期、費用、責任分担、保守、データの権利や返却などを確認します。AIやデータを利用するサービスでは、利用できる範囲や生成物、再利用の条件なども、実際のサービスと契約に即して整理します。

受入れでは、納入されたものが合意した条件を満たすかを確認します。見積書の合計金額が合っていることと、業務上必要な動作が実現していることは別です。未解決事項や例外条件を記録し、誰が判断するかを明らかにしてから運用へ移します。

導入後には、保守の範囲や終了時の対応も重要になります。安い月額を選んだ結果、障害時の対応が対象外だったり、記録の取得に想定外の負担がかかったりしないように、利用を始める前に全体の期間を見渡して条件を確かめます。

<span id="ip-proposal-selection-independent"></span>

## 新しい資料で、自分で判断する

### 練習1

案Xは導入18万円、年額11万円、移行7万円、終了5万円です。案Yは導入30万円、年額8万円、移行込み、終了8万円です。両案が同じ要件を満たすとして、4年間ではどちらが何万円安いですか。

<details><summary>解答と考え方を読む</summary><p>Xは18＋11×4＋7＋5＝74万円、Yは30＋8×4＋8＝70万円です。Yが4万円安くなります。移行込みのYへ別の移行費用を加えず、両方に終了費用を含めます。</p></details>

### 練習2

案Zは4年間で65万円ですが、必要な保守が「別途協議」とあります。すぐにZを選べますか。

<details><summary>解答と考え方を読む</summary><p>保守の範囲と費用が不明なので、同条件の65万円とは言えません。必要な対応時間、対象作業、追加費用などを確認し、必須条件を満たす同じ範囲へそろえて比較します。</p></details>

## 学び直すときの確認

情報収集と提案依頼の違いを説明し、要件を満たす提案の同条件TCOを比較することを、条件と途中の判断を添えて説明できるか確かめてください。答えが違った場合は、式や用語だけでなく、対象・時点・単位・目的のどれを読み違えたかを元の例題へ戻って調べます。

## 公式資料

[IPA ITパスポート試験シラバスVer.6.5](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の番号24を参照しました（2026年11月28日確認）。本文・数値・問題・図は独自教材です。現行の適用範囲と、2027年度の改定案は区別しています。
