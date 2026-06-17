import { Box, Container } from "@mui/material";
import PageHero from "../components/PageHero";
import SEO from "../components/SEO";
import SectionTitle from "../components/SectionTitle";
import { useLanguage } from "../hooks/useLanguage";

export default function About() {
  const { pages, person } = useLanguage();
  const page = pages.about;

  return (
    <>
      <SEO title={page.seoTitle} description={page.seoDescription} schema={{ "@context": "https://schema.org", "@type": "AboutPage", name: page.seoTitle }} />
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        text={page.text}
        image={person.portrait}
        imageAlt={person.name}
        imagePosition="center 18%"
      />
      <section className="page-section">
        <Container maxWidth="lg">
          {page.bioParagraphs && (
            <Box className="about-bio">
              <SectionTitle eyebrow={page.bioEyebrow} title={page.bioTitle} />
              <div className="about-copy">
                {page.bioParagraphs.map((paragraph, index) => (
                  <div key={paragraph}>
                    <p>{paragraph}</p>
                    {index === 1 && page.bioCredentials && (
                      <div className="about-credentials">
                        <h3>{page.bioCredentialsTitle}</h3>
                        <ul>
                          {page.bioCredentials.map((credential) => (
                            <li key={credential.institution}>
                              <strong>{credential.institution}</strong>
                              <span>{credential.program}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Box>
          )}
        </Container>
      </section>
    </>
  );
}
