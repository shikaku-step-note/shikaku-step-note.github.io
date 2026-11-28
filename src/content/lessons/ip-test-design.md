---
{
  "stableId": "ip-test-design",
  "qualification": "it-passport",
  "title": "テスト設計：同値分割・境界値と変更の影響",
  "description": "入力範囲から試験値と期待結果を作ります。同値分割・境界値分析、単体と結合、再テストと回帰テストを、試験記録と条件変更で学びます。",
  "unit": 8,
  "syllabus": [
    25
  ],
  "order": 26,
  "minutes": 100,
  "sample": false,
  "updated": "2026-11-28",
  "objectives": [
    "入力の同値クラスと境界からテスト値・期待結果を決める",
    "部品・連携・全体・受入の対象に応じて試験を選ぶ",
    "修正と仕様変更を区別し回帰テストの範囲を説明する"
  ],
  "prerequisite": "「システム開発とテスト・移行」の要件・設計・テストの関係を先に学びます。",
  "keywords": [
    "テスト設計：同値分割・境界値と変更の影響",
    "ITパスポート",
    "同値分割",
    "境界値分析",
    "再テスト",
    "回帰テスト"
  ],
  "glossary": [
    {
      "term": "同値分割",
      "definition": "同じ処理になると見込む入力をグループに分け、代表値を選ぶテスト設計。"
    },
    {
      "term": "境界値分析",
      "definition": "処理が切り替わる境界とその付近の値を重点的に確かめる方法。"
    },
    {
      "term": "再テスト",
      "definition": "不具合を修正した後、その不具合が解消したか再び確かめる試験。"
    },
    {
      "term": "回帰テスト",
      "definition": "変更で既存の機能へ意図しない影響がないか確かめる試験。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "term-1",
      "term": "同値分割",
      "definition": "同じ処理になると見込む入力をグループに分け、代表値を選ぶテスト設計。"
    },
    {
      "id": "term-2",
      "term": "境界値分析",
      "definition": "処理が切り替わる境界とその付近の値を重点的に確かめる方法。"
    },
    {
      "id": "term-3",
      "term": "再テスト",
      "definition": "不具合を修正した後、その不具合が解消したか再び確かめる試験。"
    },
    {
      "id": "term-4",
      "term": "回帰テスト",
      "definition": "変更で既存の機能へ意図しない影響がないか確かめる試験。"
    }
  ]
}
---

## テスト設計は、確かめる条件と期待する結果を決めること

テスト設計では、プログラムへ与えるデータと、そのデータに対して正しいとみなす結果を対にして決めます。画面を一度操作して正常に動いたとしても、その結果からすべての入力で正しく動くとはいえません。入力の範囲、処理が切り替わる条件、別の機能との連携を整理し、誤りを見つけやすいデータを選ぶ必要があります。

ここでいう仕様は、システムがどの条件で何をするかを定めた約束です。テストの期待結果は、実際に動かした結果をそのまま写すのではなく、この約束から先に求めます。実装を見てから期待結果を決めると、同じ思い違いを正解として扱うおそれがあるためです。仕様があいまいなら、テストを増やす前に、利用者や設計担当者と意味をそろえます。

<span id="ip-test-design-equivalence"></span>

## 同じ扱いになる入力をまとめ、違う扱いの代表を選ぶ

入力できる年齢が18歳以上65歳以下で、年齢には整数だけを受け付けるとします。この仕様では、17以下、18から65、66以上という三つの範囲で、受付の可否が異なります。同じ処理になると見込む入力の集まりを同値クラス、その集まりを使ってテストを選ぶ考え方を<a class="lesson-term" data-lesson-term href="#lesson-term-term-1">同値分割</a>と呼びます。

各範囲から一つずつ、たとえば10、30、70を選ぶと、正常な入力だけでなく、上下の範囲外も確かめられます。ただし30で正しく受け付けたからといって、18や65でも正しいとは限りません。実装で「以上」を「より大きい」と誤って書いた場合には、範囲の内側では誤りが現れず、端だけで結果が変わるからです。

