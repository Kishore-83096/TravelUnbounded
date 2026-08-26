import Link from "next/link";
import destinations from "@/data/destinations";
import DestinationCard from "./DestinationCard";

export default function DestinationSection({ featured = false }) {
  const groupedDestinations = [
    { category: "India", title: "Indian destinations", description: "Explore incredible landscapes, culture, and coastlines across India." },
    { category: "International", title: "International destinations", description: "Explore extraordinary places around the world." },
  ].map((group) => ({ ...group, destinations: destinations.filter((destination) => destination.category === group.category).slice(0, featured ? 3 : undefined) }));

  return <section className="section-shell destinations-section" aria-labelledby="destinations-title"><div className="section-heading"><div><p className="eyebrow">{featured ? "A few places we love" : "The collection"}</p><h2 id="destinations-title">Destinations with a story.</h2></div>{featured && <Link className="text-link" href="/destinations">View all destinations <span aria-hidden="true">-&gt;</span></Link>}</div>{groupedDestinations.map((group) => <div className="destination-group" key={group.category} aria-labelledby={`${group.category.toLowerCase()}-destinations-title`}><div className="destination-group-heading"><div><h3 id={`${group.category.toLowerCase()}-destinations-title`}>{group.title}</h3><p>{group.description}</p></div></div><div className="destination-grid">{group.destinations.map((destination) => <DestinationCard key={destination.id} destination={destination} />)}</div></div>)}</section>;
}
