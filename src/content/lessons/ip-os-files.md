---
{
  "stableId": "ip-os-files",
  "qualification": "it-passport",
  "title": "OSとファイルシステム",
  "description": "OSの資源管理を説明する。ファイルの経路と権限を扱う。具体例と理解度チェックで学ぶITパスポートの無料レッスンです。",
  "order": 52,
  "minutes": 93,
  "sample": false,
  "updated": "2026-11-28",
  "unit": 17,
  "syllabus": [
    45,
    46
  ],
  "objectives": [
    "OSの資源管理を説明する",
    "ファイルの経路と権限を扱う"
  ],
  "prerequisite": "直前の「システム構成と信頼性・性能」を学習済みだと進めやすくなります。各用語は本文でも説明します。",
  "keywords": [
    "OS",
    "プロセス",
    "絶対パス",
    "デバイスドライバ"
  ],
  "glossary": [
    {
      "term": "OS",
      "definition": "ハードウェア資源を管理しアプリケーション等の実行環境を提供する基本ソフトウェア。"
    },
    {
      "term": "プロセス",
      "definition": "実行中のプログラムを管理する単位。"
    },
    {
      "term": "絶対パス",
      "definition": "基点となるディレクトリなどから対象までの経路を示す指定。"
    },
    {
      "term": "デバイスドライバ",
      "definition": "OS等から周辺機器を制御するためのソフトウェア。"
    }
  ],
  "inlineGlossary": [
    {
      "id": "os",
      "term": "OS"
    },
    {
      "id": "process",
      "term": "プロセス"
    },
    {
      "id": "absolute-path",
      "term": "絶対パス"
    },
    {
      "id": "device-driver",
      "term": "デバイスドライバ"
    },
    {
      "id": "thread",
      "term": "スレッド",
      "definition": "一つのプロセスの中で実行される処理の流れです。同じプロセス内のスレッドは、メモリなどの資源を共有します。"
    },
    {
      "id": "virtual-memory",
      "term": "仮想記憶",
      "definition": "プログラムが使うアドレス空間と実際の主記憶の配置を分けて扱う仕組みです。必要に応じて補助記憶を使う方式もあります。"
    }
  ]
}
---

## OSは資源を管理する

アプリケーションが印刷や保存を行うとき、そのつど機器の細部を直接制御する代わりに、<a class="lesson-term" data-lesson-term href="#lesson-term-os">OS</a>の機能を使います。OSはCPU、主記憶、保存装置、入出力などを管理し、複数のアプリケーションが資源を使う順序や範囲を調整する基本ソフトウェアです。

実行中のプログラムを管理する単位が<a class="lesson-term" data-lesson-term href="#lesson-term-process">プロセス</a>、その中で動く処理の流れの単位が<a class="lesson-term" data-lesson-term href="#lesson-term-thread">スレッド</a>です。一つのCPUでも、実行する処理を短い時間で切り替えれば、複数の仕事を進められます。処理を並行して進めるのがマルチタスクで、どの処理にいつCPUを使わせるかを決める作業をスケジューリングと呼びます。


<span id="ip-os-files-upgrade-foundations"></span>

## 実行するプログラムと、保存したファイルを区別する

OSは、CPUや記憶、ファイル、入出力などの資源を管理し、複数のプログラムが使えるようにする基本ソフトウェアです。保存されているプログラムと、そのプログラムを実行している状態を区別し、実行中の単位をプロセスと呼びます。同じプログラムを複数回使えば、別々の実行状態が存在する場合があります。

資源には上限があるため、OSは処理の実行や待ちを管理します。画面に見えている一つの作業でも、CPUを使うときと、ファイルや通信の完了を待つときがあります。止まったように見える原因が、必ずCPUの不足とは限りません。記憶の不足、入出力の待ち、アクセス権など、対象を分けて調べます。

ファイルは名前を付けて保存するデータなどの単位、ディレクトリはファイルや別のディレクトリをまとめる場所です。パスは、その階層のどこに対象があるかを示す指定です。同じintro.txtという名前でも、違うディレクトリなら別のファイルになります。拡張子は種類を推測する手掛かりにはなりますが、名前だけで実際の内容や安全性まで保証するものではありません。

### 例題　同じ相対パスでも、開始地点を変えると対象が変わる

