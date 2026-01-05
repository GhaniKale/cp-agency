"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  Code2,
  HeartHandshake,
  Linkedin,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Users,
} from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const stats = [
  { label: "Project", value: "120+" },
  { label: "Klien", value: "30+" },
  { label: "Tahun", value: "5" },
];

const services = [
  {
    title: "Branding",
    description: "Identitas brand yang kuat, konsisten, dan mudah diingat pasar.",
    icon: Sparkles,
  },
  {
    title: "Web Design",
    description: "Website premium yang cepat, modern, dan fokus pada konversi.",
    icon: Code2,
  },
  {
    title: "Performance Ads",
    description: "Kampanye iklan berbasis data untuk pertumbuhan penjualan.",
    icon: BarChart3,
  },
  {
    title: "Social Media",
    description: "Strategi konten harian yang membangun komunitas brand.",
    icon: Users,
  },
  {
    title: "SEO",
    description: "Optimasi visibilitas organik untuk traffic berkualitas.",
    icon: Search,
  },
  {
    title: "Content",
    description: "Produksi konten kreatif untuk kampanye dan storytelling.",
    icon: Megaphone,
  },
];

const projects = [
  {
    title: "Rebranding Archipelago Ventures",
    category: "Brand Identity",
    summary: "Transformasi visual untuk investasi modern di Asia Tenggara.",
    impact: "+48% brand recall",
  },
  {
    title: "Website Fintech Horizon",
    category: "Web Experience",
    summary: "UI/UX premium dengan fokus edukasi dan akuisisi.",
    impact: "+32% lead qualified",
  },
  {
    title: "Growth Campaign Orbit",
    category: "Performance Ads",
    summary: "Optimasi funnel untuk meningkatkan ROAS di Q4.",
    impact: "ROAS 4.6x",
  },
  {
    title: "Social Playbook Lumen",
    category: "Social Strategy",
    summary: "Reframe konten untuk meningkatkan engagement komunitas.",
    impact: "+210% engagement",
  },
  {
    title: "SEO Blueprint Karya",
    category: "SEO",
    summary: "Strategi keyword dan konten untuk dominasi pencarian.",
    impact: "+70% organic traffic",
  },
  {
    title: "Content Studio Aurelia",
    category: "Content",
    summary: "Kampanye visual untuk product launch premium.",
    impact: "15M impressions",
  },
];

const values = [
  {
    title: "Strategi Berbasis Data",
    description: "Setiap keputusan kreatif kami ditopang riset pasar dan analitik.",
    icon: Target,
  },
  {
    title: "Kolaborasi Transparan",
    description: "Kami membangun partnership jangka panjang dengan komunikasi aktif.",
    icon: HeartHandshake,
  },
  {
    title: "Eksekusi Presisi",
    description: "Standar kualitas tinggi dengan ritme kerja yang disiplin.",
    icon: ShieldCheck,
  },
];

const team = [
  {
    name: "Rania Putri",
    role: "Managing Director",
    specialty: "Brand & Client Growth",
  },
  {
    name: "Fajar Pratama",
    role: "Creative Lead",
    specialty: "Design Systems",
  },
  {
    name: "Intan Aulia",
    role: "Performance Strategist",
    specialty: "Paid Media",
  },
  {
    name: "Rizky Mahendra",
    role: "Content Director",
    specialty: "Storytelling",
  },
];

const testimonials = [
  {
    quote:
      "Tim agency ini memahami kebutuhan bisnis kami dan mengeksekusi dengan rapi. Hasilnya nyata dalam 3 bulan.",
    name: "Dimas Surya",
    role: "CEO, Nova Retail",
    rating: 5,
  },
  {
    quote:
      "Proses kolaborasi sangat transparan. Insight dan strateginya membantu kami memperluas market dengan cepat.",
    name: "Ayu Kartika",
    role: "Marketing Head, LumenPay",
    rating: 5,
  },
  {
    quote:
      "Kualitas desain premium dan fokus pada konversi. Kami melihat peningkatan lead yang signifikan.",
    name: "Rendi Prakoso",
    role: "Founder, Karya Studio",
    rating: 4,
  },
];

