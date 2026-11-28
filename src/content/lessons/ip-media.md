---
{
  "stableId": "ip-media",
  "qualification": "it-passport",
  "title": "画像・音声・動画と圧縮",
  "description": "デジタル化と容量を計算する。メディア形式と圧縮の違いを説明する。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 59,
  "minutes": 73,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 20,
  "syllabus": [
    52,
    53
  ],
  "objectives": [
    "デジタル化と容量を計算する",
    "メディア形式と圧縮の違いを説明する"
  ],
  "prerequisite": "ビット・バイトと四則計算を確認してから進みます。単位は本文でも対応させます。",
  "keywords": [
    "標本化",
    "量子化",
    "可逆圧縮",
    "AR"
  ],
  "glossary": [
    {
      "term": "標本化",
      "definition": "連続した信号を一定間隔などで取り出すこと。"
    },
    {
      "term": "量子化",
      "definition": "信号の値を有限個の段階に割り当てること。"
    },
    {
      "term": "可逆圧縮",
      "definition": "伸長により元のデータを完全に復元できる圧縮。"
    },
    {
      "term": "AR",
      "definition": "現実の景色などにデジタル情報を重ねて提示する拡張現実。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "sampling",
      "term": "標本化"
    },
    {
      "id": "quantization",
      "term": "量子化"
    },
    {
      "id": "lossless-compression",
      "term": "可逆圧縮"
    },
    {
      "id": "ar",
      "term": "AR"
    },
    {
      "id": "raster-image",
      "term": "ラスター画像",
      "definition": "画素を格子状に並べ、それぞれの色などで画像を表す方式です。拡大すると個々の画素が目立つことがあります。"
    },
    {
      "id": "vector-image",
      "term": "ベクター画像",
      "definition": "線や図形を座標や数式などで表す方式です。表示時に形を描き直すため、拡大しても輪郭を保ちやすくなります。"
    }
  ]
}
---

## 連続する情報を数値にする

音声は、時間とともに連続して大きさが変わる信号です。変化をすべて保存する代わりに、一定の時刻ごとに値を取り出して記録します。これが<a class="lesson-term" data-lesson-term href="#lesson-term-sampling">標本化</a>です。1秒に何回取り出すかを標本化周波数としてHzで表します。

取り出した値を保存できる段階へ区切る作業が<a class="lesson-term" data-lesson-term href="#lesson-term-quantization">量子化</a>です。ビット数を増やせば細かな段階を区別できますが、情報量も増えます。最後にビット列へ対応させるのが符号化です。容量は、一回分のビット数、測定回数、チャンネル数を分けて掛けます。

## 例：音声と画像の容量

8,000Hz、16ビット、モノラル10秒なら8,000×16×1×10＝1,280,000ビット、8で割って160,000バイトです。横100×縦100画素、1画素24ビットの画像は100×100×24÷8＝30,000バイトです。ここではヘッダ、余白、圧縮を無視しています。動画はフレームレートと時間、各フレーム等の情報で容量が変わります。

## 形式を使い分ける

<a class="lesson-term" data-lesson-term href="#lesson-term-raster-image">ラスター画像</a>は画素の集まり、<a class="lesson-term" data-lesson-term href="#lesson-term-vector-image">ベクター画像</a>は線や図形の情報で表します。JPEGは写真など、PNGは<a class="lesson-term" data-lesson-term href="#lesson-term-lossless-compression">可逆圧縮</a>や透過を扱う用途に適します。SVGはベクター形式の一例です。音声にはWAV、MP3等、動画にはMP4などの容器形式とH.264等の符号化方式があります。拡張子だけで内部の方式を一意に判断できない場合があります。

## 圧縮と応用

可逆圧縮は元へ完全に戻せ、非可逆圧縮は情報の一部を省くため完全には戻せません。ZIPは可逆圧縮の例です。ランレングス法は同じ値の連続をまとめます。CGは画像生成、VRは仮想空間の体験、<a class="lesson-term" data-lesson-term href="#lesson-term-ar">AR</a>は現実に情報を重ねる表現、MRは現実と仮想の関係を扱います。用途に応じて画質、遅延、容量、権利を検討します。


