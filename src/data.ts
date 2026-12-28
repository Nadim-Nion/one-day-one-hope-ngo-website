import {
  BookOpen,
  GraduationCap,
  HandHeart,
  PawPrint,
  Waves,
} from "lucide-react";
import beach from "./assets/beach.webp";
import dog from "./assets/dog.webp";
import hero from "./assets/hope.webp";
import lesson from "./assets/lesson.webp";
import meal from "./assets/meal.webp";
import school from "./assets/school.webp";
export const founder =
  "https://sanjid-sabab-mahi-portfolio-f91065.netlify.app/";
export const links = [
  "Home",
  "Programs",
  "About",
  "Recognition",
  "News",
  "Gallery",
  "Contact",
];
export const slides = [
  {
    src: hero,
    alt: "A smiling student carrying her books",
    lines: ["One Day.", "One Hope."],
    // copy: "From street classrooms to the shores of Cox’s Bazar, we bring volunteers together to support children, families and animals.",
    copy: "We bring people together to support education, share meals, care for animals and protect the environment across Bangladesh.",
  },
  {
    src: meal,
    alt: "Neighbors sharing a meal",
    lines: ["One Meal.", "One Table."],
    copy: "Community meals give people a place to sit together. Volunteers make that possible, from preparing food to serving the last plate.",
  },
  {
    src: school,
    alt: "A school mentoring session",
    lines: ["One Act.", "One Start."],
    copy: "Volunteering can begin with a single afternoon. We help students discover ways to contribute close to home.",
  },
];
export const programs = [
  {
    icon: HandHeart,
    image: meal,
    title: "Charity Drives",
    intro: "Charity & food support",
    body: "A community meal starts with listening. Volunteers can ask local families what they need, plan portions, prepare food and serve guests with dignity.",
    action: "Help organize a food collection or join a serving team.",
    award: "Charity Organizer Certificate",
  },
  {
    icon: BookOpen,
    image: lesson,
    title: "Child Education",
    intro: "Street children",
    body: "Children who live or work on the streets can miss out on regular lessons. Our volunteers use short reading, writing and counting activities that children can join even if they missed the last session.",
    action:
      "Help a child read a story or organize notebooks and pencils for a supervised session.",
    award: "",
  },
  {
    icon: Waves,
    image: beach,
    title: "Beach Cleanup",
    intro: "Cox’s Bazar, Bangladesh",
    body: "Our Cox’s Bazar restoration program brings volunteers to the shoreline to care for shared coastal spaces. Teams can map litter hotspots and coordinate waste collection with local partners.",
    action: "Help plan a cleanup route and arrange a collection point.",
    award: "Cox’s Bazar Restoration Program — Lead Organizer Certificate",
  },
  {
    icon: GraduationCap,
    image: school,
    title: "School Mentors",
    intro: "Why volunteer?",
    body: "“Why Should We Volunteer?” invites high school students to talk about problems they notice on the way to school and choose one small project they can tackle together.",
    action:
      "Bring a project idea to a teacher or help facilitate a school discussion.",
    award:
      "“Why Should We Volunteer?” — High School Activity Certificate from Union Parishad",
  },
  {
    icon: PawPrint,
    image: dog,
    title: "Dog Vaccination",
    intro: "Street animal care",
    body: "The day-long vaccination program connects local residents and animal health professionals. Volunteers support outreach and logistics while veterinary professionals handle vaccination.",
    action: "Help share session information and welcome residents on the day.",
    award: "Stray Dog Vaccination Day — Organizer Award",
  },
];
export const photos = programs
  .map((p) => [p.image, p.title])
  .concat([[hero, "A student with her books"]]);
export const news = [
  [
    "Cox’s Bazar",
    "Why the cleanup continues after the last bag is filled",
    "A beach cleanup also needs a plan for the waste. Recording where litter collects helps volunteers decide where to return and what to discuss with local waste collectors.",
    2,
  ],
  [
    "Education",
    "How one story can open a lesson",
    "A book gives a volunteer and a child a place to begin. They can describe a picture, read a line together and write a new ending. Each activity stands on its own for children who cannot attend every week.",
    1,
  ],
  [
    "Mentorship",
    "Why should we volunteer?",
    "The question behind our school sessions is personal. Students can start by naming something they would change near their school. A mentor helps them turn that idea into a first step with classmates and a teacher.",
    3,
  ],
] as const;
export const meals = [
  "Rice, lentils & vegetables",
  "Egg khichuri",
  "Chicken biryani",
];
