
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

<div className="hero-intro">
 <h1>Hi, I'm Crislyn.</h1>
</div>
  <div className="hero-content">

      <p>Software Developer</p>

      <h2>Building things through code and creativity.</h2>

      <p>
       A computer science student interested
        in technology and software development. p1 of hero statement
      </p>

      <a href="#projects">Explore my work possibly add a scroll down when they click this option→</a>
    


    <div className="contact-info">
     <div>
      <span>Email</span>
      <p>wrencrislyn@gmail.com</p>
     </div>

     <div>
      <span>Phone</span>
      <p>(214) 984-1219</p>
     </div>

     <div>
      <span>LinkedIn</span>
      <p> *****8</p>
     </div>
        
        
        
    </div>
  </div>
</section>
  );
}

export default Hero;