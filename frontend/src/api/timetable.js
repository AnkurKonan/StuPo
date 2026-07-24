import api from "./axios";

export async function getTimetables() {
    const res = await api.get("/timetable/");
    return res.data;
}

export async function createTimetable(data) {
    const res = await api.post("/timetable/", data);
    return res.data;
}

export async function updateTimetable(id, data) {
    const res = await api.put(`/timetable/${id}`, data);
    return res.data;
}

export async function deleteTimetable(id) {
    await api.delete(`/timetable/${id}`);
}
