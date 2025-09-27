import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div>
      <Header />
      <main className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-4">About Us</h1>
        <p className="text-lg text-slate-600">
          BrandName is dedicated to providing stylish and affordable fashion. We believe in quality, comfort, and customer satisfaction.
        </p>
      </main>
      <Footer />
    </div>
  );
}