この弱点を補うのが<a class="lesson-term" data-lesson-term href="#lesson-term-term-2">境界値分析</a>です。処理が切り替わる値とそのすぐ近くを重点的に選びます。上の整数条件なら、17・18・19、64・65・66を確かめると、下限と上限の両方で、範囲内・境界・範囲外を比較できます。小数や空欄の扱いは、整数の範囲とは別の入力条件です。必要なら、その許可・拒否の仕様も確認してテストへ加えます。

### 例題1　下限と上限を別々に確かめる

受付条件が18以上65以下なのに、プログラムは「18より大きく、65以下」と判定していました。30と70だけを試すと、30は受付、70は拒否となり、誤りを発見できません。18を試すと、本来は受付なのに拒否されます。さらに17と19を試せば、下限のどちら側で結果が切り替わるかも確認できます。

上限の65に問題がないことと、下限が正しいことは別々の証拠です。正しい実装では18と65を受け付け、17と66を拒否する、と期待結果を表にしてから実行します。境界の四つの値は「小さい数字を四つ選ぶ」ためではなく、二つの切替え条件を挟むために選んでいます。

<figure id="ip-test-design-boundary" data-ip-visual-type="graph"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190" width="480" height="285" role="img" aria-label="受付できる範囲と、その外側のテスト値" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><line x1="20" y1="80" x2="300" y2="80" stroke="currentColor" /><rect x="80" y="64" width="160" height="32" fill="var(--mint)" stroke="currentColor" /><line x1="36" y1="52" x2="36" y2="100" stroke="currentColor" /><text x="36" y="40" text-anchor="middle" font-size="16">17</text><text x="36" y="126" text-anchor="middle" font-size="14">不可</text><line x1="84" y1="52" x2="84" y2="100" stroke="currentColor" /><text x="84" y="40" text-anchor="middle" font-size="16">18</text><text x="84" y="126" text-anchor="middle" font-size="14">受付</text><line x1="236" y1="52" x2="236" y2="100" stroke="currentColor" /><text x="236" y="40" text-anchor="middle" font-size="16">65</text><text x="236" y="126" text-anchor="middle" font-size="14">受付</text><line x1="284" y1="52" x2="284" y2="100" stroke="currentColor" /><text x="284" y="40" text-anchor="middle" font-size="16">66</text><text x="284" y="126" text-anchor="middle" font-size="14">不可</text><text x="160" y="165" text-anchor="middle" font-size="16">18〜65の整数を受け付ける</text></g></svg><figcaption>目盛は数値間の距離を比例表示せず、境界の前後を拡大しています。緑の帯は受付範囲、受付・不可の文字も併記します。</figcaption></figure>

<span id="ip-test-design-levels"></span>

## 確かめる対象によって、テストの段階を区別する

単体テストは一つの部品の処理、結合テストは部品同士の受渡し、システムテストは組み上がった全体の要件を確かめます。受入テストは、利用者側などが合意した受入条件を満たすか判断するために行います。「最後に行うから受入」という順番だけではなく、誰のどの判断に使う結果なのかを読み取ることが大切です。

予約の年齢判定関数が正しくても、入力画面から年齢が渡らなければ予約を完了できません。この受渡しを確かめるのは結合テストです。さらに予約、支払、発券を一通り動かし、処理時間などの要件も確かめるなら全体のテストになります。利用者が「現地の発券機で指定した券を発行できる」という条件を確認する場面では、その記録を受入判断へ結び付けます。

ブラックボックステストとホワイトボックステストは、この段階とは別の分類です。ブラックボックスでは内部の書き方によらず、仕様に対する入力と出力を調べます。ホワイトボックスでは、分岐や経路などの内部構造に着目します。単体か結合かという対象の大きさと、どこを手掛かりにテストを設計するかを、同じ軸に混ぜないようにします。

### 例題2　正しい判定と、正しく渡る情報を分ける

料金判定部品へ年齢20を直接渡すと一般料金になりました。しかし実際の画面で20を入力すると、年齢が空欄として送られ、処理が止まります。部品へ直接入力した結果は、その部品の判定を支持する証拠です。画面からの受渡しまで正しいと結論する根拠にはなりません。

この場合、画面で入力した値、送った項目名、受け取った項目名を照合するテストを加えます。部品の判定を何度繰り返しても、送信する項目名の違いを狙って確かめたことにはなりません。現れた症状が「判定できない」でも、故障のある範囲を読み、その範囲を通る試験を選ぶ必要があります。

