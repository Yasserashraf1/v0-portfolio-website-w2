"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Download, MessageCircle } from "lucide-react"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"
import { CertificatesCarousel } from "@/components/certificates-carousel"

export default function Portfolio() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-primary animate-in fade-in slide-in-from-left-4 duration-700">
              Yasser Ashraf
            </h1>
            <div className="flex items-center space-x-6">
              <div className="hidden md:flex space-x-6 animate-in fade-in slide-in-from-right-4 duration-700 delay-200">
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer hover:scale-105 transform duration-200"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("skills")}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer hover:scale-105 transform duration-200"
                >
                  Skills
                </button>
                <button
                  onClick={() => scrollToSection("what-sets-me-apart")}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer hover:scale-105 transform duration-200"
                >
                  Why Me
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer hover:scale-105 transform duration-200"
                >
                  Projects
                </button>
                <button
                  onClick={() => scrollToSection("experience")}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer hover:scale-105 transform duration-200"
                >
                  Experience
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer hover:scale-105 transform duration-200"
                >
                  Contact
                </button>
              </div>
              <div className="animate-in fade-in slide-in-from-right-4 duration-700 delay-300">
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
                alt="Yasser Ashraf"
                width={200}
                height={200}
                className="rounded-full mx-auto mb-6 border-4 border-primary/20 shadow-lg animate-in fade-in zoom-in-50 duration-1000"
              />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Hi, I'm <span className="text-primary">Yasser Ashraf</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            Mobile App Developer who turns ideas into production-ready mobile apps with Flutter | Senior Data Science
            student passionate about AI & ML
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
            <Button size="lg" className="text-lg px-8 hover:scale-105 transition-transform duration-200" asChild>
              <a href="mailto:yasserashraf3142@gmail.com">
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 bg-transparent hover:scale-105 transition-transform duration-200"
              asChild
            >
              <a
                href="https://drive.google.com/file/d/1I3MZ4udBxtIFtXGNpo8yv3isAl8oRqde/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="mr-2 h-5 w-5" />
                Download CV
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
            About Me
          </h2>
          <div className="max-w-4xl mx-auto">
            <Card className="relative overflow-hidden group hover:shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-right-8 duration-1000 delay-200">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-8 relative z-10">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4 animate-in fade-in slide-in-from-left-4 duration-700 delay-300">
                    <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0 animate-pulse"></div>
                    <p className="text-lg leading-relaxed">
                      <strong className="text-primary">Flutter Developer</strong> with 1+ year of experience shipping production apps to Google Play. I take projects from zero to live — <strong className="text-primary">Order</strong> (multi-platform delivery ecosystem) and <strong className="text-primary">Naseej</strong> (full-stack Egyptian carpets marketplace) are live proof.
                    </p>
                  </div>

                  <div className="flex items-start space-x-4 animate-in fade-in slide-in-from-left-4 duration-700 delay-500">
                    <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0 animate-pulse"></div>
                    <p className="text-lg leading-relaxed">
                      Currently working remotely as an <strong className="text-primary">AI-Assisted Software Engineer</strong> on a large-scale marketplace in Germany, reviewing AI-generated code and enforcing security architecture on production codebases.
                    </p>
                  </div>

                  <div className="flex items-start space-x-4 animate-in fade-in slide-in-from-left-4 duration-700 delay-700">
                    <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0 animate-pulse"></div>
                    <p className="text-lg leading-relaxed">
                      <strong className="text-primary">Stack:</strong> Flutter · Dart · GetX · Riverpod · Firebase · PHP/MySQL · REST APIs · MVVM. Final-year Data Science student at Alexandria University (CGPA 3.6/4.0), graduating July 2026 — I build apps that are functional, secure, and intelligent.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-border/50">
                  <div className="text-center animate-in fade-in zoom-in-50 duration-700 delay-900">
                    <div className="text-2xl font-bold text-primary">4+</div>
                    <div className="text-sm text-muted-foreground">Efficient Mobile App Projects</div>
                  </div>
                  <div className="text-center animate-in fade-in zoom-in-50 duration-700 delay-1000">
                    <div className="text-2xl font-bold text-primary">3+</div>
                    <div className="text-sm text-muted-foreground">Mobile App Certifications & Internships</div>
                  </div>
                  <div className="text-center animate-in fade-in zoom-in-50 duration-700 delay-1100">
                    <div className="text-2xl font-bold text-primary">3.6</div>
                    <div className="text-sm text-muted-foreground">CGPA</div>
                  </div>
                  <div className="text-center animate-in fade-in zoom-in-50 duration-700 delay-1200">
                    <div className="text-2xl font-bold text-primary">✨</div>
                    <div className="text-sm text-muted-foreground">Efficient Data Science Experience</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
            Core Skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-left-8 duration-1000 delay-100 hover:rotate-1">
              <CardHeader className="pb-4">
                <CardTitle className="text-primary flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
                  <span>Mobile Development</span>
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
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-300"
                  >
                    Php
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-400"
                  >
                    Android
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-500"
                  >
                    Kotlin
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
                    SQLite
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-800"
                  >
                    REST API
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-900"
                  >
                    MySQL
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-1000"
                  >
                    Sqflite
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
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-1100"
                  >
                    GetX
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in zoom-in-75 duration-1000 delay-200 hover:-rotate-1">
              <CardHeader className="pb-4">
                <CardTitle className="text-primary flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full animate-bounce delay-100"></div>
                  <span>Data Science & AI</span>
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
                    TensorFlow
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-700"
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
                  <span>Tools & Technologies</span>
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
                    MySQL
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-800"
                  >
                    MongoDB
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-900"
                  >
                    Cursor AI
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-1000"
                  >
                    Codeium
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 animate-in fade-in zoom-in-50 duration-500 delay-1000"
                  >
                    AI Agents
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What Sets Me Apart Section */}
      <section id="what-sets-me-apart" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 animate-in fade-in slide-in-from-top-4 duration-700">
            🌟 What Sets Me Apart
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            Discover the unique combination of skills and experiences that make me the ideal choice for your next
            project
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-in fade-in slide-in-from-left-8 duration-1000 delay-100 hover:rotate-1">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300 animate-in zoom-in-50 duration-500 delay-200">
                  <div className="text-2xl group-hover:scale-110 transition-transform duration-300 animate-bounce">
                    🎯
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-primary">Dual Expertise</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Unique combination of mobile development and data science skills enables me to build intelligent,
                  data-driven applications that stand out in the market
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
                <h3 className="text-xl font-semibold mb-3 text-primary">Industry Training</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Comprehensive training from prestigious institutions (MCIT, ITI, NTI) ensures I'm equipped with the
                  latest industry standards and best practices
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
                <h3 className="text-xl font-semibold mb-3 text-primary">Team Collaboration</h3>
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
                <h3 className="text-xl font-semibold mb-3 text-primary">Continuous Learning</h3>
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
                <h3 className="text-xl font-semibold mb-3 text-primary">Problem-Solving</h3>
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
                <h3 className="text-xl font-semibold mb-3 text-primary">End-to-End Development</h3>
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
          <h2 className="text-4xl font-bold text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl mb-2">Naseej – Egyptian Handmade Carpets</CardTitle>
                    <CardDescription>Flutter + PHP/MySQL | Dec 2025</CardDescription>
                  </div>
                  <Image src="./naseej-logo.png" alt="Naseej App" width={60} height={60} className="rounded-lg" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Full-stack multi-app e-commerce ecosystem for Egyptian handmade carpets. Features customer app, admin
                  panel, secure JWT authentication, role-based access, real-time updates, and 100+ API endpoints with
                  advanced product management and order processing.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge>Flutter</Badge>
                  <Badge>PHP</Badge>
                  <Badge>MySQL</Badge>
                  <Badge>E-Commerce</Badge>
                  <Badge>JWT Auth</Badge>
                  <Badge>RESTful API</Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href="https://github.com/naseej-egypt" target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a
                      href="https://www.notion.so/Naseej-Egyptian-Handmade-Carpets-E-Commerce-Platform-2bda69d3cbe680cfaf5fc8220ea12bde?source=copy_link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a href="https://yasser-ashraf.itch.io/naseej" target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-right-4 duration-700 delay-200">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl mb-2">Notes App – Flutter & PHP</CardTitle>
                    <CardDescription>Flutter + PHP/MySQL | Sep 2025</CardDescription>
                  </div>
                  <Image src="/notes-app.png" alt="Notes App" width={60} height={60} className="rounded-lg" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Full-stack notes application with secure authentication, user profiles, and file uploads. Features
                  multi-language support, dark/light mode, favorites system, and real-time sync with modern responsive
                  UI/UX.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge>Flutter</Badge>
                  <Badge>PHP</Badge>
                  <Badge>MySQL</Badge>
                  <Badge>Authentication</Badge>
                  <Badge>Multi-language</Badge>
                  <Badge>Real-time</Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href="https://github.com/Yasserashraf1/Notes-App" target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a
                      href="https://www.notion.so/269a69d3cbe68029a23cc8c536bc5e20?pvs=25"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a href="https://yasser-ashraf.itch.io/notes-app" target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-left-4 duration-700 delay-300">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl mb-2">Nomly - Recipe Application</CardTitle>
                    <CardDescription>Android Kotlin | Jul 2025</CardDescription>
                  </div>
                  <Image
                    src="/images/sep-207-2c-202025-2c-2012-48-12-20am.png"
                    alt="Nomly App"
                    width={60}
                    height={60}
                    className="rounded-lg"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Built full-featured recipe app using Kotlin with MVVM architecture. Implemented Retrofit for API calls
                  and Room for local database.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge>Kotlin</Badge>
                  <Badge>MVVM</Badge>
                  <Badge>Retrofit</Badge>
                  <Badge>Room</Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href="https://github.com/Yasserashraf1/Nomly" target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a
                      href="https://www.notion.so/Nomly-Recipe-Application-269a69d3cbe6807a9c48d37df109692e?source=copy_link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-right-4 duration-700 delay-400">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl mb-2">HR Management System</CardTitle>
                    <CardDescription>Data Science & AI | 2024</CardDescription>
                  </div>
                  <Image
                    src="/images/chatgpt-20image-20sep-209-2c-202025-2c-2002-52-41-20pm.png"
                    alt="HR Management System"
                    width={60}
                    height={60}
                    className="rounded-lg"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Developed HR system combining manual record management with AI-driven analytics. Implemented
                  predictive analytics for HR decision-making.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge>Python</Badge>
                  <Badge>Machine Learning</Badge>
                  <Badge>Predictive Analytics</Badge>
                  <Badge>Data Visualization</Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" asChild>
                    <a
                      href="https://github.com/Yasserashraf1/Yasserashraf1-HR-Management-System-FCDS-NEGEh"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a
                      href="https://www.notion.so/NEGEh-HR-Management-System-269a69d3cbe680a6ae77c49d29b77486?source=copy_link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Professional Experience
          </h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <Card className="hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
              <CardHeader>
                <CardTitle>Mobile App Developer Trainee</CardTitle>
                <CardDescription>Ministry of Communications and Information Technology (MCIT) - DEPI</CardDescription>
                <p className="text-sm text-muted-foreground">Nov 2024 - May 2025 | Alexandria, Egypt (Hybrid)</p>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Completed multiple hands-on projects covering Dart, Flutter, Kotlin, and Firebase integration</li>
                  <li>Built cross-platform applications with responsive UI/UX design</li>
                  <li>Applied Android security principles and version control with Git & GitHub</li>
                  <li>Worked on real-world projects simulating industry environments</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-right-4 duration-700 delay-200">
              <CardHeader>
                <CardTitle>Android Development Intern</CardTitle>
                <CardDescription>Information Technology Institute (ITI)</CardDescription>
                <p className="text-sm text-muted-foreground">Jul 2025 - Sep 2025 | Smart Village, Egypt</p>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Learned Kotlin for Android development and Git/GitHub best practices</li>
                  <li>Participated in group final project "Nomly" as part of a 4-member team</li>
                  <li>Contributed to app design and development using modern Android technologies</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-left-4 duration-700 delay-300">
              <CardHeader>
                <CardTitle>AI Intern</CardTitle>
                <CardDescription>National Telecommunication Institute (NTI)</CardDescription>
                <p className="text-sm text-muted-foreground">Aug 2024 | Smart Village, Egypt (Remote)</p>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Developed Python proficiency for AI and machine learning applications</li>
                  <li>Gained hands-on experience with TensorFlow and real-world AI applications</li>
                  <li>Implemented object detection using YOLOv8 and sentiment analysis with LSTM</li>
                  <li>Built real-time object tracking and counting systems</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Let's Connect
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
                      <p className="font-medium">Email</p>
                      <p className="text-muted-foreground">yasserashraf3142@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-muted-foreground">+201003640081</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-muted-foreground">Alexandria, Egypt</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Linkedin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">LinkedIn</p>
                      <p className="text-muted-foreground">in/yasserashraf</p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-center space-x-4 mt-8">
                  <Button asChild>
                    <a href="mailto:yasserashraf3142@gmail.com">
                      <Mail className="mr-2 h-4 w-4" />
                      Send Email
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
          <p className="text-muted-foreground">© 2025 Yasser Ashraf. Built with Next.js and Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  )
}
