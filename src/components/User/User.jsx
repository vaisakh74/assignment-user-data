import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function User() {
    const [userData, SetUserData] = useState(null)
    const [dataLoader, SetDataLoader] = useState(true)


    useEffect(() => {
        const data = async () => {
            SetDataLoader(true)
            const apiData = await axios.get('https://jsonplaceholder.typicode.com/users/1')
            SetUserData(apiData.data)
            SetDataLoader(false)
        }
        data()
    }, [])


    return (
        <>
            {dataLoader && <div>Loading</div>}
            <div>{userData?.email}</div>
        </>
    )
}
