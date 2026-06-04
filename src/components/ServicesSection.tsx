"use client";

import { motion } from "framer-motion";

const services = [
  {
    category: "Cutting & Styling",
    items: [
      { name: "Ladies Cut & Finish", price: "From £45" },
      { name: "Restyle Cut & Finish", price: "From £55" },
      { name: "Blow Dry", price: "From £30" },
      { name: "Gents Cut & Finish", price: "From £25" },
    ]
  },
  {
    category: "Colouring",
    items: [
      { name: "Balayage", price: "From £95" },
      { name: "Full Head Highlights", price: "From £85" },
      { name: "Half Head Highlights", price: "From £65" },
      { name: "Root Tint", price: "From £45" },
    ]
  },
  {
    category: "Treatments",
    items: [
      { name: "Olaplex Treatment", price: "From £25" },
      { name: "Keratin Smoothing", price: "From £120" },
      { name: "Deep Conditioning Mask", price: "From £15" },
    ]
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-secondary relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl text-primary mb-4"
          >
            Services & Pricing
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-foreground/70"
          >
            Transparent pricing based on stylist experience level.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {services.map((section, sectionIdx) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIdx * 0.1, duration: 0.6 }}
            >
              <h3 className="font-serif text-2xl text-primary border-b border-primary/10 pb-4 mb-6">
                {section.category}
              </h3>
              <ul className="space-y-6">
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex justify-between items-end group">
                    <span className="text-foreground font-medium relative overflow-hidden">
                      {item.name}
                      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-300" />
                    </span>
                    <span className="text-foreground/60 text-sm whitespace-nowrap ml-4">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-sm text-foreground/50 italic">
            *A patch test is required 48 hours prior to any colour service. Prices may vary depending on hair length and thickness.
          </p>
        </div>
      </div>
    </section>
  );
}
