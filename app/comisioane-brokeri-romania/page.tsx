import type { Metadata } from "next";
import { ComisioaneBrokeriContent } from "./ComisioaneBrokeriContent";

export const metadata: Metadata = {
  title: "Comisioane brokeri România | GhidBursa",
  description: "Compară tipurile de comisioane la brokeri: ordin, spread, FX, retragere, custodie, conversie și costuri ascunse.",
};

export default function ComisioaneBrokeriPage() {
  return <ComisioaneBrokeriContent />;
}
