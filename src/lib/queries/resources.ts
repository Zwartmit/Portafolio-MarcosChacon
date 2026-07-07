import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const resourcesQueryOptions = queryOptions({
  queryKey: ["resources", "public"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .order("position", { ascending: true });
    
    if (error) throw error;
    return data;
  },
  staleTime: 60_000,
});
