import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const servicesQueryOptions = queryOptions({
  queryKey: ["services", "public"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("services")
      .select("id, title, description, icon, audience, position")
      .eq("is_active", true)
      .order("position", { ascending: true });
    
    if (error) throw error;
    return data;
  },
  staleTime: 60_000,
});

export const congressesQueryOptions = queryOptions({
  queryKey: ["congresses", "public"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("congresses")
      .select("id, type, title, place, position")
      .eq("is_active", true)
      .order("position", { ascending: true });
    
    if (error) throw error;
    return data;
  },
  staleTime: 60_000,
});
