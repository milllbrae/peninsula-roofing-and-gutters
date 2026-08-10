import { Hero } from "@/components/Hero";
import { EstimateForm } from "@/components/EstimateForm";
import { WhyUs } from "@/components/WhyUs";
import { Services } from "@/components/Services";
import { Hours } from "@/components/Hours";
import { ServiceArea } from "@/components/ServiceArea";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <EstimateForm />
      <WhyUs />
      <Services />
      <Hours />
      <ServiceArea />
    </main>
  );
}
