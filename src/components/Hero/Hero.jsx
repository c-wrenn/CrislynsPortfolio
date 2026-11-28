
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

<div className="hero-intro">
 <h1>Hi, I'm Crislyn.</h1>
</div>
  <div className="hero-content">

      <p>SOFTWARE DEVELOPER</p>

      <h2>Building things through code and creativity.</h2>

      <p>
        I am a computer science student with a certificate from Southern
        Methodist University, building full React projects from the ground up.
        I enjoy turning ideas into clean, usable web apps. I am pursuing my B.S
        in Computer Science at the University of Texas at Dallas.
      </p>

      <a href="#projects">Explore my work →</a>
    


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
      <p> @crislynwren</p>
     </div>
        
        
        
    </div>
  </div>
</section>
  );
}

export default Hero;