import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const siteConfigQueryOptions = queryOptions({
  queryKey: ["site_config"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("site_config")
      .select("*")
      .single();
    
    // Si no hay configuración aún o hay error, devolvemos los valores por defecto
    if (error || !data) {
      return {
        whatsapp: "573172802252",
        whatsapp_display: "+57 317 280 2252",
        email: "contacto@elprofemarcos.com",
        email_alt: "elprofemarcos@gmail.com",
      };
    }
    
    return data;
  },
  staleTime: 1000 * 60 * 60, // 1 hora de caché
});
