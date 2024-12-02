import type { Metadata } from "next";

export const generateMetadata = ({
  params,
}: {
  params: { name: string };
}): Metadata => {
  const title = `NutriTrack - ${params.name}`;
  const description =
    "Suivez les calories et nutriments pour une alimentation plus saine.";

  return {
    title,
    description,
  };
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
