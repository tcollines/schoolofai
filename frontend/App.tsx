import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import StudentLayout from './components/layouts/StudentLayout';
import DashboardHome from './components/DashboardHome';
import Profile from './components/Profile';
import PlansPage from './components/PlansPage';
import MyCourses from './components/MyCourses';
import DiscoverCourses from './components/DiscoverCourses';
import CourseOverview from './components/CourseOverview';
import Certificates from './components/Certificates';
import SettingsPage from './components/SettingsPage';
import NotificationsPage from './components/NotificationsPage';
import EventsPage from './components/EventsPage';
import DiscussionsPage from './components/DiscussionsPage';
import CorporateDashboard from './components/corporate/CorporateDashboard';
import CorporateSetupPage from './components/corporate/CorporateSetupPage';
import VerifyEmail from './components/onboarding/VerifyEmail';
import ProfileSetup from './components/onboarding/ProfileSetup';
import PaymentPlanSetup from './components/onboarding/PaymentPlanSetup';
import RecommendedCourses from './components/onboarding/RecommendedCourses';
import WelcomePage from './components/onboarding/WelcomePage';
import CheckoutPage from './components/payments/CheckoutPage';
import { needsWelcome, needsWhatsNew, markWhatsNewSeen } from './src/lib/welcome';
import WhatsNewTour from './components/onboarding/WhatsNewTour';
import { PhoneOr, usePhone } from './components/mobile/phoneKit';
import PhoneHome from './components/mobile/PhoneHome';
import PhoneLearn from './components/mobile/PhoneLearn';
import PhoneLive from './components/mobile/PhoneLive';
import PhoneDiscover from './components/mobile/PhoneDiscover';
import PhoneMe from './components/mobile/PhoneMe';
import OutreachRegistration from './components/OutreachRegistration';
import ReferralRedirect from './components/learn/ReferralRedirect';
import { lazyWithReload } from './src/lib/chunkReload';
// Free-course screens are loaded on demand so they never slow down the rest of the app
const FreeCoursePage = lazyWithReload(() => import('./components/learn/FreeCoursePage'));
const ProgrammePage = lazyWithReload(() => import('./components/programmes/ProgrammePage'));
const ExamPage = lazyWithReload(() => import('./components/exam/ExamPage'));
const LearnRoute = lazyWithReload(() => import('./components/learn/LearnRoute'));
const VerifyCertificatePage = lazyWithReload(() => import('./components/learn/VerifyCertificatePage'));
const ResetPasswordPage = lazyWithReload(() => import('./components/ResetPasswordPage'));
const StaffPortal = lazyWithReload(() => import('./components/staff/StaffPortal'));
const RolePortalPage = lazyWithReload(() => import('./components/RolePortalPage'));
const AgentSupervisionPage = lazyWithReload(() => import('./components/staff/AgentSupervisionPage'));
import { clearPortalRolesCache } from './src/lib/roles';
const RouteFallback = () => (
  <div className="flex items-center justify-center h-screen">
    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-welile-purple"></div>
  </div>
);
import { getReturnTo, setReturnTo, clearReturnTo } from './src/lib/returnTo';
import { captureReferralFromUrl, claimStoredReferral, getFreeCourseIntent, learnHomePath } from './src/lib/acquisition';
import { supabase, isSupabaseConfigured } from './src/lib/supabaseClient';
import { flushPendingOutreachRegistrations } from './src/lib/outreachSync';
import { useCourses } from './src/hooks/useCourses';
import { useProfile } from './src/hooks/useProfile';
import { UserRole } from './types';

const LandingRoute = ({ isAuthenticated, session, courses = [] }: { isAuthenticated: boolean; session: any; courses?: any[] }) => {
  // Paid courses that are ready (not drafts, not unverified) also roll through the front page "Inside" showcase
  const paidCourses = React.useMemo(() => courses.filter((c, i, all) => !c.isDraft && c.isVerified !== false && c.title && all.findIndex(o => o.title === c.title && !o.isDraft && o.isVerified !== false) === i), [courses]);
  const navigate = useNavigate();
  // The public home page stays open to everyone, signed in or not. Signed-in visitors go to /portal
  // which auto-routes single-role users straight to their portal and shows role cards to multi-role users.
  return (
    <LandingPage
      isAuthenticated={isAuthenticated}
      paidCourses={paidCourses}
      onGetStarted={() => navigate(isAuthenticated ? '/portal' : '/signup')}
      onLoginClick={() => navigate(isAuthenticated ? '/portal' : '/login')}
      onSignupClick={() => navigate(isAuthenticated ? '/portal' : '/signup')}
    />
  );
};

