
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import {
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Entreprise() {
  const navigate = useNavigate();
  const [entrepriseActive, setEntrepriseActive] = useState(null);
  const sliderRef = useRef(null);

  const entreprises = [
    {
      nom: "BlediPhone",
      periode: "Juin 2019 | Stage d'observation",
      description: "Vendeur et technicien",
      image: "/blediphone.jpg",
      details: [
        "Apprentissage des techniques de maintenance et de réparation de smartphones.",
        "Accueil et conseil client pour le choix de produits et services.",
        "Diagnostic des problèmes matériels et logiciels.",
      ],
      activites: [
        {
          categorie: "Maintenance et assistance technique",
          contenu:
            "Vente, diagnostic, démontage et réparation d’appareils électroniques.",
        },
      ],
      techno: ["Apple Configurator"],
    },
    {
      nom: "Save La Défense",
      periode: "Octobre 2024 – Août 2025 | Contrat d’apprentissage",
      description:
        "Vendeur et technicien spécialisé dans la réparation et le service client au sein d’un environnement technologique exigeant.",
      image: "/save.jpg",
      details: [
        "Réparation de smartphones, tablettes et ordinateurs.",
        "Accueil et conseil client pour le choix de produits et services.",
        "Utilisation de plateformes techniques internes pour la gestion des réparations.",
        "Gestion du matériel et suivi des interventions.",
      ],
      activites: [
        {
          categorie: "Maintenance et assistance technique",
          contenu:
            "Diagnostic, démontage et réparation d’appareils électroniques.",
        },
        {
          categorie: "Service et support informatique",
          contenu:
            "Installation, mise à jour et suivi des appareils clients.",
        },
      ],
      techno: ["Trepidai", "Picea Soft"],
    },
    {
      nom: "Save Wagram",
      periode: "Août 2025 – Octobre 2025 | Contrat d’apprentissage",
      description:
        "Vendeur et technicien spécialisé dans la réparation et le service client au sein d’un environnement technologique exigeant.",
      image: "/save.jpg",
      details: [
        "Réparation de smartphones, tablettes et ordinateurs.",
        "Accueil et conseil client pour le choix de produits et services.",
        "Utilisation de plateformes techniques internes pour la gestion des réparations.",
        "Gestion du matériel et suivi des interventions.",
      ],
      activites: [
        {
          categorie: "Maintenance et assistance technique",
          contenu:
            "Diagnostic, démontage et réparation d’appareils électroniques.",
        },
        {
          categorie: "Service et support informatique",
          contenu:
            "Installation, mise à jour et suivi des appareils clients.",
        },
      ],
      techno: [
        "Apple Configurator",
        "GSX (Apple)",
        "GSPN (Samsung)",
        "Trepidai",
        "Picea Soft",
      ],
    },
    {
      nom: "SOS MASTER",
      periode: "Octobre 2026 – Août 2028 | Contrat d’apprentissage",
      description:
        "Vendeur et technicien spécialisé dans la réparation et le service client au sein d’un environnement technologique exigeant.",
      image: "/sosmaster.jpg",
      details: [
        "Réparation de smartphones, tablettes et ordinateurs.",
      ],
      activites: [
        {
          categorie: "Installation et configuration informatique",
          contenu:
            "Installation et configuration de postes Windows et macOS, mise à jour des systèmes, installation de logiciels et préparation des équipements pour les clients.",
        },
        {
          categorie: "Installation et maintenance réseau",
          contenu:
            "Installation de solutions Wi-Fi professionnelles Ubiquiti UniFi, raccordement réseau, câblage, brassage et participation aux interventions sur des infrastructures fibre pour les entreprises.",
        },
        {
          categorie: "Installation de solutions professionnelles",
          contenu:
            "Installation et mise en service de caméras de surveillance, systèmes de contrôle d’accès et écrans LED professionnels.",
        },
        {
          categorie: "Maintenance et assistance",
          contenu:
            "Diagnostic, maintenance et résolution de problèmes matériels ou logiciels, avec intervention et assistance auprès des clients professionnels.",
        },
      ],
      techno: [],
    },
  ];

  const scroll = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction * 360,
        behavior: "smooth",
      });
    }
  };

  const handleEnSavoirPlus = (entreprise) => {
    const routes = {
      BlediPhone: "/blediphone",
      "Save La Défense": "/save-la-defense",
      "Save Wagram": "/save-wagram",
      "SOS MASTER": "/sosmaster",
    };

    if (routes[entreprise.nom]) {
      navigate(routes[entreprise.nom]);
    } else {
      setEntrepriseActive(entreprise);
    }
  };

  return (
    <section
      id="entreprise"
      className="py-20 px-8 md:px-16 bg-white text-gray-900"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-blue-900 mb-4 border-l-8 border-blue-600 pl-3"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Mes Entreprises
        </motion.h2>

        <p className="text-gray-600 mb-12">
          Voici les expériences professionnelles réalisées dans le cadre de
          mes formations, au sein de mes entreprises.
        </p>

        {/* Carrousel des entreprises */}
        <div className="relative">

          {/* Flèche gauche */}
          <button
            onClick={() => scroll(-1)}
            aria-label="Entreprises précédentes"
            className="absolute -left-5 md:-left-7 top-1/2 -translate-y-1/2 z-10
            bg-blue-600 text-white p-3 rounded-full shadow-lg
            hover:bg-blue-700 transition"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Cartes individuelles */}
          <div
            ref={sliderRef}
            className="flex gap-7 overflow-x-auto scroll-smooth snap-x snap-mandatory
            py-4 px-2"
            style={{ scrollbarWidth: "none" }}
          >
            {entreprises.map((entreprise, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="flex-shrink-0 w-[290px] md:w-[330px] snap-start
                bg-white border border-blue-100 shadow-md rounded-2xl
                overflow-hidden hover:shadow-xl transition"
              >
                <img
                  src={entreprise.image}
                  alt={entreprise.nom}
                  className="w-full h-48 object-cover"
                />

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-blue-900 mb-2">
                    {entreprise.nom}
                  </h3>

                  {/* Date et type d'expérience en gris */}
                  <p className="text-gray-500 text-sm mb-3">
                    {entreprise.periode}
                  </p>

                  <p className="text-gray-600 mb-5 text-sm min-h-[65px]">
                    {entreprise.description}
                  </p>

                  <button
                    onClick={() => handleEnSavoirPlus(entreprise)}
                    className="inline-flex items-center justify-center gap-2
                    px-4 py-2 bg-blue-600 text-white rounded-lg
                    hover:bg-blue-700 transition-all duration-300 text-sm"
                  >
                    En savoir plus
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Flèche droite */}
          <button
            onClick={() => scroll(1)}
            aria-label="Entreprises suivantes"
            className="absolute -right-5 md:-right-7 top-1/2 -translate-y-1/2 z-10
            bg-blue-600 text-white p-3 rounded-full shadow-lg
            hover:bg-blue-700 transition"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Fenêtre de détails */}
      <AnimatePresence>
        {entrepriseActive && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEntrepriseActive(null)}
            />

            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <div
                className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full
                overflow-hidden relative flex flex-col max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={entrepriseActive.image}
                    alt={entrepriseActive.nom}
                    className="w-full h-48 object-cover"
                  />

                  <button
                    onClick={() => setEntrepriseActive(null)}
                    aria-label="Fermer"
                    className="absolute top-4 right-4 text-white bg-black/40
                    rounded-full p-2 hover:bg-black/60"
                  >
                    <X size={22} />
                  </button>
                </div>

                <div className="p-6 overflow-y-auto flex-1 space-y-6">
                  <h3 className="text-2xl font-bold text-blue-900">
                    {entrepriseActive.nom}
                  </h3>

                  {/* Date et type d'expérience en gris */}
                  <p className="text-gray-500">
                    {entrepriseActive.periode}
                  </p>

                  <div>
                    <h4 className="text-lg font-semibold text-blue-700 mb-2">
                      Détails
                    </h4>

                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      {entrepriseActive.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  {entrepriseActive.activites?.length > 0 && (
                    <div>
                      <h4 className="text-lg font-semibold text-blue-700 mb-3">
                        Activités réalisées
                      </h4>

                      <div className="space-y-4">
                        {entrepriseActive.activites.map((activite, i) => (
                          <div key={i}>
                            <h5 className="font-semibold text-blue-800 mb-1">
                              {activite.categorie}
                            </h5>
                            <p className="text-gray-700">
                              {activite.contenu}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {entrepriseActive.techno?.length > 0 && (
                    <div>
                      <h4 className="text-lg font-semibold text-blue-700 mb-3">
                        Outils et technologies
                      </h4>

                      <div className="flex flex-wrap gap-2">
                        {entrepriseActive.techno.map((outil, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-full text-sm"
                          >
                            {outil}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
