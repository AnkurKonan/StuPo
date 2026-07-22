import api from "./axios";

export async function getStudents(
    page = 1,
    limit = 10,
    search = "",
    studentClass = "",
    section = ""
) {
    const res = await api.get("/students/", {
        params: {
            page,
            limit,
            search,
            student_class: studentClass,
            section,
        },
    });

    return res.data;
}

export async function createStudent(student) {
    const res = await api.post("/students/", student);
    return res.data;
}

export async function updateStudent(id, student) {
    const res = await api.put(`/students/${id}`, student);
    return res.data;
}

export async function deleteStudent(id) {
    await api.delete(`/students/${id}`);
}
