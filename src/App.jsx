import { useMemo, useState } from "react";
import "./App.css";
import HoroscopeForm from "./components/HoroscopeForm";
import HoroscopeResult from "./components/HoroscopeResult";
import { dateToMD, getZodiac, buildDailyHoroscope } from "./components/zodiac";
import ReloadPrompt from "./components/ReloadPrompt";

export default function App() {
  const [name, setName] = useState("");
  const [birth, setBirth] = useState("");

  const md = useMemo(() => dateToMD(birth), [birth]);
  const sign = useMemo(() => getZodiac(md), [md]);
  const horoscope = useMemo(
    () => (sign ? buildDailyHoroscope(sign.key, name || "") : ""),
    [sign, name]
  );

  return (
    <div className="page">
      <h1>🌠 Descubre lo que los astros dicen sobre ti 🌌</h1>
      <div className="container">
        <HoroscopeForm name={name} setName={setName} birth={birth} setBirth={setBirth} />
        <HoroscopeResult name={name} sign={sign} horoscope={horoscope} />
      </div>
      <ReloadPrompt></ReloadPrompt>
      <footer className="footer">
        Hecho por Andy :)
      </footer>
    </div>
  );
}
