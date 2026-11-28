---
{
  "stableId": "ip-hardware",
  "qualification": "it-passport",
  "title": "ハードウェアと用途に合う選択",
  "description": "機器の用途と制約を説明する。接続・保守・環境への配慮を考える。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 57,
  "minutes": 63,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 18,
  "syllabus": [
    49
  ],
  "objectives": [
    "機器の用途と制約を説明する",
    "接続・保守・環境への配慮を考える"
  ],
  "prerequisite": "コンピュータの入出力と記憶装置の役割を学習済みだと進めやすくなります。用途に関わる語は本文で説明します。",
  "keywords": [
    "OCR",
    "RFID",
    "ウェアラブル端末",
    "グリーンIT"
  ],
  "glossary": [
    {
      "term": "OCR",
      "definition": "画像中の文字を認識して文字データへ変換する技術。"
    },
    {
      "term": "RFID",
      "definition": "電波を用いてタグなどの識別情報を読み取る技術。"
    },
    {
      "term": "ウェアラブル端末",
      "definition": "身体に装着して利用する情報機器。"
    },
    {
      "term": "グリーンIT",
      "definition": "IT自体やITの活用を通じて環境負荷を低減する取組。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "ocr",
      "term": "OCR"
    },
    {
      "id": "rfid",
      "term": "RFID"
    },
    {
      "id": "wearable-device",
      "term": "ウェアラブル端末"
    },
    {
      "id": "green-it",
      "term": "グリーンIT"
    },
    {
      "id": "real-time",
      "term": "リアルタイム性",
      "definition": "決められた時間までに処理を終える性質です。例えば機器の異常を検知したとき、間に合う時間内に停止信号を出す必要があります。"
    }
  ]
}
---

## 用途によって構成が変わる

ハードウェアは、コンピュータの装置や、その周りで情報を入出力する物理的な機器です。用途に合うものを選ぶには、使う場所、取り込む情報、出力する結果、必要な時間を先に決めます。温度を測る装置と、案内を表示する装置では情報の向きが違います。

サーバでは継続稼働、携帯端末では電池や重量が重要です。身に着ける<a class="lesson-term" data-lesson-term href="#lesson-term-wearable-device">ウェアラブル端末</a>では装着したままの操作も条件になります。組込み機器では、決められた期限までに結果を出す<a class="lesson-term" data-lesson-term href="#lesson-term-real-time">リアルタイム性</a>が必要な場合があり、平均的に速いだけでは毎回の期限を守れるとは限りません。

機器の処理性能に加え、置く場所の温度、ほこり、振動なども条件です。工場の組込み機器では、事務室のパソコンと同じ使用環境を前提にせず、耐熱性や動作保証の範囲を確認します。

## 入出力装置を比較する

ディスプレイは画素数、寸法、表示の読みやすさ等を確認します。プリンタは印刷方式、速度、消耗品、両面印刷などを比較します。スキャナや<a class="lesson-term" data-lesson-term href="#lesson-term-ocr">OCR</a>は文書の取込みと文字認識を支援しますが、読み誤りの確認は必要です。タッチパネル、バーコードリーダ、<a class="lesson-term" data-lesson-term href="#lesson-term-rfid">RFID</a>などは現場の操作や読取り距離に応じて選びます。RFIDは電波による識別に用います。

## 導入後の運用も考える

接続規格、OSやドライバの対応、保守期間、部品交換、電力、騒音、設置場所を確認します。カタログの最大値は実環境の保証値とは限りません。共有機器の権限設定、画面の覗き見、盗難対策、利用終了時のデータ消去も必要です。省電力設定や適切な廃棄は<a class="lesson-term" data-lesson-term href="#lesson-term-green-it">グリーンIT</a>の一部です。

## 例：倉庫で使う端末

高性能な据置パソコンより、防塵性、電池の持続時間、手袋での操作、バーコード読取り、無線の届く範囲が重要な場合があります。故障時の予備機や修理期間まで考えると、購入価格だけでは判断できません。


<span id="ip-hardware-upgrade-teaching"></span>

## 欲しい結果から、入力装置と確認作業を決める

入力装置は、現実の情報をコンピュータが扱えるデータへ変える入口です。同じ紙を扱う場合でも、紙の姿を残すこと、文字の内容を取り出すこと、決まった位置の印を集計することは別の仕事になります。装置名から先に選ぶと、画像は保存できても検索できない、といった目的とのずれが起こります。

