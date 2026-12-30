import React, { useState } from 'react';
import Section from '../common/Section';
import { SectionHeader } from '../common/Typography';
import { Card } from '../common/Card';
import { portfolioData } from '../../data/portfolioData';
import { Cpu, CheckCircle2 } from 'lucide-react';

const Skills = () => {
  const { categories } = portfolioData.skills;
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState(categories[0].items[0]);

  const getAllSkills = () => categories.flatMap((cat) => cat.items);

  const getFilteredSkills = () => {
    if (activeCategory === 'all') return getAllSkills();
    const category = categories.find((cat) => cat.id === activeCategory);
    return category ? category.items : [];
  };

  const getSkillCategoryTitle = (skillName) => {
    const category = categories.find((cat) => cat.items.some((item) => item.name === skillName));
    return category ? category.title : 'Tecnología';
  };

  return (
    <Section id="skills">
      {/* Encabezado */}
      <SectionHeader
        num="02"
        title="Habilidades"
        subtitle="STACK TECNOLÓGICO & HERRAMIENTAS"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-stretch">

        {/* Lado Izquierdo: Matriz de Tecnologías */}
        <div className="lg:col-span-7 flex flex-col space-y-6">

          {/* Controles de Categoría (Pestañas) */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-slate-950/65 border border-slate-900 rounded-lg w-fit">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`font-mono text-xs uppercase tracking-wider px-4 py-2 rounded-md transition-all duration-300 cursor-pointer ${activeCategory === 'all' ? 'bg-cyber-violet/25 text-slate-100 border border-cyber-violet/40 shadow-sm' : 'text-slate-400 hover:text-slate-200 border border-transparent'}`}
            >
              Todos
            </button>
            {categories.map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`font-mono text-xs uppercase tracking-wider px-4 py-2 rounded-md transition-all duration-300 cursor-pointer ${activeCategory === cat.id ? 'bg-cyber-violet/25 text-slate-100 border border-cyber-violet/40 shadow-sm' : 'text-slate-400 hover:text-slate-200 border border-transparent'}`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Grilla de habilidades filtradas */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {getFilteredSkills().map((skill) => {
              const isSelected = selectedSkill.name === skill.name;

              return (
                <button
                  type="button"
                  key={skill.name}
                  onClick={() => setSelectedSkill(skill)}
                  className={`bg-slate-950/45 border rounded-xl p-4 cursor-pointer transition-all duration-300 select-none flex flex-col justify-center items-center text-center relative overflow-hidden group min-h-[82px] ${isSelected ? 'border-cyber-emerald bg-slate-950/90 shadow-[0_0_20px_rgba(16,185,129,0.15)] scale-[1.02]' : 'border-slate-900/60 hover:border-slate-800/80 hover:bg-slate-950/60 hover:scale-[1.01]'}`}
                >
                  {isSelected && (
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-cyber-emerald" />
                  )}

                  <span className={`font-sans font-bold text-sm sm:text-base transition-colors duration-300 ${isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                    {skill.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lado Derecho: Detalle de Tecnología Seleccionada */}
        <div className="lg:col-span-5 flex">
          <Card className="w-full border-slate-800/50 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-cyber-violet/5 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              {/* Encabezado del panel */}
              <div className="flex items-center justify-between border-b border-slate-900 pb-4">
                <div className="flex items-center gap-2">
                  <Cpu size={16} className="text-cyber-violet" />
                  <span className="font-mono text-xs text-slate-400 uppercase tracking-widest font-semibold">
                    DETALLE DE TECNOLOGÍA
                  </span>
                </div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border bg-cyber-emerald/10 border-cyber-emerald/30 text-cyber-emerald">
                  EN USO
                </span>
              </div>

              {/* Nombre de la Tecnología */}
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-slate-500 uppercase tracking-wider block">
                  Tecnología Seleccionada
                </span>
                <h3 className="font-sans font-black text-3xl text-white tracking-tight flex items-center gap-2">
                  {selectedSkill.name}
                </h3>
              </div>

              {/* Especificaciones */}
              <div className="space-y-4">
                <div className="bg-bg-dark/70 border border-slate-900 rounded-lg p-4 font-mono text-xs text-slate-300 space-y-2.5">
                  <p className="flex justify-between border-b border-slate-900 pb-1.5 text-[10px]">
                    <span className="text-slate-500">ATRIBUTO</span>
                    <span className="text-slate-500">VALOR</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Categoría:</span>
                    <span className="text-cyber-violet font-semibold">
                      {getSkillCategoryTitle(selectedSkill.name)}
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span>Estado en Proyectos:</span>
                    <span className="text-cyber-emerald font-semibold flex items-center gap-1">
                      Integrado Activo
                    </span>
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                    // Aplicación en Proyectos:
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    <div className="flex items-center gap-2.5 text-slate-300 font-sans text-sm font-light">
                      <CheckCircle2 size={14} className="text-cyber-emerald shrink-0" />
                      Estructuración y buenas prácticas.
                    </div>
                    <div className="flex items-center gap-2.5 text-slate-300 font-sans text-sm font-light">
                      <CheckCircle2 size={14} className="text-cyber-emerald shrink-0" />
                      Integración en proyectos funcionales.
                    </div>
                    <div className="flex items-center gap-2.5 text-slate-300 font-sans text-sm font-light">
                      <CheckCircle2 size={14} className="text-cyber-emerald shrink-0" />
                      Optimización y legibilidad de código.
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </Card>
        </div>

      </div>
    </Section>
  );
};

export default Skills;
