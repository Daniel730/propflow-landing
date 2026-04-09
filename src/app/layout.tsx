import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "PropFlow — A Gestão de Propriedades, Reimaginada.",
  description:
    "A plataforma completa para gestores de propriedades. Automatize pedidos de manutenção, coordene fornecedores e ofereça uma experiência premium aos seus inquilinos — tudo num só lugar.",
  keywords: ["property management", "gestão de propriedades", "maintenance", "tenant portal", "vendor management"],
  openGraph: {
    title: "PropFlow — A Gestão de Propriedades, Reimaginada.",
    description: "Automatize processos, reduza trabalho manual e ofereça uma experiência premium aos seus inquilinos.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt"
      className={`${geistSans.variable} ${geistMono.variable} ${plusJakartaSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
