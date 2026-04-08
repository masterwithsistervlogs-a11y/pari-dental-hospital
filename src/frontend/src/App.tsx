import Layout from "@/components/Layout";
import AboutSection from "@/sections/AboutSection";
import AppointmentSection from "@/sections/AppointmentSection";
import ContactSection from "@/sections/ContactSection";
import DoctorSection from "@/sections/DoctorSection";
import GallerySection from "@/sections/GallerySection";
import HeroSection from "@/sections/HeroSection";
import ServicesSection from "@/sections/ServicesSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import WhyChooseUsSection from "@/sections/WhyChooseUsSection";

export default function App() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <DoctorSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <GallerySection />
      <AppointmentSection />
      <ContactSection />
    </Layout>
  );
}
