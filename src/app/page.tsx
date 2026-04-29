"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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

import { useFoods } from "../hooks/useFood";

type FoodApi = {
  name: string;
};

type FoodOption = {
  value: string;
  label: string;
};

export default function Home() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  const { data, isLoading, error } = useFoods();

  const foods: FoodOption[] =
    (data as FoodApi[] | undefined)?.map((food) => ({
      value: food.name.toLowerCase().replace(/ /g, "-"),
      label: food.name,
    })) || [];

  const handleSelect = (currentValue: string) => {
    setValue(currentValue);
    setOpen(false);
    router.push(`/aliment/${currentValue}`);
  };

  if (error)
    return <p className="text-red-500 text-center">Erreur de chargement</p>;

  if (isLoading) return <p className="text-white text-center">Chargement...</p>;

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-grow py-10 text-white flex flex-col items-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 text-center">
          Bienvenue sur <span className="title_colored">NutriTrack</span>
        </h1>
        <p className="text-md sm:text-lg md:text-xl mb-3 max-w-xl sm:max-w-2xl text-center">
          Explorez les calories et les nutriments des aliments pour adopter une
          alimentation plus saine et équilibrée.
        </p>

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button className="w-[300px] justify-between" variant="outline">
              {value
                ? foods.find((f) => f.value === value)?.label
                : "Sélectionner un aliment"}
              <ChevronsUpDown />
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-[300px] p-0">
            <Command>
              <CommandInput placeholder="Rechercher..." />
              <CommandList>
                <CommandEmpty>Aucun résultat</CommandEmpty>

                <CommandGroup>
                  {foods.map((food) => (
                    <CommandItem
                      key={food.value}
                      value={food.value}
                      onSelect={handleSelect}
                    >
                      {food.label}
                      <Check
                        className={cn(
                          "ml-auto",
                          value === food.value ? "opacity-100" : "opacity-0",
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
    </div>
  );
}
