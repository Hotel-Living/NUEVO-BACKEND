import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Database } from '@/integrations/supabase/types';

type Ambassador = Database['public']['Tables']['ambassadors']['Row'];
type AmbassadorInsert = Database['public']['Tables']['ambassadors']['Insert'];
type AmbassadorUpdate = Database['public']['Tables']['ambassadors']['Update'];

export function useAmbassadors() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const {
    data: ambassadors,
    isLoading,
    error
  } = useQuery({
    queryKey: ['ambassadors'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('ambassadors')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Ambassador[];
    }
  });

  const createAmbassador = useMutation({
    mutationFn: async (ambassadorData: AmbassadorInsert) => {
      const { data, error } = await supabase
        .from('ambassadors')
        .insert(ambassadorData)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ambassadors'] });
      toast({
        title: "Success",
        description: "Ambassador created successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `Failed to create ambassador: ${error.message}`,
        variant: "destructive",
      });
    }
  });

  const updateAmbassador = useMutation({
    mutationFn: async ({ id, ...updates }: AmbassadorUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('ambassadors')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ambassadors'] });
      toast({
        title: "Success",
        description: "Ambassador updated successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `Failed to update ambassador: ${error.message}`,
        variant: "destructive",
      });
    }
  });

  const deleteAmbassador = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('ambassadors')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ambassadors'] });
      toast({
        title: "Success",
        description: "Ambassador deleted successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `Failed to delete ambassador: ${error.message}`,
        variant: "destructive",
      });
    }
  });

  return {
    ambassadors: ambassadors || [],
    isLoading,
    error,
    createAmbassador: createAmbassador.mutate,
    updateAmbassador: updateAmbassador.mutate,
    deleteAmbassador: deleteAmbassador.mutate,
    isCreating: createAmbassador.isPending,
    isUpdating: updateAmbassador.isPending,
    isDeleting: deleteAmbassador.isPending
  };
}