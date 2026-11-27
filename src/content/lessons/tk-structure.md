---
{
  "stableId": "tk-structure",
  "qualification": "takken",
  "title": "木造・鉄筋コンクリート造と建物の性能",
  "description": "木造・鉄骨造・RC造を力の伝わり方から解説。梁の圧縮と引張り、かぶり厚さ、基礎と地盤、壁心と内法を、図表と入力式練習で確かめます。",
  "order": 58,
  "minutes": 85,
  "sample": false,
  "archived": false,
  "updated": "2026-11-21",
  "unit": 8,
  "syllabus": [
    1
  ],
  "scopeLabel": "2026年度・2026年4月1日施行法令を参照／独自教材",
  "subject": "1",
  "objectives": [
    "主な構造の荷重の支え方を説明する",
    "材料の弱点と対策を対応させる",
    "面積と性能表示を読み分ける"
  ],
  "prerequisite": "前のレッスン「地形・地盤・災害と土地の見方」を学んでから進むことをおすすめします。",
  "glossary": [
    {
      "term": "筋かい",
      "definition": "軸組に斜めに設けて水平力に抵抗する部材"
    },
    {
      "term": "鉄筋コンクリート造",
      "definition": "鉄筋とコンクリートを組み合わせた構造"
    },
    {
      "term": "かぶり厚さ",
      "definition": "鉄筋表面からコンクリート表面までの最短距離"
    }
  ],
  "keywords": [
    "筋かい",
    "鉄筋コンクリート造",
    "かぶり厚さ"
  ],
  "inlineGlossary": [
    {
      "id": "tk-bf51315bfa",
      "term": "鉄筋コンクリート造"
    },
    {
      "id": "tk-48326f8ac9",
      "term": "かぶり厚さ"
    },
    {
      "id": "tk-ff9742ddd9",
      "term": "筋かい"
    }
  ]
}
---

## 建物は、力の伝わり方と材料の性質を合わせて考えます

建物の構造は、材料を組み合わせて建物に加わる力を支える仕組みです。木材、鋼材、鉄筋コンクリートでは得意な力や注意する現象が違うため、名称と特徴を一対ずつ覚えるだけでは判断できません。この章では力の伝わる経路を起点に、部材と接合、材料の性質、地盤へ力を渡す基礎、測定や表示の基準を順に学びます。

建物には、重さによる鉛直方向の力と、地震・風等による水平方向の力が働きます。柱、梁、壁、床、基礎が、どのように力を地盤へ伝えるかを考えると、構造の特徴を理解しやすくなります。材料名だけで、すべての建物の安全性を順位付けしないでください。

建築基準法の規定へ適合するかという問題と、個々の建物が現在どのような状態かは別です。設計、施工、維持管理、劣化、地盤の条件などが関係します。古いか新しいかだけで、構造の全性能を決めるものではありません。

<figure class="tk-generated-illustration" id="tk-structure-original-illustration" data-tk-visual-type="illustration" data-tk-original-image="timber-cutaway"><img src="/images/takken/timber-cutaway-1200.webp" srcset="/images/takken/timber-cutaway-600.webp 600w, /images/takken/timber-cutaway-1200.webp 1200w" sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1100px) 80vw, 780px" width="1200" height="800" loading="lazy" decoding="async" alt="屋根、柱、梁、筋かい、床と基礎を見せた木造住宅の断面"><figcaption>屋根から柱・梁、基礎へつながる部材と、斜めに入る筋かいを探します。部材の名前を覚えるだけでなく、それぞれがどの方向の力に関わるかを本文と次の図解に対応させます。位置関係を簡略化した模式画です。</figcaption></figure>

