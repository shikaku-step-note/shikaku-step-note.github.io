---
{
  "stableId": "ip-requirement-evidence",
  "qualification": "it-passport",
  "title": "要件と受入条件：要求を測定できる証拠へ変える",
  "description": "要求から機能・非機能要件を定め、母数・境界・環境をそろえて受入を判定する。仕組みから例題、条件変更と理解度チェックまで学べる無料教材です。",
  "order": 23,
  "minutes": 110,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 7,
  "syllabus": [
    22,
    23
  ],
  "objectives": [
    "利用者の要求を業務要件とシステムの条件へ整理する",
    "機能と非機能の違いを測定方法と対応させる",
    "対象・環境・母数・境界・版の合う証拠で受入を判定する"
  ],
  "prerequisite": "「システム化計画・要件定義・調達」の基本を使います。必要な考え方は本章でも短く振り返ります。",
  "keywords": [
    "要件定義",
    "機能要件",
    "非機能要件",
    "受入条件",
    "合意",
    "測定"
  ],
  "glossary": [
    {
      "term": "要求",
      "definition": "利用者などが実現してほしいと考えることです。異なる立場の要求が食い違う場合は整理と合意が必要です。"
    },
    {
      "term": "要件",
      "definition": "実現すべき機能や守る条件を、関係者が確認できる形で定めたものです。"
    },
    {
      "term": "非機能要件",
      "definition": "性能、信頼性、使いやすさ、セキュリティなど、機能の有無だけでは表せない条件です。"
    },
    {
      "term": "受入条件",
      "definition": "導入する側が受け入れてよいと判断するために、あらかじめ合意する条件です。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "requirement-evidence-term-1",
      "term": "要求",
      "definition": "利用者などが実現してほしいと考えることです。異なる立場の要求が食い違う場合は整理と合意が必要です。"
    },
    {
      "id": "requirement-evidence-term-2",
      "term": "要件",
      "definition": "実現すべき機能や守る条件を、関係者が確認できる形で定めたものです。"
    },
    {
      "id": "requirement-evidence-term-3",
      "term": "非機能要件",
      "definition": "性能、信頼性、使いやすさ、セキュリティなど、機能の有無だけでは表せない条件です。"
    },
    {
      "id": "requirement-evidence-term-4",
      "term": "受入条件",
      "definition": "導入する側が受け入れてよいと判断するために、あらかじめ合意する条件です。"
    }
  ]
}
---

<span id="ip-requirement-evidence-teaching-1"></span>

## 要件定義は、必要なことを同じ意味で確認できる形へする

<a class="lesson-term" data-lesson-term href="#lesson-term-requirement-evidence-term-2">要件</a>定義は、実現したい仕事と、そのために必要な機能や条件を整理し、関係者の認識を合わせる活動です。利用者の「待ち時間を減らしたい」という<a class="lesson-term" data-lesson-term href="#lesson-term-requirement-evidence-term-1">要求</a>は重要ですが、その言葉だけでは、受付を増員するのか、入力を省くのか、応答性能を改善するのかが決まりません。まず現行業務と困っている事実を調べ、解決すべき対象を具体化します。

システム化計画では、対象範囲、体制、費用対効果、日程、リスクなどを考えます。その計画に沿って、どの利用者が、どの業務を、どの条件で行えるようにするかを定めます。業務の目的を確認せずに画面の項目だけを決めると、画面は完成しても仕事が完了しないという問題が起こり得ます。

前の調達の章では、要求から提案を比較する流れを学びました。本章では、要件を「証拠を見て達成かどうか確かめられる条件」へつなぎます。契約書に書いた数が多いことより、必要な仕事と各条件が対応していることを重視してください。

<span id="ip-requirement-evidence-teaching-2"></span>

## 機能要件と非機能要件を、同じ利用場面へ当てはめる

機能要件は、何ができるかを示します。「本人が予約を取り消せる」「取消後に空席を一つ戻す」などです。<a class="lesson-term" data-lesson-term href="#lesson-term-requirement-evidence-term-3">非機能要件</a>は、その機能をどのような品質や制約の下で使える必要があるかを示します。同時利用者数、応答時間、稼働時間、利用権限、運用や保守の条件などが関係します。

