"use client";

import { usePathname } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isAdminRoute, setIsAdminRoute] = useState(false);

  useEffect(() => {
    setIsAdminRoute(pathname.startsWith("/admin"));
  }, [pathname]);

  return (
    <>
      {!isAdminRoute && <Navigation />}
      <main className={isAdminRoute ? "min-h-screen" : ""}>{children}</main>
      {!isAdminRoute && <Footer />}
    </>
  );
}