// Where to send someone right after they authenticate: the free course if that is why they came.
// Safety net: someone who came for the free course never lands on the general dashboard first.
const FreeCourseIntentGate = ({ children }: { children: React.ReactNode }) => {
  const back = getReturnTo();
  if (back) return <Navigate to={back} replace />;
  const intent = getFreeCourseIntent();
  if (intent) return <Navigate to={learnHomePath(intent)} replace />;
  return <>{children}</>;
};

const afterAuthPath = () => {
  const back = getReturnTo();
  if (back) return back;
  const intent = getFreeCourseIntent();
  return intent ? learnHomePath(intent) : '/portal';
};

// Landing point after confirming an email or signing up: straight into the free course if that is why they came,
// otherwise /portal (which auto-routes single-role users directly to /dashboard or /staff).

// First sign-in: show Get started once, then carry on to where the student was going.
/** Dashboard plus the one-time "new dashboard" tour for students who used the old design. */
const DashboardWithTour = ({ session, courses, user }: { session: any; courses: any[]; user: any }) => {
  const [showTour, setShowTour] = React.useState(() => needsWhatsNew(session));
  const close = () => { markWhatsNewSeen(session); setShowTour(false); };
  return (
    <>
      <PhoneOr phone={<PhoneHome user={user} />}>
        <DashboardHome courses={courses} userId={session?.user?.id || 'guest'} />
      </PhoneOr>
      {showTour && <WhatsNewTour session={session} onClose={close} />}
    </>
  );
};

/** The signed-in student, even before their profile row has loaded (the phone screens need the id). */
const studentOf = (userProfile: any, session: any) => userProfile || (session?.user ? {
  id: session.user.id, email: session.user.email,
  name: session.user.user_metadata?.full_name || session.user.user_metadata?.name || '',
} : null);

/** Phones get the Me screen; computers (or "Profile details" from Me) get the full profile page. */
const ProfileRoute = ({ user }: { user: any }) => {
  const phone = usePhone();
  const [params] = useSearchParams();
  if (phone && params.get('view') !== 'details') return <PhoneMe user={user} />;
  return <Profile user={user || ({} as any)} onUpgradeClick={() => window.location.href = '/plans'} />;
};

/** Phones get the Live classes screen; "Workshops, webinars and replays" opens the full events page. */
const EventsRoute = ({ user, courses }: { user: any; courses: any[] }) => {
  const phone = usePhone();
  const [params] = useSearchParams();
  if (phone && params.get('view') !== 'all') return <PhoneLive user={user} />;
  return <EventsPage courses={courses} />;
};

const withWelcome = (session: any, dest: string) => (needsWelcome(session) ? `/welcome?next=${encodeURIComponent(dest)}` : dest);

const WelcomeRoute = ({ isAuthenticated, session }: { isAuthenticated: boolean; session: any }) => {
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <WelcomePage session={session} />;
};

const ContinueRoute = ({ isAuthenticated, session }: { isAuthenticated: boolean; session: any }) => {
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  const back = getReturnTo();
  const course = session?.user?.user_metadata?.enroll_course || getFreeCourseIntent();
  return <Navigate to={withWelcome(session, back || (course ? learnHomePath(course) : '/portal'))} replace />;
};

const LoginRoute = ({ isAuthenticated, session }: { isAuthenticated: boolean; session?: any }) => {
  const navigate = useNavigate();
  if (isAuthenticated) return <Navigate to={withWelcome(session, afterAuthPath())} replace />;
  return (
    <LoginPage
      onLogin={() => navigate(afterAuthPath())}
      onNavigateToSignup={() => navigate('/signup')}
      onBack={() => navigate('/')}
    />
  );
};

