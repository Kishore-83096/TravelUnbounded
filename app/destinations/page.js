import DestinationSection from "@/components/DestinationSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Destinations | Travel Unbounded",
  description: "Explore handpicked Indian and international destinations with Travel Unbounded.",
};

export default function DestinationsPage() {
  return <><Navbar /><main><section className="page-intro compact-intro"><div className="section-shell narrow-shell"><p className="eyebrow">Places with a pulse</p><h1>Find the landscape that feels like you.</h1><p className="lede">From island quiet to mountain air, explore the places we love planning.</p></div></section><DestinationSection /></main><Footer /></>;
}