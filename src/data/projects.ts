/**
 * Portfolio projects, one object per entry.
 *
 * Add a project
 * 1. Copy an object in `projects` and change `slug` (used in the URL).
 * 2. Put images in `public/media/<slug>/` and point `hero` and `gallery` at them.
 * 3. Put any PDF in `public/docs/` and add a link.
 * 4. Pick a `theme`: "ink", "yellow", "forest", "coral", "navy", "green", or "orange".
 *    Colors are CSS variables in src/styles/tokens.css.
 *
 * GitHub links
 * URLs live in `repositories`. Set `visible: false` to keep a URL here
 * without printing it on the site (use this for a private repo).
 * Add `pendingLabel` to show that sentence instead of a hidden link.
 */

export const repositories = {
  sfoLastTransit: {
    href: "https://github.com/isaacolivamoreno/sfo-last-transit",
    visible: true,
  },
  beatbase: {
    href: "https://github.com/isaacolivamoreno/BeatBase",
    visible: true,
  },
  sfpark: {
    href: "https://github.com/isaacolivamoreno/SFParkPredict",
    visible: true,
  },
  drozyai: {
    href: "https://github.com/fleurinejaegler/DrozyAI",
    visible: true,
  },
  giftCircles: {
    href: "https://github.com/catou88/Calgorithms",
    visible: true,
  },
  influenceMaximization: {
    href: "https://github.com/isaacolivamoreno/influence-maximization",
    visible: false,
  },
} as const;

export type ThemeName = "ink" | "yellow" | "forest" | "coral" | "navy" | "green" | "orange";

/** Colors for the stacked folder cards on the homepage only. */
export type CardTheme = ThemeName | "slate" | "asphalt" | "teal" | "walmart" | "social";

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  fit: "cover" | "contain";
};

export type ProjectLink = {
  label: string;
  href: string;
  visible: boolean;
  pendingLabel?: string;
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  theme: ThemeName;
  /** Homepage folder card colors. Falls back to theme. */
  cardTheme?: CardTheme;
  meta: string;
  tagline: string;
  lede: string;
  hero: ProjectImage;
  /** Taped image on the home panel. Falls back to hero. */
  panel?: ProjectImage;
  gallery: ProjectImage[];
  photos?: { caption: string; images: { src: string; alt: string }[] };
  diagrams?: { src: string; full: string; alt: string; caption: string }[];
  appShots?: { src: string; full: string; alt: string; caption: string }[];
  stats: { value: string; label: string }[];
  role?: string;
  team: { name: string; detail?: string }[];
  stack: string[];
  links: ProjectLink[];
  sections: { heading: string; paragraphs: string[] }[];
  note?: string;
  /** Small tag shown next to the project title. */
  badge?: string;
};

const repo = repositories;

