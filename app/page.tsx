"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Download, MessageCircle, Glasses } from "lucide-react"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"
import { CertificatesCarousel } from "@/components/certificates-carousel"
import { useEffect, useState } from "react"

export default function Portfolio() {
  const [locale, setLocale] = useState<"en" | "ar">("en")
  const isArabic = locale === "ar"

  useEffect(() => {
    // Scroll reveal observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view")
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1 })

    // Observe all scroll-reveal elements
    const revealElements = document.querySelectorAll(".scroll-reveal")
    revealElements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  const copy = isArabic ? {
    about: "نبذة عني", skills: "المهارات", whyMe: "ما يميزني", projects: "المشاريع", experience: "الخبرة المهنية", contact: "تواصل معي",
    hero: "مهندس برمجيات ومطور تطبيقات Flutter | أبني تطبيقات منشورة على Google Play | أطور تطبيقات آمنة وقابلة للتوسع",
    getInTouch: "تواصل معي", downloadCv: "تحميل السيرة الذاتية", creativity: "حيث يلتقي الإبداع بالبرمجة",
    aboutTitle: "نبذة عني", experienceTitle: "الخبرة المهنية", skillsTitle: "المهارات التقنية", projectsTitle: "المشاريع المميزة", contactTitle: "تواصل معي",
    contactIntro: "هل لديك فكرة أو فرصة تعاون؟ يسعدني أن أسمع منك.", email: "البريد الإلكتروني", phone: "الهاتف", location: "الموقع", linkedIn: "لينكدإن",
    name: "ياسر أشرف", shipped: "تطبيقات منشورة", years: "سنوات من الخبرة العملية", screens: "شاشة في تطبيقات الهاتف", cgpa: "المعدل التراكمي الجامعي", googlePlay: "Google Play", code: "الكود", playStore: "متجر Google Play", builtWith: "بُني باستخدام Next.js وTailwind CSS",
    setsApart: "ما يميزني", setsApartIntro: "اكتشف مزيج المهارات والخبرات الذي يساعدني على بناء حلول مناسبة لاحتياجات مشروعك.", mobileData: "تطبيقات الهاتف وعلوم البيانات", mobileDataText: "خبرتي في تطوير تطبيقات الهاتف، مع أساس قوي في علوم البيانات، تساعدني على بناء تطبيقات موثوقة وسهلة الصيانة وفهم مشكلات المنتجات بوضوح.", training: "تدريب عملي", trainingText: "ساعدني التدريب في مؤسسات MCIT وITI وNTI على فهم معايير الصناعة وأفضل ممارسات تطوير البرمجيات.", teamwork: "العمل الجماعي", teamworkText: "أمتلك خبرة في العمل ضمن فرق، مع تواصل واضح وقدرة على التعاون في المشاريع المعقدة.", learning: "التعلم المستمر", learningText: "أتابع التقنيات والاتجاهات الحديثة باستمرار لأستخدم حلولاً عصرية وفعالة.", problemSolving: "حل المشكلات", problemSolvingText: "أجمع بين التفكير التحليلي والتنفيذ العملي للتعامل مع التحديات المعقدة وتقديم حلول مفيدة.", endToEnd: "التطوير من البداية للنهاية", endToEndText: "من الفكرة إلى نشر التطبيق، أتابع دورة التطوير كاملة مع الاهتمام بالجودة والأداء.",
  } : {
    about: "About", skills: "Skills", whyMe: "Why Me", projects: "Projects", experience: "Experience", contact: "Contact",
    hero: "Software Engineer & Flutter Developer | Shipping production apps to Google Play | Building secure, scalable applications",
    getInTouch: "Get In Touch", downloadCv: "Download CV", creativity: "Where Creativity Meets Code",
    aboutTitle: "About Me", experienceTitle: "Professional Experience", skillsTitle: "Technical Skills", projectsTitle: "Featured Projects", contactTitle: "Get In Touch",
    contactIntro: "Have an idea or an opportunity? I would love to hear from you.", email: "Email", phone: "Phone", location: "Location", linkedIn: "LinkedIn",
    name: "Yasser Ashraf", shipped: "Production Apps Shipped", years: "Years Production Experience", screens: "Mobile Screens Delivered", cgpa: "University CGPA", googlePlay: "Google Play", code: "Code", playStore: "Play Store", builtWith: "Built with Next.js and Tailwind CSS",
    setsApart: "What Sets Me Apart", setsApartIntro: "Discover the combination of skills and experience that helps me build the right solution for your project.", mobileData: "Mobile & Data Science", mobileDataText: "Mobile development experience backed by data science foundations helps me build reliable, maintainable applications and reason clearly about real product problems.", training: "Industry Training", trainingText: "Training from MCIT, ITI, and NTI helped me learn industry standards and modern software development practices.", teamwork: "Team Collaboration", teamworkText: "I work effectively in team environments with clear communication and a collaborative approach to complex projects.", learning: "Continuous Learning", learningText: "I keep learning modern technologies and trends so projects benefit from current, practical solutions.", problemSolving: "Problem-Solving", problemSolvingText: "I combine analytical thinking with practical implementation to solve complex challenges and deliver useful solutions.", endToEnd: "End-to-End Development", endToEndText: "From idea to deployment, I manage the full development lifecycle with attention to quality and performance.",
  }

  return (
    <div lang={locale} dir={isArabic ? "rtl" : "ltr"} className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-primary animate-in fade-in slide-in-from-left-4 duration-700">
              {copy.name}
            </h1>
            <div className="flex items-center space-x-6">
              <div className="hidden md:flex space-x-6 animate-in fade-in slide-in-from-right-4 duration-700 delay-200">
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer hover:scale-105 transform duration-200"
                  >
                  {copy.about}
                </button>
                <button
                  onClick={() => scrollToSection("skills")}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer hover:scale-105 transform duration-200"
                >
                  {copy.skills}
                </button>
                <button
                  onClick={() => scrollToSection("what-sets-me-apart")}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer hover:scale-105 transform duration-200"
                >
                  {copy.whyMe}
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer hover:scale-105 transform duration-200"
                >
                  {copy.projects}
                </button>
                <button
                  onClick={() => scrollToSection("experience")}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer hover:scale-105 transform duration-200"
                >
                  {copy.experience}
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer hover:scale-105 transform duration-200"
                >
                  {copy.contact}
                </button>
              </div>
              <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-4 duration-700 delay-300">
                <button
                  type="button"
                  onClick={() => setLocale(isArabic ? "en" : "ar")}
                  className="rounded-full border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                  aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
                >
                  {isArabic ? "EN" : "عربي"}
                </button>
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="mb-8">
            <div className="relative inline-block">
              <Image
                src="/images/photo-2025-09-04-23-11-36.jpeg"
                alt={copy.name}
                width={200}
                height={200}
                className="rounded-full mx-auto mb-6 border-4 border-primary/20 shadow-lg animate-in fade-in zoom-in-50 duration-1000"
              />
              <div className="absolute -bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border-2 border-border bg-background px-6 py-3 text-base font-semibold text-foreground shadow-md sm:px-7 sm:py-3.5 sm:text-lg">
                <Glasses className="h-5 w-5 text-[#24104f]" strokeWidth={2.5} fill="#6d43b5" aria-hidden="true" />
                <span>{copy.creativity}</span>
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance animate-slide-down" style={{animationDelay: '0.1s'}}>
            {isArabic ? "مرحباً، أنا " : "Hi, I'm "}<span className="text-primary">{copy.name}</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty animate-slide-down" style={{animationDelay: '0.3s'}}>
{copy.hero}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
            <Button size="lg" className="text-lg px-8 hover:scale-105 transition-transform duration-200" asChild>
              <a href="mailto:yasserashraf3142@gmail.com">
                <Mail className="mr-2 h-5 w-5" />
                {copy.getInTouch}
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 bg-transparent hover:scale-105 transition-transform duration-200"
              asChild
            >
              <a
                href="https://drive.google.com/file/d/1r15lZ_B4Bbn3gl3uvA7dU7Hhi2TWHRQG/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                title="Download Yasser Ashraf Flutter Developer CV"
              >
                <Download className="mr-2 h-5 w-5" />
                {copy.downloadCv}
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 scroll-reveal">
              {copy.aboutTitle}

          </h2>
          <div className="max-w-4xl mx-auto">
            <Card className="relative overflow-hidden group hover:shadow-2xl transition-all duration-500 scroll-reveal">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-8 relative z-10">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4 animate-in fade-in slide-in-from-left-4 duration-700 delay-300">
                    <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0 animate-pulse"></div>
                    <p className="text-lg leading-relaxed">
                      <strong className="text-primary">{isArabic ? "مهندس برمجيات ومطور تطبيقات Flutter" : "Software Engineer and Flutter Developer"}</strong> {isArabic ? "أمتلك خبرة عملية في تحويل منتجات الهاتف من الفكرة إلى النشر على Google Play، وأبني تطبيقات سهلة الصيانة تركز على المستخدم باستخدام بنية نظيفة وإدارة حالة واضحة وتكاملات موثوقة." : "with hands-on experience taking production mobile products from concept to Google Play. I build maintainable, user-focused applications with clean architecture, thoughtful state management, and reliable integrations."}
                    </p>
                  </div>

                  <div className="flex items-start space-x-4 animate-in fade-in slide-in-from-left-4 duration-700 delay-500">
                    <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0 animate-pulse"></div>
                    <p className="text-lg leading-relaxed">
                      {isArabic ? "عملت سابقاً عن بُعد كـ " : "Previously worked remotely as a "}<strong className="text-primary">{isArabic ? "مهندس برمجيات (Flutter)" : "Software Engineer (Flutter)"}</strong> {isArabic ? "في تطبيق Dakish، وهو سوق إلكتروني سوري باللغة العربية يخدم العملاء، وكان العميل يقيم في ألمانيا، وذلك من مارس إلى يونيو 2026. ساهمت في تطوير ميزات حقيقية وتحسين الواجهات وإصلاح الأخطاء ومراجعة البنية البرمجية." : "on Dakish, a Syrian Arabic marketplace serving customers through a client based in Germany, from March to June 2026. I contributed to production features, UI improvements, bug fixes, and architecture reviews."}
                    </p>
                  </div>

                  <div className="flex items-start space-x-4 animate-in fade-in slide-in-from-left-4 duration-700 delay-700">
                    <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0 animate-pulse"></div>
                    <p className="text-lg leading-relaxed">
                      <strong className="text-primary">Mobile engineering focus:</strong> Flutter · Dart · Riverpod · BLoC/Cubit · Firebase · Supabase · REST APIs · Clean Architecture · MVVM.
                    </p>
                  </div>

                  <div className="flex items-start space-x-4 animate-in fade-in slide-in-from-left-4 duration-700 delay-900">
                    <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0 animate-pulse"></div>
                    <p className="text-lg leading-relaxed">
                      {isArabic ? "حاصل على بكالوريوس علوم الحاسب والبيانات من جامعة الإسكندرية مع مرتبة الشرف ومعدل تراكمي 3.6 من 4.0." : "I hold a B.Sc. in Computer & Data Science from Alexandria University with an honors degree and a CGPA of 3.6/4.0."}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-border/50">
                  <div className="text-center animate-in fade-in zoom-in-50 duration-700 delay-900">
                    <div className="text-2xl font-bold text-primary">4+</div>
                    <div className="text-sm text-muted-foreground">{copy.shipped}</div>
                  </div>
                  <div className="text-center animate-in fade-in zoom-in-50 duration-700 delay-1000">
                    <div className="text-2xl font-bold text-primary">1+</div>
                    <div className="text-sm text-muted-foreground">{copy.years}</div>
                  </div>
                  <div className="text-center animate-in fade-in zoom-in-50 duration-700 delay-1100">
                    <div className="text-2xl font-bold text-primary">70+</div>
                    <div className="text-sm text-muted-foreground">{copy.screens}</div>
                  </div>
                  <div className="text-center animate-in fade-in zoom-in-50 duration-700 delay-1200">
                    <div className="text-2xl font-bold text-primary">3.6</div>
                    <div className="text-sm text-muted-foreground">{copy.cgpa}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-12 scroll-reveal">{copy.experienceTitle}</h2>
          <div className="space-y-6">
            <Card className="hover:shadow-xl transition-all duration-500">
              <CardHeader>
                <CardTitle>{isArabic ? "Dakish – تطبيق سوق إلكتروني عربي" : "Dakish – Arabic Marketplace App"}</CardTitle>
                <CardDescription>{isArabic ? "مهندس برمجيات (Flutter)، دوام جزئي · ألمانيا، عن بُعد" : "Software Engineer (Flutter, AI-Assisted), Part-Time · Germany, Remote"}</CardDescription>
                <p className="text-sm text-muted-foreground">Mar 2026 – Jun 2026</p>
                <Button size="sm" variant="outline" className="mt-3" asChild>
                  <a href="https://play.google.com/store/apps/details?id=com.dakish.app.dakish_app" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    {copy.googlePlay}
                  </a>
                </Button>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>{isArabic ? "حسّنت تجربة وواجهة الاستخدام في شاشات السوق، بما في ذلك تصميم الأقسام وسلوك التمرير وخطوات عرض المنتجات." : "Improved UI/UX across marketplace screens, including category redesign, scrolling behavior, and listing flows."}</li>
                  <li>Resolved 20+ Flutter bugs across wallet, profile, search, navigation, and listing features, including asynchronous data updates and scroll-position handling.</li>
                  <li>Audited Supabase security, backend configuration, and Flutter architecture, identifying permission issues and performance concerns.</li>
                  <li>Documented system flows with structured AI-assisted technical specifications to guide implementation and collaborated with the project owner on product direction.</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="hover:shadow-xl transition-all duration-500">
              <CardHeader>
                <CardTitle>Order – Delivery & E-Commerce Platform</CardTitle>
                <CardDescription>{isArabic ? "مهندس تطبيقات هاتف Flutter مستقل لمنصة Google Play · فلسطين، عن بُعد" : "Freelance Google Play Mobile App Engineer (Flutter) · Palestine, Remote"}</CardDescription>
                <p className="text-sm text-muted-foreground">Apr 2026 – May 2026</p>
                <Button size="sm" variant="outline" className="mt-3" asChild>
                  <a href="https://play.google.com/store/apps/details?id=com.yasser.order" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    {copy.googlePlay}
                  </a>
                </Button>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>{isArabic ? "صممت تطبيقين احترافيين بـ Flutter: تطبيق طلبات العملاء ولوحة تحكم البائع والإدارة، بأكثر من 70 شاشة، مع إدارة حالة Riverpod ودعم العربية والإنجليزية واتجاهي RTL وLTR." : "Architected two production-grade Flutter apps, Customer Ordering and Vendor/Admin Dashboard, spanning 70+ screens with Riverpod state management and Arabic/English RTL/LTR localization."}</li>
                  <li>Engineered real-time order lifecycle tracking and alert dispatch with Firebase Cloud Messaging (FCM), including background handlers, token rotation, and deep-linked routing.</li>
                  <li>Built secure, resilient REST networking with standardized error handling, Bearer token authorization, encryption at rest via flutter_secure_storage, and in-memory caching.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 scroll-reveal">
              {copy.skillsTitle}

          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-left-8 duration-1000 delay-100 hover:rotate-1">
              <CardHeader className="pb-4">
                <CardTitle className="text-primary flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
                  <span>{isArabic ? "تطوير تطبيقات الهاتف وإدارة الحالة" : "Mobile Development & State Management"}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-200"
                  >
                    Flutter
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-300"
                  >
                    Dart
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-400"
                  >
                    Java
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-500"
                  >
                    OOP
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-600"
                  >
                    Firebase
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-700"
                  >
                    Supabase
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-800"
                  >
                    SQLite
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-800"
                  >
                    REST APIs
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-900"
                  >
                    BLoC / Cubit
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-1000"
                  >
                    Dio
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-1000"
                  >
                    Hive
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-1100"
                  >
                    MVVM
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-1100"
                  >
                    Riverpod
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in zoom-in-75 duration-1000 delay-200 hover:-rotate-1">
              <CardHeader className="pb-4">
                <CardTitle className="text-primary flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full animate-bounce delay-100"></div>
                  <span>{isArabic ? "علوم البيانات والذكاء الاصطناعي" : "Data Science & AI"}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-300"
                  >
                    Python
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-400"
                  >
                    R
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-500"
                  >
                    Machine Learning
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-600"
                  >
                    YOLOv8
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-800"
                  >
                    Pandas
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-900"
                  >
                    NumPy
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-1000"
                  >
                    Tableau
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-right-8 duration-1000 delay-300 hover:rotate-1">
              <CardHeader className="pb-4">
                <CardTitle className="text-primary flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full animate-bounce delay-200"></div>
                  <span>{isArabic ? "الأدوات والتقنيات" : "Tools & Technologies"}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-400"
                  >
                    Git/GitHub
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-500"
                  >
                    Android Studio
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-600"
                  >
                    VS Code
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-700"
                  >
                    Data Structures & Algorithms
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-800"
                  >
                    Postman
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-900"
                  >
                    Figma
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* {copy.setsApart} Section */}
      <section id="what-sets-me-apart" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 scroll-reveal">
          {copy.setsApart}
        </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            {copy.setsApartIntro}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-in fade-in slide-in-from-left-8 duration-1000 delay-100 hover:rotate-1">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300 animate-in zoom-in-50 duration-500 delay-200">
                  <div className="text-2xl group-hover:scale-110 transition-transform duration-300 animate-bounce">
                    🎯
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-primary">{copy.mobileData}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {copy.mobileDataText}
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-in fade-in zoom-in-75 duration-1000 delay-200 hover:-rotate-1">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300 animate-in zoom-in-50 duration-500 delay-300">
                  <div className="text-2xl group-hover:scale-110 transition-transform duration-300 animate-bounce delay-100">
                    🏆
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-primary">{copy.training}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {copy.trainingText}
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-in fade-in slide-in-from-right-8 duration-1000 delay-300 hover:rotate-1">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300 animate-in zoom-in-50 duration-500 delay-400">
                  <div className="text-2xl group-hover:scale-110 transition-transform duration-300 animate-bounce delay-200">
                    🤝
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-primary">{copy.teamwork}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Proven experience working in team environments with strong communication skills and ability to
                  collaborate effectively on complex projects
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-in fade-in slide-in-from-left-8 duration-1000 delay-400 hover:-rotate-1">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300 animate-in zoom-in-50 duration-500 delay-500">
                  <div className="text-2xl group-hover:scale-110 transition-transform duration-300 animate-bounce delay-300">
                    📚
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-primary">{copy.learning}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Always staying updated with latest technologies and trends, ensuring your projects leverage
                  cutting-edge solutions and modern development practices
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-in fade-in zoom-in-75 duration-1000 delay-500 hover:rotate-1">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300 animate-in zoom-in-50 duration-500 delay-600">
                  <div className="text-2xl group-hover:scale-110 transition-transform duration-300 animate-bounce delay-400">
                    🧠
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-primary">{copy.problemSolving}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Strong analytical thinking combined with practical implementation skills to tackle complex challenges
                  and deliver innovative solutions
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-in fade-in slide-in-from-right-8 duration-1000 delay-600 hover:-rotate-1">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300 animate-in zoom-in-50 duration-500 delay-700">
                  <div className="text-2xl group-hover:scale-110 transition-transform duration-300 animate-bounce delay-500">
                    🚀
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-primary">{copy.endToEnd}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  From ideation to deployment of production-ready applications, I handle the complete development
                  lifecycle with attention to quality and performance
                </p>
              </CardContent>
            </Card>
          </div>

          <CertificatesCarousel />
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 scroll-reveal">
              {copy.projectsTitle}

          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl mb-2">Order – Delivery & E-Commerce Platform</CardTitle>
                    <CardDescription>Flutter · Riverpod · Firebase | Production App</CardDescription>
                  </div>
                  <Image src="/launcher1.jpg" alt="Order App" width={60} height={60} className="rounded-lg" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Comprehensive delivery and e-commerce ecosystem with dedicated Customer and Admin mobile apps built with Flutter and Riverpod. Features resilient REST networking, regional order routing, secure authentication, and real-time FCM push notifications throughout the order lifecycle.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge>Flutter</Badge>
                  <Badge>Riverpod</Badge>
                  <Badge>REST API</Badge>
                  <Badge>Firebase Cloud Messaging</Badge>
                  <Badge>E-Commerce</Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href="https://github.com/Order-gaza" target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      {copy.code}
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a href="https://play.google.com/store/apps/details?id=com.yasser.order" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      {copy.playStore}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-right-4 duration-700 delay-200">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl mb-2">Naseej – Egyptian Handmade Carpets</CardTitle>
                    <CardDescription>Flutter · Riverpod · REST API | Production App</CardDescription>
                  </div>
                  <Image src="./naseej-logo.png" alt="Naseej App" width={60} height={60} className="rounded-lg" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Full-scale e-commerce ecosystem for Egyptian handmade carpets, spanning dedicated customer and admin Flutter apps. Features Riverpod state management, secure authentication, role-based access, real-time updates, product customization, and advanced order processing.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge>Flutter</Badge>
                  <Badge>Riverpod</Badge>
                  <Badge>RESTful API</Badge>

                  <Badge>Authentication</Badge>
                  <Badge>Multi-language</Badge>
                  <Badge>Real-time</Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href="https://github.com/naseej-egypt" target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      {copy.code}
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a href="https://play.google.com/store/apps/details?id=com.yasser.naseej" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      {copy.playStore}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-left-4 duration-700 delay-300">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl mb-2">Renty – Sports Equipment Rental Platform</CardTitle>
                    <CardDescription>Flutter · BLoC/Cubit · Clean Architecture | Graduation Project</CardDescription>
                  </div>
                  <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-d6dnqB7fyArWB3SH9njhj7PhubPBrK.png" alt="Renty logo" width={60} height={60} className="w-[60px] h-[60px] rounded-lg object-cover" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Production-ready peer-to-peer rental platform built across 30+ responsive screens. Includes secure startup root and jailbreak detection, Android screenshot prevention with FLAG_SECURE, real-time chat, audio messaging, and WebSocket-powered communication.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge>Flutter</Badge>
                  <Badge>BLoC/Cubit</Badge>
                  <Badge>Clean Architecture</Badge>
                  <Badge>WebSockets</Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href="https://github.com/renty0/renty" target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      {copy.code}
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a href="https://play.google.com/store/apps/details?id=com.yasser.renty" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      {copy.playStore}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-right-4 duration-700 delay-400">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl mb-2">SmartSchool – School Management Platform</CardTitle>
                    <CardDescription>Flutter · Dart · Firebase · Clean Architecture</CardDescription>
                  </div>
                  <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tecPoB-CyRBgCaIKgrmvIlCyAruZvpd4z3OUF.jpg" alt="Smart School app logo" width={60} height={60} className="w-[60px] h-[60px] rounded-lg object-cover" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Offline-capable educational platform for Egyptian secondary students, combining structured lessons, embedded video resources, interactive quizzes, gamification, profiles, and progress tracking in a modular Flutter architecture. SQLite persistence keeps learning data available without an internet connection.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge>Flutter</Badge>
                  <Badge>Dart</Badge>
                  <Badge>Firebase</Badge>
                  <Badge>Responsive UI</Badge>
                </div>
                <Button size="sm" variant="outline" asChild>
                  <a href="https://yasser-ashraf.itch.io/smart-school-interactive-educational-platform" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Preview &amp; Download
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 scroll-reveal">
            Let&apos;s Connect
          </h2>
          <div className="max-w-2xl mx-auto">
            <Card className="hover:shadow-xl transition-all duration-500 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              <CardContent className="p-8">
                <p className="text-center text-lg mb-8 text-muted-foreground">
                  I'm always interested in discussing new opportunities, collaborating on exciting projects, or sharing
                  knowledge about mobile development and data science.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">{copy.email}</p>
                      <p className="text-muted-foreground">yasserashraf3142@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">{copy.phone}</p>
                      <p className="text-muted-foreground">+201003640081</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">{copy.location}</p>
                      <p className="text-muted-foreground">Alexandria, Egypt</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Linkedin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">{copy.linkedIn}</p>
                      <p className="text-muted-foreground">in/yasserashraf</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap justify-center gap-3 mt-8">
                  <Button asChild>
                    <a href="mailto:yasserashraf3142@gmail.com">
                      <Mail className="mr-2 h-4 w-4" />
                      {isArabic ? "إرسال بريد إلكتروني" : "Send Email"}
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href="https://github.com/Yasserashraf1" target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href="https://linkedin.com/in/yasserashraf" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="mr-2 h-4 w-4" />
                      LinkedIn
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a
                      href="https://wa.me/201003640081?text=Hello%20Eng.Yasser%20I%20saw%20your%20portfolio%20and%20want%20to%20connect%20with%20you"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">© 2025 {copy.name}. {copy.builtWith}</p>
        </div>
      </footer>
    </div>
  )
}
