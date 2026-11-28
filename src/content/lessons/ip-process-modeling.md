---
{
  "stableId": "ip-process-modeling",
  "qualification": "it-passport",
  "title": "業務モデルの読み方：DFD・BPMN・E-R図を使い分ける",
  "description": "手順・データ移動・データ関係という異なる問いを図で読み、現状の問題を特定する。仕組みから例題、条件変更と理解度チェックまで学べる無料教材です。",
  "order": 21,
  "minutes": 115,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 6,
  "syllabus": [
    19
  ],
  "objectives": [
    "手順・データの流れ・データ関係のどれを知りたいかで図を選ぶ",
    "DFDの処理・データストア・外部実体・データフローを読み分ける",
    "分岐・待ち・重複入力から改善案と必要な確認を導く"
  ],
  "prerequisite": "「情報システム戦略と業務プロセス」の基本を使います。必要な考え方は本章でも短く振り返ります。",
  "keywords": [
    "DFD",
    "BPMN",
    "E-R図",
    "業務プロセス",
    "業務改善"
  ],
  "glossary": [
    {
      "term": "業務モデル",
      "definition": "現実の業務から必要な対象や関係を取り出し、図などで表したものです。"
    },
    {
      "term": "DFD",
      "definition": "Data Flow Diagramです。データがどこから来て、どの処理を通り、どこへ渡るかを表します。"
    },
    {
      "term": "BPMN",
      "definition": "Business Process Model and Notationです。業務の活動や分岐などを表すための標準的な記法です。"
    },
    {
      "term": "E-R図",
      "definition": "Entity Relationship Diagramです。顧客や注文などの実体と、それらの関係を表します。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "process-modeling-term-1",
      "term": "業務モデル",
      "definition": "現実の業務から必要な対象や関係を取り出し、図などで表したものです。"
    },
    {
      "id": "process-modeling-term-2",
      "term": "DFD",
      "definition": "Data Flow Diagramです。データがどこから来て、どの処理を通り、どこへ渡るかを表します。"
    },
    {
      "id": "process-modeling-term-3",
      "term": "BPMN",
      "definition": "Business Process Model and Notationです。業務の活動や分岐などを表すための標準的な記法です。"
    },
    {
      "id": "process-modeling-term-4",
      "term": "E-R図",
      "definition": "Entity Relationship Diagramです。顧客や注文などの実体と、それらの関係を表します。"
    }
  ]
}
---

<span id="ip-process-modeling-teaching-1"></span>

## 業務モデルでは、知りたいことに合わせて現実を省略する

<a class="lesson-term" data-lesson-term href="#lesson-term-process-modeling-term-1">業務モデル</a>は、仕事の対象や流れを、目的に応じて図や表へ表したものです。現実のすべての情報を一つの図へ入れると、重要な関係を追いにくくなります。手順を知りたいのか、データの移動を知りたいのか、保存するデータの関係を知りたいのかを先に決め、その問いに合う表現を選びます。

たとえば講座の申込みでは、申込者が情報を送り、窓口が内容を確認し、受付記録を保存し、結果を通知します。同じ業務でも、処理順序を表す図、申込情報がどこへ流れるかを表す図、申込者と申込記録の関係を表す図では、描くものが違います。図を見たときに、何を省略しているかも意識する必要があります。

本章では<a class="lesson-term" data-lesson-term href="#lesson-term-process-modeling-term-2">DFD</a>、<a class="lesson-term" data-lesson-term href="#lesson-term-process-modeling-term-3">BPMN</a>、<a class="lesson-term" data-lesson-term href="#lesson-term-process-modeling-term-4">E-R図</a>の基本的な考え方を学びます。各記法のすべての詳細記号や高度な仕様を扱う章ではありません。図に付けた凡例と問題文の条件を使い、何が表され、何までは言えないかを読み分けることを目標とします。

<span id="ip-process-modeling-teaching-2"></span>

## DFDは、データを受け取り、変換し、保存する関係を表す

DFDの処理は、受け取ったデータに対して行う仕事を表します。「申込内容を確認する」など、入力と出力の関係が分かる名前を付けます。外部実体は、対象とする仕組みの外にあるデータの出し手・受け手です。申込者が情報を送るなら、その申込者が外部実体として描かれます。

