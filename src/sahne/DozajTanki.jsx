import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { calistir, program, hedef, bagla, harfler } from "./gl";

gsap.registerPlugin(ScrollTrigger);

/* Ekranın kendisi karışım tankı. Boya ve akış gerçek bir sıvı simülasyonu;
   sayılar kaydırmaya bağlı. Metinler ve değerler Faruk'un tanıtım videosundan. */
const BAS = `#version 300 es
precision highp float;precision highp sampler2D;
uniform sampler2D uA,uB;uniform vec2 uP;uniform float uDt,uOran;out vec4 o;
`;
const TASI = `${BAS}uniform float uSon;void main(){vec2 u=gl_FragCoord.xy*uP;vec2 v=texture(uA,u).xy;o=texture(uB,u-v*uDt*vec2(1./uOran,1.))*uSon;}`;
// Vanalardan inen boya, karıştırıcı ve parmakla karıştırma
const KUVVET = `${BAS}uniform vec4 uVana;uniform float uT,uYuz,uKar;uniform vec4 uEl;uniform sampler2D uBoya;
void main(){vec2 u=gl_FragCoord.xy*uP;vec2 v=texture(uA,u).xy;vec4 b=texture(uBoya,u);
float agir=(b.r+b.g+b.b)*.55;v.y-=agir*uDt*.55;vec2 w=u*vec2(uOran,1.);float f=min(agir*1.6,1.);
v+=vec2(sin(w.y*13.+uT*1.1)+sin(w.y*29.-uT*1.9+w.x*11.)*.8,cos(w.x*15.-uT*1.3)+cos(w.x*31.+uT*1.7+w.y*9.)*.8)*f*uDt*1.15;
for(int i=0;i<3;i++){float x=.52+float(i)*.17;vec2 d=(u-vec2(x+sin(uT*1.7+float(i)*2.)*.022,uYuz-.02))*vec2(uOran,1.);v.y-=exp(-dot(d,d)/.0022)*uVana[i]*uDt*8.;}
vec2 k=(u-vec2(.62,.24))*vec2(uOran,1.);v+=vec2(-k.y,k.x)*exp(-dot(k,k)/.07)*uKar*uDt*3.2;
vec2 e=(u-uEl.xy)*vec2(uOran,1.);v+=uEl.zw*exp(-dot(e,e)/.006);
v*=smoothstep(0.,.03,u.x)*smoothstep(1.,.97,u.x)*smoothstep(0.,.04,u.y)*smoothstep(uYuz+.01,uYuz-.03,u.y);
o=vec4(clamp(v,-2.,2.),0,1);}`;
const AYRIM = `${BAS}void main(){vec2 u=gl_FragCoord.xy*uP;float d=(texture(uA,u+vec2(uP.x,0)).x-texture(uA,u-vec2(uP.x,0)).x)*uOran+texture(uA,u+vec2(0,uP.y)).y-texture(uA,u-vec2(0,uP.y)).y;o=vec4(d*.5,0,0,1);}`;
const BASINC = `${BAS}void main(){vec2 u=gl_FragCoord.xy*uP;o=vec4((texture(uA,u+vec2(uP.x,0)).x+texture(uA,u-vec2(uP.x,0)).x+texture(uA,u+vec2(0,uP.y)).x+texture(uA,u-vec2(0,uP.y)).x-texture(uB,u).x)*.25,0,0,1);}`;
const DUZELT = `${BAS}void main(){vec2 u=gl_FragCoord.xy*uP;vec2 g=vec2(texture(uB,u+vec2(uP.x,0)).x-texture(uB,u-vec2(uP.x,0)).x,texture(uB,u+vec2(0,uP.y)).x-texture(uB,u-vec2(0,uP.y)).x)*.5;o=vec4(texture(uA,u).xy-g,0,1);}`;
const DAMLA = `${BAS}uniform vec4 uVana;uniform float uT,uYuz;void main(){vec2 u=gl_FragCoord.xy*uP;vec4 b=texture(uA,u);
for(int i=0;i<3;i++){float x=.52+float(i)*.17;vec2 d=(u-vec2(x+sin(uT*1.7+float(i)*2.)*.022,uYuz-.03))*vec2(uOran,1.);b[i]+=exp(-dot(d,d)/.0024)*uVana[i]*uDt*6.;}
o=min(b,vec4(1.6));}`;
const GOSTER = `${BAS}uniform float uT,uYuz,uAlarm,uKaris,uDar;uniform vec4 uVana;
void main(){vec2 u=gl_FragCoord.xy*uP;float en=uOran;
float dal=(sin(u.x*en*9.+uT*1.7)+sin(u.x*en*17.-uT*2.3)*.5)*.0045;float y=uYuz+dal;
vec3 b=texture(uA,u).rgb;float dv=texture(uA,u+vec2(.006,.010)).r+texture(uA,u+vec2(.006,.010)).g+texture(uA,u+vec2(.006,.010)).b-(b.r+b.g+b.b);
vec3 c;
if(u.y<y){float dr=(y-u.y);
 vec3 su=mix(vec3(.014,.075,.095),vec3(.003,.012,.020),smoothstep(0.,.85,dr));
 su=mix(su,su*vec3(.75,1.75,1.35)+vec3(.0,.02,.01),uKaris);
 float is=pow(.5+.5*sin(u.x*en*5.+u.y*2.6+uT*.35+sin(u.x*en*11.-uT*.5)),5.);su+=vec3(.022,.070,.074)*is*smoothstep(.75,0.,dr);
 vec3 boya=vec3(.10,.95,.42)*b.r+vec3(.66,.25,1.)*b.g+vec3(1.,.56,.06)*b.b;
 float yog=b.r+b.g+b.b;c=mix(su,boya/max(yog,.35)*(.55+.45*min(yog,1.))*clamp(1.-dv*2.2,.55,1.5),smoothstep(.01,.62,yog)*.95);
 c+=vec3(.30,.62,.62)*smoothstep(.007,.0,dr);
}else{c=vec3(.010,.016,.018);
 for(int i=0;i<3;i++){float x=.52+float(i)*.17;vec3 rk=i==0?vec3(.10,.95,.42):i==1?vec3(.66,.25,1.):vec3(1.,.56,.06);
  float w=(.006+.002*sin(u.y*60.+uT*14.))*uVana[i];c=mix(c,rk*.9,smoothstep(w+.002,w,abs(u.x-x)*en)*step(.01,uVana[i]));}}
c=mix(c,vec3(dot(c,vec3(.4)))*vec3(1.9,.20,.13)+vec3(.05,0,0),uAlarm*(.72+.18*sin(uT*5.)));
float sol=mix(smoothstep(.62,.10,u.x),smoothstep(.50,.72,u.y)*1.05+smoothstep(.40,.0,u.y)*.55,uDar);c*=1.-sol*.78;c*=mix(.5,1.,smoothstep(.10,.42,u.y));
o=vec4(sqrt(max(c,0.)),1);}`;

