
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import {
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Realisations() {
  const [projetActif, setProjetActif] = useState(null);
  const [showSkills, setShowSkills] = useState(false);
  const carouselRef = useRef(null);

  const projets = [
    {
      titre: "Projet : Lampe Solaire",
      description: "Projet humanitaire.",
      techno: ["Solidworks", "Arduino"],
      image: "/Lampe solaire.jpg",
      details: [
        "Conception mécanique de la lampe avec Solidworks.",
        "Câblage et intégration du panneau solaire.",
        "Programmation du microcontrôleur pour gérer la recharge automatique.",
      ],
    },
    {
      titre: "Projet : Robot Suiveur de ligne",
      description: "Compétition Gamel Trophy.",
      techno: ["Kicad", "MPLabX", "PicSimuGamel"],
      image: "/Gamelle.jpg",
      details: [
        "Création des cartes capteur et puissance sous Kicad.",
        "Brasure à l'étain des composants sur les cartes.",
        "Programmation du microcontrôleur avec MPLabX.",
        "Simulation du robot suiveur avec PicSimuGamel.",
      ],
    },
    {
      titre: "Projet : Tracker solaire",
      description: "Maximisation de la production d’énergie.",
      techno: [
        "Solidworks",
        "Kicad",
        "LogoSoft Comfort v8.3",
        "VS Code",
      ],
      image: "/Tracker solaire.jpg",
      details: [
        "Modélisation 3D du tracker sous Solidworks.",
        "Création de la carte capteur sur Kicad.",
        "Brasure à l'étain des composants sur les cartes.",
        "Programmation du logo SIEMENS via LogoSoft Comfort v8.3.",
        "Programmation de l'esp32 sur VS Code.",
      ],
    },
    {
      titre: "Création d'un site internet",
      description: "Site professionnel déployé sur domaine privé.",
      techno: ["Base44"],
      image: "/Kaizer-repair.jpg",
      details: [
        "Développement du site Kaizer Repair de A à Z.",
        "Création des différentes pages et présentation des services.",
      ],
      lien: "https://kaizer-repair5993.base44.app",
    },
    {
      titre: "Création d'un Portfolio",
      description:
        "Site personnel déployé sur domaine public avec React et Tailwind.",
      techno: [
        "VSCode",
        "React",
        "Vite",
        "Tailwind",
        "Node.js",
        "GitHub",
        "Netlify",
      ],
      image: "/Portfolio.jpg",
      details: [
        "Développement complet du portfolio sur Netlify.",
        "Mise en place du responsive design et d'une structure modulaire.",
        "Présentation des compétences, expériences et réalisations.",
      ],
      lien: "https://portfolio-soriba.netlify.app/",
    },
    {
      titre: "Projet : Virtualisation d'une infrastructure",
      description:
        "Déploiement et administration d'un environnement Active Directory.",
      techno: [
        "Windows Server 2022",
        "Windows 10 et 11",
        "Active Directory",
        "DNS",
        "DHCP",
        "GPO",
        "NTFS",
      ],
      image: "/projet-vmware.jpg",
      details: [
        "Déploiement et administration d'une infrastructure Windows Server 2022 dans un environnement virtualisé.",
        "Mise en place des services Active Directory, DNS et DHCP.",
        "Gestion des utilisateurs, des groupes et des stratégies de groupe.",
      ],
    },
    {
      titre: "Projet : Cisco NetworkLab — Réseau multi-sites",
      description: "Infrastructure réseau sécurisée multi-sites.",
      techno: [
        "Cisco Packet Tracer",
        "VLAN",
        "Routage",
        "ACL",
        "Sécurisation réseau",
      ],
      image: "/projet-cisco.png",
      details: [
        "Conception et configuration d'une infrastructure réseau multi-sites avec Cisco Packet Tracer.",
        "Mise en place de l'adressage IP et des VLAN.",
        "Configuration du routage entre les différents réseaux.",
        "Sécurisation des communications à l'aide de listes de contrôle d'accès (ACL).",
      ],
    },
  ];

  const skills = [
    { name: "C", icon: "/C.jpg" },
    { name: "C++", icon: "/C++.jpg" },
    { name: "Python", icon: "/Python.jpg" },
    { name: "React (Vite)", icon: "/React (Vite).jpg" },
    { name: "Tailwind", icon: "/Tailwind.jpg" },
    { name: "Node.js", icon: "/Node.js.jpg" },
    { name: "HTML/CSS", icon: "/HTML-CSS.jpg" },
    { name: "JavaScript", icon: "/Javascript.jpg" },
    { name: "PHP", icon: "/PHP.jpg" },
    { name: "MySQL", icon: "/MySQL.jpg" },
    { name: "Ladder", icon: "/Ladder.jpg" },
    { name: "Function Block Diagram", icon: "/Fonction Block.jpg" },
  ];

  const faireDefiler = (direction) => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: direction * 360,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="realisations"
      className="py-20 px-6 md:px-16 bg-white text-gray-900"
    >
      <div className="max-w-6xl mx-auto">
        {/* TITRE */}
        <motion.h2
          className="text-4xl font-bold text-blue-900 mb-4 border-l-8 border-blue-600 pl-3 text-left"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Mes Réalisations
        </motion.h2>

        <p className="text-gray-600 mb-12">
          Découvrez les projets réalisés en autonomie ou dans le cadre de mon
          parcours scolaire, liés à la conception électronique, à la
          programmation et à l’innovation technologique.
        </p>

        {/* CARROUSEL DES PROJETS */}
        <div className="relative">
          {/* FLÈCHE GAUCHE */}
          <button
            onClick={() => faireDefiler(-1)}
            aria-label="Projets précédents"
            className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 z-20
            bg-blue-600 text-white p-3 rounded-full shadow-lg
            hover:bg-blue-700 transition"
          >
            <ChevronLeft size={24} />
          </button>

          {/* CARTES */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory
            py-4 px-2 scrollbar-hide"
          >
            {projets.map((projet, i) => (
              <motion.div
                key={i}
                className="flex-shrink-0 w-[280px] sm:w-[320px] snap-start
                bg-gray-50 border border-gray-200 shadow-md rounded-2xl
                overflow-hidden hover:shadow-lg transition"
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src={projet.image}
                  alt={projet.titre}
                  className="w-full h-48 object-cover"
                />

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-blue-800 mb-3 text-left">
                    {projet.titre}
                  </h3>

                  <p className="text-gray-600 mb-4 min-h-[48px]">
                    {projet.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {projet.techno.slice(0, 3).map((t, idx) => (
                      <span
                        key={idx}
                        className="text-sm bg-blue-50 text-blue-700
                        px-3 py-1 rounded-full border border-blue-100"
                      >
                        {t}
                      </span>
                    ))}

                    {projet.techno.length > 3 && (
                      <span
                        className="text-sm bg-blue-50 text-blue-700
                        px-3 py-1 rounded-full border border-blue-100"
                      >
                        +{projet.techno.length - 3}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => setProjetActif(projet)}
                    className="inline-flex items-center justify-center gap-2
                    w-full px-5 py-3 bg-blue-600 text-white rounded-lg
                    hover:bg-blue-700 transition-all duration-300"
                  >
                    En savoir plus
                    <ExternalLink size={17} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* FLÈCHE DROITE */}
          <button
            onClick={() => faireDefiler(1)}
            aria-label="Projets suivants"
            className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 z-20
            bg-blue-600 text-white p-3 rounded-full shadow-lg
            hover:bg-blue-700 transition"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* BOUTON COMPÉTENCES */}
        <div className="text-center mt-12">
          <button
            onClick={() => setShowSkills(!showSkills)}
            className="px-6 py-3 bg-blue-700 text-white text-lg rounded-xl
            shadow hover:bg-blue-800 transition"
          >
            {showSkills
              ? "Masquer mes compétences informatiques"
              : "Vous souhaitez voir mes compétences informatiques ?"}
          </button>
        </div>

        {/* COMPÉTENCES */}
        <AnimatePresence>
          {showSkills && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6"
            >
              {skills.map((skill, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center bg-gray-50 p-4
                  rounded-xl shadow border border-gray-200"
                >
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-16 h-16 object-contain mb-2"
                  />
                  <p className="text-blue-800 font-semibold text-center">
                    {skill.name}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FENÊTRE DE DÉTAILS */}
      <AnimatePresence>
        {projetActif && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProjetActif(null)}
            />

            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                <div className="relative">
                  <img
                    src={projetActif.image}
                    alt={projetActif.titre}
                    className="w-full h-64 object-cover"
                  />

                  <button
                    onClick={() => setProjetActif(null)}
                    aria-label="Fermer"
                    className="absolute top-4 right-4 text-white
                    bg-black/50 rounded-full p-2 hover:bg-black/70 transition"
                  >
                    <X size={22} />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-blue-800 text-left">
                      {projetActif.titre}
                    </h3>
                    <p className="text-gray-600 mt-2">
                      {projetActif.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-blue-700 mb-2 text-left">
                      Détails du projet :
                    </h4>

                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      {projetActif.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-blue-700 mb-2 text-left">
                      Technologies utilisées :
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {projetActif.techno.map((t, idx) => (
                        <span
                          key={idx}
                          className="text-sm bg-blue-50 text-blue-700
                          px-3 py-1 rounded-full border border-blue-100"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-end gap-3">
                    {projetActif.lien && (
                      <a
                        href={projetActif.lien}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2
                        bg-blue-600 text-white rounded-lg
                        hover:bg-blue-700 transition"
                      >
                        Voir le projet
                        <ExternalLink size={17} />
                      </a>
                    )}

                    <button
                      onClick={() => setProjetActif(null)}
                      className="px-5 py-2 bg-blue-600 text-white
                      rounded-lg hover:bg-blue-700 transition"
                    >
                      Fermer
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