データストアは、記録を保存して後で取り出す場所です。申込台帳や商品マスターなどが該当します。データフローは、これらの間を移動するデータを表し、矢印へ「申込内容」「受付結果」などの名前を付けます。人の移動や、作業時間の長さを示す矢印ではありません。

DFDを読むときは、入力がどの処理へ入り、その処理が何を参照して、どこへ何を出力するかを追います。外部実体とデータストアの間に単に線があるからといって、誰が正当な権限で更新するかまで説明できるとは限りません。目的に応じて、権限や責任を表す別の資料も必要になります。

<figure id="ip-process-modeling-dfd" data-ip-visual-type="relationship"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="申込者から受付処理へ入力し、講座台帳を参照して受付台帳へ保存するDFD" viewBox="0 0 480 260" width="480" height="260" style="max-width:100%;height:auto;color:var(--ink)"><rect x="10" y="70" width="100" height="90" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="60" y="120" font-size="26" text-anchor="middle" fill="currentColor">申込者</text><ellipse cx="250" cy="115" rx="75" ry="55" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="250" y="110" font-size="26" text-anchor="middle" fill="currentColor">受付内容</text><text x="250" y="142" font-size="26" text-anchor="middle" fill="currentColor">を確認</text><line x1="115" y1="100" x2="170" y2="100" stroke="var(--teal)" stroke-width="3"/><text x="145" y="70" font-size="26" text-anchor="middle" fill="currentColor">申込</text><line x1="170" y1="150" x2="110" y2="150" stroke="var(--teal)" stroke-width="3"/><text x="135" y="190" font-size="26" text-anchor="middle" fill="currentColor">結果</text><polygon points="170,100 160,94 160,106" fill="var(--teal)"/><polygon points="110,150 120,144 120,156" fill="var(--teal)"/><line x1="350" y1="45" x2="470" y2="45" stroke="currentColor" stroke-width="2"/><line x1="350" y1="90" x2="470" y2="90" stroke="currentColor" stroke-width="2"/><text x="410" y="75" font-size="26" text-anchor="middle" fill="currentColor">講座台帳</text><line x1="345" y1="70" x2="320" y2="90" stroke="var(--teal)" stroke-width="3"/><line x1="350" y1="170" x2="470" y2="170" stroke="currentColor" stroke-width="2"/><line x1="350" y1="215" x2="470" y2="215" stroke="currentColor" stroke-width="2"/><text x="410" y="200" font-size="26" text-anchor="middle" fill="currentColor">受付台帳</text><line x1="320" y1="145" x2="350" y2="185" stroke="var(--teal)" stroke-width="3"/><polygon points="320,90 325,79 333,90" fill="var(--teal)"/><polygon points="350,185 339,181 348,173" fill="var(--teal)"/></svg><figcaption id="ip-process-modeling-dfd-caption">左は外部実体、中央は処理、右の二本線はデータストアです。線はデータの移動を表し、作業時間を表しません。矢印方向の細部より、入力・参照・保存・出力の対応を本文でも確認してください。</figcaption></figure>

<span id="ip-process-modeling-teaching-3"></span>

## BPMNは、どの活動がどの条件で進むかを表す

BPMNでは、開始や終了などを示すイベント、作業を表す活動、分岐や合流を表すゲートウェイなどを使います。基本的な図では、丸で開始・終了、角を丸めた長方形で活動、ひし形でゲートウェイを表します。本章の図は、これらの基礎だけを使う簡略図です。

条件による排他的な分岐では、条件に応じた一方の経路へ進みます。「空席があれば受付、なければ待機へ案内」という例です。一方、並行する活動を表す場合は複数の経路が動きます。ひし形があるという見た目だけでは、排他と並行を同じ意味にできません。内部の記号や凡例、条件を確認してください。

担当の区切りであるレーンを使うと、窓口と会計など、同じ業務に関わる担当の違いを整理できます。ただし、担当の区切りを跨いだ線があることだけで、データのすべての項目や保存場所まで分かるわけではありません。処理順序の図からデータ設計まで推測しすぎないようにします。

