import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface SensorData {
  id: string;
  distance: number;
  status: "safe" | "warning" | "danger";
  created_at: string;
}

export const useSensorData = () => {
  const [distance, setDistance] = useState<number>(0);
  const [status, setStatus] = useState<"safe" | "warning" | "danger">("safe");
  const [history, setHistory] = useState<SensorData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch initial data
    const fetchLatestData = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from("sensor_data")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(20);

        if (fetchError) {
          console.error("Error fetching sensor data:", fetchError);
          setError(fetchError.message);
          setLoading(false);
          return;
        }

        if (data && data.length > 0) {
          const latest = data[0];
          setDistance(Number(latest.distance));
          const statusValue = String(latest.status).toLowerCase();
          setStatus(
            statusValue === "safe" || statusValue === "warning" || statusValue === "danger"
              ? (statusValue as "safe" | "warning" | "danger")
              : "safe"
          );
          setHistory(data.map((d) => ({
            id: d.id || "",
            distance: Number(d.distance),
            status: String(d.status).toLowerCase() as "safe" | "warning" | "danger",
            created_at: d.created_at || new Date().toISOString(),
          })));
        }
        setLoading(false);
      } catch (err) {
        console.error("Unexpected error fetching sensor data:", err);
        setError(err instanceof Error ? err.message : "Unknown error");
        setLoading(false);
      }
    };

    fetchLatestData();

    // Subscribe to realtime updates
    const channel = supabase
      .channel("sensor-realtime")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "sensor_data",
        },
        (payload) => {
          const newData = payload.new as any;
          const distance = Number(newData.distance);
          const statusValue = String(newData.status).toLowerCase();
          const newStatus = (
            statusValue === "safe" || statusValue === "warning" || statusValue === "danger"
              ? (statusValue as "safe" | "warning" | "danger")
              : "safe"
          );

          setDistance(distance);
          setStatus(newStatus);
          setHistory((prev) => [
            {
              id: newData.id || "",
              distance,
              status: newStatus,
              created_at: newData.created_at || new Date().toISOString(),
            },
            ...prev.slice(0, 19),
          ]);

          // Play audio alert for danger
          if (newStatus === "danger") {
            const audio = new Audio(
              "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleAIPT6Tl9diFGAY/oNz0u3ULAAtRpt707oIXBz+j4f2+dgkACE+m4Pjwgw=="
            );
            audio.play().catch(() => {});
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return {
    distance,
    status,
    history,
    loading,
    error,
  };
};
