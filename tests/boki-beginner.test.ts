import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'yaml';
import { beginnerAssessments, beginnerBank, beginnerLessonIds, beginnerLegacyIds, beginnerVersion, beginnerUnit1Version, beginnerUnit2Version, beginnerUnit3Version, beginnerLaterVersion, beginnerMockVersion, beginnerReaderReviewVersion, beginnerWorkload, beginnerLessonQuestions, beginnerUpgradeVersion, beginnerUpgradeReviews } from '../src/data/boki-beginner';
import historicalTermIds from '../src/data/bb-term-identifiers.json';
import { bokiAssessments } from '../src/data/bookkeeping';
import { gradeAttempt, newAttempt, practicePoints, remainingSeconds, compatibleAttempt, assessmentMaterialIssues, isCorrect, type Question } from '../src/lib/assessment';
import { emptyData, validateData, mergeData } from '../src/lib/storage';
import { selectCourseLessons } from '../src/lib/course-progress';
import oldBank from '../src/data/boki-questions.json';
import oldMocks from '../src/data/boki-mock.json';
import reviewWitnesses from '../docs/boki-beginner/review-arithmetic-witnesses.json';
import lessonWitnesses from '../docs/boki-beginner/lesson-arithmetic-witnesses.json';
import ledgerWitnesses from '../docs/boki-beginner/mock-ledger-witnesses.json';
import scope from '../src/data/boki-beginner-coverage.json';

const entries=readdirSync('src/content/lessons').filter(n=>n.endsWith('.md')).map(n=>{
  const raw=readFileSync('src/content/lessons/'+n,'utf8');
  return {data:parse(raw.split('---')[1]!),body:raw.split('---').slice(2).join('---')};
});
const rows=entries.filter(l=>l.data.qualification==='boki-beginner'&&!l.data.archived).sort((a,b)=>a.data.order-b.data.order);
const assessments=bokiAssessments(entries).filter(a=>a.qualification==='boki-beginner');