<figure id="ip-process-modeling-bpmn" data-ip-visual-type="relationship"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="開始、受付の活動、排他ゲートウェイを経て空席ありなら受付確定、なしなら待機登録へ分岐するBPMN簡略図" viewBox="0 0 480 330" width="480" height="330" style="max-width:100%;height:auto;color:var(--ink)"><circle cx="28" cy="180" r="15" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="70" y="150" width="110" height="60" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="125" y="188" font-size="26" text-anchor="middle" fill="currentColor">受付</text><polygon points="230,155 255,180 230,205 205,180" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="230" y="189" font-size="26" text-anchor="middle" fill="currentColor">×</text><rect x="325" y="65" width="140" height="65" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><text x="395" y="106" font-size="26" text-anchor="middle" fill="currentColor">受付確定</text><rect x="325" y="230" width="140" height="65" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="395" y="271" font-size="26" text-anchor="middle" fill="currentColor">待機登録</text><line x1="43" y1="180" x2="70" y2="180" stroke="var(--teal)" stroke-width="3"/><line x1="180" y1="180" x2="205" y2="180" stroke="var(--teal)" stroke-width="3"/><path d="M255 180 H285 V98 H325 M230 205 V263 H325" fill="none" stroke="var(--teal)" stroke-width="3"/><polygon points="325,98 314,92 314,104" fill="var(--teal)"/><polygon points="325,263 314,257 314,269" fill="var(--teal)"/><text x="285" y="53" font-size="26" text-anchor="middle" fill="currentColor">空席あり</text><text x="270" y="222" font-size="26" text-anchor="middle" fill="currentColor">なし</text><text x="230" y="135" font-size="26" text-anchor="middle" fill="currentColor">空席の有無</text></svg><figcaption id="ip-process-modeling-bpmn-caption">丸は開始、角を丸めた長方形は活動、×付きのひし形は排他ゲートウェイです。空席の条件により一方へ進みます。分岐部分だけを示す簡略図です。</figcaption></figure>

<span id="ip-process-modeling-teaching-4"></span>

## E-R図は、一つの記録が何を表すかを整理する

E-R図の実体は、顧客、注文、商品など、区別して管理する対象です。顧客一人が複数の注文をするなら、顧客と注文の間には一対多の関係があります。この関係は、注文する時刻の順序や、作業の待ち時間を表しているわけではありません。

注文の一行に商品を何個も並べると、商品ごとの数量を扱いにくくなります。注文と注文明細を分け、注文明細の一行が一種類の商品への数量を表すようにすると、管理する対象が明確になります。主キーや外部キーの詳細は後のデータベースの章で学びます。本章では、一つの実体と一つの行が何を表すかを読むところまで押さえます。

<figure id="ip-process-modeling-er" data-ip-visual-type="relationship"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="申込者と申込の実体を一対多で関連付けるE-R簡略図" viewBox="0 0 480 290" width="480" height="290" style="max-width:100%;height:auto;color:var(--ink)"><rect x="15" y="80" width="155" height="120" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="92" y="115" font-size="26" text-anchor="middle" fill="currentColor">申込者</text><line x1="15" y1="135" x2="170" y2="135" stroke="currentColor" stroke-width="2"/><text x="92" y="170" font-size="26" text-anchor="middle" fill="currentColor">申込者番号</text><rect x="310" y="80" width="155" height="120" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><text x="388" y="115" font-size="26" text-anchor="middle" fill="currentColor">申込</text><line x1="310" y1="135" x2="465" y2="135" stroke="currentColor" stroke-width="2"/><text x="388" y="170" font-size="26" text-anchor="middle" fill="currentColor">申込番号</text><line x1="170" y1="140" x2="310" y2="140" stroke="currentColor" stroke-width="2"/><text x="190" y="123" font-size="26" text-anchor="middle" fill="currentColor">1</text><text x="290" y="123" font-size="26" text-anchor="middle" fill="currentColor">N</text><text x="240" y="250" font-size="26" text-anchor="middle" fill="currentColor">一人に複数の申込が対応</text></svg><figcaption id="ip-process-modeling-er-caption">凡例：長方形は実体、1は一つ、Nは複数を表します。流れや時間の順序ではなく、保存する対象間の関係を示しています。</figcaption></figure>

<figure id="ip-process-modeling-form" data-ip-visual-type="artifact"><div class="ip-worked-artifact"><p><strong>申込票 K018</strong></p><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-process-modeling-strategy-doc-form-caption"><table><caption id="ip-process-modeling-strategy-doc-form-caption">申込票 K018</caption><thead><tr><th scope="col">項目</th><th scope="col">入力された内容</th><th scope="col">モデルでの役割</th></tr></thead><tbody><tr><th scope="row">申込者番号</th><td>U107</td><td>申込者の識別</td></tr><tr><th scope="row">講座番号</th><td>L12</td><td>講座台帳を参照</td></tr><tr><th scope="row">希望人数</th><td>1人</td><td>受付条件に使う</td></tr><tr><th scope="row">受付結果</th><td>未確定</td><td>処理後に保存する</td></tr></tbody></table></div></div><figcaption id="ip-process-modeling-form-caption">図を読むときは、実際に流れる項目と記録へ戻ると、処理の意味を確かめられます。</figcaption></figure>

