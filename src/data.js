export const ADVENT = "https://aperture.london/advent";
export const JOB = "https://jobs.workable.com/view/rivVvrzdxirtSRPUpCh1Sx/remote-video-editor-in-india-at-aperture";

export const TESTS = [
  {
    day: 2,
    brand: "Duolingo",
    title: "New on Duolingo: chess",
    note: "Give viewers one decision they’d make inside your product. Leave enough time to choose before revealing the answer.",
    change:
      "The original moves on before you can think. I froze the board right after “This isn’t checkers, darling”, dimmed it, and gave the viewer three ticking seconds to pick a square before the game carries on.",
    watch: "Hold rate through the pause, and replays. People who guessed want to see if they were right.",
    a: { file: "clips/v2_duolingo_a.mp4", poster: "clips/v2_duolingo_a.jpg" },
    b: { file: "clips/v2_duolingo_b.mp4", poster: "clips/v2_duolingo_b.jpg" },
    bLabel: "B · pause to choose",
  },
  {
    day: 8,
    brand: "Sweatcoin",
    title: "Walking 50,000 steps in a day",
    note: "Show the target at the start and use the product for each update.",
    change:
      "The goal now sits on screen from the first frame, with a progress bar in the app’s colors at the bottom. Every “Hour” update fills it, so the question “how close is he?” gets a visual answer each time, and the last beat lands on “Goal hit.”",
    watch: "Average watch time and how many people reach the 50,000 reveal, against the original.",
    a: { file: "clips/v3_sweatcoin_a.mp4", poster: "clips/v3_sweatcoin_a.jpg" },
    b: { file: "clips/v3_sweatcoin_b.mp4", poster: "clips/v3_sweatcoin_b.jpg" },
    bLabel: "B · goal + tracker",
  },
  {
    day: 1,
    brand: "The Doctor’s Kitchen",
    title: "One recommendation, one plate",
    note: "Test it against the same ad opening with the founder’s credentials.",
    change:
      "Same footage, reordered. Version B opens on “My name’s Dr Rupy, I’m a medical doctor…” and his name banner, then gives the one recommendation, then the app. Nothing new was shot; only the first five seconds change.",
    watch: "Thumb-stop and three-second view rate. This is the cleanest test of authority-first against advice-first.",
    a: { file: "clips/v1_doctorskitchen_a.mp4", poster: "clips/v1_doctorskitchen_a.jpg" },
    b: { file: "clips/v1_doctorskitchen_b.mp4", poster: "clips/v1_doctorskitchen_b.jpg" },
    bLabel: "B · credentials first",
  },
];

export const STATICS = [
  {
    day: 3,
    brand: "tuck.",
    img: "img/d3.jpg",
    idea: "Turn the mirror selfie into a short video that answers three “Does tuck. work at…?” questions from the comments, one shop per beat.",
  },
  {
    day: 5,
    brand: "Ride with GPS",
    img: "img/d5.jpg",
    idea: "Split screen: the route Google Maps picks next to the one Ride with GPS picks, filmed from the handlebars. The headline becomes the last frame.",
  },
  {
    day: 7,
    brand: "Weather on the Way",
    img: "img/d7.jpg",
    idea: "Open on the moment of doubt, wipers on and a long drive ahead, then the radar on the car screen makes the call.",
  },
];

export const WORKFLOW = [
  ["Start from the test", "Every edit begins with the one thing we’re trying to learn, like your advent notes do. The brief is the hypothesis."],
  ["Cut A and B together", "Same footage, one change. If the opening is the test, everything after the first five seconds stays identical."],
  ["Name and ship", "Clear file names, sizes for every placement, and a note on what changed, so the strategist and buyer read results fast."],
  ["Read, then recut", "Winners get new hooks, losers get one more try with a different opening. AI tools fill the shots we don’t have."],
];

export const ME = {
  email: "chindhru@gmail.com",
  portfolio: "https://yatrimedia.com",
  linkedin: "https://www.linkedin.com/in/dhruvpaleja",
};
