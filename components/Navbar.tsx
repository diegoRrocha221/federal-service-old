import React from "react";
import { FloatingNav } from "./ui/floating-navbar";
import { Home, Shield, Users, Mail } from "lucide-react";

export const Navbar: React.FC = () => {
  const navItems = [
    {
      name: "Início",
      link: "#inicio",
      icon: <Home className="h-4 w-4 text-neutral-400" />,
    },
    {
      name: "Serviços",
      link: "#servicos",
      icon: <Shield className="h-4 w-4 text-neutral-400" />,
    },
    {
      name: "Diferenciais",
      link: "#vantagens",
      icon: <Users className="h-4 w-4 text-neutral-400" />,
    },
    {
      name: "Contato",
      link: "#contato",
      icon: <Mail className="h-4 w-4 text-neutral-400" />,
    },
  ];

  return (
    <div className="relative w-full">
      <FloatingNav navItems={navItems} />
    </div>
  );
};