<span id="ip-process-modeling-teaching-5"></span>

## 基本例：データが通る経路をDFDで読む

申込者が申込内容を送り、受付処理が講座台帳の定員を参照し、受付台帳へ結果を保存し、申込者へ受付結果を返す業務です。入力は申込内容、参照する保存先は講座台帳、書き込む保存先は受付台帳です。二つの台帳は役割が違うので、どちらも「データ」とだけ書くと処理の意味が分かりにくくなります。

定員を超えた受付が発生した場合、図からは「定員の参照」という確認箇所を探せます。ただし、図に矢印があるだけで、同時の申込に対して安全に定員を更新できることまで保証されません。処理の条件や実装の制御を追加で確かめる必要があります。

<span id="ip-process-modeling-teaching-6"></span>

## 標準例：条件分岐と待ちを、作業順序から確認する

受付処理の後に、空席がある場合は受付確定と通知へ進み、ない場合は待機名簿へ登録する業務です。BPMNの簡略図では、空席の有無を分岐条件へ書き、それぞれの作業へ進む線を分けます。空席がないときに受付確定と待機登録の両方を無条件に行う図なら、排他的な業務条件と食い違っています。

窓口が入力し、その後に会計が同じ内容を入力し直している場合、待ちと重複が発生する可能性があります。改善案として記録の共有を検討できますが、必要な確認や承認まで省いてよいかは別に調べます。速くすることだけを目的に、誤りを発見する役割まで削除しないようにします。

