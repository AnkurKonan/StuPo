from sqlalchemy.orm import Session

from app.models.assignment import Assignment


def create_assignment(db: Session, data):
    assignment = Assignment(**data.model_dump())
    db.add(assignment)
    db.commit()
    db.refresh(assignment)
    return assignment
def get_assignments(db: Session):
    return db.query(Assignment).all()
def get_assignment(db: Session, assignment_id: int):
    return (
        db.query(Assignment)
        .filter(Assignment.id == assignment_id)
        .first()
    )


def update_assignment(db: Session, assignment_id: int, data):
    assignment = get_assignment(db, assignment_id)

    if not assignment:
        return None

    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(assignment, key, value)

    db.commit()
    db.refresh(assignment)

    return assignment


def delete_assignment(db: Session, assignment_id: int):
    assignment = get_assignment(db, assignment_id)

    if not assignment:
        return False

    db.delete(assignment)
    db.commit()

    return True
