// Registry of the free courses that run on the learning engine.
// Adding a course = one content file (COURSE + MODULES), one entry here, and one row in learn_course_requirements.
import * as fundamentals from './aiFundamentals';
import * as gemini from './geminiCourse';
import * as digital from './digitalLiteracy';
import * as chatgpt from './chatgptCourse';
import * as metaAi from './metaAiCourse';
import * as marketing from './digitalMarketing';
import * as staySafe from './staySafeCourse';
import * as getHired from './getHiredCourse';
import * as studySmarter from './studySmarterCourse';
import * as smallBusiness from './smallBusinessCourse';
import * as teachers from './teachersCourse';
import * as farming from './farmingCourse';
import * as familyMoney from './familyMoneyCourse';
import * as officeSkills from './officeSkillsCourse';
import * as shortVideos from './shortVideosCourse';
import * as smartphone from './smartphoneCourse';
import * as healthyFamily from './healthyFamilyCourse';
import * as parents from './parentsCourse';
import * as lettersForms from './lettersFormsCourse';
import * as essaysResearch from './essaysResearchCourse';
import * as languages from './languagesCourse';
import * as presentations from './presentationsCourse';
import * as businessPlan from './businessPlanCourse';
import * as customerService from './customerServiceCourse';
import * as earnWithAi from './earnWithAiCourse';
import * as aiTools from './aiToolsCourse';
import * as clinics from './clinicsCourse';
import * as familyEvents from './familyEventsCourse';
import * as posters from './postersCourse';
import * as grants from './grantsCourse';
import * as accountants from './accountantsCourse';
import * as legalAssistants from './legalAssistantsCourse';
import * as journalists from './journalistsCourse';
import * as website from './websiteCourse';
import * as automate from './automateCourse';
import type { CourseItem, CourseModuleDef } from './aiFundamentals';

export type CourseInfo = typeof fundamentals.COURSE;

export interface CourseDef {
    slug: string;
    COURSE: CourseInfo;
    MODULES: CourseModuleDef[];
    ALL_ITEMS: CourseItem[];
    REQUIRED_ITEM_IDS: string[];
    lessonCount: number;
    /** the fundamentals course keeps its launch gate and live classes; new courses are open from day one */
    launchGate: boolean;
    hasLive: boolean;
    /** certificate id prefix, e.g. WSAI-FUND-2026-XXXXXXXX */
    certPrefix: string;
    /** short line for cards */
    badge: string;
    /** one or two sentences for the front page showcase of running free courses */
    pitch: string;
    /** wide photo that fades into the front page showcase behind the orb */
    heroImage?: string;
    moduleOfItem: (id: string) => CourseModuleDef | undefined;
    findItem: (id: string) => CourseItem | undefined;
    nextItemId: (id: string) => string | null;
    prevItemId: (id: string) => string | null;
}

const build = (COURSE: CourseInfo, MODULES: CourseModuleDef[], opts: { launchGate: boolean; hasLive: boolean; certPrefix: string; badge: string; pitch: string; heroImage?: string }): CourseDef => {
    const ALL_ITEMS = MODULES.flatMap(m => m.items);
    return {
        slug: COURSE.slug, COURSE, MODULES, ALL_ITEMS,
        REQUIRED_ITEM_IDS: [...ALL_ITEMS.map(i => i.id), 'final'],
        lessonCount: ALL_ITEMS.filter(i => i.kind === 'video').length,
        ...opts,
        moduleOfItem: id => MODULES.find(m => m.items.some(i => i.id === id)),
        findItem: id => ALL_ITEMS.find(i => i.id === id),
        nextItemId: id => { const x = ALL_ITEMS.findIndex(i => i.id === id); return x >= 0 && x < ALL_ITEMS.length - 1 ? ALL_ITEMS[x + 1].id : null; },
        prevItemId: id => { const x = ALL_ITEMS.findIndex(i => i.id === id); return x > 0 ? ALL_ITEMS[x - 1].id : null; }
    };
};

/** The course's feature picture for cards and lists (every course has one in public/hero). */
export const courseImage = (d: Pick<CourseDef, 'slug' | 'heroImage'>) => d.heroImage || `/hero/${d.slug}.webp`;

