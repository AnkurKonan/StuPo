import api from "./axios";

export async function getSubjects() {

    const res = await api.get("/subjects/");

    return res.data;

}

export async function createSubject(subject) {

    const res = await api.post(
        "/subjects/",
        subject
    );

    return res.data;

}

export async function updateSubject(id, subject) {

    const res = await api.put(
        `/subjects/${id}`,
        subject
    );

    return res.data;

}

export async function deleteSubject(id) {

    await api.delete(
        `/subjects/${id}`
    );

}