const process = [
  {
    title: "Discovery",
    description: "Memahami tujuan bisnis, audiens, dan tantangan utama.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Strategy",
    description: "Merancang roadmap kreatif dan KPI yang terukur.",
    icon: Target,
  },
  {
    title: "Execution",
    description: "Eksekusi desain, konten, dan kampanye lintas channel.",
    icon: Rocket,
  },
  {
    title: "Optimize",
    description: "Evaluasi performa, iterasi, dan scale yang berkelanjutan.",
    icon: CheckCircle2,
  },
];

const faqs = [
  {
    question: "Berapa lama proses onboarding?",
    answer:
      "Biasanya 1-2 minggu untuk discovery dan finalisasi strategi sebelum eksekusi penuh.",
  },
  {
    question: "Apakah bisa menyesuaikan paket layanan?",
    answer:
      "Ya, kami menawarkan paket modular sesuai kebutuhan dan tahap bisnis Anda.",
  },
  {
    question: "Bagaimana cara mengukur hasil kerja?",
    answer:
      "Kami menyepakati KPI sejak awal dan melaporkan performa secara berkala.",
  },
  {
    question: "Apakah tim menangani produksi konten?",
    answer:
      "Tim kreatif kami menangani konsep, copy, desain, hingga produksi konten visual.",
  },
  {
    question: "Apakah tersedia konsultasi sebelum kontrak?",
    answer:
      "Tentu, sesi konsultasi gratis untuk memetakan kebutuhan dan peluang Anda.",
  },
  {
    question: "Apa yang membedakan agency ini?",
    answer:
      "Kami memadukan kreativitas premium dengan pendekatan data-driven dan eksekusi cepat.",
  },
];

