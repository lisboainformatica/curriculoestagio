import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * ResumeSite component
 * --------------------
 * desenvolvido por Vinícius Silva de Andrade para apresentar meu currículo e portfólio.
 * Focado em clareza, responsividade e usabilidade, com design moderno e profissional.
 * Utiliza React, Tailwind CSS e Framer Motion para uma experiência interativa.
 * 
 * Se você é um recrutador ou empregador, sinta-se à vontade para explorar meu site
 * e entrar em contato. Estou aberto a oportunidades de estágio em desenvolvimento web.
 * 
 * Obrigado pela visita!
 */

export default function ResumeSite() {
  // Point to the image placed in your public folder. This does NOT require a
  // static import and therefore avoids build-time resolution errors.
  const profilePic = "/EU.jpg";

  // Simple generated avatar fallback (no CORS issues, quick and reliable).
  const fallbackPic = "https://ui-avatars.com/api/?name=Vinicius+Andrade&background=4F46E5&color=fff&size=512";

  const pdfFile = "/Curriculo-Vinicius-Silva-Andrade.pdf";
  const [menuOpen, setMenuOpen] = useState(false);

  // Helper to apply graceful fallback if image fails to load at runtime
  const onImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallbackPic;
  };

  return (
    <div style={{ scrollBehavior: "smooth" }} className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-indigo-50 text-gray-900 font-sans">
      {/* HEADER */}
      <header className="bg-white/80 backdrop-blur shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <motion.img
              src={profilePic}
              alt="Foto de Vinícius Silva de Andrade"
              onError={onImageError}
              className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            />

            <div>
              <h1 className="text-xl font-bold">Vinícius Silva de Andrade</h1>
              <p className="text-xs text-gray-600">Estágio em Desenvolvimento Web — Ilhéus, BA</p>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="space-x-4 text-sm font-medium text-indigo-700 hidden md:block" aria-label="Navegação principal">
            <a href="#projects" className="hover:underline">Projetos</a>
            <a href="#skills" className="hover:underline">Habilidades</a>
            <a href="#experience" className="hover:underline">Experiência</a>
            <a href="#contact" className="hover:underline">Contato</a>
          </nav>

          {/* Mobile button */}
          <button
            className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            <span className="block w-6 h-0.5 bg-indigo-700 mb-1"></span>
            <span className="block w-6 h-0.5 bg-indigo-700 mb-1"></span>
            <span className="block w-6 h-0.5 bg-indigo-700"></span>
          </button>
        </div>

        {/* Mobile nav menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-4"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <a href="#projects" className="block text-indigo-700 hover:underline" onClick={() => setMenuOpen(false)}>Projetos</a>
              <a href="#skills" className="block text-indigo-700 hover:underline" onClick={() => setMenuOpen(false)}>Habilidades</a>
              <a href="#experience" className="block text-indigo-700 hover:underline" onClick={() => setMenuOpen(false)}>Experiência</a>
              <a href="#contact" className="block text-indigo-700 hover:underline" onClick={() => setMenuOpen(false)}>Contato</a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* HERO */}
        <motion.section
          className="relative bg-gradient-to-r from-indigo-100 to-indigo-50 p-8 sm:p-10 rounded-2xl shadow-md mb-12 overflow-hidden"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute right-0 top-0 w-40 h-40 bg-indigo-200 rounded-full blur-3xl opacity-30 hidden lg:block"></div>

          <div className="md:flex md:items-center md:justify-between relative z-10">
            <div className="md:w-2/3">
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-indigo-900">Desenvolvedor Web em Transição de Carreira</h2>
              <p className="mt-4 text-gray-700 leading-relaxed">Sou Vinícius — em transição da carreira militar para tecnologia. Trago disciplina, resiliência e foco em resultados. Atualmente cursando Análise e Desenvolvimento de Sistemas, com experiência em suporte, redes e cibersegurança.</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={pdfFile}
                  className="px-5 py-3 bg-indigo-600 text-white rounded-lg shadow hover:shadow-lg hover:-translate-y-1 transform transition"
                  download
                >
                  📄 Baixar Currículo
                </a>

                <a
                  href="mailto:viniciusandrade.sistemas@gmail.com"
                  className="px-5 py-3 border border-indigo-600 text-indigo-700 rounded-lg hover:bg-indigo-50 hover:-translate-y-1 transform transition"
                >
                  ✉️ Entrar em contato
                </a>
              </div>
            </div>

            <div className="mt-6 md:mt-0 md:w-1/3 flex justify-center">
              <motion.img
                src={profilePic}
                alt="Foto de Vinícius Silva de Andrade"
                onError={onImageError}
                className="w-44 h-56 sm:w-52 sm:h-64 object-cover rounded-2xl shadow-lg border-4 border-white"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              />
            </div>
          </div>

          <div className="mt-6 relative z-10">
            <blockquote className="border-l-4 border-indigo-400 pl-4 text-gray-800 italic text-base sm:text-lg">"Desafio: se, durante o primeiro mês de estágio, minha dedicação e entrega não corresponderem às expectativas, a empresa não precisará remunerar o período — peço apenas a oportunidade de mostrar meu valor."</blockquote>
          </div>
        </motion.section>

        {/* SKILLS */}
        <section id="skills" className="mb-12">
          <h3 className="text-2xl font-bold text-indigo-800 mb-6">💻 Habilidades Técnicas</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Front-end", desc: "HTML, CSS, JavaScript, React" },
              { title: "Back-end & DB", desc: "Node.js, Express, MySQL, SQL" },
              { title: "Segurança & Redes", desc: "Ethical Hacking, Wireshark, Nmap" },
              { title: "Ferramentas", desc: "Git/GitHub, Docker (básico), VS Code, Azure" },
              { title: "Soft Skills", desc: "Disciplina, resiliência, liderança, comunicação" },
            ].map((skill, idx) => (
              <motion.div key={idx} className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition" whileHover={{ scale: 1.03 }}>
                <h4 className="font-semibold">{skill.title}</h4>
                <p className="text-sm text-gray-600 mt-2">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mb-12">
          <h3 className="text-2xl font-bold text-indigo-800 mb-6">🚀 Projetos</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Website Cidade Nova FM", desc: "Desenvolvimento completo do site institucional, do design ao deploy.", link: "https://cidadenovafm.com.br" },
              { title: "Portfólio Pessoal", desc: "Projetos front-end e automações em Python e JavaScript.", link: "https://lisboainformatica.github.io/viniciusandrade2" },
              { title: "Laboratório de Cibersegurança", desc: "Simulação de ataques e defesas com Kali Linux, Wireshark." },
              { title: "Projeto de Machine Learning", desc: "Modelo preditivo em Python para análise de dados (DIO)." },
            ].map((proj, idx) => (
              <motion.article key={idx} className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx * 0.15 }} viewport={{ once: true }}>
                <div>
                  <h4 className="font-semibold">{proj.title}</h4>
                  <p className="text-sm text-gray-600 mt-2">{proj.desc}</p>
                </div>
                {proj.link && (
                  <a href={proj.link} target="_blank" rel="noreferrer" className="mt-4 inline-block text-indigo-600 underline">Ver mais →</a>
                )}
              </motion.article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mb-12">
          <h3 className="text-2xl font-bold text-indigo-800 mb-6">📌 Experiência</h3>
          <div className="space-y-6">
            {[{
              title: "Polícia Militar da Bahia — Soldado PM",
              period: "Ago/2011 – Atual",
              desc: "Análise de risco, liderança e gestão de crises — habilidades transferíveis para TI."
            },{
              title: "Stefanini — Técnico de Informática N2",
              period: "Jul/2009 – Ago/2011",
              desc: "Suporte a mais de 100 usuários, diagnóstico e resolução de problemas em hardware, software e redes."
            },{
              title: "LI Informática — Suporte e Pós-Venda",
              period: "Jan/2008 – Jun/2009",
              desc: "Atendimento ao cliente, instalação e configuração de redes."
            }].map((exp, idx) => (
              <motion.div key={idx} className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition" whileHover={{ scale: 1.02 }}>
                <h4 className="font-semibold">{exp.title}</h4>
                <p className="text-sm text-gray-600">{exp.period}</p>
                <p className="mt-3 text-sm text-gray-600">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mb-12">
          <h3 className="text-2xl font-bold text-indigo-800 mb-6">📞 Contato</h3>
          <p className="text-sm text-gray-600 mb-4">Interessado em conversar? Envie um e-mail ou visite meus links:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition" whileHover={{ scale: 1.02 }}>
              <h4 className="font-medium">Informações</h4>
              <p className="mt-2 text-sm text-gray-700">Ilhéus – BA</p>
              <p className="text-sm text-gray-700">(73) 98166-7518</p>
              <p className="text-sm text-gray-700">viniciusandrade.sistemas@gmail.com</p>
            </motion.div>
            <motion.div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition" whileHover={{ scale: 1.02 }}>
              <h4 className="font-medium">Redes</h4>
              <p className="mt-2 text-sm"><a href="https://linkedin.com/in/vin%C3%ADcius-andrade-br1981" className="underline text-indigo-700" target="_blank" rel="noreferrer">LinkedIn</a></p>
              <p className="text-sm"><a href="https://github.com/lisboainformatica" className="underline text-indigo-700" target="_blank" rel="noreferrer">GitHub</a></p>
              <p className="text-sm"><a href="https://lisboainformatica.github.io/viniciusandrade2" className="underline text-indigo-700" target="_blank" rel="noreferrer">Portfólio</a></p>
            </motion.div>
          </div>
        </section>

        <footer className="text-center text-sm text-gray-500 py-8 border-t">
          © {new Date().getFullYear()} Vinícius Silva de Andrade • Currículo e portfólio
        </footer>
      </main>
    </div>
  );
}