<figure id="ip-test-design-test-sheet" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="予約機能の試験表の抜粋"><table><caption>予約機能の試験表の抜粋</caption><thead><tr><th scope="col">対象</th><th scope="col">入力・手順</th><th scope="col">確かめる結果</th></tr></thead><tbody><tr><th scope="row">料金部品</th><td>年齢20を直接渡す</td><td>一般料金を返す</td></tr><tr><th scope="row">画面との連携</th><td>画面へ20を入力</td><td>項目が正しく渡る</td></tr><tr><th scope="row">業務の全体</th><td>予約・決済・発券</td><td>合意した券を発行</td></tr></tbody></table></div><figcaption>予約機能の試験表の抜粋</figcaption></figure>

<span id="ip-test-design-change"></span>

## 修正した箇所と、変更が及ぶ範囲を両方調べる

<a class="lesson-term" data-lesson-term href="#lesson-term-term-3">再テスト</a>では、見つかった不具合を修正し、その不具合が再現しなくなったことを確かめます。一方、<a class="lesson-term" data-lesson-term href="#lesson-term-term-4">回帰テスト</a>は、変更によって以前からの機能に意図しない影響が生じていないかを確かめます。修正内容が小さく見えても、共通の料金計算やデータ項目を使っていれば、別画面へ影響することがあります。

試験を全部やり直すか、修正した一件だけを試すか、という二者択一ではありません。変更箇所、その値を使う処理、重要な利用経路、失敗時の影響を調べ、優先して再確認する範囲を決めます。仕様そのものを変えた場合には、期待結果も新しい仕様に合わせて見直します。古い結果と異なるというだけで不具合と判断してはいけません。

### 例題3　割引の変更で、何を残して何を変えるか

一般料金1,000円、会員料金800円のシステムで、会員料金を750円に変更します。会員の購入で750円になることは、新しい条件のテストです。一般料金が1,000円のままであることや、会員の取消しで750円が返金されることも、共通処理の変更による影響を確かめる材料になります。

以前の会員料金800円を期待結果のまま残すと、正しい変更を失敗と記録してしまいます。反対に、新規購入だけを750円へ変えて、返金が800円のままでもよいことにはなりません。購入時の記録を返金に使う設計か、現在の料金を引き直す設計かも確認し、過去の購入分と変更後の購入分を区別します。

