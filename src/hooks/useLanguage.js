import { useLocation } from "react-router-dom";
import { languageContent } from "../data/siteData";

export const stripLanguagePrefix = (pathname) => {
  if (pathname === "/hi") return "/";
  if (pathname.startsWith("/hi/")) return pathname.slice(3) || "/";
  return pathname || "/";
};

export const withLanguagePrefix = (path, language) => {
  const cleanPath = path === "/" ? "" : path;
  return language === "hi" ? `/hi${cleanPath}` : path || "/";
};

export function useLanguage() {
  const { pathname } = useLocation();
  const language = pathname === "/hi" || pathname.startsWith("/hi/") ? "hi" : "en";
  const basePath = stripLanguagePrefix(pathname);
  const content = languageContent[language];

  const localizedPath = (path) => withLanguagePrefix(path, language);
  const switchPath = (nextLanguage) => withLanguagePrefix(basePath, nextLanguage);
  const languageLinks = [
    [languageContent.en.languageName, switchPath("en"), "en", ""],
    [languageContent.hi.languageName, switchPath("hi"), "hi", ""],
  ];

  return { ...content, basePath, language, languageLinks, localizedPath };
}
