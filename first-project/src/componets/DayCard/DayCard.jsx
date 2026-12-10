import './DayCard.css'

function DayCard(props) {
    const day = props.day

    return (
        <div
            className={day.status ? 'DayCard Opened' : 'DayCard'}
            onClick={() => props.onOpen(day.id)}
            style={day.status ? {
                backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${day.bgImageUrl})`
            } : {}}
        >
            {day.status ? (
                <>
                    <span className="DayNumber">{day.id}</span>
                    <p className="Wish">{day.linkejimai}</p>
                </>
            ) : (
                <h2>{day.id}</h2>
            )}
        </div>
    )
}

export default DayCard;
