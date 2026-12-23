import './home.css';
import Card from './../components/Card/index';

function Home() {
    return (
        <section className="container home">
            <h1 className="home-title">Catálogo de Filmes</h1>
            <p className="home-subtitle">Filmes Disponíveis</p>
            <Card />
        </section>
    )
}
export default Home;
