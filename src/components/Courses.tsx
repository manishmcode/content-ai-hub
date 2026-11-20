import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  X,
  BookOpen, 
  ExternalLink, 
} from 'lucide-react';
import { COURSES_DATA, Course } from '../data/coursesData';

interface CoursesProps {
  onSelectCourse?: (course: Course) => void;
}

const homepageCourses = [
  { title: 'YouTube & Video Marketing', description: 'Learn how to grow your YouTube channel, build a recognisable brand, and attract more viewers. Explore strategies for increasing subscribers, improving search rankings, driving channel traffic, and using video content to promote your business.' },
  { title: 'Faceless Marketing', description: 'Learn how to develop an online brand without appearing on camera. Explore anonymous brand identity, content creation, social media visibility, SEO, and email marketing. Discover monetisation approaches and performance tracking techniques to support your online growth.' },
  { title: 'TikTok Shop & E-commerce', description: 'Learn how to set up and grow a TikTok Shop, identify products with sales potential, and create content that attracts customers. Explore TikTok’s algorithm, live selling, influencer and affiliate marketing, and performance analytics. Discover ways to improve customer experience, optimise sales, and build a long-term e-commerce brand.' },
  { title: 'Social Media Marketing', description: 'Learn how to build and grow an Instagram business presence through engaging content and effective marketing strategies. Explore Instagram’s algorithm, organic follower growth, paid advertising, influencer marketing, Stories, and Reels. Discover how to measure campaign performance and improve your social media strategy.' },
  { title: 'Creator Economy', description: 'Learn how to develop your content creation skills, build an audience, and explore ways to earn as a creator. Discover tips for choosing content topics, creating consistently, building branded partnerships, and learning from successful creators. Explore social media advertising, influencer marketing, and affiliate marketing.' },
  { title: 'Niche & Audience Strategy', description: 'Learn how to choose a niche that aligns with your interests, audience needs, and business goals. Explore e-commerce and blogging niches, keyword research, and market opportunities. Discover ways to evaluate a niche, find relevant keyword tools, and assess its potential for long-term growth.' },
];

const courseDescriptionUpdates: Record<string, string> = {
  'YouTube & Video Marketing': 'Learn how to grow your YouTube channel,\nbuild a recognisable brand and attract viewers,\nincrease subscribers and search rankings,\ndrive traffic with effective video content,\npromote your business and strengthen\nyour online presence and brand visibility.',
  'Faceless Marketing': 'Learn how to develop an online brand\nwithout appearing on camera. Explore\nanonymous brand identity, content creation,\nsocial media visibility, SEO, and email marketing.\nDiscover monetisation and performance tracking\ntechniques to support your online growth.',
  'TikTok Shop & E-commerce': 'Learn to set up and grow a TikTok Shop, identify promising products, create engaging content, understand TikTok’s algorithm, explore live selling and affiliate marketing, track performance, improve customer experiences, optimise sales, and build a sustainable e-commerce brand.',
  'Social Media Marketing': 'Learn to grow your Instagram business\nthrough engaging content and its algorithm,\nincrease followers organically through paid ads,\ninfluencer marketing, Stories, and Reels,\nmeasure campaign performance and improve\nyour social media marketing strategy.',
  'Creator Economy': 'Develop content creation skills, build an audience,\nexplore creator monetisation and choose topics,\npublish consistently and build brand partnerships,\nlearn from creators and social media advertising,\nuse influencer and affiliate marketing\nto support your creator journey.',
  'Niche & Audience Strategy': 'Learn to choose a niche based on your interests,\naudience needs, and business goals. Explore\ne-commerce and blogging niches, conduct\nkeyword research and market assessment,\nuse keyword tools to identify opportunities,\nand evaluate long-term growth potential.',
};

const courseBadgeLabels: Record<string, string> = {
  'YouTube & Video Marketing': 'Video Growth',
  'Faceless Marketing': 'Faceless Branding',
  'TikTok Shop & E-commerce': 'Social Commerce',
  'Social Media Marketing': 'Instagram Growth',
  'Creator Economy': 'Creator Path',
  'Niche & Audience Strategy': 'Audience Strategy',
};

