"use client";

import { motion } from "framer-motion";
import { Check, Clock, Shield, ArrowRight, Sparkles } from "lucide-react";

const CHECKOUT_URL = "/termos";

const entregaveis = [
  "Funil APQ — até 32 peças de anúncios",
  "Landing Page de alta conversão",
  "Ficha Google Meu Negócio com SEO",
  "CRM GrowDoc — sem custo adicional",
  "Ensaio ART.IA — 5 fotos profissionais",
  "Suporte à sua secretária",
  "Manual de Sobrevivência do Marketing Médico (livro digital)",
];

const condicoes = [
  { icon: Clock, texto: "Proposta válida por 5 dias" },
  { icon: Shield, texto: "Contrato semestral — rescisão a partir do 3º mês sem custo" },
  { icon: Check, texto: "Aviso prévio de 30 dias para encerramento" },
];

export default function Proposta() {
  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[1px] bg-gradient-to-r from-transparent via-[#01FEC2]/20 to-transparent" />

      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-[#01FEC2] text-sm font-semibold tracking-widest uppercase">Sua proposta</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">
            Pacientes qualificados{" "}
            <span className="text-gradient">todo mês</span>
          </h2>
        </motion.div>

        {/* Card da proposta */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#1a1d1d] border border-[#01FEC2]/30 rounded-3xl p-8 md:p-12 glow-accent"
        >
          {/* Setup tachado */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="absolute -top-3 left-8 bg-[#01FEC2] text-[#131515] text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="line-through">Setup de R$1.000</span> — descontado
          </motion.div>

          {/* Nome do plano */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-8 pt-4">
            <div>
              <p className="text-[#01FEC2] text-sm font-semibold tracking-widest uppercase mb-1">Plano</p>
              <h3 className="text-2xl md:text-3xl font-bold">GrowDoc Program</h3>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-white/40 text-sm">Investimento mensal</p>
              <div className="flex items-baseline gap-1">
                <span className="text-white/60 text-lg">R$</span>
                <span className="text-4xl md:text-5xl font-bold text-white">2.997</span>
                <span className="text-white/40">/mês</span>
              </div>
              <p className="text-white/30 text-xs mt-1">Mínimo 3 meses</p>
            </div>
          </div>

          {/* Divisor */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#01FEC2]/20 to-transparent mb-8" />

          {/* Entregáveis */}
          <div className="mb-8">
            <p className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-4">O que está incluso</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {entregaveis.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#01FEC2]/15 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-[#01FEC2]" />
                  </div>
                  <span className="text-white/80 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Condições */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {condicoes.map((cond) => (
              <div key={cond.texto} className="flex items-center gap-2 bg-[#131515]/60 rounded-xl p-3">
                <cond.icon className="w-4 h-4 text-[#01FEC2] flex-shrink-0" />
                <span className="text-white/50 text-xs">{cond.texto}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <motion.a
            href={CHECKOUT_URL}
            
            
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 w-full bg-[#01FEC2] text-[#131515] font-bold text-sm sm:text-lg py-4 sm:py-5 px-3 sm:px-4 rounded-2xl glow-accent-strong hover:brightness-105 transition-all"
          >
            <span className="truncate">Quero pacientes qualificados</span>
            <ArrowRight className="w-5 h-5 flex-shrink-0" />
          </motion.a>

          <p className="text-center text-white/25 text-xs mt-4">
            Valores em reais (R$) · Contrato semestral com fidelidade mínima de 3 meses
          </p>
        </motion.div>
      </div>
    </section>
  );
}