test('expanded chapters preserve historical term identities and provide real same-page explanations',()=>{
  assert.equal(rows.length,32);
  const terms=assessments.find(a=>a.id==='boki-beginner-terms-all')!;
  assert.equal(terms.version,beginnerUpgradeVersion);
  assert.equal(new Set(terms.questions.map(q=>q.id)).size,terms.questions.length);
  for(const [term,id] of Object.entries(historicalTermIds)){
    assert.equal(terms.questions.find(q=>q.options[q.answer]===term)?.id,id,term);
  }
  const ambiguousPairs=[['支払期日','満期日'],['照合','残高の照合'],['得意先元帳','売掛金元帳'],
    ['仕入先元帳','買掛金元帳'],['補助元帳','補助簿'],['補助元帳','得意先元帳'],['消込み','決済']];
  for(const q of terms.questions)for(const pair of ambiguousPairs){
    if(pair.includes(q.options[q.answer]!))assert.ok(!q.options.includes(pair.find(t=>t!==q.options[q.answer])!),q.id);
  }
  assert.equal(compatibleAttempt(terms,newAttempt({...terms,version:beginnerVersion},'practice')),false);
  for(const lesson of rows){
    assert.ok(lesson.data.inlineGlossary.length>0,lesson.data.stableId);
    for(const entry of lesson.data.inlineGlossary){
      assert.ok(lesson.body.includes('href="#lesson-term-'+entry.id+'"'),lesson.data.stableId+': '+entry.term);
      assert.ok(entry.definition || lesson.data.glossary.some((g:{term:string;definition:string})=>g.term===entry.term&&g.definition),entry.term);
    }
    assert.ok(lesson.body.includes('id="'+lesson.data.stableId+'-visual-lab"'),lesson.data.stableId);
    assert.equal([...lesson.body.matchAll(/data-bb-lab-state="[^"]+"/g)].length,3,lesson.data.stableId);
  }
});

test('all current scope is mapped to detailed teaching and independently assessed objectives',()=>{
  assert.deepEqual(rows.map(l=>l.data.stableId),beginnerLessonIds);
  assert.equal(scope.length,46);
  for(const row of rows){
    const id=row.data.stableId;
    assert.equal(row.data.objectives.length,3,id);
    if (id==='bb2-opening-balances') {
      const quiz=assessments.find(a=>a.id===id+'-check')!;
      const review=assessments.find(a=>a.id==='boki-beginner-unit-6-review')!;
      for(let i=0;i<3;i++){
        assert.ok(row.body.includes('id="objective-'+(i+1)+'"'));
        assert.ok(row.body.includes('id="worked-'+(i+1)+'"'));
        assert.ok(quiz.questions.some(q=>q.objectives?.includes(i)));
        assert.ok(review.questions.some(q=>q.lesson===id&&q.objectives?.includes(i)));
      }
      assert.equal(row.data.inlineGlossary.length,4);
      continue;
    }
    if (id==='bb2-foundations-case') {
      assert.ok(row.body.includes('<figure') && row.body.includes('別の店の資料で自分で解く'));
      continue;
    }
    if (id === 'bb2-sales-returns' || id === 'bb2-trade-case') {
      assert.ok(row.body.includes('<figure'), id);
      const check = assessments.find(a => a.id === id + '-check')!;
      const review = assessments.find(a => a.id === 'boki-beginner-unit-2-review')!;
      for (let i = 0; i < row.data.objectives.length; i++) {
        assert.ok(check.questions.some(q => q.objectives?.includes(i)), id);
        assert.ok(review.questions.some(q => (q.lesson === id && q.objectives?.includes(i)) || q.targetObjectives?.[id]?.includes(i)), id);
      }
      continue;
    }
    // A prose guard, not a claim that character count proves educational completeness.
    // Ignore CRLF/LF, markup and link text so Windows and Linux measure the same content.
    const teaching=row.body.split(/###? 公式資料/)[0]!.replace(/\r\n/g,'\n')
      .replace(/^#{1,6}[^\n]*$/gm,'').replace(/<[^>]*>/g,'')
      .replace(/\[[^\]]*\]\([^)]*\)/g,'').replace(/\s/g,'');
    assert.ok(teaching.length>=3500,`${id}: substantive teaching text`);
    for(let i=1;i<=3;i++){
      assert.ok(row.body.includes(`id="objective-${i}"`),`${id}: objective ${i}`);
      assert.ok(row.body.includes(`id="worked-${i}"`),`${id}: worked ${i}`);
      assert.ok(beginnerLessonQuestions(id).some(q=>q.objectives?.includes(i-1)),`${id}: independent exercise for objective ${i}`);
    }
    assert.ok(beginnerLessonQuestions(id).length>=8,id);
    assert.ok(row.data.glossary.length>=4,id);
    const review=assessments.find(a=>a.id===`boki-beginner-unit-${row.data.unit}-review`)!;
    for(let i=0;i<row.data.objectives.length;i++)assert.ok(
      review.questions.some(q=>(q.lesson===id&&q.objectives?.includes(i))||q.targetObjectives?.[id]?.includes(i)),
      `${id}: related unit review for objective ${i+1}`,
    );
  }
  for(const competency of scope) for(const id of competency.lessons) assert.ok(rows.some(l=>l.data.stableId===id),competency.id);
  const work=beginnerWorkload(rows);
  assert.equal(work.lessonMinutes,rows.reduce((sum,l)=>sum+l.data.minutes,0));
  assert.ok(work.total>work.lessonMinutes+200);
});

test('new work does not inherit old completions or erase bookmarks and historical scores',()=>{
  const old=emptyData();
  for(const id of beginnerLegacyIds)old.records[id]={status:'completed',bookmarked:true,attempts:2,updatedAt:'2026-10-25T00:00:00Z'};
  const legacy={...assessments.find(a=>a.id==='boki-beginner-unit-1-review')!,version:'boki-2026-v1'};
  const attempt=newAttempt(legacy,'practice',Date.parse('2026-10-25T00:00:00Z'));
  old.assessments[legacy.id]=[attempt];
  const restored=validateData(JSON.parse(JSON.stringify(old)));
  const course=selectCourseLessons(entries.map(l=>({id:l.data.stableId,qualification:l.data.qualification,archived:l.data.archived})), 'boki-beginner');
  assert.equal(course.length,beginnerLessonIds.length);
  assert.equal(course.filter(l=>restored.records[l.id]?.status==='completed').length,0);
  assert.equal(Object.values(restored.records).filter(r=>r.bookmarked).length,4);
  assert.ok(!compatibleAttempt(assessments.find(a=>a.id===legacy.id)!,attempt));
  const incoming=emptyData();incoming.records['bb2-cash']={status:'studying',bookmarked:false,attempts:0,updatedAt:'2026-10-28T00:00:00Z'};
  const merged=validateData(JSON.parse(JSON.stringify(mergeData(restored,incoming))));
  assert.ok(merged.records['bb-foundation']?.bookmarked);
  assert.equal(merged.records['bb2-cash']?.status,'studying');
  assert.deepEqual(merged.assessments[legacy.id],[attempt]);
  for(const id of beginnerLegacyIds){
    assert.ok(entries.find(l=>l.data.stableId===id)?.data.archived);
    assert.ok(assessments.find(a=>a.id===`${id}-check`));
  }
});

test('two complete independent mock forms retain 40-minute absolute deadlines and100-point scoring',()=>{
  const lessonPrompts=new Set(Object.values(beginnerBank).flat().map(q=>q.prompt));
  const seen=new Set<string>();
  for(const id of ['bb2-mock-a','bb2-mock-b']){
    const a=assessments.find(a=>a.id===id)!;
    assert.equal(a.version,beginnerMockVersion);assert.equal(a.minutes,40);
    assert.equal(compatibleAttempt(a,newAttempt({...a,version:beginnerVersion},'timed')),false);assert.equal(a.questions.length,30);
    assert.deepEqual(assessmentMaterialIssues(a),[]);
    for(const q of a.questions){assert.ok(!seen.has(q.prompt));assert.ok(!lessonPrompts.has(q.prompt));seen.add(q.prompt);assert.equal(q.input,undefined);}
    assert.deepEqual([...new Set(a.questions.map(q=>q.group))].map(group=>a.questions.filter(q=>q.group===group).reduce((s,q)=>s+(q.points??1),0)),[30,40,30]);
    const t=newAttempt(a,'timed',1000);assert.equal(remainingSeconds(t,1000),2400);
    const resumed=validateData({...emptyData(),assessments:{[id]:[t]}}).assessments[id]![0]!;
    assert.equal(resumed.deadline,t.deadline);assert.equal(remainingSeconds(resumed,2401001),0);
    for(const q of a.questions)t.answers[q.id]=q.answer;
    const graded=gradeAttempt(a,t,2401000);assert.equal(practicePoints(a,graded),100);assert.equal(graded.score,30);
    t.answers[a.questions[0]!.id]=(a.questions[0]!.answer+1)%4;
    assert.equal(practicePoints(a,gradeAttempt(a,t,2401000)),97);
  }
  assert.equal(assessments.find(a=>a.id==='boki-beginner-mock')!.kind,'review','old mini-test must not be counted as a full mock');
});

test('mock monthly answer vectors agree with recomputed double-entry ledgers and two-way profits',()=>{
  for(const form of ['a','b'] as const){
    const data=ledgerWitnesses[form];const balances:Record<string,number>={...data.opening};
    assert.equal(Object.values(balances).reduce((s,v)=>s+v,0),0);
    for(const [title,debits,credits] of data.events as [string,Record<string,number>,Record<string,number>][]){
      assert.equal(Object.values(debits).reduce((s,v)=>s+v,0),Object.values(credits).reduce((s,v)=>s+v,0),title);
      for(const [k,v] of Object.entries(debits))balances[k]=(balances[k]??0)+v;
      for(const [k,v] of Object.entries(credits))balances[k]=(balances[k]??0)-v;
    }
    const assets=['現金','普通預金','売掛金','繰越商品','備品','土地','未収入金','前払金','仮払消費税'].reduce((s,k)=>s+(balances[k]??0),0)+(balances['減価償却累計額']??0);
    const liabilities=-['買掛金','借入金','電子記録債務','未払固定資産税','前受金','仮受消費税'].reduce((s,k)=>s+(balances[k]??0),0);
    const capital=-(balances['資本金']??0);
    const revenue=-['売上','受取利息','固定資産売却益'].reduce((s,k)=>s+(balances[k]??0),0);
    const expense=['仕入','支払家賃','支払手数料','減価償却費','租税公課','支払利息','旅費交通費'].reduce((s,k)=>s+(balances[k]??0),0);
    const profit=revenue-expense;assert.equal(assets-liabilities-capital,profit);
    const expected=form==='a'
      ?[balances['現金'],balances['普通預金'],balances['売掛金'],-balances['買掛金']!,capital,-balances['仮受消費税']!-balances['仮払消費税']!,balances['備品']!+balances['減価償却累計額']!,assets,liabilities,-profit]
      :[balances['売掛金'],-balances['電子記録債務']!,balances['現金'],-balances['固定資産売却益']!,balances['未収入金'],balances['普通預金'],assets,liabilities,-balances['仮受消費税']!-balances['仮払消費税']!,profit];
    const a=assessments.find(a=>a.id===`bb2-mock-${form}`)!;
    const amount=(value:number)=>value.toLocaleString('en-US');
    const groups=data.events as [string,Record<string,number>,Record<string,number>][];
    const debit=(key:string)=>Math.max(data.opening[key as keyof typeof data.opening] ?? 0,0)+groups.reduce((s,[,dr])=>s+(dr[key]??0),0);
    const credit=(key:string)=>Math.max(-(data.opening[key as keyof typeof data.opening] ?? 0),0)+groups.reduce((s,[,,cr])=>s+(cr[key]??0),0);
    a.questions.slice(20).forEach((q,i)=>{
      const option=q.options[q.answer]!;
      if (form==='a' && i===0) {
        assert.equal(option,[amount(balances['現金']!),amount(debit('現金')),amount(credit('現金')),'—'].join('｜'));
      } else if (form==='a' && i===5) {
        assert.equal(option,'未払固定資産税'+amount(-balances['未払固定資産税']!)+'円、消費税の差額'+amount(expected[i]!)+'円');
      } else if (form==='b' && i===1) {
        assert.equal(option,'買掛金 '+[debit('買掛金'),credit('買掛金'),-balances['買掛金']!].map(amount).join('・')+'／電子記録債務 '+amount(expected[i]!));
      } else if (form==='b' && i===2) {
        assert.equal(option,'月末'+amount(expected[i]!)+'円、'+amount(data.opening['現金']-balances['現金']!)+'円の減少');
      } else if (form==='b' && i===9) {
        assert.equal(option,'利益'+amount(profit)+'円。誤記すると利益が6,000円少なくなるが、試算表の左右の合計は一致する');
      } else {
        assert.ok(option.startsWith(amount(expected[i]!)+'円'),q.id);
      }
    });
  }
});

test('all review numeric answers have independently expressed arithmetic witnesses and honest reuse counts',()=>{
  const questionMap=new Map(assessments.flatMap(a=>a.questions.map(q=>[q.id,q] as const)));
  for(const [id,w] of Object.entries(reviewWitnesses)){
    assert.match(w.formula,/^[\d.()+*/\s-]+$/);
    const calculated=Function(`"use strict"; return (${w.formula});`)() as number;
    assert.equal(calculated,w.value,id);
    assert.ok(isCorrect(questionMap.get(id)!,String(calculated)),id);
  }
  const cumulative=assessments.find(a=>a.id==='boki-beginner-review-all')!;
  assert.equal(cumulative.questions.filter(q=>q.id.startsWith('bb2-cumulative-')).length,12);
  assert.equal(cumulative.questions.filter(q=>!q.id.startsWith('bb2-cumulative-')).length,12);
});

test('all numeric lesson answers retain the independent reviewer arithmetic witnesses',()=>{
  const numeric=Object.values(beginnerBank).flat().filter(q=>q.input==='number');
  assert.equal(numeric.length,47);
  assert.equal(Object.keys(lessonWitnesses).length,numeric.length);
  for(const q of numeric){
    const witness=lessonWitnesses[q.id as keyof typeof lessonWitnesses];
    assert.ok(witness,q.id);
    assert.match(witness.formula,/^[\d.()+*/\s-]+$/);
    const calculated=Function(`"use strict"; return (${witness.formula});`)() as number;
    assert.equal(calculated,witness.value,q.id);
    assert.ok(isCorrect(q,String(calculated)),q.id);
  }
});

test('beginner registration is deterministic and never resets unrelated assessments',()=>{
  assert.deepEqual(bokiAssessments([...entries].reverse()),bokiAssessments(entries));
  const direct=beginnerAssessments(entries,oldBank as Record<string,Question[]>,oldMocks['boki-beginner-mock'] as Question[]);
  assert.deepEqual(direct,assessments);
  assert.ok(bokiAssessments(entries).filter(a=>a.qualification!=='boki-beginner'&&a.qualification!=='cost-beginner'&&a.qualification!=='boki-3').every(a=>a.version==='boki-2026-v1'));
});

test('reviewed glossary questions distinguish overlapping categories and monthly change from ending balance',()=>{
  const terms=assessments.find(a=>a.id==='boki-beginner-terms-all')!.questions;
  assert.equal(terms.length,new Set(rows.flatMap(l=>l.data.glossary.map((g:{term:string})=>g.term))).size);
  for(const [term,excluded] of Object.entries({
    '補助簿':['得意先元帳','仕入先元帳'], '回収':['決済'], '決済手数料':['支払手数料'],
    '残代金':['未払金','未収入金'],
  })){
    const q=terms.find(q=>q.options[q.answer]===term)!;
    assert.ok(q,term);
    for(const alternative of excluded)assert.ok(!q.options.includes(alternative),`${term}: ${alternative}`);
  }
  const change=terms.find(q=>q.options[q.answer]==='資本金の月次増減')!;
  assert.ok(change.prompt.includes('月末残高は月初資本金にこの増減額を加えて'));
  for(const q of terms){assert.equal(new Set(q.options).size,4,q.id);assert.ok(!q.prompt.includes('。。'),q.id);}
});

test('textbook lesson practice retains its original assessment identities',()=>{
  const unique = new Set(Object.values(beginnerBank).flat().map(q=>q.id));
  const prompts = new Set(Object.values(beginnerBank).flat().map(q=>q.prompt));
  for(const id of beginnerLessonIds){
    const original = beginnerBank[id] ?? [];
    const definition = assessments.find(a=>a.id===id+'-check')!;
    assert.equal(definition.version,beginnerUpgradeVersion,id);
    assert.deepEqual(definition.questions.slice(0,original.length),original,id);
    assert.ok(definition.questions.length>original.length,id);
    if(original.length) assert.equal(compatibleAttempt(definition,newAttempt({...definition,version:beginnerVersion,questions:original},'practice')),false,id);
    for(const q of definition.questions.slice(original.length)){
      assert.equal(q.lesson,id,q.id);
      assert.ok(!unique.has(q.id)&&!prompts.has(q.prompt),q.id);
      unique.add(q.id);
      prompts.add(q.prompt);
      if(q.input) {
        assert.ok(q.accepted?.[0],q.id);
        assert.equal(isCorrect(q,q.accepted![0]!),true,q.id);
        assert.equal(isCorrect(q,''),false,q.id);
      } else {
        assert.equal(new Set(q.options).size,4,q.id);
        assert.ok(q.options[q.answer],q.id);
      }
    }
  }
  const synthesis = assessments.find(a=>a.id==='bb2-foundations-case-check')!;
  assert.deepEqual(synthesis.questions.filter(q=>q.input==='number'&&!q.id.startsWith('bb-upgrade-')).map(q=>Number(q.accepted![0])),[32000-7000-12000,42000-9000-500,(122000-38000)-(95000-30000)-10000,16000]);
  const lab = assessments.find(a=>a.id==='bb2-integration-check')!;
  const profit = lab.questions.find(q=>q.id==='bb2-integration-lab-profit')!;
  assert.equal(Number(profit.accepted?.[0]),(30000-10000+14000+10000-2000)-30000);
  const split = lab.questions.find(q=>q.id==='bb2-integration-lab-journal')!;
  assert.deepEqual(split.journal?.debits.map(row=>row.amount),[2000,3500-2000]);
});

test('Unit 1 shared repair-shop review checks cash, assets and profit independently and preserves former attempts',()=>{
  const review = assessments.find(a=>a.id==='boki-beginner-unit-1-review')!;
  assert.equal(review.version,beginnerReaderReviewVersion);
  assert.deepEqual(assessmentMaterialIssues(review),[]);
  const added = review.questions.filter(q=>q.id.startsWith('bb1-review-repair-'));
  assert.equal(added.length,6);
  const cash = 31000+8000+5000-6000-3000;
  const bank = 44000+10000-7000-600;
  const receivables = 17000+33000-5000-10000;
  const assets = cash+bank+receivables;
  const ownerEquity = assets-(24000-7000);
  const openingEquity = 31000+44000+17000-24000;
  assert.equal(ownerEquity-openingEquity-8000+3000,33000-6000-600);
  for(const [id,expected] of Object.entries({
    assets, funds:cash+bank-31000-44000, profit:33000-6000-600,
  })) assert.ok(isCorrect(added.find(q=>q.id==='bb1-review-repair-'+id)!,String(expected)),id);
  const previous = newAttempt({...review,version:beginnerVersion,questions:review.questions.slice(0,-6)},'practice');
  const data = emptyData();
  data.assessments[review.id] = [previous];
  const restored = validateData(JSON.parse(JSON.stringify(data)));
  assert.deepEqual(restored.assessments[review.id],[previous]);
  assert.equal(compatibleAttempt(review,previous),false);
});

test('Unit 2 cutoff documents reconcile supplier and bank balances without double-counting next month',()=>{
  const review = assessments.find(a=>a.id==='boki-beginner-unit-2-review')!;
  assert.equal(review.version,beginnerReaderReviewVersion);
  assert.deepEqual(assessmentMaterialIssues(review),[]);
  const added = review.questions.filter(q=>q.id.startsWith('bb2-review-cutoff-'));
  assert.equal(added.length,6);
  const get=(id: string)=>added.find(q=>q.id==='bb2-review-cutoff-'+id)!;
  assert.ok(isCorrect(get('net-purchases'),String(32000+1800-5000)));
  assert.ok(isCorrect(get('bank'),String(55000-9000)));
  const supplierTotal=21000+32000-5000+15000-9000;
  const incompleteLedger=supplierTotal+9000;
  assert.equal(get('supplier-ledger').options[get('supplier-ledger').answer],
    '仕入先元帳計'+supplierTotal.toLocaleString('en-US')+'円、総勘定元帳'+incompleteLedger.toLocaleString('en-US')+'円');
  assert.equal(get('vouchers').options[get('vouchers').answer],
    '出金1,800円、振替'+(32000+5000+9000).toLocaleString('en-US')+'円');
  const previous = newAttempt({...review,version:'bb-2026-unit2-v1',questions:review.questions.slice(0,-6)},'practice');
  const data = emptyData();
  data.assessments[review.id] = [previous];
  assert.deepEqual(validateData(JSON.parse(JSON.stringify(data))).assessments[review.id],[previous]);
  assert.equal(compatibleAttempt(review,previous),false);
});

test('Unit 3 shared settlement separates advances, trade balances, card fees and equipment obligations',()=>{
  const review=assessments.find(a=>a.id==='boki-beginner-unit-3-review')!;
  assert.equal(review.version,beginnerReaderReviewVersion);
  assert.deepEqual(assessmentMaterialIssues(review),[]);
  const added=review.questions.filter(q=>q.id.startsWith('bb3-review-'));
  assert.equal(added.length,6);
  for(const [suffix,expected] of Object.entries({
    customer:31000-7000-10000,supplier:44000-9000-14000,equipment:48000-12000,'card-remaining':60000-42000,
  })) assert.ok(isCorrect(added.find(q=>q.id==='bb3-review-'+suffix)!,String(expected)),suffix);
  const card=added.find(q=>q.id==='bb3-review-card')!;
  assert.deepEqual(card.journal?.debits.map(row=>row.amount),[42000-1260,1260]);
  const previous=newAttempt({...review,version:beginnerVersion,questions:review.questions.slice(0,-6)},'practice');
  const data=emptyData();
  data.assessments[review.id]=[previous];
  assert.deepEqual(validateData(JSON.parse(JSON.stringify(data))).assessments[review.id],[previous]);
  assert.equal(compatibleAttempt(review,previous),false);
});

test('Units 4–6 attach the new shared materials and score the new original review questions',()=>{
  for(const [unit,count,id,answer] of [
    [4,19,'review-u4-loan',60000+40000-17000],
    [5,18,'review-u5-book',95000+5000-2500],
    [6,20,'review-u6-totals',182000+44000+24200+12000+8000+7000],
  ] as const){
    const review=assessments.find(a=>a.id==='boki-beginner-unit-'+unit+'-review')!;
    assert.equal(review.version,beginnerReaderReviewVersion);
    assert.equal(review.questions.length,count+(unit===6 ? 4 : 1)+(beginnerUpgradeReviews[unit]?.length ?? 0));
    assert.deepEqual(assessmentMaterialIssues(review),[]);
    const question=review.questions.find(q=>q.id==='bb-full-'+id)!;
    assert.ok(question.materialIds?.length);
    assert.ok(isCorrect(question,String(answer)));
  }
});

test('new unit cases match independent arithmetic and older results stay as stored',()=>{
  const expected=[141000-39000-76000-12000+4000,10000+31000-4000-12600,37500*(1-0.02)+12400,211000-11100-3250,105000+46000-29500-5200,3200+3900-650-1900-2100];
  const oldVersions=[beginnerUnit1Version,beginnerUnit2Version,beginnerUnit3Version,beginnerLaterVersion,beginnerLaterVersion,beginnerLaterVersion];
  for(const [index,value] of expected.entries()){
    const unit=index+1;
    const review=assessments.find(a=>a.id==='boki-beginner-unit-'+unit+'-review')!;
    const q=review.questions.find(q=>q.id==='bb2-reader-review-'+unit)!;
    assert.ok(isCorrect(q,String(value)),q.id);
    assert.equal(isCorrect(q,String(value+1)),false,q.id);
    const prior=newAttempt({...review,version:oldVersions[index]!,questions:review.questions.filter(q=>!q.id.startsWith('bb2-reader-'))},'practice');
    const state=emptyData();
    state.assessments[review.id]=[prior];
    assert.deepEqual(validateData(JSON.parse(JSON.stringify(state))).assessments[review.id],[prior]);
    assert.equal(compatibleAttempt(review,prior),false);
  }
  const latest=assessments.find(a=>a.id==='boki-beginner-unit-6-review')!;
  for(const [key,expected] of [['turnover',165000-127500],['settlement',33000+42500-2000-38500],['cutoff',18000+9400+11600]] as const){
    assert.ok(isCorrect(latest.questions.find(q=>q.id==='bb2-reader-month-'+key)!,String(expected)),key);
  }
});
