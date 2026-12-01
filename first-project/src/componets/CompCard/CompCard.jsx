import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function CompCard({card, statusChange}) {
    return(
        <Card style={{ width: '18rem' }}>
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
                    Ar yra: {card.status ? "Taip" : "Ne"}
                </Card.Text>
                <Button variant="primary" onClick={statusChange}>
                    Get it now
                </Button>
            </Card.Body>
        </Card>
    );
}

export default CompCard;