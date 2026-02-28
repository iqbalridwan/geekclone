import Header from "@/components/sections/header" ; import Footer from "@/components/sections/footer" ; import PageHero from "@/components/ui/page-hero" ; import ContactCTA from "@/components/sections/contact-cta" ; export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="System Testing" 
          subtitle="Rigorous quality assurance and testing to ensure your software is robust and reliable." 
        />
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1240px]">
            <p className="text-lg text-gray-600">
              Welcome to the System Testing page. We are currently curating the best content for this section. Please check back soon for updates on our System Testing offerings and stories.
            </p>
          </div>
        </section>
        <ContactCTA />
      </main>
      <Footer />
    </div>
  ) ; }
