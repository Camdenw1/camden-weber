// Projects shown on /resume, /projects, and /projects/<slug>.
// A project with `sections` gets its own deep-dive page. Ones without stay as cards only.
// Never list the World Cup goalscorer model: it was planned, not built.

export type ProjectSection = {
  heading: string
  paragraphs?: string[]
  bullets?: { label?: string; text: string }[]
}

export type Project = {
  slug: string
  title: string
  context: string // e.g. 'Independent' or 'UCLA capstone'
  year?: string
  summary: string
  tags: string[]
  link?: { href: string; label: string }
  sections?: ProjectSection[]
}

export const projects: Project[] = [
  {
    slug: 'personal-automation-system',
    title: 'Personal AI Assistant',
    context: 'Independent',
    year: '2026',
    summary:
      'A “second brain” of scheduled Claude agents connected to Gmail, Calendar, and a local file system that handles personal admin and delivers one daily list of action items through a briefing email and a dashboard.',
    tags: ['AI agents', 'Workflow automation', 'Claude', 'Python', 'GitHub Actions'],
    sections: [
      {
        heading: 'Why I built it',
        paragraphs: [
          'I work full time, I just started a master’s at Georgia Tech, I’m training for a half Ironman, and I coach lacrosse. With all of that going on, the admin piles up: reading email, figuring out what’s due, planning the week, and checking whether training is on track.',
          'That’s the kind of work I think AI should handle, so I started with my own life.',
        ],
      },
      {
        heading: 'What runs',
        bullets: [
          {
            label: 'Daily brief.',
            text: 'Every morning it reads my inbox and calendars and sends one short email: what’s due, who’s waiting on me, and a few news stories I actually care about.',
          },
          {
            label: 'Sunday planner.',
            text: 'It back-schedules study time from each Georgia Tech deadline, fits it around work, workouts, and basketball, and writes the time blocks straight onto a separate calendar. Then it emails me the plan and why it chose it.',
          },
          {
            label: 'Triathlon coach.',
            text: 'My Garmin data syncs to the cloud a few times a day through a GitHub Actions job. A daily coach compares what I planned against what I did and adjusts the next sessions. A weekly recap tracks training load and projects my race time.',
          },
          {
            label: 'Watchdog.',
            text: 'Every run writes a heartbeat when it finishes. A daily watchdog reads them and only emails me if something missed, failed, or sent twice.',
          },
          {
            label: 'Dashboard.',
            text: 'One page that pulls today’s calendar, upcoming deadlines, this week’s training, and a tracker for keeping in touch with friends and family.',
          },
        ],
      },
      {
        heading: 'How it gets better',
        paragraphs: [
          'Every email ends with one-tap reply links like “more,” “less,” and “done.” A weekly tune-up reads those taps and adjusts what each run does, and keeps a dated log of what it changed and why. Anything I say directly always beats what it learned on its own.',
        ],
      },
      {
        heading: 'How it’s built',
        paragraphs: [
          'The agents are Claude scheduled tasks connected to Gmail, Google Calendar, and Google Drive. The Garmin sync is Python running on GitHub Actions. Each run reads a shared set of notes first and updates it last, so the whole system remembers what happened between runs.',
          'My job is the design: what each run is responsible for, the rules it follows, and what counts as done. Then I review what comes out and tighten the rules when something is off.',
        ],
      },
      {
        heading: 'What I learned',
        paragraphs: [
          'Getting AI to do a task once is easy. Making it reliable is the real work. Every run needs a clear spec, somewhere to remember what happened, a check that it actually ran, and a fast way for a person to correct it. Companies run into the same problem when they roll AI out to a team, and it’s the part of this I find most interesting.',
        ],
      },
    ],
  },
  {
    slug: 'fantasy-football',
    title: 'Fantasy Football, Automated',
    context: 'Independent',
    year: '2026',
    summary:
      'Fantasy football is why I got into data. Now I build tools for it: a draft board built around my league’s scoring, lineup automation across my three leagues, and a pick’em tool that finds stale spreads.',
    tags: ['Data aggregation', 'AI agents', 'Browser automation', 'Web app'],
    link: { href: '/draft-board-2026.html', label: 'Try the 2026 draft board' },
    sections: [
      {
        heading: 'Draft board',
        paragraphs: [
          'Public rankings assume standard scoring, and my league isn’t standard. So I built a draft board that rescores season projections for our actual rules (half PPR, a tight end premium, yardage bonuses), then blends that model with the market and an expert board. The Edge column shows where my model disagrees with the market, which is where the value is.',
        ],
        bullets: [
          { text: 'Syncs live with a Sleeper draft, so picks come off the board automatically.' },
          { text: 'Tiers, position filters, and a “best available near my next pick” view, so it’s usable with the clock running.' },
          { text: 'Separate profiles for my league and my dad’s league. I used it for my drafts this season.' },
        ],
      },
      {
        heading: 'Lineup automation',
        paragraphs: [
          'I play in three leagues on Sleeper, ESPN, and CBS, each with its own scoring and roster rules. I built a Claude skill that reads every roster, the league’s scoring, injuries, byes, and projections, then recommends the best legal lineup and shows it next to my current one.',
          'It only makes changes after I approve them. A Sunday morning check runs before kickoff and only emails me when something needs me, like an injured starter or a player on bye.',
        ],
      },
      {
        heading: 'Pick’em line movement',
        paragraphs: [
          'My Sleeper pick’em league locks spreads for the week. Real sportsbook lines keep moving after that, so an injury can turn a locked +3 into +7 in the actual market. The tool compares every locked spread against the current sportsbook consensus and flags the games where the locked line has gone stale.',
        ],
      },
      {
        heading: 'Where it’s going',
        paragraphs: [
          'The part I like least is the time it takes to manage a team. I’m interested in how far an agent can take that end to end, from waiver pickups to lineups, while keeping a person in the loop on the calls that matter.',
        ],
      },
    ],
  },
  {
    slug: 'mini-mayor',
    title: 'Mini Mayor',
    context: 'Independent',
    year: '2026',
    summary:
      'A little pixel-art town builder for my phone. It started as an AI experiment: could I build the game I always wanted as a kid?',
    tags: ['AI-assisted development', 'Game design', 'JavaScript', 'Pixel art'],
    link: { href: 'https://camdenw1.github.io/bit-city/', label: 'Play it (best on a phone)' },
    sections: [
      {
        heading: 'Why I built it',
        paragraphs: [
          'This was really an AI exploration project. I wanted to see if I could make the game I always wanted as a kid. The first playable version came together in a day, and I kept adding to it over the next week. I think it’s really cool that building something like this is possible now.',
        ],
      },
      {
        heading: 'What it is',
        bullets: [
          { text: 'You’re the landlord of a small town. You build homes and shops, move people in, and match them with jobs (and their dream jobs).' },
          { text: 'Rent comes in every hour, and you can give people rides around town for tips.' },
          { text: 'As the town grows you get seasons, festivals, bus lines, and landmarks like a stadium and a skyscraper.' },
          { text: 'It installs on my iPhone home screen and works offline.' },
        ],
      },
      {
        heading: 'How I built it',
        bullets: [
          { text: 'I planned it out in a design spec, then split the work between AI agents: one for the pixel art, one for the game rules, one for drawing the map, and one for the menus.' },
          { text: 'All the pixel art in the game is drawn in code.' },
          { text: 'It’s plain JavaScript with no frameworks, plus tests on the game rules so new features don’t break the economy.' },
          { text: 'I tuned it through about 50 versions: prices, rewards, and anything that felt slow or confusing.' },
        ],
      },
    ],
  },
  {
    slug: 'rl-neural-architecture-search',
    title: 'Reinforcement Learning for Neural Architecture Search',
    context: 'UCLA capstone',
    year: '2025',
    summary:
      'A deep Q-learning agent that automates multilayer perceptron (MLP) architecture design, outperforming baseline methods.',
    tags: ['Reinforcement learning', 'Deep Q-learning', 'Neural networks'],
  },
  {
    slug: 'food-patterns',
    title: 'Food Patterns',
    context: 'UCLA',
    summary:
      'Analyzed 124K+ recipes with network theory (IF-IRF weighting, centrality, similarity metrics) to find strong ingredient pairings and map flavor patterns across cuisines.',
    tags: ['Network theory', 'Python', 'Data visualization'],
  },
  {
    slug: 'stock-forecasting',
    title: 'Stock Forecasting with LSTMs and Transformers',
    context: 'UCLA',
    summary:
      'Compared LSTM and transformer models for weekly S&P 500 forecasting, then fed the forecasts into a Modern Portfolio Theory optimization.',
    tags: ['Deep learning', 'Time series', 'Portfolio optimization'],
  },
]

export const featuredProjects = projects.filter((p) => p.sections)

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