const SignupRoute = ({ isAuthenticated, session }: { isAuthenticated: boolean; session?: any }) => {
  const navigate = useNavigate();
  if (isAuthenticated) return <Navigate to={withWelcome(session, afterAuthPath())} replace />;
  return (
    <SignupPage 
      onSignup={() => navigate('/dashboard')}
      onNavigateToLogin={() => navigate('/login')}
      onBack={() => navigate('/')}
    />
  );
};

// The admin console is a separate app served at /admin/. If that address ever serves this student app instead (the console
// was not part of the last deploy), redirecting there again would loop forever: detect it and say so instead.
const useConsoleRedirect = (path: string, localUrl: string) => {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const key = `console-redirect:${path}`;
    const last = Number(sessionStorage.getItem(key) || 0);
    if (Date.now() - last < 20000) { setStuck(true); return; }
    sessionStorage.setItem(key, String(Date.now()));
    // Live site: the console is served from the same address. Local development keeps its own port.
    window.location.href = window.location.hostname.includes('localhost') ? localUrl : `${window.location.origin}${path}`;
  }, [path, localUrl]);
  return stuck;
};

const ConsoleRedirect = ({ stuck, what }: { stuck: boolean; what: string }) => (
  <div className="flex flex-col items-center justify-center h-screen space-y-4 bg-slate-900 text-white px-6 text-center">
    {stuck ? (
      <>
        <p className="text-lg font-bold">The {what} is not available right now</p>
        <p className="text-sm text-slate-400 max-w-sm">It is being updated. Please try again in a few minutes.</p>
        <button type="button" onClick={() => { sessionStorage.clear(); window.location.reload(); }} className="px-5 h-11 rounded-xl bg-violet-600 text-white font-bold border-0 cursor-pointer">Try again</button>
      </>
    ) : (
      <>
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-violet-500"></div>
        <p className="text-sm text-slate-400">Redirecting to {what}...</p>
      </>
    )}
  </div>
);

const AdminRoute = () => {
  const stuck = useConsoleRedirect('/admin/', `${window.location.protocol}//admin.localhost:4002`);
  return <ConsoleRedirect stuck={stuck} what="Admin Portal" />;
};

const InstructorRoute = () => {
  const stuck = useConsoleRedirect('/admin/instructor/courses', `${window.location.protocol}//admin.localhost:4002/instructor/courses`);
  return <ConsoleRedirect stuck={stuck} what="Instructor Portal" />;
};

// Once someone is back on the page they were sent away from, forget it.
const ReturnToCleaner = () => {
  const loc = useLocation();
  useEffect(() => {
    if (getReturnTo() === loc.pathname + loc.search) clearReturnTo();
  }, [loc.pathname, loc.search]);
  return null;
};

const ProtectedRoute = ({ isAuthenticated, requireOnboarding = false, userProfile, children }: { isAuthenticated: boolean, requireOnboarding?: boolean, userProfile?: any, children: React.ReactNode }) => {
  const here = useLocation();
  if (!isAuthenticated) {
    setReturnTo(here.pathname + here.search);
    return <Navigate to="/login" replace />;
  }
  
  // The profile step is optional now: nobody is sent to it. It stays available at /onboarding/profile and in Profile.

  return <>{children}</>;
};

