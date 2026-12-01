import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import api from "../application/api.js";
import {MySessionStorage} from "../application/localStorage.js"

export const fetchHotels = createAsyncThunk("hotels/fetchHotels", async (_, {rejectWithValue}) => {
    const result = await api.getHotelsAsync();
    if (!Array.isArray(result)) {
        return rejectWithValue("Hotels could not be loaded.");
    }
    return result;
})

export const fetchHotelById = createAsyncThunk("hotels/fetchHotelById", async (hotelId, {rejectWithValue}) => {
    const result = await api.getHotelByIdAsync(hotelId);
    if (!result) {
        return rejectWithValue("Hotel could not be loaded.");
    }
    return result;
})

export const createHotel = createAsyncThunk("hotels/createHotel", async (hotel, {getState, rejectWithValue}) => {
    const token = getState().guests.guestCurrent.token;
    const result = await api.createHotelAsync(hotel, token);

    if (!result?.success) {
        return rejectWithValue(result?.message || "Hotel could not be created.");
    }
    return result;
})

export const deleteHotel = createAsyncThunk("hotels/deleteHotel", async (hotelId, {getState, rejectWithValue}) => {
    const token = MySessionStorage.getUserToken()
    const result = await api.deleteHotelAsync(hotelId, token);
    if (!result?.success) {
        return rejectWithValue(result?.message || "Hotel could not be deleted.");
    }
    return result;
})

export const updateHotel = createAsyncThunk("hotels/updateHotel", async (hotel, {getState, rejectWithValue}) => {
    const token = getState().guests.guestCurrent.token;
    const result = await api.updateHotelAsync(hotel, token);
    if (!result?.success) {
        return rejectWithValue(result?.message || "Hotel could not be updated.");
    }
    return result;
})

export const getReviews = createAsyncThunk("hotels/getReviews", async (hotelId, {rejectWithValue}) => {
    const result = await api.getReviewsAll(hotelId);
    if (!result?.success) {
        return rejectWithValue(result?.message || "Reviews not found.");
    }
    return result.rows;
})

export const getReviewGuest = createAsyncThunk("hotels/getGuestReview", async (id, {rejectWithValue, getState}) => {
    const guest = getState().guests.guestCurrent;
    const token = guest.token;
    const result = await api.getReviewGuest(id, token);
    if (!result?.success) {
        return rejectWithValue(result?.message || "Review not found.");
    }
    return result.rows;
})

export const createReview = createAsyncThunk("hotels/createReview", async (
    {ratingId, score, text},
    {getState, rejectWithValue}
) => {
    const guest = getState().guests.guestCurrent;
    const token = guest.token;
    if (!token) {
        return rejectWithValue("Log in to submit a review.");
    }
    const result = await api.createReviewAsync(token, {ratingId, score, text});
    if (!result?.success) {
        return rejectWithValue(result?.message || "Review could not be submitted.");
    }
    return {
        id: result.rows?.insertId,
        ratingId,
        guestId: guest.guestId,
        firstName: guest.firstName,
        lastName: guest.lastName,
        score,
        text,
        average: result.average
    };
})

export const deleteReviewGuest = createAsyncThunk("hotels/deleteReviewGuest", async (
    id,
    {getState, rejectWithValue}
) => {
    const result = await api.delteReviewGuestAsync(MySessionStorage.getUserToken(), id);
    if (!result?.success) {
        return rejectWithValue(result?.message || "Review could not be submitted.");
    }
    return {
        success: true,
        average: result.average,
    };
})

export const deleteReviewAdmin = createAsyncThunk("hotels/deleteReviewAdmin", async (
    id,
    {rejectWithValue}
) => {
    const result = await api.deleteReviewAdminAsync(MySessionStorage.getUserToken(), id);
    if (!result?.success) {
        return rejectWithValue(result?.message || "Review could not be submitted.");
    }
    return {
        success: true,
        average: result.average,
    };
})

const initialState = {
    hotels: [],
    hotelCurrent: {},
    reviews: [],
    reviewGuest: null,
    status: "idle",
    error: null,
}

