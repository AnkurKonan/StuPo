import api from "./axios";

export async function getAttendance() {
    const res = await api.get("/attendance/");
    return res.data;
}

export async function createAttendance(data) {
    const res = await api.post("/attendance/", data);
    return res.data;
}

export async function updateAttendance(id, data) {
    const res = await api.put(`/attendance/${id}`, data);
    return res.data;
}

export async function deleteAttendance(id) {
    await api.delete(`/attendance/${id}`);
}
