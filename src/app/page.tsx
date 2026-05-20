// Main page — combines Hero section and PromptEditor

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PromptEditor from "@/components/PromptEditor";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 pb-16">
          <Hero />
          <PromptEditor />
        </div>
      </main>
      <Footer />
    </>
  );
}