<figure id="tk-structure-load-cutaway" data-tk-visual-type="cutaway"><svg viewBox="0 0 360 330" width="360" height="330" role="img" aria-label="屋根、梁、柱、筋かい、基礎と地盤の荷重経路を示す建物の骨組断面" style="max-width:100%;height:auto;display:block"><path d="M70 228h220v24H70Z" fill="var(--blue)" stroke="var(--ink)"/><path d="M35 263h290v25H35Z" fill="var(--mint)" stroke="var(--ink)"/><path d="M90 63L180 22L270 63Z" fill="var(--blue)" stroke="var(--ink)" stroke-width="2"/><line x1="90" y1="63" x2="90" y2="228" stroke="var(--ink)" stroke-width="1.5"/><line x1="180" y1="63" x2="180" y2="228" stroke="var(--ink)" stroke-width="1.5"/><line x1="270" y1="63" x2="270" y2="228" stroke="var(--ink)" stroke-width="1.5"/><line x1="90" y1="90" x2="270" y2="90" stroke="var(--ink)" stroke-width="1.5"/><line x1="90" y1="155" x2="270" y2="155" stroke="var(--ink)" stroke-width="1.5"/><line x1="90" y1="225" x2="270" y2="225" stroke="var(--ink)" stroke-width="1.5"/><line x1="90" y1="155" x2="180" y2="225" stroke="var(--teal)" stroke-width="1.5"/><line x1="180" y1="90" x2="270" y2="155" stroke="var(--teal)" stroke-width="1.5"/><line x1="90" y1="63" x2="180" y2="90" stroke="var(--ink)" stroke-width="1.5"/><line x1="270" y1="63" x2="180" y2="90" stroke="var(--ink)" stroke-width="1.5"/><line x1="100" y1="102" x2="100" y2="145" stroke="var(--amber)" stroke-width="1.5"/><path d="M96.16 137.98L100 145L103.84 137.98" fill="none" stroke="var(--amber)" stroke-width="1.5"/><line x1="190" y1="169" x2="190" y2="214" stroke="var(--amber)" stroke-width="1.5"/><path d="M186.16 206.98L190 214L193.84 206.98" fill="none" stroke="var(--amber)" stroke-width="1.5"/><line x1="185" y1="253" x2="185" y2="279" stroke="var(--amber)" stroke-width="1.5"/><path d="M181.16 271.98L185 279L188.84 271.98" fill="none" stroke="var(--amber)" stroke-width="1.5"/><text x="25" y="40" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">屋根</text><line x1="48" y1="38" x2="126" y2="45" stroke="var(--line)" stroke-width="1.5"/><text x="25" y="107" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">梁</text><line x1="45" y1="105" x2="114" y2="90" stroke="var(--line)" stroke-width="1.5"/><text x="322" y="126" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">柱</text><line x1="306" y1="124" x2="270" y2="124" stroke="var(--line)" stroke-width="1.5"/><text x="29" y="195" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">筋かい</text><line x1="61" y1="192" x2="131" y2="187" stroke="var(--line)" stroke-width="1.5"/><text x="320" y="244" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">基礎</text><line x1="301" y1="241" x2="274" y2="241" stroke="var(--line)" stroke-width="1.5"/><text x="180" y="311" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">力は接合部と基礎を通して地盤へ</text></svg><figcaption>筋かいや壁の配置だけでなく、接合部、柱、梁、基礎、地盤まで力を受け渡す経路を確かめます。図は部材の役割を示す模式図で、実際の断面寸法や設計耐力を示しません。</figcaption></figure>

## 木造軸組は、柱と梁に水平力への備えを加えます

木造軸組では、柱と梁などの骨組で建物を支え、<a class="lesson-term" data-lesson-term href="#lesson-term-tk-ff9742ddd9">筋かい</a>や耐力壁、接合部等により水平力へ抵抗します。筋かいは斜めに配置する部材です。壁を抜いて部屋を広げる工事では、その壁が構造上の役割を持つかを確認する必要があります。

例えば、柱が残っているから耐力壁を何枚抜いてもよい、とは判断しません。建物全体の壁量、配置のバランス、接合部、基礎までの力の伝達が関係するためです。図を描くなら、屋根から柱・壁、基礎、地盤へ、力が伝わる順を示してください。

木材は一般に軽く加工しやすい一方、含水状態や腐朽、蟻害、防火上の対策などを確認します。防腐措置や通気、雨水の侵入防止は、構造の維持にも関係します。「木は水に濡れても全く影響がない」「木造は全て同じ燃え方をする」といった極端な選択肢を避けて理解します。

## 鉄骨造は、部材だけでなく接合部も重要です

