import "./Experience.css";
import { motion } from "framer-motion";

const experience = [

{
    year:"2025",

    title:"Full Stack Web Development Intern",

    company:"EDUTANTR",

    description:
    "Developed responsive web applications, integrated REST APIs, improved UI performance, and collaborated on full-stack development projects.",

    tech:[
        "React",
        "Node.js",
        "JavaScript",
        "MongoDB"
    ]
},

{
    year:"2026",

    title:"Final Year Project",

    company:"Alpha College of Engineering",

    description:
    "Developed an Intelligent SDN-Based DDoS Attack Prediction and Dynamic Network Reconfiguration System using Machine Learning and Software Defined Networking.",

    tech:[
        "Python",
        "Flask",
        "XGBoost",
        "Mininet",
        "OpenFlow"
    ]
},

{
    year:"Present",

    title:"Software Engineer",

    company:"Open To Work",

    description:
    "Actively seeking opportunities as a Software Engineer while continuously improving skills in Full Stack Development and Cybersecurity.",

    tech:[
        "React",
        "Python",
        "Django",
        "Cybersecurity"
    ]
}

];

export default function Experience(){

return(

<section className="experience" id="experience">

<div className="experience-title">

<p>EXPERIENCE</p>

<h2>Professional Journey</h2>

</div>

<div className="timeline">

{

experience.map((item,index)=>(

<motion.div

className="timeline-item"

key={index}

initial={{opacity:0,y:80}}

whileInView={{opacity:1,y:0}}

transition={{duration:.7}}

viewport={{once:true}}

>

<div className="circle"></div>

<div className="timeline-card">

<span className="year">{item.year}</span>

<h3>{item.title}</h3>

<h4>{item.company}</h4>

<p>{item.description}</p>

<div className="tech">

{

item.tech.map((skill,i)=>(

<span key={i}>{skill}</span>

))

}

</div>

</div>

</motion.div>

))

}

</div>

</section>

);

}