export const COURSE_DEFS: CourseDef[] = [
    build(fundamentals.COURSE, fundamentals.MODULES, { launchGate: true, hasLive: true, certPrefix: 'FUND', badge: 'Start here', pitch: 'Start with AI Fundamentals: six hours, at your own pace, on any phone. Understand AI, use it for real work, stay safe, and earn a certificate.', heroImage: '/hero/ai-fundamentals.webp' }),
    build(gemini.COURSE as unknown as CourseInfo, gemini.MODULES, { launchGate: false, hasLive: false, certPrefix: 'GEMI', badge: 'New', pitch: 'Get Started with Gemini: about two hours. Put AI to work in your business with quotes, receipts, voice and your own tools, and earn a certificate.', heroImage: '/hero/gemini.webp' }),
    build(digital.COURSE as unknown as CourseInfo, digital.MODULES, { launchGate: false, hasLive: false, certPrefix: 'DIGI', badge: 'For beginners', pitch: 'Digital Literacy: about an hour and a half, made for P7 pupils and anyone who has never used a computer. Meet the computer, the internet and AI, stay safe online, and earn a certificate.', heroImage: '/hero/digital-literacy.webp' }),
    build(chatgpt.COURSE as unknown as CourseInfo, chatgpt.MODULES, { launchGate: false, hasLive: false, certPrefix: 'CHAT', badge: 'Short course', pitch: 'ChatGPT Essentials: about two hours. Ask well, get real work done, check what it tells you, and earn a certificate.', heroImage: '/hero/chatgpt-essentials.webp' }),
    build(metaAi.COURSE as unknown as CourseInfo, metaAi.MODULES, { launchGate: false, hasLive: false, certPrefix: 'META', badge: 'Short course', pitch: 'Meta AI: about two hours. Use the AI already inside WhatsApp, Facebook and Instagram for answers, images and your business, safely.', heroImage: '/hero/meta-ai.webp' }),
    build(marketing.COURSE as unknown as CourseInfo, marketing.MODULES, { launchGate: false, hasLive: false, certPrefix: 'DMKT', badge: 'For business', pitch: 'Social Media and Digital Marketing for Small Business: twelve practical lessons. Get found, make content that sells, use WhatsApp Business, and measure what works.', heroImage: '/hero/digital-marketing.webp' }),
    build(staySafe.COURSE as unknown as CourseInfo, staySafe.MODULES, { launchGate: false, hasLive: false, certPrefix: 'SAFE', badge: 'For everyone', pitch: 'Stay Safe Online: about two hours. Spot mobile money scams, AI voice and video fakes, and protect your accounts and money.', heroImage: '/hero/stay-safe-online.webp' }),
    build(getHired.COURSE as unknown as CourseInfo, getHired.MODULES, { launchGate: false, hasLive: false, certPrefix: 'HIRE', badge: 'Careers', pitch: 'Get Hired with AI: about two hours. Write an honest CV and cover letter that fit the job, avoid job scams, and practise interviews with AI.', heroImage: '/hero/get-hired-with-ai.webp' }),
    build(studySmarter.COURSE as unknown as CourseInfo, studySmarter.MODULES, { launchGate: false, hasLive: false, certPrefix: 'STDY', badge: 'For students', pitch: 'Study Smarter with AI: about two hours. Use AI as an honest study partner: understand hard topics, make flashcards, plan your week and revise for exams.', heroImage: '/hero/study-smarter-with-ai.webp' }),
    build(smallBusiness.COURSE as unknown as CourseInfo, smallBusiness.MODULES, { launchGate: false, hasLive: false, certPrefix: 'BUSN', badge: 'Entrepreneurs', pitch: 'Small Business with AI: about two hours. Test an idea, find customers, price for profit, keep simple records and check your profit every week.', heroImage: '/hero/small-business-with-ai.webp' }),
    build(teachers.COURSE as unknown as CourseInfo, teachers.MODULES, { launchGate: false, hasLive: false, certPrefix: 'TEAC', badge: 'For teachers', pitch: 'AI for Teachers: about two hours. Plan lessons from your syllabus, make worksheets and tests, write report comments and support every learner.', heroImage: '/hero/ai-for-teachers.webp' }),
    build(farming.COURSE as unknown as CourseInfo, farming.MODULES, { launchGate: false, hasLive: false, certPrefix: 'FARM', badge: 'For farmers', pitch: 'Farming with AI: about two hours. Plan the season, keep farm records, sell well, describe crop and animal problems and avoid fake inputs.', heroImage: '/hero/farming-with-ai.webp' }),
    build(familyMoney.COURSE as unknown as CourseInfo, familyMoney.MODULES, { launchGate: false, hasLive: false, certPrefix: 'MONY', badge: 'Money', pitch: 'Family Money and Savings Groups: about two hours. Budget, plan for school fees, borrow carefully and keep clean savings group records.', heroImage: '/hero/family-money-and-savings.webp' }),
    build(officeSkills.COURSE as unknown as CourseInfo, officeSkills.MODULES, { launchGate: false, hasLive: false, certPrefix: 'OFIS', badge: 'Work skills', pitch: 'Office Skills with AI: about two hours. Write emails and documents, organise files and your calendar, and build simple spreadsheets.', heroImage: '/hero/office-skills-with-ai.webp' }),
    build(shortVideos.COURSE as unknown as CourseInfo, shortVideos.MODULES, { launchGate: false, hasLive: false, certPrefix: 'VIDS', badge: 'Creators', pitch: 'Short Videos with AI: about two hours. Write hooks and scripts, film on your phone, edit, caption and post honestly.', heroImage: '/hero/short-videos-with-ai.webp' }),
    build(smartphone.COURSE as unknown as CourseInfo, smartphone.MODULES, { launchGate: false, hasLive: false, certPrefix: 'PHON', badge: 'Everyone', pitch: 'Smartphone Skills: about two hours. Set up your phone, save data and battery, install apps safely, free up space and back up your photos.', heroImage: '/hero/smartphone-skills.webp' }),
    build(healthyFamily.COURSE as unknown as CourseInfo, healthyFamily.MODULES, { launchGate: false, hasLive: false, certPrefix: 'HLTH', badge: 'Families', pitch: 'Healthy Family with AI: about two hours. Healthy meals on a budget, medicine labels, clinic visits and calmer habits. Information, never diagnosis.', heroImage: '/hero/healthy-family-with-ai.webp' }),
    build(parents.COURSE as unknown as CourseInfo, parents.MODULES, { launchGate: false, hasLive: false, certPrefix: 'PRNT', badge: 'Parents', pitch: 'AI for Parents: about two hours. Help with homework, make practice games, keep children safe with phones and AI, and build a study routine.', heroImage: '/hero/ai-for-parents.webp' }),
    build(lettersForms.COURSE as unknown as CourseInfo, lettersForms.MODULES, { launchGate: false, hasLive: false, certPrefix: 'FORM', badge: 'Everyone', pitch: 'Letters, Forms and Contracts: about two hours. Turn letters, forms and agreements into plain words, fill forms correctly and spot red flags before you sign. Not legal advice.', heroImage: '/hero/letters-forms-and-contracts.webp' }),
    build(essaysResearch.COURSE as unknown as CourseInfo, essaysResearch.MODULES, { launchGate: false, hasLive: false, certPrefix: 'ESSY', badge: 'Students', pitch: 'Essays and Research: about two hours. Plan and improve essays with AI as a coach, find real sources and reference correctly. Honest work.', heroImage: '/hero/essays-and-research.webp' }),
    build(languages.COURSE as unknown as CourseInfo, languages.MODULES, { launchGate: false, hasLive: false, certPrefix: 'LANG', badge: 'Learners', pitch: 'Learn Languages with AI: about two hours. Turn any chatbot into a patient tutor: conversation, writing, vocabulary and a four-week routine.', heroImage: '/hero/learn-languages-with-ai.webp' }),
    build(presentations.COURSE as unknown as CourseInfo, presentations.MODULES, { launchGate: false, hasLive: false, certPrefix: 'PRES', badge: 'Speakers', pitch: 'Presentations with AI: about two hours. Plan a clear message, draft clean slides, rehearse with AI and present with calm confidence.', heroImage: '/hero/presentations-with-ai.webp' }),
    build(businessPlan.COURSE as unknown as CourseInfo, businessPlan.MODULES, { launchGate: false, hasLive: false, certPrefix: 'PLAN', badge: 'Founders', pitch: 'Business Plan and Pitch: about two hours. Customers, costs and break-even, a one-page plan, and a confident three-minute pitch.', heroImage: '/hero/business-plan-and-pitch.webp' }),
    build(customerService.COURSE as unknown as CourseInfo, customerService.MODULES, { launchGate: false, hasLive: false, certPrefix: 'CUST', badge: 'Business', pitch: 'Customer Service with AI: about two hours. Clear answers, warm fast replies, calm complaints and feedback that improves you.', heroImage: '/hero/customer-service-with-ai.webp' }),
    build(earnWithAi.COURSE as unknown as CourseInfo, earnWithAi.MODULES, { launchGate: false, hasLive: false, certPrefix: 'EARN', badge: 'Earners', pitch: 'Earn with AI: about two hours. Honest side jobs: writing, translation, design and tutoring, finding clients and getting paid safely.', heroImage: '/hero/earn-with-ai.webp' }),
    build(aiTools.COURSE as unknown as CourseInfo, aiTools.MODULES, { launchGate: false, hasLive: false, certPrefix: 'TOOL', badge: 'Everyone', pitch: 'AI Tools and Privacy: about two hours. Choose the right free AI tool for each job, save data, know what never to type, and check answers before you trust them.', heroImage: '/hero/ai-tools-and-privacy.webp' }),
    build(clinics.COURSE as unknown as CourseInfo, clinics.MODULES, { launchGate: false, hasLive: false, certPrefix: 'CLIN', badge: 'Health workers', pitch: 'AI for Clinics and Pharmacies: about two hours. Clearer patient information, stock and records, with patient privacy first. AI never diagnoses or prescribes.', heroImage: '/hero/ai-for-clinics-and-pharmacies.webp' }),
    build(familyEvents.COURSE as unknown as CourseInfo, familyEvents.MODULES, { launchGate: false, hasLive: false, certPrefix: 'EVNT', badge: 'Families', pitch: 'Plan Family Events: about two hours. Weddings, introductions and funerals with an honest budget, open contributions, a clear programme and the right paperwork.', heroImage: '/hero/plan-family-events.webp' }),
    build(posters.COURSE as unknown as CourseInfo, posters.MODULES, { launchGate: false, hasLive: false, certPrefix: 'POST', badge: 'Creators', pitch: 'Posters and Ads with AI: about two hours. One clear message, honest images, correct text, and the right file for WhatsApp or the printer.', heroImage: '/hero/posters-and-ads-with-ai.webp' }),
    build(grants.COURSE as unknown as CourseInfo, grants.MODULES, { launchGate: false, hasLive: false, certPrefix: 'GRNT', badge: 'NGOs and groups', pitch: 'Grants and Proposals: about two hours. Read a call, prove the need, plan activities, build a clear budget and submit on time.', heroImage: '/hero/grants-and-proposals.webp' }),
    build(accountants.COURSE as unknown as CourseInfo, accountants.MODULES, { launchGate: false, hasLive: false, certPrefix: 'ACCT', badge: 'Finance', pitch: 'AI for Accountants: about two hours. Safer reconciliations, cleaner data, clearer reports, and tax questions checked at the source.', heroImage: '/hero/ai-for-accountants.webp' }),
    build(legalAssistants.COURSE as unknown as CourseInfo, legalAssistants.MODULES, { launchGate: false, hasLive: false, certPrefix: 'LEGL', badge: 'Legal work', pitch: 'AI for Legal Assistants: about two hours. Summaries, chronologies and drafts for an advocate to review, with every authority checked. Not legal advice.', heroImage: '/hero/ai-for-legal-assistants.webp' }),
    build(journalists.COURSE as unknown as CourseInfo, journalists.MODULES, { launchGate: false, hasLive: false, certPrefix: 'JOUR', badge: 'Media', pitch: 'AI for Journalists: about two hours. Better interviews, faster transcripts, and photos, claims and numbers checked before you publish.', heroImage: '/hero/ai-for-journalists.webp' }),
    build(website.COURSE as unknown as CourseInfo, website.MODULES, { launchGate: false, hasLive: false, certPrefix: 'WEBS', badge: 'Builders', pitch: 'Build a Website: about two hours, no coding. Plan, write, build and publish a simple site with a WhatsApp button.', heroImage: '/hero/build-a-website.webp' }),
    build(automate.COURSE as unknown as CourseInfo, automate.MODULES, { launchGate: false, hasLive: false, certPrefix: 'AUTO', badge: 'Work skills', pitch: 'Automate Your Work: about two hours, no coding. Automatic replies, forms, reminders and simple connections, tested safely.', heroImage: '/hero/automate-your-work.webp' })
];

export const DEFAULT_COURSE_SLUG = fundamentals.COURSE.slug;
export const getCourseDef = (slug?: string | null): CourseDef | undefined => COURSE_DEFS.find(c => c.slug === slug);
export const courseDefOrDefault = (slug?: string | null): CourseDef => getCourseDef(slug) || COURSE_DEFS[0];