鉄骨造は、鋼材の柱や梁などで構成します。大きな空間を作りやすい特徴がありますが、座屈、接合部、防錆、防火等の検討が必要です。鋼材は高温で強度が低下するため、鉄だから防火上何の処置も要らないということではありません。

柱梁の枠組で抵抗するラーメン構造や、筋かい等を用いる構造では、力の受け方が異なります。部材の断面を大きくする場合にも、接合部や建物全体のバランスを確認します。構造形式と材料の性質を別々に説明できるようにします。

## 鉄筋コンクリートは、材料の得意な力を組み合わせます

コンクリートは圧縮に強く、引張りには比較的弱い性質があります。鉄筋を組み合わせ、主に引張力を負担させることで、互いの性質を生かすのが<a class="lesson-term" data-lesson-term href="#lesson-term-tk-bf51315bfa">鉄筋コンクリート造</a>です。鉄筋がコンクリートを置き換えるのではなく、一体として働くことを考えます。

鉄筋表面からコンクリート表面までの最短距離を、<a class="lesson-term" data-lesson-term href="#lesson-term-tk-48326f8ac9">かぶり厚さ</a>といいます。鉄筋を腐食や火熱等から保護する役割があります。表面から鉄筋の中心までを測った値と混同しないでください。必要なかぶり厚さは部位や条件により法令で異なります。

| 材料・構造 | 理解したい特徴 | 対策・確認の例 |
| --- | --- | --- |
| 木造 | 軽さ、方向による性質の違い等 | 腐朽・蟻害、耐力壁・接合部 |
| 鉄骨造 | 鋼材による骨組 | 座屈、接合、防錆、耐火被覆 |
| 鉄筋コンクリート造 | 圧縮と引張りを組み合わせる | かぶり、ひび割れ、施工品質 |

