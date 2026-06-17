import { useEffect, useState } from "react";
import { AppBar, Box, Button, Container, Drawer, IconButton, Menu, MenuItem, Stack, Toolbar } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";
import Footer from "./Footer";

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const [linksAnchor, setLinksAnchor] = useState(null);
  const [languageAnchor, setLanguageAnchor] = useState(null);
  const { pathname } = useLocation();
  const { importantLinks, labels, language, languageLinks, localizedPath, navItems, person } = useLanguage();
  const currentLanguage = languageLinks.find(([, , code]) => code === language) || languageLinks[0];
  const isLinksMenuOpen = Boolean(linksAnchor);
  const isLanguageMenuOpen = Boolean(languageAnchor);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setOpen(false);
    setLinksAnchor(null);
    setLanguageAnchor(null);
  }, [pathname]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const selector = [
      ".page-hero-copy",
      ".page-hero-image",
      ".section-title",
      ".about-copy > div",
      ".feature-card",
      ".mini-panel",
      ".award-card",
      ".gallery-item",
      ".spectrum-row",
      ".learning-card",
      ".contact-form",
      ".contact-side",
      ".donate-card",
      ".media-feature",
      ".contact-cta > .MuiContainer-root",
    ].join(",");

    let observer;
    let revealFallback;
    const frame = window.requestAnimationFrame(() => {
      const elements = Array.from(document.querySelectorAll(selector));
      elements.forEach((element, index) => {
        element.classList.add("scroll-reveal");
        element.style.setProperty("--reveal-delay", `${(index % 6) * 90}ms`);
      });

      if (reducedMotion || !("IntersectionObserver" in window)) {
        elements.forEach((element) => element.classList.add("is-revealed"));
        return;
      }

      elements.forEach((element) => {
        const bounds = element.getBoundingClientRect();
        if (bounds.top < window.innerHeight * 0.96 && bounds.bottom > 0) {
          element.classList.add("is-revealed");
        }
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8%", threshold: 0.12 }
      );

      elements.filter((element) => !element.classList.contains("is-revealed")).forEach((element) => observer.observe(element));
      revealFallback = window.setTimeout(() => {
        elements.forEach((element) => element.classList.add("is-revealed"));
      }, 1200);
    });

    const imageFrame = window.requestAnimationFrame(() => {
      const images = Array.from(document.querySelectorAll("main img"));
      images.forEach((image, index) => {
        image.classList.add("site-image-transition");
        image.classList.add("image-visible");
        image.style.setProperty("--image-delay", `${(index % 6) * 90}ms`);

        const host = image.closest(
          ".hero-portrait, .page-hero-image, .feature-card, .gallery-item, .award-card, .team-card, .feature-band"
        );
        host?.classList.add("image-effect-host");
      });

    });

    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(imageFrame);
      window.clearTimeout(revealFallback);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <Box className="site-shell">
      <AppBar elevation={0} className="site-header">
        <Container maxWidth="xl">
          <Toolbar disableGutters className="site-toolbar">
            <Link to={localizedPath("/")} className="brand-mark">
              <span>{person.name}</span>
            </Link>

            <Stack direction="row" spacing={0.2} className="desktop-nav">
              {navItems.map(([label, to]) => (
                <NavLink key={to} to={localizedPath(to)} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
                  {label}
                </NavLink>
              ))}
              <Button
                className="header-dropdown-select"
                onClick={(event) => setLinksAnchor(event.currentTarget)}
                endIcon={<ExpandMoreIcon />}
                aria-haspopup="menu"
                aria-expanded={isLinksMenuOpen ? "true" : undefined}
              >
                Important Links
              </Button>
              <Button
                className="language-select"
                onClick={(event) => setLanguageAnchor(event.currentTarget)}
                endIcon={<ExpandMoreIcon />}
                aria-haspopup="menu"
                aria-expanded={isLanguageMenuOpen ? "true" : undefined}
              >
                {currentLanguage[3] && <span className="flag-icon">{currentLanguage[3]}</span>}
                <span>{currentLanguage[0]}</span>
              </Button>
            </Stack>

            <IconButton className="mobile-menu-btn" onClick={() => setOpen(true)} aria-label={labels.openMenu}>
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box className="mobile-drawer">
          <IconButton onClick={() => setOpen(false)} aria-label={labels.closeMenu} className="drawer-close">
            <CloseIcon />
          </IconButton>
          {navItems.map(([label, to]) => (
            <NavLink key={to} to={localizedPath(to)} className="mobile-nav-item">
              {label}
            </NavLink>
          ))}
          <Button
            className="mobile-nav-dropdown"
            onClick={(event) => setLinksAnchor(event.currentTarget)}
            endIcon={<ExpandMoreIcon />}
            aria-haspopup="menu"
            aria-expanded={isLinksMenuOpen ? "true" : undefined}
          >
            Important Links
          </Button>
          <Button
            className="language-select mobile-language-select"
            onClick={(event) => setLanguageAnchor(event.currentTarget)}
            endIcon={<ExpandMoreIcon />}
            aria-haspopup="menu"
            aria-expanded={isLanguageMenuOpen ? "true" : undefined}
          >
            {currentLanguage[3] && <span className="flag-icon">{currentLanguage[3]}</span>}
            <span>{currentLanguage[0]}</span>
          </Button>
        </Box>
      </Drawer>

      <Menu
        anchorEl={linksAnchor}
        open={isLinksMenuOpen}
        onClose={() => setLinksAnchor(null)}
        MenuListProps={{ className: "language-menu important-links-menu" }}
      >
        {importantLinks.map((item) => (
          <MenuItem
            key={item.title}
            component="a"
            href={item.href}
            target="_blank"
            rel="noreferrer"
            onClick={() => setLinksAnchor(null)}
            className="language-option"
          >
            <span>{item.title}</span>
          </MenuItem>
        ))}
      </Menu>

      <Menu
        anchorEl={languageAnchor}
        open={isLanguageMenuOpen}
        onClose={() => setLanguageAnchor(null)}
        MenuListProps={{ className: "language-menu" }}
      >
        {languageLinks.map(([label, to, code, flag]) => (
          <MenuItem
            key={code}
            component={Link}
            to={to}
            selected={language === code}
            onClick={() => setLanguageAnchor(null)}
            className="language-option"
          >
            {flag && <span className="flag-icon">{flag}</span>}
            <span>{label}</span>
          </MenuItem>
        ))}
      </Menu>

      <main key={pathname} className="route-content">{children}</main>
      <Footer />
    </Box>
  );
}
