import { useState } from 'react';
import useReveal from '../hooks/useReveal';
import Topbar from '../components/landings/Topbar';
import AboutContent from '../components/about/AboutContent';
import Contact from '../components/landings/Contact';
import Footer from '../components/landings/Footer';
import InquiryModal from '../components/landings/InquiryModal';

export default function About() {
  const [open, setOpen] = useState(false);
  useReveal();

  return (
    <>
      <Topbar />
      
      <AboutContent />
      <Contact onStart={() => setOpen(true)} />
      <Footer />
      <InquiryModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}