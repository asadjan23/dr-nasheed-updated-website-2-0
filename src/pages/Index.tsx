import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import { Heart, Activity, Stethoscope, Shield, Clock, Award, Star, ArrowRight, CheckCircle2, Zap, TrendingUp } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import drPhoto from "@/assets/dr-waheed.jpg";
import serviceAngiography from "@/assets/service-angiography.jpg";
import serviceAngioplasty from "@/assets/service-angioplasty.jpg";
import serviceEcg from "@/assets/service-ecg.jpg";
import serviceEcho from "@/assets/service-echo.jpg";
import serviceBp from "@/assets/service-bp.jpg";

const services = [
  { title: "Angiography", desc: "Advanced diagnostic imaging to visualize coronary arteries and identify blockages", image: serviceAngiography, icon: Activity },
  { title: "Angioplasty & Stenting", desc: "Minimally invasive intervention to restore blood flow and prevent heart attacks", image: serviceAngioplasty, icon: Heart },
  { title: "Echocardiography", desc: "Non-invasive ultrasound imaging for comprehensive heart structure and function assessment", image: serviceEcho, icon: Stethoscope },
  { title: "ECG & Stress Test", desc: "Clinical assessment of heart electrical activity and cardiac response to exertion", image: serviceEcg, icon: Activity },
  { title: "Blood Pressure Monitoring", desc: "24-hour ambulatory monitoring for accurate hypertension assessment and management", image: serviceBp, icon: Shield },
];

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "5000+", label: "Procedures Done" },
  { value: "98%", label: "Success Rate" },
  { value: "24/7", label: "Emergency Care" },
];

