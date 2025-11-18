from typing import List
from fastapi import APIRouter, HTTPException, status
from bson import ObjectId
from datetime import datetime
from ..database import workouts_collection, routines_collection
from ..dependency import user_dependency
from ..models import WorkoutCreate, WorkoutUpdate, WorkoutResponse

router = APIRouter(
    prefix='/workouts',
    tags=['workouts']
)

@router.get("/", response_model=List[WorkoutResponse])
async def get_all_workouts(user: user_dependency):
    """Get all workouts for the current user"""
    workouts = []
    async for workout in workouts_collection.find({"user_id": user['id']}):
        workout['_id'] = str(workout['_id'])
        workouts.append(WorkoutResponse(**workout))
    return workouts

@router.get("/{workout_id}", response_model=WorkoutResponse)
async def get_workout(workout_id: str, user: user_dependency):
    """Get a specific workout"""
    if not ObjectId.is_valid(workout_id):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid workout ID")
    
    workout = await workouts_collection.find_one({
        "_id": ObjectId(workout_id),
        "user_id": user['id']
    })
    
    if not workout:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workout not found")
    
    workout['_id'] = str(workout['_id'])
    return WorkoutResponse(**workout)

@router.post("/", response_model=WorkoutResponse, status_code=status.HTTP_201_CREATED)
async def create_workout(workout: WorkoutCreate, user: user_dependency):
    """Create a new workout"""
    workout_dict = {
        "name": workout.name,
        "description": workout.description,
        "user_id": user['id'],
        "routine_ids": workout.routine_ids or [],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    result = await workouts_collection.insert_one(workout_dict)
    workout_dict['_id'] = str(result.inserted_id)
    
    return WorkoutResponse(**workout_dict)

@router.put("/{workout_id}", response_model=WorkoutResponse)
async def update_workout(workout_id: str, workout_update: WorkoutUpdate, user: user_dependency):
    """Update a workout"""
    if not ObjectId.is_valid(workout_id):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid workout ID")
    
    workout = await workouts_collection.find_one({
        "_id": ObjectId(workout_id),
        "user_id": user['id']
    })
    
    if not workout:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workout not found")
    
    # Update only provided fields
    update_data = {k: v for k, v in workout_update.dict(exclude_unset=True).items() if v is not None}
    if update_data:
        update_data['updated_at'] = datetime.utcnow()
        await workouts_collection.update_one(
            {"_id": ObjectId(workout_id)},
            {"$set": update_data}
        )
    
    # Fetch updated workout
    updated_workout = await workouts_collection.find_one({"_id": ObjectId(workout_id)})
    updated_workout['_id'] = str(updated_workout['_id'])
    
    return WorkoutResponse(**updated_workout)

@router.delete("/{workout_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_workout(workout_id: str, user: user_dependency):
    """Delete a workout"""
    if not ObjectId.is_valid(workout_id):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid workout ID")
    
    result = await workouts_collection.delete_one({
        "_id": ObjectId(workout_id),
        "user_id": user['id']
    })
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workout not found")
    
    return None

@router.post("/{workout_id}/routines/{routine_id}", status_code=status.HTTP_200_OK)
async def add_routine_to_workout(workout_id: str, routine_id: str, user: user_dependency):
    """Add a routine to a workout"""
    if not ObjectId.is_valid(workout_id) or not ObjectId.is_valid(routine_id):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid ID")
    
    workout = await workouts_collection.find_one({
        "_id": ObjectId(workout_id),
        "user_id": user['id']
    })
    
    if not workout:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workout not found")
    
    routine = await routines_collection.find_one({
        "_id": ObjectId(routine_id),
        "user_id": user['id']
    })
    
    if not routine:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Routine not found")
    
    # Add routine_id to workout if not already present
    if routine_id not in workout.get('routine_ids', []):
        await workouts_collection.update_one(
            {"_id": ObjectId(workout_id)},
            {
                "$push": {"routine_ids": routine_id},
                "$set": {"updated_at": datetime.utcnow()}
            }
        )
    
    return {"message": "Routine added to workout successfully"}

@router.delete("/{workout_id}/routines/{routine_id}", status_code=status.HTTP_200_OK)
async def remove_routine_from_workout(workout_id: str, routine_id: str, user: user_dependency):
    """Remove a routine from a workout"""
    if not ObjectId.is_valid(workout_id) or not ObjectId.is_valid(routine_id):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid ID")
    
    workout = await workouts_collection.find_one({
        "_id": ObjectId(workout_id),
        "user_id": user['id']
    })
    
    if not workout:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workout not found")
    
    # Remove routine_id from workout
    await workouts_collection.update_one(
        {"_id": ObjectId(workout_id)},
        {
            "$pull": {"routine_ids": routine_id},
            "$set": {"updated_at": datetime.utcnow()}
        }
    )
    
    return {"message": "Routine removed from workout successfully"}
