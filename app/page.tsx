import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import QuizEntry from "@/components/QuizEntry";
import About from "@/components/About";
import Products from "@/components/Products";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <QuizEntry />
        <About />
        <Products />
        <FinalCTA />
        <Footer />
      </main>
    </>
  );
}
