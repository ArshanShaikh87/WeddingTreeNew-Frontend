import { useState } from 'react';
import useReveal from '../hooks/useReveal';
import Topbar from '../components/landings/Topbar';
import ChapterNav from '../components/landings/ChapterNav';
import Hero from '../components/landings/Hero';
import About from '../components/landings/About';
import Worlds from '../components/landings/Worlds';
import Featured from '../components/landings/Featured';
import Statement from '../components/landings/Statement';
import Contact from '../components/landings/Contact';
import Footer from '../components/landings/Footer';
import InquiryModal from '../components/landings/InquiryModal';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  useReveal();

  return (
    <>
      <Topbar />
      <ChapterNav />
      <Hero />
      <About />
      <Worlds />
      <Featured />
      <Statement />
      <Contact onStart={() => setModalOpen(true)} />
      <Footer />
      <InquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}