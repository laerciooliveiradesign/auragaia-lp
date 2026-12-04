"use client";

import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useAnimationFrame,
} from "motion/react";
import { useRef } from "react";
import { AuraIcon } from "@/components/AuraIcon";
import { CtaButton } from "@/components/CtaButton";
import { Particles } from "@/components/Particles";
import {
  MusicIcon,
  LeafIcon,
  FlameIcon,
  PlateIcon,
  FamilyIcon,
  HeartPulseIcon,
  WindIcon,
  SparkIcon,
} from "@/components/Glyphs";

export default function Page() {
  return (
    <main>
      <Bloco1Hero />
      <Bloco2Sensorial />
      <Bloco3Experiencias />
      <Bloco4Opcoes />
      <Bloco5Lotes />
      <Bloco6Convite />
      <Bloco7Fechamento />
      <RodapeMinimal />
    </main>
  );
}

/* ============================================================
   BLOCO 1 — HERO
   ============================================================ */
function Bloco1Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const iconY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const iconScale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const haloScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen w-full overflow-hidden bg-aurora"
    >
      <div className="absolute inset-0 bg-noise opacity-40 mix-blend-overlay pointer-events-none" />
      <Particles count={28} />

      {/* topbar — marca oficial centralizada (oculto no mobile) */}
      <header className="relative z-20 container mx-auto px-5 sm:px-8 md:px-16 pt-6 sm:pt-8 hidden sm:block">
        <div className="flex items-center justify-center">
          <a href="/" className="block">
            <img
              src="/brand/marca-auragaia-horizontal-oficial-positivo.svg"
              alt="Aura Gaia Festival"
              className="h-10 sm:h-12 md:h-14 w-auto"
            />
          </a>
        </div>
      </header>

      {/* Grid principal */}
      <div className="relative z-10 container mx-auto grid min-h-[calc(100svh-100px)] sm:min-h-[calc(100vh-120px)] grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-12 items-center px-5 sm:px-8 md:px-16 pt-8 sm:pt-12 pb-20 sm:pb-24">
        {/* ícone — mobile/tablet (acima do texto) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.15 }}
          className="lg:hidden relative flex items-center justify-center h-[200px] sm:h-[260px]"
        >
          <div className="absolute h-[220px] sm:h-[300px] w-[220px] sm:w-[300px] rounded-full bg-gradient-to-br from-[var(--color-magenta)]/30 via-[var(--color-turquesa)]/20 to-[var(--color-ambar)]/25 blur-3xl animate-halo" />
          <div className="absolute h-[180px] sm:h-[240px] w-[180px] sm:w-[240px] rounded-full border border-[var(--color-dourado)]/25 animate-halo" />
          <div className="relative z-10 animate-float">
            <AuraIcon size={170} className="animate-shimmer drop-shadow-[0_10px_40px_rgba(186,52,103,0.4)] sm:hidden" />
            <AuraIcon size={230} className="animate-shimmer drop-shadow-[0_10px_60px_rgba(186,52,103,0.4)] hidden sm:block lg:hidden" />
          </div>
        </motion.div>

        {/* texto */}
        <motion.div
          style={{ y: textY }}
          className="flex flex-col justify-center items-center text-center lg:items-start lg:text-left"
        >
          {/* eyebrow: só a data — rules dos dois lados no mobile pra ficar simétrico */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3 sm:gap-4 mb-7 sm:mb-8"
          >
            <div className="h-[1px] w-10 sm:w-14 bg-[var(--color-dourado)]" />
            <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.4em] sm:tracking-[0.45em] uppercase text-[var(--color-dourado)]">
              19 . 20 . Setembro
            </span>
            <div className="h-[1px] w-10 sm:w-14 bg-[var(--color-dourado)] lg:hidden" />
          </motion.div>

          {/* H1 — quebra natural no mobile, centrado no mobile, esquerda no desktop */}
          <h1 className="font-display text-[42px] sm:text-[58px] md:text-[72px] lg:text-[84px] leading-[1.02] sm:leading-[1] tracking-[-0.03em] text-[var(--color-creme)] mb-8 sm:mb-10 [text-wrap:balance]">
            <RevealLine delay={0.3}>
              Aura Gaia{" "}
              <span className="italic text-gradient-gold pr-[0.4em] -mr-[0.4em]">Festival</span>
            </RevealLine>
          </h1>

          {/* Tagline com destaque — rules dos dois lados no mobile */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mb-8 sm:mb-10 inline-flex items-center gap-3 sm:gap-5"
          >
            <div className="h-px w-8 sm:w-10 bg-[var(--color-dourado)]" />
            <span className="font-display italic text-xl sm:text-2xl md:text-3xl text-[var(--color-dourado-claro)]">
              Entretenimento que nutre.
            </span>
            <div className="h-px w-8 sm:w-10 bg-[var(--color-dourado)] lg:hidden" />
          </motion.div>

          {/* parágrafos — centrados+balance no mobile, esquerda+wrap natural no desktop */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.05 }}
            className="font-sans text-base md:text-lg text-[var(--color-creme)]/85 leading-relaxed max-w-2xl mb-5 text-center lg:text-left [text-wrap:balance] lg:[text-wrap:auto]"
          >
            Aqui, a natureza guia os encontros, a música desperta os sentidos, o
            bem-estar floresce no corpo e a diversão acontece em harmonia com a
            vida ao redor.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="font-sans text-base md:text-lg text-[var(--color-creme)]/70 leading-relaxed max-w-2xl mb-10 sm:mb-12 text-center lg:text-left [text-wrap:balance] lg:[text-wrap:auto]"
          >
            Um festival consciente, onde a celebração, as trocas verdadeiras e as
            experiências compartilhadas inspiram mais presença, expansão e
            conexão com a Terra.
          </motion.p>

          {/* CTA — centrado no mobile, à esquerda no desktop */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex items-center justify-center lg:justify-start"
          >
            <CtaButton href="#ingressos">Quero atravessar esse Portal</CtaButton>
          </motion.div>
        </motion.div>

        {/* ícone */}
        <motion.div
          style={{ y: iconY, scale: iconScale }}
          className="relative hidden lg:flex items-center justify-center"
        >
          <motion.div
            style={{ scale: haloScale }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="absolute h-[440px] w-[440px] rounded-full border border-[var(--color-dourado)]/20 animate-halo" />
            <div className="absolute h-[560px] w-[560px] rounded-full border border-[var(--color-dourado)]/10" />
            <div className="absolute h-[700px] w-[700px] rounded-full border border-[var(--color-dourado)]/5" />
          </motion.div>

          <div className="absolute h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[var(--color-magenta)]/30 via-[var(--color-turquesa)]/20 to-[var(--color-ambar)]/25 blur-3xl animate-halo" />

          <div className="relative z-10 animate-float">
            <AuraIcon size={420} className="animate-shimmer drop-shadow-[0_10px_60px_rgba(186,52,103,0.35)]" />
          </div>
        </motion.div>
      </div>

      {/* scroll indicator — só desktop/tablet */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-3 z-20"
      >
        <span className="text-[10px] tracking-[0.45em] uppercase text-[var(--color-creme)]/50">
          role para descobrir
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-[1px] bg-gradient-to-b from-[var(--color-dourado)] to-transparent"
        />
      </motion.div>
    </section>
  );
}

function RevealLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="block overflow-hidden pr-[0.35em] pb-[0.08em] -mr-[0.35em] -mb-[0.08em]">
      <motion.span
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.05, delay, ease: [0.22, 1, 0.36, 1] }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ============================================================
   BLOCO 2 — SENSORIAL (boxes com ícones + área pra imagem)
   ============================================================ */
