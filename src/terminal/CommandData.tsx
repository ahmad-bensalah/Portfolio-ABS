import React from "react";
import { ExternalLink, Github } from "lucide-react";
import {
  skills,
  projectDataByLang,
  personalInfoByLang,
  timelineByLang,
  certificationsByLang,
  languagesByLang,
  awardsByLang,
  resume,
  Language,
} from "../data/userData";

export const getCommandData = (
  setTerminalMode: (v: boolean) => void,
  lang: Language = "en"
): Record<string, React.ReactNode> => {
  const personalInfo = personalInfoByLang[lang];
  const projectData = projectDataByLang[lang];
  const timeline = timelineByLang[lang];
  const fr = lang === "fr";
  const projectGroups = Array.from(new Set(projectData.map((p) => p.category)));

  return {
    whoami: (
      <div className="flex flex-col gap-1">
        <div className="text-green-300 font-bold">{personalInfo.name}</div>
        <div>{personalInfo.role}</div>
        <div>{personalInfo.status}</div>
        <div>{personalInfo.college}</div>
        <div>{personalInfo.location}</div>
        <br />
        <span>
          Type <strong>help</strong> to see available commands.
        </span>
      </div>
    ),
    about: (
      <div className="flex flex-col items-start gap-3">
        <div className="flex items-center gap-4">
          <img
            src={personalInfo.avatarUrl}
            alt={personalInfo.name}
            className="h-32 w-30 rounded-full border border-green-500"
          />
          <div className="flex flex-col gap-1">
            <div className="text-lg font-bold">{personalInfo.name}</div>
            <div className="text-sm text-green-300">{personalInfo.role}</div>
            <div className="text-sm text-zinc-400">{personalInfo.college}</div>
            <div className="text-sm text-zinc-400">{personalInfo.location}</div>
            <div className="text-sm text-zinc-400">ahmad.bensalah.contact@gmail.com</div>
            <div className="text-sm text-zinc-400">github.com/ahmad-bensalah</div>
            <div className="text-sm text-zinc-400">linkedin.com/in/ahmad-bensalah</div>
          </div>
        </div>
        <div className="text-sm leading-relaxed max-w-2xl">
          {personalInfo.aboutText1}
        </div>
      </div>
    ),
    experience: (
      <div className="flex flex-col gap-3 max-w-3xl">
        {timeline.map((item, index) => (
          <div key={index} className="pl-2 border-l-2 border-gray-600">
            <div className="text-zinc-400 text-sm">{item.year}</div>
            <div className="text-green-300 font-bold">{item.detail}</div>
            {item.more && <div className="text-sm leading-relaxed">{item.more}</div>}
          </div>
        ))}
      </div>
    ),
    projects: (
      <div className="flex flex-col gap-6">
        {projectGroups.map((group) => (
          <div key={group}>
            <div className="text-primary font-bold mb-3">{group}</div>
            <div className="grid gap-4 md:grid-cols-2 max-w-6xl mx-auto">
              {projectData
                .filter((p) => p.category === group)
                .map((project, index) => (
                  <div
                    key={index}
                    className="rounded-xl p-6 bg-white/20 dark:bg-black/30 shadow-xs border border-gray-300 dark:border-gray-800 text-left transition"
                  >
                    <h3 className="text-xl font-semibold mb-1">{project.name}</h3>
                    {project.pitch && (
                      <p className="text-sm text-green-300 mb-2">{project.pitch}</p>
                    )}
                    <p className="text-sm text-muted-foreground mb-4">
                      {project.description || "No description provided."}
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs mb-4">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="bg-muted border border-gray-400 dark:border-gray-600 px-2 py-1 rounded-full text-foreground/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4 flex-wrap">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-sm text-muted-foreground hover:underline"
                        >
                          <Github size={16} /> Source
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-sm text-primary hover:underline"
                        >
                          <ExternalLink size={16} /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    ),
    skills: (
      <div className="flex flex-col gap-4">
        <div>
          🚀 <span className="font-semibold">{fr ? "Compétences :" : "Skills:"}</span>
        </div>
        {skills.map((categoryGroup, index) => (
          <div key={index} className="pl-2 border-l-2 border-gray-600">
            <div className="text-primary font-bold mb-1">
              {fr ? categoryGroup.categoryFr : categoryGroup.category}
            </div>
            <div className="text-sm leading-relaxed">
              {categoryGroup.items
                .map((item) => (fr && item.nameFr ? item.nameFr : item.name))
                .join(", ")}
            </div>
          </div>
        ))}
      </div>
    ),
    certs: (
      <div className="flex flex-col gap-3">
        <div>
          <div className="text-primary font-bold">Certifications</div>
          <ul className="list-disc ml-4">
            {certificationsByLang[lang].map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-primary font-bold">{fr ? "Langues" : "Languages"}</div>
          <div className="ml-4">{languagesByLang[lang]}</div>
        </div>
        <div>
          <div className="text-primary font-bold">{fr ? "Distinctions" : "Awards"}</div>
          <ul className="list-disc ml-4">
            {awardsByLang[lang].map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    ),
    cv: (
      <div className="flex flex-col gap-1">
        <a
          href={resume[lang]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          📄 {fr ? "Télécharger mon CV (PDF)" : "Download my CV (PDF, in French)"}
        </a>
      </div>
    ),
    contact: (
      <div className="flex flex-col gap-2">
        <div>📧 ahmad.bensalah.contact@gmail.com</div>
        <div>🐙 github.com/ahmad-bensalah</div>
        <div>💼 linkedin.com/in/ahmad-bensalah</div>
        <div>📍 {personalInfo.location}</div>
      </div>
    ),
    help: (
      <>
        🧠 Available commands:
        <ul className="list-disc ml-4 font-bold">
          <li>whoami</li>
          <li>about</li>
          <li>experience</li>
          <li>projects</li>
          <li>skills</li>
          <li>certs</li>
          <li>cv</li>
          <li>contact</li>
          <li>themes list / themes set &lt;name&gt;</li>
          <li>glow on/off</li>
          <li
            className="text-blue-500 cursor-pointer hover:underline"
            onClick={() => setTerminalMode(false)}
          >
            gui
          </li>
          <li>clear</li>
          <li>help</li>
        </ul>
      </>
    ),
  };
};
