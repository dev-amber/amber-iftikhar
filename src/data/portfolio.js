import aboutProfileImage from "../Assets/profile.jpeg";
import mulMartImage from "../Assets/MulMart.png";
import prescriptoImage from "../Assets/Prescripto.png";
import mentolyticsImage from "../Assets/mento.png";
import { MULMART_URL, PRESCRIPTO_URL } from "../contants/links";

export const portfolio = {
  name: "Amber Iftikhar",
  profileImage: aboutProfileImage,
 role: "Full Stack Developer | Open to Internships",
  email: "ambernaz1000@gmail.com",
  intro: "I build responsive web apps with React, Node.js, and MongoDB. I am a fresher looking for an internship where I can learn from experienced engineers, work on real projects, and grow my skills.",
  currentFocus: "Building responsive MERN applications and improving full-stack skills.",
  
  socialLinks: [
    {
      name: "GitHub",
      handle: "dev-amber",
      href: "https://github.com/dev-amber/",
      icon: "github",
    },
    {
      name: "LinkedIn",
      handle: "amber-iftikhar",
      href: "https://www.linkedin.com/in/amber-iftikhar/",
      icon: "linkedin",
    },
    
  ],
  about: {
    image: aboutProfileImage,
    imageAlt: "Portrait of Amber Iftikhar",
    focusArea: "Web + Mobile Development",
    story:
      "I am a software developer interested in creating clean, responsive, and practical digital experiences. I enjoy working across frontend and full-stack development and continuously improving my understanding of modern web technologies.",
    storyPrompt: "During my nearly two years of fellowship experience, I worked on different projects using the MERN stack, which helped me gain practical experience in full-stack development. Throughout this journey, I improved my problem-solving abilities, strengthened my technical skills, and learned how to approach development challenges more effectively. It also gave me the opportunity to apply my knowledge to real-world projects and continue growing as a developer.",
  },
  
education: [
  {
    id: "bachelors",
    title: "Bachelor of Science in Computer Science",
    institution: "University of Education, Township Campus, Lahore",
    description:
      "Completed a Bachelor's degree with a foundation in software engineering, problem solving, application development, databases, and computer science fundamentals.",
    date: "2026",
  },
  {
    id: "college",
    title: "Intermediate",
    institution: "Govt. Post Graduate College for Women, Samanabad",
    description: "Completed intermediate education.",
    date: "2020 – 2022",
  },
],

  skills: [
    {
      title: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "React", "React Native", "Tailwind"],
    },
    {
      title: "Backend",
      items: ["Node.js", "Express", "REST APIs", "JWT"],
    },
    {
      title: "Database & Storage",
      items: ["MongoDB", "Firebase", "Cloudinary"],
    },
    {
      title: "Tools",
      items: ["Git", "GitHub", "VS Code", "Postman"],
    },
    {
       title: "Libraries & State Management",
      items: ["Redux", "Redux Thunk", "Socket.io"],
    },
  ],
  projects: [
    {
      id: "mulmart",
      slug: "mulmart",
      title: "MulMart",
      description:
        "A full-stack multi-vendor e-commerce platform with authentication, product management, shopping cart, wishlist, dashboards, and online payment integration.",
      tech: [
        "HTML",
        "JavaScript",
        "CSS",
        "React",
        "Redux",
        "Express",
        "MongoDB",
        "Node.js",
        "Vercel",
      ],
      image: mulMartImage,
      imageAlt: "MulMart multi-vendor marketplace preview",
      liveUrl: MULMART_URL,
    },
    {
      id: "prescripto",
      slug: "prescripto",
      title: "Prescripto",
      description:
        "A MERN-based doctor appointment system with separate user, doctor, and admin functionality, including appointment management and secure authentication.",
      tech: [
        "HTML",
        "CSS",
        "React",
        "Express",
        "MongoDB",
        "Node.js",
        "Vercel",
        "JavaScript",
      ],
      image: prescriptoImage,
      imageAlt: "Prescripto doctor appointment platform preview",
      liveUrl: PRESCRIPTO_URL,
    },
    {
      id: "mentolytics",
      slug: "memtolytics",
      title: "Mentolytics",
      description:
        "A student mentoring platform with mood tracking, mentor insights, real-time messaging, task management, analytics, and Gemini-powered insights.",
      tech: [
        "React Native",
        "Expo",
        "Socket.io",
        "MongoDB",
        "Express",
        "Node.js",
        "Gemini",
      ],
      image: mentolyticsImage,
      imageAlt: "Mentolytics student mentoring platform preview",
      liveUrl:
        "https://drive.google.com/file/d/1jVwj48jMQAWXzGkU5zR241xnayqdbHe4/view?usp=drive_link",
    },
  ],
}