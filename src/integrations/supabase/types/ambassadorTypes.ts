import { Database } from '../types';

export type Ambassador = Database['public']['Tables']['ambassadors']['Row'];
export type AmbassadorInsert = Database['public']['Tables']['ambassadors']['Insert'];
export type AmbassadorUpdate = Database['public']['Tables']['ambassadors']['Update'];