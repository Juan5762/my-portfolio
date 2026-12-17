function InterestCard() {
    const hobby = "Soccer";
    const description = "I enjoy playing soccer with my team.";
    const rating = "10/10";

    return (
        <div className="card">
            <h1>⚽</h1>
            <h2>{hobby}</h2>
            <p>{description}</p>
            <p>Rating: {rating}</p>
        </div>
    );
}

export default InterestCard;