const germanHomepageCourses = [
  {
    title: 'LinkedIn-Content mit KI',
    badge: 'LinkedIn-Wachstum',
    gradient: 'from-sky-600 via-blue-600 to-indigo-700',
    description: 'Lernen Sie, Ihr LinkedIn-Profil als Landingpage\nzu nutzen und Ihr Thema klar zu positionieren.\nSchreiben Sie starke Hooks und Beiträge mit KI,\ndie nach Ihnen klingen, planen Sie Inhalte\nin 15 Minuten am Tag und verwandeln Sie\nReichweite in echte Anfragen.',
  },
  {
    title: 'SEO-Texte und Blogartikel mit KI',
    badge: 'SEO & Blog',
    gradient: 'from-emerald-600 via-green-600 to-lime-500',
    description: 'Verstehen Sie, wie Menschen heute suchen,\nvon Google bis zu KI-Chatbots. Recherchieren Sie\nKeywords und Suchintention, schreiben Sie mit KI\nohne Einheitsbrei, stärken Sie E-E-A-T und\nmessen Sie Ihre Ergebnisse mit der\nGoogle Search Console.',
  },
  {
    title: 'Kurzvideos mit KI - Reels, TikTok und Shorts',
    badge: 'Kurzvideo',
    gradient: 'from-slate-900 via-pink-600 to-cyan-500',
    description: 'Fesseln Sie Zuschauer in den ersten drei\nSekunden, schreiben Sie Skripte mit KI in\nfünf Minuten und drehen Sie mit dem Smartphone.\nSchneiden und untertiteln Sie mit KI-Werkzeugen,\nnutzen Sie Trends und veröffentlichen Sie\nein Video auf drei Plattformen.',
  },
  {
    title: 'KI-Bilder und Design für Social Media',
    badge: 'KI-Design',
    gradient: 'from-orange-500 via-rose-500 to-purple-600',
    description: 'Entdecken Sie, was KI-Bildgeneratoren heute\nkönnen, und schreiben Sie bessere Bild-Prompts.\nEntwickeln Sie Ihren visuellen Stil, erstellen Sie\nGrafiken und Vorlagen, beachten Sie Bildrechte\nund Kennzeichnung und planen Sie einen Monat\nBildcontent in zwei Stunden.',
  },
  {
    title: 'Podcast und YouTube mit KI',
    badge: 'Podcast & Video',
    gradient: 'from-indigo-900 via-blue-800 to-orange-500',
    description: 'Entwickeln Sie Ihr Kanal-Konzept, finden Sie\nThemen mit KI und planen Sie Folgen, die\nZuhörer halten. Nehmen Sie auf, schneiden Sie\nmit KI, erstellen Sie Transkripte und Shownotes\nund machen Sie aus einer Folge\nzwanzig neue Inhalte.',
  },
];

const COURSE_LANGUAGES = [{ value: 'de', label: 'German' }, { value: 'en', label: 'English' }] as const;
type CourseLanguage = typeof COURSE_LANGUAGES[number]['value'];
const LANGUAGE_FADE_MS = 250;

