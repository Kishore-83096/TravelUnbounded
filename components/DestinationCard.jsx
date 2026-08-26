import Link from "next/link";
import Image from "next/image";

export default function DestinationCard({ destination }) {
  return <article className="destination-card"><div className={`destination-visual visual-${destination.id}`}><Image className="destination-image" src={destination.image} alt={`${destination.name}, ${destination.country}`} fill sizes="(max-width: 760px) 100vw, 33vw" /><div className="destination-image-overlay" aria-hidden="true" /><span className="visual-label">{destination.category}</span></div><div className="destination-card-body"><div className="destination-heading"><h3>{destination.name}</h3><span>{destination.country}</span></div><p>{destination.description}</p><p className="destination-price">Starting from {destination.price}</p><Link className="text-link" href={`/contact?destination=${encodeURIComponent(destination.name)}&category=${encodeURIComponent(destination.category)}#enquiry`}>Enquire now <span aria-hidden="true">-&gt;</span></Link></div></article>;
}
