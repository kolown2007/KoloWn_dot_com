import { supabase } from "$lib/supabaseClient";
 
export async function load() {
  const { data, error } = await supabase.from("homepage").select("*").order("order", { ascending: true });
  
  if (error) {
    console.error('Error fetching homepage projects:', error);
    return {
      files: [],
      loadError: true
    };
  }
  
  const transformedData = data?.map(item => ({
    title: item.title,
    featuredImage: item.img,
    url: item.link,
    status: item.status
  })) || [];

  return {
    files: transformedData,
    loadError: false
  };
}