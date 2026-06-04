"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const team = [
  {
    name: "Sarah Jenkins",
    role: "Senior Stylist & Colour Expert",
    image: "/stylist_1.png",
    specialty: "Master of Balayage",
    bio: "With over 10 years of experience, Sarah creates effortless, lived-in colour that grows out beautifully."
  },
  {
    name: "Emma Davis",
    role: "Creative Director",
    image: "/stylist_2.png",
    specialty: "Precision Cuts",
    bio: "Emma brings an editorial eye to every cut, tailoring styles to enhance your natural features."
  }
];

export default function TeamSection() {
  return (
    <section id="team" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl text-primary mb-4"
          >
            Meet Your Artists
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-foreground/70 max-w-2xl mx-auto"
          >
            We don't just cut hair; we design looks. Connect with our specialists who are dedicated to bringing out your best.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {team.map((stylist, index) => (
            <motion.div 
              key={stylist.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-6 rounded-sm">
                <Image
                  src={stylist.image}
                  alt={stylist.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="text-center space-y-2">
                <h3 className="font-serif text-2xl text-primary">{stylist.name}</h3>
                <p className="text-sm font-medium tracking-widest uppercase text-accent">{stylist.role}</p>
                <div className="pt-2">
                  <span className="inline-block px-3 py-1 bg-secondary/30 text-primary text-xs rounded-full mb-3">
                    {stylist.specialty}
                  </span>
                  <p className="text-foreground/70 text-sm leading-relaxed max-w-sm mx-auto">
                    {stylist.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