予約取消が一人で操作したときに成功しても、受付開始時に利用者が集中すると処理できない場合があります。逆に速く応答しても、他人の予約を取り消せるなら、必要なアクセス制御を満たしていません。機能、性能、セキュリティなどをそれぞれ確認する理由は、達成している性質が異なるからです。

「使いやすい」「安全」「速い」のような表現は、追加の確認が必要です。誰が何をどこまでできることを目指すかを具体化し、測定や観察の方法を合意します。初めて利用する人を対象とするなら、開発担当者だけが操作して完了したという記録では、その要件を十分に確かめられません。

<a class="lesson-term" data-lesson-term href="#lesson-term-requirement-evidence-term-4">受入条件</a>は、完成したシステムを利用者側が受け入れられるか判断するために合意した条件です。次の例では、検索の対象、測定する環境、応答時間と達成すべき割合をそろえ、結果を判定できる形にしています。

<figure id="ip-requirement-evidence-spec" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>検索性能の受入条件 R-12</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-requirement-evidence-strategy-doc-spec-caption"><table><caption id="ip-requirement-evidence-strategy-doc-spec-caption">検索性能の受入条件 R-12</caption><thead><tr><th scope="col">確認項目</th><th scope="col">合意した条件</th></tr></thead><tbody><tr><th scope="row">対象</th><td>検索要求500件</td></tr><tr><th scope="row">環境</th><td>同時100人、データ10万件</td></tr><tr><th scope="row">境界</th><td>2秒以内</td></tr><tr><th scope="row">必要割合</th><td>95％以上</td></tr><tr><th scope="row">必要な件数</th><td>475件以上</td></tr></tbody></table></div></div><figcaption id="ip-requirement-evidence-spec-caption">試行件数、利用者数、データ件数は違う値です。条件と記録の対象をそろえます。</figcaption></figure>

<span id="ip-requirement-evidence-teaching-3"></span>

## 測定する対象と、分母と、境界を明記する

割合の条件では、何を数えるかと、何を全体とするかを決めます。「95％が2秒以内」という表現なら、対象が検索要求なのか利用者なのかを明らかにします。一人が何回も要求を送る場合、要求数と人数は一致しないからです。

測定の環境も必要です。同時利用100人の条件を、一人で操作した記録だけで確認することはできません。データ件数や通信条件、測定する開始・終了の時点、対象の版もそろえます。途中で条件を変更した場合は、どの記録が新しい条件の証拠として使えるかを確認し直します。

境界にも意味があります。「2秒以内」は2.000秒を含み、「2秒未満」は含みません。割合95％以上も95％を含みます。境界付近の値を確認すると、要求文を実装や試験で別の意味に読んでしまった誤りを見つけやすくなります。

<span id="ip-requirement-evidence-teaching-4"></span>

## 基本例：速い検索を、判定できる条件へ変える

要件を「同時利用100人、対象データ10万件、合意した通信環境の下で、500件の検索要求の95％以上が2秒以内に応答する」と定めたとします。達成に必要な要求数は500×0.95＝475件です。

試験で480件が2秒以内、20件が2秒を超えたなら480÷500×100＝96％で、この性能条件を満たします。平均時間が2秒だったかどうかは、この条件の直接の判定には使いません。平均が低くても多数の遅い要求が含まれることがあるため、条件が要求する分布の一部を数えます。

ただし、96％という結果だけで、取消機能や権限など他の要件も達成したとは言えません。性能の証拠が示す範囲を限定し、別の要件は対応する試験記録へ戻って確認します。

<figure id="ip-requirement-evidence-results" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五百件の検索結果" viewBox="0 0 480 215" width="480" height="215" style="max-width:100%;height:auto;color:var(--ink)"><text x="10" y="66" font-size="26" text-anchor="start" fill="currentColor">2秒以内</text><rect x="175" y="42" width="172.8" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="352.8" y="67" font-size="26" text-anchor="start" fill="currentColor">480件</text><text x="10" y="141" font-size="26" text-anchor="start" fill="currentColor">2秒超</text><rect x="175" y="117" width="7.2" height="34" rx="3" fill="var(--teal)" stroke="currentColor" stroke-width="2"/><text x="187.2" y="142" font-size="26" text-anchor="start" fill="currentColor">20件</text><text x="175" y="175" font-size="26" text-anchor="start" fill="currentColor">棒の上限 500件</text></svg><figcaption id="ip-requirement-evidence-results-caption">480÷500＝96％。平均時間ではなく、要件が指定した件数の割合で判定します。</figcaption></figure>

