import React from "react";
import { ListGroup } from "react-bootstrap";

function Skill({ name }) {
  return <ListGroup.Item>{name}</ListGroup.Item>;
}

export default Skill;
