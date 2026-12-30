// Küçük WebGL2 yardımcıları. Kütüphane yok: sahne düşük çözünürlükte çizilir,
// sonra her hücresi bir harfe dönüşür. Hem görünüş hem hız buradan gelir.
const TAM = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;

const HARF = `#version 300 es
precision highp float;
uniform sampler2D uSahne,uAtlas;
uniform highp sampler2D uMetin;
uniform vec2 uBoy,uHucre;
uniform float uZemin,uGuc;
out vec4 o;
void main(){
  vec2 px=vec2(gl_FragCoord.x,uBoy.y-gl_FragCoord.y);
  vec2 c=floor(px/uHucre),f=px-c*uHucre;
  vec2 m=(c+.5)*uHucre/uBoy;m.y=1.-m.y;
  vec3 renk=texture(uSahne,m).rgb,yumusak=texture(uSahne,gl_FragCoord.xy/uBoy).rgb;
  float isik=max(renk.r,max(renk.g,renk.b));
  float k=floor(texelFetch(uMetin,ivec2(mod(c.x+floor(c.y)*37.,256.),mod(c.y,64.)),0).r*255.+.5);
  if(isik<.035)k=mod(c.x+c.y,3.)<1.?1.:0.;
  ivec2 at=ivec2(int(mod(k,16.))*int(uHucre.x),int(floor(k/16.))*int(uHucre.y))+ivec2(f);
  float g=texelFetch(uAtlas,at,0).r;
  vec3 s=yumusak*mix(uZemin,.80,smoothstep(.35,.9,isik))+renk*g*uGuc*mix(1.,.34,smoothstep(.4,1.,isik));
  float gri=dot(s,vec3(.3,.59,.11));s=mix(vec3(gri),s,1.16);
  o=vec4(clamp(s,0.,1.),1.);
}`;

const HARFLER = " .abcçdefgğhıijklmnoöprsştuüvyzxwqABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZXWQ0123456789:;=<>#_()+-*/'&!?,\"[]{}|%~";

const derle = (gl, tur, kaynak) => {
  const s = gl.createShader(tur);
  gl.shaderSource(s, kaynak);
  gl.compileShader(s);
  return s;
};

export const program = (gl, parca) => {
  const p = gl.createProgram();
  const a = derle(gl, gl.VERTEX_SHADER, TAM);
  const b = derle(gl, gl.FRAGMENT_SHADER, parca);
  gl.attachShader(p, a);
  gl.attachShader(p, b);
  gl.linkProgram(p);
  const yer = {};
  const kayit = {
    p,
    bittiMi: () => !gl.__par || gl.getProgramParameter(p, gl.__par.COMPLETION_STATUS_KHR),
    // Derleme arka planda bitsin diye sonucu ilk kullanımda soruyoruz
    kullan() {
      if (!this.hazir) {
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getShaderInfoLog(b) || gl.getProgramInfoLog(p) || "shader");
        this.hazir = true;
      }
      gl.useProgram(p);
    },
    u(ad) {
      return ad in yer ? yer[ad] : (yer[ad] = gl.getUniformLocation(p, ad));
    },
  };
  (gl.__prog ||= []).push(kayit);
  return kayit;
};

export const hedef = (gl, w, h, { ic = gl.RGBA8, bicim = gl.RGBA, tip = gl.UNSIGNED_BYTE, suz = gl.LINEAR } = {}) => {
  const doku = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, doku);
  gl.texImage2D(gl.TEXTURE_2D, 0, ic, w, h, 0, bicim, tip, null);
  ayar(gl, suz, gl.CLAMP_TO_EDGE);
  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, doku, 0);
  return { doku, fbo, w, h, sil: () => { gl.deleteTexture(doku); gl.deleteFramebuffer(fbo); } };
};

const ayar = (gl, suz, sar, min = suz) => {
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, suz);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, sar);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
};

export const resim = async (gl, src) => {
  let im = src;
  if (typeof src === "string") {
    im = new Image();
    im.src = src;
    await im.decode();
  }
  const doku = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, doku);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.generateMipmap(gl.TEXTURE_2D);
  ayar(gl, gl.LINEAR, gl.REPEAT, gl.LINEAR_MIPMAP_LINEAR);
  return doku;
};

export const bagla = (gl, birim, doku, yer) => {
  gl.activeTexture(gl.TEXTURE0 + birim);
  gl.bindTexture(gl.TEXTURE_2D, doku);
  gl.uniform1i(yer, birim);
};

