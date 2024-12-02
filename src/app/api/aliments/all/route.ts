import { foods } from "../../../db/data";

export async function GET() {
  return Response.json(foods);
}
