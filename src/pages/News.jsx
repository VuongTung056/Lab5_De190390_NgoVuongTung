import React from 'react'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import { newLists } from '../data/news'
import NewsItem from './NewsItem'

export default function News() {
  return (
    <div>
      <h2>News</h2>
      <Row xs={1} md={2} lg={4} className="g-4 mt-2">
        {newLists.map(item => (
          <Col key={item.id}>
            <NewsItem item={item} />
          </Col>
        ))}
      </Row>
    </div>
  )
}
