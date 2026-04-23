import { useNavigate } from "react-router-dom"

function About(){

  const navigate = useNavigate()

  return(
    <div className="about-container">

      <h1>About Me</h1>

      <div className="about-card">

        <p>
          Hello! My name is <strong>Roguel Angelo Aligato</strong>. 
          I am currently a <strong>Computer Engineering student</strong> with a strong interest in 
          technology and software development.
        </p>

        <p>
          I have experience in <strong>User Interface (UI) Design</strong>, where I focus on 
          creating clean, modern, and user-friendly layouts for web applications.
        </p>

        <p>
          I enjoy learning new technologies and continuously improving my skills in 
          frontend development, web design, and building functional digital systems.
        </p>

        <p>
          My goal is to develop professional software solutions while improving 
          my knowledge in programming, design, and system development.
        </p>

      </div>

      <button className="btn back-btn" onClick={()=>navigate(-1)}>
        Back
      </button>

    </div>
  )
}

export default About