import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { unwrap } from "@/lib/api-client";
import { listStudents } from "@/modules/students/student.functions";

export const Route = createFileRoute("/_authenticated/admin/students")({
  head: () => ({
    meta: [
      { title: "Students — ExamHub" },
      { name: "description", content: "Browse student accounts registered on the examination platform." },
      { property: "og:title", content: "Students — ExamHub" },
      { property: "og:description", content: "Browse student accounts registered on the platform." },
    ],
  }),
  component: StudentsPage,
});

function StudentsPage() {
  const fetchStudents = useServerFn(listStudents);
  const [search, setSearch] = useState("");
  const students = useQuery({
    queryKey: ["students", search],
    queryFn: () => unwrap(fetchStudents({ data: { search } })),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Students</h1>
        <p className="text-sm text-muted-foreground">Accounts that can be whitelisted for exams.</p>
      </div>
      <Input
        placeholder="Search by name or email"
        value={search}
        maxLength={100}
        onChange={(event) => setSearch(event.target.value)}
        className="max-w-sm"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {students.data?.map((student) => (
          <Card key={student.id}>
            <CardContent className="p-4">
              <div className="font-medium">{student.name}</div>
              <div className="text-sm text-muted-foreground">{student.email}</div>
            </CardContent>
          </Card>
        ))}
        {students.data?.length === 0 && (
          <p className="text-sm text-muted-foreground">No students found.</p>
        )}
      </div>
    </div>
  );
}