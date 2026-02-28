import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";

export default function CareersPage() {
  const jobs = [
    { title: "Frontend Developer", location: "Remote / On-site", type: "Full-time" },
    { title: "Backend Developer", location: "Remote / On-site", type: "Full-time" },
    { title: "UI/UX Designer", location: "Remote / On-site", type: "Full-time" },
    { title: "Project Manager", location: "On-site", type: "Full-time" }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="Careers" 
          subtitle="Join our team of innovative thinkers and problem-solvers." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-[#0d3268] mb-4 font-display">Exciting Opportunities at GeekGarden</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We're always looking for talented and passionate individuals to join our team. Explore our current job openings and find your next career opportunity.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {jobs.map((job) => (
                <div key={job.title} className="p-8 border border-gray-100 rounded-2xl hover:shadow-xl transition-shadow bg-white flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-[#0d3268] mb-2 font-display">{job.title}</h3>
                    <p className="text-sm text-gray-500 mb-1">{job.location}</p>
                    <p className="text-sm text-[#4480ff] font-semibold">{job.type}</p>
                  </div>
                  <button className="px-6 py-2 bg-[#4480ff] text-white font-bold rounded-lg text-sm transition-colors hover:bg-[#3366cc]">Apply Now</button>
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
