import { TimeTable } from "@/components/time-table";

export default function HomePage() {
  return (
    <main className="container mx-auto py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Thời Khóa Biểu</h1>
      <TimeTable />
    </main>
  );
}