<section class="ip-visual-lab" data-ip-lab id="ip-process-modeling-visual-lab" aria-labelledby="ip-process-modeling-visual-lab-title"><h3 id="ip-process-modeling-visual-lab-title">条件を変えて、変わる箇所と理由を確かめる</h3><p>表示された記録・図を読み、先に結論を考えてから別の条件を選んでください。数値だけでなく、どの前提が変わるかを確かめます。</p><fieldset data-ip-lab-controls hidden><legend>条件を選ぶ</legend><label><input type="radio" name="ip-process-modeling-lab-case" data-ip-lab-choice value="0" checked> データの行き先を知る</label><label><input type="radio" name="ip-process-modeling-lab-case" data-ip-lab-choice value="1"> 作業の順序を知る</label><label><input type="radio" name="ip-process-modeling-lab-case" data-ip-lab-choice value="2"> 保存する関係を知る</label></fieldset><div data-ip-lab-state="0" data-ip-lab-label="データの行き先を知る" data-ip-lab-summary="入力、参照、保存、出力を知る問いなのでDFDへ着目します。作業の待ち時間や一対多の関係は、この図だけでは分かりません。"><h4>データの行き先を知る</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="申込情報を処理し二つの台帳と照合するDFD" viewBox="0 0 480 260" width="480" height="260" style="max-width:100%;height:auto;color:var(--ink)"><rect x="10" y="70" width="100" height="90" rx="3" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="60" y="120" font-size="26" text-anchor="middle" fill="currentColor">申込者</text><ellipse cx="250" cy="115" rx="75" ry="55" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="250" y="110" font-size="26" text-anchor="middle" fill="currentColor">受付内容</text><text x="250" y="142" font-size="26" text-anchor="middle" fill="currentColor">を確認</text><line x1="115" y1="100" x2="170" y2="100" stroke="var(--teal)" stroke-width="3"/><text x="145" y="70" font-size="26" text-anchor="middle" fill="currentColor">申込</text><line x1="170" y1="150" x2="110" y2="150" stroke="var(--teal)" stroke-width="3"/><text x="135" y="190" font-size="26" text-anchor="middle" fill="currentColor">結果</text><polygon points="170,100 160,94 160,106" fill="var(--teal)"/><polygon points="110,150 120,144 120,156" fill="var(--teal)"/><line x1="350" y1="45" x2="470" y2="45" stroke="currentColor" stroke-width="2"/><line x1="350" y1="90" x2="470" y2="90" stroke="currentColor" stroke-width="2"/><text x="410" y="75" font-size="26" text-anchor="middle" fill="currentColor">講座台帳</text><line x1="345" y1="70" x2="320" y2="90" stroke="var(--teal)" stroke-width="3"/><line x1="350" y1="170" x2="470" y2="170" stroke="currentColor" stroke-width="2"/><line x1="350" y1="215" x2="470" y2="215" stroke="currentColor" stroke-width="2"/><text x="410" y="200" font-size="26" text-anchor="middle" fill="currentColor">受付台帳</text><line x1="320" y1="145" x2="350" y2="185" stroke="var(--teal)" stroke-width="3"/><polygon points="320,90 325,79 333,90" fill="var(--teal)"/><polygon points="350,185 339,181 348,173" fill="var(--teal)"/></svg><p>入力、参照、保存、出力を知る問いなのでDFDへ着目します。作業の待ち時間や一対多の関係は、この図だけでは分かりません。</p></div><div data-ip-lab-state="1" data-ip-lab-label="作業の順序を知る" data-ip-lab-summary="丸は開始、角を丸めた箱は活動、×のあるひし形は排他分岐です。空席の有無で一方の経路へ進み、無条件に両方を同時実行する意味ではありません。" hidden><h4>作業の順序を知る</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="開始、受付の活動、排他ゲートウェイを経て空席ありなら受付確定、なしなら待機登録へ分岐するBPMN簡略図" viewBox="0 0 480 330" width="480" height="330" style="max-width:100%;height:auto;color:var(--ink)"><circle cx="28" cy="180" r="15" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="70" y="150" width="110" height="60" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="125" y="188" font-size="26" text-anchor="middle" fill="currentColor">受付</text><polygon points="230,155 255,180 230,205 205,180" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="230" y="189" font-size="26" text-anchor="middle" fill="currentColor">×</text><rect x="325" y="65" width="140" height="65" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><text x="395" y="106" font-size="26" text-anchor="middle" fill="currentColor">受付確定</text><rect x="325" y="230" width="140" height="65" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="395" y="271" font-size="26" text-anchor="middle" fill="currentColor">待機登録</text><line x1="43" y1="180" x2="70" y2="180" stroke="var(--teal)" stroke-width="3"/><line x1="180" y1="180" x2="205" y2="180" stroke="var(--teal)" stroke-width="3"/><path d="M255 180 H285 V98 H325 M230 205 V263 H325" fill="none" stroke="var(--teal)" stroke-width="3"/><polygon points="325,98 314,92 314,104" fill="var(--teal)"/><polygon points="325,263 314,257 314,269" fill="var(--teal)"/><text x="285" y="53" font-size="26" text-anchor="middle" fill="currentColor">空席あり</text><text x="270" y="222" font-size="26" text-anchor="middle" fill="currentColor">なし</text><text x="230" y="135" font-size="26" text-anchor="middle" fill="currentColor">空席の有無</text></svg><p>丸は開始、角を丸めた箱は活動、×のあるひし形は排他分岐です。空席の有無で一方の経路へ進み、無条件に両方を同時実行する意味ではありません。</p></div><div data-ip-lab-state="2" data-ip-lab-label="保存する関係を知る" data-ip-lab-summary="この図では長方形が実体、1とNが一対多の関係を表します。一人の申込者へ複数の申込が対応する関係です。作業順序や申込の時刻を表す線ではありません。" hidden><h4>保存する関係を知る</h4><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="申込者と申込の実体を一対多で関連付けるE-R簡略図" viewBox="0 0 480 290" width="480" height="290" style="max-width:100%;height:auto;color:var(--ink)"><rect x="15" y="80" width="155" height="120" rx="3" fill="var(--mint)" stroke="currentColor" stroke-width="2"/><text x="92" y="115" font-size="26" text-anchor="middle" fill="currentColor">申込者</text><line x1="15" y1="135" x2="170" y2="135" stroke="currentColor" stroke-width="2"/><text x="92" y="170" font-size="26" text-anchor="middle" fill="currentColor">申込者番号</text><rect x="310" y="80" width="155" height="120" rx="3" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><text x="388" y="115" font-size="26" text-anchor="middle" fill="currentColor">申込</text><line x1="310" y1="135" x2="465" y2="135" stroke="currentColor" stroke-width="2"/><text x="388" y="170" font-size="26" text-anchor="middle" fill="currentColor">申込番号</text><line x1="170" y1="140" x2="310" y2="140" stroke="currentColor" stroke-width="2"/><text x="190" y="123" font-size="26" text-anchor="middle" fill="currentColor">1</text><text x="290" y="123" font-size="26" text-anchor="middle" fill="currentColor">N</text><text x="240" y="250" font-size="26" text-anchor="middle" fill="currentColor">一人に複数の申込が対応</text></svg><p>この図では長方形が実体、1とNが一対多の関係を表します。一人の申込者へ複数の申込が対応する関係です。作業順序や申込の時刻を表す線ではありません。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>データの行き先を知る</dt><dd>入力、参照、保存、出力を知る問いなのでDFDへ着目します。作業の待ち時間や一対多の関係は、この図だけでは分かりません。</dd><dt>作業の順序を知る</dt><dd>丸は開始、角を丸めた箱は活動、×のあるひし形は排他分岐です。空席の有無で一方の経路へ進み、無条件に両方を同時実行する意味ではありません。</dd><dt>保存する関係を知る</dt><dd>この図では長方形が実体、1とNが一対多の関係を表します。一人の申込者へ複数の申込が対応する関係です。作業順序や申込の時刻を表す線ではありません。</dd></dl></details><p class="ip-lab-note">図の操作は、このページで理解を確かめる練習です。章末のテストとは別で、操作自体は得点に加算しません。</p></section>

