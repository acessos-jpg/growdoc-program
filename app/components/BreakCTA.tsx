"use client";

import { motion } from "framer-motion";
import { ArrowRight, Eye, MousePointerClick, MessageCircle } from "lucide-react";

const CHECKOUT_URL = "https://checkout.barte.com/payment-link/8018b5da-ec73-451f-a564-f520eee1b376";

const messages = [
  {
    icon: Eye,
    title: "Ainda está aqui?",
    subtitle: "Você quer ver mais resultados?",
    cta: "Ver depoimentos completos",
  },
  {
    icon: MousePointerClick,
    title: "Curioso?",
    subtitle: "A gente também ficaria. Dá uma olhada no que entregamos.",
    cta: "Ver entregáveis",
  },
  {
    icon: MessageCircle,
    title: "Alguma dúvida?",
    subtitle: "Nosso time responde rápido no WhatsApp.",
    cta: "Falar com a gente",
  },
];

interface BreakCTAProps {
  variant?: number;
}

export default function BreakCTA({ variant = 0 }: BreakCTAProps) {
  const msg = messages[variant % messages.length];

  return (
    <section className="relative py-16 px-6 md:px-12 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-[#1a1d1d] border border-[#2a2e2e] rounded-3xl p-8 md:p-12 text-center overflow-hidden group"
        >
          {/* Glow effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#01FEC2]/5 blur-[80px] group-hover:bg-[#01FEC2]/10 transition-colors duration-500" />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="w-14 h-14 rounded-2xl bg-[#01FEC2]/10 flex items-center justify-center mx-auto mb-6"
            >
              <msg.icon className="w-7 h-7 text-[#01FEC2]" />
            </motion.div>

            <h3 className="text-2xl md:text-3xl font-bold mb-2">{msg.title}</h3>
            <p className="text-white/50 mb-8">{msg.subtitle}</p>

            <motion.a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-[#01FEC2]/10 border border-[#01FEC2]/30 text-[#01FEC2] font-semibold px-6 py-3 rounded-full hover:bg-[#01FEC2]/20 transition-colors"
            >
              {msg.cta}
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