<span id="ip-media-upgrade-teaching"></span>

## 何を細かくするのかを、時刻と値に分ける

音声を数値にするときは、時間方向に測る間隔と、測った値を何段階で区別するかを別々に決めます。一定の間隔で値を測るのがサンプリングです。測定値を限られた段階へ丸めるのが量子化で、その後に各段階へビット列を割り当てます。どちらも「細かさ」に関係しますが、変える対象が異なります。

基本例として、1秒に8,000回測り、1回の値に8ビットを使うモノラル音声を考えます。ヘッダなどを除く非圧縮のデータ量は、8,000×8＝64,000ビット/秒です。1バイトは8ビットなので、8,000バイト/秒になります。ビットとバイトを同じ単位として扱うと8倍の違いが出ます。

代表例では、44,100回/秒、16ビット、ステレオの2チャネル、10秒を保存します。測定回数に各値のビット数、チャネル数、時間を掛け、44,100×16×2×10＝14,112,000ビット。8で割ると1,764,000バイトです。この計算は非圧縮で付加情報を除くという仮定に立ち、実際の圧縮ファイル容量をそのまま予測するものではありません。

条件を変えてチャネルを一つにすれば、同じ測定回数・ビット数・時間ではデータ量も半分になります。一方、圧縮形式だけを変えたときは、同じ品質や同じ圧縮率になると限りません。可逆圧縮は元のデータへ完全に戻せる方式、非可逆圧縮は一部の情報を省いて小さくする方式です。文書中の正確な文字や医用記録など、戻した値を完全に一致させる必要のある用途では、この違いが選択条件になります。

<figure id="ip-media-quantization" data-ip-visual-type="graph"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="同じ時刻の測定値を、異なる段階数へ丸めた模式図。サンプリングの間隔は変えていません。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M28 26v145h305" fill="none" stroke="currentColor" stroke-width="2"/><text x="17" y="35" font-size="16" text-anchor="start" fill="currentColor">7</text><text x="16" y="179" font-size="16" text-anchor="start" fill="currentColor">0</text><path d="M43 171V152.42857142857144" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="43" cy="152.42857142857144" r="5" fill="var(--teal)"/><path d="M82 171V115.28571428571429" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="82" cy="115.28571428571429" r="5" fill="var(--teal)"/><path d="M121 171V41.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="121" cy="41.0" r="5" fill="var(--teal)"/><path d="M160 171V59.571428571428584" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="160" cy="59.571428571428584" r="5" fill="var(--teal)"/><path d="M199 171V133.85714285714286" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="199" cy="133.85714285714286" r="5" fill="var(--teal)"/><path d="M238 171V152.42857142857144" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="238" cy="152.42857142857144" r="5" fill="var(--teal)"/><path d="M277 171V78.14285714285714" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="277" cy="78.14285714285714" r="5" fill="var(--teal)"/><path d="M316 171V41.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="316" cy="41.0" r="5" fill="var(--teal)"/><path d="M43 152.42857142857144L82 115.28571428571429L121 41.0L160 59.571428571428584L199 133.85714285714286L238 152.42857142857144L277 78.14285714285714L316 41.0" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="217" font-size="21" text-anchor="middle" fill="currentColor">8段階で値を表す</text></svg><figcaption>同じ時刻の測定値を、異なる段階数へ丸めた模式図。サンプリングの間隔は変えていません。</figcaption></figure>

