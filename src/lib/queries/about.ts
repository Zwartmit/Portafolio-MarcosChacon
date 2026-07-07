import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const aboutContentQueryOptions = queryOptions({
  queryKey: ["about_content", "public"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("about_content")
      .select("*")
      .limit(1)
      .maybeSingle();
    
    if (error) throw error;
    return data;
  },
  staleTime: 60_000,
});

export const aboutCredentialsQueryOptions = queryOptions({
  queryKey: ["about_credentials", "public"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("about_credentials")
      .select("*")
      .order("position", { ascending: true });
    
    if (error) throw error;
    return data;
  },
  staleTime: 60_000,
});

export const aboutTimelineQueryOptions = queryOptions({
  queryKey: ["about_timeline", "public"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("about_timeline")
      .select("*")
      .order("position", { ascending: true });
    
    if (error) throw error;
    return data;
  },
  staleTime: 60_000,
});
