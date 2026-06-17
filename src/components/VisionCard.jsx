import { Button, Card, CardContent, Chip, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { fadeUp } from "../data/siteData";
import { useLanguage } from "../hooks/useLanguage";

export default function VisionCard({ card }) {
  const { labels, localizedPath, person } = useLanguage();

  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      <Card className="feature-card">
        <img
          src={card.image}
          alt={card.title}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: card.imagePosition || "center" }}
        />
        <CardContent>
          <Chip label={card.category} size="small" />
          <Typography variant="h5">{card.title}</Typography>
          <span className="card-author">{labels.by} {person.name}</span>
          <p>{card.text}</p>
          <Button component={Link} to={localizedPath("/books")} endIcon={<ArrowForwardIcon />}>
            {labels.readMore}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