現在地が/studyならnotes/intro.txtは/study/notes/intro.txtです。現在地が/study/imagesへ移った後に同じnotes/intro.txtを使うと、この記法ではimagesの下のnotesを探します。元の目的地へ進むには、../でstudyへ戻ってからnotesへ進みます。先に現在の場所を確認することが、相対パスを読む第一歩です。

ファイルが開けないときは、場所の指定が正しいかと、その利用者へ必要な操作が許されるかを別々に確認します。別の場所を探しているのに権限を広げても、目的のファイルを正しく指定したことにはなりません。以下では、OSの役割、記憶の管理、パスと権限の例をさらに読み進めます。

<figure id="ip-os-files-directory-map" data-ip-visual-type="spatial"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 330" width="480" height="495" role="img" aria-label="studyの下にnotesとimages。notesの中にintro.txt。現在はstudy" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">同じファイルへ、どこから進むか</text><path d="M28 57h20l8 7h27v29H28Z" fill="var(--mint)" stroke="currentColor"/><text x="92" y="81" text-anchor="start" font-size="16">study</text><circle cx="55" cy="75" r="28" fill="none" stroke="currentColor" stroke-width="3"/><path d="M105 132h20l8 7h27v29H105Z" fill="var(--mint)" stroke="currentColor"/><text x="169" y="156" text-anchor="start" font-size="16">notes</text><path d="M105 242h20l8 7h27v29H105Z" fill="var(--mint)" stroke="currentColor"/><text x="169" y="266" text-anchor="start" font-size="16">images</text><path d="M55 91v168h49M55 158h49M132 168v37h56" fill="none" stroke="currentColor"/><rect x="190" y="183" width="28" height="36" fill="var(--paper)" stroke="currentColor" /><text x="222" y="208" text-anchor="start" font-size="15">intro.txt</text><text x="160" y="307" text-anchor="middle" font-size="15">丸は現在のディレクトリ</text></g></svg><figcaption>ディレクトリはファイル等を階層的にまとめる場所です。相対パスは現在地からの道順なので、目的地が同じでも現在地で書き方が変わります。</figcaption></figure><figure id="ip-os-files-access-record" data-ip-visual-type="artifact"><div class="table-scroll" role="region" tabindex="0" aria-label="アクセス確認票：対象の場所と権限を分ける"><table><caption>アクセス確認票：対象の場所と権限を分ける</caption><thead><tr><th scope="col">確認対象</th><th scope="col">確認すること</th></tr></thead><tbody><tr><th scope="row">パス</th><td>同名の別フォルダーではないか</td></tr><tr><th scope="row">利用者</th><td>どのアカウントで実行したか</td></tr><tr><th scope="row">権限</th><td>読む・書く等の操作が許可されるか</td></tr><tr><th scope="row">状態</th><td>別の処理による使用や設定の条件はどうか</td></tr></tbody></table></div><figcaption>アクセス確認票：対象の場所と権限を分ける</figcaption></figure>

