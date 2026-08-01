import { useEffect, useState } from "react";
import { Globe } from "lucide-react";

const LanguageSwitcher = () => {
  const [currentLanguage, setCurrentLanguage] = useState("en");

  useEffect(() => {
    // Check localStorage for saved language preference
    const savedLanguage = localStorage.getItem("preferredLanguage") || "en";
    setCurrentLanguage(savedLanguage);
    applyLanguage(savedLanguage);
  }, []);

  const applyLanguage = (lang: string) => {
    // Apply Google Translate if available
    const selectElement = document.querySelector(".goog-te-combo") as HTMLSelectElement;
    if (selectElement) {
      selectElement.value = lang === "ur" ? "ur" : "en";
      const event = new Event("change", { bubbles: true });
      selectElement.dispatchEvent(event);
    }
  };

  const handleLanguageChange = () => {
    const newLang = currentLanguage === "en" ? "ur" : "en";
    setCurrentLanguage(newLang);
    localStorage.setItem("preferredLanguage", newLang);

    // Reload page with new language
    setTimeout(() => {
      applyLanguage(newLang);
      // Force a reload to apply the translation
      window.location.reload();
    }, 100);
  };

  return (
    <div className="flex items-center gap-2">
      <div id="google_translate_element" style={{ display: "none" }}></div>
      <button
        onClick={handleLanguageChange}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/5 hover:bg-black/10 text-black text-sm font-bold transition-all border border-black/10 hover:border-black/20"
        title="Toggle Language / زبان تبدیل کریں"
      >
        <Globe className="w-4 h-4" />
        <span className="min-w-[35px]">{currentLanguage === "en" ? "اردو" : "EN"}</span>
      </button>
    </div>
  );
};

export default LanguageSwitcher;
