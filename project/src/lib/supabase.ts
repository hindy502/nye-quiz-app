import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface RsvpGuest {
  id: string;
  name: string;
  energy_loadout: string;
  nye_archetype: string;
  brunch_alignment: string;
  prophecy_2026: string;
  created_at: string;
}

export interface QuizAnswers {
  energy_loadout: string;
  nye_archetype: string;
  brunch_alignment: string;
  prophecy_2026: string;
}

export async function submitRsvp(name: string, answers: QuizAnswers) {
  const { data, error } = await supabase
    .from('rsvp_guests')
    .insert([
      {
        name,
        ...answers,
      },
    ])
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function getGuestList() {
  const { data, error } = await supabase
    .from('rsvp_guests')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) throw error;
  return data;
}

export function subscribeToGuestList(callback: (guests: RsvpGuest[]) => void) {
  const channel = supabase
    .channel('rsvp_guests_changes')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'rsvp_guests',
      },
      () => {
        getGuestList().then(callback);
      }
    )
    .subscribe();

  getGuestList().then(callback);

  return () => {
    supabase.removeChannel(channel);
  };
}

export async function deleteGuest(id: string) {
  const { error } = await supabase
    .from('rsvp_guests')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

export async function deleteAllGuests() {
  const { error } = await supabase
    .from('rsvp_guests')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000');

  if (error) throw error;
}