import { Link } from "react-router";
import "./Work.scss";

interface WorkProps {
  work: {
    slug: string;
    title: string;
    images: {
      large?: string;
      medium?: string;
      small?: string;
    };
  };
}

export default function Work({ work }: WorkProps) {
  const image = work.images.small ?? work.images.medium ?? work.images.large;

  return (
    <Link className="work" to={`/works/${work.slug}`} aria-label={work.title}>
      <img src={image} alt={work.title} loading="lazy" />
      <div className="work-title-overlay">
        <span className="work-title">{work.title}</span>
      </div>
    </Link>
  );
}
