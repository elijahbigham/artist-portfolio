import { useParams } from "react-router";
import { worksBySlug } from "../../worksData";
import "./WorkDetail.scss";

export default function WorkDetail() {
  const { workSlug } = useParams();
  const work = workSlug ? worksBySlug.get(workSlug) : undefined;

  if (!work) {
    return <h1>Work not found</h1>;
  }

  const image = work.images.large ?? work.images.medium ?? work.images.small;

  return (
    <article className="work-detail">
      <img src={image} alt={work.title} />
    </article>
  );
}
