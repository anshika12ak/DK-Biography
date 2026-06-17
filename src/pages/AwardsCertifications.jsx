import { Box, Container } from "@mui/material";
import PageHero from "../components/PageHero";
import SEO from "../components/SEO";
import SectionTitle from "../components/SectionTitle";
import { useLanguage } from "../hooks/useLanguage";

export default function AwardsCertifications() {
  const { awards, pages } = useLanguage();
  const page = pages.awards;

  return (
    <>
      <SEO title={page.seoTitle} description={page.seoDescription} schema={{ "@context": "https://schema.org", "@type": "CollectionPage", name: page.seoTitle }} />
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} />
      <section className="page-section soft">
        <Container maxWidth="lg">
          <SectionTitle center eyebrow={page.sectionEyebrow} title={page.sectionTitle} text={page.sectionText} />
          <Box className="awards-grid">
            {awards.map((award) => (
              <article className="award-card" key={award.title}>
                {award.image && <img src={award.image} alt={award.title} loading="lazy" decoding="async" />}
                <span>{award.year}</span>
                <h3>{award.title}</h3>
                <strong>{award.issuer}</strong>
                <p>{award.text}</p>
              </article>
            ))}
          </Box>
        </Container>
      </section>
    </>
  );
}