<span id="ip-requirement-evidence-teaching-5"></span>

## 標準例：全体の合格が、会場別の不合格を隠す

東会場と西会場それぞれで、申込失敗率3％以下という条件です。東は試行200件のうち失敗8件、西は試行800件のうち失敗8件でした。東は4％、西は1％なので、東の条件は未達です。

両方を合わせると失敗16件÷1,000件＝1.6％です。しかし、要件が各会場について定めているため、全体の1.6％を根拠に東も達成したとは判断できません。測定値を計算する前に、要件の対象が全体なのか、会場ごとなのかを読み取ることが必要です。

改善後に東を再試験する場合、西の記録を流用できるかは、変更による影響や試験対象の版などを確認します。既存の記録があることと、現在の判定対象に使える証拠であることは別です。

<span id="ip-requirement-evidence-teaching-6"></span>

## 条件変更例：復旧した時刻と、戻せた記録の時点は違う

受付が10時に停止し、11時に再開しました。復元できた記録は9時50分の状態です。停止から再開までの時間は60分ですが、失った可能性のある更新の長さは10分です。サービスを戻す時間と、データをどこまで戻すかは別の要件として確認します。

「70分以内に再開、失う可能性のある更新は5分以内」という条件なら、再開時間の条件は達成し、復元時点の条件は未達です。再開できたという一つの結果で両方を合格にしないようにします。実際の復旧目標の考え方は、後のサービス・セキュリティの章でも扱います。

<section class="ip-visual-lab" data-ip-lab id="ip-requirement-evidence-visual-lab" aria-labelledby="ip-requirement-evidence-visual-lab-title"><h3 id="ip-requirement-evidence-visual-lab-title">条件を変えて、変わる箇所と理由を確かめる</h3><p>表示された記録・図を読み、先に結論を考えてから別の条件を選んでください。数値だけでなく、どの前提が変わるかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を選ぶ</legend><label for="ip-requirement-evidence-lab-choice">比較する条件</label><select id="ip-requirement-evidence-lab-choice" data-ip-lab-choice><option value="0">475件が条件内</option><option value="1">474件が条件内</option><option value="2">480件だが環境が違う</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-label="475件が条件内" data-ip-lab-summary="475÷500＝95％で、95％以上という境界を満たします。"><h4>475件が条件内</h4><div class="ip-worked-artifact"><p><strong>検索性能の結果記録</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-requirement-evidence-strategy-doc-state0-caption"><table><caption id="ip-requirement-evidence-strategy-doc-state0-caption">検索性能の結果記録</caption><thead><tr><th scope="col">項目</th><th scope="col">結果</th></tr></thead><tbody><tr><th scope="row">試行総数</th><td>500件</td></tr><tr><th scope="row">2秒以内</th><td>475件</td></tr><tr><th scope="row">割合</th><td>95.0％</td></tr><tr><th scope="row">同時利用者</th><td>100人</td></tr></tbody></table></div></div><p>475÷500＝95％で、95％以上という境界を満たします。</p></div><div data-ip-lab-state="1" data-ip-lab-label="474件が条件内" data-ip-lab-summary="474÷500＝94.8％で、境界に1件届きません。表示を丸めて95％としても達成には変わりません。" hidden><h4>474件が条件内</h4><div class="ip-worked-artifact"><p><strong>検索性能の結果記録</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-requirement-evidence-strategy-doc-state1-caption"><table><caption id="ip-requirement-evidence-strategy-doc-state1-caption">検索性能の結果記録</caption><thead><tr><th scope="col">項目</th><th scope="col">結果</th></tr></thead><tbody><tr><th scope="row">試行総数</th><td>500件</td></tr><tr><th scope="row">2秒以内</th><td>474件</td></tr><tr><th scope="row">割合</th><td>94.8％</td></tr><tr><th scope="row">同時利用者</th><td>100人</td></tr></tbody></table></div></div><p>474÷500＝94.8％で、境界に1件届きません。表示を丸めて95％としても達成には変わりません。</p></div><div data-ip-lab-state="2" data-ip-lab-label="480件だが環境が違う" data-ip-lab-summary="96％という値でも、一人だけの試行なら同時100人という環境条件の証拠にはなりません。値の計算と証拠の適合性を分けて確認します。" hidden><h4>480件だが環境が違う</h4><div class="ip-worked-artifact"><p><strong>検索性能の結果記録</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-requirement-evidence-strategy-doc-state2-caption"><table><caption id="ip-requirement-evidence-strategy-doc-state2-caption">検索性能の結果記録</caption><thead><tr><th scope="col">項目</th><th scope="col">結果</th></tr></thead><tbody><tr><th scope="row">試行総数</th><td>500件</td></tr><tr><th scope="row">2秒以内</th><td>480件</td></tr><tr><th scope="row">割合</th><td>96.0％</td></tr><tr><th scope="row">同時利用者</th><td>1人</td></tr></tbody></table></div></div><p>96％という値でも、一人だけの試行なら同時100人という環境条件の証拠にはなりません。値の計算と証拠の適合性を分けて確認します。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>475件が条件内</dt><dd>475÷500＝95％で、95％以上という境界を満たします。</dd><dt>474件が条件内</dt><dd>474÷500＝94.8％で、境界に1件届きません。表示を丸めて95％としても達成には変わりません。</dd><dt>480件だが環境が違う</dt><dd>96％という値でも、一人だけの試行なら同時100人という環境条件の証拠にはなりません。値の計算と証拠の適合性を分けて確認します。</dd></dl></details><p class="ip-lab-note">図の操作は、このページで理解を確かめる練習です。章末のテストとは別で、操作自体は得点に加算しません。</p></section>

