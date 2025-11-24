import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "METI - Asistente de Reuniones con IA",
  description: "Transforma tus reuniones en notas profesionales automáticamente. Graba desde tu iPhone, METI transcribe y genera resúmenes con IA en minutos.",
  keywords: "reuniones, IA, transcripción, resúmenes automáticos, asistente virtual, inteligencia artificial",
  authors: [{ name: "METI" }],
  openGraph: {
    title: "METI - Asistente de Reuniones con IA",
    description: "Automatiza tus reuniones con inteligencia artificial",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
