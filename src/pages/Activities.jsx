import { Box, Chip, Container, Typography } from "@mui/material";
import PlayArrowOutlinedIcon from "@mui/icons-material/PlayArrowOutlined";
import PageHero from "../components/PageHero";
import SEO from "../components/SEO";
import VisionCard from "../components/VisionCard";
import { useLanguage } from "../hooks/useLanguage";

export default function Activities() {
  const { activityCards, labels, pages } = useLanguage();
  const page = pages.activities;

  return (
    <>
      <SEO title={page.seoTitle} description={page.seoDescription} schema={{ "@context": "https://schema.org", "@type": "WebPage", name: page.seoTitle }} />
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} />
      <section className="page-section">
        <Container maxWidth="lg">
          <Box className="card-grid">
            {activityCards.map((card) => (
              <VisionCard key={card.title} card={{ ...card, category: labels.activity }} />
            ))}
          </Box>
          <Box className="media-feature">
            <iframe title="Dhananjaya Kumar media" src="https://www.youtube.com/embed?listType=user_uploads&list=yogacharyadhananjayakumar" allowFullScreen />
            <div>
              <Chip icon={<PlayArrowOutlinedIcon />} label={labels.featuredMedia} />
              <Typography variant="h3">{page.mediaTitle}</Typography>
              <p>{page.mediaText}</p>
            </div>
          </Box>
        </Container>
      </section>
    </>
  );
}
