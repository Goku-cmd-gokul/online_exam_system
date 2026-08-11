import { backendApi } from "@/lib/backend-api";

export type Student = {
  id: string;
  name: string;
  email: string;
  role: "STUDENT";
};

export type ExamAccess = {
  examId: string;
  studentIds: string[];
  students: Student[];
};

export type StudentSearchParams = {
  search?: string;
};

export async function listStudents(
  search = "",
): Promise<Student[]> {
  const query = search.trim()
    ? `?search=${encodeURIComponent(search.trim())}`
    : "";

  return backendApi.get<Student[]>(
    `/students${query}`,
  );
}

export async function getStudent(
  id: string,
): Promise<Student> {
  return backendApi.get<Student>(
    `/students/${id}`,
  );
}

export async function getExamAccess(
  examId: string,
): Promise<ExamAccess> {
  return backendApi.get<ExamAccess>(
    `/students/exams/${examId}/access`,
  );
}

export async function assignExamAccess(
  examId: string,
  studentIds: string[],
): Promise<ExamAccess> {
  return backendApi.post<ExamAccess>(
    `/students/exams/${examId}/access`,
    {
      studentIds,
    },
  );
}

export async function revokeExamAccess(
  examId: string,
  studentId: string,
): Promise<{ examId: string; studentId: string }> {
  return backendApi.delete<{
    examId: string;
    studentId: string;
  }>(
    `/students/exams/${examId}/access/${studentId}`,
  );
}