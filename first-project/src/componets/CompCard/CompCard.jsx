import "./CompCard.css";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function CompCard({card, statusChange, delet}) {
    return(
        <Card style={{ width: '18rem', backgroundColor: card.status? '' : 'red' }}>
            <Card.Img variant="top" src={card.img} />
            <Card.Body>
                <Card.Title>{card.name}</Card.Title>
                <Card.Text>
                    {card.description}
                </Card.Text>
                <Card.Text>
                    {card.params}
                </Card.Text>
                <Card.Text>
                    ${card.price}
                </Card.Text>
                <Card.Text>
                    Kiekis: {card.status? card.quantity : "Nėra"}
                </Card.Text>
                <Card.Text>
                    Ar yra: {card.status ? "Taip" : "Ne"}
                </Card.Text>
                <Button variant="primary" onClick={()=> statusChange(card.id)}>
                    Pirkti
                </Button>
                <Button variant="secondary" onClick={()=> delet(card.id)}>
                    Delete
                </Button>
            </Card.Body>
        </Card>
    );
}

export default CompCard;