export const Courses: React.FC<CoursesProps> = ({ onSelectCourse }) => {
  const [activeModalCourse, setActiveModalCourse] = useState<Course | null>(null);
  const [language, setLanguage] = useState<CourseLanguage>(COURSE_LANGUAGES[0].value);
  const [displayedLanguage, setDisplayedLanguage] = useState<CourseLanguage>(COURSE_LANGUAGES[0].value);
  const fadeTimeout = useRef<number | undefined>(undefined);
  const filteredCourses = COURSES_DATA;
  const isFading = language !== displayedLanguage;

  useEffect(() => () => window.clearTimeout(fadeTimeout.current), []);

  const changeLanguage = (nextLanguage: CourseLanguage) => {
    if (nextLanguage === language) return;
    setLanguage(nextLanguage);
    window.clearTimeout(fadeTimeout.current);
    fadeTimeout.current = window.setTimeout(() => setDisplayedLanguage(nextLanguage), LANGUAGE_FADE_MS);
  };

  const cards = displayedLanguage === 'de'
    ? germanHomepageCourses
    : homepageCourses.map((course, index) => ({
      title: course.title,
      badge: courseBadgeLabels[course.title],
      gradient: filteredCourses[index].gradientBadge,
      description: courseDescriptionUpdates[course.title] ?? course.description,
    }));

  return (
    <section id="courses" className="py-24 md:py-32 bg-white relative overflow-hidden border-b border-slate-100">
      
      {/* Background Soft Depth Lighting */}
      <div className="pointer-events-none absolute top-10 right-1/4 h-[500px] w-[500px] rounded-full bg-emerald-100/40 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-10 left-10 h-[500px] w-[500px] rounded-full bg-teal-100/30 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Distinctive Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-[#00B67A] text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-200/60 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#00B67A]" />
            <span>EXPLORE OUR COURSES</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.12]">
            <span className="lg:whitespace-nowrap">Learn the Skills Behind Content and</span><br className="hidden lg:block" />
            <span className="text-[#00B67A]">
              Marketing Growth
            </span>
          </h2>

          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Discover English and German courses covering video marketing, faceless content, social commerce, Instagram marketing, creator monetisation, and niche research. Build your understanding of content strategy, audience engagement, and online growth through focused learning.
          </p>

          {/* Course language switch */}
          <div role="group" aria-label="Course language" className="mt-7 inline-flex items-center gap-1 p-1.5 rounded-full bg-white border border-slate-200 shadow-[0_8px_20px_rgba(15,23,42,0.06)]">
            {COURSE_LANGUAGES.map((option) => {
              const active = language === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => changeLanguage(option.value)}
                  className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/20 ${
                    active
                      ? 'bg-[#00B67A] text-white shadow-md shadow-emerald-500/25'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {option.label} Courses
                </button>
              );
            })}
          </div>

        </div>

        {/* Course Cards Grid */}
        <div
          aria-live="polite"
          className={`grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-7 items-stretch transition-all duration-[250ms] ease-out motion-reduce:transition-none ${
            isFading ? 'opacity-0 translate-y-3' : 'opacity-100 translate-y-0'
          }`}
        >
            {cards.map((course, index) => {
              // With an odd card count, centre the last row (5 cards: 3 + 2 on desktop, 2 + 2 + 1 on tablet).
              const centreClasses = cards.length % 3 === 2 && index === cards.length - 2 ? 'lg:col-start-2' : '';
              const tabletCentre = cards.length % 2 === 1 && index === cards.length - 1 ? 'md:col-start-2 lg:col-start-auto' : '';
              return (
                <div
                  key={course.title}
                  className={`md:col-span-2 ${centreClasses} ${tabletCentre} rounded-[1.8rem] transition-all duration-300 flex flex-col justify-between bg-white border border-slate-200 shadow-[0_12px_30px_rgba(15,23,42,0.07)] group overflow-hidden`}
                >
                  {/* Gradient course-card header */}
                  <div className={`h-[160px] p-5 bg-gradient-to-br ${course.gradient} text-white relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/5" />
                    <div className="relative h-full flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="max-w-[42%] px-3 py-1 rounded-full bg-white/20 border border-white/35 text-[10px] font-black uppercase tracking-wide backdrop-blur-sm truncate">
                          {course.badge}
                        </span>
                      </div>

                      <div className="mt-7">
                        <div className="text-xl sm:text-2xl font-black leading-tight line-clamp-3">{course.title}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex min-h-[200px] flex-col flex-1">
                    {/* Content Section */}
                    <div className="p-6 pb-4">
                      <p className="whitespace-pre-line text-sm font-medium text-slate-600 leading-relaxed">
                        {course.description}
                      </p>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        {/* Global Bottom Button matching Screenshot */}
        <div className="mt-14 text-center">
          <Link
            to="/library/"
            className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full bg-[#00B67A] hover:bg-[#00A36D] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/25 active:scale-95 transition-all"
          >
            <span>Explore All Courses</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

      {/* Comprehensive Course Detail Modal */}
      {activeModalCourse && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fadeIn"
          onClick={() => setActiveModalCourse(null)}
        >
          <div 
            className="bg-white rounded-3xl border border-slate-200 max-w-2xl w-full shadow-2xl relative max-h-[90vh] overflow-hidden flex flex-col animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Banner */}
            <div className={`p-6 sm:p-8 bg-gradient-to-tr ${activeModalCourse.gradientBadge} text-white relative`}>
              <button
                onClick={() => setActiveModalCourse(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-black/30 hover:bg-black/60 text-white flex items-center justify-center transition cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-0.5 rounded-full bg-white/20 backdrop-blur-md">
                  {activeModalCourse.category}
                </span>
                <span className="text-xs font-semibold text-white/80">
                  {activeModalCourse.duration}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight mb-2">
                {activeModalCourse.title}
              </h3>

              <p className="text-xs sm:text-sm font-semibold text-white/90">
                {activeModalCourse.tagline}
              </p>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
              {/* Outcomes */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Key Practical Takeaways</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeModalCourse.keyOutcomes.map((outcome, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <span className="size-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curriculum Breakdown */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-violet-600" />
                  <span>Curriculum Breakdown ({activeModalCourse.modules.length} Modules)</span>
                </h4>
                <div className="space-y-3">
                  {activeModalCourse.modules.map((mod) => (
                    <div key={mod.number} className="p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-violet-300 transition">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-900">
                          {mod.number}. {mod.title}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                          {mod.duration}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {mod.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="p-5 sm:px-8 border-t border-slate-100 bg-slate-50/70 flex flex-col sm:flex-row items-center justify-between gap-4">
              <a
                href={activeModalCourse.idplrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-600 hover:text-violet-800 transition"
              >
                <span>View IDPLR Package Details</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setActiveModalCourse(null)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold transition"
                >
                  Close
                </button>
                <Link
                  to="/#live-hub"
                  onClick={() => setActiveModalCourse(null)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-xs font-bold shadow-md shadow-violet-500/25 active:scale-95 transition"
                >
                  <span>Enroll In Masterclass</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
