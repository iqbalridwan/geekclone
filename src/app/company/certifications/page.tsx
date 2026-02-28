import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import Certifications from "@/components/sections/certifications";
import ContactCTA from "@/components/sections/contact-cta";

export default function CertificationsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="Certifications" 
          subtitle="Certified by DUNS, PSE Kominfo, ISO 9001, and ISO 27001, we deliver secure, high-quality results you can trust." 
        />
        <Certifications />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}