import Link from 'next/link';
import Image from 'next/image';
import { PiArrowLeft, PiClock } from 'react-icons/pi';
import { readMinutes, topicTitle, type Article } from './articles';
export function ArticleMeta({ article }: { article: Article }) {
  return (
    <div className="article-meta">
      <span>{topicTitle(article.topic)}</span>
      <span>
        <PiClock size={16} aria-hidden="true" />
        {readMinutes(article).toLocaleString('fa-IR')} دقیقه مطالعه
      </span>
    </div>
  );
}
export function ArticleCard({ article: a }: { article: Article }) {
  return (
    <article className="editorial-card">
      <Link className="editorial-card-link" href={'/magazine/' + a.slug}>
        <div className="editorial-photo">
          <Image
            src={a.image}
            fill
            alt={a.alt}
            sizes="(max-width:767px) 90vw,(max-width:1023px) 45vw, 33vw"
          />
        </div>
        <div className="editorial-card-copy">
          <ArticleMeta article={a} />
          <h3>{a.title}</h3>
          <p>{a.description}</p>
          <span className="editorial-read">
            مطالعه مقاله <PiArrowLeft size={20} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
