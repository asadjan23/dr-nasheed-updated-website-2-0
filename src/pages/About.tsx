import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import { Award, GraduationCap, Heart, Shield, Users, Stethoscope, ArrowRight } from "lucide-react";
import drPhoto from "@/assets/dr-waheed.jpg";

const timeline = [
  { year: "2010", title: "MBBS Completed", desc: "Rawalpindi Medical College — graduated with distinction" },
  { year: "2014", title: "Cardiology Residency", desc: "Specialized training in interventional cardiology" },
  { year: "2016", title: "FCPS Cardiology", desc: "College of Physicians & Surgeons Pakistan" },
  { year: "2017", title: "Consultant Cardiologist", desc: "Appointed as consultant at leading cardiac hospitals" },
  { year: "2020", title: "5000+ Procedures", desc: "Successfully performed thousands of cardiac procedures" },
  { year: "Present", title: "Leading Cardiac Care", desc: "Continuing to provide world-class heart care in Lahore" },
];

const whyChoose = [
  { icon: Award, title: "Board Certified", desc: "FCPS certified cardiologist with highest standards" },
  { icon: Users, title: "Patient-First Approach", desc: "Compassionate care with clear communication" },
  { icon: Shield, title: "Advanced Technology", desc: "State-of-the-art diagnostic equipment" },
  { icon: Stethoscope, title: "Comprehensive Care", desc: "From diagnosis to treatment and follow-up" },
];

const About = () => (
  <>
    <section className="pt-32 pb-24">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <SectionReveal>
            <div className="rounded-3xl overflow-hidden shadow-card">
              <img src={drPhoto} alt="Dr. Waheed Ashraf - Consultant Cardiologist" className="w-full aspect-[3/4] object-cover object-top" />
            </div>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">About</span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
              Dr. Waheed Ashraf
            </h1>
            <p className="text-xl text-primary font-medium mb-4">Consultant Cardiologist — MBBS, FCPS</p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              With over a decade of experience in diagnosing and treating complex cardiovascular conditions, Dr. Waheed Ashraf is one of Pakistan's most trusted cardiologists. His expertise spans interventional cardiology, preventive care, and cardiac rehabilitation.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              He is passionate about educating patients, adopting cutting-edge technology, and providing personalized treatment plans that deliver the best outcomes.
            </p>
            <div className="flex items-center gap-6 mb-8">
              <div className="text-center">
                <div className="font-heading text-3xl font-bold text-primary">10+</div>
                <div className="text-xs text-muted-foreground">Years</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="font-heading text-3xl font-bold text-primary">5000+</div>
                <div className="text-xs text-muted-foreground">Patients</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="font-heading text-3xl font-bold text-primary">98%</div>
                <div className="text-xs text-muted-foreground">Success</div>
              </div>
            </div>
            <a href="https://wa.link/izr3cv" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="rounded-2xl gradient-hero border-0 text-primary-foreground">
                Book Consultation <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </SectionReveal>
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-24 gradient-subtle">
      <div className="container">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Journey</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3">Professional Timeline</h2>
          </div>
        </SectionReveal>
        <div className="max-w-3xl mx-auto space-y-8">
          {timeline.map((t, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <div className="flex gap-6 items-start">
                <div className="shrink-0 w-20 text-right">
                  <span className="font-heading font-bold text-primary">{t.year}</span>
                </div>
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full gradient-hero" />
                  {i < timeline.length - 1 && <div className="w-0.5 h-full bg-primary/20 mt-1" />}
                </div>
                <div className="pb-8">
                  <h3 className="font-heading font-semibold text-foreground">{t.title}</h3>
                  <p className="text-sm text-muted-foreground">{t.desc}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose */}
    <section className="py-24">
      <div className="container">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3">Exceptional Cardiac Care</h2>
          </div>
        </SectionReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChoose.map((w, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <div className="glass-strong rounded-3xl p-8 text-center shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <w.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{w.title}</h3>
                <p className="text-sm text-muted-foreground">{w.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default About;
