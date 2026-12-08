import React from "react";
import { useLanguage } from "../LanguageContext";

const About = () => {
  const { copy } = useLanguage();

  return (
    <section id="about">
      <h2 className="text-white uppercase font-poppins text-2xl font-semibold text-left mt-16 tracking-tight">
        {copy.about.title}
      </h2>
      <p className="text-slate-400 font-poppins text-md text-left mt-4">
        {copy.about.paragraphs[0]}
      </p>
      <br />
      <p className="text-slate-400 font-poppins text-md text-left mt-4">
        {copy.about.paragraphs[1]}
      </p>
    </section>
  );
};

export default About;
