import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Looks } from "./components/Looks";
import { Lancamentos } from "./components/Lancamentos";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <Looks />
      <Lancamentos />
      <Footer />
    </>
  );
}