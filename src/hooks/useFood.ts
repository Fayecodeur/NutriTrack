import { useQuery } from "@tanstack/react-query";

const fetchFoods = async () => {
  const res = await fetch("/api/aliments/all");
  if (!res.ok) throw new Error("Erreur API");
  return res.json();
};

export function useFoods() {
  return useQuery({
    queryKey: ["foods"],
    queryFn: fetchFoods,
    staleTime: 1000 * 60 * 10, // 🔥 cache 10 min = chargement rapide
  });
}