基本例では、契約書を画像として保存します。ページ全体をスキャナで取り込み、欠けや傾きを確認すれば、見た目を残す目的には合います。次に契約番号から文書を探す仕事を加えるなら、OCRで文字へ変換する工程と、誤認識の点検が必要です。例えば英字Oと数字0の取り違えは、画像のきれいさだけでは発見できません。

別の例は、四つの選択欄を塗るアンケートです。ここでは記号の形そのものより、どの位置に印があるかが集計対象になります。OMRで位置を読み、二重回答や未回答を別に扱います。目的をこのように分けると、高価な装置を選ぶことと必要な情報を正確に得ることを混同せずに済みます。

倉庫端末の選定では、移動中に手袋を着けて読む、通信が途切れる場所がある、といった制約も判断材料です。現場で試す項目を仕様の数値と対応させ、未確認の条件は未確認のまま残します。

<figure id="ip-hardware-device-anatomy" data-ip-visual-type="illustration"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="端末の外観と、入力・読取り・運搬の作業を対応させます。防塵・防水や電池の条件は製品仕様で別に確認します。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="24" y="40" width="90" height="57" rx="4" fill="var(--blue)" stroke="currentColor"/><rect x="31" y="46" width="76" height="41" rx="4" fill="var(--paper)" stroke="currentColor"/><path d="M16 101h106l-9 9H25z" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><rect x="182" y="35" width="92" height="136" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="192" y="48" width="72" height="45" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="194" y="110" width="15" height="12" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="194" y="128" width="15" height="12" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="215" y="110" width="15" height="12" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="215" y="128" width="15" height="12" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="236" y="110" width="15" height="12" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="236" y="128" width="15" height="12" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="69" y="151" font-size="18" text-anchor="middle" fill="currentColor">事務用PC</text><text x="230" y="204" font-size="18" text-anchor="middle" fill="currentColor">倉庫用端末</text><path d="M282 82l28 15-28 15" fill="var(--blue)" stroke="currentColor" stroke-width="2"/><text x="180" y="239" font-size="18" text-anchor="middle" fill="currentColor">作業と環境に合う形を選ぶ</text></svg><figcaption>端末の外観と、入力・読取り・運搬の作業を対応させます。防塵・防水や電池の条件は製品仕様で別に確認します。</figcaption></figure>

