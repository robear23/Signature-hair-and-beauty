import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 lg:py-24" id="contact">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          <div className="space-y-6">
            <h3 className="font-serif text-2xl tracking-wide">Signatures</h3>
            <p className="text-secondary/80 leading-relaxed text-sm max-w-sm">
              Concentrating on the personal touch, we hope that you enjoy the unique, professional, relaxed and friendly atmosphere.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-secondary/30 flex items-center justify-center hover:bg-accent hover:border-accent transition-colors text-sm font-medium">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-secondary/30 flex items-center justify-center hover:bg-accent hover:border-accent transition-colors text-sm font-medium">
                FB
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-serif text-xl">Visit Us</h4>
            <ul className="space-y-4 text-sm text-secondary/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-accent" />
                <span>2233B Coventry Road<br />Birmingham, UK</span>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-serif text-xl">Contact</h4>
            <ul className="space-y-4 text-sm text-secondary/80">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent" />
                <a href="tel:+441217222112" className="hover:text-white transition-colors">+44 121 722 2112</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent" />
                <a href="mailto:Chennessey315@hotmail.co.uk" className="hover:text-white transition-colors">Email Us</a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-serif text-xl">Opening Hours</h4>
            <ul className="space-y-3 text-sm text-secondary/80">
              <li className="flex justify-between border-b border-secondary/10 pb-2">
                <span>Tuesday - Friday</span>
                <span>9:00 - 18:00</span>
              </li>
              <li className="flex justify-between border-b border-secondary/10 pb-2">
                <span>Saturday</span>
                <span>9:00 - 16:00</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Sunday - Monday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-secondary/20 text-center text-sm text-secondary/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Signatures Hair and Beauty. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
