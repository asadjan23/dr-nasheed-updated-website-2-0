import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowRight } from "lucide-react";

const Contact = () => (
  <section className="pt-32 pb-24">
    <div className="container">
      <SectionReveal>
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Contact</span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">Get in Touch</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">Have questions or need to schedule a visit? We're here to help.</p>
        </div>
      </SectionReveal>

     
      <div className="grid lg:grid-cols-2 gap-10">
        <SectionReveal>
          <div className="space-y-6">
            {[
              { icon: Phone, title: "Phone", value: "+92 315 7792652", href: "tel:+92 315 7792652", sub: "Available during clinic hours" },
              { icon: Mail, title: "Email", value: "waheedahmed8700@gmail.com", href: "waheedahmed8700@gmail.com", sub: "We respond within 24 hours" },
              { icon: MapPin, title: "Clinic Address", value: " Sialkot, Pakistan", href: "#map", sub: "Jinnah Islamia College Rd, opposite Khawaja Safdar Medical College" },
              { icon: Clock, title: "Clinic Hours", value: "Mon–Fri: 5PM–9PM | Sat: 4PM–8PM", sub: "Emergency: 24/7" },
            ].map((item, i) => (
              <div key={i} className="glass-strong rounded-2xl p-6 shadow-card flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground">{item.title}</h3>
                  {item.href ? (
                    <a href={item.href} className="text-primary text-sm font-medium">{item.value}</a>
                  ) : (
                    <p className="text-sm text-foreground">{item.value}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">{item.sub}</p>
                </div>
              </div>
            ))}

            <div className="flex gap-4">
              <a href="https://wa.link/izr3cv" target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button className="w-full rounded-2xl gradient-hero border-0 text-primary-foreground gap-2">
                  <MessageCircle className="w-5 h-5" /> WhatsApp
                </Button>
              </a>
              <Link to="/appointment" className="flex-1">
                <Button variant="outline" className="w-full rounded-2xl gap-2">
                  Book Appointment <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <div id="map" className="rounded-3xl overflow-hidden shadow-card h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.0!2d74.35!3d31.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMxJzEyLjAiTiA3NMKwMjEnMDAuMCJF!5e0!3m2!1sen!2s!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location"
            />
          </div>
        </SectionReveal>
      </div>
    </div>
  </section>
);

export default Contact;
