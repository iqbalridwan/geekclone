import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import Image from "next/image";

export default function HRISSystemPage() {
  const coreFeatures = [
    { title: "Employee Data Management", description: "Centralized employee records, including personal information, job history, and documents." },
    { title: "Time and Attendance Tracking", description: "Track employee hours, leaves, and absences for accurate payroll and performance." },
    { title: "Payroll and Benefits", description: "Automated payroll processing, tax calculations, and benefit management." },
    { title: "Recruitment and Onboarding", description: "Streamlined applicant tracking and employee onboarding processes." }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="HRIS System" 
          subtitle="A comprehensive human resources information system for managing your workforce." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
              <div>
                <h2 className="text-3xl font-bold text-[#0d3268] mb-6 font-display">Manage Your Workforce with Ease</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  A Human Resources Information System (HRIS) is vital for companies to effectively manage their employee data and processes. Our intuitive and customizable HRIS solution helps HR teams be more efficient and focused.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {coreFeatures.map((feature) => (
                    <div key={feature.title} className="p-4 border border-gray-100 rounded-xl">
                      <h4 className="font-bold text-[#0d3268] mb-2">{feature.title}</h4>
                      <p className="text-sm text-gray-500">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Web-devices-pana-14.webp"
                  alt="HRIS System"
                  fill
                  style={{ objectFit: 'contain' }}
                />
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
