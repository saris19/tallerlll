"use client";

import { useState } from "react";

export default function Page() {
  const [language, setLanguage] = useState("English");
  const [theme, setTheme] = useState("Light");
  const [accentColor, setAccentColor] = useState("blue-600");
  const [reduceMotion, setReduceMotion] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [highQualityPhoto, setHighQualityPhoto] = useState(false);

  const accentColors = [
    { class: "bg-red-500", value: "red-500" },
    { class: "bg-yellow-400", value: "yellow-400" },
    { class: "bg-green-500", value: "green-500" },
    { class: "bg-blue-600", value: "blue-600" },
    { class: "bg-purple-500", value: "purple-500" },
    { class: "bg-pink-500", value: "pink-500" },
  ];

  const resetToDefault = () => {
    setLanguage("English");
    setTheme("Light");
    setAccentColor("blue-600");
    setReduceMotion(true);
    setAutoPlay(true);
    setHighQualityPhoto(false);
  };

  const savePreferences = () => {
    console.log("Preferencias guardadas:", {
      language,
      theme,
      accentColor,
      reduceMotion,
      autoPlay,
      highQualityPhoto,
    });
    alert("¡Preferencias guardadas con éxito!");
  };

  return (
    <main className="min-h-screen bg-gray-200 flex flex-col">
      <section className="flex flex-col bg-white rounded-3xl shadow-2xl p-6 max-w-2xl mx-auto my-auto">
        {/* Header */}
        <header className="flex flex-col order-1 mb-6">
          <h1 className="text-3xl font-bold text-black">Appearance</h1>
          <p className="text-gray-400">
            Set or customize your preferences for the system
          </p>
        </header>

        {/* Language */}
        <div className="grid grid-cols-2 border-b border-gray-100 order-2 pb-4">
          <div className="flex flex-col">
            <h2 className="text-lg font-semibold text-black">Language</h2>
            <p className="text-sm text-gray-400">
              Select the language of the platform
            </p>
          </div>
          <div className="flex flex-row-reverse">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-black"
            >
              <option>English</option>
              <option>Español</option>
              <option>Français</option>
              <option>Deutsch</option>
            </select>
          </div>
        </div>

        {/* Interface theme */}
        <div className="flex flex-col border-b border-gray-100 order-3 py-6">
          <h2 className="text-lg font-semibold text-black">Interface theme</h2>
          <p className="text-sm text-gray-400 mb-4">
            Customize your application appearance
          </p>

          <div className="flex flex-wrap">
            {["Auto", "Light", "Dark"].map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className="flex flex-col items-center m-2"
              >
                <div
                  className={`w-32 h-20 border-2 rounded-xl ${
                    theme === t ? "border-blue-500" : "border-gray-200"
                  }`}
                />
                <span
                  className={`mt-2 text-sm font-medium ${
                    theme === t ? "text-blue-500" : "text-gray-600"
                  }`}
                >
                  {t}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Accent color */}
        <div className="flex flex-col border-b border-gray-100 order-4 py-6">
          <h2 className="text-lg font-semibold text-black">Accent color</h2>
          <p className="text-sm text-gray-400 mb-4">
            Pick your platform's main color
          </p>
          <div className="flex flex-wrap">
            {accentColors.map((color) => (
              <button
                key={color.value}
                onClick={() => setAccentColor(color.value)}
                className={`w-8 h-8 rounded-full m-1 ${color.class} ${
                  accentColor === color.value
                    ? "ring-2 ring-offset-2 ring-gray-300"
                    : ""
                }`}
              />
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-col order-5 py-6">
          {[
            {
              label: "Reduce motion",
              value: reduceMotion,
              setter: setReduceMotion,
            },
            {
              label: "Auto play",
              value: autoPlay,
              setter: setAutoPlay,
            },
            {
              label: "High quality photo",
              value: highQualityPhoto,
              setter: setHighQualityPhoto,
            },
          ].map((toggle, i) => (
            <div key={i} className="flex flex-row justify-between my-2">
              <span className="text-gray-700 font-medium">{toggle.label}</span>
              <button onClick={() => toggle.setter(!toggle.value)}>
                <div
                  className={`w-12 h-6 rounded-full flex ${
                    toggle.value ? "bg-blue-600" : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full shadow ${
                      toggle.value ? "ml-6" : "ml-0.5"
                    }`}
                  />
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Footer buttons */}
        <div className="flex flex-row justify-between order-6 pt-6">
          <button
            onClick={resetToDefault}
            className="text-gray-500 font-medium"
          >
            Reset to default
          </button>
          <div className="flex flex-row">
            <button className="px-6 py-2 text-gray-600 font-medium">
              Cancel
            </button>
            <button
              onClick={savePreferences}
              className="px-6 py-2 text-white font-medium bg-blue-600 ml-2"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}






