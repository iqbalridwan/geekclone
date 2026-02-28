import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import Image from "next/image";

export default function EnterpriseERPPage() {
  const modules = [
    { title: "Finance and Accounting", description: "Comprehensive tracking of financial transactions, budgeting, and reporting." },
    { title: "Inventory Management", description: "Efficiently manage stock levels, procurement, and warehouse operations." },
    { title: "Sales and CRM", description: "Track customer interactions, sales pipelines, and marketing campaigns." },
    { title: "Human Resources", description: "Manage employee data, payroll, and performance evaluations." }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="Enterprise ERP" 
          subtitle="Unified enterprise resource planning that connects every part of your organization." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
              <div className="order-2 md:order-1 relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Team-pana-16.webp"
                  alt="Enterprise ERP"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl font-bold text-[#0d3268] mb-6 font-display">Manage Your Business More Efficiently</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Enterprise Resource Planning (ERP) is essential for large organizations to integrate and streamline their business processes. Our customizable ERP solutions provide real-time insights and data-driven decision-making.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {modules.map((module) => (
                    <div key={module.title} className="p-4 border border-gray-100 rounded-xl">
                      <h4 className="font-bold text-[#0d3268] mb-2">{module.title}</h4>
                      <p className="text-sm text-gray-500">{module.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
