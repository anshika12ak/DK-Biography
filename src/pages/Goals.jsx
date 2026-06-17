import { Box, Container } from "@mui/material";
import PageHero from "../components/PageHero";
import SEO from "../components/SEO";
import SectionTitle from "../components/SectionTitle";
import { useLanguage } from "../hooks/useLanguage";

export default function Goals() {
  const { learningPoints, pages, spectrum } = useLanguage();
  const page = pages.goals;

  return (
    <>
      <SEO title={page.seoTitle} description={page.seoDescription} schema={{ "@context": "https://schema.org", "@type": "CollectionPage", name: page.seoTitle }} />
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} />
      <section className="page-section">
        <Container maxWidth="lg">
          <SectionTitle eyebrow={page.sectionEyebrow} title={page.sectionTitle} text={page.sectionText} />
          <Box className="spectrum-grid">
            {spectrum.map(([from, to]) => (
              <div className="spectrum-row" key={`${from}-${to}`}>
                <span>{from}</span>
                <i />
                <strong>{to}</strong>
              </div>
            ))}
          </Box>

          <Box className="learning-card">
            <SectionTitle eyebrow={page.priorityEyebrow} title={page.priorityTitle} />
            <ul>
              {learningPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Box>
        </Container>
      </section>
    </>
  );
}
