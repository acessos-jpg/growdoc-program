"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const depoimentos = [
  {
    nome: "Dr. Carlos Trindade",
    especialidade: "Medicina da Dor",
    texto: "Gosto da proatividade e da tentativa de resolver os problemas com comprometimento.",
    gradient: "from-[#01FEC2] to-[#00B3A0]",
  },
  {
    nome: "Dra. Aline Ribeiro",
    especialidade: "Cirurgia Plástica",
    texto: "Estamos com 6 agendamentos no total e uma conversão de 13%.",
    destaque: true,
    gradient: "from-[#00B3A0] to-[#008879]",
  },
  {
    nome: "Dr. Fabiano Winckler",
    especialidade: "Nutrologia",
    texto: "Essa semana foram mais de 15 solicitações de exames para consulta.",
    gradient: "from-[#008879] to-[#006C60]",
  },
  {
    nome: "Dr. Romollo Pelegrino",
    especialidade: "Cirurgia Vascular",
    texto: "Praticamente uma semana de campanha ativa e já conseguimos 2 agendamentos.",
    gradient: "from-[#006C60] to-[#01FEC2]",
  },
];

export default function Depoimentos() {
  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#006C60]/5 blur-[100px] -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#01FEC2] text-sm font-semibold tracking-widest uppercase">Resultados reais</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Veja o que nossos médicos{" "}
            <span className="text-gradient">disseram sobre a GrowDoc</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {depoimentos.map((depoimento, i) => (
            <motion.div
              key={depoimento.nome}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                depoimento.destaque
                  ? "bg-[#01FEC2]/10 border-[#01FEC2]/30"
                  : "bg-[#1a1d1d] border-[#2a2e2e] hover:border-[#01FEC2]/20"
              }`}
            >
              <Quote className={`w-8 h-8 mb-4 ${depoimento.destaque ? "text-[#01FEC2]" : "text-[#01FEC2]/30"}`} />

              <p className="text-lg md:text-xl leading-relaxed mb-6 text-white/90">
                "{depoimento.texto}"
              </p>

              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${depoimento.gradient} flex items-center justify-center shadow-lg`}>
                  <span className="text-[#131515] font-bold text-sm">
                    {depoimento.nome.split(" ")[1]?.[0] || depoimento.nome[0]}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-white">{depoimento.nome}</p>
                  <p className="text-white/40 text-sm">{depoimento.especialidade}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
