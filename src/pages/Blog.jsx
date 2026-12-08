import { Link } from "react-router-dom";
import posts from "../data/blogPosts";
import PageMeta from "../components/PageMeta";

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

function Blog() {
  const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <main className="px-4 md:px-0">
      <PageMeta
        title="Blog | Micro Jam"
        description="The Micro Jam blog — data, updates and notes from the 48-hour biweekly game jam."
        path="/blog"
      />

      <p className="text-white text-xl md:text-2xl font-bold mt-[3rem] md:mt-[6rem]">
        📰 micro jam blog
      </p>
      <p className="text-nm text-sm md:text-base font-bold mt-[1rem]">
        updates, data drops and notes from the team behind Micro Jam.
      </p>

      <div className="mt-[2rem] md:mt-[3rem] flex flex-col gap-4 md:gap-5">
        {sorted.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className="group block border-l-4 border-li p-4 md:p-5 transition-all duration-300 hover:border-l-[24px] hover:border-primary no-underline"
          >
            <p className="text-muted text-xs md:text-sm font-bold">
              {formatDate(post.date)} · by {post.author}
            </p>
            <p className="text-primary text-lg md:text-xl font-bold mt-1">
              {post.title}
            </p>
            <p className="text-li text-sm md:text-base font-bold mt-2 before:content-['//_']">
              {post.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default Blog;
