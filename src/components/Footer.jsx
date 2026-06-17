import { Box, Container } from "@mui/material";
import { Link } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";

export default function Footer() {
  const { labels, localizedPath, navItems, person } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Container maxWidth="lg">
        <Box className="footer-grid">
          <div>
            <h2>{person.name}</h2>
            <p>{person.intro}</p>
          </div>
          <div>
            <h3>{labels.quickLinks}</h3>
            {navItems.slice(1, 6).map(([label, to]) => (
              <Link key={to} to={localizedPath(to)}>{label}</Link>
            ))}
          </div>
          <div>
            <h3>{labels.follow}</h3>
            <a href="https://www.facebook.com/yogacharyadhananjayakumar">Facebook</a>
            <a href="https://x.com/Pragyalay1">Instagram</a>
            <a href="https://youtube.com/@yogacharyadhananjayakumar?si=80NGK0Su7QU4rixt">YouTube</a>
          </div>
        </Box>
        <div className="footer-bottom">
          <p className="copyright">&copy; {currentYear} Dhananjaya Kumar. All Rights Reserved.</p>
          <p className="design-credit">
            Designed by{" "}
            <a href="https://www.mithilasoftech.com/" target="_blank" rel="noreferrer">
              Mithila Softech
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
