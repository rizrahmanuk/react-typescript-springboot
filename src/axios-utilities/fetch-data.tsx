import axios from 'axios';
import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";


function useFetch(url: string){

    const AuthContext = createContext('light');
    const [data,setData] = useState(null)
    const [error,setError] = useState(null)
    const [loading,setLoading] = useState(false)

    useEffect(() => {
        (
            async function(){
                try{
                    setLoading(true)
                    const response = await axios.get(url)
                    setData(response.data)
                }catch(error: any){
                    setError(error)
                }finally{
                    setLoading(false)
                }
            }
        )()
    }, [url])

    return { data, error, loading }

}
export default useFetch;