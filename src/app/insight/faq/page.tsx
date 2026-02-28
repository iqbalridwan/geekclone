import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQPage() {
  const faqs = [
    {
      question: "What services does GeekGarden provide?",
      answer: "GeekGarden provides a wide range of IT services, including web and mobile development, custom software, UI/UX design, and IT manpower sharing."
    },
    {
      question: "How long does a typical software project take?",
      answer: "The duration of a project depends on its complexity and requirements. We follow an agile development process and provide regular updates on progress."
    },
    {
      question: "Can you help with mobile app development for both iOS and Android?",
      answer: "Yes, we specialize in cross-platform mobile development using technologies like React Native and Flutter, ensuring your app runs smoothly on both iOS and Android."
    },
    {
      question: "Do you offer post-launch support and maintenance?",
      answer: "Absolutely. We provide ongoing support and maintenance services to ensure your software remains secure, updated, and high-performing."
    }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="Frequently Asked Questions" 
          subtitle="Find answers to common questions about our services and process." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[800px]">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-100 py-4">
                  <AccordionTrigger className="text-xl font-bold text-[#0d3268] hover:text-[#4480ff] transition-colors text-left no-underline font-display">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed pt-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
