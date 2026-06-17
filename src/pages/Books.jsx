import { useMemo, useState } from "react";
import { Box, Chip, Container, InputAdornment, Stack, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PageHero from "../components/PageHero";
import SEO from "../components/SEO";
import SectionTitle from "../components/SectionTitle";
import VisionCard from "../components/VisionCard";
import { useLanguage } from "../hooks/useLanguage";

export default function Books() {
  const { bookCategories, books, labels, pages } = useLanguage();
  const page = pages.books;
  const [category, setCategory] = useState(bookCategories[0]);
  const [query, setQuery] = useState("");
  const cards = useMemo(
    () =>
      books.filter((card) => {
        const matchesCategory = category === bookCategories[0] || card.category === category || card.title.toLowerCase().includes(category.toLowerCase());
        const matchesQuery = `${card.title} ${card.text}`.toLowerCase().includes(query.toLowerCase());
        return matchesCategory && matchesQuery;
      }),
    [bookCategories, books, category, query]
  );

  return (
    <>
      <SEO title={page.seoTitle} description={page.seoDescription} schema={{ "@context": "https://schema.org", "@type": "CollectionPage", name: page.seoTitle }} />
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} />
      <section className="page-section soft">
        <Container maxWidth="lg">
          <SectionTitle center eyebrow={page.sectionEyebrow} title={page.sectionTitle} />
          <Stack direction="row" justifyContent="center" flexWrap="wrap" gap={1.2} className="book-tabs">
            {bookCategories.map((item) => (
              <Chip key={item} label={item} onClick={() => setCategory(item)} className={category === item ? "selected" : ""} />
            ))}
          </Stack>
          <Box className="filters book-search">
            <TextField label={labels.search} value={query} onChange={(event) => setQuery(event.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }} />
          </Box>
          <Box className="book-grid">
            {cards.map((card) => (
              <VisionCard key={card.title} card={card} />
            ))}
          </Box>
        </Container>
      </section>
    </>
  );
}
