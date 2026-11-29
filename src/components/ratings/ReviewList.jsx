import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getReviews } from "../../store/hotelSlice.js";
import ReviewItem from './ReviewItem.jsx';
import ReviewInput from './ReviewInput.jsx';

export default function ReviewList() {
    const dispatch = useDispatch();
    const { reviews, hotelCurrent } = useSelector(state => state.hotels);
    useEffect(() => {
        if (hotelCurrent.id) {
            dispatch(getReviews(hotelCurrent.id))
        }
    }, [hotelCurrent.id]
    )
    return (
        <>
            <ReviewInput />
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
