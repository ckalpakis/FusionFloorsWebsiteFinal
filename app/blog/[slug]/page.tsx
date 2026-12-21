import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { siteConfig, type BlogPost } from "@/config/site.config";
import { InlineMarkup } from "@/lib/inline-markup";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { BlogPosts } from "@/lib/blog";

const linkClassName = "text-accent-ink underline underline-offset-2 hover:text-ink";

function TextBlock({ text }: { text: string }) {
  return <p>{InlineMarkup.nodes(text, linkClassName)}</p>;
}

function PostSection({
  section,
}: {
  section: NonNullable<BlogPost["sections"]>[number];
}) {
  const Heading = section.level === 2 ? "h2" : "h3";
  const list = section.list;
  return (
    <section className={section.level === 2 ? "pt-8" : "pt-4"}>
      <Heading
        className={
          section.level === 2
            ? "font-display text-2xl text-ink leading-tight"
            : "font-display text-xl text-ink leading-tight"
        }
      >
        {section.heading}
      </Heading>
      {section.paragraphs?.map((paragraph) => (
        <div key={paragraph} className="mt-4">
          <TextBlock text={paragraph} />
        </div>
      ))}
      {list && list.items.length > 0 && (
        <List ordered={list.ordered} items={list.items} />
      )}
      {section.table && section.table.headers.length > 0 && (
        <ComparisonTable headers={section.table.headers} rows={section.table.rows} />
      )}
      {section.closing?.map((paragraph) => (
        <div key={paragraph} className="mt-4">
          <TextBlock text={paragraph} />
        </div>
      ))}
    </section>
  );
}

function ComparisonTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="mt-4 max-w-full overflow-x-auto">
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <thead>
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="border border-ink/15 bg-ink/5 px-3 py-2 font-semibold text-ink align-top"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, index) => (
                <td key={`${index}-${cell}`} className="border border-ink/15 px-3 py-2 align-top">
                  {InlineMarkup.nodes(cell, linkClassName)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function List({ ordered, items }: { ordered: boolean; items: string[] }) {
  const className = "mt-4 list-outside space-y-2 pl-5 " + (ordered ? "list-decimal" : "list-disc");
  const children = items.map((item) => (
    <li key={item}>{InlineMarkup.nodes(item, linkClassName)}</li>
  ));
  return ordered ? <ol className={className}>{children}</ol> : <ul className={className}>{children}</ul>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return BlogPosts.all().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BlogPosts.bySlug(slug);
  if (!post) notFound();
  return pageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BlogPosts.bySlug(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      {post.faqs && post.faqs.length > 0 && (
        <JsonLd
          data={faqSchema(
            post.faqs.map((item) => ({ q: item.question, a: item.answer })),
          )}
        />
      )}
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "Blog", url: `${siteConfig.siteUrl}/blog` },
          { name: post.title, url: `${siteConfig.siteUrl}/blog/${post.slug}` },
        ])}
      />
      <article className="px-6 py-20 max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-xs text-ink/50 mb-6">
          <Link href="/" className="hover:text-accent-ink">Home</Link> /{" "}
          <Link href="/blog" className="hover:text-accent-ink">Blog</Link> /{" "}
          <span className="text-ink">{post.title}</span>
        </nav>
        <p className="text-xs uppercase tracking-widest text-ink/50">
          {BlogPosts.publishedLabel(post.publishedAt)}
        </p>
        <h1 className="font-display uppercase text-4xl md:text-5xl mt-3 leading-none max-w-3xl">
          {post.title}
        </h1>
        {post.image && (
          <Image
            src={post.image.src}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            priority
            className="mt-8 w-full max-w-2xl h-auto"
          />
        )}
        <div className="mt-8 max-w-2xl space-y-4 text-ink/80">
          {post.paragraphs?.map((paragraph) => (
            <TextBlock key={paragraph} text={paragraph} />
          ))}
          {post.sections?.map((section) => (
            <PostSection key={section.heading} section={section} />
          ))}
          {post.faqs && post.faqs.length > 0 && (
            <div className="space-y-6 pt-2">
              {post.faqs.map((item) => (
                <div key={item.question}>
                  <h3 className="font-display text-lg text-ink leading-tight">{item.question}</h3>
                  <p className="mt-2">{item.answer}</p>
                </div>
              ))}
            </div>
          )}
          {post.sources && post.sources.length > 0 && (
            <section className="pt-8">
              <h2 className="font-display text-2xl text-ink leading-tight">Sources</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {post.sources.map((source) => (
                  <li key={source.url}>
                    {source.text}:{" "}
                    <a href={source.url} className={`${linkClassName} break-all`}>
                      {source.url}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
