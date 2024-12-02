"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { IFoodReduced, IFood } from "@/app/types/types";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Footer from "@/components/ui/Footer";

export default function Home() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [foods, setFoods] = useState<IFoodReduced[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null); // Ajout de l'état pour l'erreur
  const url = `api/aliments/all`;

  const fetchFood = async () => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des aliments.");
      }
      const data = await response.json();
      const foodReduced: IFoodReduced[] = data.map((food: IFood) => ({
        value: food.name.toLowerCase().replace(/ /g, "-"),
        label: food.name,
      }));
      setFoods(foodReduced);
      setError(null); // Réinitialisation de l'erreur si la récupération réussit
    } catch (error) {
      console.log(error);
      setError("Erreur lors de la récupération des aliments."); // Mise à jour de l'erreur
    } finally {
      setIsLoading(false); // Fin du chargement
    }
  };

  useEffect(() => {
    fetchFood();
  }, []); // Dépendance vide pour le lancement initial

  useEffect(() => {
    if (value.length > 0) {
      router.push(`/aliment/${value}`);
    }
  }, [value]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Contenu principal */}
      <div className="flex-grow py-10">
        {error ? (
          <div className="flex justify-center items-center h-full bg-gray-800">
            <p className="text-2xl text-red-600">{error}</p>
            {/* Affichage de l'erreur en rouge */}
          </div>
        ) : isLoading ? (
          <div className="flex justify-center items-center h-full bg-gray-800">
            <p className="text-2xl text-white">Chargement...</p>
            {/* Affichage du message de chargement */}
          </div>
        ) : (
          <div className="text-white flex flex-col items-center justify-start px-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 text-center">
              Bienvenue sur <span className="title_colored">NutriTrack</span>
            </h1>
            <p className="text-md sm:text-lg md:text-xl mb-3 max-w-xl sm:max-w-2xl text-center">
              Explorez les calories et les nutriments des aliments pour adopter
              une alimentation plus saine et équilibrée.
            </p>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  className="w-full sm:w-[300px] justify-between"
                >
                  {value
                    ? foods.find((food) => food.value === value)?.label
                    : "Sélectionner un aliment.."}
                  <ChevronsUpDown className="opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full sm:w-[300px] p-0 mt-2">
                <Command>
                  <CommandInput placeholder="Rechercher un aliment..." />
                  <CommandList>
                    <CommandEmpty className="text-red-600 text-center font-bold">
                      Aucun aliment trouvé.
                    </CommandEmpty>
                    <CommandGroup>
                      {foods.map((food) => (
                        <CommandItem
                          key={food.value}
                          value={food.value}
                          onSelect={(currentValue) => {
                            setValue(
                              currentValue === value ? "" : currentValue
                            );
                            setOpen(false);
                          }}
                        >
                          {food.label}
                          <Check
                            className={cn(
                              "ml-auto",
                              value === food.value ? "opacity-100" : "opacity-0"
                            )}
                          />
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
