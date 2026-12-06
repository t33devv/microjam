// Micro Jam blog posts. Each entry: { slug, title, author, date (YYYY-MM-DD),
// description, excerpt, content }. Add new posts at the TOP — index page sorts
// by date desc as a safety net but visual order follows this array.

const H2 = ({ children }) => (
  <h2 className="text-white text-xl md:text-2xl font-bold mt-[3rem] md:mt-[4rem]">{children}</h2>
);

const P = ({ children }) => (
  <p className="text-nm text-sm md:text-base font-bold mt-[1.5rem] leading-loose">{children}</p>
);

const UL = ({ children }) => (
  <ul className="text-nm text-sm md:text-base font-bold mt-[1.5rem] leading-loose list-disc list-inside marker:text-primary space-y-3">
    {children}
  </ul>
);

const A = ({ href, children, sponsored }) => (
  <a
    href={href}
    target="_blank"
    rel={sponsored ? "sponsored noopener noreferrer" : "noopener noreferrer"}
    className="text-primary underline hover:text-ac"
  >
    {children}
  </a>
);

const Strong = ({ children }) => (
  <strong className="text-white">{children}</strong>
);

function Table({ headers, rows, footerRow }) {
  return (
    <div className="mt-[1rem] border-l-4 border-primary overflow-x-auto">
      <table className="w-full text-xs md:text-sm">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="text-primary text-left py-2 px-3 bg-black/40 font-bold whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci} className="text-li py-2 px-3 border-t border-li/20 font-bold">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
          {footerRow && (
            <tr>
              {footerRow.map((cell, ci) => (
                <td key={ci} className="text-white py-2 px-3 border-t-2 border-primary font-bold">
                  {cell}
                </td>
              ))}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const posts = [
  {
    slug: "do-game-jam-developers-use-ai",
    title: "Do game jam developers use AI? Data from 596 Micro Jam entries (2026)",
    author: "Tommy Zhou",
    date: "2026-12-06",
    description:
      "43% of 541 Micro Jam entries that filled in itch.io's AI disclosure said yes, mostly for code. AI art after the ban, ratings, engines (Godot 58%) and team sizes.",
    excerpt:
      "We dug into Micro Jam 060–070 (June → November 2026). 43% of entries that filled in the AI disclosure said yes, mostly for code. Here's what we found about AI, engines, and team sizes.",
    content: (
      <>
        <P>
          Micro Jam is a 48-hour game jam on itch.io that runs every two weeks. People ask us all the time whether jam developers really use AI, and for what. So, we decided to investigate from our last 11 jams, Micro Jam 060 to 070, which ran from 27 June to 30 November 2026.
        </P>

        <H2>Key findings</H2>
        <UL>
          <li>Of 541 Micro Jam entries that filled in itch.io's AI disclosure, 234 (43%) said they used AI.</li>
          <li>Jam developers mostly use AI for code: 204 of the 234 AI-assisted Micro Jam entries ticked code, and 125 ticked code only.</li>
          <li>After Micro Jam banned AI art and audio in November 2026, none of the 85 entries in the two jams since declared AI graphics or sound. Before the ban, 89 of 456 entries (20%) did.</li>
          <li>The ban didn't change AI use for code: 38% of Micro Jam entries declared AI-assisted code before it, and 39% after, surprisingly!</li>
          <li>AI-assisted Micro Jam entries rated about the same as entries made without AI.</li>
          <li>Godot was the engine on 239 of the 413 Micro Jam entries that named one (58%), ahead of Unity (94) and GameMaker (45).</li>
          <li>109 of 596 Micro Jam entries (18%) ticked the "made with Ziva" box on the submission form, and 97 of those were Godot games.</li>
          <li>85% of Micro Jam entries list a single author on itch.io.</li>
        </UL>

        <H2>How many game jam entries use AI?</H2>
        <P>About four in ten. In Micro Jam 060 to 070, 541 of 596 entries (91%) filled in itch.io's AI disclosure. 234 of them (43%) said they were AI-assisted, and 307 said no generative AI was used.</P>
        <P>This figure seems to move a lot from jam to jam: 29% of disclosed entries in Micro Jam 060, 73% in Micro Jam 068 (table below).</P>
        <P>What the 234 AI-assisted entries used it for (more than one can be chosen):</P>
        <UL>
          <li>Code: 204</li>
          <li>Graphics: 75</li>
          <li>Sounds: 59</li>
          <li>Text: 56</li>
          <li>Nothing ticked: 10</li>
        </UL>

        <H2>Is AI allowed in game jams?</H2>
        <P>Our rule is written on each jam page:</P>
        <UL>
          <li><Strong>Micro Jam 007 to 064 (March 2024 to September 2026):</Strong> "Yep, you can! AI is a great tool that can help developers."</li>
          <li><Strong>Micro Jam 065 to 068:</Strong> "Yes, AI is allowed."</li>
          <li><Strong>Micro Jam 069 onwards (from 14 November 2026):</Strong> generative AI is banned for art and audio, and entries that use it are disqualified and removed. AI is still allowed for coding and debugging. Micro Jam 070 clarified that this includes UI and cover art.</li>
        </UL>
        <P>
          Our AI policy on <A href="https://www.microjam.xyz/">https://www.microjam.xyz/</A> (as of 5 December 2026) sums it up: "AI is a tool, not a replacement! Feel free to use AI to help write code or debug, but AI art and sounds are not tolerated at all."
        </P>

        <H2>Did banning AI art and audio change anything?</H2>
        <P>Yes for art, no for code.</P>
        <UL>
          <li><Strong>AI art or audio:</Strong> 89 of 456 disclosed entries (20%) before the ban, 0 of 85 after.</li>
          <li><Strong>AI for code:</Strong> 171 of 456 (38%) before, 33 of 85 (39%) after.</li>
          <li><Strong>Any AI at all:</Strong> 199 of 456 (44%) before, 35 of 85 (41%) after.</li>
        </UL>
        <P>Removed games aren't in these counts.</P>

        <H2>Do AI-assisted games do better in jam ratings?</H2>
        <P>Not in our jams. The median AI-assisted entry finished 47% of the way down its jam's results; the median entry made without AI finished 52% of the way down. That gap is within chance (permutation test, p = 0.27). In the top 10% of each jam there were 18 AI-assisted entries out of 228 and 36 no-AI entries out of 303.</P>
        <P>These are community ratings, before our judges pick the Judge's Choice winners.</P>

        <H2>What engine do game jam developers use?</H2>
        <P>Godot, by far. Of the 413 entries that named an engine on itch.io:</P>
        <Table
          headers={["Engine", "Entries", "Share"]}
          rows={[
            ["Godot", "239", "58%"],
            ["Unity", "94", "23%"],
            ["GameMaker", "45", "11%"],
            ["GDevelop", "11", "3%"],
            ["Construct", "10", "2%"],
            ["Other (Phaser, PICO-8, LÖVE, Ren'Py and 4 more)", "14", "3%"],
          ]}
        />
        <P>183 entries didn't name an engine!</P>
        <P>Prize categories move this distribution. Micro Jam 060 to 064 had a "Best Games Made With GameMaker" category, and GameMaker made 39 entries in those five jams. In the six jams after it ended, GameMaker went down to 6. Over the same switch, Godot's share went from 51% (124 of 244) to 68% (115 of 169). Seems like the prize tracks really do move peoples' engine preferences!</P>

        <H2>Which AI tools do jam developers use?</H2>
        <P>
          We only ask about one: Ziva, an AI assistant that works inside the Godot editor and has a free plan (<A href="https://ziva.sh/pricing" sponsored>https://ziva.sh/pricing</A>). Ziva sponsors a "Best Games Made With Ziva" prize, so entrants tick a box if they used it.
        </P>
        <UL>
          <li>109 of 596 entries (18%) ticked it. 97 of them were Godot games, which is 41% of all 239 Godot entries.</li>
          <li>There's a cash prize for that category, so that's a reason to tick it. And 15 of the 109 also told itch.io that no generative AI was used, so the two self-reports don't always agree.</li>
          <li>Godot entries declare AI more than Unity or GameMaker entries, mostly because of the Ziva box. Leaving out entries that ticked it, 40 of 135 Godot entries (30%) said they were AI-assisted, against 19 of 77 Unity entries (25%) and 4 of 41 GameMaker entries (10%).</li>
        </UL>
        <P>We don't ask about ChatGPT, Claude, Copilot, Cursor or other tools, so we can't rank them.</P>

        <H2>Do people make jam games solo?</H2>
        <P>Mostly. 509 of 596 entries (85%) list one author on itch.io. Some teams don't add every member to the page, so the real number of solo developers is a bit lower.</P>

        <H2>How big is Micro Jam?</H2>
        <P>68 of our 70 jams still have a public itch.io page, and together they had 3,209 entries. The average jam had 34 entries in 2024, 50 in 2025 and 64 in 2026. The biggest was Micro Jam 053 in February 2026, with 111.</P>

        <H2>The numbers, jam by jam</H2>
        <Table
          headers={[
            "Jam",
            "Started (2026)",
            "Entries",
            "Godot / named an engine",
            "AI-assisted / filled in AI disclosure",
            "AI art or audio",
            'Ticked "made with Ziva"',
          ]}
          rows={[
            ["060", "27 Jun", "52", "19 / 41", "14 / 48", "4", "8"],
            ["061", "11 Jul", "81", "29 / 62", "24 / 68", "10", "11"],
            ["062", "1 Aug", "94", "34 / 67", "28 / 82", "10", "16"],
            ["063", "15 Aug", "55", "20 / 39", "15 / 46", "5", "12"],
            ["064", "5 Sep", "48", "22 / 35", "14 / 41", "9", "8"],
            ["065", "19 Sep", "53", "23 / 33", "26 / 53", "11", "10"],
            ["066", "3 Oct", "52", "21 / 32", "29 / 49", "14", "8"],
            ["067", "17 Oct", "39", "13 / 23", "22 / 32", "11", "11"],
            ["068", "31 Oct", "37", "16 / 22", "27 / 37", "15", "9"],
            ["069", "14 Nov", "40", "20 / 26", "20 / 40", "0", "10"],
            ["070", "28 Nov", "45", "22 / 33", "15 / 45", "0", "6"],
          ]}
          footerRow={["All 11", "", "596", "239 / 413", "234 / 541", "89", "109"]}
        />

        <H2>P.S.</H2>
        <UL>
          <li>All data on this page is counted/aggregated from itch.io stats. No personal data is included in this post.</li>
        </UL>
      </>
    ),
  },
  {
    slug: "hello-world",
    title: "Hello world!",
    author: "Tommy Zhou",
    date: "2026-12-04",
    description: "The first post on the Micro Jam blog.",
    excerpt: "Hello world! From Tommy, the host of Micro Jam.",
    content: (
      <>
        <P>
          <span className="text-primary">{"// "}</span>hello world
        </P>
        <P>From Tommy, the host of Micro Jam.</P>
      </>
    ),
  },
];

export default posts;
