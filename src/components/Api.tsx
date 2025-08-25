import { useState } from "react";
import { fetchData } from "../data/chuckApi";
import { ApiData, Callback } from "../data/types";


const Api = () => {
    const [data, setData] = useState<null | ApiData>(null)


    const handleClick: Callback = async () => {

        const apiData: ApiData = await fetchData()
        setData(apiData)
        
    }

    return (
        <div>
            <h1>Get a Chuck Norris joke</h1>
        <section className="basic">
            
            <button onClick={handleClick}>Get joke</button>
            <p >{data ? data.value : 'Click the button to get a joke!'}</p>
        </section>
        </div>
    )

}

export default Api