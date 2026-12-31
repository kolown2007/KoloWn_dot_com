import { supabase } from "$lib/supabaseClient";
 

export async function load() {
  const { data, error } = await supabase.from("exhibitions").select("*").order("year", { ascending: false });

  if (error) {
    console.error('Error fetching exhibitions:', error);
  }

  return {
   
      exhibitions: data ?? [],
      loadError: Boolean(error),
   
   
    
  };
}