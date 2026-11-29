export default class RatingsApi {
    static getReviewsAll = async (hotelId) => {
        const apiUrl = import.meta.env.VITE_API_URL;
        try {
            let response = await fetch(apiUrl + `/ratings/reviews/hotel/` + hotelId, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            });
            return response.json();
        }
        catch {
            return [];
        }
    }
}
