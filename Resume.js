import React, { useState } from "react";
import {
  Container,
  Navbar,
  Card,
  Button,
  ListGroup,
  ProgressBar,
  Form,
  Modal,
} from "react-bootstrap";

function Resume() {
  const [show, setShow] = useState(false);

  return (
    <>
      {/* Navbar */}
      <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
        <Container>
          <Navbar.Brand href="#home">Моє резюме</Navbar.Brand>
        </Container>
      </Navbar>

      {/* Основний контейнер */}
      <Container>
        {/* Card */}
        <Card className="mb-4 shadow-sm">
          <Card.Body>
            <Card.Title>Карина Ігорівна</Card.Title>
            <Card.Subtitle className="mb-2 text-muted">Front-End Developer</Card.Subtitle>
            <Card.Text>
              Створюю сучасні адаптивні вебзастосунки з використанням React.
            </Card.Text>
            <Button variant="primary" onClick={() => setShow(true)}>
              Контакти
            </Button>
          </Card.Body>
        </Card>

        {/* ListGroup */}
        <h5>Навички</h5>
        <ListGroup className="mb-4">
          <ListGroup.Item>HTML / CSS</ListGroup.Item>
          <ListGroup.Item>JavaScript (ES6+)</ListGroup.Item>
          <ListGroup.Item>React</ListGroup.Item>
          <ListGroup.Item>Bootstrap</ListGroup.Item>
        </ListGroup>

        {/* ProgressBar */}
        <h5>Рівень володіння React</h5>
        <ProgressBar now={80} label="80%" className="mb-4" />

        {/* Form */}
        <h5>Надіслати повідомлення</h5>
        <Form className="mb-5">
          <Form.Group className="mb-3" controlId="formName">
            <Form.Label>Ім’я</Form.Label>
            <Form.Control type="text" placeholder="Ваше ім’я" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formMessage">
            <Form.Label>Повідомлення</Form.Label>
            <Form.Control as="textarea" rows={3} placeholder="Ваш текст..." />
          </Form.Group>
          <Button variant="success" type="submit">
            Надіслати
          </Button>
        </Form>

        {/* Modal */}
        <Modal show={show} onHide={() => setShow(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Контактна інформація</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Email: example@email.com <br />
            Телефон: +380 00 000 0000
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShow(false)}>
              Закрити
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </>
  );
}

export default Resume;