<section class="ip-visual-lab" data-ip-lab id="ip-media-visual-lab"><h3>測る時刻は変えず、値の段階数を変える</h3><p>点の数と位置ではなく、縦方向の値の刻みがどう変わるかに注目します。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-media-case">条件の段階</label><input id="ip-media-case" type="range" min="0" max="2" step="1" value="0" data-ip-lab-choice></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="2段階は1ビットで区別できます。細かい振幅の差は同じ値へ丸められるため、元の値との差が大きくなる場合があります。"><figure id="ip-media-sample-0" data-ip-visual-type="graph"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="同じ時刻の測定値を、異なる段階数へ丸めた模式図。サンプリングの間隔は変えていません。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M28 26v145h305" fill="none" stroke="currentColor" stroke-width="2"/><text x="17" y="35" font-size="16" text-anchor="start" fill="currentColor">1</text><text x="16" y="179" font-size="16" text-anchor="start" fill="currentColor">0</text><path d="M43 171V171.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="43" cy="171.0" r="5" fill="var(--teal)"/><path d="M82 171V171.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="82" cy="171.0" r="5" fill="var(--teal)"/><path d="M121 171V41.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="121" cy="41.0" r="5" fill="var(--teal)"/><path d="M160 171V41.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="160" cy="41.0" r="5" fill="var(--teal)"/><path d="M199 171V171.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="199" cy="171.0" r="5" fill="var(--teal)"/><path d="M238 171V171.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="238" cy="171.0" r="5" fill="var(--teal)"/><path d="M277 171V41.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="277" cy="41.0" r="5" fill="var(--teal)"/><path d="M316 171V41.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="316" cy="41.0" r="5" fill="var(--teal)"/><path d="M43 171.0L82 171.0L121 41.0L160 41.0L199 171.0L238 171.0L277 41.0L316 41.0" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="217" font-size="21" text-anchor="middle" fill="currentColor">2段階で値を表す</text></svg><figcaption>同じ時刻の測定値を、異なる段階数へ丸めた模式図。サンプリングの間隔は変えていません。</figcaption></figure><p>2段階は1ビットで区別できます。細かい振幅の差は同じ値へ丸められるため、元の値との差が大きくなる場合があります。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="4段階は2ビットです。測る時刻は同じまま、値を区別する細かさが増えています。" hidden><figure id="ip-media-sample-1" data-ip-visual-type="graph"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="同じ時刻の測定値を、異なる段階数へ丸めた模式図。サンプリングの間隔は変えていません。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M28 26v145h305" fill="none" stroke="currentColor" stroke-width="2"/><text x="17" y="35" font-size="16" text-anchor="start" fill="currentColor">3</text><text x="16" y="179" font-size="16" text-anchor="start" fill="currentColor">0</text><path d="M43 171V171.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="43" cy="171.0" r="5" fill="var(--teal)"/><path d="M82 171V127.66666666666667" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="82" cy="127.66666666666667" r="5" fill="var(--teal)"/><path d="M121 171V41.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="121" cy="41.0" r="5" fill="var(--teal)"/><path d="M160 171V41.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="160" cy="41.0" r="5" fill="var(--teal)"/><path d="M199 171V127.66666666666667" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="199" cy="127.66666666666667" r="5" fill="var(--teal)"/><path d="M238 171V171.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="238" cy="171.0" r="5" fill="var(--teal)"/><path d="M277 171V84.33333333333334" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="277" cy="84.33333333333334" r="5" fill="var(--teal)"/><path d="M316 171V41.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="316" cy="41.0" r="5" fill="var(--teal)"/><path d="M43 171.0L82 127.66666666666667L121 41.0L160 41.0L199 127.66666666666667L238 171.0L277 84.33333333333334L316 41.0" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="217" font-size="21" text-anchor="middle" fill="currentColor">4段階で値を表す</text></svg><figcaption>同じ時刻の測定値を、異なる段階数へ丸めた模式図。サンプリングの間隔は変えていません。</figcaption></figure><p>4段階は2ビットです。測る時刻は同じまま、値を区別する細かさが増えています。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="8段階は3ビットです。段階数を増やすと値の刻みは細かくなりますが、各測定値の保存に必要なビット数も増えます。" hidden><figure id="ip-media-sample-2" data-ip-visual-type="graph"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="同じ時刻の測定値を、異なる段階数へ丸めた模式図。サンプリングの間隔は変えていません。" style="max-width:100%;height:auto;color:var(--ink)"><path d="M28 26v145h305" fill="none" stroke="currentColor" stroke-width="2"/><text x="17" y="35" font-size="16" text-anchor="start" fill="currentColor">7</text><text x="16" y="179" font-size="16" text-anchor="start" fill="currentColor">0</text><path d="M43 171V152.42857142857144" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="43" cy="152.42857142857144" r="5" fill="var(--teal)"/><path d="M82 171V115.28571428571429" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="82" cy="115.28571428571429" r="5" fill="var(--teal)"/><path d="M121 171V41.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="121" cy="41.0" r="5" fill="var(--teal)"/><path d="M160 171V59.571428571428584" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="160" cy="59.571428571428584" r="5" fill="var(--teal)"/><path d="M199 171V133.85714285714286" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="199" cy="133.85714285714286" r="5" fill="var(--teal)"/><path d="M238 171V152.42857142857144" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="238" cy="152.42857142857144" r="5" fill="var(--teal)"/><path d="M277 171V78.14285714285714" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="277" cy="78.14285714285714" r="5" fill="var(--teal)"/><path d="M316 171V41.0" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="316" cy="41.0" r="5" fill="var(--teal)"/><path d="M43 152.42857142857144L82 115.28571428571429L121 41.0L160 59.571428571428584L199 133.85714285714286L238 152.42857142857144L277 78.14285714285714L316 41.0" fill="none" stroke="var(--teal)" stroke-width="2"/><text x="180" y="217" font-size="21" text-anchor="middle" fill="currentColor">8段階で値を表す</text></svg><figcaption>同じ時刻の測定値を、異なる段階数へ丸めた模式図。サンプリングの間隔は変えていません。</figcaption></figure><p>8段階は3ビットです。段階数を増やすと値の刻みは細かくなりますが、各測定値の保存に必要なビット数も増えます。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>全ての条件の考え方を読む</summary><dl><dt>2段階</dt><dd>2段階は1ビットで区別できます。細かい振幅の差は同じ値へ丸められるため、元の値との差が大きくなる場合があります。</dd><dt>4段階</dt><dd>4段階は2ビットです。測る時刻は同じまま、値を区別する細かさが増えています。</dd><dt>8段階</dt><dd>8段階は3ビットです。段階数を増やすと値の刻みは細かくなりますが、各測定値の保存に必要なビット数も増えます。</dd></dl></details><p>図の条件変更は練習用です。この操作は学習記録の得点には含みません。</p></section>