<section class="ip-visual-lab" data-ip-lab id="ip-hardware-visual-lab"><h3>取り出したい情報を変える</h3><p>紙の形は同じでも、何をデータにするかによって選ぶ処理が変わります。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-hardware-case">比べる条件</label><select id="ip-hardware-case" data-ip-lab-choice><option value="0">紙を保存する</option><option value="1">記載番号を検索する</option><option value="2">塗りつぶしを集計する</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="原本の見た目を保存するならスキャナで画像にします。文字列による検索は、画像化しただけでは保証されません。"><figure id="ip-hardware-capture-0" data-ip-visual-type="artifact"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="原本の見た目を保存するならスキャナで画像にします。文字列による検索は、画像化しただけでは保証されません。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="65" y="25" width="205" height="160" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="85" y="58" font-size="21" text-anchor="start" fill="currentColor">申込票</text><text x="85" y="96" font-size="23" text-anchor="start" fill="currentColor">番号  1058</text><rect x="88" y="123" width="23" height="23" rx="4" fill="var(--ink)" stroke="currentColor"/><rect x="131" y="123" width="23" height="23" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="174" y="123" width="23" height="23" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="180" y="219" font-size="23" text-anchor="middle" fill="currentColor">画像</text></svg><figcaption>原本の見た目を保存するならスキャナで画像にします。文字列による検索は、画像化しただけでは保証されません。</figcaption></figure><p>原本の見た目を保存するならスキャナで画像にします。文字列による検索は、画像化しただけでは保証されません。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="画像から文字列を取り出すOCRを組み合わせます。読み誤りがあり得るため、桁数や原本との照合を含めます。" hidden><figure id="ip-hardware-capture-1" data-ip-visual-type="artifact"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="画像から文字列を取り出すOCRを組み合わせます。読み誤りがあり得るため、桁数や原本との照合を含めます。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="65" y="25" width="205" height="160" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="85" y="58" font-size="21" text-anchor="start" fill="currentColor">申込票</text><text x="85" y="96" font-size="23" text-anchor="start" fill="currentColor">番号  1058</text><rect x="88" y="123" width="23" height="23" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="131" y="123" width="23" height="23" rx="4" fill="var(--ink)" stroke="currentColor"/><rect x="174" y="123" width="23" height="23" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="180" y="219" font-size="23" text-anchor="middle" fill="currentColor">文字列 1058</text></svg><figcaption>画像から文字列を取り出すOCRを組み合わせます。読み誤りがあり得るため、桁数や原本との照合を含めます。</figcaption></figure><p>画像から文字列を取り出すOCRを組み合わせます。読み誤りがあり得るため、桁数や原本との照合を含めます。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="所定位置の印を読み取るOMRが目的に合います。自由に書かれた文字を読むOCRとは、取り出す情報が違います。" hidden><figure id="ip-hardware-capture-2" data-ip-visual-type="artifact"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="所定位置の印を読み取るOMRが目的に合います。自由に書かれた文字を読むOCRとは、取り出す情報が違います。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="65" y="25" width="205" height="160" rx="4" fill="var(--paper)" stroke="currentColor"/><text x="85" y="58" font-size="21" text-anchor="start" fill="currentColor">申込票</text><text x="85" y="96" font-size="23" text-anchor="start" fill="currentColor">番号  1058</text><rect x="88" y="123" width="23" height="23" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="131" y="123" width="23" height="23" rx="4" fill="var(--paper)" stroke="currentColor"/><rect x="174" y="123" width="23" height="23" rx="4" fill="var(--ink)" stroke="currentColor"/><text x="180" y="219" font-size="23" text-anchor="middle" fill="currentColor">印の位置 ③</text></svg><figcaption>所定位置の印を読み取るOMRが目的に合います。自由に書かれた文字を読むOCRとは、取り出す情報が違います。</figcaption></figure><p>所定位置の印を読み取るOMRが目的に合います。自由に書かれた文字を読むOCRとは、取り出す情報が違います。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>紙を保存する</dt><dd>原本の見た目を保存するならスキャナで画像にします。文字列による検索は、画像化しただけでは保証されません。</dd><dt>記載番号を検索する</dt><dd>画像から文字列を取り出すOCRを組み合わせます。読み誤りがあり得るため、桁数や原本との照合を含めます。</dd><dt>塗りつぶしを集計する</dt><dd>所定位置の印を読み取るOMRが目的に合います。自由に書かれた文字を読むOCRとは、取り出す情報が違います。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<figure id="ip-hardware-requirement-record" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-labelledby="ip-hardware-requirement-record-caption"><table><caption id="ip-hardware-requirement-record-caption">機器を選ぶための作業条件</caption><thead><tr><th scope="col">作業</th><th scope="col">必要な機能</th><th scope="col">確認する記録</th></tr></thead><tbody><tr><td>伝票を保管</td><td>画像として取り込む</td><td>スキャナの読取り結果</td></tr><tr><td>伝票の番号を検索</td><td>文字列として取り込む</td><td>OCR結果と原本の照合</td></tr><tr><td>倉庫を歩いて棚卸し</td><td>移動中の読取り</td><td>電池・手袋・通信の試験</td></tr></tbody></table></div><figcaption>同じ伝票でも、画像を残す目的と文字として検索する目的では必要な処理が違います。</figcaption></figure>


## まとめ

処理能力だけでなく、利用者、環境、入出力、保守、廃棄まで含めて選びます。

## 入出力機器を、欲しいデータから選ぶ

紙の申込書を保存したいならスキャナで画像化できます。氏名や番号を検索できる文字として取り込みたいならOCRを追加し、読み違いを確認します。OMRは所定の位置の塗りつぶしを読み取る仕組みです。文字そのものを認識する目的と、決められた欄に印があるかを調べる目的は違います。

商品を棚卸しするとき、バーコードは印刷された記号を光学的に読みます。RFIDは電波を使うタグで、方式や環境によって見通しなしに読める場合があります。読み取れる距離、金属の影響、費用、重複読取りを比較します。新しい技術だから常に優れていると考えず、どんな対象を何件扱うかを見ます。

画面やプリンタでは解像度と出力寸法の関係を考えます。例えば横1,200画素の画像を300 dpi相当で印刷するなら横4インチです。画素数は画像の大きさ、dpiは単位長さにいくつ配置するかを表すため、同じ画像でも印刷条件で寸法が変わります。

