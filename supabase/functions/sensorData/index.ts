import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

serve(async (req) => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  );

  try {
    const { distance, tailor_id } = await req.json();

    // Validate input
    if (distance === undefined || distance === null) {
      return new Response(
        JSON.stringify({ success: false, error: "distance is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Determine status based on distance
    let status = distance < 15 ? 'danger' : distance < 25 ? 'warning' : 'safe';

    // Insert to sensor_data table
    const { data, error } = await supabase
      .from('sensor_data')
      .insert({ 
        distance: Number(distance), 
        status, 
        tailor_id: tailor_id || null 
      })
      .select()
      .single();

    if (error) {
      console.error("Database error:", error);
      return new Response(
        JSON.stringify({ success: false, error: error.message }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, data }),
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    console.error("Function error:", errorMessage);
    return new Response(
      JSON.stringify({ success: false, error: errorMessage }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
});