<section class="ip-visual-lab" id="ip-os-files-visual-lab" data-ip-lab aria-labelledby="ip-os-files-visual-title"><h3 id="ip-os-files-visual-title">現在の場所を変え、同じファイルを指定する</h3><p>この例は/を根とし、/で階層を区切り、../で親へ戻る記法です。目的地は/study/notes/intro.txtで固定します。現在地の丸と相対パスを対応させます。</p><fieldset data-ip-lab-controls hidden><legend>条件を変えて確かめる</legend><label for="ip-os-files-choice">変える条件</label><select id="ip-os-files-choice" data-ip-lab-choice><option value="0">現在は/study</option><option value="1">現在は/study/notes</option><option value="2">現在は/study/images</option></select></fieldset><div data-ip-lab-state="0" data-ip-lab-summary="現在はstudyです。その下のnotesへ進み、intro.txtを選びます。 絶対パスはどの場合も/study/notes/intro.txtで同じです。"><figure id="ip-os-files-case-0" data-ip-visual-type="spatial"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 330" width="480" height="495" role="img" aria-label="studyの下にnotesとimages。notesの中にintro.txt。現在はstudy" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">同じファイルへ、どこから進むか</text><path d="M28 57h20l8 7h27v29H28Z" fill="var(--mint)" stroke="currentColor"/><text x="92" y="81" text-anchor="start" font-size="16">study</text><circle cx="55" cy="75" r="28" fill="none" stroke="currentColor" stroke-width="3"/><path d="M105 132h20l8 7h27v29H105Z" fill="var(--mint)" stroke="currentColor"/><text x="169" y="156" text-anchor="start" font-size="16">notes</text><path d="M105 242h20l8 7h27v29H105Z" fill="var(--mint)" stroke="currentColor"/><text x="169" y="266" text-anchor="start" font-size="16">images</text><path d="M55 91v168h49M55 158h49M132 168v37h56" fill="none" stroke="currentColor"/><rect x="190" y="183" width="28" height="36" fill="var(--paper)" stroke="currentColor" /><text x="222" y="208" text-anchor="start" font-size="15">intro.txt</text><text x="160" y="307" text-anchor="middle" font-size="15">丸は現在のディレクトリ</text></g></svg><figcaption>相対パス：notes/intro.txt</figcaption></figure><p>現在はstudyです。その下のnotesへ進み、intro.txtを選びます。 絶対パスはどの場合も/study/notes/intro.txtで同じです。</p></div><div data-ip-lab-state="1" data-ip-lab-summary="現在のnotesには対象ファイルがあるため、ファイル名だけで指定できます。 絶対パスはどの場合も/study/notes/intro.txtで同じです。" hidden><figure id="ip-os-files-case-1" data-ip-visual-type="spatial"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 330" width="480" height="495" role="img" aria-label="studyの下にnotesとimages。notesの中にintro.txt。現在はnotes" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">同じファイルへ、どこから進むか</text><path d="M28 57h20l8 7h27v29H28Z" fill="var(--mint)" stroke="currentColor"/><text x="92" y="81" text-anchor="start" font-size="16">study</text><path d="M105 132h20l8 7h27v29H105Z" fill="var(--mint)" stroke="currentColor"/><text x="169" y="156" text-anchor="start" font-size="16">notes</text><circle cx="132" cy="150" r="28" fill="none" stroke="currentColor" stroke-width="3"/><path d="M105 242h20l8 7h27v29H105Z" fill="var(--mint)" stroke="currentColor"/><text x="169" y="266" text-anchor="start" font-size="16">images</text><path d="M55 91v168h49M55 158h49M132 168v37h56" fill="none" stroke="currentColor"/><rect x="190" y="183" width="28" height="36" fill="var(--paper)" stroke="currentColor" /><text x="222" y="208" text-anchor="start" font-size="15">intro.txt</text><text x="160" y="307" text-anchor="middle" font-size="15">丸は現在のディレクトリ</text></g></svg><figcaption>相対パス：intro.txt</figcaption></figure><p>現在のnotesには対象ファイルがあるため、ファイル名だけで指定できます。 絶対パスはどの場合も/study/notes/intro.txtで同じです。</p></div><div data-ip-lab-state="2" data-ip-lab-summary="imagesから一つ親のstudyへ戻り、同じ階層のnotesへ進みます。../は親を表します。 絶対パスはどの場合も/study/notes/intro.txtで同じです。" hidden><figure id="ip-os-files-case-2" data-ip-visual-type="spatial"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 330" width="480" height="495" role="img" aria-label="studyの下にnotesとimages。notesの中にintro.txt。現在はimages" style="max-width:100%;height:auto"><g font-size="16" fill="currentColor" font-family="sans-serif"><text x="160" y="22" text-anchor="middle" font-size="16">同じファイルへ、どこから進むか</text><path d="M28 57h20l8 7h27v29H28Z" fill="var(--mint)" stroke="currentColor"/><text x="92" y="81" text-anchor="start" font-size="16">study</text><path d="M105 132h20l8 7h27v29H105Z" fill="var(--mint)" stroke="currentColor"/><text x="169" y="156" text-anchor="start" font-size="16">notes</text><path d="M105 242h20l8 7h27v29H105Z" fill="var(--mint)" stroke="currentColor"/><text x="169" y="266" text-anchor="start" font-size="16">images</text><circle cx="132" cy="260" r="28" fill="none" stroke="currentColor" stroke-width="3"/><path d="M55 91v168h49M55 158h49M132 168v37h56" fill="none" stroke="currentColor"/><rect x="190" y="183" width="28" height="36" fill="var(--paper)" stroke="currentColor" /><text x="222" y="208" text-anchor="start" font-size="15">intro.txt</text><text x="160" y="307" text-anchor="middle" font-size="15">丸は現在のディレクトリ</text></g></svg><figcaption>相対パス：../notes/intro.txt</figcaption></figure><p>imagesから一つ親のstudyへ戻り、同じ階層のnotesへ進みます。../は親を表します。 絶対パスはどの場合も/study/notes/intro.txtで同じです。</p></div><p data-ip-lab-status role="status"></p><details class="ip-lab-static"><summary>すべての条件と解説を読む</summary><dl><dt>現在は/study</dt><dd>現在はstudyです。その下のnotesへ進み、intro.txtを選びます。 絶対パスはどの場合も/study/notes/intro.txtで同じです。</dd><dt>現在は/study/notes</dt><dd>現在のnotesには対象ファイルがあるため、ファイル名だけで指定できます。 絶対パスはどの場合も/study/notes/intro.txtで同じです。</dd><dt>現在は/study/images</dt><dd>imagesから一つ親のstudyへ戻り、同じ階層のnotesへ進みます。../は親を表します。 絶対パスはどの場合も/study/notes/intro.txtで同じです。</dd></dl></details><p>図の操作はこのページの練習です。操作した条件は学習記録の得点には加えません。</p></section>

