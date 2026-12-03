const TEAM = [
  {
    name: "Tommy Zhou",
    role: "founder / organizer",
    pfp: "/tommy.jpg",
    bio: [
      "started Micro Jam in December 2023",
      "runs ops and sponsorships",
      "builds the website",
    ],
    url: "https://itch.io/profile/t33dev",
  },
  {
    name: "SeeOne",
    role: "co-host",
    pfp: "/seeone.webp",
    bio: [
      "makes cover art for the jams",
      "helps with AI slop games cleanup",
      "helps with server moderation and extra jam stuff",
    ],
    url: "https://seeone.neocities.org/",
  },
  {
    name: "DahMaus",
    role: "ai cleanup mod",
    pfp: "/dahmaus.webp",
    bio: [
      "cleans up AI slop submissions",
      "reverse engineers games, digs through network logs + metadata for evidence",
      "also submits his own (human) slop to MJam",
    ],
    url: "https://github.com/DahMaus",
  },
  {
    name: "Pao Fers",
    role: "moderator",
    pfp: "/pau.webp",
    bio: [
      "checks submissions for rule breaks",
    ],
    url: "https://thalon4.itch.io/",
  },
  {
    name: "Ricky 'Falphaugh' Mills",
    role: "rules / wordsmith",
    pfp: "/falpaugh.webp",
    bio: [
      "assists with rule writing",
      "checks submissions comply with the rules",
      "wordsmith and writing support",
    ],
    url: "https://falphaugh.itch.io/",
  },
  {
    name: "caltr4",
    role: "design / mod",
    pfp: "/caltr4.mp4",
    bio: [
      "helps with design and admin stuff",
      "moderation",
    ],
    url: "https://ppisod.com/",
  },
  {
    name: "0xNil",
    role: "moderator",
    pfp: "/0xnil.webp",
    bio: [
      "helps with AI slop games cleanup",
      "is nice",
    ],
    url: "https://0xnil-dev.itch.io/",
  },
];

function TeamCard({ name, role, pfp, bio, url }) {
  const inner = (
    <div className="group/card relative mt-[2rem] inline-block" style={{ width: 280 }}>
      {/* gray shadow panel that slides out behind the card */}
      <div
        aria-hidden="true"
        className="absolute left-2 top-2 w-full h-full bg-nm/20 transition-all duration-300 ease-out group-hover/card:left-4 group-hover/card:top-4 group-hover/card:bg-nm/40"
      />

      {/* main card */}
      <div className="relative flex flex-col items-center transition-all duration-300 ease-out group-hover/card:-translate-y-1 group-hover/card:-translate-x-1 group-hover/card:shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]">
        <div className="bg-white pb-[0.6rem] flex flex-col items-center w-full">
          {pfp && /\.(mp4|webm|mov)$/i.test(pfp) ? (
            <video
              src={pfp}
              width={280}
              height={280}
              autoPlay
              loop
              muted
              playsInline
              className="object-cover aspect-square"
            />
          ) : pfp ? (
            <img
              src={pfp}
              alt={name}
              width={280}
              height={280}
              className="object-cover aspect-square"
            />
          ) : (
            <div
              className="flex items-center justify-center bg-black text-white text-4xl font-bold transition-colors duration-300 group-hover/card:bg-primary group-hover/card:text-black"
              style={{ width: 280, height: 280 }}
            >
              {name.charAt(0).toUpperCase()}
            </div>
          )}
          <p className="mt-[0.5rem] text-bg text-base font-bold">{name}</p>
        </div>

        {/* expanding details — slides open on hover, dark panel */}
        <div className="grid grid-rows-[0fr] group-hover/card:grid-rows-[1fr] transition-all duration-500 ease-out w-full">
          <div className="overflow-hidden">
            <div className="opacity-0 translate-y-1 group-hover/card:opacity-100 group-hover/card:translate-y-0 transition-all duration-500 delay-100 ease-out bg-black border-l-[12px] border-primary px-4 pt-3 pb-4 flex flex-col">
              {role && (
                <p className="text-primary text-sm font-bold">// {role}</p>
              )}
              {bio && bio.length > 0 && (
                <ul className="text-white text-xs font-bold text-left mt-2 leading-snug list-disc list-inside marker:text-primary">
                  {bio.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="inline-block"
        style={{ width: "fit-content" }}
      >
        {inner}
      </a>
    );
  }

  return (
    <div className="inline-block" style={{ width: "fit-content" }}>
      {inner}
    </div>
  );
}

function Team() {
  return (
    <main className="px-4 md:px-0">
      <title>Team | Micro Jam</title>
      <meta
        name="description"
        content="Meet the team behind Micro Jam, the 48-hour biweekly game jam."
      />

      <p className="text-white text-xl md:text-2xl font-bold mt-[3rem] md:mt-[6rem]">
        🧑‍💻 the team behind micro jam
      </p>
      <p className="text-nm text-sm md:text-base font-bold mt-[1rem]">
        shoutout to everyone that keeps Micro Jam running. hover a card to see what they do.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mt-[2rem] md:mt-[3rem]">
        {TEAM.map((member, index) => (
          <TeamCard key={`${member.name}-${index}`} {...member} />
        ))}
      </div>
    </main>
  );
}

export default Team;
