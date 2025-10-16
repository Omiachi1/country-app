import React from 'react'

import { create } from 'zustand'
import axios from 'axios'

const CountryStore = create((set) => ({
    countries: [],
    loading: false,
    error: null,

    fetchCountryData: async () =>{
        set({
            loading: true
        })
        try {
            const response = await axios.get('https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags,language,currency,area')
            set({countries: response.data, loading: false})
            
        } catch (err) {
            set({error: err.message, loading: false})
        }
    },

}))
export default CountryStore










// const Api = () => {

//     const [data, setData] = useState([])
//     const [selectedCountry, setSelectedCountry] = useState(null)
    
//     useEffect(() => {
//         axios.get('https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags')
//               .then(res => {
//                   setData(res.data)
//                   console.log(res.data)
//               })
//               .catch(error => {
//                   console.error('Error fetching Data:', error)
//               })
//     }, [])

//     const handleCountry = (country) => {
//       setSelectedCountry(country)
//     }

//   return (
//     <div>
        
//         <CountryDetails countries = {data} country = {selectedCountry}/>
//         <CountryCards countries = {data} onCountryClick={handleCountry} />
//     </div>
//   )
// }

// export default Api 