<details><summary>紙の画像を保存すれば、文字列で検索できる？</summary><p>画像だけでは文字データとは限りません。OCRで読み取り、誤認識も確認します。</p></details>

## 機器の形状、信号、役割を順に確認する

ノートPCから会議室の画面へ資料を出したいとします。画面の信号を受ける端子がHDMIで、PC側の形状がUSB Type-Cでも、単に形を合わせるケーブルでは足りない場合があります。PC側がその端子から映像を出せるか、変換器が必要な信号を扱えるか、画面側で入力先が選ばれているかを順に確認します。同じ外観のType-Cでも、全端子が同じ転送速度や映像出力に対応するとは限りません。仕様書を読むときは「端子形状」「信号や規格」「用途や給電」の欄を混同しないようにします。

<figure id="ip-hardware-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="映らない：画面とPCを切り分ける、画面：入力端子と入力選択を確認、PC：端子から映像出力できるか確認、ケーブル：伝える信号と変換を確認"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">映らない：画面とPCを切り分ける</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">画面：入力端子と入力選択を確認</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">PC：端子から映像出力できるか確認</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">ケーブル：伝える信号と変換を確認</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>接続先の形が一致しても、必要な信号が通るかを別に確認します。</figcaption></figure>

## 作業用PCに接続された機器を見分ける

<figure id="ip-hardware-figure-2"><img src="../../../images/it-passport/workstation-connections.webp" width="960" height="640" decoding="async" alt="作業用パソコンにキーボードと外付けSSDがUSBで接続され、別のLANケーブルがスイッチへつながっている図"><figcaption>学習用の生成イラスト。キーボードと外付けSSDの線はUSB端子へ、ロック用の爪があるコネクタの線はLAN端子からスイッチへつながっています。実物のケーブルの色は製品ごとに異なります。</figcaption></figure>

図でUSBの線をたどると、一方はキー操作を入力する機器、もう一方はデータを保存する機器に着きます。端子の規格が共通でも、接続先の役割は同じとは限りません。LAN端子の先は別の機器と通信するためのスイッチです。差し込み口の形、線の行き先、やり取りする情報を順に見ると、機器を分類できます。

<span id="ip-hardware-source-reasoning"></span>

## 測定、判断、動作をつなぎ、現場で必要な装置を選ぶ

温度を調整する機器では、物理量を数値へ変える部分、数値から動作を決める部分、実際に風を送る部分を分けます。測る装置がセンサー、モーターなどで状態を変える装置がアクチュエータです。設定値は測定値と比べる基準になります。

| 時点 | センサーの測定 | 制御条件 | ファンへの指示 |
| --- | ---: | --- | --- |
| 10:00 | 28℃ | 30℃以上なら動作 | 停止 |
| 10:01 | 30℃ | 同じ条件 | 動作 |
| 10:02 | 29℃ | 同じ条件 | 停止 |

30℃ちょうどを含むため、10:01に動きます。画面へ温度を表示することと、ファンへ指示することは、情報を受け取る相手が違います。

通信が切れても調整し続ける必要があるなら、必要な測定と判断を現場へ残します。遠方のサーバにしか判断の仕組みがなければ、サーバが正常でも回線停止中に制御できません。処理を置く場所は通信も含む使用条件から選びます。

**境界を読み替える。** 「30℃を超えたとき」に変えた場合、三時点でいつ動きますか。さらに31℃を測る時点を加えるとどうなりますか。

<details><summary>解答と境界を読む</summary>
<p>三時点とも30℃を超えないので動きません。31℃で初めて動きます。設定値と合わせて、以上か超えるかという比較条件も記録します。</p>
</details>

## どの向きに情報が動くかを見る

キーボードやバーコードリーダは利用者や品物から端末へ情報を入れる機器、ディスプレイやプリンタは端末から利用者へ結果を出す機器です。タッチパネルは画面を出力し、指の位置を入力します。SSDは必要なファイルを読み出し、変更を記録するので補助記憶です。製品名を覚えるより「どの情報を誰から誰へ渡すか」を書くと、複数の役割を持つ機器も判断できます。

<span id="textbook-hardware"></span>

## 機器をデータの行き先と現場の条件で選ぶ

受付の業務には、紙の番号を読み取る、番号札を印刷する、記録を外部に保存するという三つの仕事があります。装置の名前を覚えるだけでなく、情報がどの向きに動き、何が出力されるかを確認します。

