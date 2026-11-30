import Image from "next/image";
import { preload } from "react-dom";
import { MessageCircle } from "lucide-react";
import { Bolhas, Onda } from "./Decor";
import { LINKS, PESSOA } from "@/lib/site";

// Animações em CSS puro (globals.css): começam assim que a página é pintada,
// sem esperar o JavaScript — bom para a velocidade (LCP).
const atraso = (s) => ({ "--d": `${s}s` });

// Foto já recortada no formato em que aparece (4:5), em WebP e em dois tamanhos:
// o celular baixa a de 400px em vez do JPEG inteiro de 1200px (~74 KB).
// É o maior elemento da tela, então pesa direto no LCP.
const FOTO = {
  src: "/images/grazielle-retrato-640.webp",
  srcSet: [400, 640].map((w) => `/images/grazielle-retrato-${w}.webp ${w}w`).join(", "),
  sizes: "(min-width: 1024px) 470px, 384px",
};

export default function Hero() {
  // Avisa o navegador logo no <head> para buscar a foto com prioridade alta
  preload(FOTO.src, {
    as: "image",
    imageSrcSet: FOTO.srcSet,
    imageSizes: FOTO.sizes,
    fetchPriority: "high",
  });

  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-28 lg:pt-44 lg:pb-36">
      {/* Fundo suave, bolhas de aquário e os peixinhos da marca */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-azul-serenity-soft via-off-white to-azul-serenity-soft/60" />
      <div className="pointer-events-none absolute -top-24 -right-32 -z-10 h-[420px] w-[420px] rounded-full bg-azul-serenity/40 blur-3xl" />
      <Bolhas className="-z-10 text-azul-serenity" />

      <Image
        src="/images/logo-peixe.png"
        alt=""
        width={90}
        height={95}
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] top-32 -z-10 h-20 w-auto opacity-[0.3] animate-swim-a hidden sm:block"
      />
      <Image
        src="/images/logo-peixe.png"
        alt=""
        width={70}
        height={74}
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] bottom-24 -z-10 h-16 w-auto opacity-[0.26] animate-swim-b hidden sm:block"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8 grid lg:grid-cols-[1.08fr_0.92fr] gap-16 lg:gap-10 items-center">
        {/* Texto */}
        <div>
          <p className="entrar text-[13px] font-bold uppercase tracking-[0.18em] text-terracota-dark" style={atraso(0)}>
            {PESSOA.titulo} · {PESSOA.crp}
          </p>

          <h1
            className="entrar mt-5 font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.12] text-azul-profundo-dark max-w-2xl"
            style={atraso(0.08)}
          >
            Entender{" "}
            <span className="relative isolate whitespace-nowrap">
              suas emoções
              {/* Grifo abóbora que se estende sob as palavras */}
              <span aria-hidden="true" className="grifo absolute inset-x-0 bottom-[0.06em] -z-10 h-[0.3em] rounded-full bg-abobora/55" />
            </span>
            {/* No computador, quebra depois de "emoções"; no celular, o texto quebra sozinho */}
            <br className="hidden sm:block" /> é o primeiro passo.
          </h1>

          {/* Texto de apresentação (o mesmo do perfil no Psymeet) */}
          <div
            className="entrar mt-7 space-y-4 text-[17px] leading-relaxed text-azul-profundo/90 max-w-xl"
            style={atraso(0.18)}
          >
            <p>
              Sou psicóloga e acredito na potência da escuta sensível, do acolhimento e do cuidado com a saúde emocional.
              Carrego comigo a ciência de que cada indivíduo tem a sua maneira de enxergar o mundo — uma visão única,
              moldada por vivências, sentimentos e histórias.
            </p>
            <p>
              Na psicoterapia, convido você a reavaliar suas experiências com leveza, consciência e gentileza, para que
              juntos possamos construir caminhos mais saudáveis e autênticos. Acredito que cada ser humano carrega suas
              próprias questões biopsicossociais, e por isso meu trabalho é guiado pelo respeito à singularidade de cada
              pessoa.
            </p>
            <p>
              Ofereço um espaço terapêutico seguro, acolhedor e voltado para o momento presente, onde você pode se
              expressar livremente, sem julgamentos. Minha atuação é orientada pela Terapia Cognitivo-Comportamental
              (TCC), uma abordagem que busca compreender e transformar pensamentos, emoções e comportamentos,
              promovendo bem-estar e autoconhecimento.
            </p>
            <p>
              Seja qual for o seu momento, estou aqui para caminhar ao seu lado, com empatia, presença e cuidado.
            </p>
          </div>

          <div className="entrar mt-10 flex flex-col sm:flex-row sm:items-center gap-5" style={atraso(0.3)}>
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-terracota-dark hover:bg-terracota-deep text-off-white px-7 py-3.5 text-[15px] font-semibold transition-all hover:-translate-y-0.5 shadow-[0_8px_24px_-8px_rgba(200,117,82,0.55)]"
            >
              <MessageCircle size={18} strokeWidth={2.4} />
              Agendar uma conversa
            </a>

            <div className="text-sm leading-tight text-cinza-azulado">
              <p className="font-semibold text-azul-profundo-dark">{PESSOA.nomeCompleto}</p>
              <p>Atendimento online</p>
            </div>
          </div>
        </div>

        {/* Foto */}
        <div className="foto-entrar relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute inset-0 translate-x-4 translate-y-5 bg-abobora/35 blob" />
          <div className="relative blob overflow-hidden border-[6px] border-off-white shadow-[0_30px_60px_-20px_rgba(53,108,125,0.35)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- site estático, sem otimizador de imagens */}
            <img
              src={FOTO.src}
              srcSet={FOTO.srcSet}
              sizes={FOTO.sizes}
              alt="Grazielle Bello, psicóloga, sorrindo, sentada num sofá"
              width={640}
              height={800}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover aspect-[4/5]"
            />
          </div>
        </div>
      </div>

      <Onda cor="var(--color-off-white)" />
    </section>
  );
}
