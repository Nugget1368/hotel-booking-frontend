import ReservationsApi from "./ReservationsApi";
import HotelsApi from "./HotelsApi";
import GuestsApi from "./GuestsApi";
import RatingsApi from "./RatingsApi";

export default class Api {}

Object.assign(Api, ReservationsApi, HotelsApi, GuestsApi, RatingsApi);
