import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://glasscorporation.com";
  const lastMod = new Date();

  return [
    { url: base,                               lastModified: lastMod, changeFrequency: "monthly", priority: 1.0 },
    { url: `${base}/about`,                    lastModified: lastMod, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services`,                 lastModified: lastMod, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services/storefronts`,     lastModified: lastMod, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/curtain-walls`,   lastModified: lastMod, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/glass-walls`,     lastModified: lastMod, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/mirrors`,         lastModified: lastMod, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/portfolio`,                lastModified: lastMod, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`,                  lastModified: lastMod, changeFrequency: "yearly",  priority: 0.9 },
  ];
}