const KOD = `FB_InterlockAndSafety IF #xRestart THEN #rPhRef := #rValue; END_IF; "DB_Fertigation".stControl.tMaxAcidDose #tonFlowRecirc(IN := #xFlowRecircRaw, PT := #FLOW_ON_DELAY); #tonNoFlowMain(IN := #axRun[4] AND NOT #xFlowMainRaw) FOR #iIdx := 1 TO #DEVICE_COUNT DO #iState = #STATE_DOSING`;

const adim = (p) => (p < 0.16 ? 0 : p < 0.42 ? 1 : p < 0.6 ? 2 : p < 0.8 ? 3 : 4);
const tr = (n, k) => n.toFixed(k).replace(".", ",");
// Azar azar dozaj: her vuruşta biraz artar, hedefe yaklaştıkça adımlar küçülür
const basamak = (t, n) => {
  const s = Math.min(n, Math.max(0, t) * n);
  const i = Math.floor(s);
  const f = Math.min(1, (s - i) * 2.2);
  const e = (k) => 1 - (1 - k / n) ** 1.6;
  return i >= n ? 1 : e(i) + (e(i + 1) - e(i)) * f * f * (3 - 2 * f);
};
const ecAt = (p) => (p < 0.6 ? 0.4 + 1.3 * basamak((p - 0.17) / 0.25, 8) : 0.4 + 0.15 * basamak((p - 0.62) / 0.1, 2));
const phAt = (p) => (p < 0.6 ? 7.2 - 1.3 * basamak((p - 0.43) / 0.16, 7) : 7.2);

const YAZI = [
  null,
  ["Sistem önce az gübre veriyor, sonra ölçüyor.", "Hedefe yaklaştıkça daha az veriyor. Çünkü fazla gübreyi geri alamazsın."],
  ["Gübre oturmadan asit verilmiyor.", "Sonra pH yavaş yavaş hedefe iniyor."],
  ["Peki, hortum patlarsa?", "A gübresi verildi, değer artmadı. Sistem duruyor, arızayı ekrana yazıyor."],
  ["Arkasında 2.400 satır kod var.", "PLCSIM ve yazılım modelinde test edildi. Henüz sahada kurulmadı."],
];
const SAYI = [["2.439", "satır SCL"], ["7", "fonksiyon bloğu"], ["32", "alarm"], ["326", "model testi"]];

