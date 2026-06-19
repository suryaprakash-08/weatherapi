//import { useState } from 'react'
import { useEffect, useState } from 'react'
import './App.css'
//import PropTypes from "prop-types"

import CloudIcon from "./assets/cloud.webp"
import DizzleIcon from "./assets/dizzle.webp"
import HumidityIcon from "./assets/humidity.webp"
import SnowIcon from "./assets/snow.webp"
import WindIcon from "./assets/wind.webp"

const Weatherdetails=({icon,temp,city,country,lat,log,hum,wind})=>{
  return(
    <>
    <div>
      <div className='image'>
        <img src={icon} alt='Image'></img>
      </div>
      <div className='temp'>{temp}*C</div>
      <div className="location">{city}</div>
      <div className="country">{country}</div>
      <div className='cord'>
          <div>
            <span className='lat'>latitude</span>
            <span>{lat}</span>
          </div>
          <div>
            <span className='log'>longtitude</span>
            <span>{log}</span>
          </div>
          
      </div>
      <div className='cli'>
        <div className='hum'>
          
          <span>humidity</span>
          <span>{hum}</span>
        </div>
        <div className='wind'>
          
          <span>windspeed</span>
          <span>{wind}</span>
        </div>
      </div>
    </div>
    </>
  )
}
{/*Weatherdetails.prototypes={
  icon:PropTypes.string.isRequired,
  
}*/}


function App() {

  const [icon,setIcon]=useState(SnowIcon)
  const [temp,setTemp]=useState(0)
  const [city,setCity]=useState("chennai")
  const [country,setCountry]=useState("IN")
  const [log,setLog]=useState(0)
  const [lat,setLat]=useState(0)
  const [hum,setHum]=useState(0)
  const [wind,setWind]=useState(0)
  const [text,setText]=useState("chennai")
  const [loading,setLoading]=useState(false)
  const [citynotfound,setCitynotfound]=useState(false)

  const weatherIcon={
    "02d":CloudIcon,
    "02n":CloudIcon,
    "03n":DizzleIcon,
    "03d":DizzleIcon,
    "05n":SnowIcon,
    "06d":SnowIcon,
    "09d":WindIcon,
    "09n":WindIcon
  }

  let apikey="d09f5ffb548e881ca236d853bb0f5af4"


  const search=async()=>{
      setLoading(true)
      let url=`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${apikey}&units=Metric`

      try{
        let res=await fetch(url)
        let data=await res.json()
        if(data.cod=='404'){
            setCitynotfound(true)
            setLoading(false)
            console.error("city not found")
            return;
        }
        setHum(data.main.humidity)
        setWind(data.wind.speed)
        setTemp(Math.floor(data.main.temp))
        setCity(data.name)
        setLat(data.coord.lat)
        setLog(data.coord.lon)
        setCountry(data.sys.country)
        const weatherIcondata=data.weather[0].icon
        setIcon(weatherIcon[weatherIcondata] || HumidityIcon)
        setCitynotfound(false)
      }
      catch(error){
        console.error(error.message)

      }finally{
        setLoading(false)
      }
  }
  const handlecity=(e)=>{
    setText(e.target.value)
  }
  const handlekey=(e)=>{
    if(e.key==="Enter"){
      search()
    }
  }
  useEffect(function() {
    search()
  },[])
  return (
    <>
        <div className='container'>
          <div className='box'>
            <input type='text' placeholder='enter city' onKeyDown={handlekey} onChange={handlecity} value={text}></input>
            <button onClick={()=>search()}>search</button>
          </div>
          { !loading && !citynotfound &&<Weatherdetails icon={icon} temp={temp} city={city} country={country} lat={lat} log={log}
            hum={hum} wind={wind}
          />}
          {loading &&<div className="loadmsg">loading...</div>}
          {citynotfound &&<div className="citynt">city not found</div>}
        </div>
        
    </>
  )
}

export default App
