const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const TEMPLATES = [
  {
    match: /(api|backend|server|database|auth|login)/i,
    steps: (t) => [
      `Define requirements and data model for "${t}"`,
      "Create the database schema",
      "Implement the core logic and endpoints",
      "Add input validation and error handling",
      "Test with sample requests and fix issues",
    ],
  },
  {
    match: /(design|ui|ux|page|website|frontend|screen|layout)/i,
    steps: (t) => [
      `Collect references and requirements for "${t}"`,
      "Sketch a rough layout or wireframe",
      "Build reusable components",
      "Make it responsive for mobile and desktop",
      "Review with a friend and polish details",
    ],
  },
  {
    match: /(write|report|essay|document|readme|blog|article)/i,
    steps: (t) => [
      `Decide the goal and audience of "${t}"`,
      "Prepare an outline with main sections",
      "Write the first draft",
      "Review, edit and fix mistakes",
      "Finalise and share",
    ],
  },
  {
    match: /(study|learn|exam|revise|course|practice)/i,
    steps: (t) => [
      `List the topics needed for "${t}"`,
      "Split topics across the available days",
      "Study each topic with short notes",
      "Practice with questions or examples",
      "Revise weak areas before the deadline",
    ],
  },
  {
    match: /(deploy|launch|release|publish)/i,
    steps: (t) => [
      `Prepare a checklist for "${t}"`,
      "Set up environment variables and configuration",
      "Deploy to the hosting platform",
      "Test the live version end to end",
      "Share the link and monitor for errors",
    ],
  },
];

const DEFAULT_STEPS = (t) => [
  `Clarify what "${t}" should achieve`,
  "Break the work into small parts",
  "Complete the most important part first",
  "Review the result and fix issues",
  "Mark the task as done",
];

exports.generateBreakdown = async ({ title, description }) => {
  await delay(900); // AI soch rahi hai, ye feel dene ke liye
  const text = `${title} ${description || ""}`;
  const template = TEMPLATES.find((tpl) => tpl.match.test(text));
  const steps = (template ? template.steps : DEFAULT_STEPS)(title);
  return { steps, provider: "mock" };
};

exports.generateDescription = async ({ title, category, priority }) => {
  await delay(700);
  const urgency =
    priority === "high" ? "This is a high priority task, so start early." :
    priority === "low" ? "This is a low priority task and can be done when time allows." :
    "Plan it so it fits comfortably into your week.";
  const area = category && category !== "General" ? ` in the ${category} area` : "";
  const description =
    `Complete "${title}"${area}. Define what a finished result looks like, ` +
    `work through it in small steps and review the outcome before closing it. ${urgency}`;
  return { description, provider: "mock" };
};