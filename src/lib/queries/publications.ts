import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const publicationsQueryOptions = queryOptions({
  queryKey: ["publications", "public"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("publications")
      .select("*")
      .order("year", { ascending: false })
      .order("position", { ascending: true });
    
    if (error) throw error;
    return data;
  },
  staleTime: 60_000,
});

export const featuredPublicationsQueryOptions = queryOptions({
  queryKey: ["publications", "featured", "public"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("publications")
      .select("*")
      .eq("is_featured", true)
      .order("year", { ascending: false })
      .order("position", { ascending: true })
      .limit(3);
    
    if (error) throw error;
    return data;
  },
  staleTime: 60_000,
});
