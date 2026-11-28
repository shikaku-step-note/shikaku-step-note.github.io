import { bokiCourses, bokiReviewed } from './bookkeeping';
import { zeirishiSubjects, zeirishiReviewed, zeirishiOutline } from './zeirishi';
import { zeirishiDeepLessons } from './zeirishi-expanded';
import { beginnerReviewed } from './boki-beginner';
import { costReviewed, costLessonIds } from './cost-beginner';
import { boki3Reviewed, boki3LessonIds, boki3Groups } from './boki3';
export interface Qualification {
  id: string;
  name: string;
  shortName: string;
  category: string;
  color: string;
  icon: string;
  intro: string;
  description: string;
  audience: string[];
  outcome: string;
  prerequisite: string;
  groups: string[];
  official: string;
  officialName: string;
  reviewed: string;
  scope: string;
  status: 'course' | 'sample';
}
export const qualifications: Qualification[] = [
  {
    id: 'zeirishi',
    status: 'course',
    name: '税理士',
    shortName: '税理士',
    category: '会計・税務',
    color: 'teal',
    icon: 'book',
    intro: '会計と税の仕組みを、一科目ずつ学ぶ。',
    description: `簿記論・財務諸表論と9つの税法科目の入門${zeirishiOutline.length}レッスン${zeirishiDeepLessons.length ? `と、詳しい学習${zeirishiDeepLessons.length}レッスン` : ''}。例題、計算と記述、用語・総合演習に取り組み、記録をブラウザに保存します。対応範囲は科目ごとに確認できます。`,
    audience: [
      '税理士試験の科目と学ぶ順序を確認したい方',
      '会計・税の計算を理由から理解したい方',
      '数値と記述の復習を記録したい方',
    ],
    outcome:
      '資料の条件を整理し、主要な計算を手順付きで説明する練習をします。記述は解答例と独自基準で自己確認します。',
    prerequisite: '会計学の学習は簿記の基本から。税法の公式受験資格と、このサイトの学習条件は別です。',
    groups: zeirishiSubjects.map((s) => s.name),
    official: 'https://www.nta.go.jp/taxes/zeirishi/zeirishishiken/zeirishi.htm',
    officialName: '国税庁：税理士試験',
    reviewed: zeirishiReviewed,
    scope:
      '2026年度第76回の公式範囲と、2026年4月3日現在施行法令を参照する独自の基礎教材。公式の級分けはありません。11科目すべてを受験する制度ではなく、通常は会計2科目と税法3科目を選びます。全範囲・難易度・公式採点を再現しません。',
  },
  {
    id: 'takken',
    status: 'course',
    name: '宅地建物取引士（宅建士）',
    shortName: '宅建士',
    category: '不動産・法律',
    color: 'teal',
    icon: 'book',
    intro: '取引の条件を読み、法律の理由をたどる。',
    description:
      '2026年度の七つの公式分野を、基礎の説明から条件の変わる応用例まで学ぶコースです。イラスト、条件を変えられる図解、独立した模試2回で確認し、一般と5問免除の形式を選べます。',
    audience: [
      '不動産や法律を初めて学ぶ方',
      '条文の条件を事例に当てはめたい方',
      '学習の順序と復習記録を整理したい方',
    ],
    outcome: '登場人物、法令の適用時点、取引条件を分け、主要な制度を具体例で説明する練習をします。',
    prerequisite:
      '法律の予備知識は不要です。割合と四則計算を使います。紙とペンで人物関係や時系列を書いて進めます。',
    groups: [
      '契約と意思表示の基本',
      '権利の変動と生活に関わる契約',
      '宅建業の免許と取引のルール',
      '都市計画と建築の制限',
      '土地利用・造成と行政手続',
      '税金と価格の考え方',
      '住宅の需給・広告・統計',
      '土地と建物の性質',
    ],
    official: 'https://www.retio.or.jp/exam/exam_detail/',
    officialName: '不動産適正取引推進機構：宅建試験の概要',
    reviewed: '2026-11-21',
    scope:
      '2026年度・2026年4月1日施行法令を参照。公式の級分けはなく、一般と登録講習修了者の一部免除という受験方式があります。学習ユニットは当サイト独自です。主要論点を扱い、全判例・例外の網羅は保証しません。',
  },
  ...bokiCourses
    .filter((c) => c.id !== 'boki-3')
    .map((c) => ({
      id: c.id,
      status: 'course' as const,
      name: c.name,
      shortName: c.name.replace('日商', ''),
      category: '会計・ビジネス',
      color: 'blue',
      icon: 'book',
      intro: '取引と数字の意味を、例題から一つずつ。',
      description:
        c.id === 'boki-beginner'
          ? '日商簿記初級の2026年度範囲を、基礎から月次集計までのレッスンと独自の例題・理解度チェックで学びます。用語・復習テストと40分の総合模試2回を無料で利用できます。'
          : c.id === 'cost-beginner'
            ? `原価の分類から在庫と利益、CVP・予算実績差異まで、${costLessonIds.length}レッスンの説明と例題で順に学びます。用語・総合確認と、異なる資料を使う40分模試2回を無料で利用できます。`
            : c.id === 'boki-1'
              ? '日商簿記1級の無料基礎模試と学習レッスン。商業簿記・会計学と工業簿記・原価計算を前半・後半に分け、各90分で基本論点と時間配分を練習できます。'
              : `${c.name}を独自の解説・例題・理解度チェック・用語確認で学びます。適用範囲と教材の制約は対応表で確認できます。`,
      audience: ['取引の理由を理解しながら学びたい方', '例題を紙と電卓で確かめたい方'],
      outcome:
        c.id === 'cost-beginner'
          ? '原価が利益へつながる流れを説明し、資料の条件に合う計算方法を選ぶ練習をします。'
          : '仕訳・計算の手順を説明し、条件に合う処理を選ぶ練習をします。',
      prerequisite: c.prerequisite,
      groups: c.groups,
      official:
        c.id === 'boki-beginner'
          ? 'https://www.kentei.ne.jp/bookkeeping/class-s/effect'
          : c.id === 'cost-beginner'
            ? 'https://www.kentei.ne.jp/bookkeeping/ca/effect'
            : 'https://www.kentei.ne.jp/bookkeeping',
      officialName: '日本商工会議所：簿記',
      reviewed:
        c.id === 'boki-beginner' ? beginnerReviewed : c.id === 'cost-beginner' ? costReviewed : bokiReviewed,
      scope:
        c.id === 'boki-beginner'
          ? '2026年度の簿記初級を対象に、基本原理、期中取引、月次集計を順に学ぶ試験学習コースです。決算整理は対象外です。2027年4月施行の改定版とは分け、詳しい対応と確認記録を公開しています。難易度校正や専門家監修を経た公式教材ではありません。'
          : c.id === 'cost-beginner'
            ? '現行の公式範囲に沿って、原価の基礎概念、利益の計画と統制、製品・サービス別の損益計算を学びます。原価の消費と支出の違いから始め、資料を読み、方法を選び、計算とその理由を確かめます。'
            : '2026年度適用範囲を参照した独自教材です。公式の問題・採点・難易度を再現するものではありません。対応表で説明・練習の到達範囲をご確認ください。',
    })),
  {
    id: 'it-passport',
    status: 'course',
    name: 'ITパスポート',
    shortName: 'ITパスポート',
    category: 'IT・情報',
    color: 'teal',
    icon: 'computer',
    intro: 'ITの「なんとなく」を、わかるに変える。',
    description:
      '現行シラバスVer.6.5の3分野・23分類を、仕組みから学ぶ無料教材です。図の条件変更、手順を追う例題と入力式練習、分野をつなぐ総合読解、100問・120分の模試2回に取り組めます。',
    audience: [
      'ITの用語を基礎から理解したい方',
      '仕事でITを使う機会が増えた方',
      '情報系の学習を初めて始める方',
    ],
    outcome: '用語を事例に結び付け、条件を読み、必要な計算や判断を自分で行えるようにします。',
    prerequisite:
      'プログラミングの経験は不要です。普段使っているスマートフォンやパソコンを思い浮かべながら進めましょう。',
    groups: ['企業とITの関係を知る', '仕事を進める仕組みを知る', '技術と安全の基本を知る'],
    official: 'https://www.ipa.go.jp/shiken/kubun/ip.html',
    officialName: 'IPA：ITパスポート試験',
      reviewed: '2026-11-28',
    scope:
      '現行シラバスVer.6.5の63項目に対応する学習コースです。公式の級分けはなく、ストラテジ・マネジメント・テクノロジの3分野を順に学びます。用語例の全件解説や出題予測を保証するものではありません。',
  },
  {
    id: 'boki-3',
    status: 'course',
    name: '日商簿記3級',
    shortName: '簿記3級',
    category: '会計・ビジネス',
    color: 'blue',
    icon: 'book',
    intro: 'お金の動きを、読める力に。',
    description: `2026年度の商業簿記を、${boki3LessonIds.length}レッスンで、仕訳の基本から固定資産台帳・決算書まで順に学びます。図表と入力式の問題で理解を確かめ、異なる資料を使う60分模試2回に無料で取り組めます。`,
    audience: ['簿記を初めて学ぶ方', '経理や会計の基礎を知りたい方', '事業のお金の流れを理解したい方'],
    outcome:
      '取引の条件から仕訳を考え、帳簿に転記し、決算整理を経て勘定式の決算書を作る練習をします。金額の根拠と照合方法も確かめます。',
    prerequisite:
      '特別な会計知識は不要です。四則計算を使います。紙とペンがあると、仕訳の練習がしやすくなります。',
    groups: boki3Groups,
    official: 'https://www.kentei.ne.jp/bookkeeping/class3',
    officialName: '日本商工会議所：簿記3級',
    reviewed: boki3Reviewed,
    scope:
      '2026年度適用の商業簿記を対象に、取引の記録から決算書と帳簿の締切まで学びます。7つのユニットは当サイトの学習順です。公表済みの2027年度改定は別に整理し、現行教材に混在させていません。詳しい対象と公式資料は対応表で確認できます。',
  },
  {
    id: 'fp-3',
    status: 'sample',
    name: 'FP3級',
    shortName: 'FP3級',
    category: 'お金・暮らし',
    color: 'amber',
    icon: 'wallet',
    intro: '暮らしのお金に、自分のものさしを。',
    description:
      '将来の暮らしを考えるために、お金の基本を学びます。ライフプラン、リスクへの備え、金融商品の特徴を、身近な場面で整理します。',
    audience: [
      '家計と将来のお金を整理したい方',
      '保険や資産運用の用語を学びたい方',
      'FPの学習を基礎から始める方',
    ],
    outcome: '目標と収支の関係を整理し、リスクへの備えや金融商品を考えるための基礎を身につけます。',
    prerequisite:
      '金融の専門知識は不要です。教材中の数字は説明用の架空例です。個別の投資・税務判断を行う教材ではありません。',
    groups: ['ライフプランの土台をつくる', 'リスクへの備えを考える', '金融商品の特徴を知る'],
    official: 'https://www.jafp.or.jp/exam/outline/',
    officialName: '日本FP協会：2級・3級FP技能検定 試験要綱',
    reviewed: '2026-10-24',
    scope:
      'FP技能検定の学習は、生活設計、保険、金融、税、不動産、相続などの領域に広がります。このサンプルは最初の三つの考え方を紹介するもので、制度の詳細や試験範囲全体は扱っていません。',
  },
];
const displayOrder = [
  'it-passport',
  'takken',
  'boki-beginner',
  'cost-beginner',
  'boki-3',
  'boki-2',
  'boki-1',
  'fp-3',
];
qualifications.sort((a, b) => displayOrder.indexOf(a.id) - displayOrder.indexOf(b.id));
export const qualificationById = (id: string) => qualifications.find((q) => q.id === id)!;
export const qualificationLabel = (q: Qualification) =>
    ['boki-beginner', 'cost-beginner', 'boki-3', 'takken'].includes(q.id)
    ? '詳しい試験学習コース'
    : q.status === 'course'
      ? '基礎コース'
      : '入門サンプル';
export const availabilityText = qualifications.map((q) => `${q.name}（${qualificationLabel(q)}）`).join('、');
