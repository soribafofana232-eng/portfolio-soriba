
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Certifications() {
  const certifications = [
    { t: "Module 1", o: "MOOC RGPD CNIL", d: "LE RGPD ET SES NOTIONS CLÉS.", p: 96, img: "/module1-rgpd.jpg" },
    { t: "Module 2", o: "MOOC RGPD CNIL", d: "LES PRINCIPES DE LA PROTECTION DES DONNÉES.", p: 86, img: "/module2-rgpd.jpg" },
    { t: "Module 3", o: "MOOC RGPD CNIL", d: "LES RESPONSABILITÉS DES ACTEURS.", p: 93, img: "/module3-rgpd.jpg" },
    { t: "Module 4", o: "MOOC RGPD CNIL", d: "LE DPO ET LES OUTILS DE LA CONFORMITÉ.", p: 93, img: "/module4-rgpd.jpg" },
    { t: "Module 5", o: "MOOC RGPD CNIL", d: "LES COLLECTIVITÉS TERRITORIALES.", p: 88, img: "/module5-rgpd.jpg" },
    { t: "SecNumAcademie (ANSSI)", o: "MOOC ANSSI", d: "MOOC cybersécurité de l'ANSSI.", p: 100, img: "/module-anssi.jpg" },
    { t: "Créez votre site web avec HTML5 et CSS3", o: "OpenClassrooms", d: "Bases du développement web.", p: 100 },
    { t: "Concevez votre réseau TCP/IP", o: "OpenClassrooms", d: "Maîtrise des concepts réseaux.", p: 100 },
    { t: "Concevez votre site web avec PHP et MySQL", o: "OpenClassrooms", d: "Développement d’applications dynamiques.", p: 100 },
    { t: "Utilisez ChatGPT pour améliorer votre productivité", o: "OpenClassrooms", d: "Optimiser son temps avec l’IA.", p: 100 },
    { t: "Administrez un système Linux", o: "OpenClassrooms", d: "Administration Debian / Ubuntu.", p: 100 },
    { t: "Concevez l’architecture d’un système", o: "OpenClassrooms", d: "Modélisation d’infrastructure.", p: 100 },
    { t: "Sécuriser vos informations", o: "OpenClassrooms", d: "Sécurité réseau et durcissement.", p: 100 },
    { t: "Getting Started with Cisco Packet Tracer", o: "Cisco", d: "Réseau", p: 100, img: "/Certification Getting Started with Cisco Packet Tracer.jpg" },
    { t: "Introduction to Cybersecurity", o: "Cisco", d: "Cybersécurité", p: 100, img: "/Certification Introduction to Cybersecurity.jpg" },
    { t: "Certification PIX", o: "PIX", d: "Compétences numériques certifiées.", p: 100, img: "/diplomes/pix.png" },
  ];

  const categories = [
    { label: "OPENCLASSROOMS", value: "OpenClassrooms" },
    { label: "CISCO", value: "Cisco" },
    { label: "MOOC RGPD CNIL", value: "MOOC RGPD CNIL" },
    { label: "MOOC ANSSI", value: "MOOC ANSSI" },
    { label: "PIX", value: "PIX" },
  ];

  const [selectedCert, setSelectedCert] = useState(null);

  const categoryRefs = useRef({});
  const sliderRefs = useRef({});

  // Aller directement à une catégorie depuis les bulles
  const scrollToCategory = (category) => {
    categoryRefs.current[category]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Défilement indépendant de chaque carrousel
  const scroll = (category, direction) => {
    const slider = sliderRefs.current[category];

    if (slider) {
      slider.scrollBy({
        left: direction * 340,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="certifications"
      className="py-20 px-8 md:px-16 bg-white text-gray-900 max-w-6xl mx-auto"
    >
      {/* TITRE */}
      <motion.h2
        className="text-4xl font-bold text-blue-900 mb-8 border-l-8 border-blue-600 pl-3"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Mes Certifications
      </motion.h2>

      {/* UNE SEULE BANNIÈRE DE BULLES */}
      <div className="flex gap-2 mb-10 flex-wrap">
        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => scrollToCategory(category.value)}
            className="px-5 py-3 rounded-full font-semibold transition
              bg-blue-50 text-blue-900 hover:bg-blue-100"
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* CATÉGORIES ET CARROUSELS */}
      <div className="space-y-14">
        {categories.map((category) => {
          const filteredCerts = certifications.filter(
            (cert) => cert.o === category.value
          );

          return (
            <div
              key={category.value}
              ref={(element) => {
                categoryRefs.current[category.value] = element;
              }}
              className="scroll-mt-24"
            >
              {/* NOM DE LA CATÉGORIE */}
              <h3 className="text-2xl font-bold text-blue-900 mb-5 border-l-4 border-blue-600 pl-3">
                {category.label}
              </h3>

              {/* CARROUSEL */}
              <div className="relative">

                {/* FLÈCHE GAUCHE */}
                {filteredCerts.length > 1 && (
                  <button
                    onClick={() => scroll(category.value, -1)}
                    aria-label="Certifications précédentes"
                    className="absolute -left-5 md:-left-7 top-1/2
                      -translate-y-1/2 z-10 bg-blue-600 text-white
                      p-3 rounded-full shadow-lg hover:bg-blue-700
                      transition"
                  >
                    <ChevronLeft size={24} />
                  </button>
                )}

                {/* CARTES */}
                <div
                  ref={(element) => {
                    sliderRefs.current[category.value] = element;
                  }}
                  className="flex gap-6 overflow-x-auto scroll-smooth
                    snap-x snap-mandatory py-4 px-2 scrollbar-hide"
                >
                  {filteredCerts.map((c) => (
                    <motion.div
                      key={`${c.o}-${c.t}`}
                      whileHover={{ y: -5 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-shrink-0 w-[280px] md:w-[310px]
                        snap-start border border-blue-100 rounded-2xl
                        shadow-md p-6 bg-white hover:shadow-xl
                        text-center cursor-pointer transition-all"
                      onClick={() => setSelectedCert(c)}
                    >
                      <h4 className="text-lg font-semibold text-blue-900">
                        {c.t}
                      </h4>

                      <p className="text-sm text-gray-500 mb-3">
                        {c.o}
                      </p>

                      <p className="text-gray-600 text-sm mb-5 min-h-[40px]">
                        {c.d}
                      </p>

                      {/* BARRE DE PROGRESSION */}
                      <div className="w-full bg-blue-100 h-3 rounded-full mb-2">
                        <div
                          className="bg-blue-600 h-3 rounded-full transition-all"
                          style={{ width: `${c.p}%` }}
                        />
                      </div>

                      <p className="text-sm text-blue-800 font-semibold">
                        {c.p}%
                      </p>

                      <p className="text-xs text-blue-600 mt-4">
                        Cliquer pour consulter
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* FLÈCHE DROITE */}
                {filteredCerts.length > 1 && (
                  <button
                    onClick={() => scroll(category.value, 1)}
                    aria-label="Certifications suivantes"
                    className="absolute -right-5 md:-right-7 top-1/2
                      -translate-y-1/2 z-10 bg-blue-600 text-white
                      p-3 rounded-full shadow-lg hover:bg-blue-700
                      transition"
                  >
                    <ChevronRight size={24} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* FENÊTRE DU DIPLÔME */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center
              justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl p-4
                max-w-3xl w-full relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCert(null)}
                aria-label="Fermer"
                className="absolute top-3 right-3 z-10 bg-white
                  rounded-full p-2 text-blue-800 hover:text-red-500
                  shadow"
              >
                <X />
              </button>

              <h3 className="text-xl font-bold text-blue-900 mb-4 pr-10">
                {selectedCert.t}
              </h3>

              {selectedCert.img ? (
                <img
                  src={selectedCert.img}
                  alt={`Diplôme ${selectedCert.t}`}
                  className="rounded-lg max-h-[75vh] object-contain mx-auto"
                />
              ) : (
                <p className="text-gray-600 text-center py-10">
                  Aucun visuel disponible pour cette certification.
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
