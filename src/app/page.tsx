import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import BarberCard from "@/components/BarberCard";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 mt-20 p-4 max-w-6xl mx-auto">
        <SearchBar />

        {/* Barber Shops Around You */}
        <section className="mt-10">
          <h2 className="text-xl font-bold mb-4">Best Barber Shops Around You</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <BarberCard
              image="https://source.unsplash.com/400x300/?barber"
              name="Rocky’s Barber"
              distance="2.5 km away"
              rating="4.8"
              place="Kochi"
            />
            <BarberCard
              image="https://source.unsplash.com/400x300/?haircut"
              name="Cut & Style"
              distance="5 km away"
              rating="4.5"
              place="Thrissur"
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
