import React, { useState, useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { FormField, FormItem, FormControl, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTranslation } from '@/hooks/useTranslation';
import { Star } from 'lucide-react';
import { HotelRegistrationFormData } from '../NewHotelRegistrationForm';

interface HotelClassificationSectionProps {
  form: UseFormReturn<HotelRegistrationFormData>;
}

export const HotelClassificationSection = ({ form }: HotelClassificationSectionProps) => {
  const { t } = useTranslation('dashboard/hotel-registration');
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  // Auto-open select when accordion content becomes visible
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSelectOpen(true);
    }, 150); // Small delay to ensure accordion animation completes
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <AccordionItem value="classification" className="bg-white/5 border-white/20 rounded-lg">
      <AccordionTrigger 
        className="px-6 py-4 text-white hover:no-underline"
      >
        <div className="flex items-center space-x-3">
          <span className="bg-fuchsia-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold">2</span>
          <span className="text-[18px] font-semibold">{t('classification.title')}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-6 pb-6">
        <FormField
          control={form.control}
          name="classification"
          render={({ field }) => (
            <FormItem>
               <Select onValueChange={field.onChange} defaultValue={field.value} open={isSelectOpen} onOpenChange={setIsSelectOpen}>
                 <FormControl>
                   <SelectTrigger className="bg-white/10 border-white/30 text-white">
                     <SelectValue />
                   </SelectTrigger>
                 </FormControl>
                 <SelectContent className="bg-[#68178D] border-white/20">
                   <SelectItem value="3">
                     <div className="flex items-center space-x-2">
                       <div className="flex">
                         {[...Array(3)].map((_, i) => (
                           <Star key={i} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
                         ))}
                       </div>
                       <span>3 stars</span>
                     </div>
                   </SelectItem>
                   <SelectItem value="4">
                     <div className="flex items-center space-x-2">
                       <div className="flex">
                         {[...Array(4)].map((_, i) => (
                           <Star key={i} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
                         ))}
                       </div>
                       <span>4 stars</span>
                     </div>
                   </SelectItem>
                   <SelectItem value="5">
                     <div className="flex items-center space-x-2">
                       <div className="flex">
                         {[...Array(5)].map((_, i) => (
                           <Star key={i} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
                         ))}
                       </div>
                       <span>5 stars</span>
                     </div>
                   </SelectItem>
                 </SelectContent>
               </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </AccordionContent>
    </AccordionItem>
  );
};