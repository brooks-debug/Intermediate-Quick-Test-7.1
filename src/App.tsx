import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Intermediate';
const TEST_UNIT = '7';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. I ________ study history at university if I get good exam results.'], options: ['will', '’ll', 'would'], correct: 0, explanation: 'The first conditional uses "will" (or "’ll") in the main clause for a realistic future possibility. Since "will" is a standard uncontracted form here, option A is correct.' },
        { id: 'g2', text: ['2. Do you really think you ________ happier if you had more money?'], options: ['be', 'will be', 'would be'], correct: 2, explanation: 'This is a second conditional sentence describing a hypothetical situation ("if you had"). Therefore, the main clause requires "would be".' },
        { id: 'g3', text: ['3. You ________ play the piano well until you practise for longer.'], options: ['wouldn’t', 'won’t', 'would'], correct: 1, explanation: 'We use the first conditional with "won’t" to state a future result that depends on the condition following "until" (practising for longer).' },
        { id: 'g4', text: ['4. The test ________ start until everybody is quiet.'], options: ['couldn’t', 'won’t', 'will'], correct: 1, explanation: 'The time word "until" connects a negative future consequence ("won’t start") to the required present condition ("is quiet").' },
        { id: 'g5', text: ['5. Could you phone Adriana before you ________ to lunch, please?'], options: ['will go', 'go', 'went'], correct: 1, explanation: 'In future time clauses starting with "before", "when", or "after", we use the present simple ("go"), not the future tense ("will go").' },
        { id: 'g6', text: ['6. If we ________ a lot of money, we’d buy a house in the country.'], options: ['had', 'have', 'will have'], correct: 0, explanation: 'The second conditional ("we’d buy") requires the past simple ("had") in the "if" clause to show it is a hypothetical scenario.' },
        { id: 'g7', text: ['7. ________ it’s really cold, we’ll have lunch outside tomorrow.'], options: ['When', 'If', 'Unless'], correct: 2, explanation: '"Unless" means "if not". The sentence logically means "If it is not really cold, we will have lunch outside."' },
        { id: 'g8', text: ['8. I won’t speak to her unless she ________.'], options: ['apologized', 'will apologize', 'apologizes'], correct: 2, explanation: 'After "unless" in a first conditional sentence, we must use the present simple ("apologizes") to talk about the future condition.' },
        { id: 'g9', text: ['9. They’re staying in a rented flat ________ they find a house to buy.'], options: ['before', 'until', 'when'], correct: 1, explanation: '"Until" correctly links the ongoing action (staying in a flat) to the specific point in time when it will end (finding a house).' },
        { id: 'g10', text: ['10. If I ________ you, I would look for a better-paid job.'], options: ['was', 'were', 'would be'], correct: 1, explanation: '"If I were you" is a fixed second conditional phrase used for giving advice. "Was" is sometimes used informally, but "were" is standard.' },
        { id: 'g11', text: ['11. What will we do ________ we can’t find their house?'], options: ['unless', 'when', 'if'], correct: 2, explanation: '"If" correctly introduces the condition that might cause a problem. "Unless" (if not) would reverse the logical meaning.' },
        { id: 'g12', text: ['12. If we don’t get to the concert early, we ________ get good seats.'], options: ['don’t', 'wouldn’t', 'won’t'], correct: 2, explanation: 'The first conditional uses the present simple in the "if" clause and "will" or "won’t" in the result clause.' },
        { id: 'g13', text: ['13. I wouldn’t say it if I ________ think it was true.'], options: ['didn’t', 'don’t', '’m not'], correct: 0, explanation: 'This is a second conditional sentence. The main clause uses "wouldn’t", so the "if" clause must use the past simple negative ("didn’t").' },
        { id: 'g14', text: ['14. If the taxi ________ come soon, we’re going to be late.'], options: ['isn’t', 'doesn’t', 'won’t'], correct: 1, explanation: 'In a first conditional "if" clause, we use the present simple auxiliary "doesn’t" to make the verb negative.' },
        { id: 'g15', text: ['15. She’ll be really pleased if she ________ the exam.'], options: ['passed', 'passes', 'will pass'], correct: 1, explanation: 'We never use "will" in the "if" clause of a first conditional. The present simple "passes" is correct.' },
        { id: 'g16', text: ['16. What ________ you do if you won the competition?'], options: ['do', 'will', 'would'], correct: 2, explanation: 'Because the "if" clause uses the past simple ("won"), this is a second conditional, requiring "would" in the main clause question.' },
        { id: 'g17', text: ['17. We’ll have something to eat ________ we get home.'], options: ['as soon', 'as soon as', 'as'], correct: 1, explanation: '"As soon as" is a time conjunction meaning immediately at the moment that something else happens.' },
        { id: 'g18', text: ['18. I’ll say goodnight to the children after I ________ cooking.'], options: ['finish', '’ll finish', 'finished'], correct: 0, explanation: 'In time clauses referring to the future (starting with after, when, before), we use the present simple ("finish").' },
        { id: 'g19', text: ['19. If you learnt Chinese you ________ get a job in Beijing.'], options: ['can', 'will', 'could'], correct: 2, explanation: 'This is a second conditional sentence ("learnt"). "Could" is the past form of "can", serving as the conditional modal here.' },
        { id: 'g20', text: ['20. Let me know as soon as Katie ________.'], options: ['will arrive', 'is arriving', 'arrives'], correct: 2, explanation: 'After the time conjunction "as soon as" referring to the future, we use the present simple ("arrives").' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) A, B, or C to complete the sentences with education words.\nb Tick (✓) A, B, or C to complete the sentences.\nc Tick (✓) the correct word(s) for the definitions, A, B, or C.',
      questions: [
        { id: 'v1', text: ['1. We like our new ________. He’s strict but fair.'], options: ['head teacher', 'discipline', 'subject'], correct: 0, explanation: 'A "head teacher" is a person in charge of a school. Discipline and subject are not people.' },
        { id: 'v2', text: ['2. She’s completely honest. She never ________ in exams.'], options: ['fails', 'cheats', 'studies'], correct: 1, explanation: 'To "cheat" means to act dishonestly to gain an advantage. This contrasts directly with being "completely honest".' },
        { id: 'v3', text: ['3. This semester, we are learning about mountains in our ________ lessons.'], options: ['geography', 'IT', 'maths'], correct: 0, explanation: '"Geography" is the study of the physical features of the earth, such as mountains.' },
        { id: 'v4', text: ['4. I wouldn’t like to go to a ________ school. I like living at home.'], options: ['state', 'boarding', 'primary'], correct: 1, explanation: 'A "boarding" school is one where students live on campus during the term. This directly contrasts with "living at home".' },
        { id: 'v5', text: ['5. We never ________ in school – we’re never noisy and we’re always polite to the teacher.'], options: ['study', 'cheat', 'misbehave'], correct: 2, explanation: '"Misbehave" means to behave badly. Being quiet and polite are the opposite of misbehaving.' },
        { id: 'v6', text: ['6. I ________ a lot before exams so I can get good marks.'], options: ['fail', 'revise', 'cheat'], correct: 1, explanation: '"Revise" means to study your course material again to prepare for an examination.' },
        { id: 'v7', text: ['7. He was ________ from secondary school and had to have lessons at home.'], options: ['punished', 'expelled', 'failed'], correct: 1, explanation: '"Expelled" means formally forced to leave a school permanently, which explains why he had to learn at home.' },
        { id: 'v8', text: ['8. My dad doesn’t ________ to school.'], options: ['allow me to cycle', 'allow my to cycle', 'to cycle allow me'], correct: 0, explanation: 'The correct verb pattern is "allow + object + to + infinitive" ("allow me to cycle").' },
        { id: 'v9', text: ['9. I’m going to ________ my school-leaving exam next week.'], options: ['take', 'make', 'pass'], correct: 0, explanation: 'The correct English collocation is to "take" an exam (or "sit" an exam). You do not "make" an exam.' },
        { id: 'v10', text: ['10. In Britain, children begin ________ school when they are 11 years old.'], options: ['kindergarten', 'secondary', 'nursery'], correct: 1, explanation: '"Secondary" school in the UK typically begins at age 11. Nursery and kindergarten are for much younger children.' },
        { id: 'v11', text: ['11. Jenny’s new house is in ________.'], options: ['the ground floor', 'the country', 'the coast'], correct: 1, explanation: 'We say a house is "in the country" (meaning rural areas). We would say "on the coast" or "on the ground floor".' },
        { id: 'v12', text: ['12. We keep a lot of our old stuff in boxes in the ________.'], options: ['basement', 'ground floor', 'top floor'], correct: 0, explanation: 'A "basement" is a room below ground level commonly used for storage.' },
        { id: 'v13', text: ['13. In summer they have barbecues on the ________.'], options: ['path', 'entrance', 'patio'], correct: 2, explanation: 'A "patio" is a paved outdoor area adjoining a house, typically used for dining or barbecues.' },
        { id: 'v14', text: ['14. They always have ________ fire in the living room in winter.'], options: ['a wooden', 'a chimney', 'an open'], correct: 2, explanation: '"An open fire" is the standard collocation for a traditional domestic fire burning in a hearth.' },
        { id: 'v15', text: ['15. The rooms are really big, so the whole apartment feels very ________.'], options: ['spacious', 'modern', 'light'], correct: 0, explanation: '"Spacious" means having ample space, which directly relates to the rooms being "really big".' },
        { id: 'v16', text: ['16. you can go through this to reach a front garden or entrance'], options: ['chimney', 'gate', 'fireplace'], correct: 1, explanation: 'A "gate" is a hinged barrier used to close an opening in a wall, fence, or hedge.' },
        { id: 'v17', text: ['17. the top part of the inside of a room'], options: ['ceiling', 'roof', 'top floor'], correct: 0, explanation: 'The "ceiling" is the upper interior surface of a room. The roof is the exterior cover of a building.' },
        { id: 'v18', text: ['18. smoke comes out of this'], options: ['balcony', 'chimney', 'roof'], correct: 1, explanation: 'A "chimney" is a vertical pipe that conducts smoke and gases up from a fire or furnace.' },
        { id: 'v19', text: ['19. an area far from the city centre'], options: ['suburb', 'location', 'cottage'], correct: 0, explanation: 'A "suburb" is an outlying residential district of a city.' },
        { id: 'v20', text: ['20. the highest level of a block of flats'], options: ['first floor', 'ground floor', 'top floor'], correct: 2, explanation: 'The "top floor" simply refers to the uppermost level of any multi-story building.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['f<b>u</b>ll', 'p<b>u</b>t', 'st<b>u</b>dy'], correct: 2, explanation: '"Study" has the short /ʌ/ (uh) vowel sound. "Full" and "put" both share the short /ʊ/ sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['<b>u</b>niversity', 'r<b>u</b>les', 'st<b>u</b>dent'], correct: 1, explanation: '"Rules" uses the long /uː/ (oo) sound. "University" and "student" both begin with the /juː/ (yoo) sound.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['r<b>u</b>de', 'tr<b>ue</b>', 'p<b>u</b>pil'], correct: 2, explanation: '"Pupil" uses the /juː/ (yoo) sound. "Rude" and "true" both share the long /uː/ (oo) sound.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['firepla<b>c</b>e', 'spe<b>c</b>ial', 'musi<b>c</b>ian'], correct: 0, explanation: 'The "c" in "fireplace" makes the /s/ sound. In "special" and "musician", the "c" makes the /ʃ/ (sh) sound.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['ed<b>u</b>cation', 'res<b>u</b>lt', 'm<b>u</b>sic'], correct: 1, explanation: '"Result" uses the short /ʌ/ (uh) sound. "Education" and "music" both feature the /juː/ (yoo) or /ʊ/ sound components.' },
        { id: 'p6', text: ['6. Which is the stressed syllable?'], options: ['<b>MIS</b>|be|have', 'mis|<b>BE</b>|have', 'mis|be|<b>HAVE</b>'], correct: 2, explanation: 'The word "misbehave" has its primary stress on the third syllable (mis-be-HAVE).' },
        { id: 'p7', text: ['7. Which is the stressed syllable?'], options: ['<b>SE</b>|con|dary', 'se|<b>CON</b>|dary', 'se|con|<b>DARY</b>'], correct: 0, explanation: 'The word "secondary" is stressed on the first syllable (SE-con-dary).' },
        { id: 'p8', text: ['8. Which is the stressed syllable?'], options: ['<b>BI</b>|ol|o|gy', 'bi|<b>OL</b>|o|gy', 'bi|ol|o|<b>GY</b>'], correct: 1, explanation: 'The word "biology" is stressed on the second syllable (bi-OL-o-gy).' },
        { id: 'p9', text: ['9. Which is the stressed syllable?'], options: ['<b>BAL</b>|co|ny', 'bal|<b>CO</b>|ny', 'bal|co|<b>NY</b>'], correct: 0, explanation: 'The word "balcony" is stressed on the first syllable (BAL-co-ny).' },
        { id: 'p10', text: ['10. Which is the stressed syllable?'], options: ['<b>SE</b>|mes|ter', 'se|<b>MES</b>|ter', 'se|mes|<b>TER</b>'], correct: 1, explanation: 'The word "semester" is stressed on the second syllable (se-MES-ter).' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}