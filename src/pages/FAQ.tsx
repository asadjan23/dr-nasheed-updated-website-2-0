import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight } from "lucide-react";
import { useEffect } from "react";

const faqs = [
  { q: "What are the common signs of heart disease?", a: "Common signs include chest pain or discomfort, shortness of breath, fatigue, irregular heartbeat, swelling in the legs, and dizziness. If you experience any of these symptoms, consult a cardiologist immediately." },
  { q: "When should I see a cardiologist?", a: "You should see a cardiologist if you have chest pain, high blood pressure, shortness of breath, a family history of heart disease, diabetes, high cholesterol, or if you're over 40 and have risk factors." },
  { q: "What is an angioplasty procedure?", a: "Angioplasty is a minimally invasive procedure to open blocked arteries using a balloon catheter. A stent is usually placed to keep the artery open. It typically takes 1-2 hours and recovery is quick." },
  { q: "How is high blood pressure treated?", a: "Treatment includes lifestyle changes (diet, exercise, stress management) and medication if needed. Regular monitoring is essential. Dr. Waheed creates personalized treatment plans for each patient." },
  { q: "Is echocardiography painful?", a: "No, echocardiography is completely painless and non-invasive. It uses ultrasound waves to create images of your heart. The test typically takes 30-60 minutes." },
  { q: "How often should I get a cardiac checkup?", a: "Adults over 40 should have annual cardiac screenings. Those with risk factors (family history, diabetes, hypertension) should start earlier and may need more frequent checkups." },
  { q: "What's the difference between angioplasty and bypass surgery?", a: "Angioplasty is minimally invasive with faster recovery (1-2 days), while bypass is open-heart surgery with longer recovery (6-12 weeks). Your cardiologist will recommend the best option based on your condition." },
  { q: "Does Dr. Waheed handle emergency cardiac cases?", a: "Yes, Dr. Waheed is available for emergency cardiac cases 24/7. In case of a cardiac emergency, call immediately or visit the nearest hospital." },
  { q: "What insurance plans are accepted?", a: "We accept most major insurance plans. Please contact our office for specific insurance verification before your appointment." },
  { q: "How do I book an appointment?", a: "You can book online through our website, call us directly, or send a message via WhatsApp. We'll confirm your appointment within 24 hours." },
];

const FAQ = () => {
  useEffect(() => {
    // Inject FAQ schema
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, []);

  return (
    <section className="pt-32 pb-24">
      <div className="container max-w-3xl">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Patient Q&A</span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-muted-foreground">Find answers to common questions about cardiac care and our services.</p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="glass-strong rounded-2xl px-6 border-0 shadow-card">
                <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Link to="/contact">
              <Button className="rounded-2xl gradient-hero border-0 text-primary-foreground">
                Contact Us <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default FAQ;
