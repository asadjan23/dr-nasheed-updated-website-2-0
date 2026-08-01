import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import serviceAngiography from "@/assets/service-angiography.jpg";
import serviceAngioplasty from "@/assets/service-angioplasty.jpg";
import serviceEcg from "@/assets/service-ecg.jpg";
import serviceEcho from "@/assets/service-echo.jpg";
import serviceBp from "@/assets/service-bp.jpg";

const services = [
  {
    title: "Coronary Angiography",
    image: serviceAngiography,
    desc: "A minimally invasive diagnostic procedure to visualize the heart's blood vessels using contrast dye and X-ray imaging. This helps identify blockages and plan treatment.",
    benefits: ["Accurate diagnosis of coronary artery disease", "Minimally invasive procedure", "Same-day results", "Guides treatment planning"],
  },
  {
    title: "Angioplasty & Stenting",
    image: serviceAngioplasty,
    desc: "A life-saving interventional procedure to open blocked heart arteries using a balloon catheter and stent placement, restoring normal blood flow to the heart muscle.",
    benefits: ["Restores blood flow to the heart", "Avoids open-heart surgery", "Quick recovery time", "High success rate"],
  },
  {
    title: "Echocardiography",
    image: serviceEcho,
    desc: "An advanced ultrasound imaging technique that provides detailed real-time images of the heart's structure, valves, and pumping function without any radiation.",
    benefits: ["Non-invasive and painless", "Real-time heart imaging", "Detects valve disorders", "Monitors heart function"],
  },
  {
    title: "ECG & Stress Testing",
    image: serviceEcg,
    desc: "Comprehensive electrical monitoring of the heart at rest and during exercise to detect arrhythmias, ischemia, and other cardiac abnormalities.",
    benefits: ["Detects irregular heart rhythms", "Identifies heart disease early", "Quick and non-invasive", "Essential for cardiac screening"],
  },
  {
    title: "Blood Pressure Monitoring",
    image: serviceBp,
    desc: "24-hour ambulatory blood pressure monitoring for accurate assessment of hypertension patterns, helping guide effective treatment strategies.",
    benefits: ["24-hour continuous monitoring", "Detects hidden hypertension", "Guides medication adjustments", "Prevents complications"],
  },
];

const Services = () => (
  <>
    <section className="pt-32 pb-16">
      <div className="container text-center">
        <SectionReveal>
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Comprehensive Cardiac Services
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Offering the latest in cardiac diagnostics and interventional procedures with world-class expertise and compassionate care.
          </p>
        </SectionReveal>
      </div>
    </section>

    {services.map((s, i) => (
      <section key={i} className={`py-20 ${i % 2 === 1 ? "gradient-subtle" : ""}`}>
        <div className="container">
          <div className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
            <SectionReveal>
              <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="rounded-3xl overflow-hidden shadow-card">
                  <img src={s.image} alt={s.title} className="w-full aspect-video object-cover" loading="lazy" width={800} height={600} />
                </div>
              </div>
            </SectionReveal>
            <SectionReveal delay={0.2}>
              <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <h2 className="font-heading text-3xl font-bold text-foreground mb-4">{s.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
                <div className="space-y-3 mb-8">
                  {s.benefits.map((b) => (
                    <div key={b} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-sm text-foreground">{b}</span>
                    </div>
                  ))}
                </div>
                <Link to="/appointment">
                  <Button className="rounded-2xl gradient-hero border-0 text-primary-foreground">
                    Book This Service <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    ))}
  </>
);

export default Services;
