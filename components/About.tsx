import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  const values = [
    "Ética é inegociável em todas as relações.",
    "Solucionar problemas exige paixão e técnica.",
    "Adaptar-se é a chave para avançar.",
    "Valor deve ser compartilhado com cliente e equipe."
  ];

  return (
    <section id="sobre" className="py-24 bg-neutral-900 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2 order-2 lg:order-1 relative">
            <div className="relative rounded-sm overflow-hidden border border-neutral-800 shadow-2xl">
              <img 
                src="https://painel.lipplead.com/wp-content/uploads/2025/11/imagem202_converted-11.webp" 
                alt="Equipe Federal Service" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gold-500/10 mix-blend-overlay"></div>
            </div>
            {/* Badge */}
            <div className="absolute -bottom-6 -right-6 bg-neutral-950 border border-gold-500 p-6 shadow-xl max-w-[200px]">
               <p className="text-gold-500 font-bold text-lg mb-1">Qualidade</p>
               <p className="text-neutral-400 text-sm">Certificada e processos auditados.</p>
            </div>
          </div>

          <div className="lg:w-1/2 order-1 lg:order-2">
            <h5 className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-3">Quem Somos</h5>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-6 leading-tight">
              Nosso Propósito: <br/>Gerar Soluções Integradas
            </h2>
            
            <div className="space-y-6 text-neutral-300 leading-relaxed font-light">
              <p>
                A Federal Service não é apenas uma prestadora de serviços; somos parceiros estratégicos do seu negócio. Integramos pessoas, tecnologia e processos rigorosos para entregar resultados mensuráveis.
              </p>
              <p>
                Nossa abordagem personalizada analisa a fundo as vulnerabilidades e necessidades da sua empresa ou condomínio, desenhando um plano de ação que mitiga riscos e otimiza recursos.
              </p>
            </div>
            
            <div className="mt-8 space-y-4">
              {values.map((value, idx) => (
                <div key={idx} className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-gold-500 mr-3 shrink-0" />
                  <p className="text-neutral-200">{value}</p>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};