export const projects: Project[] = [
  {
    slug: "sfparkpredict",
    number: "01",
    title: "SF Park Predict",
    theme: "orange",
    cardTheme: "asphalt",
    meta: "Python for Analytics · Group 1",
    tagline: "How full will this San Francisco block be in an hour?",
    lede: "A model of next-hour occupancy on San Francisco metered blocks, trained on the 2011–2013 SFpark pilot plus weather and citywide events. It is a historical proof of concept. It does not show parking that is open right now.",
    panel: {
      src: "/media/sfpark/home-dashboard.webp",
      alt: "SF Park Predict app with a ranked list of nearby blocks and a map of the Financial District colored by predicted availability.",
      caption: "The app ranks nearby blocks by predicted availability.",
      fit: "cover",
    },
    hero: {
      src: "/media/sfpark/home-dashboard.webp",
      alt: "SF Park Predict app with a ranked list of nearby blocks and a map of the Financial District colored by predicted availability.",
      caption: "The app ranks nearby blocks by predicted availability. Gray blocks have no historical sensor prediction.",
      fit: "cover",
    },
    appShots: [
      {
        src: "/media/sfpark/app-results.webp",
        full: "/media/sfpark/app-results.webp",
        alt: "Table of recommended San Francisco blocks ranked by predicted availability.",
        caption: "Ranked blocks",
      },
      {
        src: "/media/sfpark/app-accuracy.webp",
        full: "/media/sfpark/app-accuracy.webp",
        alt: "App view of model accuracy, comparing histogram gradient boosting with a current-occupancy baseline.",
        caption: "Model accuracy",
      },
      {
        src: "/media/sfpark/app-importance.webp",
        full: "/media/sfpark/app-importance.webp",
        alt: "Bar chart of which inputs most affect next-hour occupancy accuracy.",
        caption: "Feature importance",
      },
    ],
    gallery: [
      {
        src: "/media/sfpark/metrics.webp",
        alt: "Four-panel chart comparing MAE, RMSE, R-squared, and predictions within 10 points for a current-occupancy baseline, linear regression, histogram gradient boosting, and CatBoost.",
        caption:
          "Model comparison including the current-occupancy baseline. Histogram gradient boosting is outlined as the best score on each metric.",
        fit: "contain",
      },
      {
        src: "/media/sfpark/time-of-day.webp",
        alt: "Bar chart of average parking availability by hour of day from the SFpark exploratory analysis.",
        caption: "Exploratory chart of average availability by time of day.",
        fit: "contain",
      },
      {
        src: "/media/sfpark/diagrams.webp",
        alt: "Methodology diagrams for the parking model pipeline, linear regression, trees, boosting, and CatBoost.",
        caption: "Methodology diagrams from the project notes.",
        fit: "contain",
      },
    ],
    stats: [
      { value: "0.845", label: "R², histogram gradient boosting" },
      { value: "0.0734", label: "MAE on the test dates" },
      { value: "74.9%", label: "Within 10 percentage points" },
      { value: "0.1093", label: "RMSE" },
    ],
    team: [
      { name: "Isaac Oliva-Moreno" },
      { name: "Catherine Zheng" },
      { name: "Yuhao" },
      { name: "Chengbang Liu" },
    ],
    stack: [
      "Python",
      "pandas",
      "scikit-learn",
      "CatBoost",
      "Plotly",
      "Streamlit",
      "Docker",
    ],
    links: [
      {
        label: "Live app",
        href: "https://sfpark.isaacoliva.io",
        visible: true,
      },
      {
        label: "See the full page",
        href: "/media/sfpark/app-design-c-full.webp",
        visible: true,
      },
      {
        label: "GitHub",
        href: repo.sfpark.href,
        visible: repo.sfpark.visible,
      },
    ],
    sections: [
      {
        heading: "What is being predicted",
        paragraphs: [
          "The target is occupancy_next_hour: how occupied a San Francisco metered block will be one hour ahead. Inputs are 2011–2013 SFpark pilot sensor data, weather, and citywide events. The models predict the change from current occupancy.",
          "The split is chronological. The earliest 80% of dates train the model. The latest 20% are the test.",
        ],
      },
      {
        heading: "Which model won",
        paragraphs: [
          "Histogram gradient boosting was the best of the models compared. On the test dates it had MAE 0.0734, RMSE 0.1093, R² 0.845, and 74.9% of predictions within 10 percentage points.",
          "CatBoost had MAE 0.0766 and R² 0.840. Linear regression had MAE 0.0854 and R² 0.815. A current-occupancy baseline had MAE 0.0751 and R² 0.816, so the gain over “assume it stays like now” is real on R² and on the share of predictions within 10 points, and it is small on MAE.",
          "The Streamlit app, “SFpark historical parking finder,” ranks nearby blocks by predicted availability on a map. A prediction describes what the old sensor data suggests for a similar weekday and hour. The sensors stopped reporting after the pilot, so the app is not a live parking map. It is hosted at sfpark.isaacoliva.io.",
        ],
      },
    ],
    note: "Figures above are occupancy error on a 0–1 scale. An MAE of 0.0734 is about 7.3 percentage points of occupancy.",
  },
  {
    slug: "k-people-one-message",
    number: "02",
    title: "K People, One Message",
    theme: "navy",
    cardTheme: "social",
    meta: "Fall 2026 · Optimization Analytics · Group project",
    tagline: "If we can tell only a few people, who should hear the message first?",
    lede: "An optimization analytics group project on the public SNAP ego-Facebook data. We train one friendship model nine ways, turn its scores into a forwarding chance on every friendship, and compare exact and fast ways to pick the people who should hear a message first. The final report adds varying seed counts and a budget with fees.",
    panel: {
      src: "/media/k-people-one-message/network-seeds.webp",
      alt: "The SNAP ego-Facebook friendship network, with ten chosen seed users marked as red dots.",
      caption: "The friendship network with ten chosen seeds in red, from the team's slides.",
      fit: "cover",
    },
    hero: {
      src: "/media/k-people-one-message/network-seeds.webp",
      alt: "The SNAP ego-Facebook friendship network, with ten chosen seed users marked as red dots.",
      caption: "The friendship network with ten chosen seeds in red, from the team's slides.",
      fit: "cover",
    },
    gallery: [
      {
        src: "/media/k-people-one-message/loss-ego107.webp",
        alt: "Line chart of the gap to the best training loss on ego network 107 for SPSA, Adam and L-BFGS over 300 iterations, log scale.",
        caption: "Training loss on ego network 107, from the team's slides.",
        fit: "contain",
      },
      {
        src: "/media/k-people-one-message/names-in-common.webp",
        alt: "Bar charts comparing each training optimizer's ten seed names and reach with L-BFGS.",
        caption: "Names in common and reach difference compared with L-BFGS, from the team's slides.",
        fit: "contain",
      },
    ],
    stats: [
      { value: "4,039", label: "People in the ego-Facebook data" },
      { value: "0.714", label: "Best mean test AUC, L-BFGS" },
      { value: "99.77%", label: "Greedy (CELF) reach vs. the integer program" },
      { value: "3.57", label: "Names in common when only the scenarios are redrawn" },
    ],
    team: [
      { name: "Hanning Fang" },
      { name: "Ruohan Chen" },
      { name: "Sane Wu" },
      { name: "Isaac Oliva-Moreno" },
    ],
    stack: ["Python", "NumPy", "pandas", "SciPy", "NetworkX", "scikit-learn", "Gurobi", "Matplotlib", "Jupyter"],
    links: [
      { label: "Live dashboard", href: "https://kpeople.isaacoliva.io", kind: "live" },
      { label: "Final report (PDF)", href: "/reports/k-people-one-message-report.pdf", kind: "live" },
      { label: "GitHub", href: "https://github.com/isaacolivamoreno/influence-maximization", kind: "code" },
      {
        label: "GitHub",
        href: repo.influenceMaximization.href,
        visible: repo.influenceMaximization.visible,
      },
    ],
    sections: [
      {
        heading: "What has been built",
        paragraphs: [
          "Logistic regression trained with nine optimizers on ten ego networks, a bridge that turns each model into forwarding chances, and seed selection by an integer program, greedy and CELF, gradient methods on a relaxation, and SPSA.",
        ],
      },
    ],
    note: "Forwarding is simulated, not observed. The data has friendships and profiles only.",
  },
  {
    slug: "last-connection",
    number: "03",
    title: "Last Connection",
    theme: "ink",
    cardTheme: "slate",
    meta: "Fall 2026 · Machine Learning · Team 15",
    tagline: "Will this SFO arrival make the last BART or Caltrain?",
    lede: "A late flight into SFO can be the cheap ticket and still miss the last train. This machine learning course project estimates that risk before departure and compares flights by fare and chance of making the connection.",
    panel: {
      src: "/media/last-connection/home-dashboard.webp",
      alt: "Last Connection Slate Night dashboard recommending a flight into SFO, with catch estimates and the last rail connection to Downtown Berkeley.",
      caption: "Live dashboard on the Berkeley example. Ticket prices in the demo are illustrative.",
      fit: "cover",
    },
    hero: {
      src: "/media/last-connection/home-dashboard.webp",
      alt: "Last Connection Slate Night dashboard recommending a flight into SFO, with catch estimates and the last rail connection to Downtown Berkeley.",
      caption: "Live dashboard on the Berkeley example. Ticket prices in the demo are illustrative.",
      fit: "cover",
    },
    gallery: [
      {
        src: "/media/last-connection/deck/dashboard-demo.webp",
        alt: "Last Connection connection planner recommending UA 1299 from LAX to Downtown Berkeley, with flight options and the last rail itinerary.",
        caption: "Dashboard demo from the team's slides. Ticket prices in the demo are illustrative.",
        fit: "contain",
      },
      {
        src: "/media/last-connection/deck/arrival-delay-chart.webp",
        alt: "Bar chart of 2025 SFO gate arrival delay: 59.1 percent early, 16.8 percent 0 to 14 minutes late, 15.7 percent 15 to 59 minutes late, 8.4 percent 60 or more minutes late.",
        caption: "SFO arrival delays in 2025, from the team's slides.",
        fit: "contain",
      },
    ],
    stats: [
      { value: "1.06%", label: "Miss rate, 90% catch rule" },
      { value: "6.14%", label: "Miss rate, cheapest ticket" },
      { value: "0.024", label: "Random Forest Brier score" },
      { value: "98,682", label: "Held-out arrivals, Berkeley" },
    ],
    team: [
      { name: "Isaac Oliva-Moreno" },
      { name: "Ruoyu Yan" },
      { name: "Hanle Zhu" },
      { name: "Carine van Wiechen" },
      { name: "Yuxin Wu" },
    ],
    stack: [
      "Python",
      "pandas",
      "scikit-learn",
      "Jupyter",
      "GTFS",
      "Docker",
      "Render",
    ],
    links: [
      {
        label: "Live dashboard",
        href: "https://lastconnection.isaacoliva.io",
        visible: true,
      },
      {
        label: "GitHub",
        href: repo.sfoLastTransit.href,
        visible: repo.sfoLastTransit.visible,
      },
    ],
    sections: [
      {
        heading: "The decision",
        paragraphs: [
          "Someone flying into SFO late at night can save on airfare and still miss the last BART or Caltrain. The project joins BTS on-time flight records from January 2025 through August 2026 with archived 511 Bay Area GTFS schedules.",
          "For each destination station and service night, it works backward to the last feasible SFO train departure. A route can be direct BART, one BART-to-BART transfer, or one BART-to-Caltrain transfer at Millbrae. That departure becomes an allowable flight delay. Models trained on booking-time features then estimate the chance a flight makes the connection.",
        ],
      },
      {
        heading: "What the test set showed",
        paragraphs: [
          "On the held-out January to August 2026 test, 98,682 arrivals in the Downtown Berkeley scenario, the selected Random Forest reached a Brier score of 0.024002. That is 6.25% lower than the empirical delay baseline at 0.025603.",
          "A backtest of 13,947 origin-and-night comparisons to Downtown Berkeley tried three booking rules. Taking the cheapest flight missed the connection 6.14% of the time, at an average simulated fare of $187.74. Picking the cheapest flight with at least a 90% catch estimate, and falling back when none qualified, cut the miss rate to 1.06%. The average fare was $190.95, $3.21 more. The earliest-flight rule missed only 0.04% of connections and averaged $250.28.",
        ],
      },
    ],
    note: "Flights near the deadline were sometimes over-confident. In the 85 to 90% predicted band, the average prediction was 87.6% and the observed catch rate was 79.2%.",
  },
  {
    slug: "drozyai",
    number: "04",
    title: "DrozyAI",
    theme: "yellow",
    cardTheme: "teal",
    meta: "ASUS Local AI Hackathon",
    tagline: "On-device drowsiness detection from a watch and a camera.",
    lede: "Built in 24 hours by a team of four at the ASUS Local AI Hackathon. A Garmin watch and a face camera each score drowsiness, the scores are fused, and a local model explains the alert. Nothing in that loop needs a network.",
    panel: {
      src: "/media/drozyai/booth-team.webp",
      alt: "Isaac and two teammates at the ASUS booth with the DrozyAI demo.",
      caption: "ASUS Local AI track, UCSC AI Hackathon, SF Tech Week",
      fit: "cover",
    },
    hero: {
      src: "/media/drozyai/dashboard.webp",
      alt: "Drowsy live dashboard with a camera panel, a drowsiness gauge, watch and video scores, and a local AI advisor.",
      caption: "Local dashboard from the live-demo branch: camera, gauge, model scores, and advisor.",
      fit: "cover",
    },
    photos: {
      caption: "ASUS Local AI track, UCSC AI Hackathon, SF Tech Week",
      images: [
        {
          src: "/media/drozyai/booth-watch.webp",
          alt: "A hand wearing the watch prototype at the ASUS booth, with the DrozyAI demo on the screens.",
        },
        {
          src: "/media/drozyai/booth-team.webp",
          alt: "Isaac and two teammates at the ASUS booth with the DrozyAI demo.",
        },
        {
          src: "/media/drozyai/live-dashboard.webp",
          alt: "DrozyAI live dashboard during the hackathon, with a camera view and a drowsiness score.",
        },
        {
          src: "/media/drozyai/desk.webp",
          alt: "Hackathon desk with laptops, a monitor, and a keyboard.",
        },
      ],
    },
    gallery: [
      {
        src: "/media/drozyai/metrics.webp",
        alt: "Hackathon report page listing watch, vision, and fused AUC, missed-drowsy rate, false alarms, and latency.",
        caption: "Headline metrics from the project report.",
        fit: "contain",
      },
    ],
    stats: [
      { value: "0.966", label: "Fused AUC" },
      { value: "0.944", label: "Vision-only AUC" },
      { value: "0.856", label: "Watch-only AUC" },
      { value: "15.4%", label: "Missed drowsy rate" },
    ],
    team: [
      { name: "Isaac Oliva-Moreno" },
      { name: "Sane-Wu" },
      { name: "Eloy" },
      { name: "Fleurine Jaegler" },
    ],
    stack: [
      "Python",
      "Flask",
      "scikit-learn",
      "PyTorch",
      "MediaPipe",
      "Ollama",
      "Garmin Connect IQ",
    ],
    links: [
      {
        label: "Project report (PDF)",
        href: "/docs/drozyai-project-report.pdf",
        visible: true,
      },
      {
        label: "GitHub",
        href: repo.drozyai.href,
        visible: repo.drozyai.visible,
      },
      {
        label: "LinkedIn post",
        href: "https://www.linkedin.com/posts/isaacoliva-moreno_this-weekend-we-took-part-in-the-asus-local-ugcPost-7515272604526510082-5EuQ/",
        visible: true,
      },
    ],
    sections: [
      {
        heading: "Two signals, one score",
        paragraphs: [
          "The watch contributes heart rate, HRV (RMSSD), skin temperature, and motion. The camera contributes eye openness, PERCLOS, blinks, and yawns. Each source has its own model. The scores are fused, and a local language model explains the alert to the driver.",
          "Training data is the UL-DD dataset: 19 subjects, 35 sessions, 84,000 per-second rows, labeled drowsy when the Karolinska Sleepiness Scale is 7 or higher.",
        ],
      },
      {
        heading: "Headline numbers from the report",
        paragraphs: [
          "Watch-only AUC was 0.856. Vision-only AUC was 0.944. The fused score, a mean of the two, reached AUC 0.966. The missed-drowsy rate was 15.4%, with 21.4 false alarms per hour. End-to-end latency was 410–630 ms on an Apple Silicon Mac with Wi-Fi off.",
          "There is no hosted demo. The app runs locally. The repository linked here is the team’s, on a teammate’s account.",
        ],
      },
    ],
    note: "The false-alarm rate matters next to the AUC. Fusing the models raised discrimination and still left 21.4 false alarms an hour in the reported evaluation.",
  },
  {
    slug: "beatbase",
    number: "05",
    title: "BeatBase",
    theme: "green",
    meta: "2026 · Database Design · Team 10",
    tagline: "MySQL and MongoDB for a fictional Berkeley fitness and wellness center.",
    badge: "Fictional company · synthetic data",
    lede: "BeatBase is a fictional fitness studio in Berkeley that offers climbing, Pilates, yoga, and dance, designed as a database course project; all of its data is synthetic (made up). The relational model tracks memberships, classes, and attendance. The document model keeps one member’s wearables, workouts, and bookings together.",
    hero: {
      src: "/media/beatbase/cover.webp",
      alt: "BeatBase cover: the member engagement question, excerpts of the MySQL and MongoDB queries, a k-means chart of member frequency against trend, and a bar chart of membership starts by month.",
      caption: "Member engagement and membership starts: query excerpts and charts.",
      fit: "cover",
    },
    gallery: [
      {
        src: "/media/beatbase/eer.webp",
        alt: "BeatBase extended entity-relationship diagram covering members, employees, classes, workouts, and wearables.",
        caption: "Team 10 extended entity-relationship diagram.",
        fit: "contain",
      },
      {
        src: "/media/beatbase/mysql.webp",
        alt: "MySQL Workbench with the class demand query and an attendance result grid.",
        caption: "Class demand query in MySQL, comparing bookings, attendance, and capacity on the synthetic data.",
        fit: "contain",
      },
      {
        src: "/media/beatbase/engagement.webp",
        alt: "Member engagement slide with four k-means segments and a scatter plot of class frequency against recent trend.",
        caption:
          "Member engagement on the class dataset: k-means with k = 4, silhouette 0.76. Twelve active members and 92 attended classes in that extract.",
        fit: "contain",
      },
    ],
    stats: [
      { value: "35", label: "Relations in the design" },
      { value: "11", label: "Subclasses" },
      { value: "6", label: "Weak entities" },
      { value: "4", label: "Analytical queries (2 MySQL, 2 MongoDB)" },
    ],
    team: [
      { name: "En-Chi Chen" },
      { name: "Dexin Huang" },
      { name: "Han-Sheng Huang" },
      { name: "Fleurine Jaegler" },
      { name: "Emily Jau" },
      { name: "Charlie Ko" },
      { name: "Fang-Yi Lin" },
      { name: "Isaac Oliva-Moreno" },
      { name: "Tanusha Palle" },
      { name: "Shubhra Singhal" },
      { name: "Carine van Wiechen" },
      { name: "Catherine Zheng" },
    ],
    diagrams: [
      {
        src: "/media/beatbase/design/eer-final.webp",
        full: "/media/beatbase/design/eer-final-full.webp",
        alt: "Final BeatBase extended entity-relationship diagram for the MySQL design.",
        caption: "Final EER diagram (MySQL)",
      },
    ],
    stack: ["MySQL", "MariaDB", "MongoDB Atlas", "Python", "pandas", "scikit-learn"],
    links: [
      {
        label: "Final presentation (PDF)",
        href: "/docs/beatbase-final-presentation.pdf",
        visible: true,
      },
      {
        label: "EER diagram (PDF)",
        href: "/docs/beatbase-eer-overview.pdf",
        visible: true,
      },
      {
        label: "GitHub",
        href: repo.beatbase.href,
        visible: repo.beatbase.visible,
      },
    ],
    sections: [
      {
        heading: "The studio the schema is built for",
        paragraphs: [
          "The brief is a Berkeley wellness center with 25 employees and about 500 clients a year. It offers climbing, Pilates, yoga, and dance. Operations and wearable data span those activities, which makes class planning, member analysis, and progress tracking hard to do from one place.",
          "Each member gets a wearable. Workout, attendance, and fitness records stay tied to that member. The database has to hold memberships, classes, instructors, and workouts, and it has to support attendance analysis and progress summaries.",
        ],
      },
      {
        heading: "Relational design",
        paragraphs: [
          "The relational schema has 35 relations, including Person, Membership, Activity, Class_Session, Books, and Activity_Record. There are 11 subclasses, among them Member, Employee, Instructor, Cardio, Climbing, and Fitness_Class. Six weak entities depend on a parent, including Membership, Fitness_Goal, Activity_Record, and Class_Session. The design has 8 many-to-many relationships, 5 one-to-many relationships, and 2 multivalued attributes, Certifications and Goal_Update_Time.",
          "Normalization examples in the deck: an instructor’s certifications move to one row per certificate (1NF); Class_Name depends only on the activity, so it leaves Class_Session (2NF); Plan_Name lives on Membership_Plan, and Membership keeps Plan_ID (3NF).",
        ],
      },
      {
        heading: "Two MySQL questions",
        paragraphs: [
          "The class-demand query compares bookings with attendance. Attendance is attended divided by bookings. Capacity utilization is bookings divided by capacity. The results come from the project’s synthetic data, so they show how the query works rather than how a real studio performs.",
          "The member-engagement query counts classes in the last 90 days, compares the last 30 days with the 30 days before that, and measures days since the last class. K-means on those three features, k = 4 by elbow and silhouette (0.76), splits members into highly engaged, growing, declining, and inactive. The deck pairs those segments with VIP rewards, upgrade offers, retention reminders, and a re-engagement note for members with no class in 30 days. The slide’s extract has 12 active members and 92 attended classes.",
        ],
      },
      {
        heading: "Why a document model is also there",
        paragraphs: [
          "MongoDB stores one document per member, with arrays for memberships, workout history, and class bookings, and it keeps optional fields only when they apply. The deck uses five synthetic member documents: 5 profiles, 6 membership periods, 10 bookings, and 21 workouts. The same information spans 9 relational tables, about 83 rows, and up to 8 joins. Activity-specific columns would be null for many workouts, and each heart-rate reading would be its own row.",
          "A small attendance pipeline flags Yoga’s lower attendance and a waitlist on Yoga and HIIT. The deck says that sample is small and that rates exclude cancellations. A second pipeline counts membership starts by month and plan: Premium accounts for 4 of 6 starts. The scale slide asks what changes if the studio grew from 500 to 50,000 annual clients, and it discusses sharding, replica sets, and adding activity fields without rewriting every document. Any operational savings, the deck says, depend on the workload.",
        ],
      },
    ],
    note: "BeatBase is a fictional company created for this course project. All of its member, booking, attendance, and wearable data is synthetic (made up), including the five MongoDB member profiles and the class dataset behind the engagement chart.",
  },
  {
    slug: "gift-circles",
    number: "06",
    title: "Gift Circles",
    theme: "navy",
    cardTheme: "walmart",
    meta: "Dec 2026 · Walmart Case Competition · Team 4 Calgorithms",
    tagline: "A profile-based gift finder for a Walmart case competition.",
    lede: "Gift Circles is a prototype for the Walmart Gift Concierge case at UC Berkeley. A shopper builds a profile, and the app keeps one in-budget pick per interest, a gift calendar, and a short prompt for Sparky. It is not a Walmart product.",
    hero: {
      src: "/media/gift-circles/picks.webp",
      alt: "Gift Circles picks screen with a profile sidebar and one product card for each interest.",
      caption: "Gift picks: one product per interest, inside the profile’s budget.",
      fit: "cover",
    },
    gallery: [
      {
        src: "/media/gift-circles/calendar.webp",
        alt: "Desktop gift calendar for December 2026 with sample deadlines and suggested picks.",
        caption: "Gift calendar on desktop, with .ics export. This is the desktop capture, not an earlier cropped screenshot.",
        fit: "cover",
      },
      {
        src: "/media/gift-circles/card.webp",
        alt: "Gift card designer with a handwriting photo area and a card preview.",
        caption: "Collaborative gift card and the handwriting-to-PNG scanner.",
        fit: "cover",
      },
      {
        src: "/media/gift-circles/data.webp",
        alt: "About the data screen describing trend sources and a table of interests.",
        caption:
          "Data notes in the app. Trend coverage is not a claim that the picks are more accurate, and the logistic-regression scores use synthetic labels.",
        fit: "cover",
      },
    ],
    stats: [
      { value: "197", label: "Walmart listings in the catalog" },
      { value: "96.2%", label: "Interests with social trend data" },
      { value: "48", label: "Profiles with no budget, age, or avoid-list violations" },
      { value: "500", label: "Character cap on the Sparky prompt" },
    ],
    team: [
      { name: "Isaac Oliva-Moreno" },
      { name: "Yuxin Wu" },
      { name: "Beilin Bao" },
      { name: "Yuhao Zhang" },
      { name: "Catherine Zheng" },
      { name: "Siyi Shen" },
      { name: "Hanle Zhu" },
      { name: "Camellia Bao" },
    ],
    stack: [
      "JavaScript",
      "FastAPI",
      "Python",
      "SQLite",
      "Firestore",
      "Docker",
      "Cloud Run",
    ],
    links: [
      {
        label: "Live app",
        href: "https://giftcircles.isaacoliva.io",
        visible: true,
      },
      {
        label: "GitHub",
        href: repo.giftCircles.href,
        visible: repo.giftCircles.visible,
      },
    ],
    sections: [
      {
        heading: "What the prototype does",
        paragraphs: [
          "The shopper sets age, relationship, interests, occasion, budget, and an avoid list. The app ranks listings from a shipped catalog of 197 walmart.com products, using social-media trend signals for each interest. The snapshot is dated December 4, 2026 and draws on category trends from X, Instagram, and Pinterest. Picks stay inside the budget, age, and avoid-list limits, with one pick per interest.",
          "It also builds a Sparky prompt of at most 500 characters plus a cart link, a gift calendar with .ics export, opt-in email reminders, a handwriting-to-PNG scanner, and a collaborative gift card.",
        ],
      },
      {
        heading: "What the checks actually say",
        paragraphs: [
          "Social data covered 84 of 88 interests, 96.2%. Across 48 profiles there were no budget, age, or avoid-list violations.",
          "That coverage is not evidence that trends make the picks more accurate. The repo says not to claim that. An earlier logistic-regression model’s precision-at-3 numbers use synthetic, team-written labels, so those scores compare model variants. They are not evidence about real shoppers.",
          "The demo is hosted at giftcircles.isaacoliva.io. The GitHub project lives on a teammate’s account.",
        ],
      },
    ],
    note: "Gift Circles is a case-competition prototype. It is not affiliated with Walmart.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function visibleLinks(project: Project): ProjectLink[] {
  return project.links.filter((link) => link.visible);
}

export function pendingLinks(project: Project): ProjectLink[] {
  return project.links.filter((link) => !link.visible && link.pendingLabel);
}
