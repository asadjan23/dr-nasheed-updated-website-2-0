import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SectionReveal from "@/components/SectionReveal";
import { CheckCircle2, Calendar, Clock, Phone } from "lucide-react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  phone: z.string().trim().min(10, "Valid phone number required").max(20),
  email: z.string().trim().email("Valid email required").max(255).or(z.literal("")),
  date: z.string().min(1, "Select a preferred date"),
  time: z.string().min(1, "Select a preferred time"),
  message: z.string().max(1000).optional(),
});

const Appointment = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", date: "", time: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => { fieldErrors[err.path[0] as string] = err.message; });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    toast({ title: "Appointment Request Sent!", description: "We'll confirm your appointment shortly." });
  };

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
  };

  if (submitted) {
    return (
      <section className="pt-32 pb-24">
        <div className="container max-w-lg text-center">
          <SectionReveal>
            <div className="glass-strong rounded-3xl p-12 shadow-card">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </div>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Appointment Requested!</h2>
              <p className="text-muted-foreground mb-6">
                Thank you, {form.name}. We'll confirm your appointment for {form.date} at {form.time} via phone or WhatsApp shortly.
              </p>
              <a href="https://wa.link/izr3cv" target="_blank" rel="noopener noreferrer">
                <Button className="rounded-2xl gradient-hero border-0 text-primary-foreground">Chat on WhatsApp</Button>
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-32 pb-24">
      <div className="container max-w-5xl">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Appointments</span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">Book Your Visit</h1>
            <p className="text-muted-foreground max-w-xl mx-auto">Schedule a consultation with Dr. Waheed Ashraf. We'll confirm your appointment within 24 hours.</p>
          </div>
        </SectionReveal>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            <SectionReveal delay={0.1}>
              <form onSubmit={handleSubmit} className="glass-strong rounded-3xl p-8 md:p-10 shadow-card space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Full Name *</label>
                    <Input placeholder="Your full name" className="rounded-xl h-12" value={form.name} onChange={(e) => update("name", e.target.value)} />
                    {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Phone *</label>
                    <Input placeholder="+92 300 1234567" className="rounded-xl h-12" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                    {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Email (optional)</label>
                  <Input placeholder="your@email.com" type="email" className="rounded-xl h-12" value={form.email} onChange={(e) => update("email", e.target.value)} />
                  {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Preferred Date *</label>
                    <Input type="date" className="rounded-xl h-12" value={form.date} onChange={(e) => update("date", e.target.value)} />
                    {errors.date && <p className="text-destructive text-xs mt-1">{errors.date}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Preferred Time *</label>
                    <Input type="time" className="rounded-xl h-12" value={form.time} onChange={(e) => update("time", e.target.value)} />
                    {errors.time && <p className="text-destructive text-xs mt-1">{errors.time}</p>}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Message (optional)</label>
                  <Textarea placeholder="Describe your symptoms or concerns..." className="rounded-xl min-h-[100px]" value={form.message} onChange={(e) => update("message", e.target.value)} />
                </div>
                <Button type="submit" size="lg" className="w-full rounded-2xl gradient-hero border-0 text-primary-foreground text-base">
                  Request Appointment
                </Button>
              </form>
            </SectionReveal>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <SectionReveal delay={0.2}>
              <div className="glass-strong rounded-3xl p-8 shadow-card">
                <h3 className="font-heading font-semibold text-foreground mb-4">Clinic Info</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Mon–Fri: 5PM–9PM</div>
                      <div className="text-muted-foreground">Sat: 4PM–8PM</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5" />
                    <div className="text-muted-foreground">Appointments confirmed within 24 hours</div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary mt-0.5" />
                    <a href="tel:+923001234567" className="text-primary font-medium">+92 300 1234567</a>
                  </div>
                </div>
              </div>
            </SectionReveal>
            <SectionReveal delay={0.3}>
              <a href="https://wa.link/izr3cv" target="_blank" rel="noopener noreferrer" className="block">
                <div className="rounded-3xl p-8 gradient-hero text-center">
                  <h3 className="font-heading font-semibold text-primary-foreground mb-2">Quick Booking?</h3>
                  <p className="text-sm text-primary-foreground/80 mb-4">Message us directly on WhatsApp for instant response</p>
                  <Button variant="secondary" className="rounded-2xl">Chat on WhatsApp</Button>
                </div>
              </a>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
