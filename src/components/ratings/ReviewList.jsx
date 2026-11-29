import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {getReviews} from "../../store/hotelSlice.js";

export default function ReviewList() {
    const dispatch = useDispatch();
    const {reviews, hotels, hotelCurrent} = useSelector(state => state.hotels);
    useEffect(() => {
            if (hotelCurrent.id) {
                dispatch(getReviews(hotelCurrent.id))
            }
        }, [hotelCurrent.id]
    )
    return (<ul>
        {reviews.map((review) => (
            <li key={review?.id}>
                <div className="review">
                    <p>{review?.text}</p>
                    <p>{review?.score}</p>
                </div>
            </li>
        ))}
    </ul>)
}
