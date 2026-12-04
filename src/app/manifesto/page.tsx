"use client";

import { motion } from "motion/react";
import { AuraIcon } from "@/components/AuraIcon";
import { CtaButton } from "@/components/CtaButton";
import { Particles } from "@/components/Particles";

export default function ManifestoPage() {
  return (
    <main className="relative bg-[var(--color-violeta-deep)] text-[var(--color-creme)]">
      <Topbar />
      <Hero />
      <Conteudo />
      <Convite />
      <Rodape />
    </main>
  );
}

/* ============================================================
   TOPBAR
   ============================================================ */
function Topbar() {
  return (
    <header className="relative z-30 w-full">
      <div className="absolute inset-0 bg-[var(--color-violeta-deep)]/40 backdrop-blur-sm" />
      <div className="relative container mx-auto px-5 sm:px-8 md:px-16 pt-6 sm:pt-8 pb-5 sm:pb-6">
        <div className="flex items-center justify-center">
          <a href="/" className="block">
            <img
              src="/brand/marca-auragaia-horizontal-oficial-positivo.svg"
              alt="Aura Gaia Festival"
              className="h-10 sm:h-12 md:h-14 w-auto"
            />
          </a>
        </div>
      </div>
    </header>
  );
}

/* ============================================================
   HERO
   ============================================================ */
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-aurora opacity-95" />
      <div className="absolute inset-0 bg-noise opacity-40 mix-blend-overlay" />
      <Particles count={24} />

      {/* árvore decorativa atrás */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07] pointer-events-none">
        <AuraIcon size={780} animated={false} />
      </div>

      <div className="relative container mx-auto px-5 sm:px-8 md:px-16 py-20 sm:py-28 md:py-40 max-w-5xl">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="font-display text-[52px] sm:text-[80px] md:text-[120px] leading-[0.95] tracking-[-0.03em] text-[var(--color-creme)] text-center"
        >
          <span className="italic text-gradient-gold">Manifesto</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="my-10 sm:my-14 h-px w-20 sm:w-24 bg-[var(--color-dourado)] mx-auto origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="font-display italic text-xl sm:text-2xl md:text-4xl leading-[1.3] sm:leading-[1.25] text-[var(--color-creme)]/90 text-center max-w-3xl mx-auto"
        >
          O que nasce do que sustenta, aproxima e permanece.
        </motion.p>
      </div>
    </section>
  );
}

/* ============================================================
   CONTEÚDO — seções editoriais
   ============================================================ */
const SECOES = [
  {
    kicker: "Abertura",
    isOpener: true,
    paragrafo:
      "O Festival Aura Gaia nasce do que sustenta, aproxima e permanece.",
  },
  {
    kicker: "Música",
    paragrafo:
      "Aqui, a música é linguagem. Ela organiza o encontro, afina as presenças e cria um campo onde as pessoas realmente se atravessam. No festival, você vai sentir o ritmo conduzindo o corpo e sincronizando o cérebro; movimentos entrando em ressonância, padrões internos se reconfigurando a partir dos estímulos externos. O que antes era individual começa, naturalmente, a se tornar coletivo.",
  },
  {
    kicker: "Cultura",
    paragrafo:
      "A cultura pulsa nas expressões, nos saberes e nas formas de criar e compartilhar. Ela amplia o olhar, dá contexto ao sentir e amadurece a experiência em significado. Compreendemos que aquilo que percorre gerações brota do reconhecimento das múltiplas histórias, repertórios e das formas únicas que cada pessoa tem de ocupar o mundo.",
  },
  {
    kicker: "Bem-estar",
    paragrafo:
      "O bem-estar não aparece como ideia, ele se instala no corpo. Na respiração que se aprofunda, no sistema que desacelera, na consciência que se expande quando o excesso se desfaz. O Aura oferece esse terreno: um espaço onde o organismo encontra condições reais de se regular.",
  },
  {
    kicker: "Sustentabilidade",
    paragrafo:
      "A sustentabilidade não é discurso, é prática constante. No Portal Gaia, isso se traduz na regeneração do solo, no manejo consciente dos resíduos e na redução de descartáveis. Está presente no uso responsável dos recursos naturais e na construção de ambientes que dialogam com o entorno, em vez de se impor sobre ele.",
  },
  {
    kicker: "Presença",
    paragrafo:
      "Acreditamos que viver bem e buscar evolução não precisa estar separado de se divertir, extravasar e celebrar a liberdade de um corpo que se percebe além do universo material. Presença não precisa ser silêncio absoluto. Intensidade não precisa vir do excesso.",
  },
  {
    kicker: "Lucidez",
    paragrafo:
      "Ao optar por um ambiente livre de bebidas alcoólicas, o Aura Gaia convida a uma imersão mais nítida e íntegra. As relações se desenham sem intermediários, guiadas por atenção plena e escuta refinada. A vitalidade se mantém lúcida, permitindo que a potência venha do estado natural.",
  },
  {
    kicker: "Famílias",
    paragrafo:
      "Nesse mesmo movimento, o festival se abre com ainda mais atenção para as famílias. Crianças não apenas são bem-vindas, mas integradas ao evento, com atividades pensadas exclusivamente para elas, respeitando seus tempos e curiosidades.",
  },
  {
    kicker: "Entretenimento que nutre",
    paragrafo:
      "O Aura Gaia é um entretenimento que nutre. Você pode chegar como você é, mas dificilmente sairá da mesma forma. Há quem venha pela música e descubra o próprio ritmo. Quem venha pelo descanso e se renove no movimento. Quem venha pela curiosidade e leve consigo um belo renascimento.",
  },
  {
    kicker: "Cerrado mineiro",
    paragrafo:
      "Essa é a estreia de um movimento que escolhe os horizontes abertos do Cerrado mineiro como solo fértil; onde a vida resiste e ensina. Um território de raízes profundas, que falam tanto da força das árvores quanto da riqueza das raízes culturais da região; vivas, diversas e profundamente firmadas na forma de existir e celebrar.",
  },
  {
    kicker: "Síntese",
    paragrafo:
      "Nem todo festival é sobre escapar do dia a dia. Alguns harmonizam o que você nem sabia que precisava, mudando definitivamente a forma como você vive o agora. O Aura Gaia é para quem está afim de agarrar o infinito de autenticidade que habita todos os seres.",
  },
];

