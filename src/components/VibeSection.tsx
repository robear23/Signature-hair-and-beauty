"use client";

import { motion } from "framer-motion";

export default function VibeSection() {
  return (
    <section id="vibe" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-primary leading-tight">
            "Concentrating on the personal touch, we hope that you enjoy the unique, professional, relaxed and friendly atmosphere."
          </h2>
          
          <div className="w-24 h-[1px] bg-accent mx-auto" />
          
          <p className="text-foreground/70 text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed">
            At Signatures Hair and Beauty, we believe that your salon visit should be an experience tailored entirely to you. Our edgy, modern space in Birmingham is designed to give you a vibe you won't find anywhere else.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
