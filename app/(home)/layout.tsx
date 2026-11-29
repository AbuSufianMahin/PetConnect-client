import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar/navbar";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main id="main" className="min-h-[50vh] flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
