import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground">
    <div className="container py-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-2xl overflow-hidden flex items-center justify-center">
              <img src="/ChatGPT Image May 24, 2026, 09_56_32 PM.png" alt="Dr. Waheed Ashraf Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="font-heading font-bold text-lg block leading-none">Dr. Waheed Ashraf</span>
              <span className="text-sm opacity-60">Consultant Cardiologist</span>
            </div>
          </div>
          <p className="text-sm opacity-70 leading-relaxed">
            Providing world-class cardiac care with over 10 years of experience. 
            MBBS (RMC) & FCPS Cardiology (CPSP).
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {[
              { label: "About", path: "/about" },
              { label: "Services", path: "/services" },
              { label: "Blog", path: "/blog" },
              { label: "Contact", path: "/contact" },
              { label: "Book Appointment", path: "/appointment" },
            ].map((l) => (
              <Link key={l.path} to={l.path} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-4">Services</h4>
          <div className="flex flex-col gap-2 text-sm opacity-70">
            <span>Angiography</span>
            <span>Angioplasty / Stenting</span>
            <span>Echocardiography</span>
            <span>ECG & Stress Test</span>
            <span>BP Monitoring</span>
          </div>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-4">Contact Info</h4>
          <div className="flex flex-col gap-3 text-sm">
            <a href="tel:+923001234567" className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
              <Phone className="w-4 h-4" /> 03001234567
            </a>
            <a href="mailto:info@drwaheedashraf.com" className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
              <Mail className="w-4 h-4" /> info@drwaheedashraf.com
            </a>
            <div className="flex items-start gap-2 opacity-70">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" /> Sialkot, Pakistan
            </div>
            <div className="flex items-start gap-2 opacity-70">
              <Clock className="w-4 h-4 mt-0.5 shrink-0" /> Mon–Sat: 5PM – 9PM
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-sm opacity-50">
        © {new Date().getFullYear()} Dr. Waheed Ashraf. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
