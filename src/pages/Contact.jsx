import { useNavigate } from "react-router-dom"

function Contact(){

  const navigate = useNavigate()

  return(
    <div className="contact-container">

      <h1 className="outline-title">Contact me</h1>

      <div className="contact-icons">

        <a href="https://www.linkedin.com/in/roguel-aligato-914bb0314/" target="_blank">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
            className="contact-logo"
            alt="LinkedIn"
          />
        </a>

        <a href="https://www.facebook.com/roguel.aligato.9" target="_blank">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
            className="contact-logo"
            alt="Facebook"
          />
        </a>

        <a href="mailto:roguelaligato@gmail.com">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/732/732200.png"
            className="contact-logo"
            alt="Email"
          />
        </a>

        <div className="phone-wrapper">

  <img 
    src="https://cdn-icons-png.flaticon.com/512/597/597177.png"
    className="contact-logo"
    alt="Phone"
  />

  <span className="phone-tooltip">09637354537</span>

</div>
      </div>

      <button className="btn back-btn" onClick={()=>navigate(-1)}>
        Back
      </button>

    </div>
  )
}

export default Contact