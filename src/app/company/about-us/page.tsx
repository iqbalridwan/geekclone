import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import AboutStats from "@/components/sections/about-stats";
import Certifications from "@/components/sections/certifications";
import ContactCTA from "@/components/sections/contact-cta";

export default function AboutUsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="About Us" 
          subtitle="At GeekGarden, we’re more than just Software House. For over a decade, our team in Indonesia has helped startups, SMEs, and enterprises grow." 
        />
        <AboutStats />
        <Certifications />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}