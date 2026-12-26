import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "./globals.css";
import ReactQueryProvider from "./providers/react-query-provider";
import BottomNav from "../components/navigation/BottomNav";
import { ToastProvider } from "../shared/contexts/ToastContext";
import { Toaster } from "sonner";
import TopBar from "../components/home/TopBar";
import CursorSparkles from "../shared/ui/CursorSparkles";
import BackgroundStars from "../shared/ui/BackgroundStars";
import { FavoritesProvider } from "../shared/hooks/product/FavoritesContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body>
        <BackgroundStars />
        <CursorSparkles />
        <TopBar />
        <div>
          <ToastProvider>
            <ReactQueryProvider>
              <FavoritesProvider>
                <Navbar />
                {/* <Header /> */}
                {children}
                <Footer />
                <BottomNav />
              </FavoritesProvider>
            </ReactQueryProvider>
          </ToastProvider>
          <Toaster position="top-center" richColors />
        </div>
      </body>
    </html>
  );
}