<section class="ip-visual-lab" id="ip-test-design-visual-lab" data-ip-lab aria-labelledby="ip-test-design-visual-title"><h3 id="ip-test-design-visual-title">試験記録で、不具合を通る経路を選ぶ</h3><p>変更は同じ会員料金でも、現れる誤りの場所が違います。記録のどこが変わるかを見て、追加する試験を判断してください。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-test-design-choice">変える条件</label><select id="ip-test-design-choice" data-ip-lab-choice><option value="0">料金変更後の正常例</option><option value="1">一般料金への意図しない影響</option><option value="2">画面から渡す区分の欠落</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="購入時点の記録を参照する返金は、変更後の価格を過去へ適用しません。新しい購入と、以前の購入の返金を分けて試験します。"><figure id="ip-test-design-case-0" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 225" width="480" height="337.5" role="img" aria-label="試験記録。会員購入：750円。一般購入：1,000円。変更前購入の返金：記録額" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="20" y="20" width="280" height="184" fill="var(--paper)" stroke="currentColor" /><text x="36" y="48" text-anchor="start" font-size="15">試験記録：値だけの変更</text><line x1="34" y1="61" x2="286" y2="61" stroke="currentColor" /><text x="36" y="95" text-anchor="start" font-size="14">会員購入：750円</text><text x="36" y="135" text-anchor="start" font-size="14">一般購入：1,000円</text><text x="36" y="175" text-anchor="start" font-size="14">変更前購入の返金：記録額</text></g></svg><figcaption>値だけの変更</figcaption></figure><p>購入時点の記録を参照する返金は、変更後の価格を過去へ適用しません。新しい購入と、以前の購入の返金を分けて試験します。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="会員料金の試験だけなら発見できません。一般料金が変わらないという期待結果も必要です。" hidden><figure id="ip-test-design-case-1" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 225" width="480" height="337.5" role="img" aria-label="試験記録。会員購入：750円。一般購入：750円 ← 誤り。原因：区分の条件が欠落" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="20" y="20" width="280" height="184" fill="var(--paper)" stroke="currentColor" /><text x="36" y="48" text-anchor="start" font-size="15">試験記録：共通計算の不具合</text><line x1="34" y1="61" x2="286" y2="61" stroke="currentColor" /><text x="36" y="95" text-anchor="start" font-size="14">会員購入：750円</text><text x="36" y="135" text-anchor="start" font-size="14">一般購入：750円 ← 誤り</text><text x="36" y="175" text-anchor="start" font-size="14">原因：区分の条件が欠落</text></g></svg><figcaption>共通計算の不具合</figcaption></figure><p>会員料金の試験だけなら発見できません。一般料金が変わらないという期待結果も必要です。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="部品へ直接渡した試験が通っても、画面から区分が正しく渡るとは限りません。連携の記録を確かめます。" hidden><figure id="ip-test-design-case-2" data-ip-visual-type="artifact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 225" width="480" height="337.5" role="img" aria-label="試験記録。画面：会員を選択。送信：会員区分が空欄。料金部品：入力エラー" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><rect x="20" y="20" width="280" height="184" fill="var(--paper)" stroke="currentColor" /><text x="36" y="48" text-anchor="start" font-size="15">試験記録：連携の不具合</text><line x1="34" y1="61" x2="286" y2="61" stroke="currentColor" /><text x="36" y="95" text-anchor="start" font-size="14">画面：会員を選択</text><text x="36" y="135" text-anchor="start" font-size="14">送信：会員区分が空欄</text><text x="36" y="175" text-anchor="start" font-size="14">料金部品：入力エラー</text></g></svg><figcaption>連携の不具合</figcaption></figure><p>部品へ直接渡した試験が通っても、画面から区分が正しく渡るとは限りません。連携の記録を確かめます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>料金変更後の正常例</dt><dd>購入時点の記録を参照する返金は、変更後の価格を過去へ適用しません。新しい購入と、以前の購入の返金を分けて試験します。</dd><dt>一般料金への意図しない影響</dt><dd>会員料金の試験だけなら発見できません。一般料金が変わらないという期待結果も必要です。</dd><dt>画面から渡す区分の欠落</dt><dd>部品へ直接渡した試験が通っても、画面から区分が正しく渡るとは限りません。連携の記録を確かめます。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

<span id="ip-test-design-independent"></span>

## 自分で解く　境界と変更の影響から試験表を作る

貸出期間は整数で2日以上7日以下です。新しい仕様では、期間7日のときだけ追加確認を求めます。試験表には期間3日と8日だけが登録されています。現在の表で足りない境界を挙げ、追加確認の変更によって、どの期待結果を見直すか説明してください。入力画面と貸出台帳の受渡しも別に確かめるものとします。

<details><summary>解答と、対象を分ける理由</summary>
<p>下限付近の1・2・3、上限付近の6・7・8を候補にします。3と8は既にあるので、少なくとも1・2・6・7を補えば、両側の切替えを比較できます。7は受付可能ですが、新しい追加確認を求めることも期待結果へ加えます。6以下は追加確認を求めず、範囲外の1と8は期間の入力エラーです。さらに、画面の入力値と台帳へ登録した期間が一致することを、連携の試験として確かめます。境界値の試験だけを増やしても、受渡しの誤りを必ず通るとは限りません。</p>
</details>

## 復習するときの確認

テスト値は、確かめたい違いから選びます。同値分割で処理の異なる範囲を押さえ、境界値分析で切替えの誤りを狙い、段階別のテストで部品から受入条件までをつなぎます。修正後は、その不具合が直ったことと、別機能へ影響していないことを分けて確かめましょう。

## 出典と次の学習

[IPA ITパスポート試験シラバスVer.6.5・項目25](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf#page=31)のテストに関する範囲を参照し、例題と試験表は独自に作成しました。次は、テストを通ったシステムを安全に切り替える移行と保守を学びます。
