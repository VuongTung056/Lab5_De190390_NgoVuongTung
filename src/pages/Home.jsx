import React from 'react'
import Carousel from 'react-bootstrap/Carousel'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'

const galleryImages = [
  { src: '/images/slide1.jpg', alt: 'Slide 1', title: 'Slide 1' },
  { src: '/images/slide2.jpg', alt: 'Slide 2', title: 'Slide 2' },
  { src: '/images/slide3.jpg', alt: 'Slide 3', title: 'Slide 3' },
]

export default function Home() {
  return (
    <>
      <Carousel>
        <Carousel.Item>
          <img className="d-block w-100" src="/images/slide1.jpg" alt="Slide 1" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="/images/slide2.jpg" alt="Slide 2" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="/images/slide3.jpg" alt="Slide 3" />
        </Carousel.Item>
      </Carousel>

      <div className="mt-4">
        <h3>Image Gallery</h3>
        <Row xs={1} md={3} className="g-3 mt-2">
          {galleryImages.map((image, idx) => (
            <Col key={idx}>
              <Card>
                <Card.Img variant="top" src={image.src} alt={image.alt} />
                <Card.Body>
                  <Card.Title>{image.title}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </>
  )
}
