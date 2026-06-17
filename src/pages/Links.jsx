import { useMemo, useState } from "react";
import { Box, Chip, Container, InputAdornment, TextField } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import SearchIcon from "@mui/icons-material/Search";
import PageHero from "../components/PageHero";
import SEO from "../components/SEO";
import { useLanguage } from "../hooks/useLanguage";

export default function Links() {
  const { importantLinks, labels, pages } = useLanguage();
  const page = pages.links;
  const [query, setQuery] = useState("");
  const links = useMemo(
    () => importantLinks.filter((item) => `${item.title} ${item.type} ${item.text}`.toLowerCase().includes(query.toLowerCase())),
    [importantLinks, query]
  );

  return (
    <>
      <SEO title={page.seoTitle} description={page.seoDescription} schema={{ "@context": "https://schema.org", "@type": "WebPage", name: page.seoTitle }} />
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} />
      <section className="page-section">
        <Container maxWidth="lg">
          <Box className="filters">
            <TextField label={labels.searchLinks} value={query} onChange={(event) => setQuery(event.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }} />
          </Box>
          <Box className="mini-grid">
            {links.map((item) => (
              <a className="mini-panel link-panel" href={item.href} target="_blank" rel="noreferrer" key={item.title}>
                <Chip icon={<OpenInNewIcon />} label={item.type} size="small" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </a>
            ))}
          </Box>
        </Container>
      </section>
    </>
  );
}
