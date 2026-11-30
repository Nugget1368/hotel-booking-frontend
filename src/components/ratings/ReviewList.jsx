import {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {getReviewGuest, getReviews} from "../../store/hotelSlice.js";
import ReviewItem from './ReviewItem.jsx';
import ReviewInput from './ReviewInput.jsx';

export default function ReviewList() {
    const dispatch = useDispatch();
    const {reviews, hotelCurrent, reviewGuest} = useSelector(state => state.hotels);
    useEffect(() => {
            if (hotelCurrent && hotelCurrent.id) {
                dispatch(getReviews(hotelCurrent.id))
                dispatch(getReviewGuest(hotelCurrent.ratingId))
            }
        }, [hotelCurrent]
    )

    return (
        <>
            {reviewGuest ? <div className="review-list__guest-review"><h3>Your Comment</h3><ReviewItem review={reviewGuest}/></div> : <ReviewInput/>}
            <ul className="review-list">
                {reviews.map((review) => (
                    <li className="review-list__item" key={review?.id}>
                        <ReviewItem review={review}/>
                    </li>
                ))}
            </ul>
        </>
    )
}
