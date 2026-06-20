import React from 'react';
import { Shield, Sparkles, Building2, UserCheck, FileText, Coffee } from 'lucide-react';
import { GlowingEffect } from './ui/glowing-effect';

const services = [
  {
    icon: <UserCheck className="h-6 w-6 text-neutral-950" />,
    title: "Portaria e Recepção",
    description: "Controle de acesso rigoroso, profissionais treinados para atendimento ao público e segurança preventiva."
  },
  {
    icon: <Sparkles className="h-6 w-6 text-neutral-950" />,
    title: "Limpeza e Conservação",
    description: "Higienização profissional de ambientes corporativos e industriais com produtos de alta performance."
  },
  {
    icon: <Building2 className="h-6 w-6 text-neutral-950" />,
    title: "Manutenção Predial",
    description: "Zeladoria preventiva e corretiva para garantir o funcionamento pleno das instalações elétricas e hidráulicas."
  },
  {
    icon: <Shield className="h-6 w-6 text-neutral-950" />,
    title: "Vigilância e VIP",
    description: "Segurança armada, desarmada e proteção pessoal (Vip Protection) com estratégias de inteligência."
  },
  {
    icon: <FileText className="h-6 w-6 text-neutral-950" />,
    title: "Apoio Administrativo",
    description: "Suporte operacional para backoffice, recepção bilíngue e gestão de correspondências."
  },
  {
    icon: <Coffee className="h-6 w-6 text-neutral-950" />,
    title: "Copa e Zeladoria",
    description: "Serviços de copa e atendimento executivo com discrição e requinte para reuniões e eventos."
  }
];

export const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-neutral-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <img 
            src="https://painel.lipplead.com/wp-content/uploads/2025/11/logo_converted-8.webp" 
            alt="Federal Service" 
            className="h-16 md:h-20 mx-auto mb-8 object-contain"
          />
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-4">
            Uma gama de serviços para você não se preocupar com nada
          </h2>
          <p className="text-lg text-neutral-400">
            Terceirização estratégica para que você foque no core business da sua empresa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="relative h-full min-h-[16rem] list-none rounded-none border border-neutral-800 p-1 bg-neutral-900/50">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={1}
                variant="white"
              />
              <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden bg-neutral-900 p-8 hover:bg-neutral-850 transition-colors">
                <div className="relative flex flex-1 flex-col justify-start gap-4">
                  <div className="w-fit rounded-sm bg-gold-500 p-3 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                    {service.icon}
                  </div>
                  <div className="space-y-3 mt-4">
                    <h3 className="pt-0.5 text-xl font-bold font-serif text-white tracking-wide">
                      {service.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};