## 主記憶を使う仕組み

<a class="lesson-term" data-lesson-term href="#lesson-term-virtual-memory">仮想記憶</a>は補助記憶等を利用し、プログラムから見える記憶空間を扱う仕組みです。実際の主記憶が無限に増えるわけではありません。ページングによる入替えが過度になると処理が遅くなる場合があります。<a class="lesson-term" data-lesson-term href="#lesson-term-device-driver">デバイスドライバ</a>は機器を制御し、ミドルウェアはOSとアプリケーションの間などで共通機能を提供します。

## ファイルとディレクトリ

ファイルは名前を持つデータのまとまり、ディレクトリは階層的に整理する場所です。<a class="lesson-term" data-lesson-term href="#lesson-term-absolute-path">絶対パス</a>は基点から、相対パスは現在地からの経路を表します。「.」は現在、「..」は一つ上を表す文脈があります。拡張子は種類の手掛かりですが、内容の安全性を保証しません。隠れた二重拡張子にも注意します。

## 例：資料の共同利用

原稿は編集担当だけが書込みでき、他部署は読取りだけにすれば誤変更を抑えられます。共有フォルダへの権限、バックアップ、版の管理を決めます。ファイルを削除しても媒体から完全に復元不能になったとは限らないため、廃棄時は適切な消去を行います。フル・差分・増分バックアップは取得対象と復元時に必要な組合せが異なります。

## まとめ

OSの管理対象とファイル操作の意味を理解し、権限と復旧をセットで考えます。

## 保存、共有、復元を分けて考える

利用者が二つのアプリを同時に動かしても、CPU、メモリ、画面、記憶装置は共有されています。OSはそれらの資源を管理し、アプリに使わせます。主記憶が足りないときに補助記憶の領域を利用する仮想記憶は、物理メモリが実際に増えたという意味ではなく、入替えが多いと処理が遅くなります。

部署でファイルを共有するとき、名前が分かっても読む権限があるとは限りません。利用者やグループに、読取、書込など必要な権限を付けます。編集を許可しない閲覧用資料に書込権限を配ると、誤って上書きするおそれがあります。拡張子は形式の手掛かりですが、名前を変更するだけでファイルの中身は変換されません。

同じディスクの別フォルダにコピーすれば誤削除の一部には備えられますが、ディスク故障には一緒に失われます。別媒体や別の場所に復元できる複製を置き、実際に復元できるかを試します。同期は変更を伝える仕組みなので、誤削除まで同期される構成では世代管理などを別に考えます。

<details><summary>ファイル名を .pdf に変えればPDFに変換される？</summary><p>名前だけ変わり、内部形式は変わりません。変換には対応した処理が必要です。</p></details>

<span id="ip-os-files-source-reasoning"></span>

## 基準のフォルダと権限を分けて、開けない理由を調べる

ファイルを開くには、保存場所までの道順と、利用者に許可された操作の両方が必要です。場所を表す道順がパスです。相対パスは基準となるフォルダから移動を始めるため、同じ指定でも基準次第で到達先が変わります。

| 基準フォルダ | 相対パス | 到達先 |
| --- | --- | --- |
| /work/east | ../shared/list.csv | /work/shared/list.csv |
| /work/west | ../shared/list.csv | /work/shared/list.csv |
| /work/east/monthly | ../shared/list.csv | /work/east/shared/list.csv |

