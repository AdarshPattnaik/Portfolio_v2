import { skillsData } from "./skillsData";
import { experienceData } from "./experienceData";

const totalTechnologiesCount = skillsData.categories.reduce(
  (total, category) => total + category.skills.length,
  0
);

// Calculate total years of experience dynamically
const currentYear = new Date().getFullYear();
let earliestYear = currentYear;
experienceData.timeline.forEach(item => {
  const match = item.period.match(/\d{4}/);
  if (match) {
    const year = parseInt(match[0], 10);
    if (year < earliestYear) earliestYear = year;
  }
});
const totalExperienceYears = Math.max(1, currentYear - earliestYear);

export const aboutData = {
  title: "About Me",
  subtitle: "Turning complex problems into elegant solutions",
  description: [
    "I'm a Business Operations Associate and Full Stack Developer with a strong passion for bridging technical engineering and operational strategy. With hands-on expertise spanning both the business and tech domains, I bring ideas to life through scalable code, efficient workflows, and thoughtful architecture.",
    "Whether I'm optimizing business processes, coordinating cross-functional initiatives, or building modern web applications, I focus on driving measurable growth and solving complex challenges. When I'm not developing or strategizing, you'll find me exploring emerging technologies and refining systems that push boundaries.",
    "I believe in creating solutions that not only perform seamlessly but deliver real business impact — where every line of code, operational decision, and interface design serves a clear purpose.",
  ],
  stats: [
    { label: "Years Experience", value: 2 },
    { label: "Projects Completed", value: 30 },
    { label: "Technologies", value: totalTechnologiesCount },
    { label: "Cups of Coffee", value: 2500 },
  ],
};
