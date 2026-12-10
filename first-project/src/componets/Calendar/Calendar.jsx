import DayCard from '../DayCard/DayCard'
import './Calendar.css'

function Calendar(props) {
    return (
        <div className="Calendar">
            {props.days.map(day => (
                <DayCard
                    key={day.id}
                    day={day}
                    onOpen={props.onOpen}
                />
            ))}
        </div>
    )
}

export default Calendar;