<section id="tk-structure-visual-lab" class="tk-visual-lab" data-tk-lab data-tk-lab-family="spatial" aria-labelledby="tk-structure-lab-title"><h3 id="tk-structure-lab-title">図を動かして考える　中心までの距離と鉄筋の太さを変える</h3>
<p>部材の左側表面近くを拡大し、円形の鉄筋とその表面までの距離を同じ縮尺で描いた学習例です。上・下・右の部材端は省略し、左側表面までが最短距離とします。示すのは距離の計算であり、法定必要かぶりや施工の合否は、部位・条件に応じて別に判定します。</p><p>条件を変える前に、断面のどこが変わるかを予測します。選んだ後は、図に現れた違いと、説明の理由を結び付けてください。</p>
<fieldset data-tk-lab-controls hidden><legend>変える条件</legend><label for="tk-structure-lab-choice">コンクリート表面からの中心距離と半径</label><select id="tk-structure-lab-choice" name="tk-structure-lab-choice" data-tk-lab-choice>
<option value="a">中心まで50mm・鉄筋の半径8mm</option>
<option value="b">中心まで55mm・鉄筋の半径10mm</option>
<option value="c">中心まで50mm・鉄筋の半径10mm</option>
</select></fieldset>
<div data-tk-lab-state="a" data-tk-lab-summary="鉄筋の表面は中心より8mm手前にあるため、かぶりは50−8＝42mmです。図でも、コンクリート表面から鉄筋の手前側までを測っています。"><figure id="tk-structure-lab-case-a" data-tk-visual-type="spatial"><svg viewBox="0 0 360 280" width="360" height="280" role="img" aria-label="かぶりは、コンクリート表面から鉄筋の表面までの最短距離。中心までの距離から半径を引く。" style="max-width:100%;height:auto;display:block"><path d="M50 92h245l10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10H50Z" fill="var(--blue)"/><line x1="50" y1="92" x2="50" y2="212" stroke="var(--ink)" stroke-width="1.5"/><circle cx="200" cy="150" r="24" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.5"/><circle cx="200" cy="150" r="2" fill="var(--ink)"/><text x="180" y="25" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">左側表面近くを拡大した図</text><line x1="50" y1="52" x2="50" y2="233" stroke="var(--line)" stroke-width="1.5"/><line x1="200" y1="52" x2="200" y2="210" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="176" y1="150" x2="176" y2="233" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="50" y1="72" x2="200" y2="72" stroke="var(--teal)" stroke-width="1.5"/><path d="M192.98 75.84L200 72L192.98 68.16" fill="none" stroke="var(--teal)" stroke-width="1.5"/><line x1="200" y1="72" x2="50" y2="72" stroke="var(--teal)" stroke-width="1.5"/><path d="M57.02 68.16L50 72L57.02 75.84" fill="none" stroke="var(--teal)" stroke-width="1.5"/><text x="125.0" y="58" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">中心まで50mm</text><line x1="50" y1="230" x2="176" y2="230" stroke="var(--amber)" stroke-width="1.5"/><path d="M168.98 233.84L176 230L168.98 226.16" fill="none" stroke="var(--amber)" stroke-width="1.5"/><line x1="176" y1="230" x2="50" y2="230" stroke="var(--amber)" stroke-width="1.5"/><path d="M57.02 226.16L50 230L57.02 233.84" fill="none" stroke="var(--amber)" stroke-width="1.5"/><text x="113.0" y="258" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">かぶり42mm</text><line x1="200" y1="150" x2="224" y2="150" stroke="var(--teal)" stroke-width="1.5"/><path d="M216.98 153.84L224 150L216.98 146.16" fill="none" stroke="var(--teal)" stroke-width="1.5"/><text x="200" y="195" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">半径8mm</text><text x="278" y="151" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">鉄筋</text><line x1="259" y1="146" x2="226" y2="145" stroke="var(--line)" stroke-width="1.5"/></svg><figcaption>中心まで50mm・鉄筋の半径8mm</figcaption></figure><p>鉄筋の表面は中心より8mm手前にあるため、かぶりは50−8＝42mmです。図でも、コンクリート表面から鉄筋の手前側までを測っています。</p></div>
<div data-tk-lab-state="b" data-tk-lab-summary="中心までの55mmから半径10mmを引き、かぶり45mmです。中心を深くした分だけでなく、鉄筋の太さも合わせて比べます。" hidden><figure id="tk-structure-lab-case-b" data-tk-visual-type="spatial"><svg viewBox="0 0 360 280" width="360" height="280" role="img" aria-label="かぶりは、コンクリート表面から鉄筋の表面までの最短距離。中心までの距離から半径を引く。" style="max-width:100%;height:auto;display:block"><path d="M50 92h245l10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10H50Z" fill="var(--blue)"/><line x1="50" y1="92" x2="50" y2="212" stroke="var(--ink)" stroke-width="1.5"/><circle cx="215" cy="150" r="30" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.5"/><circle cx="215" cy="150" r="2" fill="var(--ink)"/><text x="180" y="25" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">左側表面近くを拡大した図</text><line x1="50" y1="52" x2="50" y2="233" stroke="var(--line)" stroke-width="1.5"/><line x1="215" y1="52" x2="215" y2="210" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="185" y1="150" x2="185" y2="233" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="50" y1="72" x2="215" y2="72" stroke="var(--teal)" stroke-width="1.5"/><path d="M207.98 75.84L215 72L207.98 68.16" fill="none" stroke="var(--teal)" stroke-width="1.5"/><line x1="215" y1="72" x2="50" y2="72" stroke="var(--teal)" stroke-width="1.5"/><path d="M57.02 68.16L50 72L57.02 75.84" fill="none" stroke="var(--teal)" stroke-width="1.5"/><text x="132.5" y="58" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">中心まで55mm</text><line x1="50" y1="230" x2="185" y2="230" stroke="var(--amber)" stroke-width="1.5"/><path d="M177.98 233.84L185 230L177.98 226.16" fill="none" stroke="var(--amber)" stroke-width="1.5"/><line x1="185" y1="230" x2="50" y2="230" stroke="var(--amber)" stroke-width="1.5"/><path d="M57.02 226.16L50 230L57.02 233.84" fill="none" stroke="var(--amber)" stroke-width="1.5"/><text x="117.5" y="258" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">かぶり45mm</text><line x1="215" y1="150" x2="245" y2="150" stroke="var(--teal)" stroke-width="1.5"/><path d="M237.98 153.84L245 150L237.98 146.16" fill="none" stroke="var(--teal)" stroke-width="1.5"/><text x="215" y="195" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">半径10mm</text><text x="278" y="151" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">鉄筋</text><line x1="259" y1="146" x2="247" y2="145" stroke="var(--line)" stroke-width="1.5"/></svg><figcaption>中心まで55mm・鉄筋の半径10mm</figcaption></figure><p>中心までの55mmから半径10mmを引き、かぶり45mmです。中心を深くした分だけでなく、鉄筋の太さも合わせて比べます。</p></div>
<div data-tk-lab-state="c" data-tk-lab-summary="中心の位置は最初の例と同じですが、鉄筋が太くなっています。表面が手前へ近づくので、かぶりは50−10＝40mmとなります。" hidden><figure id="tk-structure-lab-case-c" data-tk-visual-type="spatial"><svg viewBox="0 0 360 280" width="360" height="280" role="img" aria-label="かぶりは、コンクリート表面から鉄筋の表面までの最短距離。中心までの距離から半径を引く。" style="max-width:100%;height:auto;display:block"><path d="M50 92h245l10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10H50Z" fill="var(--blue)"/><line x1="50" y1="92" x2="50" y2="212" stroke="var(--ink)" stroke-width="1.5"/><circle cx="200" cy="150" r="30" fill="var(--mint)" stroke="var(--ink)" stroke-width="1.5"/><circle cx="200" cy="150" r="2" fill="var(--ink)"/><text x="180" y="25" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">左側表面近くを拡大した図</text><line x1="50" y1="52" x2="50" y2="233" stroke="var(--line)" stroke-width="1.5"/><line x1="200" y1="52" x2="200" y2="210" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="170" y1="150" x2="170" y2="233" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="50" y1="72" x2="200" y2="72" stroke="var(--teal)" stroke-width="1.5"/><path d="M192.98 75.84L200 72L192.98 68.16" fill="none" stroke="var(--teal)" stroke-width="1.5"/><line x1="200" y1="72" x2="50" y2="72" stroke="var(--teal)" stroke-width="1.5"/><path d="M57.02 68.16L50 72L57.02 75.84" fill="none" stroke="var(--teal)" stroke-width="1.5"/><text x="125.0" y="58" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">中心まで50mm</text><line x1="50" y1="230" x2="170" y2="230" stroke="var(--amber)" stroke-width="1.5"/><path d="M162.98 233.84L170 230L162.98 226.16" fill="none" stroke="var(--amber)" stroke-width="1.5"/><line x1="170" y1="230" x2="50" y2="230" stroke="var(--amber)" stroke-width="1.5"/><path d="M57.02 226.16L50 230L57.02 233.84" fill="none" stroke="var(--amber)" stroke-width="1.5"/><text x="110.0" y="258" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">かぶり40mm</text><line x1="200" y1="150" x2="230" y2="150" stroke="var(--teal)" stroke-width="1.5"/><path d="M222.98 153.84L230 150L222.98 146.16" fill="none" stroke="var(--teal)" stroke-width="1.5"/><text x="200" y="195" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">半径10mm</text><text x="278" y="151" text-anchor="middle" fill="var(--ink)" font-size="15" font-family="inherit">鉄筋</text><line x1="259" y1="146" x2="232" y2="145" stroke="var(--line)" stroke-width="1.5"/></svg><figcaption>中心まで50mm・鉄筋の半径10mm</figcaption></figure><p>中心の位置は最初の例と同じですが、鉄筋が太くなっています。表面が手前へ近づくので、かぶりは50−10＝40mmとなります。</p></div>
<p data-tk-lab-status role="status" aria-live="polite"></p><details class="tk-lab-static"><summary>各条件の比較と解説をまとめて読む</summary>
<h4>中心まで50mm・鉄筋の半径8mm</h4><p>鉄筋の表面は中心より8mm手前にあるため、かぶりは50−8＝42mmです。図でも、コンクリート表面から鉄筋の手前側までを測っています。</p>
<h4>中心まで55mm・鉄筋の半径10mm</h4><p>中心までの55mmから半径10mmを引き、かぶり45mmです。中心を深くした分だけでなく、鉄筋の太さも合わせて比べます。</p>
<h4>中心まで50mm・鉄筋の半径10mm</h4><p>中心の位置は最初の例と同じですが、鉄筋が太くなっています。表面が手前へ近づくので、かぶりは50−10＝40mmとなります。</p>
</details><p class="tk-lab-note">条件を変える図解は理解のための練習です。ここでの操作は学習記録の得点には含めません。</p></section>

