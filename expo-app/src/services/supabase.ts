import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';

const url = Constants.manifest?.extra?.supabaseUrl as string;
const anonKey = Constants.manifest?.extra?.supabaseAnonKey as string;

export const supabase = createClient(url, anonKey);