二つの点は親フォルダへ一段戻る指定です。三行目は/work/eastへ戻るため、最初の二行と一致しません。拡張子が同じcsvでも、置かれた場所は別です。

場所が正しくても、読む権限がなければ開けません。読むことだけを許可した設定なら、表示できても保存で拒否されます。場所を誤ったか、許可された操作を超えたかを、失敗した段階から分けます。

**パスを直す。** /work/east/monthlyを基準に、/work/shared/list.csvを参照する相対パスを書いてください。

<details><summary>解答と移動を読む</summary>
<p>../../shared/list.csvです。一回目で/work/east、二回目で/workへ戻り、shared/list.csvへ進みます。正しい場所に届くことと、読む権限があることは別に確認します。</p>
</details>

## 同じファイル名でも到達先が違う理由

フォルダ `/study/week1` にいるとき、`../data/a.csv` は「親の `/study` に上がってから `data/a.csv` へ」を表します。到達先は `/study/data/a.csv` です。現在位置を `/study/week1/notes` に変えて同じ相対パスを使うと、今度は `/study/week1/data/a.csv` を参照します。パスの先頭から所在が決まる絶対パスなら現在位置に影響されません。

<figure id="ip-os-files-figure-1"><svg viewBox="0 0 360 220" width="360" height="220" style="max-width:100%;height:auto" role="img" aria-label="現在位置：/study/week1、.. で親へ：/study、data へ移動：/study/data、a.csv を開く：/study/data/a.csv"><g fill="currentColor" font-size="14" text-anchor="middle"><rect x="35" y="8" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="28">現在位置：/study/week1</text><rect x="35" y="60" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="80">.. で親へ：/study</text><rect x="35" y="112" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="132">data へ移動：/study/data</text><rect x="35" y="164" width="290" height="31" rx="6" fill-opacity=".08" stroke="currentColor"/><text x="180" y="184">a.csv を開く：/study/data/a.csv</text></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M180 41v14m-4-4 4 4 4-4"/><path d="M180 93v14m-4-4 4 4 4-4"/><path d="M180 145v14m-4-4 4 4 4-4"/></g></svg><figcaption>相対パスは現在位置とセットで読みます。別の場所で実行する場合は到達先を引き直します。</figcaption></figure>

## 利用者の権限と資源の不足を切り分ける

共有フォルダを開けないとき、本人を確認できたか、その本人に読む権限があるか、指定先が存在するかを順に確認します。ログインに成功しても、別部署のファイルを書き換えてよいことにはなりません。OSは利用者、プロセス、メモリ、入出力を管理して、同じ端末で複数のアプリを動かせるようにします。

多くのアプリを開いたとき、OSが補助記憶と主記憶の間でデータを頻繁に移して処理が遅くなる場合があります。仮想記憶により主記憶の容量より大きいアドレス空間を利用できる構成でも、実際に使うデータの移動には時間がかかります。空きディスク容量があるから主記憶と同じ速さで処理できる、とは判断できません。ファイルの拡張子は形式を選ぶ手掛かりですが、名前を .csv に変えるだけで内容の文字コードや形式が変換されるわけでもありません。

<span id="textbook-os-files"></span>

## OSが分ける作業場所と、ファイルが置かれる場所

店舗のPCで、ある利用者は共有フォルダを読めますが書き込めません。別の利用者は一時的に処理が重くなると訴えています。OSが管理する権限、処理、主記憶、保存先を分けて考えます。

<figure id="ip-os-files-figure-2"><svg viewBox="0 0 340 228" width="340" height="228" style="max-width:100%;height:auto" role="img" aria-label="実行、OSが仕事の切替えを管理。記憶、主記憶と仮想記憶を管理。保存、ファイル名から保存先へ。権限、許可された操作だけ実行"><rect x="4" y="4" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="29" fill="currentColor" font-size="14">実行</text><text x="126" y="29" fill="currentColor" font-size="14">OSが仕事の切替えを管理</text><path d="M170 46v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="58" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="83" fill="currentColor" font-size="14">記憶</text><text x="126" y="83" fill="currentColor" font-size="14">主記憶と仮想記憶を管理</text><path d="M170 100v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="112" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="137" fill="currentColor" font-size="14">保存</text><text x="126" y="137" fill="currentColor" font-size="14">ファイル名から保存先へ</text><path d="M170 154v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="166" width="332" height="40" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor"/><text x="16" y="191" fill="currentColor" font-size="14">権限</text><text x="126" y="191" fill="currentColor" font-size="14">許可された操作だけ実行</text></svg><figcaption>OSは資源へのアクセスを調整します。症状に合わせて対象を切り分けます。</figcaption></figure>

