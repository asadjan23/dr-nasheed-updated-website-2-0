import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SectionReveal from "@/components/SectionReveal";
import {
  Heart,
  Activity,
  Zap,
  TrendingDown,
  AlertTriangle,
  Droplets,
  HeartPulse,
  ShieldAlert,
  Gauge,
  CircleDot,
  Stethoscope,
  Brain,
} from "lucide-react";

const diseases = [
  {
    icon: Heart,
    title: "Coronary Artery Disease",
    description: "Narrowing of the coronary arteries due to plaque buildup, reducing blood flow to the heart muscle.",
    symptoms: ["Chest pain (angina)", "Shortness of breath", "Fatigue during activity", "Heart palpitations"],
    severity: "high",
  },
  {
    icon: Zap,
    title: "Heart Attack (MI)",
    description: "Occurs when blood flow to part of the heart is blocked, causing damage to the heart muscle.",
    symptoms: ["Severe chest pressure", "Pain in arm or jaw", "Cold sweats", "Nausea & dizziness"],
    severity: "critical",
  },
  {
    icon: Activity,
    title: "Arrhythmia",
    description: "Irregular heartbeat patterns where the heart beats too fast, too slow, or with an irregular rhythm.",
    symptoms: ["Fluttering in chest", "Racing heartbeat", "Dizziness or lightheadedness", "Fainting spells"],
    severity: "moderate",
  },
  {
    icon: TrendingDown,
    title: "Heart Failure",
    description: "A chronic condition where the heart doesn't pump blood as effectively as it should.",
    symptoms: ["Persistent cough", "Swelling in legs/ankles", "Rapid weight gain", "Difficulty lying flat"],
    severity: "high",
  },
  {
    icon: Gauge,
    title: "Hypertension",
    description: "Consistently elevated blood pressure that forces the heart to work harder than normal.",
    symptoms: ["Headaches", "Blurred vision", "Chest discomfort", "Often no symptoms"],
    severity: "moderate",
  },
  {
    icon: HeartPulse,
    title: "Atrial Fibrillation",
    description: "A common type of irregular heartbeat that increases the risk of stroke and heart complications.",
    symptoms: ["Irregular pulse", "Heart racing", "Weakness & fatigue", "Reduced exercise tolerance"],
    severity: "high",
  },
  {
    icon: ShieldAlert,
    title: "Valvular Heart Disease",
    description: "Damage or defect in one or more of the heart's four valves affecting blood flow.",
    symptoms: ["Heart murmur", "Swollen feet/ankles", "Chest pain", "Shortness of breath"],
    severity: "moderate",
  },
  {
    icon: Droplets,
    title: "High Cholesterol",
    description: "Excess cholesterol in the blood leading to plaque buildup in arteries and increased cardiac risk.",
    symptoms: ["Usually no symptoms", "Yellowish skin deposits", "Chest pain (advanced)", "Leg pain when walking"],
    severity: "moderate",
  },
  {
    icon: AlertTriangle,
    title: "Cardiomyopathy",
    description: "Disease of the heart muscle that makes it harder for the heart to pump blood effectively.",
    symptoms: ["Breathlessness", "Swollen legs", "Bloating", "Irregular heartbeat"],
    severity: "high",
  },
  {
    icon: CircleDot,
    title: "Peripheral Artery Disease",
    description: "Narrowing of peripheral arteries reducing blood flow to limbs, most commonly the legs.",
    symptoms: ["Leg pain when walking", "Numbness in legs", "Slow-healing sores", "Weak pulse in legs"],
    severity: "moderate",
  },
  {
    icon: Brain,
    title: "Stroke Risk",
    description: "Heart conditions can increase the risk of stroke by affecting blood flow to the brain.",
    symptoms: ["Sudden numbness", "Confusion", "Trouble speaking", "Severe headache"],
    severity: "critical",
  },
  {
    icon: Stethoscope,
    title: "Angina Pectoris",
    description: "Chest pain caused by reduced blood flow to the heart, often a symptom of coronary artery disease.",
    symptoms: ["Squeezing chest pain", "Pain during exertion", "Nausea", "Radiating arm pain"],
    severity: "high",
  },
];

const severityColor: Record<string, string> = {
  moderate: "bg-amber-100 text-amber-700 border-amber-200",
  high: "bg-orange-100 text-orange-700 border-orange-200",
  critical: "bg-red-100 text-red-700 border-red-200",
};

const severityIconBg: Record<string, string> = {
  moderate: "bg-amber-50 text-amber-600",
  high: "bg-primary/10 text-primary",
  critical: "bg-red-50 text-red-600",
};

const Diseases = () => {
  return (
    <div className="pt-28 pb-20">
      {/* Hero */}
      <section className="container mb-16">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Heart Conditions
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Diseases & Symptoms
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Learn about common heart conditions, their warning signs, and when to seek
              expert cardiology care. Early detection saves lives.
            </p>
          </div>
        </SectionReveal>
      </section>

      {/* Warning Banner */}
      <section className="container mb-12">
        <SectionReveal>
          <div className="rounded-2xl bg-destructive/5 border border-destructive/10 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6 text-destructive" />
            </div>
            <div className="flex-1">
              <h2 className="font-heading font-semibold text-foreground mb-1">
                When to Seek Emergency Help
              </h2>
              <p className="text-muted-foreground text-sm">
                If you experience sudden chest pain, difficulty breathing, or loss of consciousness,
                call emergency services immediately. These could be signs of a heart attack or stroke.
              </p>
            </div>
            <a href="tel:+923001234567">
              <Button className="rounded-xl gradient-hero border-0 text-primary-foreground whitespace-nowrap">
                Call Now
              </Button>
            </a>
          </div>
        </SectionReveal>
      </section>

      {/* Disease Cards Grid */}
      <section className="container mb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {diseases.map((disease, i) => (
            <SectionReveal key={disease.title} delay={i * 0.05}>
              <Card className="group rounded-2xl border-border/50 hover:shadow-lg transition-all duration-300 h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${severityIconBg[disease.severity]}`}>
                      <disease.icon className="w-6 h-6" />
                    </div>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full border capitalize ${severityColor[disease.severity]}`}>
                      {disease.severity}
                    </span>
                  </div>

                  <h3 className="font-heading font-semibold text-foreground text-lg mb-2">
                    {disease.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                    {disease.description}
                  </p>

                  <div>
                    <p className="text-xs font-medium text-foreground mb-2 uppercase tracking-wider">
                      Common Symptoms
                    </p>
                    <ul className="space-y-1.5">
                      {disease.symptoms.map((s) => (
                        <li key={s} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container">
        <SectionReveal>
          <div className="rounded-3xl gradient-hero p-10 md:p-16 text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Concerned About Your Heart Health?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Don't wait for symptoms to worsen. Book a consultation with Dr. Waheed Ashraf
              for expert cardiac evaluation and peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/appointment">
                <Button size="lg" className="rounded-xl bg-white text-primary hover:bg-white/90 font-semibold px-8">
                  Book Appointment
                </Button>
              </Link>
              <a href="https://wa.link/izr3cv" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="rounded-xl border-white/30 text-primary-foreground hover:bg-white/10 px-8">
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </div>
        </SectionReveal>
      </section>
    </div>
  );
};

export default Diseases;
