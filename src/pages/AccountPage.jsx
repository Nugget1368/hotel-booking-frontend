import {useState} from "react";
import {Link, useNavigate} from "react-router";
import {useDispatch, useSelector} from "react-redux";
import {deleteMyProfile, logoutGuest, selectIsLoggedIn} from "../store/guestSlice.js";

const AccountPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const loggedIn = useSelector(selectIsLoggedIn);
    const guest = useSelector((state) => state.guests.guestCurrent);
    const {status, error} = useSelector((state) => state.guests);
    const [deleteError, setDeleteError] = useState("");
    const fullName = [guest.firstName, guest.lastName].filter(Boolean).join(" ");
    const initials = [guest.firstName, guest.lastName]
        .filter(Boolean)
        .map((name) => name[0])
        .join("")
        .toUpperCase() || guest.email?.[0]?.toUpperCase() || "U";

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
            <main className="account-page">
                <div className="account-page__intro">
                    <p className="account-page__eyebrow">ACCOUNT CENTER</p>
                    <h1>Your account</h1>
                    <p>Sign in to view your personal information and manage your account.</p>
                </div>
                <section className="account-panel account-panel--signed-out">
                    <div className="account-panel__avatar" aria-hidden="true">?</div>
                    <h2>Welcome back</h2>
                    <p>You need to be logged in to see your account details.</p>
                    <Link className="account-button account-button--primary" to="/profile/login">
                        Log in to your account
                    </Link>
                </section>
            </main>
        );
    }

    return (
        <section className="account-page">
            <div className="account-page__intro">
                <p className="account-page__eyebrow">ACCOUNT CENTER</p>
                <h1>Your account</h1>
                <p>View your personal details and manage your account settings.</p>
            </div>

            <article className="account-panel" aria-labelledby="account-information-heading">
                <header className="account-panel__header">
                    <div className="account-panel__identity">
                        <div className="account-panel__avatar" aria-hidden="true">{initials}</div>
                        <div>
                            <p className="account-page__eyebrow">PERSONAL PROFILE</p>
                            <h2 id="account-information-heading">{fullName || "Your profile"}</h2>
                            <p className="account-panel__email">{guest.email || "Email not provided"}</p>
                        </div>
                    </div>
                    <span className="account-panel__badge">
                        <span aria-hidden="true"></span>
                        Active account
                    </span>
                </header>

                <div className="account-panel__content">
                    <h3>Personal information</h3>
                    <dl className="account-details">
                        <div className="account-details__item">
                            <dt>First name</dt>
                            <dd>{guest.firstName || "Not provided"}</dd>
                        </div>
                        <div className="account-details__item">
                            <dt>Last name</dt>
                            <dd>{guest.lastName || "Not provided"}</dd>
                        </div>
                        <div className="account-details__item">
                            <dt>Email address</dt>
                            <dd>{guest.email || "Not provided"}</dd>
                        </div>
                        <div className="account-details__item">
                            <dt>Phone number</dt>
                            <dd>{guest.phone || "Not provided"}</dd>
                        </div>
                    </dl>
                </div>
            </article>

            <article className="account-panel account-panel--actions" aria-labelledby="account-actions-heading">
                <div className="account-actions__copy">
                    <p className="account-page__eyebrow">ACCOUNT SETTINGS</p>
                    <h2 id="account-actions-heading">Manage your account</h2>
                    <p>Sign out on this device or permanently remove your account.</p>
                </div>
                {(deleteError || (status === "rejected" && error)) && (
                    <p className="account-page__error" role="alert">{deleteError || error}</p>
                )}
                <div className="account-actions">
                    <button className="account-button account-button--secondary" type="button" onClick={logout}>
                        Log out
                    </button>
                    <button
                        className="account-button account-button--danger"
                        type="button"
                        onClick={deleteAccount}
                        disabled={status === "pending"}
                    >
                        {status === "pending" ? "Deleting account..." : "Delete account"}
                    </button>
                </div>
            </article>
        </section>
    );
};

export default AccountPage;
