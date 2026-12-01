export default function HotelRating({ score: rawScore }) {
    const numericScore = rawScore === null || rawScore === undefined || rawScore === ""
        ? null
        : Number(rawScore);
    const score = Number.isFinite(numericScore)
        ? Math.min(5, Math.max(0, numericScore))
        : null;

    if (score === null) {
        return null;
    }

    return (
        <div className="hotel-rating" role="img" aria-label={`Rated ${score.toFixed(1)} out of 5`}>
            <span className="hotel-rating__stars" aria-hidden="true">
                <span className="hotel-rating__stars-track">★★★★★</span>
                <span
                    className="hotel-rating__stars-fill"
                    style={{ width: `${score / 5 * 100}%` }}
                >
                    ★★★★★
                </span>
            </span>
            <span className="hotel-rating__score">{score.toFixed(1)}<span>/5</span></span>
        </div>
    );
}
