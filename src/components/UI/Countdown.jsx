import React, { useState, useEffect}from "react";

const Countdown = ({ expiryDate }) => {
  const [timeLeft, setTimeLeft] = useState(Math.max(0,expiryDate - Date.now()))
  const totalSeconds = Math.floor(timeLeft / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

    useEffect(()=>{
      if (!expiryDate) {
        return
      }  
        
    const interval = setInterval(()=>{
            const remaining = Math.max( Math.max(0,expiryDate - Date.now()))
            setTimeLeft(remaining)
            if(remaining === 0){
                clearInterval(interval)  
            }
        },1000)
        return() =>{
            clearInterval(interval)
        }

    },[expiryDate])

  return !expiryDate ? null : (
    <div className="de_countdown">
      {hours}h {minutes}m {seconds}s{" "}
    </div>
  );
};

export default Countdown;
