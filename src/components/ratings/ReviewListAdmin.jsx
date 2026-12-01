import {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {getReviewGuest, getReviews, deleteReviewAdmin} from "../../store/hotelSlice.js";
import ReviewItem from './ReviewItem.jsx';
import ReviewInput from './ReviewInput.jsx';

export default function ReviewListAdmin() {
    const dispatch = useDispatch();
    const {reviews, hotelCurrent, reviewGuest} = useSelector(state => state.hotels);
    const {token, firstName, lastName} = useSelector((state) => state.guests.guestCurrent);
    const hotelId = hotelCurrent?.id;
    const ratingId = hotelCurrent?.ratingId;

    useEffect(() => {
        if (hotelId) {
            dispatch(getReviews(hotelId));
        }

        if (token && ratingId) {
            dispatch(getReviewGuest(ratingId));
        }
    }, [dispatch, hotelId, ratingId, token]);

    const deleteReview = (id) => {
        dispatch(deleteReviewAdmin(id))
    }

    return (
        <>
            <ul className="review-list">
                {reviews.map((review) => (
                    <li className="review-list__item" key={review?.id}>
                        <ReviewItem review={review} onDeleteReview={deleteReview}/>
                    </li>
                ))}
            </ul>
        </>
    )
}