<span id="os-files-textbook-skill-1"></span>

### 実行中の処理と保存済みファイルを区別する

アプリを開くと、保存されたプログラムが読み込まれ、実行中の仕事として扱われます。OSは複数の仕事にCPUを順に割り当て、入力や保存の待ち時間も調整します。アプリを切り替えられることは、どの仕事にもCPUを無制限に使わせることではありません。プリンタの種類ごとの操作をOSとアプリから扱えるようにするソフトがデバイスドライバです。

<span id="os-files-textbook-skill-2"></span>

### メモリが足りないときの症状をつなげる

OSはプログラムに仮想的なアドレス空間を用意し、実際の主記憶などと対応させます。主記憶に収まらないデータを補助記憶と入れ替える仕組みを使う場合、頻繁な入替えが続くと処理が遅くなります。ストレージに空きがあるから主記憶の速度で作業できる、という意味ではありません。入替えが多いか、CPUが計算に時間を使っているか、出力装置を待っているかを測って判断します。

<span id="os-files-textbook-skill-3"></span>

### 相対パスを一段ずつ移動して確認する

作業場所が `/shop/report/july` のとき、`../sales.csv` は一段上の `/shop/report` にある `sales.csv` を指します。`../../sales.csv` ならさらに上の `/shop` です。先頭に `/` が付く `/shop/sales.csv` は起点がルートなので、作業場所を変更しても同じ場所を表します。ファイル名が同じでもディレクトリが違えば内容は別です。

<span id="os-files-textbook-skill-4"></span>

### アクセスできない原因を切り分ける

特定の利用者だけ書けず読めるなら、ファイルやフォルダに付与された権限を確認します。誰も書けないなら、権限の変更に加えて、保存先の空きや書込みを止める状態も確認します。ファイルを消してから戻せることと、記憶装置が故障した後に別の場所から復元できることは違います。復元が目的なら、別媒体または別システムにもバックアップを置き、復元手順を試します。

<details><summary>練習問題の解き方を確かめる</summary>

**練習**　作業場所が `/library/users/edit`。`../../data/list.csv` はどこですか。相対パスが正しいのに特定の係だけ書けない場合は何を点検しますか。

`edit` と `users` から二段上がると `/library`。そこから `data/list.csv` へ進みます。係に書込み権限があるかを確認し、必要な場合にだけ付与します。

</details>

**復習の目安**　パスをたどり、処理遅延、容量、権限のどれを調べるか判断できます。

<section class="guided-lesson" id="guided-ip-os-files" aria-labelledby="ip-os-files-guided-title">
<h3 id="ip-os-files-guided-title">途中で確認　同じ名前の見分け方</h3>
<p id="ip-os-files-guided-prompt">部署Aと部署Bに、それぞれ report.csv があります。部署Aの処理で別の部署のファイルを誤って読まないために、どの情報を確認しますか。</p>
<form data-guided-practice data-expected="correct" data-guided-hint="名前が同じという条件から、フォルダまで同じとは言えません。" aria-labelledby="ip-os-files-guided-title" aria-describedby="ip-os-files-guided-prompt" data-lesson-screen-only>
<fieldset hidden>
<legend>自分の答えを入力する</legend>
<label><input type="radio" name="ip-os-files-guided-answer" value="choice-2"> 最後に更新された方を、部署に関係なく読み込む</label>
<label><input type="radio" name="ip-os-files-guided-answer" value="correct"> ファイル名に加え、どのフォルダからたどるかを確認する</label>
<label><input type="radio" name="ip-os-files-guided-answer" value="choice-1"> 拡張子が同じなら、開いたファイルの内容は同じとみなす</label>
<button type="submit" class="button secondary">答えを確かめる</button>
<button type="reset" class="button secondary">やり直す</button>
</fieldset>
<p role="status" data-guided-feedback></p>
</form>
<details><summary>答えと確認方法を読む</summary>
<p data-guided-solution>ファイルを特定するには、保存場所を含むパスを確認します。相対パスなら基準になるフォルダも手順に含めます。更新日時による選択は、「部署Aのファイルを読む」という条件とは別の条件です。</p>
</details>
</section>
