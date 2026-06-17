import { useEffect } from "react";

export default function SEO({ title, description, schema }) {
  useEffect(() => {
    document.title = title;
    const setMeta = (name, value, property = false) => {
      const attr = property ? "property" : "name";
      let tag = document.head.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", value);
    };

    setMeta("description", description);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:type", "website", true);
    setMeta("twitter:card", "summary_large_image");

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.href;

    const old = document.getElementById("dk-schema");
    if (old) old.remove();
    const json = document.createElement("script");
    json.id = "dk-schema";
    json.type = "application/ld+json";
    json.textContent = JSON.stringify(schema);
    document.head.appendChild(json);
  }, [title, description, schema]);

  return null;
}
