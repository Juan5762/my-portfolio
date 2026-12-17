function Card() {
    const title = "My Portfolio";
    const description = "Welcome to my React website!";

    return (
        <div className="card">
            <h2>{title}</h2>
            <p style={{ fontSize: "16px" }}>
                {description}
            </p>
        </div>
    );
}

export default Card;