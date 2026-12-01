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
        } catch {
            return [];
        }
    }

    static getReviewGuest = async (ratingId, token) => {
        const apiUrl = import.meta.env.VITE_API_URL;
        try {
            let response = await fetch(apiUrl + `/ratings/reviews/guest/` + ratingId, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
            })
            return response.json();
        } catch {
            return null;
        }
    }

    static delteReviewGuestAsync = async (token, id) => {
        const apiUrl = import.meta.env.VITE_API_URL;
        const response = await fetch(apiUrl + "/ratings/reviews/" + id, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });
        return response.json();
    }

    static deleteReviewAdminAsync = async (token, id) => {
        const apiUrl = import.meta.env.VITE_API_URL;
        const response = await fetch(apiUrl + "/ratings/reviews/admin/" + id, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
        });
        return response.json();
    }


    static createReviewAsync = async (token, review) => {
        const apiUrl = import.meta.env.VITE_API_URL;
        const response = await fetch(apiUrl + "/ratings/review", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(review)
        });
        return response.json();
    }
}
