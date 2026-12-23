import "./about.css";

const destaques = [
    { valor: "190", rotulo: "países" },
    { valor: "+30", rotulo: "idiomas" },
    { valor: "1", rotulo: "assinatura" },
];

export default function About() {
    return (
        <section className="container about">
            <div className="about-content">
                <h1 className="about-title">Sobre a Netflix</h1>
                <p className="about-lead">
                    A missão da Netflix é entreter o mundo, e é por isso que levamos até você as melhores séries, documentários, filmes e jogos para celulares e dispositivos móveis.
                </p>
                <p className="about-text">
                    Nossos assinantes controlam o que querem ver e quando, com uma única assinatura. Nosso serviço de streaming está disponível em mais de 30 idiomas e 190 países.
                </p>
                <p className="about-text">
                    Somos os maiores fãs de entretenimento do mundo e estamos sempre buscando novas maneiras de ajudar você a descobrir sua próxima história favorita.
                </p>
                <ul className="about-stats">
                    {destaques.map(({ valor, rotulo }) => (
                        <li key={rotulo}>
                            <strong>{valor}</strong>
                            <span>{rotulo}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <img
                className="about-image"
                src={import.meta.env.BASE_URL + 'assets/images/preview.png'}
                alt="Logo Netflix"
                width={1200}
                height={900}
            />
        </section>
    )
}
