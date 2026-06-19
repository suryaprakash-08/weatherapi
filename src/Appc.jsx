import {useState} from 'react'
import './Appc.css'
import CloudIcon from "./assets/cloud.webp"
import DizzleIcon from "./assets/dizzle.webp"
import HumidityIcon from "./assets/humidity.webp"
import SnowIcon from "./assets/snow.webp"
import WindIcon from "./assets/wind.webp"


export const Appc = () => {


    const [country,setCountry]=useState("INDIA")
    const [locat,setLocat]=useState("MADURAI")
    const [text,setText]=useState()
    const [temp,setTemp]=useState(0)
    const [lat,setLat]=useState(0)
    const [citynotfound,setCitynotfound]=useState(false)
    let apikey="d09f5ffb548e881ca236d853bb0f5af4"

    const search=async()=>{
        let url=`https://api.openweathermap.org/data/2.5/weather?q=${locat}&appid=${apikey}&units=Metric`
        try {
            let res=await fetch(url)
            let data=await res.json()
            
            setLat(data.coord.lat)
            setTemp(Math.floor(data.main.temp))

            
        } 
        catch (error) {
            console.error(error.message)
            
        }
    }
    const city=(e)=>{
        setLocat(e.target.value)
    }
    const handlekey=(e)=>{
        if(e.key=="Enter"){
            search()
        }
    }


  return (
    <div className='bodyy'>
        <div className='cord'>
            <div className='cont'>
                <input onChange={city} onKeyDown={handlekey}  value={locat} type='text' placeholder='enter city'></input>
                <button onClick={search()}>show</button>
            </div>
            <div className='img'>
                <img src='./assets/cloud.webp'></img>
            </div>
            <div className='cou'>{country}</div>
            <div className='locat'>{locat}</div>
            <div className='temp'>{temp}*c</div>
            <div className='latlo'>
                <div className='lon'>
                    <span>longtitude</span>
                    <span>5678</span>
                </div>
                <div className='lat'>
                    <span>latitude</span>
                    <span>{lat}</span>
                </div>
            </div>
        </div>
       
    </div>
  )
}
