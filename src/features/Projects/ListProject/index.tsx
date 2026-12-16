import Image from "next/image";
import { StackList } from "@/components/ui/icons";
import type { FeaturedWork } from "@/constants/contents";

const ListProject = ({
  index,
  company,
  period,
  title,
  stack,
  tags,
  shot,
  description,
  result,
}: FeaturedWork & { index: number }) => {
  return (
    <article className="case">
      <div className="case__text">
        <p className="case__meta">
          <span className="case__num">{String(index).padStart(2, "0")}</span>
          {company}, {period}
        </p>
        <h3>{title}</h3>
        <p>{description}</p>
        <StackList items={stack} />
        <ul className="tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <p className="case__result">
          <span>Result</span>
          {result}
        </p>
      </div>
      <figure className="case__shot">
        {shot && (
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(max-width: 820px) 100vw, 46vw"
          />
        )}
      </figure>
    </article>
  );
};

export default ListProject;