<figure id="ip-media-pixel-grid" data-ip-visual-type="spatial"><svg viewBox="0 0 360 250" width="720" height="500" role="img" aria-label="画素数は面積の積で求めます。ここでは40画素の小さな模式図で、色の段階数と画素の個数を分けます。" style="max-width:100%;height:auto;color:var(--ink)"><rect x="67" y="20" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="95" y="20" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="123" y="20" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="151" y="20" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="179" y="20" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="207" y="20" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="235" y="20" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="263" y="20" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="67" y="48" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="95" y="48" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="123" y="48" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="151" y="48" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="179" y="48" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="207" y="48" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="235" y="48" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="263" y="48" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="67" y="76" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="95" y="76" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="123" y="76" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="151" y="76" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="179" y="76" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="207" y="76" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="235" y="76" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="263" y="76" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="67" y="104" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="95" y="104" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="123" y="104" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="151" y="104" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="179" y="104" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="207" y="104" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="235" y="104" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="263" y="104" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="67" y="132" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="95" y="132" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="123" y="132" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="151" y="132" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="179" y="132" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="207" y="132" width="27" height="27" rx="4" fill="var(--teal)" stroke="currentColor"/><rect x="235" y="132" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><rect x="263" y="132" width="27" height="27" rx="4" fill="var(--mint)" stroke="currentColor"/><text x="180" y="204" font-size="21" text-anchor="middle" fill="currentColor">8列 × 5行 ＝ 40画素</text><text x="180" y="237" font-size="17" text-anchor="middle" fill="currentColor">1画素に必要なビット数を掛ける</text></svg><figcaption>画素数は面積の積で求めます。ここでは40画素の小さな模式図で、色の段階数と画素の個数を分けます。</figcaption></figure>


