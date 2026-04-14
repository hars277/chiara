import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { StoreProvider } from "@/context/store-context";

export const metadata = {
  title: "Chìarra | Luxury Jewellery",
  description: "Luxury demi-fine jewellery storefront for Chìarra, crafted in Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </StoreProvider>
      </body>
    </html>
  );
}