export const hotelSlice = createSlice({
    name: "hotelSlice",
    initialState,
    reducers: {
        //Actions
        setHotels: (state, action) => {
            state.hotels = action.payload
        },
        setHotelCurrent: (state, action) => {
            state.hotelCurrent = action.payload
        }

    },
    extraReducers: (builder) => {
        builder.addCase(fetchHotels.pending, (state) => {
            state.status = "pending";
            state.error = null;
        })
            .addCase(fetchHotels.fulfilled, (state, action) => {
                state.status = "fulfilled";
                state.hotels = action.payload;
            })
            .addCase(fetchHotels.rejected, (state, action) => {
                state.status = "rejected";
                state.error = action.payload || action.error.message;
            })
            .addCase(fetchHotelById.pending, (state) => {
                state.status = "pending";
                state.error = null;
                state.hotelCurrent = {};
            })
            .addCase(fetchHotelById.fulfilled, (state, action) => {
                state.status = "fulfilled";
                state.hotelCurrent = action.payload;
            })
            .addCase(fetchHotelById.rejected, (state, action) => {
                state.status = "rejected";
                state.error = action.payload || action.error.message;
            })
            .addCase(createHotel.pending, (state) => {
                state.status = "pending";
                state.error = null;
            })
            .addCase(createHotel.fulfilled, (state) => {
                state.status = "fulfilled";
            })
            .addCase(createHotel.rejected, (state, action) => {
                state.status = "rejected";
                state.error = action.payload || action.error.message;
            })
            .addCase(updateHotel.pending, (state) => {
                state.status = "pending";
                state.error = null;
            })
            .addCase(updateHotel.fulfilled, (state) => {
                state.status = "fulfilled";
            })
            .addCase(updateHotel.rejected, (state, action) => {
                state.status = "rejected";
                state.error = action.payload || action.error.message;
            })
            .addCase(getReviews.pending, (state) => {
                state.status = "pending";
                state.error = null;
            })
            .addCase(getReviews.fulfilled, (state, action) => {
                state.status = "fulfilled";
                state.reviews = action.payload;
            })
            .addCase(getReviews.rejected, (state, action) => {
                state.status = "rejected";
                state.error = action.payload || action.error.message;
            })
            .addCase(createReview.pending, (state) => {
                state.status = "pending";
                state.error = null;
            })
            .addCase(createReview.fulfilled, (state, action) => {
                state.status = "fulfilled";
                state.reviews.push(action.payload);
                state.hotelCurrent.score = action.payload.average
                state.hotels = state.hotels.map((h) => h.id === state.hotelCurrent.id ? {
                    ...h,
                    score: action.payload.average
                } : h)
            })
            .addCase(createReview.rejected, (state, action) => {
                state.status = "rejected";
                state.error = action.payload || action.error.message;
            })
            .addCase(getReviewGuest.pending, (state) => {
                state.status = "pending";
                state.error = null;
            })
            .addCase(getReviewGuest.fulfilled, (state, action) => {
                state.status = "fulfilled";
                state.reviewGuest = action.payload[0];
            })
            .addCase(getReviewGuest.rejected, (state, action) => {
                state.status = "rejected";
                state.error = action.payload || action.error.message;
            })
            .addCase(deleteReviewGuest.pending, (state) => {
                state.status = "pending";
                state.error = null;
            })
            .addCase(deleteReviewGuest.fulfilled, (state, action) => {
                state.status = "fulfilled";
                state.reviews = state.reviews.filter((x) => x.id !== state.reviewGuest.id)
                state.hotelCurrent.score = action.payload.average
                state.hotels = state.hotels.map((h) => h.id === state.hotelCurrent.id ? {
                    ...h,
                    score: action.payload.average
                } : h)
                state.reviewGuest = null
            })
            .addCase(deleteReviewGuest.rejected, (state, action) => {
                state.status = "rejected";
                state.error = action.payload || action.error.message;
            })
            .addCase(deleteReviewAdmin.pending, (state) => {
                state.status = "pending";
                state.error = null;
            })
            .addCase(deleteReviewAdmin.fulfilled, (state, action) => {
                state.status = "fulfilled";
                state.reviews = state.reviews.filter((x) => x.id !== action.meta.arg)
                state.hotelCurrent.score = action.payload.average
                state.hotels = state.hotels.map((h) => h.id === state.hotelCurrent.id ? {
                    ...h,
                    score: action.payload.average
                } : h)
                state.reviewGuest = null
            })
            .addCase(deleteReviewAdmin.rejected, (state, action) => {
                state.status = "rejected";
                state.error = action.payload || action.error.message;
            })

            .addCase(deleteHotel.pending, (state) => {
                state.status = "pending";
                state.error = null;
            })
            .addCase(deleteHotel.fulfilled, (state, action) => {
                state.status = "fulfilled";
                state.hotels = state.hotels.filter((x) => x.id !== Number(action.payload.id))

            })
            .addCase(deleteHotel.rejected, (state, action) => {
                state.status = "rejected";
                state.error = action.payload || action.error.message;
            })
    }
})

export const {setHotels, setRatingId, setHotelCurrent} = hotelSlice.actions;
export default hotelSlice.reducer