import './Summary.css'

function Summary(props) {
    return (
        <div className="Summary">
            <p>Iš viso: <strong>{props.total}</strong></p>
            <p>Atidaryta: <strong>{props.opened}</strong></p>
            <p>Liko: <strong>{props.closed}</strong></p>
        </div>
    )
}

export default Summary
