import React from "react";

const MAIL = "kocerfaruk27@gmail.com";

const Iletisim = ({ copied, onCopy, linkedin }) => (
  <div className="sk-iletisim">
    <a className="sk-dugme" href={`mailto:${MAIL}`}>E-posta gönder</a>
    {linkedin && <a className="sk-dugme is-cizgi" href="https://www.linkedin.com/in/farukkocer/" target="_blank" rel="noreferrer">LinkedIn profilim</a>}
    <button type="button" className="sk-link" onClick={onCopy}>{copied ? "Adres kopyalandı" : "E-posta adresini kopyala"}</button>
  </div>
);

export default Iletisim;
