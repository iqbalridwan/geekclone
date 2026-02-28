import Header from "@/components/sections/header";
import HeroSection from "@/components/sections/hero";
import AboutStats from "@/components/sections/about-stats";
import Certifications from "@/components/sections/certifications";
import TrustedBy from "@/components/sections/trusted-by";
import CoreServices from "@/components/sections/core-services";
import OurWorks from "@/components/sections/our-works";
import Testimonials from "@/components/sections/testimonials";
import InsightBlog from "@/components/sections/insight-blog";
import VideoGallery from "@/components/sections/video-gallery";
import LocationSection from "@/components/sections/location";
import ContactCTA from "@/components/sections/contact-cta";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <HeroSection />
        <AboutStats />
        <Certifications />
        <TrustedBy />
        <CoreServices />
        <OurWorks />
        <Testimonials />
        <InsightBlog />
        <VideoGallery />
        <LocationSection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