<figure id="ip-hardware-figure-3"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="紙→データ、画像・文字・識別番号を区別。画面→紙、文字・用紙・速度を比べる。本体→媒体、容量と保存期間を比べる。接続、形・信号・仕様を別々に確認"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">紙→データ</text><text x="126" y="29" fill="currentColor" font-size="14">画像・文字・識別番号を区別</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">画面→紙</text><text x="126" y="83" fill="currentColor" font-size="14">文字・用紙・速度を比べる</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">本体→媒体</text><text x="126" y="137" fill="currentColor" font-size="14">容量と保存期間を比べる</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">接続</text><text x="126" y="191" fill="currentColor" font-size="14">形・信号・仕様を別々に確認</text></svg><figcaption>目的のデータを得られるかを先に確かめると、似た見た目の装置を区別できます。</figcaption></figure>

<span id="hardware-textbook-skill-1"></span>

### 紙から何を読みたいかで装置を選ぶ

スキャナは紙の見た目を画像として取り込みます。印刷された文字を検索可能なデータにしたい場合はOCRを使い、似た文字の誤認識を確認します。バーコードリーダーは符号化された識別番号を読みます。バーコードが付いた商品を照合する仕事なら、紙面全体を文字として認識するより、識別コードを読む方が直接的です。ICタグを使う場合は、タグの種類や読取距離、現場の材質なども確認します。

<span id="hardware-textbook-skill-2"></span>

### 端末の表示と出力の条件を確認する

タッチ画面は画像を表示する出力部と、触れた位置を読み取る入力部を兼ねます。複写用紙に圧力で記録する必要があれば、印字方法を検討します。プリンタのdpiは1インチ当たりの点数であり、毎分の印刷枚数ではありません。文字の細かさを知りたい場合と、大量出力にかかる時間を知りたい場合で見る項目が変わります。

<span id="hardware-textbook-skill-3"></span>

### 同じ形の端子でも機能を確かめる

PCと外付け装置をつなぐときは、形状、信号、速度、必要電力を別々に確認します。例えばUSB Type-Cの形が同じでも、映像出力や高速転送を両側が支えるとは限りません。映像が出ないときは、PC側が映像出力に対応しているか、ケーブルが必要な信号を通すか、画面の入力選択が合うかの順で点検します。外見の一致だけでは判定できません。

<span id="hardware-textbook-skill-4"></span>

### 保存の容量と耐障害性を区別する

一日200件を1件2 MBで90日保管するなら、200×2×90＝36,000 MB、10進換算で36 GBが元データの目安です。バックアップや将来の増加分を加えます。単一装置を大容量にしても装置が壊れたときにすべて失う危険は残ります。復元が必要なら別の媒体にも保存し、実際に復元できるかを確認します。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　伝票の画像は保持しつつ、伝票番号で検索したい。読取結果をどう用意しますか。

スキャナで画像を保存し、番号の文字列をOCRで得ます。読み誤りを確認し、元画像と番号を同じ記録に結び付けます。画像を置くだけでは番号で検索できません。

</details>

**復習の目安**　入力・出力・保存の目的を説明し、装置の仕様と接続条件を使って選択できます。

<section class="guided-lesson" id="guided-ip-hardware" aria-labelledby="ip-hardware-guided-title">
<h3 id="ip-hardware-guided-title">途中で確認　測る役割と動かす役割</h3>
<p id="ip-hardware-guided-prompt">倉庫が暑くなると自動で換気する機器があります。温度が設定値を超えた場合の信号の流れはどれですか。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="値を受け取る部分、判断する部分、物を動かす部分の順に並べます。" aria-labelledby="ip-hardware-guided-title" aria-describedby="ip-hardware-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-hardware-guided-answer" value="choice-2"> ファンが動き始めてから、設定値を入力として測る</label>
<label><input type="radio" name="ip-hardware-guided-answer" value="correct"> 温度を測り、制御装置が設定値と比べ、ファンを動かす</label>
<label><input type="radio" name="ip-hardware-guided-answer" value="choice-1"> ファンが温度を測り、温度センサーが風量を変える</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>温度センサーが入力値を渡し、制御装置が設定値との関係を判断し、駆動するファンが出力を変えます。設定値は比較の基準で、センサーが測った倉庫の温度とは別です。</p>
</details>
</section>
