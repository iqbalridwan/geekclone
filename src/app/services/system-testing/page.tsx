import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import Image from "next/image";

export default function SystemTestingPage() {
  const testingTypes = [
    { title: "Functional Testing", description: "Verifying that each function of the software application operates in conformance with the requirement specifications." },
    { title: "Performance Testing", description: "Ensuring the application is fast, scalable, and stable under various conditions." },
    { title: "Security Testing", description: "Identifying vulnerabilities and ensuring the software is protected from potential threats." },
    { title: "Usability Testing", description: "Ensuring the software is user-friendly and provides a great experience." }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="System Testing" 
          subtitle="Ensuring your software is bug-free, secure, and ready for your users." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
              <div>
                <h2 className="text-3xl font-bold text-[#0d3268] mb-6 font-display">Quality Assurance That Delivers Confidence</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Bugs and system failures can be costly and damage your reputation. Our comprehensive system testing and QA process ensures that your software is robust, reliable, and performs as expected under any conditions.
                </p>
                <div className="flex flex-wrap gap-3">
                  {["Automated Testing", "Manual Testing", "API Testing", "Load Testing"].map((type) => (
                    <span key={type} className="px-4 py-2 bg-blue-50 text-[#4480ff] rounded-full text-sm font-semibold">
                      {type}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Software-code-testing-pana-15.webp"
                  alt="System Testing"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testingTypes.map((type, idx) => (
                <div key={idx} className="p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow bg-white">
                  <h3 className="text-xl font-bold text-[#0d3268] mb-4 font-display">{type.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{type.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
