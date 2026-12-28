import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";

const WORD_ANSWERS = [
  "DENİZ", "KİTAP", "DÜNYA", "ŞEHİR", "YOLCU", "BULUT", "BAHAR", "KUMRU", "KEDER", "NEFES",
  "ORMAN", "KAHVE", "SABAH", "GÜLÜŞ", "GÜNEŞ", "MASAL", "SEVGİ", "DURAK", "BİLGİ", "KUZEY",
  "YILDIZ", "YAĞMUR", "RÜZGAR", "KALEM", "ÇİÇEK", "DENGE", "UMUT", "ZAMAN", "HAYAL", "DOST",
].filter((w) => w.length === 5);

const Kelime = () => {
  const [answer, setAnswer] = useState(
    () => WORD_ANSWERS[Math.floor(Math.random() * WORD_ANSWERS.length)]
  );
  const [guesses, setGuesses] = useState([]);
  const [current, setCurrent] = useState("");
  const [notice, setNotice] = useState("5 harfli bir kelime yaz.");
  const [finished, setFinished] = useState(false);
  const [round, setRound] = useState(0);

  const keyStatus = {};
  guesses.forEach((g) =>
    [...g].forEach((ch, i) => {
      const status = ch === answer[i] ? "correct" : answer.includes(ch) ? "present" : "absent";
      const priority = { absent: 1, present: 2, correct: 3 };
      if (!keyStatus[ch] || priority[status] > priority[keyStatus[ch]]) keyStatus[ch] = status;
    })
  );

  const submit = () => {
    if (finished) return;
    if (current.length !== 5) {
      setNotice("5 harfi tamamla.");
      return;
    }

    const next = [...guesses, current];
    setGuesses(next);
    setCurrent("");

    if (current === answer) {
      setFinished(true);
      setNotice(`Tebrikler! ${next.length} denemede "${answer}" kelimesini buldun.`);
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.6 },
      });
    } else if (next.length === 6) {
      setFinished(true);
      setNotice(`Bu turun kelimesi "${answer}" idi. Tekrar oynamak ister misin?`);
    } else {
      const yerinde = [...current].filter((c, i) => c === answer[i]).length;
      const var_ = [...new Set(current)].filter((c) => answer.includes(c) && [...current].every((x, i) => x !== c || answer[i] !== c)).length;
      setNotice(yerinde + var_ === 0 ? "Bu harflerin hiçbiri kelimede yok." : `${yerinde} harf yerinde, ${var_} harf başka yerde.`);
    }
  };

  const addLetter = (ch) => {
    if (!finished && current.length < 5) {
      setCurrent((v) => v + ch);
    }
  };
  const removeLetter = () => {
    if (!finished) {
      setCurrent((v) => v.slice(0, -1));
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Enter") {
        e.preventDefault();
        submit();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        removeLetter();
      } else if (/^[a-zA-ZçğıİöşüÇĞÖŞÜ]$/.test(e.key)) {
        const upperTr = e.key.toLocaleUpperCase("tr-TR");
        if (upperTr.length === 1) addLetter(upperTr);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const reset = () => {
    setAnswer(WORD_ANSWERS[Math.floor(Math.random() * WORD_ANSWERS.length)]);
    setGuesses([]);
    setCurrent("");
    setFinished(false);
    setNotice("Yeni kelime hazır.");
    setRound((v) => v + 1);
  };

  const rows = Array.from({ length: 6 }, (_, r) =>
    r < guesses.length ? guesses[r] : r === guesses.length ? current : ""
  );
  const statusFor = (word, i) =>
    word[i] === answer[i] ? "correct" : answer.includes(word[i]) ? "present" : "absent";

  const keyboard = [
    ["E", "R", "T", "Y", "U", "I", "O", "P", "Ğ", "Ü"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ş", "İ"],
    ["Z", "C", "V", "B", "N", "M", "Ö", "Ç"],
  ];

  return (
    <div className="sekme sk-kelime">
      <p className="kl-hak">{finished ? "Tur bitti" : `${6 - guesses.length} hakkın var`}</p>
      <div className="kl-tahta" role="group" aria-label="Kelime tahmin tahtası">
        {rows.map((word, r) =>
          Array.from({ length: 5 }, (_, i) => (
            <span key={`${round}-${r}-${i}`} className={`kl-tas ${r < guesses.length ? `is-${statusFor(word, i)}` : word[i] ? "is-dolu" : ""}`} style={{ "--i": i }}>
              {word[i] || ""}
            </span>
          ))
        )}
      </div>
      <p className="kl-mesaj" aria-live="polite">{notice}</p>
      {finished ? (
        <button type="button" className="sk-dugme" onClick={reset}>Yeni kelime oyna</button>
      ) : (
        <div className="kl-klavye">
          {keyboard.map((row, i) => (
            <div key={i}>
              {i === 2 && <button type="button" className="is-genis" onClick={submit}>Gir</button>}
              {row.map((ch) => (
                <button key={ch} type="button" className={keyStatus[ch] ? `is-${keyStatus[ch]}` : ""} onClick={() => addLetter(ch)}>{ch}</button>
              ))}
              {i === 2 && <button type="button" className="is-genis" onClick={removeLetter}>Sil</button>}
            </div>
          ))}
        </div>
      )}
      <p className="kl-anahtar"><i className="is-correct" /> Yerinde <i className="is-present" /> Başka yerde <i className="is-absent" /> Yok</p>
    </div>
  );
};

export default Kelime;