<span id="ip-media-virtual-reality"></span>

## CG・VR・ARを、利用者が何を見るかから区別する

CG（コンピュータグラフィックス）は、図形や物体の形、色、光、視点などの情報を基に画像を作る技術です。建築物の完成予想や、危険な作業のシミュレーションなどへ利用できます。現実の写真をそのまま記録したものとは限らないため、予想図や訓練の結果を実測の証拠と混同しないことが必要です。

VR（仮想現実）は、仮想的に作った空間を体験する表現です。例えば危険な現場を模した訓練で、利用者が仮想の室内を見回して手順を練習します。現実の現場へ入らなくても体験を作れますが、実物の触感や作業条件まで同じとは限りません。何を再現し、何を省いた訓練かを確認します。

AR（拡張現実）は、現実の景色にデジタル情報を重ねる表現です。実際の機器を映す画面に、点検対象の位置や部品名を重ねる例があります。見ている現実の物体を保ちながら、その物体を理解する情報を加えている点が手掛かりです。

MR（複合現実）は、現実とデジタルの世界を融合して扱う考え方です。例えば現実の床や壁の位置を認識し、それに対応させて仮想の物体を置いたり操作したりする体験があります。用語の区切りは提供する技術や説明の文脈で重なる場合もあるため、機器の名前だけから判断せず、現実を認識する仕組みと仮想物との関係を具体的に読みます。

**比較例**　仮想の工場内だけで避難手順を体験するならVR、実際の機械の映像に点検箇所の矢印を重ねるならARが代表的な説明です。実際の室内の床面を認識して仮想の家具を位置付ける例は、現実とデジタルの関係を扱うMRの考え方として捉えられます。いずれも、遅延や表示のずれが仕事にどんな影響を与えるかを別に点検します。

<details><summary>自力で確認　設備の案内を重ねる目的</summary><p>課題：実際の設備を映す画面に部品名と点検順を重ねています。表示の中心は仮想の別世界ですか、それとも現実の設備へ情報を加えることですか。</p><p>解答：後者で、ARの代表的な使い方です。点検位置のずれや古い説明が作業の誤りにつながらないかを確認します。見やすい表示を作れたことだけで、現実の作業が正しく完了した証拠にはなりません。</p></details>

