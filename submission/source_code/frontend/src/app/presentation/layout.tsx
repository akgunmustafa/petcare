import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PetCare Connect — Presentation",
  description: "5-slide interactive overview of PetCare Connect architecture, modules, and HCI usability goals.",
};

export default function PresentationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
