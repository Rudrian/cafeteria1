import "./Hero.css"
export default function Hero(){
  return (
    <section className="hero-section">
        <div className="hero-text">
            <h1 className="hero-title">BEM VINDO AO</h1>
            <h2 className="hero-subtitle">Jgt's Coffes</h2>
            <h2 className="hero-phrase">Nada como um café caseiro para adoçar a vida!</h2>
            <p className="hero-description">"Nosso café é preparado com grãos selecionados, 
              aroma marcante e aquele sabor único que desperta os sentidos e conquista em cada gole!"</p>
        </div>
        <div className="hero-image">
            <img src="cafezinho-removebg-preview.png" alt="Café"/>
        </div>
    </section>
  )
}