const Index = () => (
  <>
    {/* Hero */}
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Modern cardiology clinic" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/75 to-transparent" />
      </div>
      <div className="container relative z-10 py-20 pt-40 md:pt-48">
        <div className="max-w-3xl">
          <SectionReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary/20 text-primary-foreground text-sm font-semibold mb-8 backdrop-blur-md border border-primary/30">
              <Zap className="w-4 h-4" /> Award-Winning Cardiology
            </div>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black text-primary-foreground leading-[1.1] mb-8">
              Your Heart's
              <br />
              <span className="bg-gradient-to-r from-[#ff6b6b] to-[#ff8787] text-transparent bg-clip-text">Best Doctor</span>
            </h1>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <p className="text-lg md:text-xl text-primary-foreground/85 mb-10 leading-relaxed max-w-2xl font-light">
              Trusted by thousands of patients. Over 10 years of expertise in cardiac interventions, diagnostics, and treatment with a 98% success rate.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.3}>
            <div className="flex flex-wrap gap-4">
              <a href="https://wa.link/izr3cv" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="rounded-full gradient-hero border-0 text-primary-foreground text-base font-semibold px-8 hover:shadow-lg hover:scale-105 transition-all duration-300">
                  Book Appointment <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <a href="https://wa.link/izr3cv" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="rounded-full border-2 border-primary-foreground bg-white/15 text-primary-foreground hover:bg-white/30 text-base font-bold px-8 backdrop-blur-md hover:border-primary-foreground transition-all">
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.4}>
            <div className="flex items-center gap-8 mt-16 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-primary-foreground">98% Success</div>
                  <div className="text-xs text-primary-foreground/70">Proven Results</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-primary-foreground">5000+ Procedures</div>
                  <div className="text-xs text-primary-foreground/70">Expert Care</div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="relative -mt-24 z-10 pb-12">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <div className="glass-strong rounded-2xl p-8 text-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 backdrop-blur-md border border-white/10">
                <div className="font-heading text-4xl md:text-5xl font-black bg-gradient-to-br from-primary via-primary to-primary/70 text-transparent bg-clip-text mb-3">{s.value}</div>
                <div className="text-sm font-semibold text-foreground/80">{s.label}</div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* About Preview */}
    <section className="py-24">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <SectionReveal>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-card">
                <img src={drPhoto} alt="Dr. Waheed Ashraf - Consultant Cardiologist" className="w-full aspect-[3/4] object-cover object-top" loading="lazy" />
              </div>
              <div className="absolute -bottom-6 -right-6 glass-strong rounded-2xl p-4 shadow-card hidden md:flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-heading font-bold text-foreground">FCPS Cardiology</div>
                  <div className="text-xs text-muted-foreground">CPSP Certified</div>
                </div>
              </div>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">About Dr. Waheed</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
                A Decade of Saving Hearts
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Dr. Waheed Ashraf is a board-certified Consultant Cardiologist with over 10 years of experience in diagnosing and treating complex heart conditions. He completed his MBBS from Rawalpindi Medical College and FCPS in Cardiology from the College of Physicians & Surgeons Pakistan.
              </p>
              <div className="space-y-3 mb-8">
                {["MBBS — Rawalpindi Medical College", "FCPS Cardiology — CPSP", "10+ Years Clinical Experience", "5000+ Successful Procedures"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm text-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/about">
                <Button variant="outline" className="rounded-2xl">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="py-32">
      <div className="container">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 text-primary font-semibold text-sm mb-6 border border-primary/20">
              <Activity className="w-4 h-4" /> Specialized Services
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-foreground mb-6">
              Advanced Cardiac Treatments
            </h2>
            <p className="text-foreground/70 text-lg">Modern diagnostic and interventional procedures with the latest technology</p>
          </div>
        </SectionReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <div className="group bg-gradient-to-br from-white to-gray-50 dark:from-slate-900 dark:to-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/50 dark:border-white/10">
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-primary/20 to-transparent">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" width={800} height={600} />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-8">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/15 mb-6 group-hover:bg-primary/25 transition-colors">
                    <s.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-foreground mb-3 group-hover:text-primary transition-colors">{s.title}</h3>
                  <p className="text-foreground/70 mb-6 leading-relaxed text-sm">{s.desc}</p>
                  <Link to="/services" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm hover:text-primary/80">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-32 gradient-subtle">
      <div className="container">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 text-primary font-semibold text-sm mb-6 border border-primary/20">
              <Star className="w-4 h-4" /> Patient Success Stories
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-foreground mb-6">
              Trusted by Thousands
            </h2>
            <p className="text-foreground/70 text-lg">Real feedback from verified patients about their transformative experiences</p>
          </div>
        </SectionReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <SectionReveal delay={0.1}>
            <div className="bg-gradient-to-br from-white to-gray-50 dark:from-slate-900 dark:to-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-white/50 dark:border-white/10">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground">Ahmed Hassan</h3>
                  <div className="flex gap-1 mt-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700">
                  <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-2 h-2 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                  </div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Verified</span>
                </div>
              </div>
              <p className="text-foreground/80 leading-relaxed text-sm">
                Dr. Waheed diagnosed my condition accurately and the treatment has been very effective. His expertise and professionalism are outstanding.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <div className="bg-gradient-to-br from-white to-gray-50 dark:from-slate-900 dark:to-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-white/50 dark:border-white/10">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground">Fatima Khan</h3>
                  <div className="flex gap-1 mt-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700">
                  <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-2 h-2 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                  </div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Verified</span>
                </div>
              </div>
              <p className="text-foreground/80 leading-relaxed text-sm">
                Very professional and caring. He took time to explain my condition clearly and answered all my questions patiently. Highly recommended!
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.3}>
            <div className="bg-gradient-to-br from-white to-gray-50 dark:from-slate-900 dark:to-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-white/50 dark:border-white/10">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground">Muhammad Raza</h3>
                  <div className="flex gap-1 mt-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700">
                  <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-2 h-2 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                  </div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Verified</span>
                </div>
              </div>
              <p className="text-foreground/80 leading-relaxed text-sm">
                Dr. Waheed's expertise is exceptional. My angioplasty procedure went smoothly and recovery was quick. Best cardiologist in Lahore!
              </p>
            </div>
          </SectionReveal>
        </div>
        <div className="mt-16 text-center">
          <a 
            href="https://www.google.com/maps/search/dr+waheed+ashraf+cardiologist" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold hover:bg-blue-100 dark:hover:bg-blue-900 transition-all border border-blue-200 dark:border-blue-800 hover:scale-105"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10" fill="#4285F4"/>
              <circle cx="12" cy="12" r="8" fill="white"/>
              <path d="M12 6C8.7 6 6 8.7 6 12s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6z" fill="#4285F4"/>
            </svg>
            View More Reviews on Google
          </a>
        </div>
      </div>
    </section>

    {/* Social Proof - Instagram */}
    <section className="py-32 bg-gradient-to-b from-white/50 to-transparent dark:from-slate-900/30">
      <div className="container">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 font-semibold text-sm mb-6 border border-pink-200 dark:border-pink-800">
              <Heart className="w-4 h-4" /> Follow Us on Instagram
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-foreground mb-6">
              Connect With Our Community
            </h2>
            <p className="text-foreground/70 text-lg">Follow our latest updates, health tips, and patient success stories</p>
          </div>
        </SectionReveal>
        <SectionReveal delay={0.2}>
          <div className="flex justify-center">
            <div className="w-full max-w-md">
              <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-xl">
                <iframe
                  src="https://www.instagram.com/reel/DYub4P4N4LT/embed"
                  width="100%"
                  height="700"
                  style={{ border: 0 }}
                  scrolling="no"
                  allowTransparency={true}
                  title="Instagram Reel - Dr Waheed Ashraf"
                />
              </div>
            </div>
          </div>
        </SectionReveal>
        <SectionReveal delay={0.3}>
          <div className="text-center mt-12">
            <a 
              href="https://www.instagram.com/waheedahmed8700" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold hover:shadow-lg hover:scale-105 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.646.069 4.85 0 3.204-.012 3.584-.07 4.85-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/>
              </svg>
              Follow @waheedahmed8700
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>

    {/* Social Proof - Facebook */}
    <section className="py-32">
      <div className="container">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold text-sm mb-6 border border-blue-200 dark:border-blue-800">
              <Heart className="w-4 h-4" /> Patient Stories on Facebook
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-foreground mb-6">
              Real Patient Success Stories
            </h2>
            <p className="text-foreground/70 text-lg">See what our patients are saying about their experience with Dr. Waheed</p>
          </div>
        </SectionReveal>
        <SectionReveal delay={0.2}>
          <div className="flex justify-center">
            <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-xl p-4">
              <iframe 
                src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid024nQoSsY43FBa6CfPzT4fDWVrW8h5BeR2KRqsUBQFLNFK9w32BEtWt4wdeVHa5h26l%26id%3D61573356687187&show_text=true&width=500" 
                width="100%" 
                height="514" 
                style={{border: "none", overflow: "hidden", maxWidth: "100%"}}
                scrolling="no" 
                frameBorder="0" 
                allowFullScreen={true}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title="Facebook Patient Testimonial"
              />
            </div>
          </div>
        </SectionReveal>
        <SectionReveal delay={0.3}>
          <div className="text-center mt-12">
            <a 
              href="https://www.facebook.com/profile.php?id=61573356687187" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold hover:shadow-lg hover:scale-105 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Like Our Facebook Page
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
    <section className="py-24 gradient-subtle">
      <div className="container">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Educational Content</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Learn About Heart Health
            </h2>
            <p className="text-muted-foreground">Watch our latest educational videos on cardiac care and heart disease prevention. Learn from Dr. Waheed's expert insights.</p>
          </div>
        </SectionReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          <SectionReveal delay={0.3}>
            <div className="group bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 flex flex-col h-full">
              <div className="relative h-72 bg-black overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/MKRGgX5rYbY?modestbranding=1"
                  title="Cardiology Tips"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/90 text-primary-foreground backdrop-blur-sm">
                    Tips
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 z-10">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-black/70 text-white backdrop-blur-sm">
                    ⏱️ 10:15
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  Cardiology Tips
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow line-clamp-3">
                  Practical tips and advice for maintaining optimal heart health and wellness.
                </p>
                <a 
                  href="https://youtu.be/MKRGgX5rYbY?si=Ffz0k2pHM7d-BMqB" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors w-full"
                >
                  Watch Full Video <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.4}>
            <div className="group bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 flex flex-col h-full">
              <div className="relative h-72 bg-black overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/jhT3a_VtTgI?modestbranding=1"
                  title="Heart Care Guide"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/90 text-primary-foreground backdrop-blur-sm">
                    Health
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 z-10">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-black/70 text-white backdrop-blur-sm">
                    ⏱️ 14:20
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  Heart Care Guide
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow line-clamp-3">
                  Complete guide to heart care with Dr. Waheed's expert recommendations.
                </p>
                <a 
                  href="https://youtu.be/jhT3a_VtTgI?si=kTLlDtZHuU4LJAUt" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors w-full"
                >
                  Watch Full Video <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.5}>
            <div className="group bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 flex flex-col h-full">
              <div className="relative h-72 bg-black overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/NC4hN0mTRsY?modestbranding=1"
                  title="Arrhythmia Management"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/90 text-primary-foreground backdrop-blur-sm">
                    Treatment
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 z-10">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-black/70 text-white backdrop-blur-sm">
                    ⏱️ 11:45
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  Arrhythmia Management
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow line-clamp-3">
                  Understanding and managing cardiac arrhythmias effectively.
                </p>
                <a 
                  href="https://youtu.be/NC4hN0mTRsY?si=pDEwLGibGahg9686" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors w-full"
                >
                  Watch Full Video <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.6}>
            <div className="group bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 flex flex-col h-full">
              <div className="relative h-72 bg-black overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/9SNiwK8SydU?modestbranding=1"
                  title="Cholesterol Management"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/90 text-primary-foreground backdrop-blur-sm">
                    Health
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 z-10">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-black/70 text-white backdrop-blur-sm">
                    ⏱️ 13:30
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  Cholesterol Management
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow line-clamp-3">
                  Managing cholesterol levels for better cardiovascular health.
                </p>
                <a 
                  href="https://youtu.be/9SNiwK8SydU?si=ml5itSiSC-pbYcEB" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors w-full"
                >
                  Watch Full Video <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.7}>
            <div className="group bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 flex flex-col h-full">
              <div className="relative h-72 bg-black overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/I12PMiX5h3E?modestbranding=1"
                  title="Blood Pressure Control"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/90 text-primary-foreground backdrop-blur-sm">
                    Prevention
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 z-10">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-black/70 text-white backdrop-blur-sm">
                    ⏱️ 12:00
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  Blood Pressure Control
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow line-clamp-3">
                  Strategies for controlling and maintaining healthy blood pressure.
                </p>
                <a 
                  href="https://youtu.be/I12PMiX5h3E?si=88NZdxkZrdu_wksw" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors w-full"
                >
                  Watch Full Video <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.8}>
            <div className="group bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 flex flex-col h-full">
              <div className="relative h-72 bg-black overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/JXisatUvCWw?modestbranding=1"
                  title="Exercise and Heart Health"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/90 text-primary-foreground backdrop-blur-sm">
                    Wellness
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 z-10">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-black/70 text-white backdrop-blur-sm">
                    ⏱️ 16:15
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  Exercise and Heart Health
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow line-clamp-3">
                  The importance of exercise in maintaining cardiac wellness.
                </p>
                <a 
                  href="https://youtu.be/JXisatUvCWw?si=0xuxJdJ8uA64Jwyt" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors w-full"
                >
                  Watch Full Video <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>

    {/* Clinic Timings */}
    <section className="py-24 gradient-subtle">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <SectionReveal>
            <div className="glass-strong rounded-3xl p-10 shadow-card text-center">
              <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Clinic Timings</h2>
              <div className="grid sm:grid-cols-2 gap-4 text-left max-w-md mx-auto">
                {[
                  { day: "Monday – Friday", time: "5:00 PM – 9:00 PM" },
                  { day: "Saturday", time: "4:00 PM – 8:00 PM" },
                  { day: "Sunday", time: "By Appointment" },
                  { day: "Emergency", time: "24/7 Available" },
                ].map((slot) => (
                  <div key={slot.day} className="flex justify-between items-center py-3 border-b border-border last:border-0">
                    <span className="text-sm font-medium text-foreground">{slot.day}</span>
                    <span className="text-sm text-primary font-semibold">{slot.time}</span>
                  </div>
                ))}
              </div>
              <Link to="/appointment" className="mt-8 inline-block">
                <Button size="lg" className="rounded-2xl gradient-hero border-0 text-primary-foreground">
                  Book Your Visit <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24 gradient-hero">
      <div className="container text-center">
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
            Your Heart Deserves the Best Care
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Don't wait for symptoms to worsen. Schedule your consultation with Dr. Waheed Ashraf today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://wa.link/izr3cv" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="rounded-2xl text-base px-8 font-bold">
                Book Appointment
              </Button>
            </a>
            <a href="https://wa.link/izr3cv" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="rounded-2xl border-2 border-primary-foreground bg-white/15 text-primary-foreground hover:bg-white/30 text-base font-bold px-8">
                WhatsApp Us
              </Button>
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  </>
);

export default Index;
