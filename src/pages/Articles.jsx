import { Box, Chip, Container } from "@mui/material";
import PageHero from "../components/PageHero";
import SEO from "../components/SEO";
import SectionTitle from "../components/SectionTitle";
import { useLanguage } from "../hooks/useLanguage";

export default function Articles() {
  const { articleItems, pages } = useLanguage();
  const page = pages.articles;

  return (
    <>
      <SEO title={page.seoTitle} description={page.seoDescription} schema={{ "@context": "https://schema.org", "@type": "CollectionPage", name: page.seoTitle }} />
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} />
      <section className="page-section soft">
        <Container maxWidth="lg">
          <SectionTitle center eyebrow={page.sectionEyebrow} title={page.sectionTitle} />
          <Box className="mini-grid articles-grid">
            {articleItems.map((article) => (
              <article className="mini-panel article-panel" key={article.title}>
                <Chip label={article.category} size="small" />
                <h3>{article.title}</h3>
                <p>{article.text}</p>
              </article>
            ))}
          </Box>
        </Container>
      </section>
    </>
  );
}
