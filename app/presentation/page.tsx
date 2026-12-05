"use client";

import { useCallback, useEffect, useState } from "react";

const SLIDES = 8;

export default function PresentationPage() {
  const [index, setIndex] = useState(0);

  const go = useCallback((next: number) => {
    setIndex(Math.min(SLIDES - 1, Math.max(0, next)));
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " " || event.key === "PageDown") {
        event.preventDefault();
        go(index + 1);
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        go(index - 1);
      }
      if (event.key === "Home") go(0);
      if (event.key === "End") go(SLIDES - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  return (
    <div className="flex h-screen w-screen flex-col bg-black text-white">
      <div className="min-h-0 flex-1 overflow-hidden px-10 py-8 md:px-16 md:py-10">
        {index === 0 && <Title />}
        {index === 1 && <Lore />}
        {index === 2 && <Product />}
        {index === 3 && <Stack />}
        {index === 4 && <Layers />}
        {index === 5 && <States />}
        {index === 6 && <People />}
        {index === 7 && <Safety />}
      </div>
      <footer className="flex items-center justify-between gap-4 border-t border-white/15 px-8 py-3">
        <p className="font-[family-name:var(--font-crt)] text-sm tracking-[0.2em] text-[#ff1a1a]">
          {String(index + 1).padStart(2, "0")} / {String(SLIDES).padStart(2, "0")}
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn" onClick={() => go(index - 1)} disabled={index === 0}>
            Retour
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => go(index + 1)}
            disabled={index === SLIDES - 1}
          >
            Suivant
          </button>
        </div>
        <p className="hidden text-sm text-white/50 sm:block">Flèches ou espace</p>
      </footer>
    </div>
  );
}

function Title() {
  return (
    <Slide
      kicker="TP Architecture et gouvernance"
      title="Un bureau de demandes, habillé en mission perdue"
      say="L’écran raconte une histoire. En dessous, c’est un portail de demandes. Les règles sont à une seule place, et le site peut pas les contourner."
    >
      <div className="grid h-full min-h-0 items-center gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* The supplied portrait is the opening image. It stays uncropped. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/presentation/equipage.png"
          alt="Cinq membres d’Odyssey 9 en combinaison, de gauche à droite Mateo, Joe, Case, Forrest et Darren"
          className="h-full max-h-[62vh] w-full object-cover object-top"
        />
        <p className="text-2xl leading-snug text-white/80 md:text-3xl">
          Odyssey 9 part vers Jupiter en 2011. L’enregistreur sort du Pacifique en
          2016. L’application, c’est le bureau qui classe ces demandes, et qui refuse
          tout ce que les règles permettent pas.
        </p>
      </div>
    </Slide>
  );
}

function Lore() {
  return (
    <Slide
      kicker="L’histoire, en une passe"
      title="Cinq personnes. Un vaisseau. Les Keys."
      say="L’histoire d’abord. Un seul registre de travail. Les autres papiers existent, ils se contredisent, et le bureau les mélange pas."
    >
      <div className="grid h-full min-h-0 items-stretch gap-6 lg:grid-cols-[minmax(18rem,38%)_1fr]">
        <SidePic src="/presentation/extra-d.webp" alt="Écran Spotify, jumeau audio près de Tel-Aviv" />
      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Le registre retenu">
          Début 2011 : départ d’Odyssey 9. Vers juillet, cap sur Europe. Le 24 août,
          Waldron note que ce qu’il y a sous la glace bouge ensemble. 27 août :
          évacuation, « They’re in the vents ». Le 28 : page blanche. Le 29 à 7 h 30 :
          appel de détresse. Baker est signalé dans une capsule. Le vaisseau est
          signalé perdu vers Jupiter. Le 9 septembre, la capsule sort du suivi. En
          avril 2016, un bateau de pêche ramène l’enregistreur.
        </Card>
        <Card title="Le portrait">
          Watkins commande. Waldron tient le journal scientifique. Bartolozzi fait
          tourner le vaisseau. Algo est le spécialiste que les Keys connaissaient
          déjà. Baker est le seul nom que le registre des survivants garde. Son
          retour à terre est vide. Nicholas Stewart reste au sol. C’est pas un
          passager.
        </Card>
        <Card title="Les Keys">
          Keys, Keis et Kies, c’est le même hostile, trois orthographes. Ils entrent
          par les conduits. L’âge, la planète d’origine et un seul dessin comptent
          pas comme une preuve.
        </Card>
        <Card title="Les papiers qui jurent">
          Le relevé d’épave, le projet Phaethon, le manifeste SC-84, la copie de
          cabine et le fragment daté 2167 restent dans la caisse. Chacun est étiqueté
          comme un autre récit.           Aucun remplace le registre.
        </Card>
      </div>
      </div>
    </Slide>
  );
}

function Product() {
  return (
    <Slide
      kicker="Ce que le cours demandait"
      title="Créer, affecter et fermer des demandes"
      say="Jupiter, c’est le sujet des demandes. C’est pas une règle. Les règles portent sur les demandes."
    >
      <div className="grid h-full min-h-0 items-stretch gap-6 lg:grid-cols-[minmax(18rem,40%)_1fr]">
        <SidePic src="/presentation/extra-a.webp" alt="Personne à côté d’une voiture, la nuit" />
      <ol className="grid gap-3 text-xl md:grid-cols-2 md:text-2xl">
        {[
          "Créer une demande",
          "Ouvrir une demande par son identifiant",
          "Lister, avec un filtre",
          "Affecter une demande à un agent",
          "La faire avancer dans les états permis",
          "Ajouter une note interne",
          "Refuser la personne qui a pas le droit",
          "Le dire clairement si le dépôt est mort",
        ].map((item, i) => (
          <li key={item} className="border border-white/15 bg-white/[0.03] px-4 py-3">
            <span className="mr-3 text-[#ff1a1a]">{i + 1}</span>
            {item}
          </li>
        ))}
      </ol>
      </div>
    </Slide>
  );
}

function Stack() {
  return (
    <Slide
      kicker="Avec quoi c’est bâti"
      title="Une langue, un site, des tests à côté"
      say="Chaque boîte a une job. TypeScript, c’est la langue. Next.js, c’est le site et l’API. Vitest vérifie les règles. GitHub Actions fait ces vérifications. Vercel héberge."
    >
      <div className="grid h-full min-h-0 items-stretch gap-6 lg:grid-cols-[minmax(18rem,38%)_1fr]">
        <SidePic src="/presentation/extra-b.webp" alt="Portrait en chandail rouge" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Tool name="TypeScript" job="Le type des règles, de l’API et des écrans. Les erreurs sortent avant le clic." />
        <Tool name="React" job="Les écrans : entrée, bureau, dossiers, fichiers, enregistreur." />
        <Tool name="Next.js" job="Le site et l’API dans le même projet. Les boutons appellent /api/requests." />
        <Tool name="Tailwind" job="Le look noir, blanc et rouge. Juste la mise en page. Aucune règle dans le CSS." />
        <Tool name="Vitest" job="Des tests qui essaient de casser les règles : titre vide, saut illégal, mauvaise personne, commande en double, dépôt mort." />
        <Tool name="GitHub + Vercel" job="Chaque push sur main est vérifié, puis publié sur architec-sigma.vercel.app." />
      </div>
      </div>
    </Slide>
  );
}

function Layers() {
  return (
    <Slide
      kicker="Comment le code est séparé"
      title="Les règles sont au centre. Le site se branche."
      say="Lis la colonne de gauche de haut en bas et pointe la boîte pareille. La boîte rose, c’est seulement l’échec. Le détail du 503 vient plus tard."
    >
      <Split
        notes={[
          ["1. Écrans et API", "Le bureau et /api/requests. Ils prennent le clic et le JSON. Ils décident pas si le saut est légal."],
          ["2. Cas d’utilisation", "Une fonction par job : créer, affecter, changer l’état. Le droit est vérifié ici, avant d’écrire."],
          ["3. Domaine", "La loi. Titre vide, saut interdit, dossier clos. Cette boîte importe ni React ni une base de données."],
          ["4 et 5. Ports et adaptateurs", "Un port, c’est un trou : « j’ai besoin de sauver ». L’adaptateur, c’est la prise d’aujourd’hui : la mémoire. On peut la changer pour du SQL sans réécrire la loi."],
        ]}
        src="/presentation/frontieres.png"
        alt="Frontières du module Demandes : interface, cas d’utilisation, domaine, ports, adaptateurs, et le chemin d’échec vers le 503"
      />
    </Slide>
  );
}

function States() {
  return (
    <Slide
      kicker="Le seul chemin permis"
      title="La demande avance d’un cran à la fois"
      say="Pointe la rangée du haut, ensuite la boîte verte, ensuite la boîte rouge. Tout autre saut est rejeté."
    >
      <Split
        notes={[
          ["La rangée", "NEW, ASSIGNED, IN_PROGRESS, RESOLVED, CLOSED. On saute pas."],
          ["Garde 1, verte", "Le travail commence pas tant qu’il y a pas quelqu’un d’affecté. Prendre une demande NEW, c’est ce qui la met ASSIGNED."],
          ["Garde 2, rouge", "Seul Cole peut fermer, et seulement depuis RESOLVED. Hale qui envoie CLOSED reçoit 403. Cole qui saute un cran reçoit 409."],
          ["Clos", "Personne la modifie plus, même pas Cole. Lui seul peut l’ouvrir. Les autres voient la carte et reçoivent 403."],
        ]}
        src="/presentation/machine-etats.png"
        alt="Machine d’états : NEW, ASSIGNED, IN_PROGRESS, RESOLVED, CLOSED, avec la garde d’affectation et la garde de fermeture réservée au superviseur"
      />
    </Slide>
  );
}

function People() {
  return (
    <Slide
      kicker="L’écran cache des boutons. Le serveur revérifie."
      title="Trois terminaux, trois droits"
      say="Le bureau montre juste le geste permis. C’est du confort. La vraie vérification, c’est AuthorizationService, sur le serveur, à chaque fois."
    >
      <div className="flex h-full min-h-0 flex-col gap-4">
        <div className="grid gap-3 md:grid-cols-3">
          <Card title="Reeves · commis">
            Il lit les demandes qu’il a ouvertes. Les notes sont masquées. Il prend
            rien, il avance rien. La demande de l’autre quart, baie 2, est pas sur son
            tableau.
          </Card>
          <Card title="Hale · analyste">
            Il voit tout ce qui est encore ouvert, y compris la baie 2. Il prend, il
            commence le journal, il marque contenu, il écrit une note. Le scellement
            est pas à lui.
          </Card>
          <Card title="Cole · superviseur">
            Le même travail que Hale, plus le sceau et l’ouverture d’une demande close.
          </Card>
        </div>
        <div className="grid min-h-0 flex-1 items-end gap-4 sm:grid-cols-2">
          <FullPic src="/presentation/extra-e.webp" alt="Mème comparant un enfant et un personnage de jeu" />
          <FullPic src="/presentation/extra-f.webp" alt="Miniature avec une nuque annotée" />
        </div>
      </div>
    </Slide>
  );
}

function Safety() {
  return (
    <Slide
      kicker="Doublons, panne, et ce qui surveille"
      title="Le deuxième clic refait pas le travail"
      say="Deux idées. La clé d’idempotence empêche un double changement d’état. Les tests et le pipeline empêchent qu’un prochain commit casse ça en silence."
    >
      <div className="grid h-full min-h-0 items-stretch gap-6 lg:grid-cols-[minmax(18rem,40%)_1fr]">
        <SidePic src="/presentation/extra-c.webp" alt="Personne au micro à côté d’un personnage" />
      <div className="grid gap-3 md:grid-cols-2">
        <Card title="La même commande, deux fois">
          Un changement d’état porte une clé. L’application retient l’identifiant, le
          nouvel état et qui l’a envoyé. Même clé, même empreinte : on renvoie le
          résultat déjà sauvé, sans réécrire. Même clé, autre état : conflit, 409.
          Une commande refusée brûle pas la clé.
        </Card>
        <Card title="La panne et le pipeline">
          Couper l’enregistreur éteint le dépôt. Rien n’est écrit, la réponse est 503.
          Vitest rejoue les règles déjà vues. À chaque push : installation, format,
          lint, tests, puis build. Un échec bloque. Git garde l’historique. Vercel
          publie main ensuite.
        </Card>
      </div>
      </div>
    </Slide>
  );
}

function FullPic({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className="max-h-[34vh] w-full object-contain object-bottom" />
  );
}

function SidePic({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className="h-full max-h-[62vh] min-h-48 w-full object-cover object-center" />
  );
}

function Slide({
  kicker,
  title,
  say,
  children,
}: {
  kicker: string;
  title: string;
  say: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col">
      <p className="kicker">{kicker}</p>
      <h1 className="tape-title mt-2 max-w-6xl text-5xl md:text-6xl">{title}</h1>
      <div className="mt-6 min-h-0 flex-1 overflow-auto">{children}</div>
      <p className="mt-4 max-w-5xl border-t border-white/10 pt-3 text-base text-white/55">
        Dis : {say}
      </p>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-white/15 bg-black/40 p-4">
      <h2 className="tape-title text-2xl text-[#ff1a1a]">{title}</h2>
      <p className="mt-2 text-lg leading-snug text-white/85">{children}</p>
    </div>
  );
}

function Tool({ name, job }: { name: string; job: string }) {
  return (
    <div className="border border-white/15 p-4">
      <h2 className="tape-title text-3xl">{name}</h2>
      <p className="mt-2 text-lg text-white/75">{job}</p>
    </div>
  );
}

function Split({
  notes,
  src,
  alt,
}: {
  notes: [string, string][];
  src: string;
  alt: string;
}) {
  return (
    <div className="grid h-full min-h-0 gap-5 lg:grid-cols-[minmax(16rem,28%)_1fr]">
      <ol className="space-y-3 overflow-auto">
        {notes.map(([title, detail]) => (
          <li key={title}>
            <p className="tape-title text-xl text-[#ff1a1a]">{title}</p>
            <p className="text-lg leading-snug text-white/85">{detail}</p>
          </li>
        ))}
      </ol>
      <Diagram src={src} alt={alt} />
    </div>
  );
}

function Diagram({ src, alt }: { src: string; alt: string }) {
  return (
    // The hand-in drawings stay on a light panel so the small labels remain readable.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="mx-auto h-full max-h-[68vh] w-full bg-[#f6f4ef] object-contain"
    />
  );
}
