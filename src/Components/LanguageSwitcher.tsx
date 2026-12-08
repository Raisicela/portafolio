import { useLanguage } from "../LanguageContext";

const LanguageSwitcher = () => {
  const { language, setLanguage, copy } = useLanguage();

  return (
    <label
      htmlFor="language-switcher"
      className="fixed right-4 top-4 z-50 rounded-lg border border-slate-600 bg-[#030718] px-3 py-2 text-sm text-slate-200 shadow-lg"
    >
      <span className="sr-only">{copy.language}</span>
      <select
        id="language-switcher"
        aria-label={copy.language}
        value={language}
        onChange={(event) => {
          const selectedLanguage = event.currentTarget.value;
          if (selectedLanguage === "en" || selectedLanguage === "es") {
            setLanguage(selectedLanguage);
          }
        }}
        className="cursor-pointer bg-transparent text-inherit focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
      >
        <option className="bg-[#030718]" value="en">
          English
        </option>
        <option className="bg-[#030718]" value="es">
          Español
        </option>
      </select>
    </label>
  );
};

export default LanguageSwitcher;
