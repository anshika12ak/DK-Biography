import { Button, Container, Stack, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SEO from "../components/SEO";
import { useLanguage } from "../hooks/useLanguage";

export default function Donate() {
  const { localizedPath, pages } = useLanguage();
  const page = pages.donate;

  return (
    <>
      <SEO title={page.seoTitle} description={page.seoDescription} schema={{ "@context": "https://schema.org", "@type": "DonateAction", recipient: { "@type": "Organization", name: "Pragyarthee" } }} />
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} />
      <section className="page-section donate-section">
        <Container maxWidth="md">
          <div className="donate-card">
            <VolunteerActivismIcon />
            <Typography variant="h3">{page.cardTitle}</Typography>
            <p>{page.cardText}</p>
            <Stack direction="row" gap={1.2} justifyContent="center" flexWrap="wrap">
              <Button href="https://pragyarthee.org/donate" target="_blank" variant="contained" endIcon={<OpenInNewIcon />}>
                {page.originalButton}
              </Button>
              <Button component={Link} to={localizedPath("/contact")} variant="outlined">
                {page.contactButton}
              </Button>
            </Stack>
          </div>
        </Container>
      </section>
    </>
  );
}
