import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import Layout from "./components/Layout";
import About from "./pages/About";
import Activities from "./pages/Activities";
import Articles from "./pages/Articles";
import AwardsCertifications from "./pages/AwardsCertifications";
import Books from "./pages/Books";
import Contact from "./pages/Contact";
import Donate from "./pages/Donate";
import Gallery from "./pages/Gallery";
import Goals from "./pages/Goals";
import Home from "./pages/Home";
import Links from "./pages/Links";
import { siteTheme } from "./theme/siteTheme";
import "./App.css";
import "./motion.css";
import "./final-theme.css";

export default function App() {
  return (
    <ThemeProvider theme={siteTheme}>
      <CssBaseline />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hi" element={<Home />} />
            <Route path="/hi/about" element={<About />} />
            <Route path="/hi/books" element={<Books />} />
            <Route path="/hi/articles" element={<Articles />} />
            <Route path="/hi/gallery" element={<Gallery />} />
            <Route path="/hi/awards-certifications" element={<AwardsCertifications />} />
            <Route path="/hi/goals" element={<Goals />} />
            <Route path="/hi/links" element={<Links />} />
            <Route path="/hi/activities" element={<Activities />} />
            <Route path="/hi/contact" element={<Contact />} />
            <Route path="/hi/donate" element={<Donate />} />
            <Route path="/about" element={<About />} />
            <Route path="/books" element={<Books />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/awards-certifications" element={<AwardsCertifications />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/links" element={<Links />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}
