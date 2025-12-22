"use client"

import { Subject } from "@/types";
import { SubjectTable } from "@/components/subjects/subject-table"
import { Container } from "@/components/container";

type SubjectsPageProps = {
  data: Subject[];
};

export default function SubjectsPage(props: SubjectsPageProps) {
  return (
    <div>
      <Container>
        <SubjectTable data={props.data} ></SubjectTable>
      </Container>
    </div>
  )
}
