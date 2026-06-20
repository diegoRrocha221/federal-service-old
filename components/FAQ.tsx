import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQItem } from '../types';

const faqs: FAQItem[] = [
  {
    question: "Quais são as vantagens de terceirizar a portaria?",
    answer: "A terceirização reduz significativamente custos trabalhistas, encargos e responsabilidades com gestão de pessoal. Além disso, garantimos cobertura total em caso de faltas ou férias, treinamento constante e supervisão profissional."
  },
  {
    question: "Vocês atendem quais cidades?",
    answer: "Nossa base operacional está em São José dos Campos (SP), atendendo toda a região do Vale do Paraíba e Grande São Paulo, garantindo supervisão presencial e rápida resposta."
  },
  {
    question: "Como funciona a seleção dos profissionais?",
    answer: "Realizamos uma triagem rigorosa que inclui verificação de antecedentes criminais (investigação social), testes psicológicos e comprovação de experiência técnica. Após a contratação, todos passam por treinamento específico para o posto de trabalho."
  },
  {
    question: "A Federal Service oferece equipamentos de segurança?",
    answer: "Sim. Nossos serviços podem incluir a locação e manutenção de equipamentos de segurança eletrônica, rádios comunicadores e uniformes completos, conforme a necessidade do projeto."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-neutral-900 border-t border-neutral-800">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-12 text-center">
          Dúvidas Frequentes
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-neutral-800 rounded-sm overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left bg-neutral-900 hover:bg-neutral-800 flex justify-between items-center transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-neutral-200">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-gold-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-neutral-500" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-neutral-950 text-neutral-400 border-t border-neutral-800 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};