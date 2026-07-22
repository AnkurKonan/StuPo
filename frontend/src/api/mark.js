import api from "./axios";

export async function getMarks() {
    const res = await api.get("/marks/");
    return res.data;
}

export async function createMark(mark) {
    const res = await api.post("/marks/", mark);
    return res.data;
}

export async function updateMark(id, mark) {
    const res = await api.put(`/marks/${id}`, mark);
    return res.data;
}

export async function deleteMark(id) {
    await api.delete(`/marks/${id}`);
}
