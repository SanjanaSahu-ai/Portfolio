import { useMemo } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Globe, Figma as FigmaIcon, Brain, Code, Sparkles, Download, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";

// ==========================
// 🔧 PERSONALIZE HERE
// ==========================
const profile = {
  name: "Sanjana Sahu",
  title: "UI/UX Designer • AI/ML Student",
  location: "India",
  about:
    "Student passionate about crafting delightful, accessible interfaces and building intelligent products with data. I enjoy turning messy problems into elegant designs and prototypes—and validating them with real users and models.",
  email: "sanjanasahu3443@gmail.com",
  phone: "+91-6371349334",
  links: {
    linkedin: "https://www.linkedin.com/in/sanjana-sahu",
    github: "https://github.com/SanjanaSahu-ai",
    resume: "C:\Users\sanja\Downloads\Sanjana_Sahu-Resume.pdf", // place a file named resume.pdf in the public folder when you deploy
  },
  skills: {
    design: [
      { name: "Figma", level: 90 },
      { name: "Wireframing", level: 88 },
      { name: "Prototyping", level: 85 },
      { name: "Design Systems", level: 80 },
      { name: "Usability Testing", level: 78 },
      { name: "Accessibility", level: 76 },
    ],
    ai: [
      { name: "Python", level: 85 },
      { name: "Pandas/NumPy", level: 82 },
      { name: "Scikit-learn", level: 78 },
      { name: "TensorFlow/PyTorch", level: 70 },
      { name: "Data Viz", level: 80 },
      { name: "NLP/CV Basics", level: 68 },
    ],
    other: ["HTML", "CSS", "JavaScript", "Tailwind", "Git", "Notion"],
  },
  education: [
    {
      school: "NIST UNIVERSITY",
      credential: "B.Tech in Computer Science and Engineering",
      years: "2022 – 2026",
      highlights: [
        "HCI, Interaction Design, Machine Learning, Data Visualization",
        "Design Studio projects and research poster on accessibility",
      ],
    },
  ],
};

const uiuxProjects = [
  {
    title: "E-learning app done at ZIDIO DEVELOPMENT Software Company",
    role: "UI/UX Designer Intern",
    summary:
      "Redesigned onboarding and course discovery for a learning app. Improved sign-up completion by 24% in usability tests.",
    tags: ["Figma", "Design System", "Usability Testing"],
    links: { figma: "https://www.figma.com/design/E5emy23oZSybXpZV0OnKvO/ZIDIO-E-LEARNING-APP-?m=auto&t=r4IBA1F9oyOZ3YJ1-6", case: "#" },
  },
  {
    title: "Pharmaceutical website done at Blackryce Technologies",
    role: "UI Designer Intern",
    summary:
      "Converted existing mobile flows to desktop with grid-based layouts, keyboard accessibility and responsive tokens.",
    tags: ["Responsive", "Accessibility", "Prototyping"],
    links: { figma: "https://www.figma.com/design/oBkYF9SMWmvKWctyxeI2JK/Untitled?m=auto&t=r4IBA1F9oyOZ3YJ1-6", case: "#" },
  },
  {
    title: "Mobile app flow UI/UX done at CodSoft",
    role: "UI/UX designer Intern",
    summary:
      "Information architecture + dashboards for budgeting. Card sort + tree test guided navigation and chart hierarchy.",
    tags: ["IA", "User Research", "Data Viz"],
    links: { figma: "https://www.figma.com/design/opaB0YrzteHC6vfVawuQoB/mobile-app-signup-flow--Community-?m=auto&t=r4IBA1F9oyOZ3YJ1-6", case: "#" },
  },
];

const aiProjects = [
  {
    title: "Disease Detection system Project done at AiROBOSOFT Software Company",
    role: "Software Engineer Trainee",
    summary:
      "Logistic regression + XGBoost to predict course dropout risk. SHAP insights informed UX nudges in the dashboard.",
    tags: ["Python", "XGBoost", "SHAP"],
    links: { github: "https://github.com/SanjanaSahu-ai/Disease-prediction-using-ML.git", demo: "#" },
  },
  {
    title: "Ear Biometrics System",
    role: "AI/ML ",
    summary:
      "RAG-style chatbot using TF-IDF/BM25 + small embeddings. Deployed with a minimal React UI and FastAPI backend.",
    tags: ["NLP", "CNN", "FastAPI"],
    links: { github: "C:\Users\sanja\Downloads\ear_data.py", demo: "#" },
  },
];

