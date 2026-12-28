import React, { useEffect, useRef } from "react";

// Proje tanıtım videosu. Açılınca kendiliğinden başlar; Esc, Kapat ya da boşluğa dokunmak kapatır.
const TanitimVideo = ({ project, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    const kutu = ref.current;
    if (!kutu.open) kutu.showModal();
  }, []);

  const kapat = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="tv-kutu"
      aria-label={`${project.title} tanıtım videosu`}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) kapat(); }}
      // Sitenin kendi kısayolları (Esc, 1-9) video açıkken karışmasın
      onKeyDown={(e) => e.stopPropagation()}
      data-lenis-prevent
    >
      <div className="tv-ust">
        <h2>{project.title}</h2>
        <button type="button" onClick={kapat}>Kapat</button>
      </div>
      <video src={project.video.src} poster={project.video.poster} width="1080" height="1350" controls autoPlay playsInline />
    </dialog>
  );
};

export default TanitimVideo;
