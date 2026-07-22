import api from "./axios";

export async function getExams() {
    const res = await api.get("/exams/");
    return res.data;
}

export async function createExam(data) {
    const res = await api.post("/exams/", data);
    return res.data;
}

export async function updateExam(id, data) {
    const res = await api.put(`/exams/${id}`, data);
    return res.data;
}

export async function deleteExam(id) {
    await api.delete(`/exams/${id}`);
}