export default function HomePage() {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <div className="bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="#" className="flex items-center gap-2 text-lg font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="font-display">Verve Agency</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex">
            <Link href="#layanan" className="hover:text-slate-900">Layanan</Link>
            <Link href="#portofolio" className="hover:text-slate-900">Portofolio</Link>
            <Link href="#tentang" className="hover:text-slate-900">Tentang</Link>
            <Link href="#tim" className="hover:text-slate-900">Tim</Link>
            <Link href="#testimoni" className="hover:text-slate-900">Testimoni</Link>
            <Link href="#kontak" className="hover:text-slate-900">Kontak</Link>
          </nav>
          <div className="hidden lg:block">
            <Button asChild>
              <Link href="#kontak">Konsultasi Gratis</Link>
            </Button>
          </div>
          <Button asChild className="lg:hidden" size="sm">
            <Link href="#kontak">Konsultasi</Link>
          </Button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden pb-20 pt-16 sm:pt-24">
          <div className="absolute inset-0 -z-10">
            <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-amber-200/30 blur-3xl" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
          </div>
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-8">
              <Badge variant="brand">Agency Kreatif Premium</Badge>
              <h1 className="font-display text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
                Agency kreatif untuk pertumbuhan bisnis Anda
              </h1>
              <p className="text-base text-slate-600 sm:text-lg">
                Kami membantu brand tumbuh dengan strategi kreatif yang terukur, desain premium, dan eksekusi yang
                terarah. Fokus pada hasil, kepercayaan, dan pengalaman digital yang berkelas.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button asChild className="w-full sm:w-auto">
                  <Link href="#kontak">Konsultasi Gratis</Link>
                </Button>
                <Button asChild variant="outline" className="w-full sm:w-auto">
                  <Link href="#portofolio">Lihat Portofolio</Link>
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-4 rounded-2xl border border-border bg-white/80 p-5 shadow-soft">
                {stats.map((stat) => (
                  <div key={stat.label} className="space-y-1 text-center">
                    <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-8 -top-8 hidden h-32 w-32 rounded-3xl border border-border bg-white shadow-soft lg:block" />
              <div className="absolute -bottom-8 -right-8 hidden h-28 w-28 rounded-full bg-accent/10 lg:block" />
              <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80"
                  alt="Tim agency profesional"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="layanan" className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
              <SectionHeading
                eyebrow="Layanan"
                title="Solusi kreatif end-to-end untuk brand yang ingin tumbuh"
                description="Dari strategi hingga eksekusi, kami memastikan setiap touchpoint terasa premium dan efektif."
              />
              <div className="grid gap-6 sm:grid-cols-2">
                {services.map((service) => (
                  <Card key={service.title} className="border-none bg-white">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <service.icon className="h-5 w-5" />
                        </span>
                        <CardTitle className="text-base">{service.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-4 text-sm text-slate-600">
                      {service.description}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="portofolio" className="bg-white/70 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Portofolio"
              title="Studi kasus yang membuktikan hasil"
              description="Setiap proyek dirancang untuk memaksimalkan pertumbuhan dan kepercayaan brand."
              align="center"
            />

            <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
              <Card className="relative overflow-hidden">
                <CardHeader>
                  <Badge variant="outline">Preview</Badge>
                  <CardTitle className="mt-4 text-2xl font-semibold">
                    {activeProject.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                    {activeProject.category}
                  </p>
                  <p className="text-base text-slate-600">{activeProject.summary}</p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <ArrowUpRight className="h-4 w-4" /> {activeProject.impact}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    Lihat Detail Proyek
                  </Button>
                </CardFooter>
              </Card>

              <div className="grid gap-6 sm:grid-cols-2">
                {projects.map((project) => (
                  <button
                    key={project.title}
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="text-left"
                  >
                    <Card
                      className={`h-full transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft ${
                        activeProject.title === project.title ? "border-primary" : "border-border"
                      }`}
                    >
                      <CardHeader>
                        <Badge variant="outline">{project.category}</Badge>
                        <CardTitle className="mt-3 text-base">{project.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600">
                        {project.summary}
                      </CardContent>
                      <CardFooter className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        {project.impact}
                      </CardFooter>
                    </Card>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="tentang" className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
              <div className="space-y-6">
                <SectionHeading
                  eyebrow="Tentang"
                  title="Partner strategis yang fokus pada pertumbuhan jangka panjang"
                  description="Kami bukan hanya vendor kreatif, melainkan tim yang menyatu dengan bisnis Anda untuk menciptakan dampak yang berkelanjutan."
                />
                <div className="space-y-4 text-sm text-slate-600">
                  <p>
                    Verve Agency dibangun oleh praktisi brand, desain, dan growth marketing yang telah menangani berbagai
                    industri premium. Kami percaya kreativitas yang kuat harus selalu memiliki arah strategis.
                  </p>
                  <p>
                    Misi kami adalah membantu bisnis berkembang melalui pengalaman brand yang konsisten, digital presence
                    yang kuat, dan kampanye pemasaran yang terukur.
                  </p>
                </div>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {values.map((value) => (
                  <Card key={value.title} className="border-none bg-white">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                          <value.icon className="h-5 w-5" />
                        </span>
                        <CardTitle className="text-base">{value.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-4 text-sm text-slate-600">
                      {value.description}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="tim" className="bg-white/70 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Tim"
              title="Tim spesialis yang mendampingi brand Anda"
              description="Kami menggabungkan pengalaman kreatif dan data untuk menciptakan kampanye yang berkelas."
              align="center"
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <Card key={member.name} className="border-none bg-white text-center">
                  <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted text-slate-700">
                      <Users className="h-6 w-6" />
                    </div>
                    <CardTitle className="mt-4 text-base">{member.name}</CardTitle>
                    <p className="text-sm text-slate-500">{member.role}</p>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600">
                    {member.specialty}
                  </CardContent>
                  <CardFooter className="flex justify-center">
                    <Link href="#" className="text-slate-500 hover:text-primary">
                      <Linkedin className="h-5 w-5" />
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="testimoni" className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Testimoni"
              title="Kepercayaan klien menjadi validasi terbaik"
              description="Kami membangun hubungan jangka panjang dengan hasil yang terukur."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="border-none bg-white">
                  <CardHeader>
                    <div className="flex gap-1 text-amber-400">
                      {Array.from({ length: testimonial.rating }).map((_, index) => (
                        <Star key={index} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600">
                    ?{testimonial.quote}?
                  </CardContent>
                  <CardFooter className="flex flex-col items-start gap-1">
                    <p className="text-sm font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      {testimonial.role}
                    </p>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white/70 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Proses"
              title="Alur kerja yang jelas dan transparan"
              description="Kami memastikan setiap langkah terukur dan terarah untuk mencapai target bisnis."
              align="center"
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((step, index) => (
                <Card key={step.title} className="border-none bg-white">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <span className="text-4xl font-semibold text-slate-200">0{index + 1}</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <step.icon className="h-5 w-5" />
                      </span>
                    </div>
                    <CardTitle className="mt-4 text-base">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600">
                    {step.description}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-4xl px-6">
            <SectionHeading
              eyebrow="FAQ"
              title="Pertanyaan yang sering diajukan"
              description="Kami selalu siap menjelaskan detail layanan dan proses kolaborasi."
              align="center"
            />
            <Accordion type="single" collapsible className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section id="kontak" className="bg-white/70 py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              <SectionHeading
                eyebrow="Kontak"
                title="Mulai proyek baru bersama kami"
                description="Ceritakan kebutuhan bisnis Anda, tim kami akan menghubungi dalam 24 jam."
              />
              <form className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input placeholder="Nama lengkap" />
                  <Input type="email" placeholder="Email bisnis" />
                </div>
                <Input placeholder="Nama perusahaan" />
                <textarea
                  placeholder="Ceritakan kebutuhan Anda"
                  className="min-h-[140px] rounded-2xl border border-border bg-white px-4 py-3 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
                <Button className="w-full sm:w-auto">Konsultasi Gratis</Button>
              </form>
            </div>
            <div className="space-y-6">
              <Card className="border-none bg-white">
                <CardHeader>
                  <CardTitle className="text-lg">Kantor Pusat</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                    <p>Jl. Jendral Sudirman No. 21, Jakarta Selatan</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 text-primary" />
                    <p>+62 21 555 1234</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 text-primary" />
                    <p>hello@verveagency.id</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-none bg-white">
                <CardHeader>
                  <CardTitle className="text-lg">Jam Kerja</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 text-primary" />
                    <div>
                      <p>Senin - Jumat: 09.00 - 18.00</p>
                      <p>Sabtu: 10.00 - 15.00</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 text-primary" />
                    <p>Respon email dalam 1x24 jam kerja.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-lg font-semibold">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="font-display">Verve Agency</span>
            </div>
            <p className="text-sm text-slate-600">
              Agency kreatif untuk brand premium yang ingin tumbuh cepat dan terukur.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-slate-600">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Link</p>
            <Link href="#layanan" className="hover:text-slate-900">Layanan</Link>
            <Link href="#portofolio" className="hover:text-slate-900">Portofolio</Link>
            <Link href="#tentang" className="hover:text-slate-900">Tentang</Link>
            <Link href="#kontak" className="hover:text-slate-900">Kontak</Link>
          </div>
          <div className="grid gap-3 text-sm text-slate-600">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Social</p>
            <Link href="#" className="flex items-center gap-2 hover:text-primary">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </Link>
            <Link href="#" className="flex items-center gap-2 hover:text-primary">
              <Sparkles className="h-4 w-4" /> Instagram
            </Link>
            <Link href="#" className="flex items-center gap-2 hover:text-primary">
              <BriefcaseBusiness className="h-4 w-4" /> Behance
            </Link>
          </div>
        </div>
        <div className="border-t border-border py-4 text-center text-xs text-slate-500">
          ? 2024 Verve Agency. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
