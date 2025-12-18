import { Navbar, Nav, Container } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

export const NavbarCustom = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-5">
      <Container>
        <Navbar.Brand as={NavLink} to="/books">
          📚 BooksApp
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/books">
              Libros
            </Nav.Link>

            <Nav.Link as={NavLink} to="/books/new">
              Crear Libro
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
