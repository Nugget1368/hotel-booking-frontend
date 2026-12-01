import { Link } from "react-router"
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { logoutGuest, selectIsLoggedIn } from "../store/guestSlice.js";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const loggedIn = useSelector(selectIsLoggedIn);

  const logout = () => {
    dispatch(logoutGuest());
    navigate("/");
  }

  return (
    <header className="main-header">
        <nav className="main-header__navigation" aria-label="Main navigation">
          <button type="button" onClick={() => navigate(-1)}>Go back</button>
          <Link to="/">Home</Link>
        </nav>
        <div className="main-header__actions">
            { loggedIn ?
            <>
              <Link to="/profile/account">My account</Link>
              <button onClick={logout}>Log out</button>
            </> :
            <Link to="/profile/login">Login</Link>
            }
        </div>
    </header>
  )
}

export default Header