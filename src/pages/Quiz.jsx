import React, { useState } from 'react'
import Button from 'react-bootstrap/Button'
import Alert from 'react-bootstrap/Alert'
import QuizItem from './QuizItem'

const questions = [
  {
    text: 'What is the capital of France?',
    options: ['Berlin', 'Madrid', 'Paris', 'Rome'],
    answer: 2,
  },
  {
    text: 'Which language runs in a web browser?',
    options: ['Java', 'C', 'Python', 'JavaScript'],
    answer: 3,
  },
  {
    text: 'What does HTML stand for?',
    options: ['Hyper Trainer Marking Language', 'Hyper Text Markup Language', 'Hyper Text Marketing Language', 'Hyper Text Markup Leveler'],
    answer: 1,
  },
  {
    text: 'Which company developed the React library?',
    options: ['Google', 'Facebook', 'Microsoft', 'Twitter'],
    answer: 1,
  },
  {
    text: 'Which hook lets you add state to function components?',
    options: ['useEffect', 'useState', 'useContext', 'useReducer'],
    answer: 1,
  },
]

export default function Quiz() {
  const [selected, setSelected] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)

  const handleAnswer = (qIndex, optIndex) => {
    setSelected(prev => ({ ...prev, [qIndex]: optIndex }))
  }

  const handleSubmit = () => {
    let s = 0
    questions.forEach((q, i) => {
      if (selected[i] === q.answer) s++
    })
    setScore(s)
    setSubmitted(true)
  }

  return (
    <div>
      <h2>Quiz</h2>
      <p>Answer the following questions and press Submit.</p>

      {questions.map((q, i) => (
        <QuizItem key={i} index={i} question={q} selected={selected[i]} onAnswer={handleAnswer} />
      ))}

      <div className="d-flex gap-2">
        <Button variant="primary" onClick={handleSubmit}>Submit</Button>
        <Button variant="secondary" onClick={() => { setSelected({}); setSubmitted(false); setScore(0) }}>Reset</Button>
      </div>

      {submitted && (
        <Alert className="mt-3" variant={score >= questions.length / 2 ? 'success' : 'danger'}>
          You scored {score} out of {questions.length}.
        </Alert>
      )}
    </div>
  )
}