図解の参考：国土交通省東北地方整備局[道の用語辞典「かぶり」](https://www.thr.mlit.go.jp/Bumon/J76101/homepage/word/ka.html)。2026年11月21日確認。距離の図は、部材表面近くを拡大した独自の学習例です。

## ひび割れは、原因と影響を分けて見ます

コンクリートのひび割れには、乾燥収縮、温度変化、荷重、施工上の条件等、様々な原因があります。細いひび割れがあるだけで直ちに倒壊と判断したり、細ければすべて無害としたりしません。幅、方向、進行、漏水、鉄筋腐食等の状況を確認します。

コンクリートの中性化が進むと、鉄筋を保護する環境が変化し、腐食に関わる場合があります。水分や塩分等の条件も関係します。表面の見た目だけで内部の健全性を断定せず、必要に応じた調査が重要です。教材の一般図から特定建物の補修方法を決めることはできません。

## 基礎は、建物の力を地盤へ伝えます

直接基礎と杭基礎では、力を伝える地盤の深さや方法が違います。地盤が十分に支持できるか、沈下の差が生じないか等を踏まえて選びます。杭がある建物は、どんな地盤条件でも一律に安全という保証ではありません。

基礎と地盤を含めて考えるため、土地のレッスンとつなげて復習してください。同じ構造の建物でも、地盤の条件、基礎の設計、施工の状態が異なれば、挙動は変わります。建物の説明だけで敷地の条件を省略しないようにします。


## 面積の測定基準をそろえて単価を比較します

価格3,000万円、広告の壁心面積60平方メートルなら、単純な表示単価は50万円毎平方メートルです。同じ価格を内法56平方メートルで割ると、約53万6千円毎平方メートルになります。価格が変わったわけではなく、分母の面積の測定基準が違うためです。別の物件と比べるときは、何の面積を使うかをそろえてください。

木造の筋かいと鉄骨造の筋かいは、材料が違っても水平力へ抵抗する役割を考える手掛かりになります。ただし、必要な量や接合の設計を同じ数値へ置き換えられるわけではありません。材料の性質、構造形式、法定の性能と設計条件を別々に確認します。

鉄筋コンクリート造でも、鉄筋が見えないことだけで、適切なかぶりや施工品質を確認したことにはなりません。図面、検査、必要な調査等の資料に基づいて判断します。試験の基本問題では材料の特徴を区別し、実際の建物へ安全性を断定する場面では個別調査が必要という範囲の違いを保って復習してください。

## 面積の測り方と、性能の表示を区別します

壁の中心線で測る壁心面積と、壁の内側で測る内法面積は違います。区分建物の登記上の床面積と、広告等の面積に差がある場合、測定方法の違いを確認します。同じ部屋を測って数値が違っても、直ちにどちらかが計算ミスとは限りません。

独自例として、外側の寸法から求めた面積が60平方メートル、内側の寸法から求めた面積が56平方メートルという条件なら、数値差は4平方メートルです。用途の異なる測定値を混ぜて、単価比較の分母に使わないでください。坪と平方メートルなどの単位も統一します。

住宅性能表示制度では、構造の安定、火災時の安全、劣化の軽減等を、法定の評価基準に沿って確認します。評価書の存在が、将来のすべての不具合を保証するわけではありません。設計評価と建設評価などの段階を区別します。総復習では、材料の特徴から必要な対策を説明し、表示・測定の条件まで読み取ってください。

## 建物は、力が地盤へ伝わる経路を読む

建物には、自身の重さや人・家具の重さが加わり、風や地震では横向きの力も加わります。床や屋根が受けた力を、梁や柱、壁、基礎を通して地盤へ伝えることを考えます。梁は主として横に渡して床や屋根等を支える部材、柱は上の部分を支える縦方向の部材です。部材の名称と位置が分かると、その接合部がなぜ重要かも理解できます。

筋かいは、柱と梁等でできる枠の中に斜めに入れて、枠が平行四辺形のように変形することへ抵抗する部材です。耐力壁も地震や風による水平力への抵抗を担います。壁なら何でも同じ抵抗力を持つと読むのではなく、構造上の役割、配置、接合の条件を確認します。

<figure id="tk-structure-force-path"><figcaption id="tk-structure-force-path-caption">部材名を、伝える力と次の部材へつなげる</figcaption><div class="table-scroll" role="region" tabindex="0" aria-labelledby="tk-structure-force-path-caption"><table><thead><tr><th scope="col">部材・部分</th><th scope="col">主な働きの読み方</th><th scope="col">次に確かめる部分</th></tr></thead><tbody><tr><th scope="row">床・屋根</th><td>重さ等を受け、支える部材へ渡す</td><td>梁・壁・接合</td></tr><tr><th scope="row">梁・柱・耐力壁</th><td>鉛直力や水平力へ抵抗し伝える</td><td>配置・接合・下階</td></tr><tr><th scope="row">基礎</th><td>建物の力を地盤へ渡す</td><td>支持層・沈下・施工</td></tr><tr><th scope="row">地盤</th><td>伝わった力を支える</td><td>地層・地下水・不同沈下</td></tr></tbody></table></div></figure>

### 基本例　木造の接合と配置を確認する

木造の四角い枠に横から力が加わる資料で、柱・梁の接合が変形しやすい場合、枠は形を変えようとします。筋かいや耐力壁を設けて変形へ抵抗させるだけでなく、その力を次の部材へ伝える接合と、建物全体で偏りの少ない配置が必要になります。一本だけ強い部材があることを、全体の力の経路が確保されたことへ置き換えないでください。

木材は方向によって性質が異なり、湿気、腐朽、蟻害等の条件を考えます。腐朽は菌の働きで木材の性質が変わる現象です。水が入り続ける経路と乾きにくい場所を確認し、材料の名前だけで長期の性能を断定しないことが大切です。

### 標準例　鉄骨の細長さと火熱を分ける

鋼材は大きな力を負担できますが、圧縮された細長い部材では横へ曲がって耐力が低下する座屈を考える必要があります。鉄骨造の資料では、部材の断面、長さ、支持や補剛、接合の条件を読みます。鋼材自体の強さだけから、どの形や長さでも同じ性能になるとは判断できません。

火熱を受けると鋼材の強度等の条件が変わるので、耐火被覆などの設計・施工を確認します。錆を防ぐ処理と、火熱から保護する処理は役割が異なります。防錆塗装があるという記載を見て、必要な耐火性能まで確認済みとは答えないようにします。

## 鉄筋コンクリートは、部材のどちらに力が働くかを見る

コンクリートは圧縮に強く、引張りには比較的弱い性質があります。鉄筋は引張りを負担する役割を持ち、両者が一体として働くように構成します。上から荷重を受けて曲がる単純な梁の中央付近では、上側が縮もうとし、下側が伸びようとする基本的な状態を考えます。ただし連続梁の支点付近などでは状態が変わるため、鉄筋を必ず下側だけへ入れればよいという規則にはしません。

<figure id="tk-structure-rc-beam"><svg viewBox="0 0 336 180" width="336" height="180" role="img" aria-label="単純な梁の中央で上側に圧縮、下側に引張りが生じる基本モデル" style="max-width:100%;height:auto"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="22" y="52" width="292" height="52" rx="3"/><path d="M168 10V43M161 34L168 43L175 34M35 119L48 106L61 119ZM275 119L288 106L301 119ZM44 93H292"/><path d="M54 68H112M106 62L112 68L106 74M282 68H224M230 62L224 68L230 74"/></g><g fill="currentColor" font-size="13"><text x="184" y="28">上からの荷重</text><text x="133" y="73">圧縮側</text><text x="128" y="98">引張側</text><text x="22" y="153">下側の線：引張りを負担する鉄筋の例</text></g></svg><figcaption>両端を支えた梁の中央付近を単純化しています。支点条件や位置が変わると力の状態も変わるため、鉄筋の位置を一つの図だけで決めません。</figcaption></figure>

### 応用例　かぶりの測る位置を変えない

かぶり厚さは、鉄筋の表面からコンクリート表面までの最短距離です。図面の独自例で、コンクリート表面から鉄筋の中心まで50mm、鉄筋の半径8mmなら、表面までのかぶりは50－8＝42mmです。50mmをそのままかぶりと読むと中心と表面を取り違えています。この42mmという計算値が法定必要値を満たすかは、部位や条件に対応する基準と比較して別に判断します。

かぶりは鉄筋を腐食や火熱等から保護する役割を持ちます。コンクリートの中性化や水・塩分の侵入なども、鉄筋の保護環境に関係します。表面のひび割れだけを見て、原因や補修方法が一つに決まるわけではないため、方向、幅、進行、漏水等の資料を組み合わせて調べます。

<section class="guided-lesson" id="guided-tk-structure" aria-labelledby="guided-tk-structure-title">
<h3 id="guided-tk-structure-title">途中で確認　中心と表面の距離を分ける</h3>
<p id="guided-tk-structure-prompt">コンクリート表面から鉄筋の中心まで55mm、鉄筋の半径10mmとする独自例です。この位置のかぶり厚さを整数で求めます。</p>
<form data-guided-practice data-expected="45" data-guided-hint="条件と単位を表に戻して、計算の順序を確かめてください。" aria-labelledby="guided-tk-structure-title" aria-describedby="guided-tk-structure-prompt" data-lesson-screen-only>
<fieldset hidden><legend>練習の答え</legend><label for="guided-tk-structure-input">答え（mm）</label><input id="guided-tk-structure-input" name="answer" class="guided-number" type="text" inputmode="numeric" autocomplete="off" maxlength="20"><div class="guided-buttons"><button class="button primary" type="submit">答えを確かめる</button><button class="button secondary" type="reset">やり直す</button></div></fieldset><p role="status" data-guided-feedback></p>
</form><details><summary>解答と考え方を読む</summary><p data-guided-solution>中心まで55mmから半径10mmを引き、鉄筋の表面まで45mmです。これは図の距離の計算であり、法定必要値の判定は部位等を別に確認します。</p></details></section>

## 面積と性能表示を、同じ「広さ」「安全」の一語にまとめない

壁心は壁の中心線、内法は壁の内側を基準に測ります。同じ住戸で壁心60㎡、内法56㎡という資料なら、どちらの値を使うかは表示や登記等の目的に対応させます。価格3,000万円を壁心60㎡で割ると50万円/㎡、内法56㎡で割ると約53.57万円/㎡です。異なる物件の単価を比べる際に、一方だけ内法へ変えると測定基準がずれます。

住宅性能表示の設計段階の評価と、建設段階の検査・評価も分けます。評価書が何を、どの段階で、どの基準により示すかを読むことが必要です。建築確認済証、検査済証、住宅性能評価書は役割が違うため、一つの書類を見て全ての検査や将来の不具合の確認まで終わったとは判断しません。

## 自分で解く　建物と地盤の説明をつなげる

同じ構造の建物A・Bがあり、Aは浅い良好な支持層、Bは表層が軟弱で深い位置に支持層があると資料に示されています。「同じ構造なので同じ基礎でよい」と判断できるか、基礎の役割から説明してください。

<details><summary>解答と確認の観点を読む</summary><p>基礎は建物の力を地盤へ伝えるので、建物の構造だけでは選べません。支持力と沈下、支持する層の深さ、施工条件等を検討し、直接基礎や杭基礎等の適否を判断します。Bは支持する地盤の条件がAと違うため、同じ構造という一つの条件から同じ基礎を選ぶ結論は出せません。個別の工法を決定するには調査と設計が必要です。</p></details>

## この章のまとめ

材料の性質を覚えた後は、力がどこからどこへ伝わり、どの条件で性能が変わるかを説明します。部材、接合、基礎、地盤をつなぎ、面積と書類はそれぞれの基準へ戻して確認してください。コースの総復習では、人物・物件・手続・金額を組み合わせた設問で、必要な分野を選んで使います。

出典は国土交通省[木造建築物の耐久性に係る評価のためのガイドライン](https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_fr4_000113.html)、建築基準法・同施行令、[住宅の品質と経年劣化](https://www.mlit.go.jp/common/001147942.pdf)。2026年11月21日確認。図は材料と力の関係を学ぶ独自の模式図です。
