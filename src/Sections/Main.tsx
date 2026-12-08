import React from "react";
import Presentation from "../Components/Presentation";
import Media from "../Components/Media";
import { MediaItem } from "../Components/Media";
import ASSETS from "../assets";
import NavbarWeb from "../Components/NavbarWeb";
import Footer from "./Footer";
import { Avatar } from "../Components/Avatar";
import { useLanguage } from "../LanguageContext";

const MEDIA_ITEMS: MediaItem[] = [
  {
    url: "https://github.com/Raisicela",
    alt: "Github",
    image: ASSETS.GITHUB,
  },
  {
    url: "https://www.linkedin.com/in/raisa-marilyn-guayasamín-pico",
    alt: "Linkedin",
    image: ASSETS.LINKEDIN,
  },
  {
    url: "mailto:raisa.marilyn1993@gmail.com",
    alt: "Mail",
    image: ASSETS.GMAIL,
  },
];

const Main = () => {
  const { copy } = useLanguage();

  return (
    <section id="main">
      <div className="flex justify-center">
        {/* <h1 className="text-white">avatar</h1> */}
        <Avatar />
      </div>
      <Presentation
        image={ASSETS.LOGO}
        title={copy.main.title}
        subtitle={copy.main.subtitle}
        description={copy.main.description}
      />
      <NavbarWeb />
      <Media items={MEDIA_ITEMS} />

      <div className="max-h-2">
        <Footer />
      </div>
    </section>
  );
};

export default Main;
