import { ArrowUpRight, GraduationCap, Handshake, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export const LINKEDIN_RECOMMENDATIONS_URL =
  "https://www.linkedin.com/in/yasserashraf/details/recommendations/?detailScreenTabIndex=0"

type Lang = "en" | "ar"

type Recommendation = {
  id: string
  name: string
  initials: string
  role: Record<Lang, string>
  relationship: { en: string; ar: string; icon: "mentor" | "client" }
  date: Record<Lang, string>
  paragraphs: Record<Lang, string[]>
}

const recommendations: Recommendation[] = [
  {
    id: "amr-gaber",
    name: "Amr Gaber",
    initials: "AG",
    role: {
      en: "Art Director",
      ar: "مدير فني (Art Director)",
    },
    relationship: { en: "Mentor", ar: "مرشد مهني", icon: "mentor" },
    date: { en: "October 22, 2026", ar: "22 أكتوبر 2026" },
    paragraphs: {
      en: [
        "I supervised and mentored him while he developed several applications using Flutter. During our time working together, he demonstrated an ability to combine programming skills with user interface (UI) and user experience (UX) design. What impressed me most was his attention to detail, his ability to create attractive and user-friendly interfaces, and his commitment to quality and openness to feedback, which he consistently translated into tangible improvements.",
        "He is hardworking and continually strives to develop his skills. He is also quick-witted and a fast learner, capable of understanding new concepts and applying them effectively.",
        "I recommend him to companies and clients seeking a talented app developer who combines technical expertise with a strong design sense and a commitment to delivering a seamless user experience.",
      ],
      ar: [
        "أشرفت على تدريبه ووجّهته أثناء تطويره لعدة تطبيقات باستخدام Flutter. خلال فترة عملنا معًا، أظهر قدرة على الجمع بين مهارات البرمجة وتصميم واجهات المستخدم (UI) وتجربة المستخدم (UX). وما أثار إعجابي أكثر هو اهتمامه بالتفاصيل، وقدرته على تصميم واجهات جذابة وسهلة الاستخدام، والتزامه بالجودة وانفتاحه على الملاحظات، وهو ما ترجمه دائمًا إلى تحسينات ملموسة.",
        "إنه مجتهد ويسعى باستمرار إلى تطوير مهاراته، وسريع البديهة وسريع التعلّم، قادر على استيعاب المفاهيم الجديدة وتطبيقها بفعالية.",
        "أنصح به الشركات والعملاء الباحثين عن مطوّر تطبيقات موهوب يجمع بين الخبرة التقنية والحس التصميمي القوي والالتزام بتقديم تجربة استخدام سلسة.",
      ],
    },
  },
  {
    id: "tammam-alsaleh",
    name: "Tammam Alsaleh",
    initials: "TA",
    role: {
      en: "Client & Owner, Dakish · Germany",
      ar: "عميل ومالك تطبيق Dakish · ألمانيا",
    },
    relationship: { en: "Client", ar: "عميل", icon: "client" },
    date: { en: "October 22, 2026", ar: "22 أكتوبر 2026" },
    paragraphs: {
      en: [
        "I had the pleasure of working with Yasser Ashraf on the development of Dakish, where I came to appreciate a quality that truly sets him apart: his focus on whether a solution genuinely serves the user, not just whether it works technically.",
        "As AI tools continue to evolve at an extraordinary pace, I believe a developer's real value goes beyond writing code. It lies in the ability to think critically, evaluate results, identify overlooked issues, and understand what actually makes a product better.",
        "This is where Yasser demonstrated his strengths.",
        "Throughout his contributions to our Flutter application, he showed genuine attention to user experience, identifying usability issues, testing different scenarios, and suggesting practical improvements rather than simply implementing assigned tasks.",
        "What I particularly value about Yasser is his ability to combine modern AI-powered development tools with independent human judgment. He understands that AI-generated solutions are a starting point, not necessarily the final answer.",
        "I believe this mindset is increasingly valuable in modern development teams, where success is not just about building things faster, but about building the right things.",
        "I'm happy to recommend Yasser to any team looking for a thoughtful developer who cares about product quality, user experience, and the purpose behind the technology.",
      ],
      ar: [
        "أتيحت لي الفرصة للعمل مع ياسر أشرف على تطوير تطبيق Dakish، حيث لمست فيه صفة تميّزه حقًا: تركيزه على ما إذا كان الحل يخدم المستخدم فعلًا، وليس فقط ما إذا كان يعمل تقنيًا.",
        "مع التطور الهائل والمستمر لأدوات الذكاء الاصطناعي، أؤمن أن القيمة الحقيقية للمطوّر تتجاوز كتابة الكود؛ فهي تكمن في القدرة على التفكير النقدي، وتقييم النتائج، واكتشاف المشكلات التي قد تغيب عن الآخرين، وفهم ما يجعل المنتج أفضل فعلًا.",
        "وهنا أظهر ياسر نقاط قوته.",
        "فخلال مساهماته في تطبيقنا المبني بـ Flutter، أظهر اهتمامًا حقيقيًا بتجربة المستخدم؛ فكان يكتشف مشكلات الاستخدام، ويختبر سيناريوهات مختلفة، ويقترح تحسينات عملية بدلًا من مجرد تنفيذ المهام الموكلة إليه.",
        "وما أقدّره تحديدًا في ياسر هو قدرته على الجمع بين أدوات التطوير الحديثة المدعومة بالذكاء الاصطناعي والحكم البشري المستقل. فهو يدرك أن الحلول المولّدة بالذكاء الاصطناعي نقطة بداية، وليست بالضرورة الإجابة النهائية.",
        "أعتقد أن هذه العقلية أصبحت أكثر قيمة في فرق التطوير الحديثة، حيث لا يكمن النجاح في بناء الأشياء بشكل أسرع فحسب، بل في بناء الأشياء الصحيحة.",
        "يسعدني أن أوصي باسر لأي فريق يبحث عن مطوّر يفكّر بعمق ويهتم بجودة المنتج وتجربة المستخدم والهدف الذي يقف خلف التقنية.",
      ],
    },
  },
]

const relationshipIcons = {
  mentor: GraduationCap,
  client: Handshake,
}

export function Recommendations({ isArabic }: { isArabic: boolean }) {
  const lang: Lang = isArabic ? "ar" : "en"

  const copy = isArabic
    ? {
        eyebrow: "توصيات LinkedIn",
        title: "ماذا يقول من عملت معهم",
        intro:
          "توصيتان منشورتان علنًا على LinkedIn: واحدة من مرشد مهني وأخرى من عميل عملت معه على تطوير منتجه.",
        seeAll: "عرض كل التوصيات على LinkedIn",
        published: "منشورة علنًا على LinkedIn",
        view: "عرض التوصية على LinkedIn",
      }
    : {
        eyebrow: "LinkedIn Recommendations",
        title: "What the people I've worked with say",
        intro:
          "Two recommendations published publicly on LinkedIn — one from a mentor, one from a client whose product I helped ship.",
        seeAll: "See all on LinkedIn",
        published: "Published publicly on LinkedIn",
        view: "View recommendation on LinkedIn",
      }

  return (
    <div className="container mx-auto max-w-6xl">
      <div className="scroll-reveal mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2 className="mb-3 text-4xl font-bold text-balance">{copy.title}</h2>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{copy.intro}</p>
        </div>
        <Button variant="outline" asChild className="w-fit shrink-0 bg-transparent">
          <a href={LINKEDIN_RECOMMENDATIONS_URL} target="_blank" rel="noopener noreferrer">
            <Linkedin className="me-2 h-4 w-4" aria-hidden="true" />
            {copy.seeAll}
            <ArrowUpRight className="ms-1.5 h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {recommendations.map((item, index) => {
          const RelationshipIcon = relationshipIcons[item.relationship.icon]

          return (
            <div
              key={item.id}
              className="scroll-reveal flex"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <article className="group relative flex w-full flex-col overflow-hidden rounded-xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl sm:p-10">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute end-6 top-2 select-none font-serif text-[9rem] leading-none text-primary/15 transition-transform duration-500 group-hover:-rotate-6"
                >
                  &ldquo;
                </span>

                <header className="relative flex items-center gap-4 pe-16">
                  <div
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-lg font-bold text-primary-foreground ring-4 ring-primary/10"
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold leading-tight">{item.name}</h3>
                    <p className="mt-1 text-sm leading-snug text-muted-foreground">{item.role[lang]}</p>
                  </div>
                </header>

                <div className="relative mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                    <RelationshipIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.relationship[lang]}
                  </span>
                  <span className="text-sm text-muted-foreground">{item.date[lang]}</span>
                </div>

                <div className="relative mt-6 flex flex-1 flex-col justify-center gap-4 border-t border-border/70 pt-6">
                  {item.paragraphs[lang].map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className={
                        paragraphIndex === 0
                          ? isArabic
                            ? "text-lg leading-loose text-foreground"
                            : "font-serif text-xl italic leading-relaxed text-foreground"
                          : isArabic
                            ? "text-[15px] leading-loose text-muted-foreground"
                            : "text-[15px] leading-relaxed text-muted-foreground"
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="relative mt-auto pt-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5">
                    <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                      <Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />
                      {copy.published}
                    </span>
                    <a
                      href={LINKEDIN_RECOMMENDATIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${copy.view} — ${item.name}`}
                      className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      {copy.view}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 rtl:group-hover/link:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          )
        })}
      </div>
    </div>
  )
}