const GRAFIK = { w: 600, h: 120 };
const egri = (fn, a, b, alt, ust) =>
  Array.from({ length: 121 }, (_, i) => {
    const p = a + ((b - a) * i) / 120;
    return `${i ? "L" : "M"}${(i * GRAFIK.w) / 120} ${(GRAFIK.h - ((fn(p) - alt) / (ust - alt)) * GRAFIK.h).toFixed(1)}`;
  }).join("");
const CIZGI = {
  1: { d: egri(ecAt, 0.17, 0.42, 0.2, 2), hedef: GRAFIK.h * (1 - 1.6 / 1.8), a: 0.17, b: 0.42, ad: "EC hedefi 1,80", renk: "#8be0a8" },
  2: { d: egri(phAt, 0.43, 0.6, 5.6, 7.4), hedef: GRAFIK.h * (1 - 0.2 / 1.8), a: 0.43, b: 0.59, ad: "pH hedefi 5,80", renk: "#ffb347" },
  3: { d: egri(ecAt, 0.62, 0.74, 0.3, 1), beklenen: egri((p) => 0.4 + 0.45 * basamak((p - 0.62) / 0.12, 3), 0.62, 0.74, 0.3, 1), a: 0.62, b: 0.73, ad: "Beklenen artış", renk: "#ff6a4d" },
};

const cizgiyiCek = (el, p) => {
  const c = CIZGI[adim(p)];
  const yol = el.querySelector(".dt-yol");
  if (c && yol) yol.style.strokeDashoffset = 1 - Math.min(1, Math.max(0, (p - c.a) / (c.b - c.a)));
};

