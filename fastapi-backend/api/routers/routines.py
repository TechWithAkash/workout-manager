from typing import List
from fastapi import APIRouter, HTTPException, status
from bson import ObjectId
from datetime import datetime
from ..database import routines_collection, workouts_collection
from ..dependency import user_dependency
from ..models import RoutineCreate, RoutineUpdate, RoutineResponse

router = APIRouter(
    prefix='/routines',
    tags=['routines']
)

@router.get("/", response_model=List[RoutineResponse])
async def get_all_routines(user: user_dependency):
    """Get all routines for the current user"""
    routines = []
    async for routine in routines_collection.find({"user_id": user['id']}):
        routine['_id'] = str(routine['_id'])
        routines.append(RoutineResponse(**routine))
    return routines

@router.get("/{routine_id}", response_model=RoutineResponse)
async def get_routine(routine_id: str, user: user_dependency):
    """Get a specific routine"""
    if not ObjectId.is_valid(routine_id):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid routine ID")
    
    routine = await routines_collection.find_one({
        "_id": ObjectId(routine_id),
        "user_id": user['id']
    })
    
    if not routine:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Routine not found")
    
    routine['_id'] = str(routine['_id'])
    return RoutineResponse(**routine)

@router.post("/", response_model=RoutineResponse, status_code=status.HTTP_201_CREATED)
async def create_routine(routine: RoutineCreate, user: user_dependency):
    """Create a new routine"""
    routine_dict = {
        "name": routine.name,
        "description": routine.description,
        "user_id": user['id'],
        "workout_ids": routine.workout_ids or [],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    result = await routines_collection.insert_one(routine_dict)
    routine_dict['_id'] = str(result.inserted_id)
    
    return RoutineResponse(**routine_dict)

@router.put("/{routine_id}", response_model=RoutineResponse)
async def update_routine(routine_id: str, routine_update: RoutineUpdate, user: user_dependency):
    """Update a routine"""
    if not ObjectId.is_valid(routine_id):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid routine ID")
    
    routine = await routines_collection.find_one({
        "_id": ObjectId(routine_id),
        "user_id": user['id']
    })
    
    if not routine:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Routine not found")
    
    # Update only provided fields
    update_data = {k: v for k, v in routine_update.dict(exclude_unset=True).items() if v is not None}
    if update_data:
        update_data['updated_at'] = datetime.utcnow()
        await routines_collection.update_one(
            {"_id": ObjectId(routine_id)},
            {"$set": update_data}
        )
    
    # Fetch updated routine
    updated_routine = await routines_collection.find_one({"_id": ObjectId(routine_id)})
    updated_routine['_id'] = str(updated_routine['_id'])
    
    return RoutineResponse(**updated_routine)

@router.delete("/{routine_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_routine(routine_id: str, user: user_dependency):
    """Delete a routine"""
    if not ObjectId.is_valid(routine_id):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid routine ID")
    
    result = await routines_collection.delete_one({
        "_id": ObjectId(routine_id),
        "user_id": user['id']
    })
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Routine not found")
    
    return None

@router.post("/{routine_id}/workouts/{workout_id}", status_code=status.HTTP_200_OK)
async def add_workout_to_routine(routine_id: str, workout_id: str, user: user_dependency):
    """Add a workout to a routine"""
    if not ObjectId.is_valid(routine_id) or not ObjectId.is_valid(workout_id):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid ID")
    
    routine = await routines_collection.find_one({
        "_id": ObjectId(routine_id),
        "user_id": user['id']
    })
    
    if not routine:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Routine not found")
    
    workout = await workouts_collection.find_one({
        "_id": ObjectId(workout_id),
        "user_id": user['id']
    })
    
    if not workout:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workout not found")
    
    # Add workout_id to routine if not already present
    if workout_id not in routine.get('workout_ids', []):
        await routines_collection.update_one(
            {"_id": ObjectId(routine_id)},
            {
                "$push": {"workout_ids": workout_id},
                "$set": {"updated_at": datetime.utcnow()}
            }
        )
    
    return {"message": "Workout added to routine successfully"}

@router.delete("/{routine_id}/workouts/{workout_id}", status_code=status.HTTP_200_OK)
async def remove_workout_from_routine(routine_id: str, workout_id: str, user: user_dependency):
    """Remove a workout from a routine"""
    if not ObjectId.is_valid(routine_id) or not ObjectId.is_valid(workout_id):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid ID")
    
    routine = await routines_collection.find_one({
        "_id": ObjectId(routine_id),
        "user_id": user['id']
    })
    
    if not routine:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Routine not found")
    
    # Remove workout_id from routine
    await routines_collection.update_one(
        {"_id": ObjectId(routine_id)},
        {
            "$pull": {"workout_ids": workout_id},
            "$set": {"updated_at": datetime.utcnow()}
        }
    )
    
    return {"message": "Workout removed from routine successfully"}
