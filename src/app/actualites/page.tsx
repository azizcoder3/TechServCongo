import { Metadata } from "next";
import ActualitesClient from "@/components/ActualitesClient";

export const metadata: Metadata = {
  title: "Actualités",
  description: "Découvrez les dernières innovations, projets et insights techniques de TechServ Congo. Restez à la pointe de l'ingénierie en Congo-Brazzaville.",
};

export default function ActualitesPage() {
  return <ActualitesClient />;
}
