import "./Contact.css";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";


import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";


import { motion } from "framer-motion";

export default function Contact() {

  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendEmail = (e) => {

    e.preventDefault();

    setLoading(true);

    emailjs.sendForm(

      "service_5s3p857",

      "template_r97bikb",

      form.current,

      "EnoahXAxxC2Wh6V8l"

    )

    .then(() => {

    setLoading(false);

    setSuccess(true);

    form.current.reset();

    setTimeout(() => {

        setSuccess(false);

    },3000);

})

    .catch((error) => {

      console.log(error);

      alert("❌ Failed to Send Message");

      setLoading(false);

    });

  };

  return (

<section className="contact" id="contact">

<div className="contact-wrapper">

{/* LEFT */}

<motion.div
className="contact-info"
initial={{opacity:0,x:-60}}
whileInView={{opacity:1,x:0}}
transition={{duration:.8}}
viewport={{once:true}}
>

<h1>

Let's Build

<br/>

Something Great

<br/>

Together.

</h1>

<p>

I'm currently looking for Software Engineer
and Full Stack Developer opportunities.

If you have an exciting project,
let's connect.

</p>

<div className="info-box">

<div className="icon">
<FaEnvelope/>
</div>

<div className="info-content">

<h3>Email</h3>

<p>nanthagopal760@gmail.com</p>

</div>

</div>

<div className="info-box">

<div className="icon">
<FaPhoneAlt/>
</div>

<div className="info-content">

<h3>Phone</h3>

<p>+91 7397112643</p>

</div>

</div>

<div className="info-box">

<div className="icon">
<FaMapMarkerAlt/>
</div>

<div className="info-content">

<h3>Location</h3>

<p>Chennai, Tamil Nadu</p>

</div>

</div>

<div className="social-links">

  <a
    href="https://github.com/nandha760"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/nanthagopal-g"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
  >
    <FaLinkedin />
  </a>

  <a
    href="https://www.instagram.com/nzndha/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <FaInstagram />
  </a>

  <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=nanthagopal760@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Email"
>
  <FaEnvelope />
</a>

 <a
  href="https://wa.me/917397112643?text=Hi%20Nanthagopal,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity."
  target="_blank"
  rel="noopener noreferrer"
  aria-label="WhatsApp"
  >
  <FaWhatsapp />
  </a>

</div>

</motion.div>

{/* RIGHT */}

<motion.form

ref={form}

onSubmit={sendEmail}

className="contact-form"

initial={{opacity:0,x:60}}

whileInView={{opacity:1,x:0}}

transition={{duration:.8}}

viewport={{once:true}}

>

<input

type="text"

name="from_name"

placeholder="Your Name"

required

/>

<input

type="email"

name="from_email"

placeholder="Your Email"

required

/>

<input

type="text"

name="subject"

placeholder="Subject"

required

/>

<textarea

rows="8"

name="message"

placeholder="Your Message"

required

/>

<button
    type="submit"
    className={`send-btn ${loading ? "loading" : ""} ${success ? "success" : ""}`}
    disabled={loading}
>

{
loading ? (

<>
<span className="spinner"></span>
Sending...
</>

)

:

success ? (

<>
✓ Message Sent
</>

)

:

(

<>
Send Message →
</>

)

}

</button>
{
success && (

<motion.div

className="success-message"

initial={{opacity:0,y:20}}

animate={{opacity:1,y:0}}

exit={{opacity:0}}

transition={{duration:.4}}

>

<div className="success-icon">

✓

</div>

<h3>Thank You!</h3>

<p>

Your message has been sent successfully.

I'll get back to you as soon as possible.

</p>

</motion.div>

)
}
</motion.form>

</div>

</section>

  );
}