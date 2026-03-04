"use client";

import { motion } from "framer-motion";
import { Globe, MapPin, Camera, BarChart3, Users, Megaphone, ArrowUpRight } from "lucide-react";
// ArrowUpRight kept for potential future use

export default function Entregaveis() {
  return (
    <section className="relative py-28 px-6 md:px-12 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#006C60]/6 blur-[130px] -z-10" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-[#01FEC2] text-sm font-semibold tracking-widest uppercase">O que você recebe</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight max-w-2xl">
            7 entregáveis que geram{" "}
            <span className="text-gradient">pacientes todo mês</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Card grande — Funil APQ */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="md:col-span-2 relative bg-[#1a1d1d] border border-[#01FEC2]/25 rounded-3xl p-8 md:p-10 overflow-hidden group transition-all duration-300"
            style={{ boxShadow: "0 0 60px rgba(1,254,194,0.06)" }}
          >
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#01FEC2]/5 blur-[60px] group-hover:bg-[#01FEC2]/10 transition-colors duration-500" />
            <span className="text-7xl font-bold text-white/3 absolute top-6 right-8 select-none">01</span>

            <div className="w-14 h-14 rounded-2xl bg-[#01FEC2]/10 flex items-center justify-center mb-6 group-hover:bg-[#01FEC2]/20 transition-colors">
              <Megaphone className="w-7 h-7 text-[#01FEC2]" />
            </div>

            <h3 className="text-2xl md:text-3xl font-bold mb-3">Funil APQ — Aquisição de Paciente Qualificado</h3>
            <p className="text-white/50 leading-relaxed max-w-lg mb-6">
              Estrutura completa de anúncios no Instagram e Meta (Facebook) para geração de leads.
              Até 32 peças únicas entre estáticos e vídeos, otimizados para atrair pacientes qualificados.
            </p>

            <div className="flex flex-wrap gap-2">
              {["Google Ads", "Meta Ads", "Até 32 peças", "Otimização contínua"].map((tag) => (
                <span key={tag} className="text-xs text-[#01FEC2]/80 bg-[#01FEC2]/8 border border-[#01FEC2]/15 px-3 py-1.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* CRM */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -6 }}
            className="relative bg-[#1a1d1d] border border-[#2a2e2e] hover:border-[#01FEC2]/20 rounded-3xl p-7 overflow-hidden group transition-all duration-300"
          >
            <span className="text-7xl font-bold text-white/3 absolute top-4 right-6 select-none">02</span>

            <div className="w-12 h-12 rounded-xl bg-[#01FEC2]/10 flex items-center justify-center mb-5 group-hover:bg-[#01FEC2]/15 transition-colors">
              <BarChart3 className="w-6 h-6 text-[#01FEC2]" />
            </div>

            <h3 className="text-xl font-bold mb-2">CRM GrowDoc</h3>
            <p className="text-white/45 text-sm leading-relaxed mb-4">
              Sistema próprio para gerenciar todos os contatos gerados pelo tráfego. Sem custo adicional.
            </p>

            <div className="flex flex-wrap gap-2">
              {["Visibilidade total", "Sem custo extra"].map((tag) => (
                <span key={tag} className="text-xs text-[#01FEC2]/70 bg-[#01FEC2]/6 border border-[#01FEC2]/12 px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/5">
              <p className="text-white/30 text-xs leading-relaxed">
                Saiba exatamente: quanto investiu, quanto retornou, quem são os potenciais pacientes gerados.
              </p>
            </div>
          </motion.div>

          {/* Landing Page */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            whileHover={{ y: -6 }}
            className="relative bg-[#1a1d1d] border border-[#2a2e2e] hover:border-[#01FEC2]/20 rounded-3xl p-7 overflow-hidden group transition-all duration-300"
          >
            <span className="text-7xl font-bold text-white/3 absolute top-4 right-6 select-none">03</span>

            <div className="w-12 h-12 rounded-xl bg-[#01FEC2]/10 flex items-center justify-center mb-5 group-hover:bg-[#01FEC2]/15 transition-colors">
              <Globe className="w-6 h-6 text-[#01FEC2]" />
            </div>

            <h3 className="text-xl font-bold mb-2">Landing Page de Vendas</h3>
            <p className="text-white/45 text-sm leading-relaxed mb-4">
              Página profissional com copywriting médico, design premium e foco em conversão. Hospedada no domínio GrowDoc.
            </p>

            <div className="flex flex-wrap gap-2">
              {["Design premium", "Copy médico", "Hospedagem inclusa"].map((tag) => (
                <span key={tag} className="text-xs text-[#01FEC2]/70 bg-[#01FEC2]/6 border border-[#01FEC2]/12 px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Ficha Google */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -6 }}
            className="relative bg-[#1a1d1d] border border-[#2a2e2e] hover:border-[#01FEC2]/20 rounded-3xl p-7 overflow-hidden group transition-all duration-300"
          >
            <span className="text-7xl font-bold text-white/3 absolute top-4 right-6 select-none">04</span>

            <div className="w-12 h-12 rounded-xl bg-[#01FEC2]/10 flex items-center justify-center mb-5 group-hover:bg-[#01FEC2]/15 transition-colors">
              <MapPin className="w-6 h-6 text-[#01FEC2]" />
            </div>

            <h3 className="text-xl font-bold mb-2">Ficha Google Meu Negócio</h3>
            <p className="text-white/45 text-sm leading-relaxed mb-4">
              Configurada com palavras-chave para SEO — apareça na busca orgânica do Google.
            </p>

            <div className="flex flex-wrap gap-2 mb-3">
              {["SEO local", "Busca orgânica"].map((tag) => (
                <span key={tag} className="text-xs text-[#01FEC2]/70 bg-[#01FEC2]/6 border border-[#01FEC2]/12 px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-1 text-white/25 text-xs">
              <ArrowUpRight className="w-3 h-3" />
              Atualizações mensais inclusas
            </div>
          </motion.div>

          {/* Ensaio ART.IA */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            whileHover={{ y: -6 }}
            className="relative bg-[#1a1d1d] border border-[#2a2e2e] hover:border-[#01FEC2]/20 rounded-3xl p-7 overflow-hidden group transition-all duration-300"
          >
            <span className="text-7xl font-bold text-white/3 absolute top-4 right-6 select-none">05</span>

            <div className="w-12 h-12 rounded-xl bg-[#01FEC2]/10 flex items-center justify-center mb-5 group-hover:bg-[#01FEC2]/15 transition-colors">
              <Camera className="w-6 h-6 text-[#01FEC2]" />
            </div>

            <h3 className="text-xl font-bold mb-2">Ensaio ART.IA</h3>
            <p className="text-white/45 text-sm leading-relaxed mb-4">
              5 fotos profissionais geradas com IA a partir de fotos do seu celular. Sem sair de casa.
            </p>

            <div className="flex flex-wrap gap-2">
              {["5 fotos", "Sem estúdio", "IA + arte"].map((tag) => (
                <span key={tag} className="text-xs text-[#01FEC2]/70 bg-[#01FEC2]/6 border border-[#01FEC2]/12 px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Suporte Secretária */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -6 }}
            className="relative bg-[#1a1d1d] border border-[#2a2e2e] hover:border-[#01FEC2]/20 rounded-3xl p-7 overflow-hidden group transition-all duration-300"
          >
            <span className="text-7xl font-bold text-white/3 absolute top-4 right-8 select-none">06</span>

            <div className="w-12 h-12 rounded-xl bg-[#01FEC2]/10 flex items-center justify-center mb-5 group-hover:bg-[#01FEC2]/15 transition-colors">
              <Users className="w-6 h-6 text-[#01FEC2]" />
            </div>

            <h3 className="text-xl font-bold mb-2">Suporte à sua secretária</h3>
            <p className="text-white/45 text-sm leading-relaxed mb-4 max-w-md">
              Ajudamos sua secretária (física ou virtual) na condução e conversão dos leads em consultas.
              Não importa se você tem atendente no consultório ou remoto — nós apoiamos ela a fechar mais pacientes.
            </p>

            <div className="flex flex-wrap gap-2">
              {["Treinamento", "Scripts de abordagem", "Acompanhamento"].map((tag) => (
                <span key={tag} className="text-xs text-[#01FEC2]/70 bg-[#01FEC2]/6 border border-[#01FEC2]/12 px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
          {/* Manual de Sobrevivência */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
            whileHover={{ y: -6 }}
            className="md:col-span-2 relative bg-[#1a1d1d] border border-[#2a2e2e] hover:border-[#01FEC2]/20 rounded-3xl p-7 overflow-hidden group transition-all duration-300"
          >
            <span className="text-7xl font-bold text-white/3 absolute top-4 right-8 select-none">07</span>

            {/* Mini capa de livro com branding GrowDoc */}
            <div className="mb-5 relative w-12 h-14 flex-shrink-0">
              <div className="absolute left-0 top-0 w-2.5 h-full rounded-l-sm bg-[#006C60]" />
              <div className="absolute left-2 top-0 right-0 h-full rounded-r-md bg-gradient-to-br from-[#008879] to-[#006C60] flex flex-col items-center justify-center gap-1 overflow-hidden shadow-lg group-hover:from-[#01FEC2]/80 group-hover:to-[#008879] transition-all duration-300">
                <img src="/images/logo-white.png" alt="GrowDoc" className="w-6 object-contain opacity-90" />
                <div className="flex flex-col gap-0.5 w-5 mt-0.5">
                  <div className="h-px bg-white/40 rounded-full w-full" />
                  <div className="h-px bg-white/25 rounded-full w-3/4" />
                  <div className="h-px bg-white/25 rounded-full w-full" />
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-2">Manual de Sobrevivência do Marketing Médico</h3>
            <p className="text-white/45 text-sm leading-relaxed mb-4 max-w-md">
              Livro digital exclusivo GrowDoc com tudo que o médico precisa saber sobre marketing na saúde. Disponível para consumo enquanto a assinatura estiver ativa.
            </p>

            <div className="flex flex-wrap gap-2">
              {["Livro digital", "Marketing médico", "Para médicos"].map((tag) => (
                <span key={tag} className="text-xs text-[#01FEC2]/70 bg-[#01FEC2]/6 border border-[#01FEC2]/12 px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