const radarData = [
  { subject: "Empathy", A: 85 },
  { subject: "IA", A: 80 },
  { subject: "Prototyping", A: 88 },
  { subject: "Research", A: 82 },
  { subject: "ML", A: 74 },
  { subject: "Data Viz", A: 84 },
];

function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2 rounded-2xl bg-muted/50">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <h2 className="text-2xl font-semibold">{title}</h2>
        {subtitle && (
          <p className="text-sm text-muted-foreground -mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ p, type = "uiux" }) {
  return (
    <Card className="hover:shadow-lg transition-all duration-300">
      <CardHeader>
        <CardTitle className="text-lg flex items-center justify-between">
          <span>{p.title}</span>
          <div className="flex gap-2">
            {type === "uiux" && p.links.figma && (
              <Button variant="outline" size="icon" asChild>
                <a href={p.links.figma} aria-label="Figma link" target="_blank" rel="noreferrer">
                  <FigmaIcon className="w-4 h-4" />
                </a>
              </Button>
            )}
            {p.links.case && (
              <Button variant="outline" size="sm" asChild>
                <a href={p.links.case} target="_blank" rel="noreferrer">Case Study</a>
              </Button>
            )}
            {p.links.github && (
              <Button variant="outline" size="sm" asChild>
                <a href={p.links.github} target="_blank" rel="noreferrer">GitHub</a>
              </Button>
            )}
            {p.links.demo && (
              <Button size="sm" asChild>
                <a href={p.links.demo} target="_blank" rel="noreferrer">Live Demo</a>
              </Button>
            )}
          </div>
        </CardTitle>
        <CardDescription>{p.role}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {p.tags.map((t) => (
            <Badge key={t} variant="secondary" className="rounded-full">{t}</Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Portfolio() {
  const designTop = useMemo(() => profile.skills.design.slice(0, 6), []);
  const aiTop = useMemo(() => profile.skills.ai.slice(0, 6), []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 text-foreground">
      {/* NAVBAR */}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight">{profile.name}</a>
          <div className="hidden md:flex items-center gap-1 text-sm">
            {[
              ["About", "#about"],
              ["Skills", "#skills"],
              ["Projects", "#projects"],
              ["Education", "#education"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <Button key={label} variant="ghost" asChild>
                <a href={href}>{label}</a>
              </Button>
            ))}
            <Button size="sm" className="ml-2" asChild>
              <a href={profile.links.resume} download>
                <Download className="w-4 h-4 mr-2" /> Resume
              </a>
            </Button>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="max-w-6xl mx-auto px-4 pt-12 pb-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border bg-background text-sm mb-4">
              <Sparkles className="w-4 h-4" />
              <span>UI/UX × AI/ML Student</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              {profile.title}
            </h1>
            <p className="mt-4 text-muted-foreground max-w-prose">
              {profile.about}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <a href="#projects">View Projects</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="#contact">Contact Me</a>
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm">
              <a className="inline-flex items-center gap-2 hover:underline" href={`mailto:${profile.email}`}>
                <Mail className="w-4 h-4" /> {profile.email}
              </a>
              <span className="inline-flex items-center gap-2"><Phone className="w-4 h-4" />{profile.phone}</span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <IconLink href={profile.links.linkedin} label="LinkedIn"><Linkedin className="w-5 h-5" /></IconLink>
              <IconLink href={profile.links.github} label="GitHub"><Github className="w-5 h-5" /></IconLink>
              <IconLink href={profile.links.portfolio} label="Website"><Globe className="w-5 h-5" /></IconLink>
              <IconLink href={profile.links.figma} label="Figma"><FigmaIcon className="w-5 h-5" /></IconLink>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}>
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Brain className="w-5 h-5" /> T‑Shape Snapshot</CardTitle>
                <CardDescription>Blend of product sense & technical curiosity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} />
                      <Radar name="Profile" dataKey="A" strokeWidth={2} fillOpacity={0.2} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
              <CardFooter className="text-xs text-muted-foreground">
                * Illustrative only — customize to your strengths.
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto px-4 py-10">
        <SectionTitle icon={Sparkles} title="About Me" subtitle={`Based in ${profile.location}`} />
        <Card>
          <CardContent className="grid md:grid-cols-3 gap-8 p-6">
            <div className="md:col-span-2 text-sm leading-relaxed text-muted-foreground">
              <p>
                I’m a student exploring the intersection of <strong>human-centered design</strong> and
                <strong> applied machine learning</strong>. I prototype quickly, test with real users,
                and iterate based on evidence—qualitative insights and quantitative metrics.
              </p>
              <p className="mt-3">
                I’m currently looking for <strong>internships</strong> or <strong>junior roles</strong> where I can contribute to
                design systems, usability studies, or model-backed features.
              </p>
            </div>
            <div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center justify-between"><span>Availability</span><Badge>Open to work</Badge></li>
                <li className="flex items-center justify-between"><span>Time zone</span><Badge variant="secondary">IST (UTC+5:30)</Badge></li>
                <li className="flex items-center justify-between"><span>Languages</span><Badge variant="outline">English • Hindi</Badge></li>
              </ul>
              <div className="mt-4 flex gap-2">
                <Button asChild className="w-full"><a href="#contact">Hire Me</a></Button>
                <Button variant="outline" asChild className="w-full"><a href={profile.links.resume} download>Resume</a></Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-6xl mx-auto px-4 py-10">
        <SectionTitle icon={Code} title="Skills" subtitle="Design • AI/ML • Toolkit" />
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Design</CardTitle>
              <CardDescription>Core UI/UX capabilities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {designTop.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>{s.name}</span>
                      <span className="text-muted-foreground">{s.level}%</span>
                    </div>
                    <Progress value={s.level} />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.skills.other.map((o) => (
                  <Badge key={o} variant="secondary" className="rounded-full">{o}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI / Data</CardTitle>
              <CardDescription>Applied ML & analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aiTop.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>{s.name}</span>
                      <span className="text-muted-foreground">{s.level}%</span>
                    </div>
                    <Progress value={s.level} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-6xl mx-auto px-4 py-10">
        <SectionTitle icon={Brain} title="Projects" subtitle="Case studies & prototypes" />
        <Tabs defaultValue="uiux" className="w-full">
          <TabsList className="grid grid-cols-2 w-full md:w-auto">
            <TabsTrigger value="uiux">UI/UX</TabsTrigger>
            <TabsTrigger value="aiml">AI / ML</TabsTrigger>
          </TabsList>
          <TabsContent value="uiux" className="mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              {uiuxProjects.map((p) => (
                <ProjectCard key={p.title} p={p} type="uiux" />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="aiml" className="mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              {aiProjects.map((p) => (
                <ProjectCard key={p.title} p={p} type="aiml" />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* EDUCATION */}
      <section id="education" className="max-w-6xl mx-auto px-4 py-10">
        <SectionTitle icon={Sparkles} title="Education" subtitle="Formal learning & certifications" />
        <div className="grid md:grid-cols-2 gap-6">
          {profile.education.map((e) => (
            <Card key={e.school}>
              <CardHeader>
                <CardTitle className="text-lg">{e.school}</CardTitle>
                <CardDescription>{e.credential} • {e.years}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                  {e.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-10">
        <SectionTitle icon={Mail} title="Contact" subtitle="Let’s build something together" />
        <Card>
          <CardContent className="grid md:grid-cols-2 gap-8 p-6">
            <div>
              <h3 className="font-semibold mb-2">Quick Links</h3>
              <div className="flex flex-wrap gap-3">
                <IconLink href={`mailto:${profile.email}`} label="Email"><Mail className="w-5 h-5" /></IconLink>
                <IconLink href={profile.links.linkedin} label="LinkedIn"><Linkedin className="w-5 h-5" /></IconLink>
                <IconLink href={profile.links.github} label="GitHub"><Github className="w-5 h-5" /></IconLink>
                <IconLink href={profile.links.figma} label="Figma"><FigmaIcon className="w-5 h-5" /></IconLink>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Prefer email? I usually reply within 24 hours.
              </p>
            </div>
            <form
              className="space-y-3"
              method="POST"
              action={`mailto:${profile.email}`}
              encType="text/plain"
            >
              <div>
                <label className="text-sm">Your Name</label>
                <Input name="name" placeholder="Your name" required />
              </div>
              <div>
                <label className="text-sm">Your Email</label>
                <Input type="email" name="email" placeholder="you@example.com" required />
              </div>
              <div>
                <label className="text-sm">Message</label>
                <Textarea name="message" placeholder="Hello! I’d like to collaborate on…" rows={4} required />
              </div>
              <Button type="submit">Send</Button>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* FOOTER */}
      <footer className="border-t mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="inline-flex items-center gap-2"><Sparkles className="w-4 h-4" /> Built with React & Tailwind.</p>
        </div>
      </footer>
    </div>
  );
}

function IconLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex items-center gap-2 p-2 rounded-2xl border hover:shadow transition"
    >
      {children}
      <span className="hidden sm:inline text-sm">{label}</span>
    </a>
  );
}

