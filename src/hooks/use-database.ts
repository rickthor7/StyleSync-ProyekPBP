import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

// ============ PRODUCTS ============
export const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const { data, error } = await supabase.from("products").select("*");
      if (error) throw error;
      return data;
    },
  });
};

export const useProductsByCategory = (category: string) => {
  return useQuery({
    queryKey: ["products", category],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("category", category);
      if (error) throw error;
      return data;
    },
  });
};

export const useSellerProducts = (sellerId: string) => {
  return useQuery({
    queryKey: ["products", sellerId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("seller_id", sellerId);
      if (error) throw error;
      return data;
    },
  });
};

export const useAddProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (product: Tables<"products">["Insert"]) => {
      const { data, error } = await supabase
        .from("products")
        .insert(product)
        .select();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: { id: string } & Tables<"products">["Update"]) => {
      const { data, error } = await supabase
        .from("products")
        .update(updates)
        .eq("id", id)
        .select();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};

// ============ ORDERS ============
export const useOrders = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const { data, error } = await supabase.from("orders").select("*");
      if (error) throw error;
      return data;
    },
  });
};

export const useSellerOrders = (sellerId: string) => {
  return useQuery({
    queryKey: ["orders", sellerId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("seller_id", sellerId);
      if (error) throw error;
      return data;
    },
  });
};

export const useOrdersByStatus = (status: string) => {
  return useQuery({
    queryKey: ["orders", status],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("status", status);
      if (error) throw error;
      return data;
    },
  });
};

export const useAddOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (order: Tables<"orders">["Insert"]) => {
      const { data, error } = await supabase
        .from("orders")
        .insert(order)
        .select();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};

export const useUpdateOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: { id: string } & Tables<"orders">["Update"]) => {
      const { data, error } = await supabase
        .from("orders")
        .update(updates)
        .eq("id", id)
        .select();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};

// ============ DESIGNS ============
export const useDesigns = () => {
  return useQuery({
    queryKey: ["designs"],
    queryFn: async () => {
      const { data, error } = await supabase.from("designs").select("*");
      if (error) throw error;
      return data;
    },
  });
};

export const useDesignsByMood = (mood: string) => {
  return useQuery({
    queryKey: ["designs", mood],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("designs")
        .select("*")
        .eq("mood", mood);
      if (error) throw error;
      return data;
    },
  });
};

export const useAddDesignFavorite = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (favorite: Tables<"design_favorites">["Insert"]) => {
      const { data, error } = await supabase
        .from("design_favorites")
        .insert(favorite)
        .select();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["designs"] });
    },
  });
};

// ============ SELLERS ============
export const useSeller = (userId: string) => {
  return useQuery({
    queryKey: ["seller", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("sellers")
        .select("*")
        .eq("user_id", userId)
        .single();
      if (error) throw error;
      return data;
    },
  });
};

export const useCreateSeller = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (seller: Tables<"sellers">["Insert"]) => {
      const { data, error } = await supabase
        .from("sellers")
        .insert(seller)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seller"] });
    },
  });
};

export const useUpdateSeller = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: { id: string } & Tables<"sellers">["Update"]) => {
      const { data, error } = await supabase
        .from("sellers")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seller"] });
    },
  });
};

// ============ MEASUREMENTS ============
export const useUserMeasurements = (userId: string) => {
  return useQuery({
    queryKey: ["measurements", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("measurements")
        .select("*")
        .eq("user_id", userId)
        .order("scan_date", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
};

export const useAddMeasurement = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (measurement: Tables<"measurements">["Insert"]) => {
      const { data, error } = await supabase
        .from("measurements")
        .insert(measurement)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (_, { user_id }) => {
      queryClient.invalidateQueries({ queryKey: ["measurements", user_id] });
    },
  });
};
