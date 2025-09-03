import React, { useState, useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { AddCustomOptionModal } from '@/components/common/AddCustomOptionModal';
import { HotelRegistrationFormData } from '../NewHotelRegistrationForm';

interface ActivitiesSectionProps {
  form: UseFormReturn<HotelRegistrationFormData>;
}

const fetchActivities = async () => {
  const { data, error } = await supabase
    .from('activities')
    .select('*')
    .order('name');
  
  if (error) throw error;
  return data || [];
};

export const ActivitiesSection = ({ form }: ActivitiesSectionProps) => {
  const { t } = useTranslation('dashboard/hotel-registration');
  const [searchTerm, setSearchTerm] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const selectedActivities = form.watch('activities') || [];
  
  const { data: activities = [], isLoading } = useQuery({
    queryKey: ['activities'],
    queryFn: fetchActivities,
  });

  // Define default activities that should be preselected
  const defaultActivityNames = [
    'Conversa Alemán',
    'Conversa Español',
    'Conversa Francés',
    'Conversa Inglés',
    'Conversa Ruso',
    'Juegos de Cartas',
    'Juegos de Mesa',
    'Picnic Social',
    'Trivia Quiz',
    'Meditación'
  ];

  // Preselect default activities on component initialization
  useEffect(() => {
    if (!isLoading && activities.length > 0 && !isInitialized && selectedActivities.length === 0) {
      const defaultActivityIds = activities
        .filter(activity => defaultActivityNames.includes(activity.name))
        .map(activity => activity.id);
      
      if (defaultActivityIds.length > 0) {
        form.setValue('activities', defaultActivityIds);
      }
      setIsInitialized(true);
    }
  }, [activities, isLoading, form, selectedActivities.length, isInitialized]);

  const filteredActivities = activities.filter(activity =>
    activity.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleActivityChange = (activityId: string, checked: boolean) => {
    const newActivities = checked 
      ? [...selectedActivities, activityId]
      : selectedActivities.filter(a => a !== activityId);
    
    form.setValue('activities', newActivities);
    
    // Trigger validation
    form.trigger('activities');
  };

  // Validation for minimum 4 activities
  const validateActivities = (value: string[]) => {
    if (!value || value.length < 4) {
      return t('activities.validationMessage');
    }
    return true;
  };

  const handleAddCustomActivity = (activityName: string) => {
    // In a real implementation, this would create a new activity in the database
    // For now, we'll add it to the form as a selected option
    // Note: This requires backend implementation to properly store custom activities
    const customActivityId = `custom-${Date.now()}`;
    form.setValue('activities', [...selectedActivities, customActivityId]);
  };

  return (
    <AccordionItem value="activities" className="bg-white/5 border-white/20 rounded-lg">
      <AccordionTrigger className="px-6 py-4 text-white hover:no-underline">
        <div className="flex items-center space-x-3">
          <span className="bg-fuchsia-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold">11</span>
          <span className="text-[18px] font-semibold">{t('activities.title')}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-6 pb-6">
        <FormField
          control={form.control}
          name="activities"
          rules={{ validate: validateActivities }}
          render={() => (
            <FormItem>
              <FormLabel className="text-white">{t('activities.selectActivities')}</FormLabel>
              
              {/* Informative text */}
              <div className="mt-2 p-3 bg-white/10 rounded-lg border border-white/20">
                <p className="text-white/80 text-sm">
                  {t('activities.informativeText')}
                </p>
              </div>
              
              <div className="mt-4 space-y-4">
                <Input
                  placeholder={t('activities.searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-white/10 border-white/30 text-white placeholder:text-white/50"
                />

                <FormControl>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-h-80 overflow-y-auto">
                    {isLoading ? (
                      <div className="text-white/50">{t('activities.loading')}</div>
                    ) : (
                      filteredActivities.map((activity) => (
                        <div key={activity.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={activity.id}
                            checked={selectedActivities.includes(activity.id)}
                            onCheckedChange={(checked) => handleActivityChange(activity.id, checked as boolean)}
                            className="border-white/30"
                          />
                          <label
                            htmlFor={activity.id}
                            className="text-white text-sm cursor-pointer"
                          >
                            {activity.name}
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
                    Add New Activity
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
          onAdd={handleAddCustomActivity}
          category="activities"
          title="Activity"
        />
      </AccordionContent>
    </AccordionItem>
  );
};