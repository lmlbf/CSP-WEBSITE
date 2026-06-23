import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CSP Group | Gestionamos su seguridad",
  description:
    "Consultoria especializada en seguridad corporativa, facilities, ciberseguridad, gestion de riesgos y control de proveedores.",
  icons: {
    icon: "/csp-mark.png",
    shortcut: "/csp-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
