'use client';
import Image from "next/image";
import Hero from '@/app/components/Hero';
import { Provider } from "react-redux";
import { store } from '@/app/Redux/store';
import Header from '@/app/components/Header';
import MenuSection from '@/app/components/MenuSection';
import About from "@/app/components/About";
import Contact from "@/app/components/Contact";
import Footer from '@/app/components/Footer';
import Testimonials from "@/app/components/Testimonials";

export default function Home() {
  return (
    <div>
      <main>
        <Provider store={store}>
          <Header />
          <Hero />
          <MenuSection />
          <About />
          <Testimonials />
          <Contact />
          <Footer />
        </Provider>
      </main>
    </div>
  );
}
