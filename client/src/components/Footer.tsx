import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const quickLinks = [
    { label: 'Home', section: 'home' },
    { label: 'About', section: 'about' },
    { label: 'Rooms', section: 'rooms' },
    { label: 'Gallery', section: 'gallery' },
    { label: 'Services', section: 'services' },
    { label: 'Contact', section: 'contact' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Hotel Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="font-serif text-2xl font-bold mb-4">Luxe Haven Hotel</h3>
              <p className="text-primary-foreground/80 mb-6 leading-relaxed max-w-md">
                Experience unparalleled luxury and hospitality in the heart of Mumbai. 
                Your comfort is our commitment, your satisfaction is our success.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-primary-foreground/60" />
                  <span className="text-sm">123 Luxury Avenue, Mumbai, Maharashtra 400001</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-primary-foreground/60" />
                  <span className="text-sm">+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary-foreground/60" />
                  <span className="text-sm">info@luxehaven.com</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <button
                  key={link.section}
                  onClick={() => scrollToSection(link.section)}
                  className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
                  data-testid={`footer-nav-${link.section}`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </motion.div>

          {/* Services & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <div className="space-y-3 text-sm text-primary-foreground/80">
              <div>24/7 Room Service</div>
              <div>Concierge Support</div>
              <div>Valet Parking</div>
              <div>Airport Transfer</div>
              <div>Spa & Wellness</div>
              <div>Business Center</div>
            </div>

            <div className="mt-8">
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <Button
                    key={social.label}
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 hover:bg-primary-foreground/10"
                    onClick={() => console.log(`Opening ${social.label}`)}
                    data-testid={`social-${social.label.toLowerCase()}`}
                  >
                    <social.icon className="h-4 w-4" />
                    <span className="sr-only">{social.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-primary-foreground/20 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-primary-foreground/60">
              © 2024 Luxe Haven Hotel. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm text-primary-foreground/60">
              <button 
                className="hover:text-primary-foreground transition-colors"
                onClick={() => console.log('Privacy Policy')}
              >
                Privacy Policy
              </button>
              <button 
                className="hover:text-primary-foreground transition-colors"
                onClick={() => console.log('Terms of Service')}
              >
                Terms of Service
              </button>
              <button 
                className="hover:text-primary-foreground transition-colors"
                onClick={() => console.log('Cookie Policy')}
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;