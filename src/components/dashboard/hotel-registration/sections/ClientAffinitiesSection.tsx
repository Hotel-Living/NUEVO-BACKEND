import React, { useState, useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { useThemesWithTranslations } from '@/hooks/useThemesWithTranslations';
import { AddCustomOptionModal } from '@/components/common/AddCustomOptionModal';
import { HotelRegistrationFormData } from '../NewHotelRegistrationForm';

interface ClientAffinitiesSectionProps {
  form: UseFormReturn<HotelRegistrationFormData>;
}

export const ClientAffinitiesSection = ({ form }: ClientAffinitiesSectionProps) => {
  const { t } = useTranslation('dashboard/hotel-registration');
  const [searchTerm, setSearchTerm] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const selectedAffinities = form.watch('clientAffinities') || [];
  
  const { data: themes = [], isLoading } = useThemesWithTranslations();

  // Define neutral affinities that should be preselected by default
  // These are mapped based on the translations mentioned in the requirement
  const { language } = useTranslation();
  
  const neutralAffinityNames = {
    'es': [
      'Ajedrez', 'Antigüedades y Coleccionables', 'Arquitectura', 'Arte digital',
      'Astronomía', 'Biología', 'Finanzas personales', 'Filosofía', 'Historia del arte',
      'Iconos musicales', 'Idiomas', 'Innovación', 'Inteligencia artificial',
      'Matemáticas', 'Mindfulness', 'Nutrición', 'Oratoria', 'Psicología',
      'Relaciones personales', 'Series de Netflix y Televisión', 'Trabajo remoto'
    ],
    'en': [
      'Board Games & Strategy', 'Antiques & Collectibles', 'Architecture & Design', 'Illustration & Comics',
      'Astronomy', 'Biology', 'Finance & Investment', 'Philosophy', 'Art History & Movements',
      'Musical Icons', 'Language Exchange', 'Business Innovation', 'Artificial Intelligence',
      'Mathematics', 'Meditation & Mindfulness', 'Nutrition & Wellness', 'Public Speaking', 'Psychology & Human Behavior',
      'Friendship & Socializing', 'Media & Digital Culture', 'Digital Nomadism'
    ],
    'pt': [
      'Xadrez', 'Antiguidades e Colecionáveis', 'Arquitetura', 'Arte digital',
      'Astronomia', 'Biologia', 'Finanças pessoais', 'Filosofia', 'História da arte',
      'Ícones musicais', 'Idiomas', 'Inovação', 'Inteligência artificial',
      'Matemática', 'Mindfulness', 'Nutrição', 'Oratória', 'Psicologia',
      'Relacionamentos pessoais', 'Séries Netflix e Televisão', 'Trabalho remoto'
    ],
    'ro': [
      'Șah', 'Antichități și Colecții', 'Arhitectură', 'Artă digitală',
      'Astronomie', 'Biologie', 'Finanțe personale', 'Filozofie', 'Istoria artei',
      'Icoane muzicale', 'Limbi străine', 'Inovație', 'Inteligență artificială',
      'Matematică', 'Mindfulness', 'Nutriție', 'Oratorie', 'Psihologie',
      'Relații personale', 'Seriale Netflix și Televiziune', 'Muncă la distanță'
    ]
  };

  const currentLanguageAffinities = neutralAffinityNames[language as keyof typeof neutralAffinityNames] || neutralAffinityNames['en'];

  // Preselect neutral affinities on component initialization
  useEffect(() => {
    if (!isLoading && themes.length > 0 && !isInitialized && selectedAffinities.length === 0) {
      const neutralThemeIds = themes
        .filter(theme => currentLanguageAffinities.includes(theme.name))
        .map(theme => theme.id);
      
      if (neutralThemeIds.length > 0) {
        form.setValue('clientAffinities', neutralThemeIds);
      }
      setIsInitialized(true);
    }
  }, [themes, isLoading, form, selectedAffinities.length, isInitialized, currentLanguageAffinities]);

  const filteredThemes = themes.filter(theme =>
    theme.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAffinityChange = (themeId: string, checked: boolean) => {
    const newAffinities = checked 
      ? [...selectedAffinities, themeId]
      : selectedAffinities.filter(a => a !== themeId);
    
    form.setValue('clientAffinities', newAffinities);
    
    // Trigger validation
    form.trigger('clientAffinities');
  };

  // Validation for minimum 3 affinities
  const validateAffinities = (value: string[]) => {
    if (!value || value.length < 3) {
      return t('clientAffinities.validationMessage');
    }
    return true;
  };

  const handleAddCustomAffinity = (affinityName: string) => {
    // In a real implementation, this would create a new theme/affinity in the database
    // For now, we'll add it to the form as a selected option
    // Note: This requires backend implementation to properly store custom affinities
    const customAffinityId = `custom-${Date.now()}`;
    form.setValue('clientAffinities', [...selectedAffinities, customAffinityId]);
  };

  return (
    <AccordionItem value="client-affinities" className="bg-white/5 border-white/20 rounded-lg">
      <AccordionTrigger className="px-6 py-4 text-white hover:no-underline">
        <div className="flex items-center space-x-3">
          <span className="bg-fuchsia-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold">10</span>
          <span className="text-[18px] font-semibold">{t('clientAffinities.title')}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-6 pb-6">
        <FormField
          control={form.control}
          name="clientAffinities"
          rules={{ validate: validateAffinities }}
          render={() => (
            <FormItem>
              <FormLabel className="text-white">{t('clientAffinities.selectAffinities')}</FormLabel>
              
              {/* Informative text */}
              <div className="mt-2 p-3 bg-white/10 rounded-lg border border-white/20">
                <p className="text-white/80 text-sm">
                  {t('clientAffinities.informativeText')}
                </p>
              </div>
              
              <div className="mt-4 space-y-4">
                <Input
                  placeholder={t('clientAffinities.searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-white/10 border-white/30 text-white placeholder:text-white/50"
                />

                <FormControl>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-h-80 overflow-y-auto">
                    {isLoading ? (
                      <div className="text-white/50">{t('clientAffinities.loading')}</div>
                    ) : (
                      filteredThemes.map((theme) => (
                        <div key={theme.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={theme.id}
                            checked={selectedAffinities.includes(theme.id)}
                            onCheckedChange={(checked) => handleAffinityChange(theme.id, checked as boolean)}
                            className="border-white/30"
                          />
                          <label
                            htmlFor={theme.id}
                            className="text-white text-sm cursor-pointer"
                          >
                            {theme.name}
                          </label>
                        </div>
                      ))
                    )}
                  </div>
                </FormControl>
                
                <FormMessage className="text-red-400" />
                
                {/* Add Custom Option Button */}
                <div className="mt-6 flex justify-center">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAddModal(true)}
                    className="border-white/30 text-white hover:bg-white/10"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Affinity
                  </Button>
                </div>
              </div>
            </FormItem>
          )}
        />
        
        {/* Add Custom Option Modal */}
        <AddCustomOptionModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddCustomAffinity}
          category="affinities"
          title="Client Affinity"
        />
      </AccordionContent>
    </AccordionItem>
  );
};