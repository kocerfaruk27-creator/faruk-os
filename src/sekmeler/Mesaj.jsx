import React from "react";

const Mesaj = ({ text, setText, status, setStatus, error, onSubmit }) => (
  <div className="sekme sk-mesaj">
    <div className="ms-kagit">
      <svg className="ms-pul" viewBox="0 0 80 96" aria-hidden="true">
        <rect x="3" y="3" width="74" height="90" fill="#f7efda" stroke="#cbb98e" strokeWidth="4" strokeDasharray="5 4" />
        <rect x="11" y="11" width="58" height="74" fill="#2c4a3a" />
        <path d="M40 78V42" stroke="#9dbb7d" strokeWidth="2.500" />
        <path d="M40 44C32 34 26 30 22 32M40 44C48 34 54 30 58 32M40 44V26" stroke="#9dbb7d" strokeWidth="2.500" fill="none" />
        <path d="M22 32C16 40 16 50 20 54C26 52 28 42 22 32ZM58 32C52 42 54 52 60 54C64 50 64 40 58 32ZM40 40C33 48 34 58 40 62C46 58 47 48 40 40Z" fill="#e0652c" />
      </svg>
      {status === "sent" ? (
        <div className="ms-gitti">
          <h3 className="sk-baslik">Notun bana ulaştı.</h3>
          <p>Teşekkür ederim, okuyacağım.</p>
          <button type="button" className="sk-dugme" onClick={() => setStatus("idle")}>Bir not daha yaz</button>
        </div>
      ) : (
        <form onSubmit={onSubmit}>
          <h3 className="sk-baslik">Bana not bırak</h3>
          <p>İsim yazman gerekmiyor. Bir film ya da şarkı öner, fikrini söyle ya da sadece selam ver.</p>
          <label htmlFor="not">Sevgili Faruk,</label>
          <textarea id="not" rows={7} required value={text} onChange={(e) => setText(e.target.value)} placeholder="Buradan yazmaya başla" />
          {status === "error" && <p className="ms-hata" role="alert">{error}</p>}
          <button type="submit" className="sk-dugme" disabled={status === "sending"}>{status === "sending" ? "Gönderiliyor" : "Anonim gönder"}</button>
        </form>
      )}
    </div>
  </div>
);

export default Mesaj;