// Harf atlası ve sahneyi ören metin
export const harfler = (gl, metin) => {
  const prog = program(gl, HARF);
  let atlas;
  let hucre = [0, 0];
  const kur = (w, h) => {
    if (hucre[0] === w && hucre[1] === h) return;
    hucre = [w, h];
    const c = document.createElement("canvas");
    c.width = w * 16;
    c.height = h * 8;
    const x = c.getContext("2d");
    x.fillStyle = "#fff";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.font = `700 ${Math.round(h * 0.92)}px ui-monospace, Consolas, Menlo, monospace`;
    [...HARFLER].forEach((ch, i) => x.fillText(ch, (i % 16) * w + w / 2, Math.floor(i / 16) * h + h * 0.54, w));
    if (atlas) gl.deleteTexture(atlas);
    atlas = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, atlas);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    ayar(gl, gl.NEAREST, gl.CLAMP_TO_EDGE);
  };
  const yazi = new Uint8Array(256 * 64);
  const dizi = [...`${metin} `].map((ch) => Math.max(0, HARFLER.indexOf(ch)));
  for (let i = 0; i < yazi.length; i++) yazi[i] = dizi[i % dizi.length];
  const metinDoku = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, metinDoku);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 64, 0, gl.RED, gl.UNSIGNED_BYTE, yazi);
  ayar(gl, gl.NEAREST, gl.CLAMP_TO_EDGE);

  return (sahne, cv, cellW, cellH, zemin, guc) => {
    kur(cellW, cellH);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, cv.width, cv.height);
    prog.kullan();
    bagla(gl, 0, sahne, prog.u("uSahne"));
    bagla(gl, 1, atlas, prog.u("uAtlas"));
    bagla(gl, 2, metinDoku, prog.u("uMetin"));
    gl.uniform2f(prog.u("uBoy"), cv.width, cv.height);
    gl.uniform2f(prog.u("uHucre"), cellW, cellH);
    gl.uniform1f(prog.u("uZemin"), zemin);
    gl.uniform1f(prog.u("uGuc"), guc);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
};

/* Bir sahneyi canvas'a bağlar: yalnızca görünürken çizer, cihaz zorlanırsa çözünürlüğü kendisi düşürür.
   ciz(gl, dt, t, boyut) -> void. Geri dönen: { durt, sil } */
export const calistir = (cv, { kurulum, etkin, hata, basladi }) => {
  const gl = cv.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" });
  if (!gl) {
    hata?.();
    return null;
  }
  const azalt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let gorunur = false;
  let raf = 0;
  let son = 0;
  let t = 0;
  let bitti = false;
  let cizildi = false;
  let sahne = null;
  let kalite = 1;
  let sayac = 0;
  let toplam = 0;
  const olcu = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(cv.clientWidth * dpr);
    const h = Math.round(cv.clientHeight * dpr);
    if (w && h && (cv.width !== w || cv.height !== h)) {
      cv.width = w;
      cv.height = h;
    }
    return { w: cv.width, h: cv.height, dpr, dar: cv.clientWidth < 761, kalite, azalt };
  };
  const kare = (an) => {
    raf = 0;
    if (bitti || !sahne) return;
    const ham = son ? an - son : 16;
    son = an;
    if (ham < 200) {
      toplam += ham;
      if (++sayac === 45) {
        if (toplam / 45 > 21 && kalite > 0.45) kalite *= 0.8;
        sayac = toplam = 0;
      }
    }
    const dt = Math.min(ham, 40) / 1000;
    t += dt;
    try {
      sahne(gl, dt, t, olcu());
      if (!cizildi) {
        cizildi = true;
        cv.classList.add("is-hazir");
        basladi?.();
      }
    } catch (e) {
      bitti = true;
      console.warn("Sahne çizilemedi:", e.message);
      hata?.();
      return;
    }
    iste();
  };
  // Görünür olduğu hâlde çizilemediyse (ekran kartı sıfırlanması gibi) sessizce boş kalma
  let bos = 0;
  const bekci = setInterval(() => {
    if (cizildi || bitti) return clearInterval(bekci);
    if (!gorunur || document.hidden || !etkin()) return;
    if (++bos < 9) return;
    clearInterval(bekci);
    bitti = true;
    hata?.("kayip");
  }, 1000);
  const iste = () => {
    if (!raf && !bitti && sahne && gorunur && !document.hidden && etkin()) raf = requestAnimationFrame(kare);
  };
  const durt = () => {
    if (!raf) son = 0;
    iste();
  };
  const io = new IntersectionObserver(([e]) => {
    gorunur = e.isIntersecting;
    durt();
  });
  io.observe(cv);
  document.addEventListener("visibilitychange", durt);
  const kayip = (e) => {
    e.preventDefault();
    if (bitti) return;
    bitti = true;
    hata?.("kayip");
  };
  cv.addEventListener("webglcontextlost", kayip);
  // Ekran kartı derlerken sayfa donmasın: hazır olana kadar sorup bekliyoruz
  gl.__par = gl.getExtension("KHR_parallel_shader_compile");
  const derlensin = async (f) => {
    while (!bitti && gl.__prog?.some((p) => !p.bittiMi())) await new Promise((r) => setTimeout(r, 40));
    return f;
  };
  Promise.resolve(kurulum(gl))
    .then(derlensin)
    .then((f) => {
      if (bitti) return;
      sahne = f;
      durt();
    })
    .catch((e) => {
      if (bitti) return;
      console.warn("Sahne kurulamadı:", e.message);
      hata?.();
    });
  return {
    durt,
    sil: () => {
      bitti = true;
      cancelAnimationFrame(raf);
      clearInterval(bekci);
      io.disconnect();
      document.removeEventListener("visibilitychange", durt);
      cv.removeEventListener("webglcontextlost", kayip);
    },
  };
};
