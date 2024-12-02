import { foods } from "@/app/db/data";
import { NextResponse } from "next/server";
type Prop = {
  params: {
    name: string;
  };
};

export async function GET(request: Request, { params }: Prop) {
  // Recherche de l'aliment en tenant compte des majuscules/minuscules et des espaces
  const index = foods.findIndex(
    (food) => food.name.toLocaleLowerCase().replace(/ /g, "-") === params.name
  );

  if (index !== -1) {
    // Si l'aliment est trouvé, renvoie la réponse avec les données
    return NextResponse.json(foods[index], { status: 200 });
  } else {
    // Si l'aliment n'est pas trouvé, renvoie une erreur 404
    return NextResponse.json({ error: "Aliment non trouvé" }, { status: 404 });
  }
}
