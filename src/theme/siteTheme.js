import { createTheme } from "@mui/material/styles";

const C = {
  primary: "#5B5FC7",
  primaryDark: "#393C9A",
  ink: "#24263B",
  paper: "#F7F8FF",
};

export const siteTheme = createTheme({
  palette: {
    primary: { main: C.primary, dark: C.primaryDark },
    secondary: { main: "#8BC7F7" },
    background: { default: C.paper, paper: "#FFFFFF" },
    text: { primary: C.ink, secondary: "#646985" },
  },
  typography: {
    fontFamily: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    fontSize: 16,
    h1: { fontFamily: "'Lora', Georgia, serif", fontWeight: 700 },
    h2: { fontFamily: "'Lora', Georgia, serif", fontWeight: 700 },
    h3: { fontFamily: "'Lora', Georgia, serif", fontWeight: 700 },
    h4: { fontFamily: "'Lora', Georgia, serif", fontWeight: 700 },
    h5: { fontFamily: "'Lora', Georgia, serif", fontWeight: 700 },
    button: { fontWeight: 700, textTransform: "none" },
  },
  shape: { borderRadius: 8 },
});
