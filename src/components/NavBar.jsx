import React from 'react'
import { NavLink } from 'react-router-dom'
import { Navbar, Nav, Container } from 'react-bootstrap'

export default function NavBar() {
  const linkClass = ({ isActive }) => (isActive ? 'active nav-link' : 'nav-link')

  return (
    <Navbar bg="light" expand="lg">
      <Container>
        <Navbar.Brand as={NavLink} to="/">Quiz App</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" className={linkClass}>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/news" className={linkClass}>News</Nav.Link>
            <Nav.Link as={NavLink} to="/quiz" className={linkClass}>Quiz</Nav.Link>
            <Nav.Link as={NavLink} to="/contact" className={linkClass}>Contact</Nav.Link>
            <Nav.Link as={NavLink} to="/about" className={linkClass}>About</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
