import { TRAITS, SPRITES } from "./zodiac";

export default function HoroscopeResult({ name, sign, horoscope }) {
  return (
    <section className="card card-result">
      <div className="card-header card-header--center">
        <h2 className="card-title">Tu signo</h2>
        <p className="subtitle">Tu panorama para hoy</p>
      </div>

      {sign ? (
        <div className="sign-row">
          <div className="sign-avatar">
            <img src={SPRITES[sign.key]} alt={sign.name} />
          </div>

          <div className="sign-details">
            <p className="sign-name">
              {sign.name} {sign.emoji}
            </p>
            <p className="label small">Rasgos generales</p>
            <p className="traits">{TRAITS[sign.key]}</p>
          </div>
        </div>
      ) : (
        <div className="empty">Ingresa tu fecha para calcular el signo.</div>
      )}

      <div className="reading">
        <p className="label small">
          {name ? `${name}, este es tu horoscopo de hoy:` : "Horoscopo de hoy:"}
        </p>
        <p className="text">
          {horoscope || "Completa tus datos para ver tu lectura."}
        </p>
      </div>
    </section>
  );
}
