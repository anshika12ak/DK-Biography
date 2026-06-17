import { useEffect, useRef, useState } from "react";
import { Box, Button, Chip, Container, Stack, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import SectionTitle from "../components/SectionTitle";
import VisionCard from "../components/VisionCard";
import { fadeUp } from "../data/siteData";
import { useLanguage } from "../hooks/useLanguage";

function Quote({ person }) {
  return (
    <section className="quote-band">
      <Container maxWidth="md">
        <motion.blockquote variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          "{person.quote}"
          <cite>{person.name}</cite>
        </motion.blockquote>
      </Container>
    </section>
  );
}

function AnimatedStat({ value, label, index }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.5 });
  const target = Number.parseInt(value, 10);
  const suffix = value.replace(String(target), "");
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => `${Math.round(latest)}${suffix}`);

  useEffect(() => {
    if (!isInView) return undefined;
    const controls = animate(count, target, {
      duration: 1.25,
      delay: index * 0.18,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [count, index, isInView, target]);

  return (
    <motion.div
      ref={cardRef}
      className="stat-card"
      custom={index}
      initial={{ opacity: 0, y: 34, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.58, delay: index * 0.16, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="stat-sequence">{String(index + 1).padStart(2, "0")}</span>
      <motion.strong>{rounded}</motion.strong>
      <span>{label}</span>
    </motion.div>
  );
}

function Stats({ stats }) {
  return (
    <section className="stats-section">
      <Container maxWidth="lg">
        <Box className="stats-grid">
          {stats.map(([value, label], index) => (
            <AnimatedStat key={label} value={value} label={label} index={index} />
          ))}
        </Box>
      </Container>
    </section>
  );
}

function VisionPreview({ bookCategories, books, home }) {
  const [category, setCategory] = useState(bookCategories[0]);
  const cards = books.filter((card) => category === bookCategories[0] || card.category === category || card.title.toLowerCase().includes(category.toLowerCase()));

  return (
    <section className="page-section soft">
      <Container maxWidth="lg">
        <SectionTitle center eyebrow={home.discoverEyebrow} title={home.discoverTitle} />
        <Stack direction="row" justifyContent="center" flexWrap="wrap" gap={1.2} className="book-tabs">
          {bookCategories.map((item) => (
            <Chip key={item} label={item} onClick={() => setCategory(item)} className={category === item ? "selected" : ""} />
          ))}
        </Stack>
        <Box className="book-grid">
          {cards.map((card) => (
            <VisionCard key={card.title} card={card} />
          ))}
        </Box>
      </Container>
    </section>
  );
}

function ContactCta({ home, localizedPath }) {
  return (
    <section className="contact-cta">
      <Container maxWidth="lg">
        <Typography variant="h2">{home.contactCta}</Typography>
        <Button component={Link} to={localizedPath("/contact")} variant="contained">
          {home.contactButton}
        </Button>
      </Container>
    </section>
  );
}

export default function Home() {
  const { bookCategories, books, home, localizedPath, person } = useLanguage();

  return (
    <>
      <SEO
        title={home.seoTitle}
        description={person.intro}
        schema={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: person.name,
          jobTitle: person.role,
          affiliation: { "@type": "Organization", name: "Pragyarthee" },
        }}
      />
      <section className="hero">
        <Container maxWidth="xl">
          <Box className="hero-grid">
            <motion.div className="hero-portrait" initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.75 }}>
              <img src={person.portrait} alt={person.name} loading="eager" fetchPriority="high" decoding="async" />
            </motion.div>
            <motion.div className="hero-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
              <Typography variant="h1">{person.name}</Typography>
              <p>{person.intro}</p>
              <Stack direction="row" gap={1.2} flexWrap="wrap">
                <Button component={Link} to={localizedPath("/about")} variant="contained" endIcon={<ArrowForwardIcon />}>
                  {home.primaryButton}
                </Button>
                <Button component={Link} to={localizedPath("/books")} variant="outlined" startIcon={<AutoStoriesIcon />}>
                  {home.secondaryButton}
                </Button>
              </Stack>
            </motion.div>
          </Box>
        </Container>
      </section>
      <Quote person={person} />
      <Stats stats={home.stats} />
      <VisionPreview bookCategories={bookCategories} books={books} home={home} />
      <ContactCta home={home} localizedPath={localizedPath} />
    </>
  );
}