<span id="ip-process-modeling-teaching-7"></span>

## 条件変更例：一つの図だけで、別の問いへ答えない

担当者が「申込者一人が三つの講座へ申し込めるようにしたい」と提案しました。どこで申込を確認するかというDFDだけでは、申込者と申込記録の関連を十分に設計できません。一人につき一行なのか、一申込につき一行なのかをE-R図やデータ項目の資料で明らかにします。

また、受付結果の通知を承認後にするなら、処理順序や条件を業務フローへ反映します。保存する関係の変更と、業務を進める順序の変更が同時に必要になる例です。図を使い分けることで、同じ変更の影響を別の視点から確認できます。

<span id="ip-process-modeling-teaching-8"></span>

## 現状を描いた後に、何が変わる改善かを説明する

現状モデルは今の仕事を示し、目標モデルは改善後の仕事を示します。二つを比べるときは、削除した作業、共有するデータ、変わる担当、必要な確認を明示します。「システム化する」という言葉だけでは、何の無駄を減らし、どのリスクを残すかが分かりません。

業務の根本的な再設計を考えるBPRと、継続的に業務プロセスを管理・改善するBPMも区別します。RPAは一定の操作を自動化する手段ですが、誤った業務ルールをそのまま自動化すると、誤りを速く繰り返すことになります。図で現状を確認し、必要な仕事と不要な重複を区別してから、実現手段を選びます。

<span id="ip-process-modeling-independent"></span>

## 新しい資料で、自分で判断する

### 練習1

顧客が注文内容を送り、受注処理が商品表を参照して注文表へ保存し、確認メールを返します。入力、参照、保存、出力を挙げ、それらを読むのに適したモデルを選んでください。

<details><summary>解答と考え方を読む</summary><p>入力は注文内容、参照は商品表、保存は注文表、出力は確認情報です。データがどこを通るかを知りたいのでDFDが適します。メールを送るまでの承認順序を知るには業務フロー等を併せて使います。</p></details>

### 練習2

「承認前に発送してはいけない」と「一つの注文に複数の明細がある」は、同じ種類の関係でしょうか。それぞれに適した図は何ですか。

<details><summary>解答と考え方を読む</summary><p>前者は作業の順序・条件なのでBPMN等の業務フローが適します。後者はデータの実体間の関係なのでE-R図が適します。どちらか一つの図へ押し込めず、知りたい問いを明確にします。</p></details>

## 学び直すときの確認

手順・データ移動・データ関係という異なる問いを図で読み、現状の問題を特定することを、条件と途中の判断を添えて説明できるか確かめてください。答えが違った場合は、式や用語だけでなく、対象・時点・単位・目的のどれを読み違えたかを元の例題へ戻って調べます。

## 公式資料

[IPA ITパスポート試験シラバスVer.6.5](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf)の番号19を参照しました（2026年11月28日確認）。本文・数値・問題・図は独自教材です。現行の適用範囲と、2027年度の改定案は区別しています。
