import Header from "@/components/sections/header" ; import Footer from "@/components/sections/footer" ; import PageHero from "@/components/ui/page-hero" ; import ContactCTA from "@/components/sections/contact-cta" ; export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="Enterprise ERP" 
          subtitle="Integrated business management software to streamline your operations." 
        />
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1240px]">
            <p className="text-lg text-gray-600">
              Welcome to the Enterprise ERP page. We are currently curating the best content for this section. Please check back soon for updates on our Enterprise ERP offerings and stories.
            </p>
          </div>
        </section>
        <ContactCTA />
      </main>
      <Footer />
    </div>
  ) ; }
