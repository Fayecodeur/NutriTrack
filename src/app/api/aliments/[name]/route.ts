import { foods } from "@/app/db/data";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;

  const index = foods.findIndex(
    (food) => food.name.toLocaleLowerCase().replace(/ /g, "-") === name,
  );

  if (index !== -1) {
    return NextResponse.json(foods[index], { status: 200 });
  } else {
    return NextResponse.json({ error: "Aliment non trouvé" }, { status: 404 });
  }
}
