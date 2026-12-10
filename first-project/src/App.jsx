import { useState } from 'react'
import Calendar from './componets/Calendar/Calendar'
import Summary from './componets/Summary/Summary'
import './App.css'

const initialDays = [
  {
    id: 1,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 2,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 3,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 4,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 5,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 6,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 7,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 8,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 9,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 10,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 11,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 12,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 13,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 14,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 15,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 16,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 17,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 18,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 19,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 20,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 21,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 22,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 23,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  },
  {
    id: 24,
    linkejimai: "",
    bgImageUrl: "/",
    status: false
  }
]

function App() {
  const [days, setDays] = useState(initialDays)

  function openDay(id) {
    setDays(prevDays =>
      prevDays.map(day =>
        day.id == id
          ? { ...day, status: true }
          : day
      )
    )
  }

  function resetCalendar() {
    setDays(initialDays.map(day => ({
      ...day,
      status: false
    })))
  }

  const openedDays = days.filter(day => day.status == true).length
  const closedDays = days.filter(day => day.status == false).length

  return (
    <div className="App">
      <div className='head'>
        <h2>Adventas</h2>
        <p>24 dinos jaukumo</p>
      </div>
      <div className='textimg'>
        <h1>Advento kalendorius</h1>
        <h2>Kasdien atrask po šilta palinkėjimą.</h2>
      </div>
      <div className='log'>
        <Summary
          total={days.length}
          opened={openedDays}
          closed={closedDays}
        />
        <button className="ResetButton" onClick={resetCalendar}>
          Pradėti iš naujo
        </button>
      </div>
      <Calendar
        days={days}
        onOpen={openDay}
      />
      {openedDays === 24 && (
        <h2 className="CompleteMessage">
          Visos staigmenos atrastos! Linksmų Kalėdų!
        </h2>
      )}
    </div>
  )
}

export default App;