import { Box, Chip, Container } from "@mui/material";
import PageHero from "../components/PageHero";
import SEO from "../components/SEO";
import SectionTitle from "../components/SectionTitle";
import { useLanguage } from "../hooks/useLanguage";

export default function Gallery() {
  const { galleryItems, pages } = useLanguage();
  const page = pages.gallery;

  return (
    <>
      <SEO title={page.seoTitle} description={page.seoDescription} schema={{ "@context": "https://schema.org", "@type": "ImageGallery", name: page.seoTitle }} />
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} />
      <section className="page-section">
        <Container maxWidth="lg">
          <SectionTitle center eyebrow={page.sectionEyebrow} title={page.sectionTitle} />
          <Box className="gallery-grid">
            {galleryItems.map((item, index) => (
              <figure className={`gallery-item gallery-item-${index + 1}`} key={item.title}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.imagePosition || "center" }}
                />
                <figcaption>
                  <Chip label={item.category} size="small" />
                  <h3>{item.title}</h3>
                </figcaption>
              </figure>
            ))}
          </Box>
        </Container>
      </section>
    </>
  );
}
