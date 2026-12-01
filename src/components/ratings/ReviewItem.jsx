import HotelRating from "../HotelRating";

export default function ReviewItem({ review, onDeleteReview }) {
    const deleteReview = () => onDeleteReview?.(review.id);

    return (
        <div className="review-item">
            <header className="review-item__header">
                <h4 className="review-item__name">{review?.firstName} {review?.lastName}</h4>
                {onDeleteReview && <button className="btn btn--danger" onClick={deleteReview}>X Delete</button>}
            </header>
            <section className="review-item__main">
                <HotelRating score={review.score} />
                <p className="review-item__text">{review?.text}</p>
            </section>
        </div>
    );
}