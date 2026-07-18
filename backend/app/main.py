from fastapi import FastAPI

app = FastAPI(title="EduInsight API")


@app.get("/")
def root():
    return {"message": "EduInsight Backend Running"}
