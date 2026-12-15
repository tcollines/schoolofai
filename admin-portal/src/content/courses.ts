// The free courses the admin console reports on. Keep in step with frontend/src/content/courses.ts.
import * as fundamentals from './aiFundamentals';
import * as gemini from './geminiCourse';
import * as digital from './digitalLiteracy';

export interface AdminCourse {
    slug: string;
    COURSE: typeof fundamentals.COURSE;
    MODULES: fundamentals.CourseModuleDef[];
    ALL_ITEMS: fundamentals.CourseItem[];
}

const make = (COURSE: any, MODULES: fundamentals.CourseModuleDef[]): AdminCourse => ({ slug: COURSE.slug, COURSE, MODULES, ALL_ITEMS: MODULES.flatMap(m => m.items) });

export const ADMIN_COURSES: AdminCourse[] = [make(fundamentals.COURSE, fundamentals.MODULES), make(gemini.COURSE, gemini.MODULES), make(digital.COURSE, digital.MODULES)];
export const adminCourse = (slug?: string | null): AdminCourse => ADMIN_COURSES.find(c => c.slug === slug) || ADMIN_COURSES[0];
export const ALL_COURSE_ITEMS = ADMIN_COURSES.flatMap(c => c.ALL_ITEMS);