import InstallRequiredPrompt from './components/InstallRequiredPrompt';
import InstallNudge from './components/InstallNudge';
import StudentInstallBanner from './components/StudentInstallBanner';
import AccountSetupGate from './components/AccountSetupGate';
import PhonePrompt from './components/PhonePrompt';
import AnalyticsTracker from './components/AnalyticsTracker';
const JoinPage = lazyWithReload(() => import('./components/JoinPage'));
const UnsubscribePage = lazyWithReload(() => import('./components/UnsubscribePage'));
const LiveJoinRedirect = lazyWithReload(() => import('./components/learn/LiveJoinRedirect'));

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [session, setSession] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Global theme initializer — ensures stored theme is always applied on mount
  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Offline outreach registration queue auto-sync on app load and when browser comes online
  useEffect(() => {
    flushPendingOutreachRegistrations();
    const handleOnline = () => {
      flushPendingOutreachRegistrations();
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, []);

  // Staff referral: capture ?ref=, store it first-touch, and strip it from the address bar
  useEffect(() => {
    captureReferralFromUrl();
  }, []);

  // Once signed in, attach the referral to the profile (first touch only; enforced in the database)
  useEffect(() => {
    if (session?.user?.id) {
      void claimStoredReferral(session.user.user_metadata);
    }
  }, [session?.user?.id]);

  const { courses, loading: coursesLoading } = useCourses(isAuthenticated ? session?.user?.id : undefined);
  const { profile: userProfile } = useProfile(isAuthenticated ? session : null);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setAuthLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setAuthLoading(false);
    }, 2500);

    const checkAuthSession = () => {
      supabase.auth.getSession().then(({ data: { session } }) => {
        clearTimeout(timer);
        // Only a real Supabase session counts as signed in. Leftover browser flags from older versions are cleared.
        const activeSession = session || null;
        if (!session) {
            ['auth_logged_in_email', 'auth_logged_in_name', 'auth_logged_in_id', 'logged_in_email'].forEach(k => localStorage.removeItem(k));
        }

        setSession(activeSession);
        setIsAuthenticated(!!activeSession);
        setAuthLoading(false);
      }).catch(err => {
        clearTimeout(timer);
        console.warn("Could not retrieve session:", err);
        setAuthLoading(false);
      });
    };

    checkAuthSession();
    window.addEventListener('profile-update', checkAuthSession);

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const activeSession = session || null;

      setSession(activeSession);
      setIsAuthenticated(!!activeSession);
      
      if (session) {
          localStorage.setItem('logged_in_email', session.user?.email || 'student@test.com');
      } else {
          clearPortalRolesCache();
          localStorage.removeItem('logged_in_email');
          // Clear login fired flag from sessionStorage on logout
          const keysToRemove: string[] = [];
          for (let i = 0; i < sessionStorage.length; i++) {
              const key = sessionStorage.key(i);
              if (key && key.startsWith('login_notif_fired_')) {
                  keysToRemove.push(key);
              }
          }
          keysToRemove.forEach(k => sessionStorage.removeItem(k));
      }
      
      if (event === 'SIGNED_IN' && session) {
          const emailAddress = session.user?.email || 'student@test.com';
          const notifKey = `portal-notifications-${emailAddress}`;
          
          // Check if login notification already fired in this tab session to prevent refresh duplicates
          const hasFiredForSession = sessionStorage.getItem(`login_notif_fired_${emailAddress}`);
          
          if (!hasFiredForSession) {
              sessionStorage.setItem(`login_notif_fired_${emailAddress}`, 'true');
              
              const storedNotifs = localStorage.getItem(notifKey);
              const notifList = storedNotifs ? JSON.parse(storedNotifs) : [];
              
              const now = new Date();
              const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
              const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
              
              const newNotif = {
                  id: 'login-' + Date.now(),
                  title: "New Login Detected",
                  description: `A successful login was registered for ${emailAddress} on ${dateStr} at ${timeStr}.`,
                  timestamp: now.toISOString(),
                  read: false,
                  type: 'system'
              };
              localStorage.setItem(notifKey, JSON.stringify([newNotif, ...notifList]));
              window.dispatchEvent(new Event('notifications-update'));
          }
      }

      if (session && window.location.pathname === '/login') {
          window.location.href = afterAuthPath();
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  if (authLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-welile-purple"></div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <AnalyticsTracker />
      <ReturnToCleaner />
      <InstallRequiredPrompt uid={session?.user?.id} email={session?.user?.email} />
      <InstallNudge uid={session?.user?.id} email={session?.user?.email} />
      <StudentInstallBanner uid={session?.user?.id} email={session?.user?.email} />
      <AccountSetupGate session={session} />
      <PhonePrompt session={session} />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingRoute isAuthenticated={isAuthenticated} session={session} courses={courses} />} />
        <Route path="/welcome" element={<WelcomeRoute isAuthenticated={isAuthenticated} session={session} />} />
        <Route path="/checkout" element={<ProtectedRoute isAuthenticated={isAuthenticated} userProfile={userProfile}><CheckoutPage user={userProfile} courses={courses} /></ProtectedRoute>} />
        <Route path="/login" element={<LoginRoute isAuthenticated={isAuthenticated} session={session} />} />
        <Route path="/reset-password" element={<Suspense fallback={<RouteFallback />}><ResetPasswordPage /></Suspense>} />
        <Route path="/continue" element={<ContinueRoute isAuthenticated={isAuthenticated} session={session} />} />
        <Route path="/signup" element={<SignupRoute isAuthenticated={isAuthenticated} session={session} />} />
        <Route path="/register" element={<Navigate to="/signup" replace />} />
        <Route path="/outreach-form" element={<OutreachRegistration />} />

        {/* Free course: public page, staff referral links, tracked live join links, certificate verification, and the learning area */}
        <Route path="/free/ai-fundamentals" element={<Suspense fallback={<RouteFallback />}><FreeCoursePage /></Suspense>} />
        <Route path="/free/:slug" element={<Suspense fallback={<RouteFallback />}><FreeCoursePage /></Suspense>} />
        <Route path="/programmes/:slug" element={<Suspense fallback={<RouteFallback />}><ProgrammePage /></Suspense>} />
        <Route path="/exam/:slug" element={<Suspense fallback={<RouteFallback />}><ExamPage /></Suspense>} />
        <Route path="/beyond-class" element={<Navigate to="/programmes/beyond-class" replace />} />
        <Route path="/live/join/:sessionId" element={<Suspense fallback={<RouteFallback />}><LiveJoinRedirect /></Suspense>} />
        <Route path="/r/:slug" element={<ReferralRedirect />} />
        <Route path="/join/:slug" element={<Suspense fallback={<RouteFallback />}><JoinPage /></Suspense>} />
        <Route path="/unsubscribe" element={<Suspense fallback={<RouteFallback />}><UnsubscribePage /></Suspense>} />
        <Route path="/verify/:id" element={<Suspense fallback={<RouteFallback />}><VerifyCertificatePage /></Suspense>} />
        {/* Multi-role workspace launcher (auto-routes single-role users straight to their portal) */}
        <Route path="/portal" element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userProfile={userProfile}>
            <Suspense fallback={<RouteFallback />}><RolePortalPage session={session} /></Suspense>
          </ProtectedRoute>
        } />
        {/* Agent Supervision workspace (Mugasha Isaac, tkwaniaye17@gmail.com, and Admins) */}
        <Route path="/supervision/*" element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userProfile={userProfile}>
            <Suspense fallback={<RouteFallback />}><AgentSupervisionPage session={session} /></Suspense>
          </ProtectedRoute>
        } />
        {/* Staff / Field Agent portal */}
        <Route path="/staff" element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userProfile={userProfile}>
            <Suspense fallback={<RouteFallback />}><StaffPortal session={session} /></Suspense>
          </ProtectedRoute>
        } />
        {/* Open to everyone: visitors can look around the course; a lesson asks them to log in (see LearnRoute) */}
        <Route path="/learn/:course/*" element={
          <Suspense fallback={<RouteFallback />}><LearnRoute session={isAuthenticated ? session : null} userProfile={userProfile} /></Suspense>
        } />
        
        {/* Admin Route - uses its own authentication via AdminLoginPage */}
        <Route path="/admin/*" element={<AdminRoute />} />
        
        {/* Instructor Route - uses its own authentication via AdminLoginPage in instructor mode */}
        <Route path="/instructor/*" element={<InstructorRoute />} />

        {/* Onboarding Routes */}
        <Route path="/onboarding/verify" element={<VerifyEmail />} />
        <Route path="/onboarding/profile" element={<ProtectedRoute isAuthenticated={isAuthenticated} userProfile={userProfile}><ProfileSetup /></ProtectedRoute>} />
        <Route path="/onboarding/plan" element={<ProtectedRoute isAuthenticated={isAuthenticated} userProfile={userProfile}><PaymentPlanSetup /></ProtectedRoute>} />
        <Route path="/onboarding/courses" element={<ProtectedRoute isAuthenticated={isAuthenticated} userProfile={userProfile}><RecommendedCourses /></ProtectedRoute>} />

        {/* Student Routes wrapper */}
        <Route element={<StudentLayout session={session} isAuthenticated={isAuthenticated} isAdminMode={false} courses={courses} />}>
            <Route path="/dashboard" element={<ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}><FreeCourseIntentGate>{needsWelcome(session) ? <Navigate to="/welcome" replace /> : <DashboardWithTour session={session} courses={courses} user={studentOf(userProfile, session)} />}</FreeCourseIntentGate></ProtectedRoute>} />
            
            <Route path="/discover" element={
                <ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}>
                <PhoneOr phone={<PhoneDiscover user={studentOf(userProfile, session)} courses={courses} />}>
                <DiscoverCourses 
                  courses={courses} 
                  isAuthenticated={isAuthenticated} 
                  userRole={userProfile?.role}
                  onLoginClick={() => window.location.href = '/login'} 
                  onEnroll={async (courseId) => {
                    if (!session?.user?.id) return;
                    // Block enrollment for basic users on premium courses
                    const course = courses.find(c => c.id === courseId);
                    if (course?.accessTier === 'PAID' && userProfile?.role !== UserRole.PRO && userProfile?.role !== UserRole.PREMIUM && userProfile?.role !== UserRole.SPONSORED && userProfile?.role !== UserRole.ADMIN) {
                      window.location.href = '/plans';
                      return;
                    }
                    await supabase.from('enrollments').insert({
                      user_id: session.user.id,
                      course_id: courseId,
                      status: 'IN_PROGRESS',
                      progress: 0
                    });
                    window.location.href = '/courses';
                  }}
                />
                </PhoneOr>
                </ProtectedRoute>
            } />
            
            <Route path="/discover/:courseId" element={
                <ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}>
                <CourseOverview 
                  courses={courses} 
                  isAuthenticated={isAuthenticated} 
                  userRole={userProfile?.role}
                  user={userProfile}
                  onLoginClick={() => window.location.href = '/login'} 
                  onEnroll={async (courseId) => {
                    if (!session?.user?.id) return;
                    // Block enrollment for basic users on premium courses
                    const course = courses.find(c => c.id === courseId);
                    if (course?.accessTier === 'PAID' && userProfile?.role !== UserRole.PRO && userProfile?.role !== UserRole.PREMIUM && userProfile?.role !== UserRole.SPONSORED && userProfile?.role !== UserRole.ADMIN) {
                      window.location.href = '/plans';
                      return;
                    }
                    await supabase.from('enrollments').insert({
                      user_id: session.user.id,
                      course_id: courseId,
                      status: 'IN_PROGRESS',
                      progress: 0
                    });
                    window.location.href = '/courses';
                  }}
                  onUnenroll={async (courseId) => {
                    if (!session?.user?.id) return;
                    await supabase.from('enrollments')
                      .delete()
                      .eq('user_id', session.user.id)
                      .eq('course_id', courseId);
                    window.location.reload();
                  }}
                />
                </ProtectedRoute>
            } />
            
            <Route path="/courses" element={<ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}><PhoneOr phone={<PhoneLearn user={studentOf(userProfile, session)} courses={isAuthenticated ? courses : []} />}><MyCourses courses={isAuthenticated ? courses : []} /></PhoneOr></ProtectedRoute>} />
            <Route path="/discussions" element={<ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}><DiscussionsPage /></ProtectedRoute>} />
            <Route path="/career" element={<ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}><Certificates courses={isAuthenticated ? courses : []} /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}><ProfileRoute user={studentOf(userProfile, session)} /></ProtectedRoute>} />
            <Route path="/plans" element={<ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}><PlansPage user={userProfile} currentPlan={userProfile?.role || UserRole.INDIVIDUAL} onUpgrade={() => {}} onBack={() => window.location.href = '/profile'} /></ProtectedRoute>} />
            <Route path="/corporate" element={<ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}><CorporateDashboard user={userProfile} /></ProtectedRoute>} />
            <Route path="/corporate/setup" element={<ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}><CorporateSetupPage user={userProfile} /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}><SettingsPage /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}><NotificationsPage /></ProtectedRoute>} />
            <Route path="/events" element={<ProtectedRoute isAuthenticated={isAuthenticated} requireOnboarding={true} userProfile={userProfile}><EventsRoute user={studentOf(userProfile, session)} courses={courses} /></ProtectedRoute>} />
            
            {/* Default fallback route inside Layout */}
            <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/"} replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;