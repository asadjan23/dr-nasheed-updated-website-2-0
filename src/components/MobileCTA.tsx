import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const MobileCTA = () => (
  <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden glass-strong border-t border-border p-3 flex gap-2">
    <a href="tel:+923001234567" className="flex-1">
      <Button variant="outline" className="w-full rounded-xl gap-2">
        <Phone className="w-4 h-4" /> Call
      </Button>
    </a>
    <Link to="/appointment" className="flex-1">
      <Button className="w-full rounded-xl gradient-hero border-0 text-primary-foreground">
        Book Now
      </Button>
    </Link>
  </div>
);

export default MobileCTA;
