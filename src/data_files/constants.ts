import ogImageSrc from "@images/home-image.png";
import company1 from "@images/company1.png";
import company2 from "@images/company2.png";
import company3 from "@images/company3.png";
import company4 from "@images/company4.png";

export const SITE = {
  title: "YantriX",
  tagline: "Top-quality Hardware Tools",
  description:
    "YantriX offers top-tier hardware tools and expert construction services to meet all your project needs. Start exploring and contact our sales team for superior quality and reliability.",
  description_short:
    "YantriX offers top-tier hardware tools and expert construction services to meet all your project needs.",
  url: "https://screwfast.uk",
  author: "Emil Gulamov",
};

export const SEO = {
  title: SITE.title,
  description: SITE.description,
  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    inLanguage: "en-US",
    "@id": SITE.url,
    url: SITE.url,
    name: SITE.title,
    description: SITE.description,
    isPartOf: {
      "@type": "WebSite",
      url: SITE.url,
      name: SITE.title,
      description: SITE.description,
    },
  },
};

export const OG = {
  locale: "en_US",
  type: "website",
  url: SITE.url,
  title: `${SITE.title}: : Hardware Tools & Construction Services`,
  description:
    "Equip your projects with YantriX's top-quality hardware tools and expert construction services. Trusted by industry leaders, YantriX offers simplicity, affordability, and reliability. Experience the difference with user-centric design and cutting-edge tools. Start exploring now!",
  image: ogImageSrc,
};

export const partnersData = [
  {
    src: company4,
    alt: "SolidWorks",
    name: "SolidWorks",
    href: "https://www.solidworks.com/",
  },
  {
    src: company1,
    alt: "Ansys",
    name: "Ansys",
    href: "https://www.ansys.com/",
  },
  {
    src: company2,
    alt: "ROS",
    name: "ROS",
    href: "https://www.ros.org/",
  },
  {
    src: company3,
    alt: "Orca Slicer",
    name: "Orca Slicer",
    href: "https://orca-slicer.com/",
  },
];
