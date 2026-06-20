import Testimonials from "./Testimonials"
import Quiz from "./Quiz"
import photo1 from "../assets/photo1.png"
import photo2 from "../assets/photo2.png"
import photo3 from "../assets/photo3.png"
import photo4 from "../assets/photo4.png"
import photo5 from "../assets/photo5.png"
import photo6 from "../assets/photo6.png"
import photo7 from "../assets/photo7.png"

const Steps = [
    {
      heading: "Heyy there, I'm Anna!",
      text: "Here you can learn fun facts about me in case you are interested 🦄",
      //text: "Her smile is contagious! – A Friend of mine",
      image: photo1
    },
    {
      heading: "I'm 98,2% Finnish",
      text: "You might find yourself asking, what are the remaining 1,8% then? Well, according to a DNA test my mom wanted us to do, the remaining part is from Latin America.",
      image: photo2,
    },
    {
      heading: "I'm a Software Engineer",
      text: "I graduated from the University of Gothenburg in 2025 and have been working as a software engineer ever since. In addition to that I'm also the Scrum Master of my team at Kollmorgen.",
      image: photo3,
    },
    {
      heading: "But I'm also a photographer...",
      text: "... graphic designer, and web developer. Phew, yeah, I have a lot of skills. Photography is actually my passion and I started my own company in 2019.",
      image: photo4
    },
    {
      heading: "Do I have any free time?",
      text: "In the matter of fact I do! I spend time with my dog Maisa, ride horses 3–5 times a week, run, and do crafty stuff such as paint and knit.",
      image: photo5,
    },
    {
      heading: "My favourite colour is yellow",
      text: "That came out of no where huh? But it is true! I think it's because I'm such a happy person, always trying to see the optimistic side of things.",
      image: photo6,
    },
    {
      heading: "What people say about me:",
      image: null,
      component: <Testimonials />
    },
    {
      heading: "Two truths and a lie",
      image: null,
      component: <Quiz />
    },
    {
      heading: "Thank you for visiting!",
      text: "If you have any further questions or would like to chat, you can:",
      image: photo7,
      link: "https://www.linkedin.com/in/annaxmakinen/"
    },
  ]

  export default Steps