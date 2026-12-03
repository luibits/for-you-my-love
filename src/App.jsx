
import { motion } from "motion/react";
import { Heart, ArrowDown } from "lucide-react";

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-[#F0E5E6]">

      {/* TELA INICIAL COM BANNER DE FUNDO */}
      <section
        className="
          relative flex min-h-screen flex-col
          bg-cover bg-no-repeat
          bg-center
          max-sm:bg-[position:58%_center]
        "
        style={{
          backgroundImage: "url('/images/banner-lindo.webp')",
        }}
      >

        {/* CAMADA ESCURA SOBRE A IMAGEM */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/90" />

        {/* CABEÇALHO */}
        <header className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-10">

          <span className="text-sm font-semibold tracking-[0.2em] text-[#F0E5E6] drop-shadow-lg">
            Happy Birthday, my love :)
          </span>

          <span className="rounded-full border border-[#650F20] bg-black/30 px-3 py-1 text-xs text-[#F0E5E6] backdrop-blur-sm">
            18.12.2026
          </span>

        </header>

        {/* CONTEÚDO PRINCIPAL */}
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 px-4 pb-12 pt-4 sm:px-8">

          {/* MENSAGEM */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center text-center"
          >

            <div className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[#F0E5E6] drop-shadow-lg">
              <Heart size={14} />
              Hoje o dia é todinho seu
              <Heart size={14} />
            </div>

            <h1 className="font-serif text-3xl font-bold leading-tight text-white drop-shadow-lg sm:text-5xl">
              Feliz aniversário,
              <span className="mt-1 block text-[#C52A48]">
                meu amor!
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F0E5E6] drop-shadow-lg sm:text-base">
              Mais um ano sendo essa mulher perfeita, linda e
              levemente insuportável que eu tenho o privilégio de chamar
              de minha. &lt;3

              <span className="mt-2 block">
                Preparei umas coisinhas pra você. Espero que goste,
                porque deu trabalho pra caralho. &gt;:/
              </span>
            </p>

            {/* BOTÃO */}
            <a
              href="#proxima-parte"
              className="mt-8 inline-flex items-center gap-3 rounded-sm border border-[#991B32] bg-[#650F20]/90 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-black/40 backdrop-blur-sm transition duration-300 hover:scale-105 hover:bg-[#991B32] active:scale-95"
            >
              Pode clicar, não morde.
              <ArrowDown size={17} />
            </a>

          </motion.div>

        </div>

        {/* RODAPÉ */}
        <footer className="relative z-10 pb-5 text-center text-xs text-[#F0E5E6]/70 drop-shadow-lg">
          Feito com amor e com muito surtos de programação.
          <Heart className="mx-auto mt-2 text-[#991B32]" size={15} />
        </footer>

      </section>

      {/* PRÓXIMA PARTE - PROVISÓRIA */}
      <section
        id="proxima-parte"
        className="flex min-h-[45vh] flex-col items-center justify-center gap-4 bg-[#180B0E] px-5 py-16 text-center"
      >
        <Heart size={28} className="text-[#650F20]" />

        <h2 className="font-serif text-2xl text-[#F0E5E6]">
          Calma, criatura...
        </h2>

        <p className="max-w-sm text-sm leading-relaxed text-[#B9A3A5]">
          A surpresa está só começando. Ainda tem muita coisa
          preparada pra você. 🦇
        </p>

      </section>

    </main>
  );
}

export default App;
