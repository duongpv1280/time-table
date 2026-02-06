'use client'

import { TimeTable } from "@/components/time-table";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const uploadTimeTable = () => {
    console.log('Uploading Time table');
  };

  return (
    <main className="container mx-auto py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Thời Khóa Biểu</h1>
      <TimeTable />
      <div className="flex">
        <Button variant="outline" onClick={uploadTimeTable} >
          Tải tệp lên
        </Button>
      </div>
    </main>
  );
}