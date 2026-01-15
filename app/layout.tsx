import type { Metadata } from "next";
import { Arimo, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "NOAAS",
  description: "About No-as-a-Service (NaaS) is a simple API that returns a random rejection reason. Use it when you need a realistic excuse, a fun “no,” or want to simulate being turned down in style.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} antialiased`}
      >
         <div>
               <div
                  className="fixed inset-0 -z-10 opacity-20"
                  style={{
                     backgroundImage: `url('/noaas.jpg')`,
                     backgroundRepeat: 'no-repeat',
                     backgroundSize: 'cover',
                     backgroundPosition: 'center',
                     backgroundAttachment: 'fixed'
                  }}
               />
          </div>
        {children}
      </body>
    </html>
  );
}
