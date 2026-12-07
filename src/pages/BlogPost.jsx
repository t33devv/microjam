import { Link, useParams } from "react-router-dom";
import posts from "../data/blogPosts";
import PageMeta, { SITE_URL } from "../components/PageMeta";

function formatDate(isoDate) {
  try {
    const d = new Date(isoDate);
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  } catch {
    return isoDate;
  }
}

function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <main className="px-4 md:px-0">
        <title>Post not found | Micro Jam</title>
        <p className="text-white text-xl md:text-2xl font-bold mt-[3rem] md:mt-[6rem]">
          🤷 post not found
        </p>
        <p className="text-nm text-sm md:text-base font-bold mt-[1rem]">
          that blog post doesn't exist (anymore).
        </p>
        <Link to="/blog" className="text-primary underline font-bold mt-[1rem] inline-block">
          ← back to blog
        </Link>
      </main>
    );
  }

  return (
    <main className="px-4 md:px-0">
      <PageMeta
        title={`${post.title} | Micro Jam`}
        description={post.description}
        path={`/blog/${post.slug}`}
        type="article"
      />
      <meta property="article:published_time" content={post.date} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            author: { "@type": "Person", name: post.author },
            publisher: { "@type": "Organization", name: "Micro Jam", url: SITE_URL },
            mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
            image: `${SITE_URL}/og-image.png`,
          }),
        }}
      />

      <Link
        to="/blog"
        className="text-muted text-xs md:text-sm font-bold mt-[3rem] md:mt-[6rem] inline-block hover:text-primary"
      >
        ← back to blog
      </Link>

      <article className="mt-[1rem]">
        <h1 className="text-white text-2xl md:text-3xl font-bold leading-tight">
          {post.title}
        </h1>
        <p className="text-muted text-xs md:text-sm font-bold mt-2">
          by <span className="text-ac">{post.author}</span> · published{" "}
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>

        <div className="mt-[1.5rem] border-l-4 border-primary pl-4 md:pl-5">
          {post.content}
        </div>

        <div className="mt-[3rem] md:mt-[4rem] pt-[1.5rem] border-t border-li/30">
          <Link
            to="/blog"
            className="text-primary underline font-bold text-sm md:text-base hover:text-ac"
          >
            ← back to blog
          </Link>
        </div>
      </article>
    </main>
  );
}

export default BlogPost;