<span id="ip-requirement-evidence-teaching-7"></span>

## 合意と変更管理によって、判定基準を保つ

要件は、作成した文書を一方的に渡せば完了するものではありません。利用者、業務責任者、開発側などが対象と条件を確認し、食い違いを解消して合意します。実装の都合から条件を変える場合も、費用、日程、業務への影響を確認し、承認した内容と版を記録します。

試験結果が基準へ届かなかった後で、達成したように見える条件へ無断で読み替えると、当初必要としていた仕事を満たさないまま導入するおそれがあります。条件を変更する必要があるなら、判断の権限を持つ関係者が理由と影響を確認し、変更後の条件で改めて判定します。

受入れでは、要件、試験項目、実際の結果、不具合や未解決事項を対応させます。対応が追えると、ある要件の証拠が欠けている場合や、試験には通ったが対象の版が違う場合を見つけやすくなります。すべての試験を一つの合格欄へまとめる前に、何を確認したかを一行ずつたどってください。

<span id="ip-requirement-evidence-independent"></span>

## 新しい資料で、自分で判断する

### 練習1

検索600件の98％以上が3秒未満という条件です。3秒未満が587件、3秒ちょうどが5件、3秒超が8件でした。条件を満たしますか。

<details><summary>解答と考え方を読む</summary><p>必要な件数は600×0.98＝588件です。「未満」なので3秒ちょうどの5件を数えず、587件にとどまるため未達です。98％へ丸めた表示ではなく、正確な件数と境界で確認します。</p></details>

### 練習2

来場者が操作できることを確かめる要件について、開発者3人が手順書を見ながら操作して成功しました。この結果から何が言え、何を追加確認しますか。

<details><summary>解答と考え方を読む</summary><p>開発者がその条件で操作できたことは分かりますが、初めての来場者が案内なしで操作できるという別の条件までは示せません。対象利用者、操作環境、手順書を使う条件、完了の基準を合わせて確認します。</p></details>

## 学び直すときの確認

要求から機能・非機能要件を定め、母数・境界・環境をそろえて受入を判定することを、条件と途中の判断を添えて説明できるか確かめてください。答えが違った場合は、式や用語だけでなく、対象・時点・単位・目的のどれを読み違えたかを元の例題へ戻って調べます。

## 公式資料

[IPA ITパスポート試験シラバスVer.6.5](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の番号22・23を参照しました（2026年11月28日確認）。本文・数値・問題・図は独自教材です。現行の適用範囲と、2027年度の改定案は区別しています。