function Conteudo() {
  return (
    <section className="relative bg-[var(--color-creme)] text-[var(--color-violeta)] overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-20" style={{ mixBlendMode: "multiply" }} />

      {/* árvore fantasma no fundo */}
      <div className="absolute right-[-180px] top-[20%] opacity-[0.04] pointer-events-none">
        <AuraIcon size={720} animated={false} />
      </div>

      <div className="relative container mx-auto px-5 sm:px-6 md:px-16 py-20 sm:py-28 md:py-40 max-w-3xl">
        {SECOES.map((s, i) => (
          <ManifestoBlock key={s.kicker} index={i} {...s} />
        ))}
      </div>
    </section>
  );
}

function ManifestoBlock({
  kicker,
  paragrafo,
  isOpener,
  index,
}: {
  kicker: string;
  paragrafo: string;
  isOpener?: boolean;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative ${index === 0 ? "" : "mt-12 sm:mt-16 md:mt-24 pt-12 sm:pt-16 md:pt-24 border-t border-[var(--color-dourado)]/25"}`}
    >
      {/* kicker / número */}
      <div className="flex items-baseline gap-3 sm:gap-5 mb-6 sm:mb-7 md:mb-9">
        <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.35em] text-[var(--color-dourado)] tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="h-[1px] w-6 sm:w-8 bg-[var(--color-dourado)]/50" />
        <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.35em] sm:tracking-[0.4em] uppercase text-[var(--color-violeta)]/70">
          {kicker}
        </span>
      </div>

      {/* parágrafo */}
      {isOpener ? (
        <p className="font-display text-[24px] sm:text-[28px] md:text-[40px] lg:text-[48px] leading-[1.22] sm:leading-[1.18] tracking-[-0.02em] text-[var(--color-violeta)]">
          <span className="font-display italic text-gradient-gold">
            {paragrafo}
          </span>
        </p>
      ) : (
        <p className="font-display text-lg sm:text-xl md:text-[26px] leading-[1.55] text-[var(--color-violeta)]/90">
          {paragrafo}
        </p>
      )}
    </motion.article>
  );
}

/* ============================================================
   CONVITE FINAL
   ============================================================ */
function Convite() {
  return (
    <section className="relative bg-[var(--color-violeta-deep)] overflow-hidden">
      <div className="absolute inset-0 bg-aurora opacity-95" />
      <div className="absolute inset-0 bg-noise opacity-40 mix-blend-overlay" />
      <Particles count={18} />

      <div className="relative container mx-auto px-5 sm:px-8 md:px-16 py-24 sm:py-32 md:py-52 max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1 }}
          className="font-display italic text-xl sm:text-3xl md:text-[40px] leading-[1.35] sm:leading-[1.3] text-[var(--color-creme)] max-w-4xl mx-auto mb-12 sm:mb-16"
        >
          O convite é simples: proporcionar um espaço inspirador o suficiente para
          que <span className="text-gradient-gold">o que é verdadeiro em você</span>{" "}
          possa emergir sem esforço.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="flex justify-center"
        >
          <CtaButton href="/#ingressos">Quero atravessar esse Portal</CtaButton>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================
   RODAPÉ
   ============================================================ */
function Rodape() {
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
              <li><a href="/#experiencias" className="hover:text-[var(--color-dourado-claro)] transition-colors">Experiências</a></li>
              <li><a href="/#ingressos" className="hover:text-[var(--color-dourado-claro)] transition-colors">Ingressos</a></li>
              <li><a href="/manifesto" className="hover:text-[var(--color-dourado-claro)] transition-colors">Manifesto</a></li>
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
