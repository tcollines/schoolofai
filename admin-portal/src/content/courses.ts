// The free courses the admin console reports on. Keep in step with frontend/src/content/courses.ts.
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

export interface AdminCourse {
    slug: string;
    COURSE: typeof fundamentals.COURSE;
    MODULES: fundamentals.CourseModuleDef[];
    ALL_ITEMS: fundamentals.CourseItem[];
}

const make = (COURSE: any, MODULES: fundamentals.CourseModuleDef[]): AdminCourse => ({ slug: COURSE.slug, COURSE, MODULES, ALL_ITEMS: MODULES.flatMap(m => m.items) });

export const ADMIN_COURSES: AdminCourse[] = [make(fundamentals.COURSE, fundamentals.MODULES), make(gemini.COURSE, gemini.MODULES), make(digital.COURSE, digital.MODULES),
    make(chatgpt.COURSE, chatgpt.MODULES), make(metaAi.COURSE, metaAi.MODULES), make(marketing.COURSE, marketing.MODULES), make(staySafe.COURSE, staySafe.MODULES), make(getHired.COURSE, getHired.MODULES), make(studySmarter.COURSE, studySmarter.MODULES), make(smallBusiness.COURSE, smallBusiness.MODULES),
    make(teachers.COURSE, teachers.MODULES), make(farming.COURSE, farming.MODULES), make(familyMoney.COURSE, familyMoney.MODULES), make(officeSkills.COURSE, officeSkills.MODULES), make(shortVideos.COURSE, shortVideos.MODULES),
    make(smartphone.COURSE, smartphone.MODULES), make(healthyFamily.COURSE, healthyFamily.MODULES), make(parents.COURSE, parents.MODULES), make(lettersForms.COURSE, lettersForms.MODULES), make(essaysResearch.COURSE, essaysResearch.MODULES), make(languages.COURSE, languages.MODULES), make(presentations.COURSE, presentations.MODULES), make(businessPlan.COURSE, businessPlan.MODULES), make(customerService.COURSE, customerService.MODULES), make(earnWithAi.COURSE, earnWithAi.MODULES),
    make(aiTools.COURSE, aiTools.MODULES), make(clinics.COURSE, clinics.MODULES), make(familyEvents.COURSE, familyEvents.MODULES), make(posters.COURSE, posters.MODULES), make(grants.COURSE, grants.MODULES), make(accountants.COURSE, accountants.MODULES), make(legalAssistants.COURSE, legalAssistants.MODULES), make(journalists.COURSE, journalists.MODULES), make(website.COURSE, website.MODULES), make(automate.COURSE, automate.MODULES)];
export const adminCourse = (slug?: string | null): AdminCourse => ADMIN_COURSES.find(c => c.slug === slug) || ADMIN_COURSES[0];
export const ALL_COURSE_ITEMS = ADMIN_COURSES.flatMap(c => c.ALL_ITEMS);
