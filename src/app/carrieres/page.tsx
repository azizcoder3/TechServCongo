import { Metadata } from "next";
import CarrieresClient from "@/components/CarrieresClient";

export const metadata: Metadata = {
  title: "Carrières",
  description: "Rejoignez l'élite de l'ingénierie au Congo-Brazzaville. TechServ Congo recrute des talents pour construire l'avenir industriel de la région.",
};

export default function CarrieresPage() {
  return <CarrieresClient />;
}
