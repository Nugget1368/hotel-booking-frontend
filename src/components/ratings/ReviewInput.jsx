import { useState } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import api from "../../application/api.js";
import { selectIsLoggedIn } from "../../store/guestSlice.js";
import { getReviews } from "../../store/hotelSlice.js";

export default function ReviewInput() {
    const dispatch = useDispatch();
    const guestCurrent = useSelector((state) => state.guests.guestCurrent);
    const hotelCurrent = useSelector((state) => state.hotels.hotelCurrent);
    const loggedIn = useSelector(selectIsLoggedIn);
    const [score, setScore] = useState("5");
    const [text, setText] = useState("");
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState("");

    if (!loggedIn) {
        return (
            <p className="review-input__login">
                <Link to="/profile/login">Log in</Link> to write a review.
            </p>
        );
    }

    if (!hotelCurrent?.id) {
        return null;
    }

    const submitReview = async (event) => {
        event.preventDefault();
        const reviewText = text.trim();
        if (!reviewText) {
            setError("Please enter a review.");
            return;
        }

        setStatus("pending");
        setError("");

        try {
            const result = await api.createReviewAsync(guestCurrent.token, {
                ratingId: hotelCurrent.ratingId,
                score: Number(score),
                text: reviewText
            });

            if (!result?.success) {
                setError(result?.message || "Review could not be submitted.");
                setStatus("idle");
                return;
            }

            setText("");
            await dispatch(getReviews(hotelCurrent.id));
            setStatus("success");
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : "Review could not be submitted.");
            setStatus("idle");
        }
    };

    if (!hotelCurrent.ratingId || !guestCurrent.token) {
        return <p role="alert">A review cannot be submitted for this hotel right now.</p>;
    }

    return (
        <form className="review-input" onSubmit={submitReview}>
            <h3>Write a review</h3>
            <div className="form-fields">
                <div className="form-fields__field">
                    <label htmlFor="review-score">Rating</label>
                    <select
                        id="review-score"
                        value={score}
                        onChange={(event) => setScore(event.target.value)}
                    >
                        {[5, 4, 3, 2, 1].map((value) => (
                            <option key={value} value={value}>{value} / 5</option>
                        ))}
                    </select>
                </div>
                <div className="form-fields__field form-fields__field--full">
                    <label htmlFor="review-text">Your review</label>
                    <textarea
                        id="review-text"
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                        required
                        rows={4}
                    />
                </div>
                <div className="form-fields__actions form-actions">
                    <button className="btn btn--primary" type="submit" disabled={status === "pending"}>
                        {status === "pending" ? "Submitting..." : "Submit review"}
                    </button>
                </div>
            </div>
            {error && <p role="alert">{error}</p>}
            {status === "success" && <p role="status">Thank you for your review.</p>}
        </form>
    );
}
