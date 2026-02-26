import { useLanguage } from '@/contexts/LanguageContext';
import { Building, Calendar, CheckCircle, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Experience {
  company: string;
  position: string;
  period: string;
  location?: string;
  responsibilities?: string[];
}

export const ExperienceSection = () => {
  const { data } = useLanguage();
  const experiences = data.experience.items;
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);

  return (
    <section id="experience" className="py-20 px-4 lg:px-8">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 title-glow">
            {data.experience.title}
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            {data.experience.description}
          </p>
          <div className="relative">
            {/* Linha central */}
            <div className="absolute left-1/2 top-0 h-full w-1 bg-border -translate-x-1/2 z-0" />
            <div className="space-y-12 relative z-10">
              {experiences.map((exp, idx) => {
              const cardContent = (
                <div
                  className="bg-gradient-card border-2 rounded-lg p-6 shadow-md inline-block transition-transform duration-200 cursor-pointer hover:scale-105"
                  onClick={() => setSelectedExperience(exp)}
                >
                  <h3 className="font-bold text-lg">{exp.position}</h3>
                  <p className="text-primary font-semibold">
                    {exp.company}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.period}</span>
                  </div>
                  {exp.location && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  )}
                </div>
              );

              return (
                <motion.div
                  key={idx}
                  className="flex items-center w-full"
                  initial={{ opacity: 0, y: -40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.18 }}
                >
                  {idx % 2 === 0 ? (
                    <>
                      <div className="w-1/2 pr-8 text-right">
                        {cardContent}
                      </div>
                      {/* Ponto central */}
                      <div className="w-0 flex flex-col items-center">
                        <span className="block w-5 h-5 rounded-full bg-primary border-4 border-background z-10" />
                      </div>
                      <div className="w-1/2" />
                    </>
                  ) : (
                    <>
                      <div className="w-1/2" />
                      {/* Ponto central */}
                      <div className="w-0 flex flex-col items-center">
                        <span className="block w-5 h-5 rounded-full bg-primary border-4 border-background z-10" />
                      </div>
                      <div className="w-1/2 pl-8 text-left">
                        {cardContent}
                      </div>
                    </>
                  )}
                </motion.div>
              );
            })}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Detalhes */}
      <Dialog open={!!selectedExperience} onOpenChange={(open) => !open && setSelectedExperience(null)}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {selectedExperience?.position}
            </DialogTitle>
            <DialogDescription className="space-y-2">
              <div className="flex items-center gap-2 text-lg font-semibold text-primary">
                <Building className="w-5 h-5" />
                {selectedExperience?.company}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-4 h-4" />
                {selectedExperience?.period}
              </div>
              {selectedExperience?.location && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {selectedExperience.location}
                </div>
              )}
            </DialogDescription>
          </DialogHeader>
          
          {selectedExperience?.responsibilities && selectedExperience.responsibilities.length > 0 && (
            <div className="mt-6">
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                {data.experience.responsibilitiesTitle}
              </h4>
              <ul className="space-y-3">
                {selectedExperience.responsibilities.map((resp, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <span className="block w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-sm leading-relaxed">{resp}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};