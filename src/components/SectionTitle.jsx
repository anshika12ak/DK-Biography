import { Typography } from "@mui/material";
import { motion } from "framer-motion";
import { fadeUp } from "../data/siteData";

export default function SectionTitle({ eyebrow, title, text, center = false }) {
  return (
    <motion.div className={`section-title ${center ? "center" : ""}`} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
      <span>{eyebrow}</span>
      <Typography variant="h2">{title}</Typography>
      {text && <p>{text}</p>}
    </motion.div>
  );
}
