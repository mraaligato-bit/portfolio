import { useNavigate } from "react-router-dom"

function Works(){

  const navigate = useNavigate()

  const projects = [
    {
      name: "Web Production Final",
      link: "https://github.com/mraaligato-bit/web-production-final"
    },
    {
      name: "Enrollment UI Design",
      link: "https://github.com/mraaligato-bit/enrollment-ui-design"
    },
    {
      name: "Git Frontend Project",
      link: "https://github.com/mraaligato-bit/git-frontend-project"
    },
    {
      name: "Project Gatekeeper",
      link: "https://github.com/mraaligato-bit/project-gatekeeper"
    },
    {
      name: "Frontend Lab",
      link: "https://github.com/mraaligato-bit/frontend-lab"
    }
  ]

  return(
    <div className="info-page">

      <h1>My Works</h1>

      <div className="cards-container">

        {projects.map((project,index)=>(
          <div className="card" key={index}>

            <h2>{project.name}</h2>

            <a href={project.link} target="_blank">
              <button className="btn">View on GitHub</button>
            </a>

          </div>
        ))}

      </div>

      <button className="btn back-btn" onClick={()=>navigate(-1)}>
        Back
      </button>

    </div>
  )
}

export default Works