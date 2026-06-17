import { Container, Typography } from "@mui/material";

export default function PageHero({ eyebrow, title, text, image, imageAlt = "", imagePosition = "center" }) {
  if (image) {
    return (
      <section className="page-hero page-hero-with-image">
        <Container maxWidth="lg" className="page-hero-grid">
          <div className="page-hero-copy">
            <span>{eyebrow}</span>
            <Typography variant="h1">{title}</Typography>
            {text && <p>{text}</p>}
          </div>
          <div className="page-hero-image">
            <img src={image} alt={imageAlt} style={{ objectPosition: imagePosition }} loading="eager" fetchPriority="high" decoding="async" />
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="page-hero">
      <Container maxWidth="lg">
        <span>{eyebrow}</span>
        <Typography variant="h1">{title}</Typography>
        {text && <p>{text}</p>}
      </Container>
    </section>
  );
}
