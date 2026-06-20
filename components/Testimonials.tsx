import React from "react";
import { TestimonialsColumn, Testimonial } from "./ui/testimonials-columns-1";
import { motion } from "framer-motion";

const testimonials: Testimonial[] = [
  {
    text: "A Federal Service transformou a segurança do nosso condomínio. Profissionais educados e muito atentos.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Roberto Campos",
    role: "Síndico Profissional",
  },
  {
    text: "Contratamos a limpeza industrial e o resultado foi imediato. A equipe é proativa e os supervisores muito presentes.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Ana Martins",
    role: "Gerente de Facilities",
  },
  {
    text: "Desde que assumiram a portaria da empresa, o controle de acesso melhorou 100%. Me sinto muito mais segura.",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    name: "Cláudia Souza",
    role: "Diretora Operacional",
  },
  {
    text: "Parceria de longa data. A flexibilidade para cobrir férias e faltas é o grande diferencial deles.",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
    name: "Eduardo Lima",
    role: "Gestor Predial",
  },
  {
    text: "Serviço de limpeza impecável. O escritório está sempre organizado e higienizado. Recomendo.",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
    name: "Patrícia Alves",
    role: "Admin Logística",
  },
  {
    text: "A equipe de vigilância é extremamente técnica. Passam uma sensação de autoridade e respeito.",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    name: "João Pedro",
    role: "Gerente de Segurança",
  },
  {
    text: "Transparência total nos custos e na gestão dos funcionários. Uma empresa séria e ética.",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
    name: "Carlos Ferreira",
    role: "Proprietário",
  },
  {
    text: "O atendimento da recepção terceirizada elevou o nível da nossa empresa. Muito profissionais.",
    image: "https://randomuser.me/api/portraits/women/33.jpg",
    name: "Beatriz Santos",
    role: "RH Corporativo",
  },
  {
    text: "Excelente custo-benefício. Conseguimos reduzir custos fixos mantendo a qualidade do serviço.",
    image: "https://randomuser.me/api/portraits/men/11.jpg",
    name: "Ricardo Mendes",
    role: "Diretor Financeiro",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="bg-neutral-950 py-24 relative overflow-hidden border-t border-neutral-900">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[640px] mx-auto text-center mb-16"
        >
          <div className="inline-block py-1 px-4 rounded-full border border-gold-500/20 bg-gold-500/10 text-gold-500 text-sm font-medium mb-6">
            Confiança de Mercado
          </div>

          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-6">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-neutral-400 leading-relaxed">
            A satisfação de quem confia na Federal Service para proteger e cuidar do seu patrimônio.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] max-h-[600px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={40} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={50} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={45} />
        </div>
      </div>
    </section>
  );
};