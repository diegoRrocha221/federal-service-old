import React from 'react';
import { ContainerScroll, CardSticky } from "./blocks/cards-stack";

const ADVANTAGES = [
  {
    id: "adv-1",
    title: "Redução de Custos",
    description:
      "A terceirização elimina encargos trabalhistas, custos de recrutamento e gestão de faltas. Focamos na eficiência operacional para entregar mais qualidade com menor investimento global para sua empresa.",
  },
  {
    id: "adv-2",
    title: "Profissionais Capacitados",
    description:
      "Investimos continuamente em treinamento. Nossa equipe passa por rigorosos processos de seleção, investigação social e capacitação técnica e comportamental antes de assumir o posto.",
  },
  {
    id: "adv-3",
    title: "Gestão Rigorosa",
    description:
      "Utilizamos tecnologia de ponta para controle de rondas, acessos e frequência. Nossos supervisores realizam visitas constantes para garantir que os protocolos de segurança e limpeza sejam seguidos à risca.",
  },
  {
    id: "adv-4",
    title: "Agilidade e Excelência",
    description:
      "Em caso de ausências ou férias, a reposição é imediata, garantindo que sua operação nunca pare. Nosso compromisso é com a continuidade e a qualidade ininterrupta do serviço.",
  },
  {
    id: "adv-5",
    title: "Atuação Preventiva",
    description:
      "Não esperamos o problema acontecer. Nossa expertise em análise de riscos nos permite identificar vulnerabilidades e propor soluções antes que elas gerem prejuízos ao patrimônio.",
  },
];

export const Process: React.FC = () => {
  return (
    <section id="vantagens" className="bg-neutral-900 py-24 relative z-10 border-t border-neutral-800">
      <div className="container mx-auto px-6 text-white xl:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Sticky Header Section */}
          <div className="lg:sticky lg:top-32 lg:h-auto lg:self-start lg:py-12 flex flex-col justify-center mb-12 lg:mb-0">
            <h5 className="text-sm font-bold uppercase tracking-widest text-gold-500 mb-2">
              Por que escolher a Federal Service?
            </h5>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold tracking-tight text-white mb-6 leading-tight">
              Excelência que gera <span className="text-gold-500">resultados</span> e segurança.
            </h2>
            <p className="max-w-prose text-lg text-neutral-400 leading-relaxed">
              Mais do que mão de obra, entregamos inteligência em serviços. Entenda como nossa estrutura protege a sua.
            </p>
            
            <div className="mt-8 p-6 bg-neutral-950 rounded-sm border-l-2 border-gold-500 shadow-sm inline-block">
               <p className="text-neutral-200 font-medium italic font-serif">
                 "Gestão eficiente é transformar recursos em tranquilidade."
               </p>
            </div>
          </div>

          {/* Scrolling Cards Section */}
          <ContainerScroll className="min-h-[150vh] pb-24 space-y-8">
            {ADVANTAGES.map((phase, index) => (
              <CardSticky
                key={phase.id}
                index={index}
                incrementY={20}
                className="rounded-sm border border-neutral-700 bg-neutral-800 p-8 md:p-10 shadow-2xl shadow-black/50"
              >
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b border-neutral-700 pb-4">
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white font-serif">
                      {phase.title}
                    </h3>
                    <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-gold-500/10 text-gold-500 font-serif font-bold text-lg md:text-xl shrink-0 border border-gold-500/30">
                      {index + 1}
                    </div>
                  </div>

                  <p className="text-neutral-300 text-base md:text-lg leading-relaxed">
                    {phase.description}
                  </p>
                </div>
              </CardSticky>
            ))}
          </ContainerScroll>
          
        </div>
      </div>
    </section>
  );
};