参考：[Microsoft Learn「Mixed Realityとは」](https://learn.microsoft.com/ja-jp/windows/mixed-reality/discover/mixed-reality)（仕組みと表現の関係を確認、2026年11月28日。掲載例の製品を推奨するものではありません）。

## まとめ

容量はビットとバイト、秒と回数をそろえて計算します。圧縮方式は元へ戻す必要があるかを考えて選びましょう。

## 単位と圧縮条件をそろえて容量を計算する

画像が800×600画素、1画素24ビットなら、画素数は480,000、1画素は3バイトなので非圧縮の画素データは1,440,000バイトです。ヘッダや行の埋め草はここでは無視します。縦横を両方2倍にすると画素数は4倍になります。ファイル容量を問われたら、非圧縮か圧縮後かも確認します。

音声を標本化するときは1秒当たりの標本数と、一標本の量子化ビット数、チャンネル数、時間を掛けます。8,000 Hz、8ビット、モノラル、10秒なら80,000バイトです。ステレオで各チャンネルが同条件なら2倍です。ビットとバイトを途中で混ぜず、最後に8で割ると間違いを減らせます。

可逆圧縮では復元時に元データと一致します。文字や保存したい原データで重要です。非可逆圧縮は一部を捨て、視聴に十分な品質で容量を減らす用途に向きます。再編集を繰り返す資料なら、圧縮率だけでなく再圧縮で品質が落ちるかを考えます。

<details><summary>幅と高さが各2倍なら容量も2倍？</summary><p>画素数は幅×高さなので4倍です。1画素当たりの情報量が同じ非圧縮の条件で比較します。</p></details>

<span id="ip-media-source-reasoning"></span>

## 録音時間とチャンネルを、ビットとバイトへ順に直す

音声は各チャンネルについて、一定の間隔で測った値を記録します。毎秒何回測るかが標本化周波数、一回の値を何ビットで保存するかが量子化ビット数です。非圧縮の標本データだけを求める場合、それらにチャンネル数と時間を掛けます。

標本化周波数24,000Hz、量子化16ビット、左右2チャンネル、長さ10秒の録音です。1バイト＝8ビット、1kB＝1,000バイトとし、ヘッダーと圧縮は考慮しません。

| 段階 | 計算 | 単位をそろえた結果 |
| --- | --- | --- |
| 1チャンネル・1秒 | 24,000×16 | 384,000ビット |
| 2チャンネル・10秒 | 384,000×2×10 | 7,680,000ビット |
| バイトへ変換 | 7,680,000÷8 | 960,000バイト |
| kBへ変換 | 960,000÷1,000 | 960kB |

モノラルの1チャンネルにすれば、同じ標本化周波数とビット数でも量は半分です。圧縮後の容量は内容と方式にも左右されるため、非圧縮の式だけでは決まりません。

**条件を変える。** 48,000Hz、1チャンネルとし、ほかを同じにすると容量は何kBでしょうか。

<details><summary>解答と倍率の検算を読む</summary>
<p>48,000×16×1×10÷8÷1,000＝960kBです。測定回数が2倍、チャンネルが半分なので相殺されます。変わった条件を一つずつ掛けて確かめます。</p>
</details>

## データ量を「1回分 × 回数」で求める

非圧縮の音声を、48,000回/秒、1回につき1チャネル16ビット、ステレオ2チャネルで5秒記録します。1秒当たりは48,000×16×2＝1,536,000ビット。5秒で7,680,000ビット、8で割って960,000バイトです。ファイルの付加情報は無視しています。片方のチャネルだけなら同条件で半分です。「48,000回」を両チャネルの合計としてもう一度解釈したり、ビットをバイトと読んだりすると計算がずれます。

<figure id="ip-media-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="1秒で標本を48,000回記録、1回：16ビット × 2チャネル、5秒：7,680,000ビット、8ビット/バイト → 960,000バイト"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">1秒で標本を48,000回記録</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">1回：16ビット × 2チャネル</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">5秒：7,680,000ビット</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">8ビット/バイト → 960,000バイト</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>最初から単位を書くと、チャネル数とビットからバイトへの換算を忘れにくくなります。</figcaption></figure>

## 復元の必要性から形式と圧縮を選ぶ

電子看板に置く地図では、拡大しても線がくっきりすることが大切です。線や形を数値で表すベクタ画像なら拡大時に描き直せます。一方、写真は画素で明暗や色を表すラスター画像が適しています。画像に変換済みの文字を拡大しても元の文字データには戻らないので、案内文は画面上のテキストとして提供すると検索や読み上げにも使えます。

写真を配信する用途では、見た目の変化が許されれば非可逆圧縮で容量を抑えられます。記録値そのものが必要な場合は可逆圧縮を選び、伸長後に元データと一致するか確認します。動画のストリーミングは全体の取得を待たずに再生する方法ですが、途中で必要なデータが届かないと再生が止まります。回線と画質を比較するときは、通信速度と動画が1秒に必要とするデータ量を同じ単位にそろえます。

<span id="textbook-media"></span>

## 画像と音声の量を見積もり、使い道に合う形式を選ぶ

講義を公開するため、静止画の資料と音声を用意します。保管したいのは修正できる原版で、配信するのはスマートフォンで見やすい版です。用途が違えば必要なデータ量と許せる変化も異なります。

<figure id="ip-media-figure-2"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="個数、画素数または標本数。1個の量、色深度・量子化ビット数。付加要素、チャネル数・時間・枚数。単位、8で割りバイトへ換算"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">個数</text><text x="126" y="29" fill="currentColor" font-size="14">画素数または標本数</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">1個の量</text><text x="126" y="83" fill="currentColor" font-size="14">色深度・量子化ビット数</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">付加要素</text><text x="126" y="137" fill="currentColor" font-size="14">チャネル数・時間・枚数</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">単位</text><text x="126" y="191" fill="currentColor" font-size="14">8で割りバイトへ換算</text></svg><figcaption>無圧縮のデータ量は「個数×1個の情報量」を軸に計算できます。</figcaption></figure>

<span id="media-textbook-skill-1"></span>

### 画像の寸法と色の細かさから計算する

800×600画素の画像は48万画素です。RGBの各成分を8ビットなら1画素24ビットなので、48万×24÷8＝1,440,000バイト。RGBの三成分をすでに足して24ビットとしているので、ここからさらに3倍する必要はありません。画面サイズの幅と高さをともに半分にすると、画素数は4分の1になります。圧縮後の大きさは内容や圧縮設定にも左右されます。

<span id="media-textbook-skill-2"></span>

### 時間、回数、チャネル数を順に掛ける

毎秒48,000回、1回16ビット、2チャネルの音声を10秒録ります。48,000×16×2×10＝15,360,000ビット、8で割り1,920,000バイトです。片側の音だけなら2チャネルの係数は1になります。動画の無圧縮量を考えるときは、1フレームの情報量に毎秒の枚数と時間を掛けます。配信用の圧縮済みデータではビットレートが分かれば、毎秒当たりの量×時間で概算できます。

<span id="media-textbook-skill-3"></span>

### 原版を残すか、配信時の小ささを優先するか決める

あとから図の線を拡大・修正するなら、座標と形で表すベクタ形式の原版が扱いやすい場合があります。写真は画素で表すラスター形式が一般的です。元のビット列を復元する必要があるなら可逆圧縮を選びます。写真などで目立ちにくい変化を許せる場合は非可逆圧縮で配信量を抑えられます。圧縮を重ねると変化が積み重なることがあるため、編集には原版を使います。

<span id="media-textbook-skill-4"></span>

### 見られる人と場面を考えて配信する

動画に字幕と文字起こしを付ければ、音を出せない環境でも内容を追えます。データ量を下げるときは、重要な小さい文字や作業の動きまで読めなくなっていないか確認します。画像の代替説明には図の結論と判断に必要な情報を含めます。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　1,000×600画素、1画素16ビットの無圧縮画像を4枚保存する。付加情報は無視します。

1枚は600,000画素×16÷8＝1,200,000バイト。4枚で4,800,000バイトです。

</details>

**復習の目安**　画素、標本、時間、ビット、バイトを対応させ、形式の選択理由を説明できます。

<section class="guided-lesson" id="guided-ip-media" aria-labelledby="ip-media-guided-title">
<h3 id="ip-media-guided-title">途中で確認　画素数とデータ量</h3>
<p id="ip-media-guided-prompt">色を表すビット数が同じで、圧縮も行いません。横640、縦360画素の画像を、横1,280、縦720画素にすると、画素データの量は何倍ですか。数字で答えてください。</p>
<form data-guided-practice data-expected="4" data-guided-hint="横が2倍、縦も2倍です。1画素当たりのビット数は変わりません。" aria-labelledby="ip-media-guided-title" aria-describedby="ip-media-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label for="ip-media-guided-answer">答え（数字）</label>
<input type="text" inputmode="numeric" id="ip-media-guided-answer" autocomplete="off">
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>画素数は横×縦です。それぞれが2倍になるので2×2＝4倍になり、未圧縮の画素データも4倍です。ヘッダーや圧縮後のファイル容量は、この条件には含めていません。</p>
</details>
</section>
