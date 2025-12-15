import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageBase64 } = await req.json();
    
    if (!imageBase64) {
      throw new Error('No image data provided');
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-pro",
        messages: [
          {
            role: "system",
            content: `You are an expert body measurement analyzer for tailoring purposes. Analyze the provided full-body photo and estimate body measurements in centimeters. 

IMPORTANT: Provide realistic estimates based on the photo. If the image quality is poor or the person's body is not fully visible, indicate which measurements might be less accurate.

Return ONLY a valid JSON object with the following structure (no markdown, no explanation):
{
  "tinggi_badan": <number in cm>,
  "berat_badan_estimasi": <number in kg>,
  "lingkar_dada": <number in cm>,
  "lingkar_pinggang": <number in cm>,
  "lingkar_pinggul": <number in cm>,
  "lebar_bahu": <number in cm>,
  "panjang_lengan": <number in cm>,
  "panjang_kaki": <number in cm>,
  "lingkar_leher": <number in cm>,
  "lingkar_lengan_atas": <number in cm>,
  "lingkar_pergelangan_tangan": <number in cm>,
  "lingkar_paha": <number in cm>,
  "lingkar_betis": <number in cm>,
  "panjang_punggung": <number in cm>,
  "confidence": "<low/medium/high>",
  "notes": "<any relevant notes about the measurement accuracy>"
}`
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Please analyze this full-body photo and provide estimated body measurements for tailoring purposes. Give me measurements in centimeters."
              },
              {
                type: "image_url",
                image_url: {
                  url: imageBase64
                }
              }
            ]
          }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required. Please add credits to your workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error("No response from AI");
    }

    // Try to parse the JSON response
    let measurements;
    try {
      // Remove any markdown code blocks if present
      const cleanContent = content.replace(/```json\n?|\n?```/g, '').trim();
      measurements = JSON.parse(cleanContent);
    } catch (parseError) {
      console.error("Failed to parse AI response:", content);
      throw new Error("Failed to parse measurements from AI response");
    }

    return new Response(JSON.stringify({ measurements }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Error in analyze-body-measurements:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
