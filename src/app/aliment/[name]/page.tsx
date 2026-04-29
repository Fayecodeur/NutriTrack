"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";

import { IFood, IMacronutrientData } from "@/app/types/types";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Undo2 } from "lucide-react";
import Footer from "@/components/ui/Footer";
import Image from "next/image";

const COLORS = ["#FFEB3B", "#2196F3", "#FF5722", "#4CAF50", "#FF9800"];

const FoodPage = () => {
  const router = useRouter();
  const params = useParams();

  const name = typeof params?.name === "string" ? params.name : "";

  const [food, setFood] = useState<IFood | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [macronutriments, setMacronutriments] = useState<IMacronutrientData[]>(
    [],
  );
  const [error, setError] = useState<string | null>(null);

  const fetchFood = useCallback(async () => {
    if (!name) return;

    try {
      const response = await fetch(`/api/aliments/${name}`);

      if (!response.ok) {
        throw new Error("Échec de la récupération des données.");
      }

      const data: IFood = await response.json();

      setMacronutriments([
        { name: "carbohydrates", value: data.carbohydrates || 0 },
        { name: "protein", value: data.protein || 0 },
        { name: "fat", value: data.fat || 0 },
        { name: "fiber", value: data.fiber || 0 },
        { name: "sugar", value: data.sugar || 0 },
      ]);

      setFood(data);
      setError(null);
    } catch (error) {
      console.log("Error fetching Food:", error);
      setError("Erreur lors de la récupération des données.");
    } finally {
      setIsLoading(false);
    }
  }, [name]);

  useEffect(() => {
    fetchFood();
  }, [fetchFood]);
  return (
    <>
      {error ? (
        <div className="flex justify-center items-center h-screen">
          <p className="text-2xl text-red-600">{error}</p>{" "}
          {/* Message d'erreur en rouge */}
        </div>
      ) : isLoading ? (
        <div className="flex justify-center items-center h-screen">
          <p className="text-2xl text-white">Chargement...</p>
        </div>
      ) : (
        <div className="p-8 text-white">
          <Undo2
            className="cursor-pointer mb-5 text-white"
            onClick={() => router.back()}
          />
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            {food?.name}{" "}
            {/* Utilisation de l'optional chaining pour éviter les erreurs */}
          </h1>
          <div className="flex flex-col md:flex-row items-center md:items-start">
            <div className="w-full md:w-1/2 lg:w-1/3 mb-8 md:mb-0">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={macronutriments}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {macronutriments.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap justify-center mt-4">
                <div className="flex items-center mb-2 mx-2">
                  <span className="inline-block w-3 h-3 bg-[#FFEB3B] mr-2"></span>{" "}
                  Glucides
                </div>
                <div className="flex items-center mb-2 mx-2">
                  <span className="inline-block w-3 h-3 bg-[#2196F3] mr-2"></span>{" "}
                  Protéines
                </div>
                <div className="flex items-center mb-2 mx-2">
                  <span className="inline-block w-3 h-3 bg-[#FF5722] mr-2"></span>{" "}
                  Graisses
                </div>
                <div className="flex items-center mb-2 mx-2">
                  <span className="inline-block w-3 h-3 bg-[#4CAF50] mr-2"></span>{" "}
                  Fibres
                </div>
                <div className="flex items-center mb-2 mx-2">
                  <span className="inline-block w-3 h-3 bg-[#FF9800] mr-2"></span>{" "}
                  Sucres
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 lg:w-2/3">
              <div className="text-lg font-semibold mb-4">
                Informations nutritionnelles pour 100 grammes :
              </div>
              <div className="mb-4 p-4 bg-gray-800 text-white rounded-lg shadow-inner">
                <div className="mb-2">
                  Calories :{" "}
                  <span className="font-medium">{food?.calories} kcal</span>
                </div>
                <div className="flex items-center mb-2">
                  <div className="w-5 h-5 bg-[#FFEB3B] border border-gray-700 mr-3"></div>
                  <div>
                    Glucides :{" "}
                    <span className="font-medium">
                      {food?.carbohydrates || 0}g
                    </span>
                  </div>
                </div>
                <div className="flex items-center mb-2">
                  <div className="w-5 h-5 bg-[#2196F3] border border-gray-700 mr-3"></div>
                  <div>
                    Protéines :{" "}
                    <span className="font-medium">{food?.protein || 0}g</span>
                  </div>
                </div>
                <div className="flex items-center mb-2">
                  <div className="w-5 h-5 bg-[#FF5722] border border-gray-700 mr-3"></div>
                  <div>
                    Graisses :{" "}
                    <span className="font-medium">{food?.fat || 0}g</span>
                  </div>
                </div>
                <div className="flex items-center mb-2">
                  <div className="w-5 h-5 bg-[#4CAF50] border border-gray-700 mr-3"></div>
                  <div>
                    Fibres :{" "}
                    <span className="font-medium">{food?.fiber || 0}g</span>
                  </div>
                </div>
                <div className="flex items-center mb-2">
                  <div className="w-5 h-5 bg-[#FF9800] border border-gray-700 mr-3"></div>
                  <div>
                    Sucres :{" "}
                    <span className="font-medium">{food?.sugar || 0}g</span>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center mb-2">
                  <Image
                    src="/vitamins.png"
                    width={30}
                    height={30}
                    alt="Vitamines"
                  />
                  <div className="ml-3">
                    <span className="font-semibold">Vitamines :</span>{" "}
                    {food?.vitamins?.join(", ")}
                  </div>
                </div>
                <div className="flex items-center">
                  <Image
                    src="/minerals.png"
                    width={30}
                    height={30}
                    alt="Minéraux"
                  />
                  <div className="ml-3">
                    <span className="font-semibold">Minéraux :</span>{" "}
                    {food?.minerals?.join(", ")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FoodPage;
