import { UsersIcon } from "@heroicons/react/24/solid"
import axios from "axios"
import { actionTypes } from "../../constants/action-types"

export const getAllCountries = () =>{

    return async(dispatch)=>{
        try{
            const countries = await axios.get('countries/all')
            return dispatch({
                type: actionTypes.GET_ALL_COUNTRIES,
                payload:countries.data
            })
        } catch(error){
            console.log(error.mensaje)
        }
    }
}