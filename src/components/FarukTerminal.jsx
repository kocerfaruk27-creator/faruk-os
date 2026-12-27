import React, { useEffect, useRef, useState } from "react";
import { Terminal as XTerm } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";

// Xterm.js Gerçek Terminal Bileşeni
const FarukTerminal = ({ onOpenFolderById, onActivateGravity }) => {
  const containerRef = useRef(null);
  const termRef = useRef(null);
  const onOpenRef = useRef(onOpenFolderById);
  const onGravityRef = useRef(onActivateGravity);
  const runRef = useRef(null);
  const [matrixSkin, setMatrixSkin] = useState(false);

  useEffect(() => {
    onOpenRef.current = onOpenFolderById;
    onGravityRef.current = onActivateGravity;
  }, [onOpenFolderById, onActivateGravity]);

  useEffect(() => {
    if (termRef.current) {
      termRef.current.options.theme = {
        background: "#050a08",
        foreground: matrixSkin ? "#4ade80" : "#e2e8f0",
        cursor: matrixSkin ? "#4ade80" : "#38bdf8",
        selectionBackground: "rgba(56, 189, 248, 0.3)",
      };
    }
  }, [matrixSkin]);

  useEffect(() => {
    if (!containerRef.current) return;

    const term = new XTerm({
      cursorBlink: true,
      fontSize: 13,
      fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
      theme: {
        background: "#050a08",
        foreground: "#e2e8f0",
        cursor: "#38bdf8",
        selectionBackground: "rgba(56, 189, 248, 0.3)",
      },
    });
    termRef.current = term;

    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.open(containerRef.current);
    fitAddon.fit();

    const handleResize = () => {
      try {
        fitAddon.fit();
      } catch {}
    };
    window.addEventListener("resize", handleResize);

    const prompt = () => term.write("\r\n\x1b[1;36mfaruk@os\x1b[0m:\x1b[1;33m~\x1b[0m$ ");

    term.writeln("\x1b[1;32mFaruk OS Terminal v3.1\x1b[0m — Gerçek Komut Satırı");
    term.writeln("Kullanılabilir komutları görmek için \x1b[1;33mhelp\x1b[0m yazıp Enter'a bas.");
    prompt();

    let buffer = "";

    const runCommand = (rawCmd) => {
      const cmd = rawCmd.trim().toLowerCase();
      if (!cmd) return;

      if (cmd === "help") {
        term.writeln("\r\n\x1b[1;36mKomutlar:\x1b[0m");
        term.writeln("  \x1b[33mwhoami\x1b[0m     -> Faruk Köçer özet profili");
        term.writeln("  \x1b[33mkariyer\x1b[0m    -> Kariyer penceresini açar");
        term.writeln("  \x1b[33mfilmler\x1b[0m    -> Sinema arşivini açar");
        term.writeln("  \x1b[33mmuzik\x1b[0m      -> Müzik arşivini açar");
        term.writeln("  \x1b[33mgravity\x1b[0m    -> Masaüstünde 2D yerçekimini başlatır!");
        term.writeln("  \x1b[33mmatrix\x1b[0m     -> Matrix fosfor temasını açar/kapatır");
        term.writeln("  \x1b[33mclear\x1b[0m      -> Ekranı temizler");
      } else if (cmd === "whoami") {
        term.writeln("\r\n\x1b[1;32mMuhammed Faruk Köçer\x1b[0m");
        term.writeln("• Otomasyon Teknikeri @ Vegevital Tarım A.Ş. (İzmir)");
        term.writeln("• İÜC Kontrol ve Otomasyon Teknolojisi Mezunu");
        term.writeln("• Uzmanlık: PLC (TIA Portal), SCADA, VFD Sürücüler, Akıllı Sera");
      } else if (cmd === "kariyer") {
        term.writeln("\r\nKariyer penceresi açılıyor...");
        setTimeout(() => onOpenRef.current?.("kariyer"), 350);
      } else if (cmd === "filmler") {
        term.writeln("\r\nSinema arşivi açılıyor...");
        setTimeout(() => onOpenRef.current?.("filmler"), 350);
      } else if (cmd === "muzik" || cmd === "muzikler") {
        term.writeln("\r\nMüzik koleksiyonu açılıyor...");
        setTimeout(() => onOpenRef.current?.("muzikler"), 350);
      } else if (cmd === "gravity" || cmd === "yercekimi") {
        term.writeln("\r\n\x1b[1;35m2D Yerçekimi motoru devreye alınıyor...\x1b[0m");
        setTimeout(() => onGravityRef.current?.(), 400);
      } else if (cmd === "matrix") {
        setMatrixSkin((v) => !v);
        term.writeln("\r\n\x1b[1;32mMatrix modu değiştirildi.\x1b[0m");
      } else if (cmd === "clear") {
        term.clear();
      } else {
        term.writeln(`\r\n\x1b[31mKomut bulunamadı:\x1b[0m ${cmd} (Yardım için 'help' yaz)`);
      }
    };

    runRef.current = (cmd) => {
      term.write(cmd);
      runCommand(cmd);
      buffer = "";
      prompt();
      term.focus();
    };

    const disposable = term.onData((data) => {
      for (let i = 0; i < data.length; i++) {
        const ch = data[i];
        const code = ch.charCodeAt(0);

        if (ch === "\r") {
          runCommand(buffer);
          buffer = "";
          prompt();
        } else if (ch === "\u007F" || ch === "\b") {
          if (buffer.length > 0) {
            buffer = buffer.slice(0, -1);
            term.write("\b \b");
          }
        } else if (ch === "\u0003") {
          buffer = "";
          term.write("^C");
          prompt();
        } else if (code >= 32 && code !== 127) {
          buffer += ch;
          term.write(ch);
        }
      }
    });

    setTimeout(() => {
      try {
        fitAddon.fit();
        term.focus();
      } catch {}
    }, 50);

    return () => {
      disposable.dispose();
      window.removeEventListener("resize", handleResize);
      term.dispose();
      termRef.current = null;
    };
  }, []);

  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-lime-200/90">
        <span>İpucu: Komut yaz ya da yandaki hazır komutlara dokun.</span>
        <div className="flex gap-1.5">
          {["help", "whoami", "gravity", "matrix"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => runRef.current?.(c)}
              className="rounded-md border border-lime-400/35 bg-lime-400/10 px-3 py-2 font-mono text-[11px] cursor-pointer"
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={containerRef}
        onClick={() => termRef.current?.focus()}
        className="min-h-[340px] flex-1 overflow-hidden rounded-2xl border border-lime-400/35 bg-[#050a08] p-3 shadow-2xl"
      />
    </div>
  );
};

export default FarukTerminal;
