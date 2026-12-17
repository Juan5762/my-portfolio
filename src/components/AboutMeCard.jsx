function AboutMeCard() {
    const name = "Juan Guardado";
    const bio = "I am a student at Oakland Tech.";
    const fact = "I want to become an electrical engineer.";

    return (
        <div className="card">
            <h1>👨‍💻</h1>
            <h2>{name}</h2>
            <p>{bio}</p>
            <p>{fact}</p>
        </div>
    );
}

export default AboutMeCard;