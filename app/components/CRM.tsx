"use client";

import { motion } from "framer-motion";
import { Users, BarChart3, Eye, CheckCircle, ArrowRight } from "lucide-react";

const diferenciais = [
  {
    icon: Users,
    titulo: "Todos os contatos em um lugar",
    descricao: "Cada potencial paciente que entra em contato pelo Instagram, Google ou WhatsApp é registrado automaticamente no sistema.",
  },
  {
    icon: BarChart3,
    titulo: "Quanto entrou, quanto retornou",
    descricao: "Acompanhe exatamente quanto foi investido em anúncios e quanto retornou em consultas realizadas.",
  },
  {
    icon: Eye,
    titulo: "Visibilidade total",
    descricao: "Saiba quem são seus leads, de onde vieram, em qual etapa do funil estão e qual a próxima ação.",
  },
  {
    icon: CheckCircle,
    titulo: "Zero custo adicional",
    descricao: "O CRM GrowDoc é nosso. Você não paga por nenhuma ferramenta externa — está incluso no plano.",
  },
];

export default function CRM() {
  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#006C60]/10 blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#01FEC2]/5 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#01FEC2] text-sm font-semibold tracking-widest uppercase">Sistema Próprio</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            CRM GrowDoc —{" "}
            <span className="text-gradient">Gestão de Contatos</span>
          </h2>
          <p className="mt-2 text-white/40 text-sm italic">
            CRM = Sistema de Gestão de Relacionamento com o Cliente — no caso, seus pacientes
          </p>
          <p className="mt-4 text-white/50 max-w-2xl mx-auto text-lg">
            Sistema desenvolvido pela GrowDoc para médicos acompanharem todos os potenciais pacientes
            gerados pelo tráfego pago — sem precisar pagar por ferramentas externas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Video placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-video bg-[#1a1d1d] border border-[#2a2e2e] rounded-3xl overflow-hidden group">
              {/* Vídeo do Loom */}
              <iframe
                src="https://www.loom.com/embed/7607fb2e609d4c18aa7d68f321c45c51"
                frameBorder="0"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-[#01FEC2]/5 blur-[60px]" />
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {diferenciais.map((item, i) => (
              <motion.div
                key={item.titulo}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#01FEC2]/10 border border-[#01FEC2]/20 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-[#01FEC2]" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{item.titulo}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.descricao}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-white/40 text-sm mb-4">
            Você não paga nada a mais pelo CRM. Ele é nosso e está incluso no plano Program.
          </p>
          <div className="inline-flex flex-col sm:flex-row items-center gap-2 text-[#01FEC2] text-sm">
            <CheckCircle className="w-4 h-4 flex-shrink-0" />
            <span className="text-center sm:text-left">
              <span className="sm:hidden">Sem custo adicional<br />Sem taxa de setup<br />Sem limite de usuários</span>
              <span className="hidden sm:inline">Sem custo adicional · Sem taxa de setup · Sem limite de usuários</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