const SENTIDOS = [
  {
    icon: MusicIcon,
    title: "Ritmos",
    text: "Os ritmos conduzindo o corpo.",
  },
  {
    icon: HeartPulseIcon,
    title: "Vivências",
    text: "As vivências alinhando as emoções.",
  },
  {
    icon: WindIcon,
    title: "Respiração",
    text: "A respiração liberando os excessos.",
  },
  {
    icon: LeafIcon,
    title: "Natureza",
    text: "A natureza te devolvendo à essência.",
  },
];

function Bloco2Sensorial() {
  return (
    <section className="relative py-20 sm:py-28 md:py-44 bg-[var(--color-violeta-deep)]">
      {/* decorações em wrapper próprio com overflow-hidden — não bloqueia sticky dos filhos */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-aurora opacity-60" />
        <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
      </div>

      <div className="relative container mx-auto px-5 sm:px-8 md:px-16 max-w-7xl">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1 }}
          className="font-display text-[34px] sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] sm:leading-[1.05] tracking-[-0.02em] text-[var(--color-creme)] max-w-5xl mb-10 sm:mb-14 md:mb-20 [text-wrap:balance]"
        >
          Existe algo que você só{" "}
          <span className="font-display italic text-gradient-gold">
            entende quando vive.
          </span>
        </motion.h2>

        {/* imagem sensorial — banner horizontal full-width */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.1 }}
          className="relative w-full aspect-[16/9] sm:aspect-[5/2] rounded-2xl sm:rounded-3xl overflow-hidden border border-[var(--color-dourado)]/25 mb-14 sm:mb-20"
        >
          <img
            src="/img/sensorial.webp"
            alt="Vivência sensorial — Aura Gaia"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-[center_70%]"
          />
          {/* vignette nas bordas pra integrar com o tema */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-violeta-deep)]/55 via-transparent to-[var(--color-violeta-deep)]/25 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-violeta-deep)]/30 via-transparent to-[var(--color-violeta-deep)]/30 pointer-events-none" />
          <div className="absolute inset-0 bg-noise opacity-15 mix-blend-overlay pointer-events-none" />
        </motion.div>

        {/* eyebrow secundário */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.9 }}
          className="font-sans text-xs sm:text-sm tracking-[0.35em] uppercase text-[var(--color-dourado)] mb-10 sm:mb-12 text-center md:text-left"
        >
          Você vai sentir
        </motion.p>

        {/* Mobile: 4 boxes empilhando (sticky stack) — economiza scroll */}
        <div className="sm:hidden mb-14">
          {SENTIDOS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="sticky"
                style={{ top: `${72 + i * 14}px`, paddingBottom: "20px" }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-2xl border border-[var(--color-dourado)]/30 bg-[var(--color-violeta-deep)] p-6 shadow-2xl shadow-black/40"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-sans text-[10px] tracking-[0.35em] text-[var(--color-dourado)] tabular-nums">
                      0{i + 1}
                    </span>
                    <div className="h-[1px] w-8 bg-[var(--color-dourado)]/30" />
                  </div>

                  <Icon className="h-10 w-10 text-[var(--color-dourado-claro)] mb-5" />

                  <h3 className="font-display text-xl text-[var(--color-creme)] mb-2">
                    {s.title}
                  </h3>

                  <p className="font-display italic text-[15px] text-[var(--color-creme)]/70 leading-relaxed">
                    {s.text}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Desktop+: grid de 4 colunas */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
          {SENTIDOS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-2xl border border-[var(--color-dourado)]/20 bg-[var(--color-violeta-deep)]/40 backdrop-blur-sm p-7 md:p-8 hover:border-[var(--color-dourado)]/50 transition-all duration-500"
              >
                {/* halo no hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--color-magenta)]/0 via-[var(--color-turquesa)]/0 to-[var(--color-ambar)]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none blur-2xl group-hover:from-[var(--color-magenta)]/15 group-hover:via-[var(--color-turquesa)]/10 group-hover:to-[var(--color-ambar)]/15" />

                <div className="relative">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-sans text-[11px] tracking-[0.35em] text-[var(--color-dourado)] tabular-nums">
                      0{i + 1}
                    </span>
                    <div className="h-[1px] w-10 bg-[var(--color-dourado)]/30" />
                  </div>

                  <Icon className="h-12 w-12 text-[var(--color-dourado-claro)] mb-6 transition-transform duration-500 group-hover:scale-110" />

                  <h3 className="font-display text-2xl text-[var(--color-creme)] mb-3">
                    {s.title}
                  </h3>

                  <p className="font-display italic text-base text-[var(--color-creme)]/70 leading-relaxed">
                    {s.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* fechamento */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-3xl mx-auto text-center pt-6 sm:pt-8"
        >
          <div className="h-px w-16 sm:w-20 bg-[var(--color-dourado)] mb-6 sm:mb-8 mx-auto" />
          <p className="font-display text-xl sm:text-2xl md:text-3xl leading-tight text-[var(--color-creme)]">
            Aqui, você não precisa fugir da vida.
            <br />
            <span className="italic text-[var(--color-dourado-claro)]">
              Você volta para ela com mais sentido.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================
   BLOCO 3 — EXPERIÊNCIAS (4 em uma linha + slider placeholder)
   ============================================================ */
// 18 imagens verticais do Portal Gaia
const ESPACO_IMAGES = [
  "/img/espaco-gaia-webp/IMG_0512.HEIC1.webp",
  "/img/espaco-gaia-webp/IMG_2934.webp",
  "/img/espaco-gaia-webp/IMG_4293.webp",
  "/img/espaco-gaia-webp/IMG_6454.webp",
  "/img/espaco-gaia-webp/IMG_4322.webp",
  "/img/espaco-gaia-webp/IMG_8155.webp",
  "/img/espaco-gaia-webp/IMG_6473.webp",
  "/img/espaco-gaia-webp/IMG_2942.webp",
  "/img/espaco-gaia-webp/IMG_4310.webp",
  "/img/espaco-gaia-webp/IMG_6533.webp",
  "/img/espaco-gaia-webp/IMG_4327.webp",
  "/img/espaco-gaia-webp/IMG_6545.webp",
  "/img/espaco-gaia-webp/IMG_8212.webp",
  "/img/espaco-gaia-webp/IMG_3316-1.webp",
  "/img/espaco-gaia-webp/IMG_6547.webp",
  "/img/espaco-gaia-webp/IMG_0517.HEIC1.webp",
  "/img/espaco-gaia-webp/IMG_6461.webp",
  "/img/espaco-gaia-webp/IMG_8213.webp",
];

function EspacoSlider() {
  // duplicamos a lista pra fazer loop infinito sem cortar
  const looped = [...ESPACO_IMAGES, ...ESPACO_IMAGES];

  const x = useMotionValue(0);
  const innerRef = useRef<HTMLDivElement>(null);
  // ref ao invés de state pra evitar closure stale no useAnimationFrame
  const isInteractingRef = useRef(false);
  const isDraggingRef = useRef(false);

  // velocidade do marquee (pixels por segundo)
  const SPEED_PX_PER_SEC = 75;

  // auto-scroll quando não há interação
  useAnimationFrame((_, delta) => {
    if (isInteractingRef.current || isDraggingRef.current) return;
    if (!innerRef.current) return;
    const halfWidth = innerRef.current.scrollWidth / 2;
    if (halfWidth === 0) return;

    let next = x.get() - (SPEED_PX_PER_SEC * delta) / 1000;
    if (next <= -halfWidth) next += halfWidth;
    x.set(next);
  });

  // normaliza x pra manter dentro do range [-halfWidth, 0)
  const normalizeX = () => {
    if (!innerRef.current) return;
    const halfWidth = innerRef.current.scrollWidth / 2;
    if (halfWidth === 0) return;
    let current = x.get();
    while (current > 0) current -= halfWidth;
    while (current <= -halfWidth) current += halfWidth;
    x.set(current);
  };

  return (
    <div
      className="relative overflow-hidden h-[320px] sm:h-[400px] md:h-[480px] cursor-grab active:cursor-grabbing select-none"
      onMouseEnter={() => {
        isInteractingRef.current = true;
      }}
      onMouseLeave={() => {
        isInteractingRef.current = false;
        normalizeX();
      }}
    >
      <motion.div
        ref={innerRef}
        className="flex gap-3 md:gap-4 h-full will-change-transform"
        style={{ x }}
        drag="x"
        dragMomentum={true}
        dragElastic={0.05}
        onDragStart={() => {
          isDraggingRef.current = true;
        }}
        onDragEnd={() => {
          isDraggingRef.current = false;
          normalizeX();
        }}
      >
        {looped.map((src, i) => (
          <div
            key={i}
            className="relative shrink-0 h-full rounded-xl sm:rounded-2xl overflow-hidden border border-[var(--color-dourado)]/25 bg-[var(--color-violeta-deep)]/5"
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-auto max-w-none block pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-violeta-deep)]/30 via-transparent to-transparent pointer-events-none" />
          </div>
        ))}
      </motion.div>

    </div>
  );
}

const PILARES = [
  {
    icon: FamilyIcon,
    title: "Gerações",
    lines: [
      "Espaço que acolhe as crianças",
      "União entre gerações",
      "Arte, natureza e presença",
    ],
  },
  {
    icon: MusicIcon,
    title: "Shows + Chill‑out + DJs",
    lines: [
      "Cerca de 4 a 5 apresentações por dia",
      "Curadoria que une diversão e conexão",
    ],
  },
  {
    icon: LeafIcon,
    title: "Vivências",
    lines: [
      "Práticas de bem-estar",
      "Terapias integrativas",
      "Imersão sustentável",
      "Atividades para crianças",
    ],
  },
  {
    icon: FlameIcon,
    title: "Ambiente Consciente",
    lines: [
      "Espaço seguro e integrado",
      "Perfeito para famílias",
      "Evento sem álcool",
    ],
  },
  {
    icon: PlateIcon,
    title: "Alimentação",
    lines: ["Em breve — curadoria gastronômica em construção"],
  },
];

function Bloco3Experiencias() {
  return (
    <section
      id="experiencias"
      className="relative py-20 sm:py-28 md:py-44 bg-[var(--color-creme)] text-[var(--color-violeta)] overflow-hidden"
    >
      <div className="absolute inset-0 bg-noise opacity-20" style={{ mixBlendMode: "multiply" }} />

      <div className="relative container mx-auto px-5 sm:px-8 md:px-16 max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1 }}
          className="font-display text-[34px] sm:text-5xl md:text-7xl leading-[1.1] sm:leading-[1.02] tracking-[-0.02em] [text-wrap:balance] max-w-4xl mb-12 sm:mb-16"
        >
          Um festival construído para{" "}
          <span className="italic text-gradient-gold">te expandir</span> — em vários
          níveis.
        </motion.h2>

        {/* slider de imagens do espaço — marquee infinito */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1 }}
          className="mb-16 sm:mb-20 md:mb-24"
        >
          <div className="flex items-baseline justify-between mb-4 sm:mb-5">
            <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.4em] uppercase text-[var(--color-violeta)]/50">
              O espaço
            </span>
            <span className="font-display italic text-xs sm:text-sm text-[var(--color-violeta)]/40">
              ↓ imagens do Portal Gaia
            </span>
          </div>

          <EspacoSlider />
        </motion.div>

        {/* 5 pilares em uma linha no desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 sm:gap-8 lg:gap-7 xl:gap-9">
          {PILARES.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col"
              >
                <div className="relative mb-6 sm:mb-7 h-14 w-14 sm:h-16 sm:w-16 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--color-turquesa)]/0 via-[var(--color-magenta)]/0 to-[var(--color-ambar)]/0 blur-xl transition-all duration-700 group-hover:from-[var(--color-turquesa)]/30 group-hover:via-[var(--color-magenta)]/30 group-hover:to-[var(--color-ambar)]/30" />
                  <Icon className="relative z-10 h-11 w-11 sm:h-12 sm:w-12 text-[var(--color-violeta)] transition-transform duration-500 group-hover:scale-110" />
                </div>

                <div className="flex items-baseline gap-3 mb-3 sm:mb-4">
                  <span className="font-sans text-[11px] tracking-[0.35em] text-[var(--color-dourado)] tabular-nums">
                    0{i + 1}
                  </span>
                  <div className="h-[1px] flex-1 bg-[var(--color-dourado)]/30" />
                </div>

                <h3 className="font-display text-2xl md:text-[26px] lg:text-[22px] xl:text-[26px] leading-tight tracking-tight mb-3 sm:mb-4 text-[var(--color-violeta)] [text-wrap:balance]">
                  {p.title}
                </h3>

                <ul className="space-y-2 font-sans text-sm md:text-[15px] lg:text-[14px] xl:text-[15px] text-[var(--color-violeta)]/70 leading-relaxed">
                  {p.lines.map((l) => (
                    <li key={l}>· {l}</li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   BLOCO 4 — OPÇÕES DE INGRESSO
   ============================================================ */
const OPCOES = [
  { tag: "Opção 01", title: "A definir", desc: "Em breve" },
  { tag: "Opção 02", title: "A definir", desc: "Em breve" },
  { tag: "Opção 03", title: "A definir", desc: "Em breve" },
];

function Bloco4Opcoes() {
  return (
    <section
      id="ingressos"
      className="relative pb-20 sm:pb-28 md:pb-44 bg-[var(--color-creme)] text-[var(--color-violeta)] overflow-hidden"
    >
      <div className="absolute inset-0 bg-noise opacity-15" style={{ mixBlendMode: "multiply" }} />

      <div className="relative container mx-auto px-5 sm:px-8 md:px-16 max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1 }}
          className="font-display text-[34px] sm:text-5xl md:text-7xl leading-[1.1] sm:leading-[1.02] tracking-[-0.02em] [text-wrap:balance] max-w-4xl mb-10 sm:mb-12"
        >
          Escolha como você deseja{" "}
          <span className="italic text-gradient-gold">viver o Aura Gaia.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display italic text-lg sm:text-xl md:text-2xl text-[var(--color-violeta)]/70 max-w-2xl mb-14 sm:mb-20"
        >
          As opções de ingressos estão sendo finalizadas. Em breve aqui.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8">
          {OPCOES.map((opt, i) => (
            <motion.div
              key={opt.tag}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.9, delay: i * 0.08 }}
              className="relative pt-8 border-t border-[var(--color-dourado)]/40"
            >
              <span className="absolute -top-3 left-0 font-sans text-[11px] tracking-[0.3em] text-[var(--color-dourado)] bg-[var(--color-creme)] pr-4">
                {opt.tag}
              </span>
              <h3 className="font-display text-3xl md:text-4xl mb-3 text-[var(--color-violeta)]/40">
                {opt.title}
              </h3>
              <p className="font-sans text-sm text-[var(--color-violeta)]/50 uppercase tracking-wider">
                {opt.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   BLOCO 5 — LOTES
   ============================================================ */
const LOTES = [
  {
    n: "01",
    label: "Lote 1 — disponível agora",
    lines: ["Menor valor", "Quantidade limitada"],
    status: "active",
  },
  {
    n: "02",
    label: "Lote 2 — próximo",
    lines: ["Valor maior"],
    status: "soon",
  },
  {
    n: "03",
    label: "Lote 3 — final",
    lines: ["Últimas vagas", "Valor maior"],
    status: "soon",
  },
];

function Bloco5Lotes() {
  return (
    <section className="relative py-20 sm:py-28 md:py-44 bg-[var(--color-violeta-deep)] overflow-hidden">
      <div className="absolute inset-0 bg-aurora opacity-90" />
      <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />

      <div className="relative container mx-auto px-5 sm:px-8 md:px-16 max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1 }}
          className="font-display text-[34px] sm:text-5xl md:text-7xl leading-[1.1] sm:leading-[1.02] tracking-[-0.02em] [text-wrap:balance] text-[var(--color-creme)] max-w-4xl mb-14 sm:mb-20"
        >
          Quanto antes você entra,{" "}
          <span className="italic text-gradient-gold">menos você paga.</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--color-dourado)]/20 mb-12 sm:mb-16 rounded-2xl overflow-hidden">
          {LOTES.map((l, i) => (
            <motion.div
              key={l.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.9, delay: i * 0.1 }}
              className={`relative p-7 sm:p-9 md:p-10 ${
                l.status === "active"
                  ? "bg-gradient-to-br from-[var(--color-violeta)] to-[var(--color-violeta-deep)]"
                  : "bg-[var(--color-violeta-deep)]/80"
              }`}
            >
              <div className="flex items-center justify-between mb-6 sm:mb-8">
                <span className="font-display italic text-3xl sm:text-4xl text-[var(--color-dourado)]">
                  {l.n}
                </span>
                {l.status === "active" ? (
                  <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-[var(--color-turquesa)]">
                    <span className="h-2 w-2 rounded-full bg-[var(--color-turquesa)] animate-pulse" />
                    ativo
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-[var(--color-creme)]/40">
                    em breve
                  </span>
                )}
              </div>
              <h4 className="font-display text-xl sm:text-2xl md:text-3xl leading-tight text-[var(--color-creme)] mb-4 sm:mb-5">
                {l.label}
              </h4>
              <ul className="space-y-2 font-sans text-sm text-[var(--color-creme)]/75 uppercase tracking-wider">
                {l.lines.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="mt-[7px] inline-block h-[3px] w-[3px] rounded-full bg-[var(--color-dourado)]" />
                    {line}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <p className="font-display italic text-lg md:text-xl text-[var(--color-creme)]/75 max-w-md">
            A virada de lote acontece automaticamente ao atingir o limite.
          </p>
          <CtaButton href="#comprar">Quero garantir minha presença</CtaButton>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================
   BLOCO 6 — CONVITE (3 linhas, espaços padronizados)
   ============================================================ */
function Bloco6Convite() {
  return (
    <section
      id="convite"
      className="relative py-20 sm:py-28 md:py-44 lg:py-52 bg-[var(--color-creme)] text-[var(--color-violeta)] overflow-hidden"
    >
      <div className="absolute inset-0 bg-noise opacity-25" style={{ mixBlendMode: "multiply" }} />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none">
        <AuraIcon size={780} animated={false} />
      </div>

      <div className="relative container mx-auto px-5 sm:px-8 md:px-16 max-w-6xl">
        {/* Headline — flui natural com balance wrap */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1 }}
          className="font-display text-[22px] sm:text-[32px] md:text-[44px] lg:text-[52px] leading-[1.4] sm:leading-[1.25] tracking-[-0.02em] text-center max-w-5xl mx-auto [text-wrap:balance]"
        >
          O Aura Gaia é para quem está afim de{" "}
          <span className="italic text-gradient-gold">
            agarrar o infinito de autenticidade
          </span>{" "}
          que habita todos os seres.
        </motion.h2>

        {/* separador padronizado */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="my-10 sm:my-14 md:my-20 h-px w-16 sm:w-20 md:w-24 bg-[var(--color-dourado)] mx-auto origin-center"
        />

        {/* complemento */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display italic text-base sm:text-xl md:text-2xl leading-[1.55] sm:leading-[1.7] max-w-3xl mx-auto text-[var(--color-violeta)]/75 text-center [text-wrap:balance]"
        >
          O convite é simples: proporcionar um espaço inspirador o suficiente para
          que o que é verdadeiro em você possa emergir sem esforço.
        </motion.p>
      </div>
    </section>
  );
}

/* ============================================================
   BLOCO 7 — FECHAMENTO (rediagramado)
   ============================================================ */
function Bloco7Fechamento() {
  return (
    <section
      id="comprar"
      className="relative py-24 sm:py-32 md:py-52 bg-[var(--color-violeta-deep)] overflow-hidden"
    >
      <div className="absolute inset-0 bg-aurora opacity-95" />
      <div className="absolute inset-0 bg-noise opacity-40 mix-blend-overlay" />
      <Particles count={20} />

      <div className="relative container mx-auto px-5 sm:px-8 md:px-16 max-w-5xl">
        {/* Headline em duas linhas balanceadas */}
        <div className="text-center mb-14 sm:mb-16 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1 }}
            className="font-display text-[30px] sm:text-5xl md:text-6xl leading-[1.15] sm:leading-[1.1] tracking-[-0.02em] text-[var(--color-creme)] mb-5 sm:mb-7"
          >
            Você pode chegar como você é,
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-display italic text-[26px] sm:text-4xl md:text-5xl text-gradient-gold leading-[1.2] sm:leading-[1.15] max-w-4xl mx-auto"
          >
            mas dificilmente sairá da mesma forma.
          </motion.p>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.9 }}
          className="flex justify-center"
        >
          <CtaButton href="#ingressos">Já me sinto parte</CtaButton>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================
   RODAPÉ — logo horizontal (ícone + tipo)
   ============================================================ */
function RodapeMinimal() {
  return (
    <footer className="relative bg-[var(--color-violeta-deep)] text-[var(--color-creme)] overflow-hidden border-t border-[var(--color-dourado)]/15">
      <div className="absolute inset-0 bg-aurora opacity-60" />
      <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />

      <div className="relative container mx-auto px-5 sm:px-8 md:px-16 py-12 sm:py-14 md:py-16 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] gap-10 sm:gap-12 items-start">
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src="/brand/marca-auragaia-horizontal-oficial-positivo.svg"
              alt="Aura Gaia Festival"
              className="h-12 sm:h-14 md:h-16 w-auto mb-5 sm:mb-6"
            />
            <p className="font-display italic text-[var(--color-creme)]/60 max-w-sm">
              Entretenimento que nutre. 19 e 20 de setembro.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-[10px] tracking-[0.4em] uppercase text-[var(--color-dourado)] mb-5 sm:mb-6">
              Navegação
            </h4>
            <ul className="space-y-3 font-display text-base sm:text-lg text-[var(--color-creme)]/80">
              <li><a href="#experiencias" className="hover:text-[var(--color-dourado-claro)] transition-colors">Experiências</a></li>
              <li><a href="#ingressos" className="hover:text-[var(--color-dourado-claro)] transition-colors">Ingressos</a></li>
              <li><a href="#convite" className="hover:text-[var(--color-dourado-claro)] transition-colors">Convite</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[10px] tracking-[0.4em] uppercase text-[var(--color-dourado)] mb-5 sm:mb-6">
              Contato
            </h4>
            <ul className="space-y-3 font-sans text-sm sm:text-base text-[var(--color-creme)]/80">
              <li className="break-all">contato@auragaia.com.br</li>
              <li>@auragaiafestival</li>
              <li>19 e 20 de setembro</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
