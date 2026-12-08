import React from "react";
import { useLanguage } from "../LanguageContext";

const Footer = () => {
  const { copy } = useLanguage();

  return (
    <footer>
      <p className="max-w-max pb-3 text-left text-sm text-slate-500 sm:pb-0 mt-10">
        {copy.footer}
      </p>
    </footer>
  );
};

export default Footer;
