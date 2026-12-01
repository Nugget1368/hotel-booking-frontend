import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { deleteMyProfile, logoutGuest, selectIsLoggedIn } from "../store/guestSlice.js";

const AccountPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const loggedIn = useSelector(selectIsLoggedIn);
    const guest = useSelector((state) => state.guests.guestCurrent);
    const { status, error } = useSelector((state) => state.guests);
    const [deleteError, setDeleteError] = useState("");

    const logout = () => {
        dispatch(logoutGuest());
        navigate("/");
    };

    const deleteAccount = async () => {
        if (!window.confirm("Are you sure you want to permanently delete your account?")) {
            return;
        }

        setDeleteError("");
        const action = await dispatch(deleteMyProfile());
        if (deleteMyProfile.fulfilled.match(action)) {
            dispatch(logoutGuest());
            navigate("/");
        } else {
            setDeleteError(action.payload || action.error.message || "Your account could not be deleted.");
        }
    };

    if (!loggedIn) {
        return (
            <main>
                <h1>My account</h1>
                <p>You need to log in to view your account information.</p>
                <Link to="/profile/login">Log in</Link>
            </main>
        );
    }

    return (
        <main>
            <h1>My account</h1>
            <section aria-labelledby="account-information-heading">
                <h2 id="account-information-heading">Account information</h2>
                <dl>
                    <dt>First name</dt>
                    <dd>{guest.firstName || "Not provided"}</dd>
                    <dt>Last name</dt>
                    <dd>{guest.lastName || "Not provided"}</dd>
                    <dt>Email</dt>
                    <dd>{guest.email || "Not provided"}</dd>
                    <dt>Phone</dt>
                    <dd>{guest.phone || "Not provided"}</dd>
                </dl>
            </section>
            {(deleteError || (status === "rejected" && error)) && (
                <p role="alert">{deleteError || error}</p>
            )}
            <div className="form-actions">
                <button type="button" onClick={logout}>Log out</button>
                <button
                    type="button"
                    className="btn btn--danger"
                    onClick={deleteAccount}
                    disabled={status === "pending"}
                >
                    {status === "pending" ? "Deleting account..." : "Delete account"}
                </button>
            </div>
        </main>
    );
};

export default AccountPage;
