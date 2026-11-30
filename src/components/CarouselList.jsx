import { useEffect, useRef, useState } from "react"

const CarouselList = ({ list = [] }) => {
    const viewportRef = useRef(null)
    const [canScrollPrevious, setCanScrollPrevious] = useState(false)
    const [canScrollNext, setCanScrollNext] = useState(list.length > 1)

    useEffect(() => {
        const viewport = viewportRef.current
        if (!viewport) return

        viewport.scrollLeft = 0
        setCanScrollPrevious(false)
        setCanScrollNext(viewport.scrollWidth > viewport.clientWidth)
    }, [list.length])

    const updateScrollState = () => {
        const viewport = viewportRef.current
        if (!viewport) return

        setCanScrollPrevious(viewport.scrollLeft > 0)
        setCanScrollNext(viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 1)
    }

    const scroll = (direction) => {
        const viewport = viewportRef.current
        if (!viewport) return

        viewport.scrollBy({
            left: direction * viewport.clientWidth,
            behavior: "smooth",
        })
    }

    if (list.length === 0) return null

    return (
        <section className="carousel-list" aria-label="Carousel">
            <div
                className={`carousel-list__viewport${canScrollPrevious ? " carousel-list__viewport--can-scroll-previous" : ""}${canScrollNext ? " carousel-list__viewport--can-scroll-next" : ""}`}
                ref={viewportRef}
                onScroll={updateScrollState}
            >
                <div className="carousel-list__track" role="list">
                    {list.map((item, index) => (
                        <div className="carousel-list__slide" role="listitem" key={index}>
                            {item}
                        </div>
                    ))}
                </div>
            </div>
            {list.length > 1 && (
                <div className="carousel-list__controls">
                    <button
                        type="button"
                        aria-label="Previous item"
                        onClick={() => scroll(-1)}
                        disabled={!canScrollPrevious}
                    >
                        Previous
                    </button>
                    <button
                        type="button"
                        aria-label="Next item"
                        onClick={() => scroll(1)}
                        disabled={!canScrollNext}
                    >
                        Next
                    </button>
                </div>
            )}
        </section>
    )
}

export default CarouselList
