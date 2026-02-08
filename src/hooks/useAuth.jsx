import { GetAuthUser, logIn, ResetGetAuthUserStatus, SetLoginStatus } from "@/redux/actions/users/userActions";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function useAuth() {

    const dispatch = useDispatch();

    const { isLoading, status } = useSelector(state => state.userControl);
    const [loggedIn, setLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        dispatch(GetAuthUser());
    }, [])

    useEffect(() => {
        if (status.loginUser !== 200) return

        setLoggedIn(true);
        dispatch(SetLoginStatus(false, -1));

    }, [status.loginUser])

    useEffect(() => {
        if (status.getAuthUser !== 200) return

        setLoggedIn(true);
        dispatch(ResetGetAuthUserStatus(false, -1));

    }, [status.getAuthUser])

    useEffect(() => {

        const delay = setTimeout(() => setLoading(isLoading.loginUser || isLoading.getAuthUser), 300)

        return () => clearTimeout(delay)

    }, [isLoading.loginUser, isLoading.getAuthUser])

    const login = form => dispatch(logIn(form));

    const logout = () => setLoggedIn(false);

    return {
        loggedIn,
        login,
        logout,
        loading,
    }
}