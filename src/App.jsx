import { useState, useMemo, useEffect } from 'react'
import lego from './assets/Logo.png'
import vetcaleft from './assets/Left branches.png' 
import vetcarigth from './assets/Right branches.png'
import mancho from './assets/Mancho work.png'
import manchoGift from './assets/Mancho gift.png'
import data from './baza.json'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [timeNewYers,setTimeNewYears]=useState("")
  

  useEffect(()=>{
    const newDateYears=()=>{
    const now = new Date()
    const nextYear = now.getFullYear() + 1
    const targetDate =new Date(`January 1, ${nextYear} 00:00:00`)
    const diff =targetDate - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeNewYears(`${days}д ${hours}ч ${minutes}м ${seconds}с`)
    }
    newDateYears();
  const timeNew=setInterval(newDateYears,1000)
  return ()=>clearInterval(timeNew)
  },[])

    const textColorHeyt = () => {
    const wishText = document.querySelector('.Haping'); 
    
    const color = `rgba(${Math.random()*255},${Math.random()*255},${Math.random()*255},
    ${Math.random()*255})`;

    const top = Math.random() * 80; 
    const left = Math.random() * 80; 

    wishText.style.color = color;
    wishText.style.position = 'absolute';
    wishText.style.top = `${top}%`;
    wishText.style.left = `${left}%`;
};

const btnEffectFaer=()=>{
      confetti({
      particleCount:200, 
      spread: 80,    
      origin: { y: 0.6 } 
    });
}
  function newStep(){
    setCount((ind)=>{
      if(ind===data.length-1){
        return 0
      }
      return ind +1
    })
  }
  return (
    <div className='glavBoxs'>
      <div className='umagesBetci'>
        <img className='imgleft' alt="vetca" src={vetcaleft}/>
        <img className='imgright' alt="vetca" src={vetcarigth}/>
      </div>
      <div className='boxsText'>
        <img className='manchoGift' alt="manchoGift" src={manchoGift} onClick={textColorHeyt}/>
           <div className='text'>
            <img className='Logo' alt="Logo" src={lego}/>
            <h1 className='Haping'>{data[count]?.title}</h1>
            <p className='time'>{`До нового года осталось: ${timeNewYers}`}</p>
            <button className='Btn' onClick={newStep}>Create a new wish</button>
        </div>
        <img className='mancho' alt="mancho" src={mancho}/>
      </div>
      <nav>
        <h1 className='Zagalovoc'>New year - new Tech future with <span className='salyt' onClick={btnEffectFaer}>Mancho</span></h1>
      </nav>
    </div>
  )
}
export default App
