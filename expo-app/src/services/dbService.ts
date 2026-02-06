import { supabase } from './supabase';

export const upsertProfile = async (user: any) => {
  if (!user) return;
  const { uid, email } = user;
  const { data, error } = await supabase.from('profiles').upsert({ id: uid, email }).single();
  if (error) {
    console.error('Supabase upsert error', error);
  }
  return data;
};
