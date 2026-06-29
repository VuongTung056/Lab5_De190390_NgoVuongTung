import React from 'react'
import Card from 'react-bootstrap/Card'

export default function NewsItem({ item }) {
  return (
    <Card className="h-100">
      <Card.Img variant="top" src={item.images || ''} />
      <Card.Body>
        <Card.Title>{item.title}</Card.Title>
        <Card.Text>{item.description}</Card.Text>
      </Card.Body>
    </Card>
  )
}