const DozajTanki = ({ project, onOpen, onVideo }) => {
  const kok = useRef(null);
  const cvRef = useRef(null);
  const d = useRef({ p: 0, el: [0, 0, 0, 0], deneme: 0 });
  const [no, setNo] = useState(0);
  const [alarm, setAlarm] = useState(false);
  const [duz, setDuz] = useState(false);
  const [sira, setSira] = useState(false);
  const [tur, setTur] = useState(0);

  useEffect(() => {
    const el = kok.current;
    const ec = el.querySelector(".dt-ec");
    const ph = el.querySelector(".dt-ph");
    const guncelle = (p) => {
      d.current.p = p;
      ec.textContent = tr(ecAt(p), 2);
      ph.textContent = tr(phAt(p), 1);
      cizgiyiCek(el, p);
      setNo(adim(p));
      setAlarm(p >= 0.72 && p < 0.8);
    };
    const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: (s) => guncelle(s.progress), onRefresh: (s) => guncelle(s.progress) });
    guncelle(0);
    return () => st.kill();
  }, []);

  // Adım değişince yeni çizgi sonradan ekleniyor; kaydırma durmuşsa da dolu gelsin
  useLayoutEffect(() => cizgiyiCek(kok.current, d.current.p), [no]);

  // Tank, plak sahnesi bitmeden ya da buraya yaklaşılmadan ekran kartını meşgul etmesin
  useEffect(() => {
    if (sira) return;
    const ac = () => setSira(true);
    if (window.__plakHazir) ac();
    window.addEventListener("plak-hazir", ac);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && ac(), { rootMargin: "120% 0px" });
    const t = setTimeout(() => io.observe(kok.current), 9000);
    const kay = () => window.scrollY > window.innerHeight * 0.25 && ac();
    window.addEventListener("scroll", kay, { passive: true });
    return () => {
      window.removeEventListener("plak-hazir", ac);
      window.removeEventListener("scroll", kay);
      clearTimeout(t);
      io.disconnect();
    };
  }, [sira]);

  useEffect(() => {
    if (duz || !sira) return;
    const cv = cvRef.current;
    const s = d.current;
    let onceki = null;
    const karistir = (e) => {
      const r = cv.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = 1 - (e.clientY - r.top) / r.height;
      if (onceki) s.el = [x, y, Math.max(-0.6, Math.min(0.6, (x - onceki[0]) * 9)), Math.max(-0.6, Math.min(0.6, (y - onceki[1]) * 9))];
      onceki = [x, y];
    };
    const birak = () => (onceki = null);
    const alan = kok.current;
    alan.addEventListener("pointermove", karistir, { passive: true });
    alan.addEventListener("pointerleave", birak);
    alan.addEventListener("pointerup", birak);

    const m = calistir(cv, {
      etkin: () => !document.documentElement.classList.contains("kilit"),
      hata: (n) => (n === "kayip" && s.deneme++ < 1 ? setTimeout(() => setTur((v) => v + 1), 400) : setDuz(true)),
      kurulum: (gl) => {
        if (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) throw new Error("yarım sayı dokusu yok");
        const [tasi, kuvvet, ayrim, basinc, duzelt, damla, goster] = [TASI, KUVVET, AYRIM, BASINC, DUZELT, DAMLA, GOSTER].map((k) => program(gl, k));
        const yaz = harfler(gl, KOD);
        const yarim = { ic: gl.RGBA16F, bicim: gl.RGBA, tip: gl.HALF_FLOAT };
        let hiz, boya, bas, ayr, ekran, olcu = "";
        const cift = (w, h) => [hedef(gl, w, h, yarim), hedef(gl, w, h, yarim)];
        const vana = [0, 0, 0];
        let yuz = 0.2;
        let kirmizi = 0;
        let karis = 0;
        const gec = (prog, hdf, a, b, ek) => {
          gl.bindFramebuffer(gl.FRAMEBUFFER, hdf.fbo);
          gl.viewport(0, 0, hdf.w, hdf.h);
          prog.kullan();
          bagla(gl, 0, a.doku, prog.u("uA"));
          if (b) bagla(gl, 1, b.doku, prog.u("uB"));
          gl.uniform2f(prog.u("uP"), 1 / hdf.w, 1 / hdf.h);
          ek?.((n) => prog.u(n));
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
        return (g, dt, t, b) => {
          const oran = b.w / b.h;
          const imza = `${b.w}x${b.h}x${b.kalite.toFixed(2)}`;
          if (imza !== olcu) {
            olcu = imza;
            [hiz, boya, bas, [ayr, ekran]].forEach((x) => x?.forEach?.((y) => y?.sil()));
            const n = Math.round((b.dar ? 120 : 144) * Math.max(0.6, b.kalite));
            const sw = Math.round(n * Math.max(oran, 0.5));
            hiz = cift(sw, n);
            bas = cift(sw, n);
            ayr = hedef(g, sw, n, yarim);
            const bh = Math.round((b.dar ? 340 : 400) * b.kalite);
            boya = cift(Math.round(bh * oran), bh);
            ekran = hedef(g, Math.round(bh * oran * 1.2), Math.round(bh * 1.2));
          }
          const p = s.p;
          const a = adim(p);
          const nabiz = Math.sin(t * 2.1);
          const ist = [
            a === 1 && nabiz > -0.1 ? 1 : a === 3 && p < 0.72 ? 0.12 : 0,
            a === 1 && nabiz < 0.1 ? 1 : 0,
            a === 2 ? 0.9 : 0,
          ];
          ist.forEach((v, i) => (vana[i] += (v - vana[i]) * Math.min(1, dt * 5)));
          yuz += (0.3 + 0.52 * Math.min(1, p / 0.14) - yuz) * Math.min(1, dt * 2.6);
          kirmizi += ((p >= 0.72 && p < 0.8 ? 1 : 0) - kirmizi) * Math.min(1, dt * 7);
          karis += ((a === 1 ? 0.35 : a === 2 ? 0.7 : a === 4 ? 1 : 0) - karis) * Math.min(1, dt * 0.9);
          const adimDt = b.azalt ? 0 : Math.min(dt, 0.033);
          if (adimDt) {
            const ort = (u) => {
              g.uniform1f(u("uDt"), adimDt);
              g.uniform1f(u("uOran"), oran);
              g.uniform1f(u("uT"), t);
              g.uniform1f(u("uYuz"), yuz);
              g.uniform4f(u("uVana"), vana[0], vana[1], vana[2], 0);
            };
            const cevir = (x) => x.reverse();
            gec(tasi, hiz[1], hiz[0], hiz[0], (u) => { ort(u); g.uniform1f(u("uSon"), 0.992); });
            cevir(hiz);
            gec(kuvvet, hiz[1], hiz[0], null, (u) => {
              ort(u);
              bagla(g, 2, boya[0].doku, u("uBoya"));
              g.uniform1f(u("uKar"), a === 3 && p > 0.72 ? 0 : 0.5);
              g.uniform4f(u("uEl"), ...s.el);
            });
            cevir(hiz);
            s.el = [s.el[0], s.el[1], 0, 0];
            gec(ayrim, ayr, hiz[0], null, ort);
            for (let i = 0; i < 14; i++) {
              gec(basinc, bas[1], bas[0], ayr);
              cevir(bas);
            }
            gec(duzelt, hiz[1], hiz[0], bas[0], ort);
            cevir(hiz);
            gec(tasi, boya[1], hiz[0], boya[0], (u) => { ort(u); g.uniform1f(u("uSon"), a === 0 || a === 4 ? 0.986 : 0.9975); });
            cevir(boya);
            gec(damla, boya[1], boya[0], null, ort);
            cevir(boya);
          }
          gec(goster, ekran, boya[0], null, (u) => {
            g.uniform1f(u("uOran"), oran);
            g.uniform1f(u("uT"), t);
            g.uniform1f(u("uYuz"), yuz);
            g.uniform1f(u("uAlarm"), kirmizi);
            g.uniform1f(u("uKaris"), karis);
            g.uniform1f(u("uDar"), b.dar ? 1 : 0);
            g.uniform4f(u("uVana"), vana[0], vana[1], vana[2], 0);
          });
          const hw = Math.max(3, Math.round((b.dar ? 3.7 : 4.6) * b.dpr));
          yaz(ekran.doku, cv, hw, Math.round(hw * 1.6), 0.8, 0.6);
        };
      },
    });
    return () => {
      alan.removeEventListener("pointermove", karistir);
      alan.removeEventListener("pointerleave", birak);
      alan.removeEventListener("pointerup", birak);
      m?.sil();
    };
  }, [duz, tur, sira]);

  const cizgi = CIZGI[no];
  return (
    <section ref={kok} className={`s-sera dt ${alarm ? "is-alarm" : ""} ${duz ? "is-duz" : ""}`} data-adim={no}>
      <div className="stage">
        {!duz && <canvas key={tur} ref={cvRef} className="dt-tuval" aria-hidden="true" />}
        <div className="dt-vanalar" aria-hidden="true"><b>A</b><b>B</b><b>Asit</b></div>
        <p className="dt-alarm" role="status">{alarm ? "ALARM 20: Pompa A arızası veya hortum patlak" : ""}</p>

        <div className="dt-metin">
          <div className={`dt-adim ${no === 0 ? "is-acik" : ""}`} inert={no !== 0}>
            <h2>{project.title}</h2>
            <p>{project.desc}</p>
            <div className="dt-dugme">
              {project.video && <button type="button" className="btn-cream" onClick={() => onVideo(project)}>Tanıtım videosunu izle</button>}
              <button type="button" className="dt-link" onClick={() => onOpen("projelerim")}>Projeyi aç</button>
            </div>
          </div>
          {YAZI.map((y, i) => y && (
            <div key={y[0]} className={`dt-adim ${no === i ? "is-acik" : ""}`} inert={no !== i}>
              <h3>{y[0]}</h3>
              <p>{y[1]}</p>
              {i === 4 && (
                <>
                  <dl>{SAYI.map(([n, ad]) => <div key={ad}><dt>{ad}</dt><dd>{n}</dd></div>)}</dl>
                  <div className="dt-dugme">
                    <button type="button" className="btn-cream" onClick={() => onVideo(project)}>Tanıtım videosunu izle</button>
                    <button type="button" className="dt-link" onClick={() => onOpen("projelerim")}>Projeyi aç</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        <div className={`dt-gosterge ${no > 0 && no < 4 ? "is-acik" : ""}`}>
          <div className="dt-sayi"><p><span>EC</span><b className="dt-ec">0,40</b><small>mS/cm</small></p><p><span>pH</span><b className="dt-ph">7,2</b></p></div>
          <figure>
            {cizgi && (
              <>
                <svg key={no} viewBox={`0 0 ${GRAFIK.w} ${GRAFIK.h}`} preserveAspectRatio="none" aria-hidden="true">
                  {cizgi.hedef != null && <path d={`M0 ${cizgi.hedef}H${GRAFIK.w}`} className="dt-hedef" />}
                  {cizgi.beklenen && <path d={cizgi.beklenen} className="dt-hedef" />}
                  <path d={cizgi.d} className="dt-yol" pathLength="1" stroke={cizgi.renk} />
                </svg>
                <figcaption>{cizgi.ad}</figcaption>
              </>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
};

export default DozajTanki;
