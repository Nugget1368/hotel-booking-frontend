import { useId, useState } from "react"
import HotelList from "./HotelList"

const SortableHotelList = ({ hotels = [], status, renderHotel }) => {
    const [visibleHotelCount, setVisibleHotelCount] = useState(8)
    const [hotelSort, setHotelSort] = useState("name-asc")
    const sortSelectId = useId()

    const sortedHotels = [...hotels].sort((a, b) => {
        const nameComparison = String(a.name ?? "").localeCompare(
            String(b.name ?? ""),
            undefined,
            { sensitivity: "base" }
        )

        if (hotelSort === "name-asc") return nameComparison
        if (hotelSort === "name-desc") return -nameComparison

        const scoreA = a.score == null || a.score === "" ? null : Number(a.score)
        const scoreB = b.score == null || b.score === "" ? null : Number(b.score)
        const validScoreA = Number.isFinite(scoreA)
        const validScoreB = Number.isFinite(scoreB)

        if (!validScoreA && !validScoreB) return nameComparison
        if (!validScoreA) return 1
        if (!validScoreB) return -1

        const scoreComparison = hotelSort === "score-high"
            ? scoreB - scoreA
            : scoreA - scoreB

        return scoreComparison || nameComparison
    })

    return (
        <>
            <div className="hotel-list__sort">
                <label htmlFor={sortSelectId}>Sort hotels</label>
                <select
                    id={sortSelectId}
                    value={hotelSort}
                    onChange={(event) => {
                        setHotelSort(event.target.value)
                        setVisibleHotelCount(8)
                    }}
                >
                    <option value="name-asc">A-Z</option>
                    <option value="name-desc">Z-A</option>
                    <option value="score-high">Top-rated</option>
                    <option value="score-low">Lowest-rated</option>
                </select>
            </div>
            <HotelList>
                {status === "pending" ? <div><p>Loading...</p></div> :
                    status === "error" ? <div>An error has occurred</div> :
                        sortedHotels.slice(0, visibleHotelCount).map(renderHotel)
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
        </>
    )
}

export default SortableHotelList
