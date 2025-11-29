'use client'
import { Container } from "lucide-react";
import { Table } from "react-bootstrap";

export default function TimeTable() {
  return (
    <Container>
      <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
        Time Table
      </h1>
      <Table />
    </Container>
  );
}
