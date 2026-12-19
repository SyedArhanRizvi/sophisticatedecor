import {
  SERVICE_META,
  buildNextMetadata,
  buildServiceJsonLd,
} from "../../public/data/meta-data";
import Footer from "../components/Footer";
import Header from "../components/Header";

function resolveServiceSlug(rawSlug) {
  const normalized = `/${String(rawSlug || "").replace(/^\/+/, "")}`;
  return SERVICE_META[normalized] ? normalized : null;
}

function serializeJsonLd(payload) {
  return JSON.stringify(payload).replace(/</g, "\\u003c");
}

export function generateStaticParams() {
  return Object.keys(SERVICE_META).map((slug) => ({
    slug: slug.replace(/^\/+/, ""),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const matchedSlug = resolveServiceSlug(slug);

  if (!matchedSlug) {
    return {
      robots: { index: false, follow: false },
    };
  }

  return buildNextMetadata(matchedSlug);
}

export default async function Layout({ children, params }) {
  const { slug } = await params;
  const matchedSlug = resolveServiceSlug(slug);
  const serviceJsonLd = matchedSlug ? buildServiceJsonLd(matchedSlug) : null;

  return (
    <>
      {serviceJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }}
        />
      )}
      <Header />
      {children}
      <Footer />
    </>
  );
}
