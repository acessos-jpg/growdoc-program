"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const CHECKOUT_URL = "https://checkout.barte.com/payment-link/8018b5da-ec73-451f-a564-f520eee1b376";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12"
      style={{ background: "linear-gradient(to bottom, rgba(19,21,21,0.95) 0%, rgba(19,21,21,0) 100%)" }}
    >
      <Image
        src="/images/logo-navbar.png"
        alt="GrowDoc"
        width={180}
        height={48}
        className="h-10 w-auto"
      />
      <a
        href={CHECKOUT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:inline-flex items-center gap-2 bg-[#01FEC2] text-[#131515] font-semibold text-sm px-5 py-2.5 rounded-full hover:brightness-110 transition-all"
      >
        Quero pacientes qualificados
      </a>
    </motion.nav>
  );
}
