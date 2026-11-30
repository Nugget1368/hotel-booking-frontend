import { Link } from "react-router";
import Reservation from "../components/reservations/Reservation"
import Card from "../components/Card"
import { useEffect, useState } from "react"
import HotelArticle from "../components/HotelArticle"
import HotelList from "../components/HotelList"
import { useSelector, useDispatch } from "react-redux";
import { fetchHotels } from "../store/hotelSlice.js";
import { fetchUserReservations } from "../store/reservationSlice.js";
import CarouselList from "../components/CarouselList.jsx";

const HotelsPage = () => {
    const { hotels, hotelCurrent, status, error } = useSelector((state) => state.hotels);
    const { reservations } = useSelector((state) => state.reservations);
    const [visibleHotelCount, setVisibleHotelCount] = useState(8);
    const topRatedHotels = [...hotels].sort(
        (a, b) => Number(b.score ?? 0) - Number(a.score ?? 0)
    );
    const recommendedHotels = [...hotels].slice(-7);
    const visibleHotels = hotels.slice(0, visibleHotelCount);
    const token = useSelector((state) => state.guests.guestCurrent.token);
    let dispatch = useDispatch();

    useEffect(() => {
        if (token) {
            dispatch(fetchUserReservations());
        }
        if (hotels.length <= 0) {
            dispatch(fetchHotels());
        }
    }, [dispatch, hotels.length, token])

    return (
        <>
            {token && reservations && reservations.length > 0 &&
                <section className="my-reservations">
                    <header>
                        <h3>My Reservations</h3>
                    </header>
                    <CarouselList
                        list={reservations.map((reservation, index) => (
                            <Card
                                as="article"
                                key={reservation.reservationId || index}
                            >
                                <div className="column">
                                    <Reservation reservation={reservation} />
                                </div>
                            </Card>
                        ))}
                    />
                </section>
            }
            <section>
                <header>
                    <h3>Top Rated</h3>
                </header>
                <CarouselList
                    list={topRatedHotels.map((hotel, index) => (
                        <HotelArticle
                            key={`hotel-${hotel.hotelId || index}`}
                            hotel={hotel}
                        >
                            <Link className="btn btn--primary" to={`/booking?hotelId=${hotel.id}`}>Book
                                This</Link>
                        </HotelArticle>
                    ))}
                />
            </section>
            <section>
                <header>
                    <h3>Our Recomendations</h3>
                </header>
                <CarouselList
                    list={recommendedHotels.map((hotel, index) => (
                        <HotelArticle
                            key={`hotel-${hotel.hotelId || index}`}
                            hotel={hotel}
                        >
                            <Link className="btn btn--primary" to={`/booking?hotelId=${hotel.id}`}>Book
                                This</Link>
                        </HotelArticle>
                    ))}
                />
            </section>
            <section>

                <HotelList>
                    {status === "pending" ? <div><p>Loading...</p></div> :
                        status === "error" ? <div>An error has occurred</div> :
                            visibleHotels.map((hotel, index) => (
                                <HotelArticle
                                    key={`hotel-${hotel.hotelId || index}`}
                                    hotel={hotel}
                                >
                                    <Link className="btn btn--primary" to={`/booking?hotelId=${hotel.id}`}>Book
                                        This</Link>
                                </HotelArticle>
                            ))
                    }
                </HotelList>
                {visibleHotelCount < hotels.length && (
                    <div className="hotel-list__show-more">
                        <button
                            type="button"
                            className="btn btn--primary"
                            onClick={() => setVisibleHotelCount((count) => count + 8)}
                        >
                            Show more
                        </button>
                    </div>
                )}
            </section>
        </>
    )
}

export default HotelsPage