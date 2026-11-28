import bank from './ip-questions.json';
import strategyTextbook from './ip-textbook-strategy.json';
import managementTextbook from './ip-textbook-management.json';
import technologyTextbook from './ip-textbook-technology.json';
import readingTextbook from './ip-textbook-reading.json';
import mock from './ip-mock.json';
import mock02 from './ip-mock-02.json';
import applied from './ip-applied.json';
import appliedReview from './ip-applied-review.json';
import { ipCaseMaterials, ipCaseQuestions } from './ip-integrated-cases';
import { ipReleaseDecisionId, ipReleaseDecisionVersion, ipReleaseMaterials, ipReleaseQuestions } from './ip-release-decision';
import unitTransfer from './ip-unit-transfer.json';
import lessonTransfer from './ip-lesson-transfer.json';
import strategyDepth from './ip-depth-strategy.json';
import managementDepth from './ip-depth-management.json';
import technologyDepth from './ip-depth-technology.json';
import applications from './ip-application-practice.json';
import strategyUpgrade from './ip-upgrade-strategy.json';
import managementUpgrade from './ip-upgrade-management.json';
import foundationsUpgrade from './ip-upgrade-foundations.json';
import foundationRetainedUpgrade from './ip-upgrade-foundation-retained.json';
import technologyAppliedUpgrade from './ip-upgrade-technology-applied.json';
import upgradeManifest from './ip-upgrade-manifest.json';
import type { Assessment, Field, Question } from '../lib/assessment';
export const ipVersion = '2026-10-v1';
export const ipReviewed = '2026-11-28';
export const ipUpgradeVersion = '2026-11-28-course-v1';
export function ipLearningStage(id: string): string {
  if (id === 'ip-release-decision') return '総合演習';
  if (upgradeManifest.newLessonIds.includes(id) || /reading-|decisions|planning|residuals|function-trace|lookups/.test(id))
    return id === 'ip-logic-decisions' || id === 'ip-information-coding' ? '基礎' : '標準・応用';
  return '基礎から標準';
}
const upgrades = [strategyUpgrade, managementUpgrade, foundationsUpgrade, foundationRetainedUpgrade, technologyAppliedUpgrade];
export const ipUpgradeLessons = Object.assign({}, ...upgrades.map((bank) => bank.lessons)) as Record<string, Question[]>;
export const ipUpgradeReviews = Object.fromEntries(Array.from({ length: 23 }, (_, i) => [i + 1,
  upgrades.flatMap((bank) => (bank.unitReviews as Record<string, Question[]>)[String(i + 1)] ?? []),
])) as Record<string, Question[]>;
export const ipUnitReviewVersion = '2026-11-unit-review-v2';
export const ipMockVersions = ['2026-11-mock-01-v5', '2026-11-mock-02-v5'] as const;
export const ipApplicationVersion = '2026-11-application-v1';
const applicationLessons = applications.lesson as Record<string, Question[]>;
const applicationReviews = applications.unitReview as Record<string, Question[]>;
export const syllabusItems = [
  '経営・組織論',
  '業務分析・データ利活用',
  '会計・財務',
  '知的財産権',
  'セキュリティ関連法規',
  '労働関連・取引関連法規',
  'その他の法律・ガイドライン・情報倫理',
  '標準化関連',
  '経営戦略手法',
  'マーケティング',
  'ビジネス戦略と目標・評価',
  '経営管理システム',
  '技術開発戦略の立案・技術開発計画',
  'ビジネスシステム',
  'エンジニアリングシステム',
  'e-ビジネス',
  'IoTシステム・組込みシステム',
  '情報システム戦略',
  '業務プロセス',
  'ソリューションビジネス',
  'システム活用促進・評価',
  'システム化計画',
  '要件定義',
  '調達計画・実施',
  'システム開発技術',
  '開発プロセス・手法',
  'プロジェクトマネジメント',
  'サービスマネジメント',
  'サービスマネジメントシステム',
  'ファシリティマネジメント',
  'システム監査',
  '内部統制',
  '離散数学',
  '応用数学',
  '情報に関する理論',
  'データ構造',
  'アルゴリズムとプログラミング',
  'プログラム言語',
  'その他の言語',
  'プロセッサ',
  'メモリ',
  '入出力デバイス',
  'システムの構成',
  'システムの評価指標',
  'オペレーティングシステム',
  'ファイルシステム',
  'オフィスツール',
  'オープンソースソフトウェア',
  'ハードウェア（コンピュータ・入出力装置）',
  '情報デザイン',
  'インタフェース設計',
  'マルチメディア技術',
  'マルチメディア応用',
  'データベース方式',
  'データベース設計',
  'データ操作',
  'トランザクション処理',
  'ネットワーク方式',
  '通信プロトコル',
  'ネットワーク応用',
  '情報セキュリティ',
  '情報セキュリティ管理',
  '情報セキュリティ対策・情報セキュリティ実装技術',
];
export const fieldNames: Record<Field, string> = {
  strategy: 'ストラテジ系',
  management: 'マネジメント系',
  technology: 'テクノロジ系',
};
export const units = [
  ['企業活動', [1, 2, 3]],
  ['法務', [4, 5, 6, 7, 8]],
  ['経営戦略マネジメント', [9, 10, 11, 12]],
  ['技術戦略マネジメント', [13]],
  ['ビジネスインダストリ', [14, 15, 16, 17]],
  ['システム戦略', [18, 19, 20, 21]],
  ['システム企画', [22, 23, 24]],
  ['システム開発技術', [25]],
  ['ソフトウェア開発管理技術', [26]],
  ['プロジェクトマネジメント', [27]],
  ['サービスマネジメント', [28, 29, 30]],
  ['システム監査', [31, 32]],
  ['基礎理論', [33, 34, 35]],
  ['アルゴリズムとプログラミング', [36, 37, 38, 39]],
  ['コンピュータ構成要素', [40, 41, 42]],
  ['システム構成要素', [43, 44]],
  ['ソフトウェア', [45, 46, 47, 48]],
  ['ハードウェア', [49]],
  ['情報デザイン', [50, 51]],
  ['情報メディア', [52, 53]],
  ['データベース', [54, 55, 56, 57]],
  ['ネットワーク', [58, 59, 60]],
  ['セキュリティ', [61, 62, 63]],
].map(([name, items], i) => ({
  id: i + 1,
  name: name as string,
  syllabus: items as number[],
  field: (i < 7 ? 'strategy' : i < 12 ? 'management' : 'technology') as Field,
}));
export const ipSources = [
  {
    id: 'syllabus',
    title: 'IPA：ITパスポート試験 シラバス Ver.6.5',
    url: 'https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf',
    version: '2026年1月版・現行範囲',
    verified: ipReviewed,
  },
  {
    id: 'requirements',
    title: 'IPA：試験要綱 Ver.5.6',
    url: 'https://www.ipa.go.jp/shiken/syllabus/rcu1hd00000141gq-att/youkou_ver5_6.pdf',
    version: '2026年7月掲載・試験方式と評価',
    verified: ipReviewed,
  },
  {
    id: 'overview',
    title: 'IPA：ITパスポート試験の対象者像・試験形式',
    url: 'https://www.ipa.go.jp/shiken/kubun/ip.html',
    version: '現行試験',
    verified: ipReviewed,
  },
  {
    id: 'changes',
    title: 'IPA：試験制度の見直しに関する情報',
    url: 'https://www.ipa.go.jp/shiken/syllabus/henkou/2025/20260331.html',
    version: '2027年度への移行予定・現行範囲と区別',
    verified: ipReviewed,
  },
  {
    id: 'questions',
    title: 'IPA：過去問題・ITパスポート公開問題への案内',
    url: 'https://www.ipa.go.jp/shiken/mondai-kaiotu/index.html',
    version: '公開問題への公式な案内を確認。問題の転載はしていません',
    verified: ipReviewed,
  },
  {
    id: 'privacy-law',
    title: '個人情報保護委員会：個人情報保護法ガイドライン（通則編）',
    url: 'https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/',
    version: '利用目的・第三者提供等の基本原則',
    verified: '2026-11-12',
  },
  {
    id: 'trade-law',
    title: '公正取引委員会：取適法',
    url: 'https://www.jftc.go.jp/toriteki/',
    version: '2026年1月施行・現行名称と目的',
    verified: '2026-11-12',
  },
  {
    id: 'cbt-restart',
    title: 'IPA：2027年1月以降のCBT実施予定',
    url: 'https://www.ipa.go.jp/shiken/2026/cbt-202701-yotei.html',
    version: '2026年11月5日掲載・CBTの一時休止と再開予定',
    verified: ipReviewed,
  },
  {
    id: 'future-draft',
    title: 'IPA：新試験制度のシラバス案',
    url: 'https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20260630.html',
    version: '2027年度向けITパスポート案Ver.0.1。現行の適用版とは区別',
    verified: ipReviewed,
  },
  {
    id: 'future-samples',
    title: 'IPA：新試験制度のサンプル問題',
    url: 'https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20260622.html',
    version: 'ITパスポートは2026年8月31日掲載・今後の制度のサンプル',
    verified: ipReviewed,
  },
];
export const ipSource = (id: string) => ipSources.find((s) => s.id === id)!;
const appliedBank = applied as Record<string, Question[]>;
export const ipLessonTransfer = lessonTransfer as Record<string, Question[]>;
export const ipLessonTransferVersion = '2026-11-textbook-v2';
const unitTransferBank = unitTransfer as Record<string, Question[]>;
export const ipDepthBank = { ...strategyDepth, ...managementDepth, ...technologyDepth } as Record<string, Question[]>;
export const ipTextbookBank = {
  ...strategyTextbook,
  ...managementTextbook,
  ...technologyTextbook,
  ...readingTextbook,
} as Record<string, Question[]>;
export const ipTextbookVersion = '2026-11-textbook-v1';
export const questionBank = bank as Record<string, { lesson: Question[]; review: Question[] }>;
export const mockQuestions = mock as Question[];
type LessonLike = {
  data: {
    stableId: string;
    title: string;
    qualification?: string;
    unit?: number;
    glossary: { term: string; definition: string }[];
  };
};
export function ipAssessments(lessons: LessonLike[]): Assessment[] {
  const active = lessons
    .filter((l) => !!l.data.unit && l.data.qualification === 'it-passport')
    .sort((a, b) => (a.data.unit ?? 0) - (b.data.unit ?? 0));
  const lessonTitles = Object.fromEntries(active.map((l) => [l.data.stableId, l.data.title]));
  const make = (
    id: string,
    title: string,
    kind: Assessment['kind'],
    questions: Question[],
    unit?: number,
    minutes?: number,
  ): Assessment => ({
    id,
    title,
    kind,
    questions,
    unit,
    minutes,
    lessonTitles,
    version: ipVersion,
    qualification: 'it-passport',
  });
  const result: Assessment[] = active.map((l) =>
    make(
      `${l.data.stableId}-check`,
      `${l.data.title}：理解度チェック`,
      'lesson',
      [
        ...(questionBank[l.data.stableId]?.lesson ?? []),
        ...(appliedBank[l.data.stableId] ?? []),
        ...(ipDepthBank[l.data.stableId] ?? []),
        ...(ipTextbookBank[l.data.stableId] ?? []),
        ...(ipLessonTransfer[l.data.stableId] ?? []),
        ...(applicationLessons[l.data.stableId] ?? []),
      ],
      l.data.unit,
    ),
  );
  for (const assessment of result) {
    const lessonId = assessment.id.slice(0, -'-check'.length);
    if (lessonId === ipReleaseDecisionId) {
      assessment.questions = ipReleaseQuestions;
      assessment.materials = ipReleaseMaterials;
      assessment.version = ipReleaseDecisionVersion;
    } else if (applicationLessons[lessonId]?.length) {
      assessment.version = ipApplicationVersion;
    } else if (ipLessonTransfer[lessonId]?.length) {
      assessment.version = ipLessonTransferVersion;
    } else if (ipTextbookBank[lessonId]?.length) {
      assessment.version = ipTextbookVersion;
    } else if (ipDepthBank[lessonId]?.length) {
      assessment.version = '2026-11-depth-v1';
    } else if (assessment.questions.some((question) => question.input === 'number' || question.input === 'text')) {
      assessment.version = '2026-11-applied-v1';
    }
  }
  const glossaries: Question[] = [];
  const reviews: Question[] = [];
  for (const u of units) {
    const members = active.filter((l) => l.data.unit === u.id);
    const terms = members.flatMap((l) =>
      l.data.glossary.map((g, i) => ({
        ...g,
        lesson: l.data.stableId,
        id: `${l.data.stableId}-term-${i + 1}`,
      })),
    );
    const questions = terms.map((g, i) => {
      const options = [
        g.term,
        ...terms
          .filter((t) => t.term !== g.term)
          .slice(0, 3)
          .map((t) => t.term),
      ];
      for (const fallback of ['SLA', '主キー', '損益分岐点', 'PDCA'])
        if (options.length < 4 && !options.includes(fallback)) options.push(fallback);
      const shift = i % 4;
      const rotated = [...options.slice(shift), ...options.slice(0, shift)];
      return {
        id: g.id,
        prompt: `次の説明に当てはまる用語はどれですか。\n${g.definition}`,
        options: rotated,
        answer: rotated.indexOf(g.term),
        explanation: `${g.term}：${g.definition}`,
        lesson: g.lesson,
        field: u.field,
      };
    });
    const review = members.flatMap((l) => questionBank[l.data.stableId]?.review ?? []);
    const withNewTerms = members.some((l) => applicationLessons[l.data.stableId]?.length && !questionBank[l.data.stableId] && l.data.glossary.length > 0);
    result.push({
      ...make(`ip-unit-${u.id}-glossary`, `${u.name}：用語確認テスト`, 'glossary', questions, u.id),
      version: withNewTerms ? ipApplicationVersion : ipVersion,
    });
    const transfer = unitTransferBank[u.id] ?? [];
    const application = (applicationReviews[u.id] ?? []).filter((q) => members.some((l) => l.data.stableId === q.lesson));
    result.push({
      ...make(`ip-unit-${u.id}-review`, `${u.name}：ユニット総合確認`, 'review', [...review, ...transfer, ...application], u.id),
      version: application.length ? ipApplicationVersion : transfer.length ? ipUnitReviewVersion : ipVersion,
    });
    glossaries.push(...questions);
    reviews.push(...review);
  }
  result.push({
    ...make('ip-glossary-all', 'ITパスポート：用語の総復習', 'glossary', glossaries),
    version: result.some((a) => a.kind === 'glossary' && a.version === ipApplicationVersion) ? ipApplicationVersion : ipVersion,
  });
  result.push({ ...make('ip-applied-review', 'ITパスポート：23ユニットの入力式総復習', 'review', appliedReview as Question[]), version: '2026-11-applied-review-v1' });
  result.push(make('ip-review-all', 'ITパスポート：3分野の総復習', 'review', reviews));
  result.push({
    ...make('ip-integrated-cases', 'ITパスポート：資料を読む3分野のケース演習', 'review', ipCaseQuestions),
    materials: ipCaseMaterials,
    version: '2026-11-cases-v1',
  });
  result.push(
    { ...make('ip-mock-01', 'ITパスポート：120分・100問の模擬試験', 'mock', mockQuestions, undefined, 120), version: ipMockVersions[0] },
    { ...make('ip-mock-02', 'ITパスポート：120分・100問の模擬試験 第2回', 'mock', mock02 as Question[], undefined, 120), version: ipMockVersions[1] },
  );
  // Changed question banks get a new assessment version; old attempts stay historical.
  // Formal mocks retain their separately verified original versions and question banks.
  for (const assessment of result) {
    if (assessment.kind === 'lesson') {
      const extra = ipUpgradeLessons[assessment.id.slice(0, -'-check'.length)] ?? [];
      if (extra.length) {
        assessment.questions = [...assessment.questions, ...extra];
        assessment.version = ipUpgradeVersion;
      }
    } else if (assessment.kind === 'glossary' && (assessment.id === 'ip-glossary-all'
      || (assessment.unit && upgradeManifest.changedGlossaryUnits.includes(assessment.unit)))) {
      assessment.version = ipUpgradeVersion;
    } else if (assessment.kind === 'review' && assessment.unit) {
      const extra = ipUpgradeReviews[assessment.unit] ?? [];
      if (extra.length) {
        assessment.questions = [...assessment.questions, ...extra];
        assessment.version = ipUpgradeVersion;
      }
    } else if (assessment.id === 'ip-review-all') {
      assessment.questions = [...assessment.questions, ...Object.values(ipUpgradeReviews).flat()];
      assessment.version = ipUpgradeVersion;
    }
  }
  return result;
}
