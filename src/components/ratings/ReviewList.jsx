import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getReviewGuest, getReviews, deleteReviewGuest } from "../../store/hotelSlice.js";
import ReviewItem from './ReviewItem.jsx';
import ReviewInput from './ReviewInput.jsx';

export default function ReviewList() {
    const dispatch = useDispatch();
    const { reviews, hotelCurrent, reviewGuest } = useSelector(state => state.hotels);
    const {token, firstName, lastName} = useSelector((state) => state.guests.guestCurrent);
    const hotelId = hotelCurrent?.id;
    const ratingId = hotelCurrent?.ratingId;

useEffect(() => {
    console.log("useEffect körs", { hotelId, ratingId, token });

    if (hotelId) {
        dispatch(getReviews(hotelId));
    }

    if (token && ratingId) {
        dispatch(getReviewGuest(ratingId));
    }
}, [dispatch, hotelId, ratingId, token]);

    const deleteReview = (id) => {
        dispatch(deleteReviewGuest(id))
    }

    return (
        <>
            {reviewGuest ? <div className="review-list__guest-review"><h3>Your Comment</h3><ReviewItem review={{...reviewGuest, firstName, lastName}} onDeleteReview={deleteReview} /></div> : <ReviewInput />}
            <ul className="review-list">
                {reviews.map((review) => (
                    <li className="review-list__item" key={review?.id}>
                        <ReviewItem review={review} />
                    </li>
                ))}
            </ul>
        </>
    )
}
