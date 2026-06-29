import React from 'react'
import Card from 'react-bootstrap/Card'
import Form from 'react-bootstrap/Form'

export default function QuizItem({ index, question, selected, onAnswer }) {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>Question {index + 1}</Card.Title>
        <Card.Text>{question.text}</Card.Text>
        <Form>
          {question.options.map((opt, i) => (
            <Form.Check
              type="radio"
              name={`q-${index}`}
              id={`q-${index}-opt-${i}`}
              label={opt}
              key={i}
              checked={selected === i}
              onChange={() => onAnswer(index, i)}
            />
          ))}
        </Form>
      </Card.Body>
    </Card>
  )
}
